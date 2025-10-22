import type { GameState, GameAction, Player } from '@shared/types/game';
import { GameEngine } from '@game-engine/core/GameEngine';
interface GameStore {
    gameState: GameState | null;
    gameEngine: GameEngine | null;
    isGameActive: boolean;
    error: string | null;
    initGame: (playerCount: number) => void;
    executeAction: (action: GameAction) => void;
    executeAITurn: () => void;
    resetGame: () => void;
    getCurrentPlayer: () => Player | null;
    canPerformAction: (action: GameAction) => boolean;
}
export declare const useGameStore: import("zustand").UseBoundStore<Omit<Omit<Omit<import("zustand").StoreApi<GameStore>, "setState"> & {
    setState<A extends string | {
        type: string;
    }>(partial: GameStore | Partial<GameStore> | ((state: GameStore) => GameStore | Partial<GameStore>), replace?: boolean | undefined, action?: A | undefined): void;
}, "setState"> & {
    setState(nextStateOrUpdater: GameStore | Partial<GameStore> | ((state: import("immer").WritableDraft<GameStore>) => void), shouldReplace?: boolean | undefined, action?: string | {
        type: string;
    } | undefined): void;
}, "persist"> & {
    persist: {
        setOptions: (options: Partial<import("zustand/middleware").PersistOptions<GameStore, {
            gameState: {
                id: string;
                mode: "single" | "lan" | "online";
                status: "waiting" | "playing" | "paused" | "finished";
                nobles: {
                    id: string;
                    points: 3;
                    requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
                }[];
                players: {
                    id: string;
                    name: string;
                    isAI: boolean;
                    gems: {
                        white: number;
                        blue: number;
                        green: number;
                        red: number;
                        black: number;
                        gold: number;
                    };
                    cards: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    reservedCards: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    nobles: {
                        id: string;
                        points: 3;
                        requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
                    }[];
                    bonuses: {
                        white?: number | undefined;
                        blue?: number | undefined;
                        green?: number | undefined;
                        red?: number | undefined;
                        black?: number | undefined;
                        gold?: number | undefined;
                    };
                    score: number;
                }[];
                currentPlayerIndex: number;
                round: number;
                phase: "gem_selection" | "card_purchase";
                gemPool: {
                    white: number;
                    blue: number;
                    green: number;
                    red: number;
                    black: number;
                    gold: number;
                };
                cardTiers: {
                    tier1: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    tier2: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    tier3: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                };
                turnStartTime: number;
                turnDuration: number;
                history: any[];
                winner?: {
                    id: string;
                    name: string;
                    isAI: boolean;
                    gems: {
                        white: number;
                        blue: number;
                        green: number;
                        red: number;
                        black: number;
                        gold: number;
                    };
                    cards: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    reservedCards: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    nobles: {
                        id: string;
                        points: 3;
                        requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
                    }[];
                    bonuses: {
                        white?: number | undefined;
                        blue?: number | undefined;
                        green?: number | undefined;
                        red?: number | undefined;
                        black?: number | undefined;
                        gold?: number | undefined;
                    };
                    score: number;
                } | undefined;
            } | null;
        }>>) => void;
        clearStorage: () => void;
        rehydrate: () => Promise<void> | void;
        hasHydrated: () => boolean;
        onHydrate: (fn: (state: GameStore) => void) => () => void;
        onFinishHydration: (fn: (state: GameStore) => void) => () => void;
        getOptions: () => Partial<import("zustand/middleware").PersistOptions<GameStore, {
            gameState: {
                id: string;
                mode: "single" | "lan" | "online";
                status: "waiting" | "playing" | "paused" | "finished";
                nobles: {
                    id: string;
                    points: 3;
                    requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
                }[];
                players: {
                    id: string;
                    name: string;
                    isAI: boolean;
                    gems: {
                        white: number;
                        blue: number;
                        green: number;
                        red: number;
                        black: number;
                        gold: number;
                    };
                    cards: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    reservedCards: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    nobles: {
                        id: string;
                        points: 3;
                        requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
                    }[];
                    bonuses: {
                        white?: number | undefined;
                        blue?: number | undefined;
                        green?: number | undefined;
                        red?: number | undefined;
                        black?: number | undefined;
                        gold?: number | undefined;
                    };
                    score: number;
                }[];
                currentPlayerIndex: number;
                round: number;
                phase: "gem_selection" | "card_purchase";
                gemPool: {
                    white: number;
                    blue: number;
                    green: number;
                    red: number;
                    black: number;
                    gold: number;
                };
                cardTiers: {
                    tier1: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    tier2: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    tier3: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                };
                turnStartTime: number;
                turnDuration: number;
                history: any[];
                winner?: {
                    id: string;
                    name: string;
                    isAI: boolean;
                    gems: {
                        white: number;
                        blue: number;
                        green: number;
                        red: number;
                        black: number;
                        gold: number;
                    };
                    cards: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    reservedCards: {
                        id: string;
                        tier: number;
                        points: number;
                        bonus: "white" | "blue" | "green" | "red" | "black";
                        cost: {
                            white?: number | undefined;
                            blue?: number | undefined;
                            green?: number | undefined;
                            red?: number | undefined;
                            black?: number | undefined;
                            gold?: number | undefined;
                        };
                        imageUrl?: string | undefined;
                    }[];
                    nobles: {
                        id: string;
                        points: 3;
                        requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
                    }[];
                    bonuses: {
                        white?: number | undefined;
                        blue?: number | undefined;
                        green?: number | undefined;
                        red?: number | undefined;
                        black?: number | undefined;
                        gold?: number | undefined;
                    };
                    score: number;
                } | undefined;
            } | null;
        }>>;
    };
}>;
export {};
//# sourceMappingURL=gameStore.d.ts.map