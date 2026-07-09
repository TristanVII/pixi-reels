import { SpinningMode } from './SpinningMode.js';
/**
 * Standard top-to-bottom reel spinning.
 * Symbols scroll downward at constant speed, wrapping around.
 */
export declare class StandardMode implements SpinningMode {
    readonly name = "standard";
    computeDeltaY(symbolHeight: number, speed: number, deltaMs: number): number;
}
//# sourceMappingURL=StandardMode.d.ts.map