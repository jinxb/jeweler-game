import { describe, it, expect, beforeEach } from 'vitest'
import { GameRules } from '../src/core/GameRules'
import { GameEngine } from '../src/core/GameEngine'
import type { GameState, Player, DevelopmentCard } from '@jeweler-game/shared'

describe('GameRules', () => {
  let rules: GameRules
  let engine: GameEngine
  let state: GameState

  beforeEach(() => {
    rules = new GameRules()
    engine = new GameEngine()
    state = engine.createGame('single', 2)
  })

  describe('validateGemSelection', () => {
    it('should allow taking 3 different colored gems', () => {
      const gems = { white: 1, blue: 1, green: 1 }
      expect(rules.validateGemSelection(state, gems)).toBe(true)
    })

    it('should allow taking 2 same colored gems when >= 4 available', () => {
      const gems = { white: 2 }
      expect(rules.validateGemSelection(state, gems)).toBe(true)
    })

    it('should reject taking 2 same colored gems when < 4 available', () => {
      // Take some gems to reduce pool
      state.gemPool.white = 3
      const gems = { white: 2 }
      expect(rules.validateGemSelection(state, gems)).toBe(false)
    })

    it('should reject taking more than 3 gems', () => {
      const gems = { white: 2, blue: 2 }
      expect(rules.validateGemSelection(state, gems)).toBe(false)
    })

    it('should reject taking 4 different colored gems', () => {
      const gems = { white: 1, blue: 1, green: 1, red: 1 }
      expect(rules.validateGemSelection(state, gems)).toBe(false)
    })

    it('should reject taking gold gems directly', () => {
      const gems = { gold: 1 }
      expect(rules.validateGemSelection(state, gems)).toBe(false)
    })

    it('should reject when gem pool insufficient', () => {
      state.gemPool.white = 0
      const gems = { white: 1, blue: 1, green: 1 }
      expect(rules.validateGemSelection(state, gems)).toBe(false)
    })

    it('should reject taking 2 gems of different colors', () => {
      const gems = { white: 1, blue: 1 }
      expect(rules.validateGemSelection(state, gems)).toBe(false)
    })

    it('should reject taking 3 gems where one color has 2', () => {
      const gems = { white: 2, blue: 1 }
      expect(rules.validateGemSelection(state, gems)).toBe(false)
    })
  })

  describe('validateCardPurchase', () => {
    const mockCard: DevelopmentCard = {
      id: '00000000-0000-4000-8000-000000000101',
      tier: 1,
      points: 0,
      bonus: 'white',
      cost: { blue: 3 },
    }

    it('should allow purchase when player has enough gems', () => {
      const player = state.players[0]!
      player.gems.blue = 3

      const payment = { blue: 3 }
      expect(rules.validateCardPurchase(player, mockCard, payment)).toBe(true)
    })

    it('should allow purchase with bonuses', () => {
      const player = state.players[0]!
      player.gems.blue = 1
      player.bonuses.blue = 2

      const payment = { blue: 1 }
      expect(rules.validateCardPurchase(player, mockCard, payment)).toBe(true)
    })

    it('should allow purchase with gold gems', () => {
      const player = state.players[0]!
      player.gems.blue = 1
      player.gems.gold = 2

      const payment = { blue: 1, gold: 2 }
      expect(rules.validateCardPurchase(player, mockCard, payment)).toBe(true)
    })

    it('should reject when insufficient resources', () => {
      const player = state.players[0]!
      player.gems.blue = 1

      const payment = { blue: 1 }
      expect(rules.validateCardPurchase(player, mockCard, payment)).toBe(false)
    })

    it('should reject when payment exceeds player gems', () => {
      const player = state.players[0]!
      player.gems.blue = 2

      const payment = { blue: 3 }
      expect(rules.validateCardPurchase(player, mockCard, payment)).toBe(false)
    })

    it('should reject when gold payment is incorrect', () => {
      const player = state.players[0]!
      player.gems.blue = 1
      player.gems.gold = 2

      const payment = { blue: 1, gold: 1 } // Should be 2 gold
      expect(rules.validateCardPurchase(player, mockCard, payment)).toBe(false)
    })

    it('should handle card with multiple color costs', () => {
      const complexCard: DevelopmentCard = {
        id: '00000000-0000-4000-8000-000000000102',
        tier: 1,
        points: 0,
        bonus: 'white',
        cost: { blue: 2, green: 2, red: 1 },
      }

      const player = state.players[0]!
      player.gems.blue = 2
      player.gems.green = 2
      player.gems.red = 1

      const payment = { blue: 2, green: 2, red: 1 }
      expect(rules.validateCardPurchase(player, complexCard, payment)).toBe(true)
    })
  })

  describe('validateCardReservation', () => {
    it('should allow reservation when player has less than 3 reserved cards', () => {
      const player = state.players[0]!
      expect(rules.validateCardReservation(player)).toBe(true)
    })

    it('should reject reservation when player already has 3 reserved cards', () => {
      const player = state.players[0]!
      player.reservedCards = [
        { id: '1', tier: 1, points: 0, bonus: 'white', cost: {} },
        { id: '2', tier: 1, points: 0, bonus: 'blue', cost: {} },
        { id: '3', tier: 1, points: 0, bonus: 'green', cost: {} },
      ]
      expect(rules.validateCardReservation(player)).toBe(false)
    })
  })

  describe('canClaimNoble', () => {
    it('should award noble when requirements met', () => {
      const player = state.players[0]!
      player.bonuses.white = 4
      player.bonuses.blue = 4

      const noble = {
        id: '00000000-0000-4000-8000-000000002001',
        points: 3,
        requirements: { white: 4, blue: 4 },
      }

      expect(rules.canClaimNoble(player, noble)).toBe(true)
    })

    it('should reject when requirements not met', () => {
      const player = state.players[0]!
      player.bonuses.white = 3
      player.bonuses.blue = 2

      const noble = {
        id: '00000000-0000-4000-8000-000000002001',
        points: 3,
        requirements: { white: 4, blue: 4 },
      }

      expect(rules.canClaimNoble(player, noble)).toBe(false)
    })

    it('should handle three-color noble requirements', () => {
      const player = state.players[0]!
      player.bonuses.white = 3
      player.bonuses.blue = 3
      player.bonuses.green = 3

      const noble = {
        id: '00000000-0000-4000-8000-000000002006',
        points: 3,
        requirements: { white: 3, blue: 3, green: 3 },
      }

      expect(rules.canClaimNoble(player, noble)).toBe(true)
    })
  })

  describe('checkGemLimit', () => {
    it('should allow when player has exactly 10 gems', () => {
      const player = state.players[0]!
      player.gems = {
        white: 2,
        blue: 2,
        green: 2,
        red: 2,
        black: 2,
        gold: 0,
      }
      expect(rules.checkGemLimit(player)).toBe(true)
    })

    it('should allow when player has less than 10 gems', () => {
      const player = state.players[0]!
      player.gems = {
        white: 1,
        blue: 1,
        green: 1,
        red: 1,
        black: 1,
        gold: 0,
      }
      expect(rules.checkGemLimit(player)).toBe(true)
    })

    it('should reject when player has more than 10 gems', () => {
      const player = state.players[0]!
      player.gems = {
        white: 3,
        blue: 3,
        green: 3,
        red: 2,
        black: 0,
        gold: 0,
      }
      expect(rules.checkGemLimit(player)).toBe(false)
    })
  })
})

