import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { setState } from '../store.js';
import Dialogue from './Dialogue.jsx';

afterEach(() => {
  cleanup();
  setState({ screen: 'title', dialogueVisible: false, speakerText: '旁白', speakerClass: 'narration', text: '' });
});

describe('Dialogue 组件', () => {
  it('不在游戏中或对话隐藏时不渲染', () => {
    const { container } = render(<Dialogue />);
    expect(container.firstChild).toBeNull();
    setState({ screen: 'game', dialogueVisible: false });
    const { container: c2 } = render(<Dialogue />);
    expect(c2.firstChild).toBeNull();
  });

  it('游戏中显示说话人、文本与光标', () => {
    setState({ screen: 'game', dialogueVisible: true, speakerText: '知微', speakerClass: 'her', text: '「去看看他常去的地方。」' });
    render(<Dialogue />);
    expect(screen.getByText('知微')).toHaveClass('speaker', 'her');
    expect(screen.getByText('「去看看他常去的地方。」')).toBeInTheDocument();
    expect(document.querySelector('.text .cursor')).toBeInTheDocument();
    expect(screen.getByText('点击继续 ▾')).toBeInTheDocument();
  });

  it('旁白用 narration 徽标', () => {
    setState({ screen: 'game', dialogueVisible: true, speakerText: '旁白', speakerClass: 'narration', text: '春雨，工作日的下午。' });
    render(<Dialogue />);
    expect(screen.getByText('旁白')).toHaveClass('narration');
  });
});
