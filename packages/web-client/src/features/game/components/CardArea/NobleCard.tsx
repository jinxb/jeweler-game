import { motion } from 'framer-motion'
import type { NobleCard as NobleCardType, GemColor } from '@shared/types/game'
import { cn } from '@/lib/utils'

interface NobleCardProps {
  card: NobleCardType
  canClaim?: boolean
}

const GEM_ICONS = {
  white: '⚪',
  blue: '🔵',
  green: '🟢',
  red: '🔴',
  black: '⚫',
  gold: '🟡',
}

export function NobleCard({ card, canClaim }: NobleCardProps) {
  return (
    <motion.div
      className={cn(
        'relative w-28 h-36 rounded-lg border-2 p-3',
        'bg-gradient-to-br from-purple-900/90 to-purple-700/90 backdrop-blur-sm shadow-xl',
        'transition-all duration-200',
        canClaim ? 'border-yellow-400 ring-2 ring-yellow-400' : 'border-purple-600'
      )}
      whileHover={{ scale: 1.05, y: -5 }}
      animate={canClaim ? { boxShadow: '0 0 20px rgba(250, 204, 21, 0.5)' } : {}}
    >
      {/* 贵族图标 */}
      <div className="text-center mb-2">
        <span className="text-3xl">👑</span>
      </div>

      {/* 分数 */}
      <div className="text-center mb-2">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-yellow-500 text-slate-900 font-bold text-lg">
          {card.points}
        </div>
      </div>

      {/* 要求 */}
      <div className="space-y-1">
        {Object.entries(card.requirements).map(([color, count]) => (
          <div key={color} className="flex items-center gap-1 text-xs text-white">
            <span>{GEM_ICONS[color as GemColor]}</span>
            <span className="font-semibold">{count}</span>
          </div>
        ))}
      </div>

      {/* 可领取提示 */}
      {canClaim && (
        <motion.div
          className="absolute -top-2 -right-2 bg-yellow-400 text-slate-900 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold"
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{ duration: 0.5 }}
        >
          ✓
        </motion.div>
      )}
    </motion.div>
  )
}
