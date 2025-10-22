#!/usr/bin/env node

/**
 * Lighthouse性能测试脚本
 *
 * 运行方法:
 * 1. 先启动开发服务器: pnpm dev
 * 2. 运行测试: node scripts/lighthouse.js
 */

const lighthouse = require('lighthouse')
const chromeLauncher = require('chrome-launcher')
const fs = require('fs')
const path = require('path')

const URL = 'http://localhost:5173'
const OUTPUT_DIR = path.join(__dirname, '../lighthouse-reports')

async function runLighthouse() {
  console.log('🚀 启动 Lighthouse 性能测试...\n')

  // 启动Chrome
  const chrome = await chromeLauncher.launch({
    chromeFlags: ['--headless', '--disable-gpu', '--no-sandbox']
  })

  const options = {
    logLevel: 'info',
    output: ['html', 'json'],
    port: chrome.port,
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
  }

  try {
    // 运行Lighthouse
    const runnerResult = await lighthouse(URL, options)

    // 确保输出目录存在
    if (!fs.existsSync(OUTPUT_DIR)) {
      fs.mkdirSync(OUTPUT_DIR, { recursive: true })
    }

    // 保存报告
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const htmlPath = path.join(OUTPUT_DIR, `report-${timestamp}.html`)
    const jsonPath = path.join(OUTPUT_DIR, `report-${timestamp}.json`)

    fs.writeFileSync(htmlPath, runnerResult.report[0])
    fs.writeFileSync(jsonPath, JSON.stringify(runnerResult.lhr, null, 2))

    // 打印结果
    const scores = runnerResult.lhr.categories
    console.log('📊 Lighthouse 测试结果:\n')
    console.log(`  Performance:    ${(scores.performance.score * 100).toFixed(0)}/100`)
    console.log(`  Accessibility:  ${(scores.accessibility.score * 100).toFixed(0)}/100`)
    console.log(`  Best Practices: ${(scores['best-practices'].score * 100).toFixed(0)}/100`)
    console.log(`  SEO:            ${(scores.seo.score * 100).toFixed(0)}/100`)
    console.log(`\n📁 报告已保存到:`)
    console.log(`  HTML: ${htmlPath}`)
    console.log(`  JSON: ${jsonPath}`)

    // 性能指标
    const metrics = runnerResult.lhr.audits['metrics'].details.items[0]
    console.log('\n⏱️  关键性能指标:')
    console.log(`  首次内容绘制 (FCP):         ${metrics.firstContentfulPaint}ms`)
    console.log(`  最大内容绘制 (LCP):         ${metrics.largestContentfulPaint}ms`)
    console.log(`  交互时间 (TTI):             ${metrics.interactive}ms`)
    console.log(`  总阻塞时间 (TBT):           ${metrics.totalBlockingTime}ms`)
    console.log(`  累积布局偏移 (CLS):         ${metrics.cumulativeLayoutShift}`)
    console.log(`  速度指数 (Speed Index):     ${metrics.speedIndex}`)

    // 检查是否达标
    const performanceScore = scores.performance.score * 100
    if (performanceScore >= 90) {
      console.log('\n✅ 性能测试通过！(>= 90分)')
    } else {
      console.log(`\n⚠️  性能需要优化 (当前: ${performanceScore.toFixed(0)}分, 目标: >= 90分)`)
      process.exitCode = 1
    }

  } catch (error) {
    console.error('❌ Lighthouse 测试失败:', error)
    process.exitCode = 1
  } finally {
    await chrome.kill()
  }
}

// 检查服务器是否运行
async function checkServer() {
  try {
    const response = await fetch(URL)
    return response.ok
  } catch (error) {
    return false
  }
}

async function main() {
  const serverRunning = await checkServer()

  if (!serverRunning) {
    console.error('❌ 错误: 开发服务器未运行')
    console.error('请先运行: pnpm dev')
    process.exit(1)
  }

  await runLighthouse()
}

main()
