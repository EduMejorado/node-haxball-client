/* eslint-disable no-undef */
const WebSocket = require("ws");
const path = require("path");
const Updater = require("./updater/updater.js").default || require("./updater/updater.js");
const { Client: DiscordRpcClient } = require("@xhayper/discord-rpc");

const nodeHaxballRoot = `${path.dirname(require.resolve("node-haxball/package.json"))}${path.sep}`;

function loadIsolatedAPI() {
  for (const modulePath of Object.keys(require.cache)) {
    if (modulePath.startsWith(nodeHaxballRoot)) delete require.cache[modulePath];
  }
  return require("node-haxball");
}

const isDev = nw.App.argv.includes("development");
const devPortArg = nw.App.argv.find((arg) => arg.startsWith("--dev-port="));
const devPort = Number(devPortArg?.slice("--dev-port=".length)) || 5173;
const openPath = isDev ? `http://localhost:${devPort}` : "dist/index.html";

function createDiscordPresenceManager() {
  const instances = new Map();
  let activeInstanceId = null;
  let client = null;
  let connectedClientId = null;
  let revision = 0;
  let pending = Promise.resolve();
  let retryTimer = null;

  const scheduleRetry = () => {
    clearTimeout(retryTimer);
    retryTimer = setTimeout(() => refresh(), 15_000);
  };

  const disconnect = async () => {
    const previous = client;
    client = null;
    connectedClientId = null;
    if (!previous) return;
    try {
      await previous.user?.clearActivity();
    } catch {
      // Discord may already be closed.
    }
    try {
      await previous.destroy();
    } catch {
      // The IPC transport may already be gone.
    }
  };

  const applyActivePresence = async (expectedRevision) => {
    const presence = instances.get(activeInstanceId);
    const clientId = `${presence?.clientId || ""}`.trim();
    if (!presence?.enabled || !/^\d{17,20}$/.test(clientId)) {
      await disconnect();
      return;
    }

    if (!client || connectedClientId !== clientId || !client.isConnected) {
      await disconnect();
      const nextClient = new DiscordRpcClient({ clientId });
      client = nextClient;
      connectedClientId = clientId;
      nextClient.on("disconnected", () => {
        if (client !== nextClient) return;
        client = null;
        connectedClientId = null;
        scheduleRetry();
      });
      try {
        await nextClient.login();
      } catch (error) {
        if (client === nextClient) {
          client = null;
          connectedClientId = null;
        }
        console.warn("Discord Rich Presence unavailable:", error?.message || error);
        if (expectedRevision === revision) scheduleRetry();
        return;
      }
    }

    if (expectedRevision !== revision || !client?.user) return;
    try {
      await client.user.setActivity(presence.activity);
    } catch (error) {
      console.warn("Could not update Discord Rich Presence:", error?.message || error);
    }
  };

  const refresh = () => {
    clearTimeout(retryTimer);
    retryTimer = null;
    const expectedRevision = ++revision;
    pending = pending.then(() => applyActivePresence(expectedRevision), () => applyActivePresence(expectedRevision));
  };

  return {
    setActive(instanceId) {
      activeInstanceId = `${instanceId}`;
      refresh();
    },
    update(instanceId, presence) {
      instances.set(`${instanceId}`, presence || {});
      if (`${instanceId}` === activeInstanceId) refresh();
    },
    remove(instanceId) {
      instances.delete(`${instanceId}`);
      if (`${instanceId}` === activeInstanceId) refresh();
    },
    destroy() {
      clearTimeout(retryTimer);
      retryTimer = null;
      instances.clear();
      activeInstanceId = null;
      revision += 1;
      pending = pending.then(disconnect, disconnect);
    },
  };
}

const discordPresence = createDiscordPresenceManager();

const UPDATE_INSTALL_FLAG = "--update-install=";
const updateInstallArg = nw.App.argv.find((a) => a.startsWith(UPDATE_INSTALL_FLAG));

