import { z } from 'zod';
/**
 * 宝石颜色枚举
 */
export declare const GemColor: z.ZodEnum<["white", "blue", "green", "red", "black", "gold"]>;
export type GemColor = z.infer<typeof GemColor>;
/**
 * 宝石池
 */
export declare const GemPool: z.ZodObject<{
    white: z.ZodNumber;
    blue: z.ZodNumber;
    green: z.ZodNumber;
    red: z.ZodNumber;
    black: z.ZodNumber;
    gold: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    white: number;
    blue: number;
    green: number;
    red: number;
    black: number;
    gold: number;
}, {
    white: number;
    blue: number;
    green: number;
    red: number;
    black: number;
    gold: number;
}>;
export type GemPool = z.infer<typeof GemPool>;
/**
 * 发展卡
 */
export declare const DevelopmentCard: z.ZodObject<{
    id: z.ZodString;
    tier: z.ZodNumber;
    points: z.ZodNumber;
    bonus: z.ZodEnum<["white", "blue", "green", "red", "black"]>;
    cost: z.ZodObject<{
        white: z.ZodOptional<z.ZodNumber>;
        blue: z.ZodOptional<z.ZodNumber>;
        green: z.ZodOptional<z.ZodNumber>;
        red: z.ZodOptional<z.ZodNumber>;
        black: z.ZodOptional<z.ZodNumber>;
        gold: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        white?: number | undefined;
        blue?: number | undefined;
        green?: number | undefined;
        red?: number | undefined;
        black?: number | undefined;
        gold?: number | undefined;
    }, {
        white?: number | undefined;
        blue?: number | undefined;
        green?: number | undefined;
        red?: number | undefined;
        black?: number | undefined;
        gold?: number | undefined;
    }>;
    imageUrl: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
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
}, {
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
}>;
export type DevelopmentCard = z.infer<typeof DevelopmentCard>;
/**
 * 贵族卡
 */
export declare const NobleCard: z.ZodObject<{
    id: z.ZodString;
    points: z.ZodLiteral<3>;
    requirements: z.ZodRecord<z.ZodEnum<["white", "blue", "green", "red", "black"]>, z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    id: string;
    points: 3;
    requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
}, {
    id: string;
    points: 3;
    requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
}>;
export type NobleCard = z.infer<typeof NobleCard>;
/**
 * 玩家数据
 */
export declare const Player: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    isAI: z.ZodBoolean;
    gems: z.ZodObject<{
        white: z.ZodNumber;
        blue: z.ZodNumber;
        green: z.ZodNumber;
        red: z.ZodNumber;
        black: z.ZodNumber;
        gold: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        white: number;
        blue: number;
        green: number;
        red: number;
        black: number;
        gold: number;
    }, {
        white: number;
        blue: number;
        green: number;
        red: number;
        black: number;
        gold: number;
    }>;
    cards: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        tier: z.ZodNumber;
        points: z.ZodNumber;
        bonus: z.ZodEnum<["white", "blue", "green", "red", "black"]>;
        cost: z.ZodObject<{
            white: z.ZodOptional<z.ZodNumber>;
            blue: z.ZodOptional<z.ZodNumber>;
            green: z.ZodOptional<z.ZodNumber>;
            red: z.ZodOptional<z.ZodNumber>;
            black: z.ZodOptional<z.ZodNumber>;
            gold: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }>;
        imageUrl: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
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
    }, {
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
    }>, "many">;
    reservedCards: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        tier: z.ZodNumber;
        points: z.ZodNumber;
        bonus: z.ZodEnum<["white", "blue", "green", "red", "black"]>;
        cost: z.ZodObject<{
            white: z.ZodOptional<z.ZodNumber>;
            blue: z.ZodOptional<z.ZodNumber>;
            green: z.ZodOptional<z.ZodNumber>;
            red: z.ZodOptional<z.ZodNumber>;
            black: z.ZodOptional<z.ZodNumber>;
            gold: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }>;
        imageUrl: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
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
    }, {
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
    }>, "many">;
    nobles: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        points: z.ZodLiteral<3>;
        requirements: z.ZodRecord<z.ZodEnum<["white", "blue", "green", "red", "black"]>, z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        points: 3;
        requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
    }, {
        id: string;
        points: 3;
        requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
    }>, "many">;
    bonuses: z.ZodObject<{
        white: z.ZodOptional<z.ZodNumber>;
        blue: z.ZodOptional<z.ZodNumber>;
        green: z.ZodOptional<z.ZodNumber>;
        red: z.ZodOptional<z.ZodNumber>;
        black: z.ZodOptional<z.ZodNumber>;
        gold: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        white?: number | undefined;
        blue?: number | undefined;
        green?: number | undefined;
        red?: number | undefined;
        black?: number | undefined;
        gold?: number | undefined;
    }, {
        white?: number | undefined;
        blue?: number | undefined;
        green?: number | undefined;
        red?: number | undefined;
        black?: number | undefined;
        gold?: number | undefined;
    }>;
    score: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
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
}, {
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
}>;
export type Player = z.infer<typeof Player>;
/**
 * 游戏模式
 */
