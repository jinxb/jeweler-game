import type { Player } from '@shared/types/game'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/Card'

interface PlayerPanelProps {
  player: Player
  isCurrentTurn: boolean
}

const GEM_ICONS = {
  white: '⚪',
  blue: '🔵',
  green: '🟢',
  red: '🔴',
  black: '⚫',
  gold: '🟡',
}

export function PlayerPanel({ player, isCurrentTurn }: PlayerPanelProps) {
  const totalGems = Object.values(player.gems).reduce((a, b) => a + b, 0)

  return (
    <Card
      className={cn(
        'p-3 sm:p-4 transition-all',
        isCurrentTurn && 'ring-2 sm:ring-4 ring-yellow-400'
      )}
    >
      {/* 玩家信息 */}
      <div className="flex items-center justify-between mb-2 sm:mb-3 gap-2">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-base sm:text-lg truncate">{player.name}</h4>
          {player.isAI && (
            <span className="text-[10px] sm:text-xs text-slate-400">AI玩家</span>
          )}
        </div>
        <div className="text-2xl sm:text-3xl font-bold text-yellow-400 shrink-0">
          {player.score}分
        </div>
      </div>

      {/* 宝石 */}
      <div className="mb-2 sm:mb-3">
        <div className="text-[10px] sm:text-xs text-slate-400 mb-1">拥有的宝石 ({totalGems}/10)</div>
        <div className="flex gap-1 sm:gap-2 flex-wrap">
          {Object.entries(player.gems).map(([color, count]) => (
            count > 0 && (
              <div key={color} className="flex items-center gap-0.5 sm:gap-1 bg-slate-700 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs sm:text-sm">
                <span className="text-sm sm:text-base">{GEM_ICONS[color as keyof typeof GEM_ICONS]}</span>
                <span className="font-semibold">{count}</span>
              </div>
            )
          ))}
        </div>
      </div>

      {/* 卡牌加成 */}
      {Object.keys(player.bonuses).length > 0 && (
        <div className="mb-2 sm:mb-3">
          <div className="text-[10px] sm:text-xs text-slate-400 mb-1">卡牌加成</div>
          <div className="flex gap-1 sm:gap-2 flex-wrap">
            {Object.entries(player.bonuses).map(([color, count]) => (
              count > 0 && (
                <div key={color} className="flex items-center gap-0.5 sm:gap-1 bg-slate-700 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded border border-yellow-500/30 text-xs sm:text-sm">
                  <span className="text-sm sm:text-base">{GEM_ICONS[color as keyof typeof GEM_ICONS]}</span>
                  <span className="font-semibold text-yellow-300">+{count}</span>
                </div>
              )
            ))}
          </div>
        </div>
      )}

      {/* 已购卡牌数量 */}
      <div className="mt-2 sm:mt-3 text-[10px] sm:text-xs text-slate-400 flex gap-2 sm:gap-3">
        <span className="whitespace-nowrap">卡牌: {player.cards.length}</span>
        <span className="whitespace-nowrap">保留: {player.reservedCards.length}/3</span>
        <span className="whitespace-nowrap">贵族: {player.nobles.length}</span>
      </div>
    </Card>
  )
}
