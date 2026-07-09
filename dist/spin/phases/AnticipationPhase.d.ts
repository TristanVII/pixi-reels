import { ReelPhase } from './ReelPhase.js';
export interface AnticipationPhaseConfig {
    /** Duration override in ms. Uses speed profile anticipationDelay if not set. */
    duration?: number;
    /** Speed multiplier during anticipation. Default: 0.3 (30% of spin speed). */
    speedMultiplier?: number;
}
/**
 * Anticipation phase: slow-down tease before a reel stops.
 *
 * Decelerates to a fraction of spin speed, holds for a duration, then hands
 * off to StopPhase. StopPhase resets speed to full spin speed at the start
 * of its spin-out stage, so leaving speed low here is fine.
 */
export declare class AnticipationPhase extends ReelPhase<AnticipationPhaseConfig> {
    readonly name = "anticipation";
    readonly skippable = true;
    private _tween;
    protected onEnter(config: AnticipationPhaseConfig): void;
    update(_deltaMs: number): void;
    protected onSkip(): void;
    private _kill;
}
//# sourceMappingURL=AnticipationPhase.d.ts.map