function createTrackedPeerConnection(targetWindow) {
  const NativePeerConnection = targetWindow.RTCPeerConnection;
  const peerConnections = new Set();
  const dataChannels = new Set();
  const previousCounters = new Map();

  const trackChannel = (channel) => {
    dataChannels.add(channel);
    channel.addEventListener("close", () => dataChannels.delete(channel), { once: true });
    return channel;
  };

  const TrackedPeerConnection = new Proxy(NativePeerConnection, {
    construct(Target, args) {
      const connection = new Target(...args);
      peerConnections.add(connection);
      const createDataChannel = connection.createDataChannel.bind(connection);
      connection.createDataChannel = (...channelArgs) => trackChannel(createDataChannel(...channelArgs));
      connection.addEventListener("datachannel", (event) => trackChannel(event.channel));
      connection.addEventListener("connectionstatechange", () => {
        if (["closed", "failed"].includes(connection.connectionState)) peerConnections.delete(connection);
      });
      return connection;
    },
  });

  targetWindow.getHaxNetworkStats = async () => {
    const result = { transportRtt: null, packetLoss: null, choke: null };
    const activeConnections = [...peerConnections].filter((connection) => connection.connectionState !== "closed");
    for (const connection of activeConnections) {
      try {
        const reports = await connection.getStats();
        reports.forEach((report) => {
          if (report.type === "sctp-transport") {
            if (Number.isFinite(report.smoothedRoundTripTime)) result.transportRtt = report.smoothedRoundTripTime * 1000;
            if (Number.isFinite(report.unackData) && Number.isFinite(report.congestionWindow) && report.congestionWindow > 0) {
              result.choke = Math.max(result.choke || 0, Math.min(100, (report.unackData / report.congestionWindow) * 100));
            }
          }
          if (report.type !== "candidate-pair" || report.state !== "succeeded" || (!report.nominated && !report.selected)) return;
          if (Number.isFinite(report.currentRoundTripTime)) result.transportRtt = report.currentRoundTripTime * 1000;
          if (Number.isFinite(report.packetsSent) && Number.isFinite(report.packetsDiscardedOnSend)) {
            const previous = previousCounters.get(report.id);
            const sent = previous ? report.packetsSent - previous.sent : 0;
            const discarded = previous ? report.packetsDiscardedOnSend - previous.discarded : 0;
            if (sent > 0) result.packetLoss = Math.max(0, Math.min(100, (discarded / sent) * 100));
            previousCounters.set(report.id, { sent: report.packetsSent, discarded: report.packetsDiscardedOnSend });
          }
        });
      } catch (error) {
        console.debug("WebRTC stats unavailable", error);
      }
    }
    const bufferedBytes = [...dataChannels]
      .filter((channel) => channel.readyState === "open")
      .reduce((total, channel) => total + (channel.bufferedAmount || 0), 0);
    result.choke = Math.max(result.choke || 0, Math.min(100, (bufferedBytes / 65536) * 100));
    return result;
  };

  return TrackedPeerConnection;
}

if (isDev) {
  const e = document.createElement('script');
  e.src = 'http://localhost:8097';
  document.head.appendChild(e);
}

function createAPIForWindow(targetWindow) {
  // node-haxball keeps callbacks and transport bindings in module-level state.
  // A fresh module instance prevents one game tab from replacing another tab's session.
  const initAPI = loadIsolatedAPI();
  const TrackedPeerConnection = createTrackedPeerConnection(targetWindow);
  const API = initAPI({
    RTCPeerConnection: TrackedPeerConnection,
    RTCIceCandidate: targetWindow.RTCIceCandidate,
    RTCSessionDescription: targetWindow.RTCSessionDescription,
    fetch: targetWindow.fetch.bind(targetWindow),
    WebSocket: WebSocket,
    crypto: targetWindow.crypto,
    setTimeout: targetWindow.setTimeout.bind(targetWindow),
    clearTimeout: targetWindow.clearTimeout.bind(targetWindow),
    setInterval: targetWindow.setInterval.bind(targetWindow),
    clearInterval: targetWindow.clearInterval.bind(targetWindow),
    requestAnimationFrame: targetWindow.requestAnimationFrame.bind(targetWindow),
    cancelAnimationFrame: targetWindow.cancelAnimationFrame.bind(targetWindow),
    performance: targetWindow.performance,
    console: targetWindow.console,
  });
  targetWindow.API = API;
  API.Impl.Core.Team.blue.name = "Blue";
  API.Impl.Core.Team.red.name = "Red";
  API.Impl.Core.Team.spec.name = "Spectators";
  return API;
}

