import { useGame } from '../store.js';

// 章节转场卡：显示 1900ms、淡出 650ms（时序在引擎里）
export default function ChapterCard() {
  const cc = useGame().chapterCard;
  return (
    <div className={`chapter-card${cc && cc.show ? ' show' : ''}`}>
      <div className="cc-num">{cc ? cc.num : 'CH.01'}</div>
      <div className="cc-title">{cc ? cc.title : '雨与两个人'}</div>
      <div className="cc-line" />
      <div className="cc-sub">{cc ? cc.sub : '春雨，工作日的下午'}</div>
    </div>
  );
}
