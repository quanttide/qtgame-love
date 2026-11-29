import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { setState } from '../store.js';
import PoemToast from './PoemToast.jsx';

afterEach(() => {
  cleanup();
  setState({ poem: null });
});

describe('PoemToast 组件', () => {
  it('无提示时空置、不播动画', () => {
    render(<PoemToast />);
    const el = document.querySelector('.poem-toast');
    expect(el).not.toHaveClass('cycle');
    expect(el).toHaveTextContent('');
  });

  it('有提示时带 cycle 动画与文案', () => {
    setState({ poem: { msg: '这句话到了嘴边，却终究没有那份勇气说出口。', id: 1 } });
    render(<PoemToast />);
    const el = document.querySelector('.poem-toast');
    expect(el).toHaveClass('cycle');
    expect(el).toHaveTextContent('没有那份勇气');
  });
});
