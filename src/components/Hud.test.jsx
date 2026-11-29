import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { setState } from '../store.js';
import Hud from './Hud.jsx';

afterEach(() => {
  cleanup();
  setState({ hudVisible: false, heart: 0, courage: 3, heartsPulse: 0, badgeText: '', badgeClass: '', chapterTag: '序 章' });
});

describe('Hud 组件', () => {
  it('hudVisible=false 不渲染', () => {
    const { container } = render(<Hud />);
    expect(container.firstChild).toBeNull();
  });

  it('渲染徽标、章节名与心动格', () => {
    setState({ hudVisible: true, badgeText: '知微 · 她', badgeClass: 'her', chapterTag: '02 其二 · 她坐下来', heart: 3 });
    render(<Hud />);
    expect(screen.getByText('知微 · 她')).toBeInTheDocument();
    expect(screen.getByText('02 其二 · 她坐下来')).toBeInTheDocument();
    expect(document.querySelectorAll('.heart')).toHaveLength(8);
    expect(document.querySelectorAll('.heart.on')).toHaveLength(3);
  });

  it('勇气 ≤1 时光点进 dim（呼吸变弱的隐性提示）', () => {
    setState({ hudVisible: true, courage: 1 });
    render(<Hud />);
    expect(document.querySelector('.courage')).toHaveClass('dim');
    expect(document.querySelectorAll('.spark.on')).toHaveLength(1);
  });

  it('心动变化带 pulse 动画类', () => {
    setState({ hudVisible: true, heart: 2, heartsPulse: 1 });
    render(<Hud />);
    expect(document.querySelector('.hearts')).toHaveClass('pulse');
  });
});
