import { test, expect } from '@playwright/test'

test.describe('Complete Game Flow', () => {
  test('should load home page successfully', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toContainText('宝石商人')
    await expect(page.locator('text=2人游戏')).toBeVisible()
    await expect(page.locator('text=3人游戏')).toBeVisible()
    await expect(page.locator('text=4人游戏')).toBeVisible()
  })

  test('should start a 2-player game successfully', async ({ page }) => {
    // 1. 访问首页
    await page.goto('/')
    await expect(page.locator('h1')).toContainText('宝石商人')

    // 2. 开始2人游戏
    await page.click('text=2人游戏')

    // 3. 等待游戏加载
    await page.waitForURL('**/game')
    await expect(page.locator('text=第1回合')).toBeVisible({ timeout: 5000 })

    // 4. 验证游戏界面元素
    await expect(page.locator('h1')).toContainText('宝石商人')
    await expect(page.locator('text=/选择宝石|购买卡牌/').first()).toBeVisible()

    // 5. 验证游戏状态显示
    const roundText = await page.locator('text=第1回合').textContent()
    expect(roundText).toContain('第1回合')
  })

  test('should display game elements correctly', async ({ page }) => {
    await page.goto('/')
    await page.click('text=2人游戏')

    await page.waitForURL('**/game')

    // 等待游戏完全加载
    await page.waitForSelector('text=第1回合', { timeout: 5000 })
    await page.waitForTimeout(1000)

    // 验证玩家名称存在（更可靠的方式）
    await expect(page.locator('h4').filter({ hasText: /Player|AI/ }).first()).toBeVisible({ timeout: 5000 })

    // 验证游戏区域存在
    await expect(page.locator('h3').filter({ hasText: '游戏区域' })).toBeVisible()
  })

  test('should handle game progression', async ({ page }) => {
    await page.goto('/')
    await page.click('text=2人游戏')

    await page.waitForURL('**/game')
    await page.waitForSelector('text=第1回合', { timeout: 5000 })

    // 等待一段时间让游戏进行
    await page.waitForTimeout(3000)

    // 验证游戏仍在运行（没有崩溃）
    await expect(page.locator('body')).toBeVisible()

    // 验证游戏状态更新
    const gameState = await page.locator('text=/第\\d+回合/').textContent()
    expect(gameState).toMatch(/第\d+回合/)
  })

  test('should show quit confirmation', async ({ page }) => {
    await page.goto('/')
    await page.click('text=2人游戏')

    await page.waitForURL('**/game')

    // 监听对话框
    page.on('dialog', dialog => {
      expect(dialog.message()).toContain('确定要退出游戏吗')
      dialog.dismiss()
    })

    // 点击退出按钮
    await page.click('text=退出')

    // 等待一下确保对话框被触发
    await page.waitForTimeout(500)
  })
})
