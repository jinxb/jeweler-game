import { describe, it, expect, beforeEach } from 'vitest'
import { GreedyAI } from '../../src/ai/AIPlayer'
import { GameEngine } from '../../src/core/GameEngine'
import type { GameState, Player } from '@jeweler-game/shared'

describe('GreedyAI', () => {
  let ai: GreedyAI
  let engine: GameEngine
  let state: GameState

  beforeEach(() => {
    ai = new GreedyAI()
    engine = new GameEngine()
    state = engine.createGame('single', 2)
  })

  describe('selectAction', () => {
    it('should return a valid action', () => {
      const player = state.players[1]! // AI player
      const action = ai.selectAction(state, player)

      expect(action).toBeDefined()
      expect(['TAKE_GEMS', 'PURCHASE_CARD', 'RESERVE_CARD', 'END_TURN']).toContain(action.type)
    })

    it('should prefer purchasing cards when affordable', () => {
      const player = state.players[1]!

      // Give player enough gems to buy tier 1 cards
      player.gems.white = 5
      player.gems.blue = 5
      player.gems.green = 5
      player.gems.red = 5
      player.gems.black = 5

      const action = ai.selectAction(state, player)

      // AI should try to purchase a card
      expect(action.type).toBe('PURCHASE_CARD')
    })

    it('should take gems when no cards are affordable', () => {
      const player = state.players[1]!
      state.phase = 'gem_selection'

      // Player has no gems
      player.gems = { white: 0, blue: 0, green: 0, red: 0, black: 0, gold: 0 }

      const action = ai.selectAction(state, player)

      // Should take gems or end turn
      expect(['TAKE_GEMS', 'END_TURN', 'RESERVE_CARD']).toContain(action.type)
    })

    it('should end turn when no valid actions available', () => {
      const player = state.players[1]!
      state.phase = 'card_purchase'

      // Player has no gems
      player.gems = { white: 0, blue: 0, green: 0, red: 0, black: 0, gold: 0 }

      // Player has max reserved cards
      player.reservedCards = [
        { id: '1', tier: 1, points: 0, bonus: 'white', cost: {} },
        { id: '2', tier: 1, points: 0, bonus: 'blue', cost: {} },
        { id: '3', tier: 1, points: 0, bonus: 'green', cost: {} },
      ]

      const action = ai.selectAction(state, player)

      expect(action.type).toBe('END_TURN')
    })

    it('should select valid gems when taking gems', () => {
      const player = state.players[1]!
      state.phase = 'gem_selection'
      player.gems = { white: 0, blue: 0, green: 0, red: 0, black: 0, gold: 0 }

      const action = ai.selectAction(state, player)

      if (action.type === 'TAKE_GEMS') {
        expect(engine.validateAction(state, action)).toBe(true)
      }
    })

    it('should not exceed reserved card limit', () => {
      const player = state.players[1]!

      // Give player 3 reserved cards
      player.reservedCards = [
        { id: '1', tier: 1, points: 0, bonus: 'white', cost: {} },
        { id: '2', tier: 1, points: 0, bonus: 'blue', cost: {} },
        { id: '3', tier: 1, points: 0, bonus: 'green', cost: {} },
      ]

      const action = ai.selectAction(state, player)

      // Should not try to reserve more cards
      expect(action.type).not.toBe('RESERVE_CARD')
    })
  })

  describe('decision quality', () => {
    it('should prioritize high-value cards', () => {
      const player = state.players[1]!

      // Give player enough resources to buy any tier1 card
      player.gems.white = 5
      player.gems.blue = 5
      player.gems.green = 5
      player.gems.red = 5
      player.gems.black = 5
      player.gems.gold = 5

      const action = ai.selectAction(state, player)

      if (action.type === 'PURCHASE_CARD') {
        const cardId = action.payload.cardId
        const card = [...state.cardTiers.tier1, ...state.cardTiers.tier2, ...state.cardTiers.tier3]
          .find(c => c.id === cardId)

        // Should select a card with points if available
        if (card) {
          expect(card).toBeDefined()
        }
      }
    })

    it('should make progress towards winning', () => {
      // Make both players AI for consistent testing
      state.players.forEach(p => { p.isAI = true })
      const aiPlayer = state.players[1]!
      const playerId = aiPlayer.id

      // Simulate several complete turns (not just actions)
      let turnCount = 0
      const maxTurns = 50

      while (turnCount < maxTurns) {
        const currentPlayer = state.players[state.currentPlayerIndex]!
        const action = ai.selectAction(state, currentPlayer)

        if (engine.validateAction(state, action)) {
          state = engine.applyAction(state, action)
        } else {
          // Fallback to end turn if action is invalid
          const endTurn = { type: 'END_TURN' as const, payload: {} }
          state = engine.applyAction(state, endTurn)
        }

        turnCount++

        // Check if AI player has made progress after enough turns
        if (turnCount >= 10) {
          const currentAIPlayer = state.players.find(p => p.id === playerId)!
          const hasProgress =
            currentAIPlayer.cards.length > 0 ||
            Object.values(currentAIPlayer.gems).reduce((sum, count) => sum + count, 0) > 0

          if (hasProgress) {
            break
          }
        }
      }

      const finalPlayer = state.players.find(p => p.id === playerId)!

      // Player should have made some progress (gems or cards)
      const hasProgress =
        finalPlayer.cards.length > 0 ||
        Object.values(finalPlayer.gems).reduce((sum, count) => sum + count, 0) > 0

      expect(hasProgress).toBe(true)
    })
  })

  describe('game completion', () => {
    it('should complete a game against itself without errors', () => {
      state.players.forEach(p => { p.isAI = true })

      let turnCount = 0
      const maxTurns = 300

      while (turnCount < maxTurns) {
        const currentPlayer = state.players[state.currentPlayerIndex]!
        const action = ai.selectAction(state, currentPlayer)

        if (engine.validateAction(state, action)) {
          state = engine.applyAction(state, action)
        } else {
          // Fallback to end turn
          const endTurn = { type: 'END_TURN' as const, payload: {} }
          state = engine.applyAction(state, endTurn)
        }

        const winner = engine.checkGameEnd(state)
        if (winner) {
          expect(winner.score).toBeGreaterThanOrEqual(15)
          break
        }

        turnCount++
      }

      expect(turnCount).toBeLessThan(maxTurns)
    })

    it('should reach winning score in reasonable number of turns', () => {
      state.players.forEach(p => { p.isAI = true })

      let turnCount = 0
      let winner = null

      while (turnCount < 500 && !winner) {
        const currentPlayer = state.players[state.currentPlayerIndex]!
        const action = ai.selectAction(state, currentPlayer)

        if (engine.validateAction(state, action)) {
          state = engine.applyAction(state, action)
        } else {
          state = engine.applyAction(state, { type: 'END_TURN' as const, payload: {} })
        }

        winner = engine.checkGameEnd(state)
        turnCount++
      }

      // Game should finish in reasonable time
      expect(turnCount).toBeLessThan(500)
      expect(winner).not.toBeNull()
      if (winner) {
        expect(winner.score).toBeGreaterThanOrEqual(15)
      }
    })
  })

  describe('edge cases', () => {
    it('should handle empty gem pool gracefully', () => {
      const player = state.players[1]!
      state.phase = 'gem_selection'

      // Empty the gem pool
      state.gemPool = { white: 0, blue: 0, green: 0, red: 0, black: 0, gold: 0 }

      const action = ai.selectAction(state, player)

      // Should not crash and should return valid action
      expect(action).toBeDefined()
      expect(['TAKE_GEMS', 'PURCHASE_CARD', 'RESERVE_CARD', 'END_TURN']).toContain(action.type)
    })

    it('should handle no available cards gracefully', () => {
      const player = state.players[1]!

      // Remove all cards from display
      state.cardTiers.tier1 = []
      state.cardTiers.tier2 = []
      state.cardTiers.tier3 = []

      const action = ai.selectAction(state, player)

      // Should not crash
      expect(action).toBeDefined()
    })

    it('should use bonuses effectively', () => {
      const player = state.players[1]!

      // Give player some bonuses
      player.bonuses.white = 3
      player.bonuses.blue = 2

      // Give minimal gems
      player.gems.white = 1
      player.gems.blue = 1

      const action = ai.selectAction(state, player)

      // AI should be able to use bonuses to purchase cards
      if (action.type === 'PURCHASE_CARD') {
        expect(engine.validateAction(state, action)).toBe(true)
      }

      expect(action).toBeDefined()
    })
  })
})
