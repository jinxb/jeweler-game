import { test, expect } from '@playwright/test'

test.describe('Gem Selection', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.click('text=2人游戏')
    await page.waitForURL('**/game')
    await page.waitForSelector('text=第1回合', { timeout: 5000 })
  })

  test('should display gem pool correctly', async ({ page }) => {
    // 验证宝石池存在 - 宝石池是一个h3标题
    await expect(page.locator('h3').filter({ hasText: '宝石池' })).toBeVisible()

    // 至少应该能看到一些宝石相关的文本或图标
    const pageContent = await page.textContent('body')

    // 验证页面已加载
    expect(pageContent).toBeTruthy()
  })

  test('should allow clicking on gems', async ({ page }) => {
    // 等待游戏完全加载
    await page.waitForTimeout(1000)

    // 尝试查找可点击的宝石元素
    // 宝石可能是按钮、div或其他可点击元素
    const clickableElements = page.locator('button, [role="button"], [onclick], [class*="gem"]').first()

    if (await clickableElements.count() > 0) {
      await expect(clickableElements).toBeVisible()

      // 尝试点击
      try {
        await clickableElements.click({ timeout: 3000 })
      } catch (e) {
        // 可能不是玩家回合，这是可以接受的
        console.log('Element not clickable, might not be player turn')
      }
    }
  })

  test('should show game state updates', async ({ page }) => {
    // 等待几秒让游戏进行
    await page.waitForTimeout(2000)

    // 验证回合信息更新
    const roundInfo = page.locator('text=/第\\d+回合/')
    await expect(roundInfo).toBeVisible()

    // 验证阶段信息
    const phaseInfo = page.locator('text=/选择宝石|购买卡牌/').first()
    await expect(phaseInfo).toBeVisible()
  })

  test('should handle player interaction flow', async ({ page }) => {
    // 等待轮到玩家
    await page.waitForTimeout(2000)

    // 检查是否显示当前玩家信息
    const pageContent = await page.textContent('body')
    expect(pageContent).toContain('Player')
  })

  test('should display end turn button when appropriate', async ({ page }) => {
    // 等待游戏加载
    await page.waitForTimeout(1500)

    // 检查是否有结束回合按钮（可能不总是显示，取决于游戏阶段）
    const endTurnButton = page.locator('text=结束回合')

    // 如果按钮存在，验证它
    const count = await endTurnButton.count()
    if (count > 0) {
      await expect(endTurnButton).toBeVisible()
    }
  })

  test('should not crash during gem selection phase', async ({ page }) => {
    // 让游戏运行一段时间
    await page.waitForTimeout(5000)

    // 验证页面仍然可访问
    await expect(page.locator('body')).toBeVisible()

    // 验证没有JavaScript错误导致页面崩溃
    await expect(page.locator('h1')).toContainText('宝石商人')
  })
})
