// Short videos inside the client: TikTok, Instagram Reels or YouTube Shorts in a plain iframe.
//
// - These sites forbid being framed (X-Frame-Options / CSP frame-ancestors), so those response headers
//   are removed for their frames only, through NW.js's chrome.webRequest.
// - Every frame gets nwdisable (no Node.js for the site, even if package.json's node-remote is ever
//   widened again; it only allows localhost, the dev server) and nwfaketop (the site believes it is the
//   top window, so it never tries to break out of the frame).
// - The client runs with web security off, so the page's DOM is reachable from here: that is how the
//   widget tidies the page and controls the videos.
// - Login is checked from the site's session cookies with chrome.cookies.

export const SHORT_VIDEO_PROVIDERS = {
  tiktok: {
    label: "TikTok",
    feedUrl: "https://www.tiktok.com/foryou",
    feeds: { foryou: ["For You", "https://www.tiktok.com/foryou"], following: ["Following", "https://www.tiktok.com/following"] },
    loginUrl: "https://www.tiktok.com/login",
    cookieDomain: "tiktok.com",
    sessionCookies: ["sessionid", "sessionid_ss", "sid_tt"],
    loginHint: "Fastest: \"Use QR code\" and scan it with the TikTok app on your phone. Email, phone and Google work too.",
    css: `
[class*="--DivHeaderContainer"], [class*="--DivSideNavContainer"], [class*="--DivSideNavPlaceholderContainer"],
[class*="--DivBottomContainer"], [class*="--DivFloatingButtonContainer"], [class*="--DivGuideContainer"] { display: none !important; }
[class*="--BaseBodyContainer"], [class*="--DivMainContainer"] { padding: 0 !important; margin: 0 !important; min-width: 0 !important; max-width: none !important; }`,
  },
  reels: {
    label: "Instagram Reels",
    // Loaded straight into the frame, Instagram pages answer "page not available"; pageAgent then opens Reels from its menu.
    feedUrl: "https://www.instagram.com/",
    loginUrl: "https://www.instagram.com/accounts/login/?next=%2Freels%2F",
    cookieDomain: "instagram.com",
    sessionCookies: ["sessionid"],
    loginHint: "Log in with your Instagram username, email or phone. Instagram does not show Reels on the web without an account.",
    // Instagram does not complete its login inside a frame, so it opens in its own window.
    loginInWindow: true,
    css: `
div[role="navigation"], nav { display: none !important; }`,
  },
  shorts: {
    label: "YouTube Shorts",
    feedUrl: "https://www.youtube.com/shorts",
    loginUrl: "https://accounts.google.com/ServiceLogin?service=youtube&continue=https%3A%2F%2Fwww.youtube.com%2Fsignin%3Faction_handle_signin%3Dtrue%26next%3D%252Fshorts",
    cookieDomain: "youtube.com",
    sessionCookies: ["SAPISID", "__Secure-3PAPISID", "LOGIN_INFO"],
    loginHint: "Log in with your Google account. Your YouTube recommendations and likes come with it.",
    // Google refuses to show its login inside a frame, so it opens in its own window.
    loginInWindow: true,
    css: `
#masthead-container, #guide, tp-yt-app-drawer, ytd-mini-guide-renderer, #guide-content { display: none !important; }
ytd-app { --ytd-masthead-height: 0px !important; }
#page-manager { margin: 0 !important; }`,
  },
};

export const providerOf = (id) => SHORT_VIDEO_PROVIDERS[id] || SHORT_VIDEO_PROVIDERS.tiktok;

/** The feed URL for a provider, honouring the chosen TikTok feed. */
export function feedUrlOf(providerId, feed) {
  const provider = providerOf(providerId);
  return provider.feeds?.[feed]?.[1] || provider.feedUrl;
}

const FRAME_DOMAINS = ["tiktok.com", "instagram.com", "facebook.com", "youtube.com", "google.com", "apple.com"];
const FRAME_BLOCKING_HEADERS = /^(x-frame-options|content-security-policy|content-security-policy-report-only|cross-origin-opener-policy|cross-origin-embedder-policy)$/i;
let framesEnabled = false;

