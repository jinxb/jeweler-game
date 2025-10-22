import { DevelopmentCard } from './DevelopmentCard'
import { NobleCard } from './NobleCard'
import { useGameStore } from '@/stores/gameStore'

export function CardArea() {
  const gameState = useGameStore(state => state.gameState)
  const executeAction = useGameStore(state => state.executeAction)
  const getCurrentPlayer = useGameStore(state => state.getCurrentPlayer)
  const canPerformAction = useGameStore(state => state.canPerformAction)

  if (!gameState) return null

  const currentPlayer = getCurrentPlayer()
  if (!currentPlayer) return null

  const { cardTiers, nobles } = gameState

  const handlePurchase = (cardId: string) => {
    // 简化处理：让GameEngine计算支付
    const action = {
      type: 'PURCHASE_CARD' as const,
      payload: {
        cardId,
        payment: {}, // GameEngine会自动计算最优支付
      },
    }

    if (canPerformAction(action)) {
      executeAction(action)
    }
  }

  const canAffordCard = (card: any) => {
    // 简单检查：使用canPerformAction验证
    const action = {
      type: 'PURCHASE_CARD' as const,
      payload: {
        cardId: card.id,
        payment: {},
      },
    }
    return canPerformAction(action)
  }

  const canClaimNoble = (noble: any) => {
    // 检查是否满足贵族要求
    return Object.entries(noble.requirements).every(([color, required]) => {
      const bonus = currentPlayer.bonuses[color as keyof typeof currentPlayer.bonuses] || 0
      return bonus >= (required as number)
    })
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-center">游戏区域</h3>

      {/* 贵族卡 */}
      {nobles.length > 0 && (
        <div>
          <div className="text-sm text-slate-400 mb-2">贵族</div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {nobles.map(noble => (
              <NobleCard
                key={noble.id}
                card={noble}
                canClaim={canClaimNoble(noble)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Tier 3 */}
      <div>
        <div className="text-sm text-slate-400 mb-2">Tier 3 - 高级卡牌</div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {cardTiers.tier3.map(card => (
            <DevelopmentCard
              key={card.id}
              card={card}
              canAfford={canAffordCard(card)}
              onPurchase={() => handlePurchase(card.id)}
            />
          ))}
        </div>
      </div>

      {/* Tier 2 */}
      <div>
        <div className="text-sm text-slate-400 mb-2">Tier 2 - 中级卡牌</div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {cardTiers.tier2.map(card => (
            <DevelopmentCard
              key={card.id}
              card={card}
              canAfford={canAffordCard(card)}
              onPurchase={() => handlePurchase(card.id)}
            />
          ))}
        </div>
      </div>

      {/* Tier 1 */}
      <div>
        <div className="text-sm text-slate-400 mb-2">Tier 1 - 初级卡牌</div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {cardTiers.tier1.map(card => (
            <DevelopmentCard
              key={card.id}
              card={card}
              canAfford={canAffordCard(card)}
              onPurchase={() => handlePurchase(card.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
