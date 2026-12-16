import { test } from "node:test";
import assert from "node:assert/strict";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { Buffer } from "node:buffer";
import process from "node:process";
import { OP, connect, decode, encode, ipcPaths, toRpcActivity } from "../plugins-src/discordPresence/ipc.js";

const pipePath = (name) => process.platform === "win32"
  ? `\\\\?\\pipe\\hbtest-${name}-${process.pid}-${Math.random().toString(36).slice(2)}`
  : path.join(os.tmpdir(), `hbtest-${name}-${process.pid}-${Math.random().toString(36).slice(2)}`);

// A fake Discord: answers the handshake (or refuses it) and echoes every command back.
function fakeDiscord(file, { refuse = false } = {}) {
  const received = [];
  const sockets = [];
  const server = net.createServer((socket) => {
    sockets.push(socket);
    let buffer = Buffer.alloc(0);
    socket.on("data", (chunk) => {
      buffer = decode(Buffer.concat([buffer, chunk]), (op, data) => {
        received.push({ op, data });
        if (op === OP.HANDSHAKE) {
          if (refuse) socket.end(encode(Buffer, OP.CLOSE, { code: 4000, message: "Invalid Client ID" }));
          else socket.write(encode(Buffer, OP.FRAME, { cmd: "DISPATCH", evt: "READY", data: { v: 1 } }));
        } else if (op === OP.FRAME && data.args.activity?.details !== "no answer") {
          socket.write(encode(Buffer, OP.FRAME, { cmd: data.cmd, nonce: data.nonce, data: data.args.activity ?? null }));
        }
      });
    });
  });
  return new Promise((resolve) => server.listen(file, () => resolve({ server, received, sockets })));
}

test("encode and decode a message, also split in pieces", () => {
  const message = encode(Buffer, OP.FRAME, { cmd: "X", n: 1 });
  const seen = [];
  const rest = decode(Buffer.concat([message, message.subarray(0, 5)]), (op, data) => seen.push([op, data]));
  assert.deepEqual(seen, [[OP.FRAME, { cmd: "X", n: 1 }]]);
  assert.equal(rest.length, 5);
});

test("ipc paths per platform", () => {
  assert.equal(ipcPaths("win32", {})[0], "\\\\?\\pipe\\discord-ipc-0");
  const linux = ipcPaths("linux", { XDG_RUNTIME_DIR: "/run/user/1000/" });
  assert.equal(linux[0], "/run/user/1000/discord-ipc-0");
  assert.ok(linux.includes("/run/user/1000/app/com.discordapp.Discord/discord-ipc-0"));
  assert.equal(ipcPaths("linux", {})[0], "/tmp/discord-ipc-0");
});

test("the plugin's activity in Discord's RPC shape", () => {
  assert.deepEqual(toRpcActivity({
    name: "ignored", details: "Playing a match", state: "Room", startTimestamp: 1000.7,
    largeImageKey: "https://x/y.png", largeImageText: "node haxball client",
    partyId: "haxball-1", partySize: 5, partyMax: 4, buttons: [{ label: "A", url: "https://a" }], instance: true,
  }), {
    details: "Playing a match", state: "Room", timestamps: { start: 1000 },
    assets: { large_image: "https://x/y.png", large_text: "node haxball client" },
    party: { id: "haxball-1", size: [5, 5] }, buttons: [{ label: "A", url: "https://a" }], instance: true,
  });
  assert.equal(toRpcActivity(null), undefined);
  // A room of others whose limit is unknown: no size, so Discord does not show it full.
  assert.deepEqual(toRpcActivity({ partyId: "haxball-2", partySize: 5 }).party, { id: "haxball-2" });
  assert.deepEqual(toRpcActivity({ partyId: "haxball-2", partySize: 5, partyMax: 12 }).party, { id: "haxball-2", size: [5, 12] });
});

test("connects to the first Discord that answers, sets and clears the activity", async () => {
  const file = pipePath("ok");
  const { server, received } = await fakeDiscord(file);
  try {
    const client = await connect({ net, Buffer, clientId: "123456789012345678", paths: [pipePath("missing"), file], pid: 42 });
    assert.deepEqual(received[0], { op: OP.HANDSHAKE, data: { v: 1, client_id: "123456789012345678" } });
    const echoed = await client.setActivity({ details: "In a room", state: "Futsal" });
    assert.deepEqual(echoed, { details: "In a room", state: "Futsal" });
    assert.deepEqual(received[1].data.args, { pid: 42, activity: { details: "In a room", state: "Futsal" } });
    await client.clearActivity();
    assert.deepEqual(received[2].data.args, { pid: 42 });
    client.destroy();
  } finally {
    server.close();
  }
});

test("reports when Discord closes the connection, and when it refuses the client", async () => {
  const file = pipePath("close");
  const { server, sockets } = await fakeDiscord(file);
  try {
    const first = await connect({ net, Buffer, clientId: "1", paths: [file] });
    let closedByUs = false;
    const third = await connect({ net, Buffer, clientId: "1", paths: [file], onClose: () => { closedByUs = true; } });
    first.destroy();
    third.destroy(); // our own close is not reported
    await new Promise((resolve) => setTimeout(resolve, 50));
    assert.equal(closedByUs, false);

    let closed;
    const onClosed = new Promise((resolve) => { closed = resolve; });
    const second = await connect({ net, Buffer, clientId: "1", paths: [file], onClose: () => closed(true) });
    const pending = second.setActivity({ details: "no answer" }).catch((error) => error);
    sockets.at(-1).destroy(); // Discord quits
    assert.equal(await onClosed, true);
    assert.ok((await pending) instanceof Error, "a pending request fails when Discord quits");
  } finally {
    server.close();
  }

  const refused = pipePath("refuse");
  const fake = await fakeDiscord(refused, { refuse: true });
  try {
    await assert.rejects(connect({ net, Buffer, clientId: "1", paths: [refused] }), /Invalid Client ID/);
  } finally {
    fake.server.close();
  }
  await assert.rejects(connect({ net, Buffer, clientId: "1", paths: [pipePath("none")] }));
});