/** Lets the providers load inside an iframe. False where chrome.webRequest is missing (plain browser). */
export function enableShortVideoFrames() {
  if (framesEnabled) return true;
  const webRequest = globalThis.chrome?.webRequest;
  if (!webRequest?.onHeadersReceived) return false;
  try {
    webRequest.onHeadersReceived.addListener(
      (details) => ({ responseHeaders: details.responseHeaders.filter((header) => !FRAME_BLOCKING_HEADERS.test(header.name)) }),
      { urls: FRAME_DOMAINS.flatMap((domain) => [`*://${domain}/*`, `*://*.${domain}/*`]), types: ["sub_frame"] },
      ["blocking", "responseHeaders", "extraHeaders"],
    );
    framesEnabled = true;
  } catch {
    return false;
  }
  return true;
}

// ---- Login in its own window (Google) ----

/** Opens url in a separate client window; resolves the NW window (or null). Remote pages get no Node.js there: node-remote only allows localhost. */
export function openLoginWindow(url, title) {
  const nwWindow = globalThis.nw?.Window;
  if (!nwWindow?.open) { window.open(url, "_blank", "width=500,height=720"); return Promise.resolve(null); }
  return new Promise((resolve) => {
    try { nwWindow.open(url, { width: 500, height: 720, title, focus: true }, (win) => resolve(win || null)); } catch { resolve(null); }
  });
}

/** Attributes every provider iframe needs: no Node.js for the site, and no breaking out of the frame. */
export function secureFrame(iframe) {
  if (!iframe) return;
  iframe.setAttribute("nwdisable", "");
  iframe.setAttribute("nwfaketop", "");
}

/** Resolves true when the provider's session cookie is there, null when cookies cannot be read. */
export function isLoggedIn(providerId) {
  const provider = providerOf(providerId);
  const cookies = globalThis.chrome?.cookies;
  if (!cookies?.getAll) return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      cookies.getAll({ domain: provider.cookieDomain }, (list) => resolve((list || []).some((cookie) => provider.sessionCookies.includes(cookie.name) && cookie.value)));
    } catch {
      resolve(null);
    }
  });
}

// ---- Commands from shortcuts to the widget ----

const commandListeners = new Set();
export function subscribeShortVideoCommands(listener) {
  commandListeners.add(listener);
  return () => commandListeners.delete(listener);
}
/** Runs an action on the widget; false when no short-video widget is on screen. */
export function sendShortVideoCommand(action) {
  commandListeners.forEach((listener) => listener(action));
  return commandListeners.size > 0;
}

// ---- Page control ----

const BASE_CSS = `
html, body { overflow: hidden !important; background: #000 !important; scrollbar-width: none !important; }
::-webkit-scrollbar { display: none !important; }`;

function frameDocument(iframe) {
  try { return iframe?.contentWindow?.document || null; } catch { return null; }
}

/**
 * Clean screen: hides the site's menus, search and side bars so only the videos show. Off, the full site
 * shows (search, profiles, comments). Matched on class and element names: if a site renames them, its
 * menus just show again.
 */
export function stylePage(iframe, providerId, clean = true) {
  const doc = frameDocument(iframe);
  if (!doc?.head) return;
  const existing = doc.getElementById("nhc-short-video-css");
  if (!clean) { existing?.remove(); return; }
  if (existing) return;
  const style = doc.createElement("style");
  style.id = "nhc-short-video-css";
  style.textContent = BASE_CSS + providerOf(providerId).css;
  doc.head.appendChild(style);
}

/**
 * TikTok's For You feed sometimes answers "Something went wrong" inside a frame while Following works.
 * Then its Refresh button is pressed once and, if that does not help, Following is opened.
 * Called on every styling pass (about every 1.5 s); `memory` keeps the count per frame.
 */
export function recoverFeed(iframe, providerId, memory) {
  if (providerId !== "tiktok") return;
  const doc = frameDocument(iframe);
  if (!doc) return;
  const error = doc.querySelector('[class*="--DivErrorContainer"]');
  if (!error || doc.querySelector("video")) { memory.errors = 0; return; }
  memory.errors = (memory.errors || 0) + 1;
  if (memory.errors === 2 && !memory.retried) { memory.retried = true; error.querySelector("button")?.click(); }
  else if (memory.errors >= 5 && !memory.reloaded) { memory.errors = 0; memory.reloaded = true; doc.location.reload(); }
  else if (memory.errors >= 5 && !doc.location.pathname.startsWith("/following")) { memory.errors = 0; doc.location.replace("https://www.tiktok.com/following"); }
}

