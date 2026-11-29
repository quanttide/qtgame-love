import { useGame } from '../store.js';
import { onChoice } from '../engine.js';

// 选择面板：勇气不足的选项外观与其余相同，点了才提示说不出口
export default function Choices() {
  const s = useGame();
  if (s.screen !== 'game' || !s.choices) return null;
  const node = s.choices;
  return (
    <div className="choices-wrap show">
      <div className="choice-prompt">{node.prompt}</div>
      <div id="choicesList">
        {node.choices.map((c, i) => {
          const locked = (c.need || 0) > s.courage;
          return (
            <button key={i} className="choice" onClick={() => onChoice(c, locked)}>
              <span className="num">{i + 1}</span>
              <span>{c.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
