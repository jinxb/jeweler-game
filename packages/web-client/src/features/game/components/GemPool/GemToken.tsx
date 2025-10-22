import { motion } from 'framer-motion'
import type { GemColor } from '@shared/types/game'
import { cn } from '@/lib/utils'

interface GemTokenProps {
  color: Exclude<GemColor, 'gold'>
  count: number
  selected?: number
  onSelect?: () => void
  disabled?: boolean
}

const GEM_COLORS = {
  white: 'bg-gem-white text-slate-900',
  blue: 'bg-gem-blue text-white',
  green: 'bg-gem-green text-white',
  red: 'bg-gem-red text-white',
  black: 'bg-gem-black text-white',
}

export function GemToken({ color, count, selected = 0, onSelect, disabled }: GemTokenProps) {
  const canSelect = !disabled && count > 0

  return (
    <motion.button
      className={cn(
        'relative w-16 h-16 sm:w-20 sm:h-20 rounded-full font-bold text-base sm:text-lg shadow-lg',
        'transition-all duration-200',
        GEM_COLORS[color],
        canSelect && 'hover:scale-110 hover:shadow-xl cursor-pointer',
        disabled && 'opacity-50 cursor-not-allowed',
        selected > 0 && 'ring-2 sm:ring-4 ring-yellow-400 ring-offset-1 sm:ring-offset-2 ring-offset-slate-900'
      )}
      onClick={canSelect ? onSelect : undefined}
      disabled={disabled}
      whileTap={canSelect ? { scale: 0.95 } : undefined}
      whileHover={canSelect ? { scale: 1.1 } : undefined}
    >
      {/* 数量显示 */}
      <div className="flex flex-col items-center justify-center">
        <span className="text-xl sm:text-2xl font-bold">{count}</span>
        {selected > 0 && (
          <motion.span
            className="absolute -top-1 sm:-top-2 -right-1 sm:-right-2 bg-yellow-400 text-slate-900 rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            +{selected}
          </motion.span>
        )}
      </div>

      {/* 宝石名称 */}
      <div className="absolute -bottom-5 sm:-bottom-6 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs text-slate-400 whitespace-nowrap">
        {color.toUpperCase()}
      </div>
    </motion.button>
  )
}