/** The video in view: the one playing, else the one taking most of the frame. */
function currentVideo(doc) {
  const videos = [...doc.querySelectorAll("video")];
  const playing = videos.find((video) => !video.paused && !video.ended);
  if (playing) return playing;
  const height = doc.defaultView?.innerHeight || 1;
  let best = null, bestShown = 0;
  for (const video of videos) {
    const rect = video.getBoundingClientRect();
    const shown = Math.max(0, Math.min(rect.bottom, height) - Math.max(rect.top, 0));
    if (shown > bestShown) { best = video; bestShown = shown; }
  }
  return best;
}

function scrollParent(element) {
  for (let node = element?.parentElement; node; node = node.parentElement) {
    const style = node.ownerDocument.defaultView.getComputedStyle(node);
    if (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 10) return node;
  }
  return element?.ownerDocument?.scrollingElement || null;
}

const clickable = (button) => button && !button.disabled && !String(button.className).includes("disabled") && button.getAttribute("aria-disabled") !== "true";

function goTo(doc, providerId, direction) {
  const next = direction > 0;
  let button = null;
  if (providerId === "tiktok") {
    const buttons = doc.querySelectorAll('[class*="--DivFeedNavigationContainer"] button');
    if (buttons.length >= 2) button = next ? buttons[buttons.length - 1] : buttons[0];
  } else if (providerId === "shorts") {
    button = doc.querySelector(next ? "#navigation-button-down button" : "#navigation-button-up button");
  }
  if (clickable(button)) { button.click(); return; }
  // Fallback: scroll the feed by one screen, which every one of these feeds snaps to.
  const scroller = scrollParent(currentVideo(doc));
  scroller?.scrollBy({ top: (next ? 1 : -1) * scroller.clientHeight, behavior: "smooth" });
}

function tiktokButton(doc, video, hook) {
  const scope = video?.closest?.("article") || doc;
  const holder = scope.querySelector(`[data-e2e="${hook}"]`) || doc.querySelector(`[data-e2e="${hook}"]`);
  return holder?.tagName === "BUTTON" ? holder : holder?.querySelector("button") || holder;
}

/** Pauses every video, e.g. when the widget is hidden. */
export function pauseAll(iframe) {
  const doc = frameDocument(iframe);
  if (!doc) { runInIsolatedFrame(iframe, "pauseAll"); return; }
  doc.querySelectorAll("video").forEach((video) => { if (!video.paused) video.pause(); });
}

/**
 * Runs a shortcut action on the page. Volume actions resolve to the new volume (0–1) for the widget's
 * on-screen readout; the rest to undefined.
 */
export async function controlShortVideos(iframe, providerId, action) {
  const doc = frameDocument(iframe);
  if (!doc) return runInIsolatedFrame(iframe, action, providerId);
  const video = currentVideo(doc);
  if (action === "shortsVolumeUp" || action === "shortsVolumeDown") return changeVolume(doc, providerId, video, action === "shortsVolumeUp" ? 1 : -1);
  if (action === "shortsNext") goTo(doc, providerId, 1);
  else if (action === "shortsPrevious") goTo(doc, providerId, -1);
  else if (action === "shortsPause") {
    // TikTok's own buttons keep its player state in step; elsewhere the video element is enough.
    const button = providerId === "tiktok" && tiktokButton(doc, video, "anchoring-playback-control-play");
    if (button) button.click();
    else if (video) { if (video.paused) video.play().catch(() => {}); else video.pause(); }
  } else if (action === "shortsMute") {
    const button = providerId === "tiktok" && tiktokButton(doc, video, "cinema-playback-control-volume");
    if (button) button.click();
    else if (video) video.muted = !video.muted;
  }
}

const VOLUME_STEP = 0.1;

// The new volume goes on every video of the page, and is remembered so the next videos start with it.
// TikTok keeps its own volume in localStorage ("webapp-video-mute") and sets it on each new video, so
// that entry is updated too and its slider stays in step.
function changeVolume(doc, providerId, video, direction) {
  const win = doc.defaultView;
  const from = video ? (video.muted ? 0 : video.volume) : (win.__nhcVolume ?? 1);
  const volume = Math.round(Math.min(1, Math.max(0, from + direction * VOLUME_STEP)) * 100) / 100;
  win.__nhcVolume = volume;
  doc.querySelectorAll("video").forEach((item) => { item.volume = volume; item.muted = volume === 0; });
  if (providerId === "tiktok") {
    try { win.localStorage.setItem("webapp-video-mute", JSON.stringify({ muted: volume === 0, volume })); } catch { /* storage blocked */ }
  }
  return volume;
}

/**
 * Keeps every video at the volume last set with the shortcuts: TikTok puts its own back on each new
 * video. A change made on the page with the mouse (its slider) becomes the new volume instead.
 */
