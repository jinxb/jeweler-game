import { motion } from 'framer-motion'
import type { DevelopmentCard as CardType, GemColor } from '@shared/types/game'
import { cn } from '@/lib/utils'

interface DevelopmentCardProps {
  card: CardType
  canAfford?: boolean
  onPurchase?: () => void
}

const GEM_ICONS = {
  white: '⚪',
  blue: '🔵',
  green: '🟢',
  red: '🔴',
  black: '⚫',
  gold: '🟡',
}

const BONUS_COLORS = {
  white: 'bg-gem-white text-slate-900',
  blue: 'bg-gem-blue',
  green: 'bg-gem-green',
  red: 'bg-gem-red',
  black: 'bg-gem-black',
}

export function DevelopmentCard({ card, canAfford, onPurchase }: DevelopmentCardProps) {
  return (
    <motion.div
      className={cn(
        'relative w-32 h-48 rounded-lg border-2 p-3',
        'bg-slate-800/90 backdrop-blur-sm shadow-xl',
        'transition-all duration-200',
        canAfford ? 'border-yellow-400 hover:scale-105 cursor-pointer' : 'border-slate-600'
      )}
      onClick={canAfford ? onPurchase : undefined}
      whileHover={canAfford ? { scale: 1.05, y: -5 } : undefined}
      whileTap={canAfford ? { scale: 0.98 } : undefined}
    >
      {/* 分数 */}
      {card.points > 0 && (
        <div className="absolute top-2 left-2 w-8 h-8 rounded-full bg-yellow-500 text-slate-900 font-bold flex items-center justify-center">
          {card.points}
        </div>
      )}

      {/* 加成宝石 */}
      <div className={cn('absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center', BONUS_COLORS[card.bonus])}>
        <span className="text-xl">{GEM_ICONS[card.bonus]}</span>
      </div>

      {/* 成本 */}
      <div className="absolute bottom-3 left-3 right-3 space-y-1">
        {Object.entries(card.cost).map(([color, count]) => (
          <div key={color} className="flex items-center gap-1 text-xs">
            <span>{GEM_ICONS[color as GemColor]}</span>
            <span className="font-semibold">{count}</span>
          </div>
        ))}
      </div>

      {/* Tier标识 */}
      <div className="absolute bottom-2 right-2 text-xs text-slate-500">
        T{card.tier}
      </div>
    </motion.div>
  )
}
