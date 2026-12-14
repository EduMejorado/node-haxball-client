import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { claimSplit, clampSplitWidth, releaseSplit, startSplitDrag, useActiveSplit, useWindowSize } from "../_shared/split.js";
import { controlShortVideos, enableShortVideoFrames, feedUrlOf, isLoggedIn, keepVolume, listenForPageKeys, openLoginWindow, recoverFeed, pauseAll, providerOf, returnKeysToGame, runInIsolatedFrame, secureFrame, stylePage, subscribeShortVideoCommands } from "./shortVideos.js";

// TikTok, Instagram Reels or YouTube Shorts while you play.
// - Login is required: until the site's session cookie exists, the feed stays closed and a login window
//   opens (once per app session; a button reopens it). It closes by itself as soon as you are in.
// - "On the HUD" floats like any other element; "Split screen" gives the video a full-height column and
//   shrinks the game (field, HUD and chat) to the rest of the window.
// - A shortcut hides it: videos pause, and in split screen the game takes the whole window again.

const MIN_PAGE_WIDTH = 420; // narrower than this, the sites cut their own login and welcome boxes
const promptedLogin = new Set();

/** The site, drawn at least MIN_PAGE_WIDTH wide and scaled down to the box. */
function SiteFrame({ url, width, height, frameRef, feedOf, keysToGame = false, clean = true, title }) {
  const localRef = useRef(null);
  const ref = frameRef || localRef;
  const cleanRef = useRef(clean);
  const pageWidth = Math.max(width, MIN_PAGE_WIDTH);
  const scale = width / pageWidth;

  // nwdisable / nwfaketop must be on the frame before it loads anything, so src is set here.
  useEffect(() => {
    const iframe = ref.current;
    if (!iframe) return undefined;
    secureFrame(iframe);
    iframe.src = url;
    if (!feedOf) return undefined;
    // The sites rebuild their pages while loading, so styling and key handling are re-applied for a while.
    let stopKeys = () => {};
    const memory = {};
    const apply = () => {
      stylePage(iframe, feedOf, cleanRef.current);
      recoverFeed(iframe, feedOf, memory);
      keepVolume(iframe);
      if (keysToGame) { stopKeys(); stopKeys = returnKeysToGame(iframe, window); }
      runInIsolatedFrame(iframe, "setup", feedOf, keysToGame, cleanRef.current); // pages in their own process (Instagram)
    };
    iframe.addEventListener("load", apply);
    const interval = setInterval(apply, 1500);
    const stopPageKeys = keysToGame ? listenForPageKeys(iframe, window) : () => {};
    return () => { iframe.removeEventListener("load", apply); clearInterval(interval); stopKeys(); stopPageKeys(); };
  }, [ref, url, feedOf, keysToGame]);

  // Clean screen switches on the page as it is, without reloading it.
  useEffect(() => {
    cleanRef.current = clean;
    if (!feedOf) return;
    stylePage(ref.current, feedOf, clean);
    runInIsolatedFrame(ref.current, "setup", feedOf, keysToGame, clean);
  }, [ref, feedOf, keysToGame, clean]);

  return <iframe ref={ref} title={title} allow="autoplay; fullscreen; encrypted-media; clipboard-write; picture-in-picture"
    style={{ width: pageWidth, height: Math.round(height / scale), transform: scale === 1 ? undefined : `scale(${scale})` }} />;
}

function LoginWindow({ title, hint, url, onClose }) {
  const { height } = useWindowSize();
  const boxHeight = Math.min(780, height - 60);
  return createPortal(<div className="hud-shorts-login">
    <div className="hud-shorts-login__box" style={{ height: boxHeight }}>
      <div className="hud-shorts-login__head">
        <div><strong>{title}</strong><small>{hint}</small></div>
        <button type="button" onClick={onClose} aria-label="Close">×</button>
      </div>
      <div className="hud-shorts-login__frame"><SiteFrame url={url} width={460} height={boxHeight - 74} title={title} /></div>
    </div>
  </div>, document.body);
}