export function keepVolume(iframe) {
  const doc = frameDocument(iframe);
  const win = doc?.defaultView;
  if (!win || win.__nhcVolume == null) return;
  if (!doc.__nhcVolumeHooks) {
    doc.__nhcVolumeHooks = true;
    // Only while a mouse button is down (and just after), and only on the video already playing: the
    // reset TikTok makes on a video that is just starting is not taken for a choice.
    doc.addEventListener("pointerdown", () => { win.__nhcPressed = true; }, true);
    doc.addEventListener("pointerup", () => { win.__nhcPressed = false; win.__nhcReleasedAt = Date.now(); }, true);
    doc.addEventListener("volumechange", (event) => {
      const byMouse = win.__nhcPressed || Date.now() - (win.__nhcReleasedAt || 0) < 500;
      if (byMouse && !event.target.paused && event.target.currentTime > 0.5) win.__nhcVolume = event.target.volume;
    }, true);
  }
  doc.querySelectorAll("video").forEach((video) => {
    if (Math.abs(video.volume - win.__nhcVolume) > 0.005) video.volume = win.__nhcVolume;
  });
}

const isEditable = (target) => target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
const FORWARDED = ["key", "code", "keyCode", "which", "location", "repeat", "ctrlKey", "altKey", "shiftKey", "metaKey"];

/**
 * After a click on the video, keyboard focus sits in the site and the player would stop moving. Keys
 * pressed there (outside the site's text boxes, so search and comments still work) go back to the game.
 */
