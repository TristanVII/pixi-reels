import { Container as e } from "pixi.js";
import { gsap as t } from "gsap";
//#region src/utils/gsapRef.ts
var n = t;
function r(e) {
	n = e;
}
function i() {
	return n;
}
//#endregion
//#region src/symbols/ReelSymbol.ts
var a = class {
	view;
	_symbolId = "";
	_isDestroyed = !1;
	constructor() {
		this.view = new e();
	}
	get symbolId() {
		return this._symbolId;
	}
	get isDestroyed() {
		return this._isDestroyed;
	}
	activate(e) {
		this._symbolId = e, this.view.visible = !0, this.view.alpha = 1, this.view.scale.set(1, 1), this.view.rotation = 0, this.view.filters = null, this.view.zIndex = 0, this.onActivate(e);
	}
	deactivate() {
		this.stopAnimation(), this.onDeactivate(), this._symbolId = "", this.view.visible = !1, this.view.alpha = 1, this.view.scale.set(1, 1), this.view.rotation = 0, this.view.filters = null, this.view.zIndex = 0;
	}
	reset() {
		this.deactivate();
	}
	destroy() {
		this._isDestroyed ||= (this.stopAnimation(), this.onDeactivate(), this.onDestroy(), this.view.destroyed || this.view.destroy({ children: !0 }), !0);
	}
	onDestroy() {}
	async playDestroy(e) {
		let t = this.view, n = t.pivot.x, r = t.pivot.y, a = t.x, o = t.y, s = t.getLocalBounds(), c = s.x + s.width / 2, l = s.y + s.height / 2;
		t.pivot.set(c, l), t.x = a + (c - n), t.y = o + (l - r);
		let u = e?.delay ?? 0, d = e?.signal, f = () => {
			t.alpha = 0, t.scale.set(0, 0);
		};
		if (d?.aborted) {
			f(), t.pivot.set(n, r), t.x = a, t.y = o, t.scale.set(1, 1), t.alpha = 0;
			return;
		}
		await new Promise((e) => {
			let n = i().timeline({
				onComplete: () => {
					d && d.removeEventListener("abort", r), e();
				},
				delay: u
			}).to(t.scale, {
				x: 1.1,
				y: 1.1,
				duration: .06,
				ease: "back.out(2.5)"
			}).to(t.scale, {
				x: 0,
				y: 0,
				duration: .14,
				ease: "power3.in"
			}, "<+=0.04").to(t, {
				alpha: 0,
				duration: .14,
				ease: "power3.in"
			}, "<"), r = () => {
				n.kill(), f(), e();
			};
			d && d.addEventListener("abort", r, { once: !0 });
		}), t.pivot.set(n, r), t.x = a, t.y = o, t.scale.set(1, 1);
	}
	onReelSpinStart() {}
	onReelSpinEnd() {}
	onReelLanded() {}
};
//#endregion
export { i as n, r, a as t };

//# sourceMappingURL=ReelSymbol-C9QQ30ER.js.map