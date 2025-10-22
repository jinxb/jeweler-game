import type { GameState, GameAction, Player } from '@jeweler-game/shared';
/**
 * AI玩家接口
 */
export interface AIPlayer {
    /**
     * 选择下一步动作
     */
    selectAction(gameState: GameState, player: Player): GameAction;
}
/**
 * 贪心策略AI
 */
export declare class GreedyAI implements AIPlayer {
    private rules;
    selectAction(gameState: GameState, player: Player): GameAction;
    /**
     * 获取可购买的卡牌
     */
    private getAffordableCards;
    /**
     * 检查是否能买得起卡牌
     */
    private canAffordCard;
    /**
     * 选择最佳卡牌
     */
    private selectBestCard;
    /**
     * 评估卡牌价值
     */
    private evaluateCard;
    /**
     * 计算加成价值
     */
    private calculateBonusValue;
    /**
     * 计算支付方式
     */
    private calculatePayment;
    /**
     * 选择宝石
     */
    private selectGems;
    /**
     * 查找有4个以上的颜色
     */
    private findAbundantColor;
    /**
     * 是否应该拿2个相同颜色的宝石
     */
    private shouldTakeTwoGems;
    /**
     * 查找最缺的颜色
     */
    private findNeededColors;
    /**
     * 计算颜色缺口
     */
    private calculateColorGap;
    /**
     * 选择要保留的卡牌
     */
    private selectCardToReserve;
}
/**
 * 蒙特卡洛树搜索AI（高级）
 */
export declare class MCTSAI implements AIPlayer {
    selectAction(gameState: GameState, player: Player): GameAction;
}
//# sourceMappingURL=AIPlayer.d.ts.map