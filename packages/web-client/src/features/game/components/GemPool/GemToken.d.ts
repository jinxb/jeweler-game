import type { GemColor } from '@shared/types/game';
interface GemTokenProps {
    color: Exclude<GemColor, 'gold'>;
    count: number;
    selected?: number;
    onSelect?: () => void;
    disabled?: boolean;
}
export declare function GemToken({ color, count, selected, onSelect, disabled }: GemTokenProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=GemToken.d.ts.map