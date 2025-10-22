import { useState } from 'react'
import { motion } from 'framer-motion'
import type { GemColor, GemPool as GemPoolType } from '@shared/types/game'
import { useGameStore } from '@/stores/gameStore'
import { GemToken } from './GemToken'
import { Button } from '@/components/ui/Button'

export function GemPool() {
  const gameState = useGameStore(state => state.gameState)
  const executeAction = useGameStore(state => state.executeAction)
  const canPerformAction = useGameStore(state => state.canPerformAction)

  const [selectedGems, setSelectedGems] = useState<Partial<GemPoolType>>({})

  if (!gameState) return null

  const { gemPool, phase } = gameState
  const isGemPhase = phase === 'gem_selection'
  const totalSelected = Object.values(selectedGems).reduce((a, b) => a + (b || 0), 0)

  const handleGemClick = (color: Exclude<GemColor, 'gold'>) => {
    const current = selectedGems[color] || 0
    const available = gemPool[color]

    setSelectedGems(prev => {
      const newSelection = { ...prev }

      // 如果已选中，取消选择
      if (current > 0) {
        delete newSelection[color]
        return newSelection
      }

      // 检查规则
      const selectedColors = Object.keys(newSelection).length
      const totalGems = Object.values(newSelection).reduce((a, b) => a + b, 0)

      // 规则1: 3个不同颜色
      if (selectedColors < 3 && totalGems < 3) {
        newSelection[color] = 1
      }

      // 规则2: 2个相同颜色（需要至少4个）
      if (selectedColors === 0 && available >= 4 && totalGems < 2) {
        newSelection[color] = (newSelection[color] || 0) + 1
      }

      return newSelection
    })
  }

  const handleConfirm = () => {
    const action = {
      type: 'TAKE_GEMS' as const,
      payload: { gems: selectedGems },
    }

    if (canPerformAction(action)) {
      executeAction(action)
      setSelectedGems({})
    }
  }

  const handleCancel = () => {
    setSelectedGems({})
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* 标题 */}
      <div className="text-center">
        <h3 className="text-lg sm:text-xl font-semibold">宝石池</h3>
        {isGemPhase && (
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            选择宝石（3个不同 或 2个相同）
          </p>
        )}
      </div>

      {/* 宝石代币 */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 sm:gap-6 md:gap-8 justify-items-center">
        {(['white', 'blue', 'green', 'red', 'black'] as const).map(color => (
          <GemToken
            key={color}
            color={color}
            count={gemPool[color]}
            selected={selectedGems[color]}
            onSelect={() => handleGemClick(color)}
            disabled={!isGemPhase}
          />
        ))}

        {/* 金宝石（只显示，不能拿） */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gem-gold text-slate-900 font-bold text-base sm:text-lg shadow-lg flex items-center justify-center">
          <div className="flex flex-col items-center">
            <span className="text-xl sm:text-2xl font-bold">{gemPool.gold}</span>
          </div>
          <div className="absolute -bottom-5 sm:-bottom-6 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs text-slate-400 whitespace-nowrap">
            GOLD
          </div>
        </div>
      </div>

      {/* 操作按钮 */}
      {isGemPhase && totalSelected > 0 && (
        <motion.div
          className="flex gap-2 sm:gap-3 justify-center flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button onClick={handleConfirm} size="lg">
            确认拿取 ({totalSelected})
          </Button>
          <Button onClick={handleCancel} variant="secondary">
            取消
          </Button>
        </motion.div>
      )}
    </div>
  )
}
