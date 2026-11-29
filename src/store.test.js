import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { getState, setState, useGame } from './store.js';

describe('store（单元）', () => {
  it('初始状态是标题屏', () => {
    const s = getState();
    expect(s.screen).toBe('title');
    expect(s.scene).toBe('title');
    expect(s.hudVisible).toBe(false);
    expect(s.heart).toBe(0);
    expect(s.courage).toBe(3);
  });

  it('对象补丁合并、不吞掉其它键', () => {
    const before = getState().heart;
    setState({ hudVisible: true });
    expect(getState().hudVisible).toBe(true);
    expect(getState().heart).toBe(before);
    setState({ hudVisible: false });
  });

  it('函数补丁拿到当前状态', () => {
    setState((s) => ({ chapterTag: 'T:' + s.chapterTag }));
    expect(getState().chapterTag).toBe('T:序 章');
    setState({ chapterTag: '序 章' });
  });

  it('useGame 订阅后组件重渲染', () => {
    const { result } = renderHook(() => useGame());
    expect(result.current.badgeText).toBe('');
    act(() => setState({ badgeText: '知微 · 她' }));
    expect(result.current.badgeText).toBe('知微 · 她');
    act(() => setState({ badgeText: '' }));
  });
});
