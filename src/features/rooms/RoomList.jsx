import { useState, useRef, useEffect, useMemo, memo, useCallback } from "react";
import PerfectScrollbar from "perfect-scrollbar";
import { getRooms } from "./rooms.service.js";
import { useNavigate } from "react-router-dom";
import SettingsPopup from "../../components/SettingsPopup.jsx";
import Popup from "../../components/Popup.jsx";
import InputDialog from "../../components/InputDialog.jsx";
import ConfirmDialog from "../../components/ConfirmDialog.jsx";
import { usePlayerData } from "../../hooks/usePlayerData.jsx";
import { setPendingReplay } from "../replay/replayStore.js";
import { DISTANCE_LIMITS, defaultDescending, filterAndSortRooms } from "./roomListView.js";
import PluginButtons from "../plugins/PluginButtons.jsx";
import { emit as emitClientEvent, setSelectedRoom } from "../plugins/clientPlugins.js";
import { PluginPanels } from "../plugins/PluginViews.jsx";
import { t, useT } from "../../i18n/index.js";
import AccountsPopup from "../accounts/AccountsPopup.jsx";
import { copyText, getRoomLink, openRoomInNewInstance, parseRoomInput } from "./roomLink.js";
import Icon from "../../components/Icon.jsx";

const RoomListItem = memo(({ room, isSelected, onClick, onDoubleClick, onContextMenu }) => {
  useT();
  const flagClass = "flagico " + "f-" + room.data.flag;
  const click = useCallback(()=>onClick(room.id), [onClick, room.id]);
  const doubleClick = useCallback(()=>onDoubleClick(room.id), [onDoubleClick, room.id]);
  const contextMenu = useCallback((event)=>onContextMenu(event, room.id), [onContextMenu, room.id]);

  return (
    <tr
      onClick={click}
      onDoubleClick={doubleClick}
      onContextMenu={contextMenu}
      className={isSelected ? "selected" : ""}
    >
      <td>
        <span data-hook="name">{room.data.name}</span>
      </td>
      <td data-hook="players">
        {room.data.players}/{room.data.maxPlayers}
      </td>
      <td data-hook="pass">{room.data.password ? t("Yes") : t("No")}</td>
      <td>
        <div data-hook="flag" className={flagClass}></div>
        <span data-hook="distance">{Math.round(room.dist)}km</span>
      </td>
    </tr>
  );
});

