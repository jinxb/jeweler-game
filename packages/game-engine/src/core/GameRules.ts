import type { GameState, Player, GemPool, DevelopmentCard, NobleCard } from '@jeweler-game/shared'
import { GAME_SETTINGS } from '@jeweler-game/shared'

/**
 * 游戏规则验证器
 */
export class GameRules {
  /**
   * 验证选择宝石是否合法
   *
   * 规则:
   * 1. 可以拿3个不同颜色的宝石
   * 2. 可以拿2个相同颜色的宝石（该颜色至少有4个）
   * 3. 不能直接拿黄金宝石
   */
  validateGemSelection(state: GameState, gems: Partial<GemPool>): boolean {
    // 不能拿金宝石
    if (gems.gold && gems.gold > 0) {
      return false
    }

    // 计算选择的颜色和总数
    const selectedColors = Object.entries(gems)
      .filter(([color, count]) => color !== 'gold' && count && count > 0)
      .map(([color]) => color as keyof GemPool)

    const totalGems = selectedColors.reduce((sum, color) => sum + (gems[color] || 0), 0)

    // 规则1: 拿3个不同颜色的宝石
    if (selectedColors.length === 3 && totalGems === 3) {
      // 检查宝石池是否有足够数量
      for (const color of selectedColors) {
        if (state.gemPool[color] < (gems[color] || 0)) {
          return false
        }
        // 每个颜色只能拿1个
        if (gems[color] !== 1) {
          return false
        }
      }
      return true
    }

    // 规则2: 拿2个相同颜色的宝石（该颜色至少有4个）
    if (selectedColors.length === 1 && totalGems === 2) {
      const color = selectedColors[0]
      if (!color) return false
      return state.gemPool[color] >= 4
    }

    return false
  }

  /**
   * 验证购买卡牌是否合法
   */
  validateCardPurchase(
    player: Player,
    card: DevelopmentCard,
    payment: Partial<GemPool>
  ): boolean {
    // 计算玩家实际拥有的资源（宝石 + 卡牌加成）
    const availableResources: Partial<Record<keyof GemPool, number>> = { ...player.gems }

    // 检查是否能支付（考虑卡牌加成）
    let goldNeeded = 0
    const cardCost = card.cost || {}

    for (const color of ['white', 'blue', 'green', 'red', 'black'] as const) {
      const cost = cardCost[color] || 0
      const bonus = player.bonuses[color] || 0
      const gems = player.gems[color] || 0

      // 加成可以抵消成本
      const costAfterBonus = Math.max(0, cost - bonus)

      // 需要支付的宝石数量
      const gemsNeeded = Math.max(0, costAfterBonus - gems)

      if (gemsNeeded > 0) {
        goldNeeded += gemsNeeded
      }
    }

    // 金宝石不够
    if (goldNeeded > (player.gems.gold || 0)) {
      return false
    }

    // 验证payment是否正确
    let totalPayment = 0
    let goldPayment = 0

    for (const color of ['white', 'blue', 'green', 'red', 'black', 'gold'] as const) {
      const paymentAmount = payment[color] || 0
      totalPayment += paymentAmount

      if (color === 'gold') {
        goldPayment = paymentAmount
        continue
      }

      // 检查是否超过玩家拥有的宝石
      if (paymentAmount > (player.gems[color] || 0)) {
        return false
      }

      // 检查支付是否超过成本
      const cost = cardCost[color] || 0
      const bonus = player.bonuses[color] || 0
      const costAfterBonus = Math.max(0, cost - bonus)

      if (paymentAmount > costAfterBonus) {
        return false
      }
    }

    // 检查金宝石支付是否正确
    if (goldPayment !== goldNeeded) {
      return false
    }

    return true
  }

  /**
   * 验证保留卡牌是否合法
   */
  validateCardReservation(player: Player): boolean {
    return player.reservedCards.length < GAME_SETTINGS.MAX_RESERVED_CARDS
  }

  /**
   * 检查玩家是否可以获得贵族
   */
  canClaimNoble(player: Player, noble: NobleCard): boolean {
    const requirements = noble.requirements || {}

    for (const [color, required] of Object.entries(requirements)) {
      const bonus = player.bonuses[color as keyof typeof player.bonuses] || 0
      if (bonus < required) {
        return false
      }
    }

    return true
  }

  /**
   * 检查玩家宝石是否超过10个
   */
  checkGemLimit(player: Player): boolean {
    const totalGems = Object.values(player.gems).reduce((sum, count) => sum + count, 0)
    return totalGems <= GAME_SETTINGS.MAX_GEMS_PER_PLAYER
  }
}
