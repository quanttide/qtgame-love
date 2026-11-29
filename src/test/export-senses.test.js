import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildSenses } from '../../scripts/export-senses.mjs';
import story from '../../public/assets/story/story.json';

// 漂移守卫：assets/senses 读稿必须与剧本正本 story.json 逐字一致（A 方案的对账层）
describe('senses 读稿 ≡ 剧本正本', () => {
  const files = buildSenses(story);
  const names = Object.keys(files);

  it('导出四幕×双视角八篇场景 + 六篇结局，共14篇', () => {
    expect(names).toHaveLength(14);
    expect(names.filter((n) => n.startsWith('05-'))).toHaveLength(6);
  });

  for (const [name, content] of Object.entries(files)) {
    it(`${name} 与仓内读稿逐字一致`, () => {
      const onDisk = readFileSync(join(process.cwd(), 'assets/senses', name), 'utf8');
      expect(onDisk).toBe(content);
    });
  }

  it('读稿里不泄漏数值（心/勇/need 不出现在正文行）', () => {
    for (const [name, content] of Object.entries(files)) {
      expect(name.endsWith('.md')).toBe(true);
      expect(content).not.toMatch(/heart:|climax:|need:\d/);
    }
  });
});
