// hud: built from plugins-src/hud of haxballcito 2.0.2 (npm run build:plugins). Edit the sources, not this file.
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target2, all) => {
  for (var name in all)
    __defProp(target2, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// plugins-src/hud/plugin.jsx
var plugin_exports = {};
__export(plugin_exports, {
  default: () => plugin_default
});
module.exports = __toCommonJS(plugin_exports);

// plugins-src/_shared/react.js
var R = () => globalThis.__nodeHaxballClientUi.React;
var useState = (...a) => R().useState(...a);
var useEffect = (...a) => R().useEffect(...a);
var useLayoutEffect = (...a) => R().useLayoutEffect(...a);
var useRef = (...a) => R().useRef(...a);
var useMemo = (...a) => R().useMemo(...a);
var useCallback = (...a) => R().useCallback(...a);
var useSyncExternalStore = (...a) => R().useSyncExternalStore(...a);
var memo = (type, compare = null) => ({ $$typeof: /* @__PURE__ */ Symbol.for("react.memo"), type, compare });
var forwardRef = (render) => ({ $$typeof: /* @__PURE__ */ Symbol.for("react.forward_ref"), render });

// plugins-src/_shared/react-dom.js
var D = () => globalThis.__nodeHaxballClientUi.ReactDOM;
var createPortal = (...a) => D().createPortal(...a);
var createRoot = (...a) => D().createRoot(...a);

// plugins-src/hud/hud.css
var hud_default = `.hud-overlay {
    position: absolute;
    inset: 0;
    z-index: 2;
    overflow: hidden;
    pointer-events: none;
    /* Isolate HUD layout/paint from the rest of the page so widget updates stay cheap. */
    contain: strict;
    font-family: "Open Sans", Arial, sans-serif
}

/*
 * No CSS animations or transitions in the HUD while playing. The app runs with
 * --disable-frame-rate-limit and --disable-gpu-vsync, so any running animation makes the
 * compositor produce frames uncapped (hundreds per second), competing with the game's own
 * frames. The 50 ms key-press transition alone doubled the presented frame rate during play.
 */
.hud-overlay:not(.hud-overlay--editing),
.hud-overlay:not(.hud-overlay--editing) * {
    transition: none !important;
    animation: none !important
}

.hud-overlay--editing {
    z-index: 1100;
    pointer-events: auto;
    background: rgba(0, 0, 0, .22);
    background-image:
        linear-gradient(rgba(255, 255, 255, .035) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, .035) 1px, transparent 1px);
    background-size: 24px 24px
}

.hud-standalone-editor {
    position: fixed;
    inset: 0;
    z-index: 2100;
    overflow: hidden;
    background: #173f24
}

.hud-standalone-editor__field {
    position: absolute;
    inset: 5%;
    border: 2px solid rgba(255,255,255,.32);
    border-radius: 8px;
    background:
        radial-gradient(circle at center, transparent 0 64px, rgba(255,255,255,.26) 65px 66px, transparent 67px),
        linear-gradient(90deg, transparent calc(50% - 1px), rgba(255,255,255,.26) 50%, transparent calc(50% + 1px)),
        repeating-linear-gradient(90deg, rgba(255,255,255,.025) 0 9%, rgba(0,0,0,.025) 9% 18%)
}

.hud-standalone-editor__note {
    position: absolute;
    left: 50%;
    bottom: 12px;
    z-index: 2200;
    transform: translateX(-50%);
    padding: 6px 12px;
    border-radius: 16px;
    color: var(--text-secondary);
    background: var(--bg-primary);
    box-shadow: 0 2px 8px rgba(0,0,0,.35);
    font-size: 11px;
    white-space: nowrap;
    pointer-events: none
}

.hud-widget {
    position: absolute;
    transform-origin: top left;
    min-height: 30px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 7px;
    max-width: 520px;
    padding: 7px 10px;
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 6px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .28);
    white-space: nowrap;
    font-size: 13px;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    user-select: none;
    pointer-events: none;
    contain: layout style
}

.hud-widget-group-background {
    position: absolute;
    box-sizing: border-box;
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .28);
    pointer-events: none
}

.hud-overlay--editing .hud-widget-group-background {
    outline: 1px solid rgba(142, 210, 171, .34)
}

.hud-widget--grouped {
    border-color: transparent;
    box-shadow: none
}

.hud-widget--no-background {
    border-color: transparent;
    box-shadow: none
}

.hud-overlay--editing .hud-widget.selected.hud-widget--no-background {
    box-shadow: none
}

.hud-widget__content {
    display: flex;
    align-items: center;
    gap: 7px
}

.hud-widget__content>span:not(.hud-widget__icon):not(.hud-avatar):not(.hud-shirt) {
    display: inline-flex;
    align-items: baseline;
    gap: 4px
}

.hud-widget__content small {
    color: inherit;
    opacity: .62;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: .06em
}

.hud-overlay--editing .hud-widget {
    cursor: move;
    pointer-events: auto;
    outline: 1px dashed rgba(255, 255, 255, .45)
}

.hud-overlay--editing .hud-widget.selected {
    outline: 2px solid var(--text-notice);
    box-shadow: 0 0 0 4px rgba(142, 210, 171, .18)
}

.hud-widget--hidden {
    filter: grayscale(1)
}

.hud-widget__label {
    color: inherit;
    opacity: .62;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: .08em
}

.hud-widget__icon {
    font-size: 16px
}

.hud-widget--match {
    gap: 9px;
    font-size: 14px
}

.hud-match-red {
    color: var(--team-red-text)
}

.hud-match-blue {
    color: var(--team-blue-text)
}

.hud-widget--keystrokes {
    display: block;
    padding: 5px
}

.hud-widget--keystrokes .hud-widget__content {
    display: block
}

.hud-widget--music {
    min-width: 220px;
    max-width: 330px
}

.hud-widget--music .hud-widget__content {
    min-width: 0;
    width: 100%
}

.hud-music {
    display: flex;
    align-items: center;
    min-width: 0;
    width: 100%;
    gap: 9px
}

.hud-music__artwork {
    width: 42px;
    height: 42px;
    flex: 0 0 42px;
    border-radius: 4px;
    object-fit: cover;
    background: rgba(255,255,255,.08)
}

.hud-music__artwork--placeholder,
.hud-music__note {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--text-notice);
    font-size: 20px
}

.hud-music__copy,
.hud-music--empty>span:last-child {
    display: grid;
    min-width: 0;
    gap: 3px
}

.hud-music__copy strong,
.hud-music__copy>span,
.hud-music__copy em {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap
}

.hud-music__copy>span {
    opacity: .8;
    font-size: 11px
}

.hud-music__copy em {
    opacity: .58;
    font-size: 10px;
    font-style: normal
}

.hud-widget--shorts .hud-widget__content {
    padding: 0
}

.hud-shorts {
    position: relative;
    overflow: hidden;
    border-radius: 8px;
    background: #000
}

.hud-shorts__body {
    position: relative;
    width: 100%;
    height: 100%
}

.hud-shorts iframe,
.hud-shorts-split iframe,
.hud-shorts-login iframe {
    display: block;
    border: 0;
    transform-origin: 0 0;
    pointer-events: auto;
    background: #000
}

.hud-overlay--editing .hud-shorts iframe,
.hud-overlay--editing .hud-shorts-card {
    pointer-events: none
}

.hud-shorts--hidden {
    background: rgba(0, 0, 0, .55)
}

.hud-shorts__hidden {
    display: block;
    padding: 6px 10px;
    font-size: 11px;
    opacity: .8
}

.hud-shorts-card {
    pointer-events: auto;
    white-space: normal;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    height: 100%;
    min-height: 120px;
    padding: 16px;
    text-align: center;
    font-size: 12px;
    color: #fff;
    background: #0b0d0f
}

.hud-shorts-card strong {
    font-size: 15px
}

.hud-shorts-card button,
.hud-shorts-login__head button {
    border: 0;
    border-radius: 6px;
    background: var(--text-notice, #8ed2ab);
    color: #111;
    font-weight: 700;
    cursor: pointer
}

.hud-shorts-card button {
    padding: 7px 22px
}

.hud-shorts-split {
    position: fixed;
    top: 0;
    bottom: 0;
    z-index: 5;
    overflow: hidden;
    background: #000
}

.hud-shorts-split--right,
.split-panel--right {
    right: 0
}

.hud-shorts-split--left,
.split-panel--left {
    left: 0
}

.hud-shorts-split--right>.split-edge,
.split-panel--right>.split-edge {
    left: 0
}

.hud-shorts-split--left>.split-edge,
.split-panel--left>.split-edge {
    right: 0
}

.hud-shorts-chip {
    display: none;
    padding: 6px 10px;
    font-size: 11px;
    white-space: nowrap
}

.hud-overlay--editing .hud-shorts-chip {
    display: block
}

.hud-shorts-login {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, .6)
}

.hud-shorts-login__box--small {
    height: auto
}

.hud-shorts-login__box--small .hud-shorts-login__head {
    height: auto
}

.hud-shorts-login__actions {
    padding: 0 12px 14px
}

.hud-shorts-login__actions button {
    width: 100%;
    padding: 8px;
    border: 0;
    border-radius: 6px;
    background: var(--text-notice, #8ed2ab);
    color: #111;
    font-weight: 700;
    cursor: pointer
}

.hud-shorts-login__box {
    display: flex;
    flex-direction: column;
    width: 460px;
    overflow: hidden;
    border-radius: 10px;
    background: #111619;
    box-shadow: 0 10px 40px rgba(0, 0, 0, .6)
}

.hud-shorts-login__head {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    height: 74px;
    padding: 10px 12px;
    box-sizing: border-box;
    color: #fff
}

.hud-shorts-login__head div {
    flex: 1;
    min-width: 0
}

.hud-shorts-login__head small {
    display: block;
    margin-top: 3px;
    font-size: 11px;
    line-height: 1.3;
    opacity: .75
}

.hud-shorts-login__head button {
    width: 26px;
    height: 26px;
    font-size: 16px;
    line-height: 1
}

.hud-shorts-login__frame {
    flex: 1;
    overflow: hidden;
    background: #fff
}

.hud-picker-sample__shorts i {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 36px;
    border-radius: 4px;
    background: #000;
    color: #fff;
    font-style: normal;
    font-size: 11px;
    text-shadow: -1px -1px 0 #25f4ee, 1px 1px 0 #fe2c55
}

.media-shortcuts__group {
    display: block;
    margin-top: 12px
}

.hud-radar {
    display: block
}

.hud-widget--radar .hud-widget__content {
    padding: 0
}

.hud-picker-sample__radar {
    position: relative;
    display: block;
    width: 64px;
    height: 34px;
    border: 1px solid rgba(255, 255, 255, .45);
    border-radius: 3px;
    background: linear-gradient(90deg, transparent calc(50% - .5px), rgba(255, 255, 255, .45) calc(50% - .5px), rgba(255, 255, 255, .45) calc(50% + .5px), transparent calc(50% + .5px)), rgba(70, 120, 70, .45)
}

.hud-picker-sample__radar i {
    position: absolute;
    width: 6px;
    height: 6px;
    margin: -3px 0 0 -3px;
    border-radius: 50%
}

.hud-picker-sample__radar .r {
    background: #E56E56
}

.hud-picker-sample__radar .b {
    background: #5689E5
}

.hud-picker-sample__radar .ball {
    width: 4px;
    height: 4px;
    margin: -2px 0 0 -2px;
    background: #fff
}

.hud-music-wrap {
    display: grid;
    min-width: 0;
    width: 100%;
    gap: 6px
}

/* Bottom bar: flat icons spread across the widget, under a thin separator. */
.hud-music__controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2px;
    min-width: 0;
    padding-top: 5px;
    border-top: 1px solid rgba(255, 255, 255, .12)
}

/* The overlay ignores the mouse so the game gets it; only the media buttons take clicks. */
.hud-overlay .hud-music__control {
    pointer-events: auto;
    flex: 1 1 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    height: 24px;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: inherit;
    font: 700 13px/1 "Open Sans", Arial, sans-serif;
    cursor: pointer
}

.hud-overlay .hud-music__control:hover {
    background: rgba(255, 255, 255, .12)
}

.hud-overlay .hud-music__control--main {
    color: var(--text-notice);
    font-size: 16px
}

.hud-overlay .hud-music__control.active {
    color: #ff8b7d
}

.hud-overlay--editing .hud-music__control {
    pointer-events: none
}

.hud-music__divider {
    flex: 0 0 1px;
    width: 1px;
    height: 14px;
    margin: 0 2px;
    background: rgba(255, 255, 255, .22)
}

.hud-music__volume {
    flex: 0 1 auto;
    min-width: 0;
    margin: 0 4px;
    overflow: hidden;
    font-size: 10px;
    opacity: .75;
    white-space: nowrap;
    text-overflow: ellipsis
}

.hud-overlay .hud-music__control--search {
    font-size: 15px
}

.hud-music-search {
    pointer-events: auto;
    display: grid;
    gap: 6px;
    min-width: 0
}

.hud-overlay--editing .hud-music-search {
    pointer-events: none
}

.hud-music-search__services {
    display: flex;
    gap: 4px
}

.hud-music-search button {
    border: 0;
    border-radius: 5px;
    background: rgba(255, 255, 255, .1);
    color: inherit;
    font: 600 10px "Open Sans", Arial, sans-serif;
    cursor: pointer
}

.hud-music-search__services button {
    padding: 3px 7px
}

.hud-music-search__services button.active {
    background: var(--text-notice);
    color: var(--text-dark, #111)
}

.hud-music-search .hud-music-search__close {
    margin-left: auto;
    padding: 3px 6px
}

.hud-music-search input {
    width: 100%;
    box-sizing: border-box;
    padding: 6px 8px;
    border: 1px solid rgba(255, 255, 255, .2);
    border-radius: 6px;
    outline: none;
    background: rgba(0, 0, 0, .35);
    color: inherit;
    font: 12px "Open Sans", Arial, sans-serif
}

.hud-music-search input:focus {
    border-color: var(--text-notice)
}

.hud-music-search p {
    margin: 0;
    font-size: 10px;
    line-height: 1.35;
    opacity: .75;
    white-space: normal
}

.hud-music-search .hud-music-search__error {
    color: #ff8b7d;
    opacity: 1
}

.hud-music-search__results {
    display: grid;
    gap: 3px;
    max-height: 210px;
    overflow-y: auto
}

.hud-music-search__results button {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
    padding: 4px;
    background: transparent;
    text-align: left
}

.hud-music-search__results button.active {
    background: rgba(255, 255, 255, .16)
}

.hud-music-search__results img,
.hud-music-search__art {
    width: 30px;
    height: 30px;
    flex: 0 0 30px;
    border-radius: 4px;
    object-fit: cover;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, .08)
}

.hud-music-search__results span {
    display: grid;
    min-width: 0
}

.hud-music-search__results strong,
.hud-music-search__results small {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap
}

.hud-music-search__results strong {
    font-size: 11px
}

.hud-music-search__results small {
    font-size: 10px;
    opacity: .7
}

.hud-music-guide {
    padding: 8px 10px;
    border-radius: 6px;
    background: var(--bg-secondary);
    font-size: 11px;
    line-height: 1.4
}

.hud-music-guide summary {
    cursor: pointer;
    font-weight: 700
}

.hud-music-guide h4 {
    margin: 10px 0 4px;
    color: var(--text-notice);
    font-size: 11px
}

.hud-music-guide ul {
    margin: 0;
    padding-left: 16px
}

.hud-music-guide li {
    margin-bottom: 4px;
    color: var(--text-secondary)
}

.hud-music-guide b {
    color: var(--text-primary)
}

.hud-media-shortcuts {
    display: grid;
    gap: 4px;
    padding: 8px;
    border-radius: 6px;
    background: var(--bg-secondary)
}

.hud-media-shortcuts>span {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 11px
}

.hud-media-shortcuts kbd {
    font: 700 10px "Open Sans", Arial, sans-serif;
    color: var(--text-notice)
}

.hud-media-shortcuts small {
    color: var(--text-muted);
    font-size: 10px
}

.hud-avatar,
.hud-shirt {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 25px;
    height: 25px;
    padding: 0 4px;
    box-sizing: border-box;
    border: 1px solid rgba(255,255,255,.45);
    border-radius: 50%;
    color: #fff;
    font-size: 11px;
    font-weight: 800;
    text-shadow: 0 1px 2px #000
}

.hud-shirt {
    border-radius: 5px
}

.hud-team-colors {
    display: grid;
    gap: 7px
}

.hud-team-palette {
    display: flex;
    align-items: center;
    gap: 8px
}

.hud-team-palette>span {
    display: grid;
    gap: 3px
}

.hud-team-palette small {
    font-size: 10px;
    letter-spacing: .025em;
    opacity: .82
}

.hud-shirt-canvas {
    width: 36px;
    height: 36px;
    flex: 0 0 36px
}

.hud-system,
.hud-goal-feed {
    display: grid;
    gap: 5px
}

.hud-system>span {
    display: grid;
    grid-template-columns: 40px 55px;
    gap: 8px
}

.hud-system--grid {
    grid-template-columns: repeat(2, minmax(82px, 1fr));
    column-gap: 12px
}

.hud-system--grid .hud-system__title {
    grid-column: 1 / -1
}

.hud-goal-feed span {
    font-size: 11px
}

.hud-keystrokes>div {
    display: flex;
    justify-content: center;
    gap: 3px;
    margin-bottom: 3px
}

.hud-keystrokes>div:last-child {
    margin-bottom: 0
}

.hud-keystrokes--horizontal {
    display: flex;
    gap: 3px
}

.hud-key {
    width: var(--hud-key-size, 25px);
    height: var(--hud-key-size, 25px);
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    border: 1px solid currentColor;
    border-radius: 3px;
    background: rgba(0, 0, 0, .22);
    font-size: 10px;
    font-weight: 800
}

.hud-key.active {
    color: var(--text-dark);
    background: var(--hud-key-active, var(--text-primary));
    transform: scale(.92)
}

.hud-key--wide {
    width: calc(var(--hud-key-size, 25px) * 3 + 6px)
}

.hud-editor-banner {
    position: absolute;
    top: 10px;
    left: 50%;
    transform: translateX(-50%);
    padding: 7px 14px;
    border-radius: 20px;
    background: var(--bg-primary);
    color: var(--text-secondary);
    box-shadow: 0 3px 12px rgba(0, 0, 0, .4);
    font-size: 12px;
    font-weight: 700
}

.hud-editor-panel {
    position: absolute;
    top: 54px;
    right: 12px;
    z-index: 2000;
    width: min(348px, calc(100vw - 24px));
    box-sizing: border-box;
    padding: 12px;
    border: 1px solid rgba(255, 255, 255, .14);
    border-radius: 8px;
    background: var(--bg-primary);
    color: var(--text-primary);
    box-shadow: 0 5px 20px rgba(0, 0, 0, .5);
    max-height: calc(100vh - 70px);
    overflow-y: auto;
    font-size: 12px
}

.hud-editor-panel--minimized {
    position: absolute;
    top: 54px;
    right: 12px;
    z-index: 2000;
    padding: 8px 12px;
    border: 1px solid rgba(255,255,255,.16);
    border-radius: 6px;
    color: var(--text-primary);
    background: var(--bg-primary);
    cursor: pointer
}

.hud-editor-panel__title,
.hud-editor-panel label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px
}

.hud-editor-panel__title {
    margin-bottom: 13px;
    padding-bottom: 9px;
    border-bottom: 1px solid rgba(255, 255, 255, .12);
    font-size: 15px
}

.hud-editor-panel__title>span {
    display: flex;
    min-width: 0;
    gap: 5px
}

.hud-editor-panel__title .hud-editor-panel__minimize {
    width: 32px;
    padding-right: 0;
    padding-left: 0
}

.hud-editor-panel>label {
    min-height: 27px;
    margin-bottom: 7px
}

.hud-editor-panel>label>span:first-child {
    min-width: 67px
}

.hud-editor-panel input[type=range] {
    min-width: 75px;
    flex: 1
}

.hud-editor-control .hud-number {
    display: flex;
    align-items: center;
    min-width: 58px;
    gap: 2px;
    color: var(--text-secondary)
}

.hud-editor-panel .hud-editor-control {
    display: grid;
    grid-template-columns: 76px minmax(72px, 1fr) 58px;
    gap: 8px
}

.hud-editor-panel .hud-editor-control>span:first-child {
    min-width: 0
}

.hud-editor-control input[type=number] {
    width: 48px;
    padding: 3px;
    box-sizing: border-box;
    border: 1px solid rgba(255,255,255,.15);
    border-radius: 3px;
    color: var(--text-primary);
    background: var(--bg-secondary);
    text-align: right
}

.hud-editor-panel input[type=color] {
    width: 42px;
    height: 24px;
    padding: 0;
    border: 0;
    border-radius: 3px;
    background: transparent
}

.hud-editor-checkbox input[type=checkbox] {
    width: 16px;
    height: 16px;
    accent-color: var(--text-notice);
    cursor: pointer
}

.hud-editor-panel output {
    width: 36px;
    color: var(--text-secondary);
    text-align: right
}

.hud-editor-panel button {
    padding: 5px 10px;
    border: 0;
    border-radius: 4px;
    color: var(--text-primary);
    background: var(--btn-primary);
    font-weight: 700;
    cursor: pointer
}

.hud-editor-panel button:hover {
    background: var(--btn-primary-hover)
}

.hud-editor-panel .hud-editor-panel__reset {
    width: 100%;
    margin-top: 5px
}

.hud-editor-panel__actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px
}

.hud-editor-panel__actions button {
    min-width: 0
}

.hud-editor-panel button:disabled {
    cursor: not-allowed;
    opacity: .42
}

.hud-editor-advanced {
    display: grid;
    gap: 7px;
    margin: 12px 0;
    padding: 9px;
    border: 1px solid rgba(255,255,255,.12);
    border-radius: 5px
}

.hud-editor-advanced legend {
    padding: 0 5px;
    color: var(--text-secondary);
    font-weight: 700
}

.hud-editor-advanced label {
    min-height: 27px
}

.hud-editor-advanced select {
    min-width: 112px;
    padding: 4px 6px;
    border: 1px solid rgba(255,255,255,.15);
    border-radius: 3px;
    color: var(--text-primary);
    background: var(--bg-secondary)
}

.hud-editor-music .sensitive-input {
    width: 172px
}

.hud-editor-music input[type=text],
.hud-editor-music input[type=password] {
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
    padding: 5px 7px;
    border: 1px solid rgba(255,255,255,.15);
    border-radius: 3px;
    color: var(--text-primary);
    background: var(--bg-secondary)
}

.hud-editor-music p {
    margin: 2px 0;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.35
}

.hud-editor-music a {
    color: var(--text-notice);
    font-size: 11px
}

.hud-editor-spotify {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    font-size: 11px
}

.hud-editor-spotify>span:last-child {
    display: flex;
    gap: 4px
}

.hud-editor-spotify button {
    padding: 4px 8px;
    font-size: 11px
}

.hud-editor-spotify__state {
    color: var(--text-muted)
}

.hud-editor-spotify__state.connected {
    color: #1ed760
}

.hud-editor-music .hud-editor-spotify__message {
    color: var(--text-notice)
}

.hud-editor-spotify__redirect {
    width: 100%;
    padding: 4px 6px;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
    font: 11px ui-monospace, Consolas, monospace;
    cursor: copy
}

.hud-editor-advanced .hud-editor-control {
    grid-template-columns: 76px minmax(65px, 1fr) 58px
}

.hud-editor-option button {
    min-width: 44px;
    padding: 4px 7px;
    color: var(--text-muted);
    background: var(--bg-secondary)
}

.hud-editor-option button.active {
    color: var(--text-dark);
    background: var(--text-notice)
}

.hud-editor-metrics {
    display: grid;
    gap: 5px;
    padding-top: 5px;
    border-top: 1px solid rgba(255,255,255,.08)
}

.hud-resize-handle {
    position: absolute;
    right: -6px;
    bottom: -6px;
    width: 12px;
    height: 12px;
    padding: 0;
    border: 1px solid #10201a;
    border-radius: 2px;
    background: var(--text-notice);
    cursor: nwse-resize
}

.hud-snap-guide {
    position: absolute;
    z-index: 1000;
    display: block;
    pointer-events: none;
    background: #ff4fb4;
    box-shadow: 0 0 3px rgba(255,79,180,.6)
}

.hud-snap-guide--vertical {
    top: 0;
    bottom: 0;
    width: 1px
}

.hud-snap-guide--horizontal {
    left: 0;
    right: 0;
    height: 1px
}

.hud-editor-panel p {
    margin-top: 10px;
    color: var(--text-muted);
    line-height: 1.35
}

.settings-view .media-shortcuts {
    margin-top: 14px;
    padding-top: 10px;
    border-top: 1px solid var(--bg-hover)
}

.settings-view .media-shortcuts__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 4px
}

.settings-view .media-shortcuts p {
    margin: 0 0 8px;
    color: var(--text-muted);
    font-size: 12px
}

.settings-view .media-shortcuts__recording,
.settings-view .media-shortcuts__conflict {
    margin-bottom: 6px;
    padding: 6px 8px;
    border-radius: 6px;
    background: var(--bg-selected);
    font-size: 12px
}

.settings-view .media-shortcuts__conflict {
    background: var(--btn-danger)
}

/* ---------------------------------------------------------------- HUD picker
   Shared by Settings > HUD and the in-game editor. Selectors are doubled up on .hud-picker so they
   win over the generic .dialog / .hud-editor-panel button styles. */

.hud-switch {
    position: relative;
    flex: 0 0 auto;
    width: 30px;
    height: 17px;
    border-radius: 9px;
    background: rgba(255, 255, 255, .16);
    transition: background-color .15s
}

.hud-switch i {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: var(--text-secondary);
    transition: transform .15s, background-color .15s
}

.hud-switch--on {
    background: color-mix(in srgb, var(--text-notice) 45%, transparent)
}

.hud-switch--on i {
    transform: translateX(13px);
    background: var(--text-notice)
}

.hud-picker {
    display: grid;
    gap: 8px;
    min-width: 0;
    color: var(--text-primary);
    font-size: 12px
}

.hud-picker .hud-picker__toolbar {
    display: flex;
    gap: 6px
}

.hud-picker .hud-picker__search {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 6px;
    min-width: 0;
    margin: 0;
    padding: 0 9px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 6px;
    background: var(--bg-secondary)
}

.hud-picker .hud-picker__search:focus-within {
    border-color: var(--text-notice)
}

.hud-picker .hud-picker__search span {
    color: var(--text-muted);
    font-size: 15px
}

.hud-picker .hud-picker__search input {
    flex: 1;
    min-width: 0;
    height: 30px;
    padding: 0;
    border: 0;
    outline: 0;
    color: var(--text-primary);
    background: transparent;
    font-size: 12px;
    box-sizing: border-box
}

.hud-picker button.hud-picker__bulk {
    flex: 0 0 auto;
    padding: 0 11px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 6px;
    color: var(--text-secondary);
    background: transparent;
    font-size: 12px;
    font-weight: 700
}

.hud-picker button.hud-picker__bulk:hover:not(:disabled) {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.hud-picker .hud-picker__filters {
    display: flex;
    flex-wrap: wrap;
    gap: 4px
}

.hud-picker .hud-picker__filters button {
    padding: 4px 9px;
    border: 1px solid transparent;
    border-radius: 999px;
    color: var(--text-secondary);
    background: var(--bg-secondary);
    font-size: 11px;
    font-weight: 600;
    line-height: 1.3
}

.hud-picker .hud-picker__filters button:hover {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.hud-picker .hud-picker__filters button.active {
    border-color: var(--text-notice);
    color: var(--text-notice);
    background: color-mix(in srgb, var(--text-notice) 12%, var(--bg-secondary))
}

.hud-picker .hud-picker__body {
    display: grid;
    gap: 12px
}

.hud-picker .hud-picker__group h4 {
    display: flex;
    justify-content: space-between;
    margin: 0 0 6px;
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase
}

.hud-picker .hud-picker__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
    gap: 6px
}

.hud-picker--detailed .hud-picker__grid {
    grid-template-columns: repeat(auto-fill, minmax(178px, 1fr))
}

.hud-picker .hud-picker-tile {
    position: relative;
    min-width: 0
}

.hud-picker button.hud-picker-tile__toggle {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "preview preview" "copy switch";
    align-items: center;
    gap: 7px 8px;
    width: 100%;
    height: 100%;
    padding: 6px 8px 8px;
    border: 1px solid rgba(255, 255, 255, .08);
    border-radius: 8px;
    color: var(--text-secondary);
    background: var(--bg-secondary);
    font-size: 12px;
    font-weight: 400;
    line-height: 1.25;
    text-align: left;
    cursor: pointer;
    transition: border-color .12s, background-color .12s
}

.hud-picker button.hud-picker-tile__toggle:hover {
    border-color: rgba(255, 255, 255, .2);
    background: var(--bg-hover)
}

.hud-picker button.hud-picker-tile__toggle:focus-visible {
    outline: 2px solid var(--text-notice);
    outline-offset: 1px
}

.hud-picker .hud-picker-tile--on button.hud-picker-tile__toggle {
    border-color: color-mix(in srgb, var(--text-notice) 55%, transparent);
    color: var(--text-primary);
    background: color-mix(in srgb, var(--text-notice) 9%, var(--bg-secondary))
}

.hud-picker .hud-picker-tile--selected button.hud-picker-tile__toggle {
    box-shadow: inset 0 0 0 1px var(--text-notice)
}

.hud-picker .hud-picker-tile__preview {
    grid-area: preview;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 38px;
    border-radius: 5px;
    background:
        repeating-linear-gradient(90deg, rgba(255, 255, 255, .035) 0 14px, transparent 14px 28px),
        #4d6640;
    overflow: hidden
}

.hud-picker .hud-picker-tile:not(.hud-picker-tile--on) .hud-picker-tile__preview {
    filter: grayscale(.85) brightness(.75)
}

.hud-picker .hud-picker-tile__copy {
    grid-area: copy;
    display: grid;
    gap: 2px;
    min-width: 0
}

.hud-picker .hud-picker-tile__copy strong {
    display: -webkit-box;
    overflow: hidden;
    font-size: 12px;
    font-weight: 700;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2
}

.hud-picker .hud-picker-tile__copy small {
    display: -webkit-box;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.3;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2
}

.hud-picker .hud-switch {
    grid-area: switch
}

.hud-picker button.hud-picker-tile__edit {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 0;
    border-radius: 4px;
    color: var(--text-primary);
    background: rgba(0, 0, 0, .55);
    font-size: 12px;
    line-height: 22px;
    opacity: .75
}

.hud-picker button.hud-picker-tile__edit:hover {
    background: var(--btn-primary);
    opacity: 1
}

.hud-picker .hud-picker__metrics {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
    margin-top: 6px;
    padding: 7px 8px;
    border-radius: 6px;
    background: var(--bg-secondary)
}

.hud-picker .hud-picker__metrics>span {
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 11px
}

.hud-picker .hud-picker__metrics button {
    padding: 3px 8px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 999px;
    color: var(--text-secondary);
    background: transparent;
    font-size: 11px;
    font-weight: 600;
    line-height: 1.3
}

.hud-picker .hud-picker__metrics button.active {
    border-color: var(--text-notice);
    color: var(--text-dark);
    background: var(--text-notice)
}

.hud-picker .hud-picker__empty {
    margin: 8px 0;
    color: var(--text-muted);
    text-align: center
}

/* Miniatures: mimic the default look of HUD widgets. */
.hud-picker-sample {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    max-width: calc(100% - 12px);
    padding: 3px 8px;
    border-radius: 5px;
    color: #fff;
    background: rgba(17, 22, 25, .86);
    box-shadow: 0 1px 3px rgba(0, 0, 0, .35);
    font-size: 11px;
    white-space: nowrap;
    overflow: hidden
}

.hud-picker-sample__stat {
    display: inline-flex;
    align-items: baseline;
    gap: 4px
}

.hud-picker-sample small {
    color: rgba(255, 255, 255, .6);
    font-size: 8px;
    font-weight: 800;
    letter-spacing: .04em
}

.hud-picker-sample b {
    font-weight: 700
}

.hud-picker-sample__keys {
    display: grid;
    grid-template-columns: repeat(3, 11px);
    gap: 1px
}

.hud-picker-sample__keys i {
    height: 11px;
    border-radius: 2px;
    background: rgba(255, 255, 255, .14);
    font-size: 7px;
    font-style: normal;
    font-weight: 800;
    line-height: 11px;
    text-align: center
}

.hud-picker-sample__keys i:empty {
    background: transparent
}

.hud-picker-sample__keys i.on {
    color: #102019;
    background: #8ed2ab
}

.hud-picker-sample__avatar {
    display: inline-grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #e56e56;
    font-size: 9px;
    font-weight: 800
}

.hud-picker-sample__shirts {
    display: inline-flex;
    gap: 4px
}

.hud-picker-sample__shirts i {
    width: 15px;
    height: 15px;
    border-radius: 3px
}

.hud-picker-sample__score {
    display: inline-flex;
    align-items: center;
    gap: 6px
}

.hud-picker-sample__score .red {
    color: #f08c78
}

.hud-picker-sample__score .blue {
    color: #86aef2
}

.hud-picker-sample__possession {
    display: flex;
    width: 64px;
    height: 7px;
    border-radius: 4px;
    overflow: hidden
}

.hud-picker-sample__possession i:first-child {
    background: #e56e56
}

.hud-picker-sample__possession i:last-child {
    background: #5689e5
}

.hud-picker-sample__music {
    display: inline-flex;
    align-items: center;
    gap: 6px
}

.hud-picker-sample__music>i {
    display: inline-grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border-radius: 3px;
    background: #3a4952;
    font-style: normal
}

.hud-picker-sample__music>span {
    display: grid;
    line-height: 1.05
}

/* --------------------------------------------------------- Settings > HUD */

.hud-settings {
    display: grid;
    gap: 10px;
    align-content: start
}

.hud-settings .hud-settings__hero {
    display: flex;
    align-items: stretch;
    gap: 8px
}

.dialog .hud-settings button.hud-settings__power {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border: 1px solid color-mix(in srgb, var(--text-notice) 45%, transparent);
    border-radius: 8px;
    background: color-mix(in srgb, var(--text-notice) 10%, var(--bg-secondary));
    text-align: left;
    font-size: 14px
}

.hud-settings .hud-settings__hero--off button.hud-settings__power {
    border-color: rgba(255, 255, 255, .1);
    background: var(--bg-secondary)
}

.hud-settings button.hud-settings__power>span {
    display: grid;
    gap: 3px
}

.hud-settings button.hud-settings__power small {
    color: var(--text-muted);
    font-size: 11px;
    font-weight: 400
}

.hud-settings button.hud-settings__power .hud-switch {
    transform: scale(1.2)
}

.dialog .hud-settings button.hud-settings__edit {
    padding: 0 18px;
    border-radius: 8px;
    font-size: 14px
}

.hud-settings .hud-settings__options {
    display: flex;
    flex-wrap: wrap;
    gap: 6px
}

.dialog .hud-settings .hud-settings__options button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 6px;
    color: var(--text-secondary);
    background: var(--bg-secondary);
    font-size: 12px;
    font-weight: 600
}

.dialog .hud-settings .hud-settings__options button:hover {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.hud-settings .hud-picker {
    padding-top: 4px;
    border-top: 1px solid rgba(255, 255, 255, .08)
}

.hud-settings .hud-picker__toolbar,
.hud-settings .hud-picker__filters {
    position: sticky;
    z-index: 2;
    background: var(--bg-primary)
}

.hud-settings .hud-picker__toolbar {
    top: 0;
    padding-top: 6px
}

.hud-settings .hud-picker__filters {
    top: 38px;
    padding-bottom: 6px
}

.hud-settings .hud-settings__footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    padding-top: 8px;
    border-top: 1px solid rgba(255, 255, 255, .08)
}

.dialog .hud-settings .hud-settings__footer button {
    padding: 5px 12px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 6px;
    color: var(--text-secondary);
    background: transparent;
    font-size: 12px
}

.dialog .hud-settings .hud-settings__footer button:hover {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.dialog .hud-settings .hud-settings__footer button.hud-settings__reset:hover {
    border-color: var(--btn-danger);
    color: #fff;
    background: var(--btn-danger)
}

.hud-settings .hud-settings__status {
    margin-left: auto;
    color: var(--text-notice);
    font-size: 11px
}

.hud-settings .hud-settings__status--error {
    color: var(--btn-danger)
}

/* ------------------------------------------------------------ HUD profiles */

.hud-profiles {
    display: grid;
    gap: 7px;
    padding: 9px 10px;
    border: 1px solid rgba(255, 255, 255, .08);
    border-radius: 8px;
    background: var(--bg-secondary)
}

.hud-profiles__header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px
}

.hud-profiles__header strong {
    font-size: 13px
}

.hud-profiles__header small {
    color: var(--text-muted);
    font-size: 11px
}

.hud-profiles__list {
    display: flex;
    flex-wrap: wrap;
    gap: 5px
}

.dialog .hud-profiles .hud-profiles__list button,
.hud-profiles .hud-profiles__list button {
    max-width: 180px;
    overflow: hidden;
    padding: 5px 12px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 999px;
    color: var(--text-secondary);
    background: var(--bg-primary);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    text-overflow: ellipsis
}

.dialog .hud-profiles .hud-profiles__list button:hover {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.dialog .hud-profiles .hud-profiles__list button.active {
    border-color: var(--text-notice);
    color: var(--text-dark);
    background: var(--text-notice)
}

.dialog .hud-profiles .hud-profiles__list button.hud-profiles__add {
    border-style: dashed;
    color: var(--text-muted);
    background: transparent
}

.hud-profiles .hud-profiles__rename {
    width: 150px;
    padding: 4px 11px;
    border: 1px solid var(--text-notice);
    border-radius: 999px;
    outline: 0;
    color: var(--text-primary);
    background: var(--bg-primary);
    font-size: 12px
}

.hud-profiles__actions {
    display: flex;
    gap: 5px
}

.dialog .hud-profiles .hud-profiles__actions button {
    padding: 3px 9px;
    border: 0;
    border-radius: 5px;
    color: var(--text-muted);
    background: transparent;
    font-size: 11px;
    font-weight: 600
}

.dialog .hud-profiles .hud-profiles__actions button:hover:not(:disabled) {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.dialog .hud-profiles .hud-profiles__actions button.danger {
    color: #fff;
    background: var(--btn-danger)
}

.dialog .hud-profiles .hud-profiles__actions button:disabled {
    opacity: .4;
    background: transparent
}

.hud-editor-panel .hud-profiles--compact {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;
    padding: 5px 6px 5px 9px
}

.hud-editor-panel .hud-profiles--compact>span {
    color: var(--text-muted);
    font-size: 11px
}

.hud-editor-panel .hud-profiles--compact select {
    min-width: 0;
    height: 26px;
    padding: 0 6px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 5px;
    color: var(--text-primary);
    background: var(--bg-primary);
    font-size: 12px
}

.hud-editor-panel .hud-profiles--compact button {
    width: 28px;
    height: 26px;
    padding: 0;
    border-radius: 5px;
    background: var(--bg-primary);
    font-size: 14px
}

/* ------------------------------------------------------- in-game editor tabs */

.hud-editor-panel .hud-editor-tabs {
    display: grid;
    grid-auto-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    gap: 3px;
    margin-bottom: 10px;
    padding: 3px;
    border-radius: 7px;
    background: var(--bg-secondary)
}

.hud-editor-panel .hud-editor-tabs button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 0;
    padding: 6px 8px;
    border-radius: 5px;
    color: var(--text-secondary);
    background: transparent;
    font-size: 12px
}

.hud-editor-panel .hud-editor-tabs button:hover {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.hud-editor-panel .hud-editor-tabs button.active {
    color: var(--text-primary);
    background: var(--bg-selected)
}

.hud-editor-tabs button>span {
    overflow: hidden;
    padding: 1px 6px;
    border-radius: 999px;
    color: var(--text-muted);
    background: rgba(255, 255, 255, .08);
    font-size: 10px;
    font-weight: 600;
    white-space: nowrap;
    text-overflow: ellipsis
}

.hud-editor-tabs button.active>span {
    color: var(--text-dark);
    background: var(--text-notice)
}

.hud-editor-panel .hud-editor-section {
    margin: 12px 0 7px;
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase
}

.hud-editor-panel .hud-editor-section:first-of-type {
    margin-top: 2px
}

.hud-editor-panel .hud-picker__toolbar,
.hud-editor-panel .hud-picker__filters {
    position: sticky;
    z-index: 2;
    background: var(--bg-primary)
}

.hud-editor-panel .hud-picker__toolbar {
    top: -12px;
    padding-top: 2px
}

.hud-editor-panel .hud-picker__filters {
    top: 22px;
    padding-bottom: 6px
}

.hud-shorts-readout {
    position: absolute;
    top: 12px;
    left: 50%;
    transform: translateX(-50%);
    padding: 5px 12px;
    border-radius: 6px;
    background: rgba(0, 0, 0, .75);
    color: #fff;
    font-size: 13px;
    font-weight: 700;
    pointer-events: none;
    z-index: 2
}

/* Plugins (HudPlugins.jsx): plugin tiles and settings with the editor's look. */
.hud-plugin-mark {
    font-size: 18px;
    font-weight: 700;
    color: var(--text-notice)
}

.hud-plugin-settings {
    margin-top: 10px
}

.hud-plugin-settings .hud-editor-section small {
    color: var(--text-muted);
    font-weight: 400
}

.hud-plugin-variable {
    margin-bottom: 6px
}

.hud-plugin-variable__hint {
    display: block;
    margin-top: 1px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.3
}

.hud-plugin-field input[type=number] {
    width: 90px
}

.hud-plugin-field--text input {
    padding: 3px 5px;
    box-sizing: border-box;
    border: 1px solid rgba(255,255,255,.15);
    border-radius: 3px;
    color: var(--text-primary);
    background: var(--bg-secondary);
    flex: 1;
    min-width: 0
}

.hud-plugin-action,
.hud-plugin-key {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px
}

.hud-plugin-action button:disabled {
    opacity: .45;
    cursor: default
}

.hud-plugins__error {
    color: #ff8a80
}

/* Settings \u2192 HUD: the same panel in the page instead of floating over the field. */
.hud-editor-panel.hud-editor-panel--inline {
    position: static;
    width: auto;
    max-height: none;
    margin-top: 12px;
    box-shadow: none;
    overflow: visible;
    z-index: auto
}
`;

// plugins-src/_shared/style.js
function addStyle(id, css) {
  if (typeof document === "undefined") return () => {
  };
  const element = document.createElement("style");
  element.dataset.plugin = id;
  element.textContent = css;
  document.head.appendChild(element);
  return () => element.remove();
}

// plugins-src/_shared/jsx-runtime.js
var J = () => globalThis.__nodeHaxballClientUi.jsxRuntime;
var jsx = (...a) => J().jsx(...a);
var jsxs = (...a) => J().jsxs(...a);
var Fragment = /* @__PURE__ */ Symbol.for("react.fragment");

// plugins-src/_shared/SensitiveInput.jsx
var SensitiveInput = forwardRef(function SensitiveInput2({ multiline = false, className = "", ...props }, ref) {
  const [revealed, setRevealed] = useState(false);
  const fieldClassName = `${className}${multiline && !revealed ? " sensitive-input__field--masked" : ""}`.trim();
  const fieldProps = { ...props, ref, className: fieldClassName };
  return /* @__PURE__ */ jsxs("span", { className: "sensitive-input", children: [
    multiline ? /* @__PURE__ */ jsx("textarea", { ...fieldProps }) : /* @__PURE__ */ jsx("input", { ...fieldProps, type: revealed ? "text" : "password" }),
    /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "sensitive-input__toggle",
        "aria-label": revealed ? "Hide sensitive value" : "Show sensitive value",
        "aria-pressed": revealed,
        title: revealed ? "Hide" : "Show",
        onClick: () => setRevealed((current) => !current),
        children: revealed ? "Hide" : "Show"
      }
    )
  ] });
});
var SensitiveInput_default = SensitiveInput;

