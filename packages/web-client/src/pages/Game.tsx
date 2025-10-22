import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameStore } from '@/stores/gameStore'
import { Button } from '@/components/ui/Button'
import { GemPool } from '@/features/game/components/GemPool'
import { CardArea } from '@/features/game/components/CardArea'
import { PlayerPanel } from '@/features/game/components/PlayerPanel'

export function Game() {
  const navigate = useNavigate()
  const { gameState, isGameActive, resetGame, executeAction } = useGameStore()

  useEffect(() => {
    // 如果没有游戏状态，返回首页
    if (!gameState) {
      navigate('/')
    }
  }, [gameState, navigate])

  if (!gameState) return null

  const currentPlayer = gameState.players[gameState.currentPlayerIndex]

  const handleEndTurn = () => {
    executeAction({ type: 'END_TURN', payload: {} })
  }

  const handleQuit = () => {
    if (confirm('确定要退出游戏吗？')) {
      resetGame()
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen p-2 sm:p-4">
      {/* 顶部栏 */}
      <div className="max-w-7xl mx-auto mb-3 sm:mb-4 flex justify-between items-center flex-wrap gap-2">
        <div className="flex-1 min-w-0">
          <h1 className="text-lg sm:text-xl md:text-2xl font-gaming font-bold truncate">宝石商人</h1>
          <p className="text-xs sm:text-sm text-slate-400 truncate">
            第{gameState.round}回合 - {gameState.phase === 'gem_selection' ? '选择宝石' : '购买卡牌'}
          </p>
        </div>
        <div className="flex gap-1.5 sm:gap-2 shrink-0">
          {currentPlayer && !currentPlayer.isAI && gameState.phase === 'card_purchase' && (
            <Button onClick={handleEndTurn} size="sm">
              结束回合
            </Button>
          )}
          <Button variant="danger" size="sm" onClick={handleQuit}>
            退出
          </Button>
        </div>
      </div>

      {/* 主游戏区域 */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
        {/* 左侧：玩家面板 */}
        <div className="space-y-3 sm:space-y-4">
          {gameState.players.map((player, index) => (
            <PlayerPanel
              key={player.id}
              player={player}
              isCurrentTurn={index === gameState.currentPlayerIndex}
            />
          ))}
        </div>

        {/* 中间：卡牌区 */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          <CardArea />
          <GemPool />
        </div>
      </div>

      {/* 游戏结束弹窗 */}
      {!isGameActive && gameState.winner && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 p-6 sm:p-8 rounded-xl border border-slate-700 text-center max-w-md w-full">
            <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">🎉</div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">游戏结束</h2>
            <p className="text-lg sm:text-xl mb-2">
              {gameState.winner.name} 获胜！
            </p>
            <p className="text-sm sm:text-base text-slate-400 mb-4 sm:mb-6">
              最终得分: {gameState.winner.score} 分
            </p>
            <div className="flex gap-2 sm:gap-3 justify-center flex-wrap">
              <Button onClick={() => navigate('/')}>
                返回首页
              </Button>
              <Button variant="secondary" onClick={() => window.location.reload()}>
                再来一局
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
