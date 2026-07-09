import { Texture } from 'pixi.js';
import { ReelSymbol } from './ReelSymbol.js';
export interface SpriteSymbolOptions {
    /** Map of symbolId → Texture. */
    textures: Record<string, Texture>;
    /** Anchor point. Default: { x: 0.5, y: 0.5 }. */
    anchor?: {
        x: number;
        y: number;
    };
}
/**
 * Symbol implementation using a simple PixiJS Sprite.
 * Swaps texture on activate. Win animation is a scale pulse via GSAP.
 */
export declare class SpriteSymbol extends ReelSymbol {
    private _sprite;
    private _textures;
    private _winTween;
    constructor(options: SpriteSymbolOptions);
    protected onActivate(symbolId: string): void;
    protected onDeactivate(): void;
    playWin(): Promise<void>;
    stopAnimation(): void;
    resize(width: number, height: number): void;
    protected onDestroy(): void;
    private _killWinTween;
}
//# sourceMappingURL=SpriteSymbol.d.ts.map