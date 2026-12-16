// autoJoin: built from plugins-src/autoJoin of haxballcito 2.1.0 (npm run build:plugins). Edit the sources, not this file.
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
}, __copyProps = (to, from, except, desc) => {
  if (from && typeof from == "object" || typeof from == "function")
    for (let key of __getOwnPropNames(from))
      !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

// plugins-src/autoJoin/plugin.js
var plugin_exports = {};
__export(plugin_exports, {
  default: () => plugin_default
});
module.exports = __toCommonJS(plugin_exports);

// plugins-src/_shared/compat.js
var LOCAL_EVENTS = ["dataChanged", "instanceChanged"], SCREEN_OF_PLACE = { game: (screen) => screen === "game", roomList: (screen) => screen === "roomList", app: () => !0 };
function readJson(key, fallback) {
  try {
    let value = localStorage.getItem(key);
    return value == null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}
function promptDialog({ title = "", message = "", placeholder = "", inputType = "text", submitText = "OK", cancelText = "Cancel" } = {}) {
  return new Promise((resolve) => {
    let back = document.createElement("div");
    back.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);font:14px 'Segoe UI',system-ui,sans-serif";
    let box = document.createElement("form");
    box.style.cssText = "min-width:300px;max-width:90vw;padding:14px 16px;border-radius:6px;background:#1a2125;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.5)";
    let heading = document.createElement("h3");
    heading.textContent = title, heading.style.cssText = "margin:0 0 6px;font-size:16px";
    let text = document.createElement("p");
    text.textContent = message, text.style.cssText = "margin:0 0 10px;opacity:.85";
    let input = document.createElement("input");
    input.type = inputType === "password" ? "password" : "text", input.placeholder = placeholder, input.style.cssText = "width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #3a4a55;border-radius:4px;background:#11171a;color:#fff";
    let row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;margin-top:12px";
    let cancel = document.createElement("button");
    cancel.type = "button", cancel.textContent = cancelText;
    let ok = document.createElement("button");
    ok.type = "submit", ok.textContent = submitText;
    for (let button of [cancel, ok]) button.style.cssText = "padding:5px 12px;border:0;border-radius:4px;background:#244967;color:#fff;cursor:pointer";
    row.append(cancel, ok), box.append(...title ? [heading] : [], ...message ? [text] : [], input, row), back.append(box);
    let finish = (value) => {
      back.remove(), resolve(value);
    };
    box.addEventListener("submit", (event) => {
      event.preventDefault(), finish(input.value);
    }), cancel.addEventListener("click", () => finish(null)), input.addEventListener("keydown", (event) => {
      event.stopPropagation(), event.key === "Escape" && finish(null);
    }), document.body.append(back), input.focus();
  });
}
async function selectedRoomFromList() {
  let row = document.querySelector("tr.selected");
  if (!row) return null;
  let name = row.querySelector('[data-hook="name"]')?.textContent ?? "", players = row.querySelector('[data-hook="players"]')?.textContent ?? "", flag = (row.querySelector('[data-hook="flag"]')?.className.match(/\bf-(\S+)/) ?? [])[1], rooms = [];
  try {
    rooms = await globalThis.API?.Utils?.getRoomList?.() ?? [];
  } catch {
    return null;
  }
  let same = rooms.filter((room) => room.data?.name === name);
  return same.find((room) => `${room.data.players}/${room.data.maxPlayers}` === players && (!flag || room.data.flag === flag)) ?? same[0] ?? null;
}
var holdNote = null;
function showHold(lines) {
  holdNote || (holdNote = document.createElement("div"), holdNote.style.cssText = "position:fixed;left:50%;bottom:18%;transform:translateX(-50%);z-index:2147482000;padding:8px 14px;border-radius:6px;background:rgba(0,0,0,.7);color:#fff;font:14px 'Segoe UI',system-ui,sans-serif;text-align:center;pointer-events:none;white-space:pre-line", document.body.append(holdNote)), holdNote.textContent = [].concat(lines ?? []).join(`
`);
}
function hideHold() {
  holdNote?.remove(), holdNote = null;
}
function withCompat(app, name) {
  if (!app || (app.version ?? 1) >= 3) return app;
  let listeners = new Map(LOCAL_EVENTS.map((event) => [event, /* @__PURE__ */ new Set()])), cleanups = /* @__PURE__ */ new Set(), dataKey = `haxballcito-plugin:${name}`, panels = /* @__PURE__ */ new Set(), showPanels = () => {
    let screen = app.screen;
    for (let panel of panels) {
      let visible = SCREEN_OF_PLACE[panel.place]?.(screen) ?? !1;
      if (visible && !panel.container) {
        panel.container = document.createElement("div"), panel.container.className = `plugin-panel plugin-panel--${name}`, panel.container.style.cssText = `position:fixed;inset:0;pointer-events:none;z-index:${1e3 + (panel.order ?? 0)}`, document.body.append(panel.container);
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
        panel.container.remove(), panel.container = panel.cleanup = null;
      }
    }
  }, offScreen = null, poly = {
    get instance() {
      return { id: "main", active: !0 };
    },
    get data() {
      return readJson(dataKey, null);
    },
    setData(value) {
      localStorage.setItem(dataKey, JSON.stringify(value ?? null)), listeners.get("dataChanged").forEach((fn) => fn({}));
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
    addSettingsTab: () => () => {
    },
    hideScoreboard() {
      let style = document.createElement("style");
      style.textContent = ".game-state-view .bar-container{visibility:hidden!important}", document.head.append(style);
      let remove = () => {
        style.remove(), cleanups.delete(remove);
      };
      return cleanups.add(remove), remove;
    },
    addPanel({ place, render, order = 0 }) {
      if (typeof render != "function") throw new Error("addPanel: render must be a function");
      let panel = { place, render, order, container: null, cleanup: null };
      panels.add(panel), offScreen ??= app.on("screenChanged", showPanels), showPanels();
      let remove = () => {
        if (panels.delete(panel), panel.container) {
          try {
            panel.cleanup?.();
          } catch {
          }
          panel.container.remove();
        }
        cleanups.delete(remove);
      };
      return cleanups.add(remove), remove;
    },
    addButton(options) {
      let onClick = options?.onClick;
      return typeof onClick != "function" || options.place !== "roomList" ? app.addButton(options) : app.addButton({ ...options, onClick: async () => onClick({ selectedRoom: await selectedRoomFromList() }) });
    },
    on(event, fn) {
      return listeners.has(event) ? (listeners.get(event).add(fn), () => listeners.get(event).delete(fn)) : event === "joinFailed" ? app.on(event, (e) => fn(e.hold ? e : { ...e, hold: showHold })) : event === "screenChanged" || event === "roomJoined" ? app.on(event, (e) => {
        (event === "roomJoined" || e?.screen !== "joining") && hideHold(), fn(e);
      }) : app.on(event, fn);
    },
    // Everything the stand-ins added, removed when the plugin stops (its client part returns this too).
    disposeCompat() {
      [...cleanups].forEach((remove) => remove()), hideHold(), offScreen?.(), offScreen = null;
    }
  };
  return new Proxy(app, {
    get(target, prop) {
      return prop === "on" || prop === "addButton" || prop === "disposeCompat" ? poly[prop] : prop in target ? Reflect.get(target, prop) : prop in poly ? poly[prop] : void 0;
    }
  });
}

// plugins-src/autoJoin/plugin.js
var TEXT = {
  english: { button: "Auto Join", title: "Join the selected room as soon as it has a free spot", select: "Select a room first", password: "Password required", passwordMessage: "This room requires a password:", waiting: "Waiting for an open slot...", retrying: "Retrying in {s} seconds...", gone: "The room is not in the list right now. Retrying in {s} seconds..." },
  spanish: { button: "Auto Join", title: "Entra a la sala seleccionada en cuanto tenga un lugar libre", select: "Primero elige una sala", password: "Contrase\xF1a requerida", passwordMessage: "Esta sala requiere contrase\xF1a:", waiting: "Esperando un cupo...", retrying: "Reintentando en {s} segundos...", gone: "La sala no aparece en la lista ahora. Reintentando en {s} segundos..." },
  portuguese: { button: "Auto Join", title: "Entra na sala selecionada assim que tiver uma vaga", select: "Escolha uma sala primeiro", password: "Senha necess\xE1ria", passwordMessage: "Esta sala requer uma senha:", waiting: "Aguardando uma vaga...", retrying: "Tentando novamente em {s} segundos...", gone: "A sala n\xE3o est\xE1 na lista agora. Tentando novamente em {s} segundos..." },
  turkish: { button: "Otomatik Kat\u0131l", title: "Se\xE7ili odada yer a\xE7\u0131l\u0131nca kat\u0131l", select: "\xD6nce bir oda se\xE7", password: "\u015Eifre gerekli", passwordMessage: "Bu oda \u015Fifre istiyor:", waiting: "Bo\u015F bir yer bekleniyor...", retrying: "{s} saniye i\xE7inde tekrar denenecek...", gone: "Oda \u015Fu an listede yok. {s} saniye i\xE7inde tekrar denenecek..." }
};
function AutoJoin(API) {
  let { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype), Plugin.call(this, "autoJoin", !1, {
    version: "2.0",
    author: "EduMejorado",
    description: 'Joins a full room as soon as a spot opens. Use "Auto Join" in the room list: you stay on the connecting screen while it waits.',
    allowFlags: 0
    // only the client part: nothing runs inside rooms
  }), this.defineVariable({
    name: "retrySeconds",
    description: "Seconds between checks of the room list.",
    type: VariableType.Integer,
    value: 10,
    range: { min: 3, max: 120, step: 1 }
  }), this.defineVariable({
    name: "allRooms",
    description: "Also wait for a spot when a normal join finds the room full.",
    type: VariableType.Boolean,
    value: !1
  });
}
AutoJoin.client = function(app) {
  app = withCompat(app, "autoJoin");
  let text = (key, values = {}) => (TEXT[app.language] ?? TEXT.english)[key].replace(/\{(\w+)\}/g, (_, k) => values[k]), target = null, timer = null, countdown = null, stop = () => {
    clearTimeout(timer), clearInterval(countdown), timer = countdown = null;
  }, wait = (event, firstLine) => {
    stop();
    let seconds = Math.max(3, Number(app.variables.retrySeconds) || 10), until = Date.now() + seconds * 1e3, show = () => {
      let left = Math.max(0, Math.ceil((until - Date.now()) / 1e3));
      event.hold([firstLine, text("retrying", { s: left })]);
    };
    show(), countdown = setInterval(show, 1e3), timer = setTimeout(async () => {
      clearInterval(countdown);
      let room = null;
      try {
        room = (await globalThis.API?.Utils?.getRoomList?.() ?? []).find((r) => r.id === event.roomId) ?? null;
      } catch {
        room = null;
      }
      let players = Number(room?.data?.players ?? 0), max = Number(room?.data?.maxPlayers ?? 0);
      room && max && players < max ? event.retry() : wait(event, room ? text("waiting") : text("gone", { s: seconds }));
    }, seconds * 1e3);
  };
  app.on("joinFailed", (event) => {
    event.reason === "full" && (target?.roomId !== event.roomId && !app.variables.allRooms || wait(event, text("waiting")));
  }), app.on("roomJoined", () => {
    stop(), target = null;
  }), app.on("screenChanged", ({ screen }) => {
    screen !== "joining" && (stop(), screen !== "game" && (target = null));
  });
  let removeButton = null, addButton = () => {
    removeButton?.(), removeButton = app.addButton({
      place: "roomList",
      label: text("button"),
      title: text("title"),
      icon: "right-circled",
      onClick: async ({ selectedRoom }) => {
        if (!selectedRoom) {
          app.toast(text("select"));
          return;
        }
        let password = null;
        selectedRoom.data?.password && (password = await app.prompt({ title: text("password"), message: text("passwordMessage"), inputType: "password", submitText: text("button") }), password === null) || (target = { roomId: selectedRoom.id, password }, app.joinRoom(selectedRoom.id, { password: password || null, roomName: selectedRoom.data?.name }));
      }
    });
  };
  return addButton(), app.on("languageChanged", addButton), () => {
    stop(), app.disposeCompat?.();
  };
};
var plugin_default = AutoJoin;
module.exports = module.exports.default;
