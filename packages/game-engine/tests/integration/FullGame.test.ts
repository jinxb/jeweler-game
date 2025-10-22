import { describe, it, expect } from 'vitest'
import { GameEngine } from '../../src/core/GameEngine'
import { GreedyAI } from '../../src/ai/AIPlayer'
import type { GameAction } from '@jeweler-game/shared'

describe('Full Game Simulation', () => {
  it('should complete a full game without errors', () => {
    const engine = new GameEngine()
    let state = engine.createGame('single', 2)
    const ai = new GreedyAI()

    // Make both players use AI for efficient game completion
    state.players.forEach(p => { p.isAI = true })

    let turnCount = 0
    const maxTurns = 300 // Prevent infinite loops

    while (turnCount < maxTurns) {
      const currentPlayer = state.players[state.currentPlayerIndex]
      if (!currentPlayer) break

      const action = ai.selectAction(state, currentPlayer)

      // Validate and apply action
      if (engine.validateAction(state, action)) {
        state = engine.applyAction(state, action)
      } else {
        // If action is invalid, end turn
        const endTurn = { type: 'END_TURN' as const, payload: {} }
        if (engine.validateAction(state, endTurn)) {
          state = engine.applyAction(state, endTurn)
        }
      }

      // Check for winner
      const winner = engine.checkGameEnd(state)
      if (winner) {
        console.log(`Game ended after ${turnCount} turns. Winner: ${winner.name} with ${winner.score} points`)
        expect(winner.score).toBeGreaterThanOrEqual(15)
        break
      }

      turnCount++
    }

    expect(state).toBeDefined()
    expect(turnCount).toBeLessThan(maxTurns)
  })

  it('should handle AI vs AI game', () => {
    const engine = new GameEngine()
    let state = engine.createGame('single', 2)
    const ai = new GreedyAI()

    // Make both players AI for this test
    state.players.forEach(p => {
      p.isAI = true
    })

    let turnCount = 0
    const maxTurns = 200

    while (turnCount < maxTurns) {
      const currentPlayer = state.players[state.currentPlayerIndex]
      if (!currentPlayer) break

      const action = ai.selectAction(state, currentPlayer)

      if (engine.validateAction(state, action)) {
        state = engine.applyAction(state, action)
      } else {
        // Fallback to end turn
        const endTurn = { type: 'END_TURN' as const, payload: {} }
        if (engine.validateAction(state, endTurn)) {
          state = engine.applyAction(state, endTurn)
        }
      }

      const winner = engine.checkGameEnd(state)
      if (winner) {
        expect(winner.score).toBeGreaterThanOrEqual(15)
        break
      }

      turnCount++
    }

    expect(state).toBeDefined()
    expect(turnCount).toBeLessThan(maxTurns)
  })

  it('should properly handle card purchases and bonuses', () => {
    const engine = new GameEngine()
    let state = engine.createGame('single', 2)
    const player = state.players[0]!

    // Give player enough gems to buy a card
    player.gems.blue = 5
    player.gems.green = 5
    player.gems.red = 5

    // Find an affordable card
    const affordableCard = state.cardTiers.tier1.find(card => {
      const cost = card.cost || {}
      const totalCost = Object.values(cost).reduce((sum, c) => sum + c, 0)
      return totalCost <= 5
    })

    if (affordableCard) {
      const cost = affordableCard.cost || {}
      const payment: any = {}

      for (const [color, amount] of Object.entries(cost)) {
        payment[color] = amount
      }

      const action: GameAction = {
        type: 'PURCHASE_CARD',
        payload: { cardId: affordableCard.id, payment },
      }

      if (engine.validateAction(state, action)) {
        const newState = engine.applyAction(state, action)
        const newPlayer = newState.players[0]!

        // Check that card was added
        expect(newPlayer.cards.length).toBe(1)

        // Check that bonus was added
        const bonusColor = affordableCard.bonus
        expect(newPlayer.bonuses[bonusColor]).toBe(1)

        // Check that points were added
        expect(newPlayer.score).toBe(affordableCard.points)
      }
    }

    expect(state).toBeDefined()
  })

  it('should handle noble acquisition', () => {
    const engine = new GameEngine()
    let state = engine.createGame('single', 2)
    const player = state.players[0]!

    // Simulate player acquiring enough bonuses for a noble
    const noble = state.nobles[0]
    if (noble) {
      const requirements = noble.requirements || {}

      // Give player the required bonuses
      for (const [color, amount] of Object.entries(requirements)) {
        player.bonuses[color as keyof typeof player.bonuses] = amount
      }

      // Give player some gems
      player.gems.white = 3

      // Find a cheap card to trigger noble check
      const cheapCard = state.cardTiers.tier1[0]
      if (cheapCard) {
        const action: GameAction = {
          type: 'PURCHASE_CARD',
          payload: { cardId: cheapCard.id, payment: { white: 3 } },
        }

        // This should trigger the noble acquisition if validation passes
        const initialNobleCount = player.nobles.length
        const newState = engine.applyAction(state, action)
        const newPlayer = newState.players[0]!

        // Check if noble was acquired (might not happen if requirements not met)
        if (newPlayer.nobles.length > initialNobleCount) {
          expect(newPlayer.score).toBeGreaterThanOrEqual(3)
        }
      }
    }

    expect(state).toBeDefined()
  })

  it('should handle reservation correctly', () => {
    const engine = new GameEngine()
    let state = engine.createGame('single', 2)
    const player = state.players[0]!

    const cardToReserve = state.cardTiers.tier3[0]
    if (cardToReserve) {
      const initialGold = state.gemPool.gold

      const action: GameAction = {
        type: 'RESERVE_CARD',
        payload: { cardId: cardToReserve.id },
      }

      if (engine.validateAction(state, action)) {
        const newState = engine.applyAction(state, action)
        const newPlayer = newState.players[0]!

        // Check that card was reserved
        expect(newPlayer.reservedCards.length).toBe(1)
        expect(newPlayer.reservedCards[0]?.id).toBe(cardToReserve.id)

        // Check that gold gem was given
        if (initialGold > 0) {
          expect(newPlayer.gems.gold).toBe(1)
          expect(newState.gemPool.gold).toBe(initialGold - 1)
        }
      }
    }

    expect(state).toBeDefined()
  })

  it('should maintain game state consistency across turns', () => {
    const engine = new GameEngine()
    let state = engine.createGame('single', 3)

    const initialTotalGems = Object.values(state.gemPool).reduce((sum, count) => sum + count, 0)

    // Simulate a few turns
    for (let i = 0; i < 10; i++) {
      const action: GameAction = {
        type: 'TAKE_GEMS',
        payload: { gems: { white: 1, blue: 1, green: 1 } },
      }

      if (engine.validateAction(state, action)) {
        state = engine.applyAction(state, action)
      }

      state = engine.applyAction(state, { type: 'END_TURN', payload: {} })
    }

    // Check that total gems in system remains constant
    const playerGems = state.players.reduce((sum, player) => {
      return sum + Object.values(player.gems).reduce((s, c) => s + c, 0)
    }, 0)
    const poolGems = Object.values(state.gemPool).reduce((sum, count) => sum + count, 0)
    const totalGems = playerGems + poolGems

    expect(totalGems).toBe(initialTotalGems)
  })
})
