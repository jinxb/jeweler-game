import type { GameState, GameMode, Player, GameAction } from '@jeweler-game/shared';
/**
 * 游戏引擎 - 核心逻辑
 */
export declare class GameEngine {
    private cardDecks;
    private allNobles;
    constructor();
    /**
     * 创建新游戏
     * @param mode 游戏模式
     * @param playerCount 玩家数量
     */
    createGame(mode: GameMode, playerCount: number): GameState;
    /**
     * 验证游戏动作是否合法
     */
    validateAction(state: GameState, action: GameAction): boolean;
    /**
     * 执行游戏动作
     */
    applyAction(state: GameState, action: GameAction): GameState;
    /**
     * 检查游戏是否结束
     */
    checkGameEnd(state: GameState): Player | null;
    /**
     * 查找卡牌
     */
    private findCard;
    /**
     * 执行拿取宝石动作
     */
    private applyTakeGems;
    /**
     * 执行购买卡牌动作
     */
    private applyPurchaseCard;
    /**
     * 执行保留卡牌动作
     */
    private applyReserveCard;
    /**
     * 执行结束回合动作
     */
    private applyEndTurn;
    /**
     * 从展示区移除卡牌并补充新卡
     */
    private removeCardFromDisplay;
    /**
     * 检查并自动获得贵族
     */
    private checkAndClaimNobles;
}
//# sourceMappingURL=GameEngine.d.ts.map