function RoomList() {
  useT();
  const { player, setPlayerField, activeAccount, switchAccount } = usePlayerData();
  const [rooms, setRooms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  // The native menu must stay referenced while it is open: if it is garbage-collected (which happens
  // quickly while a game runs), choosing an item does nothing.
  const menuRef = useRef(null);
  const containerRef = useRef(null);
  const psRef = useRef(null);
  const [roomSelected, setRoomSelected] = useState(null);
  const [popupComponent, setPopupComponent] = useState(null);
  const [popupProps, setPopupProps] = useState({});
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const navigate = useNavigate();
  //const join = useCallback((roomId) => navigate(`/JoinRoom/${roomId}`), [navigate]);
  const closePopup = useCallback(()=>{
    setPopupComponent(null);
    setPopupProps({});
  }, []);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  /** Opens the InputDialog popup with a promise-based API */
  const promptUser = useCallback((dialogProps) => {
    return new Promise((resolve) => {
      setPopupProps({
        ...dialogProps,
        onSubmit: (value) => {
          setPopupComponent(null);
          setPopupProps({});
          resolve(value);
        },
        onCancel: () => {
          setPopupComponent(null);
          setPopupProps({});
          resolve(null);
        },
      });
      setPopupComponent(() => InputDialog);
    });
  }, []);

  const handleSearchChange = useCallback((e) => setSearchTerm(e.target.value), []);

  const listView = player.roomList;
  const filteredRooms = useMemo(
    () => filterAndSortRooms(rooms, { ...listView, search: searchTerm }),
    [rooms, searchTerm, listView]
  );
  // Clicking a column header sorts by it; clicking it again reverses the order.
  const sortBy = useCallback((column) => {
    const sameColumn = listView.sortBy === column;
    setPlayerField("roomList", {
      ...listView,
      sortBy: column,
      descending: sameColumn ? !listView.descending : defaultDescending(column),
    });
  }, [listView, setPlayerField]);
  const handleMaxDistanceChange = useCallback(
    (e) => setPlayerField("roomList", { ...listView, maxDistance: Number(e.target.value) }),
    [listView, setPlayerField]
  );
  const sortableHeader = (column, label) => (
    <td
      className={`sortable${listView.sortBy === column ? " sorted" : ""}`}
      onClick={() => sortBy(column)}
    >
      {label}
      {listView.sortBy === column && <span className="sort-arrow">{listView.descending ? "▼" : "▲"}</span>}
    </td>
  );

  const handleRowClick = useCallback((roomId) => setRoomSelected(roomId), [setRoomSelected]);

  const handleRowDoubleClick = useCallback(async (roomId) => {
    const room = rooms.find(r => r.id === roomId);
    if (room?.data?.password) {
      const password = await promptUser({
        title: t("Password required"),
        message: t("This room requires a password:"),
        placeholder: t("Enter password…"),
        inputType: "password",
        submitText: t("Join"),
      });
      if (password === null) return;
      navigate(`/JoinRoom/${roomId}`, { state: { password, roomName: room?.data?.name } });
    } else {
      navigate(`/JoinRoom/${roomId}`, { state: { roomName: room?.data?.name } });
    }
  }, [navigate, rooms, promptUser]);

  const handleJoinClick = useCallback(async () => {
    const room = rooms.find(r => r.id === roomSelected);
    if (room?.data?.password) {
      const password = await promptUser({
        title: t("Password required"),
        message: t("This room requires a password:"),
        placeholder: t("Enter password…"),
        inputType: "password",
        submitText: t("Join"),
      });
      if (password === null) return;
      navigate(`/JoinRoom/${roomSelected}`, { state: { password, roomName: room?.data?.name } });
    } else {
      navigate(`/JoinRoom/${roomSelected}`, { state: { roomName: room?.data?.name } });
    }
  }, [navigate, roomSelected, rooms, promptUser]);

  // A link or ID typed in Link Join, or pasted in the search box for a room the list does not show.
  const joinByInput = useCallback(async (input) => {
    const parsed = parseRoomInput(input);
    const roomId = parsed?.id || String(input || "").trim();
    if (!roomId) return;

    let password = null;
    if (parsed?.hasPassword) {
      password = await promptUser({
        title: t("Room password"),
        message: t("Enter password below.\nLeave empty if none."),
        placeholder: t("Password"),
        inputType: "password",
        submitText: t("Join"),
      });
    }

    navigate(`/JoinRoom/${roomId}`, { state: { password: password || null } });
  }, [promptUser, navigate]);

  const handleJoinHidden = useCallback(async () => {
    const input = await promptUser({
      title: t("Join hidden room"),
      message: t("Enter the room link or ID:"),
      placeholder: "https://www.haxball.com/play?c=… or ID",
      submitText: t("Next"),
    });
    if (input) joinByInput(input);
  }, [promptUser, joinByInput]);

  const showToast = useCallback((message) => {
    clearTimeout(toastTimerRef.current);
    setToast(message);
    toastTimerRef.current = setTimeout(() => setToast(null), 1800);
  }, []);

  useEffect(() => () => clearTimeout(toastTimerRef.current), []);

  const copyAndNotify = useCallback(async (text, label) => {
    const ok = await copyText(text);
    if (isMountedRef.current) showToast(ok ? t("{what} copied", { what: label }) : t("Could not copy to clipboard"));
  }, [showToast]);

  // Native (system) context menu provided by NW.js.
  const handleRowContextMenu = useCallback((event, roomId) => {
    const room = rooms.find((r) => r.id === roomId);
    const nw = window.nw;
    if (!room || !nw?.Menu) return;
    event.preventDefault();
    setRoomSelected(roomId);
    const menu = new nw.Menu();
    menuRef.current = menu;
    menu.append(new nw.MenuItem({ label: t("Copy room link"), click: () => copyAndNotify(getRoomLink(room.id), t("Room link")) }));
    menu.append(new nw.MenuItem({ label: t("Copy room name"), click: () => copyAndNotify(room.data.name, t("Room name")) }));
    menu.append(new nw.MenuItem({ type: "separator" }));
    menu.append(new nw.MenuItem({ label: t("Join"), click: () => handleRowDoubleClick(room.id) }));
    menu.append(new nw.MenuItem({ label: t("Open in new instance"), click: () => { if (!openRoomInNewInstance(room.id)) showToast(t("New instances need the tabs window")); } }));
    menu.popup(event.clientX, event.clientY);
  }, [rooms, copyAndNotify, handleRowDoubleClick, showToast]);

  const showCreateRoom = useCallback(() => navigate("/CreateRoom"), [navigate]);
  const handleSettings = useCallback(() => {
    setPopupProps({});
    setPopupComponent(()=>SettingsPopup);
  }, []);
  const handleAccountSettings = useCallback((accountId) => {
    switchAccount(accountId);
    setPopupProps({});
    setPopupComponent(() => SettingsPopup);
  }, [switchAccount]);
  const handleAccounts = useCallback(() => {
    setPopupProps({ onConfigure: handleAccountSettings });
    setPopupComponent(() => AccountsPopup);
  }, [handleAccountSettings]);
  const refresh = useCallback(() => {
    setRooms([]);
    if (player.geo) {
      getRooms(player.geo).then((data) => {
        if (isMountedRef.current) {
          setRooms(data);
          emitClientEvent("roomListLoaded", { rooms: data });
        }
      });
    }
  }, [player.geo]);
  const goToNameForm = useCallback(() => navigate('/'), [navigate]);
  const [replayError, setReplayError] = useState(null);
  const closeReplayError = useCallback(() => setReplayError(null), []);
  const openReplay = useCallback(async (e) => {
    const input = e.target;
    const file = input.files?.[0];
    input.value = ""; // lets the same file be picked again
    if (!file) return;
    try {
      const data = new Uint8Array(await file.arrayBuffer());
      window.API.Replay.readAll(data); // throws on files that are not version 3 replays
      setPendingReplay(file.name, data);
      navigate("/Replay");
    } catch (err) {
      if (isMountedRef.current) setReplayError(t("\"{file}\" is not a valid .hbr2 replay ({error}).", { file: file.name, error: err?.message ?? err }));
    }
  }, [navigate]);
  const goToSandbox = useCallback(() => navigate('/CreateSandbox'), [navigate]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Plugins read it as app.selectedRoom (and roomList buttons get it in onClick).
  useEffect(() => {
    setSelectedRoom(rooms.find((r) => r.id === roomSelected) ?? null);
    return () => setSelectedRoom(null);
  }, [rooms, roomSelected]);

  useEffect(() => {
    if (roomSelected && !filteredRooms.some((r) => r.id === roomSelected)) {
      setRoomSelected(null);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredRooms]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ps = new PerfectScrollbar(container);
    psRef.current = ps;

    return () => {
      psRef.current = null;
      if (ps) {
        ps.destroy();
      }
    };
  }, []);

  
  useEffect(() => {
    psRef.current?.update();
  }, [filteredRooms]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
    psRef.current?.update();
  }, [searchTerm, listView]);

  useEffect(() => {
    if (!player.geo) {
      window.API.Utils.getGeo().then(geo => {
        setPlayerField('geo', geo);
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container flexRow">
      <div className="flexCol flexGrow">
        <div className="roomlist-view">
          <PluginPanels place="roomList" />
          <Popup
            PopupComponent={popupComponent}
            popupComponentProps={popupProps}
            closePopup={closePopup}
          />
          {replayError && (
            <ConfirmDialog
              title={t("Can't open replay")}
              message={replayError}
              buttons={[{ label: t("Ok"), onClick: closeReplayError }]}
              onDismiss={closeReplayError}
            />
          )}
          <div className="dialog">
            <div>
              <h1>{t("Room list")}</h1>
              <p className="room-list-account">{t("Account: {name}", { name: activeAccount?.name ?? "" })}</p>
              <div className="room-search">
                <input
                  type="text"
                  placeholder={t("Search by name, ID or link...")}
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
                <select
                  value={listView.maxDistance}
                  onChange={handleMaxDistanceChange}
                  title={t("Maximum distance")}
                >
                  {DISTANCE_LIMITS.map((km) => (
                    <option key={km} value={km}>{km ? t("Up to {km} km", { km }) : t("Any distance")}</option>
                  ))}
                </select>
              </div>
            </div>
            <p>{t("Tip: Join rooms near you to reduce lag.")}</p>
            <p>{t("Tip: Right-click a room to copy its link.")}</p>
            <div className="splitter">
              <div className="list">
                <table className="header">
                  <colgroup>
                    <col></col>
                    <col></col>
                    <col></col>
                    <col></col>
                  </colgroup>
                  <thead>
                    <tr>
                      {sortableHeader("name", t("Name"))}
                      {sortableHeader("players", t("Players"))}
                      {sortableHeader("pass", t("Pass"))}
                      {sortableHeader("distance", t("Distance"))}
                    </tr>
                  </thead>
                </table>
                <div className="separator"></div>
                <div
                  ref={containerRef}
                  className="content"
                  data-hook="listscroll"
                >
                  <table>
                    <colgroup>
                      <col></col>
                      <col></col>
                      <col></col>
                      <col></col>
                    </colgroup>
                    <tbody data-hook="list">
                      {filteredRooms.length === 0 && rooms.length > 0 ? (
                        <tr>
                          <td colSpan={4} data-hook="no-results">
                            {t("No rooms match the search or the distance filter.")}
                            {parseRoomInput(searchTerm) && <button type="button" className="room-search__join" onClick={() => joinByInput(searchTerm)}>
                              {t("Join room {id} by link", { id: parseRoomInput(searchTerm).id })}
                            </button>}
                          </td>
                        </tr>
                      ) : (
                        filteredRooms.map((room) => (
                          <RoomListItem
                            key={room.id}
                            room={room}
                            isSelected={roomSelected === room.id}
                            onClick={handleRowClick}
                            onDoubleClick={handleRowDoubleClick}
                            onContextMenu={handleRowContextMenu}
                          />
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="buttons">
                <button data-hook="refresh" onClick={refresh}>
                  <i className="icon-cw"></i>
                  <div>{t("Refresh")}</div>
                </button>
                <button
                  data-hook="join"
                  onClick={handleJoinClick}
                  disabled={!roomSelected}
                >
                  <i className="icon-login"></i>
                  <div>{t("Join Room")}</div>
                </button>
                <button
                  data-hook="join-hidden"
                  onClick={handleJoinHidden}
                >
                  <Icon name="link" />
                  <div>{t("Link Join")}</div>
                </button>
                <button data-hook="create" onClick={showCreateRoom}>
                  <i className="icon-plus"></i>
                  <div>{t("Create Room")}</div>
                </button>
                <PluginButtons place="roomList" />
                <div className="spacer"></div>
                <button
                  onClick={goToSandbox}
                  data-hook="sandbox"
                >
                  <Icon name="target" />
                  <div>{t("Sandbox")}</div>
                </button>
                <div className="file-btn">
                  <label htmlFor="replayfile">
                    <Icon name="fast-forward" />
                    <div>{t("Replays")}</div>
                  </label>
                  <input
                    id="replayfile"
                    type="file"
                    accept=".hbr2"
                    data-hook="replayfile"
                    onChange={openReplay}
                  ></input>
                </div>
                <button onClick={handleSettings} data-hook="settings">
                  <i className="icon-cog"></i>
                  <div>{t("Settings")}</div>
                </button>
                <button onClick={handleAccounts} data-hook="accounts">
                  <Icon name="users" />
                  <div>{t("Accounts")}</div>
                </button>
                <button onClick={goToNameForm} data-hook="changenick">
                  <Icon name="pencil" />
                  <div>{t("Change Nick")}</div>
                </button>
              </div>
            </div>
            <p>{/* count all players of rooms */}</p>
            {toast && <div className="room-list-toast" role="status">{toast}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoomList;
