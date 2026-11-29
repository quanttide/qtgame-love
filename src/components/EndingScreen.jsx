import { useGame } from '../store.js';
import { showPovScreen, openGallery } from '../engine.js';

// 结局屏
export default function EndingScreen() {
  const s = useGame();
  const e = s.ending;
  return (
    <div className={`screen ending${s.screen === 'ending' ? ' active' : ''}`}>
      <span className={`pov-badge ${e ? e.badgeClass : ''}`}>{e ? e.badge : '她的视角'}</span>
      <div className="ending-icon">{e ? e.icon : '✦'}</div>
      <div className="ending-title">{e ? e.title : '雨过天晴'}</div>
      <div className="ending-en">{e ? e.en : 'AFTER THE RAIN'}</div>
      <div className="ending-text">{e ? e.text : ''}</div>
      <div className="ending-btns">
        <button className="btn" onClick={showPovScreen}>再走一遍</button>
        <button className="btn ghost" onClick={openGallery}>回眸 · 漫画原作</button>
      </div>
    </div>
  );
}
