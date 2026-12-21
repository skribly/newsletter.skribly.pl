var e = Math.PI * 2, t = 1e3 / 31, n = 7, r = (e, t, n) => Math.min(n, Math.max(t, e)), i = (e) => 1 - (1 - r(e, 0, 1)) ** 3, a = (e, t) => {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
};
function o(e, t) {
	e.beginPath();
	for (let n = 0; n < t.length; n += 2) e.lineTo(t[n] ?? 0, t[n + 1] ?? 0);
	e.closePath(), e.fill();
}
var s = () => (e) => {
	let { ctx: t, w: n, h: s, t: c, intro: l, pointer: u, colours: d } = e, f = r(n / 34, 26, 58), p = Math.ceil(Math.max(n / f, 2 * s / f) / 2) + 6, m = n * .66, h = s * .5;
	for (let e = -p * 2; e <= p * 2; e += 1) {
		let r = h + e * f / 2;
		if (!(r < -f * 2 || r > s + f * 5)) for (let s = -p * 2; s <= p * 2; s += 1) {
			if ((e + s) % 2 != 0) continue;
			let h = m + s * f;
			if (h < -f * 2 || h > n + f * 2) continue;
			let g = (e + s) / 2, _ = (e - s) / 2, v = a(g, _), y = Math.sin(g * .42 + c * .7) + Math.sin(_ * .36 - c * .55) + Math.sin((g + _) * .21 + c * .4), b = Math.exp(-((h - u.x) ** 2 + (r - u.y) ** 2) / (f * 4.4) ** 2) * u.force, x = i(l * 2.4 - Math.hypot(g, _) / p), S = x * f * (.16 + Math.max(0, y * .3 + .35) * (.5 + v) + b * 1.9), C = r - S, w = v > .89 && d.palette.length > 0 ? d.palette[Math.floor(a(_, g) * d.palette.length)] : null, T = f * .94;
			t.globalAlpha = x, t.fillStyle = w ?? d.left, o(t, [
				h - T,
				C,
				h,
				C + T / 2,
				h,
				C + T / 2 + S + f,
				h - T,
				C + S + f
			]), t.fillStyle = w ?? d.right, o(t, [
				h + T,
				C,
				h,
				C + T / 2,
				h,
				C + T / 2 + S + f,
				h + T,
				C + S + f
			]), w && (t.fillStyle = `#000`, t.globalAlpha = x * .22, o(t, [
				h - T,
				C,
				h,
				C + T / 2,
				h,
				C + T / 2 + S + f,
				h - T,
				C + S + f
			]), t.globalAlpha = x * .42, o(t, [
				h + T,
				C,
				h,
				C + T / 2,
				h,
				C + T / 2 + S + f,
				h + T,
				C + S + f
			]), t.globalAlpha = x), t.fillStyle = w ?? d.top, o(t, [
				h,
				C - T / 2,
				h + T,
				C,
				h,
				C + T / 2,
				h - T,
				C
			]);
		}
	}
};
function c(e) {
	return e < .12 ? Math.sin(e / .12 * Math.PI) * .16 : e < .2 ? 0 : e < .23 ? -((e - .2) / .03) * .18 : e < .27 ? -.18 + (e - .23) / .04 * 1.18 : e < .32 ? 1 - (e - .27) / .05 * 1.36 : e < .36 ? -.36 + (e - .32) / .04 * .36 : e < .46 ? 0 : e < .62 ? Math.sin((e - .46) / .16 * Math.PI) * .26 : 0;
}
var l = (t) => {
	let n = t.map((e) => {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? t : null;
	}), o = n.length ? n : [
		180,
		240,
		320,
		200,
		610,
		280,
		170,
		430
	];
	return ({ ctx: t, w: n, h: s, t: l, intro: u, pointer: d, colours: f }) => {
		let p = s / (o.length + .5), m = Math.max(3, n / 420);
		t.lineJoin = `round`, o.forEach((s, h) => {
			let g = p * (h + 1), _ = s === null ? 1 : r(130 + s * .35, 150, 460), v = 150 - r((s ?? 0) / 12, 0, 70), y = a(h, 3) * _, b = n * .42, x = n + b, S = (l * v + a(h, 9) * x) % x, C = Math.exp(-(((g - d.y) / (p * 2.2)) ** 2)) * d.force, w = p * (.8 + C * .9) * i(u * 1.6 - h / o.length / 2), T = (e) => {
				if (s === null) return g;
				let t = (e + y) % _ / _, n = Math.exp(-(((e - S) / (b * .4)) ** 2));
				return g - c(t) * w * (.55 + n * .7);
			};
			t.strokeStyle = f.line, t.globalAlpha = .6, t.lineWidth = 1.5, t.beginPath();
			for (let e = 0; e <= n + m; e += m) t.lineTo(e, T(e));
			t.stroke(), t.strokeStyle = f.accent, t.lineWidth = 3;
			for (let e = 0; e < 9; e += 1) {
				let r = S - b * (e + 1) / 9, i = S - b * e / 9;
				if (!(i < 0 || r > n)) {
					t.globalAlpha = (1 - e / 9) ** 1.6, t.beginPath();
					for (let e = r; e < i; e += m) t.lineTo(e, T(e));
					t.lineTo(i, T(i)), t.stroke();
				}
			}
			S <= n && (t.globalAlpha = 1, t.fillStyle = f.accent, t.beginPath(), t.arc(S, T(S), 3.6, 0, e), t.fill());
		});
	};
}, u = () => ({ ctx: t, w: n, h: r, t: a, intro: o, pointer: s, colours: c }) => {
	let l = Math.min(n * .44, r * .62), u = n * .73 + (s.x - n * .73) * .03 * s.force, d = r * .5 + (s.y - r * .5) * .03 * s.force;
	t.lineWidth = 1, [
		{
			radius: 1,
			wave: .13,
			petals: 24,
			lines: 12,
			turn: .022,
			alpha: .5,
			accent: !1
		},
		{
			radius: .78,
			wave: .2,
			petals: 9,
			lines: 16,
			turn: -.034,
			alpha: .6,
			accent: !0
		},
		{
			radius: .47,
			wave: .17,
			petals: 14,
			lines: 12,
			turn: .05,
			alpha: .6,
			accent: !1
		},
		{
			radius: .22,
			wave: .12,
			petals: 6,
			lines: 10,
			turn: -.07,
			alpha: .8,
			accent: !0
		}
	].forEach((n, r) => {
		let s = i(o * 1.8 - r * .16);
		t.strokeStyle = n.accent ? c.accent : c.line, t.globalAlpha = n.alpha * s;
		for (let i = 0; i < n.lines; i += 1) {
			let o = i / n.lines * e;
			t.beginPath();
			for (let i = 0; i <= 300; i += 1) {
				let c = i / 300 * e, f = 1 + .18 * Math.sin(a * .35 + r), p = l * s * (n.radius + n.wave * f * Math.sin(n.petals * c + o) * Math.cos(c * 3 + a * .12 + r) + n.wave * .35 * Math.sin(n.petals * 2 * c - o)), m = c + a * n.turn;
				t.lineTo(u + Math.cos(m) * p, d + Math.sin(m) * p);
			}
			t.stroke();
		}
	});
	for (let e of [.06, .94]) {
		t.strokeStyle = c.line, t.globalAlpha = .4 * o;
		for (let i = 0; i < 9; i += 1) {
			t.beginPath();
			for (let o = 0; o <= n; o += 6) t.lineTo(o, r * e + Math.sin(o / 46 + a * .4 + i * .35) * 15 * Math.cos(o / 210 - a * .2 + i * .18));
			t.stroke();
		}
	}
}, d = () => ({ ctx: t, w: n, h: o, t: s, intro: c, pointer: l, colours: u }) => {
	let d = r(n / 30, 34, 58), f = {
		x: n * (.68 + .24 * Math.sin(s * .31)),
		y: o * (.5 + .36 * Math.sin(s * .47 + 1))
	}, p = {
		x: f.x + (l.x - f.x) * l.force,
		y: f.y + (l.y - f.y) * l.force
	};
	t.lineCap = `round`;
	for (let r = 0; r * d < o + d; r += 1) for (let o = 0; o * d < n + d; o += 1) {
		let l = o * d + (r % 2 ? d / 2 : 0), f = r * d + d / 3, m = p.x - l, h = p.y - f, g = Math.hypot(m, h), _ = Math.exp(-((g / (d * 7)) ** 2)), v = i(c * 2 - o * d / n), y = Math.atan2(h, m) + (1 - v) * 4 + Math.sin(g / 90 - s * 1.4) * .28, b = Math.floor(a(r, o) * 12), x = d * (.24 + _ * .2) * v;
		if (t.save(), t.translate(l, f), t.rotate(y), t.strokeStyle = _ > .3 ? u.accent : u.line, t.globalAlpha = .38 + _ * .62, t.lineWidth = 2.6 + _ * 2, t.beginPath(), b === 0) t.arc(0, 0, x * .8, 0, e);
		else if (b === 1) for (let n = 0; n <= 6; n += 1) t.lineTo(Math.cos(n * e / 6) * x, Math.sin(n * e / 6) * x);
		else b === 2 ? (t.moveTo(-x, 0), t.lineTo(x, 0), t.moveTo(0, -x), t.lineTo(0, x)) : b === 3 ? (t.moveTo(-x, 0), t.lineTo(x * .35, 0), t.arc(x * .85, 0, x * .5, Math.PI * .75, Math.PI * 1.25, !0)) : (t.moveTo(-x, 0), t.lineTo(x, 0));
		t.stroke(), t.restore();
	}
}, f = [
	{
		x: 13,
		y: 13,
		w: 20,
		h: 20,
		r: 2.5
	},
	{
		x: 37,
		y: 13,
		w: 14,
		h: 20,
		r: 2
	},
	{
		x: 13,
		y: 37,
		w: 38,
		h: 7.5,
		r: 2
	},
	{
		x: 13,
		y: 48,
		w: 19,
		h: 6,
		r: 2
	}
], p = {
	flow: () => {
		let t = Array.from({ length: 26 }, (e, t) => ({
			x: .3 + a(t, 1) * .74,
			y: a(t, 2) * 1.04 - .02,
			size: 5 + a(t, 4) * 11
		})), n = t.flatMap((e, n) => t.map((t, n) => ({
			other: n,
			far: Math.hypot(e.x - t.x, (e.y - t.y) * .6)
		})).filter(({ other: e }) => e > n).toSorted((e, t) => e.far - t.far).slice(0, 3).map(({ other: e }) => [n, e]));
		return ({ ctx: r, w: o, h: s, t: c, intro: l, pointer: u, colours: d }) => {
			let f = t.map((e, t) => {
				let n = o * e.x + Math.sin(c * .3 + t) * 16, r = s * e.y + Math.cos(c * .24 + t * 1.7) * 16, i = Math.exp(-(((n - u.x) ** 2 + (r - u.y) ** 2) / 220 ** 2)) * u.force;
				return {
					x: n + (u.x - n) * i * .16,
					y: r + (u.y - r) * i * .16,
					near: i
				};
			}), p = (e) => d.palette[e % d.palette.length] ?? d.accent;
			n.forEach(([t, o], s) => {
				let u = f[t], m = f[o];
				if (!u || !m) return;
				let h = {
					x: (u.x + m.x) / 2,
					y: (u.y + m.y) / 2 - Math.abs(u.x - m.x) * .22
				}, g = i(l * 2 - s / n.length * .9);
				r.strokeStyle = d.line, r.globalAlpha = (.42 + Math.max(u.near, m.near) * .5) * g, r.lineWidth = 1.5, r.beginPath(), r.moveTo(u.x, u.y), r.quadraticCurveTo(h.x, h.y, m.x, m.y), r.stroke();
				let _ = (c * (.1 + a(s, 5) * .12) + a(s, 6)) % 1;
				r.fillStyle = p(t);
				for (let t = 0; t < 9; t += 1) {
					let n = _ - t * .012;
					if (n < 0) continue;
					let i = 1 - n;
					r.globalAlpha = g * (1 - t / 9), r.beginPath(), r.arc(i * i * u.x + 2 * i * n * h.x + n * n * m.x, i * i * u.y + 2 * i * n * h.y + n * n * m.y, 4 - t * .32, 0, e), r.fill();
				}
			}), t.forEach((e, n) => {
				let a = f[n];
				if (!a) return;
				let o = e.size * i(l * 2 - n / t.length) * (1 + a.near * .6);
				r.fillStyle = p(n), r.globalAlpha = .2, r.beginPath(), r.roundRect(a.x - o * 1.9, a.y - o * 1.9, o * 3.8, o * 3.8, o * .8), r.fill(), r.globalAlpha = 1, r.beginPath(), r.roundRect(a.x - o, a.y - o, o * 2, o * 2, o * .45), r.fill();
			});
		};
	},
	pages: () => ({ ctx: e, w: t, h: n, t: o, intro: s, pointer: c, colours: l }) => {
		let u = r(t * .19, 170, 330), d = u * 1.34, f = u * .16, p = Math.ceil(t / (u + f)) + 2, m = Math.ceil(n / (d + f)) + 3;
		e.save(), e.translate(t / 2, n / 2), e.rotate(-.14), e.translate(-t / 2, -n / 2);
		for (let t = -1; t < p; t += 1) {
			let n = (o * (9 + a(t, 1) * 8) + a(t, 2) * 900) % (d + f), h = t % 2 != 0;
			for (let g = -2; g < m; g += 1) {
				let m = a(t, g + 40), _ = t * (u + f), v = g * (d + f) + (h ? n : -n), y = Math.exp(-((_ + u / 2 - c.x) ** 2 + (v + d / 2 - c.y) ** 2) / u ** 2);
				e.globalAlpha = i(s * 2 - t / p), e.fillStyle = l.top, e.beginPath(), e.roundRect(_, v - y * c.force * 14, u, d, 10), e.fill();
				let b = (o * .09 + m) % 1.35 * 11;
				for (let n = 0; n < 11; n += 1) {
					let i = u * (n === 0 ? .52 : .52 + a(n + g, t) * .28), o = r(b - n, 0, 1), s = v - y * c.force * 14 + d * .1 + n * d * .077;
					(n === 3 || n === 7) && (e.fillStyle = l.accent, e.globalAlpha = .42 * o, e.fillRect(_ + u * .1, s - d * .018, i * o, d * .052)), e.fillStyle = n === 0 ? l.accent : l.line, e.globalAlpha = (n === 0 ? .95 : .6) * o, e.beginPath(), e.roundRect(_ + u * .1, s, i * o, n === 0 ? 9 : 5, 3), e.fill();
				}
			}
		}
		e.restore();
	},
	swatches: () => ({ ctx: t, w: n, h: a, t: o, intro: s, pointer: c, colours: l }) => {
		let u = r(n / 40, 26, 46);
		for (let d = -1; d * u * .87 < a + u; d += 1) for (let a = -1; a * u < n + u; a += 1) {
			let f = a * u + (d % 2 ? u / 2 : 0), p = d * u * .87, m = Math.sin(f / 150 + o * .7) + Math.sin(p / 120 - o * .5) + Math.sin((f + p) / 210 + o * .35), h = Math.exp(-((f - c.x) ** 2 + (p - c.y) ** 2) / 150 ** 2) * c.force, g = u * .5 * r(.42 + m * .2 + h * .7, .08, 1) * i(s * 2 - f / n), _ = Math.sin(f / 260 - o * .18) + Math.cos(p / 210 + o * .22), v = Math.floor((_ + 2) / 4 * l.palette.length);
			t.fillStyle = l.palette[r(v, 0, l.palette.length - 1)] ?? l.accent, t.globalAlpha = .92, t.beginPath(), t.arc(f, p, Math.max(.5, g), 0, e), t.fill();
		}
	},
	post: () => ({ ctx: t, w: n, h: r, t: i, intro: s, pointer: c, colours: l }) => {
		for (let u = 0; u < 9; u += 1) {
			let d = r * ((u + .5) / 9), f = r * (.08 + a(u, 1) * .12), p = .9 + a(u, 2) * .9, m = (t) => {
				let r = Math.exp(-(((t - c.x) / 200) ** 2)) * c.force, i = d + Math.sin(t / n * e * p + u * 1.9) * f;
				return i + (c.y - i) * r * .28;
			}, h = 15 + a(u, 3) * 19, g = n * 1.35, _ = (i * (46 + a(u, 4) * 46) + a(u, 5) * g) % g - n * .12;
			t.strokeStyle = l.line, t.globalAlpha = .62 * s, t.lineWidth = 2, t.setLineDash([3, 11]), t.lineCap = `round`, t.beginPath();
			for (let e = -20; e <= Math.min(_ - h * .6, n + 20); e += 8) t.lineTo(e, m(e));
			t.stroke(), t.setLineDash([]), t.save(), t.translate(_, m(_)), t.rotate(Math.atan2(m(_ + 6) - m(_ - 6), 12)), t.scale(h / 10, h / 10), t.globalAlpha = s, t.fillStyle = l.top, o(t, [
				16,
				0,
				-12,
				-10,
				-6,
				-1
			]), t.fillStyle = l.accent, o(t, [
				16,
				0,
				-12,
				9,
				-6,
				-1
			]), t.fillStyle = l.right, o(t, [
				16,
				0,
				-6,
				-1,
				-8,
				6
			]), t.restore();
		}
	},
	words: (t) => {
		let n = t.length ? t : [`skribly`];
		return ({ ctx: t, w: o, h: s, t: c, intro: l, pointer: u, colours: d }) => {
			let f = r(s / 15, 40, 62);
			t.textBaseline = `middle`, t.textAlign = `left`;
			for (let r = 0; r * f < s + f; r += 1) {
				let s = r * f + f / 2, p = f * .5;
				t.font = `600 ${p}px ui-monospace, Menlo, monospace`;
				let m = p * .6, h = Array.from({ length: 9 }, (e, t) => n[(r * 5 + t * 3) % n.length] ?? ``), g = h.map((e) => (e.length + 3) * m), _ = g.reduce((e, t) => e + t, 0), v = (c * (14 + a(r, 1) * 22) + a(r, 2) * _) % _, y = (r % 2 ? v : -v) - (r % 2 ? _ : 0);
				for (let n = 0; y < o; n += 1) {
					let f = g[n % h.length] ?? o;
					if (y + f > 0) {
						let o = Math.exp(-(((y + f / 2 - u.x) / 160) ** 2 + ((s - u.y) / 70) ** 2)) * u.force, p = Math.max(0, Math.sin(c * .6 + a(r, n % h.length) * e)) ** 8, m = Math.max(o, p);
						t.fillStyle = m > .35 ? d.accent : d.line, t.globalAlpha = (.45 + m * .55) * i(l * 2 - r / 20), t.fillText(`/${h[n % h.length]}`, y, s);
					}
					y += f;
				}
			}
		};
	},
	blocks: s,
	signal: l,
	guilloche: u,
	needles: d,
	blueprint: () => ({ ctx: t, w: n, h: a, t: o, intro: s, pointer: c, colours: l }) => {
		t.strokeStyle = l.line, t.lineWidth = 1;
		for (let [e, r] of [[1, .13], [5, .3]]) {
			t.globalAlpha = r * s, t.beginPath();
			for (let r = .5; r < n; r += 24 * e) t.moveTo(r, 0), t.lineTo(r, a);
			for (let r = .5; r < a; r += 24 * e) t.moveTo(0, r), t.lineTo(n, r);
			t.stroke();
		}
		let u = o % 16, d = r((16 - u) / 1.6, 0, 1), p = Math.min(a * .92, n * .6) / 46, m = n * .7 - 19 * p, h = a * .5 - 20.5 * p, g = (e, t) => i((u - e) / t) * d, _ = (e, n, r) => {
			r <= 0 || (t.setLineDash([n * r, n]), t.beginPath(), e(), t.stroke(), t.setLineDash([]));
		};
		f.forEach((e, n) => {
			let r = m + (e.x - 13) * p, i = h + (e.y - 13) * p, a = e.w * p, o = e.h * p, s = g(.4 + n * 1.1, 1.8);
			t.strokeStyle = l.accent, t.lineWidth = 2.5, t.globalAlpha = .95 * d, _(() => t.roundRect(r, i, a, o, e.r * p), 2 * (a + o), s), t.globalAlpha = .12 * g(5.6 + n * .35, 1.4), t.fillStyle = l.accent, t.beginPath(), t.roundRect(r, i, a, o, e.r * p), t.fill(), t.strokeStyle = l.line, t.lineWidth = 1.25, t.globalAlpha = .6 * d;
			let c = g(1.6 + n * 1.1, 1.2);
			if (_(() => {
				t.moveTo(r, i - 14), t.lineTo(r + a, i - 14);
			}, a, c), c > .95) {
				t.beginPath();
				for (let e of [r, r + a]) t.moveTo(e - 5, i - 9), t.lineTo(e + 5, i - 19);
				t.stroke(), t.fillStyle = l.line, t.font = `500 12px ui-monospace, monospace`, t.textAlign = `center`, t.globalAlpha = .75 * d, t.fillText(String(e.w), r + a / 2, i - 20);
			}
		}), [38.5, 47.5].forEach((n, r) => {
			t.strokeStyle = l.accent, t.lineWidth = 2.5, t.globalAlpha = d, _(() => t.arc(m + (n - 13) * p, h + 38 * p, 3 * p, 0, e), e * 3 * p, g(4.6 + r * .4, 1.2));
		}), c.force > .02 && (t.strokeStyle = l.accent, t.lineWidth = 1, t.globalAlpha = .6 * c.force, t.setLineDash([6, 6]), t.beginPath(), t.moveTo(c.x, 0), t.lineTo(c.x, a), t.moveTo(0, c.y), t.lineTo(n, c.y), t.stroke(), t.setLineDash([]));
	}
};
function m(e) {
	let t = getComputedStyle(e), n = document.createElement(`i`);
	e.after(n);
	let r = (e.dataset.palette ?? ``).split(` `).filter(Boolean).map((e) => (n.style.color = `var(--sk-${e})`, getComputedStyle(n).color));
	return n.remove(), {
		line: t.color,
		accent: t.borderTopColor,
		top: t.borderRightColor,
		left: t.borderBottomColor,
		right: t.borderLeftColor,
		palette: [...new Set(r)]
	};
}
function h(e) {
	let i = e.closest(`.sk-hero`);
	if (!i || e.dataset.skReady !== void 0) return;
	let a = p[e.dataset.motif ?? ``], o = e.getContext(`2d`);
	if (!a || !o) return;
	e.dataset.skReady = ``;
	let s = a((e.dataset.values ?? ``).split(` `).filter(Boolean)), c = document.documentElement, l = matchMedia(`(prefers-reduced-motion: reduce)`), u = {
		x: 0,
		y: 0,
		force: 0
	}, d = {
		x: 0,
		y: 0,
		force: 0
	}, f = m(e), h = 0, g = 0, _ = 0, v = 0, y = 0, b = !0, x = () => l.matches || c.classList.contains(`a11y-reduce-motion`), S = () => b && !document.hidden && !x() && c.dataset.skMotion !== `paused`, C = () => {
		o.clearRect(0, 0, h, g), o.globalAlpha = 1, s({
			ctx: o,
			w: h,
			h: g,
			t: _,
			intro: r(_ / 2.2, 0, 1),
			pointer: u,
			colours: f
		});
	}, w = (e) => {
		if (y = 0, !S()) return;
		y = requestAnimationFrame(w);
		let n = e - v;
		n < t || (v = e, _ += Math.min(n, 100) / 1e3, u.x += (d.x - u.x) * .14, u.y += (d.y - u.y) * .14, u.force += (d.force - u.force) * .08, C());
	}, T = () => {
		i.toggleAttribute(`data-sk-offscreen`, !b || document.hidden), S() ? y ||= (v = performance.now(), requestAnimationFrame(w)) : (_ < n && b && !document.hidden && (_ = n, u.force = 0), C());
	}, E = () => {
		let t = e.getBoundingClientRect();
		if (!t.width || !t.height) return;
		let n = Math.min(devicePixelRatio || 1, t.width > 1600 ? 1.25 : 1.75);
		h = t.width, g = t.height, e.width = Math.round(h * n), e.height = Math.round(g * n), o.setTransform(n, 0, 0, n, 0, 0), u.force || Object.assign(u, {
			x: h * .7,
			y: g * .5
		}), C();
	};
	new ResizeObserver(E).observe(e), new IntersectionObserver((e) => {
		b = e[e.length - 1]?.isIntersecting ?? !0, T();
	}).observe(i), document.addEventListener(`visibilitychange`, T), l.addEventListener(`change`, T), matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`, () => {
		f = m(e), C();
	});
	let D = new MutationObserver(() => {
		f = m(e), T();
	});
	for (let e of [c, i]) D.observe(e, {
		attributes: !0,
		attributeFilter: [
			`class`,
			`data-theme`,
			`data-sk-motion`
		]
	});
	i.addEventListener(`pointermove`, (t) => {
		if (t.pointerType === `touch`) return;
		let n = e.getBoundingClientRect();
		Object.assign(d, {
			x: t.clientX - n.left,
			y: t.clientY - n.top,
			force: 1
		});
	}), i.addEventListener(`pointerleave`, () => {
		d.force = 0;
	}), E(), e.dataset.state = `on`, T();
}
var g = () => {
	for (let e of document.querySelectorAll(`[data-sk-hero-field]`)) h(e);
};
document.readyState === `complete` ? g() : window.addEventListener(`load`, g, { once: !0 });
