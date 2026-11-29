import { useGame } from '../store.js';

// 勇气的诗意提示：随 poem.id 挂载即播 CSS 动画（浮现→停留→消散），
// 不用定时器也不用 effect——纯渲染组件，重播靠 key 换新。
export default function PoemToast() {
  const poem = useGame().poem;
  return (
    <div key={poem ? poem.id : 'idle'} className={`poem-toast${poem ? ' cycle' : ''}`}>
      {poem ? poem.msg : ''}
    </div>
  );
}