// plugins-src/hud/hudConfig.js
var HUD_WIDGET_DEFINITIONS = {
  keystrokes: { label: "Keystrokes", description: "Shows movement and kick keys while they are pressed.", category: "Input", defaultPosition: { x: 3, y: 66 } },
  nick: { label: "Nick", description: "Displays your current player name.", category: "Player & room", defaultPosition: { x: 3, y: 4 } },
  avatar: { label: "Avatar", description: "Displays your assigned avatar, emoji, or player number.", category: "Player & room", defaultPosition: { x: 3, y: 12 } },
  room: { label: "Room name", description: "Displays the complete room name without truncation.", category: "Player & room", defaultPosition: { x: 42, y: 12 } },
  map: { label: "Map", description: "Shows the stadium or map currently loaded.", category: "Player & room", defaultPosition: { x: 42, y: 20 } },
  teamColors: { label: "Team shirts", description: "Previews every Red and Blue shirt stripe and its hexadecimal color.", category: "Player & room", defaultPosition: { x: 42, y: 28 } },
  latency: { label: "Host vs player ping", description: "Compares WebRTC transport RTT, your ping, and the host player ping.", category: "Network", defaultPosition: { x: 3, y: 20 } },
  network: { label: "Packet loss / choke / jitter", description: "Measures packet loss, queued data congestion, and latency variation.", category: "Network", defaultPosition: { x: 3, y: 28 } },
  extrapolation: { label: "Extrapolation", description: "Shows the configured client-side extrapolation in milliseconds.", category: "Network", defaultPosition: { x: 3, y: 36 } },
  handicap: { label: "Handicap", description: "Shows the artificial ping handicap applied to your connection.", category: "Network", defaultPosition: { x: 3, y: 44 } },
  fps: { label: "Real FPS", description: "Shows the actual canvas rendering frequency.", category: "Performance", defaultPosition: { x: 87, y: 20 } },
  inputLag: { label: "Input lag", description: "Measures time from the latest input until it is processed for rendering.", category: "Performance", defaultPosition: { x: 87, y: 28 } },
  render: { label: "Render time", description: "Shows average time spent updating and drawing a frame.", category: "Performance", defaultPosition: { x: 87, y: 36 } },
  system: { label: "System", description: "Monitors the enabled CPU, GPU, memory, temperature, and battery metrics.", category: "Performance", defaultPosition: { x: 80, y: 48 } },
  match: { label: "Score", description: "Shows the current score and elapsed match time.", category: "Match stats", defaultPosition: { x: 44, y: 4 } },
  possession: { label: "Possession", description: "Estimates team possession from effective proximity to the ball.", category: "Match stats", defaultPosition: { x: 42, y: 36 } },
  shots: { label: "Shots on goal", description: "Counts kicks whose projected trajectory crosses the target goal.", category: "Match stats", defaultPosition: { x: 42, y: 44 } },
  streak: { label: "Win streak", description: "Counts consecutive wins by the current winning team.", category: "Match stats", defaultPosition: { x: 42, y: 52 } },
  goalFeed: { label: "Goal feed", description: "Lists recent scorers and marks own goals as OG.", category: "Match stats", defaultPosition: { x: 42, y: 60 } },
  radar: { label: "Radar", description: "FIFA-style minimap of the pitch with every player and the ball.", category: "Match stats", defaultPosition: { x: 44, y: 70 } },
  ballSpeed: { label: "Ball speed", description: "Shows the ball speed recorded on the latest kick in px/s.", category: "Match stats", defaultPosition: { x: 42, y: 76 } },
  clock: { label: "Clock", description: "Shows your local system time.", category: "Information", defaultPosition: { x: 88, y: 4 } },
  weather: { label: "Weather", description: "Shows current temperature and conditions for your saved location.", category: "Information", defaultPosition: { x: 84, y: 12 } },
  shorts: { label: "Short videos", description: "TikTok, Instagram Reels or YouTube Shorts while you play, on the HUD or in split screen, with shortcuts for next, pause and hide.", category: "Information", defaultPosition: { x: 2, y: 30 } },
  music: { label: "Music HUD", description: "Shows the track playing on this PC or YouTube Music, or from ListenBrainz, Libre.fm, Spotify Premium or Last.fm.", category: "Information", defaultPosition: { x: 72, y: 20 } }
};
var HUD_CATEGORIES = [...new Set(Object.values(HUD_WIDGET_DEFINITIONS).map((item) => item.category))];
var createWidget = (id, visible) => ({
  visible,
  ...HUD_WIDGET_DEFINITIONS[id].defaultPosition,
  scale: 1,
  textColor: "#ffffff",
  backgroundColor: "#111619",
  contentOpacity: 1,
  backgroundEnabled: true,
  backgroundOpacity: 0.82,
  zIndex: 10,
  groupId: null,
  options: id === "keystrokes" ? { layout: "classic", showKick: true, kickKey: "KeyX", keySize: 25, pressedColor: "#8ed2ab" } : id === "system" ? { layout: "rows", showTitle: true, showUnavailable: true } : id === "shorts" ? { provider: "tiktok", placement: "overlay", splitSide: "right", width: 300, keysToGame: true, cleanScreen: true } : id === "radar" ? { size: 220, fps: 30, showBall: true, highlightMe: true } : id === "music" ? { provider: "local", listenBrainzUsername: "", libreFmUsername: "", lastFmUsername: "", lastFmApiKey: "", spotifyClientId: "", spotifyRefreshToken: "", refreshSeconds: 15, showArtwork: true, showAlbum: true, showLastPlayed: true } : {}
});
var DEFAULT_LAYOUT = {
  keystrokes: { "visible": true, "x": 75, "y": 86.5, "scale": 1.45, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-bottom-right" },
  latency: { "visible": true, "x": 1.28, "y": 5.96, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-top-left" },
  extrapolation: { "visible": true, "x": 6.02, "y": 2.56, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-top-left" },
  handicap: { "visible": false, "x": 9.01, "y": 11.01, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0 },
  clock: { "visible": true, "x": 59.46, "y": 89.25, "scale": 1, "backgroundEnabled": false, "backgroundOpacity": 0 },
  weather: { "visible": true, "x": 65.7, "y": 89.25, "scale": 1.04, "backgroundEnabled": false, "backgroundOpacity": 0 },
  fps: { "visible": false, "x": 88, "y": 20, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82 },
  match: { "visible": true, "x": 48.5, "y": 1.3, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0 },
  room: { "visible": true, "x": 82.4, "y": 86.5, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-bottom-right" },
  inputLag: { "visible": false, "x": 88, "y": 28, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82 },
  nick: { "visible": true, "x": 1.28, "y": 2.56, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-top-left" },
  avatar: { "visible": false, "x": 77.69, "y": 90.78, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82 },
  map: { "visible": false, "x": 42, "y": 20, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82 },
  teamColors: { "visible": true, "x": 83.4, "y": 89.8, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-bottom-right" },
  network: { "visible": true, "x": 1.28, "y": 9.34, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-top-left" },
  render: { "visible": false, "x": 87, "y": 36, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82 },
  system: { "visible": false, "x": 80, "y": 48, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82 },
  possession: { "visible": false, "x": 42, "y": 36, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82 },
  shots: { "visible": false, "x": 42, "y": 44, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82 },
  streak: { "visible": false, "x": 42, "y": 52, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82 },
  goalFeed: { "visible": false, "x": 42, "y": 60, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82 },
  ballSpeed: { "visible": false, "x": 42, "y": 76, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82 },
  shorts: { "visible": false, "backgroundEnabled": false, "backgroundOpacity": 0 },
  music: { "visible": true, "x": 88.82, "y": 4.92, "scale": 0.93, "backgroundEnabled": true, "backgroundOpacity": 0 }
};
var DEFAULT_HUD = {
  enabled: true,
  showDefaultScoreboard: false,
  snapping: true,
  systemMetrics: { cpu: true, gpu: true, memory: true, processMemory: false, vram: true, temperature: false, battery: true },
  widgets: Object.fromEntries(Object.keys(HUD_WIDGET_DEFINITIONS).map((id) => [
    id,
    { ...createWidget(id, false), ...DEFAULT_LAYOUT[id] }
  ]))
};
function cloneDefaultHud() {
  return JSON.parse(JSON.stringify(DEFAULT_HUD));
}
function exportHud(hud) {
  const copy = JSON.parse(JSON.stringify(hud || DEFAULT_HUD));
  const musicOptions = copy.widgets?.music?.options;
  if (musicOptions) {
    musicOptions.lastFmUsername = "";
    musicOptions.lastFmApiKey = "";
    musicOptions.spotifyRefreshToken = "";
  }
  return JSON.stringify({ format: "node-haxball-hud", version: 1, hud: copy }, null, 2);
}
function importHud(jsonString) {
  const parsed = typeof jsonString === "string" ? JSON.parse(jsonString) : jsonString;
  const imported = parsed?.hud || parsed;
  if (!imported || typeof imported !== "object" || !imported.widgets || typeof imported.widgets !== "object") throw new Error("Invalid HUD file");
  const hud = cloneDefaultHud();
  if (typeof imported.enabled === "boolean") hud.enabled = imported.enabled;
  if (typeof imported.showDefaultScoreboard === "boolean") hud.showDefaultScoreboard = imported.showDefaultScoreboard;
  if (typeof imported.snapping === "boolean") hud.snapping = imported.snapping;
  if (imported.systemMetrics && typeof imported.systemMetrics === "object") hud.systemMetrics = { ...hud.systemMetrics, ...imported.systemMetrics };
  Object.keys(HUD_WIDGET_DEFINITIONS).forEach((id) => {
    const source = imported.widgets[id];
    if (!source || typeof source !== "object") return;
    const target2 = hud.widgets[id];
    hud.widgets[id] = {
      ...target2,
      ...source,
      options: source.options && typeof source.options === "object" ? { ...target2.options, ...source.options } : target2.options
    };
  });
  return hud;
}
function updateHudWidgets(hud, widgetIds, patchOrFactory) {
  const widgets = { ...hud.widgets };
  widgetIds.forEach((id) => {
    const patch = typeof patchOrFactory === "function" ? patchOrFactory(widgets[id], id) : patchOrFactory;
    widgets[id] = { ...widgets[id], ...patch };
  });
  return { ...hud, widgets };
}

// plugins-src/hud/hudStore.js
function createHudStore(initial = {}) {
  const values = { ...initial };
  const listeners3 = /* @__PURE__ */ new Map();
  const notify = (key) => listeners3.get(key)?.forEach((listener) => listener());
  return {
    get: (key) => values[key],
    set(key, value) {
      if (Object.is(values[key], value)) return;
      values[key] = value;
      notify(key);
    },
    patch(patch) {
      const changed = [];
      for (const key in patch) {
        if (Object.is(values[key], patch[key])) continue;
        values[key] = patch[key];
        changed.push(key);
      }
      changed.forEach(notify);
    },
    subscribe(key, listener) {
      let set = listeners3.get(key);
      if (!set) listeners3.set(key, set = /* @__PURE__ */ new Set());
      set.add(listener);
      return () => set.delete(listener);
    }
  };
}
function useHudValue(store, key) {
  const subscribe = useCallback((listener) => store.subscribe(key, listener), [store, key]);
  const getSnapshot = useCallback(() => store.get(key), [store, key]);
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

// plugins-src/hud/useHudTelemetry.js
var TELEMETRY_INTERVAL_MS = 500;
var SYSTEM_INTERVAL_MS = 2e3;
var NETWORK_INTERVAL_MS = 2e3;
var GPU_SAMPLE_SECONDS = 5;
var DEFAULT_TEAM_COLORS = {
  red: { colors: ["#E56E56"], text: "#FFFFFF", angle: 0 },
  blue: { colors: ["#5689E5"], text: "#FFFFFF", angle: 0 }
};
var INITIAL_VALUES = {
  fps: null,
  inputLag: null,
  renderTime: null,
  jitter: null,
  transportPing: null,
  packetLoss: null,
  choke: null,
  latency: null,
  hostPing: null,
  playerName: null,
  playerAvatar: null,
  playerPing: null,
  matchRed: 0,
  matchBlue: 0,
  matchTime: 0,
  possessionRed: 0,
  possessionBlue: 0,
  map: "--",
  teamColors: DEFAULT_TEAM_COLORS,
  cpu: null,
  gpu: null,
  memory: null,
  processMemory: null,
  vram: null,
  temperature: null,
  battery: null
};
var round = (value, digits = 0) => {
  if (!Number.isFinite(value)) return null;
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};
function standardDeviation(values) {
  if (values.length < 2) return null;
  let sum = 0;
  for (const value of values) sum += value;
  const average = sum / values.length;
  let variance = 0;
  for (const value of values) variance += (value - average) ** 2;
  return Math.sqrt(variance / values.length);
}
function colorToHex(value, fallback) {
  return Number.isFinite(value) ? `#${value.toString(16).padStart(6, "0").slice(-6).toUpperCase()}` : fallback;
}
function readTeamPalette(teamColors, fallback) {
  const rawColors = teamColors?.inner ?? teamColors?.colors ?? (Array.isArray(teamColors) ? teamColors : []);
  const colors = rawColors.filter(Number.isFinite).map((value) => colorToHex(value, fallback));
  return {
    colors: colors.length ? colors : [fallback],
    text: colorToHex(teamColors?.text, "#FFFFFF"),
    angle: Number.isFinite(teamColors?.angle) ? teamColors.angle : 0
  };
}
var paletteKey = (palette) => `${palette.colors.join(",")}|${palette.text}|${palette.angle}`;
var callMetric = (renderer, name) => {
  try {
    const value = renderer?.[name]?.();
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
};
function useHudTelemetry(roomRef, latency, enabled, systemEnabled) {
  const [store] = useState(() => createHudStore(INITIAL_VALUES));
  const latencyRef = useRef(latency);
  const samplesRef = useRef([]);
  const possessionRef = useRef({ red: 0, blue: 0 });
  const gameTimeRef = useRef(0);
  const teamColorsKeyRef = useRef("");
  const cpuRef = useRef(null);
  useEffect(() => {
    latencyRef.current = latency;
    store.set("latency", Number.isFinite(latency) ? latency : null);
  }, [latency, store]);
  useEffect(() => {
    if (!enabled) return void 0;
    const tick = () => {
      const room = roomRef.current;
      const gameState = room?.gameState;
      const elapsed = gameState?.timeElapsed || 0;
      if (elapsed < gameTimeRef.current) possessionRef.current = { red: 0, blue: 0 };
      gameTimeRef.current = elapsed;
      const latencySample = latencyRef.current;
      if (Number.isFinite(latencySample)) {
        const samples2 = samplesRef.current;
        samples2.push(latencySample);
        if (samples2.length > 30) samples2.shift();
      }
      const ball = gameState?.physicsState?.discs?.[0];
      if (ball) {
        let nearestTeam = 0;
        let nearestDistance = Infinity;
        for (const candidate of gameState.players || room.players || []) {
          const teamId = candidate.team?.id;
          if (!candidate.disc || !teamId) continue;
          const distance = Math.hypot(candidate.disc.pos.x - ball.pos.x, candidate.disc.pos.y - ball.pos.y);
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestTeam = teamId;
          }
        }
        if (nearestTeam && nearestDistance <= (ball.radius || 10) + 22) {
          if (nearestTeam === 1) possessionRef.current.red++;
          if (nearestTeam === 2) possessionRef.current.blue++;
        }
      }
      const possession = possessionRef.current;
      const possessionTotal = possession.red + possession.blue;
      const current = room?.currentPlayer;
      const renderer = room?.renderer;
      const transportPing = store.get("transportPing");
      const currentLatency = latencyRef.current;
      const patch = {
        fps: round(callMetric(renderer, "fps")),
        inputLag: round(callMetric(renderer, "inputLag"), 1),
        renderTime: round(callMetric(renderer, "renderTime"), 2),
        jitter: round(standardDeviation(samplesRef.current), 1),
        playerName: current?.name ?? null,
        playerAvatar: current ? current.avatar || current.avatarNumber || null : null,
        playerPing: Number.isFinite(current?.ping) ? current.ping : null,
        hostPing: room?.isHost ? 0 : Number.isFinite(transportPing) ? Math.round(transportPing) : Number.isFinite(current?.ping) ? current.ping : Number.isFinite(currentLatency) ? Math.round(currentLatency) : null,
        map: gameState?.stadium?.name || room?.stadium?.name || store.get("map")
      };
      if (gameState) {
        patch.matchRed = gameState.redScore;
        patch.matchBlue = gameState.blueScore;
        patch.matchTime = Math.max(0, Math.floor(gameState.timeElapsed || 0));
      }
      if (possessionTotal) {
        patch.possessionRed = Math.round(possession.red * 100 / possessionTotal);
        patch.possessionBlue = Math.round(possession.blue * 100 / possessionTotal);
      }
      const colors = room?.state?.teamColors || room?.teamColors;
      const red = readTeamPalette(colors?.[1], "#E56E56");
      const blue = readTeamPalette(colors?.[2], "#5689E5");
      const key = `${paletteKey(red)}/${paletteKey(blue)}`;
      if (key !== teamColorsKeyRef.current) {
        teamColorsKeyRef.current = key;
        patch.teamColors = { red, blue };
      }
      store.patch(patch);
    };
    tick();
    const interval = setInterval(tick, TELEMETRY_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [enabled, roomRef, store]);
  useEffect(() => {
    if (!enabled || !systemEnabled) return void 0;
    let cancelled = false;
    let battery;
    const sumTimes = (cpus) => {
      let idle = 0;
      let total = 0;
      for (const cpu of cpus) {
        for (const key in cpu.times) total += cpu.times[key];
        idle += cpu.times.idle;
      }
      return { idle, total };
    };
    const readSystem = () => {
      try {
        const os = window.require?.("os");
        if (!os) return;
        const current = sumTimes(os.cpus());
        let cpu = null;
        if (cpuRef.current) {
          const total = current.total - cpuRef.current.total;
          const idle = current.idle - cpuRef.current.idle;
          if (total > 0) cpu = Math.max(0, Math.min(100, 100 * (1 - idle / total)));
        }
        cpuRef.current = current;
        const memory = 100 * (1 - os.freemem() / os.totalmem());
        const processMemory = window.process?.memoryUsage ? window.process.memoryUsage().rss / 1048576 : null;
        if (!cancelled) store.patch({ cpu: round(cpu), memory: round(memory), processMemory: round(processMemory) });
      } catch {
      }
    };
    const updateBattery = () => store.set("battery", battery ? round(battery.level * 100) : null);
    navigator.getBattery?.().then((value) => {
      if (cancelled) return;
      battery = value;
      updateBattery();
      battery.addEventListener("levelchange", updateBattery);
    }).catch(() => {
    });
    readSystem();
    const interval = setInterval(readSystem, SYSTEM_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
      battery?.removeEventListener("levelchange", updateBattery);
    };
  }, [enabled, systemEnabled, store]);
  useEffect(() => {
    if (!enabled || !systemEnabled || window.process?.platform !== "win32" || !window.require) return void 0;
    const script = [
      "try{(Get-Process -Id $PID).PriorityClass='Idle'}catch{}",
      "while($true){",
      "$g=(Get-Counter '\\GPU Engine(*)\\Utilization Percentage' -ErrorAction SilentlyContinue).CounterSamples|Measure-Object CookedValue -Sum;",
      "$v=(Get-Counter '\\GPU Adapter Memory(*)\\Dedicated Usage' -ErrorAction SilentlyContinue).CounterSamples|Measure-Object CookedValue -Sum;",
      "$t=Get-CimInstance -Namespace root/wmi -Class MSAcpi_ThermalZoneTemperature -ErrorAction SilentlyContinue|Select-Object -First 1;",
      "[Console]::Out.WriteLine(([pscustomobject]@{gpu=[math]::Min(100,[double]$g.Sum);vram=[double]$v.Sum/1MB;temperature=if($t){($t.CurrentTemperature/10)-273.15}else{$null}}|ConvertTo-Json -Compress));",
      `Start-Sleep -Seconds ${GPU_SAMPLE_SECONDS}`,
      "}"
    ].join("");
    let child3;
    let buffer2 = "";
    try {
      child3 = window.require("child_process").spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], { windowsHide: true, stdio: ["ignore", "pipe", "ignore"] });
      child3.stdout.setEncoding("utf8");
      child3.stdout.on("data", (chunk) => {
        buffer2 += chunk;
        let newline;
        while ((newline = buffer2.indexOf("\n")) >= 0) {
          const line = buffer2.slice(0, newline).trim();
          buffer2 = buffer2.slice(newline + 1);
          if (!line) continue;
          try {
            const result = JSON.parse(line);
            store.patch({ gpu: round(result.gpu), vram: round(result.vram), temperature: round(result.temperature) });
          } catch {
          }
        }
      });
      child3.on("error", () => {
      });
    } catch {
    }
    return () => {
      try {
        child3?.kill();
      } catch {
      }
    };
  }, [enabled, systemEnabled, store]);
  useEffect(() => {
    if (!enabled || !window.getHaxNetworkStats) return void 0;
    let cancelled = false;
    const readNetwork = async () => {
      try {
        const network = await window.getHaxNetworkStats();
        if (!cancelled) store.patch({ transportPing: round(network.transportRtt), packetLoss: round(network.packetLoss, 1), choke: round(network.choke, 1) });
      } catch {
      }
    };
    readNetwork();
    const interval = setInterval(readNetwork, NETWORK_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [enabled, store]);
  return store;
}

// plugins-src/hud/musicProviders.js
var LAST_FM_ENDPOINT = "https://ws.audioscrobbler.com/2.0/";
var LIBRE_FM_ENDPOINT = "https://libre.fm/2.0/";
var LIBRE_FM_API_KEY = "0".repeat(32);
var LISTENBRAINZ_ENDPOINT = "https://api.listenbrainz.org/1/user/";
function text(value) {
  if (typeof value === "string") return value.trim();
  if (value && typeof value["#text"] === "string") return value["#text"].trim();
  return "";
}
function largestImage(images) {
  if (!Array.isArray(images)) return "";
  return [...images].reverse().map((image) => text(image)).find(Boolean) || "";
}
function buildLastFmRecentTracksUrl(username, apiKey, endpoint = LAST_FM_ENDPOINT) {
  const params = new URLSearchParams({
    method: "user.getrecenttracks",
    user: String(username || "").trim(),
    api_key: String(apiKey || "").trim(),
    format: "json",
    limit: "1",
    extended: "1"
  });
  return `${endpoint}?${params}`;
}
function buildLibreFmRecentTracksUrl(username) {
  return buildLastFmRecentTracksUrl(username, LIBRE_FM_API_KEY, LIBRE_FM_ENDPOINT);
}
var LAST_FM_ERRORS = {
  6: "Last.fm user not found",
  10: "Invalid Last.fm API key",
  17: "Last.fm profile is private",
  26: "Last.fm API key suspended",
  29: "Last.fm rate limit, retrying",
  33: "Last.fm Pro required for this key"
};
var LIBRE_FM_ERRORS = { 6: "Libre.fm user not found", 7: "Libre.fm user not found", 29: "Libre.fm rate limit, retrying" };
var LastFmError = class extends Error {
  constructor(code, message, service = "lastfm") {
    const known = service === "librefm" ? LIBRE_FM_ERRORS[code] : LAST_FM_ERRORS[code];
    super(known || message || `${service === "librefm" ? "Libre.fm" : "Last.fm"} rejected the request`);
    this.name = "LastFmError";
    this.code = code;
    this.detail = message;
  }
};
function normalizeLastFmResponse(result, service = "lastfm") {
  if (result?.error) {
    const error = result.error;
    throw typeof error === "object" ? new LastFmError(Number(error.code), error["#text"], service) : new LastFmError(Number(error), result.message, service);
  }
  const rawTracks = result?.recenttracks?.track;
  const track = Array.isArray(rawTracks) ? rawTracks[0] : rawTracks;
  if (!track) return null;
  const artist = text(track.artist?.name || track.artist);
  const title = text(track.name);
  if (!artist && !title) return null;
  return {
    artist: artist || "Unknown artist",
    title: title || "Unknown track",
    album: text(track.album),
    artwork: largestImage(track.image),
    url: text(track.url),
    nowPlaying: String(track["@attr"]?.nowplaying || "").toLowerCase() === "true",
    playedAt: Number(track.date?.uts) ? Number(track.date.uts) * 1e3 : null
  };
}
var ListenBrainzError = class extends Error {
  constructor(message, detail) {
    super(message);
    this.name = "ListenBrainzError";
    this.detail = detail;
  }
};
async function listenBrainzGet(path, signal) {
  const response = await fetch(`${LISTENBRAINZ_ENDPOINT}${path}`, { signal });
  const body = await response.json().catch(() => null);
  if (response.ok && body) return body.payload;
  if (response.status === 404) throw new ListenBrainzError("ListenBrainz user not found", body?.error);
  if (response.status === 429) throw new ListenBrainzError("ListenBrainz rate limit, retrying", body?.error);
  throw new ListenBrainzError("ListenBrainz unavailable", body?.error || `HTTP ${response.status}`);
}
function normalizeListenBrainzListen(listen, nowPlaying) {
  const metadata = listen?.track_metadata;
  if (!metadata || !metadata.artist_name && !metadata.track_name) return null;
  const info = metadata.additional_info || {};
  const releaseMbid = metadata.mbid_mapping?.caa_release_mbid;
  return {
    artist: metadata.artist_name || "Unknown artist",
    title: metadata.track_name || "Unknown track",
    album: metadata.release_name || "",
    artwork: releaseMbid ? `https://coverartarchive.org/release/${releaseMbid}/front-250` : "",
    url: info.origin_url || "",
    nowPlaying,
    playedAt: listen.listened_at ? listen.listened_at * 1e3 : null
  };
}
async function fetchListenBrainzTrack(username, { includeLastPlayed = true, signal } = {}) {
  const user = encodeURIComponent(String(username || "").trim());
  const playing = await listenBrainzGet(`${user}/playing-now`, signal);
  const current = normalizeListenBrainzListen(playing?.listens?.[0], true);
  if (current || !includeLastPlayed) return current;
  const recent = await listenBrainzGet(`${user}/listens?count=1`, signal);
  return normalizeListenBrainzListen(recent?.listens?.[0], false);
}
var artworkCache = /* @__PURE__ */ new Map();
var normalizeName = (value) => String(value || "").toLowerCase().normalize("NFKD").replace(new RegExp("\\p{M}", "gu"), "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
async function lookupArtwork(artist, title, signal) {
  const key = `${normalizeName(artist)}|${normalizeName(title)}`;
  if (artworkCache.has(key)) return artworkCache.get(key);
  const params = new URLSearchParams({ term: `${artist} ${title}`, entity: "song", limit: "5" });
  const response = await fetch(`https://itunes.apple.com/search?${params}`, { signal });
  if (!response.ok) return null;
  const results = (await response.json().catch(() => null))?.results || [];
  const wantedArtist = normalizeName(artist);
  const match = results.find((result) => normalizeName(result.artistName) === wantedArtist && normalizeName(result.trackName) === normalizeName(title)) || results.find((result) => normalizeName(result.artistName) === wantedArtist) || null;
  const found = match?.artworkUrl100 ? { artwork: match.artworkUrl100.replace(/\/\d+x\d+bb\./, "/300x300bb."), album: match.collectionName || "" } : null;
  artworkCache.set(key, found);
  return found;
}
async function withArtwork(track, signal) {
  if (!track || track.artwork || track.artist === "Unknown artist") return track;
  try {
    const found = await lookupArtwork(track.artist, track.title, signal);
    return found ? { ...track, artwork: found.artwork, album: track.album || found.album } : track;
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    return track;
  }
}

// plugins-src/hud/spotify.js
var SPOTIFY_REDIRECT_PORT = 43821;
var SPOTIFY_REDIRECT_URI = `http://127.0.0.1:${SPOTIFY_REDIRECT_PORT}/callback`;
var SCOPES = "user-read-currently-playing user-read-recently-played";
var AUTH_TIMEOUT_MS = 3 * 60 * 1e3;
var SpotifyError = class extends Error {
  constructor(message, { status, needsReconnect = false, detail } = {}) {
    super(message);
    this.name = "SpotifyError";
    this.status = status;
    this.needsReconnect = needsReconnect;
    this.detail = detail;
  }
};
function nodeRequire() {
  for (const scope of typeof window === "undefined" ? [] : [window, window.parent, window.top]) {
    try {
      if (typeof scope?.require === "function") return scope.require;
    } catch {
    }
  }
  return null;
}
function openExternal(url) {
  for (const scope of typeof window === "undefined" ? [] : [window, window.parent, window.top]) {
    try {
      if (scope?.nw?.Shell?.openExternal) {
        scope.nw.Shell.openExternal(url);
        return;
      }
    } catch {
    }
  }
  window.open(url, "_blank", "noopener");
}
var base64Url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function createPkcePair() {
  const verifier = base64Url(crypto.getRandomValues(new Uint8Array(64)));
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  return { verifier, challenge: base64Url(digest) };
}
function buildSpotifyAuthorizeUrl(clientId, challenge, state) {
  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: SPOTIFY_REDIRECT_URI,
    code_challenge_method: "S256",
    code_challenge: challenge,
    scope: SCOPES,
    state
  });
  return `https://accounts.spotify.com/authorize?${params}`;
}
var CALLBACK_PAGE = (title, text2) => `<!doctype html><meta charset="utf-8"><title>${title}</title>
<body style="font-family:sans-serif;background:#121212;color:#fff;display:grid;place-items:center;height:100vh;margin:0">
<div style="text-align:center"><h2 style="color:#1ed760">${title}</h2><p>${text2}</p></div></body>`;
function waitForAuthorizationCode(expectedState) {
  const require2 = nodeRequire();
  if (!require2) return Promise.reject(new SpotifyError("Spotify sign-in needs the desktop app"));
  const http = require2("http");
  return new Promise((resolve, reject) => {
    let settled = false;
    const server = http.createServer((request2, response) => {
      const url = new URL(request2.url, SPOTIFY_REDIRECT_URI);
      if (url.pathname !== "/callback") {
        response.writeHead(404);
        response.end();
        return;
      }
      const error = url.searchParams.get("error");
      const code = url.searchParams.get("code");
      const ok = !error && code && url.searchParams.get("state") === expectedState;
      response.writeHead(ok ? 200 : 400, { "Content-Type": "text/html; charset=utf-8", Connection: "close" });
      response.end(ok ? CALLBACK_PAGE("Spotify connected", "You can close this tab and go back to the game.") : CALLBACK_PAGE("Spotify sign-in failed", error === "access_denied" ? "Access was denied." : "Please try again from the HUD editor."));
      finish(ok ? null : new SpotifyError(error === "access_denied" ? "Spotify access denied" : "Spotify sign-in failed", { detail: error }), code);
    });
    const timer = setTimeout(() => finish(new SpotifyError("Spotify sign-in timed out")), AUTH_TIMEOUT_MS);
    function finish(error, code) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      server.close();
      server.closeAllConnections?.();
      if (error) reject(error);
      else resolve(code);
    }
    server.on("error", (error) => finish(new SpotifyError(error.code === "EADDRINUSE" ? `Port ${SPOTIFY_REDIRECT_PORT} is busy` : "Could not start Spotify sign-in", { detail: error.message })));
    server.listen(SPOTIFY_REDIRECT_PORT, "127.0.0.1");
  });
}
async function tokenRequest(params) {
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params)
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.access_token) {
    const invalidGrant = body?.error === "invalid_grant";
    throw new SpotifyError(invalidGrant ? "Spotify session expired, reconnect" : "Spotify sign-in failed", { status: response.status, needsReconnect: invalidGrant, detail: body?.error_description || body?.error });
  }
  return {
    accessToken: body.access_token,
    refreshToken: body.refresh_token || params.refresh_token,
    expiresAt: Date.now() + (Number(body.expires_in) || 3600) * 1e3
  };
}
async function connectSpotify(clientId) {
  const id = String(clientId || "").trim();
  if (!/^[0-9a-f]{32}$/i.test(id)) throw new SpotifyError("Enter a valid Spotify Client ID");
  const { verifier, challenge } = await createPkcePair();
  const state = base64Url(crypto.getRandomValues(new Uint8Array(16)));
  const codePromise = waitForAuthorizationCode(state);
  openExternal(buildSpotifyAuthorizeUrl(id, challenge, state));
  const code = await codePromise;
  return tokenRequest({ grant_type: "authorization_code", code, redirect_uri: SPOTIFY_REDIRECT_URI, client_id: id, code_verifier: verifier });
}
function refreshSpotifyToken(clientId, refreshToken) {
  return tokenRequest({ grant_type: "refresh_token", refresh_token: refreshToken, client_id: String(clientId || "").trim() });
}
function normalizeSpotifyItem(item, { nowPlaying, playedAt = null }) {
  if (!item) return null;
  const isEpisode = item.type === "episode";
  const images = isEpisode ? item.images || item.show?.images : item.album?.images;
  return {
    artist: isEpisode ? item.show?.name || "Podcast" : (item.artists || []).map((artist) => artist.name).filter(Boolean).join(", ") || "Unknown artist",
    title: item.name || "Unknown track",
    album: isEpisode ? "" : item.album?.name || "",
    artwork: images?.[0]?.url || "",
    url: item.external_urls?.spotify || "",
    nowPlaying,
    playedAt
  };
}
function normalizeSpotifyCurrentlyPlaying(body) {
  if (!body?.item) return null;
  return normalizeSpotifyItem(body.item, { nowPlaying: Boolean(body.is_playing) });
}
function normalizeSpotifyRecentlyPlayed(body) {
  const entry = body?.items?.[0];
  if (!entry) return null;
  return normalizeSpotifyItem(entry.track, { nowPlaying: false, playedAt: Date.parse(entry.played_at) || null });
}
function spotifyForbiddenMessage(detail = "") {
  const text2 = String(detail).toLowerCase();
  if (text2.includes("premium")) return "Spotify Web API needs Premium";
  if (text2.includes("registered")) return "Add your account in the app's User Management";
  return detail ? `Spotify denied access: ${detail}` : "Spotify denied access to this account";
}
async function spotifyGet(path, accessToken, signal) {
  const response = await fetch(`https://api.spotify.com/v1${path}`, { headers: { Authorization: `Bearer ${accessToken}` }, signal });
  if (response.status === 204) return null;
  const body = await response.json().catch(() => null);
  if (response.ok) return body;
  const detail = body?.error?.message;
  if (response.status === 401) throw new SpotifyError("Spotify session expired, reconnect", { status: 401, needsReconnect: true, detail });
  if (response.status === 403) throw new SpotifyError(spotifyForbiddenMessage(detail), { status: 403, detail });
  if (response.status === 429) throw new SpotifyError("Spotify rate limit, retrying", { status: 429, detail });
  throw new SpotifyError("Spotify unavailable", { status: response.status, detail });
}
async function fetchSpotifyTrack(accessToken, { includeLastPlayed = true, signal } = {}) {
  const current = normalizeSpotifyCurrentlyPlaying(await spotifyGet("/me/player/currently-playing?additional_types=episode", accessToken, signal));
  if (current?.nowPlaying || !includeLastPlayed) return current;
  return current || normalizeSpotifyRecentlyPlayed(await spotifyGet("/me/player/recently-played?limit=1", accessToken, signal));
}

// plugins-src/hud/localMedia.js
var POLL_SECONDS = 2;
var SCRIPT = String.raw`
$ErrorActionPreference='SilentlyContinue'
try{(Get-Process -Id $PID).PriorityClass='Idle'}catch{}
[Console]::OutputEncoding=[Text.Encoding]::UTF8
$mgr=$null
try{
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTask=[System.WindowsRuntimeSystemExtensions].GetMethods()|?{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation${"`"}1'}|select -First 1
function Wait-Op($op,[Type]$t){$task=$asTask.MakeGenericMethod($t).Invoke($null,@($op));[void]$task.Wait(3000);$task.Result}
$TM=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager,Windows.Media.Control,ContentType=WindowsRuntime]
$TP=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties,Windows.Media.Control,ContentType=WindowsRuntime]
$TS=[Windows.Storage.Streams.IRandomAccessStreamWithContentType,Windows.Storage.Streams,ContentType=WindowsRuntime]
$asRead=[System.IO.WindowsRuntimeStreamExtensions].GetMethod("AsStreamForRead",[Type[]]@([Windows.Storage.Streams.IInputStream,Windows.Storage.Streams,ContentType=WindowsRuntime]))
$mgr=Wait-Op ($TM::RequestAsync()) $TM
}catch{}
$lastKeys=@{}
while($true){
$list=New-Object System.Collections.ArrayList
if($mgr){try{
foreach($ses in @($mgr.GetSessions())){try{
$p=Wait-Op ($ses.TryGetMediaPropertiesAsync()) $TP
if(-not $p -or -not ($p.Title -or $p.Artist)){continue}
$app=[string]$ses.SourceAppUserModelId
$o=@{source='smtc';app=$app;artist=[string]$p.Artist;title=[string]$p.Title;album=[string]$p.AlbumTitle;playing=($ses.GetPlaybackInfo().PlaybackStatus -eq 4)}
$key="$($p.Artist)|$($p.Title)"
if($lastKeys[$app] -ne $key){$lastKeys[$app]=$key;$art=''
try{if($p.Thumbnail){$st=Wait-Op ($p.Thumbnail.OpenReadAsync()) $TS
if($st){$ns=$asRead.Invoke($null,@($st));$ms=New-Object IO.MemoryStream;$ns.CopyTo($ms);if($ms.Length -gt 0 -and $ms.Length -lt 1500000){$art="data:image/jpeg;base64,"+[Convert]::ToBase64String($ms.ToArray())};$ns.Dispose()}}}catch{}
$o.artwork=$art}
[void]$list.Add($o)
}catch{}}}catch{}}
if(-not ($list|?{$_.app -match 'spotify'})){
$w=Get-Process Spotify|?{$_.MainWindowTitle -match ' - '}|select -First 1
if($w){$parts=$w.MainWindowTitle -split ' - ',2;[void]$list.Add(@{source='window';app='Spotify.exe';artist=$parts[0];title=$parts[1];album='';playing=$true})}
}
try{[Console]::Out.WriteLine((ConvertTo-Json -InputObject @{sessions=@($list)} -Compress -Depth 4));[Console]::Out.Flush()}catch{exit}
Start-Sleep -Seconds ${POLL_SECONDS}
}
`;
function nodeRequire2() {
  for (const scope of typeof window === "undefined" ? [] : [window, window.parent, window.top]) {
    try {
      if (typeof scope?.require === "function") return scope.require;
    } catch {
    }
  }
  return null;
}
function isLocalMediaSupported() {
  const require2 = nodeRequire2();
  if (!require2) return false;
  try {
    return require2("process").platform === "win32";
  } catch {
    return false;
  }
}
var listeners = /* @__PURE__ */ new Set();
var child = null;
var latest = void 0;
var artworkByApp = /* @__PURE__ */ new Map();
function trackFromSession(session) {
  if (!session || !session.title && !session.artist) return null;
  const app = String(session.app || "");
  const key = `${session.artist}|${session.title}`;
  if (typeof session.artwork === "string") artworkByApp.set(app, { key, url: session.artwork });
  const art = artworkByApp.get(app);
  return {
    app,
    artist: session.artist || "Unknown artist",
    title: session.title || "Unknown track",
    album: session.album || "",
    artwork: art?.key === key ? art.url : "",
    url: "",
    nowPlaying: Boolean(session.playing),
    paused: !session.playing,
    playedAt: null
  };
}
var BROWSER_APP = /chrome|msedge|firefox|opera|brave|vivaldi|arc/i;
var YOUTUBE_MUSIC_APP = /youtube|ytmusic|pear|music\.youtube/i;
function pickLocalTrack(tracks, filter = "any") {
  let candidates = tracks;
  if (filter === "youtube") {
    const dedicated = tracks.filter((track) => YOUTUBE_MUSIC_APP.test(track.app));
    candidates = dedicated.length ? dedicated : tracks.filter((track) => BROWSER_APP.test(track.app));
  }
  return candidates.find((track) => track.nowPlaying) || candidates[0] || null;
}
function emit(value) {
  latest = value;
  for (const listener of listeners) listener(value);
}
function start() {
  const require2 = nodeRequire2();
  if (!require2) {
    emit({ error: "Local music needs the desktop app" });
    return;
  }
  let buffer2 = "";
  try {
    const encoded = require2("buffer").Buffer.from(SCRIPT, "utf16le").toString("base64");
    child = require2("child_process").spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded], { windowsHide: true, stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    child = null;
    emit({ error: "Could not read local music" });
    return;
  }
  const process = child;
  process.stdout.setEncoding("utf8");
  process.stdout.on("data", (chunk) => {
    buffer2 += chunk;
    let newline;
    while ((newline = buffer2.indexOf("\n")) >= 0) {
      const line = buffer2.slice(0, newline).trim();
      buffer2 = buffer2.slice(newline + 1);
      if (!line) continue;
      try {
        emit({ tracks: (JSON.parse(line).sessions || []).map(trackFromSession).filter(Boolean) });
      } catch {
      }
    }
  });
  const onExit = () => {
    if (child !== process) return;
    child = null;
    if (listeners.size) emit({ error: "Local music reader stopped" });
  };
  process.on("exit", onExit);
  process.on("error", onExit);
}
function stop() {
  const process = child;
  child = null;
  latest = void 0;
  artworkByApp.clear();
  try {
    process?.kill();
  } catch {
  }
}
function subscribeLocalMedia(listener) {
  listeners.add(listener);
  if (!child) start();
  else if (latest !== void 0) listener(latest);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) stop();
  };
}
if (typeof window !== "undefined") window.addEventListener("beforeunload", stop);

// plugins-src/hud/useMusicNowPlaying.js
var SETUP_MESSAGES = {
  local: "Nothing playing",
  youtube: "Play YouTube Music",
  listenbrainz: "Enter ListenBrainz user",
  librefm: "Enter Libre.fm user",
  lastfm: "Connect Last.fm",
  spotify: "Connect Spotify"
};
var PROVIDER_NAMES = { listenbrainz: "ListenBrainz", librefm: "Libre.fm", lastfm: "Last.fm", spotify: "Spotify" };
var PROVIDERS = Object.keys(SETUP_MESSAGES);
var LOCAL_PROVIDERS = /* @__PURE__ */ new Set(["local", "youtube"]);
function isLocalMusicProvider(provider) {
  return LOCAL_PROVIDERS.has(provider);
}
function musicProvider(options) {
  return PROVIDERS.includes(options?.provider) ? options.provider : "local";
}
async function loadScrobblerTrack(url, service, signal) {
  const response = await fetch(url, { signal });
  const body = await response.json().catch(() => null);
  if (!body) throw new Error(`${PROVIDER_NAMES[service]} returned ${response.status}`);
  return normalizeLastFmResponse(body, service);
}
function errorMessage(error, provider) {
  if (["LastFmError", "SpotifyError", "ListenBrainzError"].includes(error?.name)) return error.message;
  return `${PROVIDER_NAMES[provider]} unavailable`;
}
function useMusicNowPlaying(options = {}, enabled = false, onOptionsChange) {
  const provider = musicProvider(options);
  const [state, setState] = useState({ status: "setup", track: null, message: SETUP_MESSAGES[provider] });
  const username = String(options.lastFmUsername || "").trim();
  const listenBrainzUsername = String(options.listenBrainzUsername || "").trim();
  const libreFmUsername = String(options.libreFmUsername || "").trim();
  const apiKey = String(options.lastFmApiKey || "").trim();
  const spotifyClientId = String(options.spotifyClientId || "").trim();
  const spotifyRefreshToken = String(options.spotifyRefreshToken || "").trim();
  const includeLastPlayed = options.showLastPlayed !== false;
  const refreshSeconds = Math.min(120, Math.max(10, Number(options.refreshSeconds) || 15));
  const onOptionsChangeRef = useRef(onOptionsChange);
  onOptionsChangeRef.current = onOptionsChange;
  const spotifyTokenRef = useRef(null);
  useEffect(() => {
    if (!enabled || !LOCAL_PROVIDERS.has(provider)) return void 0;
    if (!isLocalMediaSupported()) {
      setState({ status: "error", track: null, message: "Reading this PC needs Windows" });
      return void 0;
    }
    return subscribeLocalMedia(({ tracks, error }) => {
      const track = error ? null : pickLocalTrack(tracks, provider === "youtube" ? "youtube" : "any");
      if (error) setState({ status: "error", track: null, message: error });
      else if (!track) setState({ status: "idle", track: null, message: SETUP_MESSAGES[provider] });
      else setState({ status: track.nowPlaying ? "playing" : "idle", track, message: track.nowPlaying ? "Now playing" : "Paused" });
    });
  }, [enabled, provider]);
  useEffect(() => {
    if (!enabled || LOCAL_PROVIDERS.has(provider)) return void 0;
    const configured = {
      spotify: spotifyClientId && spotifyRefreshToken,
      listenbrainz: listenBrainzUsername,
      librefm: libreFmUsername,
      lastfm: username && apiKey
    }[provider];
    if (!configured) {
      setState({ status: "setup", track: null, message: SETUP_MESSAGES[provider] });
      return void 0;
    }
    let controller;
    let stopped = false;
    let interval;
    const spotifyAccessToken = async () => {
      const cached = spotifyTokenRef.current;
      if (cached?.refreshToken === spotifyRefreshToken && cached.expiresAt - 6e4 > Date.now()) return cached.accessToken;
      const tokens = await refreshSpotifyToken(spotifyClientId, spotifyRefreshToken);
      spotifyTokenRef.current = tokens;
      if (tokens.refreshToken && tokens.refreshToken !== spotifyRefreshToken) {
        spotifyTokenRef.current = { ...tokens };
        onOptionsChangeRef.current?.({ spotifyRefreshToken: tokens.refreshToken });
      }
      return tokens.accessToken;
    };
    const load = async () => {
      if (stopped) return;
      controller?.abort();
      controller = new AbortController();
      setState((current) => current.track ? current : { status: "loading", track: null, message: "Loading music" });
      try {
        const signal = controller.signal;
        let track;
        if (provider === "spotify") track = await fetchSpotifyTrack(await spotifyAccessToken(), { includeLastPlayed, signal });
        else if (provider === "listenbrainz") track = await fetchListenBrainzTrack(listenBrainzUsername, { includeLastPlayed, signal });
        else if (provider === "librefm") track = await loadScrobblerTrack(buildLibreFmRecentTracksUrl(libreFmUsername), "librefm", signal);
        else track = await loadScrobblerTrack(buildLastFmRecentTracksUrl(username, apiKey), "lastfm", signal);
        if (provider !== "spotify") track = await withArtwork(track, signal);
        if (stopped) return;
        if (!track) setState({ status: "idle", track: null, message: provider === "spotify" ? "Nothing playing" : "No recent tracks" });
        else setState({ status: track.nowPlaying ? "playing" : "idle", track, message: track.nowPlaying ? "Now playing" : "Last played" });
      } catch (error) {
        if (error?.name === "AbortError" || stopped) return;
        if (error?.detail || error?.code) console.warn(`[Music HUD] ${provider} error:`, error.code ?? error.status ?? "", error.detail ?? error.message);
        if (error?.needsReconnect) {
          spotifyTokenRef.current = null;
          stopped = true;
          clearInterval(interval);
        }
        setState((current) => ({ status: "error", track: current.track, message: errorMessage(error, provider) }));
      }
    };
    load();
    interval = setInterval(load, refreshSeconds * 1e3);
    return () => {
      stopped = true;
      clearInterval(interval);
      controller?.abort();
    };
  }, [apiKey, enabled, includeLastPlayed, libreFmUsername, listenBrainzUsername, provider, refreshSeconds, spotifyClientId, spotifyRefreshToken, username]);
  return state;
}

// plugins-src/hud/HudElementPicker.jsx
var WIDGET_IDS = Object.keys(HUD_WIDGET_DEFINITIONS);
var Stat = ({ label, value }) => /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__stat", children: [
  /* @__PURE__ */ jsx("small", { children: label }),
  /* @__PURE__ */ jsx("b", { children: value })
] });
var samples = null;
var getSamples = () => samples ??= {
  keystrokes: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__keys", children: [
    /* @__PURE__ */ jsx("i", {}),
    /* @__PURE__ */ jsx("i", { className: "on", children: "W" }),
    /* @__PURE__ */ jsx("i", {}),
    /* @__PURE__ */ jsx("i", { children: "A" }),
    /* @__PURE__ */ jsx("i", { children: "S" }),
    /* @__PURE__ */ jsx("i", { className: "on", children: "D" })
  ] }),
  nick: /* @__PURE__ */ jsx(Stat, { label: "NICK", value: "Player" }),
  avatar: /* @__PURE__ */ jsx("span", { className: "hud-picker-sample__avatar", children: "10" }),
  room: /* @__PURE__ */ jsx(Stat, { label: "ROOM", value: "Futsal 3v3" }),
  map: /* @__PURE__ */ jsx(Stat, { label: "MAP", value: "Classic" }),
  teamColors: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__shirts", children: [
    /* @__PURE__ */ jsx("i", { style: { background: "#e56e56" } }),
    /* @__PURE__ */ jsx("i", { style: { background: "#5689e5" } })
  ] }),
  latency: /* @__PURE__ */ jsx(Stat, { label: "PING", value: "32 ms" }),
  network: /* @__PURE__ */ jsx(Stat, { label: "LOSS", value: "0.0%" }),
  extrapolation: /* @__PURE__ */ jsx(Stat, { label: "EXTRAP", value: "50 ms" }),
  handicap: /* @__PURE__ */ jsx(Stat, { label: "HCP", value: "0 ms" }),
  fps: /* @__PURE__ */ jsx(Stat, { label: "FPS", value: "144" }),
  inputLag: /* @__PURE__ */ jsx(Stat, { label: "INPUT", value: "4.2 ms" }),
  render: /* @__PURE__ */ jsx(Stat, { label: "RENDER", value: "1.1 ms" }),
  system: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Stat, { label: "CPU", value: "12%" }),
    /* @__PURE__ */ jsx(Stat, { label: "GPU", value: "31%" })
  ] }),
  match: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__score", children: [
    /* @__PURE__ */ jsx("b", { className: "red", children: "2" }),
    /* @__PURE__ */ jsx("small", { children: "02:31" }),
    /* @__PURE__ */ jsx("b", { className: "blue", children: "1" })
  ] }),
  possession: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__possession", children: [
    /* @__PURE__ */ jsx("i", { style: { flexGrow: 54 } }),
    /* @__PURE__ */ jsx("i", { style: { flexGrow: 46 } })
  ] }),
  shots: /* @__PURE__ */ jsx(Stat, { label: "SHOTS", value: "3 : 2" }),
  streak: /* @__PURE__ */ jsx(Stat, { label: "STREAK", value: "\xD73" }),
  goalFeed: /* @__PURE__ */ jsx(Stat, { label: "\u26BD 12'", value: "Player" }),
  ballSpeed: /* @__PURE__ */ jsx(Stat, { label: "BALL", value: "720 px/s" }),
  clock: /* @__PURE__ */ jsx(Stat, { label: "\u{1F552}", value: "20:19" }),
  weather: /* @__PURE__ */ jsx(Stat, { label: "\u2600", value: "27\xB0C" }),
  radar: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__radar", children: [
    /* @__PURE__ */ jsx("i", { className: "r", style: { left: "28%", top: "40%" } }),
    /* @__PURE__ */ jsx("i", { className: "r", style: { left: "38%", top: "68%" } }),
    /* @__PURE__ */ jsx("i", { className: "b", style: { left: "66%", top: "35%" } }),
    /* @__PURE__ */ jsx("i", { className: "b", style: { left: "72%", top: "62%" } }),
    /* @__PURE__ */ jsx("i", { className: "ball", style: { left: "52%", top: "52%" } })
  ] }),
  shorts: /* @__PURE__ */ jsx("span", { className: "hud-picker-sample__shorts", children: /* @__PURE__ */ jsx("i", { children: "\u25B6" }) }),
  music: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__music", children: [
    /* @__PURE__ */ jsx("i", { children: "\u266B" }),
    /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("b", { children: "Track" }),
      /* @__PURE__ */ jsx("small", { children: "Artist" })
    ] })
  ] })
};
var SYSTEM_METRICS = { cpu: "CPU", gpu: "GPU", memory: "RAM", processMemory: "App memory", vram: "VRAM", temperature: "Temperature", battery: "Battery" };
function HudSwitch({ on }) {
  return /* @__PURE__ */ jsx("span", { className: `hud-switch${on ? " hud-switch--on" : ""}`, "aria-hidden": "true", children: /* @__PURE__ */ jsx("i", {}) });
}
var normalize = (value) => value.toLowerCase().normalize("NFKD").replace(new RegExp("\\p{M}", "gu"), "");
var HudPickerTile = memo(function HudPickerTile2({ id, active, detailed, selected, onToggle, onEdit }) {
  const definition = HUD_WIDGET_DEFINITIONS[id];
  return /* @__PURE__ */ jsxs("div", { className: `hud-picker-tile${active ? " hud-picker-tile--on" : ""}${selected ? " hud-picker-tile--selected" : ""}`, children: [
    /* @__PURE__ */ jsxs("button", { type: "button", className: "hud-picker-tile__toggle", "aria-pressed": active, title: definition.description, "data-hud-toggle": id, onClick: () => onToggle(id, !active), children: [
      /* @__PURE__ */ jsx("span", { className: "hud-picker-tile__preview", children: /* @__PURE__ */ jsx("span", { className: "hud-picker-sample", children: getSamples()[id] }) }),
      /* @__PURE__ */ jsxs("span", { className: "hud-picker-tile__copy", children: [
        /* @__PURE__ */ jsx("strong", { children: definition.label }),
        detailed && /* @__PURE__ */ jsx("small", { children: definition.description })
      ] }),
      /* @__PURE__ */ jsx(HudSwitch, { on: active })
    ] }),
    onEdit && active && /* @__PURE__ */ jsx("button", { type: "button", className: "hud-picker-tile__edit", title: `Edit ${definition.label}`, "aria-label": `Edit ${definition.label}`, onClick: () => onEdit(id), children: "\u270E" })
  ] });
});
function HudElementPicker({ hud, onToggle, onToggleMany, detailed = false, selectedIds, onEdit, onSystemMetric }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const isOn = (id) => hud.widgets[id]?.visible === true;
  const activeCount = WIDGET_IDS.filter(isOn).length;
  const visibleIds = useMemo(() => {
    const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
    return WIDGET_IDS.filter((id) => {
      const definition = HUD_WIDGET_DEFINITIONS[id];
      if (filter === "on" && !hud.widgets[id]?.visible) return false;
      if (filter !== "all" && filter !== "on" && definition.category !== filter) return false;
      const haystack = normalize(`${definition.label} ${definition.description} ${definition.category}`);
      return words.every((word) => haystack.includes(word));
    });
  }, [filter, hud.widgets, query]);
  const groups = HUD_CATEGORIES.map((category) => [category, visibleIds.filter((id) => HUD_WIDGET_DEFINITIONS[id].category === category)]).filter(([, ids]) => ids.length);
  const allVisibleOn = visibleIds.length > 0 && visibleIds.every(isOn);
  const filters = [["all", "All"], ["on", `On \xB7 ${activeCount}`], ...HUD_CATEGORIES.map((category) => [category, category])];
  return /* @__PURE__ */ jsxs("div", { className: `hud-picker${detailed ? " hud-picker--detailed" : ""}`, children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-picker__toolbar", children: [
      /* @__PURE__ */ jsxs("label", { className: "hud-picker__search", children: [
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "\u2315" }),
        /* @__PURE__ */ jsx("input", { type: "search", value: query, placeholder: "Search elements", onChange: (event) => setQuery(event.target.value), onKeyDown: (event) => {
          if (event.key === "Escape" && query) {
            event.stopPropagation();
            setQuery("");
          }
        } })
      ] }),
      /* @__PURE__ */ jsxs("button", { type: "button", className: "hud-picker__bulk", disabled: !visibleIds.length, onClick: () => onToggleMany(visibleIds, !allVisibleOn), children: [
        allVisibleOn ? "Hide" : "Show",
        " ",
        visibleIds.length === WIDGET_IDS.length ? "all" : `${visibleIds.length}`
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "hud-picker__filters", role: "tablist", children: filters.map(([value, label]) => /* @__PURE__ */ jsx("button", { type: "button", role: "tab", "aria-selected": filter === value, className: filter === value ? "active" : "", onClick: () => setFilter(value), children: label }, value)) }),
    /* @__PURE__ */ jsxs("div", { className: "hud-picker__body", children: [
      groups.map(([category, ids]) => /* @__PURE__ */ jsxs("section", { className: "hud-picker__group", children: [
        /* @__PURE__ */ jsxs("h4", { children: [
          category,
          /* @__PURE__ */ jsxs("span", { children: [
            ids.filter(isOn).length,
            "/",
            ids.length
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "hud-picker__grid", children: ids.map((id) => /* @__PURE__ */ jsx(HudPickerTile, { id, active: isOn(id), detailed, selected: selectedIds?.includes(id), onToggle, onEdit }, id)) }),
        onSystemMetric && category === "Performance" && ids.includes("system") && isOn("system") && /* @__PURE__ */ jsxs("div", { className: "hud-picker__metrics", children: [
          /* @__PURE__ */ jsx("span", { children: "System shows" }),
          Object.entries(SYSTEM_METRICS).map(([metric, label]) => {
            const enabled = hud.systemMetrics?.[metric] === true;
            return /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": enabled, className: enabled ? "active" : "", onClick: () => onSystemMetric(metric, !enabled), children: label }, metric);
          })
        ] })
      ] }, category)),
      !groups.length && /* @__PURE__ */ jsx("p", { className: "hud-picker__empty", children: filter === "on" && !query ? "No elements are on yet." : "No elements match your search." })
    ] })
  ] });
}

// plugins-src/hud/HudControls.jsx
function RangeNumber({ label, value, min, max, step, suffix = "", onChange }) {
  const update = (event) => onChange(Math.min(max, Math.max(min, Number(event.target.value))));
  return /* @__PURE__ */ jsxs("label", { className: "hud-editor-control", children: [
    /* @__PURE__ */ jsx("span", { children: label }),
    /* @__PURE__ */ jsx("input", { type: "range", min, max, step, value, onChange: update }),
    /* @__PURE__ */ jsxs("span", { className: "hud-number", children: [
      /* @__PURE__ */ jsx("input", { type: "number", min, max, step, value, onChange: update }),
      suffix
    ] })
  ] });
}
function OptionToggle({ label, checked, onChange }) {
  return /* @__PURE__ */ jsxs("label", { className: "hud-editor-option", children: [
    /* @__PURE__ */ jsx("span", { children: label }),
    /* @__PURE__ */ jsx("button", { type: "button", className: checked ? "active" : "", "aria-pressed": checked, onClick: () => onChange(!checked), children: checked ? "ON" : "OFF" })
  ] });
}

// plugins-src/hud/HudPlugins.jsx
var KNOWN = {
  autoJoin: { label: "Auto Join", mark: "\u21BB" },
  clips: { label: "Clips & replays", mark: "\u25B6" },
  discordPresence: { label: "Discord Rich Presence", mark: "\u25C9" },
  modifyPlayerPing: { label: "Modify ping", mark: "\u224B" }
};
var SELF = "hud";
var labelOf = (plugin) => KNOWN[plugin.name]?.label ?? plugin.name;
var markOf = (plugin) => KNOWN[plugin.name]?.mark ?? plugin.name.slice(0, 1).toUpperCase();
var humanize = (name) => name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()).replace(/ ([A-Z])(?=[a-z])/g, (m) => m.toLowerCase());
function usePlugins(api) {
  const store = useMemo(() => {
    let snapshot = api ? api.list() : [];
    return {
      subscribe: (listener) => api ? api.subscribe(() => {
        snapshot = api.list();
        listener();
      }) : () => {
      },
      get: () => snapshot
    };
  }, [api]);
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}
function KeyField({ label, value, onChange }) {
  const [listening, setListening] = useState(false);
  useEffect(() => {
    if (!listening) return void 0;
    const onKey = (event) => {
      event.preventDefault();
      event.stopPropagation();
      setListening(false);
      if (event.key !== "Escape") onChange([event.code]);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [listening, onChange]);
  const keys = Array.isArray(value) && value.length ? value.join(" / ") : "None";
  return /* @__PURE__ */ jsxs("label", { className: "hud-editor-option hud-plugin-key", children: [
    /* @__PURE__ */ jsx("span", { children: label }),
    /* @__PURE__ */ jsx("button", { type: "button", className: listening ? "active" : "", onClick: () => setListening((on) => !on), children: listening ? "Press a key\u2026" : keys })
  ] });
}
function VariableControl({ plugin, variable, api }) {
  const label = humanize(variable.name);
  const set = (value2) => api.setVariable(plugin.name, variable.name, value2);
  const { type, range, value } = variable;
  switch (type) {
    case "Boolean":
      return /* @__PURE__ */ jsx(OptionToggle, { label, checked: !!value, onChange: set });
    case "Integer":
    case "Number":
      if (range?.min != null && range?.max != null) {
        return /* @__PURE__ */ jsx(RangeNumber, { label, value: Number(value) || 0, min: range.min, max: range.max, step: range.step ?? (type === "Integer" ? 1 : 0.1), onChange: set });
      }
      return /* @__PURE__ */ jsxs("label", { className: "hud-editor-control hud-plugin-field", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("input", { type: "number", step: type === "Integer" ? 1 : "any", value: value ?? "", onChange: (event) => event.target.value !== "" && set(type === "Integer" ? Math.round(Number(event.target.value)) : Number(event.target.value)) })
      ] });
    case "PlayerId":
    case "Team":
    case "TeamWithSpec":
      return /* @__PURE__ */ jsxs("label", { className: "hud-editor-control hud-plugin-field", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("input", { type: "number", step: 1, value: value ?? "", onChange: (event) => event.target.value !== "" && set(Math.round(Number(event.target.value))) })
      ] });
    case "String":
      return /* @__PURE__ */ jsxs("label", { className: "hud-editor-control hud-plugin-field hud-plugin-field--text", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("input", { type: "text", value: value ?? "", maxLength: range?.max, onChange: (event) => set(event.target.value) })
      ] });
    case "Color":
      return /* @__PURE__ */ jsxs("label", { className: "hud-editor-control hud-plugin-field", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("input", { type: "color", value: typeof value === "string" ? value : "#ffffff", onChange: (event) => set(event.target.value) })
      ] });
    case "Keys":
      return /* @__PURE__ */ jsx(KeyField, { label, value, onChange: set });
    case "Void":
      return /* @__PURE__ */ jsxs("div", { className: "hud-editor-option hud-plugin-action", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("button", { type: "button", disabled: !variable.runnable, title: variable.runnable ? variable.description : "In a room with the plugin on", onClick: () => api.run(plugin.name, variable.name), children: "Run" })
      ] });
    default:
      return /* @__PURE__ */ jsxs("div", { className: "hud-editor-option hud-plugin-action", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("small", { children: "Settings \u2192 Plugins" })
      ] });
  }
}
function PluginSettings({ plugin, api }) {
  const variables = [...plugin.variables].sort((a, b) => (a.type === "Void") - (b.type === "Void"));
  return /* @__PURE__ */ jsxs("div", { className: "hud-plugin-settings", children: [
    /* @__PURE__ */ jsxs("h5", { className: "hud-editor-section", children: [
      labelOf(plugin),
      plugin.version != null && /* @__PURE__ */ jsxs("small", { children: [
        " v",
        plugin.version
      ] })
    ] }),
    plugin.description && /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: plugin.description }),
    !plugin.enabled && /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "Off: turn it on above for these settings to take effect." }),
    variables.map((variable) => /* @__PURE__ */ jsxs("div", { className: "hud-plugin-variable", title: variable.description, children: [
      /* @__PURE__ */ jsx(VariableControl, { plugin, variable, api }),
      variable.description && /* @__PURE__ */ jsx("small", { className: "hud-plugin-variable__hint", children: variable.description })
    ] }, variable.name)),
    !variables.length && /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "This plugin has no settings." })
  ] });
}
function PluginTile({ plugin, selected, detailed, onToggle, onSelect }) {
  const broken = !!plugin.error;
  return /* @__PURE__ */ jsxs("div", { className: `hud-picker-tile${plugin.enabled ? " hud-picker-tile--on" : ""}${selected ? " hud-picker-tile--selected" : ""}`, children: [
    /* @__PURE__ */ jsxs("button", { type: "button", className: "hud-picker-tile__toggle", "aria-pressed": plugin.enabled, disabled: broken, title: broken ? plugin.error : plugin.description, onClick: () => onToggle(plugin, !plugin.enabled), children: [
      /* @__PURE__ */ jsx("span", { className: "hud-picker-tile__preview", children: /* @__PURE__ */ jsx("span", { className: "hud-picker-sample hud-plugin-mark", children: markOf(plugin) }) }),
      /* @__PURE__ */ jsxs("span", { className: "hud-picker-tile__copy", children: [
        /* @__PURE__ */ jsx("strong", { children: labelOf(plugin) }),
        (detailed || broken) && /* @__PURE__ */ jsx("small", { children: broken ? "Could not be loaded" : plugin.description })
      ] }),
      /* @__PURE__ */ jsx(HudSwitch, { on: plugin.enabled })
    ] }),
    !broken && /* @__PURE__ */ jsx("button", { type: "button", className: "hud-picker-tile__edit", title: `Settings of ${labelOf(plugin)}`, "aria-label": `Settings of ${labelOf(plugin)}`, onClick: () => onSelect(selected ? null : plugin.name), children: "\u270E" })
  ] });
}
function HudPlugins({ api, detailed = false }) {
  const plugins = usePlugins(api).filter((plugin) => plugin.name !== SELF);
  const [selectedName, setSelectedName] = useState(null);
  const [error, setError] = useState("");
  if (!api) return null;
  const selected = plugins.find((plugin) => plugin.name === selectedName) ?? null;
  const toggle = (plugin, on) => {
    setError("");
    try {
      api.setEnabled(plugin.name, on);
    } catch (e) {
      setError(e?.message ?? String(e));
    }
  };
  const onCount = plugins.filter((plugin) => plugin.enabled).length;
  return /* @__PURE__ */ jsxs("div", { className: `hud-picker hud-plugins${detailed ? " hud-picker--detailed" : ""}`, children: [
    /* @__PURE__ */ jsxs("section", { className: "hud-picker__group", children: [
      /* @__PURE__ */ jsxs("h4", { children: [
        "Plugins",
        /* @__PURE__ */ jsxs("span", { children: [
          onCount,
          "/",
          plugins.length
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "hud-picker__grid", children: plugins.map((plugin) => /* @__PURE__ */ jsx(PluginTile, { plugin, detailed, selected: plugin === selected, onToggle: toggle, onSelect: setSelectedName }, plugin.name)) }),
      !plugins.length && /* @__PURE__ */ jsx("p", { className: "hud-picker__empty", children: "No plugins." })
    ] }),
    error && /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint hud-plugins__error", children: error }),
    selected ? /* @__PURE__ */ jsx(PluginSettings, { plugin: selected, api }) : /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "Click a tile to turn a plugin on or off. \u270E opens its settings." })
  ] });
}

// plugins-src/hud/HudRadar.jsx
var MARGIN = 12;
var FALLBACK = { red: "#E56E56", blue: "#5689E5" };
function boundsOf(stadium) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const add = (x, y) => {
    if (Number.isFinite(x) && Number.isFinite(y)) {
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
  };
  if (stadium.bgType && stadium.bgWidth > 0 && stadium.bgHeight > 0) {
    add(-stadium.bgWidth, -stadium.bgHeight);
    add(stadium.bgWidth, stadium.bgHeight);
  }
  for (const segment of stadium.segments || []) if (segment.vis) {
    add(segment.v0?.pos?.x, segment.v0?.pos?.y);
    add(segment.v1?.pos?.x, segment.v1?.pos?.y);
  }
  for (const goal of stadium.goals || []) {
    add(goal.p0?.x, goal.p0?.y);
    add(goal.p1?.x, goal.p1?.y);
  }
  if (!Number.isFinite(minX)) {
    const w = stadium.width || 420, h = stadium.height || 200;
    return { minX: -w, maxX: w, minY: -h, maxY: h };
  }
  return { minX: minX - MARGIN, maxX: maxX + MARGIN, minY: minY - MARGIN, maxY: maxY + MARGIN };
}
function strokeSegment(context, segment, toX, toY, scale) {
  const a = segment.v0.pos, b = segment.v1.pos;
  const center = segment.arcCenter, radius = segment.arcRadius;
  context.beginPath();
  if (center && Number.isFinite(center.x) && Number.isFinite(radius) && radius > 0 && Number.isFinite(segment.curveF)) {
    const a0 = Math.atan2(a.y - center.y, a.x - center.x);
    const a1 = Math.atan2(b.y - center.y, b.x - center.x);
    const mid = { x: (a.x + b.x) / 2 - center.x, y: (a.y + b.y) / 2 - center.y };
    const midAngle = Math.atan2(mid.y, mid.x);
    const sweep = (from, to) => ((to - from) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    const clockwise = sweep(a0, midAngle) < sweep(a0, a1);
    context.arc(toX(center.x), toY(center.y), radius * scale, a0, a1, !clockwise);
  } else {
    context.moveTo(toX(a.x), toY(a.y));
    context.lineTo(toX(b.x), toY(b.y));
  }
  context.stroke();
}
function drawPitch(stadium, width, height, dpr, palette) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const context = canvas.getContext("2d");
  context.scale(dpr, dpr);
  const bounds = boundsOf(stadium);
  const scale = Math.min(width / (bounds.maxX - bounds.minX), height / (bounds.maxY - bounds.minY));
  const offsetX = (width - (bounds.maxX - bounds.minX) * scale) / 2 - bounds.minX * scale;
  const offsetY = (height - (bounds.maxY - bounds.minY) * scale) / 2 - bounds.minY * scale;
  const toX = (x) => offsetX + x * scale;
  const toY = (y) => offsetY + y * scale;
  context.lineCap = "round";
  if (stadium.bgType && stadium.bgWidth > 0 && stadium.bgHeight > 0) {
    const w = stadium.bgWidth, h = stadium.bgHeight;
    context.fillStyle = "rgba(70, 120, 70, .35)";
    context.fillRect(toX(-w), toY(-h), w * 2 * scale, h * 2 * scale);
    context.strokeStyle = "rgba(255, 255, 255, .45)";
    context.lineWidth = 1;
    context.strokeRect(toX(-w), toY(-h), w * 2 * scale, h * 2 * scale);
    context.beginPath();
    context.moveTo(toX(0), toY(-h));
    context.lineTo(toX(0), toY(h));
    context.stroke();
    if (stadium.bgKickOffRadius > 0) {
      context.beginPath();
      context.arc(toX(0), toY(0), stadium.bgKickOffRadius * scale, 0, Math.PI * 2);
      context.stroke();
    }
  }
  context.strokeStyle = "rgba(255, 255, 255, .7)";
  context.lineWidth = 1.2;
  for (const segment of stadium.segments || []) if (segment.vis && segment.v0?.pos && segment.v1?.pos) strokeSegment(context, segment, toX, toY, scale);
  context.lineWidth = 3;
  for (const goal of stadium.goals || []) {
    if (!goal.p0 || !goal.p1) continue;
    context.strokeStyle = goal.team?.id === 1 ? palette.red : palette.blue;
    context.beginPath();
    context.moveTo(toX(goal.p0.x), toY(goal.p0.y));
    context.lineTo(toX(goal.p1.x), toY(goal.p1.y));
    context.stroke();
  }
  return { canvas, toX, toY, scale };
}
function RadarWidget({ store, roomRef, options = {} }) {
  const canvasRef = useRef(null);
  const teamColors = useHudValue(store, "teamColors");
  const width = options.size || 220;
  const fps = options.fps || 30;
  const showBall = options.showBall !== false;
  const highlightMe = options.highlightMe !== false;
  const red = teamColors?.red?.colors?.[0] || FALLBACK.red;
  const blue = teamColors?.blue?.colors?.[0] || FALLBACK.blue;
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!context) return void 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pitch = null;
    let pitchStadium = null;
    let height = Math.round(width * 0.55);
    const draw = () => {
      const room = roomRef?.current;
      const gameState = room?.gameState;
      const stadium = gameState?.stadium;
      if (!stadium) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      if (stadium !== pitchStadium) {
        const bounds = boundsOf(stadium);
        height = Math.max(40, Math.round(width * (bounds.maxY - bounds.minY) / (bounds.maxX - bounds.minX)));
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        pitch = drawPitch(stadium, width, height, dpr, { red, blue });
        pitchStadium = stadium;
      }
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(pitch.canvas, 0, 0);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const { toX, toY, scale } = pitch;
      const teamById = /* @__PURE__ */ new Map();
      for (const player of room.players || []) if (player.team?.id) teamById.set(player.id, player.team.id);
      const discs = gameState.physicsState?.discs || [];
      let me = null;
      for (const disc of discs) {
        if (disc.playerId == null || !disc.pos) continue;
        const team = teamById.get(disc.playerId);
        if (!team) continue;
        if (highlightMe && disc.playerId === room.currentPlayerId) {
          me = disc;
          continue;
        }
        context.fillStyle = team === 1 ? red : blue;
        context.beginPath();
        context.arc(toX(disc.pos.x), toY(disc.pos.y), Math.max(3, disc.radius * scale), 0, Math.PI * 2);
        context.fill();
      }
      if (me) {
        const team = teamById.get(me.playerId);
        const radius = Math.max(4, me.radius * scale * 1.15);
        context.fillStyle = team === 1 ? red : blue;
        context.beginPath();
        context.arc(toX(me.pos.x), toY(me.pos.y), radius, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = "#ffffff";
        context.lineWidth = 1.6;
        context.stroke();
      }
      const ball = discs[0];
      if (showBall && ball?.pos && ball.playerId == null) {
        context.fillStyle = "#ffffff";
        context.strokeStyle = "rgba(0, 0, 0, .7)";
        context.lineWidth = 1;
        context.beginPath();
        context.arc(toX(ball.pos.x), toY(ball.pos.y), Math.max(2.4, ball.radius * scale), 0, Math.PI * 2);
        context.fill();
        context.stroke();
      }
    };
    draw();
    const interval = setInterval(draw, Math.round(1e3 / fps));
    return () => clearInterval(interval);
  }, [roomRef, width, fps, showBall, highlightMe, red, blue]);
  return /* @__PURE__ */ jsx("canvas", { ref: canvasRef, className: "hud-radar", width, height: Math.round(width * 0.55), "aria-label": "Radar" });
}

// plugins-src/_shared/split.js
var S = () => globalThis.__nodeHaxballClientUi.split;
var claimSplit = (...a) => S().claimSplit(...a);
var releaseSplit = (...a) => S().releaseSplit(...a);
var clampSplitWidth = (...a) => S().clampSplitWidth(...a);
var startSplitDrag = (...a) => S().startSplitDrag(...a);
var useActiveSplit = (...a) => S().useActiveSplit(...a);
var useWindowSize = (...a) => S().useWindowSize(...a);

// plugins-src/hud/shortVideos.js
var SHORT_VIDEO_PROVIDERS = {
  tiktok: {
    label: "TikTok",
    feedUrl: "https://www.tiktok.com/foryou",
    feeds: { foryou: ["For You", "https://www.tiktok.com/foryou"], following: ["Following", "https://www.tiktok.com/following"] },
    loginUrl: "https://www.tiktok.com/login",
    cookieDomain: "tiktok.com",
    sessionCookies: ["sessionid", "sessionid_ss", "sid_tt"],
    loginHint: 'Fastest: "Use QR code" and scan it with the TikTok app on your phone. Email, phone and Google work too.',
    css: `
[class*="--DivHeaderContainer"], [class*="--DivSideNavContainer"], [class*="--DivSideNavPlaceholderContainer"],
[class*="--DivBottomContainer"], [class*="--DivFloatingButtonContainer"], [class*="--DivGuideContainer"] { display: none !important; }
[class*="--BaseBodyContainer"], [class*="--DivMainContainer"] { padding: 0 !important; margin: 0 !important; min-width: 0 !important; max-width: none !important; }`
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
div[role="navigation"], nav { display: none !important; }`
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
#page-manager { margin: 0 !important; }`
  }
};
var providerOf = (id) => SHORT_VIDEO_PROVIDERS[id] || SHORT_VIDEO_PROVIDERS.tiktok;
function feedUrlOf(providerId, feed) {
  const provider = providerOf(providerId);
  return provider.feeds?.[feed]?.[1] || provider.feedUrl;
}
var FRAME_DOMAINS = ["tiktok.com", "instagram.com", "facebook.com", "youtube.com", "google.com", "apple.com"];
var FRAME_BLOCKING_HEADERS = /^(x-frame-options|content-security-policy|content-security-policy-report-only|cross-origin-opener-policy|cross-origin-embedder-policy)$/i;
var framesEnabled = false;
function enableShortVideoFrames() {
  if (framesEnabled) return true;
  const webRequest = globalThis.chrome?.webRequest;
  if (!webRequest?.onHeadersReceived) return false;
  try {
    webRequest.onHeadersReceived.addListener(
      (details) => ({ responseHeaders: details.responseHeaders.filter((header) => !FRAME_BLOCKING_HEADERS.test(header.name)) }),
      { urls: FRAME_DOMAINS.flatMap((domain) => [`*://${domain}/*`, `*://*.${domain}/*`]), types: ["sub_frame"] },
      ["blocking", "responseHeaders", "extraHeaders"]
    );
    framesEnabled = true;
  } catch {
    return false;
  }
  return true;
}
function openLoginWindow(url, title) {
  const nwWindow = globalThis.nw?.Window;
  if (!nwWindow?.open) {
    window.open(url, "_blank", "width=500,height=720");
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      nwWindow.open(url, { width: 500, height: 720, title, focus: true }, (win) => resolve(win || null));
    } catch {
      resolve(null);
    }
  });
}
function secureFrame(iframe) {
  if (!iframe) return;
  iframe.setAttribute("nwdisable", "");
  iframe.setAttribute("nwfaketop", "");
}
function isLoggedIn(providerId) {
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
var commandListeners = /* @__PURE__ */ new Set();
function subscribeShortVideoCommands(listener) {
  commandListeners.add(listener);
  return () => commandListeners.delete(listener);
}
function sendShortVideoCommand(action) {
  commandListeners.forEach((listener) => listener(action));
  return commandListeners.size > 0;
}
var BASE_CSS = `
html, body { overflow: hidden !important; background: #000 !important; scrollbar-width: none !important; }
::-webkit-scrollbar { display: none !important; }`;
function frameDocument(iframe) {
  try {
    return iframe?.contentWindow?.document || null;
  } catch {
    return null;
  }
}
function stylePage(iframe, providerId, clean = true) {
  const doc = frameDocument(iframe);
  if (!doc?.head) return;
  const existing = doc.getElementById("nhc-short-video-css");
  if (!clean) {
    existing?.remove();
    return;
  }
  if (existing) return;
  const style = doc.createElement("style");
  style.id = "nhc-short-video-css";
  style.textContent = BASE_CSS + providerOf(providerId).css;
  doc.head.appendChild(style);
}
function recoverFeed(iframe, providerId, memory) {
  if (providerId !== "tiktok") return;
  const doc = frameDocument(iframe);
  if (!doc) return;
  const error = doc.querySelector('[class*="--DivErrorContainer"]');
  if (!error || doc.querySelector("video")) {
    memory.errors = 0;
    return;
  }
  memory.errors = (memory.errors || 0) + 1;
  if (memory.errors === 2 && !memory.retried) {
    memory.retried = true;
    error.querySelector("button")?.click();
  } else if (memory.errors >= 5 && !memory.reloaded) {
    memory.errors = 0;
    memory.reloaded = true;
    doc.location.reload();
  } else if (memory.errors >= 5 && !doc.location.pathname.startsWith("/following")) {
    memory.errors = 0;
    doc.location.replace("https://www.tiktok.com/following");
  }
}
function currentVideo(doc) {
  const videos = [...doc.querySelectorAll("video")];
  const playing = videos.find((video) => !video.paused && !video.ended);
  if (playing) return playing;
  const height = doc.defaultView?.innerHeight || 1;
  let best = null, bestShown = 0;
  for (const video of videos) {
    const rect = video.getBoundingClientRect();
    const shown = Math.max(0, Math.min(rect.bottom, height) - Math.max(rect.top, 0));
    if (shown > bestShown) {
      best = video;
      bestShown = shown;
    }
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
var clickable = (button) => button && !button.disabled && !String(button.className).includes("disabled") && button.getAttribute("aria-disabled") !== "true";
function goTo(doc, providerId, direction) {
  const next = direction > 0;
  let button = null;
  if (providerId === "tiktok") {
    const buttons = doc.querySelectorAll('[class*="--DivFeedNavigationContainer"] button');
    if (buttons.length >= 2) button = next ? buttons[buttons.length - 1] : buttons[0];
  } else if (providerId === "shorts") {
    button = doc.querySelector(next ? "#navigation-button-down button" : "#navigation-button-up button");
  }
  if (clickable(button)) {
    button.click();
    return;
  }
  const scroller = scrollParent(currentVideo(doc));
  scroller?.scrollBy({ top: (next ? 1 : -1) * scroller.clientHeight, behavior: "smooth" });
}
function tiktokButton(doc, video, hook) {
  const scope = video?.closest?.("article") || doc;
  const holder = scope.querySelector(`[data-e2e="${hook}"]`) || doc.querySelector(`[data-e2e="${hook}"]`);
  return holder?.tagName === "BUTTON" ? holder : holder?.querySelector("button") || holder;
}
function pauseAll(iframe) {
  const doc = frameDocument(iframe);
  if (!doc) {
    runInIsolatedFrame(iframe, "pauseAll");
    return;
  }
  doc.querySelectorAll("video").forEach((video) => {
    if (!video.paused) video.pause();
  });
}
async function controlShortVideos(iframe, providerId, action) {
  const doc = frameDocument(iframe);
  if (!doc) return runInIsolatedFrame(iframe, action, providerId);
  const video = currentVideo(doc);
  if (action === "shortsVolumeUp" || action === "shortsVolumeDown") return changeVolume(doc, providerId, video, action === "shortsVolumeUp" ? 1 : -1);
  if (action === "shortsNext") goTo(doc, providerId, 1);
  else if (action === "shortsPrevious") goTo(doc, providerId, -1);
  else if (action === "shortsPause") {
    const button = providerId === "tiktok" && tiktokButton(doc, video, "anchoring-playback-control-play");
    if (button) button.click();
    else if (video) {
      if (video.paused) video.play().catch(() => {
      });
      else video.pause();
    }
  } else if (action === "shortsMute") {
    const button = providerId === "tiktok" && tiktokButton(doc, video, "cinema-playback-control-volume");
    if (button) button.click();
    else if (video) video.muted = !video.muted;
  }
}
var VOLUME_STEP = 0.1;
function changeVolume(doc, providerId, video, direction) {
  const win = doc.defaultView;
  const from = video ? video.muted ? 0 : video.volume : win.__nhcVolume ?? 1;
  const volume = Math.round(Math.min(1, Math.max(0, from + direction * VOLUME_STEP)) * 100) / 100;
  win.__nhcVolume = volume;
  doc.querySelectorAll("video").forEach((item) => {
    item.volume = volume;
    item.muted = volume === 0;
  });
  if (providerId === "tiktok") {
    try {
      win.localStorage.setItem("webapp-video-mute", JSON.stringify({ muted: volume === 0, volume }));
    } catch {
    }
  }
  return volume;
}
function keepVolume(iframe) {
  const doc = frameDocument(iframe);
  const win = doc?.defaultView;
  if (!win || win.__nhcVolume == null) return;
  if (!doc.__nhcVolumeHooks) {
    doc.__nhcVolumeHooks = true;
    doc.addEventListener("pointerdown", () => {
      win.__nhcPressed = true;
    }, true);
    doc.addEventListener("pointerup", () => {
      win.__nhcPressed = false;
      win.__nhcReleasedAt = Date.now();
    }, true);
    doc.addEventListener("volumechange", (event) => {
      const byMouse = win.__nhcPressed || Date.now() - (win.__nhcReleasedAt || 0) < 500;
      if (byMouse && !event.target.paused && event.target.currentTime > 0.5) win.__nhcVolume = event.target.volume;
    }, true);
  }
  doc.querySelectorAll("video").forEach((video) => {
    if (Math.abs(video.volume - win.__nhcVolume) > 5e-3) video.volume = win.__nhcVolume;
  });
}
var isEditable = (target2) => target2 && (target2.tagName === "INPUT" || target2.tagName === "TEXTAREA" || target2.tagName === "SELECT" || target2.isContentEditable);
var FORWARDED = ["key", "code", "keyCode", "which", "location", "repeat", "ctrlKey", "altKey", "shiftKey", "metaKey"];
function returnKeysToGame(iframe, gameWindow) {
  const doc = frameDocument(iframe);
  if (!doc || doc.__nhcKeysToGame) return () => {
  };
  const forward = (event) => {
    if (isEditable(event.target)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const init = {};
    FORWARDED.forEach((name) => {
      init[name] = event[name];
    });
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
function forwardKeyToGame(type, init, gameWindow) {
  if (type !== "keydown" && type !== "keyup") return;
  const clean = { bubbles: true, cancelable: true };
  FORWARDED.forEach((name) => {
    if (["string", "number", "boolean"].includes(typeof init?.[name])) clean[name] = init[name];
  });
  const gameDocument = gameWindow.document;
  gameDocument.querySelector("canvas")?.focus();
  (gameDocument.activeElement || gameDocument.body).dispatchEvent(new gameWindow.KeyboardEvent(type, clean));
}
var tabIdPromise = null;
var hostOf = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
};
async function isolatedFrameTarget(iframe) {
  tabIdPromise ||= new Promise((resolve) => globalThis.chrome.tabs.getCurrent((tab) => resolve(tab?.id ?? null)));
  const tabId = await tabIdPromise;
  if (tabId == null) return null;
  const frames = await new Promise((resolve) => globalThis.chrome.webNavigation.getAllFrames({ tabId }, resolve)) || [];
  const own = frames.find((frame2) => frame2.url === window.location.href);
  const site = hostOf(iframe.src).split(".").slice(-2).join(".");
  const frame = site && frames.find((frame2) => (!own || frame2.parentFrameId === own.frameId) && hostOf(frame2.url).endsWith(site));
  return frame ? { tabId, frameIds: [frame.frameId] } : null;
}
async function runInIsolatedFrame(iframe, command, providerId = "", keysToGame = false, clean = true) {
  if (!iframe || frameDocument(iframe) || !globalThis.chrome?.scripting || !globalThis.chrome.webNavigation) return;
  try {
    const target2 = await isolatedFrameTarget(iframe);
    if (target2) return (await globalThis.chrome.scripting.executeScript({ target: target2, func: pageAgent, args: [command, providerId, clean ? BASE_CSS + (SHORT_VIDEO_PROVIDERS[providerId]?.css || "") : "", keysToGame] }))?.[0]?.result;
  } catch {
  }
}
function listenForPageKeys(iframe, gameWindow) {
  const onMessage = (event) => {
    if (event.source !== iframe.contentWindow || event.data?.type !== "nhc-shorts-key") return;
    forwardKeyToGame(event.data.eventType, event.data.init, gameWindow);
  };
  gameWindow.addEventListener("message", onMessage);
  return () => gameWindow.removeEventListener("message", onMessage);
}
function pageAgent(command, providerId, css, keysToGame) {
  const doc = document;
  const videos = [...doc.querySelectorAll("video")];
  const current = () => {
    const playing = videos.find((video2) => !video2.paused && !video2.ended);
    if (playing) return playing;
    let best = null, bestShown = 0;
    for (const video2 of videos) {
      const rect = video2.getBoundingClientRect();
      const shown = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0));
      if (shown > bestShown) {
        best = video2;
        bestShown = shown;
      }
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
        const target2 = event.target;
        if (target2 && (target2.tagName === "INPUT" || target2.tagName === "TEXTAREA" || target2.tagName === "SELECT" || target2.isContentEditable)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const init = {};
        names.forEach((name) => {
          init[name] = event[name];
        });
        parent.postMessage({ type: "nhc-shorts-key", eventType: event.type, init }, "*");
      };
      doc.addEventListener("keydown", forward, true);
      doc.addEventListener("keyup", forward, true);
    }
    if (window.__nhcVolume != null) videos.forEach((video2) => {
      if (Math.abs(video2.volume - window.__nhcVolume) > 5e-3) video2.volume = window.__nhcVolume;
    });
    if (providerId === "reels" && doc.body) {
      const now = Date.now();
      window.__nhcLoadedAt ||= now;
      const unavailable = /no est[aá] disponible|isn't available|not available/i.test(doc.body.innerText.slice(0, 300));
      if (location.pathname.startsWith("/reels") && !unavailable) return;
      if (now - window.__nhcLoadedAt < 4e3 || now - (window.__nhcClickedAt || 0) < 4e3) return;
      const link = [...doc.querySelectorAll("a[href]")].find((a) => /^\/reels\/?$/.test(a.getAttribute("href")));
      if (link) {
        window.__nhcClickedAt = now;
        link.click();
      }
    }
    return;
  }
  const video = current();
  if (command === "pauseAll") videos.forEach((item) => {
    if (!item.paused) item.pause();
  });
  else if (command === "shortsNext" || command === "shortsPrevious") {
    const box = scroller();
    box?.scrollBy({ top: (command === "shortsNext" ? 1 : -1) * box.clientHeight, behavior: "smooth" });
  } else if (command === "shortsPause" && video) {
    if (video.paused) video.play().catch(() => {
    });
    else video.pause();
  } else if (command === "shortsMute" && video) video.muted = !video.muted;
  else if (command === "shortsVolumeUp" || command === "shortsVolumeDown") {
    const from = video ? video.muted ? 0 : video.volume : window.__nhcVolume ?? 1;
    const volume = Math.round(Math.min(1, Math.max(0, from + (command === "shortsVolumeUp" ? 0.1 : -0.1))) * 100) / 100;
    window.__nhcVolume = volume;
    videos.forEach((item) => {
      item.volume = volume;
      item.muted = volume === 0;
    });
    return volume;
  }
}

// plugins-src/hud/HudShortVideos.jsx
var MIN_PAGE_WIDTH = 420;
var promptedLogin = /* @__PURE__ */ new Set();
function SiteFrame({ url, width, height, frameRef, feedOf, keysToGame = false, clean = true, title }) {
  const localRef = useRef(null);
  const ref = frameRef || localRef;
  const cleanRef = useRef(clean);
  const pageWidth = Math.max(width, MIN_PAGE_WIDTH);
  const scale = width / pageWidth;
  useEffect(() => {
    const iframe = ref.current;
    if (!iframe) return void 0;
    secureFrame(iframe);
    iframe.src = url;
    if (!feedOf) return void 0;
    let stopKeys = () => {
    };
    const memory = {};
    const apply = () => {
      stylePage(iframe, feedOf, cleanRef.current);
      recoverFeed(iframe, feedOf, memory);
      keepVolume(iframe);
      if (keysToGame) {
        stopKeys();
        stopKeys = returnKeysToGame(iframe, window);
      }
      runInIsolatedFrame(iframe, "setup", feedOf, keysToGame, cleanRef.current);
    };
    iframe.addEventListener("load", apply);
    const interval = setInterval(apply, 1500);
    const stopPageKeys = keysToGame ? listenForPageKeys(iframe, window) : () => {
    };
    return () => {
      iframe.removeEventListener("load", apply);
      clearInterval(interval);
      stopKeys();
      stopPageKeys();
    };
  }, [ref, url, feedOf, keysToGame]);
  useEffect(() => {
    cleanRef.current = clean;
    if (!feedOf) return;
    stylePage(ref.current, feedOf, clean);
    runInIsolatedFrame(ref.current, "setup", feedOf, keysToGame, clean);
  }, [ref, feedOf, keysToGame, clean]);
  return /* @__PURE__ */ jsx(
    "iframe",
    {
      ref,
      title,
      allow: "autoplay; fullscreen; encrypted-media; clipboard-write; picture-in-picture",
      style: { width: pageWidth, height: Math.round(height / scale), transform: scale === 1 ? void 0 : `scale(${scale})` }
    }
  );
}
function LoginWindow({ title, hint, url, onClose }) {
  const { height } = useWindowSize();
  const boxHeight = Math.min(780, height - 60);
  return createPortal(/* @__PURE__ */ jsx("div", { className: "hud-shorts-login", children: /* @__PURE__ */ jsxs("div", { className: "hud-shorts-login__box", style: { height: boxHeight }, children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-shorts-login__head", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("strong", { children: title }),
        /* @__PURE__ */ jsx("small", { children: hint })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: onClose, "aria-label": "Close", children: "\xD7" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "hud-shorts-login__frame", children: /* @__PURE__ */ jsx(SiteFrame, { url, width: 460, height: boxHeight - 74, title }) })
  ] }) }), document.body);
}
function SeparateLoginWindow({ provider, onClose }) {
  const winRef = useRef(null);
  const open = () => {
    try {
      winRef.current?.close(true);
    } catch {
    }
    openLoginWindow(provider.loginUrl, `Log in to ${provider.label}`).then((win) => {
      winRef.current = win;
    });
  };
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current();
    return () => {
      try {
        winRef.current?.close(true);
      } catch {
      }
    };
  }, []);
  return createPortal(/* @__PURE__ */ jsx("div", { className: "hud-shorts-login", children: /* @__PURE__ */ jsxs("div", { className: "hud-shorts-login__box hud-shorts-login__box--small", children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-shorts-login__head", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("strong", { children: [
          "Log in to ",
          provider.label
        ] }),
        /* @__PURE__ */ jsxs("small", { children: [
          provider.loginHint,
          " ",
          provider.label,
          " only allows its login in a separate window: finish there, it closes by itself once you are in."
        ] })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: onClose, "aria-label": "Close", children: "\xD7" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "hud-shorts-login__actions", children: /* @__PURE__ */ jsx("button", { type: "button", onClick: open, children: "Open the login window again" }) })
  ] }) }), document.body);
}
function LoginCard({ provider, checking, onLogin }) {
  return /* @__PURE__ */ jsxs("div", { className: "hud-shorts-card", children: [
    /* @__PURE__ */ jsx("strong", { children: provider.label }),
    checking ? /* @__PURE__ */ jsx("span", { children: "Checking your session\u2026" }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("span", { children: [
        "Log in to watch ",
        provider.label,
        " here. Your session is saved in the client, so it is needed only once."
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: onLogin, children: "Log in" })
    ] })
  ] });
}
function ShortVideosWidget({ options = {}, onOptionsChange }) {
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
  const showFeed = loginState === "in" || loginState === "unknown";
  useEffect(() => {
    if (!supported) return void 0;
    let stopped = false;
    let timer = null;
    const check = async () => {
      const result = await isLoggedIn(providerId);
      if (stopped) return;
      const state = result === null ? "unknown" : result ? "in" : "out";
      setLogin((current) => current.provider === providerId && current.state === state ? current : { provider: providerId, state });
      if (state === "out") timer = setTimeout(check, 2e3);
    };
    check();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [providerId, supported]);
  useEffect(() => {
    if (loginState === "out" && !promptedLogin.has(providerId)) {
      promptedLogin.add(providerId);
      setLoginOpen(true);
    }
    if (loginState === "in") setLoginOpen(false);
  }, [loginState, providerId]);
  useEffect(() => subscribeShortVideoCommands((action) => {
    if (action === "shortsShow") {
      setHidden((value) => !value);
      return;
    }
    if (action === "shortsClean") {
      onOptionsChange?.({ cleanScreen: !clean });
      return;
    }
    if (hidden) return;
    controlShortVideos(frameRef.current, providerId, action).then((volume) => {
      if (typeof volume !== "number") return;
      setReadout(`Volume ${Math.round(volume * 100)}%`);
      clearTimeout(readoutTimer.current);
      readoutTimer.current = setTimeout(() => setReadout(null), 1200);
    });
  }), [providerId, hidden, clean, onOptionsChange]);
  useEffect(() => () => clearTimeout(readoutTimer.current), []);
  const readoutBadge = readout && /* @__PURE__ */ jsx("div", { className: "hud-shorts-readout", children: readout });
  const activeSplit = useActiveSplit();
  const covered = split && activeSplit && activeSplit.id !== "shorts";
  const [dragWidth, setDragWidth] = useState(null);
  const defaultSplitWidth = Math.min(windowSize.height * 9 / 16, windowSize.width * 0.45);
  const savedSplitWidth = options.splitRatio ? options.splitRatio * windowSize.width : defaultSplitWidth;
  const splitWidth = clampSplitWidth(dragWidth ?? savedSplitWidth, windowSize.width);
  useEffect(() => {
    if (!split || hidden) return void 0;
    claimSplit("shorts", side, splitWidth);
    return void 0;
  }, [split, hidden, splitWidth, side]);
  useEffect(() => () => releaseSplit("shorts"), []);
  useEffect(() => {
    if (!split || hidden) releaseSplit("shorts");
  }, [split, hidden]);
  useEffect(() => {
    if (hidden || covered) pauseAll(frameRef.current);
  }, [hidden, covered]);
  const dragEdge = (event) => startSplitDrag(event, side, setDragWidth, (width2) => {
    setDragWidth(null);
    onOptionsChange?.({ splitRatio: Math.round(width2 / window.innerWidth * 1e3) / 1e3 });
  });
  const resetEdge = () => onOptionsChange?.({ splitRatio: null });
  const content = (width2, height2) => {
    if (!supported) return /* @__PURE__ */ jsx("div", { className: "hud-shorts-card", children: /* @__PURE__ */ jsx("span", { children: "Short videos need the desktop client." }) });
    if (!showFeed) return /* @__PURE__ */ jsx(LoginCard, { provider, checking: loginState === "checking", onLogin: () => setLoginOpen(true) });
    return /* @__PURE__ */ jsx(SiteFrame, { url: feedUrlOf(providerId, options.feed), width: width2, height: height2, frameRef, feedOf: providerId, keysToGame, clean, title: provider.label }, `${providerId}-${keysToGame}`);
  };
  const loginWindow = /* @__PURE__ */ jsx(Fragment, { children: loginOpen && loginState === "out" && (provider.loginInWindow ? /* @__PURE__ */ jsx(SeparateLoginWindow, { provider, onClose: () => setLoginOpen(false) }) : /* @__PURE__ */ jsx(LoginWindow, { title: `Log in to ${provider.label}`, hint: `${provider.loginHint} This window closes by itself once you are in.`, url: provider.loginUrl, onClose: () => setLoginOpen(false) })) });
  if (split) {
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("div", { className: "hud-shorts-chip", children: [
        provider.label,
        " \xB7 split screen (",
        side,
        ")"
      ] }),
      createPortal(/* @__PURE__ */ jsxs("div", { className: `hud-shorts-split hud-shorts-split--${side}${dragWidth != null ? " dragging" : ""}`, style: { width: splitWidth, display: hidden || covered ? "none" : void 0 }, children: [
        content(splitWidth, windowSize.height),
        readoutBadge,
        /* @__PURE__ */ jsx("div", { className: "split-edge", title: "Drag to resize \xB7 double-click to reset", onPointerDown: dragEdge, onDoubleClick: resetEdge })
      ] }), document.body),
      loginWindow
    ] });
  }
  const width = options.width || 300;
  const height = Math.round(width * 16 / 9);
  return /* @__PURE__ */ jsxs("div", { className: `hud-shorts${hidden ? " hud-shorts--hidden" : ""}`, style: { width, height: hidden ? void 0 : height }, children: [
    hidden && /* @__PURE__ */ jsxs("span", { className: "hud-shorts__hidden", children: [
      provider.label,
      " hidden \xB7 paused"
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hud-shorts__body", style: hidden ? { display: "none" } : void 0, children: [
      content(width, height),
      readoutBadge
    ] }),
    loginWindow
  ] });
}

