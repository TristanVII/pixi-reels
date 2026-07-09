import { t as e } from "./ReelSymbol-C9QQ30ER.js";
import { t } from "./SpineSymbol-C_pacfc4.js";
import { Spine as n } from "@esotericsoftware/spine-pixi-v8";
//#region src/spine/SpineReelSymbol.ts
var r = class extends e {
	_spines = /* @__PURE__ */ new Map();
	_currentSpine = null;
	_spineMap;
	_defaultAnims;
	_overrides;
	_scale;
	_autoPlayBlur;
	_autoPlayLanding;
	_oneShotResolve = null;
	_cellWidth = 0;
	_cellHeight = 0;
	constructor(e) {
		super(), this._spineMap = e.spineMap, this._defaultAnims = {
			idle: e.idleAnimation ?? "idle",
			win: e.winAnimation ?? "win",
			landing: e.landingAnimation ?? "landing",
			out: e.outAnimation ?? "disintegration",
			blur: e.blurAnimation ?? "blur"
		}, this._overrides = e.animations ?? {}, this._scale = e.scale ?? 1, this._autoPlayBlur = e.autoPlayBlur ?? !1, this._autoPlayLanding = e.autoPlayLanding ?? !1;
	}
	onReelSpinStart() {
		this._autoPlayBlur && this.playBlur();
	}
	onReelSpinEnd() {
		this._autoPlayBlur && this.stopAnimation();
	}
	onReelLanded() {
		this._autoPlayLanding && this.playLanding();
	}
	_animNameFor(e) {
		return this._overrides[this.symbolId]?.[e] ?? this._defaultAnims[e];
	}
	onActivate(e) {
		this._currentSpine && (this._currentSpine.visible = !1);
		let t = this._spines.get(e);
		if (!t) {
			let r = this._spineMap[e];
			if (!r) return;
			t = n.from({
				skeleton: r.skeleton,
				atlas: r.atlas
			}), t.scale.set(this._scale), this.view.addChild(t), this._spines.set(e, t);
		}
		this._positionSpine(t), t.visible = !0, this._currentSpine = t, this._resolveOneShot();
		let r = this._animNameFor("idle");
		t.skeleton.data.findAnimation(r) && t.state.setAnimation(0, r, !0);
	}
	onDeactivate() {
		this._currentSpine &&= (this._currentSpine.state.clearTracks(), this._currentSpine.state.removeListener(this._currentListener), this._currentSpine.skeleton.setToSetupPose(), this._currentSpine.visible = !1, null), this._resolveOneShot();
	}
	async playWin() {
		return this._playOneShot(this._animNameFor("win"), 0, !0);
	}
	async playLanding() {
		return this._playOneShot(this._animNameFor("landing"), 0, !0);
	}
	async playOut() {
		return this._playOneShot(this._animNameFor("out"), 0, !1);
	}
	async playDestroy(e) {
		let t = this._animNameFor("out");
		if (!this._currentSpine?.skeleton.data.findAnimation(t)) return super.playDestroy(e);
		let n = e?.signal;
		if (n?.aborted) {
			this.view.alpha = 0;
			return;
		}
		let r = e?.delay ?? 0;
		if (r > 0 && await new Promise((e) => {
			let t = setTimeout(() => {
				n && n.removeEventListener("abort", i), e(!1);
			}, r * 1e3), i = () => {
				clearTimeout(t), e(!0);
			};
			n && n.addEventListener("abort", i, { once: !0 });
		})) {
			this.view.alpha = 0;
			return;
		}
		if (n) {
			let e = () => {
				this._resolveOneShot(), this.view.alpha = 0;
			};
			if (n.aborted) {
				e();
				return;
			}
			n.addEventListener("abort", e, { once: !0 });
			try {
				await this.playOut();
			} finally {
				n.removeEventListener("abort", e);
			}
			return;
		}
		return this.playOut();
	}
	playBlur() {
		if (!this._currentSpine) return;
		let e = this._animNameFor("blur");
		this._currentSpine.skeleton.data.findAnimation(e) && (this._resolveOneShot(), this._currentSpine.state.setAnimation(0, e, !0));
	}
	playOnTrack(e, t, n = !1) {
		return !this._currentSpine || !this._currentSpine.skeleton.data.findAnimation(t) ? null : this._currentSpine.state.setAnimation(e, t, n);
	}
	stopAnimation() {
		if (!this._currentSpine) return;
		this._resolveOneShot();
		let e = this._animNameFor("idle");
		this._currentSpine.skeleton.data.findAnimation(e) && this._currentSpine.state.setAnimation(0, e, !0);
	}
	get spine() {
		return this._currentSpine;
	}
	_currentListener = {};
	_resolveOneShot() {
		if (this._currentSpine && this._currentSpine.state.removeListener(this._currentListener), this._currentListener = {}, this._oneShotResolve) {
			let e = this._oneShotResolve;
			this._oneShotResolve = null, e();
		}
	}
	async _playOneShot(e, t, n) {
		if (!this._currentSpine) return;
		let r = this._currentSpine;
		if (r.skeleton.data.findAnimation(e)) return this._resolveOneShot(), new Promise((i) => {
			this._oneShotResolve = i;
			let a = r.state.setAnimation(t, e, !1), o = { complete: (e) => {
				if (e === a) {
					if (r.state.removeListener(this._currentListener), this._currentListener = {}, n) {
						let e = this._animNameFor("idle");
						r.skeleton.data.findAnimation(e) && r.state.setAnimation(t, e, !0);
					}
					if (this._oneShotResolve) {
						let e = this._oneShotResolve;
						this._oneShotResolve = null, e();
					}
				}
			} };
			this._currentListener = o, r.state.addListener(o);
		});
	}
	resize(e, t) {
		this._cellWidth = e, this._cellHeight = t;
		for (let [, e] of this._spines) this._positionSpine(e);
	}
	_positionSpine(e) {
		e.x = this._cellWidth / 2, e.y = this._cellHeight / 2;
	}
	onDestroy() {
		for (let [, e] of this._spines) e.state.clearListeners(), e.destroy();
		this._spines.clear();
	}
};
//#endregion
export { r as SpineReelSymbol, t as SpineSymbol };

//# sourceMappingURL=spine.js.map