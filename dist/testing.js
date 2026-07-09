import { c as e, n as t, r as n } from "./debug-DJ728TpA.js";
import { t as r } from "./ReelSymbol-C9QQ30ER.js";
//#region src/testing/FakeTicker.ts
var i = class {
	deltaMS = 16;
	deltaTime = 1;
	elapsedMS = 0;
	lastTime = 0;
	speed = 1;
	started = !1;
	FPS = 60;
	minFPS = 10;
	maxFPS = 0;
	_callbacks = [];
	add(e) {
		return this._callbacks.push(e), this;
	}
	addOnce(e) {
		let t = (n) => {
			this.remove(t), e(n);
		};
		return this.add(t);
	}
	remove(e) {
		let t = this._callbacks.indexOf(e);
		return t !== -1 && this._callbacks.splice(t, 1), this;
	}
	start() {
		return this.started = !0, this;
	}
	stop() {
		return this.started = !1, this;
	}
	destroy() {
		this._callbacks.length = 0, this.started = !1;
	}
	tick(e = 16) {
		this.deltaMS = e, this.deltaTime = e / (1e3 / 60), this.elapsedMS += e, this.lastTime += e;
		let t = this._callbacks.slice();
		for (let e of t) e(this);
	}
	tickFor(e, t = 16) {
		let n = e;
		for (; n > 0;) {
			let e = Math.min(t, n);
			this.tick(e), n -= e;
		}
	}
	get listenerCount() {
		return this._callbacks.length;
	}
}, a = class extends r {
	_width = 0;
	_height = 0;
	onActivate(e) {}
	onDeactivate() {}
	async playWin() {}
	stopAnimation() {}
	resize(e, t) {
		this._width = e, this._height = t;
	}
	get width() {
		return this._width;
	}
	get height() {
		return this._height;
	}
};
//#endregion
//#region src/testing/testHarness.ts
function o(t = {}) {
	let n = t.reels ?? 5, r = t.symbolIds ?? [
		"a",
		"b",
		"c"
	], o = t.weights ?? {}, c = t.symbolSize ?? {
		width: 100,
		height: 100
	}, l = new i(), u = new e().reels(n).symbolSize(c.width, c.height).ticker(l).symbols((e) => {
		for (let t of r) e.register(t, a, {});
	});
	t.multiways ? u.multiways(t.multiways) : Array.isArray(t.visibleRows) ? u.visibleRowsPerReel(t.visibleRows) : u.visibleRows(t.visibleRows ?? 3), t.symbolGap && u.symbolGap(t.symbolGap.x, t.symbolGap.y), Object.keys(o).length > 0 && u.weights(o), t.symbolData && u.symbolData(t.symbolData), t.bufferSymbols !== void 0 && u.bufferSymbols(t.bufferSymbols), t.initialFrame && u.initialFrame(t.initialFrame);
	let d = u.build();
	return {
		reelSet: d,
		ticker: l,
		advance(e, t = 16) {
			l.tickFor(e, t);
		},
		async spinAndLand(e) {
			return s(d, e);
		},
		destroy() {
			d.destroy(), l.destroy();
		}
	};
}
async function s(e, t) {
	let n = t.length === 0 ? [] : Array.isArray(t[0]) ? t.map((e) => ({ visible: e })) : t, r = e.spin();
	return e.setResult(n), e.slamStop(), r;
}
function c(e, t) {
	let n = [];
	for (let r of t) e.events.on(r, (...e) => {
		n.push({
			event: r,
			args: e
		});
	});
	return n;
}
function l(e, r) {
	let i = n(e).grid, a = [];
	if (i.length !== r.length) throw Error(`Grid reel count mismatch: expected ${r.length} got ${i.length}\n${t(e)}`);
	for (let e = 0; e < r.length; e++) {
		if (r[e].length !== i[e].length) {
			a.push(`  reel ${e} row count: expected ${r[e].length} got ${i[e].length}`);
			continue;
		}
		for (let t = 0; t < r[e].length; t++) r[e][t] !== i[e][t] && a.push(`  reel ${e} row ${t}: expected "${r[e][t]}" got "${i[e][t]}"`);
	}
	if (a.length > 0) throw Error(`Grid mismatch:\n${a.join("\n")}\n\nCurrent grid:\n${t(e)}`);
}
function u(e, t) {
	let r = 0;
	for (let i of n(e).grid) for (let e of i) e === t && r++;
	return r;
}
//#endregion
export { i as FakeTicker, a as HeadlessSymbol, c as captureEvents, u as countSymbol, o as createTestReelSet, l as expectGrid, s as spinAndLand };

//# sourceMappingURL=testing.js.map