// plugins-src/hud/HudProfileBar.jsx
function RenameInput({ initial, onDone }) {
  const [value, setValue] = useState(initial);
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.focus();
    ref.current?.select();
  }, []);
  const finish = (save) => onDone(save ? value : null);
  return /* @__PURE__ */ jsx(
    "input",
    {
      ref,
      className: "hud-profiles__rename",
      value,
      maxLength: 32,
      "aria-label": "Profile name",
      onChange: (event) => setValue(event.target.value),
      onBlur: () => finish(true),
      onKeyDown: (event) => {
        event.stopPropagation();
        if (event.key === "Enter") finish(true);
        if (event.key === "Escape") finish(false);
      }
    }
  );
}
function HudProfileBar({ profiles, variant = "full" }) {
  const [renamingId, setRenamingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  useEffect(() => {
    setConfirmDelete(false);
  }, [profiles.activeId]);
  const { items, activeId, active } = profiles;
  if (variant === "compact") {
    return /* @__PURE__ */ jsxs("div", { className: "hud-profiles hud-profiles--compact", children: [
      /* @__PURE__ */ jsx("span", { children: "Profile" }),
      /* @__PURE__ */ jsx("select", { value: activeId, onChange: (event) => profiles.switchTo(event.target.value), "aria-label": "HUD profile", children: items.map((item) => /* @__PURE__ */ jsx("option", { value: item.id, children: item.name }, item.id)) }),
      /* @__PURE__ */ jsx("button", { type: "button", title: "Duplicate this profile", onClick: () => profiles.create(`${active?.name || "Profile"} copy`, "current"), children: "\u29C9" })
    ] });
  }
  const finishRename = (id, name) => {
    if (name != null) profiles.rename(id, name);
    setRenamingId(null);
  };
  const createAndRename = (source) => setRenamingId(profiles.create(source === "current" ? `${active?.name || "Profile"} copy` : "New profile", source));
  return /* @__PURE__ */ jsxs("div", { className: "hud-profiles", children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-profiles__header", children: [
      /* @__PURE__ */ jsx("strong", { children: "Profiles" }),
      /* @__PURE__ */ jsx("small", { children: "Layouts and colors only \xB7 separate from the theme" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hud-profiles__list", role: "listbox", "aria-label": "HUD profiles", children: [
      items.map((item) => item.id === renamingId ? /* @__PURE__ */ jsx(RenameInput, { initial: item.name, onDone: (name) => finishRename(item.id, name) }, item.id) : /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          role: "option",
          "aria-selected": item.id === activeId,
          className: `hud-profiles__item${item.id === activeId ? " active" : ""}`,
          title: item.id === activeId ? "Active profile \xB7 double-click to rename" : `Switch to ${item.name}`,
          onClick: () => profiles.switchTo(item.id),
          onDoubleClick: () => setRenamingId(item.id),
          children: item.name
        },
        item.id
      )),
      /* @__PURE__ */ jsx("button", { type: "button", className: "hud-profiles__add", title: "New profile with the default layout", onClick: () => createAndRename("default"), children: "+ New" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hud-profiles__actions", children: [
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setRenamingId(activeId), children: "Rename" }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => createAndRename("current"), children: "Duplicate" }),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: confirmDelete ? "danger" : "",
          disabled: items.length < 2,
          title: items.length < 2 ? "You need at least one profile" : void 0,
          onClick: () => {
            if (confirmDelete) {
              profiles.remove(activeId);
              setConfirmDelete(false);
            } else setConfirmDelete(true);
          },
          onBlur: () => setConfirmDelete(false),
          children: confirmDelete ? `Delete "${active?.name}"?` : "Delete"
        }
      )
    ] })
  ] });
}

