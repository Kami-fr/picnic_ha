var Re = "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z", xe = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", Ue = "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z", Rt = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", At = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", ye = "M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z", Ne = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", Ut = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", Nt = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", we = "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z", Ie = "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z", Ve = "M18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5M19.5,9.5L21.46,12H17V9.5M6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5M20,8H17V4H3C1.89,4 1,4.89 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8Z", Be = "M3,13.5L2.25,12H7.5L6.9,10.5H2L1.25,9H9.05L8.45,7.5H1.11L0.25,6H4A2,2 0 0,1 6,4H18V8H21L24,12V17H22A3,3 0 0,1 19,20A3,3 0 0,1 16,17H12A3,3 0 0,1 9,20A3,3 0 0,1 6,17H4V13.5H3M19,18.5A1.5,1.5 0 0,0 20.5,17A1.5,1.5 0 0,0 19,15.5A1.5,1.5 0 0,0 17.5,17A1.5,1.5 0 0,0 19,18.5M20.5,9.5H18V12H22.46L20.5,9.5M9,18.5A1.5,1.5 0 0,0 10.5,17A1.5,1.5 0 0,0 9,15.5A1.5,1.5 0 0,0 7.5,17A1.5,1.5 0 0,0 9,18.5Z";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $t = globalThis, It = $t.ShadowRoot && ($t.ShadyCSS === void 0 || $t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Vt = Symbol(), se = /* @__PURE__ */ new WeakMap();
let Ae = class {
  constructor(t, i, o) {
    if (this._$cssResult$ = !0, o !== Vt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (It && t === void 0) {
      const o = i !== void 0 && i.length === 1;
      o && (t = se.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), o && se.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Fe = (e) => new Ae(typeof e == "string" ? e : e + "", void 0, Vt), x = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((o, s, n) => o + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + e[n + 1], e[0]);
  return new Ae(i, e, Vt);
}, Ze = (e, t) => {
  if (It) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const o = document.createElement("style"), s = $t.litNonce;
    s !== void 0 && o.setAttribute("nonce", s), o.textContent = i.cssText, e.appendChild(o);
  }
}, oe = It ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const o of t.cssRules) i += o.cssText;
  return Fe(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: We, defineProperty: Ke, getOwnPropertyDescriptor: Xe, getOwnPropertyNames: Ye, getOwnPropertySymbols: Ge, getPrototypeOf: Je } = Object, kt = globalThis, ne = kt.trustedTypes, Qe = ne ? ne.emptyScript : "", ti = kt.reactiveElementPolyfillSupport, nt = (e, t) => e, bt = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? Qe : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let i = e;
  switch (t) {
    case Boolean:
      i = e !== null;
      break;
    case Number:
      i = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(e);
      } catch {
        i = null;
      }
  }
  return i;
} }, Bt = (e, t) => !We(e, t), re = { attribute: !0, type: String, converter: bt, reflect: !1, useDefault: !1, hasChanged: Bt };
Symbol.metadata ??= Symbol("metadata"), kt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Z = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = re) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const o = Symbol(), s = this.getPropertyDescriptor(t, o, i);
      s !== void 0 && Ke(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, i, o) {
    const { get: s, set: n } = Xe(this.prototype, t) ?? { get() {
      return this[i];
    }, set(r) {
      this[i] = r;
    } };
    return { get: s, set(r) {
      const l = s?.call(this);
      n?.call(this, r), this.requestUpdate(t, l, o);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? re;
  }
  static _$Ei() {
    if (this.hasOwnProperty(nt("elementProperties"))) return;
    const t = Je(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(nt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(nt("properties"))) {
      const i = this.properties, o = [...Ye(i), ...Ge(i)];
      for (const s of o) this.createProperty(s, i[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [o, s] of i) this.elementProperties.set(o, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, o] of this.elementProperties) {
      const s = this._$Eu(i, o);
      s !== void 0 && this._$Eh.set(s, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const o = new Set(t.flat(1 / 0).reverse());
      for (const s of o) i.unshift(oe(s));
    } else t !== void 0 && i.push(oe(t));
    return i;
  }
  static _$Eu(t, i) {
    const o = i.attribute;
    return o === !1 ? void 0 : typeof o == "string" ? o : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const o of i.keys()) this.hasOwnProperty(o) && (t.set(o, this[o]), delete this[o]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ze(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, i, o) {
    this._$AK(t, o);
  }
  _$ET(t, i) {
    const o = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, o);
    if (s !== void 0 && o.reflect === !0) {
      const n = (o.converter?.toAttribute !== void 0 ? o.converter : bt).toAttribute(i, o.type);
      this._$Em = t, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(t, i) {
    const o = this.constructor, s = o._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const n = o.getPropertyOptions(s), r = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : bt;
      this._$Em = s;
      const l = r.fromAttribute(i, n.type);
      this[s] = l ?? this._$Ej?.get(s) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, i, o, s = !1, n) {
    if (t !== void 0) {
      const r = this.constructor;
      if (s === !1 && (n = this[t]), o ??= r.getPropertyOptions(t), !((o.hasChanged ?? Bt)(n, i) || o.useDefault && o.reflect && n === this._$Ej?.get(t) && !this.hasAttribute(r._$Eu(t, o)))) return;
      this.C(t, i, o);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: o, reflect: s, wrapped: n }, r) {
    o && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, r ?? i ?? this[t]), n !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || o || (i = void 0), this._$AL.set(t, i)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, n] of this._$Ep) this[s] = n;
        this._$Ep = void 0;
      }
      const o = this.constructor.elementProperties;
      if (o.size > 0) for (const [s, n] of o) {
        const { wrapped: r } = n, l = this[s];
        r !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, n, l);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), this._$EO?.forEach((o) => o.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (o) {
      throw t = !1, this._$EM(), o;
    }
    t && this._$AE(i);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((i) => i.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((i) => this._$ET(i, this[i])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
Z.elementStyles = [], Z.shadowRootOptions = { mode: "open" }, Z[nt("elementProperties")] = /* @__PURE__ */ new Map(), Z[nt("finalized")] = /* @__PURE__ */ new Map(), ti?.({ ReactiveElement: Z }), (kt.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ft = globalThis, ae = (e) => e, _t = Ft.trustedTypes, le = _t ? _t.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ke = "$lit$", L = `lit$${Math.random().toFixed(9).slice(2)}$`, Pe = "?" + L, ei = `<${Pe}>`, q = document, at = () => q.createComment(""), lt = (e) => e === null || typeof e != "object" && typeof e != "function", Zt = Array.isArray, ii = (e) => Zt(e) || typeof e?.[Symbol.iterator] == "function", jt = `[ 	
\f\r]`, st = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, ce = />/g, j = RegExp(`>|${jt}(?:([^\\s"'>=/]+)(${jt}*=${jt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), he = /'/g, pe = /"/g, Se = /^(?:script|style|textarea|title)$/i, Ce = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), a = Ce(1), si = Ce(2), R = Symbol.for("lit-noChange"), c = Symbol.for("lit-nothing"), ue = /* @__PURE__ */ new WeakMap(), H = q.createTreeWalker(q, 129);
function Le(e, t) {
  if (!Zt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return le !== void 0 ? le.createHTML(t) : t;
}
const oi = (e, t) => {
  const i = e.length - 1, o = [];
  let s, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = st;
  for (let l = 0; l < i; l++) {
    const d = e[l];
    let u, g, h = -1, v = 0;
    for (; v < d.length && (r.lastIndex = v, g = r.exec(d), g !== null); ) v = r.lastIndex, r === st ? g[1] === "!--" ? r = de : g[1] !== void 0 ? r = ce : g[2] !== void 0 ? (Se.test(g[2]) && (s = RegExp("</" + g[2], "g")), r = j) : g[3] !== void 0 && (r = j) : r === j ? g[0] === ">" ? (r = s ?? st, h = -1) : g[1] === void 0 ? h = -2 : (h = r.lastIndex - g[2].length, u = g[1], r = g[3] === void 0 ? j : g[3] === '"' ? pe : he) : r === pe || r === he ? r = j : r === de || r === ce ? r = st : (r = j, s = void 0);
    const f = r === j && e[l + 1].startsWith("/>") ? " " : "";
    n += r === st ? d + ei : h >= 0 ? (o.push(u), d.slice(0, h) + ke + d.slice(h) + L + f) : d + L + (h === -2 ? l : f);
  }
  return [Le(e, n + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), o];
};
class dt {
  constructor({ strings: t, _$litType$: i }, o) {
    let s;
    this.parts = [];
    let n = 0, r = 0;
    const l = t.length - 1, d = this.parts, [u, g] = oi(t, i);
    if (this.el = dt.createElement(u, o), H.currentNode = this.el.content, i === 2 || i === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (s = H.nextNode()) !== null && d.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const h of s.getAttributeNames()) if (h.endsWith(ke)) {
          const v = g[r++], f = s.getAttribute(h).split(L), _ = /([.?@])?(.*)/.exec(v);
          d.push({ type: 1, index: n, name: _[2], strings: f, ctor: _[1] === "." ? ri : _[1] === "?" ? ai : _[1] === "@" ? li : Pt }), s.removeAttribute(h);
        } else h.startsWith(L) && (d.push({ type: 6, index: n }), s.removeAttribute(h));
        if (Se.test(s.tagName)) {
          const h = s.textContent.split(L), v = h.length - 1;
          if (v > 0) {
            s.textContent = _t ? _t.emptyScript : "";
            for (let f = 0; f < v; f++) s.append(h[f], at()), H.nextNode(), d.push({ type: 2, index: ++n });
            s.append(h[v], at());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Pe) d.push({ type: 2, index: n });
      else {
        let h = -1;
        for (; (h = s.data.indexOf(L, h + 1)) !== -1; ) d.push({ type: 7, index: n }), h += L.length - 1;
      }
      n++;
    }
  }
  static createElement(t, i) {
    const o = q.createElement("template");
    return o.innerHTML = t, o;
  }
}
function W(e, t, i = e, o) {
  if (t === R) return t;
  let s = o !== void 0 ? i._$Co?.[o] : i._$Cl;
  const n = lt(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== n && (s?._$AO?.(!1), n === void 0 ? s = void 0 : (s = new n(e), s._$AT(e, i, o)), o !== void 0 ? (i._$Co ??= [])[o] = s : i._$Cl = s), s !== void 0 && (t = W(e, s._$AS(e, t.values), s, o)), t;
}
class ni {
  constructor(t, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: i }, parts: o } = this._$AD, s = (t?.creationScope ?? q).importNode(i, !0);
    H.currentNode = s;
    let n = H.nextNode(), r = 0, l = 0, d = o[0];
    for (; d !== void 0; ) {
      if (r === d.index) {
        let u;
        d.type === 2 ? u = new J(n, n.nextSibling, this, t) : d.type === 1 ? u = new d.ctor(n, d.name, d.strings, this, t) : d.type === 6 && (u = new di(n, this, t)), this._$AV.push(u), d = o[++l];
      }
      r !== d?.index && (n = H.nextNode(), r++);
    }
    return H.currentNode = q, s;
  }
  p(t) {
    let i = 0;
    for (const o of this._$AV) o !== void 0 && (o.strings !== void 0 ? (o._$AI(t, o, i), i += o.strings.length - 2) : o._$AI(t[i])), i++;
  }
}
class J {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, i, o, s) {
    this.type = 2, this._$AH = c, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = o, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && t?.nodeType === 11 && (t = i.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, i = this) {
    t = W(this, t, i), lt(t) ? t === c || t == null || t === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : t !== this._$AH && t !== R && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : ii(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== c && lt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(q.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: i, _$litType$: o } = t, s = typeof o == "number" ? this._$AC(t) : (o.el === void 0 && (o.el = dt.createElement(Le(o.h, o.h[0]), this.options)), o);
    if (this._$AH?._$AD === s) this._$AH.p(i);
    else {
      const n = new ni(s, this), r = n.u(this.options);
      n.p(i), this.T(r), this._$AH = n;
    }
  }
  _$AC(t) {
    let i = ue.get(t.strings);
    return i === void 0 && ue.set(t.strings, i = new dt(t)), i;
  }
  k(t) {
    Zt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let o, s = 0;
    for (const n of t) s === i.length ? i.push(o = new J(this.O(at()), this.O(at()), this, this.options)) : o = i[s], o._$AI(n), s++;
    s < i.length && (this._$AR(o && o._$AB.nextSibling, s), i.length = s);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); t !== this._$AB; ) {
      const o = ae(t).nextSibling;
      ae(t).remove(), t = o;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class Pt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, o, s, n) {
    this.type = 1, this._$AH = c, this._$AN = void 0, this.element = t, this.name = i, this._$AM = s, this.options = n, o.length > 2 || o[0] !== "" || o[1] !== "" ? (this._$AH = Array(o.length - 1).fill(new String()), this.strings = o) : this._$AH = c;
  }
  _$AI(t, i = this, o, s) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) t = W(this, t, i, 0), r = !lt(t) || t !== this._$AH && t !== R, r && (this._$AH = t);
    else {
      const l = t;
      let d, u;
      for (t = n[0], d = 0; d < n.length - 1; d++) u = W(this, l[o + d], i, d), u === R && (u = this._$AH[d]), r ||= !lt(u) || u !== this._$AH[d], u === c ? t = c : t !== c && (t += (u ?? "") + n[d + 1]), this._$AH[d] = u;
    }
    r && !s && this.j(t);
  }
  j(t) {
    t === c ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class ri extends Pt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === c ? void 0 : t;
  }
}
class ai extends Pt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== c);
  }
}
class li extends Pt {
  constructor(t, i, o, s, n) {
    super(t, i, o, s, n), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = W(this, t, i, 0) ?? c) === R) return;
    const o = this._$AH, s = t === c && o !== c || t.capture !== o.capture || t.once !== o.once || t.passive !== o.passive, n = t !== c && (o === c || s);
    s && this.element.removeEventListener(this.name, this, o), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class di {
  constructor(t, i, o) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = o;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    W(this, t);
  }
}
const ci = { I: J }, hi = Ft.litHtmlPolyfillSupport;
hi?.(dt, J), (Ft.litHtmlVersions ??= []).push("3.3.3");
const pi = (e, t, i) => {
  const o = i?.renderBefore ?? t;
  let s = o._$litPart$;
  if (s === void 0) {
    const n = i?.renderBefore ?? null;
    o._$litPart$ = s = new J(t.insertBefore(at(), n), n, void 0, i ?? {});
  }
  return s._$AI(e), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Wt = globalThis;
let b = class extends Z {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = pi(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return R;
  }
};
b._$litElement$ = !0, b.finalized = !0, Wt.litElementHydrateSupport?.({ LitElement: b });
const ui = Wt.litElementPolyfillSupport;
ui?.({ LitElement: b });
(Wt.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const y = (e) => (t, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const mi = { attribute: !0, type: String, converter: bt, reflect: !1, hasChanged: Bt }, fi = (e = mi, t, i) => {
  const { kind: o, metadata: s } = i;
  let n = globalThis.litPropertyMetadata.get(s);
  if (n === void 0 && globalThis.litPropertyMetadata.set(s, n = /* @__PURE__ */ new Map()), o === "setter" && ((e = Object.create(e)).wrapped = !0), n.set(i.name, e), o === "accessor") {
    const { name: r } = i;
    return { set(l) {
      const d = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(r, d, e, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(r, void 0, e, l), l;
    } };
  }
  if (o === "setter") {
    const { name: r } = i;
    return function(l) {
      const d = this[r];
      t.call(this, l), this.requestUpdate(r, d, e, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + o);
};
function p(e) {
  return (t, i) => typeof i == "object" ? fi(e, t, i) : ((o, s, n) => {
    const r = s.hasOwnProperty(n);
    return s.constructor.createProperty(n, o), r ? Object.getOwnPropertyDescriptor(s, n) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function m(e) {
  return p({ ...e, state: !0, attribute: !1 });
}
function ze(e, t) {
  let i = e.price;
  for (const [o, s] of e.price_ranges)
    t >= o && (i = s);
  return i === null ? null : i * t;
}
function z(e) {
  return e.swap ?? { product: e.product, quantity: e.quantity };
}
function gi(e, t) {
  return e.map((i) => {
    const o = t.get(i.product_id);
    if (!o)
      return i;
    const { selected: s, quantity: n } = o;
    return i.swap ? { ...i, selected: s, swap: { ...i.swap, quantity: n } } : { ...i, selected: s, quantity: n };
  });
}
function Oe(e, t) {
  const i = z(e).quantity + t;
  return !e.selected || i <= 0 ? { selected: t > 0 } : { quantity: i };
}
function Ee(e) {
  return e.filter((t) => t.selected);
}
function Me(e) {
  return Ee(e).filter((t) => !t.out_of_stock);
}
function vi(e) {
  return Me(e).reduce((t, i) => {
    const { product: o, quantity: s } = z(i);
    return t + (ze(o, s) ?? 0);
  }, 0);
}
function $i(e, t) {
  const i = new Set(t.map((s) => s.id)), o = t.map((s) => ({
    aisle: s,
    items: e.filter((n) => n.aisle_id === s.id)
  }));
  return o.push({
    aisle: null,
    items: e.filter((s) => s.aisle_id === null || !i.has(s.aisle_id))
  }), o.filter((s) => s.items.length > 0);
}
function Kt(e, t) {
  return t.vegetarian ? e.not_vegetarian ?? t.found[e.id] ?? null : null;
}
function me(e) {
  return ` ${(e.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).join(" ")} `;
}
function qt(e, t) {
  const i = me(t);
  return i.trim() !== "" && me(e).includes(i);
}
function bi(e) {
  const t = e.trim().split(/\s+/), i = t.findIndex((o, s) => s > 0 && !/^\p{Lu}/u.test(o));
  return t.slice(0, i === -1 ? t.length : i).join(" ");
}
function De(e, t) {
  const i = t.trim(), o = e.words.some((s) => qt(s, i) && qt(i, s));
  return !i || o ? e : { ...e, words: [...e.words, i] };
}
function Xt(e, t) {
  const { aisles: i, sections: o, words: s } = t.hiding;
  if (t.items.some((l) => l.product_id === e.id))
    return null;
  const n = s.find((l) => qt(e.name, l));
  if (n !== void 0)
    return n;
  const r = e.place ?? t.places[e.id];
  return r ? i.includes(r[0]) ? t.aisles.find((l) => l.id === r[0])?.name ?? r[0] : o.find((l) => l.id === r[1])?.name ?? null : null;
}
function ct(e, t) {
  const i = { shown: [], notVegetarian: [], hidden: [] };
  for (const o of e)
    Xt(o, t) !== null ? i.hidden.push(o) : Kt(o, t) !== null ? i.notVegetarian.push(o) : i.shown.push(o);
  return i;
}
function _i(...e) {
  return {
    shown: e.flatMap((t) => t.shown),
    notVegetarian: e.flatMap((t) => t.notVegetarian),
    hidden: e.flatMap((t) => t.hidden)
  };
}
function xi(e) {
  return e.filter((t) => z(t).product.promotion !== null);
}
function yi(e) {
  return e.filter((t) => t.equivalent?.product.promotion != null);
}
function xt(e) {
  return e.cart?.slots.find((t) => t.id === e.cart?.selected_slot_id);
}
function je(e) {
  return e.cart?.slot_chosen ? xt(e) : void 0;
}
function wi(e, t) {
  const i = /* @__PURE__ */ new Map();
  for (const o of [...e].sort((s, n) => Date.parse(s.start) - Date.parse(n.start))) {
    const s = t.dayKey(o.start);
    i.set(s, [...i.get(s) ?? [], o]);
  }
  return [...i].map(([o, s]) => ({ key: o, slots: s }));
}
const Yt = {
  my_list: "My list",
  promotions: "Promos",
  new_products: "New",
  cart: "Cart",
  search: "Search",
  search_hint: "Product, brand…",
  search_start: "Search the whole Picnic catalogue.",
  search_nothing: "Nothing found. Try another word.",
  back: "Back",
  more: "More",
  close: "Close",
  loading: "Loading…",
  refresh_prices: "Update prices and stock",
  refreshing: "Updating prices and stock…",
  refreshed: "Prices of {when}",
  never_refreshed: "Prices not read yet",
  vegetarian: "Vegetarian mode",
  vegetarian_for: "For the whole house",
  hidden_one: "{count} product hidden",
  hidden_other: "{count} products hidden",
  hidden_by_both: "Vegetarian mode and hidden aisles",
  not_vegetarian: "Not vegetarian",
  hidden_aisles: "Hidden aisles",
  hidden_intro: "For the whole house: hidden in the search, the promotions, the new products and what is proposed. The products of your list always stay.",
  hidden_none: "None",
  hidden_words: "Words and brands",
  hidden_word_add: "Add a word or a brand",
  word_unhide: "Show again: {word}",
  aisles: "Aisles",
  aisle_open: "Sections of {name}",
  hide_menu: "Hide…",
  hide_section: "The section {name}",
  hide_aisle: "The whole aisle {name}",
  hide_word: "A word or a brand of the name",
  add: "Add",
  photos: "Pictures",
  photo_open: "Enlarge the picture",
  photo_previous: "Previous picture",
  photo_next: "Next picture",
  show: "Show",
  hide: "Hide",
  kind_meat: "Meat",
  kind_fish: "Fish",
  kind_animal: "Not vegetarian",
  no_slot: "Choose a delivery slot",
  order_placed: "Order placed",
  order_announced: "Order placed · arrival time announced",
  order_on_the_way: "On the way",
  last_purchase_today: "Last bought today",
  last_purchase_one: "Last bought on {date}, {count} day ago",
  last_purchase_other: "Last bought on {date}, {count} days ago",
  order_before: "Order before {when}",
  cut_off_passed: "Too late to order for this slot",
  slot_title: "Delivery slot",
  slot_none: "Picnic offers no slot at the moment.",
  slot_full: "Full",
  slot_app: "Choosing a slot does not place the order: that stays in the Picnic app.",
  empty_list: "Your list is empty. Search for a product and press the star to keep it here.",
  other_aisle: "Other",
  products_one: "{count} product",
  products_other: "{count} products",
  minimum: "Minimum {amount}",
  minimum_left: "{amount} to the minimum",
  fill: "Put in the cart",
  filling: "Adding…",
  fill_added_one: "{count} product added to the cart",
  fill_added_other: "{count} products added to the cart",
  fill_nothing: "Everything was in the cart already",
  fill_missing: "Picnic did not take: {names}",
  fill_out_of_stock: "Out of stock, not in the cart: {names}",
  this_time: "This time",
  instead_of: "Instead of {name}",
  take_back: "Back to my usual product",
  in_my_list: "In your list",
  cheaper: "Cheaper",
  usually: "usually {amount}",
  each_time: "Always",
  once: "This time",
  never: "Never propose this product again",
  instead_price: "Instead of {count} × {amount}",
  out_of_stock: "Out of stock",
  missing_one: "{count} product out of stock",
  missing_other: "{count} products out of stock",
  substitute: "Substitute",
  substitutes: "Substitutes, in order",
  substitute_add: "Add a substitute",
  substitute_remove: "Remove the substitute",
  substitute_for: "Substitute for {name}",
  substitute_search: "Search for another product…",
  substitute_none: "No other product known in this family. Search for one.",
  same_family: "Same family",
  closest: "The closest",
  take: "Take it",
  pick: "Choose",
  item_name: "Name at home",
  item_remove: "Take off my list",
  save: "Save",
  select: "Take {name}",
  less: "Less {name}",
  plus: "More {name}",
  promo_in_list: "In my list",
  promo_cheaper: "Cheaper than my list",
  promo_all: "All promotions",
  promo_none: "No promotion read yet.",
  new_product: "New",
  new_in_sections: "In my aisles",
  new_others: "Other new products",
  new_none: "Nothing new at Picnic.",
  add_to_list: "Keep in my list",
  remove_from_list: "Take off my list",
  add_to_cart: "Add to the cart",
  added_to_cart: "{name} is in the cart",
  sheet: "Product sheet",
  open_sheet: "Sheet of {name}",
  sheet_loading: "Reading the sheet…",
  sheet_unavailable: "Picnic did not give the sheet of this product.",
  allergens: "Allergens",
  contains: "Contains: {list}",
  may_contain: "May contain: {list}",
  more_information: "More information",
  description: "Description",
  alternatives: "Similar products",
  keep: "Keep",
  kept: "In my list",
  rename: "Rename",
  added_to_list: "{name} is in your list",
  empty_cart: "The cart is empty.",
  cart_savings: "{amount} saved",
  cart_app: "The order is placed in the Picnic app.",
  error_auth_failed: "Picnic no longer accepts this session. Sign in again from the integration's page.",
  error_rate_limited: "Picnic asks to slow down. Wait a few minutes before trying again.",
  error_cannot_connect: "Picnic could not be reached. Try again in a moment.",
  error_not_loaded: "The Picnic account is not connected. Check the integration's page.",
  error_unknown_product: "This product is not known any more. Search for it again.",
  error_other: "Something unexpected happened. Try again in a moment."
}, Ai = {
  my_list: "Ma liste",
  promotions: "Promos",
  new_products: "Nouveau",
  cart: "Panier",
  search: "Chercher",
  search_hint: "Produit, marque…",
  search_start: "Cherchez dans tout le catalogue Picnic.",
  search_nothing: "Rien trouvé. Essayez un autre mot.",
  back: "Retour",
  more: "Plus",
  close: "Fermer",
  loading: "Chargement…",
  refresh_prices: "Mettre à jour prix et stock",
  refreshing: "Mise à jour des prix et du stock…",
  refreshed: "Prix du {when}",
  never_refreshed: "Prix pas encore lus",
  vegetarian: "Mode végétarien",
  vegetarian_for: "Pour toute la maison",
  hidden_one: "{count} produit masqué",
  hidden_other: "{count} produits masqués",
  hidden_by_both: "Mode végétarien et rayons masqués",
  not_vegetarian: "Non végétariens",
  hidden_aisles: "Rayons masqués",
  hidden_intro: "Pour toute la maison : masqués dans la recherche, les promos, les nouveautés et ce qui est proposé. Les produits de votre liste restent toujours affichés.",
  hidden_none: "Aucun",
  hidden_words: "Mots et marques",
  hidden_word_add: "Ajouter un mot ou une marque",
  word_unhide: "Ne plus masquer : {word}",
  aisles: "Rayons",
  aisle_open: "Sous-rayons de {name}",
  hide_menu: "Masquer…",
  hide_section: "Le sous-rayon {name}",
  hide_aisle: "Tout le rayon {name}",
  hide_word: "Un mot ou une marque du nom",
  add: "Ajouter",
  photos: "Photos",
  photo_open: "Agrandir la photo",
  photo_previous: "Photo précédente",
  photo_next: "Photo suivante",
  show: "Afficher",
  hide: "Masquer",
  kind_meat: "Viande",
  kind_fish: "Poisson",
  kind_animal: "Non végétarien",
  no_slot: "Choisir un créneau de livraison",
  order_placed: "Commande passée",
  order_announced: "Commande passée · heure d'arrivée annoncée",
  order_on_the_way: "En route",
  last_purchase_today: "Dernier achat aujourd'hui",
  last_purchase_one: "Dernier achat le {date}, il y a {count} jour",
  last_purchase_other: "Dernier achat le {date}, il y a {count} jours",
  order_before: "À commander avant {when}",
  cut_off_passed: "Trop tard pour commander sur ce créneau",
  slot_title: "Créneau de livraison",
  slot_none: "Picnic ne propose aucun créneau pour le moment.",
  slot_full: "Complet",
  slot_app: "Choisir un créneau ne passe pas la commande : elle se passe dans l'application Picnic.",
  empty_list: "Votre liste est vide. Cherchez un produit et touchez l'étoile pour le garder ici.",
  other_aisle: "Autres",
  products_one: "{count} produit",
  products_other: "{count} produits",
  minimum: "Minimum {amount}",
  minimum_left: "Encore {amount} avant le minimum",
  fill: "Mettre au panier",
  filling: "Ajout…",
  fill_added_one: "{count} produit ajouté au panier",
  fill_added_other: "{count} produits ajoutés au panier",
  fill_nothing: "Tout était déjà dans le panier",
  fill_missing: "Picnic n'a pas pris : {names}",
  fill_out_of_stock: "En rupture, pas dans le panier : {names}",
  this_time: "Cette fois",
  instead_of: "À la place de {name}",
  take_back: "Reprendre mon produit habituel",
  in_my_list: "Dans votre liste",
  cheaper: "Moins cher",
  usually: "{amount} d'habitude",
  each_time: "Toujours",
  once: "Cette fois",
  never: "Ne plus proposer ce produit",
  instead_price: "Au lieu de {count} × {amount}",
  out_of_stock: "En rupture",
  missing_one: "{count} produit en rupture",
  missing_other: "{count} produits en rupture",
  substitute: "Substitut",
  substitutes: "Substituts, dans l'ordre",
  substitute_add: "Ajouter un substitut",
  substitute_remove: "Retirer le substitut",
  substitute_for: "Substitut pour {name}",
  substitute_search: "Chercher un autre produit…",
  substitute_none: "Aucun autre produit connu dans cette famille. Cherchez-en un.",
  same_family: "Même famille",
  closest: "Le plus proche",
  take: "Prendre",
  pick: "Choisir",
  item_name: "Nom à la maison",
  item_remove: "Retirer de ma liste",
  save: "Enregistrer",
  select: "Prendre {name}",
  less: "Moins de {name}",
  plus: "Plus de {name}",
  promo_in_list: "Dans ma liste",
  promo_cheaper: "Moins cher que ma liste",
  promo_all: "Toutes les promos",
  promo_none: "Aucune promo lue pour le moment.",
  new_product: "Nouveau",
  new_in_sections: "Dans mes rayons",
  new_others: "Autres nouveautés",
  new_none: "Rien de nouveau chez Picnic.",
  add_to_list: "Garder dans ma liste",
  remove_from_list: "Retirer de ma liste",
  add_to_cart: "Ajouter au panier",
  added_to_cart: "{name} est dans le panier",
  sheet: "Fiche produit",
  open_sheet: "Fiche de {name}",
  sheet_loading: "Lecture de la fiche…",
  sheet_unavailable: "Picnic n'a pas donné la fiche de ce produit.",
  allergens: "Allergènes",
  contains: "Contient : {list}",
  may_contain: "Peut contenir : {list}",
  more_information: "Plus d'informations",
  description: "Description",
  alternatives: "Produits similaires",
  keep: "Garder",
  kept: "Dans ma liste",
  rename: "Renommer",
  added_to_list: "{name} est dans votre liste",
  empty_cart: "Le panier est vide.",
  cart_savings: "{amount} économisés",
  cart_app: "La commande se passe dans l'application Picnic.",
  error_auth_failed: "Picnic n'accepte plus cette session. Reconnectez-vous depuis la page de l'intégration.",
  error_rate_limited: "Picnic demande de ralentir. Attendez quelques minutes avant de réessayer.",
  error_cannot_connect: "Picnic est injoignable. Réessayez dans un instant.",
  error_not_loaded: "Le compte Picnic n'est pas connecté. Voyez la page de l'intégration.",
  error_unknown_product: "Ce produit n'est plus connu. Cherchez-le de nouveau.",
  error_other: "Un imprévu est survenu. Réessayez dans un instant."
}, ki = { en: Yt, fr: Ai };
function fe(e) {
  const t = ki[e.split("-")[0].toLowerCase()] ?? Yt;
  return (i, o = {}) => t[i].replace(/\{(\w+)\}/g, (s, n) => String(o[n] ?? s));
}
function rt(e, t, i, o, s = {}) {
  const n = new Intl.PluralRules(t).select(o) === "one" ? "one" : "other";
  return e(`${i}_${n}`, { ...s, count: o });
}
function Tt(e, t) {
  const i = `error_${t?.code}`;
  return e(i in Yt ? i : "error_other");
}
function $(e, t = 24) {
  return a`<svg width=${t} height=${t} viewBox="0 0 24 24" aria-hidden="true">
    ${si`<path d=${e}></path>`}
  </svg>`;
}
function k(e, t = "") {
  return a`<div class="photo ${t}">
    ${e ? a`<img src=${e} alt="" loading="lazy" decoding="async" />` : c}
  </div>`;
}
function Pi(e, t) {
  return a`${e.promotion !== null && e.old_price !== null ? a`<s>${t.money(e.old_price)}</s> ` : c}${t.money(e.price)}`;
}
function U(e, t) {
  return a`<div class="muted">
    ${e.unit_quantity ? `${e.unit_quantity} · ` : c}<span class="price"
      >${Pi(e, t)}</span
    >
  </div>`;
}
function O(e, t) {
  const i = e.promotion === null ? null : t.promotion(e);
  return i === null ? c : a`<span class="chip">${i}</span>`;
}
function Te(e, t) {
  return e.new ? a`<span class="chip">${t("new_product")}</span>` : c;
}
function N(e, t) {
  return e.available === !1 ? a`<span class="chip missing">${t("out_of_stock")}</span>` : c;
}
function I(e, { localize: t, state: i }) {
  const o = Kt(e, i);
  return o === null ? c : a`<span class="chip missing">${t(`kind_${o}`)}</span>`;
}
function Gt(e, { state: t }) {
  const i = Xt(e, t);
  return i === null ? c : a`<span class="chip missing">${i}</span>`;
}
function St({ notVegetarian: e, hidden: t }, i, { format: o, localize: s }, n) {
  const r = e.length + t.length, l = t.length ? e.length ? "hidden_by_both" : "hidden_aisles" : "vegetarian";
  return r === 0 ? c : a`<div class="card row hidden-line">
        <div class="grow">
          <div>${rt(s, o.language, "hidden", r)}</div>
          <div class="muted">${s(l)}</div>
        </div>
        <button class="button soft" aria-pressed=${i ? "true" : "false"} @click=${n}>
          ${s(i ? "hide" : "show")}
        </button>
      </div>`;
}
function Ct({ notVegetarian: e, hidden: t }, i, { localize: o }, s) {
  if (!i)
    return c;
  const n = (r, l) => l.length ? a`<div class="section">${r} · ${l.length}</div>
          <div class="card">${l.map(s)}</div>` : c;
  return a`${n(o("not_vegetarian"), e)}
  ${n(o("hidden_aisles"), t)}`;
}
var Si = Object.defineProperty, Ci = Object.getOwnPropertyDescriptor, Jt = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Ci(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Si(t, i, s), s;
};
let ht = class extends b {
  constructor() {
    super(...arguments), this.heading = "", this.closeLabel = "", this.pressedOnScrim = !1, this.close = () => {
      this.dispatchEvent(new CustomEvent("dialog-closed", { bubbles: !0, composed: !0 }));
    }, this.onKey = (e) => {
      e.key === "Escape" && this.close();
    }, this.onPress = (e) => {
      this.pressedOnScrim = e.target === e.currentTarget;
    }, this.onClick = (e) => {
      this.pressedOnScrim && e.target === e.currentTarget && this.close(), this.pressedOnScrim = !1;
    };
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("keydown", this.onKey);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("keydown", this.onKey);
  }
  firstUpdated() {
    this.renderRoot.querySelector(".surface")?.focus();
  }
  render() {
    return a`
      <div class="scrim" @pointerdown=${this.onPress} @click=${this.onClick}>
        <div class="surface" role="dialog" aria-modal="true" aria-label=${this.heading} tabindex="-1">
          <header>
            <h2>${this.heading}</h2>
            <button aria-label=${this.closeLabel} @click=${this.close}>${$(At)}</button>
          </header>
          <div class="content"><slot></slot></div>
          <footer><slot name="actions"></slot></footer>
        </div>
      </div>
    `;
  }
};
ht.styles = x`
    .scrim {
      position: fixed;
      inset: 0;
      z-index: 10;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      background: rgba(0, 0, 0, 0.5);
      /* A flick on it must not scroll the page behind. */
      touch-action: none;
    }

    .surface {
      width: 100%;
      min-width: 0;
      /* dvh: what is left of the screen once a keyboard is up. */
      max-height: 92dvh;
      display: flex;
      flex-direction: column;
      border-radius: 16px 16px 0 0;
      color: var(--primary-text-color);
      background: var(--card-background-color, #fff);
      outline: none;
    }

    header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 8px 8px 16px;
      border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }

    h2 {
      flex: 1;
      min-width: 0;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 18px;
      font-weight: 500;
    }

    header button {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      border-radius: 50%;
      color: var(--secondary-text-color);
      background: none;
      cursor: pointer;
    }

    header button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
    }

    svg {
      fill: currentColor;
    }

    .content {
      flex: 1;
      padding: 4px 16px 16px;
      overflow-y: auto;
      overscroll-behavior: contain;
      touch-action: pan-y;
    }

    /* The companion app draws the page under the phone's navigation bar. */
    footer {
      padding: 12px 16px calc(12px + var(--safe-area-inset-bottom, 0px));
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }

    @media (min-width: 600px) {
      .scrim {
        align-items: center;
      }

      .surface {
        max-width: 520px;
        border-radius: 16px;
      }
    }
  `;
Jt([
  p({ type: String })
], ht.prototype, "heading", 2);
Jt([
  p({ type: String })
], ht.prototype, "closeLabel", 2);
ht = Jt([
  y("ph-dialog")
], ht);
const w = x`
  :host {
    --ph-primary: var(--primary-color, #03a9f4);
    --ph-on-primary: var(--text-primary-color, #fff);
    --ph-muted: var(--secondary-text-color, #727272);
    --ph-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    --ph-good: var(--success-color, #43a047);
    /* A button's quiet ground: there, but only just. */
    --ph-ground: color-mix(in srgb, var(--primary-text-color, #212121) 10%, transparent);
    --ph-tint: color-mix(in srgb, var(--ph-primary) 20%, transparent);
  }

  * {
    box-sizing: border-box;
  }

  button {
    font-family: inherit;
    color: inherit;
    cursor: pointer;
  }

  button:disabled {
    opacity: 0.45;
    cursor: default;
  }

  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--ph-primary);
    outline-offset: 2px;
  }

  svg {
    display: block;
    flex: none;
    fill: currentColor;
  }

  .card {
    background: var(--card-background-color, #fff);
    border-radius: 12px;
    box-shadow: var(--ha-card-box-shadow, 0 2px 4px rgba(0, 0, 0, 0.08));
    overflow: hidden;
  }

  .section {
    margin: 16px 4px 8px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--ph-muted);
  }

  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 64px;
    padding: 8px 12px 8px 10px;
  }

  div.card > * + * {
    border-top: 1px solid var(--ph-divider);
  }

  .hidden-line {
    margin-top: 12px;
    padding-left: 16px;
  }

  .photo {
    width: 48px;
    height: 48px;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .photo.large {
    width: 60px;
    height: 60px;
  }

  .photo.small {
    width: 36px;
    height: 36px;
  }

  .photo img {
    max-width: 100%;
    max-height: 100%;
  }

  .grow {
    flex: 1;
    min-width: 0;
  }

  .name {
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .name.two {
    font-size: 15px;
    white-space: normal;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .muted {
    font-size: 14px;
    color: var(--ph-muted);
  }

  .one-line {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .price {
    white-space: nowrap;
  }

  .chip {
    display: inline-block;
    max-width: 100%;
    margin-top: 4px;
    padding: 2px 8px;
    border-radius: 10px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12px;
    font-weight: 500;
    color: color-mix(in srgb, var(--ph-good) 70%, var(--primary-text-color, #212121));
    background: color-mix(in srgb, var(--ph-good) 20%, transparent);
  }

  .chip.missing {
    color: color-mix(in srgb, var(--warning-color, #ffa600) 70%, var(--primary-text-color, #212121));
    background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent);
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 40px;
    padding: 0 16px;
    border: none;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    color: var(--ph-on-primary);
    background: var(--ph-primary);
  }

  .button.soft,
  .round {
    color: color-mix(in srgb, var(--ph-primary) 75%, var(--primary-text-color, #212121));
    background: var(--ph-tint);
  }

  .button.quiet {
    color: var(--primary-text-color);
    background: var(--ph-ground);
  }

  .button.danger {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
  }

  .round {
    width: 40px;
    height: 40px;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: none;
    border-radius: 50%;
  }

  .round.star {
    color: var(--ph-muted);
    background: var(--ph-ground);
  }

  .round.star.on {
    color: var(--warning-color, #ffa600);
  }

  /* 40 pixels to look at, 48 to press. */
  .round,
  .button {
    position: relative;
  }

  .round::after,
  .button::after {
    content: "";
    position: absolute;
    inset: -4px 0;
  }

  /* A product's picture and name: touched, they open its window. */
  /** A picture that opens large. */
  .zoom {
    flex: none;
    padding: 0;
    border: none;
    border-radius: 8px;
    background: none;
    cursor: zoom-in;
  }

  /** An on / off switch, inside whatever has its aria-checked. */
  .switch {
    position: relative;
    flex: none;
    width: 40px;
    height: 24px;
    border-radius: 12px;
    background: var(--ph-divider);
    transition: background 0.15s;
  }

  .switch::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--ph-muted);
    transition: transform 0.15s;
  }

  [aria-checked="true"] .switch {
    background: var(--ph-primary);
  }

  [aria-checked="true"] .switch::after {
    background: var(--ph-on-primary);
    transform: translateX(16px);
  }

  .open {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
    min-width: 0;
    min-height: 48px;
    padding: 0;
    border: none;
    border-radius: 8px;
    background: none;
    font-size: inherit;
    text-align: left;
  }

  .empty {
    padding: 40px 24px;
    text-align: center;
    color: var(--ph-muted);
  }
`, Lt = x`
  .field {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 44px;
    padding: 0 14px;
    border-radius: 22px;
    color: var(--primary-text-color);
    background: color-mix(
      in srgb,
      var(--primary-text-color, #212121) 8%,
      var(--card-background-color, #fff)
    );
  }

  .field svg {
    color: var(--ph-muted);
  }

  input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    font: inherit;
    color: inherit;
    background: none;
  }

  input:focus-visible {
    outline: none;
  }

  .field:focus-within {
    outline: 2px solid var(--ph-primary);
  }
`;
var Li = Object.defineProperty, zi = Object.getOwnPropertyDescriptor, Qt = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? zi(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Li(t, i, s), s;
};
let pt = class extends b {
  render() {
    const { format: e, localize: t } = this.ctx, i = this.item.equivalent;
    return i ? a`
      <ph-dialog .heading=${this.item.name} .closeLabel=${t("close")}>
        <div class="section">${t("in_my_list")}</div>
        ${this.renderProduct(this.item.product, this.item.quantity)}
        <div class="section">${t("cheaper")}</div>
        ${this.renderProduct(
      i.product,
      i.quantity,
      i.saving !== null && i.saving > 0 ? e.less(i.saving) : `${e.percentLess(i.percent)}/${i.product.unit}`
    )}
        <div slot="actions" class="actions">
          <button class="button soft" @click=${() => this.choose("always")}>
            ${t("each_time")}
          </button>
          <button class="button" @click=${() => this.choose("once")}>${t("once")}</button>
          <button class="button quiet wide" @click=${() => this.choose("never")}>
            ${t("never")}
          </button>
        </div>
      </ph-dialog>
    ` : c;
  }
  renderProduct(e, t, i = "") {
    const { format: o, localize: s } = this.ctx, n = [e.unit_quantity, o.unitPrice(e)].filter(Boolean);
    return a`
      <div class="row">
        ${k(e.image_url, "large")}
        <div class="grow">
          <div class="name two">${t > 1 ? `${t} × ` : ""}${e.name}</div>
          <div class="muted">${n.join(" · ")}</div>
          ${O(e, o)}
        </div>
        <div class="sum">
          <div class="name">${o.money(ze(e, t))}</div>
          ${i ? a`<div class="muted">${i}</div>` : c}
          ${e.promotion !== null && e.old_price !== null ? a`<div class="muted">
                ${s("usually", { amount: o.money(e.old_price) })}
              </div>` : c}
        </div>
      </div>
    `;
  }
  async choose(e) {
    const { api: t, close: i, run: o } = this.ctx, s = this.item.equivalent.product.id;
    await o("equivalent", () => t.choose(this.item.product_id, s, e)) && i();
  }
};
pt.styles = [
  w,
  x`
      .row {
        min-height: 84px;
        padding: 8px 0;
      }

      .sum {
        text-align: right;
        flex: none;
      }

      .actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }

      .actions .button {
        min-height: 48px;
        border-radius: 24px;
      }

      .wide {
        grid-column: 1 / -1;
      }
    `
];
Qt([
  p({ attribute: !1 })
], pt.prototype, "ctx", 2);
Qt([
  p({ attribute: !1 })
], pt.prototype, "item", 2);
pt = Qt([
  y("ph-equivalent-dialog")
], pt);
var Oi = Object.defineProperty, Ei = Object.getOwnPropertyDescriptor, zt = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Ei(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Oi(t, i, s), s;
};
let K = class extends b {
  constructor() {
    super(...arguments), this.sections = {}, this.addWord = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("form input");
      this.save(De(this.ctx.state.hiding, t.value)), t.value = "";
    }, this.close = () => {
      this.dispatchEvent(new CustomEvent("dialog-closed", { bubbles: !0, composed: !0 }));
    };
  }
  render() {
    const { localize: e, state: t } = this.ctx, { words: i } = t.hiding;
    return a`
      <ph-dialog .heading=${e("hidden_aisles")} .closeLabel=${e("close")}>
        <div class="muted intro">${e("hidden_intro")}</div>
        <div class="section">${e("hidden_words")}</div>
        <div class="card">
          ${i.length ? a`<div class="chips">
                ${i.map(
      (o) => a`<span class="word">
                    ${o}
                    <button
                      class="round"
                      aria-label=${e("word_unhide", { word: o })}
                      @click=${() => this.save({ words: i.filter((s) => s !== o) })}
                    >
                      ${$(At, 18)}
                    </button>
                  </span>`
    )}
              </div>` : c}
          <form @submit=${this.addWord}>
            <div class="field">
              <input
                maxlength="100"
                autocomplete="off"
                aria-label=${e("hidden_word_add")}
                placeholder=${e("hidden_word_add")}
              />
            </div>
            <button class="button soft">${e("add")}</button>
          </form>
        </div>
        <div class="section">${e("aisles")}</div>
        <div class="card">${t.aisles.map((o) => this.renderAisle(o))}</div>
        <div slot="actions" class="actions">
          <button class="button" @click=${this.close}>${e("close")}</button>
        </div>
      </ph-dialog>
    `;
  }
  renderAisle(e) {
    const { localize: t, state: i } = this.ctx, { aisles: o, sections: s } = i.hiding, n = o.includes(e.id), r = this.opened === e.id, l = this.sections[e.id];
    return a`
      <div class="row option">
        <button
          class="grow expand"
          aria-expanded=${r ? "true" : "false"}
          aria-label=${t("aisle_open", { name: e.name })}
          @click=${() => this.open(e.id)}
        >
          <span class="grow">${e.name}</span>
          ${$(r ? xe : Rt, 20)}
        </button>
        <button
          class="toggle"
          role="switch"
          aria-checked=${n ? "true" : "false"}
          aria-label=${e.name}
          @click=${() => this.save({
      aisles: n ? o.filter((d) => d !== e.id) : [...o, e.id]
    })}
        >
          <span class="switch"></span>
        </button>
      </div>
      ${r ? l ? l.map((d) => {
      const u = n || s.some((g) => g.id === d.id);
      return a`<button
                class="row sub"
                role="switch"
                aria-checked=${u ? "true" : "false"}
                ?disabled=${n}
                @click=${() => this.save({
        sections: u ? s.filter((g) => g.id !== d.id) : [...s, { ...d, aisle_id: e.id }]
      })}
              >
                <span class="grow">${d.name}</span>
                <span class="switch"></span>
              </button>`;
    }) : a`<div class="muted empty">${t("loading")}</div>` : c}
    `;
  }
  async open(e) {
    this.opened = this.opened === e ? void 0 : e, !(this.opened === void 0 || this.sections[e]) && await this.ctx.run(`sections ${e}`, async () => {
      this.sections = { ...this.sections, [e]: await this.ctx.api.sections(e) };
    });
  }
  save(e) {
    const { api: t, run: i, state: o } = this.ctx;
    i("hiding", () => t.setHiding({ ...o.hiding, ...e }));
  }
};
K.styles = [
  w,
  Lt,
  x`
      .intro {
        margin: 4px 4px 0;
        font-size: 14px;
      }

      .option {
        min-height: 52px;
        gap: 4px;
        padding: 0 4px 0 14px;
        font-size: 15px;
      }

      .expand,
      .toggle,
      button.sub {
        border: none;
        font: inherit;
        color: inherit;
        background: none;
      }

      .expand {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 48px;
        padding: 0;
        text-align: left;
      }

      .expand svg {
        color: var(--ph-muted);
      }

      .toggle {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 56px;
        min-height: 48px;
        padding: 0;
      }

      button.sub {
        width: 100%;
        min-height: 48px;
        padding: 0 12px 0 30px;
        font-size: 14px;
        text-align: left;
      }

      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 12px 12px 0;
      }

      .word {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        min-height: 36px;
        padding: 0 4px 0 14px;
        border-radius: 18px;
        font-size: 14px;
        background: var(--ph-ground);
      }

      .word .round {
        width: 32px;
        height: 32px;
        color: var(--ph-muted);
        background: none;
      }

      form {
        display: flex;
        gap: 8px;
        padding: 12px;
      }

      .empty {
        padding: 12px 30px;
      }

      .actions {
        display: flex;
        justify-content: flex-end;
      }

      .actions .button {
        min-height: 48px;
        border-radius: 24px;
      }
    `
];
zt([
  p({ attribute: !1 })
], K.prototype, "ctx", 2);
zt([
  m()
], K.prototype, "opened", 2);
zt([
  m()
], K.prototype, "sections", 2);
K = zt([
  y("ph-hidden-dialog")
], K);
var Mi = Object.defineProperty, Di = Object.getOwnPropertyDescriptor, Q = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Di(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Mi(t, i, s), s;
};
let E = class extends b {
  constructor() {
    super(...arguments), this.fallback = null, this.images = [], this.index = 0, this.startX = null, this.swiped = !1, this.onClick = (e) => {
      this.swiped ? this.swiped = !1 : e.target instanceof HTMLImageElement || this.close(e);
    }, this.onDown = (e) => {
      this.startX = e.clientX;
    }, this.onUp = (e) => {
      const t = this.startX === null ? 0 : e.clientX - this.startX;
      this.startX = null, this.swiped = Math.abs(t) > 40, this.swiped && this.step(null, t < 0 ? 1 : -1);
    }, this.onKey = (e) => {
      e.key === "Escape" ? (e.stopPropagation(), this.close(e)) : (e.key === "ArrowLeft" || e.key === "ArrowRight") && this.step(null, e.key === "ArrowLeft" ? -1 : 1);
    }, this.close = (e) => {
      e.stopPropagation(), this.dispatchEvent(new CustomEvent("viewer-closed"));
    };
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("keydown", this.onKey, !0);
  }
  disconnectedCallback() {
    window.removeEventListener("keydown", this.onKey, !0), super.disconnectedCallback();
  }
  firstUpdated(e) {
    this.renderRoot.querySelector(".close")?.focus(), this.ctx.api.sheet(this.productId).then((t) => {
      this.images = t.images;
    }).catch(() => {
    });
  }
  render() {
    const { localize: e } = this.ctx, t = this.images.length ? this.images : this.fallback ? [this.fallback] : [], i = t.length > 1;
    return a`
      <div
        class="viewer"
        role="dialog"
        aria-modal="true"
        aria-label=${e("photos")}
        @click=${this.onClick}
        @pointerdown=${this.onDown}
        @pointerup=${this.onUp}
      >
        ${t.length ? a`<img src=${t[this.index % t.length]} alt="" />` : c}
        <button class="round close" aria-label=${e("close")} @click=${this.close}>
          ${$(At, 24)}
        </button>
        ${i ? a`<button
                class="round previous"
                aria-label=${e("photo_previous")}
                @click=${(o) => this.step(o, -1)}
              >
                ${$(Ue, 28)}
              </button>
              <button
                class="round next"
                aria-label=${e("photo_next")}
                @click=${(o) => this.step(o, 1)}
              >
                ${$(Rt, 28)}
              </button>
              <div class="count">${this.index % t.length + 1} / ${t.length}</div>` : c}
      </div>
    `;
  }
  count() {
    return this.images.length || (this.fallback ? 1 : 0);
  }
  step(e, t) {
    e?.stopPropagation();
    const i = this.count();
    i > 1 && (this.index = (this.index + t + i) % i);
  }
};
E.styles = [
  w,
  x`
      .viewer {
        position: fixed;
        inset: 0;
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #000;
        touch-action: pan-y;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        user-select: none;
      }

      .round {
        position: absolute;
        width: 48px;
        height: 48px;
        color: #fff;
        background: rgba(255, 255, 255, 0.14);
      }

      .close {
        top: calc(12px + var(--safe-area-inset-top, 0px));
        right: 12px;
      }

      .previous,
      .next {
        top: 50%;
        transform: translateY(-50%);
      }

      .previous {
        left: 12px;
      }

      .next {
        right: 12px;
      }

      .count {
        position: absolute;
        bottom: calc(16px + var(--safe-area-inset-bottom, 0px));
        padding: 4px 12px;
        border-radius: 12px;
        font-size: 14px;
        color: #fff;
        background: rgba(255, 255, 255, 0.14);
      }
    `
];
Q([
  p({ attribute: !1 })
], E.prototype, "ctx", 2);
Q([
  p({ attribute: !1 })
], E.prototype, "productId", 2);
Q([
  p({ attribute: !1 })
], E.prototype, "fallback", 2);
Q([
  m()
], E.prototype, "images", 2);
Q([
  m()
], E.prototype, "index", 2);
E = Q([
  y("ph-photo-viewer")
], E);
function ji(e) {
  const t = e.split("**");
  return t.length % 2 === 0 && (t.push(`**${t.pop()}`), t.splice(-2, 2, t.slice(-2).join(""))), t.map((i, o) => ({ text: i, bold: o % 2 === 1 })).filter((i) => i.text !== "");
}
function Ti(e) {
  return {
    id: e.id,
    name: e.name,
    price: e.price,
    price_ranges: [],
    old_price: null,
    promotion: null,
    unit_quantity: e.unit_quantity,
    unit_price: null,
    unit: null,
    available: null,
    new: !1,
    not_vegetarian: null,
    place: null,
    image_url: e.image_url
  };
}
var Hi = Object.defineProperty, qi = Object.getOwnPropertyDescriptor, te = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? qi(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Hi(t, i, s), s;
};
let ut = class extends b {
  constructor() {
    super(...arguments), this.addToCart = async () => {
      const { api: e, localize: t, notify: i, run: o } = this.ctx, { id: s, name: n } = this.product;
      await o(s, () => e.changeCart(s, 1)) && i(t("added_to_cart", { name: n }));
    };
  }
  render() {
    const { busy: e, format: t, localize: i, state: o } = this.ctx, s = this.product, n = o.items.some((r) => r.product_id === s.id);
    return a`
      <div class="row">
        <button
          class="open"
          aria-label=${i("open_sheet", { name: s.name })}
          @click=${() => this.ctx.open({ kind: "product", product: s })}
        >
          ${k(s.image_url, "large")}
          <div class="grow">
            <div class="name two">${s.name}</div>
            ${U(s, t)} ${O(s, t)}
            ${Te(s, i)} ${N(s, i)}
            ${I(s, this.ctx)} ${Gt(s, this.ctx)}
          </div>
        </button>
        <button
          class="round star ${n ? "on" : ""}"
          aria-pressed=${n ? "true" : "false"}
          aria-label="${i(n ? "remove_from_list" : "add_to_list")} : ${s.name}"
          ?disabled=${e.has(s.id)}
          @click=${() => this.toggle(n)}
        >
          ${$(we, 20)}
        </button>
        <button
          class="round"
          aria-label="${i("add_to_cart")} : ${s.name}"
          ?disabled=${e.has(s.id) || s.available === !1}
          @click=${this.addToCart}
        >
          ${$(Nt, 22)}
        </button>
      </div>
    `;
  }
  async toggle(e) {
    const { api: t, localize: i, notify: o, run: s } = this.ctx, { id: n, name: r } = this.product;
    await s(n, () => e ? t.remove(n) : t.add(n)) && !e && o(i("added_to_list", { name: r }));
  }
};
ut.styles = [
  w,
  x`
      :host {
        display: block;
      }

      .row,
      .open {
        min-height: 80px;
        gap: 10px;
      }
    `
];
te([
  p({ attribute: !1 })
], ut.prototype, "ctx", 2);
te([
  p({ attribute: !1 })
], ut.prototype, "product", 2);
ut = te([
  y("ph-product-row")
], ut);
var Ri = Object.defineProperty, Ui = Object.getOwnPropertyDescriptor, ft = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Ui(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Ri(t, i, s), s;
};
function ge(e) {
  return ji(e).map((t) => t.bold ? a`<b>${t.text}</b>` : t.text);
}
let V = class extends b {
  constructor() {
    super(...arguments), this.unfolded = /* @__PURE__ */ new Set();
  }
  willUpdate(e) {
    e.has("productId") && this.productId !== this.asked && (this.asked = this.productId, this.sheet = void 0, this.unfolded = /* @__PURE__ */ new Set(), this.read(this.productId));
  }
  async read(e) {
    let t = null;
    try {
      t = await this.ctx.api.sheet(e);
    } catch {
    }
    e === this.asked && (this.sheet = t);
  }
  render() {
    const { localize: e } = this.ctx, t = this.sheet;
    return t === void 0 ? a`<div class="muted note">${e("sheet_loading")}</div>` : t === null ? a`<div class="muted note">${e("sheet_unavailable")}</div>` : a`
      ${t.highlights.length ? a`<ul class="points">
              ${t.highlights.map((i) => a`<li>${ge(i)}</li>`)}
            </ul>` : c}
      ${this.renderAllergens(t)} ${this.renderFolds(t)} ${this.renderAlternatives(t)}
    `;
  }
  renderAllergens({ contains: e, may_contain: t }) {
    const { localize: i } = this.ctx;
    return !e.length && !t.length ? c : a`
      <div class="section">${i("allergens")}</div>
      ${e.length ? a`<div class="text">${i("contains", { list: e.join(", ") })}</div>` : c}
      ${t.length ? a`<div class="text muted">
              ${i("may_contain", { list: t.join(", ") })}
            </div>` : c}
    `;
  }
  renderFolds(e) {
    const { localize: t } = this.ctx, i = [...e.sections];
    return e.description && i.push({
      title: t("description"),
      paragraphs: [e.description],
      rows: []
    }), i.length ? a`
      <div class="section">${t("more_information")}</div>
      <div class="card">${i.map((o) => this.renderFold(o))}</div>
    ` : c;
  }
  renderFold(e) {
    const t = this.unfolded.has(e.title);
    return a`
      <button
        class="fold"
        aria-expanded=${t ? "true" : "false"}
        @click=${() => this.toggle(e.title)}
      >
        <span class="grow">${e.title}</span>${$(xe, 22)}
      </button>
      ${t ? a`<div class="folded">
              ${e.paragraphs.map((i) => a`<div class="text">${ge(i)}</div>`)}
              ${e.rows.length ? a`<table>
                      ${e.rows.map(
      (i) => a`<tr class=${i.part ? "part" : ""}>
                            <td>${i.name}</td>
                            <td>${i.value}</td>
                          </tr>`
    )}
                    </table>` : c}
            </div>` : c}
    `;
  }
  renderAlternatives(e) {
    const { ctx: t } = this, i = e.alternatives.filter(
      (o) => Kt(o, t.state) === null && Xt(o, t.state) === null
    );
    return i.length ? a`
      <div class="section">${t.localize("alternatives")}</div>
      <div class="card">
        ${i.map((o) => a`<ph-product-row .ctx=${t} .product=${o}></ph-product-row>`)}
      </div>
    ` : c;
  }
  toggle(e) {
    const t = new Set(this.unfolded);
    t.delete(e) || t.add(e), this.unfolded = t;
  }
};
V.styles = [
  w,
  x`
      :host {
        display: block;
      }

      .points {
        margin: 12px 0 0;
        padding-left: 20px;
        font-size: 14px;
        line-height: 1.5;
      }

      .points li {
        margin: 2px 0;
      }

      .text {
        margin: 0 4px;
        font-size: 14px;
        line-height: 1.45;
      }

      /* Picnic's line breaks: "Pays d'origine", then the country. */
      .folded .text {
        white-space: pre-line;
      }

      .text + .text {
        margin-top: 6px;
      }

      .note {
        margin: 12px 4px 0;
      }

      .fold {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: 48px;
        padding: 0 12px 0 14px;
        border: none;
        font: inherit;
        font-size: 15px;
        text-align: left;
        color: inherit;
        background: none;
      }

      .fold svg {
        color: var(--ph-muted);
        transition: transform 0.2s;
      }

      .fold[aria-expanded="true"] svg {
        transform: rotate(180deg);
      }

      div.card > .folded {
        border-top: none;
        padding: 0 10px 12px;
      }

      table {
        width: 100%;
        margin-top: 6px;
        border-collapse: collapse;
        font-size: 14px;
      }

      td {
        padding: 5px 4px;
        border-top: 1px solid var(--ph-divider);
      }

      td:last-child {
        text-align: right;
        white-space: nowrap;
      }

      tr.part td:first-child {
        padding-left: 16px;
        color: var(--ph-muted);
      }
    `
];
ft([
  p({ attribute: !1 })
], V.prototype, "ctx", 2);
ft([
  p({ attribute: !1 })
], V.prototype, "productId", 2);
ft([
  m()
], V.prototype, "sheet", 2);
ft([
  m()
], V.prototype, "unfolded", 2);
V = ft([
  y("ph-product-sheet")
], V);
var Ni = Object.defineProperty, Ii = Object.getOwnPropertyDescriptor, gt = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Ii(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Ni(t, i, s), s;
};
let B = class extends b {
  constructor() {
    super(...arguments), this.renaming = !1, this.zoomed = !1, this.toggleRename = async () => {
      this.renaming = !this.renaming, await this.updateComplete, this.renderRoot.querySelector("#name")?.focus();
    }, this.save = async (e) => {
      e.preventDefault(), await this.rename() && this.ctx.close();
    }, this.addSubstitute = async () => {
      await this.rename() && this.ctx.open({ kind: "substitute", id: this.item.product_id, take: !1 });
    }, this.takeOff = async () => {
      const { api: e, close: t, run: i } = this.ctx;
      await i("item", () => e.remove(this.item.product_id)) && t();
    }, this.undo = async () => {
      const { api: e, close: t, run: i } = this.ctx;
      await i("item", () => e.undo(this.item.product_id)) && t();
    };
  }
  /** When it last came: the date, and how long ago. */
  renderLastPurchase() {
    const { format: e, localize: t } = this.ctx, i = this.item.last_purchase;
    if (i === null)
      return c;
    const o = Math.max(0, e.daysSince(i));
    return a`<div class="muted last">
      ${o === 0 ? t("last_purchase_today") : rt(t, e.language, "last_purchase", o, {
      date: e.shortDate(i)
    })}
    </div>`;
  }
  render() {
    const { format: e, localize: t } = this.ctx, { product: i } = z(this.item);
    return a`
      <ph-dialog .heading=${this.item.name} .closeLabel=${t("close")}>
        <div class="row">
          <button
            class="zoom"
            aria-label=${t("photo_open")}
            @click=${() => this.zoomed = !0}
          >
            ${k(i.image_url, "large")}
          </button>
          <div class="grow">
            <div class="name two">${i.name}</div>
            ${U(i, e)}
            <div class="muted">${e.unitPrice(i)}</div>
            ${O(i, e)} ${N(i, t)}
            ${I(i, this.ctx)}
          </div>
          <button
            class="round"
            aria-label=${t("rename")}
            aria-expanded=${this.renaming ? "true" : "false"}
            @click=${this.toggleRename}
          >
            ${$(ye, 22)}
          </button>
        </div>
        ${this.renaming ? a`<form id="form" @submit=${this.save}>
              <label for="name">${t("item_name")}</label>
              <input id="name" maxlength="100" autocomplete="off" .value=${this.item.name} />
            </form>` : c}
        ${this.renderLastPurchase()}
        ${this.item.swap ? a`<div class="muted">
                ${t("instead_of", { name: this.item.product.name })}
              </div>
              <button class="button soft back" @click=${this.undo}>${t("take_back")}</button>` : c}
        <ph-product-sheet .ctx=${this.ctx} .productId=${i.id}></ph-product-sheet>
        <div class="section">${t("substitutes")}</div>
        ${this.item.substitutes.map(
      (o, s) => this.renderSubstitute(o, s + 1)
    )}
        <button class="button soft back" @click=${this.addSubstitute}>
          ${$(Nt, 20)}${t("substitute_add")}
        </button>
        <div slot="actions" class="actions">
          <button class="button danger" @click=${this.takeOff}>${t("item_remove")}</button>
          <button class="button" @click=${this.save}>${t("save")}</button>
        </div>
      </ph-dialog>
      ${this.zoomed ? a`<ph-photo-viewer
            .ctx=${this.ctx}
            .productId=${i.id}
            .fallback=${i.image_url}
            @viewer-closed=${() => this.zoomed = !1}
          ></ph-photo-viewer>` : c}
    `;
  }
  renderSubstitute(e, t) {
    const { api: i, busy: o, format: s, localize: n, run: r } = this.ctx;
    return a`
      <div class="row substitute">
        <span class="rank">${t}</span>
        ${k(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${U(e, s)} ${N(e, n)}
          ${I(e, this.ctx)}
        </div>
        <button
          class="round star"
          aria-label="${n("substitute_remove")} : ${e.name}"
          ?disabled=${o.has("substitute")}
          @click=${() => r("substitute", () => i.removeSubstitute(this.item.product_id, e.id))}
        >
          ${$(At, 20)}
        </button>
      </div>
    `;
  }
  /** Keep the name typed, if it changed; answer whether the dialog can be left. */
  async rename() {
    const { api: e, run: t } = this.ctx, i = this.renderRoot.querySelector("#name")?.value.trim();
    return !i || i === this.item.name || t("item", () => e.update(this.item.product_id, { name: i }));
  }
};
B.styles = [
  w,
  x`
      .row {
        min-height: 84px;
        padding: 8px 0;
      }

      .row .round {
        align-self: flex-start;
        margin-top: 4px;
      }

      label {
        display: block;
        margin: 8px 0 6px;
        font-size: 14px;
        color: var(--ph-muted);
      }

      input {
        width: 100%;
        height: 48px;
        padding: 0 14px;
        border: 1px solid var(--ph-divider);
        border-radius: 12px;
        font: inherit;
        color: inherit;
        background: none;
      }

      .section {
        margin: 20px 0 4px;
      }

      .substitute {
        min-height: 64px;
        border-top: 1px solid var(--ph-divider);
      }

      .rank {
        width: 16px;
        flex: none;
        font-weight: 500;
        text-align: center;
      }

      .back {
        gap: 8px;
        width: 100%;
        min-height: 48px;
        margin-top: 12px;
        border-radius: 24px;
      }

      .last {
        margin-top: 12px;
      }

      .actions {
        display: flex;
        justify-content: space-between;
        gap: 8px;
      }

      .actions .button {
        min-height: 48px;
        border-radius: 24px;
      }
    `
];
gt([
  p({ attribute: !1 })
], B.prototype, "ctx", 2);
gt([
  p({ attribute: !1 })
], B.prototype, "item", 2);
gt([
  m()
], B.prototype, "renaming", 2);
gt([
  m()
], B.prototype, "zoomed", 2);
B = gt([
  y("ph-item-dialog")
], B);
var Vi = Object.defineProperty, Bi = Object.getOwnPropertyDescriptor, tt = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Bi(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Vi(t, i, s), s;
};
let M = class extends b {
  constructor() {
    super(...arguments), this.hiding = !1, this.zoomed = !1, this.toggleHiding = async () => {
      if (this.hiding = !this.hiding, !this.hiding || this.place !== void 0)
        return;
      const { api: e, run: t, state: i } = this.ctx, { id: o } = this.product;
      await t(`place ${o}`, async () => {
        const n = (await e.sheet(o)).place, r = n && i.aisles.find((d) => d.id === n.aisle_id);
        if (!n || !r) {
          this.place = null;
          return;
        }
        const l = await e.sections(r.id);
        this.place = { aisle: r, section: l.find((d) => d.id === n.section_id) };
      }) || (this.place = null);
    }, this.addWord = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("#word");
      this.save(De(this.ctx.state.hiding, t.value));
    }, this.addToCart = async () => {
      const { api: e, localize: t, notify: i, run: o } = this.ctx, { id: s, name: n } = this.product;
      await o(s, () => e.changeCart(s, 1)) && i(t("added_to_cart", { name: n }));
    };
  }
  willUpdate(e) {
    e.get("product") && (this.hiding = !1, this.place = void 0, this.zoomed = !1);
  }
  /** An alternative opened from the sheet starts at its top. */
  updated(e) {
    e.get("product") && this.renderRoot.querySelector("ph-dialog")?.shadowRoot?.querySelector(".content")?.scrollTo(0, 0);
  }
  render() {
    const { busy: e, format: t, localize: i, state: o } = this.ctx, s = this.product, n = o.items.some((r) => r.product_id === s.id);
    return a`
      <ph-dialog .heading=${i("sheet")} .closeLabel=${i("close")}>
        <div class="row">
          <button
            class="zoom"
            aria-label=${i("photo_open")}
            @click=${() => this.zoomed = !0}
          >
            ${k(s.image_url, "large")}
          </button>
          <div class="grow">
            <div class="name two">${s.name}</div>
            ${U(s, t)}
            <div class="muted">${t.unitPrice(s)}</div>
            ${O(s, t)} ${Te(s, i)}
            ${N(s, i)} ${I(s, this.ctx)}
            ${Gt(s, this.ctx)}
          </div>
          <button
            class="round"
            aria-label=${i("hide_menu")}
            aria-expanded=${this.hiding ? "true" : "false"}
            @click=${this.toggleHiding}
          >
            ${$(ye, 22)}
          </button>
        </div>
        ${this.hiding ? this.renderHiding() : c}
        <ph-product-sheet .ctx=${this.ctx} .productId=${s.id}></ph-product-sheet>
        <div slot="actions" class="actions">
          <button
            class="button soft"
            aria-pressed=${n ? "true" : "false"}
            ?disabled=${e.has(s.id)}
            @click=${() => this.toggle(n)}
          >
            ${$(n ? we : Ie, 20)}${i(n ? "kept" : "keep")}
          </button>
          <button
            class="button"
            ?disabled=${e.has(s.id) || s.available === !1}
            @click=${this.addToCart}
          >
            ${i("add_to_cart")}
          </button>
        </div>
      </ph-dialog>
      ${this.zoomed ? a`<ph-photo-viewer
            .ctx=${this.ctx}
            .productId=${s.id}
            .fallback=${s.image_url}
            @viewer-closed=${() => this.zoomed = !1}
          ></ph-photo-viewer>` : c}
    `;
  }
  renderHiding() {
    const { localize: e, state: t } = this.ctx, { aisles: i, sections: o } = t.hiding, s = this.place, n = !!s && i.includes(s.aisle.id), r = s?.section, l = !!r && o.some((d) => d.id === r.id);
    return a`
      <div class="section">${e("hide")}</div>
      <div class="card">
        ${s === void 0 ? a`<div class="muted empty">${e("loading")}</div>` : s === null ? c : a`${r ? a`<button
                      class="row option"
                      role="switch"
                      aria-checked=${n || l ? "true" : "false"}
                      ?disabled=${n}
                      @click=${() => this.save({
      sections: l ? o.filter((d) => d.id !== r.id) : [...o, { ...r, aisle_id: s.aisle.id }]
    })}
                    >
                      <span class="grow">${e("hide_section", { name: r.name })}</span>
                      <span class="switch"></span>
                    </button>` : c}
                <button
                  class="row option"
                  role="switch"
                  aria-checked=${n ? "true" : "false"}
                  @click=${() => this.save({
      aisles: n ? i.filter((d) => d !== s.aisle.id) : [...i, s.aisle.id]
    })}
                >
                  <span class="grow">${e("hide_aisle", { name: s.aisle.name })}</span>
                  <span class="switch"></span>
                </button>`}
        <form @submit=${this.addWord}>
          <label for="word">${e("hide_word")}</label>
          <div class="word">
            <div class="field">
              <input
                id="word"
                maxlength="100"
                autocomplete="off"
                .value=${bi(this.product.name)}
              />
            </div>
            <button class="button soft">${e("hide")}</button>
          </div>
        </form>
      </div>
    `;
  }
  save(e) {
    const { api: t, run: i, state: o } = this.ctx;
    i("hiding", () => t.setHiding({ ...o.hiding, ...e }));
  }
  async toggle(e) {
    const { api: t, localize: i, notify: o, run: s } = this.ctx, { id: n, name: r } = this.product;
    await s(n, () => e ? t.remove(n) : t.add(n)) && !e && o(i("added_to_list", { name: r }));
  }
};
M.styles = [
  w,
  Lt,
  x`
      .row {
        min-height: 84px;
        padding: 8px 0;
      }

      .row .round {
        align-self: flex-start;
        margin-top: 4px;
      }

      button.option {
        width: 100%;
        min-height: 52px;
        padding: 0 12px 0 14px;
        border: none;
        font: inherit;
        color: inherit;
        text-align: left;
        background: none;
      }

      .muted.empty {
        padding: 12px 14px;
      }

      form {
        padding: 10px 12px 12px 14px;
      }

      label {
        display: block;
        margin-bottom: 8px;
        font-size: 14px;
        color: var(--ph-muted);
      }

      .word {
        display: flex;
        gap: 8px;
      }

      .actions {
        display: flex;
        justify-content: space-between;
        gap: 8px;
      }

      .actions .button {
        gap: 8px;
        min-height: 48px;
        border-radius: 24px;
      }
    `
];
tt([
  p({ attribute: !1 })
], M.prototype, "ctx", 2);
tt([
  p({ attribute: !1 })
], M.prototype, "product", 2);
tt([
  m()
], M.prototype, "hiding", 2);
tt([
  m()
], M.prototype, "place", 2);
tt([
  m()
], M.prototype, "zoomed", 2);
M = tt([
  y("ph-product-dialog")
], M);
var Fi = Object.defineProperty, Zi = Object.getOwnPropertyDescriptor, ee = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Zi(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Fi(t, i, s), s;
};
let mt = class extends b {
  render() {
    const { format: e, localize: t, state: i } = this.ctx, o = je(i), s = xt(i), n = wi(i.cart?.slots ?? [], e), r = n.find((l) => l.key === this.day) ?? n.find((l) => l.slots.some((d) => d.id === s?.id)) ?? n[0];
    return a`
      <ph-dialog .heading=${t("slot_title")} .closeLabel=${t("close")}>
        ${r ? a`
              <div class="days">
                ${n.map(
      (l) => a`<button
                    class="day"
                    aria-pressed=${l === r ? "true" : "false"}
                    @click=${() => this.day = l.key}
                  >
                    ${e.weekday(l.slots[0].start)}<b
                      >${e.dayNumber(l.slots[0].start)}</b
                    >
                  </button>`
    )}
              </div>
              ${r.slots[0].cut_off ? a`<div class="muted">
                    ${t("order_before", {
      when: e.weekdayAndTime(r.slots[0].cut_off)
    })}
                  </div>` : c}
              <div class="slots" role="radiogroup" aria-label=${t("slot_title")}>
                ${r.slots.map((l) => this.renderSlot(l, l.id === o?.id))}
              </div>
            ` : a`<div class="empty">${t("slot_none")}</div>`}
        <div slot="actions" class="muted">${t("slot_app")}</div>
      </ph-dialog>
    `;
  }
  async firstUpdated() {
    await this.renderRoot.querySelector("ph-dialog")?.updateComplete, this.renderRoot.querySelector('.day[aria-pressed="true"]')?.scrollIntoView({ inline: "center", block: "nearest" });
  }
  renderSlot(e, t) {
    const { busy: i, format: o, localize: s } = this.ctx;
    return a`
      <button
        class="slot"
        role="radio"
        aria-checked=${t ? "true" : "false"}
        ?disabled=${!e.available || i.has("slot")}
        @click=${() => this.choose(e, t)}
      >
        <span class="radio"></span>
        <span class="grow">${o.window(e)}</span>
        <span class="muted">${e.available ? o.duration(e) : s("slot_full")}</span>
      </button>
    `;
  }
  async choose(e, t) {
    const { api: i, close: o, run: s } = this.ctx;
    (t || await s("slot", () => i.chooseSlot(e.id))) && o();
  }
};
mt.styles = [
  w,
  x`
      .days {
        display: flex;
        gap: 8px;
        margin: 0 -16px;
        padding: 12px 16px;
        overflow-x: auto;
        touch-action: pan-x;
        scrollbar-width: none;
      }

      .day {
        flex: 1 0 52px;
        padding: 9px 0;
        border: none;
        border-radius: 14px;
        font-size: 13px;
        color: var(--ph-muted);
        background: var(--ph-ground);
      }

      .day b {
        display: block;
        font-size: 19px;
        font-weight: 500;
        color: var(--primary-text-color);
      }

      .day[aria-pressed="true"],
      .day[aria-pressed="true"] b {
        color: var(--ph-on-primary);
      }

      .day[aria-pressed="true"] {
        background: var(--ph-primary);
      }

      .slots {
        margin-top: 8px;
      }

      .slot {
        width: 100%;
        min-height: 60px;
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 0;
        border: none;
        border-top: 1px solid var(--ph-divider);
        background: none;
        font-size: inherit;
        text-align: left;
      }

      .radio {
        width: 22px;
        height: 22px;
        flex: none;
        padding: 3px;
        border: 2px solid var(--ph-muted);
        border-radius: 50%;
        background-clip: content-box;
      }

      [aria-checked="true"] .radio {
        border-color: var(--ph-primary);
        background-color: var(--ph-primary);
      }
    `
];
ee([
  p({ attribute: !1 })
], mt.prototype, "ctx", 2);
ee([
  m()
], mt.prototype, "day", 2);
mt = ee([
  y("ph-slot-dialog")
], mt);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Wi = { CHILD: 2 }, Ki = (e) => (...t) => ({ _$litDirective$: e, values: t });
let Xi = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, i, o) {
    this._$Ct = t, this._$AM = i, this._$Ci = o;
  }
  _$AS(t, i) {
    return this.update(t, i);
  }
  update(t, i) {
    return this.render(...i);
  }
};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { I: Yi } = ci, ve = (e) => e, $e = () => document.createComment(""), ot = (e, t, i) => {
  const o = e._$AA.parentNode, s = t === void 0 ? e._$AB : t._$AA;
  if (i === void 0) {
    const n = o.insertBefore($e(), s), r = o.insertBefore($e(), s);
    i = new Yi(n, r, e, e.options);
  } else {
    const n = i._$AB.nextSibling, r = i._$AM, l = r !== e;
    if (l) {
      let d;
      i._$AQ?.(e), i._$AM = e, i._$AP !== void 0 && (d = e._$AU) !== r._$AU && i._$AP(d);
    }
    if (n !== s || l) {
      let d = i._$AA;
      for (; d !== n; ) {
        const u = ve(d).nextSibling;
        ve(o).insertBefore(d, s), d = u;
      }
    }
  }
  return i;
}, T = (e, t, i = e) => (e._$AI(t, i), e), Gi = {}, Ji = (e, t = Gi) => e._$AH = t, Qi = (e) => e._$AH, Ht = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const be = (e, t, i) => {
  const o = /* @__PURE__ */ new Map();
  for (let s = t; s <= i; s++) o.set(e[s], s);
  return o;
}, et = Ki(class extends Xi {
  constructor(e) {
    if (super(e), e.type !== Wi.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e, t, i) {
    let o;
    i === void 0 ? i = t : t !== void 0 && (o = t);
    const s = [], n = [];
    let r = 0;
    for (const l of e) s[r] = o ? o(l, r) : r, n[r] = i(l, r), r++;
    return { values: n, keys: s };
  }
  render(e, t, i) {
    return this.dt(e, t, i).values;
  }
  update(e, [t, i, o]) {
    const s = Qi(e), { values: n, keys: r } = this.dt(t, i, o);
    if (!Array.isArray(s)) return this.ut = r, n;
    const l = this.ut ??= [], d = [];
    let u, g, h = 0, v = s.length - 1, f = 0, _ = n.length - 1;
    for (; h <= v && f <= _; ) if (s[h] === null) h++;
    else if (s[v] === null) v--;
    else if (l[h] === r[f]) d[f] = T(s[h], n[f]), h++, f++;
    else if (l[v] === r[_]) d[_] = T(s[v], n[_]), v--, _--;
    else if (l[h] === r[_]) d[_] = T(s[h], n[_]), ot(e, d[_ + 1], s[h]), h++, _--;
    else if (l[v] === r[f]) d[f] = T(s[v], n[f]), ot(e, s[h], s[v]), v--, f++;
    else if (u === void 0 && (u = be(r, f, _), g = be(l, h, v)), u.has(l[h])) if (u.has(l[v])) {
      const S = g.get(r[f]), Dt = S !== void 0 ? s[S] : null;
      if (Dt === null) {
        const ie = ot(e, s[h]);
        T(ie, n[f]), d[f] = ie;
      } else d[f] = T(Dt, n[f]), ot(e, s[h], Dt), s[S] = null;
      f++;
    } else Ht(s[v]), v--;
    else Ht(s[h]), h++;
    for (; f <= _; ) {
      const S = ot(e, d[_ + 1]);
      T(S, n[f]), d[f++] = S;
    }
    for (; h <= v; ) {
      const S = s[h++];
      S !== null && Ht(S);
    }
    return this.ut = r, Ji(e, d), R;
  }
});
var ts = Object.defineProperty, es = Object.getOwnPropertyDescriptor, F = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? es(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && ts(t, i, s), s;
};
let C = class extends b {
  constructor() {
    super(...arguments), this.take = !1, this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.renderProduct = (e) => {
      const { busy: t, format: i, localize: o } = this.ctx;
      return a`
      <div class="row">
        ${k(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${U(e, i)} ${O(e, i)}
          ${N(e, o)} ${I(e, this.ctx)}
          ${Gt(e, this.ctx)}
        </div>
        <button
          class="round"
          aria-label="${o("substitute_add")} : ${e.name}"
          ?disabled=${t.has("substitute") || this.take && e.available === !1}
          @click=${() => this.choose(e)}
        >
          ${$(Nt, 22)}
        </button>
      </div>
    `;
    }, this.submit = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("input"), i = t.value.trim();
      if (!this.ctx.busy.has("substitutes")) {
        if (t.blur(), !i) {
          this.found = void 0, this.showAll = !1;
          return;
        }
        this.ctx.run("substitutes", async () => {
          this.found = await this.ctx.api.search(i), this.showAll = !1;
        });
      }
    };
  }
  firstUpdated() {
    this.ctx.run("candidates", async () => {
      this.family = await this.ctx.api.candidates(this.item.product_id);
    });
  }
  render() {
    const { localize: e } = this.ctx;
    return a`
      <ph-dialog
        .heading=${e("substitute_for", { name: this.item.name })}
        .closeLabel=${e("close")}
      >
        <form role="search" @submit=${this.submit}>
          <div class="field">
            ${$(Ut, 20)}
            <input
              type="search"
              name="term"
              enterkeyhint="search"
              autocomplete="off"
              maxlength="100"
              placeholder=${e("substitute_search")}
              aria-label=${e("search")}
            />
          </div>
        </form>
        ${this.renderProducts()}
      </ph-dialog>
    `;
  }
  renderProducts() {
    const { busy: e, localize: t } = this.ctx, i = this.found ?? this.family;
    if (e.has("substitutes") || e.has("candidates"))
      return a`<div class="empty">${t("loading")}</div>`;
    const o = /* @__PURE__ */ new Set([
      this.item.product_id,
      ...this.item.substitutes.map((l) => l.id)
    ]), s = (i ?? []).filter((l) => !o.has(l.id)), n = ct(s, this.ctx.state), { shown: r } = n;
    return s.length === 0 ? a`<div class="empty">
        ${t(this.found ? "search_nothing" : "substitute_none")}
      </div>` : a`
      ${this.found || !r.length ? c : a`<div class="section">${t("same_family")}</div>`}
      ${et(
      r,
      (l) => l.id,
      (l) => this.renderProduct(l)
    )}
      ${St(n, this.showAll, this.ctx, this.toggle)}
      ${Ct(n, this.showAll, this.ctx, this.renderProduct)}
    `;
  }
  async choose(e) {
    const { api: t, close: i, open: o, run: s } = this.ctx, n = this.item.product_id;
    await s("substitute", async () => {
      await t.addSubstitute(n, e.id), this.take && await t.takeSubstitute(n, e.id);
    }) && (this.take ? i() : o({ kind: "item", id: n }));
  }
};
C.styles = [
  w,
  Lt,
  x`
      form {
        display: flex;
        padding: 12px 0 0;
      }

      .section {
        margin-left: 0;
      }

      .row:not(.hidden-line) {
        min-height: 76px;
        padding: 8px 0;
        border-top: 1px solid var(--ph-divider);
      }
    `
];
F([
  p({ attribute: !1 })
], C.prototype, "ctx", 2);
F([
  p({ attribute: !1 })
], C.prototype, "item", 2);
F([
  p({ type: Boolean })
], C.prototype, "take", 2);
F([
  m()
], C.prototype, "family", 2);
F([
  m()
], C.prototype, "found", 2);
F([
  m()
], C.prototype, "showAll", 2);
C = F([
  y("ph-substitute-dialog")
], C);
class is {
  constructor(t) {
    this.hass = t, this.refresh = () => this.send("refresh"), this.setVegetarian = (i) => this.send("vegetarian", { vegetarian: i }), this.setHiding = (i) => this.send("hiding", { ...i }), this.sections = (i) => this.send("sections", { aisle_id: i }), this.readCart = () => this.send("cart"), this.fillCart = () => this.send("cart/fill"), this.promotions = () => this.send("promotions"), this.newProducts = () => this.send("new"), this.search = (i) => this.send("search", { term: i }), this.sheet = (i) => this.send("product", { product_id: i }), this.add = (i) => this.send("list/add", { product_id: i }), this.remove = (i) => this.send("list/remove", { product_id: i }), this.update = (i, o) => this.send("list/update", { product_id: i, ...o }), this.choose = (i, o, s) => this.send("equivalent/choose", { product_id: i, equivalent_id: o, choice: s }), this.undo = (i) => this.send("equivalent/undo", { product_id: i }), this.candidates = (i) => this.send("substitute/candidates", { product_id: i }), this.addSubstitute = (i, o) => this.send("substitute/add", { product_id: i, other_id: o }), this.removeSubstitute = (i, o) => this.send("substitute/remove", { product_id: i, other_id: o }), this.takeSubstitute = (i, o) => this.send("substitute/take", { product_id: i, other_id: o }), this.changeCart = (i, o) => this.send("cart/change", { product_id: i, change: o }), this.chooseSlot = (i) => this.send("slot", { slot_id: i });
  }
  /**
   * Hear the whole state now, then after every change; `null` once the account is
   * unloaded. Whoever subscribes does it again after a lost connection: Home
   * Assistant can be back before the integration is.
   */
  subscribe(t) {
    return this.hass().connection.subscribeMessage(
      t,
      { type: "picnic_ha/subscribe" },
      { resubscribe: !1 }
    );
  }
  send(t, i = {}) {
    return this.hass().connection.sendMessagePromise({
      type: `picnic_ha/${t}`,
      ...i
    });
  }
}
class _e {
  constructor(t, i) {
    this.language = t, this.timeZone = i, this.euros = new Intl.NumberFormat(t, { style: "currency", currency: "EUR" });
  }
  money(t) {
    return t === null ? "" : this.euros.format(t / 100);
  }
  /** "50 €": a threshold, not a price. */
  round(t) {
    return new Intl.NumberFormat(this.language, {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: t % 100 === 0 ? 0 : 2
    }).format(t / 100);
  }
  /** "17,16 €/kg" */
  unitPrice(t) {
    return t.unit_price === null || t.unit === null ? "" : `${this.euros.format(t.unit_price)}/${t.unit}`;
  }
  /** "−0,87 €", with a real minus sign. */
  less(t) {
    return `−${this.money(Math.abs(t))}`;
  }
  percentLess(t) {
    return `−${new Intl.NumberFormat(this.language, { style: "percent" }).format(t / 100)}`;
  }
  /**
   * What to write about a promotion: how much lower the price is when Picnic
   * says what it was, its own words otherwise ("2+1 offert").
   */
  promotion(t) {
    return t.price !== null && t.old_price !== null && t.old_price > t.price ? this.percentLess(Math.round((1 - t.price / t.old_price) * 100)) : t.promotion;
  }
  /** "mar. 8 déc." */
  day(t) {
    return this.date(t, { weekday: "short", day: "numeric", month: "short" });
  }
  weekday(t, i = "short") {
    return this.date(t, { weekday: i });
  }
  dayNumber(t) {
    return this.date(t, { day: "numeric" }).replace(/\D/g, "");
  }
  time(t) {
    return this.date(t, { hour: "numeric", minute: "2-digit" });
  }
  /** "lundi 23:00" */
  weekdayAndTime(t) {
    return `${this.weekday(t, "long")} ${this.time(t)}`;
  }
  /** "8 déc. 07:12" */
  dayAndTime(t) {
    return `${this.date(t, { day: "numeric", month: "short" })} ${this.time(t)}`;
  }
  window(t) {
    return `${this.time(t.start)} – ${this.time(t.end)}`;
  }
  /** "1 h 50" */
  duration(t) {
    const i = Math.round((Date.parse(t.end) - Date.parse(t.start)) / 6e4), o = Math.floor(i / 60), s = i % 60;
    return o === 0 ? `${s} min` : s === 0 ? `${o} h` : `${o} h ${String(s).padStart(2, "0")}`;
  }
  /** "20 nov." */
  shortDate(t) {
    return this.date(t, { day: "numeric", month: "short" });
  }
  /** How many days, at home, from a moment to now: 0 on the same day. */
  daysSince(t, i = Date.now()) {
    const o = (s) => Date.parse(`${s}T00:00:00Z`);
    return Math.round(
      (o(this.dayKey(new Date(i).toISOString())) - o(this.dayKey(t))) / 864e5
    );
  }
  /** The calendar day a moment falls on at home, to group by. */
  dayKey(t) {
    return new Intl.DateTimeFormat("en-CA", { timeZone: this.timeZone }).format(new Date(t));
  }
  date(t, i) {
    return new Intl.DateTimeFormat(this.language, { timeZone: this.timeZone, ...i }).format(
      new Date(t)
    );
  }
}
var ss = Object.defineProperty, os = Object.getOwnPropertyDescriptor, it = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? os(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && ss(t, i, s), s;
};
const ns = 99;
let D = class extends b {
  constructor() {
    super(...arguments), this.value = 1, this.min = 1, this.disabled = !1, this.lessLabel = "", this.moreLabel = "";
  }
  render() {
    return a`
      <button
        aria-label=${this.lessLabel}
        ?disabled=${this.disabled || this.value <= this.min}
        @click=${() => this.step(-1)}
      >
        −
      </button>
      <span>${this.value}</span>
      <button
        aria-label=${this.moreLabel}
        ?disabled=${this.disabled || this.value >= ns}
        @click=${() => this.step(1)}
      >
        +
      </button>
    `;
  }
  step(e) {
    this.dispatchEvent(new CustomEvent("step", { detail: e }));
  }
};
D.styles = x`
    :host {
      flex: none;
      display: flex;
      align-items: center;
      height: 40px;
      border-radius: 20px;
      background: color-mix(in srgb, var(--primary-text-color, #212121) 10%, transparent);
    }

    button {
      position: relative;
      width: 40px;
      height: 40px;
      padding: 0;
      border: none;
      border-radius: 50%;
      font-family: inherit;
      font-size: 22px;
      line-height: 1;
      color: var(--primary-color, #03a9f4);
      background: none;
      cursor: pointer;
      touch-action: manipulation;
    }

    button::after {
      content: "";
      position: absolute;
      inset: -4px 0;
    }

    button:disabled {
      opacity: 0.4;
      cursor: default;
    }

    button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
    }

    span {
      min-width: 18px;
      text-align: center;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    }
  `;
it([
  p({ type: Number })
], D.prototype, "value", 2);
it([
  p({ type: Number })
], D.prototype, "min", 2);
it([
  p({ type: Boolean })
], D.prototype, "disabled", 2);
it([
  p({ type: String })
], D.prototype, "lessLabel", 2);
it([
  p({ type: String })
], D.prototype, "moreLabel", 2);
D = it([
  y("ph-stepper")
], D);
var rs = Object.defineProperty, as = Object.getOwnPropertyDescriptor, He = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? as(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && rs(t, i, s), s;
};
let yt = class extends b {
  render() {
    const { localize: e, state: t } = this.ctx;
    return t.cart ? t.cart.articles.length === 0 ? a`<div class="empty">${e("empty_cart")}</div>` : a`
      <div class="section">${e("cart")} · ${t.cart.total_count ?? ""}</div>
      <div class="card">
        ${et(
      t.cart.articles,
      // A gift can be the same product as one that was bought.
      (i) => `${i.id}${i.fixed ? "-gift" : ""}`,
      (i) => this.renderArticle(i)
    )}
      </div>
    ` : a`<div class="empty">${e("loading")}</div>`;
  }
  renderArticle(e) {
    const { format: t, localize: i, open: o } = this.ctx;
    return a`
      <div class="row">
        <button
          class="open"
          aria-label=${i("open_sheet", { name: e.name })}
          @click=${() => o({ kind: "product", product: Ti(e) })}
        >
          ${k(e.image_url)}
          <div class="grow">
            <div class="name two">${e.name}</div>
            <div class="muted one-line">
              ${[e.unit_quantity, t.money(e.price)].filter(Boolean).join(" · ")}
            </div>
            ${e.promotion ? a`<span class="chip">${e.promotion}</span>` : c}
          </div>
        </button>
        ${e.fixed ? a`<span class="muted times">× ${e.quantity}</span>` : this.renderStepper(e)}
      </div>
    `;
  }
  renderStepper(e) {
    const { api: t, busy: i, localize: o, run: s } = this.ctx;
    return a`
      <ph-stepper
        .value=${e.quantity}
        .min=${0}
        .disabled=${i.has(e.id)}
        .lessLabel=${o("less", { name: e.name })}
        .moreLabel=${o("plus", { name: e.name })}
        @step=${(n) => s(e.id, () => t.changeCart(e.id, n.detail))}
      ></ph-stepper>
    `;
  }
};
yt.styles = [
  w,
  x`
      .times {
        padding: 0 10px;
      }
    `
];
He([
  p({ attribute: !1 })
], yt.prototype, "ctx", 2);
yt = He([
  y("ph-cart-view")
], yt);
var ls = Object.defineProperty, ds = Object.getOwnPropertyDescriptor, qe = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? ds(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && ls(t, i, s), s;
};
let wt = class extends b {
  render() {
    const { state: e, localize: t } = this.ctx;
    return e.items.length === 0 ? a`<div class="empty">${t("empty_list")}</div>` : $i(e.items, e.aisles).map(
      (i) => a`
        <div class="section">${i.aisle?.name ?? t("other_aisle")}</div>
        <div class="card">
          ${et(
        i.items,
        (o) => o.product_id,
        (o) => this.renderItem(o)
      )}
        </div>
      `
    );
  }
  renderItem(e) {
    const { change: t, format: i, localize: o, open: s } = this.ctx, { product: n, quantity: r } = z(e);
    return a`
      <div>
        <div
          class="row ${e.selected ? "" : "off"} ${e.out_of_stock ? "missing" : ""}"
        >
          <label class="tick">
            <input
              type="checkbox"
              aria-label=${o("select", { name: e.name })}
              .checked=${e.selected}
              @change=${(l) => t(e, { selected: l.target.checked })}
            />
          </label>
          <button class="open" @click=${() => s({ kind: "item", id: e.product_id })}>
            ${k(n.image_url)}
            <div class="grow">
              <div class="name">${e.name}</div>
              ${U(n, i)} ${O(n, i)}
              ${e.out_of_stock ? N(n, o) : this.renderSwap(e)}
              ${I(n, this.ctx)}
            </div>
          </button>
          ${e.selected ? a`<ph-stepper
                .value=${r}
                .lessLabel=${o("less", { name: e.name })}
                .moreLabel=${o("plus", { name: e.name })}
                @step=${(l) => t(e, Oe(e, l.detail))}
              ></ph-stepper>` : a`<span class="muted times">× ${r}</span>`}
        </div>
        ${e.selected && e.proposal ? this.renderProposal(e, e.proposal) : c}
        ${e.selected && e.equivalent ? this.renderEquivalent(e, e.equivalent) : c}
      </div>
    `;
  }
  renderSwap({ swap: e }) {
    const { localize: t } = this.ctx;
    return e ? e.for_stock ? a`<span class="chip missing">${t("substitute")}</span>` : a`<span class="chip">${t("this_time")}</span>` : c;
  }
  /** Out of stock: a substitute is taken at once, the closest one is to be confirmed. */
  renderProposal(e, t) {
    const { api: i, busy: o, format: s, localize: n, open: r, run: l } = this.ctx, { product: d, quantity: u, chosen: g } = t, h = e.product_id, v = `${u > 1 ? `${u} × ` : ""}${s.money(d.price)}`;
    return a`
      <div class="equivalent">
        ${k(d.image_url, "small")}
        <div class="grow">
          <div class="name">${d.name}</div>
          <div class="muted one-line">
            ${[g ? d.unit_quantity : n("closest"), v].filter(Boolean).join(" · ")}
          </div>
        </div>
        <button
          class="button soft"
          ?disabled=${o.has(h)}
          @click=${() => g ? l(h, () => i.takeSubstitute(h, d.id)) : r({ kind: "substitute", id: h, take: !0 })}
        >
          ${n(g ? "take" : "pick")}
        </button>
      </div>
    `;
  }
  renderEquivalent(e, t) {
    const { format: i, open: o } = this.ctx, { product: s, saving: n, percent: r } = t;
    return a`
      <div class="equivalent">
        ${k(s.image_url, "small")}
        <div class="grow">
          <div class="name">${s.name}</div>
          <div class="muted one-line">
            ${i.money(s.price)} · ${this.reason(e, t)}
          </div>
        </div>
        <button
          class="button soft"
          @click=${() => o({ kind: "equivalent", id: e.product_id })}
        >
          ${n !== null && n > 0 ? i.less(n) : i.percentLess(r)}
        </button>
      </div>
    `;
  }
  /** Why it is cheaper, in the fewest words. */
  reason(e, t) {
    const { format: i, localize: o } = this.ctx, { product: s, quantity: n } = t;
    return s.promotion !== null ? s.old_price === null ? s.promotion : o("usually", { amount: i.money(s.old_price) }) : n !== e.quantity ? o("instead_price", {
      count: e.quantity,
      amount: i.money(e.product.price)
    }) : i.unitPrice(s);
  }
};
wt.styles = [
  w,
  x`
      /* The box is 22 pixels; what answers to the finger is the whole cell. */
      .tick {
        width: 40px;
        height: 48px;
        margin: 0 -8px 0 -6px;
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }

      .tick input {
        width: 22px;
        height: 22px;
        margin: 0;
        accent-color: var(--ph-primary);
        cursor: pointer;
      }

      .off .open {
        opacity: 0.45;
      }

      .missing .photo {
        opacity: 0.45;
      }

      .times {
        padding: 0 10px;
      }

      /* On a small phone the words get the room the pictures give up. */
      @media (max-width: 379px) {
        .row,
        .open {
          gap: 8px;
        }

        .open .photo {
          width: 40px;
        }
      }

      .equivalent {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 0 12px 10px 44px;
        padding: 6px 6px 6px 8px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
      }

      .equivalent .name {
        font-size: 14px;
      }

      .equivalent .muted {
        font-size: 13px;
      }

      .equivalent .button {
        padding: 0 12px;
      }
    `
];
qe([
  p({ attribute: !1 })
], wt.prototype, "ctx", 2);
wt = qe([
  y("ph-list-view")
], wt);
var cs = Object.defineProperty, hs = Object.getOwnPropertyDescriptor, Ot = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? hs(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && cs(t, i, s), s;
};
let X = class extends b {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.productRow = (e) => a`<ph-product-row .ctx=${this.ctx} .product=${e}></ph-product-row>`;
  }
  willUpdate(e) {
    const { refreshed_at: t, vegetarian: i, hiding: o } = this.ctx.state, s = o.aisles.length + o.sections.length > 0, n = `${t} ${i} ${s}`;
    e.has("ctx") && this.reading !== n && (this.reading = n, this.load());
  }
  async load() {
    await this.ctx.run(`new ${this.reading}`, async () => {
      this.products = await this.ctx.api.newProducts();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, { sections: i = [], others: o = [] } = this.products ?? {};
    if (i.length + o.length === 0)
      return a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "new_none")}
      </div>`;
    const s = ct(i, t), n = ct(o, t), r = _i(s, n);
    return a`
      ${this.renderProducts(e("new_in_sections"), s.shown)}
      ${this.renderProducts(e("new_others"), n.shown)}
      ${St(r, this.showAll, this.ctx, this.toggle)}
      ${Ct(r, this.showAll, this.ctx, this.productRow)}
    `;
  }
  renderProducts(e, t) {
    return t.length ? a`<div class="section">${e} · ${t.length}</div>
          <div class="card">
            ${et(t, (i) => i.id, this.productRow)}
          </div>` : c;
  }
};
X.styles = w;
Ot([
  p({ attribute: !1 })
], X.prototype, "ctx", 2);
Ot([
  m()
], X.prototype, "products", 2);
Ot([
  m()
], X.prototype, "showAll", 2);
X = Ot([
  y("ph-new-view")
], X);
var ps = Object.defineProperty, us = Object.getOwnPropertyDescriptor, Et = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? us(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && ps(t, i, s), s;
};
let Y = class extends b {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.productRow = (e) => a`<ph-product-row .ctx=${this.ctx} .product=${e}></ph-product-row>`;
  }
  willUpdate(e) {
    const { refreshed_at: t, vegetarian: i, hiding: o } = this.ctx.state, s = o.aisles.length + o.sections.length > 0, n = `${t} ${i} ${s}`;
    e.has("ctx") && this.reading !== n && (this.reading = n, this.load());
  }
  async load() {
    await this.ctx.run(`promotions ${this.reading}`, async () => {
      this.products = await this.ctx.api.promotions();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, i = xi(t.items), o = yi(t.items), s = /* @__PURE__ */ new Set([
      ...i.map((d) => z(d).product.id),
      ...o.map((d) => d.equivalent?.product.id)
    ]), n = (this.products ?? []).filter((d) => !s.has(d.id)), r = ct(n, t), l = r.shown;
    return n.length + i.length + o.length === 0 ? a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "promo_none")}
      </div>` : a`
      ${i.length ? a`<div class="section">${e("promo_in_list")} · ${i.length}</div>
            <div class="card">${i.map((d) => this.renderMine(d))}</div>` : c}
      ${o.length ? a`<div class="section">${e("promo_cheaper")} · ${o.length}</div>
            <div class="card">${o.map((d) => this.renderCheaper(d))}</div>` : c}
      ${l.length ? a`<div class="section">${e("promo_all")} · ${l.length}</div>
            <div class="card">
              ${et(
      l,
      (d) => d.id,
      (d) => a`<ph-product-row .ctx=${this.ctx} .product=${d}></ph-product-row>`
    )}
            </div>` : c}
      ${St(r, this.showAll, this.ctx, this.toggle)}
      ${Ct(r, this.showAll, this.ctx, this.productRow)}
    `;
  }
  renderMine(e) {
    const { change: t, format: i, localize: o } = this.ctx, { product: s, quantity: n } = z(e), r = e.selected ? n : 0;
    return a`
      <div class="row">
        ${k(s.image_url)}
        <div class="grow">
          <div class="name">${e.name}</div>
          ${U(s, i)} ${O(s, i)}
          ${N(s, o)} ${I(s, this.ctx)}
        </div>
        <ph-stepper
          .value=${r}
          .min=${0}
          .lessLabel=${o("less", { name: e.name })}
          .moreLabel=${o("plus", { name: e.name })}
          @step=${(l) => t(e, Oe(e, l.detail))}
        ></ph-stepper>
      </div>
    `;
  }
  renderCheaper(e) {
    const { format: t, localize: i, open: o } = this.ctx, s = e.equivalent, { product: n, saving: r, percent: l } = s;
    return a`
      <div class="row">
        ${k(n.image_url)}
        <div class="grow">
          <div class="name">${n.name}</div>
          <div class="muted one-line">${i("instead_of", { name: e.name })}</div>
          ${O(n, t)}
        </div>
        <button
          class="button soft"
          @click=${() => o({ kind: "equivalent", id: e.product_id })}
        >
          ${r !== null && r > 0 ? t.less(r) : t.percentLess(l)}
        </button>
      </div>
    `;
  }
};
Y.styles = w;
Et([
  p({ attribute: !1 })
], Y.prototype, "ctx", 2);
Et([
  m()
], Y.prototype, "products", 2);
Et([
  m()
], Y.prototype, "showAll", 2);
Y = Et([
  y("ph-promotions-view")
], Y);
var ms = Object.defineProperty, fs = Object.getOwnPropertyDescriptor, Mt = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? fs(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && ms(t, i, s), s;
};
let G = class extends b {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.productRow = (e) => a`<ph-product-row .ctx=${this.ctx} .product=${e}></ph-product-row>`, this.submit = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("input"), i = t.value.trim();
      !i || this.ctx.busy.has("search") || (t.blur(), this.ctx.run("search", async () => {
        this.products = await this.ctx.api.search(i), this.showAll = !1;
      }));
    };
  }
  firstUpdated() {
    this.renderRoot.querySelector("input")?.focus();
  }
  render() {
    const { close: e, localize: t } = this.ctx;
    return a`
      <form role="search" @submit=${this.submit}>
        <button type="button" class="back" aria-label=${t("back")} @click=${e}>
          ${$(Re)}
        </button>
        <div class="field">
          ${$(Ut, 20)}
          <input
            type="search"
            name="term"
            enterkeyhint="search"
            autocomplete="off"
            maxlength="100"
            placeholder=${t("search_hint")}
            aria-label=${t("search")}
          />
        </div>
      </form>
      <div class="page">${this.renderResults()}</div>
    `;
  }
  renderResults() {
    const { busy: e, localize: t } = this.ctx;
    if (e.has("search"))
      return a`<div class="empty">${t("loading")}</div>`;
    if (!this.products?.length)
      return a`<div class="empty">
        ${t(this.products ? "search_nothing" : "search_start")}
      </div>`;
    const i = ct(this.products, this.ctx.state), { shown: o } = i;
    return a`
      ${o.length ? a`<div class="card">
            ${et(o, (s) => s.id, this.productRow)}
          </div>` : c}
      ${St(i, this.showAll, this.ctx, this.toggle)}
      ${Ct(i, this.showAll, this.ctx, this.productRow)}
    `;
  }
};
G.styles = [
  w,
  Lt,
  x`
      :host {
        display: block;
      }

      form {
        position: sticky;
        top: 0;
        z-index: 3;
        display: flex;
        align-items: center;
        gap: 4px;
        min-height: var(--header-height, 56px);
        padding: 4px 16px 4px 4px;
        color: var(--app-header-text-color, var(--text-primary-color, #fff));
        background: var(--app-header-background-color, var(--primary-color, #03a9f4));
      }

      .back {
        width: 48px;
        height: 48px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        border-radius: 50%;
        background: none;
      }

      .page {
        max-width: 720px;
        margin: 0 auto;
        padding: 16px 16px calc(16px + var(--safe-area-inset-bottom, 0px));
      }
    `
];
Mt([
  p({ attribute: !1 })
], G.prototype, "ctx", 2);
Mt([
  m()
], G.prototype, "products", 2);
Mt([
  m()
], G.prototype, "showAll", 2);
G = Mt([
  y("ph-search-view")
], G);
var gs = Object.defineProperty, vs = Object.getOwnPropertyDescriptor, P = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? vs(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && gs(t, i, s), s;
};
const $s = ["my_list", "promotions", "new_products", "cart"], vt = "picnicHaOverlay", bs = 5e3;
let A = class extends b {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "my_list", this.searching = !1, this.menu = !1, this.busy = /* @__PURE__ */ new Set(), this.asked = /* @__PURE__ */ new Map(), this.api = new is(() => this.hass), this.localize = fe("en"), this.format = new _e("en", "UTC"), this.restart = () => {
      this.stop(), this.start();
    }, this.run = async (e, t) => {
      if (this.busy.has(e))
        return !1;
      this.busy = /* @__PURE__ */ new Set([...this.busy, e]);
      try {
        return await t(), !0;
      } catch (i) {
        return this.notify(Tt(this.localize, i)), !1;
      } finally {
        this.busy = new Set([...this.busy].filter((i) => i !== e));
      }
    }, this.change = async (e, t) => {
      const i = e.product_id, o = { selected: e.selected, quantity: z(e).quantity, ...t };
      this.asked = new Map(this.asked).set(i, o);
      try {
        await this.api.update(i, t);
      } catch (s) {
        this.notify(Tt(this.localize, s));
      } finally {
        this.asked.get(i) === o && (this.asked = new Map([...this.asked].filter(([s]) => s !== i)));
      }
    }, this.notify = (e) => {
      this.dispatchEvent(
        new CustomEvent("hass-notification", {
          detail: { message: e },
          bubbles: !0,
          composed: !0
        })
      );
    }, this.open = (e) => {
      this.searching && this.dialog === void 0 ? history.pushState({ ...history.state, [vt]: !0 }, "") : this.borrowStep(), this.dialog = e;
    }, this.openSearch = () => {
      this.borrowStep(), this.searching = !0;
    }, this.close = () => {
      if (this.searching && this.dialog !== void 0) {
        history.back();
        return;
      }
      const e = this.dialog !== void 0 || this.searching;
      this.clearOverlay(), e && history.state?.[vt] === !0 && history.back();
    }, this.onPop = () => {
      this.searching && this.dialog !== void 0 ? this.dialog = void 0 : this.clearOverlay();
    }, this.fill = async () => {
      let e;
      if (!await this.run("fill", async () => {
        e = await this.api.fillCart();
      }) || !e)
        return;
      const t = (o) => o.map((s) => s.name).join(", "), i = [
        e.not_added.length && this.localize("fill_missing", { names: t(e.not_added) }),
        e.out_of_stock.length && this.localize("fill_out_of_stock", { names: t(e.out_of_stock) })
      ].filter(Boolean);
      i.length ? this.notify(i.join(" · ")) : e.added.length ? this.notify(
        rt(this.localize, this.format.language, "fill_added", e.added.length)
      ) : this.notify(this.localize("fill_nothing"));
    }, this.refresh = () => {
      this.menu = !1, this.run("refresh", this.api.refresh);
    }, this.openHidden = () => {
      this.menu = !1, this.open({ kind: "hidden" });
    };
  }
  // Life
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("popstate", this.onPop), this.hasUpdated && this.enter();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("popstate", this.onPop), this.hass.connection.removeEventListener("ready", this.restart), this.stop(), this.clearOverlay();
  }
  firstUpdated() {
    this.enter();
  }
  enter() {
    this.hass.connection.addEventListener("ready", this.restart), this.start();
  }
  start() {
    const e = (t) => {
      this.hear === e && (t ? (this.data = t, this.error = void 0) : this.restart());
    };
    this.hear = e, this.unsubscribe = this.api.subscribe(e), this.unsubscribe.then(
      () => {
        this.hear === e && this.run("cart", this.api.readCart);
      },
      (t) => {
        this.hear === e && (this.error = t, this.retry = setTimeout(this.restart, bs));
      }
    );
  }
  stop() {
    clearTimeout(this.retry), this.hear = void 0, this.unsubscribe?.then((e) => e()).catch(() => {
    }), this.unsubscribe = void 0;
  }
  willUpdate(e) {
    const t = this.hass.locale?.language ?? this.hass.language, i = this.hass.config.time_zone;
    (t !== this.format.language || i !== this.format.timeZone) && (this.localize = fe(t), this.format = new _e(t, i), this.ctx = void 0), this.data && (!this.ctx || e.has("data") || e.has("busy") || e.has("asked")) && (this.ctx = {
      api: this.api,
      state: { ...this.data, items: gi(this.data.items, this.asked) },
      localize: this.localize,
      format: this.format,
      busy: this.busy,
      run: this.run,
      change: this.change,
      notify: this.notify,
      open: this.open,
      close: this.close
    });
  }
  borrowStep() {
    history.state?.[vt] !== !0 && history.pushState({ ...history.state, [vt]: !0 }, "");
  }
  clearOverlay() {
    this.dialog = void 0, this.searching = !1, this.menu = !1;
  }
  show(e) {
    this.view = e, window.scrollTo({ top: 0 });
  }
  // Drawing
  render() {
    return this.searching && this.ctx ? a`<ph-search-view .ctx=${this.ctx}></ph-search-view>${this.renderDialog()}` : a`
      ${this.renderToolbar()}
      <main>${this.renderPage()}</main>
      ${this.renderFooter()} ${this.renderDialog()}
    `;
  }
  renderToolbar() {
    return a`
      ${this.menu ? a`<div class="scrim" @click=${() => this.menu = !1}></div>` : c}
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Picnic HA</h1>
        ${this.ctx ? a`
              <button class="tool" aria-label=${this.localize("search")} @click=${this.openSearch}>
                ${$(Ut)}
              </button>
              <button
                class="tool"
                aria-label=${this.localize("more")}
                aria-expanded=${this.menu ? "true" : "false"}
                @click=${() => this.menu = !this.menu}
              >
                ${$(Ne)}
              </button>
            ` : c}
        ${this.menu ? this.renderMenu() : c}
      </div>
    `;
  }
  renderMenu() {
    const { refreshed_at: e, refreshing: t, vegetarian: i } = this.data;
    return a`
      <div class="menu">
        <button ?disabled=${t} @click=${this.refresh}>
          ${this.localize(t ? "refreshing" : "refresh_prices")}
          <div class="muted">
            ${e ? this.localize("refreshed", { when: this.format.dayAndTime(e) }) : this.localize("never_refreshed")}
          </div>
        </button>
        ${i === null ? c : a`<button
              class="option"
              role="switch"
              aria-checked=${i ? "true" : "false"}
              @click=${() => this.run("vegetarian", () => this.api.setVegetarian(!i))}
            >
              <div class="grow">
                ${this.localize("vegetarian")}
                <div class="muted">${this.localize("vegetarian_for")}</div>
              </div>
              <span class="switch"></span>
            </button>`}
        <button @click=${this.openHidden}>
          ${this.localize("hidden_aisles")}
          <div class="muted one-line">${this.hiddenSummary()}</div>
        </button>
      </div>
    `;
  }
  /** "Vins, bières & apéritif, Bébé, Tic Tac" */
  hiddenSummary() {
    const { aisles: e, hiding: t } = this.data, i = [
      ...e.filter((o) => t.aisles.includes(o.id)).map((o) => o.name),
      ...t.sections.map((o) => o.name),
      ...t.words
    ];
    return i.length ? i.join(", ") : this.localize("hidden_none");
  }
  renderPage() {
    return this.error ? a`<div class="empty">${Tt(this.localize, this.error)}</div>` : this.ctx ? a`
      ${this.renderDelivery()}
      <div class="views">
        ${$s.map(
      (e) => a`<button
            aria-pressed=${e === this.view ? "true" : "false"}
            @click=${() => this.show(e)}
          >
            ${this.localize(e)}
          </button>`
    )}
      </div>
      ${this.view === "my_list" ? a`<ph-list-view .ctx=${this.ctx}></ph-list-view>` : this.view === "promotions" ? a`<ph-promotions-view .ctx=${this.ctx}></ph-promotions-view>` : this.view === "new_products" ? a`<ph-new-view .ctx=${this.ctx}></ph-new-view>` : a`<ph-cart-view .ctx=${this.ctx}></ph-cart-view>`}
    ` : a`<div class="empty">${this.localize("loading")}</div>`;
  }
  /** A delivery ordered already: when it comes, and how far along it is. */
  renderOrder(e) {
    const t = e.arrival_start ?? e.start, i = e.arrival_end ?? e.end, o = e.on_the_way ? "order_on_the_way" : e.arrival_start ? "order_announced" : "order_placed";
    return a`
      <div class="card row delivery order">
        ${$(Be, 26)}
        <div class="grow">
          <div class="name">${this.format.day(t)} · ${this.format.window({ start: t, end: i })}</div>
          <div class="muted one-line">${this.localize(o)}</div>
        </div>
      </div>
    `;
  }
  renderDelivery() {
    const e = je(this.data), t = e?.cut_off;
    return a`
      ${this.data.orders.map((i) => this.renderOrder(i))}
      <button
        class="card row delivery"
        ?disabled=${!this.data.cart}
        @click=${() => this.open({ kind: "slot" })}
      >
        ${$(Ve, 26)}
        <div class="grow">
          <div class="name">
            ${e ? `${this.format.day(e.start)} · ${this.format.window(e)}` : this.localize(this.data.cart ? "no_slot" : "loading")}
          </div>
          ${t ? a`<div class="muted one-line">
                ${Date.parse(t) < Date.now() ? this.localize("cut_off_passed") : this.localize("order_before", { when: this.format.weekdayAndTime(t) })}
              </div>` : c}
        </div>
        ${$(Rt)}
      </button>
    `;
  }
  renderFooter() {
    return this.ctx ? a`<footer>
      <div>${this.view === "cart" ? this.renderCartTotal() : this.renderListTotal()}</div>
    </footer>` : c;
  }
  renderListTotal() {
    const { items: e } = this.ctx.state, t = Ee(e).length, i = Me(e).length, o = t - i, s = xt(this.data)?.minimum, n = this.busy.has("fill");
    return a`
      <div class="grow">
        <div class="name">
          ${rt(this.localize, this.format.language, "products", i)} ·
          ${this.format.money(vi(e))}
        </div>
        ${o || s ? a`<div class="muted one-line">
              ${o ? rt(this.localize, this.format.language, "missing", o) : this.localize("minimum", { amount: this.format.round(s) })}
            </div>` : c}
      </div>
      <button class="button" ?disabled=${t === 0 || n} @click=${this.fill}>
        ${this.localize(n ? "filling" : "fill")}
      </button>
    `;
  }
  renderCartTotal() {
    const { cart: e } = this.data, t = e?.total_price ?? null, i = (xt(this.data)?.minimum ?? 0) - (t ?? 0);
    return a`
      <div class="grow">
        <div class="name">
          ${this.format.money(t)}
          ${e?.total_savings ? a`<span class="chip">
                ${this.localize("cart_savings", { amount: this.format.money(e.total_savings) })}
              </span>` : c}
        </div>
        <div class="muted">
          ${i > 0 && t !== null ? this.localize("minimum_left", { amount: this.format.money(i) }) : this.localize("cart_app")}
        </div>
      </div>
    `;
  }
  renderDialog() {
    const { ctx: e, dialog: t } = this;
    if (!e || !t)
      return c;
    if (t.kind === "slot")
      return a`<ph-slot-dialog .ctx=${e} @dialog-closed=${this.close}></ph-slot-dialog>`;
    if (t.kind === "hidden")
      return a`<ph-hidden-dialog .ctx=${e} @dialog-closed=${this.close}></ph-hidden-dialog>`;
    if (t.kind === "product")
      return a`<ph-product-dialog
        .ctx=${e}
        .product=${t.product}
        @dialog-closed=${this.close}
      ></ph-product-dialog>`;
    const i = e.state.items.find((o) => o.product_id === t.id);
    return i ? t.kind === "substitute" ? a`<ph-substitute-dialog
        .ctx=${e}
        .item=${i}
        .take=${t.take}
        @dialog-closed=${this.close}
      ></ph-substitute-dialog>` : t.kind === "item" ? a`<ph-item-dialog
          .ctx=${e}
          .item=${i}
          @dialog-closed=${this.close}
        ></ph-item-dialog>` : a`<ph-equivalent-dialog
          .ctx=${e}
          .item=${i}
          @dialog-closed=${this.close}
        ></ph-equivalent-dialog>` : c;
  }
};
A.styles = [
  w,
  x`
      :host {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        min-height: 100dvh;
        color: var(--primary-text-color);
        background: var(--primary-background-color, #fafafa);
        font-family: var(--ha-font-family-body, Roboto, sans-serif);
        font-size: 16px;
        line-height: 1.3;
      }

      .toolbar {
        position: sticky;
        top: 0;
        z-index: 3;
        display: flex;
        align-items: center;
        gap: 4px;
        min-height: var(--header-height, 56px);
        padding: 4px 8px;
        color: var(--app-header-text-color, var(--text-primary-color, #fff));
        background: var(--app-header-background-color, var(--primary-color, #03a9f4));
      }

      h1 {
        flex: 1;
        min-width: 0;
        margin: 0 0 0 8px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 18px;
        font-weight: 500;
      }

      .tool {
        width: 48px;
        height: 48px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        border-radius: 50%;
        background: none;
      }

      .scrim {
        position: fixed;
        inset: 0;
        z-index: 3;
      }

      .menu {
        position: absolute;
        top: 100%;
        right: 8px;
        z-index: 4;
        width: min(300px, calc(100% - 16px));
        padding: 6px;
        border: 1px solid var(--ph-divider);
        border-radius: 10px;
        color: var(--primary-text-color);
        background: var(--card-background-color, #fff);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
      }

      .menu button {
        width: 100%;
        min-height: 48px;
        padding: 6px 12px;
        border: none;
        border-radius: 6px;
        background: none;
        font-size: 15px;
        text-align: left;
      }

      .menu button:hover {
        background: var(--ph-ground);
      }

      .menu .muted {
        font-size: 13px;
      }

      .menu .option {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      main {
        flex: 1;
        width: 100%;
        max-width: 720px;
        margin: 0 auto;
        padding: 16px;
      }

      .delivery {
        width: 100%;
        padding-left: 16px;
        border: none;
        font-size: inherit;
        text-align: left;
      }

      .delivery svg {
        color: var(--ph-muted);
      }

      /* One row, not a list: no line between the icon and the words. */
      div.card.order > * + * {
        border-top: none;
      }

      .order {
        margin-bottom: 8px;
      }

      .views {
        display: flex;
        gap: 2px;
        margin-top: 16px;
        padding: 3px;
        border-radius: 12px;
        background: var(--ph-divider);
      }

      .views button {
        flex: 1;
        min-width: 0;
        min-height: 42px;
        padding: 6px 4px;
        border: none;
        border-radius: 9px;
        font-size: 14px;
        font-weight: 700;
        color: var(--ph-muted);
        background: none;
      }

      .views button[aria-pressed="true"] {
        color: var(--ph-on-primary);
        background: var(--ph-primary);
      }

      footer {
        position: sticky;
        bottom: 0;
        z-index: 2;
        border-top: 1px solid var(--ph-divider);
        background: var(--card-background-color, #fff);
      }

      footer > div {
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: 720px;
        min-height: 64px;
        margin: 0 auto;
        padding: 10px 16px calc(10px + var(--safe-area-inset-bottom, 0px));
      }
    `
];
P([
  p({ attribute: !1 })
], A.prototype, "hass", 2);
P([
  p({ type: Boolean })
], A.prototype, "narrow", 2);
P([
  m()
], A.prototype, "data", 2);
P([
  m()
], A.prototype, "error", 2);
P([
  m()
], A.prototype, "view", 2);
P([
  m()
], A.prototype, "searching", 2);
P([
  m()
], A.prototype, "dialog", 2);
P([
  m()
], A.prototype, "menu", 2);
P([
  m()
], A.prototype, "busy", 2);
P([
  m()
], A.prototype, "asked", 2);
A = P([
  y("picnic-ha-panel")
], A);
export {
  A as PicnicHaPanel
};