/** Google and Instagram only log in in a real window: it opens next to the game and closes by itself once logged in. */
function SeparateLoginWindow({ provider, onClose }) {
  const winRef = useRef(null);
  const open = () => {
    try { winRef.current?.close(true); } catch { /* already closed */ }
    openLoginWindow(provider.loginUrl, `Log in to ${provider.label}`).then((win) => { winRef.current = win; });
  };
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current();
    return () => { try { winRef.current?.close(true); } catch { /* already closed */ } };
  }, []);
  return createPortal(<div className="hud-shorts-login">
    <div className="hud-shorts-login__box hud-shorts-login__box--small">
      <div className="hud-shorts-login__head">
        <div><strong>Log in to {provider.label}</strong><small>{provider.loginHint} {provider.label} only allows its login in a separate window: finish there, it closes by itself once you are in.</small></div>
        <button type="button" onClick={onClose} aria-label="Close">×</button>
      </div>
      <div className="hud-shorts-login__actions"><button type="button" onClick={open}>Open the login window again</button></div>
    </div>
  </div>, document.body);
}

function LoginCard({ provider, checking, onLogin }) {
  return <div className="hud-shorts-card">
    <strong>{provider.label}</strong>
    {checking ? <span>Checking your session…</span> : <>
      <span>Log in to watch {provider.label} here. Your session is saved in the client, so it is needed only once.</span>
      <button type="button" onClick={onLogin}>Log in</button>
    </>}
  </div>;
}

