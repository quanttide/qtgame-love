import { useGame } from '../store.js';

// 对话框：打字机文本 + 说话人徽标 + 点击继续提示
export default function Dialogue() {
  const s = useGame();
  if (s.screen !== 'game' || !s.dialogueVisible) return null;
  return (
    <div className="dialogue-wrap">
      <div className="dialogue">
        <div className={`speaker ${s.speakerClass}`}>{s.speakerText}</div>
        <div className="text">
          {s.text}
          <span className="cursor" />
        </div>
        <div className="next-hint">点击继续 ▾</div>
      </div>
    </div>
  );
}
