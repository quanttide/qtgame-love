import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { prefetchStory } from './engine.js';
import './styles.css';

// 剧本数据预取：进站就开始拉 /assets/story/story.json，开始游戏时已就绪
prefetchStory();

createRoot(document.getElementById('root')).render(<App />);
