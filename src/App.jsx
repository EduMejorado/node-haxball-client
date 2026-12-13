import { Routes, Route, useParams } from "react-router-dom";
import { useEffect } from "react";
import NameForm from "./features/player-data/nameForm";
import RoomList from "./features/rooms/RoomList";
import CreateRoom from "./features/rooms/CreateRoom";
import JoinRoom from "./features/rooms/JoinRoom";
import CreateSandbox from "./features/rooms/CreateSandbox";
import Headless from "./features/rooms/Headless";
import { usePlayerData } from "./hooks/usePlayerData";
import { languageLoaders } from "./utils/languageLoaders";
import { useWindowSettings } from "./hooks/useWindowSettings";
import useDiscordPresence from "./features/discord/useDiscordPresence.js";

function App() {
  const { player } = usePlayerData();
  useWindowSettings();
  useDiscordPresence(player);
useEffect(() => {
  const API = window.API;
  if (!API || !player?.language) return;

  const load = languageLoaders[player.language];
  if (!load) {
    languageLoaders.english().then((mod) => {
      API.Language.current = mod.default ?? mod;
    });
    return;
  }

  let mounted = true;
  load()
    .then((mod) => {
      if (!mounted) return;
      API.Language.current = new mod.default(API);
    })
    .catch((err) => console.error("Failed to load language:", err));

  return () => {
    mounted = false;
  };
}, [player?.language]);

  return (
    <Routes>
      <Route path="/" element={<NameForm />} />
      <Route path="/RoomList" element={<RoomList />} />
      <Route path="/CreateRoom" element={<CreateRoom />} />
      <Route path="/JoinRoom/:id" element={<JoinRoomRoute />} />
      <Route path="/CreateSandbox" element={<CreateSandbox />} />
      <Route path="/Headless" element={<Headless />} />
    </Routes>
  );
}

// A different room id mounts a fresh JoinRoom: the room being left closes with the old page.
function JoinRoomRoute() {
  const { id } = useParams();
  return <JoinRoom key={id} />;
}

export default App;
