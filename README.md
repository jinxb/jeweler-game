# 🎮 宝石商人 (Jeweler Game)

> 支持单机/局域网/在线多人的跨平台卡牌游戏

[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61dafb.svg)](https://reactjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10-e0234e.svg)](https://nestjs.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

## 📋 项目概览

本项目是经典桌游"宝石商人"(Splendor)的完整线上实现，支持：

- ✅ **单机模式** - 与AI对战，无需网络
- ✅ **局域网P2P** - 同一WiFi下与好友对战
- ✅ **在线多人** - 全球玩家匹配
- ✅ **跨平台** - Web / iOS / Android

## 🏗️ 技术栈

- **前端**: React 18 + TypeScript + Vite + TailwindCSS
- **后端**: NestJS + TypeScript + Prisma
- **数据库**: PostgreSQL + Redis
- **实时通信**: Socket.io + WebRTC
- **移动端**: Capacitor
- **测试**: Vitest + Playwright + k6
- **部署**: Docker + GitHub Actions

## 🚀 快速开始

### 前置要求

- Node.js >= 20.0.0
- pnpm >= 8.0.0
- Docker & Docker Compose

### 安装

```bash
# 克隆项目
git clone https://github.com/yourname/jeweler-game.git
cd jeweler-game

# 安装依赖
pnpm install

# 复制环境变量
cp .env.example .env

# 启动数据库
docker-compose up -d postgres redis

# 数据库迁移
pnpm --filter server prisma migrate dev

# 启动开发服务器
pnpm dev
```

### 访问应用

- 前端: http://localhost:5173
- 后端: http://localhost:3000
- API文档: http://localhost:3000/api

## 📦 项目结构

```
jeweler-game/
├─ packages/
│  ├─ shared/           # 共享类型和工具
│  ├─ game-engine/      # 游戏核心引擎
│  ├─ web-client/       # Web前端
│  └─ server/           # 后端服务
├─ apps/
│  └─ mobile/           # 移动端配置
├─ docs/                # 文档
└─ docker/              # Docker配置
```

## 🔧 常用命令

```bash
# 开发
pnpm dev                          # 启动所有服务
pnpm --filter web-client dev      # 只启动前端
pnpm --filter server dev          # 只启动后端

# 构建
pnpm build                        # 构建所有包

# 测试
pnpm test                         # 运行所有测试
pnpm test:unit                    # 单元测试
pnpm test:e2e                     # E2E测试
pnpm test:coverage                # 测试覆盖率

# 代码质量
pnpm lint                         # 代码检查
pnpm format                       # 代码格式化
pnpm type-check                   # 类型检查
```

## 📖 文档

详细文档请查看 [docs/](./docs/) 目录：

- [架构设计](./docs/architecture/overview.md)
- [开发指南](./docs/development/setup.md)
- [API文档](./docs/api/README.md)
- [部署指南](./docs/deployment/README.md)

## 🤝 贡献指南

请查看 [CONTRIBUTING.md](./CONTRIBUTING.md)

## 📄 许可证

[MIT](./LICENSE)
