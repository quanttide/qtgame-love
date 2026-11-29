import { useGame } from './store.js';
import { onAppClick } from './engine.js';
import Backgrounds from './components/Backgrounds.jsx';
import Hud from './components/Hud.jsx';
import Dialogue from './components/Dialogue.jsx';
import Choices from './components/Choices.jsx';
import ChapterCard from './components/ChapterCard.jsx';
import TitleScreen from './components/TitleScreen.jsx';
import PovScreen from './components/PovScreen.jsx';
import EndingScreen from './components/EndingScreen.jsx';
import Gallery from './components/Gallery.jsx';
import PoemToast from './components/PoemToast.jsx';

// 应用壳：背景与各界面常驻挂载（与原版一致——入场动画只在进站时跑一次），
// 点击统一路由到引擎推进台词。
export default function App() {
  useGame(); // 订阅状态刷新
  return (
    <div id="app" onClick={onAppClick}>
      <Backgrounds />
      <Hud />
      <Dialogue />
      <Choices />
      <ChapterCard />
      <TitleScreen />
      <PovScreen />
      <EndingScreen />
      <Gallery />
      <PoemToast />
    </div>
  );
}
