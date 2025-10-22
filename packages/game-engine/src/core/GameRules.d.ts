import type { GameState, Player, GemPool, DevelopmentCard, NobleCard } from '@jeweler-game/shared';
/**
 * 游戏规则验证器
 */
export declare class GameRules {
    /**
     * 验证选择宝石是否合法
     *
     * 规则:
     * 1. 可以拿3个不同颜色的宝石
     * 2. 可以拿2个相同颜色的宝石（该颜色至少有4个）
     * 3. 不能直接拿黄金宝石
     */
    validateGemSelection(state: GameState, gems: Partial<GemPool>): boolean;
    /**
     * 验证购买卡牌是否合法
     */
    validateCardPurchase(player: Player, card: DevelopmentCard, payment: Partial<GemPool>): boolean;
    /**
     * 验证保留卡牌是否合法
     */
    validateCardReservation(player: Player): boolean;
    /**
     * 检查玩家是否可以获得贵族
     */
    canClaimNoble(player: Player, noble: NobleCard): boolean;
    /**
     * 检查玩家宝石是否超过10个
     */
    checkGemLimit(player: Player): boolean;
}
//# sourceMappingURL=GameRules.d.ts.map