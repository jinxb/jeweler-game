# @jeweler-game/game-engine

游戏核心引擎包，包含游戏逻辑、规则验证和AI。

## 功能模块

### 核心模块
- **GameEngine**: 游戏引擎，负责游戏流程控制
- **GameRules**: 规则验证器，验证所有游戏动作

### AI模块
- **GreedyAI**: 贪心策略AI（基础）
- **MCTSAI**: 蒙特卡洛树搜索AI（高级，可选）

## 开发指南

所有标记 `TODO` 的方法需要实现，详见各文件注释。

## 测试

```bash
pnpm test
pnpm test:coverage
```