export declare const GameMode: z.ZodEnum<["single", "lan", "online"]>;
export type GameMode = z.infer<typeof GameMode>;
/**
 * 游戏状态
 */
export declare const GameStatus: z.ZodEnum<["waiting", "playing", "paused", "finished"]>;
export type GameStatus = z.infer<typeof GameStatus>;
/**
 * 游戏阶段
 */
export declare const GamePhase: z.ZodEnum<["gem_selection", "card_purchase"]>;
export type GamePhase = z.infer<typeof GamePhase>;
/**
 * 游戏状态
 */
export declare const GameState: z.ZodObject<{
    id: z.ZodString;
    mode: z.ZodEnum<["single", "lan", "online"]>;
    status: z.ZodEnum<["waiting", "playing", "paused", "finished"]>;
    players: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        isAI: z.ZodBoolean;
        gems: z.ZodObject<{
            white: z.ZodNumber;
            blue: z.ZodNumber;
            green: z.ZodNumber;
            red: z.ZodNumber;
            black: z.ZodNumber;
            gold: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            white: number;
            blue: number;
            green: number;
            red: number;
            black: number;
            gold: number;
        }, {
            white: number;
            blue: number;
            green: number;
            red: number;
            black: number;
            gold: number;
        }>;
        cards: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            tier: z.ZodNumber;
            points: z.ZodNumber;
            bonus: z.ZodEnum<["white", "blue", "green", "red", "black"]>;
            cost: z.ZodObject<{
                white: z.ZodOptional<z.ZodNumber>;
                blue: z.ZodOptional<z.ZodNumber>;
                green: z.ZodOptional<z.ZodNumber>;
                red: z.ZodOptional<z.ZodNumber>;
                black: z.ZodOptional<z.ZodNumber>;
                gold: z.ZodOptional<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }>;
            imageUrl: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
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
        }, {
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
        }>, "many">;
        reservedCards: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            tier: z.ZodNumber;
            points: z.ZodNumber;
            bonus: z.ZodEnum<["white", "blue", "green", "red", "black"]>;
            cost: z.ZodObject<{
                white: z.ZodOptional<z.ZodNumber>;
                blue: z.ZodOptional<z.ZodNumber>;
                green: z.ZodOptional<z.ZodNumber>;
                red: z.ZodOptional<z.ZodNumber>;
                black: z.ZodOptional<z.ZodNumber>;
                gold: z.ZodOptional<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }>;
            imageUrl: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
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
        }, {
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
        }>, "many">;
        nobles: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            points: z.ZodLiteral<3>;
            requirements: z.ZodRecord<z.ZodEnum<["white", "blue", "green", "red", "black"]>, z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            points: 3;
            requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
        }, {
            id: string;
            points: 3;
            requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
        }>, "many">;
        bonuses: z.ZodObject<{
            white: z.ZodOptional<z.ZodNumber>;
            blue: z.ZodOptional<z.ZodNumber>;
            green: z.ZodOptional<z.ZodNumber>;
            red: z.ZodOptional<z.ZodNumber>;
            black: z.ZodOptional<z.ZodNumber>;
            gold: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }>;
        score: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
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
    }, {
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
    }>, "many">;
    currentPlayerIndex: z.ZodNumber;
    round: z.ZodNumber;
    phase: z.ZodEnum<["gem_selection", "card_purchase"]>;
    gemPool: z.ZodObject<{
        white: z.ZodNumber;
        blue: z.ZodNumber;
        green: z.ZodNumber;
        red: z.ZodNumber;
        black: z.ZodNumber;
        gold: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        white: number;
        blue: number;
        green: number;
        red: number;
        black: number;
        gold: number;
    }, {
        white: number;
        blue: number;
        green: number;
        red: number;
        black: number;
        gold: number;
    }>;
    cardTiers: z.ZodObject<{
        tier1: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            tier: z.ZodNumber;
            points: z.ZodNumber;
            bonus: z.ZodEnum<["white", "blue", "green", "red", "black"]>;
            cost: z.ZodObject<{
                white: z.ZodOptional<z.ZodNumber>;
                blue: z.ZodOptional<z.ZodNumber>;
                green: z.ZodOptional<z.ZodNumber>;
                red: z.ZodOptional<z.ZodNumber>;
                black: z.ZodOptional<z.ZodNumber>;
                gold: z.ZodOptional<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }>;
            imageUrl: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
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
        }, {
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
        }>, "many">;
        tier2: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            tier: z.ZodNumber;
            points: z.ZodNumber;
            bonus: z.ZodEnum<["white", "blue", "green", "red", "black"]>;
            cost: z.ZodObject<{
                white: z.ZodOptional<z.ZodNumber>;
                blue: z.ZodOptional<z.ZodNumber>;
                green: z.ZodOptional<z.ZodNumber>;
                red: z.ZodOptional<z.ZodNumber>;
                black: z.ZodOptional<z.ZodNumber>;
                gold: z.ZodOptional<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }>;
            imageUrl: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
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
        }, {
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
        }>, "many">;
        tier3: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            tier: z.ZodNumber;
            points: z.ZodNumber;
            bonus: z.ZodEnum<["white", "blue", "green", "red", "black"]>;
            cost: z.ZodObject<{
                white: z.ZodOptional<z.ZodNumber>;
                blue: z.ZodOptional<z.ZodNumber>;
                green: z.ZodOptional<z.ZodNumber>;
                red: z.ZodOptional<z.ZodNumber>;
                black: z.ZodOptional<z.ZodNumber>;
                gold: z.ZodOptional<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }>;
            imageUrl: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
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
        }, {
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
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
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
    }, {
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
    }>;
    nobles: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        points: z.ZodLiteral<3>;
        requirements: z.ZodRecord<z.ZodEnum<["white", "blue", "green", "red", "black"]>, z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        points: 3;
        requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
    }, {
        id: string;
        points: 3;
        requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
    }>, "many">;
    winner: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        isAI: z.ZodBoolean;
        gems: z.ZodObject<{
            white: z.ZodNumber;
            blue: z.ZodNumber;
            green: z.ZodNumber;
            red: z.ZodNumber;
            black: z.ZodNumber;
            gold: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            white: number;
            blue: number;
            green: number;
            red: number;
            black: number;
            gold: number;
        }, {
            white: number;
            blue: number;
            green: number;
            red: number;
            black: number;
            gold: number;
        }>;
        cards: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            tier: z.ZodNumber;
            points: z.ZodNumber;
            bonus: z.ZodEnum<["white", "blue", "green", "red", "black"]>;
            cost: z.ZodObject<{
                white: z.ZodOptional<z.ZodNumber>;
                blue: z.ZodOptional<z.ZodNumber>;
                green: z.ZodOptional<z.ZodNumber>;
                red: z.ZodOptional<z.ZodNumber>;
                black: z.ZodOptional<z.ZodNumber>;
                gold: z.ZodOptional<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }>;
            imageUrl: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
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
        }, {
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
        }>, "many">;
        reservedCards: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            tier: z.ZodNumber;
            points: z.ZodNumber;
            bonus: z.ZodEnum<["white", "blue", "green", "red", "black"]>;
            cost: z.ZodObject<{
                white: z.ZodOptional<z.ZodNumber>;
                blue: z.ZodOptional<z.ZodNumber>;
                green: z.ZodOptional<z.ZodNumber>;
                red: z.ZodOptional<z.ZodNumber>;
                black: z.ZodOptional<z.ZodNumber>;
                gold: z.ZodOptional<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }, {
                white?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
                black?: number | undefined;
                gold?: number | undefined;
            }>;
            imageUrl: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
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
        }, {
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
        }>, "many">;
        nobles: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            points: z.ZodLiteral<3>;
            requirements: z.ZodRecord<z.ZodEnum<["white", "blue", "green", "red", "black"]>, z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            points: 3;
            requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
        }, {
            id: string;
            points: 3;
            requirements: Partial<Record<"white" | "blue" | "green" | "red" | "black", number>>;
        }>, "many">;
        bonuses: z.ZodObject<{
            white: z.ZodOptional<z.ZodNumber>;
            blue: z.ZodOptional<z.ZodNumber>;
            green: z.ZodOptional<z.ZodNumber>;
            red: z.ZodOptional<z.ZodNumber>;
            black: z.ZodOptional<z.ZodNumber>;
            gold: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }>;
        score: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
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
    }, {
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
    }>>;
    turnStartTime: z.ZodNumber;
    turnDuration: z.ZodDefault<z.ZodNumber>;
    history: z.ZodArray<z.ZodAny, "many">;
}, "strip", z.ZodTypeAny, {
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
}, {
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
    turnDuration?: number | undefined;
}>;
export type GameState = z.infer<typeof GameState>;
/**
 * 游戏动作
 */
