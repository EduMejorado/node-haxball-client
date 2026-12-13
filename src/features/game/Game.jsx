import React, { useEffect, useRef, useState, useMemo } from "react";
import defaultRenderer from './renderer.js';
import grass from '../../assets/images/grass.png';
import concrete from '../../assets/images/concrete.png';
import concrete2 from '../../assets/images/concrete2.png';
import typing from '../../assets/images/typing.png';
import { loadImage } from "../../utils/loadImage.js";
import setGameInputs from "./gameInput.js";
import { usePlayerData } from '../../hooks/usePlayerData.jsx';
import { useHudProfiles } from "./hud/hudProfiles.js";
import useMediaShortcuts from "./hud/useMediaShortcuts.js";
import RoomsPanel from "../rooms/RoomsPanel.jsx";
import LeaveRoomPopup from "./components/popups/LeaveRoomPopup.jsx";
import RoomLinkPopup from "./components/popups/RoomLinkPopup.jsx";
import StadiumPickPopup from "./components/popups/StadiumPickPopup.jsx";
import SettingsPopup from '../../components/SettingsPopup.jsx'
import { downloadFile } from "../../utils/downloadFile.js";
import ChatBox from './components/ChatBox.jsx';
import RoomHeader from './components/RoomHeader.jsx';
import GameCanvas from './components/GameCanvas.jsx';
import GameStateGUI from './components/GameStateGUI.jsx';
import chatSnd from "../../assets/sounds/chat.ogg"
import crowdSnd from "../../assets/sounds/crowd.ogg"
import goalSnd from "../../assets/sounds/goal.ogg"
import highlightSnd from "../../assets/sounds/highlight.wav"
import joinSnd from "../../assets/sounds/join.ogg"
import kickSnd from "../../assets/sounds/kick.ogg"
import leaveSnd from "../../assets/sounds/leave.ogg"
import Popup from '../../components/Popup.jsx'
import { useCallback } from "react";
import SoundButton from "./components/SoundButton.jsx";
import HudOverlay from "./hud/HudOverlay.jsx";
import useInstantReplay from "./useInstantReplay.js";
import { publishDiscordGamePresence } from "../discord/useDiscordPresence.js";

function Sound(volume) {
  this.audio = new (window.AudioContext || window.webkitAudioContext)();
  this.gain = this.audio.createGain();
  this.gain.gain.value = volume;
  this.gain.connect(this.audio.destination);
  this.recordingDestination = this.audio.createMediaStreamDestination();
  this.gain.connect(this.recordingDestination);
  this.loadSound = (path) => {
    return fetch(path).then(res => {
      if (!res.ok) throw new Error("failed load");
      return res.arrayBuffer();
    }).then(buf => new Promise((resolve, reject) =>
      this.audio.decodeAudioData(buf, resolve, reject)
    ));
  };
  this.playSound = (sound) => {
    if (!sound) return;
    const src = this.audio.createBufferSource();
    src.buffer = sound;
    src.connect(this.gain);
    src.start();
  };
}

