import { SpinningMode } from './SpinningMode.js';
/**
 * Immediate placement mode for super-turbo skip.
 * Symbols snap to position instantly. no actual spinning animation.
 */
export declare class ImmediateMode implements SpinningMode {
    readonly name = "immediate";
    computeDeltaY(_symbolHeight: number, _speed: number, _deltaMs: number): number;
}
//# sourceMappingURL=ImmediateMode.d.ts.map