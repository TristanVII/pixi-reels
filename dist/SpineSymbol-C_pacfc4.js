import { t as e } from "./ReelSymbol-C9QQ30ER.js";
//#region src/symbols/SpineSymbol.ts
var t = null, n = (async () => {
	try {
		t = (await import("@esotericsoftware/spine-pixi-v8")).Spine;
	} catch {}
})();
function r() {
	return n;
}
var i = class extends e {
	_spine = null;
	_skeletonDataMap;
	_idleAnimation;
	_winAnimation;
	_defaultSkin;
	_winResolve = null;
	_currentSkeletonKey = "";
	_strict;
	constructor(e) {
		if (super(), !t) throw Error("SpineSymbol could not use @esotericsoftware/spine-pixi-v8. Either it is not installed (npm install @esotericsoftware/spine-pixi-v8), or its dynamic import has not resolved yet on a cold start — await whenSpineReady() before constructing SpineSymbols.");
		this._skeletonDataMap = e.skeletonDataMap, this._idleAnimation = e.idleAnimation ?? "idle", this._winAnimation = e.winAnimation ?? "win", this._defaultSkin = e.defaultSkin ?? "default", this._strict = e.strict ?? !1;
	}
	onActivate(e) {
		let n = this._skeletonDataMap[e];
		if (n) {
			if (this._currentSkeletonKey !== e && (this._spine && (this.view.removeChild(this._spine), this._spine.destroy()), this._spine = new t({ skeletonData: n }), this.view.addChild(this._spine), this._currentSkeletonKey = e), this._spine.skeleton.data.findSkin(this._defaultSkin) && (this._spine.skeleton.setSkinByName(this._defaultSkin), this._spine.skeleton.setSlotsToSetupPose()), this._spine.skeleton.data.findAnimation(this._idleAnimation)) this._spine.state.setAnimation(0, this._idleAnimation, !0);
			else if (this._strict) throw Error(`SpineSymbol(strict): idle animation '${this._idleAnimation}' not found on skeleton '${e}'.`);
		}
	}
	onDeactivate() {
		if (this._spine && (this._spine.state.clearListeners(), this._spine.state.clearTracks()), this._winResolve) {
			let e = this._winResolve;
			this._winResolve = null, e();
		}
	}
	async playWin() {
		if (this._spine) {
			if (!this._spine.skeleton.data.findAnimation(this._winAnimation)) {
				if (this._strict) throw Error(`SpineSymbol(strict): win animation '${this._winAnimation}' not found on skeleton '${this._currentSkeletonKey}'.`);
				return;
			}
			return new Promise((e) => {
				this._winResolve = e;
				let t = this._spine.state.setAnimation(0, this._winAnimation, !1);
				this._spine.state.addListener({ complete: (n) => {
					n === t && (this._spine.state.clearListeners(), this._spine.skeleton.data.findAnimation(this._idleAnimation) && this._spine.state.setAnimation(0, this._idleAnimation, !0), this._winResolve = null, e());
				} });
			});
		}
	}
	stopAnimation() {
		this._spine && (this._spine.state.clearListeners(), this._spine.skeleton.data.findAnimation(this._idleAnimation) && this._spine.state.setAnimation(0, this._idleAnimation, !0), this._winResolve &&= (this._winResolve(), null));
	}
	resize(e, t) {
		if (!this._spine) return;
		let n = this._spine.getBounds();
		n.width > 0 && n.height > 0 && this._spine.scale.set(e / n.width, t / n.height);
	}
	onDestroy() {
		if (this._spine &&= (this._spine.state.clearListeners(), this._spine.destroy(), null), this._winResolve) {
			let e = this._winResolve;
			this._winResolve = null, e();
		}
	}
};
//#endregion
export { r as n, i as t };

//# sourceMappingURL=SpineSymbol-C_pacfc4.js.map