export default function Game({ roomRef, usingCustomAPI, initialChatRowsRef }) {
  const API = useMemo(()=>(usingCustomAPI || window.API), [usingCustomAPI]);
  const { player, setPlayerField } = usePlayerData();
  const hudProfiles = useHudProfiles(player, setPlayerField);
  useMediaShortcuts(player.mediaShortcuts);
  const [roomName, setRoomName] = useState(null);
  const [stadiumName, setStadiumName] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showRoomView, setShowRoomView] = useState(false);
  const [roomsOpen, setRoomsOpen] = useState(false);
  const toggleRooms = useCallback(() => setRoomsOpen((open) => !open), []);
  const chatBoxRef = useRef(null);
  const [players, setPlayers] = useState([]);
  const [maxPlayerCount, setMaxPlayerCount] = useState(0);
  const [teamsLocked, setTeamsLocked] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);
  const [popup, setPopup] = useState(null);
  const [timeLimit, setTimeLimit] = useState(0);
  const [scoreLimit, setScoreLimit] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [latency, setLatency] = useState(null);
  const latencyRef = useRef(null);
  const [handicap, setHandicap] = useState(0);
  const [hudEditing, setHudEditing] = useState(false);
  const [matchStats, setMatchStats] = useState({ shots: { red: 0, blue: 0 }, streak: { teamId: 0, count: 0 }, goals: [], ballSpeed: 0 });
  const lastKickerRef = useRef(null);
  const canvasRef = useRef(null);
  const chatInput = useRef(null);
  const soundInstanceRef = useRef(null);
  const soundRef = useRef(null);
  const [uiVisible, setUiVisible] = useState(true);
  const uiVisibleRef = useRef(true);
  const [rendererObj, setRendererObj] = useState(null);
  const timerRef = useRef(null);
  const keysHandlerRef = useRef(null);
  const playerRef = useRef(player);
  useEffect(() => {
    playerRef.current = player;
  });
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === "node-haxball:open-hud-editor") setHudEditing(true);
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const showUI = useCallback(() => {
    if (!uiVisibleRef.current) {
      uiVisibleRef.current = true;
      setUiVisible(true);
    }
  }, []);

  const hideUI = useCallback(() => {
    if (uiVisibleRef.current) {
      uiVisibleRef.current = false;
      setUiVisible(false);
    }
  }, []);

  const requestLock = () => {
    if (!player.chat.alwaysHide) return;
    const canvas = canvasRef.current;
    canvas.requestPointerLock();
  };

  const handleActivity = useCallback(() => {
    if (document.activeElement === chatInput.current) return;

    clearTimeout(timerRef.current);

    showUI();

    if (
      player.chat.alwaysHide &&
      !showRoomView &&
      document.pointerLockElement !== canvasRef.current
    ) {
      requestLock();
    }

    timerRef.current = setTimeout(() => {
      if (document.activeElement === chatInput.current) return;

      hideUI();
    }, 3000);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [player.chat.alwaysHide, showRoomView, showUI, hideUI]);

  const getPlayerField = useCallback((field) => {
    return playerRef.current[field];
  }, []);

  const updateLatency = useCallback((value) => {
    if (!Number.isFinite(value)) return;
    const roundedValue = Math.max(0, Math.round(value));
    latencyRef.current = roundedValue;
    setLatency(roundedValue);
  }, []);

  const chatApi = useMemo(()=>({
    receiveChatMessage: (nick, msg) => {
      chatBoxRef.current?.addRow({ type: 0, content: nick + ": " + msg });
      handleActivity();
    },
    receiveAnnouncement: (msg, color, style) => {
      chatBoxRef.current?.addRow({ type: 1, content: msg, color, font: style });
      handleActivity();
    },
    receiveNotice: (msg) => {
      chatBoxRef.current?.addRow({ type: 0, content: msg, className: "notice" });
      handleActivity();
    },
    focusOnChat: () => {
      if (document.activeElement === chatInput.current) canvasRef.current.focus();
      else chatInput.current.focus();
      handleActivity();
    },
    blurChat: () => chatInput.current.blur(),
  }), [handleActivity]);

  const analyzeChatCommand = useCallback((msg) => {
    if (!msg || msg.charAt(0) !== "/") return false;
    const room = roomRef.current;
    const tokens = msg.substring(1).split(" ");
    var { parseHexInt } = API.Utils;
    switch (tokens[0]) {
      case "avatar":
        if (tokens[1]) {
          room.setAvatar(tokens[1]);
          setPlayerField('avatar', tokens[1]);
          chatApi.receiveNotice("Avatar set");
        }
        break;
      case "clear_avatar":
        room.setAvatar(null);
        setPlayerField('avatar', null);
        chatApi.receiveNotice("Avatar cleared");
        break;
      case "checksum":
        var cs = room.stadium.calculateChecksum();
        if (!cs)
          chatApi.receiveNotice('Current stadium is original: "' + room.stadium.name + '"')
        else
          chatApi.receiveNotice('Stadium: "' + room.stadium.name + '" (checksum: ' + cs + ")")
        break;
      case "clear_bans":
        if (room.isHost) {
          room.clearBans(null);
          chatApi.receiveNotice("All bans have been cleared");
        }
        else
          chatApi.receiveNotice("Only the host can clear bans");
        break;
      case "set_password":
        if (tokens.length == 2) {
          if (room.isHost) {
            room.setProperties({ password: tokens[1] });
            chatApi.receiveNotice("Password set");
          }
          else
            chatApi.receiveNotice("Only the host can change the password");
        }
        break;
      case "clear_password":
        if (room.isHost) {
          room.setProperties({ password: null });
          chatApi.receiveNotice("Password cleared");
        }
        else
          chatApi.receiveNotice("Only the host can change the password");
        break;
      case "colors":
        try {
          var teamId = (tokens[1] == "blue") ? 2 : 1;
          var angle = tokens[2];
          if (angle == "clear") {
            angle = 0;
            msg = [];
          }
          else
            msg.splice(0, 3);
          room.setTeamColors(teamId, angle, ...msg.map(c => parseHexInt("0x" + c)));
        } catch (g) {
          chatApi.receiveNotice(msg.toString());
        }
        break;
      case "extrapolation":
        if (tokens.length == 2) {
          const value = parseHexInt(tokens[1]);
          if (value != null) { // && -200 <= msg && 200 >= msg
            room.renderer.extrapolation = value;
            chatApi.receiveNotice("Extrapolation set to " + value + " msec");
            setPlayerField("extrapolation", value);
          }
          else
            chatApi.receiveNotice("Extrapolation must be a value between -200 and 200 milliseconds");
        }
        else
          chatApi.receiveNotice("Extrapolation requires a value in milliseconds.");
        break;
      case "handicap":
        if (tokens.length == 2) {
          const value = parseHexInt(tokens[1]);
          if (value != null) { // && 0 <= msg && 300 >= msg
            room.setHandicap(value);
            setHandicap(value);
            chatApi.receiveNotice("Ping handicap set to " + value + " msec");
          }
          else
            chatApi.receiveNotice("Ping handicap must be a value between 0 and 300 milliseconds");
        }
        else
          chatApi.receiveNotice("Ping handicap requires a value in milliseconds.");
        break;
      case "ping": {
        const currentLatency = latencyRef.current;
        chatApi.receiveNotice(
          currentLatency == null
            ? "Latency to host is not available yet"
            : `Latency to host: ${currentLatency} ms`
        );
        break;
      }
      case "hud":
        setHudEditing(true);
        break;
      case "kick_ratelimit":
        if (tokens.length < 4)
          chatApi.receiveNotice("Usage: /kick_ratelimit <min> <rate> <burst>");
        else {
          var d = parseHexInt(tokens[1]), e = parseHexInt(tokens[2]);
          const value = parseHexInt(tokens[3]);
          if (d == null || e == null || value == null)
            chatApi.receiveNotice("Invalid arguments");
          else
            room.setKickRateLimit(d, e, msg);
        }
        break;
      case "recaptcha":
        if (!room.isHost)
          chatApi.receiveNotice("Only the host can set recaptcha mode");
        else
          try {
            if (tokens.length == 2) {
              switch (tokens[1]) {
                case "off":
                  e = false;
                  break;
                case "on":
                  e = true;
                  break;
                default:
                  throw null;
              }
              room.setRecaptcha(e);
              chatApi.receiveNotice("Room join Recaptcha " + (e ? "enabled" : "disabled"));
            }
            else
              throw null;
          } catch (g) {
            chatApi.receiveNotice("Usage: /recaptcha <on|off>");
          }
        break;
      case "store":
        var f = room.stadium;
        if (!f.isCustom) {
          chatApi.receiveNotice("Can't store default stadium.");
        } else {
          const request = window.indexedDB.open("stadiums", 1);
          request.onupgradeneeded = function (event) {
            const db = event.target.result;
            if (!db.objectStoreNames.contains("stadiums")) {
              db.createObjectStore("stadiums", { autoIncrement: true });
            }
          };
          request.onsuccess = function (event) {
            const db = event.target.result;
            const transaction = db.transaction(["stadiums"], "readwrite");
            const objectStore = transaction.objectStore("stadiums");
            const addRequest = objectStore.add(API.Utils.exportStadium(f), );
            addRequest.onsuccess = function (event) {
              chatApi.receiveNotice("Stadium stored successfully.");
            };
          };
          request.onerror = function (event) {
            chatApi.receiveNotice("Error occurred while storing stadium.");
          };
          //chatApi.receiveNotice("Not implemented to keep the web examples simple.");
        }
        break;
      default:
        chatApi.receiveNotice(`Unknown command: ${tokens[0]}`);
    }
    return true;
  }, [API.Utils, chatApi, roomRef, setPlayerField]);

  const onChatSubmit = useCallback((value) => {
    if (value.length > 0 && !analyzeChatCommand(value)) {
      roomRef.current?.sendChat(value);
    }
  }, [analyzeChatCommand, roomRef]);

  const make2Digits = useCallback((a) => {
    let s = String(a || "");
    while (s.length < 2) s = "0" + s;
    return s;
  }, []);

  const handleRec = useCallback(() => {
    if (!roomRef.current) return;
    if (roomRef.current.isRecording()) {
      const data = roomRef.current.stopRecording();
      const date = new Date();
      const fileName = `HBReplay-${date.getFullYear()}-${make2Digits(date.getMonth() + 1)}-${make2Digits(date.getDate())}-${make2Digits(date.getHours())}h${make2Digits(date.getMinutes())}m.hbr2`;
      downloadFile(fileName, "octet/stream", data);
      setIsRecording(false);
    } else {
      roomRef.current.startRecording();
      setIsRecording(true);
    }
  }, [make2Digits, roomRef]);

  const handleLeave = useCallback(() => setPopup({
    component: LeaveRoomPopup, 
    props: {
      room: roomRef.current,
      showPopup: setPopup
    }
  }), [roomRef]);
  const handleLink = useCallback(() => setPopup({
    component: RoomLinkPopup,
    props: {
      link:roomRef.current?.link,
      showPopup: setPopup
    }
  }), [roomRef]);
  const handleStadiumPick = useCallback(() => setPopup({
    component: StadiumPickPopup,
    props: {
      room:roomRef.current,
      showPopup:setPopup
    }
  }), [roomRef]);
  const handleSettings = useCallback(()=>setPopup({
    component: SettingsPopup,
    props: {
      roomRef: roomRef?.current,
      onOpenHudEditor: () => {
        setPopup(null);
        setHudEditing(true);
      }
    }

  }), [roomRef]);

  const handleMenu = useCallback(() => setShowRoomView(prev => !prev), []);
  
  useEffect(() => {
    const room = roomRef?.current;
    const canvas = canvasRef.current;
    if (!room || !canvas) {
      return
    };
    let cancelled = false;
    canvas.focus();
    setGameStarted(!!room.gameState);
    setPlayers([...room.players]);
    setMaxPlayerCount(Number(room.maxPlayerCount) || 0);
    setRoomName(room.name);
    setStadiumName(room.stadium?.name || "");
    setTimeLimit(room.timeLimit);
    setScoreLimit(room.scoreLimit);
    setTeamsLocked(room.state?.teamsLocked ?? true);
    setIsAdmin(room.currentPlayer.isAdmin);
    updateLatency(room.isHost ? 0 : room.currentPlayer?.ping);
    if (!room.gameState) setShowRoomView(true);
    chatApi.receiveNotice("Controls:");
    chatApi.receiveNotice("Move: WASD or Arrows");
    chatApi.receiveNotice("Kick: X, Space, Ctrl, Right Shift");
    chatApi.receiveNotice("View: Numbers 1 to 7");
    chatApi.receiveNotice(`Extrapolation set to ${player.extrapolation ?? 0} msec`);
    const initialChatRows = initialChatRowsRef?.current?.splice(0) || [];
    initialChatRows.forEach((row) => {
      if (row.type === "chat") {
        chatApi.receiveChatMessage(row.playerName, row.message);
      } else if (row.type === "announcement") {
        chatApi.receiveAnnouncement(row.message, row.color, row.style);
      }
    });
    const s = new Sound(player.sound.gain);
    soundInstanceRef.current = s;
    soundRef.current = s;
    Promise.all([chatSnd, crowdSnd, goalSnd, highlightSnd, joinSnd, kickSnd, leaveSnd].map(url => s.loadSound(url)))
      .then(([chatB, crowdB, goalB, hiB, joinB, kickB, leaveB]) => {
        s.chat = chatB; s.crowd = crowdB; s.goal = goalB; s.highlight = hiB; s.join = joinB; s.kick = kickB; s.leave = leaveB;
      }).catch(err => { console.warn("sound load", err); });
    let defaultRendererObj;
    const initRenderer = async () => {
      try {
        const imgs = await Promise.all([grass, concrete, concrete2, typing].map(loadImage));
        if (cancelled) return;
        var counter = 0;
        defaultRendererObj = new defaultRenderer(API, {
          canvas,
          paintGame: true,
          images: { grass: imgs[0], concrete: imgs[1], concrete2: imgs[2], typing: imgs[3] },
          onRequestAnimationFrame: () => {}
        });
        if (cancelled) {
          defaultRendererObj.finalize();
          return;
        }
        setRendererObj(defaultRendererObj);
        const rendererOptions = ["webGPU", "discLineWidth", "generalLineWidth", "resolutionScale", "showTeamColors", "showAvatars", "showChatIndicators", "showFPS", "showInputLag", "showNetGraph", "targetFPS", "backgroundFPS", "displayMode", "resolution", "playerAvatarTexturePath"]
        for (let i = 0; i < rendererOptions.length; i++) {
            defaultRendererObj[rendererOptions[i]] = player.renderer[rendererOptions[i]];
        }
        defaultRendererObj.showFPS = false;
        defaultRendererObj.showInputLag = false;
        defaultRendererObj.setZoom(
          canvas.width / 2,
          canvas.height / 2,
          player.renderer["zoomCoeff"]
        );
        room.setRenderer(defaultRendererObj);
        room.renderer.extrapolation = player.extrapolation;
        if (player.extrapolation != null) room.renderer.extrapolation = player.extrapolation;
      } catch (err) {
        console.error("Renderer init error:", err);
      }
    };
    initRenderer();

    return () => {
      cancelled = true;
      API.Callback.remove('Wheel')
      room.leave();
      room.setRenderer(null);
      defaultRendererObj = null;
      room.renderer = null;
      if (soundRef.current && soundRef.current.audio) {
          soundRef.current.audio.close();
      }
      if (roomRef) {
          roomRef.current = null;
      }
      setPopup(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const replaySettings = player.utilities?.instantReplay || { enabled: false, bufferSeconds: 30 };
  const {
    supported: replaySupported,
    isRecording: replayRecording,
    isSavingReplay,
    saveReplay,
  } = useInstantReplay({
    canvasRef,
    soundRef,
    enabled: replaySettings.enabled,
    bufferSeconds: replaySettings.bufferSeconds,
    roomName,
  });

  const handleSaveReplay = useCallback(async () => {
    chatApi.receiveNotice(await saveReplay() ? "Instant replay saved" : "The replay buffer is not ready yet");
  }, [chatApi, saveReplay]);

  useEffect(() => {
    const currentPlayerId = roomRef.current?.currentPlayerId;
    const currentPlayer = players.find((roomPlayer) => roomPlayer.id === currentPlayerId)
      || roomRef.current?.currentPlayer;
    publishDiscordGamePresence({
      roomName,
      stadiumName,
      gameStarted,
      playerCount: players.length,
      maxPlayerCount,
      isSpectating: currentPlayer?.team?.id === 0,
    });
    return () => publishDiscordGamePresence(null);
  }, [gameStarted, maxPlayerCount, players, roomName, roomRef, stadiumName]);

  useEffect(() => {
    const room = roomRef?.current;
    if (!room) return;
    const s = soundRef.current;

    const withActor = (message, byId) => {
      const byPlayer = room.getPlayer(byId);
      return byPlayer ? `${message} by ${byPlayer.name}` : message;
    };

    const receivePlayerTeamNotice = (id, teamId, byId) => {
      const moved = room.getPlayer(id);
      const team = API.Impl.Core.Team.byId[teamId];
      const playerName = moved?.name || `Player ${id}`;
      const teamName = team?.name || `team ${teamId}`;
      chatApi.receiveNotice(withActor(`${playerName} was moved to ${teamName}`, byId));
    };

    room.onAfterGamePauseChange = (paused, byId) => {
      chatApi.receiveNotice(withActor(`Game ${paused ? "paused" : "resumed"}`, byId));
    };

    room.onAfterStadiumChange = (stadium, byId) => {
      setStadiumName(stadium.name);
      chatApi.receiveNotice(withActor(`Stadium changed to "${stadium.name}"`, byId));
    };
    room.onAfterRoomPropertiesChange = (properties) => {
      if (typeof properties?.name === "string") setRoomName(properties.name);
      if (properties?.maxPlayerCount != null) setMaxPlayerCount(Number(properties.maxPlayerCount) || 0);
    };
    room.onAfterTeamGoal = (teamId) => {
      if (player.sound.main) s.playSound(s.goal);
      const scorer = lastKickerRef.current;
      setMatchStats((current) => ({
        ...current,
        goals: [...current.goals, {
          id: `${Date.now()}-${current.goals.length}`,
          teamId,
          name: scorer?.name || "Unknown",
          ownGoal: Boolean(scorer?.teamId && scorer.teamId !== teamId),
        }].slice(-8),
      }));
    };
    room.onAfterPlayerAdminChange = (id, admin, byId) => {
      setPlayers([...room.players]);
      const playerChanged = room.getPlayer(id);
      if (id == room.currentPlayerId)
        setIsAdmin(admin);
      const playerName = playerChanged?.name || `Player ${id}`;
      if (admin) {
        chatApi.receiveNotice(withActor(`${playerName} was given admin rights`, byId));
      } else {
        chatApi.receiveNotice(withActor(`${playerName}'s admin rights were taken away`, byId));
      }
    };
    room.onAfterPlayerTeamChange = (id, teamId, byId) => {
      setPlayers([...room.players]);
      receivePlayerTeamNotice(id, teamId, byId);
    };
    room.onAfterAutoTeams = (playerId1, teamId1, playerId2, teamId2, byId) => {
      setPlayers([...room.players]);
      receivePlayerTeamNotice(playerId1, teamId1, byId);
      if (playerId2 != null && teamId2 != null) {
        receivePlayerTeamNotice(playerId2, teamId2, byId);
      }
    };
    room.onAfterPlayerChat = (id, message) => {
      const playerObj = room.state.players.find((x) => x.id == id);
      if (!playerObj) return;
      chatApi.receiveChatMessage(playerObj.name, message);
      if (player.sound.chat) s.playSound(s.chat);
    };
    room.onAfterPlayerJoin = (playerObj) => {
      setPlayers([...room.players]);
      if (player.sound.chat) s.playSound(s.join);
      chatApi.receiveNotice(`${playerObj.name} has joined`);
    };
    room.onAfterPlayerLeave = (playerObj, reason, isBanned, byId) => {
      setPlayers([...room.players]);
      if (player.sound.main) s.playSound(s.leave);
      if (reason?.length >= 0) {
        const byPlayer = room.getPlayer(byId);
        if (isBanned) {
          chatApi.receiveNotice(`${playerObj.name} was banned ${byPlayer ? `by ${byPlayer.name}` : ''} ${reason.length > 0 ? '(' + reason + ')' : ''}`);
        } else {
          chatApi.receiveNotice(`${playerObj.name} was kicked ${byPlayer ? `by ${byPlayer.name}` : ''} ${reason.length > 0 ? '(' + reason + ')' : ''}`);
        }
      } else {
        chatApi.receiveNotice(`${playerObj.name} has left`);
      }
    };
    room.onAfterTeamsLockChange = (value, byId) => {
      setTeamsLocked(value);
      chatApi.receiveNotice(withActor(`Teams were ${value ? "locked" : "unlocked"}`, byId));
    };
    room.onAfterGamePauseChange = (isPaused, byId) => {
      chatApi.receiveNotice(withActor(`Game ${isPaused ? "paused" : "resumed"}`, byId));
    };
    room.onAfterGameStop = (byId) => {
      setShowRoomView(true);
      setGameStarted(false);
      chatApi.receiveNotice(withActor("Game stopped", byId));
    };
    room.onAfterGameStart = (byId) => {
      setShowRoomView(false);
      setGameStarted(true);
      lastKickerRef.current = null;
      setMatchStats((current) => ({ ...current, shots: { red: 0, blue: 0 }, goals: [], ballSpeed: 0 }));
      chatApi.receiveNotice(withActor("Game started", byId));
    };
    room.onAfterGameEnd = (winningTeamId) => {
      setMatchStats((current) => ({
        ...current,
        streak: current.streak.teamId === winningTeamId
          ? { teamId: winningTeamId, count: current.streak.count + 1 }
          : { teamId: winningTeamId, count: 1 },
      }));
    };
    room.onAfterAnnouncement = (msg, color, style, _sound) => {
      chatApi.receiveAnnouncement(msg, color, style);
      if (_sound === 1 && player.sound.chat) s.playSound(s.chat);
      if (_sound === 2 && player.sound.chat) s.playSound(s.highlight);
    };
    room.onAfterPlayerBallKick = (playerId) => {
      if (player.sound.main) s.playSound(s.kick);
      const kicker = room.getPlayer(playerId);
      const ball = room.gameState?.physicsState?.discs?.[0];
      const speed = ball?.speed ? Math.hypot(ball.speed.x, ball.speed.y) * 60 : 0;
      lastKickerRef.current = { id: playerId, name: kicker?.name || `Player ${playerId}`, teamId: kicker?.team?.id };
      let onTarget = false;
      if (ball?.speed && kicker?.team?.id) {
        const projected = { x: ball.pos.x + ball.speed.x * 240, y: ball.pos.y + ball.speed.y * 240 };
        // A goal object belongs to the team that defends it, so a shot aims at the other team's goal.
        const targetGoal = room.gameState?.stadium?.goals?.find((goal) => goal.team?.id && goal.team.id !== kicker.team.id);
        try { onTarget = Boolean(targetGoal?.check?.(ball.pos, projected)); } catch { onTarget = false; }
      }
      setMatchStats((current) => ({
        ...current,
        ballSpeed: speed,
        shots: onTarget ? {
          ...current.shots,
          [kicker?.team?.id === 1 ? "red" : "blue"]: current.shots[kicker?.team?.id === 1 ? "red" : "blue"] + 1,
        } : current.shots,
      }));
    };
    // Dribbled goals have no kick, so the last player who touched the ball (disc 0) counts too.
    room.onAfterCollisionDiscVsDisc = (discId1, discPlayerId1, discId2, discPlayerId2) => {
      const playerId = discId1 === 0 ? discPlayerId2 : discId2 === 0 ? discPlayerId1 : null;
      if (playerId == null || lastKickerRef.current?.id === playerId) return;
      const toucher = room.getPlayer(playerId);
      lastKickerRef.current = { id: playerId, name: toucher?.name || `Player ${playerId}`, teamId: toucher?.team?.id };
    };
    room.onAfterScoreLimitChange = (value, byId) => {
      setScoreLimit(value);
      chatApi.receiveNotice(withActor(`Score limit set to ${value}`, byId));
    };
    room.onAfterTimeLimitChange = (value, byId) => {
      setTimeLimit(value);
      chatApi.receiveNotice(withActor(`Time limit set to ${value}`, byId));
    };
    room.onAfterPingChange = (_instantPing, averagePing) => {
      updateLatency(averagePing);
    };
    room.onAfterPingData = () => {
      updateLatency(room.isHost ? 0 : room.currentPlayer?.ping);
    };
    room.onAfterHandicapChange = (value) => {
      setHandicap(value);
    };
    return () => {
      room.onAfterStadiumChange = null;
      room.onAfterTeamGoal = null;
      room.onAfterPlayerAdminChange = null;
      room.onAfterPlayerTeamChange = null;
      room.onAfterAutoTeams = null;
      room.onAfterPlayerChat = null;
      room.onAfterPlayerJoin = null;
      room.onAfterPlayerLeave = null;
      room.onAfterTeamsLockChange = null;
      room.onAfterGamePauseChange = null;
      room.onAfterGameStop = null;
      room.onAfterGameStart = null;
      room.onAfterGameEnd = null;
      room.onAfterAnnouncement = null;
      room.onAfterPlayerBallKick = null;
      room.onAfterScoreLimitChange = null;
      room.onAfterTimeLimitChange = null;
      room.onAfterPingChange = null;
      room.onAfterPingData = null;
      room.onAfterHandicapChange = null;
    }
  }, [API.Impl.Core.Team.byId, chatApi, player.sound, roomRef, soundRef, updateLatency]);

  useEffect(() => {
    const room = roomRef.current;
    const canvas = canvasRef.current;
    const chatInputEl = chatInput.current;
    const keysHandler = setGameInputs(room, () => setShowRoomView(prev => !prev), chatApi, player.keys, canvas, chatInputEl, setPlayerField, getPlayerField, rendererObj);
    keysHandlerRef.current = keysHandler;
    return () => { keysHandler.kill(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rendererObj]);

  useEffect(() => {
    keysHandlerRef.current?.setKeys(player.keys);
  }, [player.keys]);

  const changeScoreLimit = useCallback((value) => {
    setScoreLimit(value);
    roomRef.current?.setScoreLimit(value);
  }, [roomRef]);
  const changeTimeLimit = useCallback((value) => {
    setTimeLimit(value);
    roomRef.current?.setTimeLimit(value);
  }, [roomRef]);

  // Stable callbacks so the memoized HUD overlay does not re-render on every Game render.
  const handleHudChange = useCallback((hud) => setPlayerField("hud", hud), [setPlayerField]);
  const closeHudEditor = useCallback(() => setHudEditing(false), []);

  const rafRef = useRef(null);

  useEffect(() => {
    const onMouseMove = () => {
      if (rafRef.current) return;

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        handleActivity();
      });
    };

    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [handleActivity]);
  
  const uiClass = gameStarted && !player.chat.neverHide && !uiVisible && !showRoomView ? "auto-hide-ui hidden" : "";
  const viewClass = gameStarted && !player.cursor.neverHide && !uiVisible && !showRoomView ? "game-view hide-cursor" : "game-view";

  return (
    <div tabIndex={-1} className={viewClass} style={{ "--chat-opacity": `${player.chat.opacity}`}}>
      <div className="gameplay-section">
        <div className="game-state-view" style={{visibility: !gameStarted ? 'hidden' : 'visible'}}>
          <div className="bar-container" style={{pointerEvents:'none', visibility: player.hud.showDefaultScoreboard ? 'visible' : 'hidden'}}>
            <GameStateGUI roomRef={roomRef} />
          </div>
          {/* Keeps Chromium producing frames uncapped. It must stay visible even when the default
              scoreboard is hidden: an animation on a hidden element no longer drives frames, which
              capped the game at ~80 FPS with 36 ms hitches whenever "show default scoreboard" was off. */}
          <div className="fps-limit-fix" aria-hidden="true" />
          <GameCanvas canvasRef={canvasRef} />
        </div>
        <HudOverlay
          profiles={hudProfiles}
          mediaShortcuts={player.mediaShortcuts}
          hud={player.hud}
          onHudChange={handleHudChange}
          editMode={hudEditing}
          onCloseEditor={closeHudEditor}
          roomRef={roomRef}
          roomName={roomName}
          latency={latency}
          handicap={handicap}
          extrapolation={player.extrapolation}
          keys={player.keys}
          geo={player.geo}
          matchStats={matchStats}
        />
      </div>

      <div className={`top-section`} style={{zIndex: showRoomView ? 2 : 0}}>
        {showRoomView ? (
          <RoomHeader
            roomRef={roomRef}
            roomName={roomName}
            stadiumName={stadiumName}
            isAdmin={isAdmin}
            teamsLocked={teamsLocked}
            gameStarted={gameStarted}
            timeLimit={timeLimit}
            scoreLimit={scoreLimit}
            setTimeLimit={changeTimeLimit}
            setScoreLimit={changeScoreLimit}
            handleRec={handleRec}
            handleLink={handleLink}
            handleLeave={handleLeave}
            handleRooms={toggleRooms}
            handleStadiumPick={handleStadiumPick}
            players={players}
            setPopup={setPopup}
          />
        ) : null}
      </div>

      <div tabIndex={-1} className={`bottom-section ${uiClass}`} style={{zIndex:2, width:'50%'}}>

        <ChatBox
          ref={chatBoxRef}
          onChatSubmit={onChatSubmit}
          chatInputRef={chatInput}
          height={player.chat.height}
          chat={player.chat}
          setPlayerField={setPlayerField}
          roomRef={roomRef}
        />

        <div className="bottom-spacer" />
      </div>

      <div className={`buttons`} style={{zIndex:2}}>
        <SoundButton sound={player.sound} soundInstance={soundInstanceRef.current} setPlayerField={setPlayerField}></SoundButton>
        {replaySettings.enabled && <button data-hook="instant-replay" disabled={!replaySupported || !replayRecording || isSavingReplay} onClick={handleSaveReplay}>{isSavingReplay ? "Saving…" : "Replay"}<span className="tooltip">Save the last {replaySettings.bufferSeconds} seconds</span></button>}
        <button data-hook="hud-editor" onClick={() => setHudEditing(true)}>HUD<span className="tooltip">Edit HUD layout [/hud]</span></button>
        <button data-hook="rooms" className={roomsOpen ? "active" : ""} onClick={toggleRooms}>Rooms<span className="tooltip">Room list beside the game, without leaving this room</span></button>
        <button data-hook="menu" disabled={!gameStarted} onClick={handleMenu}><i className="icon-menu" />Menu<span className="tooltip">Toggle room menu [Escape]</span></button>
        <button data-hook="settings" onClick={handleSettings}><i className="icon-cog" /></button>
      </div>
      {roomsOpen && <RoomsPanel onClose={() => setRoomsOpen(false)} />}
      <Popup PopupComponent={popup?.component} closePopup={()=>setPopup(null)} popupComponentProps={popup?.props} ></Popup>
    </div>
  );
}