function openMainWindow() {
  nw.Window.open(openPath, {}, function(win) {
    const w = win.window;
    w.createAPIForWindow = createAPIForWindow;
    w.discordPresence = discordPresence;
    win.on("closed", () => discordPresence.destroy());
  });
}

// Notes of every version newer than this one, newest first: someone who skipped versions sees them all.
function releasesSinceInstalled(remoteManifest) {
  const current = nw.App.manifest.version;
  const newer = (version) => {
    const a = String(version).split(".").map(Number), b = String(current).split(".").map(Number);
    for (let i = 0; i < Math.max(a.length, b.length); i++) if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0);
    return false;
  };
  if (Array.isArray(remoteManifest.releases)) {
    return remoteManifest.releases.filter((release) => release && newer(release.version) && Array.isArray(release.notes) && release.notes.length);
  }
  return Array.isArray(remoteManifest.notes) && remoteManifest.notes.length ? [{ version: remoteManifest.version, notes: remoteManifest.notes }] : [];
}

function showUpdatePrompt(remoteManifest) {
  const releases = releasesSinceInstalled(remoteManifest);
  // Rough height: about two lines per note plus a heading per version; the list scrolls past the cap.
  const lines = releases.reduce((sum, release) => sum + 1.5 + release.notes.length * 2, 0);
  nw.Window.open("updater/update-prompt.html", {
    width: 460,
    height: releases.length ? Math.min(560, Math.round(200 + lines * 18)) : 200,
    resizable: true,
    show: true,
    position: 'center'
  }, function (promptWin) {
    promptWin.on('loaded', () => {
      promptWin.window.onAccept = function () {
        showUpdateProgress(remoteManifest);
        promptWin.close();
      };
      promptWin.window.onDecline = function () {
        openMainWindow();
        promptWin.close();
      };
      if (typeof promptWin.window.setReleases === "function") promptWin.window.setReleases(nw.App.manifest.version, remoteManifest.version, releases);
      else promptWin.window.setVersionInfo(nw.App.manifest.version, remoteManifest.version, remoteManifest.notes);
    })
  });
}

function showUpdateProgress(remoteManifest) {
  nw.Window.open("updater/update-progress.html", {
    width: 440,
    height: 170,
    resizable: false,
    frame: true,
    position: 'center'
  }, async function (progressWin) {
    progressWin.on('loaded', async function () {
      const w = progressWin.window;
      let downloading = true;
      try {
        w.setStatus("Downloading update...");
        const filePath = await updater.download(remoteManifest, (percent) => {
          if (downloading) w.setProgress(percent);
        });

        downloading = false;
        w.setStatus("Extracting update...");
        const newExecPath = await new Promise((resolve, reject) => {
          updater.unpack(filePath, (err, execPath) => err ? reject(err) : resolve(execPath), remoteManifest);
        });

        w.setStatus("Installing update...");

        const installTargetPath = updater.getAppPath();
        updater.run(newExecPath, [`--update-install=${installTargetPath}`], {}, (runErr) => {
          if (runErr) {
            w.setError(`Could not launch update: ${runErr.message}`);
            return;
          }
          nw.App.quit();
        });

      } catch (err) {
        w.setError(`Update failed: ${err.message}`);
      }
    })
  });
}

const updater = new Updater(nw.App.manifest);

if (updateInstallArg) {
  const targetPath = updateInstallArg.slice(UPDATE_INSTALL_FLAG.length);

  updater.install(targetPath, (installErr) => {
    if (installErr) {
      console.error("Error installing update:", installErr.message);
      openMainWindow();
      return;
    }

    // The folder (and, from package-win.mjs, the exe) carry the version in their names.
    const installedPath = updater.renameAppDirForVersion(targetPath, nw.App.manifest.version);
    const installedExecPath = updater.getAppExecAt(installedPath);
    updater.run(installedExecPath, [], { cwd: installedPath }, (runErr) => {
      if (runErr) {
        console.error("Could not relaunch installed app:", runErr.message);
        openMainWindow();
        return;
      }
      nw.App.quit();
    });
  });
} else {
  updater.checkNewVersion((err, newerVersionExists, remoteManifest) => {
    if (err) {
      console.error("Error checking for updates:", err.message);
      openMainWindow();
      return;
    }
    if (newerVersionExists) {
      showUpdatePrompt(remoteManifest);
    } else {
      openMainWindow();
    }
  });
}
