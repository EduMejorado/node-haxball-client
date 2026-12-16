// Makes this fork's plugins run in the official node-haxball-client too, where the parts Haxballcito
// adds to the plugin API are missing. The official 2.0.0 also says API 3 (Haxballcito's API grew from
// it), so this goes by what the app has, not by its version: Haxballcito's app has game tabs
// (app.instance) and is returned as is. Members the client has are used; only missing ones are filled.
//
//   app = withCompat(app, "hud");   // first line of a plugin's client part
//
// Stand-ins:
//   instance      one game tab, always on screen
//   data/setData  the plugin's data in localStorage ("haxballcito-plugin:<name>")
//   player        the official client's player settings (localStorage "playerData")
//   addPanel      a layer over the whole window, shown on its screen
//   addSettingsTab  nothing (the official client has no plugin tabs): settings stay in its own UI
//   hideScoreboard  hides the game's score bar with CSS
//   prompt        a small dialog of its own
//   addButton     onClick gets { selectedRoom }, read from the highlighted row of the room list
//   joinFailed    the event gets hold(lines): a note over the connecting screen
//   selectedRoom, gameAudio, plugins: null; getNetworkStats(): null
//   on()          the API 3 events (dataChanged, instanceChanged) are accepted and come from here
//   ui            React of the client if any, else null (plugins drawing with React bring theirs, see react.js)

const LOCAL_EVENTS = ["dataChanged", "instanceChanged"];
const SCREEN_OF_PLACE = { game: (screen) => screen === "game", roomList: (screen) => screen === "roomList", app: () => true };

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value == null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

// A dialog asking for a text: resolves to it, or null when cancelled.
function promptDialog({ title = "", message = "", placeholder = "", inputType = "text", submitText = "OK", cancelText = "Cancel" } = {}) {
  return new Promise((resolve) => {
    const back = document.createElement("div");
    back.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);font:14px 'Segoe UI',system-ui,sans-serif";
    const box = document.createElement("form");
    box.style.cssText = "min-width:300px;max-width:90vw;padding:14px 16px;border-radius:6px;background:#1a2125;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.5)";
    const heading = document.createElement("h3");
    heading.textContent = title;
    heading.style.cssText = "margin:0 0 6px;font-size:16px";
    const text = document.createElement("p");
    text.textContent = message;
    text.style.cssText = "margin:0 0 10px;opacity:.85";
    const input = document.createElement("input");
    input.type = inputType === "password" ? "password" : "text";
    input.placeholder = placeholder;
    input.style.cssText = "width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #3a4a55;border-radius:4px;background:#11171a;color:#fff";
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;margin-top:12px";
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.textContent = cancelText;
    const ok = document.createElement("button");
    ok.type = "submit";
    ok.textContent = submitText;
    for (const button of [cancel, ok]) button.style.cssText = "padding:5px 12px;border:0;border-radius:4px;background:#244967;color:#fff;cursor:pointer";
    row.append(cancel, ok);
    box.append(...(title ? [heading] : []), ...(message ? [text] : []), input, row);
    back.append(box);
    const finish = (value) => {
      back.remove();
      resolve(value);
    };
    box.addEventListener("submit", (event) => {
      event.preventDefault();
      finish(input.value);
    });
    cancel.addEventListener("click", () => finish(null));
    input.addEventListener("keydown", (event) => {
      event.stopPropagation(); // the game must not take these keys
      if (event.key === "Escape") finish(null);
    });
    document.body.append(back);
    input.focus();
  });
}

// The room highlighted in the official room list, matched by its row (name, players, flag) in the
// list of node-haxball: the official client gives plugins no selected room.
async function selectedRoomFromList() {
  const row = document.querySelector("tr.selected");
  if (!row) return null;
  const name = row.querySelector('[data-hook="name"]')?.textContent ?? "";
  const players = row.querySelector('[data-hook="players"]')?.textContent ?? "";
  const flag = (row.querySelector('[data-hook="flag"]')?.className.match(/\bf-(\S+)/) ?? [])[1];
  let rooms = [];
  try {
    rooms = (await globalThis.API?.Utils?.getRoomList?.()) ?? [];
  } catch {
    return null;
  }
  const same = rooms.filter((room) => room.data?.name === name);
  return (
    same.find((room) => `${room.data.players}/${room.data.maxPlayers}` === players && (!flag || room.data.flag === flag)) ??
    same[0] ??
    null
  );
}