export default function ShortVideosWidget({ options = {}, onOptionsChange }) {
  const providerId = options.provider || "tiktok";
  const provider = providerOf(providerId);
  const split = options.placement === "split";
  const side = options.splitSide === "left" ? "left" : "right";
  const keysToGame = options.keysToGame !== false;
  const clean = options.cleanScreen !== false;
  const frameRef = useRef(null);
  const [supported] = useState(() => enableShortVideoFrames());
  const [hidden, setHidden] = useState(false);
  const [login, setLogin] = useState({ provider: providerId, state: "checking" });
  const [loginOpen, setLoginOpen] = useState(false);
  const [readout, setReadout] = useState(null);
  const readoutTimer = useRef(null);
  const windowSize = useWindowSize();
  const loginState = login.provider === providerId ? login.state : "checking";
  // Without a cookie API (plain browser) login cannot be checked, so it is not enforced.
  const showFeed = loginState === "in" || loginState === "unknown";

  // Login: checked now and every 2 s until the session cookie appears.
  useEffect(() => {
    if (!supported) return undefined;
    let stopped = false;
    let timer = null;
    const check = async () => {
      const result = await isLoggedIn(providerId);
      if (stopped) return;
      const state = result === null ? "unknown" : result ? "in" : "out";
      setLogin((current) => (current.provider === providerId && current.state === state ? current : { provider: providerId, state }));
      if (state === "out") timer = setTimeout(check, 2000);
    };
    check();
    return () => { stopped = true; clearTimeout(timer); };
  }, [providerId, supported]);

  // The login window opens by itself the first time a logged-out provider is shown, and closes when logged in.
  useEffect(() => {
    if (loginState === "out" && !promptedLogin.has(providerId)) { promptedLogin.add(providerId); setLoginOpen(true); }
    if (loginState === "in") setLoginOpen(false);
  }, [loginState, providerId]);

  useEffect(() => subscribeShortVideoCommands((action) => {
    if (action === "shortsShow") { setHidden((value) => !value); return; }
    if (action === "shortsClean") { onOptionsChange?.({ cleanScreen: !clean }); return; }
    if (hidden) return;
    controlShortVideos(frameRef.current, providerId, action).then((volume) => {
      if (typeof volume !== "number") return;
      setReadout(`Volume ${Math.round(volume * 100)}%`);
      clearTimeout(readoutTimer.current);
      readoutTimer.current = setTimeout(() => setReadout(null), 1200);
    });
  }), [providerId, hidden, clean, onOptionsChange]);
  useEffect(() => () => clearTimeout(readoutTimer.current), []);
  const readoutBadge = readout && <div className="hud-shorts-readout">{readout}</div>;

  // Split screen: the game view gives up a column on one side. Its width is dragged on the inner edge
  // and saved as a share of the window; the room list takes the column over while it is open.
  const activeSplit = useActiveSplit();
  const covered = split && activeSplit && activeSplit.id !== "shorts";
  const [dragWidth, setDragWidth] = useState(null);
  const defaultSplitWidth = Math.min(windowSize.height * 9 / 16, windowSize.width * 0.45);
  const savedSplitWidth = options.splitRatio ? options.splitRatio * windowSize.width : defaultSplitWidth;
  const splitWidth = clampSplitWidth(dragWidth ?? savedSplitWidth, windowSize.width);
  useEffect(() => {
    if (!split || hidden) return undefined;
    claimSplit("shorts", side, splitWidth);
    return undefined;
  }, [split, hidden, splitWidth, side]);
  useEffect(() => () => releaseSplit("shorts"), []);
  useEffect(() => { if (!split || hidden) releaseSplit("shorts"); }, [split, hidden]);
  useEffect(() => { if (hidden || covered) pauseAll(frameRef.current); }, [hidden, covered]);
  const dragEdge = (event) => startSplitDrag(event, side, setDragWidth, (width) => {
    setDragWidth(null);
    onOptionsChange?.({ splitRatio: Math.round(width / window.innerWidth * 1000) / 1000 });
  });
  const resetEdge = () => onOptionsChange?.({ splitRatio: null });

  const content = (width, height) => {
    if (!supported) return <div className="hud-shorts-card"><span>Short videos need the desktop client.</span></div>;
    if (!showFeed) return <LoginCard provider={provider} checking={loginState === "checking"} onLogin={() => setLoginOpen(true)} />;
    return <SiteFrame key={`${providerId}-${keysToGame}`} url={feedUrlOf(providerId, options.feed)} width={width} height={height} frameRef={frameRef} feedOf={providerId} keysToGame={keysToGame} clean={clean} title={provider.label} />;
  };
  const loginWindow = <>
    {loginOpen && loginState === "out" && (provider.loginInWindow
      ? <SeparateLoginWindow provider={provider} onClose={() => setLoginOpen(false)} />
      : <LoginWindow title={`Log in to ${provider.label}`} hint={`${provider.loginHint} This window closes by itself once you are in.`} url={provider.loginUrl} onClose={() => setLoginOpen(false)} />)}
  </>;

  if (split) {
    return <>
      <div className="hud-shorts-chip">{provider.label} · split screen ({side})</div>
      {createPortal(<div className={`hud-shorts-split hud-shorts-split--${side}${dragWidth != null ? " dragging" : ""}`} style={{ width: splitWidth, display: hidden || covered ? "none" : undefined }}>
        {content(splitWidth, windowSize.height)}
        {readoutBadge}
        <div className="split-edge" title="Drag to resize · double-click to reset" onPointerDown={dragEdge} onDoubleClick={resetEdge} />
      </div>, document.body)}
      {loginWindow}
    </>;
  }

  const width = options.width || 300;
  const height = Math.round(width * 16 / 9);
  return <div className={`hud-shorts${hidden ? " hud-shorts--hidden" : ""}`} style={{ width, height: hidden ? undefined : height }}>
    {hidden && <span className="hud-shorts__hidden">{provider.label} hidden · paused</span>}
    <div className="hud-shorts__body" style={hidden ? { display: "none" } : undefined}>{content(width, height)}{readoutBadge}</div>
    {loginWindow}
  </div>;
}
