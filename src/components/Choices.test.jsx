import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { setState } from '../store.js';
import { onChoice } from '../engine.js';
import Choices from './Choices.jsx';

vi.mock('../engine.js', () => ({ onChoice: vi.fn() }));

const NODE = {
  scene: 's05',
  prompt: '店里几乎坐满了，只有他那一桌还有空位。你站在他桌旁——',
  choices: [
    { text: '「店里没位置了，我可以坐这吗？」', need: 1 },
    { text: '什么也不说，径直在对面坐下', need: 0 },
    { text: '需要勇气的话', need: 2 },
    { text: '转身……算了，还是改天吧', need: 0 },
  ],
};

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  setState({ screen: 'title', choices: null, courage: 3 });
});

describe('Choices 组件', () => {
  it('非游戏态或无选择节点时不渲染', () => {
    const { container } = render(<Choices />);
    expect(container.firstChild).toBeNull();
    setState({ screen: 'game', choices: null });
    const { container: c2 } = render(<Choices />);
    expect(c2.firstChild).toBeNull();
  });

  it('渲染题面与四个选项（编号1–4）', () => {
    setState({ screen: 'game', choices: NODE, courage: 3 });
    render(<Choices />);
    expect(screen.getByText(NODE.prompt)).toBeInTheDocument();
    expect(document.querySelectorAll('.choice')).toHaveLength(4);
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(document.querySelector('.choices-wrap')).toHaveClass('show');
  });

  it('点击把选项与锁定判定交给引擎；勇气不足即锁定', () => {
    setState({ screen: 'game', choices: NODE, courage: 1 }); // need1 不锁、need2 锁
    render(<Choices />);
    fireEvent.click(screen.getByText('「店里没位置了，我可以坐这吗？」'));
    expect(onChoice).toHaveBeenLastCalledWith(NODE.choices[0], false);
    fireEvent.click(screen.getByText('需要勇气的话'));
    expect(onChoice).toHaveBeenLastCalledWith(NODE.choices[2], true);
  });

  it('勇气够时 need2 不锁', () => {
    setState({ screen: 'game', choices: NODE, courage: 4 });
    render(<Choices />);
    fireEvent.click(screen.getByText('需要勇气的话'));
    expect(onChoice).toHaveBeenLastCalledWith(NODE.choices[2], false);
  });
});
