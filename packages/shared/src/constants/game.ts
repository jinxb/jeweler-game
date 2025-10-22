/**
 * 游戏常量
 */

// 宝石数量配置
export const GEM_COUNTS = {
  2: { normal: 4, gold: 5 },
  3: { normal: 5, gold: 5 },
  4: { normal: 7, gold: 5 },
} as const

// 卡牌层级数量
export const CARD_TIER_COUNTS = {
  tier1: 4,
  tier2: 4,
  tier3: 4,
} as const

// 贵族数量 = 玩家数 + 1
export const NOBLE_COUNT_FORMULA = (playerCount: number) => playerCount + 1

// 游戏设置
export const GAME_SETTINGS = {
  MAX_RESERVED_CARDS: 3,
  MAX_GEMS_PER_PLAYER: 10,
  WINNING_SCORE: 15,
  DEFAULT_TURN_DURATION: 60000, // 60秒
  MAX_PLAYERS: 4,
  MIN_PLAYERS: 2,
} as const

// WebSocket事件
export const WS_EVENTS = {
  // 客户端 -> 服务端
  JOIN_ROOM: 'joinRoom',
  LEAVE_ROOM: 'leaveRoom',
  GAME_ACTION: 'gameAction',
  CHAT_MESSAGE: 'chatMessage',

  // 服务端 -> 客户端
  ROOM_JOINED: 'roomJoined',
  ROOM_LEFT: 'roomLeft',
  STATE_UPDATE: 'stateUpdate',
  PLAYER_JOINED: 'playerJoined',
  PLAYER_LEFT: 'playerLeft',
  GAME_STARTED: 'gameStarted',
  GAME_ENDED: 'gameEnded',
  ERROR: 'error',
  CHAT_RECEIVED: 'chatReceived',
} as const
