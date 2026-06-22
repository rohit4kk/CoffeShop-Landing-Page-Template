import SmoothScroll from './components/SmoothScroll';
import { BackgroundMusic } from './components/BackgroundMusic';
import { SteamCanvas } from './components/SteamCanvas';
import { Scene1Hero } from './components/scenes/Scene1Hero';
import { Scene2Facade } from './components/scenes/Scene2Facade';
import { Scene3Entry } from './components/scenes/Scene3Entry';
import { Scene4Alchemy } from './components/scenes/Scene4Alchemy';
import { Scene5CozyLounge } from './components/scenes/Scene5CozyLounge';
import { Scene6ReadingCorner } from './components/scenes/Scene6ReadingCorner';
import { Scene7Menu } from './components/scenes/Scene7Menu';
import { Scene8Reservation } from './components/scenes/Scene8Reservation';

function App() {
  return (
    <SmoothScroll>
      {/* Noise Overlay Layer for Vintage Paper Look */}
      <div className="noise-overlay" />
      
      {/* Global Steam / Doodle Particles */}
      <SteamCanvas />

      {/* Atmospheric Music Toggle */}
      <BackgroundMusic />

      {/* Main Pages Flow */}
      <div style={{ position: 'relative', width: '100%' }}>
        <Scene1Hero />
        <Scene2Facade />
        <Scene3Entry />
        <Scene4Alchemy />
        <Scene5CozyLounge />
        <Scene6ReadingCorner />
        <Scene7Menu />
        <Scene8Reservation />
      </div>
    </SmoothScroll>
  );
}

export default App;
