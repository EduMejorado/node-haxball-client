// A minimal Discord RPC client over Discord's local IPC (a named pipe on Windows, a Unix socket on
// Linux and macOS): the handshake, SET_ACTIVITY and nothing else. It needs only Node's `net`, so the
// plugin runs in any client that gives plugins Node's require (this fork and the official one).
//
// Each message is a header of two little-endian int32 (opcode, length) and a JSON body.

export const OP = { HANDSHAKE: 0, FRAME: 1, CLOSE: 2, PING: 3, PONG: 4 };

// `Buffer` is passed in: plugins run in the page, where only the app's require gives Node's.
export function encode(Buffer, op, data) {
  const body = Buffer.from(JSON.stringify(data), "utf8");
  const header = Buffer.alloc(8);
  header.writeInt32LE(op, 0);
  header.writeInt32LE(body.length, 4);
  return Buffer.concat([header, body]);
}

// Splits a stream into messages; returns the bytes not yet complete.
export function decode(buffer, onMessage) {
  let rest = buffer;
  while (rest.length >= 8) {
    const length = rest.readInt32LE(4);
    if (rest.length < 8 + length) break;
    const op = rest.readInt32LE(0);
    let data = null;
    try { data = JSON.parse(rest.subarray(8, 8 + length).toString("utf8")); } catch { /* ignore a bad frame */ }
    onMessage(op, data);
    rest = rest.subarray(8 + length);
  }
  return rest;
}

// Where Discord listens: discord-ipc-0 to -9 (several Discord installs take the next numbers).
export function ipcPaths(platform = process.platform, env = process.env) {
  const paths = [];
  if (platform === "win32") {
    for (let i = 0; i < 10; i++) paths.push(`\\\\?\\pipe\\discord-ipc-${i}`);
    return paths;
  }
  const base = (env.XDG_RUNTIME_DIR || env.TMPDIR || env.TMP || env.TEMP || "/tmp").replace(/\/+$/, "");
  // The plain install, then Flatpak and Snap, which put the socket in a folder of their own.
  for (const dir of ["", "/app/com.discordapp.Discord", "/snap.discord", "/.flatpak/dev.vencord.Vesktop/xdg-run"]) {
    for (let i = 0; i < 10; i++) paths.push(`${base}${dir}/discord-ipc-${i}`);
  }
  return paths;
}

// The activity as Discord's RPC takes it, from the plugin's flat description.
export function toRpcActivity(activity) {
  if (!activity) return undefined;
  const out = {};
  if (activity.details) out.details = String(activity.details).slice(0, 128);
  if (activity.state) out.state = String(activity.state).slice(0, 128);
  if (activity.startTimestamp) out.timestamps = { start: Math.floor(activity.startTimestamp) };
  const assets = {};
  if (activity.largeImageKey) assets.large_image = activity.largeImageKey;
  if (activity.largeImageText) assets.large_text = String(activity.largeImageText).slice(0, 128);
  if (Object.keys(assets).length) out.assets = assets;
  if (activity.partyId) {
    out.party = { id: activity.partyId };
    // Only with a known maximum: without one Discord would show the room as full.
    if (activity.partySize && activity.partyMax) out.party.size = [activity.partySize, Math.max(activity.partySize, activity.partyMax)];
  }
  if (activity.buttons?.length) out.buttons = activity.buttons.slice(0, 2);
  if (activity.instance !== undefined) out.instance = !!activity.instance;
  return out;
}

const CONNECT_TIMEOUT_MS = 5000;

// Connects to the first Discord that answers the handshake. Resolves to a client with
// setActivity(activity), clearActivity() and destroy(); `onClose` is called once the connection
// ends from Discord's side.
export function connect({ net, Buffer, clientId, onClose = () => {}, paths = ipcPaths(), pid = process.pid }) {
  return new Promise((resolve, reject) => {
    let index = 0;
    let lastError = null;
    const tryNext = () => {
      if (index >= paths.length) {
        reject(lastError ?? new Error("Discord is not running"));
        return;
      }
      const socket = net.createConnection(paths[index++]);
      let settled = false;
      let buffer = Buffer.alloc(0);
      let nonce = 0;
      const waiting = new Map();
      const timer = setTimeout(() => fail(new Error("Discord did not answer")), CONNECT_TIMEOUT_MS);

      const fail = (error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        lastError = error;
        socket.destroy();
        tryNext();
      };

      const client = {
        request(cmd, args) {
          const id = String(++nonce);
          return new Promise((done, failed) => {
            waiting.set(id, { done, failed });
            socket.write(encode(Buffer, OP.FRAME, { cmd, args, nonce: id }));
          });
        },
        setActivity(activity) {
          return client.request("SET_ACTIVITY", { pid, activity: toRpcActivity(activity) });
        },
        clearActivity() {
          return client.request("SET_ACTIVITY", { pid });
        },
        destroy() {
          settled = true;
          closed = true;
          try { socket.end(encode(Buffer, OP.CLOSE, {})); } catch { /* already closed */ }
          socket.destroy();
        },
      };
      let closed = false;

      socket.on("error", (error) => {
        if (!settled) fail(error);
      });
      socket.on("close", () => {
        for (const { failed } of waiting.values()) failed(new Error("Discord closed the connection"));
        waiting.clear();
        if (settled && !closed) {
          closed = true;
          onClose();
        }
        if (!settled) fail(lastError ?? new Error("Discord closed the connection"));
      });
      socket.on("connect", () => socket.write(encode(Buffer, OP.HANDSHAKE, { v: 1, client_id: String(clientId) })));
      socket.on("data", (chunk) => {
        buffer = decode(Buffer.concat([buffer, chunk]), (op, data) => {
          if (op === OP.PING) socket.write(encode(Buffer, OP.PONG, data ?? {}));
          else if (op === OP.CLOSE) {
            if (!settled) fail(new Error(data?.message || "Discord refused the connection"));
            else socket.destroy();
          } else if (op === OP.FRAME) {
            if (!settled && data?.evt === "READY") {
              settled = true;
              clearTimeout(timer);
              resolve(client);
            } else if (!settled && data?.evt === "ERROR") {
              fail(new Error(data?.data?.message || "Discord refused the connection"));
            } else if (data?.nonce && waiting.has(data.nonce)) {
              const { done, failed } = waiting.get(data.nonce);
              waiting.delete(data.nonce);
              if (data.evt === "ERROR") failed(new Error(data?.data?.message || "Discord error"));
              else done(data.data);
            }
          }
        });
      });
    };
    tryNext();
  });
}
