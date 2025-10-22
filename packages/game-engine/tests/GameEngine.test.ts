import { describe, it, expect, beforeEach } from 'vitest'
import { GameEngine } from '../src/core/GameEngine'
import type { GameState } from '@jeweler-game/shared'

describe('GameEngine', () => {
  let engine: GameEngine

  beforeEach(() => {
    engine = new GameEngine()
  })

  describe('createGame', () => {
    it('should initialize 2-player game with correct gem counts', () => {
      const state = engine.createGame('single', 2)

      expect(state.gemPool.white).toBe(4)
      expect(state.gemPool.blue).toBe(4)
      expect(state.gemPool.green).toBe(4)
      expect(state.gemPool.red).toBe(4)
      expect(state.gemPool.black).toBe(4)
      expect(state.gemPool.gold).toBe(5)
    })

    it('should initialize 3-player game with correct gem counts', () => {
      const state = engine.createGame('single', 3)

      expect(state.gemPool.white).toBe(5)
      expect(state.gemPool.blue).toBe(5)
      expect(state.gemPool.green).toBe(5)
      expect(state.gemPool.red).toBe(5)
      expect(state.gemPool.black).toBe(5)
      expect(state.gemPool.gold).toBe(5)
    })

    it('should initialize 4-player game with correct gem counts', () => {
      const state = engine.createGame('single', 4)

      expect(state.gemPool.white).toBe(7)
      expect(state.gemPool.blue).toBe(7)
      expect(state.gemPool.green).toBe(7)
      expect(state.gemPool.red).toBe(7)
      expect(state.gemPool.black).toBe(7)
      expect(state.gemPool.gold).toBe(5)
    })

    it('should deal 4 cards for each tier', () => {
      const state = engine.createGame('single', 2)

      expect(state.cardTiers.tier1.length).toBe(4)
      expect(state.cardTiers.tier2.length).toBe(4)
      expect(state.cardTiers.tier3.length).toBe(4)
    })

    it('should select correct number of nobles', () => {
      const state2 = engine.createGame('single', 2)
      expect(state2.nobles.length).toBe(3) // 2 + 1

      const state3 = engine.createGame('single', 3)
      expect(state3.nobles.length).toBe(4) // 3 + 1

      const state4 = engine.createGame('single', 4)
      expect(state4.nobles.length).toBe(5) // 4 + 1
    })

    it('should create one human player and N-1 AI players', () => {
      const state = engine.createGame('single', 3)

      expect(state.players.length).toBe(3)
      expect(state.players[0]?.isAI).toBe(false)
      expect(state.players[0]?.name).toBe('Player')
      expect(state.players[1]?.isAI).toBe(true)
      expect(state.players[2]?.isAI).toBe(true)
    })

    it('should initialize game with correct status and phase', () => {
      const state = engine.createGame('single', 2)

      expect(state.status).toBe('playing')
      expect(state.phase).toBe('gem_selection')
      expect(state.currentPlayerIndex).toBe(0)
      expect(state.round).toBe(1)
    })

    it('should throw error for invalid player count', () => {
      expect(() => engine.createGame('single', 1)).toThrow()
      expect(() => engine.createGame('single', 5)).toThrow()
    })
  })

  describe('validateAction', () => {
    let state: GameState

    beforeEach(() => {
      state = engine.createGame('single', 2)
    })

    it('should validate taking 3 different gems', () => {
      const action = {
        type: 'TAKE_GEMS' as const,
        payload: {
          gems: { white: 1, blue: 1, green: 1 },
        },
      }

      expect(engine.validateAction(state, action)).toBe(true)
    })

    it('should reject invalid gem selection', () => {
      const action = {
        type: 'TAKE_GEMS' as const,
        payload: {
          gems: { white: 2, blue: 2 },
        },
      }

      expect(engine.validateAction(state, action)).toBe(false)
    })

    it('should validate END_TURN action', () => {
      const action = {
        type: 'END_TURN' as const,
        payload: {},
      }

      expect(engine.validateAction(state, action)).toBe(true)
    })
  })

  describe('applyAction', () => {
    let state: GameState

    beforeEach(() => {
      state = engine.createGame('single', 2)
    })

    it('should apply TAKE_GEMS action correctly', () => {
      const action = {
        type: 'TAKE_GEMS' as const,
        payload: {
          gems: { white: 1, blue: 1, green: 1 },
        },
      }

      const newState = engine.applyAction(state, action)
      const player = newState.players[0]

      expect(player?.gems.white).toBe(1)
      expect(player?.gems.blue).toBe(1)
      expect(player?.gems.green).toBe(1)
      expect(newState.gemPool.white).toBe(3)
      expect(newState.gemPool.blue).toBe(3)
      expect(newState.gemPool.green).toBe(3)
      expect(newState.phase).toBe('card_purchase')
    })

    it('should apply END_TURN action correctly', () => {
      const action = {
        type: 'END_TURN' as const,
        payload: {},
      }

      const newState = engine.applyAction(state, action)

      expect(newState.currentPlayerIndex).toBe(1)
      expect(newState.phase).toBe('gem_selection')
    })

    it('should increment round when returning to first player', () => {
      let currentState = state

      // Player 0's turn
      currentState = engine.applyAction(currentState, {
        type: 'END_TURN' as const,
        payload: {},
      })
      expect(currentState.round).toBe(1)

      // Player 1's turn
      currentState = engine.applyAction(currentState, {
        type: 'END_TURN' as const,
        payload: {},
      })
      expect(currentState.round).toBe(2)
      expect(currentState.currentPlayerIndex).toBe(0)
    })

    it('should not mutate original state', () => {
      const originalGemCount = state.gemPool.white

      const action = {
        type: 'TAKE_GEMS' as const,
        payload: {
          gems: { white: 1, blue: 1, green: 1 },
        },
      }

      engine.applyAction(state, action)

      expect(state.gemPool.white).toBe(originalGemCount)
    })
  })

  describe('checkGameEnd', () => {
    it('should return null when no player has reached 15 points', () => {
      const state = engine.createGame('single', 2)
      expect(engine.checkGameEnd(state)).toBeNull()
    })

    it('should return winner when player reaches 15 points at round start', () => {
      const state = engine.createGame('single', 2)
      const player = state.players[0]
      if (player) {
        player.score = 15
      }
      state.currentPlayerIndex = 0

      const winner = engine.checkGameEnd(state)
      expect(winner).toBe(player)
    })

    it('should not return winner in middle of round', () => {
      const state = engine.createGame('single', 2)
      const player = state.players[0]
      if (player) {
        player.score = 15
      }
      state.currentPlayerIndex = 1

      const winner = engine.checkGameEnd(state)
      expect(winner).toBeNull()
    })
  })
})
