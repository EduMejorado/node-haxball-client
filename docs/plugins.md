# Plugins

Plugins are `.js` files in the `addons/plugins` folder (Settings → Plugins → Open folder). They are
loaded when the app starts and listed in Settings → Plugins, where they are enabled and configured.
Plugins only exist in the desktop app.

A plugin file can have two parts:

- **The room part** (`module.exports = function (API) { ... }`): a node-haxball plugin, created for
  every room you join or create. It gets the room's events (`onPlayerJoin`, `onPlayerChat`...). See
  the [node-haxball examples](https://github.com/wxyz-abcd/node-haxball/tree/main/examples/plugins).
- **The client part** (`module.exports.client = function (app) { ... }`): runs while the plugin is
  enabled, outside of any room too. It extends the client: room list, joining rooms, buttons, chat
  commands and drawing over the field.

Every plugin file needs the room part, because that is where its name, description and variables
are defined. A plugin that only extends the client leaves it empty.

> Plugins run with full access to your computer. Only add files you trust.

## The plugin catalog

Settings → Plugins → **Explore** lists the plugins published in
[jerryoldson/node-haxball-client-plugins](https://github.com/jerryoldson/node-haxball-client-plugins)
(`src/features/plugins/pluginCatalog.js`). Each plugin there is one file, `plugins/<Name>.js`, and
gets in through a reviewed pull request. On every merge a GitHub Action checks the plugins, writes
`index.json` (name, version, author, description, what the plugin uses and the SHA-256 of its file)
and publishes it with the files on GitHub Pages. The client reads that index, shows **Install** or
**Update** (when the catalog has a newer `metadata.version`), and saves a downloaded plugin only if
its hash is the one in the index. Updating a plugin saved under another file name replaces that file.

**Publish**, on an installed plugin, opens GitHub to propose it as a pull request: a new file with the
code already in it, or, when the code is too long for the link or the plugin is already in the catalog,
the page to create or edit the file with the code copied to paste.

## Example: auto join

Retries joining a room until there is a free spot.

```js
module.exports = function (API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "AutoJoin", false, {
    version: "1.0",
    author: "you",
    description: "Retries joining a full room until there is a free spot.",
  });
  this.defineVariable({
    name: "retryMs",
    description: "Milliseconds between attempts.",
    type: VariableType.Integer,
    value: 3000,
    range: { min: 1000, max: 60000, step: 500 },
  });
};

module.exports.client = function (app) {
  let timer = null;
  const offFailed = app.on("joinFailed", (e) => {
    if (e.reason !== "full") return;
    timer = setTimeout(e.retry, app.variables.retryMs);
  });
  const offJoined = app.on("roomJoined", () => clearTimeout(timer));
  // Runs when the plugin is disabled (or reloaded): stop what app.on/addButton/... did not start.
  return () => {
    clearTimeout(timer);
    offFailed();
    offJoined();
  };
};
```

## Variable types

Variables are defined with `this.defineVariable({ name, description, type, value, range })` and are
edited in Settings → Plugins. Every node-haxball `VariableType` has an editor:

| Type | Editor | Value |
|---|---|---|
| `Void` | "Run" button (only inside a room) | a function |
| `Boolean` | toggle | `true` / `false` |
| `Integer`, `Number` | number field (`range`: `min`, `max`, `step`) | number |
| `String` | text field (`range.max`: max length); with `range.options` (values, or `[value, label]` pairs) a dropdown in Haxballcito *(the official client shows the text field)* | string |
| `Color` | color picker + "none" | integer, `-1` for none |
| `CollisionFlags` | one checkbox per flag | bit mask (`API.CollisionFlags`) |
| `Coordinate` | two number fields | `[x, y]` |
| `Team`, `TeamWithSpec` | dropdown | `1` red, `2` blue (`0` spectators) |
| `BgType` | dropdown | `0` none, `1` grass, `2` hockey |
| `CameraFollow` | dropdown | `0` none, `1` player |
| `KickOffReset` | dropdown | `true` full, `false` partial |
| `Flag` | country dropdown | country code, e.g. `"ar"` |
| `PlayerId` | players of the room (a number outside rooms) | player id |
| `PlayerPositionInGame` | dropdown | `API.PlayerPositionInGame` value |
| `Keys` | press keys to add them, × to remove | array of `KeyboardEvent.code`, e.g. `["F8", "KeyC"]` |
| `File` | file picker (not saved between sessions) | a browser `File` |
| `Progress` | read-only progress bar, set by the plugin | `0`–`100`, or `null` to hide |

In Haxballcito, any variable can have `range.showWhen: { otherVariable: [values] }`: it is shown in Settings → Plugins and in the HUD only while that other variable has one of those values (for example the settings of the style that is chosen). The official client ignores it and shows every variable.

Values are saved and restored, except `Void`, `File` and `Progress`.

```js
this.defineVariable({ name: "hotkey", description: "Keys that do it.", type: VariableType.Keys, value: ["F8"] });
// later: if (this.hotkey.includes(event.code)) ...
```

## The client API (`app`), version 3

This is the stable API: new versions add to it but do not change what is here. `app.version` tells
which version the client has. Everything registered through `app` is removed automatically when the
plugin stops, and an error thrown by a plugin is logged without breaking the client.

### Events: `app.on(event, handler)`

Returns a function that removes the handler.

| Event | Payload | When |
|---|---|---|
| `roomListLoaded` | `{ rooms }` | The room list was loaded or refreshed. |
| `beforeJoin` | `{ roomId }` | A join attempt starts (also on every retry). |
| `joinFailed` | `{ roomId, reason, code, message, retry }` | A join attempt failed. `reason` is `"full"`, `"password"`, `"banned"`, `"kicked"`, `"closed"` or `"other"`; `code` is node-haxball's error code; `retry()` tries again (it does nothing once the player left the join screen). `hold(lines)` keeps the connecting screen up with `lines` (an array of texts) instead of the error, e.g. while waiting to retry; Cancel still leaves it. *(v3)* |
| `roomJoined` | `{ room, isHost }` | The player entered a room: joined, created or the sandbox. |
| `roomLeft` | `{ room }` | The player left that room. |
| `languageChanged` | `{ language }` | The language changed (`"english"`, `"spanish"`, `"portuguese"`, `"turkish"`). |
| `screenChanged` | `{ screen, previous }` | The player went to another screen (see `app.screen`). *(v2)* |
| `ping` | `{ ping, median, max }` | A new ping measure in a room you joined (not as host), in ms. `ping` is negative for a lost packet. *(v2)* |
| `instanceChanged` | `{ id, active }` | This game tab came to the front or went behind (see `app.instance`). *(v3)* |
| `dataChanged` | | The player's settings changed, e.g. another account was picked: read `app.data` and `app.player` again. *(v3)* |
| `avatarChanged` | `{ avatar }` | The player picked another avatar picture or GIF in Settings → Misc, or cleared it (`avatar` is `null`). Read it with `app.getMyAvatar()`. *(v3)* |

Game events (a goal, the game starting or stopping, a stadium change, a pause...) come to the
room part, as `onTeamGoal`, `onGameStart`, `onStadiumChange`... See
[Room events in the client part](#room-events-in-the-client-part).

### Actions

| Action | What it does |
|---|---|
| `app.joinRoom(roomId, { password, roomName })` | Joins a room, as joining from the room list does. `roomName` is shown on the connecting screen. *(roomName: v3)* |
| `app.getRoomList()` | The rooms of the last `roomListLoaded` (`[]` before the list was opened). |
| `app.navigate(screen)` | Opens `"roomList"`, `"createRoom"`, `"sandbox"` or `"nickname"`. |
| `app.notice(text)` | Shows a message in the chat of the current room (nothing outside a room). |
| `app.toast(text, { duration })` | Shows a short message at the top of the screen, on any screen, for `duration` ms (2500 by default; `0` keeps it until hidden). At most 3 are shown. Returns a function that hides it. *(v2)* |
| `app.addHotkey(keys, run, { block, repeat })` | Calls `run(event)` when one of `keys` is pressed, except while typing (chat, text fields) or with Ctrl/Alt/Meta held. `keys` is the name of one of the plugin's variables (`Keys` or `String`, read on every press), a `KeyboardEvent.code` such as `"F8"`, or an array of codes. `block: true` keeps those keys from the game; `repeat: true` also runs while the key is held. Returns a function that removes it. *(v2)* |
| `app.blockKey(keys)` | Keeps `keys` (as in `addHotkey`) from reaching the game, except while typing. E.g. `app.blockKey("KeyP")` so P does not pause. Returns a function that removes it. *(v2)* |
| `app.hideHud()` | Hides the client's FPS, input lag and network HUD (the player's settings are not changed), e.g. to draw your own with `app.stats`. Returns a function that shows it again. *(v2)* |
| `app.addButton({ place, label, title, icon, iconOnly, onClick })` | Adds a button to the room list (`place: "roomList"`) or next to the in-game menu (`place: "game"`). `onClick({ selectedRoom })` gets the room selected in the room list *(v3)*. `icon` is the name of one of the client's icons (Entypo: `cw`, `login`, `link`, `plus`, `cog`, `user`, `users`, `pencil`, `popup`, `right-circled`, `target`, `fast-forward`, `list`... see `src/components/Icon.jsx`) *(v3)*. With `iconOnly: true` the button shows only its icon, and the label stays as its accessible name *(v3)*. Clips' game buttons go right after the volume, then the HUD's, before Rooms and Menu; other plugins' game buttons go before the settings button. Returns a function that removes it. |
| `app.addChatCommand(name, run, { description })` | Adds `/name` to the chat of every room. `run(args, { room })` gets the words after the command. Returns a function that removes it. The client's own commands (`/avatar`, `/extrapolation`...) cannot be replaced. A name another plugin already took stays with that plugin: Haxballcito logs a warning and returns a function that does nothing (the official client throws). |
| `app.addOverlay(draw)` | Calls `draw(frame)` after every rendered game frame, to draw on a transparent canvas over the field. Returns a function that removes it. |
| `app.hideScoreboard()` | Hides the client's scoreboard (score and timer bar), e.g. to draw your own. Returns a function that shows it again. *(v3)* |
| `app.addPanel({ id, place, render, order })` | A layer you fill with the DOM (or React, see `app.ui`): `render(container)` is called when the place is shown and may return a cleanup function. `place`: `"game"` (over the field while in a room), `"roomList"` or `"app"` (every screen). The layer lets clicks through: give `pointer-events: auto` to what takes clicks. Returns a function that removes it. *(v3)* |
| `app.addSettingsTab({ id, label, render })` | A tab in Settings: `render(container, { close })` fills it while it is open and may return a cleanup function; `close()` closes Settings. Returns a function that removes it. *(v3)* |
| `app.setData(value)` | Saves the plugin's own data (any JSON) with the settings of the active account. See `app.data`. *(v3)* |
| `app.prompt({ title, message, placeholder, inputType, submitText })` | Asks for a text as the client does for room passwords (`inputType: "password"` hides it). Resolves to the text, or `null` if cancelled. *(v3)* |
| `app.getNetworkStats()` | Resolves to the WebRTC stats of the current room, `{ transportRtt, packetLoss, choke }` (`null` when unknown), or `null` outside the desktop app. *(v3)* |
| `app.getMyAvatar()` | A promise of the avatar the player picked in Settings → Misc, as a `Blob` (a picture or a GIF; its `type` is the image type), or `null` if there is none. *(v3)* |
| `app.setPlayerAvatar(playerId, source)` | Draws `source` on that player's disc in the current room, the way the player's own avatar is drawn (GIFs animate, the picture is cropped to the disc). `source` is a URL (`https:`, `http:`, `data:image/`, `blob:`), a `Blob` or bytes; `null` removes it. It is removed when that player leaves, when you leave the room and when the plugin stops. Your own disc always shows the avatar picked in Settings, and a player keeps the picture of the first plugin that gave one. *(v3)* |

### Overlay frames

`draw({ ctx, width, height, room, state, toScreen, scale, paused })`:

- `ctx`: a 2D canvas context, already cleared, in CSS pixels.
- `width`, `height`: size of the canvas in CSS pixels.
- `room`: the node-haxball room. `state`: the room state that frame was drawn from (positions
  include extrapolation), e.g. `state.gameState.physicsState.discs[0].pos` is the ball.
- `toScreen(x, y)`: map coordinates to `{ x, y }` canvas pixels, following the camera and zoom.
- `scale`: canvas pixels per map unit (a disc of radius `r` is `r * scale` pixels). *(v2)*
- `paused`: whether the game is paused. *(v2)*

```js
app.addOverlay(({ ctx, state, toScreen }) => {
  const ball = state.gameState?.physicsState.discs[0];
  if (!ball) return;
  const p = toScreen(ball.pos.x, ball.pos.y);
  ctx.strokeStyle = "yellow";
  ctx.beginPath();
  ctx.arc(p.x, p.y, 30, 0, Math.PI * 2);
  ctx.stroke();
});
```

### Values

| Property | Value |
|---|---|
| `app.variables` | The plugin's variables with the values saved in Settings → Plugins (read it when needed: it follows changes). A `File` variable holds the `File` picked in Settings, or its default if none was picked; it lasts only for the session. |
| `app.room` | The room the player is in, or `null`. |
| `app.language` | The current language. |
| `app.screen` | Where the player is: `"nickname"`, `"roomList"`, `"createRoom"`, `"joining"`, `"sandbox"`, `"replay"` or `"game"` (in a room). *(v2)* |
| `app.stats` | `{ fps, inputLag, ping, maxPing }` of the current room, as the HUD shows them (ms; `null` until measured, and outside rooms). *(v2)* |
| `app.gameCanvas` | The canvas the game is drawn on while in a room, or `null`. For plugins that place their own canvas over it: use `app.addOverlay` when a 2D canvas is enough. *(v2)* |
| `app.data` | The plugin's data saved with `app.setData` for the active account, or `null`. *(v3)* |
| `app.player` | A read-only copy of the player's settings (name, avatar, keys, extrapolation, geo...). *(v3)* |
| `app.selectedRoom` | The room selected in the room list (`{ id, data: { name, players, maxPlayers, password... } }`), or `null`. *(v3)* |
| `app.gameAudio` | A `MediaStream` with the game's sounds while in a room (to record it with `app.gameCanvas`), or `null`. *(v3)* |
| `app.instance` | `{ id, active }`: this game tab. Each tab of the app runs its own copy of every plugin; `active` is whether this tab is the one on screen. *(v3)* |
| `app.ui` | The client's `React`, `ReactDOM` (with `createRoot` and `createPortal`), `jsxRuntime`, and `split` (the split-screen column helpers), for panels and tabs drawn with React. A plugin must use these and not a React of its own. *(v3)* |
| `app.plugins` | Every plugin, to show and change them with a plugin's own look (the HUD does: its editor's Plugins tab and Settings → HUD). `list()` gives `[{ name, version, author, description, enabled, client, error, inRoom, variables: [{ name, type, description, range, value, runnable }] }]` (`type` is the name of the `VariableType`, e.g. `"Boolean"`); `setEnabled(name, on)`, `setVariable(name, variable, value)` and `run(name, variable)` (a `Void` variable of the plugin running in the room) do what Settings → Plugins does, saved with the active account; `subscribe(listener)` calls `listener()` after any change (call `list()` again) and returns a function that stops it. *(v3)*
| `app.name` | The plugin's name. |
| `app.version` | The version of this API (`3`). Things marked *(v2)* or *(v3)* need that version or a newer one. Haxballcito's version 3 has both the official client's v3 (avatars) and its own additions (panels, settings tabs, data...). |

### Example: a hotkey and a toast

```js
// In the room part: this.defineVariable({ name: "toggleKeys", type: VariableType.Keys, value: ["F7"], description: "..." });
module.exports.client = function (app) {
  let visible = true;
  app.addHotkey("toggleKeys", () => {
    visible = !visible;
    app.toast(visible ? "Radar on" : "Radar off", { duration: 1200 });
  });
  app.addOverlay(({ ctx }) => {
    if (visible) ctx.fillRect(10, 10, 100, 60);
  });
};
```

## Room events in the client part

Both parts of a plugin are in the same file, which is loaded once, so they can share variables
declared at the top of the file. The room part receives the room's events and passes them on:

```js
let onGoal = null; // set by the client part while it runs

module.exports = function (API) {
  // ...Plugin.call(this, ...) and variables as usual
  this.onTeamGoal = (teamId) => onGoal?.(teamId);
};

module.exports.client = function (app) {
  onGoal = (teamId) => app.toast(teamId === 1 ? "Red scores!" : "Blue scores!");
  return () => { onGoal = null; };
};
```

- The room part is created again for every room (and once without a room, to read its name and
  variables), so set things up in its callbacks or `initialize`, not when it is created.
- Its callbacks only run while the plugin is enabled, the same as the client part.
- The current room is always `app.room`: no need to keep it from the room part.

Want something that is not here? Open an issue describing the plugin you want to write: new events
and actions are added when a plugin needs them.

## The bundled plugins of this fork

`hud`, `clips`, `autoJoin` and `discordPresence` come with the app, disabled until enabled in
**Settings → Plugins**. Their sources are in `plugins-src/<name>/` (React/JSX, several files),
built into one file each in `public/addons/plugins/` by `npm run build:plugins` (also run by
`dist:win` and `dist:linux`). Edit the sources and build; do not edit the built files.

The build (`scripts/build-plugins.mjs`) gives a plugin the client's React (`plugins-src/_shared`),
imports `.css` files as text (add them with `_shared/style.js`), bundles `*.worker.js` imports as
the text of a worker, and leaves Node modules as `require` calls. The entry file exports the room
part with the client part on it:

```js
function MyPlugin(API) { /* room part */ }
MyPlugin.client = (app) => { /* client part */ };
export default MyPlugin;
```

A bundled plugin the player has not edited is updated with the app; an edited one is kept.

### In the official client too

The bundled plugins also run in the official node-haxball-client: copy their files
from `public/addons/plugins/` to its `addons/plugins` folder. Their client part starts with
`app = withCompat(app, name)` (`plugins-src/_shared/compat.js`), which there stands in for what
only Haxballcito has: game tabs (`instance`, one always on screen, and `instanceChanged`), panels (`addPanel`, a layer over the window on its screen), the plugin's
`data` (in localStorage), `player`, `prompt`, `hideScoreboard`, the `selectedRoom` of room list
buttons (read from the highlighted row) and `hold` of `joinFailed`. React comes from the client
when it lends one (`app.ui`), else from a copy bundled in the plugin (`_shared/fallbackUi.js`).
The official 2.0.0 also reports `app.version` 3, so `withCompat` goes by what the app has: in
Haxballcito (`app.instance` is set) it returns the app unchanged. In a plugin of your own, check for
a member (`app.instance`, `typeof app.addPanel`) rather than the version before using Haxballcito's
additions; `app.on` throws on an event the client does not have.

Plugins made for the official client load in Haxballcito as they are: drop the file in the
`addons/plugins` folder. The HUD lists them in its Plugins tab with a default ⚙ mark.