// plugins-src/hud/hudProfiles.js
var DEFAULT_ID = "default";
var MUSIC_ACCOUNT_KEYS = ["provider", "listenBrainzUsername", "libreFmUsername", "lastFmUsername", "lastFmApiKey", "spotifyClientId", "spotifyRefreshToken", "refreshSeconds"];
var createId = () => globalThis.crypto?.randomUUID?.() || `hud-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
function readHudProfiles(stored) {
  const items = Array.isArray(stored?.items) ? stored.items.filter((item) => item && typeof item.id === "string" && typeof item.name === "string") : [];
  if (!items.length) return { activeId: DEFAULT_ID, items: [{ id: DEFAULT_ID, name: "Default", hud: null }] };
  const activeId = items.some((item) => item.id === stored.activeId) ? stored.activeId : items[0].id;
  return { activeId, items };
}
function snapshotHud(hud) {
  const copy = JSON.parse(JSON.stringify(hud));
  delete copy.enabled;
  const music = copy.widgets?.music?.options;
  if (music) MUSIC_ACCOUNT_KEYS.forEach((key) => delete music[key]);
  return copy;
}
function hudFromSnapshot(snapshot, currentHud) {
  const next = snapshot ? importHud({ hud: snapshot }) : cloneDefaultHud();
  next.enabled = currentHud?.enabled ?? next.enabled;
  const currentMusic = currentHud?.widgets?.music?.options;
  if (currentMusic && next.widgets.music) {
    const accounts = Object.fromEntries(MUSIC_ACCOUNT_KEYS.filter((key) => key in currentMusic).map((key) => [key, currentMusic[key]]));
    next.widgets.music = { ...next.widgets.music, options: { ...next.widgets.music.options, ...accounts } };
  }
  return next;
}
var saveActive = (profiles, hud) => ({
  ...profiles,
  items: profiles.items.map((item) => item.id === profiles.activeId ? { ...item, hud: snapshotHud(hud) } : item)
});
function uniqueProfileName(profiles, base) {
  const names = new Set(profiles.items.map((item) => item.name.toLowerCase()));
  if (!names.has(base.toLowerCase())) return base;
  for (let index = 2; ; index++) if (!names.has(`${base} ${index}`.toLowerCase())) return `${base} ${index}`;
}
function switchHudProfile(profiles, hud, targetId) {
  const target2 = profiles.items.find((item) => item.id === targetId);
  if (!target2 || targetId === profiles.activeId) return null;
  return { profiles: { ...saveActive(profiles, hud), activeId: targetId }, hud: hudFromSnapshot(target2.hud, hud) };
}
function createHudProfile(profiles, hud, name, source = "current") {
  const nextHud = source === "current" ? hud : hudFromSnapshot(source === "default" ? null : snapshotHud(source), hud);
  const item = { id: createId(), name: uniqueProfileName(profiles, name), hud: snapshotHud(nextHud) };
  const saved = saveActive(profiles, hud);
  return { profiles: { activeId: item.id, items: [...saved.items, item] }, hud: nextHud, id: item.id };
}
function renameHudProfile(profiles, id, name) {
  const trimmed = String(name || "").trim().slice(0, 32);
  if (!trimmed) return profiles;
  return { ...profiles, items: profiles.items.map((item) => item.id === id ? { ...item, name: trimmed } : item) };
}
function deleteHudProfile(profiles, hud, id) {
  if (profiles.items.length < 2) return null;
  const remaining = profiles.items.filter((item) => item.id !== id);
  if (id !== profiles.activeId) return { profiles: { ...profiles, items: remaining }, hud };
  const next = remaining[0];
  return { profiles: { activeId: next.id, items: remaining }, hud: hudFromSnapshot(next.hud, hud) };
}
function useHudProfiles(player, setPlayerField) {
  const profiles = useMemo(() => readHudProfiles(player.hudProfiles), [player.hudProfiles]);
  const latest2 = useRef();
  latest2.current = { profiles, hud: player.hud, setPlayerField };
  const commit = useCallback((result) => {
    if (!result) return;
    const { setPlayerField: set } = latest2.current;
    if (result.hud !== latest2.current.hud) set("hud", result.hud);
    set("hudProfiles", result.profiles);
  }, []);
  const switchTo = useCallback((id) => commit(switchHudProfile(latest2.current.profiles, latest2.current.hud, id)), [commit]);
  const create = useCallback((name, source) => {
    const result = createHudProfile(latest2.current.profiles, latest2.current.hud, name, source);
    commit(result);
    return result.id;
  }, [commit]);
  const rename = useCallback((id, name) => latest2.current.setPlayerField("hudProfiles", renameHudProfile(latest2.current.profiles, id, name)), []);
  const remove = useCallback((id) => commit(deleteHudProfile(latest2.current.profiles, latest2.current.hud, id)), [commit]);
  return useMemo(() => ({ ...profiles, active: profiles.items.find((item) => item.id === profiles.activeId), switchTo, create, rename, remove }), [create, profiles, remove, rename, switchTo]);
}

// plugins-src/hud/mediaControl.js
var IDLE_EXIT_MS = 5 * 60 * 1e3;
var COMMAND_TIMEOUT_MS = 4e3;
var VOLUME_STEP2 = 0.05;
var SCRIPT2 = String.raw`
$ErrorActionPreference='SilentlyContinue'
try{(Get-Process -Id $PID).PriorityClass='Idle'}catch{}
[Console]::OutputEncoding=[Text.Encoding]::UTF8
Add-Type -Language CSharp -TypeDefinition @"
using System; using System.Runtime.InteropServices; using System.Collections.Generic; using System.Diagnostics;
namespace HaxMedia {
[Guid("BCDE0395-E52F-467C-8E3D-C4579291692E"), ComImport] class MMDeviceEnumeratorCo {}
[Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IMMDeviceEnumerator { [PreserveSig] int EnumAudioEndpoints(int dataFlow, int stateMask, out IMMDeviceCollection c); }
[Guid("0BD7A1BE-7A1A-44DB-8397-CC5392387B5E"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IMMDeviceCollection { [PreserveSig] int GetCount(out int c); [PreserveSig] int Item(int i, out IMMDevice d); }
[Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IMMDevice { [PreserveSig] int Activate(ref Guid iid, int dwClsCtx, IntPtr pActivationParams, [MarshalAs(UnmanagedType.IUnknown)] out object ppInterface); }
[Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IAudioSessionManager2 { int NotImpl1(); int NotImpl2(); [PreserveSig] int GetSessionEnumerator(out IAudioSessionEnumerator e); }
[Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IAudioSessionEnumerator { [PreserveSig] int GetCount(out int c); [PreserveSig] int GetSession(int i, out IAudioSessionControl2 s); }
[Guid("bfb7ff88-7239-4fc9-8fa2-07c950be9c6d"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IAudioSessionControl2 {
  int NotImpl0(); int NotImpl1(); int NotImpl2(); int NotImpl3(); int NotImpl4(); int NotImpl5(); int NotImpl6(); int NotImpl7(); int NotImpl8();
  int NotImpl9(); int NotImpl10(); [PreserveSig] int GetProcessId(out uint pid); }
[Guid("87CE5498-68D6-44E5-9215-6DA47EF883D8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface ISimpleAudioVolume {
  [PreserveSig] int SetMasterVolume(float l, ref Guid ctx); [PreserveSig] int GetMasterVolume(out float l); [PreserveSig] int SetMute(bool m, ref Guid ctx); [PreserveSig] int GetMute(out bool m); }
public static class Audio {
  // Sessions of every active output device: an app may play on a device other than the default.
  static IEnumerable<KeyValuePair<string, IAudioSessionControl2>> Sessions() {
    var en = (IMMDeviceEnumerator)(new MMDeviceEnumeratorCo()); IMMDeviceCollection col;
    if (en.EnumAudioEndpoints(0, 1, out col) != 0) yield break; int dn; col.GetCount(out dn);
    for (int d = 0; d < dn; d++) { IMMDevice dev; col.Item(d, out dev); Guid iid = typeof(IAudioSessionManager2).GUID; object o;
      if (dev.Activate(ref iid, 23, IntPtr.Zero, out o) != 0) continue;
      IAudioSessionEnumerator se; ((IAudioSessionManager2)o).GetSessionEnumerator(out se); int n; se.GetCount(out n);
      for (int i = 0; i < n; i++) { IAudioSessionControl2 c; se.GetSession(i, out c); uint pid; c.GetProcessId(out pid); if (pid == 0) continue;
        string pn; try { pn = Process.GetProcessById((int)pid).ProcessName.ToLowerInvariant(); } catch { continue; }
        yield return new KeyValuePair<string, IAudioSessionControl2>(pn, c); } }
  }
  // delta: volume change (-1..1), NaN to keep; mute: -1 keep, 2 toggle. Returns "volume|muted", or "" without a session.
  public static string Change(string[] names, float delta, int mute) {
    var vols = new List<ISimpleAudioVolume>();
    foreach (var s in Sessions()) foreach (var name in names) if (name.Length > 0 && s.Key.Contains(name)) { vols.Add((ISimpleAudioVolume)s.Value); break; }
    if (vols.Count == 0) return "";
    float level; vols[0].GetMasterVolume(out level); bool muted; vols[0].GetMute(out muted); Guid g = Guid.Empty;
    if (!float.IsNaN(delta)) { level = Math.Max(0f, Math.Min(1f, level + delta)); foreach (var v in vols) v.SetMasterVolume(level, ref g);
      if (muted && delta > 0) { muted = false; foreach (var v in vols) v.SetMute(false, ref g); } }
    if (mute == 2) { muted = !muted; foreach (var v in vols) v.SetMute(muted, ref g); }
    return Math.Round(level * 100) + "|" + (muted ? 1 : 0);
  }
}}
"@
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTask=[System.WindowsRuntimeSystemExtensions].GetMethods()|?{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation${"`"}1'}|select -First 1
function Wait-Op($op,[Type]$t){$task=$asTask.MakeGenericMethod($t).Invoke($null,@($op));[void]$task.Wait(3000);$task.Result}
$mgr=$null
try{$TM=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager,Windows.Media.Control,ContentType=WindowsRuntime];$mgr=Wait-Op ($TM::RequestAsync()) $TM}catch{}
[Console]::Out.WriteLine('{"ready":true}');[Console]::Out.Flush()
while($null -ne ($line=[Console]::In.ReadLine())){
  $r=@{ok=$false}
  try{
    $c=$line|ConvertFrom-Json; $r.id=$c.id
    $ses=$null
    if($mgr){
      if($c.app){foreach($s in @($mgr.GetSessions())){if($s.SourceAppUserModelId -eq $c.app){$ses=$s;break}}}
      if(-not $ses){$ses=$mgr.GetCurrentSession()}
    }
    $names=@($c.processes|?{$_})
    if(-not $names.Count -and $ses){$names=@((([string]$ses.SourceAppUserModelId) -replace '\.exe$','' -split '[.!]')[0].ToLower())}
    $v=$null
    switch([string]$c.cmd){
      'toggle'{ if($ses){$r.ok=[bool](Wait-Op ($ses.TryTogglePlayPauseAsync()) ([bool]))}else{$r.error='no-player'} }
      'next'{ if($ses){$r.ok=[bool](Wait-Op ($ses.TrySkipNextAsync()) ([bool]))}else{$r.error='no-player'} }
      'previous'{ if($ses){$r.ok=[bool](Wait-Op ($ses.TrySkipPreviousAsync()) ([bool]))}else{$r.error='no-player'} }
      'volume'{ $v=[HaxMedia.Audio]::Change($names,[float]$c.delta,-1) }
      'mute'{ $v=[HaxMedia.Audio]::Change($names,[float]::NaN,2) }
      'status'{ $v=[HaxMedia.Audio]::Change($names,[float]::NaN,-1) }
    }
    if($null -ne $v){ if($v){$p=$v -split '\|';$r.volume=[int]$p[0];$r.muted=($p[1] -eq '1');$r.ok=$true}else{$r.error='no-audio'} }
  }catch{ $r.error='failed' }
  [Console]::Out.WriteLine((ConvertTo-Json $r -Compress));[Console]::Out.Flush()
}
`;
function nodeRequire3() {
  for (const scope of typeof window === "undefined" ? [] : [window, window.parent, window.top]) {
    try {
      if (typeof scope?.require === "function") return scope.require;
    } catch {
    }
  }
  return null;
}
function isMediaControlSupported() {
  const require2 = nodeRequire3();
  if (!require2) return false;
  try {
    return require2("process").platform === "win32";
  } catch {
    return false;
  }
}
var APP_PROCESSES = [
  [/spotify/i, ["spotify"]],
  [/th-ch\.youtube-music|youtube.?music|ytmusic/i, ["youtube music", "youtube-music"]],
  [/pear/i, ["pear"]],
  [/chrome/i, ["chrome"]],
  [/msedge|microsoftedge/i, ["msedge"]],
  [/firefox/i, ["firefox"]],
  [/brave/i, ["brave"]],
  [/opera/i, ["opera"]],
  [/vivaldi/i, ["vivaldi"]],
  [/zunemusic|media\.?player/i, ["microsoft.media.player", "zunemusic", "music.ui"]],
  [/vlc/i, ["vlc"]],
  [/foobar/i, ["foobar2000"]],
  [/aimp/i, ["aimp"]],
  [/apple.?music|itunes/i, ["applemusic", "itunes"]]
];
function processesForApp(app) {
  const id = String(app || "");
  if (!id) return [];
  const match = APP_PROCESSES.find(([pattern]) => pattern.test(id));
  if (match) return match[1];
  return [id.replace(/\.exe$/i, "").split(/[.!]/)[0].toLowerCase()].filter(Boolean);
}
var child2 = null;
var buffer = "";
var nextId = 1;
var idleTimer = null;
var pending = /* @__PURE__ */ new Map();
var target = null;
var listeners2 = /* @__PURE__ */ new Set();
function setMediaTarget(app) {
  target = app ? { app } : null;
}
function subscribeMediaFeedback(listener) {
  listeners2.add(listener);
  return () => listeners2.delete(listener);
}
function settle(id, result) {
  const entry = pending.get(id);
  if (!entry) return;
  pending.delete(id);
  clearTimeout(entry.timer);
  entry.resolve(result);
}
function stop2() {
  const process = child2;
  child2 = null;
  buffer = "";
  clearTimeout(idleTimer);
  for (const id of [...pending.keys()]) settle(id, { ok: false, error: "stopped" });
  try {
    process?.stdin?.end();
    process?.kill();
  } catch {
  }
}
function start2() {
  const require2 = nodeRequire3();
  if (!require2) return false;
  try {
    const encoded = require2("buffer").Buffer.from(SCRIPT2, "utf16le").toString("base64");
    child2 = require2("child_process").spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded], { windowsHide: true, stdio: ["pipe", "pipe", "ignore"] });
  } catch {
    child2 = null;
    return false;
  }
  const process = child2;
  process.stdout.setEncoding("utf8");
  process.stdout.on("data", (chunk) => {
    buffer += chunk;
    let newline;
    while ((newline = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, newline).trim();
      buffer = buffer.slice(newline + 1);
      if (!line) continue;
      try {
        const result = JSON.parse(line);
        if (result.id) settle(result.id, result);
      } catch {
      }
    }
  });
  const onExit = () => {
    if (child2 === process) stop2();
  };
  process.on("exit", onExit);
  process.on("error", onExit);
  process.stdin.on("error", onExit);
  return true;
}
function sendMediaCommand(action, app = target?.app) {
  if (!child2 && !start2()) return Promise.resolve({ ok: false, error: "unsupported" });
  clearTimeout(idleTimer);
  idleTimer = setTimeout(stop2, IDLE_EXIT_MS);
  const id = nextId++;
  const cmd = action === "volumeUp" || action === "volumeDown" ? "volume" : action;
  const delta = action === "volumeUp" ? VOLUME_STEP2 : action === "volumeDown" ? -VOLUME_STEP2 : void 0;
  const result = new Promise((resolve) => {
    pending.set(id, { resolve, timer: setTimeout(() => settle(id, { ok: false, error: "timeout" }), COMMAND_TIMEOUT_MS) });
  });
  try {
    child2.stdin.write(`${JSON.stringify({ id, cmd, delta, app: app || "", processes: processesForApp(app) })}
`);
  } catch {
    settle(id, { ok: false, error: "failed" });
  }
  return result.then((value) => {
    if (action !== "status") for (const listener of listeners2) listener({ action, ...value });
    return value;
  });
}
if (typeof window !== "undefined") window.addEventListener("beforeunload", stop2);
var searchListeners = /* @__PURE__ */ new Set();
function subscribeSearchRequests(listener) {
  searchListeners.add(listener);
  return () => searchListeners.delete(listener);
}
function requestMusicSearch() {
  searchListeners.forEach((listener) => listener());
  return searchListeners.size > 0;
}
function musicButtonGroups(options = {}) {
  return { player: options.showPlayerButtons ?? options.showControls !== false, volume: options.showVolumeButtons ?? false, search: options.showSearchButton ?? false };
}
var MEDIA_ACTIONS = [
  ["toggle", "Play / pause"],
  ["previous", "Previous track"],
  ["next", "Next track"],
  ["volumeUp", "Music volume up"],
  ["volumeDown", "Music volume down"],
  ["mute", "Mute music"],
  ["search", "Search song"]
];
var DEFAULT_MEDIA_SHORTCUTS = {
  toggle: ["Alt+KeyP"],
  previous: ["Alt+ArrowLeft"],
  next: ["Alt+ArrowRight"],
  volumeUp: ["Alt+ArrowUp"],
  volumeDown: ["Alt+ArrowDown"],
  mute: ["Alt+KeyM"],
  search: ["Alt+KeyF"]
};
var MODIFIER_CODES = /* @__PURE__ */ new Set(["ControlLeft", "ControlRight", "AltLeft", "AltRight", "ShiftLeft", "ShiftRight", "MetaLeft", "MetaRight"]);
function shortcutFromEvent(event) {
  if (MODIFIER_CODES.has(event.code)) return null;
  const parts = [];
  if (event.ctrlKey) parts.push("Ctrl");
  if (event.altKey) parts.push("Alt");
  if (event.shiftKey) parts.push("Shift");
  if (event.metaKey) parts.push("Meta");
  parts.push(event.code);
  return parts.join("+");
}
var KEY_LABELS = { Space: "Space", ArrowUp: "\u2191", ArrowDown: "\u2193", ArrowLeft: "\u2190", ArrowRight: "\u2192", NumpadAdd: "Num +", NumpadSubtract: "Num -", Escape: "Esc" };
var layoutMap = null;
try {
  navigator.keyboard?.getLayoutMap?.().then((map) => {
    layoutMap = map;
  }).catch(() => {
  });
} catch {
}
function keyLabel(code) {
  if (KEY_LABELS[code]) return KEY_LABELS[code];
  const local = layoutMap?.get(code);
  if (local && local.trim()) return local.length === 1 ? local.toUpperCase() : local;
  return code.replace(/^Key/, "").replace(/^Digit/, "").replace(/^Numpad/, "Num ");
}
function formatShortcut(shortcut) {
  return String(shortcut || "").split("+").map(keyLabel).join(" + ");
}
var SHORTS_ACTIONS = [
  ["shortsShow", "Show / hide short videos"],
  ["shortsNext", "Next video"],
  ["shortsPrevious", "Previous video"],
  ["shortsPause", "Pause video"],
  ["shortsMute", "Mute video"],
  ["shortsVolumeUp", "Video volume up"],
  ["shortsVolumeDown", "Video volume down"],
  ["shortsClean", "Clean screen / full site"]
];
var SHORTCUT_ACTIONS = [...MEDIA_ACTIONS, ...SHORTS_ACTIONS];
DEFAULT_MEDIA_SHORTCUTS.shortsShow = ["Alt+KeyT"];
DEFAULT_MEDIA_SHORTCUTS.shortsNext = ["Alt+KeyJ"];
DEFAULT_MEDIA_SHORTCUTS.shortsPrevious = ["Alt+KeyK"];
DEFAULT_MEDIA_SHORTCUTS.shortsPause = ["Alt+KeyL"];
DEFAULT_MEDIA_SHORTCUTS.shortsMute = ["Alt+KeyU"];
DEFAULT_MEDIA_SHORTCUTS.shortsClean = ["Alt+KeyI"];
DEFAULT_MEDIA_SHORTCUTS.shortsVolumeUp = ["Alt+Period"];
DEFAULT_MEDIA_SHORTCUTS.shortsVolumeDown = ["Alt+Comma"];
function mediaShortcuts(stored) {
  return Object.fromEntries(SHORTCUT_ACTIONS.map(([action]) => [action, Array.isArray(stored?.[action]) ? stored[action] : DEFAULT_MEDIA_SHORTCUTS[action]]));
}

// plugins-src/hud/musicSearch.js
var PEAR_URL = "http://127.0.0.1:26538";
var PEAR_CLIENT_ID = "haxballcito";
var TOKEN_KEY = "musicSearch.pearToken";
var REQUEST_TIMEOUT_MS = 6e3;
var MAX_RESULTS = 6;
var MusicSearchError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
};
function openExternal2(url) {
  for (const scope of typeof window === "undefined" ? [] : [window, window.parent, window.top]) {
    try {
      if (scope?.nw?.Shell?.openExternal) {
        scope.nw.Shell.openExternal(url);
        return true;
      }
    } catch {
    }
  }
  return false;
}
async function request(path, { method = "GET", body, token, timeout = REQUEST_TIMEOUT_MS } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    return await fetch(`${PEAR_URL}${path}`, {
      method,
      signal: controller.signal,
      headers: { ...body ? { "Content-Type": "application/json" } : {}, ...token ? { Authorization: `Bearer ${token}` } : {} },
      body: body ? JSON.stringify(body) : void 0
    });
  } catch {
    throw new MusicSearchError("offline", "YouTube Music API is not running");
  } finally {
    clearTimeout(timer);
  }
}
async function isPearApiAvailable() {
  try {
    const response = await request("/api/v1/song", { token: localStorage.getItem(TOKEN_KEY) || void 0, timeout: 1500 });
    return response.status < 500;
  } catch {
    return false;
  }
}
async function pearToken(refresh = false) {
  if (!refresh) {
    const saved = localStorage.getItem(TOKEN_KEY);
    if (saved) return saved;
  }
  const response = await request(`/auth/${PEAR_CLIENT_ID}`, { method: "POST", timeout: 6e4 });
  if (response.status === 403) throw new MusicSearchError("denied", "Access denied in YouTube Music");
  if (!response.ok) throw new MusicSearchError("failed", "YouTube Music did not answer");
  const { accessToken } = await response.json();
  if (!accessToken) throw new MusicSearchError("failed", "YouTube Music did not answer");
  localStorage.setItem(TOKEN_KEY, accessToken);
  return accessToken;
}
async function pearRequest(path, options = {}) {
  let response = await request(path, { ...options, token: await pearToken() });
  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem(TOKEN_KEY);
    response = await request(path, { ...options, token: await pearToken(true) });
  }
  if (!response.ok) throw new MusicSearchError("failed", `YouTube Music error ${response.status}`);
  return response;
}
var runsText = (runs) => (runs || []).map((run) => run.text).join("");
function bestThumbnail(renderer) {
  const thumbnails = renderer?.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails || renderer?.thumbnail?.thumbnails || [];
  return thumbnails.length ? thumbnails[Math.min(1, thumbnails.length - 1)].url : "";
}
function findVideoId(node, depth = 0) {
  if (!node || typeof node !== "object" || depth > 8) return "";
  if (typeof node.videoId === "string" && node.videoId) return node.videoId;
  for (const value of Object.values(node)) {
    const found = findVideoId(value, depth + 1);
    if (found) return found;
  }
  return "";
}
function fromListItem(item) {
  const columns = (item.flexColumns || []).map((column) => column.musicResponsiveListItemFlexColumnRenderer?.text?.runs || []);
  const title = runsText(columns[0]);
  const details = runsText(columns[1]).split(" \u2022 ").map((part) => part.trim()).filter(Boolean);
  const videoId = item.playlistItemData?.videoId || findVideoId(item.overlay) || findVideoId(columns[0]);
  if (!title || !videoId) return null;
  const kind = details.length > 1 && /^(song|video|canción|vídeo|video musical|episode|episodio)$/i.test(details[0]) ? details.shift() : "";
  return { videoId, title, artist: details[0] || "", detail: details.slice(1).join(" \u2022 "), kind, artwork: bestThumbnail(item) };
}
function fromCard(card) {
  const videoId = card.title?.runs?.[0]?.navigationEndpoint?.watchEndpoint?.videoId || findVideoId(card.thumbnailOverlay);
  const title = runsText(card.title?.runs);
  if (!title || !videoId) return null;
  const details = runsText(card.subtitle?.runs).split(" \u2022 ").map((part) => part.trim()).filter(Boolean);
  const kind = details.length > 1 ? details.shift() : "";
  return { videoId, title, artist: details[0] || "", detail: details.slice(1).join(" \u2022 "), kind, artwork: bestThumbnail(card) };
}
function parsePearSearch(response) {
  const results = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (result) => {
    if (result && !seen.has(result.videoId)) {
      seen.add(result.videoId);
      results.push(result);
    }
  };
  const walk = (node, depth = 0) => {
    if (!node || typeof node !== "object" || depth > 14 || results.length >= MAX_RESULTS * 2) return;
    if (node.musicCardShelfRenderer) add(fromCard(node.musicCardShelfRenderer));
    if (node.musicResponsiveListItemRenderer) {
      add(fromListItem(node.musicResponsiveListItemRenderer));
      return;
    }
    for (const value of Array.isArray(node) ? node : Object.values(node)) walk(value, depth + 1);
  };
  walk(response);
  return results.slice(0, MAX_RESULTS);
}
async function searchYouTubeMusic(query) {
  const response = await pearRequest("/api/v1/search", { method: "POST", body: { query } });
  return parsePearSearch(await response.json());
}
async function playYouTubeMusic(videoId) {
  await pearRequest("/api/v1/queue", { method: "POST", body: { videoId, insertPosition: "INSERT_AFTER_CURRENT_VIDEO" } });
  for (let attempt = 0; attempt < 12; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    try {
      const response = await pearRequest("/api/v1/queue/next");
      if (response.status === 200 && (await response.json())?.videoId === videoId) break;
    } catch {
    }
  }
  await pearRequest("/api/v1/next", { method: "POST" });
}
function openSpotifySearch(query) {
  return openExternal2(`spotify:search:${encodeURIComponent(query)}`);
}
var YOUTUBE_APP = /youtube|ytmusic|pear/i;
var SPOTIFY_APP = /spotify/i;
async function pickSearchService(app) {
  if (SPOTIFY_APP.test(app || "")) return "spotify";
  if (await isPearApiAvailable()) return "youtube";
  return YOUTUBE_APP.test(app || "") ? "youtube-setup" : "spotify";
}

// plugins-src/hud/HudOverlay.jsx
var WEATHER_REFRESH_MS = 15 * 60 * 1e3;
var SNAP_POINTS = [0, 25, 50, 75, 96];
var WIDGET_IDS2 = Object.keys(HUD_WIDGET_DEFINITIONS);
var weatherIcons = { 0: "\u2600", 1: "\u{1F324}", 2: "\u26C5", 3: "\u2601", 45: "\u{1F32B}", 48: "\u{1F32B}", 51: "\u{1F326}", 53: "\u{1F326}", 55: "\u{1F327}", 61: "\u{1F327}", 63: "\u{1F327}", 65: "\u{1F327}", 71: "\u{1F328}", 73: "\u{1F328}", 75: "\u2744", 80: "\u{1F326}", 81: "\u{1F327}", 82: "\u26C8", 95: "\u26C8", 96: "\u26C8", 99: "\u26C8" };
function colorWithOpacity(hex, opacity) {
  const value = String(hex || "#111619").replace("#", "");
  const full = value.length === 3 ? value.split("").map((item) => item + item).join("") : value.padEnd(6, "0");
  const number = Number.parseInt(full, 16);
  return `rgba(${number >> 16 & 255}, ${number >> 8 & 255}, ${number & 255}, ${opacity})`;
}
function formatKey(code, fallback) {
  if (!code) return fallback;
  if (code.startsWith("Key")) return code.slice(3);
  if (code.startsWith("Digit")) return code.slice(5);
  return { ArrowUp: "\u2191", ArrowDown: "\u2193", ArrowLeft: "\u2190", ArrowRight: "\u2192", Space: "SPACE" }[code] || (code.startsWith("Mouse") ? `M${Number(code.slice(5)) + 1}` : code.replace("Left", "").replace("Right", "").toUpperCase());
}
var fixed = (value, digits = 0) => Number.isFinite(value) ? value.toFixed(digits) : "N/D";
function formatMatchTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}
function Metric({ label, value, suffix = "" }) {
  return /* @__PURE__ */ jsxs("span", { children: [
    /* @__PURE__ */ jsx("small", { children: label }),
    /* @__PURE__ */ jsx("strong", { children: value == null ? "N/D" : `${value}${suffix}` })
  ] });
}
var KEY_ACTIONS = ["up", "left", "down", "right", "kick"];
var KeystrokesWidget = memo(function KeystrokesWidget2({ keys, options = {} }) {
  const keyRefs = useRef({});
  const layout = options.layout || "classic";
  const showKick = options.showKick !== false;
  const configuredKickKeys = keys?.kick || [];
  const displayedKickKey = configuredKickKeys.includes(options.kickKey) ? options.kickKey : configuredKickKeys[0];
  useEffect(() => {
    const actionsByCode = /* @__PURE__ */ new Map();
    KEY_ACTIONS.forEach((action) => (keys?.[action] || []).forEach((code) => {
      if (!actionsByCode.has(code)) actionsByCode.set(code, []);
      actionsByCode.get(code).push(action);
    }));
    const pressed = Object.fromEntries(KEY_ACTIONS.map((action) => [action, /* @__PURE__ */ new Set()]));
    const render = (action) => keyRefs.current[action]?.classList.toggle("active", pressed[action].size > 0);
    const change = (code, active) => {
      const actions = actionsByCode.get(code);
      if (!actions) return;
      actions.forEach((action) => {
        const set = pressed[action];
        const had = set.has(code);
        if (active === had) return;
        if (active) set.add(code);
        else set.delete(code);
        render(action);
      });
    };
    const down = (event) => {
      if (!event.repeat) change(event.code, true);
    };
    const up = (event) => change(event.code, false);
    const mouseDown = (event) => change(`Mouse${event.button}`, true);
    const mouseUp = (event) => change(`Mouse${event.button}`, false);
    const reset = () => KEY_ACTIONS.forEach((action) => {
      pressed[action].clear();
      render(action);
    });
    reset();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("mousedown", mouseDown);
    window.addEventListener("mouseup", mouseUp);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("mousedown", mouseDown);
      window.removeEventListener("mouseup", mouseUp);
      window.removeEventListener("blur", reset);
    };
  }, [keys, layout, showKick]);
  const key = (action, fallback, wide = false, displayedCode) => /* @__PURE__ */ jsx("span", { ref: (element) => {
    keyRefs.current[action] = element;
  }, className: `hud-key${wide ? " hud-key--wide" : ""}`, children: formatKey(displayedCode || keys?.[action]?.[0], fallback) });
  const style = { "--hud-key-size": `${options.keySize || 25}px`, "--hud-key-active": options.pressedColor || "#8ed2ab" };
  if (layout === "horizontal") return /* @__PURE__ */ jsxs("div", { className: "hud-keystrokes hud-keystrokes--horizontal", style, children: [
    key("up", "W"),
    key("left", "A"),
    key("down", "S"),
    key("right", "D"),
    showKick && key("kick", "X", true, displayedKickKey)
  ] });
  return /* @__PURE__ */ jsxs("div", { className: "hud-keystrokes", style, children: [
    /* @__PURE__ */ jsx("div", { children: key("up", "W") }),
    /* @__PURE__ */ jsxs("div", { children: [
      key("left", "A"),
      key("down", "S"),
      key("right", "D")
    ] }),
    showKick && /* @__PURE__ */ jsx("div", { children: key("kick", "X", true, displayedKickKey) })
  ] });
});
var TeamShirtCanvas = memo(function TeamShirtCanvas2({ palette, team }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!context) return;
    const colors = palette?.colors?.length ? palette.colors : [team === "red" ? "#E56E56" : "#5689E5"];
    context.clearRect(0, 0, 36, 36);
    context.save();
    context.beginPath();
    context.arc(18, 18, 15, 0, Math.PI * 2);
    context.clip();
    context.translate(18, 18);
    context.rotate(Math.PI * (palette?.angle || 0) / 128);
    context.translate(-18, -18);
    const stripeWidth = 48 / colors.length;
    colors.forEach((color, index) => {
      context.fillStyle = color;
      context.fillRect(-6 + stripeWidth * index, -6, stripeWidth + 1, 48);
    });
    context.restore();
    context.beginPath();
    context.arc(18, 18, 15, 0, Math.PI * 2);
    context.strokeStyle = "rgba(255,255,255,.7)";
    context.lineWidth = 1.5;
    context.stroke();
    context.fillStyle = palette?.text || "#FFFFFF";
    context.font = "800 10px Open Sans, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(team === "red" ? "R" : "B", 18, 18);
  }, [palette, team]);
  return /* @__PURE__ */ jsx("canvas", { ref: canvasRef, className: "hud-shirt-canvas", width: "36", height: "36", "aria-label": `${team} shirt preview` });
});
function TeamColorsWidget({ store }) {
  const teamColors = useHudValue(store, "teamColors");
  return /* @__PURE__ */ jsx("div", { className: "hud-team-colors", children: ["red", "blue"].map((team) => /* @__PURE__ */ jsxs("div", { className: "hud-team-palette", children: [
    /* @__PURE__ */ jsx(TeamShirtCanvas, { team, palette: teamColors[team] }),
    /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("strong", { children: team.toUpperCase() }),
      /* @__PURE__ */ jsx("small", { children: teamColors[team].colors.join(" / ") })
    ] })
  ] }, team)) });
}
function NickWidget({ store }) {
  const name = useHudValue(store, "playerName");
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("span", { className: "hud-widget__label", children: "NICK" }),
    /* @__PURE__ */ jsx("strong", { children: name || "--" })
  ] });
}
function AvatarWidget({ store }) {
  const avatar = useHudValue(store, "playerAvatar");
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("span", { className: "hud-avatar", children: avatar || "?" }),
    /* @__PURE__ */ jsx("strong", { children: "Avatar" })
  ] });
}
function MapWidget({ store }) {
  const map = useHudValue(store, "map");
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("span", { className: "hud-widget__label", children: "MAP" }),
    /* @__PURE__ */ jsx("strong", { children: map })
  ] });
}
function LatencyWidget({ store }) {
  const transportPing = useHudValue(store, "transportPing");
  const latency = useHudValue(store, "latency");
  const playerPing = useHudValue(store, "playerPing");
  const hostPing = useHudValue(store, "hostPing");
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Metric, { label: "TRANSPORT", value: fixed(transportPing), suffix: " ms" }),
    /* @__PURE__ */ jsx(Metric, { label: "PLAYER", value: latency ?? playerPing, suffix: " ms" }),
    /* @__PURE__ */ jsx(Metric, { label: "HOST", value: hostPing, suffix: " ms" })
  ] });
}
function NetworkWidget({ store }) {
  const packetLoss = useHudValue(store, "packetLoss");
  const choke = useHudValue(store, "choke");
  const jitter = useHudValue(store, "jitter");
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Metric, { label: "LOSS", value: fixed(packetLoss, 1), suffix: "%" }),
    /* @__PURE__ */ jsx(Metric, { label: "CHOKE", value: fixed(choke, 1), suffix: "%" }),
    /* @__PURE__ */ jsx(Metric, { label: "JITTER", value: fixed(jitter, 1), suffix: " ms" })
  ] });
}
function FpsWidget({ store }) {
  return /* @__PURE__ */ jsx(Metric, { label: "FPS", value: useHudValue(store, "fps") });
}
function InputLagWidget({ store }) {
  return /* @__PURE__ */ jsx(Metric, { label: "INPUT", value: fixed(useHudValue(store, "inputLag"), 1), suffix: " ms" });
}
function RenderWidget({ store }) {
  return /* @__PURE__ */ jsx(Metric, { label: "RENDER", value: fixed(useHudValue(store, "renderTime"), 2), suffix: " ms" });
}
var SYSTEM_LABELS = { cpu: "CPU", gpu: "GPU", memory: "RAM", processMemory: "APP", vram: "VRAM", temperature: "TEMP", battery: "BAT" };
var SYSTEM_SUFFIX = { cpu: "%", gpu: "%", memory: "%", processMemory: " MB", vram: " MB", temperature: "\xB0C", battery: "%" };
function SystemMetric({ store, id, showUnavailable }) {
  const value = useHudValue(store, id);
  if (!showUnavailable && value == null) return null;
  return /* @__PURE__ */ jsx(Metric, { label: SYSTEM_LABELS[id], value: value == null ? null : Math.round(value), suffix: SYSTEM_SUFFIX[id] });
}
function SystemWidget({ store, enabled, options = {} }) {
  const metrics = Object.keys(SYSTEM_LABELS).filter((id) => enabled?.[id]);
  return /* @__PURE__ */ jsxs("div", { className: `hud-system${options.layout === "grid" ? " hud-system--grid" : ""}`, children: [
    options.showTitle !== false && /* @__PURE__ */ jsx("strong", { className: "hud-system__title", children: "SYSTEM" }),
    metrics.map((id) => /* @__PURE__ */ jsx(SystemMetric, { store, id, showUnavailable: options.showUnavailable !== false }, id))
  ] });
}
function MatchWidget({ store }) {
  const red = useHudValue(store, "matchRed");
  const blue = useHudValue(store, "matchBlue");
  const time = useHudValue(store, "matchTime");
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("strong", { className: "hud-match-red", children: red }),
    /* @__PURE__ */ jsx("span", { children: "\u2014" }),
    /* @__PURE__ */ jsx("strong", { className: "hud-match-blue", children: blue }),
    /* @__PURE__ */ jsx("span", { children: formatMatchTime(time) })
  ] });
}
function PossessionWidget({ store }) {
  const red = useHudValue(store, "possessionRed");
  const blue = useHudValue(store, "possessionBlue");
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Metric, { label: "RED POS", value: red, suffix: "%" }),
    /* @__PURE__ */ jsx(Metric, { label: "BLUE POS", value: blue, suffix: "%" })
  ] });
}
function ClockWidget() {
  const format = () => (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const [time, setTime] = useState(format);
  useEffect(() => {
    const interval = setInterval(() => setTime(format()), 1e3);
    return () => clearInterval(interval);
  }, []);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("span", { className: "hud-widget__icon", children: "\u25F7" }),
    /* @__PURE__ */ jsx("strong", { children: time })
  ] });
}
function useWeather(geo, enabled) {
  const [weather, setWeather] = useState(null);
  useEffect(() => {
    if (!enabled) return void 0;
    const latitude = Number(geo?.lat);
    const longitude = Number(geo?.lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      setWeather({ error: "No location" });
      return void 0;
    }
    let cancelled = false;
    const load = async () => {
      try {
        const params = new URLSearchParams({ latitude: String(latitude), longitude: String(longitude), current: "temperature_2m,weather_code", timezone: "auto" });
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
        const result = await response.json();
        if (!cancelled) setWeather(result.current || { error: "Unavailable" });
      } catch {
        if (!cancelled) setWeather({ error: "Unavailable" });
      }
    };
    load();
    const interval = setInterval(load, WEATHER_REFRESH_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [enabled, geo?.lat, geo?.lon]);
  return weather;
}
function WeatherWidget({ geo }) {
  const weather = useWeather(geo, true);
  return weather?.temperature_2m != null ? /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("span", { children: weatherIcons[weather.weather_code] || "\u{1F321}" }),
    /* @__PURE__ */ jsxs("strong", { children: [
      Math.round(weather.temperature_2m),
      "\xB0C"
    ] })
  ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("span", { children: "\u{1F321}" }),
    /* @__PURE__ */ jsx("strong", { children: weather?.error || "Loading" })
  ] });
}
var MEDIA_SUPPORTED = isMediaControlSupported();
var MEDIA_ERRORS = { "no-player": "No player open", "no-audio": "App is silent", timeout: "No answer", unsupported: "Desktop only", failed: "Failed" };
var MEDIA_FEEDBACK_MS = 1600;
var stopPointer = (event) => {
  event.preventDefault();
  event.stopPropagation();
};
var SEARCH_SERVICES = { youtube: "YouTube Music", spotify: "Spotify" };
var keepKeysHere = (event) => event.stopPropagation();
function MusicSearch({ app, onClose }) {
  const [query, setQuery] = useState("");
  const [service, setService] = useState(null);
  const [state, setState] = useState({ status: "idle", results: [], searched: "" });
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current?.focus();
    let cancelled = false;
    pickSearchService(app).then((picked) => {
      if (!cancelled) setService(picked);
    });
    return () => {
      cancelled = true;
    };
  }, [app]);
  const close = () => {
    onClose();
    document.querySelector("canvas")?.focus();
  };
  const play = async (result) => {
    setState((current) => ({ ...current, status: "playing" }));
    try {
      await playYouTubeMusic(result.videoId);
      close();
    } catch (error) {
      setState((current) => ({ ...current, status: "error", error: error.message }));
    }
  };
  const run = async () => {
    const text2 = query.trim();
    if (!text2 || !service) return;
    if (service === "spotify") {
      openSpotifySearch(text2);
      close();
      return;
    }
    if (service === "youtube-setup") return;
    if (state.status === "done" && state.searched === text2 && state.results[index]) {
      play(state.results[index]);
      return;
    }
    setState({ status: "loading", results: [], searched: text2 });
    try {
      const results = await searchYouTubeMusic(text2);
      setState({ status: results.length ? "done" : "empty", results, searched: text2 });
      setIndex(0);
    } catch (error) {
      setState({ status: "error", results: [], searched: text2, error: error.code === "offline" ? "YouTube Music API is not running" : error.message });
    }
  };
  const onKeyDown = (event) => {
    event.stopPropagation();
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Enter") {
      event.preventDefault();
      run();
    } else if (event.key === "ArrowDown" && state.results.length) {
      event.preventDefault();
      setIndex((value) => (value + 1) % state.results.length);
    } else if (event.key === "ArrowUp" && state.results.length) {
      event.preventDefault();
      setIndex((value) => (value - 1 + state.results.length) % state.results.length);
    }
  };
  const switchTo = (next) => {
    setService(next === "youtube" ? "youtube" : "spotify");
    setState({ status: "idle", results: [], searched: "" });
    inputRef.current?.focus();
  };
  const youtube = service === "youtube" || service === "youtube-setup";
  return /* @__PURE__ */ jsxs("div", { className: "hud-music-search", onMouseDown: keepKeysHere, onMouseUp: keepKeysHere, onPointerDown: keepKeysHere, children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-music-search__services", children: [
      Object.entries(SEARCH_SERVICES).map(([id, label]) => /* @__PURE__ */ jsx("button", { type: "button", className: (id === "youtube" ? youtube : service === id) ? "active" : "", onMouseDown: (event) => event.preventDefault(), onClick: () => switchTo(id), children: label }, id)),
      /* @__PURE__ */ jsx("button", { type: "button", className: "hud-music-search__close", title: "Close (Esc)", onMouseDown: (event) => event.preventDefault(), onClick: close, children: "\u2715" })
    ] }),
    /* @__PURE__ */ jsx(
      "input",
      {
        ref: inputRef,
        value: query,
        placeholder: service === "spotify" ? "Search in Spotify\u2026 (Enter)" : "Search a song\u2026 (Enter)",
        spellCheck: false,
        autoComplete: "off",
        onChange: (event) => setQuery(event.target.value),
        onKeyDown,
        onKeyUp: keepKeysHere
      }
    ),
    service === "youtube-setup" && /* @__PURE__ */ jsx("p", { children: "Turn on the API Server plugin in YouTube Music (Plugins \u2192 API Server), then search again. The first search asks you to allow this app there." }),
    service === "spotify" && /* @__PURE__ */ jsx("p", { children: "Spotify Free has no search API: Enter opens the search in the Spotify app." }),
    state.status === "loading" && /* @__PURE__ */ jsx("p", { children: "Searching\u2026" }),
    state.status === "playing" && /* @__PURE__ */ jsx("p", { children: "Starting\u2026" }),
    state.status === "empty" && /* @__PURE__ */ jsx("p", { children: "No songs found" }),
    state.status === "error" && /* @__PURE__ */ jsx("p", { className: "hud-music-search__error", children: state.error }),
    state.results.length > 0 && /* @__PURE__ */ jsx("div", { className: "hud-music-search__results", children: state.results.map((result, position) => /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: position === index ? "active" : "",
        onMouseDown: (event) => event.preventDefault(),
        onMouseEnter: () => setIndex(position),
        onClick: () => play(result),
        children: [
          result.artwork ? /* @__PURE__ */ jsx("img", { src: result.artwork, alt: "" }) : /* @__PURE__ */ jsx("span", { className: "hud-music-search__art", children: "\u266B" }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("strong", { children: result.title }),
            /* @__PURE__ */ jsx("small", { children: [result.artist, result.detail].filter(Boolean).join(" \u2022 ") })
          ] })
        ]
      },
      result.videoId
    )) })
  ] });
}
function MusicControls({ app, playing, shortcuts, groups }) {
  const [searching, setSearching] = useState(false);
  useEffect(() => subscribeSearchRequests(() => setSearching(true)), []);
  const [audio, setAudio] = useState(null);
  const [notice, setNotice] = useState("");
  const volumeShownRef = useRef(groups.volume);
  volumeShownRef.current = groups.volume;
  useEffect(() => {
    setAudio(null);
    if (!groups.volume) return void 0;
    let cancelled = false;
    sendMediaCommand("status", app).then((result) => {
      if (!cancelled && result.ok) setAudio({ volume: result.volume, muted: result.muted });
    });
    return () => {
      cancelled = true;
    };
  }, [app, groups.volume]);
  useEffect(() => {
    let timer;
    const unsubscribe = subscribeMediaFeedback((result) => {
      clearTimeout(timer);
      if (result.ok && result.volume != null) setAudio({ volume: result.volume, muted: result.muted });
      const text2 = !result.ok ? MEDIA_ERRORS[result.error] || "Failed" : result.volume != null && !volumeShownRef.current ? result.muted ? "Music muted" : `Music ${result.volume}%` : "";
      setNotice(text2);
      if (text2) timer = setTimeout(() => setNotice(""), MEDIA_FEEDBACK_MS);
    });
    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, []);
  const hint = (action) => {
    const keys = shortcuts?.[action];
    return keys?.length ? ` (${formatShortcut(keys[0])})` : "";
  };
  const button = (action, label, icon, extra = "") => /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      className: `hud-music__control${extra}`,
      title: `${label}${hint(action)}`,
      "aria-label": label,
      onMouseDown: stopPointer,
      onMouseUp: stopPointer,
      onPointerDown: stopPointer,
      onClick: (event) => {
        event.stopPropagation();
        sendMediaCommand(action, app);
      },
      children: icon
    }
  );
  const muted = audio?.muted;
  const status = notice || (groups.volume && audio ? muted ? "Muted" : `${audio.volume}%` : "");
  const showRow = groups.player || groups.volume || groups.search || Boolean(status);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    showRow && /* @__PURE__ */ jsxs("div", { className: "hud-music__controls", children: [
      groups.player && /* @__PURE__ */ jsxs(Fragment, { children: [
        button("previous", "Previous track", "\u23EE"),
        button("toggle", playing ? "Pause" : "Play", playing ? "\u23F8" : "\u25B6", " hud-music__control--main"),
        button("next", "Next track", "\u23ED")
      ] }),
      groups.player && groups.volume && /* @__PURE__ */ jsx("span", { className: "hud-music__divider" }),
      groups.volume && /* @__PURE__ */ jsxs(Fragment, { children: [
        button("volumeDown", "Music volume down", "\u2212"),
        button("mute", muted ? "Unmute music" : "Mute music", muted ? "\u{1F507}" : "\u{1F50A}", muted ? " active" : ""),
        button("volumeUp", "Music volume up", "+")
      ] }),
      status && /* @__PURE__ */ jsx("span", { className: "hud-music__volume", children: status }),
      groups.search && /* @__PURE__ */ jsxs(Fragment, { children: [
        (groups.player || groups.volume) && /* @__PURE__ */ jsx("span", { className: "hud-music__divider" }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: `hud-music__control hud-music__control--search${searching ? " active" : ""}`,
            title: `Search song${hint("search")}`,
            "aria-label": "Search song",
            onMouseDown: stopPointer,
            onMouseUp: stopPointer,
            onPointerDown: stopPointer,
            onClick: (event) => {
              event.stopPropagation();
              setSearching((value) => !value);
            },
            children: "\u2315"
          }
        )
      ] })
    ] }),
    searching && /* @__PURE__ */ jsx(MusicSearch, { app, onClose: () => setSearching(false) })
  ] });
}
function MusicWidget({ options = {}, onOptionsChange, mediaShortcuts: shortcuts }) {
  const music = useMusicNowPlaying(options, true, onOptionsChange);
  const track = music.track;
  const local = isLocalMusicProvider(musicProvider(options));
  const app = local ? track?.app || "" : "";
  const groups = musicButtonGroups(options);
  const controls = MEDIA_SUPPORTED;
  useEffect(() => {
    setMediaTarget(app);
  }, [app]);
  useEffect(() => () => setMediaTarget(""), []);
  const showTrack = track && (track.nowPlaying || track.paused || options.showLastPlayed !== false);
  const controlBar = controls && /* @__PURE__ */ jsx(MusicControls, { app, playing: Boolean(track?.nowPlaying), shortcuts, groups });
  if (!showTrack) return /* @__PURE__ */ jsxs("div", { className: "hud-music-wrap", children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-music hud-music--empty", children: [
      /* @__PURE__ */ jsx("span", { className: "hud-music__note", children: "\u266B" }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("small", { children: "MUSIC" }),
        /* @__PURE__ */ jsx("strong", { children: music.message })
      ] })
    ] }),
    controlBar
  ] });
  return /* @__PURE__ */ jsxs("div", { className: "hud-music-wrap", children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-music", children: [
      options.showArtwork !== false && (track.artwork ? /* @__PURE__ */ jsx("img", { className: "hud-music__artwork", src: track.artwork, alt: "" }) : /* @__PURE__ */ jsx("span", { className: "hud-music__artwork hud-music__artwork--placeholder", children: "\u266B" })),
      /* @__PURE__ */ jsxs("span", { className: "hud-music__copy", children: [
        /* @__PURE__ */ jsx("small", { children: track.nowPlaying ? "NOW PLAYING" : track.paused ? "PAUSED" : "LAST PLAYED" }),
        /* @__PURE__ */ jsx("strong", { title: track.title, children: track.title }),
        /* @__PURE__ */ jsx("span", { title: track.artist, children: track.artist }),
        options.showAlbum !== false && track.album && /* @__PURE__ */ jsx("em", { title: track.album, children: track.album })
      ] })
    ] }),
    controlBar
  ] });
}
function renderWidgetContent(id, widget, context) {
  const { store, stats } = context;
  switch (id) {
    case "keystrokes":
      return /* @__PURE__ */ jsx(KeystrokesWidget, { keys: context.keys, options: widget.options });
    case "nick":
      return /* @__PURE__ */ jsx(NickWidget, { store });
    case "avatar":
      return /* @__PURE__ */ jsx(AvatarWidget, { store });
    case "room":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("span", { className: "hud-widget__label", children: "ROOM" }),
        /* @__PURE__ */ jsx("strong", { children: context.roomName || "--" })
      ] });
    case "map":
      return /* @__PURE__ */ jsx(MapWidget, { store });
    case "teamColors":
      return /* @__PURE__ */ jsx(TeamColorsWidget, { store });
    case "latency":
      return /* @__PURE__ */ jsx(LatencyWidget, { store });
    case "network":
      return /* @__PURE__ */ jsx(NetworkWidget, { store });
    case "extrapolation":
      return /* @__PURE__ */ jsx(Metric, { label: "EXTRAP", value: context.extrapolation ?? 0, suffix: " ms" });
    case "handicap":
      return /* @__PURE__ */ jsx(Metric, { label: "HANDICAP", value: context.handicap ?? 0, suffix: " ms" });
    case "fps":
      return /* @__PURE__ */ jsx(FpsWidget, { store });
    case "inputLag":
      return /* @__PURE__ */ jsx(InputLagWidget, { store });
    case "render":
      return /* @__PURE__ */ jsx(RenderWidget, { store });
    case "system":
      return /* @__PURE__ */ jsx(SystemWidget, { store, enabled: context.systemMetrics, options: widget.options });
    case "match":
      return /* @__PURE__ */ jsx(MatchWidget, { store });
    case "possession":
      return /* @__PURE__ */ jsx(PossessionWidget, { store });
    case "shots":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Metric, { label: "RED SHOTS", value: stats.shots.red }),
        /* @__PURE__ */ jsx(Metric, { label: "BLUE SHOTS", value: stats.shots.blue })
      ] });
    case "streak":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("span", { className: "hud-widget__label", children: "STREAK" }),
        /* @__PURE__ */ jsx("strong", { className: stats.streak.teamId === 1 ? "hud-match-red" : "hud-match-blue", children: stats.streak.count ? `${stats.streak.teamId === 1 ? "RED" : "BLUE"} \xD7${stats.streak.count}` : "--" })
      ] });
    case "goalFeed":
      return /* @__PURE__ */ jsxs("div", { className: "hud-goal-feed", children: [
        /* @__PURE__ */ jsx("strong", { children: "GOALS" }),
        stats.goals.length ? stats.goals.slice(-4).reverse().map((goal) => /* @__PURE__ */ jsxs("span", { className: goal.teamId === 1 ? "hud-match-red" : "hud-match-blue", children: [
          goal.name,
          goal.ownGoal ? " (OG)" : ""
        ] }, goal.id)) : /* @__PURE__ */ jsx("span", { children: "--" })
      ] });
    case "ballSpeed":
      return /* @__PURE__ */ jsx(Metric, { label: "BALL SPEED", value: Math.round(stats.ballSpeed || 0), suffix: " px/s" });
    case "clock":
      return /* @__PURE__ */ jsx(ClockWidget, {});
    case "weather":
      return /* @__PURE__ */ jsx(WeatherWidget, { geo: context.geo });
    case "shorts":
      return /* @__PURE__ */ jsx(ShortVideosWidget, { options: widget.options, onOptionsChange: context.updateShortsOptions });
    case "radar":
      return /* @__PURE__ */ jsx(RadarWidget, { store, roomRef: context.roomRef, options: widget.options });
    case "music":
      return /* @__PURE__ */ jsx(MusicWidget, { options: widget.options, onOptionsChange: context.updateMusicOptions, mediaShortcuts: context.mediaShortcuts });
    default:
      return null;
  }
}
var CONTEXT_DEPENDENCIES = {
  keystrokes: ["keys"],
  room: ["roomName"],
  extrapolation: ["extrapolation"],
  handicap: ["handicap"],
  system: ["systemMetrics"],
  shots: ["stats"],
  streak: ["stats"],
  goalFeed: ["stats"],
  ballSpeed: ["stats"],
  weather: ["geo"],
  music: ["updateMusicOptions", "mediaShortcuts"],
  radar: ["roomRef"],
  shorts: ["updateShortsOptions"]
};
var HudWidgetFrame = memo(function HudWidgetFrame2({ id, widget, selected, grouped, editMode, context, onStartAction, registerElement }) {
  const definition = HUD_WIDGET_DEFINITIONS[id];
  const backgroundEnabled = widget.backgroundEnabled !== false;
  const sizeObserverRef = useRef(null);
  const setRef = useCallback((element) => {
    registerElement(id, element);
    sizeObserverRef.current?.disconnect();
    sizeObserverRef.current = null;
    if (!element || typeof ResizeObserver !== "function") return;
    const observer = new ResizeObserver(() => {
      element.style.setProperty("--hud-w", `${element.offsetWidth}px`);
      element.style.setProperty("--hud-h", `${element.offsetHeight}px`);
    });
    observer.observe(element);
    sizeObserverRef.current = observer;
  }, [id, registerElement]);
  const scale = widget.scale || 1;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: setRef,
      tabIndex: editMode ? 0 : void 0,
      "aria-label": editMode ? `${definition.label} HUD widget` : void 0,
      "data-hud-widget": id,
      title: editMode ? definition.description : void 0,
      className: `hud-widget hud-widget--${id}${selected ? " selected" : ""}${grouped ? " hud-widget--grouped" : ""}${backgroundEnabled ? "" : " hud-widget--no-background"}`,
      onPointerDown: editMode ? (event) => onStartAction(event, id) : void 0,
      style: { left: `max(0px, min(${widget.x}%, calc(100% - var(--hud-w, 0px) * ${scale})))`, top: `max(0px, min(${widget.y}%, calc(100% - var(--hud-h, 0px) * ${scale})))`, color: widget.textColor, backgroundColor: grouped || !backgroundEnabled ? "transparent" : colorWithOpacity(widget.backgroundColor, widget.backgroundOpacity ?? widget.opacity ?? 0.82), transform: `scale(${widget.scale})`, zIndex: widget.zIndex ?? 10 },
      children: [
        /* @__PURE__ */ jsx("div", { className: "hud-widget__content", style: { opacity: widget.contentOpacity ?? 1 }, children: renderWidgetContent(id, widget, context) }),
        selected && /* @__PURE__ */ jsx("button", { "aria-label": "Resize widget", className: "hud-resize-handle", onPointerDown: (event) => onStartAction(event, id, "resize") })
      ]
    }
  );
}, (previous, next) => {
  if (previous.id !== next.id || previous.widget !== next.widget || previous.selected !== next.selected || previous.grouped !== next.grouped || previous.editMode !== next.editMode || previous.onStartAction !== next.onStartAction || previous.registerElement !== next.registerElement) return false;
  if (previous.context.store !== next.context.store) return false;
  return (CONTEXT_DEPENDENCIES[next.id] || []).every((key) => previous.context[key] === next.context[key]);
});
var MUSIC_PROVIDER_OPTIONS = [
  ["local", "This PC (free)"],
  ["youtube", "YouTube Music (free)"],
  ["listenbrainz", "ListenBrainz (free)"],
  ["librefm", "Libre.fm (free)"],
  ["spotify", "Spotify (Premium)"],
  ["lastfm", "Last.fm"]
];
var SCROBBLER_HELP = "Send your plays from YouTube Music, Spotify Free or any browser player with the Web Scrobbler extension (web-scrobbler.com)";
function MediaShortcutList({ shortcuts }) {
  return /* @__PURE__ */ jsxs("div", { className: "hud-media-shortcuts", children: [
    /* @__PURE__ */ jsx("strong", { children: "Media shortcuts" }),
    MEDIA_ACTIONS.map(([action, label]) => /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("span", { children: label }),
      /* @__PURE__ */ jsx("kbd", { children: shortcuts[action]?.length ? shortcuts[action].map(formatShortcut).join(" / ") : "\u2014" })
    ] }, action)),
    /* @__PURE__ */ jsx("small", { children: "Change them in Settings \u2192 Input. They work while you play, without pausing, even when their buttons are hidden." })
  ] });
}
function MusicGuide() {
  return /* @__PURE__ */ jsxs("details", { className: "hud-music-guide", open: true, children: [
    /* @__PURE__ */ jsx("summary", { children: "How music works" }),
    /* @__PURE__ */ jsx("h4", { children: "What is playing" }),
    /* @__PURE__ */ jsxs("ul", { children: [
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "This PC" }),
        ": reads the Windows media controls. Works with the Spotify app (Free or Premium), the YouTube Music desktop app, YouTube or other sites in your browser, and most players. No account needed."
      ] }),
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "YouTube Music" }),
        ": the same, but only shows YouTube Music (desktop app or music.youtube.com)."
      ] }),
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "ListenBrainz / Libre.fm / Last.fm" }),
        ": read your scrobbles online, so they can lag a few seconds behind. You need the Web Scrobbler extension or a player that scrobbles."
      ] }),
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "Spotify (Premium)" }),
        ": uses the Spotify Web API, which Spotify only allows for Premium accounts."
      ] })
    ] }),
    /* @__PURE__ */ jsx("h4", { children: "Player and volume buttons" }),
    /* @__PURE__ */ jsxs("ul", { children: [
      /* @__PURE__ */ jsx("li", { children: "Play/pause, previous and next control the player shown in the widget, through Windows. They work with Spotify Free and Premium, YouTube Music, browsers and most players." }),
      /* @__PURE__ */ jsx("li", { children: "Volume changes only that app's volume, as in the Windows volume mixer. The game and the rest of your PC keep their volume. An app that is paused may have no volume to change until it plays." }),
      /* @__PURE__ */ jsx("li", { children: "Windows only. With an online provider (ListenBrainz, Libre.fm, Last.fm, Spotify Premium) the buttons control whatever Windows is playing." })
    ] }),
    /* @__PURE__ */ jsx("h4", { children: "Search" }),
    /* @__PURE__ */ jsxs("ul", { children: [
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "YouTube Music" }),
        ": search and play inside the HUD, without leaving the game. Only works with the YouTube Music desktop app ",
        /* @__PURE__ */ jsx("b", { children: "Pear Desktop" }),
        " (pear-devs/pear-desktop, formerly th-ch/youtube-music) with its ",
        /* @__PURE__ */ jsx("b", { children: "API Server" }),
        " plugin turned on (port 26538). The first search asks you to allow this app in Pear. YouTube Music in a browser cannot be searched from here. No YouTube Premium needed."
      ] }),
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "Spotify" }),
        " (Free or Premium): Enter opens the search in the Spotify app, which comes to the front; pick the song there. Searching and playing inside the HUD is not available for Spotify."
      ] }),
      /* @__PURE__ */ jsx("li", { children: "The search picks the app the widget is showing; you can switch between YouTube Music and Spotify at the top of the search box." })
    ] })
  ] });
}
function MusicConnection({ options, onChange, onMusicOptionsChange, mediaShortcuts: mediaShortcutsForEditor }) {
  const provider = musicProvider(options);
  const local = isLocalMusicProvider(provider);
  const userField = (key, placeholder) => /* @__PURE__ */ jsxs("label", { children: [
    /* @__PURE__ */ jsx("span", { children: "Username" }),
    /* @__PURE__ */ jsx("input", { value: options[key] || "", placeholder, autoComplete: "off", spellCheck: false, onChange: (event) => onChange({ [key]: event.target.value }) })
  ] });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx("span", { children: "Provider" }),
      /* @__PURE__ */ jsx("select", { value: provider, onChange: (event) => onChange({ provider: event.target.value }), children: MUSIC_PROVIDER_OPTIONS.map(([value, label]) => /* @__PURE__ */ jsx("option", { value, children: label }, value)) })
    ] }),
    provider === "spotify" && /* @__PURE__ */ jsx(SpotifyConnection, { options, onOptionsChange: onMusicOptionsChange }),
    provider === "listenbrainz" && userField("listenBrainzUsername", "ListenBrainz username"),
    provider === "librefm" && userField("libreFmUsername", "Libre.fm username"),
    provider === "lastfm" && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { children: "Username" }),
        /* @__PURE__ */ jsx(SensitiveInput_default, { value: options.lastFmUsername || "", placeholder: "Last.fm username", autoComplete: "off", onChange: (event) => onChange({ lastFmUsername: event.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { children: "API key" }),
        /* @__PURE__ */ jsx(SensitiveInput_default, { value: options.lastFmApiKey || "", placeholder: "Last.fm API key", autoComplete: "off", onChange: (event) => onChange({ lastFmApiKey: event.target.value }) })
      ] })
    ] }),
    !local && /* @__PURE__ */ jsx(RangeNumber, { label: "Refresh", value: options.refreshSeconds || 15, min: 10, max: 120, step: 5, suffix: "s", onChange: (refreshSeconds) => onChange({ refreshSeconds }) }),
    /* @__PURE__ */ jsx(OptionToggle, { label: "Album artwork", checked: options.showArtwork !== false, onChange: (showArtwork) => onChange({ showArtwork }) }),
    /* @__PURE__ */ jsx(OptionToggle, { label: "Album name", checked: options.showAlbum !== false, onChange: (showAlbum) => onChange({ showAlbum }) }),
    MEDIA_SUPPORTED && (() => {
      const groups = musicButtonGroups(options);
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(OptionToggle, { label: "Player buttons", checked: groups.player, onChange: (showPlayerButtons) => onChange({ showPlayerButtons }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Volume buttons", checked: groups.volume, onChange: (showVolumeButtons) => onChange({ showVolumeButtons }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Search button", checked: groups.search, onChange: (showSearchButton) => onChange({ showSearchButton }) })
      ] });
    })(),
    MEDIA_SUPPORTED && /* @__PURE__ */ jsx(MediaShortcutList, { shortcuts: mediaShortcutsForEditor }),
    MEDIA_SUPPORTED && /* @__PURE__ */ jsx(MusicGuide, {}),
    !local && /* @__PURE__ */ jsx(OptionToggle, { label: "Last played", checked: options.showLastPlayed !== false, onChange: (showLastPlayed) => onChange({ showLastPlayed }) }),
    provider === "local" && /* @__PURE__ */ jsx("p", { children: "Shows what is playing on this PC: the Spotify app (free accounts work), YouTube in a browser and other players that appear in the Windows volume flyout. No account or key needed." }),
    provider === "youtube" && /* @__PURE__ */ jsx("p", { children: "Shows YouTube Music playing on this PC, in the YouTube Music desktop app or in your browser (music.youtube.com). Google has no public API for what you are listening to, so this reads the Windows media controls. No account needed." }),
    provider === "listenbrainz" && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("p", { children: [
        "Free and open. ",
        SCROBBLER_HELP,
        ", connected to ListenBrainz, then enter your username here. Your listens must be public."
      ] }),
      /* @__PURE__ */ jsx("a", { href: "https://listenbrainz.org/login/", target: "_blank", rel: "noreferrer", children: "Create a ListenBrainz account" })
    ] }),
    provider === "librefm" && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("p", { children: [
        "Free Last.fm alternative, no API key needed. ",
        SCROBBLER_HELP,
        ", connected to Libre.fm, then enter your username here."
      ] }),
      /* @__PURE__ */ jsx("a", { href: "https://libre.fm/register.php", target: "_blank", rel: "noreferrer", children: "Create a Libre.fm account" })
    ] }),
    provider === "spotify" && /* @__PURE__ */ jsx("p", { children: 'Spotify only allows its Web API for accounts with Premium. Without Premium, use "This PC".' }),
    provider === "lastfm" && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("p", { children: "Connect YouTube Music or another player to Last.fm, then enter your Last.fm username and API key here. Last.fm may require a Pro subscription for API access." }),
      /* @__PURE__ */ jsx("a", { href: "https://www.last.fm/api/account/create", target: "_blank", rel: "noreferrer", children: "Create a Last.fm API key" })
    ] })
  ] });
}
function SpotifyConnection({ options = {}, onOptionsChange }) {
  const [status, setStatus] = useState({ busy: false, message: "" });
  const connected = Boolean(options.spotifyRefreshToken);
  const connect = async () => {
    setStatus({ busy: true, message: "Waiting for Spotify in your browser\u2026" });
    try {
      const tokens = await connectSpotify(options.spotifyClientId);
      onOptionsChange({ spotifyRefreshToken: tokens.refreshToken });
      setStatus({ busy: false, message: "Connected" });
    } catch (error) {
      if (error?.detail) console.warn("[Music HUD] Spotify sign-in:", error.detail);
      setStatus({ busy: false, message: error?.message || "Spotify sign-in failed" });
    }
  };
  const copyRedirect = () => navigator.clipboard?.writeText(SPOTIFY_REDIRECT_URI).then(() => setStatus((current) => ({ ...current, message: "Redirect URI copied" }))).catch(() => {
  });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx("span", { children: "Client ID" }),
      /* @__PURE__ */ jsx(SensitiveInput_default, { value: options.spotifyClientId || "", placeholder: "Spotify app Client ID", autoComplete: "off", onChange: (event) => onOptionsChange({ spotifyClientId: event.target.value.trim(), spotifyRefreshToken: "" }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hud-editor-spotify", children: [
      /* @__PURE__ */ jsx("span", { className: `hud-editor-spotify__state${connected ? " connected" : ""}`, children: connected ? "\u25CF Connected" : "\u25CB Not connected" }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("button", { type: "button", disabled: status.busy || !options.spotifyClientId, onClick: connect, children: connected ? "Reconnect" : "Connect Spotify" }),
        connected && /* @__PURE__ */ jsx("button", { type: "button", disabled: status.busy, onClick: () => {
          onOptionsChange({ spotifyRefreshToken: "" });
          setStatus({ busy: false, message: "Disconnected" });
        }, children: "Disconnect" })
      ] })
    ] }),
    status.message && /* @__PURE__ */ jsx("p", { className: "hud-editor-spotify__message", children: status.message }),
    /* @__PURE__ */ jsx("p", { children: "Create an app at developer.spotify.com (Web API), add this Redirect URI, paste its Client ID and press Connect:" }),
    /* @__PURE__ */ jsx("button", { type: "button", className: "hud-editor-spotify__redirect", title: "Copy redirect URI", onClick: copyRedirect, children: SPOTIFY_REDIRECT_URI }),
    /* @__PURE__ */ jsx("a", { href: "https://developer.spotify.com/dashboard", target: "_blank", rel: "noreferrer", children: "Open Spotify developer dashboard" })
  ] });
}
function HudInspector({ hud, selectedIds, onChange, onToggle, onToggleMany, onEdit, editRequest, onClose, keys, onMusicOptionsChange, profiles, mediaShortcuts: shortcuts, pluginsApi }) {
  const [minimized, setMinimized] = useState(false);
  const [tab, setTab] = useState("elements");
  useEffect(() => {
    if (editRequest) setTab("edit");
  }, [editRequest]);
  const primaryId = selectedIds[0];
  const widget = hud.widgets[primaryId];
  const kickKeys = [...new Set(keys?.kick?.length ? keys.kick : ["KeyX"])];
  const displayedKickKey = kickKeys.includes(widget?.options?.kickKey) ? widget.options.kickKey : kickKeys[0] || "KeyX";
  if (minimized) return /* @__PURE__ */ jsx("button", { className: "hud-editor-panel--minimized", onPointerDown: (e) => e.stopPropagation(), onClick: () => setMinimized(false), children: "HUD editor \u25A3" });
  const selectionLabel = selectedIds.length > 1 ? `${selectedIds.length} elements` : HUD_WIDGET_DEFINITIONS[primaryId]?.label || "Nothing selected";
  const change = (patch) => onChange(updateHudWidgets(hud, selectedIds, patch));
  const changeOptions = (patch) => change({ options: { ...widget.options, ...patch } });
  const changeSystemMetric = (id, enabled) => onChange({ ...hud, systemMetrics: { ...hud.systemMetrics, [id]: enabled } });
  const group = () => change({ groupId: `group-${Date.now()}` });
  const ungroup = () => change({ groupId: null });
  return /* @__PURE__ */ jsxs("aside", { className: "hud-editor-panel", onPointerDown: (event) => event.stopPropagation(), children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-editor-panel__title", children: [
      /* @__PURE__ */ jsx("strong", { children: "HUD editor" }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("button", { className: "hud-editor-panel__minimize", title: "Minimize editor", onClick: () => setMinimized(true), children: "\u2014" }),
        /* @__PURE__ */ jsx("button", { onClick: onClose, children: "Done" })
      ] })
    ] }),
    profiles && /* @__PURE__ */ jsx(HudProfileBar, { profiles, variant: "compact" }),
    /* @__PURE__ */ jsxs("div", { className: "hud-editor-tabs", role: "tablist", children: [
      /* @__PURE__ */ jsxs("button", { type: "button", role: "tab", "aria-selected": tab === "elements", className: tab === "elements" ? "active" : "", onClick: () => setTab("elements"), children: [
        "Elements",
        /* @__PURE__ */ jsx("span", { children: Object.values(hud.widgets).filter((item) => item.visible).length })
      ] }),
      /* @__PURE__ */ jsxs("button", { type: "button", role: "tab", "aria-selected": tab === "edit", className: tab === "edit" ? "active" : "", onClick: () => setTab("edit"), children: [
        "Edit",
        /* @__PURE__ */ jsx("span", { className: "hud-editor-tabs__selection", children: selectionLabel })
      ] }),
      pluginsApi && /* @__PURE__ */ jsx("button", { type: "button", role: "tab", "aria-selected": tab === "plugins", className: tab === "plugins" ? "active" : "", onClick: () => setTab("plugins"), children: "Plugins" })
    ] }),
    tab === "plugins" && /* @__PURE__ */ jsx(HudPlugins, { api: pluginsApi }),
    tab === "elements" && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(HudElementPicker, { hud, onToggle, onToggleMany, selectedIds, onEdit }),
      /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "Click a tile to show or hide it. \u270E or clicking it on screen opens its settings." })
    ] }),
    tab === "edit" && !widget && /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "Turn on an element in the Elements tab, then click it on screen to edit it." }),
    tab === "edit" && widget && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h5", { className: "hud-editor-section", children: "Position" }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "X", value: Math.round(widget.x * 10) / 10, min: 0, max: 96, step: 0.1, suffix: "%", onChange: (x) => change({ x }) }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "Y", value: Math.round(widget.y * 10) / 10, min: 0, max: 92, step: 0.1, suffix: "%", onChange: (y) => change({ y }) }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "Size", value: Math.round((widget.scale || 1) * 100), min: 40, max: 300, step: 1, suffix: "%", onChange: (value) => change({ scale: value / 100 }) }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "Layer", value: widget.zIndex ?? 10, min: 1, max: 100, step: 1, onChange: (zIndex) => change({ zIndex }) }),
      /* @__PURE__ */ jsx("h5", { className: "hud-editor-section", children: "Look" }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "Content", value: Math.round((widget.contentOpacity ?? 1) * 100), min: 0, max: 100, step: 1, suffix: "%", onChange: (value) => change({ contentOpacity: value / 100 }) }),
      /* @__PURE__ */ jsxs("label", { className: "hud-editor-checkbox", children: [
        /* @__PURE__ */ jsx("span", { children: "Background" }),
        /* @__PURE__ */ jsx("input", { type: "checkbox", checked: selectedIds.every((id) => hud.widgets[id]?.backgroundEnabled !== false), onChange: (event) => change({ backgroundEnabled: event.target.checked }) })
      ] }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "BG opacity", value: Math.round((widget.backgroundOpacity ?? widget.opacity ?? 0.82) * 100), min: 0, max: 100, step: 1, suffix: "%", onChange: (value) => change({ backgroundOpacity: value / 100 }) }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { children: "Text color" }),
        /* @__PURE__ */ jsx("input", { type: "color", value: widget.textColor, onChange: (e) => change({ textColor: e.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { children: "Background color" }),
        /* @__PURE__ */ jsx("input", { type: "color", value: widget.backgroundColor, onChange: (e) => change({ backgroundColor: e.target.value }) })
      ] }),
      selectedIds.length === 1 && primaryId === "shorts" && /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced", children: [
        /* @__PURE__ */ jsx("legend", { children: "Short videos" }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Site" }),
          /* @__PURE__ */ jsx("select", { value: widget.options?.provider || "tiktok", onChange: (event) => changeOptions({ provider: event.target.value }), children: Object.entries(SHORT_VIDEO_PROVIDERS).map(([id, item]) => /* @__PURE__ */ jsx("option", { value: id, children: item.label }, id)) })
        ] }),
        (widget.options?.provider || "tiktok") === "tiktok" && /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Feed" }),
          /* @__PURE__ */ jsx("select", { value: widget.options?.feed || "foryou", onChange: (event) => changeOptions({ feed: event.target.value }), children: Object.entries(SHORT_VIDEO_PROVIDERS.tiktok.feeds).map(([id, [label]]) => /* @__PURE__ */ jsx("option", { value: id, children: label }, id)) })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Show it" }),
          /* @__PURE__ */ jsxs("select", { value: widget.options?.placement || "overlay", onChange: (event) => changeOptions({ placement: event.target.value }), children: [
            /* @__PURE__ */ jsx("option", { value: "overlay", children: "On the HUD" }),
            /* @__PURE__ */ jsx("option", { value: "split", children: "Split screen" })
          ] })
        ] }),
        widget.options?.placement === "split" ? /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Side" }),
          /* @__PURE__ */ jsxs("select", { value: widget.options?.splitSide || "right", onChange: (event) => changeOptions({ splitSide: event.target.value }), children: [
            /* @__PURE__ */ jsx("option", { value: "right", children: "Right" }),
            /* @__PURE__ */ jsx("option", { value: "left", children: "Left" })
          ] })
        ] }) : /* @__PURE__ */ jsx(RangeNumber, { label: "Width", value: widget.options?.width || 300, min: 200, max: 480, step: 10, suffix: "px", onChange: (width) => changeOptions({ width }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Clean screen (videos only)", checked: widget.options?.cleanScreen !== false, onChange: (cleanScreen) => changeOptions({ cleanScreen }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Keys back to the game", checked: widget.options?.keysToGame !== false, onChange: (keysToGame) => changeOptions({ keysToGame }) }),
        /* @__PURE__ */ jsxs("details", { className: "hud-music-guide", open: true, children: [
          /* @__PURE__ */ jsx("summary", { children: "How it works" }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("b", { children: "Login is required." }),
            ' The first time, a login window opens; it closes by itself once you are in, and the session stays saved in the client. TikTok: fastest with "Use QR code" from the phone app. Reels: Instagram account. Shorts: Google account. Instagram and Google only allow their login in a separate window, so it opens next to the game.'
          ] }),
          /* @__PURE__ */ jsx("p", { children: "The session of your normal browser (Chrome, Edge, Brave\u2026) cannot be reused: those browsers encrypt it so only they can read it." }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("b", { children: "On the HUD" }),
            ": a vertical window you move and resize like any element. ",
            /* @__PURE__ */ jsx("b", { children: "Split screen" }),
            ": a full-height column on one side; the field, HUD and chat shrink to the rest."
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("b", { children: "Clean screen" }),
            ": only the videos. Off, the whole site shows: search, profiles, comments, the For You / Following tabs. The shortcut switches it while you play."
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("b", { children: "Keys back to the game" }),
            ": after a click on the video, the keys you press move your player instead of the site (its search and comment boxes still get them)."
          ] }),
          /* @__PURE__ */ jsx("p", { children: `If TikTok's For You feed fails ("Something went wrong"), it is retried and reloaded; if it still fails, Following opens instead.` }),
          /* @__PURE__ */ jsx("p", { children: "Hiding it with the shortcut pauses the video. Playing video costs some FPS on slower PCs." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hud-media-shortcuts", children: [
          /* @__PURE__ */ jsx("strong", { children: "Shortcuts" }),
          SHORTS_ACTIONS.map(([action, label]) => /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("span", { children: label }),
            /* @__PURE__ */ jsx("kbd", { children: shortcuts[action]?.length ? shortcuts[action].map(formatShortcut).join(" / ") : "\u2014" })
          ] }, action)),
          /* @__PURE__ */ jsx("small", { children: "Change them in Settings \u2192 Input." })
        ] })
      ] }),
      selectedIds.length === 1 && primaryId === "radar" && /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced", children: [
        /* @__PURE__ */ jsx("legend", { children: "Radar" }),
        /* @__PURE__ */ jsx(RangeNumber, { label: "Width", value: widget.options?.size || 220, min: 120, max: 420, step: 10, suffix: "px", onChange: (size) => changeOptions({ size }) }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Refresh" }),
          /* @__PURE__ */ jsxs("select", { value: widget.options?.fps || 30, onChange: (event) => changeOptions({ fps: Number(event.target.value) }), children: [
            /* @__PURE__ */ jsx("option", { value: 15, children: "15 fps (lightest)" }),
            /* @__PURE__ */ jsx("option", { value: 30, children: "30 fps" }),
            /* @__PURE__ */ jsx("option", { value: 60, children: "60 fps (smoothest)" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Show ball", checked: widget.options?.showBall !== false, onChange: (showBall) => changeOptions({ showBall }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Highlight me", checked: widget.options?.highlightMe !== false, onChange: (highlightMe) => changeOptions({ highlightMe }) }),
        /* @__PURE__ */ jsx("p", { children: "Shows the whole pitch of the current map with every player in their team color, you with a white ring, and the ball. Works with any map." })
      ] }),
      selectedIds.length === 1 && primaryId === "keystrokes" && /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced", children: [
        /* @__PURE__ */ jsx("legend", { children: "Keystrokes settings" }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Layout" }),
          /* @__PURE__ */ jsxs("select", { value: widget.options?.layout || "classic", onChange: (event) => changeOptions({ layout: event.target.value }), children: [
            /* @__PURE__ */ jsx("option", { value: "classic", children: "Classic" }),
            /* @__PURE__ */ jsx("option", { value: "horizontal", children: "Horizontal" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Displayed kick key" }),
          /* @__PURE__ */ jsx("select", { value: displayedKickKey, onChange: (event) => changeOptions({ kickKey: event.target.value }), children: kickKeys.map((code) => /* @__PURE__ */ jsx("option", { value: code, children: formatKey(code, code) }, code)) })
        ] }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Show kick", checked: widget.options?.showKick !== false, onChange: (showKick) => changeOptions({ showKick }) }),
        /* @__PURE__ */ jsx(RangeNumber, { label: "Key size", value: widget.options?.keySize || 25, min: 18, max: 44, step: 1, suffix: "px", onChange: (keySize) => changeOptions({ keySize }) }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Pressed color" }),
          /* @__PURE__ */ jsx("input", { type: "color", value: widget.options?.pressedColor || "#8ed2ab", onChange: (event) => changeOptions({ pressedColor: event.target.value }) })
        ] })
      ] }),
      selectedIds.length === 1 && primaryId === "system" && /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced", children: [
        /* @__PURE__ */ jsx("legend", { children: "System settings" }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Layout" }),
          /* @__PURE__ */ jsxs("select", { value: widget.options?.layout || "rows", onChange: (event) => changeOptions({ layout: event.target.value }), children: [
            /* @__PURE__ */ jsx("option", { value: "rows", children: "Rows" }),
            /* @__PURE__ */ jsx("option", { value: "grid", children: "Grid" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Show title", checked: widget.options?.showTitle !== false, onChange: (showTitle) => changeOptions({ showTitle }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Show unavailable", checked: widget.options?.showUnavailable !== false, onChange: (showUnavailable) => changeOptions({ showUnavailable }) }),
        /* @__PURE__ */ jsxs("div", { className: "hud-editor-metrics", children: [
          /* @__PURE__ */ jsx("strong", { children: "Metrics" }),
          Object.entries({ cpu: "CPU", gpu: "GPU", memory: "RAM", processMemory: "App memory", vram: "VRAM", temperature: "Temperature", battery: "Battery" }).map(([id, label]) => /* @__PURE__ */ jsx(OptionToggle, { label, checked: hud.systemMetrics?.[id] === true, onChange: (enabled) => changeSystemMetric(id, enabled) }, id))
        ] })
      ] }),
      selectedIds.length === 1 && primaryId === "music" && /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced hud-editor-music", children: [
        /* @__PURE__ */ jsx("legend", { children: "Music connection" }),
        /* @__PURE__ */ jsx(MusicConnection, { options: widget.options || {}, onChange: changeOptions, onMusicOptionsChange, mediaShortcuts: shortcuts })
      ] }),
      /* @__PURE__ */ jsx("h5", { className: "hud-editor-section", children: "Group" }),
      /* @__PURE__ */ jsxs("div", { className: "hud-editor-panel__actions", children: [
        /* @__PURE__ */ jsx("button", { disabled: selectedIds.length < 2, onClick: group, children: "Group" }),
        /* @__PURE__ */ jsx("button", { onClick: ungroup, children: "Ungroup" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "Shift/Ctrl + click selects several elements. Arrow keys move them (Shift = faster). Drag the corner to resize." })
    ] }),
    tab === "elements" && /* @__PURE__ */ jsx("button", { className: "hud-editor-panel__reset", title: "Reset this profile to the default layout", onClick: () => onChange(hudFromSnapshot(null, hud)), children: "Reset profile" })
  ] });
}
var EMPTY_STATS = { shots: { red: 0, blue: 0 }, streak: { teamId: 0, count: 0 }, goals: [], ballSpeed: 0 };
var EMPTY_PREVIEW = {};
var NO_GUIDES = { x: null, y: null };
var sameGroupBounds = (a, b) => a.length === b.length && a.every((group, index) => {
  const other = b[index];
  return group.groupId === other.groupId && Math.abs(group.left - other.left) < 0.5 && Math.abs(group.top - other.top) < 0.5 && Math.abs(group.width - other.width) < 0.5 && Math.abs(group.height - other.height) < 0.5 && group.backgroundEnabled === other.backgroundEnabled && group.color === other.color && group.opacity === other.opacity && group.zIndex === other.zIndex;
});
function HudOverlay({ hud, onHudChange, editMode, onCloseEditor, roomRef, roomName, latency, handicap: handicap2, extrapolation, keys, geo, matchStats: matchStats2, profiles, mediaShortcuts: storedMediaShortcuts, pluginsApi }) {
  const overlayRef = useRef(null);
  const actionRef = useRef(null);
  const widgetRefs = useRef({});
  const [groupBounds, setGroupBounds] = useState([]);
  const [selectedIds, setSelectedIds] = useState(["keystrokes"]);
  const [editRequest, setEditRequest] = useState(0);
  const [preview, setPreview] = useState(EMPTY_PREVIEW);
  const [guides, setGuides] = useState(NO_GUIDES);
  const active = hud.enabled || editMode;
  const activeWidgetIds = WIDGET_IDS2.filter((id) => hud.widgets[id]?.visible);
  const activeWidgetKey = activeWidgetIds.join("|");
  const store = useHudTelemetry(roomRef, latency, active, active && hud.widgets.system?.visible);
  const hudRef = useRef(hud);
  hudRef.current = hud;
  const selectedRef = useRef(selectedIds);
  selectedRef.current = selectedIds;
  const onHudChangeRef = useRef(onHudChange);
  onHudChangeRef.current = onHudChange;
  const stats = matchStats2 || EMPTY_STATS;
  const updateMusicOptions = useCallback((patch) => {
    const latest2 = hudRef.current;
    const music = latest2.widgets.music;
    if (!music || Object.entries(patch).every(([key, value]) => music.options?.[key] === value)) return;
    onHudChangeRef.current(updateHudWidgets(latest2, ["music"], { options: { ...music.options, ...patch } }));
  }, []);
  const updateShortsOptions = useCallback((patch) => {
    const latest2 = hudRef.current;
    const shorts = latest2.widgets.shorts;
    if (!shorts || Object.entries(patch).every(([key, value]) => shorts.options?.[key] === value)) return;
    onHudChangeRef.current(updateHudWidgets(latest2, ["shorts"], { options: { ...shorts.options, ...patch } }));
  }, []);
  const shortcuts = useMemo(() => mediaShortcuts(storedMediaShortcuts), [storedMediaShortcuts]);
  const context = useMemo(
    () => ({ store, keys, roomName, extrapolation, handicap: handicap2, systemMetrics: hud.systemMetrics, stats, geo, updateMusicOptions, updateShortsOptions, mediaShortcuts: shortcuts, roomRef }),
    [store, keys, roomName, extrapolation, handicap2, hud.systemMetrics, stats, geo, updateMusicOptions, updateShortsOptions, shortcuts, roomRef]
  );
  const toggleWidgets = useCallback((ids, visible) => onHudChangeRef.current(updateHudWidgets(hudRef.current, ids, { visible })), []);
  const toggleWidget = useCallback((id, visible) => toggleWidgets([id], visible), [toggleWidgets]);
  const editWidget = useCallback((id) => {
    setSelectedIds([id]);
    setEditRequest((value) => value + 1);
  }, []);
  useEffect(() => {
    if (!editMode) {
      setPreview(EMPTY_PREVIEW);
      setGuides(NO_GUIDES);
    }
  }, [editMode]);
  useEffect(() => {
    if (!editMode) return;
    setSelectedIds((current) => {
      const stillActive = current.filter((id) => hud.widgets[id]?.visible);
      return stillActive.length ? stillActive : activeWidgetIds.slice(0, 1);
    });
  }, [activeWidgetKey, editMode]);
  const registerElement = useCallback((id, element) => {
    if (element) widgetRefs.current[id] = element;
    else delete widgetRefs.current[id];
  }, []);
  const groupedIdsKey = WIDGET_IDS2.filter((id) => {
    const widget = preview[id] || hud.widgets[id];
    return widget?.visible && widget.groupId;
  }).join("|");
  useLayoutEffect(() => {
    const groupedIds2 = groupedIdsKey ? groupedIdsKey.split("|") : [];
    if (!groupedIds2.length) {
      setGroupBounds((current) => current.length ? [] : current);
      return void 0;
    }
    let frame = 0;
    const measure = () => {
      frame = 0;
      const overlayBounds = overlayRef.current?.getBoundingClientRect();
      if (!overlayBounds) return;
      const currentHud = hudRef.current;
      const groups = {};
      groupedIds2.forEach((id) => {
        const widget = preview[id] || currentHud.widgets[id];
        const element = widgetRefs.current[id];
        if (!widget || !element) return;
        (groups[widget.groupId] ||= []).push({ widget, bounds: element.getBoundingClientRect() });
      });
      const next = Object.entries(groups).filter(([, items]) => items.length > 1).map(([groupId, items]) => {
        const left = Math.min(...items.map((item) => item.bounds.left)) - overlayBounds.left - 4;
        const top = Math.min(...items.map((item) => item.bounds.top)) - overlayBounds.top - 4;
        const right = Math.max(...items.map((item) => item.bounds.right)) - overlayBounds.left + 4;
        const bottom = Math.max(...items.map((item) => item.bounds.bottom)) - overlayBounds.top + 4;
        const backgroundWidget = items.find((item) => item.widget.backgroundEnabled !== false)?.widget || items[0].widget;
        return { groupId, left, top, width: right - left, height: bottom - top, backgroundEnabled: items.some((item) => item.widget.backgroundEnabled !== false), color: backgroundWidget.backgroundColor, opacity: backgroundWidget.backgroundOpacity ?? backgroundWidget.opacity ?? 0.82, zIndex: Math.max(0, Math.min(...items.map((item) => item.widget.zIndex ?? 10)) - 1) };
      });
      setGroupBounds((current) => sameGroupBounds(current, next) ? current : next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    const observer = new ResizeObserver(schedule);
    groupedIds2.forEach((id) => widgetRefs.current[id] && observer.observe(widgetRefs.current[id]));
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [groupedIdsKey, hud.widgets, preview]);
  useEffect(() => {
    if (!editMode) return void 0;
    const moveSelection = (event) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      if (event.target instanceof Element && event.target.closest("input, select, textarea, button, [contenteditable=true]")) return;
      const ids = selectedIds.filter((id) => hud.widgets[id]?.visible);
      if (!ids.length) return;
      event.preventDefault();
      const step = event.shiftKey ? 2 : event.ctrlKey || event.metaKey ? 0.1 : 0.5;
      let dx = event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0;
      let dy = event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0;
      const selectedWidgets = ids.map((id) => hud.widgets[id]);
      dx = Math.max(-Math.min(...selectedWidgets.map((item) => item.x)), Math.min(96 - Math.max(...selectedWidgets.map((item) => item.x)), dx));
      dy = Math.max(-Math.min(...selectedWidgets.map((item) => item.y)), Math.min(92 - Math.max(...selectedWidgets.map((item) => item.y)), dy));
      onHudChange(updateHudWidgets(hud, ids, (item) => ({ x: Math.round((item.x + dx) * 10) / 10, y: Math.round((item.y + dy) * 10) / 10 })));
    };
    window.addEventListener("keydown", moveSelection);
    return () => window.removeEventListener("keydown", moveSelection);
  }, [editMode, hud, onHudChange, selectedIds]);
  const startAction = useCallback((event, id, mode = "move") => {
    const currentHud = hudRef.current;
    if (!overlayRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    const groupId = currentHud.widgets[id]?.groupId;
    const groupIds = groupId ? Object.keys(currentHud.widgets).filter((key) => currentHud.widgets[key].visible && currentHud.widgets[key].groupId === groupId) : null;
    const additive = event.shiftKey || event.ctrlKey || event.metaKey;
    setSelectedIds((current) => additive ? [.../* @__PURE__ */ new Set([...current, ...groupIds || [id]])] : groupIds || [id]);
    setEditRequest((value) => value + 1);
    if (mode === "move") event.currentTarget.focus({ preventScroll: true });
    const ids = groupIds || (selectedRef.current.includes(id) ? selectedRef.current : [id]);
    const initial = Object.fromEntries(ids.map((key) => [key, { ...currentHud.widgets[key] }]));
    actionRef.current = { mode, id, ids, initial, startX: event.clientX, startY: event.clientY, frame: 0 };
    const flush = () => {
      const action = actionRef.current;
      if (!action) return;
      action.frame = 0;
      setPreview(action.latest);
      setGuides((current) => current.x === action.guides.x && current.y === action.guides.y ? current : action.guides);
    };
    const move = (moveEvent) => {
      const action = actionRef.current;
      const bounds = overlayRef.current?.getBoundingClientRect();
      if (!action || !bounds) return;
      if (action.mode === "resize") {
        const delta = (moveEvent.clientX - action.startX) / 140;
        const scale = Math.min(3, Math.max(0.4, action.initial[action.id].scale + delta));
        action.latest = Object.fromEntries(action.ids.map((key) => [key, { ...action.initial[key], scale }]));
        action.guides = NO_GUIDES;
      } else {
        let dx = (moveEvent.clientX - action.startX) / bounds.width * 100;
        let dy = (moveEvent.clientY - action.startY) / bounds.height * 100;
        const x = Math.min(96, Math.max(0, action.initial[action.id].x + dx));
        const y = Math.min(92, Math.max(0, action.initial[action.id].y + dy));
        let guideX = null;
        let guideY = null;
        const latestHud = hudRef.current;
        if (latestHud.snapping !== false) {
          const others = Object.entries(latestHud.widgets).filter(([key, item]) => item.visible && !action.ids.includes(key));
          const xs = [...SNAP_POINTS, ...others.map(([, item]) => item.x)];
          const ys = [...SNAP_POINTS, ...others.map(([, item]) => item.y)];
          const nearX = xs.find((point) => Math.abs(point - x) < 0.8);
          const nearY = ys.find((point) => Math.abs(point - y) < 0.8);
          if (nearX != null) {
            dx += nearX - x;
            guideX = nearX;
          }
          if (nearY != null) {
            dy += nearY - y;
            guideY = nearY;
          }
        }
        action.guides = guideX == null && guideY == null ? NO_GUIDES : { x: guideX, y: guideY };
        action.latest = Object.fromEntries(action.ids.map((key) => [key, { ...action.initial[key], x: Math.min(96, Math.max(0, action.initial[key].x + dx)), y: Math.min(92, Math.max(0, action.initial[key].y + dy)) }]));
      }
      if (!action.frame) action.frame = requestAnimationFrame(flush);
    };
    const end = () => {
      const action = actionRef.current;
      if (action?.frame) cancelAnimationFrame(action.frame);
      if (action?.latest) onHudChangeRef.current(updateHudWidgets(hudRef.current, action.ids, (_, key) => action.latest[key]));
      actionRef.current = null;
      setPreview(EMPTY_PREVIEW);
      setGuides(NO_GUIDES);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end, { once: true });
  }, []);
  if (!active) return null;
  const groupedIds = new Set(groupBounds.map((group) => group.groupId));
  return /* @__PURE__ */ jsxs("div", { ref: overlayRef, className: `hud-overlay${editMode ? " hud-overlay--editing" : ""}`, onPointerDown: editMode ? () => setSelectedIds((current) => [current[0]]) : void 0, children: [
    guides.x != null && /* @__PURE__ */ jsx("i", { className: "hud-snap-guide hud-snap-guide--vertical", style: { left: `${guides.x}%` } }),
    guides.y != null && /* @__PURE__ */ jsx("i", { className: "hud-snap-guide hud-snap-guide--horizontal", style: { top: `${guides.y}%` } }),
    groupBounds.filter((group) => group.backgroundEnabled).map((group) => /* @__PURE__ */ jsx("div", { className: "hud-widget-group-background", style: { left: group.left, top: group.top, width: group.width, height: group.height, backgroundColor: colorWithOpacity(group.color, group.opacity), zIndex: group.zIndex } }, group.groupId)),
    WIDGET_IDS2.map((id) => {
      const widget = preview[id] || hud.widgets[id];
      if (!widget?.visible) return null;
      return /* @__PURE__ */ jsx(
        HudWidgetFrame,
        {
          id,
          widget,
          selected: editMode && selectedIds.includes(id),
          grouped: Boolean(widget.groupId) && groupedIds.has(widget.groupId),
          editMode,
          context,
          onStartAction: startAction,
          registerElement
        },
        id
      );
    }),
    editMode && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("div", { className: "hud-editor-banner", children: "HUD editor \xB7 drag, arrows, multi-select and resize" }),
      /* @__PURE__ */ jsx(HudInspector, { hud, selectedIds, onChange: onHudChange, onToggle: toggleWidget, onToggleMany: toggleWidgets, onEdit: editWidget, editRequest, onClose: onCloseEditor, keys, onMusicOptionsChange: updateMusicOptions, profiles, mediaShortcuts: shortcuts, pluginsApi })
    ] })
  ] });
}
var HudOverlay_default = memo(HudOverlay);

