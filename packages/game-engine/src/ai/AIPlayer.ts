import type { GameState, GameAction, Player, DevelopmentCard, GemPool } from '@jeweler-game/shared'
import { GameRules } from '../core/GameRules'

/**
 * AI玩家接口
 */
export interface AIPlayer {
  /**
   * 选择下一步动作
   */
  selectAction(gameState: GameState, player: Player): GameAction
}

/**
 * 贪心策略AI
 */
export class GreedyAI implements AIPlayer {
  private rules = new GameRules()

  selectAction(gameState: GameState, player: Player): GameAction {
    // 策略优先级:
    // 1. 如果能买得起高分卡牌，优先购买
    // 2. 如果能买得起性价比高的卡牌，购买
    // 3. 收集缺少的宝石
    // 4. 如果什么都做不了，结束回合

    // 尝试购买卡牌（从展示区和保留卡）
    const affordableCards = this.getAffordableCards(gameState, player)
    if (affordableCards.length > 0) {
      // 按价值排序选择最佳卡牌
      const bestCard = this.selectBestCard(affordableCards, player)
      const payment = this.calculatePayment(player, bestCard)

      // 验证购买动作是否有效
      if (this.rules.validateCardPurchase(player, bestCard, payment)) {
        return {
          type: 'PURCHASE_CARD',
          payload: { cardId: bestCard.id, payment },
        }
      }
    }

    // 尝试拿宝石
    if (gameState.phase === 'gem_selection') {
      const gems = this.selectGems(gameState, player)
      if (gems) {
        return { type: 'TAKE_GEMS', payload: { gems } }
      }
    }

    // 尝试保留高价值卡牌
    if (player.reservedCards.length < 3) {
      const cardToReserve = this.selectCardToReserve(gameState, player)
      if (cardToReserve) {
        return { type: 'RESERVE_CARD', payload: { cardId: cardToReserve.id } }
      }
    }

    // 结束回合
    return { type: 'END_TURN', payload: {} }
  }

  /**
   * 获取可购买的卡牌
   */
  private getAffordableCards(gameState: GameState, player: Player): DevelopmentCard[] {
    const allCards: DevelopmentCard[] = [
      ...gameState.cardTiers.tier1,
      ...gameState.cardTiers.tier2,
      ...gameState.cardTiers.tier3,
      ...player.reservedCards,
    ]

    return allCards.filter(card => this.canAffordCard(player, card))
  }

  /**
   * 检查是否能买得起卡牌
   */
  private canAffordCard(player: Player, card: DevelopmentCard): boolean {
    let goldNeeded = 0
    const cardCost = card.cost || {}

    // 检查cost是否为空或所有cost都是0（无效的mock卡）
    const totalCost = Object.values(cardCost).reduce((sum, c) => sum + c, 0)
    if (totalCost === 0) {
      return false // 忽略无效的空cost卡牌
    }

    for (const color of ['white', 'blue', 'green', 'red', 'black'] as const) {
      const cost = cardCost[color] || 0
      const bonus = player.bonuses[color] || 0
      const gems = player.gems[color] || 0

      const costAfterBonus = Math.max(0, cost - bonus)
      const gemsNeeded = Math.max(0, costAfterBonus - gems)

      goldNeeded += gemsNeeded
    }

    return goldNeeded <= (player.gems.gold || 0)
  }

  /**
   * 选择最佳卡牌
   */
  private selectBestCard(cards: DevelopmentCard[], player: Player): DevelopmentCard {
    return cards.reduce((best, card) => {
      const bestScore = this.evaluateCard(best, player)
      const cardScore = this.evaluateCard(card, player)
      return cardScore > bestScore ? card : best
    })
  }

  /**
   * 评估卡牌价值
   */
  private evaluateCard(card: DevelopmentCard, player: Player): number {
    // 评分因素:
    // - 卡牌分数 (权重高)
    // - 加成颜色稀缺度
    // - 性价比 (分数/成本)
    let score = card.points * 10

    // 加成价值
    const bonusValue = this.calculateBonusValue(card.bonus, player)
    score += bonusValue * 5

    // 性价比
    const totalCost = Object.values(card.cost || {}).reduce((a, b) => a + b, 0)
    const costEfficiency = totalCost > 0 ? card.points / totalCost : card.points
    score += costEfficiency * 3

    // Tier3的卡牌额外加分
    if (card.tier === 3) {
      score += 5
    }

    return score
  }

  /**
   * 计算加成价值
   */
  private calculateBonusValue(bonus: string, player: Player): number {
    const bonusColor = bonus as keyof typeof player.bonuses
    const currentBonus = player.bonuses[bonusColor] || 0

    // 如果该颜色加成少，价值更高
    return 5 - currentBonus
  }

