import type { DevelopmentCard as CardType } from '@shared/types/game';
interface DevelopmentCardProps {
    card: CardType;
    canAfford?: boolean;
    onPurchase?: () => void;
}
export declare function DevelopmentCard({ card, canAfford, onPurchase }: DevelopmentCardProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=DevelopmentCard.d.ts.map