export declare const GameAction: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
    type: z.ZodLiteral<"TAKE_GEMS">;
    payload: z.ZodObject<{
        gems: z.ZodObject<{
            white: z.ZodOptional<z.ZodNumber>;
            blue: z.ZodOptional<z.ZodNumber>;
            green: z.ZodOptional<z.ZodNumber>;
            red: z.ZodOptional<z.ZodNumber>;
            black: z.ZodOptional<z.ZodNumber>;
            gold: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        gems: {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        };
    }, {
        gems: {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        };
    }>;
}, "strip", z.ZodTypeAny, {
    type: "TAKE_GEMS";
    payload: {
        gems: {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        };
    };
}, {
    type: "TAKE_GEMS";
    payload: {
        gems: {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        };
    };
}>, z.ZodObject<{
    type: z.ZodLiteral<"PURCHASE_CARD">;
    payload: z.ZodObject<{
        cardId: z.ZodString;
        payment: z.ZodObject<{
            white: z.ZodOptional<z.ZodNumber>;
            blue: z.ZodOptional<z.ZodNumber>;
            green: z.ZodOptional<z.ZodNumber>;
            red: z.ZodOptional<z.ZodNumber>;
            black: z.ZodOptional<z.ZodNumber>;
            gold: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }, {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        cardId: string;
        payment: {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        };
    }, {
        cardId: string;
        payment: {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        };
    }>;
}, "strip", z.ZodTypeAny, {
    type: "PURCHASE_CARD";
    payload: {
        cardId: string;
        payment: {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        };
    };
}, {
    type: "PURCHASE_CARD";
    payload: {
        cardId: string;
        payment: {
            white?: number | undefined;
            blue?: number | undefined;
            green?: number | undefined;
            red?: number | undefined;
            black?: number | undefined;
            gold?: number | undefined;
        };
    };
}>, z.ZodObject<{
    type: z.ZodLiteral<"RESERVE_CARD">;
    payload: z.ZodObject<{
        cardId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        cardId: string;
    }, {
        cardId: string;
    }>;
}, "strip", z.ZodTypeAny, {
    type: "RESERVE_CARD";
    payload: {
        cardId: string;
    };
}, {
    type: "RESERVE_CARD";
    payload: {
        cardId: string;
    };
}>, z.ZodObject<{
    type: z.ZodLiteral<"END_TURN">;
    payload: z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>;
}, "strip", z.ZodTypeAny, {
    type: "END_TURN";
    payload: {};
}, {
    type: "END_TURN";
    payload: {};
}>]>;
export type GameAction = z.infer<typeof GameAction>;
//# sourceMappingURL=game.d.ts.map