// hold(lines) of the joinFailed event: the official connecting screen has no place for plugin text.
let holdNote = null;
function showHold(lines) {
  if (!holdNote) {
    holdNote = document.createElement("div");
    holdNote.style.cssText = "position:fixed;left:50%;bottom:18%;transform:translateX(-50%);z-index:2147482000;padding:8px 14px;border-radius:6px;background:rgba(0,0,0,.7);color:#fff;font:14px 'Segoe UI',system-ui,sans-serif;text-align:center;pointer-events:none;white-space:pre-line";
    document.body.append(holdNote);
  }
  holdNote.textContent = [].concat(lines ?? []).join("\n");
}
function hideHold() {
  holdNote?.remove();
  holdNote = null;
}

export function withCompat(app, name) {
  if (!app || app.instance !== undefined) return app;

  const listeners = new Map(LOCAL_EVENTS.map((event) => [event, new Set()]));
  const cleanups = new Set();
  const dataKey = `haxballcito-plugin:${name}`;
  const panels = new Set(); // { place, render, order, container, cleanup }

  const showPanels = () => {
    const screen = app.screen;
    for (const panel of panels) {
      const visible = SCREEN_OF_PLACE[panel.place]?.(screen) ?? false;
      if (visible && !panel.container) {
        panel.container = document.createElement("div");
        panel.container.className = `plugin-panel plugin-panel--${name}`;
        panel.container.style.cssText = `position:fixed;inset:0;pointer-events:none;z-index:${1000 + (panel.order ?? 0)}`;
        document.body.append(panel.container);
        try {
          panel.cleanup = panel.render(panel.container);
        } catch (error) {
          console.error(`[plugin ${name}] panel failed`, error);
        }
      } else if (!visible && panel.container) {
        try {
          panel.cleanup?.();
        } catch (error) {
          console.error(`[plugin ${name}] panel cleanup failed`, error);
        }
        panel.container.remove();
        panel.container = panel.cleanup = null;
      }
    }
  };
  let offScreen = null;

  const poly = {
    get instance() {
      return { id: "main", active: true };
    },
    get data() {
      return readJson(dataKey, null);
    },
    setData(value) {
      localStorage.setItem(dataKey, JSON.stringify(value ?? null));
      listeners.get("dataChanged").forEach((fn) => fn({}));
    },
    get player() {
      return readJson("playerData", {});
    },
    get selectedRoom() {
      return null;
    },
    get gameAudio() {
      return null;
    },
    get plugins() {
      return null;
    },
    get ui() {
      return globalThis.__nodeHaxballClientUi ?? null;
    },
    getNetworkStats: async () => null,
    prompt: promptDialog,
    addSettingsTab: () => () => {},
    hideScoreboard() {
      const style = document.createElement("style");
      style.textContent = ".game-state-view .bar-container{visibility:hidden!important}";
      document.head.append(style);
      const remove = () => {
        style.remove();
        cleanups.delete(remove);
      };
      cleanups.add(remove);
      return remove;
    },
    addPanel({ place, render, order = 0 }) {
      if (typeof render !== "function") throw new Error("addPanel: render must be a function");
      const panel = { place, render, order, container: null, cleanup: null };
      panels.add(panel);
      offScreen ??= app.on("screenChanged", showPanels);
      showPanels();
      const remove = () => {
        panels.delete(panel);
        if (panel.container) {
          try {
            panel.cleanup?.();
          } catch { /* the plugin's own cleanup */ }
          panel.container.remove();
        }
        cleanups.delete(remove);
      };
      cleanups.add(remove);
      return remove;
    },
    addButton(options) {
      const onClick = options?.onClick;
      if (typeof onClick !== "function" || options.place !== "roomList") return app.addButton(options);
      return app.addButton({ ...options, onClick: async () => onClick({ selectedRoom: await selectedRoomFromList() }) });
    },
    on(event, fn) {
      if (listeners.has(event)) {
        listeners.get(event).add(fn);
        return () => listeners.get(event).delete(fn);
      }
      if (event === "joinFailed") return app.on(event, (e) => fn(e.hold ? e : { ...e, hold: showHold }));
      if (event === "screenChanged" || event === "roomJoined")
        return app.on(event, (e) => {
          if (event === "roomJoined" || e?.screen !== "joining") hideHold();
          fn(e);
        });
      return app.on(event, fn);
    },
    // Everything the stand-ins added, removed when the plugin stops (its client part returns this too).
    disposeCompat() {
      [...cleanups].forEach((remove) => remove());
      hideHold();
      offScreen?.();
      offScreen = null;
    },
  };

  return new Proxy(app, {
    get(target, prop) {
      if (prop === "on" || prop === "addButton" || prop === "disposeCompat") return poly[prop];
      if (prop in target) return Reflect.get(target, prop);
      return prop in poly ? poly[prop] : undefined;
    },
  });
}
