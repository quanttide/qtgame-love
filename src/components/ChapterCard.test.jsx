import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { setState } from '../store.js';
import ChapterCard from './ChapterCard.jsx';

afterEach(() => {
  cleanup();
  setState({ chapterCard: null });
});

describe('ChapterCard 组件', () => {
  it('无数据时显示占位默认值、不带 show', () => {
    render(<ChapterCard />);
    expect(screen.getByText('CH.01')).toBeInTheDocument();
    expect(screen.getByText('雨与两个人')).toBeInTheDocument();
    expect(document.querySelector('.chapter-card')).not.toHaveClass('show');
  });

  it('章节数据就位时带 show 进入转场', () => {
    setState({ chapterCard: { show: true, num: 'CH.02', title: '她坐下来', sub: '没想到他真的在' } });
    render(<ChapterCard />);
    const card = document.querySelector('.chapter-card');
    expect(card).toHaveClass('show');
    expect(screen.getByText('CH.02')).toBeInTheDocument();
    expect(screen.getByText('她坐下来')).toBeInTheDocument();
    expect(screen.getByText('没想到他真的在')).toBeInTheDocument();
  });

  it('转场结束（show:false）淡出但保留文本', () => {
    setState({ chapterCard: { show: false, num: 'CH.03', title: '毛巾', sub: '他递过来的温度' } });
    render(<ChapterCard />);
    expect(document.querySelector('.chapter-card')).not.toHaveClass('show');
    expect(screen.getByText('毛巾')).toBeInTheDocument();
  });
});
