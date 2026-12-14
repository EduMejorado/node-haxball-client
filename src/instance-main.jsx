import { createRoot } from 'react-dom/client';
import { initPlatform } from './platform/index.js';

// A game tab (instance.html): its window.API was created by the tabs window before this runs.
// Root is imported after the platform is ready, as in main.jsx: some modules read window.API on import.
initPlatform()
  .then(() => import('./Root.jsx'))
  .then((mod) => {
    const Root = mod.default;
    createRoot(document.getElementById('root')).render(<Root />);
  })
  .catch((err) => {
    console.error("Startup failed", err);
    document.getElementById('root').textContent = `Startup failed: ${err?.message ?? err}`;
  });
