import { useEffect, useState } from 'react';
import { useGame } from '../store.js';

// 勇气的诗意提示：缓慢浮现再消散（2200ms，与原版一致）
export default function PoemToast() {
  const poem = useGame().poem;
  const id = poem ? poem.id : 0;
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!id) {
      setShow(false);
      return undefined;
    }
    setShow(false);
    const t0 = setTimeout(() => setShow(true), 30);
    const t1 = setTimeout(() => setShow(false), 2230);
    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
    };
  }, [id]);
  return <div className={`poem-toast${show ? ' show' : ''}`}>{poem ? poem.msg : ''}</div>;
}
