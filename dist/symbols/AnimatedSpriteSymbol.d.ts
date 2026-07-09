import { Texture } from 'pixi.js';
import { ReelSymbol } from './ReelSymbol.js';
export interface AnimatedSpriteSymbolOptions {
    /** Map of symbolId → array of frame textures. */
    frames: Record<string, Texture[]>;
    /** Playback speed (frames per second multiplier). Default: 1. */
    animationSpeed?: number;
    /** Anchor point. Default: { x: 0.5, y: 0.5 }. */
    anchor?: {
        x: number;
        y: number;
    };
}
/**
 * Symbol implementation using PixiJS AnimatedSprite.
 * Swaps frame arrays on activate. Win animation plays the full sequence.
 */
export declare class AnimatedSpriteSymbol extends ReelSymbol {
    private _animSprite;
    private _frames;
    private _animationSpeed;
    private _winResolve;
    constructor(options: AnimatedSpriteSymbolOptions);
    protected onActivate(symbolId: string): void;
    protected onDeactivate(): void;
    playWin(): Promise<void>;
    stopAnimation(): void;
    resize(width: number, height: number): void;
}
//# sourceMappingURL=AnimatedSpriteSymbol.d.ts.map