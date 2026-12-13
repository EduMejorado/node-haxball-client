import { DEFAULT_HUD } from "../features/game/hud/hudConfig.js";
import { DEFAULT_DISCORD_LARGE_IMAGE } from "../features/discord/useDiscordPresence.js";

export default {
    name: null,
    authKey: null,
    geo: null,
    avatar: null,
    language: 'english',
    theme: 'classic',
    extrapolation: 0,
    chat: {
      alwaysHide: false,
      opacity: 0.8,
      height: 200,
      neverHide: true
    },
    utilities: {
      instantReplay: {
        enabled: false,
        bufferSeconds: 30
      }
    },
    discordRpc: {
      enabled: false,
      applicationId: '',
      largeImage: DEFAULT_DISCORD_LARGE_IMAGE,
      showRoomName: true,
      showPlayerCount: true,
      showElapsedTime: true
    },
    cursor: {
      neverHide: true
    },
    sound: {
      chat: true,
      crowd: true,
      main: true,
      highlight: true,
      gain: 1,
    },
    renderer: {
      webGPU: true,
      discLineWidth: 4,
      generalLineWidth: 3,
      resolutionScale: 1,
      showTeamColors: true,
      showAvatars: true,
      showChatIndicators: true,
      showFPS: false,
      showInputLag: false,
      showNetGraph: false,
      targetFPS: 80,
      backgroundFPS: 15,
      displayMode: 'windowed',
      resolution: 'native',
      zoomCoeff: 1.0,
      immediateRender: false,
      playerAvatarTexturePath: null
    },
    keys: {
      up: ["KeyW", "ArrowUp"],
      down: ["KeyS", "ArrowDown"],
      left: ["KeyA", "ArrowLeft"],
      right: ["KeyD", "ArrowRight"],
      kick: ["Space", "KeyX", "CtrlLeft", "ShiftRight"],
    },
    hud: DEFAULT_HUD,
}
