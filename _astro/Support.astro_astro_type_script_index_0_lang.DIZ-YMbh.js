function e(e, t = document) {
	if (`skReady` in e.dataset) return;
	let n = e.querySelector(`[data-sk-support-toggle]`), r = n ? t.getElementById(n.getAttribute(`aria-controls`) ?? ``) : null;
	if (!n || !r) return;
	e.dataset.skReady = ``;
	let i = t.defaultView, a = i?.matchMedia?.(`(hover: hover) and (pointer: fine)`), o = () => [...r.querySelectorAll(`a[href]`)], s = 0, c = !1, l = (e, t) => {
		i?.clearTimeout(s), r.hidden = !e, n.setAttribute(`aria-expanded`, String(e)), e || (c = !1), t === `first` && o()[0]?.focus(), t === `toggle` && n.focus();
	};
	n.addEventListener(`click`, () => {
		!r.hidden && c ? c = !1 : l(r.hidden !== !1);
	}), e.addEventListener(`keydown`, (e) => {
		let i = o(), a = i.indexOf(t.activeElement);
		if (e.key === `Escape` && !r.hidden) {
			e.preventDefault(), l(!1, `toggle`);
			return;
		}
		if (e.target === n && (e.key === `ArrowDown` || e.key === `ArrowUp`)) {
			e.preventDefault(), l(!0), (e.key === `ArrowDown` ? i[0] : i.at(-1))?.focus();
			return;
		}
		if (a < 0) return;
		let s = {
			ArrowDown: a + 1,
			ArrowUp: a - 1,
			Home: 0,
			End: i.length - 1
		}[e.key];
		s !== void 0 && (e.preventDefault(), i[(s + i.length) % i.length]?.focus());
	}), e.addEventListener(`pointerenter`, (e) => {
		e.pointerType === `mouse` && a?.matches && r.hidden && (i?.clearTimeout(s), s = i?.setTimeout(() => {
			l(!0), c = !0;
		}, 150) ?? 0);
	}), e.addEventListener(`pointerleave`, (e) => {
		e.pointerType === `mouse` && (i?.clearTimeout(s), c && (s = i?.setTimeout(() => l(!1), 250) ?? 0));
	}), e.addEventListener(`focusout`, (t) => {
		!r.hidden && !e.contains(t.relatedTarget) && l(!1);
	}), t.addEventListener(`click`, (t) => {
		!r.hidden && !e.contains(t.target) && l(!1);
	});
}
function t(t = document) {
	for (let n of t.querySelectorAll(`[data-sk-support]`)) e(n, t);
}
t();
