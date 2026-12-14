import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { getRooms } from "./rooms.service.js";
import { copyText, getRoomLink, openRoomInNewInstance, parseRoomInput, roomMatchesSearch } from "./roomLink.js";
import { usePlayerData } from "../../hooks/usePlayerData.jsx";
import { claimSplit, clampSplitWidth, releaseSplit, startSplitDrag, useWindowSize } from "../game/splitScreen.js";

// The room list in a split-screen column, without leaving the room you are in. Joining another room
// leaves the current one and joins the new one. Right-click a room for more (new instance, copy link).
// Search takes a name, a room ID or a room link; "Link join" joins rooms the list does not show.

const WIDTH_KEY = "nhc.roomsSplitRatio";
const savedRatio = () => { const value = Number(localStorage.getItem(WIDTH_KEY)); return value > 0 && value < 1 ? value : null; };

export default function RoomsPanel({ onClose }) {
  const { player } = usePlayerData();
  const navigate = useNavigate();
  const windowSize = useWindowSize();
  const [rooms, setRooms] = useState(null);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [passwordFor, setPasswordFor] = useState(null);
  const [password, setPassword] = useState("");
  const [linkJoin, setLinkJoin] = useState(null); // { link, password } while the Link join form is open
  const [toast, setToast] = useState(null);
  const [ratio, setRatio] = useState(savedRatio);
  const [dragWidth, setDragWidth] = useState(null);
  const toastTimer = useRef(null);
  // The native menu must stay referenced while it is open: if it is garbage-collected (which happens
  // quickly while a game runs), choosing an item does nothing.
  const menuRef = useRef(null);
  const searchRef = useRef(null);
  const width = clampSplitWidth(dragWidth ?? (ratio ? ratio * windowSize.width : Math.min(520, windowSize.width * 0.36)), windowSize.width);

  useEffect(() => { claimSplit("rooms", "right", width); }, [width]);
  useEffect(() => () => releaseSplit("rooms"), []);

  const refresh = useCallback(() => {
    setRooms(null);
    if (!player.geo) { setRooms([]); return; }
    let cancelled = false;
    getRooms(player.geo).then((data) => { if (!cancelled) setRooms(data || []); }).catch(() => { if (!cancelled) setRooms([]); });
    return () => { cancelled = true; };
  }, [player.geo]);
  useEffect(() => refresh(), [refresh]);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const visible = useMemo(() => {
    return (rooms || []).filter((room) => roomMatchesSearch(room, search));
  }, [rooms, search]);

  const notify = (message) => {
    clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = setTimeout(() => setToast(null), 1800);
  };
  const copy = async (text, label) => notify((await copyText(text)) ? `${label} copied` : "Could not copy to clipboard");

  // Leaving the current room happens by itself: the game leaves when its page closes.
  const go = (room, roomPassword = null) => {
    onClose();
    navigate(`/JoinRoom/${room.id}`, { state: { password: roomPassword, autoJoin: true, roomName: room.data?.name } });
  };
  const openLinkJoin = (link = "") => { setPasswordFor(null); setLinkJoin({ link, password: "" }); };
  const linkTarget = linkJoin ? parseRoomInput(linkJoin.link) : null;
  const submitLinkJoin = (event) => {
    event.preventDefault();
    if (!linkTarget) return;
    const listed = rooms?.find((room) => room.id === linkTarget.id);
    go(listed || { id: linkTarget.id, data: {} }, linkJoin.password || null);
  };
  const join = (room) => {
    if (room.data.password) { setPasswordFor(room); setPassword(""); return; }
    go(room);
  };
  const newInstance = (room) => notify(openRoomInNewInstance(room.id) ? "Opening in a new instance…" : "New instances need the tabs window");

  const contextMenu = (event, room) => {
    const nw = window.nw;
    if (!nw?.Menu) return;
    event.preventDefault();
    setSelected(room.id);
    const menu = new nw.Menu();
    menuRef.current = menu;
    menu.append(new nw.MenuItem({ label: "Join (leaves this room)", click: () => join(room) }));
    menu.append(new nw.MenuItem({ label: "Open in new instance", click: () => newInstance(room) }));
    menu.append(new nw.MenuItem({ type: "separator" }));
    menu.append(new nw.MenuItem({ label: "Copy room link", click: () => copy(getRoomLink(room.id), "Room link") }));
    menu.append(new nw.MenuItem({ label: "Copy room name", click: () => copy(room.data.name, "Room name") }));
    menu.popup(event.clientX, event.clientY);
  };

  const dragEdge = (event) => startSplitDrag(event, "right", setDragWidth, (value) => {
    setDragWidth(null);
    const next = Math.round(value / window.innerWidth * 1000) / 1000;
    localStorage.setItem(WIDTH_KEY, String(next));
    setRatio(next);
  });
  const resetEdge = () => { localStorage.removeItem(WIDTH_KEY); setRatio(null); };

  // Keys typed here are for the panel, not the game.
  const keepKeys = (event) => {
    if (event.key === "Escape") { event.preventDefault(); if (linkJoin) setLinkJoin(null); else if (passwordFor) setPasswordFor(null); else onClose(); }
    event.stopPropagation();
  };

  return createPortal(<div className={`split-panel split-panel--right rooms-panel${dragWidth != null ? " dragging" : ""}`} style={{ width }} onKeyDown={keepKeys} onKeyUp={(event) => event.stopPropagation()}>
    <div className="rooms-panel__head">
      <strong>Rooms</strong>
      <span>{rooms ? `${visible.length}${search ? ` / ${rooms.length}` : ""}` : "…"}</span>
      <button type="button" className="rooms-panel__link" onClick={() => openLinkJoin()} title="Join a room by its link or ID, even if it is hidden"><i className="icon-login" /> Link join</button>
      <button type="button" onClick={refresh} title="Refresh"><i className="icon-cw" /></button>
      <button type="button" onClick={onClose} title="Close (Esc)"><i className="icon-cancel" /></button>
    </div>
    <input ref={searchRef} className="rooms-panel__search" type="search" placeholder="Search by name, ID or link" value={search} onChange={(event) => setSearch(event.target.value)} autoFocus />
    <div className="rooms-panel__list">
      {rooms === null && <div className="rooms-panel__empty">Loading rooms…</div>}
      {rooms !== null && !visible.length && <div className="rooms-panel__empty">
        {rooms.length ? "No room matches." : "No rooms found."}
        {parseRoomInput(search) && <button type="button" onClick={() => openLinkJoin(search.trim())}>Join room {parseRoomInput(search).id} by link</button>}
      </div>}
      {visible.map((room) => <div key={room.id} className={`rooms-panel__row${selected === room.id ? " selected" : ""}`}
        onClick={() => setSelected(room.id)} onDoubleClick={() => join(room)} onContextMenu={(event) => contextMenu(event, room)}>
        <span className="rooms-panel__name" title={room.data.name}>{room.data.password && <i className="icon-lock" />}{room.data.name}</span>
        <span className="rooms-panel__players">{room.data.players}/{room.data.maxPlayers}</span>
        <span className="rooms-panel__dist"><span className={`flagico f-${room.data.flag}`} />{Math.round(room.dist)}km</span>
        <button type="button" className="rooms-panel__join" onClick={(event) => { event.stopPropagation(); join(room); }}>Join</button>
      </div>)}
    </div>
    {linkJoin && <form className="rooms-panel__password rooms-panel__linkjoin" onSubmit={submitLinkJoin}>
      <span>Link join <small>(leaves this room)</small></span>
      <input type="text" placeholder="https://www.haxball.com/play?c=… or ID" value={linkJoin.link} onChange={(event) => setLinkJoin({ ...linkJoin, link: event.target.value })} autoFocus />
      <input type="password" placeholder={linkTarget?.hasPassword ? "Password (this room has one)" : "Password (leave empty if none)"} value={linkJoin.password} onChange={(event) => setLinkJoin({ ...linkJoin, password: event.target.value })} />
      <button type="submit" disabled={!linkTarget}>Join</button>
      <button type="button" onClick={() => setLinkJoin(null)}>Cancel</button>
    </form>}
    {passwordFor && <form className="rooms-panel__password" onSubmit={(event) => { event.preventDefault(); go(passwordFor, password || null); }}>
      <span>Password for <b>{passwordFor.data.name}</b></span>
      <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoFocus />
      <button type="submit">Join</button>
      <button type="button" onClick={() => setPasswordFor(null)}>Cancel</button>
    </form>}
    <div className="rooms-panel__foot">Double-click or Join: leaves this room and joins that one. Right-click: new instance, copy link. Search also takes a room ID or link.</div>
    {toast && <div className="rooms-panel__toast">{toast}</div>}
    <div className="split-edge" title="Drag to resize · double-click to reset" onPointerDown={dragEdge} onDoubleClick={resetEdge} />
  </div>, document.body);
}
