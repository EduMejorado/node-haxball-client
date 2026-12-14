// autoJoin: built from plugins-src/autoJoin of node-haxball-client-fork 2.0.2 (npm run build:plugins). Edit the sources, not this file.
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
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

// plugins-src/autoJoin/plugin.js
var plugin_exports = {};
__export(plugin_exports, {
  default: () => plugin_default
});
module.exports = __toCommonJS(plugin_exports);
var TEXT = {
  english: { button: "Auto Join", title: "Join the selected room as soon as it has a free spot", select: "Select a room first", password: "Password required", passwordMessage: "This room requires a password:", waiting: "Waiting for an open slot...", retrying: "Retrying in {s} seconds...", gone: "The room is not in the list right now. Retrying in {s} seconds..." },
  spanish: { button: "Auto Join", title: "Entra a la sala seleccionada en cuanto tenga un lugar libre", select: "Primero elige una sala", password: "Contrase\xF1a requerida", passwordMessage: "Esta sala requiere contrase\xF1a:", waiting: "Esperando un cupo...", retrying: "Reintentando en {s} segundos...", gone: "La sala no aparece en la lista ahora. Reintentando en {s} segundos..." },
  portuguese: { button: "Auto Join", title: "Entra na sala selecionada assim que tiver uma vaga", select: "Escolha uma sala primeiro", password: "Senha necess\xE1ria", passwordMessage: "Esta sala requer uma senha:", waiting: "Aguardando uma vaga...", retrying: "Tentando novamente em {s} segundos...", gone: "A sala n\xE3o est\xE1 na lista agora. Tentando novamente em {s} segundos..." },
  turkish: { button: "Otomatik Kat\u0131l", title: "Se\xE7ili odada yer a\xE7\u0131l\u0131nca kat\u0131l", select: "\xD6nce bir oda se\xE7", password: "\u015Eifre gerekli", passwordMessage: "Bu oda \u015Fifre istiyor:", waiting: "Bo\u015F bir yer bekleniyor...", retrying: "{s} saniye i\xE7inde tekrar denenecek...", gone: "Oda \u015Fu an listede yok. {s} saniye i\xE7inde tekrar denenecek..." }
};
function AutoJoin(API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "autoJoin", false, {
    version: "2.0",
    author: "EduMejorado",
    description: `Joins a full room as soon as a spot opens. Use "Auto Join" in the room list: you stay on the connecting screen while it waits.`,
    allowFlags: 0
    // only the client part: nothing runs inside rooms
  });
  this.defineVariable({
    name: "retrySeconds",
    description: "Seconds between checks of the room list.",
    type: VariableType.Integer,
    value: 10,
    range: { min: 3, max: 120, step: 1 }
  });
  this.defineVariable({
    name: "allRooms",
    description: "Also wait for a spot when a normal join finds the room full.",
    type: VariableType.Boolean,
    value: false
  });
}
AutoJoin.client = function(app) {
  const text = (key, values = {}) => (TEXT[app.language] ?? TEXT.english)[key].replace(/\{(\w+)\}/g, (_, k) => values[k]);
  let target = null;
  let timer = null;
  let countdown = null;
  const stop = () => {
    clearTimeout(timer);
    clearInterval(countdown);
    timer = countdown = null;
  };
  const wait = (event, firstLine) => {
    stop();
    const seconds = Math.max(3, Number(app.variables.retrySeconds) || 10);
    const until = Date.now() + seconds * 1e3;
    const show = () => {
      const left = Math.max(0, Math.ceil((until - Date.now()) / 1e3));
      event.hold([firstLine, text("retrying", { s: left })]);
    };
    show();
    countdown = setInterval(show, 1e3);
    timer = setTimeout(async () => {
      clearInterval(countdown);
      let room = null;
      try {
        const rooms = await globalThis.API?.Utils?.getRoomList?.() ?? [];
        room = rooms.find((r) => r.id === event.roomId) ?? null;
      } catch {
        room = null;
      }
      const players = Number(room?.data?.players ?? 0);
      const max = Number(room?.data?.maxPlayers ?? 0);
      if (room && max && players < max) event.retry();
      else wait(event, room ? text("waiting") : text("gone", { s: seconds }));
    }, seconds * 1e3);
  };
  app.on("joinFailed", (event) => {
    if (event.reason !== "full") return;
    if (target?.roomId !== event.roomId && !app.variables.allRooms) return;
    wait(event, text("waiting"));
  });
  app.on("roomJoined", () => {
    stop();
    target = null;
  });
  app.on("screenChanged", ({ screen }) => {
    if (screen === "joining") return;
    stop();
    if (screen !== "game") target = null;
  });
  let removeButton = null;
  const addButton = () => {
    removeButton?.();
    removeButton = app.addButton({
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
        if (selectedRoom.data?.password) {
          password = await app.prompt({ title: text("password"), message: text("passwordMessage"), inputType: "password", submitText: text("button") });
          if (password === null) return;
        }
        target = { roomId: selectedRoom.id, password };
        app.joinRoom(selectedRoom.id, { password: password || null, roomName: selectedRoom.data?.name });
      }
    });
  };
  addButton();
  app.on("languageChanged", addButton);
  return stop;
};
var plugin_default = AutoJoin;
module.exports = module.exports.default;
