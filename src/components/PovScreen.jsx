import { useGame } from '../store.js';
import { startGame, showTitle } from '../engine.js';

// 视角选择屏
export default function PovScreen() {
  const s = useGame();
  return (
    <div className={`screen pov-screen${s.screen === 'pov' ? ' active' : ''}`}>
      <div className="pov-deco">CHOOSE YOUR PERSPECTIVE</div>
      <div className="pov-title">选择你的视角</div>
      <div className="pov-sub">同一场雨 · 两种心事</div>
      <div className="pov-cards">
        <div className="pov-card pov-her" onClick={() => startGame('her')}>
          <div className="pov-avatar">知</div>
          <div className="pov-info">
            <div className="pov-name">知微</div>
            <div className="pov-role">她的视角 · 奔赴</div>
            <div className="pov-desc">十年后，她终于鼓起勇气<br />走向那家他常去的咖啡厅。</div>
          </div>
          <div className="pov-arrow">›</div>
        </div>
        <div className="pov-card pov-him" onClick={() => startGame('him')}>
          <div className="pov-avatar">亭</div>
          <div className="pov-info">
            <div className="pov-name">亭神</div>
            <div className="pov-role">他的视角 · 等待</div>
            <div className="pov-desc">十年来，他守着靠窗的座位<br />把每一张模糊的照片都攒着。</div>
          </div>
          <div className="pov-arrow">›</div>
        </div>
      </div>
      <button className="btn ghost pov-back" onClick={showTitle}>返 回</button>
    </div>
  );
}
