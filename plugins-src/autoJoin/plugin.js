// Auto join: joins a full room as soon as a spot opens.
// "Auto Join" in the room list (or any join while "allRooms" is on) keeps you on the connecting
// screen, checks the room list every few seconds and joins when there is a free spot.

import { withCompat } from "../_shared/compat.js";

const TEXT = {
  english: { button: "Auto Join", title: "Join the selected room as soon as it has a free spot", select: "Select a room first", password: "Password required", passwordMessage: "This room requires a password:", waiting: "Waiting for an open slot...", retrying: "Retrying in {s} seconds...", gone: "The room is not in the list right now. Retrying in {s} seconds..." },
  spanish: { button: "Auto Join", title: "Entra a la sala seleccionada en cuanto tenga un lugar libre", select: "Primero elige una sala", password: "Contraseña requerida", passwordMessage: "Esta sala requiere contraseña:", waiting: "Esperando un cupo...", retrying: "Reintentando en {s} segundos...", gone: "La sala no aparece en la lista ahora. Reintentando en {s} segundos..." },
  portuguese: { button: "Auto Join", title: "Entra na sala selecionada assim que tiver uma vaga", select: "Escolha uma sala primeiro", password: "Senha necessária", passwordMessage: "Esta sala requer uma senha:", waiting: "Aguardando uma vaga...", retrying: "Tentando novamente em {s} segundos...", gone: "A sala não está na lista agora. Tentando novamente em {s} segundos..." },
  turkish: { button: "Otomatik Katıl", title: "Seçili odada yer açılınca katıl", select: "Önce bir oda seç", password: "Şifre gerekli", passwordMessage: "Bu oda şifre istiyor:", waiting: "Boş bir yer bekleniyor...", retrying: "{s} saniye içinde tekrar denenecek...", gone: "Oda şu an listede yok. {s} saniye içinde tekrar denenecek..." },
};

function AutoJoin(API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "autoJoin", false, {
    version: "2.0",
    author: "EduMejorado",
    description: `Joins a full room as soon as a spot opens. Use "Auto Join" in the room list: you stay on the connecting screen while it waits.`,
    allowFlags: 0, // only the client part: nothing runs inside rooms
  });
  this.defineVariable({
    name: "retrySeconds",
    description: "Seconds between checks of the room list.",
    type: VariableType.Integer,
    value: 10,
    range: { min: 3, max: 120, step: 1 },
  });
  this.defineVariable({
    name: "allRooms",
    description: "Also wait for a spot when a normal join finds the room full.",
    type: VariableType.Boolean,
    value: false,
  });
}

AutoJoin.client = function (app) {
  app = withCompat(app, "autoJoin"); // the official client: selected room, prompt, hold
  const text = (key, values = {}) => (TEXT[app.language] ?? TEXT.english)[key].replace(/\{(\w+)\}/g, (_, k) => values[k]);
  let target = null; // { roomId, password } of the "Auto Join" in progress
  let timer = null;
  let countdown = null;

  const stop = () => {
    clearTimeout(timer);
    clearInterval(countdown);
    timer = countdown = null;
  };

  // Shows the countdown on the connecting screen, then checks the list and joins when there is room.
  const wait = (event, firstLine) => {
    stop();
    const seconds = Math.max(3, Number(app.variables.retrySeconds) || 10);
    const until = Date.now() + seconds * 1000;
    const show = () => {
      const left = Math.max(0, Math.ceil((until - Date.now()) / 1000));
      event.hold([firstLine, text("retrying", { s: left })]);
    };
    show();
    countdown = setInterval(show, 1000);
    timer = setTimeout(async () => {
      clearInterval(countdown);
      let room = null;
      try {
        const rooms = (await globalThis.API?.Utils?.getRoomList?.()) ?? [];
        room = rooms.find((r) => r.id === event.roomId) ?? null;
      } catch {
        room = null;
      }
      const players = Number(room?.data?.players ?? 0);
      const max = Number(room?.data?.maxPlayers ?? 0);
      if (room && max && players < max) event.retry();
      else wait(event, room ? text("waiting") : text("gone", { s: seconds }));
    }, seconds * 1000);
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
  // Cancel on the connecting screen (or any other way out of it) ends the wait.
  app.on("screenChanged", ({ screen }) => {
    if (screen === "joining") return;
    stop();
    if (screen !== "game") target = null;
  });

  // The label follows the language: the button is added again when it changes.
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
      },
    });
  };
  addButton();
  app.on("languageChanged", addButton);

  return () => {
    stop();
    app.disposeCompat?.();
  };
};

export default AutoJoin;
