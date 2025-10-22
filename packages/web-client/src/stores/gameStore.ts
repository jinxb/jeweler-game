import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import type { GameState, GameAction, Player } from '@shared/types/game'
import { GameEngine } from '@game-engine/core/GameEngine'
import { GreedyAI } from '@game-engine/ai/AIPlayer'

interface GameStore {
  // 状态
  gameState: GameState | null
  gameEngine: GameEngine | null
  isGameActive: boolean
  error: string | null

  // 动作
  initGame: (playerCount: number) => void
  executeAction: (action: GameAction) => void
  executeAITurn: () => void
  resetGame: () => void

  // 选择器
  getCurrentPlayer: () => Player | null
  canPerformAction: (action: GameAction) => boolean
}

export const useGameStore = create<GameStore>()(
  devtools(
    immer(
      persist(
        (set, get) => ({
          gameState: null,
          gameEngine: null,
          isGameActive: false,
          error: null,

          initGame: (playerCount: number) => {
            const engine = new GameEngine()
            const initialState = engine.createGame('single', playerCount)

            set(state => {
              state.gameEngine = engine
              state.gameState = initialState
              state.isGameActive = true
              state.error = null
            })
          },

          executeAction: (action: GameAction) => {
            const { gameEngine, gameState } = get()
            if (!gameEngine || !gameState) return

            try {
              // 验证动作
              const isValid = gameEngine.validateAction(gameState, action)
              if (!isValid) {
                throw new Error('Invalid action')
              }

              // 执行动作
              const newState = gameEngine.applyAction(gameState, action)

              set(state => {
                state.gameState = newState
              })

              // 检查游戏结束
              const winner = gameEngine.checkGameEnd(newState)
              if (winner) {
                set(state => {
                  state.isGameActive = false
                })
              }

              // 如果切换到AI回合，自动执行
              const nextPlayer = newState.players[newState.currentPlayerIndex]
              if (nextPlayer && nextPlayer.isAI && get().isGameActive) {
                setTimeout(() => {
                  get().executeAITurn()
                }, 1000) // 1秒延迟，让玩家看清楚
              }
            } catch (error) {
              set({ error: (error as Error).message })
            }
          },

          executeAITurn: () => {
            const { gameEngine, gameState } = get()
            if (!gameEngine || !gameState) return

            const currentPlayer = gameState.players[gameState.currentPlayerIndex]
            if (!currentPlayer || !currentPlayer.isAI) return

            const ai = new GreedyAI()
            const action = ai.selectAction(gameState, currentPlayer)

            get().executeAction(action)
          },

          resetGame: () => {
            set({
              gameState: null,
              gameEngine: null,
              isGameActive: false,
              error: null,
            })
          },

          getCurrentPlayer: () => {
            const state = get().gameState
            if (!state) return null
            return state.players[state.currentPlayerIndex] || null
          },

          canPerformAction: (action: GameAction) => {
            const { gameEngine, gameState } = get()
            if (!gameEngine || !gameState) return false
            return gameEngine.validateAction(gameState, action)
          },
        }),
        {
          name: 'jeweler-game-storage',
          partialize: state => ({
            // 只持久化单机游戏状态
            gameState: state.gameState?.mode === 'single' ? state.gameState : null,
          }),
        }
      )
    ),
    { name: 'GameStore' }
  )
)
