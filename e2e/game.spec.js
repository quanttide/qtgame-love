import { test, expect } from '@playwright/test';

// 端到端层：真实构建产物 + 真浏览器，覆盖主流程（画廊→视角→通关→结局）。
// 推进策略：对话与章节卡都靠点击推进，点在左上角背景上不会误触按钮。

async function driveToChoicesOrEnding(page, timeout = 45_000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    if (await page.locator('.choices-wrap').isVisible().catch(() => false)) return 'choice';
    if (await page.locator('.screen.ending.active').count()) return 'ending';
    await page.locator('#app').click({ position: { x: 20, y: 20 }, force: true }).catch(() => {});
    await page.waitForTimeout(120);
  }
  throw new Error('超时：未到达选择点或结局');
}

test('她视角全流程：画廊图片加载 → 四个选择点 → 完美结局', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#titleScreen .title-main')).toHaveText('咖啡厅重逢');

  // 画廊：四页漫画真实解码（防「HTML 当图片」类回归）
  await page.locator('.title-gallery').click();
  await expect(page.locator('.screen.gallery')).toHaveClass(/active/);
  await expect
    .poll(() => page.locator('.gallery-scroll img').evaluateAll((imgs) => imgs.every((i) => i.naturalWidth > 0)))
    .toBe(true);
  await page.locator('.gallery-close').click();
  await expect(page.locator('.screen.gallery')).not.toHaveClass(/active/);

  // 开局
  await page.locator('#titleScreen .btn:not(.ghost)').click();
  await expect(page.locator('.screen.pov-screen')).toHaveClass(/active/);
  await page.locator('.pov-her').click();
  await expect(page.locator('.hud .pov-badge')).toHaveText('知微 · 她');

  // 四个选择点各选一项（第三、三、三、第一项 → 说真话且心动达标）
  for (const idx of [2, 2, 2, 0]) {
    expect(await driveToChoicesOrEnding(page)).toBe('choice');
    await page.locator('.choice').nth(idx).click();
  }

  expect(await driveToChoicesOrEnding(page)).toBe('ending');
  await expect(page.locator('.screen.ending.active')).toBeVisible();
  await expect(page.locator('.ending-title')).toHaveText('雨过天晴');
  await expect(page.locator('.ending-text')).toContainText('十年了');
});

test('他视角开局：徽章、章节名与首句台词', async ({ page }) => {
  await page.goto('/');
  await page.locator('#titleScreen .btn:not(.ghost)').click();
  await page.locator('.pov-him').click();
  await expect(page.locator('.hud .pov-badge')).toHaveText('亭神 · 他');
  await expect(page.locator('.chapter-tag')).toHaveText('序 · 序章');
  await expect(page.locator('.text')).toContainText('春雨，工作日的下午。', { timeout: 30_000 });
});
