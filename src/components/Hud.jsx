import { useGame } from '../store.js';

const MAX_HEART = 8;
const MAX_COURAGE = 4;

// 顶部 HUD：视角徽标 + 章节名；心动/勇气按「关泄漏」约定不显示数值（heart-box 仍被 CSS 隐藏）
export default function Hud() {
  const s = useGame();
  if (!s.hudVisible) return null;
  return (
    <div className="hud">
      <div>
        <span className={`pov-badge ${s.badgeClass}`}>{s.badgeText}</span>
        <div className="chapter-tag">{s.chapterTag}</div>
      </div>
      <div className="heart-box">
        <div className="heart-label">心 动</div>
        <div className={`hearts${s.heartsPulse > 0 ? ' pulse' : ''}`} key={s.heartsPulse}>
          {Array.from({ length: MAX_HEART }, (_, i) => (
            <div key={i} className={`heart${i < s.heart ? ' on' : ''}`} />
          ))}
        </div>
        <div
          className={`courage${s.courage <= 1 ? ' dim' : ''}`}
          title="勇气"
          style={s.courageShrink ? { transform: 'scale(.86)' } : undefined}
        >
          {Array.from({ length: MAX_COURAGE }, (_, i) => (
            <div key={i} className={`spark${i < s.courage ? ' on' : ''}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
