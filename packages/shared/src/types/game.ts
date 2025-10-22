import { z } from 'zod'

/**
 * 宝石颜色枚举
 */
export const GemColor = z.enum([
  'white',
  'blue',
  'green',
  'red',
  'black',
  'gold', // 万能宝石
])
export type GemColor = z.infer<typeof GemColor>

/**
 * 宝石池
 */
export const GemPool = z.object({
  white: z.number().min(0).max(7),
  blue: z.number().min(0).max(7),
  green: z.number().min(0).max(7),
  red: z.number().min(0).max(7),
  black: z.number().min(0).max(7),
  gold: z.number().min(0).max(5),
})
export type GemPool = z.infer<typeof GemPool>

/**
 * 发展卡
 */
export const DevelopmentCard = z.object({
  id: z.string().uuid(),
  tier: z.number().int().min(1).max(3),
  points: z.number().int().min(0).max(5),
  bonus: GemColor.exclude(['gold']),
  cost: GemPool.partial(),
  imageUrl: z.string().url().optional(),
})
export type DevelopmentCard = z.infer<typeof DevelopmentCard>

/**
 * 贵族卡
 */
export const NobleCard = z.object({
  id: z.string().uuid(),
  points: z.literal(3),
  requirements: z.record(GemColor.exclude(['gold']), z.number().min(0)),
})
export type NobleCard = z.infer<typeof NobleCard>

/**
 * 玩家数据
 */
export const Player = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(20),
  isAI: z.boolean(),
  gems: GemPool,
  cards: z.array(DevelopmentCard),
  reservedCards: z.array(DevelopmentCard).max(3),
  nobles: z.array(NobleCard),
  bonuses: GemPool.partial(),
  score: z.number().int().min(0),
})
export type Player = z.infer<typeof Player>

/**
 * 游戏模式
 */
export const GameMode = z.enum(['single', 'lan', 'online'])
export type GameMode = z.infer<typeof GameMode>

/**
 * 游戏状态
 */
export const GameStatus = z.enum(['waiting', 'playing', 'paused', 'finished'])
export type GameStatus = z.infer<typeof GameStatus>

/**
 * 游戏阶段
 */
export const GamePhase = z.enum(['gem_selection', 'card_purchase'])
export type GamePhase = z.infer<typeof GamePhase>

/**
 * 游戏状态
 */
export const GameState = z.object({
  id: z.string().uuid(),
  mode: GameMode,
  status: GameStatus,
  players: z.array(Player).min(2).max(4),
  currentPlayerIndex: z.number().int().min(0),
  round: z.number().int().min(1),
  phase: GamePhase,
  gemPool: GemPool,
  cardTiers: z.object({
    tier1: z.array(DevelopmentCard).length(4),
    tier2: z.array(DevelopmentCard).length(4),
    tier3: z.array(DevelopmentCard).length(4),
  }),
  nobles: z.array(NobleCard),
  winner: Player.optional(),
  turnStartTime: z.number(),
  turnDuration: z.number().default(60000),
  history: z.array(z.any()),
})
export type GameState = z.infer<typeof GameState>

/**
 * 游戏动作
 */
export const GameAction = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('TAKE_GEMS'),
    payload: z.object({
      gems: GemPool.partial(),
    }),
  }),
  z.object({
    type: z.literal('PURCHASE_CARD'),
    payload: z.object({
      cardId: z.string().uuid(),
      payment: GemPool.partial(),
    }),
  }),
  z.object({
    type: z.literal('RESERVE_CARD'),
    payload: z.object({
      cardId: z.string().uuid(),
    }),
  }),
  z.object({
    type: z.literal('END_TURN'),
    payload: z.object({}),
  }),
])
export type GameAction = z.infer<typeof GameAction>
