import { createRoot } from 'react-dom/client';
import { initPlatform, isNW } from './platform/index.js';

// Desktop: this window only holds the game tabs (InstanceTabs); each tab is an instance.html
// iframe with its own node-haxball API and its own copy of the app (instance-main.jsx).
// Elsewhere (Android, a plain browser) the app runs here directly.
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
