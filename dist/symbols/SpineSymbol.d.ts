import { ReelSymbol } from './ReelSymbol.js';
/**
 * Resolves once the optional `@esotericsoftware/spine-pixi-v8` import has
 * settled (whether or not it was installed). Await this before constructing
 * `SpineSymbol`s if you build the reel set immediately on app start, so a cold
 * load can't throw the misleading "not installed" error.
 */
export declare function whenSpineReady(): Promise<void>;
export interface SpineSymbolOptions {
    /** Map of symbolId → SkeletonData. */
    skeletonDataMap: Record<string, any>;
    /** Default animation name to play in idle. Default: 'idle'. */
    idleAnimation?: string;
    /** Animation name to play on win. Default: 'win'. */
    winAnimation?: string;
    /** Default skin name. Default: 'default'. */
    defaultSkin?: string;
    /**
     * Fail loud on unmapped animations. When `true`, activating or winning with
     * a configured animation name that the skeleton doesn't define throws instead
     * of silently showing nothing (catches typos like `ide` vs `idle`). Default
     * `false` to preserve the lenient behavior. See ADR 011.
     */
    strict?: boolean;
}
/**
 * Symbol implementation using Spine 2D skeletal animation.
 *
 * Requires `@esotericsoftware/spine-pixi-v8` as an optional peer dependency.
 * If Spine is not installed, constructing a SpineSymbol will throw.
 */
export declare class SpineSymbol extends ReelSymbol {
    private _spine;
    private _skeletonDataMap;
    private _idleAnimation;
    private _winAnimation;
    private _defaultSkin;
    private _winResolve;
    private _currentSkeletonKey;
    private _strict;
    constructor(options: SpineSymbolOptions);
    protected onActivate(symbolId: string): void;
    protected onDeactivate(): void;
    playWin(): Promise<void>;
    stopAnimation(): void;
    resize(width: number, height: number): void;
    protected onDestroy(): void;
}
//# sourceMappingURL=SpineSymbol.d.ts.map