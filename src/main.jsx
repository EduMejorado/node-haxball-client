import { createRoot } from 'react-dom/client';
import { initPlatform, isNW } from './platform/index.js';

// Desktop: this window only holds the game tabs (InstanceTabs); each tab is an instance.html
// iframe with its own node-haxball API and its own copy of the app (instance-main.jsx).
// Elsewhere (Android, a plain browser) the app runs here directly.
// Desktop, first start of 2.0: the accounts and settings of the client's previous name (main.js).
if (isNW) {
  try {
    const result = window.global?.importPreviousSettings?.(window.localStorage);
    if (result) console.log(`Imported ${result.imported} saved settings from ${result.from}`);
  } catch (err) {
    console.error("Could not import the settings of the previous version:", err);
  }
}

const start = isNW
  ? Promise.all([import('./components/InstanceTabs.jsx'), import('./assets/css/game.css'), import('./assets/css/fontello.css'), import('./assets/css/fork.css')])
      .then(([mod]) => mod.default)
  // The app is imported after the platform is ready: some of its modules read window.API on import.
  : initPlatform().then(() => import('./Root.jsx')).then((mod) => mod.default);

start
  .then((loaded) => {
    const App = loaded;
    createRoot(document.getElementById('root')).render(<App />);
  })
  .catch((err) => {
    console.error("Startup failed", err);
    document.getElementById('root').textContent = `Startup failed: ${err?.message ?? err}`;
  });
