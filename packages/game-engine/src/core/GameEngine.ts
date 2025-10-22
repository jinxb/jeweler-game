import type {
  GameState,
  GameMode,
  Player,
  DevelopmentCard,
  NobleCard,
  GemPool,
  GameAction,
} from '@jeweler-game/shared'
import {
  generateUUID,
  GEM_COUNTS,
  CARD_TIER_COUNTS,
  NOBLE_COUNT_FORMULA,
  GAME_SETTINGS,
  shuffle,
  randomPick,
  deepClone,
} from '@jeweler-game/shared'
import { GameRules } from './GameRules'
import { CARD_DATA } from '../data/cards'
import { NOBLE_DATA } from '../data/nobles'

/**
 * 游戏引擎 - 核心逻辑
 */
export class GameEngine {
  private cardDecks: {
    tier1: DevelopmentCard[]
    tier2: DevelopmentCard[]
    tier3: DevelopmentCard[]
  }
  private allNobles: NobleCard[]

  constructor() {
    // 加载卡牌数据
    this.cardDecks = {
      tier1: CARD_DATA.tier1,
      tier2: CARD_DATA.tier2,
      tier3: CARD_DATA.tier3,
    }

    // 加载贵族数据
    this.allNobles = NOBLE_DATA
  }

  /**
   * 创建新游戏
   * @param mode 游戏模式
   * @param playerCount 玩家数量
   */
  createGame(mode: GameMode, playerCount: number): GameState {
    // 验证玩家数量
    if (playerCount < GAME_SETTINGS.MIN_PLAYERS || playerCount > GAME_SETTINGS.MAX_PLAYERS) {
      throw new Error(`Invalid player count: ${playerCount}. Must be between ${GAME_SETTINGS.MIN_PLAYERS} and ${GAME_SETTINGS.MAX_PLAYERS}`)
    }

    // 1. 初始化宝石池
    const gemConfig = GEM_COUNTS[playerCount as 2 | 3 | 4]
    const gemPool: GemPool = {
      white: gemConfig.normal,
      blue: gemConfig.normal,
      green: gemConfig.normal,
      red: gemConfig.normal,
      black: gemConfig.normal,
      gold: gemConfig.gold,
    }

    // 2. 初始化卡牌堆并抽取展示卡牌
    const tier1Deck = shuffle([...this.cardDecks.tier1])
    const tier2Deck = shuffle([...this.cardDecks.tier2])
    const tier3Deck = shuffle([...this.cardDecks.tier3])

    const tier1Display = tier1Deck.splice(0, CARD_TIER_COUNTS.tier1)
    const tier2Display = tier2Deck.splice(0, CARD_TIER_COUNTS.tier2)
    const tier3Display = tier3Deck.splice(0, CARD_TIER_COUNTS.tier3)

    // 保存剩余卡牌（用于后续补充）
    this.cardDecks.tier1 = tier1Deck
    this.cardDecks.tier2 = tier2Deck
    this.cardDecks.tier3 = tier3Deck

    // 3. 随机选择贵族
    const nobleCount = NOBLE_COUNT_FORMULA(playerCount)
    const selectedNobles = randomPick(this.allNobles, nobleCount)

    // 4. 创建玩家
    const players: Player[] = Array.from({ length: playerCount }, (_, i) => ({
      id: generateUUID(),
      name: i === 0 ? 'Player' : `AI-${i}`,
      isAI: i > 0,
      gems: { white: 0, blue: 0, green: 0, red: 0, black: 0, gold: 0 },
      cards: [],
      reservedCards: [],
      nobles: [],
      bonuses: {},
      score: 0,
    }))

    // 5. 创建游戏状态
    const gameState: GameState = {
      id: generateUUID(),
      mode,
      status: 'playing',
      players,
      currentPlayerIndex: 0,
      round: 1,
      phase: 'gem_selection',
      gemPool,
      cardTiers: {
        tier1: tier1Display,
        tier2: tier2Display,
        tier3: tier3Display,
      },
      nobles: selectedNobles,
      turnStartTime: Date.now(),
      turnDuration: GAME_SETTINGS.DEFAULT_TURN_DURATION,
      history: [],
    }

    return gameState
  }

  /**
   * 验证游戏动作是否合法
   */
  validateAction(state: GameState, action: GameAction): boolean {
    const rules = new GameRules()
    const currentPlayer = state.players[state.currentPlayerIndex]

    if (!currentPlayer) {
      return false
    }

    switch (action.type) {
      case 'TAKE_GEMS':
        return state.phase === 'gem_selection' && rules.validateGemSelection(state, action.payload.gems)

      case 'PURCHASE_CARD': {
        const card = this.findCard(state, action.payload.cardId)
        if (!card) return false
        return rules.validateCardPurchase(currentPlayer, card, action.payload.payment)
      }

      case 'RESERVE_CARD':
        return rules.validateCardReservation(currentPlayer)

      case 'END_TURN':
        return true

      default:
        return false
    }
  }

  /**
   * 执行游戏动作
   */
  applyAction(state: GameState, action: GameAction): GameState {
    // 深拷贝状态避免修改原对象
    const newState = deepClone(state)
    const currentPlayer = newState.players[newState.currentPlayerIndex]

    if (!currentPlayer) {
      throw new Error('No current player found')
    }

    switch (action.type) {
      case 'TAKE_GEMS':
        this.applyTakeGems(newState, currentPlayer, action.payload.gems)
        newState.phase = 'card_purchase'
        break

      case 'PURCHASE_CARD':
        this.applyPurchaseCard(newState, currentPlayer, action.payload.cardId, action.payload.payment)
        break

      case 'RESERVE_CARD':
        this.applyReserveCard(newState, currentPlayer, action.payload.cardId)
        break

      case 'END_TURN':
        this.applyEndTurn(newState)
        break
    }

    // 记录历史
    newState.history.push({ action, timestamp: Date.now() })

    return newState
  }

