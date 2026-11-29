import { useGame } from '../store.js';
import { showPovScreen, openGallery } from '../engine.js';

// 标题屏
export default function TitleScreen() {
  const s = useGame();
  return (
    <div id="titleScreen" className={`screen${s.screen === 'title' ? ' active' : ''}`}>
      <div className="title-deco">A STORY OF REUNION</div>
      <div className="title-main">咖啡厅重逢</div>
      <div className="title-sub">— 一场春雨，一次重逢 —</div>
      <div className="title-line" />
      <button className="btn" onClick={showPovScreen}>开 始 故 事</button>
      <button className="btn ghost title-gallery" onClick={openGallery}>回眸 · 漫画原作</button>
      {s.storyError && (
        <div style={{ marginTop: 18, fontSize: 12, color: '#e0a090', letterSpacing: 1 }}>{s.storyError}</div>
      )}
    </div>
  );
}