// plugins-src/hud/HudContent.jsx
var TOTAL_WIDGETS = Object.keys(HUD_WIDGET_DEFINITIONS).length;
function HudContent({ player, setPlayerField, onOpenEditor }) {
  const fileInputRef = useRef(null);
  const [importError, setImportError] = useState("");
  const [importNotice, setImportNotice] = useState("");
  const hud = player.hud;
  const profiles = useHudProfiles(player, setPlayerField);
  const setHud = (nextHud) => setPlayerField("hud", nextHud);
  const hudRef = useRef(hud);
  hudRef.current = hud;
  const setHudRef = useRef(setHud);
  setHudRef.current = setHud;
  const toggleMany = useCallback((ids, visible) => setHudRef.current(updateHudWidgets(hudRef.current, ids, { visible })), []);
  const toggleOne = useCallback((id, visible) => toggleMany([id], visible), [toggleMany]);
  const setSystemMetric = useCallback((metric, enabled) => setHudRef.current({ ...hudRef.current, systemMetrics: { ...hudRef.current.systemMetrics, [metric]: enabled } }), []);
  const activeCount = Object.values(hud.widgets).filter((widget) => widget.visible).length;
  const handleExport = () => {
    const json = exportHud(hud);
    const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    const safeName = (profiles.active?.name || "hud").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/^-+|-+$/g, "") || "hud";
    anchor.download = `haxballcito-hud-${safeName}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setImportError("");
    setImportNotice(`"${profiles.active?.name}" exported`);
  };
  const handleImport = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const name = file.name.replace(/\.json$/i, "").replace(/^node-haxball-hud-?/, "") || "Imported";
        profiles.create(name, importHud(reader.result));
        setImportError("");
        setImportNotice("Imported as a new profile");
      } catch {
        setImportNotice("");
        setImportError("Invalid HUD file");
      }
    };
    reader.onerror = () => {
      setImportNotice("");
      setImportError("Could not read HUD file");
    };
    reader.readAsText(file);
  };
  return /* @__PURE__ */ jsxs("div", { className: "section selected hud-settings", children: [
    /* @__PURE__ */ jsxs("div", { className: `hud-settings__hero${hud.enabled ? "" : " hud-settings__hero--off"}`, children: [
      /* @__PURE__ */ jsxs("button", { type: "button", className: "hud-settings__power", "aria-pressed": hud.enabled, onClick: () => setHud({ ...hud, enabled: !hud.enabled }), children: [
        /* @__PURE__ */ jsx(HudSwitch, { on: hud.enabled }),
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsxs("strong", { children: [
            "HUD ",
            hud.enabled ? "on" : "off"
          ] }),
          /* @__PURE__ */ jsxs("small", { children: [
            activeCount,
            " of ",
            TOTAL_WIDGETS,
            " elements shown"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "hud-settings__edit", onClick: onOpenEditor, disabled: !onOpenEditor, title: onOpenEditor ? "Move and style the elements on screen" : "Available from the room list or a game", children: "Edit layout" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hud-settings__options", children: [
      /* @__PURE__ */ jsxs("button", { type: "button", "aria-pressed": hud.showDefaultScoreboard, onClick: () => setHud({ ...hud, showDefaultScoreboard: !hud.showDefaultScoreboard }), children: [
        /* @__PURE__ */ jsx(HudSwitch, { on: hud.showDefaultScoreboard }),
        "Default scoreboard"
      ] }),
      /* @__PURE__ */ jsxs("button", { type: "button", "aria-pressed": hud.snapping !== false, onClick: () => setHud({ ...hud, snapping: hud.snapping === false }), children: [
        /* @__PURE__ */ jsx(HudSwitch, { on: hud.snapping !== false }),
        "Magnetic snapping"
      ] })
    ] }),
    /* @__PURE__ */ jsx(HudProfileBar, { profiles }),
    /* @__PURE__ */ jsx(HudElementPicker, { hud, detailed: true, onToggle: toggleOne, onToggleMany: toggleMany, onSystemMetric: setSystemMetric }),
    /* @__PURE__ */ jsxs("div", { className: "hud-settings__footer", children: [
      /* @__PURE__ */ jsx("button", { type: "button", onClick: handleExport, children: "Export" }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => fileInputRef.current?.click(), children: "Import" }),
      /* @__PURE__ */ jsx("input", { ref: fileInputRef, type: "file", accept: "application/json,.json", onChange: handleImport, hidden: true }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "hud-settings__reset", title: "Reset this profile to the default layout", onClick: () => setHud(hudFromSnapshot(null, hud)), children: "Reset profile" }),
      (importNotice || importError) && /* @__PURE__ */ jsx("span", { className: `hud-settings__status${importError ? " hud-settings__status--error" : ""}`, children: importError || importNotice })
    ] })
  ] });
}

// plugins-src/hud/useMediaShortcuts.js
var REPEATABLE = /* @__PURE__ */ new Set(["volumeUp", "volumeDown"]);
var paused = 0;
function pauseMediaShortcuts() {
  paused++;
  return () => {
    paused = Math.max(0, paused - 1);
  };
}
function useMediaShortcuts(stored) {
  useEffect(() => {
    const mediaSupported = isMediaControlSupported();
    const actions = /* @__PURE__ */ new Map();
    Object.entries(mediaShortcuts(stored)).forEach(([action, list]) => {
      if (mediaSupported || action.startsWith("shorts")) list.forEach((shortcut) => actions.set(shortcut, action));
    });
    if (!actions.size) return void 0;
    const onKeyDown = (event) => {
      if (paused) return;
      const target2 = event.target;
      if (target2 && (target2.tagName === "INPUT" || target2.tagName === "TEXTAREA" || target2.tagName === "SELECT" || target2.isContentEditable)) return;
      const shortcut = shortcutFromEvent(event);
      const action = shortcut && actions.get(shortcut);
      if (!action) return;
      if (action === "search" && !requestMusicSearch()) return;
      if (action.startsWith("shorts")) {
        if (event.repeat || !sendShortVideoCommand(action)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      if (action === "search" || event.repeat && !REPEATABLE.has(action)) return;
      sendMediaCommand(action);
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [stored]);
}

// plugins-src/hud/MediaShortcutsEditor.jsx
function MediaShortcutsEditor({ stored, setPlayerField }) {
  const shortcuts = mediaShortcuts(stored);
  const [recording, setRecording] = useState(null);
  const [conflict, setConflict] = useState("");
  useEffect(() => {
    if (!recording) return void 0;
    const resume = pauseMediaShortcuts();
    const onKeyDown = (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (event.code === "Escape") {
        setRecording(null);
        return;
      }
      const shortcut = shortcutFromEvent(event);
      if (!shortcut) return;
      const owner = SHORTCUT_ACTIONS.find(([action]) => action !== recording && shortcuts[action].includes(shortcut));
      if (owner) {
        setConflict(`${formatShortcut(shortcut)} is already used for "${owner[1]}"`);
        return;
      }
      setConflict("");
      if (!shortcuts[recording].includes(shortcut)) setPlayerField("mediaShortcuts", { ...shortcuts, [recording]: [...shortcuts[recording], shortcut] });
      setRecording(null);
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      resume();
    };
  }, [recording, shortcuts, setPlayerField]);
  const remove = (action, shortcut) => setPlayerField("mediaShortcuts", { ...shortcuts, [action]: shortcuts[action].filter((value) => value !== shortcut) });
  return /* @__PURE__ */ jsxs("div", { className: "media-shortcuts", children: [
    /* @__PURE__ */ jsxs("div", { className: "media-shortcuts__head", children: [
      /* @__PURE__ */ jsx("strong", { children: "Music and short-video controls" }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => {
        setConflict("");
        setPlayerField("mediaShortcuts", { ...DEFAULT_MEDIA_SHORTCUTS });
      }, children: "Reset" })
    ] }),
    isMediaControlSupported() && /* @__PURE__ */ jsx("p", { children: "Control the music shown in the Music HUD while you play, without pausing. They work even when the widget's buttons are hidden. Volume changes only the music app's volume. Search plays inside the HUD with the YouTube Music desktop app Pear Desktop (API Server plugin on); for Spotify it opens the search in the Spotify app. Combine a key with Alt, Ctrl or Shift so it never clashes with your game keys." }),
    recording && /* @__PURE__ */ jsxs("div", { className: "media-shortcuts__recording", children: [
      "Press the new shortcut for \u201C",
      SHORTCUT_ACTIONS.find(([action]) => action === recording)?.[1],
      "\u201D\u2026 (Esc cancels)"
    ] }),
    conflict && /* @__PURE__ */ jsx("div", { className: "media-shortcuts__conflict", children: conflict }),
    isMediaControlSupported() && MEDIA_ACTIONS.map(([action, label]) => /* @__PURE__ */ jsxs("div", { className: "inputrow", children: [
      /* @__PURE__ */ jsx("div", { children: label }),
      shortcuts[action].map((shortcut) => /* @__PURE__ */ jsxs("div", { children: [
        formatShortcut(shortcut),
        /* @__PURE__ */ jsx("i", { onClick: () => remove(action, shortcut), className: "icon-cancel" })
      ] }, shortcut)),
      /* @__PURE__ */ jsx("i", { onClick: () => {
        setConflict("");
        setRecording(action);
      }, className: "icon-plus", title: "Add shortcut" })
    ] }, action)),
    /* @__PURE__ */ jsx("strong", { className: "media-shortcuts__group", children: "Short videos (TikTok / Reels / Shorts)" }),
    /* @__PURE__ */ jsx("p", { children: 'For the "Short videos" HUD element: show or hide it (hiding pauses the video and, in split screen, gives the game the whole window back), change video, pause and mute, without leaving the game.' }),
    SHORTS_ACTIONS.map(([action, label]) => /* @__PURE__ */ jsxs("div", { className: "inputrow", children: [
      /* @__PURE__ */ jsx("div", { children: label }),
      shortcuts[action].map((shortcut) => /* @__PURE__ */ jsxs("div", { children: [
        formatShortcut(shortcut),
        /* @__PURE__ */ jsx("i", { onClick: () => remove(action, shortcut), className: "icon-cancel" })
      ] }, shortcut)),
      /* @__PURE__ */ jsx("i", { onClick: () => {
        setConflict("");
        setRecording(action);
      }, className: "icon-plus", title: "Add shortcut" })
    ] }, action))
  ] });
}

// plugins-src/hud/plugin.jsx
function createStore(initial) {
  let value = initial;
  const listeners3 = /* @__PURE__ */ new Set();
  return {
    get: () => value,
    set(next) {
      value = typeof next === "function" ? next(value) : next;
      listeners3.forEach((listener) => listener());
    },
    subscribe(listener) {
      listeners3.add(listener);
      return () => listeners3.delete(listener);
    }
  };
}
var useStore = (store) => useSyncExternalStore(store.subscribe, store.get, store.get);
var EMPTY_STATS2 = { shots: { red: 0, blue: 0 }, streak: { teamId: 0, count: 0 }, goals: [], ballSpeed: 0 };
var matchStats = createStore(EMPTY_STATS2);
var handicap = createStore(0);
var editor = createStore(false);
function Hud(API) {
  const { AllowFlags, Plugin } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "hud", false, {
    version: "2.0",
    author: "EduMejorado",
    description: `A HUD over the game you lay out yourself: score, timer, keystrokes, ping, FPS, system usage, match stats, radar, weather, music and more.
Set it up in Settings > HUD; edit the layout with the HUD button in a game or /hud.`,
    allowFlags: AllowFlags.CreateRoom | AllowFlags.JoinRoom
  });
  const that = this;
  let lastKicker = null;
  const playerInfo = (id) => {
    const player = that.room?.getPlayer?.(id);
    return { id, name: player?.name || `Player ${id}`, teamId: player?.team?.id };
  };
  this.onGameStart = () => {
    lastKicker = null;
    matchStats.set((current) => ({ ...current, shots: { red: 0, blue: 0 }, goals: [], ballSpeed: 0 }));
  };
  this.onGameEnd = (winningTeamId) => {
    matchStats.set((current) => ({
      ...current,
      streak: current.streak.teamId === winningTeamId ? { teamId: winningTeamId, count: current.streak.count + 1 } : { teamId: winningTeamId, count: 1 }
    }));
  };
  this.onTeamGoal = (teamId) => {
    const scorer = lastKicker;
    matchStats.set((current) => ({
      ...current,
      goals: [...current.goals, {
        id: `${Date.now()}-${current.goals.length}`,
        teamId,
        name: scorer?.name || "Unknown",
        ownGoal: Boolean(scorer?.teamId && scorer.teamId !== teamId)
      }].slice(-8)
    }));
  };
  this.onPlayerBallKick = (playerId) => {
    const room = that.room;
    const kicker = room?.getPlayer?.(playerId);
    const ball = room?.gameState?.physicsState?.discs?.[0];
    const speed = ball?.speed ? Math.hypot(ball.speed.x, ball.speed.y) * 60 : 0;
    lastKicker = playerInfo(playerId);
    let onTarget = false;
    if (ball?.speed && kicker?.team?.id) {
      const projected = { x: ball.pos.x + ball.speed.x * 240, y: ball.pos.y + ball.speed.y * 240 };
      const targetGoal = room.gameState?.stadium?.goals?.find((goal) => goal.team?.id && goal.team.id !== kicker.team.id);
      try {
        onTarget = Boolean(targetGoal?.check?.(ball.pos, projected));
      } catch {
        onTarget = false;
      }
    }
    const side = kicker?.team?.id === 1 ? "red" : "blue";
    matchStats.set((current) => ({
      ...current,
      ballSpeed: speed,
      shots: onTarget ? { ...current.shots, [side]: current.shots[side] + 1 } : current.shots
    }));
  };
  this.onCollisionDiscVsDisc = (discId1, discPlayerId1, discId2, discPlayerId2) => {
    const playerId = discId1 === 0 ? discPlayerId2 : discId2 === 0 ? discPlayerId1 : null;
    if (playerId == null || lastKicker?.id === playerId) return;
    lastKicker = playerInfo(playerId);
  };
  this.onHandicapChange = (value) => handicap.set(Number(value) || 0);
}
var DATA_FIELDS = ["hud", "hudProfiles", "mediaShortcuts"];
function readData(app) {
  const stored = app.data && typeof app.data === "object" ? app.data : null;
  const legacy = stored ? null : app.player ?? {};
  const source = stored ?? legacy;
  let hud;
  try {
    hud = source.hud ? importHud({ hud: source.hud }) : cloneDefaultHud();
  } catch {
    hud = cloneDefaultHud();
  }
  return { hud, hudProfiles: source.hudProfiles ?? null, mediaShortcuts: source.mediaShortcuts ?? null };
}
function createSettings(app) {
  const store = createStore(readData(app));
  const setField = (field, value) => {
    if (!DATA_FIELDS.includes(field)) return;
    store.set((current) => ({ ...current, [field]: value }));
    app.setData(store.get());
  };
  return { store, setField, reload: () => store.set(readData(app)) };
}
function useSettings(settings) {
  return useStore(settings.store);
}
function usePlayer(app, playerStore) {
  return useStore(playerStore) ?? app.player ?? {};
}
function MediaShortcuts({ settings }) {
  const { mediaShortcuts: mediaShortcuts2 } = useSettings(settings);
  useMediaShortcuts(mediaShortcuts2);
  return null;
}
function useRoomName(app) {
  const [name, setName] = useState(() => app.room?.name ?? "");
  useEffect(() => {
    const timer = setInterval(() => setName(app.room?.name ?? ""), 1e3);
    return () => clearInterval(timer);
  }, [app]);
  return name;
}
function GameHud({ app, settings, playerStore, latencyStore }) {
  const data = useSettings(settings);
  const player = usePlayer(app, playerStore);
  const editing = useStore(editor);
  const stats = useStore(matchStats);
  const handicapValue = useStore(handicap);
  const latency = useStore(latencyStore);
  const roomName = useRoomName(app);
  const roomRef = useRef(app.room);
  roomRef.current = app.room;
  const profiles = useHudProfiles(data, settings.setField);
  if (!data.hud.enabled && !editing) return null;
  return /* @__PURE__ */ jsx(
    HudOverlay_default,
    {
      profiles,
      mediaShortcuts: data.mediaShortcuts,
      hud: data.hud,
      onHudChange: (hud) => settings.setField("hud", hud),
      editMode: editing,
      onCloseEditor: () => editor.set(false),
      pluginsApi: app.plugins ?? null,
      roomRef,
      roomName,
      latency,
      handicap: handicapValue,
      extrapolation: player.extrapolation,
      keys: player.keys,
      geo: player.geo,
      matchStats: stats
    }
  );
}
function previewRoom(player) {
  const currentPlayer = {
    id: 1,
    name: player.name || "Player preview",
    avatar: player.avatar,
    avatarNumber: player.avatar || 1,
    ping: null,
    team: { id: 1 },
    disc: { pos: { x: -12, y: 0 } }
  };
  const players = [currentPlayer];
  return {
    currentPlayer,
    players,
    renderer: { fps: () => null, inputLag: () => null, renderTime: () => null },
    stadium: { name: "Map preview" },
    state: {
      teamColors: [
        null,
        { angle: 0, text: 16777215, inner: [15035990, 16777215] },
        { angle: 64, text: 16777215, inner: [5671397, 1916792, 16777215] }
      ]
    },
    gameState: {
      redScore: 2,
      blueScore: 1,
      timeElapsed: 95,
      stadium: { name: "Map preview" },
      players,
      physicsState: { discs: [{ pos: { x: 0, y: 0 }, radius: 10 }] }
    }
  };
}
var PREVIEW_STATS = { shots: { red: 4, blue: 2 }, streak: { teamId: 1, count: 2 }, goals: [], ballSpeed: 720 };
function StandaloneEditor({ app, settings, playerStore }) {
  const data = useSettings(settings);
  const player = usePlayer(app, playerStore);
  const editing = useStore(editor);
  const roomRef = useRef(null);
  roomRef.current = previewRoom(player);
  const profiles = useHudProfiles(data, settings.setField);
  if (!editing) return null;
  return /* @__PURE__ */ jsxs("div", { className: "hud-standalone-editor", children: [
    /* @__PURE__ */ jsx("div", { className: "hud-standalone-editor__field", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx("div", { className: "hud-standalone-editor__note", children: "Preview data \xB7 changes are saved to the active profile" }),
    /* @__PURE__ */ jsx(
      HudOverlay_default,
      {
        profiles,
        mediaShortcuts: data.mediaShortcuts,
        hud: data.hud,
        onHudChange: (hud) => settings.setField("hud", hud),
        editMode: true,
        onCloseEditor: () => editor.set(false),
        pluginsApi: app.plugins ?? null,
        roomRef,
        roomName: "Room name preview",
        latency: null,
        handicap: 0,
        extrapolation: player.extrapolation,
        keys: player.keys,
        geo: player.geo,
        matchStats: PREVIEW_STATS
      }
    )
  ] });
}
function SettingsTab({ app, settings, close }) {
  const data = useSettings(settings);
  const canEdit = app.screen === "game" || app.screen === "roomList";
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      HudContent,
      {
        player: data,
        setPlayerField: settings.setField,
        onOpenEditor: canEdit ? () => {
          close();
          editor.set(true);
        } : null
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "hud-settings hud-settings--shortcuts", children: /* @__PURE__ */ jsx(MediaShortcutsEditor, { stored: data.mediaShortcuts, setPlayerField: settings.setField }) }),
    app.plugins && // Every plugin, also those with no HUD element, with the HUD editor's controls.
    /* @__PURE__ */ jsx("div", { className: "hud-settings hud-settings--plugins hud-editor-panel hud-editor-panel--inline", children: /* @__PURE__ */ jsx(HudPlugins, { api: app.plugins, detailed: true }) })
  ] });
}
var mount = (container, element) => {
  const root = createRoot(container);
  root.render(element);
  return () => setTimeout(() => root.unmount(), 0);
};
Hud.client = function(app) {
  const removeStyle = addStyle("hud", hud_default);
  const settings = createSettings(app);
  const playerStore = createStore(app.player);
  const latencyStore = createStore(null);
  let restoreScoreboard = null;
  let restoreClientHud = null;
  const syncHiding = () => {
    const { hud } = settings.store.get();
    const hideScoreboard = hud.enabled && !hud.showDefaultScoreboard;
    if (hideScoreboard && !restoreScoreboard) restoreScoreboard = app.hideScoreboard();
    if (!hideScoreboard && restoreScoreboard) {
      restoreScoreboard();
      restoreScoreboard = null;
    }
    if (hud.enabled && !restoreClientHud) restoreClientHud = app.hideHud();
    if (!hud.enabled && restoreClientHud) {
      restoreClientHud();
      restoreClientHud = null;
    }
  };
  const unsubscribe = settings.store.subscribe(syncHiding);
  syncHiding();
  app.on("dataChanged", () => {
    playerStore.set(app.player);
    const stored = app.data;
    if (stored && JSON.stringify(stored) !== JSON.stringify(settings.store.get())) settings.reload();
  });
  app.on("ping", ({ ping }) => latencyStore.set(Number.isFinite(ping) ? Math.round(ping) : null));
  app.on("roomJoined", ({ isHost }) => {
    latencyStore.set(isHost ? 0 : null);
    matchStats.set(EMPTY_STATS2);
    handicap.set(0);
  });
  app.on("roomLeft", () => latencyStore.set(null));
  app.on("screenChanged", ({ screen }) => {
    if (screen !== "game" && screen !== "roomList") editor.set(false);
  });
  if (!app.data) app.setData(settings.store.get());
  app.addPanel({ id: "overlay", place: "game", render: (container) => mount(container, /* @__PURE__ */ jsx(GameHud, { app, settings, playerStore, latencyStore })) });
  app.addPanel({ id: "editor", place: "roomList", render: (container) => mount(container, /* @__PURE__ */ jsx(StandaloneEditor, { app, settings, playerStore })) });
  app.addPanel({ id: "shortcuts", place: "app", render: (container) => mount(container, /* @__PURE__ */ jsx(MediaShortcuts, { settings })) });
  app.addSettingsTab({ id: "hud", label: "HUD", render: (container, { close }) => mount(container, /* @__PURE__ */ jsx(SettingsTab, { app, settings, close })) });
  app.addButton({ place: "game", label: "HUD", icon: "popup", title: "Edit HUD layout [/hud]", onClick: () => editor.set(true) });
  app.addButton({ place: "roomList", label: "HUD", icon: "popup", title: "Edit the HUD layout", onClick: () => editor.set(true) });
  app.addChatCommand("hud", () => editor.set(true), { description: "Edit the HUD layout" });
  return () => {
    unsubscribe();
    editor.set(false);
    restoreScoreboard?.();
    restoreClientHud?.();
    removeStyle();
  };
};
var plugin_default = Hud;
module.exports = module.exports.default;