  /**
   * 检查游戏是否结束
   */
  checkGameEnd(state: GameState): Player | null {
    // 检查是否有玩家达到15分
    const winner = state.players.find(p => p.score >= GAME_SETTINGS.WINNING_SCORE)

    // 确保所有玩家都玩了相同回合数（当前玩家索引回到0）
    if (winner && state.currentPlayerIndex === 0) {
      return winner
    }

    return null
  }

  /**
   * 查找卡牌
   */
  private findCard(state: GameState, cardId: string): DevelopmentCard | null {
    // 在展示区查找
    for (const tier of [state.cardTiers.tier1, state.cardTiers.tier2, state.cardTiers.tier3]) {
      const card = tier.find(c => c.id === cardId)
      if (card) return card
    }

    // 在当前玩家的保留卡中查找
    const currentPlayer = state.players[state.currentPlayerIndex]
    const reservedCard = currentPlayer?.reservedCards.find(c => c.id === cardId)
    if (reservedCard) return reservedCard

    return null
  }

  /**
   * 执行拿取宝石动作
   */
  private applyTakeGems(state: GameState, player: Player, gems: Partial<GemPool>): void {
    for (const [color, count] of Object.entries(gems)) {
      if (count && count > 0) {
        const gemColor = color as keyof GemPool
        state.gemPool[gemColor] -= count
        player.gems[gemColor] += count
      }
    }
  }

  /**
   * 执行购买卡牌动作
   */
  private applyPurchaseCard(state: GameState, player: Player, cardId: string, payment: Partial<GemPool>): void {
    const card = this.findCard(state, cardId)
    if (!card) {
      throw new Error(`Card not found: ${cardId}`)
    }

    // 支付宝石
    for (const [color, amount] of Object.entries(payment)) {
      if (amount && amount > 0) {
        const gemColor = color as keyof GemPool
        player.gems[gemColor] -= amount
        state.gemPool[gemColor] += amount
      }
    }

    // 获得卡牌
    player.cards.push(card)

    // 更新玩家加成
    const bonusColor = card.bonus as keyof typeof player.bonuses
    player.bonuses[bonusColor] = (player.bonuses[bonusColor] || 0) + 1

    // 计算分数
    player.score += card.points

    // 从展示区或保留区移除卡牌
    this.removeCardFromDisplay(state, player, cardId)

    // 检查并自动获得贵族
    this.checkAndClaimNobles(state, player)
  }

  /**
   * 执行保留卡牌动作
   */
  private applyReserveCard(state: GameState, player: Player, cardId: string): void {
    const card = this.findCard(state, cardId)
    if (!card) {
      throw new Error(`Card not found: ${cardId}`)
    }

    // 先从展示区移除卡牌并补充新卡
    let removed = false
    for (const [tier, cards] of [
      ['tier1', state.cardTiers.tier1],
      ['tier2', state.cardTiers.tier2],
      ['tier3', state.cardTiers.tier3],
    ] as const) {
      const index = cards.findIndex(c => c.id === cardId)
      if (index !== -1) {
        cards.splice(index, 1)

        // 从对应的卡牌堆补充
        const deck = this.cardDecks[tier]
        if (deck.length > 0) {
          const newCard = deck.shift()
          if (newCard) {
            cards.push(newCard)
          }
        }
        removed = true
        break
      }
    }

    if (!removed) {
      throw new Error(`Card ${cardId} not found in display area`)
    }

    // 保留卡牌
    player.reservedCards.push(card)

    // 获得1个金宝石（如果还有的话）
    if (state.gemPool.gold > 0) {
      state.gemPool.gold -= 1
      player.gems.gold += 1
    }
  }

  /**
   * 执行结束回合动作
   */
  private applyEndTurn(state: GameState): void {
    // 切换到下一位玩家
    state.currentPlayerIndex = (state.currentPlayerIndex + 1) % state.players.length

    // 重置阶段
    state.phase = 'gem_selection'

    // 更新回合数
    if (state.currentPlayerIndex === 0) {
      state.round += 1
    }

    // 重置回合开始时间
    state.turnStartTime = Date.now()
  }

  /**
   * 从展示区移除卡牌并补充新卡
   */
  private removeCardFromDisplay(state: GameState, player: Player, cardId: string): void {
    // 检查是否在保留卡中
    const reservedIndex = player.reservedCards.findIndex(c => c.id === cardId)
    if (reservedIndex !== -1) {
      player.reservedCards.splice(reservedIndex, 1)
      return
    }

    // 从展示区移除并补充新卡
    for (const [tier, cards] of [
      ['tier1', state.cardTiers.tier1],
      ['tier2', state.cardTiers.tier2],
      ['tier3', state.cardTiers.tier3],
    ] as const) {
      const index = cards.findIndex(c => c.id === cardId)
      if (index !== -1) {
        cards.splice(index, 1)

        // 从对应的卡牌堆补充
        const deck = this.cardDecks[tier]
        if (deck.length > 0) {
          const newCard = deck.shift()
          if (newCard) {
            cards.push(newCard)
          }
        }
        return
      }
    }
  }

  /**
   * 检查并自动获得贵族
   */
  private checkAndClaimNobles(state: GameState, player: Player): void {
    const rules = new GameRules()

    for (let i = state.nobles.length - 1; i >= 0; i--) {
      const noble = state.nobles[i]
      if (noble && rules.canClaimNoble(player, noble)) {
        // 获得贵族
        player.nobles.push(noble)
        player.score += noble.points

        // 从可用贵族中移除
        state.nobles.splice(i, 1)
      }
    }
  }
}
