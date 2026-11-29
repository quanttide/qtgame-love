import { useGame } from '../store.js';
import { closeGallery } from '../engine.js';

// 画廊：漫画原作四页
export default function Gallery() {
  const open = useGame().galleryOpen;
  return (
    <div className={`screen gallery${open ? ' active' : ''}`}>
      <h2>回 眸</h2>
      <div className="g-sub">《咖啡厅重逢》· 电影光版 · 全10镜</div>
      <div className="gallery-scroll">
        <img src="/assets/comic/page1.png" alt="其一·雨与两个人" />
        <img src="/assets/comic/page2.png" alt="其二·她坐下来" />
        <img src="/assets/comic/page3.png" alt="其三·毛巾" />
        <img src="/assets/comic/page4.png" alt="其四·两杯咖啡" />
      </div>
      <button className="btn ghost gallery-close" onClick={closeGallery}>返 回</button>
    </div>
  );
}
