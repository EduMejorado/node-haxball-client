import { useState } from "react";
import { usePlayerData } from "../hooks/usePlayerData.jsx";
import SoundContent from "./settingsTabs/SoundContent.jsx";
import VideoContent from "./settingsTabs/VideoContent.jsx";
import InputContent from "./settingsTabs/InputContent.jsx";
import MiscContent from "./settingsTabs/MiscContent.jsx";
import ThemeContent from "./settingsTabs/ThemeContent.jsx";
import HudContent from "./settingsTabs/HudContent.jsx";
import UtilitiesContent from "./settingsTabs/UtilitiesContent.jsx";
import { useCallback } from "react";

function SettingsPopup({onClose, roomRef, onOpenHudEditor /*PlayerDataProvider*/}) {
  const { player, setPlayerField } = usePlayerData();
  const setPlayerFieldCb = useCallback((field, value) => {
    setPlayerField(field, value);
  }, [setPlayerField]);

  const [activeTab, setActiveTab] = useState("sound");

  const renderContent = () => {
    switch (activeTab) {
      case "sound": return <SoundContent player={player} setPlayerField={setPlayerFieldCb} />;
      case "video": return <VideoContent player={player} setPlayerField={setPlayerFieldCb} roomRef={roomRef} />;
      case "input": return <InputContent player={player} setPlayerField={setPlayerFieldCb} />;
      case "misc": return <MiscContent player={player} setPlayerField={setPlayerFieldCb} roomRef={roomRef} />;
      case "theme": return <ThemeContent />;
      case "hud": return <HudContent player={player} setPlayerField={setPlayerFieldCb} onOpenEditor={onOpenHudEditor} />;
      case "utilities": return <UtilitiesContent player={player} setPlayerField={setPlayerFieldCb} />;
      default: return null;
    }
  };

  return (
    <div className="view-wrapper">
      <div className="dialog settings-view">
        <h1>Settings</h1>
        <button onClick={onClose} data-hook="close">Close</button>
        <div className="tabs">
          <button
            onClick={() => setActiveTab("sound")} 
            data-hook="soundbtn" 
            className={activeTab === "sound" ? "active" : ""}
          >
          Sound
          </button>
          <button 
            onClick={() => setActiveTab("video")} 
            data-hook="videobtn" 
            className={activeTab === "video" ? "active" : ""}
          >
          Video
          </button>
          <button 
            onClick={() => setActiveTab("input")} 
            data-hook="inputbtn" 
            className={activeTab === "input" ? "active" : ""}
          >
          Input
          </button>
          <button 
            onClick={() => setActiveTab("misc")} 
            data-hook="miscbtn" 
            className={activeTab === "misc" ? "active" : ""}
          >
          Misc
          </button>
          <button 
            onClick={() => setActiveTab("theme")} 
            data-hook="themebtn" 
            className={activeTab === "theme" ? "active" : ""}
          >
          Theme
          </button>
          <button
            onClick={() => setActiveTab("hud")}
            data-hook="hudbtn"
            className={activeTab === "hud" ? "active" : ""}
          >
          HUD
          </button>
          <button
            onClick={() => setActiveTab("utilities")}
            data-hook="utilitiesbtn"
            className={activeTab === "utilities" ? "active" : ""}
          >
          Utilities
          </button>
        </div>
        <div className="tabcontents">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default SettingsPopup;
