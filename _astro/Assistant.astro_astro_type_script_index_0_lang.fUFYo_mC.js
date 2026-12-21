import { n as e } from "./strings.CgUJPitm.js";
var t = class extends Error {
	name = `AskSkriblyError`;
	status;
	problem;
	constructor(e, t) {
		super(`Ask Skribly answered ${e}`), this.status = e, this.problem = t;
	}
};
function n(e, t) {
	if (!e || !t) return !1;
	try {
		let t = new URL(e);
		return t.protocol === `https:` || [`localhost`, `127.0.0.1`].includes(t.hostname);
	} catch {
		return !1;
	}
}
function r({ endpoint: e, locale: n, sentText: r, sentHref: i, token: a, fetcher: o = (e, t) => globalThis.fetch(e, t) }) {
	return {
		kind: `team`,
		model: ``,
		provider: ``,
		sentHref: i,
		async ask(i, { signal: s, email: c }) {
			let l = await a(s), u = await o(e, {
				method: `POST`,
				headers: { "Content-Type": `application/json` },
				body: JSON.stringify({
					question: i,
					...c === void 0 ? {} : { email: c },
					locale: n,
					turnstileToken: l
				}),
				credentials: `omit`,
				signal: s
			});
			if (u.status !== 202) throw new t(u.status, await u.json().catch(() => null));
			return { text: r };
		}
	};
}
var i = `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`;
function a(e) {
	let t = e.defaultView;
	return t?.turnstile ? Promise.resolve(t.turnstile) : new Promise((n, r) => {
		let a = e.querySelector(`script[src="${i}"]`);
		a || (a = e.createElement(`script`), a.src = i, a.async = !0, e.head.append(a)), a.addEventListener(`load`, () => t?.turnstile ? n(t.turnstile) : r(Error(`turnstile`))), a.addEventListener(`error`, () => r(Error(`turnstile`)));
	});
}
function o({ siteKey: e, container: t, action: n = `ask`, doc: r = t.ownerDocument }) {
	let i = null, o = null, s = (e) => {
		let t = o;
		o = null, t && (typeof e == `string` ? t.resolve(e) : t.reject(e));
	}, c = () => (i ??= a(r).then((r) => ({
		api: r,
		id: r.render(t, {
			sitekey: e,
			action: n,
			execution: `execute`,
			appearance: `interaction-only`,
			callback: (e) => s(e),
			"error-callback": () => s(Error(`turnstile`)),
			"expired-callback": () => s(Error(`turnstile`))
		})
	})), i.catch(() => {
		i = null;
	}), i), l = () => s(Error(`aborted`));
	return async (e) => {
		let { api: t, id: n } = await c();
		return new Promise((r, i) => {
			e.addEventListener(`abort`, l, { once: !0 }), o = {
				resolve: (i) => {
					e.removeEventListener(`abort`, l), t.reset(n), r(i);
				},
				reject: (r) => {
					e.removeEventListener(`abort`, l), t.reset(n), i(r);
				}
			}, t.execute(n);
		});
	};
}
var s = `<svg class="sk-icon" data-icon="ai.sparkles" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>`, c = `<svg class="sk-icon" data-icon="action.close" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
function l(e, t, n, r) {
	let i = e.createElement(t);
	return n && (i.className = n), r !== void 0 && (i.textContent = r), i;
}
function u(e, t, n) {
	let r = l(e, `p`, `sk-ai-note`), i = l(e, `a`, `sk-ai-note__link`, n.whatIsSent);
	return i.href = t.sentHref, r.append(l(e, `span`, `sk-ai-note__badge`, n.aiGenerated), l(e, `span`, `sk-ai-note__model`, `${n.model}: ${t.model}`), l(e, `span`, `sk-ai-note__provider`, `${n.provider}: ${t.provider}`), i), r;
}
var d = 0;
function f(e, t, n, { doc: r = e.ownerDocument } = {}) {
	let i = `sk-assistant-${++d}`, a = l(r, `button`, `sk-icon-button sk-assistant-button`);
	a.type = `button`, a.setAttribute(`aria-haspopup`, `dialog`), a.setAttribute(`aria-label`, n.open), a.title = n.open, a.innerHTML = s;
	let o = l(r, `dialog`, `sk-assistant`);
	o.setAttribute(`aria-labelledby`, `${i}-title`);
	let f = l(r, `div`, `sk-assistant__head`), p = l(r, `h2`, `sk-assistant__title`, n.title);
	p.id = `${i}-title`;
	let m = l(r, `button`, `sk-icon-button`);
	m.type = `button`, m.setAttribute(`aria-label`, n.close), m.innerHTML = c, f.append(p, m);
	let h = l(r, `div`, `sk-assistant__log`);
	h.setAttribute(`role`, `log`), h.setAttribute(`aria-live`, `polite`), h.setAttribute(`aria-label`, n.log), h.tabIndex = 0;
	let g = l(r, `p`, `sk-assistant__status`);
	g.setAttribute(`role`, `status`);
	let _ = l(r, `form`, `sk-assistant__form`);
	_.noValidate = !0;
	let v = l(r, `label`, `sk-assistant__label`, n.questionLabel);
	v.htmlFor = `${i}-question`;
	let y = l(r, `span`, `sk-assistant__hint`, n.questionHint);
	y.id = `${i}-hint`;
	let b = l(r, `textarea`, `sk-assistant__input`);
	b.id = `${i}-question`, b.rows = 3, b.setAttribute(`aria-describedby`, `${y.id} ${i}-status`), g.id = `${i}-status`;
	let x = l(r, `button`, `sk-assistant__send`, n.send);
	x.type = `submit`, _.append(v, y, b);
	let S = t.kind === `team`, C = null;
	if (S && n.emailLabel) {
		let e = l(r, `label`, `sk-assistant__label`, n.emailLabel);
		if (e.htmlFor = `${i}-email`, C = l(r, `input`, `sk-assistant__input`), C.id = `${i}-email`, C.type = `email`, C.autocomplete = `email`, C.maxLength = 254, _.append(e), n.emailHint) {
			let e = l(r, `span`, `sk-assistant__hint`, n.emailHint);
			e.id = `${i}-email-hint`, C.setAttribute(`aria-describedby`, e.id), _.append(e);
		}
		_.append(C);
	}
	_.append(x);
	let w = l(r, `p`, `sk-assistant__privacy`, n.privacyNote);
	if (S && t.sentHref) {
		let e = l(r, `a`, `sk-assistant__privacy-link`, n.whatIsSent);
		e.href = t.sentHref, w.append(` `, e);
	}
	o.append(f, h, ...S ? [] : [u(r, t, n)], w, g, _), e.append(a, o);
	let T = null, E = null, D = (e, i, a = [], o) => {
		let s = l(r, `div`, `sk-assistant__message`);
		if (s.append(l(r, `strong`, `sk-assistant__who`, e), l(r, `p`, `sk-assistant__text`, i)), a.length) {
			let e = l(r, `ul`, `sk-assistant__sources`);
			e.setAttribute(`aria-label`, n.sources);
			for (let t of a) {
				let n = l(r, `li`), i = l(r, `a`, void 0, t.title);
				i.href = t.href, n.append(i), e.append(n);
			}
			s.append(e);
		}
		if (o && t.sendToTeam && n.sendToTeam) {
			let e = l(r, `button`, `sk-assistant__escalate`, n.sendToTeam);
			e.type = `button`, e.addEventListener(`click`, () => {
				if (!t.sendToTeam) return;
				e.disabled = !0, g.textContent = n.sending;
				let r = new AbortController(), i = t.sendToTeam;
				(async () => {
					try {
						let e = await i(o.question, { signal: r.signal });
						g.textContent = n.sentToTeam ?? e.text, D(n.assistant, e.text);
					} catch {
						e.disabled = !1, g.textContent = n.error;
					}
				})();
			}), s.append(e);
		}
		h.append(s), h.scrollTop = h.scrollHeight;
	}, O = () => {
		o.open || (T = r.activeElement, o.showModal(), b.focus());
	}, k = () => {
		E?.abort(), E = null, o.close();
	};
	return a.addEventListener(`click`, O), m.addEventListener(`click`, k), o.addEventListener(`keydown`, (e) => {
		if (e.key === `Escape`) {
			e.preventDefault(), k();
			return;
		}
		if (e.key !== `Tab`) return;
		let t = [...o.querySelectorAll(`a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])`)];
		if (t.length === 0) return;
		let n = t[0], i = t[t.length - 1];
		e.shiftKey && r.activeElement === n ? (e.preventDefault(), i?.focus()) : !e.shiftKey && r.activeElement === i && (e.preventDefault(), n?.focus());
	}), o.addEventListener(`click`, (e) => {
		e.target === o && k();
	}), o.addEventListener(`close`, () => {
		E?.abort(), E = null, x.removeAttribute(`aria-disabled`), g.textContent = ``, T instanceof HTMLElement && T !== r.body ? T.focus() : a.focus();
	}), _.addEventListener(`submit`, (e) => {
		if (e.preventDefault(), E) return;
		let r = b.value.trim();
		if (!r) {
			g.textContent = n.emptyQuestion, b.setAttribute(`aria-invalid`, `true`), b.focus();
			return;
		}
		b.removeAttribute(`aria-invalid`), D(n.you, r), b.value = ``, g.textContent = n.sending, x.setAttribute(`aria-disabled`, `true`);
		let i = new AbortController();
		E = i, (async () => {
			try {
				let e = C?.value.trim() ?? ``, a = await t.ask(r, {
					signal: i.signal,
					...e === `` ? {} : { email: e }
				});
				if (E !== i) return;
				E = null, x.removeAttribute(`aria-disabled`), g.textContent = ``, D(n.assistant, a.text, a.sources, a.fallbackToTeam ? { question: r } : void 0);
			} catch {
				if (E !== i) return;
				E = null, x.removeAttribute(`aria-disabled`), g.textContent = n.error, b.value = r, b.focus();
			}
		})();
	}), {
		button: a,
		dialog: o,
		destroy() {
			E?.abort(), a.remove(), o.remove();
		}
	};
}
function p(t, n = {}) {
	let r = e(t, n);
	return {
		open: r.assistantOpen,
		title: r.assistantTitle,
		close: r.assistantClose,
		log: r.assistantLog,
		questionLabel: r.assistantQuestion,
		questionHint: r.assistantHint,
		send: r.assistantSend,
		sending: r.assistantSending,
		emptyQuestion: r.assistantEmpty,
		error: r.assistantError,
		you: r.assistantYou,
		assistant: r.assistantName,
		sources: r.assistantSources,
		aiGenerated: r.aiGenerated,
		model: r.aiModel,
		provider: r.aiProvider,
		whatIsSent: r.aiSent,
		privacyNote: r.assistantPrivacy
	};
}
function m(e, t = window) {
	if (`skReady` in e.dataset) return null;
	let n = t.skriblyAssistantAdapter;
	if (!n) return null;
	e.dataset.skReady = ``;
	let r = f(e, n, JSON.parse(e.dataset.labels ?? `{}`));
	return e.hidden = !1, r;
}
function h(t, n = {}) {
	let r = e(t, n);
	return {
		...p(t, n),
		privacyNote: r.askPrivacy,
		emailLabel: r.askEmail,
		emailHint: r.askEmailHint
	};
}
function g(t) {
	if (`skReady` in t.dataset) return null;
	let { endpoint: i, siteKey: a, lang: s, sentHref: c = `` } = t.dataset;
	if (!n(i, a) || i === void 0 || a === void 0) return null;
	let l = s === `pl` ? `pl` : `en`;
	t.dataset.skReady = ``;
	let u = h(l), d = t.ownerDocument.createElement(`div`);
	d.className = `sk-assistant__challenge`;
	let p = f(t, r({
		endpoint: i,
		locale: l,
		sentText: e(l).askSent,
		sentHref: c,
		token: o({
			siteKey: a,
			container: d
		})
	}), u);
	return p.dialog.querySelector(`form`)?.before(d), t.hidden = !1, p;
}
for (let e of document.querySelectorAll(`[data-sk-assistant]`)) e.dataset.endpoint ? g(e) : m(e);
