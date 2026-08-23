import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import PlayerDataProvider from './hooks/PlayerDataProvider';
import ThemeInitializer from './themes/ThemeInitializer.jsx';
import App from './App';
import './assets/css/game.css';
import './assets/css/fontello.css';

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <PlayerDataProvider>
      <ThemeInitializer>
        <App />
      </ThemeInitializer>
    </PlayerDataProvider>
  </HashRouter>
);
