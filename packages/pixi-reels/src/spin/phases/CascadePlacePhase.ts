import type { gsap } from 'gsap';
import { getGsap } from '../../utils/gsapRef.js';
import { ReelPhase } from './ReelPhase.js';
import type { ReelSymbol } from '../../symbols/ReelSymbol.js';
import type { EventEmitter } from '../../events/EventEmitter.js';
import type { ReelSetEvents } from '../../events/ReelEvents.js';
import { computeDropOffsets } from '../../cascade/tumbleAlgorithm.js';

export interface CascadePlacePhaseConfig {
  /** Full target frame for this reel: buffer-above + visible + buffer-below. */
  targetFrame: string[];
  /** Visible rows whose old symbols were "winners" cleared since the last
   *  placement. Empty AND `initial: false` ⇒ no movement on this reel. */
  winnerRows: number[];
  /** `true` for Moment A (initial spin); `false` for Moment B (refill). */
  initial: boolean;
  /** Per-reel delay before placement, in ms. */
  delay?: number;
  /** Reel-set event bus, injected by SpinController. */
  events: EventEmitter<ReelSetEvents>;
}

/**
 * Identity-swap half of the tumble cascade. Runs after `CascadeFallPhase`
 * (Moment A) or right at the start of `refill()` (Moment B).
 *
 * Mechanically tiny: it calls `reel.placeSymbols(visible)` to swap visible
 * symbol identities, then fires `cascade:place:end`. Listeners on that
 * event (badges, decorations, multiplier overlays) run synchronously
 * BEFORE `CascadeDropInPhase` starts the drop tweens. so anything you
 * attach to a new symbol falls WITH it, not after landing.
 */
export class CascadePlacePhase extends ReelPhase<CascadePlacePhaseConfig> {
  readonly name = 'cascade:place';
  readonly skippable = true;

  private _config: CascadePlacePhaseConfig | null = null;
  private _delayedCall: gsap.core.Tween | null = null;

  protected onEnter(config: CascadePlacePhaseConfig): void {
    this._config = config;
    const delaySec = (config.delay ?? 0) / 1000;
    if (delaySec > 0) {
      this._delayedCall = getGsap().delayedCall(delaySec, () => this._doPlace());
    } else {
      this._doPlace();
    }
  }

  /**
   * Map the positional `targetFrame` (buffer-above … visible … buffer-below)
   * into the index shape `Reel.placeSymbols` expects: visible rows at positive
   * indices `[0..visibleRows)`, buffer-above rows as NEGATIVE-index properties
   * (`[-1]` closest above … `[-bufferAbove]` furthest). placeSymbols reads
   * buffer-above strip cells from those negative slots; a plain `slice` of just
   * the visible window has none, so placeSymbols re-randomizes the buffer. that
   * destroys a big-symbol anchor living in bufferAbove (a partial-visibility
   * "tail-visible" block) and leaves its visible OCCUPIED stub uncovered, so
   * the block's visible cell renders empty. Buffer-below cells are left to
   * placeSymbols' random fill — they're masked and never carry a visible anchor.
   */
  private _placement(targetFrame: string[]): string[] {
    const bufferAbove = this._reel.bufferAbove;
    const placement = targetFrame.slice(bufferAbove, bufferAbove + this._reel.visibleRows);
    for (let k = 1; k <= bufferAbove; k++) {
      (placement as Record<number, string>)[-k] = targetFrame[bufferAbove - k];
    }
    return placement;
  }

  private _doPlace(): void {
    this._delayedCall = null;
    if (!this._config) return;

    const reel = this._reel;
    const { targetFrame, events } = this._config;

    reel.placeSymbols(this._placement(targetFrame));
    // Defensive: CascadeFallPhase displaces views by `fallDistance` and pool
    // reuse can leak the post-fall y onto same-id replacements when
    // `_placeSymbolView` runs BEFORE the motion snap inside placeSymbols.
    // Calling snapToGrid here guarantees every view sits at its grid Y
    // before listeners on `cascade:place:end` (or CascadeDropInPhase) read
    // them.
    reel.snapToGrid();
    reel.notifySpinEnd();

    // Visibility split (Colorful Play parity): SURVIVORS that don't move
    // (offsetRows === 0) stay visible at grid Y. MOVERS are positioned at their
    // drop-START Y (survivors that slide → their OLD row; new symbols → above the
    // mask) and kept at alpha 1 — they are NEVER parked at alpha 0 at grid Y.
    // Parking a mover at alpha 0 opened a one-frame vanish window: if a render
    // frame landed in the place→drop handoff, every above-hole symbol blinked
    // out. Reference slots (gates-of-fire-horse) never hide survivors — they
    // tween the same sprite's y with alpha pinned to 1 — so we mirror that here.
    const offsets = computeDropOffsets(
      reel.visibleRows,
      this._config.winnerRows,
      { initial: this._config.initial },
    );
    // Big symbols: every occupied cell of a block resolves to the SAME anchor
    // view. Position it ONCE, keyed on the first visible row of the block
    // (top-to-bottom), so a moving block's anchor is placed at its single
    // drop-start Y rather than being repositioned per occupied row.
    const cellHeight = reel.motion.slotHeight;
    const placedSymbols: ReelSymbol[] = [];
    const handledAnchors = new Set<number>();
    for (const off of offsets) {
      const anchorRow = reel.getAnchorRow(off.row);
      if (anchorRow !== off.row && handledAnchors.has(anchorRow)) continue;
      handledAnchors.add(anchorRow);
      const sym = reel.getSymbolAt(off.row);
      sym.view.visible = true;
      sym.view.alpha = 1;
      if (off.offsetRows !== 0) {
        // finalY = off.row * cellHeight (see ReelMotion.snapToGrid). A moving
        // SURVIVOR (Moment B, originalRow >= 0) starts at its old row so it
        // slides down; a NEW symbol (originalRow < 0) starts above the mask.
        // Either way the view is clipped-or-visible-at-a-correct-position with
        // alpha 1, so a stray render frame here can never vanish it. DropIn
        // recomputes the same startY before tweening, so this is idempotent.
        sym.view.y =
          !this._config.initial && off.originalRow >= 0
            ? off.originalRow * cellHeight
            : off.row * cellHeight - reel.visibleRows * cellHeight;
      }
      placedSymbols.push(sym);
    }

    events.emit('cascade:place:end', {
      reelIndex: reel.reelIndex,
      placedSymbols,
      isInitial: this._config.initial,
      winnerRows: this._config.winnerRows,
    });

    this._complete();
  }

  update(_deltaMs: number): void {}

  protected onSkip(): void {
    if (this._delayedCall) {
      this._delayedCall.kill();
      this._delayedCall = null;
    }
    // If skipped before placement, force the placement so the reel lands
    // on the right identities AND every visible view is fully revealed
    // (skip == "show me the final landed state right now").
    if (this._config) {
      const reel = this._reel;
      reel.placeSymbols(this._placement(this._config.targetFrame));
      for (let row = 0; row < reel.visibleRows; row++) {
        const view = reel.getSymbolAt(row).view;
        view.alpha = 1;
        view.visible = true;
      }
    }
  }
}