  /**
   * 计算支付方式
   */
  private calculatePayment(player: Player, card: DevelopmentCard): Partial<GemPool> {
    const payment: Partial<GemPool> = {}
    let goldNeeded = 0
    const cardCost = card.cost || {}

    for (const color of ['white', 'blue', 'green', 'red', 'black'] as const) {
      const cost = cardCost[color] || 0
      const bonus = player.bonuses[color] || 0
      const gems = player.gems[color] || 0

      const costAfterBonus = Math.max(0, cost - bonus)
      const gemsToSpend = Math.min(costAfterBonus, gems)

      if (gemsToSpend > 0) {
        payment[color] = gemsToSpend
      }

      const remaining = costAfterBonus - gemsToSpend
      if (remaining > 0) {
        goldNeeded += remaining
      }
    }

    if (goldNeeded > 0) {
      payment.gold = goldNeeded
    }

    return payment
  }

  /**
   * 选择宝石
   */
  private selectGems(gameState: GameState, player: Player): Partial<GemPool> | null {
    // 策略1: 如果某种颜色有4个以上，考虑拿2个
    const abundantColor = this.findAbundantColor(gameState)
    if (abundantColor && this.shouldTakeTwoGems(player, abundantColor)) {
      const gems: Partial<GemPool> = { [abundantColor]: 2 }
      if (this.rules.validateGemSelection(gameState, gems)) {
        return gems
      }
    }

    // 策略2: 拿3个最缺的颜色
    const neededColors = this.findNeededColors(gameState, player)
    if (neededColors.length >= 3) {
      const gems: Partial<GemPool> = {
        [neededColors[0]!]: 1,
        [neededColors[1]!]: 1,
        [neededColors[2]!]: 1,
      }
      if (this.rules.validateGemSelection(gameState, gems)) {
        return gems
      }
    }

    // 策略3: 拿任意可用的宝石
    const availableColors = (['white', 'blue', 'green', 'red', 'black'] as const).filter(
      color => gameState.gemPool[color] > 0
    )

    if (availableColors.length >= 3) {
      const gems: Partial<GemPool> = {
        [availableColors[0]!]: 1,
        [availableColors[1]!]: 1,
        [availableColors[2]!]: 1,
      }
      if (this.rules.validateGemSelection(gameState, gems)) {
        return gems
      }
    }

    // 策略4: 如果只有2个颜色可用，尝试拿2个相同的
    if (availableColors.length >= 1) {
      const color = availableColors[0]!
      if (gameState.gemPool[color] >= 4) {
        const gems: Partial<GemPool> = { [color]: 2 }
        if (this.rules.validateGemSelection(gameState, gems)) {
          return gems
        }
      }
    }

    // 策略5: 尝试拿2个不同颜色（虽然不符合规则，但作为fallback）
    if (availableColors.length >= 2) {
      // 尝试找一个有4个的颜色拿2个
      for (const color of availableColors) {
        if (gameState.gemPool[color] >= 4) {
          const gems: Partial<GemPool> = { [color]: 2 }
          if (this.rules.validateGemSelection(gameState, gems)) {
            return gems
          }
        }
      }
    }

    return null
  }

  /**
   * 查找有4个以上的颜色
   */
  private findAbundantColor(gameState: GameState): keyof GemPool | null {
    for (const color of ['white', 'blue', 'green', 'red', 'black'] as const) {
      if (gameState.gemPool[color] >= 4) {
        return color
      }
    }
    return null
  }

  /**
   * 是否应该拿2个相同颜色的宝石
   */
  private shouldTakeTwoGems(player: Player, color: keyof GemPool): boolean {
    // 如果玩家该颜色宝石少于2个，可以考虑拿2个
    return (player.gems[color] || 0) < 2
  }

  /**
   * 查找最缺的颜色
   */
  private findNeededColors(gameState: GameState, player: Player): Array<keyof GemPool> {
    const colors: Array<keyof GemPool> = ['white', 'blue', 'green', 'red', 'black']

    // 按缺口排序（考虑未来可能购买的卡牌成本）
    return colors
      .filter(color => gameState.gemPool[color] > 0)
      .sort((a, b) => {
        const aGap = this.calculateColorGap(player, a)
        const bGap = this.calculateColorGap(player, b)
        return bGap - aGap
      })
  }

  /**
   * 计算颜色缺口
   */
  private calculateColorGap(player: Player, color: keyof GemPool): number {
    const currentGems = player.gems[color] || 0
    const currentBonus = player.bonuses[color] || 0

    // 理想状态：每种颜色至少3个（宝石+加成）
    const target = 3
    return Math.max(0, target - currentGems - currentBonus)
  }

  /**
   * 选择要保留的卡牌
   */
  private selectCardToReserve(gameState: GameState, player: Player): DevelopmentCard | null {
    // 保留tier3的高分卡牌
    const tier3Cards = gameState.cardTiers.tier3.filter(card => card.points >= 4)

    if (tier3Cards.length > 0) {
      return tier3Cards.reduce((best, card) => {
        return this.evaluateCard(card, player) > this.evaluateCard(best, player) ? card : best
      })
    }

    return null
  }
}

/**
 * 蒙特卡洛树搜索AI（高级）
 */
export class MCTSAI implements AIPlayer {
  selectAction(gameState: GameState, player: Player): GameAction {
    // TODO: 实现MCTS算法
    throw new Error('MCTSAI.selectAction() - 待实现')
  }
}