export function returnKeysToGame(iframe, gameWindow) {
  const doc = frameDocument(iframe);
  if (!doc || doc.__nhcKeysToGame) return () => {};
  const forward = (event) => {
    if (isEditable(event.target)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const init = {};
    FORWARDED.forEach((name) => { init[name] = event[name]; });
    forwardKeyToGame(event.type, init, gameWindow);
  };
  doc.addEventListener("keydown", forward, true);
  doc.addEventListener("keyup", forward, true);
  doc.__nhcKeysToGame = true;
  return () => {
    doc.removeEventListener("keydown", forward, true);
    doc.removeEventListener("keyup", forward, true);
    doc.__nhcKeysToGame = false;
  };
}

/** Replays a key from a site's page on the game, as if it had been pressed there. */
export function forwardKeyToGame(type, init, gameWindow) {
  if (type !== "keydown" && type !== "keyup") return;
  const clean = { bubbles: true, cancelable: true };
  FORWARDED.forEach((name) => { if (["string", "number", "boolean"].includes(typeof init?.[name])) clean[name] = init[name]; });
  const gameDocument = gameWindow.document;
  gameDocument.querySelector("canvas")?.focus();
  (gameDocument.activeElement || gameDocument.body).dispatchEvent(new gameWindow.KeyboardEvent(type, clean));
}

// --- Isolated pages ---------------------------------------------------------------------------------
// Instagram asks for its own process ("Origin-Agent-Cluster"), so its page cannot be reached from here.
// Keeping it apart is also what keeps it off the game's thread. chrome.scripting runs pageAgent inside
// that frame instead: the same styling, Reels opening, controls and key forwarding, sent across.

let tabIdPromise = null;
const hostOf = (url) => { try { return new URL(url).hostname; } catch { return ""; } };

async function isolatedFrameTarget(iframe) {
  tabIdPromise ||= new Promise((resolve) => globalThis.chrome.tabs.getCurrent((tab) => resolve(tab?.id ?? null)));
  const tabId = await tabIdPromise;
  if (tabId == null) return null;
  const frames = await new Promise((resolve) => globalThis.chrome.webNavigation.getAllFrames({ tabId }, resolve)) || [];
  const own = frames.find((frame) => frame.url === window.location.href);
  const site = hostOf(iframe.src).split(".").slice(-2).join(".");
  const frame = site && frames.find((frame) => (!own || frame.parentFrameId === own.frameId) && hostOf(frame.url).endsWith(site));
  return frame ? { tabId, frameIds: [frame.frameId] } : null;
}

/** Runs pageAgent(command) inside the iframe's page when that page lives in its own process. */
export async function runInIsolatedFrame(iframe, command, providerId = "", keysToGame = false, clean = true) {
  if (!iframe || frameDocument(iframe) || !globalThis.chrome?.scripting || !globalThis.chrome.webNavigation) return;
  try {
    const target = await isolatedFrameTarget(iframe);
    if (target) return (await globalThis.chrome.scripting.executeScript({ target, func: pageAgent, args: [command, providerId, clean ? BASE_CSS + (SHORT_VIDEO_PROVIDERS[providerId]?.css || "") : "", keysToGame] }))?.[0]?.result;
  } catch { /* the page is between loads */ }
}

/** Keys a page sent with pageAgent's forwarding come back here, from that iframe only. */
export function listenForPageKeys(iframe, gameWindow) {
  const onMessage = (event) => {
    if (event.source !== iframe.contentWindow || event.data?.type !== "nhc-shorts-key") return;
    forwardKeyToGame(event.data.eventType, event.data.init, gameWindow);
  };
  gameWindow.addEventListener("message", onMessage);
  return () => gameWindow.removeEventListener("message", onMessage);
}

// Runs inside the site's page (chrome.scripting serialises it): it must not use anything from this module.
function pageAgent(command, providerId, css, keysToGame) {
  const doc = document;
  const videos = [...doc.querySelectorAll("video")];
  const current = () => {
    const playing = videos.find((video) => !video.paused && !video.ended);
    if (playing) return playing;
    let best = null, bestShown = 0;
    for (const video of videos) {
      const rect = video.getBoundingClientRect();
      const shown = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0));
      if (shown > bestShown) { best = video; bestShown = shown; }
    }
    return best;
  };
  const scroller = () => {
    for (let node = current()?.parentElement; node; node = node.parentElement) {
      if (/(auto|scroll)/.test(getComputedStyle(node).overflowY) && node.scrollHeight > node.clientHeight + 10) return node;
    }
    return doc.scrollingElement;
  };

  if (command === "setup") {
    if (!css) doc.getElementById("nhc-short-video-css")?.remove();
    else if (doc.head && !doc.getElementById("nhc-short-video-css")) {
      const style = doc.createElement("style");
      style.id = "nhc-short-video-css";
      style.textContent = css;
      doc.head.appendChild(style);
    }
    if (keysToGame && !window.__nhcKeys) {
      window.__nhcKeys = true;
      const names = ["key", "code", "keyCode", "which", "location", "repeat", "ctrlKey", "altKey", "shiftKey", "metaKey"];
      const forward = (event) => {
        const target = event.target;
        if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const init = {};
        names.forEach((name) => { init[name] = event[name]; });
        parent.postMessage({ type: "nhc-shorts-key", eventType: event.type, init }, "*");
      };
      doc.addEventListener("keydown", forward, true);
      doc.addEventListener("keyup", forward, true);
    }
    if (window.__nhcVolume != null) videos.forEach((video) => { if (Math.abs(video.volume - window.__nhcVolume) > 0.005) video.volume = window.__nhcVolume; });
    // Instagram: a page loaded straight into the frame shows "page not available", whatever the
    // address, while its own links work. A few seconds after each load, its Reels link is clicked.
    if (providerId === "reels" && doc.body) {
      const now = Date.now();
      window.__nhcLoadedAt ||= now;
      const unavailable = /no est[aá] disponible|isn't available|not available/i.test(doc.body.innerText.slice(0, 300));
      if (location.pathname.startsWith("/reels") && !unavailable) return;
      if (now - window.__nhcLoadedAt < 4000 || now - (window.__nhcClickedAt || 0) < 4000) return;
      const link = [...doc.querySelectorAll("a[href]")].find((a) => /^\/reels\/?$/.test(a.getAttribute("href")));
      if (link) { window.__nhcClickedAt = now; link.click(); }
    }
    return;
  }
  const video = current();
  if (command === "pauseAll") videos.forEach((item) => { if (!item.paused) item.pause(); });
  else if (command === "shortsNext" || command === "shortsPrevious") {
    const box = scroller();
    box?.scrollBy({ top: (command === "shortsNext" ? 1 : -1) * box.clientHeight, behavior: "smooth" });
  } else if (command === "shortsPause" && video) { if (video.paused) video.play().catch(() => {}); else video.pause(); }
  else if (command === "shortsMute" && video) video.muted = !video.muted;
  else if (command === "shortsVolumeUp" || command === "shortsVolumeDown") {
    const from = video ? (video.muted ? 0 : video.volume) : (window.__nhcVolume ?? 1);
    const volume = Math.round(Math.min(1, Math.max(0, from + (command === "shortsVolumeUp" ? 0.1 : -0.1))) * 100) / 100;
    window.__nhcVolume = volume;
    videos.forEach((item) => { item.volume = volume; item.muted = volume === 0; });
    return volume;
  }
}
