import { test, expect } from '@playwright/test'

test.describe('Responsive Design', () => {
  test('should work on desktop viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 })

    await page.goto('/')
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('h1')).toContainText('宝石商人')

    // 点击开始游戏
    await page.click('text=2人游戏')
    await page.waitForURL('**/game')

    // 验证游戏界面
    await expect(page.locator('h1')).toContainText('宝石商人')
    await expect(page.locator('text=第1回合')).toBeVisible({ timeout: 5000 })
  })

  test('should work on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })

    await page.goto('/')
    await expect(page.locator('h1')).toBeVisible()

    // 验证按钮可点击
    await page.click('text=2人游戏')
    await page.waitForURL('**/game')

    // 验证游戏加载
    await expect(page.locator('text=第1回合')).toBeVisible({ timeout: 5000 })
  })

  test('should work on mobile viewport (iPhone)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })

    await page.goto('/')
    await expect(page.locator('h1')).toBeVisible()

    // 在移动端布局下，元素应该仍然可见
    const gameButtons = page.locator('text=/2人游戏|3人游戏|4人游戏/')
    await expect(gameButtons.first()).toBeVisible()

    // 点击开始游戏
    await page.click('text=2人游戏')
    await page.waitForURL('**/game')

    // 验证移动端游戏界面
    await expect(page.locator('text=第1回合')).toBeVisible({ timeout: 5000 })
  })

  test('should work on mobile viewport (Android)', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 })

    await page.goto('/')
    await expect(page.locator('h1')).toBeVisible()

    await page.click('text=2人游戏')
    await page.waitForURL('**/game')

    // 验证游戏加载
    await expect(page.locator('body')).toBeVisible()
    await expect(page.locator('h1')).toContainText('宝石商人')
  })

  test('should handle orientation changes', async ({ page }) => {
    // 纵向
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
    await expect(page.locator('h1')).toBeVisible()

    // 横向
    await page.setViewportSize({ width: 667, height: 375 })
    await page.waitForTimeout(500)
    await expect(page.locator('h1')).toBeVisible()
  })

  test('should display readable text on small screens', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 })

    await page.goto('/')

    // 标题应该可见
    const title = page.locator('h1')
    await expect(title).toBeVisible()

    // 获取字体大小
    const fontSize = await title.evaluate(el => {
      return window.getComputedStyle(el).fontSize
    })

    // 字体应该足够大（至少16px）
    const fontSizeNum = parseFloat(fontSize)
    expect(fontSizeNum).toBeGreaterThanOrEqual(16)
  })

  test('should not have horizontal scroll on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })

    await page.goto('/')

    // 检查是否有水平滚动条
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth)
    const viewportWidth = await page.evaluate(() => window.innerWidth)

    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 1) // +1 for potential rounding
  })

  test('should maintain game playability on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })

    await page.goto('/')
    await page.click('text=2人游戏')
    await page.waitForURL('**/game')
    await page.waitForSelector('text=第1回合', { timeout: 5000 })

    // 等待游戏加载
    await page.waitForTimeout(2000)

    // 验证关键元素可见
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('text=/第\\d+回合/')).toBeVisible()

    // 验证退出按钮可见
    await expect(page.locator('text=退出')).toBeVisible()
  })
})
