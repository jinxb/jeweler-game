#!/usr/bin/env node

/**
 * Bundle分析脚本
 * 分析打包后的bundle大小和组成
 */

const fs = require('fs')
const path = require('path')
const { gzipSync } = require('zlib')

const DIST_DIR = path.join(__dirname, '../dist/assets')
const SIZE_LIMIT = {
  js: 400 * 1024,   // 400KB
  css: 50 * 1024,   // 50KB
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

function analyzeFile(filePath) {
  const content = fs.readFileSync(filePath)
  const size = content.length
  const gzipSize = gzipSync(content).length

  return {
    path: filePath,
    size,
    gzipSize,
    sizeFormatted: formatBytes(size),
    gzipSizeFormatted: formatBytes(gzipSize),
    compressionRatio: ((1 - gzipSize / size) * 100).toFixed(1) + '%'
  }
}

function analyzeBundles() {
  console.log('📦 分析 Bundle 大小...\n')

  if (!fs.existsSync(DIST_DIR)) {
    console.error('❌ 错误: dist/assets 目录不存在')
    console.error('请先运行: pnpm build')
    process.exit(1)
  }

  const files = fs.readdirSync(DIST_DIR)
  const jsFiles = files.filter(f => f.endsWith('.js'))
  const cssFiles = files.filter(f => f.endsWith('.css'))

  console.log('JavaScript 文件:')
  console.log('─'.repeat(80))

  let totalJS = 0
  let totalJSGzip = 0

  jsFiles.forEach(file => {
    const analysis = analyzeFile(path.join(DIST_DIR, file))
    totalJS += analysis.size
    totalJSGzip += analysis.gzipSize

    const statusIcon = analysis.gzipSize > SIZE_LIMIT.js ? '⚠️ ' : '✅'
    console.log(`${statusIcon} ${file}`)
    console.log(`   原始大小: ${analysis.sizeFormatted}`)
    console.log(`   Gzip大小: ${analysis.gzipSizeFormatted} (压缩率: ${analysis.compressionRatio})`)
    console.log('')
  })

  console.log('CSS 文件:')
  console.log('─'.repeat(80))

  let totalCSS = 0
  let totalCSSGzip = 0

  cssFiles.forEach(file => {
    const analysis = analyzeFile(path.join(DIST_DIR, file))
    totalCSS += analysis.size
    totalCSSGzip += analysis.gzipSize

    const statusIcon = analysis.gzipSize > SIZE_LIMIT.css ? '⚠️ ' : '✅'
    console.log(`${statusIcon} ${file}`)
    console.log(`   原始大小: ${analysis.sizeFormatted}`)
    console.log(`   Gzip大小: ${analysis.gzipSizeFormatted} (压缩率: ${analysis.compressionRatio})`)
    console.log('')
  })

  console.log('总计:')
  console.log('─'.repeat(80))
  console.log(`JS总大小:  ${formatBytes(totalJS)} (Gzip: ${formatBytes(totalJSGzip)})`)
  console.log(`CSS总大小: ${formatBytes(totalCSS)} (Gzip: ${formatBytes(totalCSSGzip)})`)
  console.log(`总大小:    ${formatBytes(totalJS + totalCSS)} (Gzip: ${formatBytes(totalJSGzip + totalCSSGzip)})`)
  console.log('')

  // 检查是否超过限制
  if (totalJSGzip > SIZE_LIMIT.js) {
    console.log(`⚠️  警告: JS bundle Gzip大小超过限制`)
    console.log(`   当前: ${formatBytes(totalJSGzip)}, 限制: ${formatBytes(SIZE_LIMIT.js)}`)
  } else {
    console.log(`✅ JS bundle大小合格 (${formatBytes(totalJSGzip)} < ${formatBytes(SIZE_LIMIT.js)})`)
  }

  if (totalCSSGzip > SIZE_LIMIT.css) {
    console.log(`⚠️  警告: CSS bundle Gzip大小超过限制`)
    console.log(`   当前: ${formatBytes(totalCSSGzip)}, 限制: ${formatBytes(SIZE_LIMIT.css)}`)
  } else {
    console.log(`✅ CSS bundle大小合格 (${formatBytes(totalCSSGzip)} < ${formatBytes(SIZE_LIMIT.css)})`)
  }
}

analyzeBundles()
