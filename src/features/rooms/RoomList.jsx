import { useState, useRef, useEffect, useMemo, memo, useCallback } from "react";
import PerfectScrollbar from "perfect-scrollbar";
import { getRooms } from "./rooms.service.js";
import { useNavigate } from "react-router-dom";
import SettingsPopup from "../../components/SettingsPopup.jsx";
import Popup from "../../components/Popup.jsx";
import InputDialog from "../../components/InputDialog.jsx";
import { usePlayerData } from "../../hooks/usePlayerData.jsx";
import { useHudProfiles } from "../game/hud/hudProfiles.js";
import AccountsPopup from "../accounts/AccountsPopup.jsx";
import HudOverlay from "../game/hud/HudOverlay.jsx";
import { copyText, getRoomLink, openRoomInNewInstance, parseRoomInput, roomMatchesSearch } from "./roomLink.js";

const RoomListItem = memo(({ room, isSelected, onClick, onDoubleClick, onContextMenu }) => {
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
      <td data-hook="pass">{room.data.password ? "Yes" : "No"}</td>
      <td>
        <div data-hook="flag" className={flagClass}></div>
        <span data-hook="distance">{Math.round(room.dist)}km</span>
      </td>
    </tr>
  );
});

function RoomList() {
  const { player, setPlayerField, activeAccount, switchAccount } = usePlayerData();
  const hudProfiles = useHudProfiles(player, setPlayerField);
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
  const [hudEditing, setHudEditing] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const hudPreviewRoomRef = useRef(null);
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

  const filteredRooms = useMemo(() => {
    if (!searchTerm.trim()) return rooms;
    return rooms.filter((room) => roomMatchesSearch(room, searchTerm));
  }, [rooms, searchTerm]);

  const handleRowClick = useCallback((roomId) => setRoomSelected(roomId), [setRoomSelected]);

  const handleRowDoubleClick = useCallback(async (roomId) => {
    const room = rooms.find(r => r.id === roomId);
    if (room?.data?.password) {
      const password = await promptUser({
        title: "Password required",
        message: "This room requires a password:",
        placeholder: "Enter password…",
        inputType: "password",
        submitText: "Join",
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
        title: "Password required",
        message: "This room requires a password:",
        placeholder: "Enter password…",
        inputType: "password",
        submitText: "Join",
      });
      if (password === null) return;
      navigate(`/JoinRoom/${roomSelected}`, { state: { password, roomName: room?.data?.name } });
    } else {
      navigate(`/JoinRoom/${roomSelected}`, { state: { roomName: room?.data?.name } });
    }
  }, [navigate, roomSelected, rooms, promptUser]);

  const handleAutoJoinClick = useCallback(async () => {
    const room = rooms.find(r => r.id === roomSelected);
    if (!room) return;

    let password = null;
    if (room.data.password) {
      password = await promptUser({
        title: "Password required",
        message: "This room requires a password:",
        placeholder: "Enter password…",
        inputType: "password",
        submitText: "Auto Join",
      });
      if (password === null) return;
    }

    navigate(`/JoinRoom/${roomSelected}`, {
      state: {
        password: password || null,
        autoJoin: true,
        roomName: room.data.name,
      },
    });
  }, [navigate, promptUser, roomSelected, rooms]);

  // A link or ID typed in Link Join, or pasted in the search box for a room the list does not show.
  const joinByInput = useCallback(async (input) => {
    const parsed = parseRoomInput(input);
    const roomId = parsed?.id || String(input || "").trim();
    if (!roomId) return;

    let password = null;
    if (parsed?.hasPassword) {
      password = await promptUser({
        title: "Room password",
        message: "Enter password below.\nLeave empty if none.",
        placeholder: "Password",
        inputType: "password",
        submitText: "Join",
      });
    }

    navigate(`/JoinRoom/${roomId}`, { state: { password: password || null } });
  }, [promptUser, navigate]);

  const handleJoinHidden = useCallback(async () => {
    const input = await promptUser({
      title: "Join hidden room",
      message: "Enter the room link or ID:",
      placeholder: "https://www.haxball.com/play?c=… or ID",
      submitText: "Next",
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
    if (isMountedRef.current) showToast(ok ? `${label} copied` : "Could not copy to clipboard");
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
    menu.append(new nw.MenuItem({ label: "Copy room link", click: () => copyAndNotify(getRoomLink(room.id), "Room link") }));
    menu.append(new nw.MenuItem({ label: "Copy room name", click: () => copyAndNotify(room.data.name, "Room name") }));
    menu.append(new nw.MenuItem({ type: "separator" }));
    menu.append(new nw.MenuItem({ label: "Join", click: () => handleRowDoubleClick(room.id) }));
    menu.append(new nw.MenuItem({ label: "Open in new instance", click: () => { if (!openRoomInNewInstance(room.id)) showToast("New instances need the tabs window"); } }));
    menu.popup(event.clientX, event.clientY);
  }, [rooms, copyAndNotify, handleRowDoubleClick, showToast]);

  const showCreateRoom = useCallback(() => navigate("/CreateRoom"), [navigate]);
  const openHudEditor = useCallback(() => {
    setPopupComponent(null);
    setPopupProps({});
    setHudEditing(true);
  }, []);
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === "node-haxball:open-hud-editor") openHudEditor();
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [openHudEditor]);
  const handleSettings = useCallback(() => {
    setPopupProps({ onOpenHudEditor: openHudEditor });
    setPopupComponent(()=>SettingsPopup);
  }, [openHudEditor]);
  const handleAccountSettings = useCallback((accountId) => {
    switchAccount(accountId);
    setPopupProps({ onOpenHudEditor: openHudEditor });
    setPopupComponent(() => SettingsPopup);
  }, [openHudEditor, switchAccount]);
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
        }
      });
    }
  }, [player.geo]);
  const goToNameForm = useCallback(() => navigate('/'), [navigate]);
  const goToHeadless = useCallback(() => navigate('/Headless'), [navigate]);
  const goToSandbox = useCallback(() => navigate('/CreateSandbox'), [navigate]);

  useEffect(() => {
    refresh();
  }, [refresh]);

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

  hudPreviewRoomRef.current = {
    currentPlayer: {
      id: 1,
      name: player.name || "Player preview",
      avatar: player.avatar,
      avatarNumber: player.avatar || 1,
      ping: null,
      team: { id: 1 },
      disc: { pos: { x: -12, y: 0 } },
    },
    players: [],
    renderer: { fps: () => null, inputLag: () => null, renderTime: () => null },
    stadium: { name: "Map preview" },
    state: {
      teamColors: [
        null,
        { angle: 0, text: 0xFFFFFF, inner: [0xE56E56, 0xFFFFFF] },
        { angle: 64, text: 0xFFFFFF, inner: [0x5689E5, 0x1D3F78, 0xFFFFFF] },
      ],
    },
    gameState: {
      redScore: 2,
      blueScore: 1,
      timeElapsed: 95,
      stadium: { name: "Map preview" },
      players: [],
      physicsState: { discs: [{ pos: { x: 0, y: 0 }, radius: 10 }] },
    },
  };
  hudPreviewRoomRef.current.players = [hudPreviewRoomRef.current.currentPlayer];
  hudPreviewRoomRef.current.gameState.players = hudPreviewRoomRef.current.players;
  
  useEffect(() => {
    psRef.current?.update();
  }, [filteredRooms]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
    psRef.current?.update();
  }, [searchTerm]);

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
      {hudEditing && <div className="hud-standalone-editor">
        <div className="hud-standalone-editor__field" aria-hidden="true" />
        <div className="hud-standalone-editor__note">Preview data · changes are saved to the active profile</div>
        <HudOverlay
          profiles={hudProfiles}
          mediaShortcuts={player.mediaShortcuts}
          hud={player.hud}
          onHudChange={(hud) => setPlayerField("hud", hud)}
          editMode
          onCloseEditor={() => setHudEditing(false)}
          roomRef={hudPreviewRoomRef}
          roomName="Room name preview"
          latency={null}
          handicap={0}
          extrapolation={player.extrapolation}
          keys={player.keys}
          geo={player.geo}
          matchStats={{ shots: { red: 4, blue: 2 }, streak: { teamId: 1, count: 2 }, goals: [], ballSpeed: 720 }}
        />
      </div>}
      <div className="flexCol flexGrow">
        <div className="roomlist-view">
          <Popup
            PopupComponent={popupComponent}
            popupComponentProps={popupProps}
            closePopup={closePopup}
          />
          <div className="dialog">
            <div>
              <h1>Room list</h1>
              <p className="room-list-account">Account: {activeAccount?.name}</p>
              <div className="room-search">
                <input
                  type="text"
                  placeholder="Search by name, ID or link..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
              </div>
            </div>
            <p>Tip: Join rooms near you to reduce lag.</p>
            <p>Tip: Right-click a room to copy its link.</p>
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
                      <td>Name</td>
                      <td>Players</td>
                      <td>Pass</td>
                      <td>Distance</td>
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
                            No rooms match "{searchTerm}"
                            {parseRoomInput(searchTerm) && <button type="button" className="room-search__join" onClick={() => joinByInput(searchTerm)}>
                              Join room {parseRoomInput(searchTerm).id} by link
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
                  <div>Refresh</div>
                </button>
                <button
                  data-hook="join"
                  onClick={handleJoinClick}
                  disabled={!roomSelected}
                >
                  <i className="icon-login"></i>
                  <div>Join Room</div>
                </button>
                <button
                  data-hook="auto-join"
                  onClick={handleAutoJoinClick}
                  disabled={!roomSelected}
                >
                  <i className="icon-login"></i>
                  <div>Auto Join</div>
                </button>
                <button
                  data-hook="join-hidden"
                  onClick={handleJoinHidden}
                >
                  <i className="icon-login"></i>
                  <div>Link Join</div>
                </button>
                <button data-hook="create" onClick={showCreateRoom}>
                  <i className="icon-plus"></i>
                  <div>Create Room</div>
                </button>
                <div className="spacer"></div>
                <button
                  onClick={goToSandbox}
                  data-hook="sandbox"
                >
                  <div>Sandbox</div>
                </button>
                <button
                  onClick={goToHeadless}
                  data-hook="headless"
                >
                  <div>Headless</div>
                </button>
                <div className="file-btn">
                  <label htmlFor="replayfile">
                    <i className="icon-play"></i>
                    <div>Replays</div>
                  </label>
                  <input
                    id="replayfile"
                    type="file"
                    accept=".hbr2"
                    data-hook="replayfile"
                  ></input>
                </div>
                <button onClick={handleSettings} data-hook="settings">
                  <i className="icon-cog"></i>
                  <div>Settings</div>
                </button>
                <button onClick={handleAccounts} data-hook="accounts">
                  <i className="icon-user"></i>
                  <div>Accounts</div>
                </button>
                <button onClick={goToNameForm} data-hook="changenick">
                  <i className="icon-cw"></i>
                  <div>Change Nick</div>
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
