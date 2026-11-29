import { useMemo } from 'react';
import { useGame } from '../store.js';

// 背景层：场景底图 + 暖光 + 雨滴光斑 + 晕影（随机粒子每次进站生成一次，与原版一致）
const SCENES = [
  ['title', 'scene-title'],
  ['s01', 'scene-01'], ['s02', 'scene-02'], ['s03', 'scene-03'], ['s04', 'scene-04'],
  ['s05', 'scene-05'], ['s06', 'scene-06'], ['s07', 'scene-07'], ['s08', 'scene-08'],
  ['s09', 'scene-09'], ['s10', 'scene-10'],
];

function makeRain() {
  const rain = [];
  for (let i = 0; i < 46; i++) {
    rain.push({
      left: Math.random() * 100 + '%',
      height: 40 + Math.random() * 70 + 'px',
      animationDuration: 0.55 + Math.random() * 0.8 + 's',
      animationDelay: -Math.random() * 2 + 's',
      opacity: 0.2 + Math.random() * 0.5,
    });
  }
  const colors = ['rgba(245,200,130,.55)', 'rgba(255,225,170,.4)', 'rgba(200,215,230,.35)'];
  const bokeh = [];
  for (let i = 0; i < 12; i++) {
    const s = 4 + Math.random() * 10;
    bokeh.push({
      width: s + 'px',
      height: s + 'px',
      left: Math.random() * 100 + '%',
      top: Math.random() * 80 + '%',
      background: colors[i % colors.length],
      animationDelay: -Math.random() * 7 + 's',
      animationDuration: 5 + Math.random() * 5 + 's',
    });
  }
  return { rain, bokeh };
}

export default function Backgrounds() {
  const scene = useGame().scene;
  const { rain, bokeh } = useMemo(() => makeRain(), []);
  return (
    <>
      <div className="bg-layer">
        {SCENES.map(([id, cls]) => (
          <div key={id} data-scene={id} className={`bg-scene ${cls}${scene === id ? ' active' : ''}`} />
        ))}
      </div>
      <div className="warm-glow" />
      <div className="rain-layer">
        {rain.map((r, i) => (
          <div key={'r' + i} className="rain" style={r} />
        ))}
        {bokeh.map((b, i) => (
          <div key={'b' + i} className="bokeh" style={b} />
        ))}
      </div>
      <div className="vignette" />
    </>
  );
}
