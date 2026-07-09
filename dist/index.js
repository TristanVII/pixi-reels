import { C as e, D as t, E as n, O as r, S as i, T as a, _ as o, a as s, b as c, c as l, d as u, f as d, g as f, h as p, i as m, l as h, m as g, n as _, o as v, p as y, r as b, s as x, t as S, u as C, v as w, w as T, x as E, y as D } from "./debug-DJ728TpA.js";
import { n as O, t as k } from "./ReelSymbol-C9QQ30ER.js";
import { n as A, t as j } from "./SpineSymbol-C_pacfc4.js";
import { AnimatedSprite as M, Container as N, Graphics as P, Sprite as F } from "pixi.js";
//#region src/symbols/SpriteSymbol.ts
var I = class extends k {
	_sprite;
	_textures;
	_winTween = null;
	constructor(e) {
		super(), this._textures = e.textures;
		let t = e.anchor ?? {
			x: 0,
			y: 0
		};
		this._sprite = new F(), this._sprite.anchor.set(t.x, t.y), this.view.addChild(this._sprite);
	}
	onActivate(e) {
		let t = this._textures[e];
		t && (this._sprite.texture = t);
	}
	onDeactivate() {
		this._killWinTween(), this._sprite.scale.set(1, 1);
	}
	async playWin() {
		return this._killWinTween(), new Promise((e) => {
			this._winTween = O().to(this._sprite.scale, {
				x: 1.15,
				y: 1.15,
				duration: .15,
				yoyo: !0,
				repeat: 1,
				ease: "power2.inOut",
				onComplete: e
			});
		});
	}
	stopAnimation() {
		this._killWinTween(), this._sprite.scale.set(1, 1);
	}
	resize(e, t) {
		this._sprite.width = e, this._sprite.height = t;
	}
	onDestroy() {
		this._killWinTween();
	}
	_killWinTween() {
		this._winTween &&= (this._winTween.kill(), null);
	}
}, L = class extends k {
	_animSprite;
	_frames;
	_animationSpeed;
	_winResolve = null;
	constructor(e) {
		super(), this._frames = e.frames, this._animationSpeed = e.animationSpeed ?? 1;
		let t = e.anchor ?? {
			x: 0,
			y: 0
		}, n = Object.values(this._frames)[0] ?? [];
		this._animSprite = new M(n.length > 0 ? n : []), this._animSprite.anchor.set(t.x, t.y), this._animSprite.animationSpeed = this._animationSpeed, this._animSprite.loop = !1, this.view.addChild(this._animSprite);
	}
	onActivate(e) {
		let t = this._frames[e];
		t && t.length > 0 && (this._animSprite.textures = t, this._animSprite.gotoAndStop(0));
	}
	onDeactivate() {
		this._animSprite.stop(), this._winResolve = null;
	}
	async playWin() {
		return new Promise((e) => {
			this._winResolve = e, this._animSprite.loop = !1, this._animSprite.onComplete = () => {
				this._winResolve = null, this._animSprite.onComplete = void 0, this._animSprite.gotoAndStop(0), e();
			}, this._animSprite.gotoAndPlay(0);
		});
	}
	stopAnimation() {
		this._animSprite.stop(), this._animSprite.gotoAndStop(0), this._winResolve &&= (this._winResolve(), null);
	}
	resize(e, t) {
		this._animSprite.width = e, this._animSprite.height = t, this._animSprite.x = e * this._animSprite.anchor.x, this._animSprite.y = t * this._animSprite.anchor.y;
	}
}, R = class extends k {
	onActivate(e) {}
	onDeactivate() {}
	async playWin() {}
	stopAnimation() {}
	resize(e, t) {}
}, z = class {
	name = "cascade";
	_gravity;
	constructor(e = 1.5) {
		this._gravity = e;
	}
	computeDeltaY(e, t, n) {
		let r = e * t * this._gravity * n / 1e3;
		return Math.min(r, e);
	}
}, B = class {
	name = "immediate";
	computeDeltaY(e, t, n) {
		return 0;
	}
}, V = (e) => `${e.col},${e.row}`, H = "default", U = class {
	container;
	cols;
	rows;
	cellSize;
	gap;
	emptyId;
	_reels = /* @__PURE__ */ new Map();
	_cells = [];
	_destroyed = !1;
	constructor(e) {
		if (!e.ticker) throw Error("BoardGrid: a ticker is required.");
		this.cols = e.cols, this.rows = e.rows, this.cellSize = e.cellSize, this.gap = e.gap ?? 4, this.emptyId = e.emptyId ?? "empty", this.container = new N();
		let t = e.profiles && Object.keys(e.profiles).length > 0 ? e.profiles : { [H]: {
			...g.NORMAL,
			minimumSpinTime: 320
		} }, n = Object.keys(t), r = (e, t) => typeof e == "function" ? e(t) : e;
		for (let i = 0; i < e.cols; i++) for (let o = 0; o < e.rows; o++) {
			let s = {
				col: i,
				row: o
			}, c = this._origin(s);
			if (e.chrome) {
				let t = new P();
				e.chrome(t, this.cellSize), t.position.set(c.x, c.y), this.container.addChild(t);
			}
			let u = new l().reels(1).visibleRows(1).symbolSize(this.cellSize, this.cellSize).symbolGap(0, 0).maskStrategy(new a()).symbols((t) => {
				e.symbols(t), t.has(this.emptyId) || t.register(this.emptyId, R, {});
			}).initialFrame([{
				visible: [this.emptyId],
				bufferAbove: [this.emptyId],
				bufferBelow: [this.emptyId]
			}]).ticker(e.ticker).initialSpeed(n[0]);
			for (let [e, n] of Object.entries(t)) u.speed(e, r(n, s));
			e.weights && u.weights(e.weights), e.symbolData && u.symbolData(e.symbolData), e.rng && u.rng(e.rng);
			let d = u.build();
			d.position.set(c.x, c.y), this.container.addChild(d), this._reels.set(V(s), d), this._cells.push(s);
		}
	}
	cells() {
		return this._cells.map((e) => ({
			col: e.col,
			row: e.row
		}));
	}
	cellBounds(e) {
		let t = this._origin(e);
		return {
			x: t.x,
			y: t.y,
			width: this.cellSize,
			height: this.cellSize
		};
	}
	cellCenter(e) {
		let t = this._origin(e);
		return {
			x: t.x + this.cellSize / 2,
			y: t.y + this.cellSize / 2
		};
	}
	symbolAt(e) {
		return this._reel(e).getReel(0).getSymbolAt(0);
	}
	reelAt(e) {
		return this._reel(e);
	}
	setProfile(e, t) {
		this._reel(e).speed.set(t);
	}
	place(e, t) {
		let n = [t];
		n[-1] = this.emptyId, n[1] = this.emptyId, this._reel(e).getReel(0).placeSymbols(n);
	}
	async spinCells(e, t = () => {}) {
		await Promise.all(e.map(async ({ cell: e, id: n }) => {
			let r = this._reel(e), i = r.spin();
			r.setResult([{
				visible: [n],
				bufferAbove: [this.emptyId],
				bufferBelow: [this.emptyId]
			}]), await i, await t(e, n);
		}));
	}
	skipSpinning() {
		let e = 0;
		for (let t of this._reels.values()) if (t.isSpinning) {
			e += 1;
			try {
				t.skipSpin();
			} catch {}
		}
		return e;
	}
	get isDestroyed() {
		return this._destroyed;
	}
	destroy() {
		if (!this._destroyed) {
			this._destroyed = !0;
			for (let e of this._reels.values()) e.destroy();
			this._reels.clear(), this._cells.length = 0, this.container.destroy({ children: !0 });
		}
	}
	_origin(e) {
		return {
			x: e.col * (this.cellSize + this.gap),
			y: e.row * (this.cellSize + this.gap)
		};
	}
	_reel(e) {
		let t = this._reels.get(V(e));
		if (!t) throw Error(`BoardGrid: cell ${V(e)} is outside the ${this.cols}x${this.rows} grid.`);
		return t;
	}
}, W = (e) => `${e.col},${e.row}`, G = class {
	_locked = /* @__PURE__ */ new Map();
	_cellSet;
	_allCells;
	_defaultRespins;
	_respinsLeft = 0;
	_round = 0;
	_phase = "idle";
	_waveLanded = [];
	constructor(e, t) {
		this._allCells = e, this._cellSet = new Set(e.map(W)), this._defaultRespins = t;
	}
	get phase() {
		return this._phase;
	}
	get respinsLeft() {
		return this._respinsLeft;
	}
	get round() {
		return this._round;
	}
	get capacity() {
		return this._allCells.length;
	}
	get isFull() {
		return this._locked.size === this.capacity;
	}
	lockedCoins() {
		return [...this._locked.values()];
	}
	freeCells() {
		return this._allCells.filter((e) => !this._locked.has(W(e)));
	}
	isLocked(e) {
		return this._locked.has(W(e));
	}
	coinAt(e) {
		return this._locked.get(W(e));
	}
	enter(e) {
		if (this._phase !== "idle") throw Error("HoldAndWinBoard: enter() while a feature is active — call reset() first.");
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) {
			let e = W(r.cell);
			if (this._assertInGrid(r.cell, "enter"), n.has(e)) throw Error(`HoldAndWinBoard: enter() seeds cell ${e} twice.`);
			n.add(e);
			let i = this._freeze(r.cell, r.id, r.data);
			this._locked.set(e, i), t.push(i);
		}
		return this._round = 0, this._phase = "active", [this._setRespins(this._defaultRespins, "seed"), {
			type: "feature:enter",
			payload: {
				seed: t,
				respins: this._respinsLeft
			}
		}];
	}
	beginWave(e) {
		if (this._phase === "idle") throw Error("HoldAndWinBoard: respin() before enter().");
		if (this._phase === "spinning") throw Error("HoldAndWinBoard: respin() while a wave is in flight.");
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = W(n.cell);
			if (this._assertInGrid(n.cell, "respin"), this._locked.has(e)) throw Error(`HoldAndWinBoard: hit targets locked cell ${e}.`);
			if (t.has(e)) throw Error(`HoldAndWinBoard: respin() targets cell ${e} twice.`);
			t.set(e, n);
		}
		return this._waveLanded = [], this._phase = "spinning", this._round += 1, {
			round: this._round,
			spinning: this.freeCells(),
			hitByKey: t
		};
	}
	land(e, t) {
		if (this._phase !== "spinning") return [];
		if (!t) return [{
			type: "cell:landed",
			payload: {
				cell: e,
				coin: null
			}
		}];
		let n = this._freeze(e, t.id, t.data);
		return this._locked.set(W(e), n), this._waveLanded.push(n), [{
			type: "cell:landed",
			payload: {
				cell: e,
				coin: n
			}
		}, {
			type: "coin:locked",
			payload: {
				coin: n,
				locked: this._locked.size,
				capacity: this.capacity
			}
		}];
	}
	endWave() {
		if (this._phase !== "spinning") return {
			effects: [],
			landed: []
		};
		let e = this._waveLanded, t = [];
		t.push(e.length > 0 ? this._setRespins(this._defaultRespins, "hit-reset") : this._setRespins(this._respinsLeft - 1, "miss")), this._phase = "active", t.push({
			type: "respin:end",
			payload: {
				round: this._round,
				hits: [...e],
				respinsLeft: this._respinsLeft
			}
		});
		let n = this.isFull;
		return n && t.push({
			type: "board:full",
			payload: { coins: this.lockedCoins() }
		}), (n || this._respinsLeft <= 0) && (this._phase = "idle", t.push({
			type: "feature:end",
			payload: {
				coins: this.lockedCoins(),
				rounds: this._round,
				full: n
			}
		})), {
			effects: t,
			landed: [...e]
		};
	}
	abortWave() {
		this._phase === "spinning" && (this._phase = "active", this._waveLanded = []);
	}
	release(e) {
		if (this._phase === "spinning") throw Error("HoldAndWinBoard: release() while a wave is in flight — await respin() first.");
		let t = [], n = [];
		for (let r of e) {
			let e = W(r), i = this._locked.get(e);
			i && (this._locked.delete(e), n.push(i), t.push({
				type: "coin:released",
				payload: {
					coin: i,
					remaining: this._locked.size
				}
			}));
		}
		return {
			effects: t,
			released: n
		};
	}
	swap(e, t, n) {
		if (this._phase === "spinning") throw Error("HoldAndWinBoard: setSymbolAt() while a wave is in flight — await respin() first.");
		let r = W(e), i = this._locked.get(r);
		if (!i) throw Error(`HoldAndWinBoard: setSymbolAt(${r}) on a non-locked cell — setSymbolAt rewrites a locked coin's identity.`);
		this._locked.set(r, this._freeze(e, t, n ?? i.data));
	}
	reset() {
		let e = this._locked.size;
		return this._locked.clear(), this._waveLanded = [], this._round = 0, this._respinsLeft = 0, this._phase = "idle", [{
			type: "feature:reset",
			payload: { clearedCoins: e }
		}];
	}
	_setRespins(e, t) {
		return this._respinsLeft = Math.max(0, e), {
			type: "respins:changed",
			payload: {
				value: this._respinsLeft,
				reason: t
			}
		};
	}
	_freeze(e, t, n) {
		return {
			cell: Object.freeze({
				col: e.col,
				row: e.row
			}),
			id: t,
			data: n
		};
	}
	_assertInGrid(e, t) {
		if (!this._cellSet.has(W(e))) throw Error(`HoldAndWinBoard: ${t}() targets cell ${W(e)} outside the grid.`);
	}
}, K = 1100, q = class {
	events = new r();
	cols;
	rows;
	_grid;
	_state;
	_emptyId;
	_anticipateWhen;
	constructor(e) {
		this.cols = e.cols, this.rows = e.rows, this._emptyId = e.emptyId, this._anticipateWhen = e.anticipateWhen;
		let t = (t) => (e.baseProfile.minimumSpinTime ?? 320) + e.stagger(t.col, t.row);
		this._grid = new U({
			cols: e.cols,
			rows: e.rows,
			cellSize: e.cell,
			gap: e.gap,
			emptyId: e.emptyId,
			symbols: e.configurator,
			weights: e.weights ?? void 0,
			symbolData: e.symbolData ?? void 0,
			chrome: e.chrome ?? void 0,
			ticker: e.ticker,
			rng: e.rng ?? void 0,
			profiles: {
				normal: (n) => ({
					...e.baseProfile,
					minimumSpinTime: t(n)
				}),
				tension: (n) => ({
					...e.baseProfile,
					minimumSpinTime: t(n) + K
				})
			}
		}), this._state = new G(this._grid.cells(), e.respins);
	}
	get container() {
		return this._grid.container;
	}
	get capacity() {
		return this._state.capacity;
	}
	get respinsLeft() {
		return this._state.respinsLeft;
	}
	get lockedCoins() {
		return this._state.lockedCoins();
	}
	get isFull() {
		return this._state.isFull;
	}
	get freeCells() {
		return this._state.freeCells();
	}
	get phase() {
		return this._state.phase;
	}
	cellBounds(e) {
		return this._grid.cellBounds(e);
	}
	cellCenter(e) {
		return this._grid.cellCenter(e);
	}
	symbolAt(e) {
		return this._grid.symbolAt(e);
	}
	reelAt(e) {
		return this._grid.reelAt(e);
	}
	setSymbolAt(e, t, n) {
		return this._state.swap(e, t, n), this._grid.place(e, t), this._grid.symbolAt(e);
	}
	enter(e) {
		let t = this._state.enter(e);
		for (let t of e) this._grid.place(t.cell, t.id);
		this._apply(t);
	}
	async respin(e) {
		let { round: t, spinning: n, hitByKey: r } = this._state.beginWave(e);
		try {
			let e = this._anticipating() && n.length > 0;
			for (let t of n) this._grid.setProfile(t, e ? "tension" : "normal");
			this.events.emit("respin:start", {
				round: t,
				respinsLeft: this._state.respinsLeft,
				spinning: n
			});
			let i = n.map((e) => ({
				cell: e,
				id: r.get(W(e))?.id ?? this._emptyId
			}));
			await this._grid.spinCells(i, (e) => {
				this._apply(this._state.land(e, r.get(W(e)) ?? null));
			});
			let { effects: a, landed: o } = this._state.endWave();
			return this._apply(a), {
				round: t,
				hits: o,
				respinsLeft: this._state.respinsLeft,
				full: this._state.isFull,
				done: this._state.phase === "idle"
			};
		} catch (e) {
			throw this._state.abortWave(), this._grid.skipSpinning(), e;
		}
	}
	release(e) {
		let { effects: t, released: n } = this._state.release(e);
		for (let e of n) this._grid.place(e.cell, this._emptyId);
		return this._apply(t), n;
	}
	skip() {
		let e = this._grid.skipSpinning();
		return this.events.emit("feature:skip", { inFlight: e }), e;
	}
	reset() {
		let e = this._state.reset();
		for (let e of this._grid.cells()) this._grid.place(e, this._emptyId);
		this._apply(e);
	}
	get isDestroyed() {
		return this._grid.isDestroyed;
	}
	destroy() {
		this._grid.isDestroyed || (this.events.removeAllListeners(), this._grid.destroy());
	}
	_apply(e) {
		for (let t of e) this.events.emit(t.type, t.payload), t.type === "coin:locked" && this.symbolAt(t.payload.coin.cell).playWin().catch((e) => console.warn("HoldAndWinBoard: coin win animation failed.", e));
	}
	_anticipating() {
		return this._anticipateWhen ? this._anticipateWhen({
			locked: this._state.lockedCoins().length,
			capacity: this._state.capacity,
			respinsLeft: this._state.respinsLeft
		}) : !1;
	}
}, J = class {
	_cols = 5;
	_rows = 3;
	_cell = 72;
	_gap = 4;
	_emptyId = "empty";
	_respins = 3;
	_configurator = null;
	_weights = null;
	_symbolData = null;
	_baseProfile = {
		...g.NORMAL,
		minimumSpinTime: 320
	};
	_stagger = (e, t) => (e + t) * 70;
	_anticipateWhen = null;
	_chrome = null;
	_ticker = null;
	_rng = null;
	grid(e, t) {
		return this._cols = e, this._rows = t, this;
	}
	cellSize(e, t = {}) {
		return this._cell = e, this._gap = t.gap ?? this._gap, this;
	}
	symbols(e) {
		return this._configurator = e, this;
	}
	weights(e) {
		return this._weights = e, this;
	}
	emptyId(e) {
		return this._emptyId = e, this;
	}
	symbolData(e) {
		return this._symbolData = {
			...this._symbolData ?? {},
			...e
		}, this;
	}
	respins(e) {
		return this._respins = e, this;
	}
	speedProfile(e) {
		return this._baseProfile = e, this;
	}
	stagger(e) {
		return this._stagger = e, this;
	}
	anticipateWhen(e) {
		return this._anticipateWhen = e, this;
	}
	cellChrome(e) {
		return this._chrome = e, this;
	}
	ticker(e) {
		return this._ticker = e, this;
	}
	rng(e) {
		return this._rng = e, this;
	}
	build() {
		if (!this._configurator) throw Error("HoldAndWinBuilder: .symbols(...) is required — register at least one coin id.");
		if (!this._ticker) throw Error("HoldAndWinBuilder: .ticker(...) is required.");
		return new q({
			cols: this._cols,
			rows: this._rows,
			cell: this._cell,
			gap: this._gap,
			emptyId: this._emptyId,
			respins: this._respins,
			configurator: this._configurator,
			weights: this._weights,
			symbolData: this._symbolData,
			baseProfile: this._baseProfile,
			stagger: this._stagger,
			anticipateWhen: this._anticipateWhen,
			chrome: this._chrome,
			ticker: this._ticker,
			rng: this._rng
		});
	}
}, Y = class {
	container;
	events = new r();
	visibleCount;
	_cellW;
	_cellH;
	_span;
	_windowWidth;
	_direction;
	_cfg;
	_factory;
	_tickerRef;
	_registeredIds;
	_rng;
	_slots = [];
	_M;
	_off = 0;
	_state = "idle";
	_queue = [];
	_resolve = null;
	_spinStart = 0;
	_wasSkipped = !1;
	_landFrom = 0;
	_landT = 0;
	_destroyed = !1;
	_cascadeT = 0;
	_cascadeRemoving = [];
	_cascadeMoving = [];
	_cascadeFinalWindow = [];
	_cascadeWinners = [];
	_cascadeResolve = null;
	constructor(e) {
		if (!e.ticker) throw Error("HorizontalReel: a ticker is required.");
		this._cfg = e, this.visibleCount = e.visibleCount, this._cellW = e.cellWidth, this._cellH = e.cellHeight, this._span = e.cellWidth + e.gap, this._windowWidth = e.visibleCount * this._span - e.gap, this._direction = e.direction, this._M = e.visibleCount + 2, this._rng = e.rng ?? Math.random, this.container = new N();
		let t = new y();
		if (e.configurator(t), this._registeredIds = t.symbolIds, this._registeredIds.length === 0) throw Error("HorizontalReel: .symbols(...) registered no symbol ids.");
		if (e.initialFrame.length !== 1) throw Error(`HorizontalReel: initialFrame takes exactly one ColumnTarget (this reel); got ${e.initialFrame.length}.`);
		let n = e.initialFrame[0].visible;
		for (let e of n) this._assertRegistered(e);
		if (n.length !== e.visibleCount) throw Error(`HorizontalReel: initialFrame visible must have exactly ${e.visibleCount} ids (got ${n.length}).`);
		if (this._factory = new u(t), e.chrome) {
			let t = new P();
			e.chrome(t, this._windowWidth, this._cellH), this.container.addChild(t);
		}
		let r = new P().rect(0, 0, this._windowWidth, this._cellH).fill(16777215);
		this.container.addChild(r), this.container.mask = r, this._layout(n), this._tickerRef = new c(e.ticker), this._tickerRef.add((e) => this._tick(e));
	}
	get width() {
		return this._windowWidth;
	}
	get height() {
		return this._cellH;
	}
	get direction() {
		return this._direction;
	}
	get isSpinning() {
		return this._state === "spinning" || this._state === "stopping" || this._state === "landing";
	}
	get isCascading() {
		return this._state === "cascading";
	}
	get isDestroyed() {
		return this._destroyed;
	}
	spin() {
		if (this._state !== "idle") throw Error("HorizontalReel: not idle — await the previous spin()/cascade() first.");
		return this._state = "spinning", this._queue = [], this._wasSkipped = !1, this._spinStart = performance.now(), this.events.emit("spin:start"), new Promise((e) => {
			this._resolve = e;
		});
	}
	setResult(e) {
		if (this._state !== "spinning") throw Error("HorizontalReel: call spin() before setResult().");
		if (e.length !== 1) throw Error(`HorizontalReel: setResult takes exactly one ColumnTarget (this reel); got ${e.length}.`);
		let t = e[0];
		if (t.bufferAbove?.some((e) => e !== void 0) || t.bufferBelow?.some((e) => e !== void 0)) throw Error("HorizontalReel: setResult does not support bufferAbove/bufferBelow (single-row reel).");
		let n = t.visible;
		this._assertResultShape(n);
		let r = this._direction === "rtl" ? [...n] : [...n].reverse();
		this._queue = [...r, this._randomId()], this._state = "stopping";
	}
	skipSpin() {
		if (this._state !== "stopping" && this._state !== "landing") throw Error("HorizontalReel: skipSpin() needs a pending result — call setResult() first.");
		for (this._wasSkipped = !0; this._queue.length > 0;) this._doShift(this._queue.shift());
		this._off = 0, this._render(), this._land();
	}
	cascade(e, t) {
		if (this._state !== "idle") throw Error("HorizontalReel: cascade() needs the reel idle — await spin()/cascade() first.");
		if ([...new Set(e)].length !== e.length) throw Error("HorizontalReel: cascade() winners must be unique.");
		for (let t of e) if (t < 0 || t >= this.visibleCount) throw Error(`HorizontalReel: cascade() winner ${t} is outside 0..${this.visibleCount - 1}.`);
		let n = t ?? e.map(() => this._randomId());
		if (n.length !== e.length) throw Error("HorizontalReel: cascade() newIds must match winners length.");
		for (let e of n) this._assertRegistered(e);
		if (e.length === 0) return Promise.resolve();
		let r = new Set(e), i = this._slots.slice(1, 1 + this.visibleCount), a = e.map((e) => {
			let t = i[e];
			return {
				inst: t,
				baseX: t.view.x,
				baseY: t.view.y
			};
		}), o = i.filter((e, t) => !r.has(t)), s = n.map((e) => {
			let t = this._factory.acquire(e);
			return t.resize(this._cellW, this._cellH), t.view.y = 0, this.container.addChild(t.view), t;
		}), c = this._direction === "rtl" ? [...o, ...s] : [...s, ...o];
		this._cascadeFinalWindow = c;
		let l = this.visibleCount * this._span;
		return this._cascadeMoving = c.map((e, t) => {
			let n = t * this._span, r = s.includes(e), i = r ? n - this._feedSign() * l : e.view.x;
			return r && (e.view.x = i, e.view.alpha = 1), {
				inst: e,
				fromX: i,
				toX: n
			};
		}), this._cascadeRemoving = a, this._cascadeWinners = [...e], this._cascadeT = 0, this._state = "cascading", new Promise((e) => {
			this._cascadeResolve = e;
		});
	}
	symbolAt(e) {
		if (e < 0 || e >= this.visibleCount) throw Error(`HorizontalReel: slot ${e} is outside 0..${this.visibleCount - 1}.`);
		return this._slots[e + 1];
	}
	destroy() {
		if (!this._destroyed) {
			this._destroyed = !0, this._state = "idle", this._tickerRef.destroy(), this.events.removeAllListeners();
			for (let e of this._cascadeRemoving) e.inst.isDestroyed || e.inst.destroy();
			for (let e of this._cascadeMoving) e.inst.isDestroyed || e.inst.destroy();
			this._cascadeRemoving = [], this._cascadeMoving = [], this._cascadeFinalWindow = [];
			for (let e of this._slots) e.destroy();
			this._slots.length = 0, this._factory.destroy(), this.container.destroy({ children: !0 }), this._resolve?.({
				symbols: [[]],
				wasSkipped: !0,
				duration: 0
			}), this._resolve = null, this._cascadeResolve?.(), this._cascadeResolve = null;
		}
	}
	_layout(e) {
		let t = [
			this._randomId(),
			...e,
			this._randomId()
		];
		for (let e = 0; e < this._M; e++) {
			let n = this._factory.acquire(t[e]);
			n.resize(this._cellW, this._cellH), n.view.y = 0, this.container.addChild(n.view), this._slots.push(n);
		}
		this._render();
	}
	_tick(e) {
		if (!(this._destroyed || this._state === "idle")) {
			if (this._state === "cascading") {
				this._advanceCascade(e.deltaMS);
				return;
			}
			if (this._state === "landing") {
				this._advanceLanding(e.deltaMS);
				return;
			}
			this._advanceSpin(e.deltaTime);
		}
	}
	_advanceSpin(e) {
		let t = this._state === "stopping" ? Math.max(.28, this._queue.length / (this.visibleCount + 1)) : 1;
		for (this._off += this._cfg.speed * e * t; this._off >= this._span && (this._off -= this._span, this._doShift(this._nextFeed()), this._state !== "landing"););
		this._render();
	}
	_nextFeed() {
		if (this._state === "stopping") {
			let e = this._queue.shift();
			return this._queue.length === 0 && this._beginLanding(), e;
		}
		return this._randomId();
	}
	_doShift(e) {
		if (this._direction === "rtl") {
			let t = this._slots.shift();
			this._slots.push(this._repaint(t, e));
		} else {
			let t = this._slots.pop();
			this._slots.unshift(this._repaint(t, e));
		}
	}
	_repaint(e, t) {
		this.container.removeChild(e.view), this._factory.release(e);
		let n = this._factory.acquire(t);
		return n.resize(this._cellW, this._cellH), n.view.y = 0, this.container.addChild(n.view), n;
	}
	_render() {
		let e = this._direction === "rtl" ? -1 : 1;
		for (let t = 0; t < this._M; t++) this._slots[t].view.x = (t - 1) * this._span + e * this._off;
	}
	_beginLanding() {
		this._state = "landing", this._landFrom = this._off, this._landT = 0;
	}
	_advanceLanding(e) {
		this._landT += e;
		let t = Math.min(1, this._landT / 120);
		this._off = this._landFrom * (1 - t), this._render(), t >= 1 && (this._off = 0, this._render(), this._land());
	}
	_land() {
		this._state = "idle";
		let e = {
			symbols: [this._windowIds()],
			wasSkipped: this._wasSkipped,
			duration: performance.now() - this._spinStart
		}, t = this._resolve;
		this._resolve = null, this.events.emit("spin:complete", e), t?.(e);
	}
	_advanceCascade(e) {
		this._cascadeT += e;
		let t = this._cfg.cascade.fall, n = this._cfg.cascade.drop, r = Math.min(1, this._cascadeT / t), i = .18, a = r < i ? 1 + r / i * .12 : 1.12 * (1 - ((r - i) / (1 - i)) ** 2), o = r < i ? 1 : 1 - (r - i) / (1 - i);
		for (let e of this._cascadeRemoving) {
			let t = e.inst.view;
			t.scale.set(Math.max(a, 0)), t.alpha = Math.max(o, 0), t.x = e.baseX + this._cellW / 2 * (1 - a), t.y = e.baseY + this._cellH / 2 * (1 - a);
		}
		let s = this._cascadeT <= t ? 0 : Math.min(1, (this._cascadeT - t) / n), c = 1 - (1 - s) * (1 - s);
		for (let e of this._cascadeMoving) e.inst.view.x = e.fromX + (e.toX - e.fromX) * c;
		this._cascadeT >= t + n && this._finishCascade();
	}
	_finishCascade() {
		for (let e of this._cascadeRemoving) this.container.removeChild(e.inst.view), this._factory.release(e.inst);
		this._cascadeFinalWindow.forEach((e, t) => {
			e.view.x = t * this._span, e.view.y = 0, e.view.alpha = 1, e.view.scale.set(1), this._slots[t + 1] = e;
		});
		let e = this._cascadeWinners;
		this._cascadeRemoving = [], this._cascadeMoving = [], this._cascadeFinalWindow = [], this._cascadeWinners = [], this._state = "idle";
		let t = this._cascadeResolve;
		this._cascadeResolve = null, this.events.emit("cascade:complete", {
			winners: e,
			symbols: this._windowIds()
		}), t?.();
	}
	_windowIds() {
		return this._slots.slice(1, 1 + this.visibleCount).map((e) => e.symbolId);
	}
	_feedSign() {
		return this._direction === "rtl" ? -1 : 1;
	}
	_randomId() {
		return this._registeredIds[Math.floor(this._rng() * this._registeredIds.length)];
	}
	_assertResultShape(e) {
		if (e.length !== this.visibleCount) throw Error(`HorizontalReel: setResult needs exactly ${this.visibleCount} ids (got ${e.length}).`);
		for (let t of e) this._assertRegistered(t);
	}
	_assertRegistered(e) {
		if (!this._registeredIds.includes(e)) throw Error(`HorizontalReel: id '${e}' is not registered by .symbols(...).`);
	}
}, X = class {
	_visibleCount = 4;
	_cellW = 72;
	_cellH = 72;
	_gap = 4;
	_direction = "rtl";
	_speed = 22;
	_cascade = {
		fall: 240,
		drop: 260
	};
	_initialFrame = null;
	_configurator = null;
	_chrome = null;
	_ticker = null;
	_rng = null;
	visibleCount(e) {
		if (e < 1) throw Error("HorizontalReelBuilder: visibleCount must be >= 1.");
		return this._visibleCount = e, this;
	}
	cellSize(e, t = e, n = {}) {
		return this._cellW = e, this._cellH = t, this._gap = n.gap ?? this._gap, this;
	}
	direction(e) {
		return this._direction = e, this;
	}
	spinSpeed(e) {
		return this._speed = e, this;
	}
	cascadeTiming(e) {
		return this._cascade = {
			fall: e.fall ?? this._cascade.fall,
			drop: e.drop ?? this._cascade.drop
		}, this;
	}
	symbols(e) {
		return this._configurator = e, this;
	}
	initialFrame(e) {
		return this._initialFrame = e, this;
	}
	chrome(e) {
		return this._chrome = e, this;
	}
	rng(e) {
		return this._rng = e, this;
	}
	ticker(e) {
		return this._ticker = e, this;
	}
	build() {
		if (!this._configurator) throw Error("HorizontalReelBuilder: .symbols(...) is required.");
		if (!this._ticker) throw Error("HorizontalReelBuilder: .ticker(...) is required.");
		let e = this._initialFrame;
		if (!e) {
			let t = new y();
			this._configurator(t);
			let n = t.symbolIds;
			e = [{ visible: Array.from({ length: this._visibleCount }, (e, t) => n[t % n.length]) }];
		}
		return new Y({
			visibleCount: this._visibleCount,
			cellWidth: this._cellW,
			cellHeight: this._cellH,
			gap: this._gap,
			direction: this._direction,
			speed: this._speed,
			cascade: this._cascade,
			initialFrame: e,
			configurator: this._configurator,
			chrome: this._chrome,
			ticker: this._ticker,
			rng: this._rng
		});
	}
};
//#endregion
//#region src/wins/Win.ts
function Z(e) {
	return [...e].sort((e, t) => (t.value ?? 0) - (e.value ?? 0));
}
//#endregion
//#region src/wins/WinPresenter.ts
var Q = class e {
	_reelSet;
	_options;
	_abort = null;
	_isActive = !1;
	_isDestroyed = !1;
	constructor(t, n = {}) {
		this._reelSet = t, this._options = e._resolve(n);
	}
	get isActive() {
		return this._isActive;
	}
	get isDestroyed() {
		return this._isDestroyed;
	}
	async show(e) {
		if (this.abort(), this._isDestroyed || e.length === 0) return;
		let t = this._options.sortByValue ? Z(e) : [...e], n = new AbortController();
		this._abort = n, this._isActive = !0, this._reelSet.events.emit("win:start", t);
		let r = 0;
		try {
			for (; this._options.cycles === -1 || r < this._options.cycles;) {
				for (let e of t) {
					if (n.signal.aborted || (await this._showOne(e, n.signal), n.signal.aborted)) return;
					await this._wait(this._options.cycleGap, n.signal);
				}
				r++;
			}
		} finally {
			this._restoreAlpha();
			let e = n.signal.aborted;
			this._abort === n && (this._abort = null), this._isActive = !1, this._reelSet.events.emit("win:end", e ? "aborted" : "complete");
		}
	}
	abort() {
		this._abort && this._abort.abort();
	}
	destroy() {
		this._isDestroyed || (this._isDestroyed = !0, this.abort());
	}
	async _showOne(e, t) {
		let n = [...e.cells];
		if (n.length === 0) return;
		this._applyDim(n), this._reelSet.events.emit("win:group", e, n);
		let r = this._options.stagger, i = [];
		for (let a = 0; a < n.length && !(t.aborted || (a > 0 && r > 0 && await this._wait(r, t), t.aborted)); a++) {
			let t = n[a], r = this._reelSet.getReel(t.reelIndex);
			if (!r) continue;
			let o = r.getSymbolAt(t.rowIndex);
			o && (this._reelSet.events.emit("win:symbol", o, t, e), i.push(this._playAnim(o, t, e)));
		}
		await Promise.all(i);
	}
	async _playAnim(e, t, n) {
		let r = this._options.symbolAnim;
		if (typeof r == "function") return r(e, t, n);
		if (r === "win") return e.playWin();
		let i = e;
		return typeof i.playAnimation == "function" ? i.playAnimation(r) : e.playWin();
	}
	_applyDim(e) {
		let t = this._options.dimAlpha;
		if (t === null) return;
		let n = /* @__PURE__ */ new Set();
		for (let t of e) n.add(`${t.reelIndex}:${t.rowIndex}`);
		let r = this._reelSet.reels;
		for (let e = 0; e < r.length; e++) {
			let i = r[e];
			for (let r = 0; r < i.visibleRows; r++) {
				let a = i.getSymbolAt(r).view;
				a.alpha = n.has(`${e}:${r}`) ? 1 : t;
			}
		}
	}
	_restoreAlpha() {
		let e = this._reelSet.reels;
		for (let t of e) for (let e = 0; e < t.visibleRows; e++) t.getSymbolAt(e).view.alpha = 1;
	}
	_wait(e, t) {
		return new Promise((n) => {
			if (t.aborted) return n();
			let r = setTimeout(n, e);
			t.addEventListener("abort", () => {
				clearTimeout(r), n();
			}, { once: !0 });
		});
	}
	static _resolve(e) {
		let t;
		return t = e.dimLosers === !1 ? null : typeof e.dimLosers == "object" && e.dimLosers !== null ? e.dimLosers.alpha ?? .35 : .35, {
			dimAlpha: t,
			symbolAnim: e.symbolAnim ?? "win",
			stagger: Math.max(0, e.stagger ?? 0),
			cycleGap: e.cycleGap ?? 400,
			cycles: e.cycles ?? 1,
			sortByValue: e.sortByValue ?? !0
		};
	}
};
//#endregion
//#region src/utils/gsapTicker.ts
function $(e) {
	let t = O();
	t.ticker.remove(t.updateRoot);
	let n = () => {
		t.updateRoot(e.lastTime / 1e3);
	};
	e.add(n);
	let r = !1;
	return () => {
		r || (r = !0, e.remove(n), t.ticker.add(t.updateRoot));
	};
}
//#endregion
export { L as AnimatedSpriteSymbol, U as BoardGrid, z as CascadeMode, p as DEFAULTS, R as EmptySymbol, r as EventEmitter, C as FrameBuilder, q as HoldAndWinBoard, J as HoldAndWinBuilder, G as HoldAndWinState, Y as HorizontalReel, X as HorizontalReelBuilder, B as ImmediateMode, d as ObjectPool, E as PhaseFactory, e as RectMaskStrategy, n as Reel, i as ReelPhase, f as ReelSet, l as ReelSetBuilder, k as ReelSymbol, T as ReelViewport, a as SharedRectMaskStrategy, D as SpeedManager, g as SpeedPresets, j as SpineSymbol, I as SpriteSymbol, t as StandardMode, y as SymbolRegistry, w as SymbolSpotlight, c as TickerRef, Q as WinPresenter, W as cellKey, S as clearFrames, h as computeDropOffsets, _ as debugGrid, b as debugSnapshot, $ as driveGsapWithTicker, m as enableDebug, s as getFrames, o as pinKey, Z as sortByValueDesc, v as startRecording, x as stopRecording, A as whenSpineReady };

//# sourceMappingURL=index.js.map