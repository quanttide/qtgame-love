import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { setState } from '../store.js';
import { showPovScreen, showTitle, startGame, openGallery, closeGallery } from '../engine.js';
import TitleScreen from './TitleScreen.jsx';
import PovScreen from './PovScreen.jsx';
import EndingScreen from './EndingScreen.jsx';
import Gallery from './Gallery.jsx';

vi.mock('../engine.js', () => ({
  showPovScreen: vi.fn(),
  showTitle: vi.fn(),
  startGame: vi.fn(),
  openGallery: vi.fn(),
  closeGallery: vi.fn(),
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  setState({ screen: 'title', galleryOpen: false, ending: null, storyError: null });
});

describe('TitleScreen', () => {
  it('标题与两个入口按钮在位', () => {
    render(<TitleScreen />);
    expect(screen.getByText('咖啡厅重逢')).toBeInTheDocument();
    expect(screen.getByText('开 始 故 事')).toBeInTheDocument();
    expect(screen.getByText('回眸 · 漫画原作')).toBeInTheDocument();
  });

  it('开始→视角选择，回眸→画廊', () => {
    render(<TitleScreen />);
    fireEvent.click(screen.getByText('开 始 故 事'));
    expect(showPovScreen).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText('回眸 · 漫画原作'));
    expect(openGallery).toHaveBeenCalledTimes(1);
  });

  it('剧本数据加载失败时把错误显示在标题屏', () => {
    setState({ storyError: '剧本数据加载失败（HTTP 404）' });
    render(<TitleScreen />);
    expect(screen.getByText('剧本数据加载失败（HTTP 404）')).toBeInTheDocument();
  });
});

describe('PovScreen', () => {
  it('两张视角卡各拉起对应视角的开局，返回键回标题', () => {
    render(<PovScreen />);
    expect(screen.getByText('知微')).toBeInTheDocument();
    expect(screen.getByText('亭神')).toBeInTheDocument();
    fireEvent.click(screen.getByText('知微').closest('.pov-card'));
    expect(startGame).toHaveBeenLastCalledWith('her');
    fireEvent.click(screen.getByText('亭神').closest('.pov-card'));
    expect(startGame).toHaveBeenLastCalledWith('him');
    fireEvent.click(screen.getByText('返 回'));
    expect(showTitle).toHaveBeenCalledTimes(1);
  });
});

describe('EndingScreen', () => {
  it('结局数据渲染成徽标/标题/正文', () => {
    setState({
      screen: 'ending',
      ending: { icon: '❀', title: '雨过天晴', en: 'AFTER THE RAIN', text: '窗外的雨，不知何时停了。', badge: '她的视角 · 奔赴', badgeClass: 'her' },
    });
    render(<EndingScreen />);
    expect(screen.getByText('雨过天晴')).toBeInTheDocument();
    expect(screen.getByText('AFTER THE RAIN')).toBeInTheDocument();
    expect(screen.getByText('窗外的雨，不知何时停了。')).toBeInTheDocument();
    expect(screen.getByText('她的视角 · 奔赴')).toHaveClass('pov-badge', 'her');
  });

  it('再走一遍→视角选择，回眸→画廊', () => {
    setState({ screen: 'ending', ending: { icon: '✦', title: '擦肩而过', en: 'PASSING BY', text: 'x', badge: '她的视角', badgeClass: 'her' } });
    render(<EndingScreen />);
    fireEvent.click(screen.getByText('再走一遍'));
    expect(showPovScreen).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText('回眸 · 漫画原作'));
    expect(openGallery).toHaveBeenCalledTimes(1);
  });
});

describe('Gallery', () => {
  it('四页漫画以绝对路径引用', () => {
    render(<Gallery />);
    const imgs = document.querySelectorAll('.gallery-scroll img');
    expect(imgs).toHaveLength(4);
    expect(imgs[0].getAttribute('src')).toBe('/assets/comic/page1.png');
    expect(imgs[3].getAttribute('src')).toBe('/assets/comic/page4.png');
  });

  it('关闭时把开关交给引擎', () => {
    render(<Gallery />);
    fireEvent.click(screen.getByText('返 回'));
    expect(closeGallery).toHaveBeenCalledTimes(1);
  });
});
