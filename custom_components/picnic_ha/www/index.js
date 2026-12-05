var Ne = "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z", Ve = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", Vt = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", Ie = "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z", It = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", ht = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", Ae = "M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z", Be = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", Bt = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", lt = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", ke = "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z", Fe = "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z", Ze = "M18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5M19.5,9.5L21.46,12H17V9.5M6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5M20,8H17V4H3C1.89,4 1,4.89 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8Z", We = "M3,13.5L2.25,12H7.5L6.9,10.5H2L1.25,9H9.05L8.45,7.5H1.11L0.25,6H4A2,2 0 0,1 6,4H18V8H21L24,12V17H22A3,3 0 0,1 19,20A3,3 0 0,1 16,17H12A3,3 0 0,1 9,20A3,3 0 0,1 6,17H4V13.5H3M19,18.5A1.5,1.5 0 0,0 20.5,17A1.5,1.5 0 0,0 19,15.5A1.5,1.5 0 0,0 17.5,17A1.5,1.5 0 0,0 19,18.5M20.5,9.5H18V12H22.46L20.5,9.5M9,18.5A1.5,1.5 0 0,0 10.5,17A1.5,1.5 0 0,0 9,15.5A1.5,1.5 0 0,0 7.5,17A1.5,1.5 0 0,0 9,18.5Z";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const xt = globalThis, Ft = xt.ShadowRoot && (xt.ShadyCSS === void 0 || xt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Zt = Symbol(), oe = /* @__PURE__ */ new WeakMap();
let Pe = class {
  constructor(t, i, r) {
    if (this._$cssResult$ = !0, r !== Zt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (Ft && t === void 0) {
      const r = i !== void 0 && i.length === 1;
      r && (t = oe.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), r && oe.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Ke = (e) => new Pe(typeof e == "string" ? e : e + "", void 0, Zt), x = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((r, s, n) => r + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + e[n + 1], e[0]);
  return new Pe(i, e, Zt);
}, Xe = (e, t) => {
  if (Ft) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const r = document.createElement("style"), s = xt.litNonce;
    s !== void 0 && r.setAttribute("nonce", s), r.textContent = i.cssText, e.appendChild(r);
  }
}, ae = Ft ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const r of t.cssRules) i += r.cssText;
  return Ke(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ye, defineProperty: Ge, getOwnPropertyDescriptor: Je, getOwnPropertyNames: Qe, getOwnPropertySymbols: ti, getPrototypeOf: ei } = Object, zt = globalThis, le = zt.trustedTypes, ii = le ? le.emptyScript : "", si = zt.reactiveElementPolyfillSupport, dt = (e, t) => e, yt = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? ii : null;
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
} }, Wt = (e, t) => !Ye(e, t), de = { attribute: !0, type: String, converter: yt, reflect: !1, useDefault: !1, hasChanged: Wt };
Symbol.metadata ??= Symbol("metadata"), zt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let K = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = de) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const r = Symbol(), s = this.getPropertyDescriptor(t, r, i);
      s !== void 0 && Ge(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, i, r) {
    const { get: s, set: n } = Je(this.prototype, t) ?? { get() {
      return this[i];
    }, set(o) {
      this[i] = o;
    } };
    return { get: s, set(o) {
      const l = s?.call(this);
      n?.call(this, o), this.requestUpdate(t, l, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? de;
  }
  static _$Ei() {
    if (this.hasOwnProperty(dt("elementProperties"))) return;
    const t = ei(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(dt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(dt("properties"))) {
      const i = this.properties, r = [...Qe(i), ...ti(i)];
      for (const s of r) this.createProperty(s, i[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [r, s] of i) this.elementProperties.set(r, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, r] of this.elementProperties) {
      const s = this._$Eu(i, r);
      s !== void 0 && this._$Eh.set(s, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const r = new Set(t.flat(1 / 0).reverse());
      for (const s of r) i.unshift(ae(s));
    } else t !== void 0 && i.push(ae(t));
    return i;
  }
  static _$Eu(t, i) {
    const r = i.attribute;
    return r === !1 ? void 0 : typeof r == "string" ? r : typeof t == "string" ? t.toLowerCase() : void 0;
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
    for (const r of i.keys()) this.hasOwnProperty(r) && (t.set(r, this[r]), delete this[r]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Xe(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, i, r) {
    this._$AK(t, r);
  }
  _$ET(t, i) {
    const r = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, r);
    if (s !== void 0 && r.reflect === !0) {
      const n = (r.converter?.toAttribute !== void 0 ? r.converter : yt).toAttribute(i, r.type);
      this._$Em = t, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(t, i) {
    const r = this.constructor, s = r._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const n = r.getPropertyOptions(s), o = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : yt;
      this._$Em = s;
      const l = o.fromAttribute(i, n.type);
      this[s] = l ?? this._$Ej?.get(s) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, i, r, s = !1, n) {
    if (t !== void 0) {
      const o = this.constructor;
      if (s === !1 && (n = this[t]), r ??= o.getPropertyOptions(t), !((r.hasChanged ?? Wt)(n, i) || r.useDefault && r.reflect && n === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, r)))) return;
      this.C(t, i, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: r, reflect: s, wrapped: n }, o) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? i ?? this[t]), n !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || r || (i = void 0), this._$AL.set(t, i)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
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
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [s, n] of r) {
        const { wrapped: o } = n, l = this[s];
        o !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, n, l);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), this._$EO?.forEach((r) => r.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (r) {
      throw t = !1, this._$EM(), r;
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
K.elementStyles = [], K.shadowRootOptions = { mode: "open" }, K[dt("elementProperties")] = /* @__PURE__ */ new Map(), K[dt("finalized")] = /* @__PURE__ */ new Map(), si?.({ ReactiveElement: K }), (zt.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Kt = globalThis, ce = (e) => e, wt = Kt.trustedTypes, he = wt ? wt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Se = "$lit$", O = `lit$${Math.random().toFixed(9).slice(2)}$`, ze = "?" + O, ri = `<${ze}>`, I = document, pt = () => I.createComment(""), ut = (e) => e === null || typeof e != "object" && typeof e != "function", Xt = Array.isArray, ni = (e) => Xt(e) || typeof e?.[Symbol.iterator] == "function", Ht = `[ 	
\f\r]`, ot = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, pe = /-->/g, ue = />/g, U = RegExp(`>|${Ht}(?:([^\\s"'>=/]+)(${Ht}*=${Ht}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), me = /'/g, fe = /"/g, Ce = /^(?:script|style|textarea|title)$/i, Le = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), a = Le(1), oi = Le(2), B = Symbol.for("lit-noChange"), c = Symbol.for("lit-nothing"), ve = /* @__PURE__ */ new WeakMap(), V = I.createTreeWalker(I, 129);
function Oe(e, t) {
  if (!Xt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return he !== void 0 ? he.createHTML(t) : t;
}
const ai = (e, t) => {
  const i = e.length - 1, r = [];
  let s, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ot;
  for (let l = 0; l < i; l++) {
    const d = e[l];
    let p, m, h = -1, v = 0;
    for (; v < d.length && (o.lastIndex = v, m = o.exec(d), m !== null); ) v = o.lastIndex, o === ot ? m[1] === "!--" ? o = pe : m[1] !== void 0 ? o = ue : m[2] !== void 0 ? (Ce.test(m[2]) && (s = RegExp("</" + m[2], "g")), o = U) : m[3] !== void 0 && (o = U) : o === U ? m[0] === ">" ? (o = s ?? ot, h = -1) : m[1] === void 0 ? h = -2 : (h = o.lastIndex - m[2].length, p = m[1], o = m[3] === void 0 ? U : m[3] === '"' ? fe : me) : o === fe || o === me ? o = U : o === pe || o === ue ? o = ot : (o = U, s = void 0);
    const g = o === U && e[l + 1].startsWith("/>") ? " " : "";
    n += o === ot ? d + ri : h >= 0 ? (r.push(p), d.slice(0, h) + Se + d.slice(h) + O + g) : d + O + (h === -2 ? l : g);
  }
  return [Oe(e, n + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
};
class mt {
  constructor({ strings: t, _$litType$: i }, r) {
    let s;
    this.parts = [];
    let n = 0, o = 0;
    const l = t.length - 1, d = this.parts, [p, m] = ai(t, i);
    if (this.el = mt.createElement(p, r), V.currentNode = this.el.content, i === 2 || i === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (s = V.nextNode()) !== null && d.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const h of s.getAttributeNames()) if (h.endsWith(Se)) {
          const v = m[o++], g = s.getAttribute(h).split(O), _ = /([.?@])?(.*)/.exec(v);
          d.push({ type: 1, index: n, name: _[2], strings: g, ctor: _[1] === "." ? di : _[1] === "?" ? ci : _[1] === "@" ? hi : Ct }), s.removeAttribute(h);
        } else h.startsWith(O) && (d.push({ type: 6, index: n }), s.removeAttribute(h));
        if (Ce.test(s.tagName)) {
          const h = s.textContent.split(O), v = h.length - 1;
          if (v > 0) {
            s.textContent = wt ? wt.emptyScript : "";
            for (let g = 0; g < v; g++) s.append(h[g], pt()), V.nextNode(), d.push({ type: 2, index: ++n });
            s.append(h[v], pt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === ze) d.push({ type: 2, index: n });
      else {
        let h = -1;
        for (; (h = s.data.indexOf(O, h + 1)) !== -1; ) d.push({ type: 7, index: n }), h += O.length - 1;
      }
      n++;
    }
  }
  static createElement(t, i) {
    const r = I.createElement("template");
    return r.innerHTML = t, r;
  }
}
function X(e, t, i = e, r) {
  if (t === B) return t;
  let s = r !== void 0 ? i._$Co?.[r] : i._$Cl;
  const n = ut(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== n && (s?._$AO?.(!1), n === void 0 ? s = void 0 : (s = new n(e), s._$AT(e, i, r)), r !== void 0 ? (i._$Co ??= [])[r] = s : i._$Cl = s), s !== void 0 && (t = X(e, s._$AS(e, t.values), s, r)), t;
}
class li {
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
    const { el: { content: i }, parts: r } = this._$AD, s = (t?.creationScope ?? I).importNode(i, !0);
    V.currentNode = s;
    let n = V.nextNode(), o = 0, l = 0, d = r[0];
    for (; d !== void 0; ) {
      if (o === d.index) {
        let p;
        d.type === 2 ? p = new tt(n, n.nextSibling, this, t) : d.type === 1 ? p = new d.ctor(n, d.name, d.strings, this, t) : d.type === 6 && (p = new pi(n, this, t)), this._$AV.push(p), d = r[++l];
      }
      o !== d?.index && (n = V.nextNode(), o++);
    }
    return V.currentNode = I, s;
  }
  p(t) {
    let i = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(t, r, i), i += r.strings.length - 2) : r._$AI(t[i])), i++;
  }
}
class tt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, i, r, s) {
    this.type = 2, this._$AH = c, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = r, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    t = X(this, t, i), ut(t) ? t === c || t == null || t === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : t !== this._$AH && t !== B && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : ni(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== c && ut(this._$AH) ? this._$AA.nextSibling.data = t : this.T(I.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: i, _$litType$: r } = t, s = typeof r == "number" ? this._$AC(t) : (r.el === void 0 && (r.el = mt.createElement(Oe(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === s) this._$AH.p(i);
    else {
      const n = new li(s, this), o = n.u(this.options);
      n.p(i), this.T(o), this._$AH = n;
    }
  }
  _$AC(t) {
    let i = ve.get(t.strings);
    return i === void 0 && ve.set(t.strings, i = new mt(t)), i;
  }
  k(t) {
    Xt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let r, s = 0;
    for (const n of t) s === i.length ? i.push(r = new tt(this.O(pt()), this.O(pt()), this, this.options)) : r = i[s], r._$AI(n), s++;
    s < i.length && (this._$AR(r && r._$AB.nextSibling, s), i.length = s);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); t !== this._$AB; ) {
      const r = ce(t).nextSibling;
      ce(t).remove(), t = r;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class Ct {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, r, s, n) {
    this.type = 1, this._$AH = c, this._$AN = void 0, this.element = t, this.name = i, this._$AM = s, this.options = n, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = c;
  }
  _$AI(t, i = this, r, s) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) t = X(this, t, i, 0), o = !ut(t) || t !== this._$AH && t !== B, o && (this._$AH = t);
    else {
      const l = t;
      let d, p;
      for (t = n[0], d = 0; d < n.length - 1; d++) p = X(this, l[r + d], i, d), p === B && (p = this._$AH[d]), o ||= !ut(p) || p !== this._$AH[d], p === c ? t = c : t !== c && (t += (p ?? "") + n[d + 1]), this._$AH[d] = p;
    }
    o && !s && this.j(t);
  }
  j(t) {
    t === c ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class di extends Ct {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === c ? void 0 : t;
  }
}
class ci extends Ct {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== c);
  }
}
class hi extends Ct {
  constructor(t, i, r, s, n) {
    super(t, i, r, s, n), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = X(this, t, i, 0) ?? c) === B) return;
    const r = this._$AH, s = t === c && r !== c || t.capture !== r.capture || t.once !== r.once || t.passive !== r.passive, n = t !== c && (r === c || s);
    s && this.element.removeEventListener(this.name, this, r), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class pi {
  constructor(t, i, r) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    X(this, t);
  }
}
const ui = { I: tt }, mi = Kt.litHtmlPolyfillSupport;
mi?.(mt, tt), (Kt.litHtmlVersions ??= []).push("3.3.3");
const fi = (e, t, i) => {
  const r = i?.renderBefore ?? t;
  let s = r._$litPart$;
  if (s === void 0) {
    const n = i?.renderBefore ?? null;
    r._$litPart$ = s = new tt(t.insertBefore(pt(), n), n, void 0, i ?? {});
  }
  return s._$AI(e), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Yt = globalThis;
let b = class extends K {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = fi(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return B;
  }
};
b._$litElement$ = !0, b.finalized = !0, Yt.litElementHydrateSupport?.({ LitElement: b });
const vi = Yt.litElementPolyfillSupport;
vi?.({ LitElement: b });
(Yt.litElementVersions ??= []).push("4.2.2");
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
const gi = { attribute: !0, type: String, converter: yt, reflect: !1, hasChanged: Wt }, $i = (e = gi, t, i) => {
  const { kind: r, metadata: s } = i;
  let n = globalThis.litPropertyMetadata.get(s);
  if (n === void 0 && globalThis.litPropertyMetadata.set(s, n = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), n.set(i.name, e), r === "accessor") {
    const { name: o } = i;
    return { set(l) {
      const d = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(o, d, e, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, e, l), l;
    } };
  }
  if (r === "setter") {
    const { name: o } = i;
    return function(l) {
      const d = this[o];
      t.call(this, l), this.requestUpdate(o, d, e, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + r);
};
function u(e) {
  return (t, i) => typeof i == "object" ? $i(e, t, i) : ((r, s, n) => {
    const o = s.hasOwnProperty(n);
    return s.constructor.createProperty(n, r), o ? Object.getOwnPropertyDescriptor(s, n) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function f(e) {
  return u({ ...e, state: !0, attribute: !1 });
}
function Ee(e, t) {
  let i = e.price;
  for (const [r, s] of e.price_ranges)
    t >= r && (i = s);
  return i === null ? null : i * t;
}
function D(e) {
  return e.swap ?? { product: e.product, quantity: e.quantity };
}
function bi(e, t) {
  return e.map((i) => {
    const r = t.get(i.product_id);
    if (!r)
      return i;
    const { selected: s, quantity: n } = r;
    return i.swap ? { ...i, selected: s, swap: { ...i.swap, quantity: n } } : { ...i, selected: s, quantity: n };
  });
}
function Me(e, t) {
  const i = D(e).quantity + t;
  return !e.selected || i <= 0 ? { selected: t > 0 } : { quantity: i };
}
function De(e) {
  return e.filter((t) => t.selected);
}
function je(e) {
  return De(e).filter((t) => !t.out_of_stock);
}
function _i(e) {
  return je(e).reduce((t, i) => {
    const { product: r, quantity: s } = D(i);
    return t + (Ee(r, s) ?? 0);
  }, 0);
}
function xi(e, t) {
  const i = new Set(t.map((s) => s.id)), r = t.map((s) => ({
    aisle: s,
    items: e.filter((n) => n.aisle_id === s.id)
  }));
  return r.push({
    aisle: null,
    items: e.filter((s) => s.aisle_id === null || !i.has(s.aisle_id))
  }), r.filter((s) => s.items.length > 0);
}
function Gt(e, t) {
  return t.vegetarian ? e.not_vegetarian ?? t.found[e.id] ?? null : null;
}
function At(e) {
  return ` ${(e.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).join(" ")} `;
}
function Nt(e, t) {
  const i = At(t);
  return i.trim() !== "" && At(e).includes(i);
}
function yi(e) {
  const t = e.trim().split(/\s+/), i = t.findIndex((r, s) => s > 0 && !/^\p{Lu}/u.test(r));
  return t.slice(0, i === -1 ? t.length : i).join(" ");
}
function Te(e, t) {
  const i = t.trim(), r = e.words.some((s) => Nt(s, i) && Nt(i, s));
  return !i || r ? e : { ...e, words: [...e.words, i] };
}
function Jt(e, t) {
  const { aisles: i, sections: r, words: s } = t.hiding;
  if (t.items.some((l) => l.product_id === e.id))
    return null;
  const n = s.find((l) => Nt(e.name, l));
  if (n !== void 0)
    return n;
  const o = e.place ?? t.places[e.id];
  return o ? i.includes(o[0]) ? t.aisles.find((l) => l.id === o[0])?.name ?? o[0] : r.find((l) => l.id === o[1])?.name ?? null : null;
}
function ft(e, t) {
  const i = { shown: [], notVegetarian: [], hidden: [] };
  for (const r of e)
    Jt(r, t) !== null ? i.hidden.push(r) : Gt(r, t) !== null ? i.notVegetarian.push(r) : i.shown.push(r);
  return i;
}
function Qt(e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e) {
    const r = t.get(i.name);
    r ? r.push(i) : t.set(i.name, [i]);
  }
  return [...t.values()].map(
    (i) => [...i].sort((r, s) => (r.price ?? 1 / 0) - (s.price ?? 1 / 0))
  );
}
function wi(e, t) {
  const i = (l) => At(l).trim(), r = new Set(
    e.name.split(/\s+/).map(i).filter((l) => t.every((d) => At(d.name).includes(` ${l} `)))
  ), s = e.name.split(/\s+/).filter((l) => i(l) && !r.has(i(l))).join(" "), n = new Set(t.map((l) => l.unit_quantity));
  return [
    s.charAt(0).toUpperCase() + s.slice(1),
    !s || n.size > 1 ? e.unit_quantity : null
  ].filter(Boolean).join(" · ") || e.name;
}
function Ai(e) {
  return [e.product, ...e.variants].sort(
    (t, i) => (t.unit_price ?? 1 / 0) - (i.unit_price ?? 1 / 0)
  );
}
function ki(...e) {
  return {
    shown: e.flatMap((t) => t.shown),
    notVegetarian: e.flatMap((t) => t.notVegetarian),
    hidden: e.flatMap((t) => t.hidden)
  };
}
function Pi(e) {
  return e.filter((t) => D(t).product.promotion !== null);
}
function Si(e) {
  return e.filter((t) => t.equivalent?.product.promotion != null);
}
function kt(e) {
  return e.cart?.slots.find((t) => t.id === e.cart?.selected_slot_id);
}
function Re(e) {
  return e.cart?.slot_chosen ? kt(e) : void 0;
}
function zi(e, t) {
  const i = /* @__PURE__ */ new Map();
  for (const r of [...e].sort((s, n) => Date.parse(s.start) - Date.parse(n.start))) {
    const s = t.dayKey(r.start);
    i.set(s, [...i.get(s) ?? [], r]);
  }
  return [...i].map(([r, s]) => ({ key: r, slots: s }));
}
const te = {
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
  variant: "Variant",
  variants: "Variants",
  variants_of: "Variants of {name}",
  variant_add: "Add a variant",
  variant_remove: "Remove the variant",
  variant_for: "Variant of {name}",
  formats: "Other sizes at Picnic",
  similar: "Similar products",
  reload: "{version} installed: reload the page",
  format_add: "Take as a variant",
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
  product_details: "About the product",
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
}, Ci = {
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
  variant: "Variante",
  variants: "Variantes",
  variants_of: "Variantes de {name}",
  variant_add: "Ajouter une variante",
  variant_remove: "Retirer la variante",
  variant_for: "Variante de {name}",
  formats: "Autres formats chez Picnic",
  similar: "Produits similaires",
  reload: "{version} installée : rechargez la page",
  format_add: "Prendre comme variante",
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
  product_details: "Caractéristiques du produit",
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
}, Li = { en: te, fr: Ci };
function ge(e) {
  const t = Li[e.split("-")[0].toLowerCase()] ?? te;
  return (i, r = {}) => t[i].replace(/\{(\w+)\}/g, (s, n) => String(r[n] ?? s));
}
function ct(e, t, i, r, s = {}) {
  const n = new Intl.PluralRules(t).select(r) === "one" ? "one" : "other";
  return e(`${i}_${n}`, { ...s, count: r });
}
function qt(e, t) {
  const i = `error_${t?.code}`;
  return e(i in te ? i : "error_other");
}
function $(e, t = 24) {
  return a`<svg width=${t} height=${t} viewBox="0 0 24 24" aria-hidden="true">
    ${oi`<path d=${e}></path>`}
  </svg>`;
}
function A(e, t = "") {
  return a`<div class="photo ${t}">
    ${e ? a`<img src=${e} alt="" loading="lazy" decoding="async" />` : c}
  </div>`;
}
function Oi(e, t) {
  return a`${e.promotion !== null && e.old_price !== null ? a`<s>${t.money(e.old_price)}</s> ` : c}${t.money(e.price)}`;
}
function E(e, t) {
  const i = t.unitPrice(e);
  return a`<div class="muted">
      ${e.unit_quantity ? `${e.unit_quantity} · ` : c}<span class="price"
        >${Oi(e, t)}</span
      >
    </div>
    ${i ? a`<div class="muted">${i}</div>` : c}`;
}
function z(e, t) {
  const i = e.promotion === null ? null : t.promotion(e);
  return i === null ? c : a`<span class="chip">${i}</span>`;
}
function He(e, t) {
  return e.new ? a`<span class="chip">${t("new_product")}</span>` : c;
}
function M(e, t) {
  return e.available === !1 ? a`<span class="chip missing">${t("out_of_stock")}</span>` : c;
}
function F(e, { localize: t, state: i }) {
  const r = Gt(e, i);
  return r === null ? c : a`<span class="chip missing">${t(`kind_${r}`)}</span>`;
}
function ee(e, { state: t }) {
  const i = Jt(e, t);
  return i === null ? c : a`<span class="chip missing">${i}</span>`;
}
function Lt({ notVegetarian: e, hidden: t }, i, { format: r, localize: s }, n) {
  const o = e.length + t.length, l = t.length ? e.length ? "hidden_by_both" : "hidden_aisles" : "vegetarian";
  return o === 0 ? c : a`<div class="card row hidden-line">
        <div class="grow">
          <div>${ct(s, r.language, "hidden", o)}</div>
          <div class="muted">${s(l)}</div>
        </div>
        <button class="button soft" aria-pressed=${i ? "true" : "false"} @click=${n}>
          ${s(i ? "hide" : "show")}
        </button>
      </div>`;
}
function Ot({ notVegetarian: e, hidden: t }, i, { localize: r }, s) {
  if (!i)
    return c;
  const n = (o, l) => l.length ? a`<div class="section">${o} · ${l.length}</div>
          <div class="card">${l.map(s)}</div>` : c;
  return a`${n(r("not_vegetarian"), e)}
  ${n(r("hidden_aisles"), t)}`;
}
var Ei = Object.defineProperty, Mi = Object.getOwnPropertyDescriptor, ie = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Mi(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && Ei(t, i, s), s;
};
let vt = class extends b {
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
            <button aria-label=${this.closeLabel} @click=${this.close}>${$(ht)}</button>
          </header>
          <div class="content"><slot></slot></div>
          <footer><slot name="actions"></slot></footer>
        </div>
      </div>
    `;
  }
};
vt.styles = x`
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
ie([
  u({ type: String })
], vt.prototype, "heading", 2);
ie([
  u({ type: String })
], vt.prototype, "closeLabel", 2);
vt = ie([
  y("ph-dialog")
], vt);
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

  /* A line that unfolds what is under it. */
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
`, Et = x`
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
var Di = Object.defineProperty, ji = Object.getOwnPropertyDescriptor, se = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? ji(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && Di(t, i, s), s;
};
let gt = class extends b {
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
    const { format: r, localize: s } = this.ctx, n = [e.unit_quantity, r.unitPrice(e)].filter(Boolean);
    return a`
      <div class="row">
        ${A(e.image_url, "large")}
        <div class="grow">
          <div class="name two">${t > 1 ? `${t} × ` : ""}${e.name}</div>
          <div class="muted">${n.join(" · ")}</div>
          ${z(e, r)}
        </div>
        <div class="sum">
          <div class="name">${r.money(Ee(e, t))}</div>
          ${i ? a`<div class="muted">${i}</div>` : c}
          ${e.promotion !== null && e.old_price !== null ? a`<div class="muted">
                ${s("usually", { amount: r.money(e.old_price) })}
              </div>` : c}
        </div>
      </div>
    `;
  }
  async choose(e) {
    const { api: t, close: i, run: r } = this.ctx, s = this.item.equivalent.product.id;
    await r("equivalent", () => t.choose(this.item.product_id, s, e)) && i();
  }
};
gt.styles = [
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
se([
  u({ attribute: !1 })
], gt.prototype, "ctx", 2);
se([
  u({ attribute: !1 })
], gt.prototype, "item", 2);
gt = se([
  y("ph-equivalent-dialog")
], gt);
var Ti = Object.defineProperty, Ri = Object.getOwnPropertyDescriptor, Mt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Ri(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && Ti(t, i, s), s;
};
let Y = class extends b {
  constructor() {
    super(...arguments), this.sections = {}, this.addWord = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("form input");
      this.save(Te(this.ctx.state.hiding, t.value)), t.value = "";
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
      (r) => a`<span class="word">
                    ${r}
                    <button
                      class="round"
                      aria-label=${e("word_unhide", { word: r })}
                      @click=${() => this.save({ words: i.filter((s) => s !== r) })}
                    >
                      ${$(ht, 18)}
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
        <div class="card">${t.aisles.map((r) => this.renderAisle(r))}</div>
        <div slot="actions" class="actions">
          <button class="button" @click=${this.close}>${e("close")}</button>
        </div>
      </ph-dialog>
    `;
  }
  renderAisle(e) {
    const { localize: t, state: i } = this.ctx, { aisles: r, sections: s } = i.hiding, n = r.includes(e.id), o = this.opened === e.id, l = this.sections[e.id];
    return a`
      <div class="row option">
        <button
          class="grow expand"
          aria-expanded=${o ? "true" : "false"}
          aria-label=${t("aisle_open", { name: e.name })}
          @click=${() => this.open(e.id)}
        >
          <span class="grow">${e.name}</span>
          ${$(o ? Vt : It, 20)}
        </button>
        <button
          class="toggle"
          role="switch"
          aria-checked=${n ? "true" : "false"}
          aria-label=${e.name}
          @click=${() => this.save({
      aisles: n ? r.filter((d) => d !== e.id) : [...r, e.id]
    })}
        >
          <span class="switch"></span>
        </button>
      </div>
      ${o ? l ? l.map((d) => {
      const p = n || s.some((m) => m.id === d.id);
      return a`<button
                class="row sub"
                role="switch"
                aria-checked=${p ? "true" : "false"}
                ?disabled=${n}
                @click=${() => this.save({
        sections: p ? s.filter((m) => m.id !== d.id) : [...s, { ...d, aisle_id: e.id }]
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
    const { api: t, run: i, state: r } = this.ctx;
    i("hiding", () => t.setHiding({ ...r.hiding, ...e }));
  }
};
Y.styles = [
  w,
  Et,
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
Mt([
  u({ attribute: !1 })
], Y.prototype, "ctx", 2);
Mt([
  f()
], Y.prototype, "opened", 2);
Mt([
  f()
], Y.prototype, "sections", 2);
Y = Mt([
  y("ph-hidden-dialog")
], Y);
var Hi = Object.defineProperty, qi = Object.getOwnPropertyDescriptor, et = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? qi(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && Hi(t, i, s), s;
};
let j = class extends b {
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
          ${$(ht, 24)}
        </button>
        ${i ? a`<button
                class="round previous"
                aria-label=${e("photo_previous")}
                @click=${(r) => this.step(r, -1)}
              >
                ${$(Ie, 28)}
              </button>
              <button
                class="round next"
                aria-label=${e("photo_next")}
                @click=${(r) => this.step(r, 1)}
              >
                ${$(It, 28)}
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
j.styles = [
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
et([
  u({ attribute: !1 })
], j.prototype, "ctx", 2);
et([
  u({ attribute: !1 })
], j.prototype, "productId", 2);
et([
  u({ attribute: !1 })
], j.prototype, "fallback", 2);
et([
  f()
], j.prototype, "images", 2);
et([
  f()
], j.prototype, "index", 2);
j = et([
  y("ph-photo-viewer")
], j);
function Ui(e) {
  const t = e.split("**");
  return t.length % 2 === 0 && (t.push(`**${t.pop()}`), t.splice(-2, 2, t.slice(-2).join(""))), t.map((i, r) => ({ text: i, bold: r % 2 === 1 })).filter((i) => i.text !== "");
}
function $e(e) {
  return {
    id: e.id,
    name: e.name,
    price: e.price,
    price_ranges: [],
    old_price: null,
    promotion: null,
    unit_quantity: e.unit_quantity,
    unit_price: e.unit_price,
    unit: e.unit,
    available: null,
    new: !1,
    not_vegetarian: null,
    place: null,
    image_url: e.image_url
  };
}
var Ni = Object.defineProperty, Vi = Object.getOwnPropertyDescriptor, bt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Vi(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && Ni(t, i, s), s;
};
let Z = class extends b {
  constructor() {
    super(...arguments), this.formats = [], this.addToCart = async () => {
      const { api: e, localize: t, notify: i, run: r } = this.ctx, { id: s, name: n } = this.shown;
      await r(s, () => e.changeCart(s, 1)) && i(t("added_to_cart", { name: n }));
    };
  }
  render() {
    const { busy: e, format: t, localize: i, state: r } = this.ctx, s = this.shown, n = r.items.some((o) => o.product_id === s.id);
    return a`
      <div class="row">
        <button
          class="open"
          aria-label=${i("open_sheet", { name: s.name })}
          @click=${() => this.ctx.open({ kind: "product", product: s })}
        >
          ${A(s.image_url, "large")}
          <div class="grow">
            <div class="name two">${s.name}</div>
            ${E(s, t)} ${z(s, t)}
            ${He(s, i)} ${M(s, i)}
            ${F(s, this.ctx)} ${ee(s, this.ctx)}
          </div>
        </button>
        <button
          class="round star ${n ? "on" : ""}"
          aria-pressed=${n ? "true" : "false"}
          aria-label="${i(n ? "remove_from_list" : "add_to_list")} : ${s.name}"
          ?disabled=${e.has(s.id)}
          @click=${() => this.toggle(n)}
        >
          ${$(ke, 20)}
        </button>
        <button
          class="round"
          aria-label="${i("add_to_cart")} : ${s.name}"
          ?disabled=${e.has(s.id) || s.available === !1}
          @click=${this.addToCart}
        >
          ${$(lt, 22)}
        </button>
      </div>
      ${this.formats.length > 1 ? a`<div class="pills">
            ${this.formats.map(
      (o) => a`<button
                class="pill"
                aria-pressed=${o.id === s.id ? "true" : "false"}
                @click=${() => this.chosen = o.id}
              >
                ${o.unit_quantity ?? o.name}
              </button>`
    )}
          </div>` : c}
    `;
  }
  /** The size chosen among the pills, the first one until then. */
  get shown() {
    return this.formats.find((e) => e.id === this.chosen) ?? this.product;
  }
  async toggle(e) {
    const { api: t, localize: i, notify: r, run: s } = this.ctx, { id: n, name: o } = this.shown;
    await s(n, () => e ? t.remove(n) : t.add(n)) && !e && r(i("added_to_list", { name: o }));
  }
};
Z.styles = [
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

      .pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin: -6px 12px 10px 84px;
      }

      .pill {
        min-height: 32px;
        padding: 0 12px;
        border: none;
        border-radius: 16px;
        font: inherit;
        font-size: 13px;
        color: inherit;
        background: var(--ph-ground);
      }

      .pill[aria-pressed="true"] {
        font-weight: 500;
        color: color-mix(in srgb, var(--ph-primary) 80%, var(--primary-text-color, #212121));
        background: var(--ph-tint);
      }
    `
];
bt([
  u({ attribute: !1 })
], Z.prototype, "ctx", 2);
bt([
  u({ attribute: !1 })
], Z.prototype, "product", 2);
bt([
  u({ attribute: !1 })
], Z.prototype, "formats", 2);
bt([
  f()
], Z.prototype, "chosen", 2);
Z = bt([
  y("ph-product-row")
], Z);
var Ii = Object.defineProperty, Bi = Object.getOwnPropertyDescriptor, it = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Bi(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && Ii(t, i, s), s;
};
function be(e) {
  return Ui(e).map((t) => t.bold ? a`<b>${t.text}</b>` : t.text);
}
let T = class extends b {
  constructor() {
    super(...arguments), this.noAlternatives = !1, this.unfolded = /* @__PURE__ */ new Set();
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
              ${t.highlights.map((i) => a`<li>${be(i)}</li>`)}
            </ul>` : c}
      ${this.renderAllergens(t)} ${this.renderFolds(t)}
      ${this.noAlternatives ? c : this.renderAlternatives(t)}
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
      <div class="card">${i.map((r) => this.renderFold(r))}</div>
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
        <span class="grow">${e.title}</span>${$(Vt, 22)}
      </button>
      ${t ? a`<div class="folded">
              ${e.paragraphs.map((i) => a`<div class="text">${be(i)}</div>`)}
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
      (r) => Gt(r, t.state) === null && Jt(r, t.state) === null
    );
    return i.length ? a`
      <div class="section">${t.localize("alternatives")}</div>
      <div class="card">
        ${i.map((r) => a`<ph-product-row .ctx=${t} .product=${r}></ph-product-row>`)}
      </div>
    ` : c;
  }
  toggle(e) {
    const t = new Set(this.unfolded);
    t.delete(e) || t.add(e), this.unfolded = t;
  }
};
T.styles = [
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
it([
  u({ attribute: !1 })
], T.prototype, "ctx", 2);
it([
  u({ attribute: !1 })
], T.prototype, "productId", 2);
it([
  u({ type: Boolean })
], T.prototype, "noAlternatives", 2);
it([
  f()
], T.prototype, "sheet", 2);
it([
  f()
], T.prototype, "unfolded", 2);
T = it([
  y("ph-product-sheet")
], T);
var Fi = Object.defineProperty, Zi = Object.getOwnPropertyDescriptor, st = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Zi(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && Fi(t, i, s), s;
};
let R = class extends b {
  constructor() {
    super(...arguments), this.renaming = !1, this.zoomed = !1, this.sheetOpen = !1, this.toggleRename = async () => {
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
    const r = Math.max(0, e.daysSince(i));
    return a`<div class="muted last">
      ${r === 0 ? t("last_purchase_today") : ct(t, e.language, "last_purchase", r, {
      date: e.shortDate(i)
    })}
    </div>`;
  }
  render() {
    const { format: e, localize: t } = this.ctx, { product: i } = D(this.item);
    return a`
      <ph-dialog .heading=${this.item.name} .closeLabel=${t("close")}>
        <div class="row">
          <button
            class="zoom"
            aria-label=${t("photo_open")}
            @click=${() => this.zoomed = !0}
          >
            ${A(i.image_url, "large")}
          </button>
          <div class="grow">
            <div class="name two">${i.name}</div>
            ${E(i, e)}
            ${z(i, e)} ${M(i, t)}
            ${F(i, this.ctx)}
          </div>
          <button
            class="round"
            aria-label=${t("rename")}
            aria-expanded=${this.renaming ? "true" : "false"}
            @click=${this.toggleRename}
          >
            ${$(Ae, 22)}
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
        <div class="card">
          <button
            class="fold"
            aria-expanded=${this.sheetOpen ? "true" : "false"}
            @click=${() => this.sheetOpen = !this.sheetOpen}
          >
            <span class="grow">${t("product_details")}</span>${$(Vt, 22)}
          </button>
        </div>
        ${this.sheetOpen ? a`<ph-product-sheet
              .ctx=${this.ctx}
              .productId=${i.id}
              noAlternatives
            ></ph-product-sheet>` : c}
        ${this.renderVariants()}
        <div class="section">${t("substitutes")}</div>
        ${this.item.substitutes.map(
      (r, s) => this.renderSubstitute(r, s + 1)
    )}
        <button class="button soft back" @click=${this.addSubstitute}>
          ${$(lt, 20)}${t("substitute_add")}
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
  renderVariants() {
    const { api: e, busy: t, format: i, localize: r, open: s, run: n } = this.ctx, o = this.item.product_id, l = (d, p) => a`
      <div class="row substitute">
        ${A(d.image_url)}
        <div class="grow">
          <div class="name two">${d.name}</div>
          ${E(d, i)} ${z(d, i)}
          ${M(d, r)}
        </div>
        ${p}
      </div>
    `;
    return a`
      <div class="section">${r("variants")}</div>
      ${this.item.variants.map(
      (d) => l(
        d,
        a`<button
            class="round star"
            aria-label="${r("variant_remove")} : ${d.name}"
            ?disabled=${t.has("variant")}
            @click=${() => n("variant", () => e.removeVariant(o, d.id))}
          >
            ${$(ht, 20)}
          </button>`
      )
    )}
      <button
        class="button soft back"
        @click=${() => s({ kind: "substitute", id: o, take: !1, variant: !0 })}
      >
        ${$(lt, 20)}${r("variant_add")}
      </button>
      ${this.item.formats.length ? a`<div class="section">${r("formats")}</div>
            ${this.item.formats.map(
      (d) => l(
        d,
        a`<button
                  class="round"
                  aria-label="${r("format_add")} : ${d.unit_quantity ?? d.name}"
                  ?disabled=${t.has("variant")}
                  @click=${() => n("variant", () => e.addVariant(o, d.id))}
                >
                  ${$(lt, 22)}
                </button>`
      )
    )}` : c}
    `;
  }
  renderSubstitute(e, t) {
    const { api: i, busy: r, format: s, localize: n, run: o } = this.ctx;
    return a`
      <div class="row substitute">
        <span class="rank">${t}</span>
        ${A(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${E(e, s)} ${M(e, n)}
          ${F(e, this.ctx)}
        </div>
        <button
          class="round star"
          aria-label="${n("substitute_remove")} : ${e.name}"
          ?disabled=${r.has("substitute")}
          @click=${() => o("substitute", () => i.removeSubstitute(this.item.product_id, e.id))}
        >
          ${$(ht, 20)}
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
R.styles = [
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
st([
  u({ attribute: !1 })
], R.prototype, "ctx", 2);
st([
  u({ attribute: !1 })
], R.prototype, "item", 2);
st([
  f()
], R.prototype, "renaming", 2);
st([
  f()
], R.prototype, "zoomed", 2);
st([
  f()
], R.prototype, "sheetOpen", 2);
R = st([
  y("ph-item-dialog")
], R);
var Wi = Object.defineProperty, Ki = Object.getOwnPropertyDescriptor, rt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Ki(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && Wi(t, i, s), s;
};
let H = class extends b {
  constructor() {
    super(...arguments), this.hiding = !1, this.zoomed = !1, this.toggleHiding = async () => {
      if (this.hiding = !this.hiding, !this.hiding || this.place !== void 0)
        return;
      const { api: e, run: t, state: i } = this.ctx, { id: r } = this.product;
      await t(`place ${r}`, async () => {
        const n = (await e.sheet(r)).place, o = n && i.aisles.find((d) => d.id === n.aisle_id);
        if (!n || !o) {
          this.place = null;
          return;
        }
        const l = await e.sections(o.id);
        this.place = { aisle: o, section: l.find((d) => d.id === n.section_id) };
      }) || (this.place = null);
    }, this.addWord = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("#word");
      this.save(Te(this.ctx.state.hiding, t.value));
    }, this.addToCart = async () => {
      const { api: e, localize: t, notify: i, run: r } = this.ctx, { id: s, name: n } = this.product;
      await r(s, () => e.changeCart(s, 1)) && i(t("added_to_cart", { name: n }));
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
    const { busy: e, format: t, localize: i, state: r } = this.ctx, s = this.product, n = r.items.some((o) => o.product_id === s.id);
    return a`
      <ph-dialog .heading=${i("sheet")} .closeLabel=${i("close")}>
        <div class="row">
          <button
            class="zoom"
            aria-label=${i("photo_open")}
            @click=${() => this.zoomed = !0}
          >
            ${A(s.image_url, "large")}
          </button>
          <div class="grow">
            <div class="name two">${s.name}</div>
            ${E(s, t)}
            ${z(s, t)} ${He(s, i)}
            ${M(s, i)} ${F(s, this.ctx)}
            ${ee(s, this.ctx)}
          </div>
          <button
            class="round"
            aria-label=${i("hide_menu")}
            aria-expanded=${this.hiding ? "true" : "false"}
            @click=${this.toggleHiding}
          >
            ${$(Ae, 22)}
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
            ${$(n ? ke : Fe, 20)}${i(n ? "kept" : "keep")}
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
    const { localize: e, state: t } = this.ctx, { aisles: i, sections: r } = t.hiding, s = this.place, n = !!s && i.includes(s.aisle.id), o = s?.section, l = !!o && r.some((d) => d.id === o.id);
    return a`
      <div class="section">${e("hide")}</div>
      <div class="card">
        ${s === void 0 ? a`<div class="muted empty">${e("loading")}</div>` : s === null ? c : a`${o ? a`<button
                      class="row option"
                      role="switch"
                      aria-checked=${n || l ? "true" : "false"}
                      ?disabled=${n}
                      @click=${() => this.save({
      sections: l ? r.filter((d) => d.id !== o.id) : [...r, { ...o, aisle_id: s.aisle.id }]
    })}
                    >
                      <span class="grow">${e("hide_section", { name: o.name })}</span>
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
                .value=${yi(this.product.name)}
              />
            </div>
            <button class="button soft">${e("hide")}</button>
          </div>
        </form>
      </div>
    `;
  }
  save(e) {
    const { api: t, run: i, state: r } = this.ctx;
    i("hiding", () => t.setHiding({ ...r.hiding, ...e }));
  }
  async toggle(e) {
    const { api: t, localize: i, notify: r, run: s } = this.ctx, { id: n, name: o } = this.product;
    await s(n, () => e ? t.remove(n) : t.add(n)) && !e && r(i("added_to_list", { name: o }));
  }
};
H.styles = [
  w,
  Et,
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
rt([
  u({ attribute: !1 })
], H.prototype, "ctx", 2);
rt([
  u({ attribute: !1 })
], H.prototype, "product", 2);
rt([
  f()
], H.prototype, "hiding", 2);
rt([
  f()
], H.prototype, "place", 2);
rt([
  f()
], H.prototype, "zoomed", 2);
H = rt([
  y("ph-product-dialog")
], H);
var Xi = Object.defineProperty, Yi = Object.getOwnPropertyDescriptor, re = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Yi(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && Xi(t, i, s), s;
};
let $t = class extends b {
  render() {
    const { format: e, localize: t, state: i } = this.ctx, r = Re(i), s = kt(i), n = zi(i.cart?.slots ?? [], e), o = n.find((l) => l.key === this.day) ?? n.find((l) => l.slots.some((d) => d.id === s?.id)) ?? n[0];
    return a`
      <ph-dialog .heading=${t("slot_title")} .closeLabel=${t("close")}>
        ${o ? a`
              <div class="days">
                ${n.map(
      (l) => a`<button
                    class="day"
                    aria-pressed=${l === o ? "true" : "false"}
                    @click=${() => this.day = l.key}
                  >
                    ${e.weekday(l.slots[0].start)}<b
                      >${e.dayNumber(l.slots[0].start)}</b
                    >
                  </button>`
    )}
              </div>
              ${o.slots[0].cut_off ? a`<div class="muted">
                    ${t("order_before", {
      when: e.weekdayAndTime(o.slots[0].cut_off)
    })}
                  </div>` : c}
              <div class="slots" role="radiogroup" aria-label=${t("slot_title")}>
                ${o.slots.map((l) => this.renderSlot(l, l.id === r?.id))}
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
    const { busy: i, format: r, localize: s } = this.ctx;
    return a`
      <button
        class="slot"
        role="radio"
        aria-checked=${t ? "true" : "false"}
        ?disabled=${!e.available || i.has("slot")}
        @click=${() => this.choose(e, t)}
      >
        <span class="radio"></span>
        <span class="grow">${r.window(e)}</span>
        <span class="muted">${e.available ? r.duration(e) : s("slot_full")}</span>
      </button>
    `;
  }
  async choose(e, t) {
    const { api: i, close: r, run: s } = this.ctx;
    (t || await s("slot", () => i.chooseSlot(e.id))) && r();
  }
};
$t.styles = [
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
re([
  u({ attribute: !1 })
], $t.prototype, "ctx", 2);
re([
  f()
], $t.prototype, "day", 2);
$t = re([
  y("ph-slot-dialog")
], $t);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Gi = { CHILD: 2 }, Ji = (e) => (...t) => ({ _$litDirective$: e, values: t });
let Qi = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, i, r) {
    this._$Ct = t, this._$AM = i, this._$Ci = r;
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
const { I: ts } = ui, _e = (e) => e, xe = () => document.createComment(""), at = (e, t, i) => {
  const r = e._$AA.parentNode, s = t === void 0 ? e._$AB : t._$AA;
  if (i === void 0) {
    const n = r.insertBefore(xe(), s), o = r.insertBefore(xe(), s);
    i = new ts(n, o, e, e.options);
  } else {
    const n = i._$AB.nextSibling, o = i._$AM, l = o !== e;
    if (l) {
      let d;
      i._$AQ?.(e), i._$AM = e, i._$AP !== void 0 && (d = e._$AU) !== o._$AU && i._$AP(d);
    }
    if (n !== s || l) {
      let d = i._$AA;
      for (; d !== n; ) {
        const p = _e(d).nextSibling;
        _e(r).insertBefore(d, s), d = p;
      }
    }
  }
  return i;
}, N = (e, t, i = e) => (e._$AI(t, i), e), es = {}, is = (e, t = es) => e._$AH = t, ss = (e) => e._$AH, Ut = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ye = (e, t, i) => {
  const r = /* @__PURE__ */ new Map();
  for (let s = t; s <= i; s++) r.set(e[s], s);
  return r;
}, W = Ji(class extends Qi {
  constructor(e) {
    if (super(e), e.type !== Gi.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e, t, i) {
    let r;
    i === void 0 ? i = t : t !== void 0 && (r = t);
    const s = [], n = [];
    let o = 0;
    for (const l of e) s[o] = r ? r(l, o) : o, n[o] = i(l, o), o++;
    return { values: n, keys: s };
  }
  render(e, t, i) {
    return this.dt(e, t, i).values;
  }
  update(e, [t, i, r]) {
    const s = ss(e), { values: n, keys: o } = this.dt(t, i, r);
    if (!Array.isArray(s)) return this.ut = o, n;
    const l = this.ut ??= [], d = [];
    let p, m, h = 0, v = s.length - 1, g = 0, _ = n.length - 1;
    for (; h <= v && g <= _; ) if (s[h] === null) h++;
    else if (s[v] === null) v--;
    else if (l[h] === o[g]) d[g] = N(s[h], n[g]), h++, g++;
    else if (l[v] === o[_]) d[_] = N(s[v], n[_]), v--, _--;
    else if (l[h] === o[_]) d[_] = N(s[h], n[_]), at(e, d[_ + 1], s[h]), h++, _--;
    else if (l[v] === o[g]) d[g] = N(s[v], n[g]), at(e, s[h], s[v]), v--, g++;
    else if (p === void 0 && (p = ye(o, g, _), m = ye(l, h, v)), p.has(l[h])) if (p.has(l[v])) {
      const L = m.get(o[g]), Rt = L !== void 0 ? s[L] : null;
      if (Rt === null) {
        const ne = at(e, s[h]);
        N(ne, n[g]), d[g] = ne;
      } else d[g] = N(Rt, n[g]), at(e, s[h], Rt), s[L] = null;
      g++;
    } else Ut(s[v]), v--;
    else Ut(s[h]), h++;
    for (; g <= _; ) {
      const L = at(e, d[_ + 1]);
      N(L, n[g]), d[g++] = L;
    }
    for (; h <= v; ) {
      const L = s[h++];
      L !== null && Ut(L);
    }
    return this.ut = o, is(e, d), B;
  }
});
var rs = Object.defineProperty, ns = Object.getOwnPropertyDescriptor, C = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? ns(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && rs(t, i, s), s;
};
let P = class extends b {
  constructor() {
    super(...arguments), this.take = !1, this.variant = !1, this.similar = [], this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.renderProduct = (e) => {
      const { busy: t, format: i, localize: r } = this.ctx, s = this.variant && this.item.variants.some((n) => n.id === e.id);
      return a`
      <div class="row">
        ${A(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${E(e, i)} ${z(e, i)}
          ${M(e, r)} ${F(e, this.ctx)}
          ${ee(e, this.ctx)}
        </div>
        <button
          class="round ${s ? "added" : ""}"
          aria-label="${r(
        s ? "variant_remove" : this.variant ? "variant_add" : "substitute_add"
      )} : ${e.name}"
          aria-pressed=${this.variant ? s ? "true" : "false" : c}
          ?disabled=${t.has("substitute") || this.take && e.available === !1}
          @click=${() => s ? this.takeBack(e) : this.choose(e)}
        >
          ${$(s ? Ve : lt, 22)}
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
    this.sizes = [...this.item.formats], this.ctx.run("candidates", async () => {
      this.family = await this.ctx.api.candidates(this.item.product_id);
    }), this.ctx.run("similar", async () => {
      this.similar = (await this.ctx.api.sheet(this.item.product_id)).alternatives;
    });
  }
  render() {
    const { localize: e } = this.ctx;
    return a`
      <ph-dialog
        .heading=${e(this.variant ? "variant_for" : "substitute_for", {
      name: this.item.name
    })}
        .closeLabel=${e("close")}
      >
        <form role="search" @submit=${this.submit}>
          <div class="field">
            ${$(Bt, 20)}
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
    const { busy: e, localize: t } = this.ctx, i = this.variant ? this.sizes ?? this.item.formats : [], r = this.found ?? [...i, ...this.similar, ...this.family ?? []];
    if (e.has("substitutes") || e.has("candidates"))
      return a`<div class="empty">${t("loading")}</div>`;
    const s = /* @__PURE__ */ new Set([
      this.item.product_id,
      ...(this.variant ? [] : this.item.substitutes).map((d) => d.id)
    ]), n = r.filter(
      (d, p) => !s.has(d.id) && r.findIndex((m) => m.id === d.id) === p
    ), o = ft(n, this.ctx.state), { shown: l } = o;
    return n.length === 0 ? a`<div class="empty">
        ${t(this.found ? "search_nothing" : "substitute_none")}
      </div>` : a`
      ${this.found ? W(l, (d) => d.id, this.renderProduct) : this.renderSections(l, i)}
      ${Lt(o, this.showAll, this.ctx, this.toggle)}
      ${Ot(o, this.showAll, this.ctx, this.renderProduct)}
    `;
  }
  /** What is proposed, by where it comes from: other sizes, Picnic's similar products, the same family. */
  renderSections(e, t) {
    const { localize: i } = this.ctx, r = (l) => new Set(l.map((d) => d.id)), s = r(t), n = r(this.similar);
    return [
      [i("formats"), e.filter((l) => s.has(l.id))],
      [
        i("similar"),
        e.filter((l) => !s.has(l.id) && n.has(l.id))
      ],
      [
        i("same_family"),
        e.filter((l) => !s.has(l.id) && !n.has(l.id))
      ]
    ].map(
      ([l, d]) => d.length ? a`<div class="section">${l}</div>
            ${W(d, (p) => p.id, this.renderProduct)}` : c
    );
  }
  async choose(e) {
    const { api: t, close: i, open: r, run: s } = this.ctx, n = this.item.product_id;
    if (this.variant) {
      await s("substitute", () => t.addVariant(n, e.id));
      return;
    }
    await s("substitute", async () => {
      await t.addSubstitute(n, e.id), this.take && await t.takeSubstitute(n, e.id);
    }) && (this.take ? i() : r({ kind: "item", id: n }));
  }
  takeBack(e) {
    const { api: t, run: i } = this.ctx;
    i("substitute", () => t.removeVariant(this.item.product_id, e.id));
  }
};
P.styles = [
  w,
  Et,
  x`
      form {
        display: flex;
        padding: 12px 0 0;
      }

      .section {
        margin-left: 0;
      }

      .round.added {
        color: var(--ph-on-primary);
        background: var(--ph-primary);
      }

      .row:not(.hidden-line) {
        min-height: 76px;
        padding: 8px 0;
        border-top: 1px solid var(--ph-divider);
      }
    `
];
C([
  u({ attribute: !1 })
], P.prototype, "ctx", 2);
C([
  u({ attribute: !1 })
], P.prototype, "item", 2);
C([
  u({ type: Boolean })
], P.prototype, "take", 2);
C([
  u({ type: Boolean })
], P.prototype, "variant", 2);
C([
  f()
], P.prototype, "family", 2);
C([
  f()
], P.prototype, "similar", 2);
C([
  f()
], P.prototype, "sizes", 2);
C([
  f()
], P.prototype, "found", 2);
C([
  f()
], P.prototype, "showAll", 2);
P = C([
  y("ph-substitute-dialog")
], P);
class os {
  constructor(t) {
    this.hass = t, this.refresh = () => this.send("refresh"), this.setVegetarian = (i) => this.send("vegetarian", { vegetarian: i }), this.setHiding = (i) => this.send("hiding", { ...i }), this.sections = (i) => this.send("sections", { aisle_id: i }), this.readCart = () => this.send("cart"), this.fillCart = () => this.send("cart/fill"), this.promotions = () => this.send("promotions"), this.newProducts = () => this.send("new"), this.search = (i) => this.send("search", { term: i }), this.sheet = (i) => this.send("product", { product_id: i }), this.add = (i) => this.send("list/add", { product_id: i }), this.remove = (i) => this.send("list/remove", { product_id: i }), this.update = (i, r) => this.send("list/update", { product_id: i, ...r }), this.choose = (i, r, s) => this.send("equivalent/choose", { product_id: i, equivalent_id: r, choice: s }), this.undo = (i) => this.send("equivalent/undo", { product_id: i }), this.candidates = (i) => this.send("substitute/candidates", { product_id: i }), this.addSubstitute = (i, r) => this.send("substitute/add", { product_id: i, other_id: r }), this.removeSubstitute = (i, r) => this.send("substitute/remove", { product_id: i, other_id: r }), this.takeSubstitute = (i, r) => this.send("substitute/take", { product_id: i, other_id: r }), this.addVariant = (i, r) => this.send("variant/add", { product_id: i, other_id: r }), this.removeVariant = (i, r) => this.send("variant/remove", { product_id: i, other_id: r }), this.chooseVariant = (i, r) => this.send("variant/choose", { product_id: i, other_id: r }), this.changeCart = (i, r) => this.send("cart/change", { product_id: i, change: r }), this.chooseSlot = (i) => this.send("slot", { slot_id: i });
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
class we {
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
    const i = Math.round((Date.parse(t.end) - Date.parse(t.start)) / 6e4), r = Math.floor(i / 60), s = i % 60;
    return r === 0 ? `${s} min` : s === 0 ? `${r} h` : `${r} h ${String(s).padStart(2, "0")}`;
  }
  /** "20 nov." */
  shortDate(t) {
    return this.date(t, { day: "numeric", month: "short" });
  }
  /** How many days, at home, from a moment to now: 0 on the same day. */
  daysSince(t, i = Date.now()) {
    const r = (s) => Date.parse(`${s}T00:00:00Z`);
    return Math.round(
      (r(this.dayKey(new Date(i).toISOString())) - r(this.dayKey(t))) / 864e5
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
var as = Object.defineProperty, ls = Object.getOwnPropertyDescriptor, nt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? ls(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && as(t, i, s), s;
};
const ds = 99;
let q = class extends b {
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
        ?disabled=${this.disabled || this.value >= ds}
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
q.styles = x`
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
nt([
  u({ type: Number })
], q.prototype, "value", 2);
nt([
  u({ type: Number })
], q.prototype, "min", 2);
nt([
  u({ type: Boolean })
], q.prototype, "disabled", 2);
nt([
  u({ type: String })
], q.prototype, "lessLabel", 2);
nt([
  u({ type: String })
], q.prototype, "moreLabel", 2);
q = nt([
  y("ph-stepper")
], q);
var cs = Object.defineProperty, hs = Object.getOwnPropertyDescriptor, qe = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? hs(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && cs(t, i, s), s;
};
let Pt = class extends b {
  render() {
    const { localize: e, state: t } = this.ctx;
    return t.cart ? t.cart.articles.length === 0 ? a`<div class="empty">${e("empty_cart")}</div>` : a`
      <div class="section">${e("cart")} · ${t.cart.total_count ?? ""}</div>
      <div class="card">
        ${W(
      t.cart.articles,
      // A gift can be the same product as one that was bought.
      (i) => `${i.id}${i.fixed ? "-gift" : ""}`,
      (i) => this.renderArticle(i)
    )}
      </div>
    ` : a`<div class="empty">${e("loading")}</div>`;
  }
  renderArticle(e) {
    const { format: t, localize: i, open: r } = this.ctx;
    return a`
      <div class="row">
        <button
          class="open"
          aria-label=${i("open_sheet", { name: e.name })}
          @click=${() => r({ kind: "product", product: $e(e) })}
        >
          ${A(e.image_url)}
          <div class="grow">
            <div class="name two">${e.name}</div>
            <div class="muted one-line">
              ${[e.unit_quantity, t.money(e.price)].filter(Boolean).join(" · ")}
            </div>
            ${e.unit_price === null ? c : a`<div class="muted">${t.unitPrice($e(e))}</div>`}
            ${e.promotion ? a`<span class="chip">${e.promotion}</span>` : c}
          </div>
        </button>
        ${e.fixed ? a`<span class="muted times">× ${e.quantity}</span>` : this.renderStepper(e)}
      </div>
    `;
  }
  renderStepper(e) {
    const { api: t, busy: i, localize: r, run: s } = this.ctx;
    return a`
      <ph-stepper
        .value=${e.quantity}
        .min=${0}
        .disabled=${i.has(e.id)}
        .lessLabel=${r("less", { name: e.name })}
        .moreLabel=${r("plus", { name: e.name })}
        @step=${(n) => s(e.id, () => t.changeCart(e.id, n.detail))}
      ></ph-stepper>
    `;
  }
};
Pt.styles = [
  w,
  x`
      .times {
        padding: 0 10px;
      }
    `
];
qe([
  u({ attribute: !1 })
], Pt.prototype, "ctx", 2);
Pt = qe([
  y("ph-cart-view")
], Pt);
var ps = Object.defineProperty, us = Object.getOwnPropertyDescriptor, Ue = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? us(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && ps(t, i, s), s;
};
let St = class extends b {
  render() {
    const { state: e, localize: t } = this.ctx;
    return e.items.length === 0 ? a`<div class="empty">${t("empty_list")}</div>` : xi(e.items, e.aisles).map(
      (i) => a`
        <div class="section">${i.aisle?.name ?? t("other_aisle")}</div>
        <div class="card">
          ${W(
        i.items,
        (r) => r.product_id,
        (r) => this.renderItem(r)
      )}
        </div>
      `
    );
  }
  renderItem(e) {
    const { change: t, format: i, localize: r, open: s } = this.ctx, { product: n, quantity: o } = D(e);
    return a`
      <div>
        <div
          class="row ${e.selected ? "" : "off"} ${e.out_of_stock ? "missing" : ""}"
        >
          <label class="tick">
            <input
              type="checkbox"
              aria-label=${r("select", { name: e.name })}
              .checked=${e.selected}
              @change=${(l) => t(e, { selected: l.target.checked })}
            />
          </label>
          <button class="open" @click=${() => s({ kind: "item", id: e.product_id })}>
            ${A(n.image_url)}
            <div class="grow">
              <div class="name">${e.name}</div>
              ${E(n, i)} ${z(n, i)}
              ${e.out_of_stock ? M(n, r) : this.renderSwap(e)}
              ${F(n, this.ctx)}
            </div>
          </button>
          ${e.selected ? a`<ph-stepper
                .value=${o}
                .lessLabel=${r("less", { name: e.name })}
                .moreLabel=${r("plus", { name: e.name })}
                @step=${(l) => t(e, Me(e, l.detail))}
              ></ph-stepper>` : a`<span class="muted times">× ${o}</span>`}
        </div>
        ${e.selected && e.variants.length ? this.renderVariants(e) : c}
        ${e.selected && e.proposal ? this.renderProposal(e, e.proposal) : c}
      </div>
    `;
  }
  renderSwap({ swap: e }) {
    const { localize: t } = this.ctx;
    return e ? e.for_stock ? a`<span class="chip missing">${t("substitute")}</span>` : a`<span class="chip">${t("this_time")}</span>` : c;
  }
  /** One sub-line per variant, with its price per unit: a touch takes it from now on. */
  renderVariants(e) {
    const { api: t, busy: i, format: r, localize: s, run: n } = this.ctx, o = e.product_id;
    return a`
      <div class="variants" role="radiogroup" aria-label=${s("variants_of", { name: e.name })}>
        ${Ai(e).map((l, d, p) => {
      const m = l.id === o, h = [r.money(l.price), r.unitPrice(l)], v = m ? null : this.difference(l, e.product);
      return a`<button
            class="variant"
            role="radio"
            aria-checked=${m ? "true" : "false"}
            ?disabled=${i.has(o)}
            @click=${() => m || n(o, () => t.chooseVariant(o, l.id))}
          >
            <span class="radio"></span>
            ${A(l.image_url, "small")}
            <div class="grow">
              <div class="name one-line">${wi(l, p)}</div>
              <div class="muted one-line">${h.filter(Boolean).join(" · ")}</div>
              ${z(l, r)}
            </div>
            ${v ? a`<span class="difference">${v}</span>` : c}
          </button>`;
    })}
      </div>
    `;
  }
  /** "+0,60 €" or "−0,30 €" against what is bought now; nothing when one price is not known. */
  difference(e, t) {
    const { format: i } = this.ctx;
    return e.price === null || t.price === null || e.price === t.price ? null : e.price > t.price ? `+${i.money(e.price - t.price)}` : i.less(t.price - e.price);
  }
  /** Out of stock: a variant or a substitute is taken at once, the closest one is to be confirmed. */
  renderProposal(e, t) {
    const { api: i, busy: r, format: s, localize: n, open: o, run: l } = this.ctx, { product: d, quantity: p, chosen: m } = t, h = e.product_id, v = `${p > 1 ? `${p} × ` : ""}${s.money(d.price)}`;
    return a`
      <div class="equivalent">
        ${A(d.image_url, "small")}
        <div class="grow">
          <div class="name">${d.name}</div>
          <div class="muted one-line">
            ${[
      m ? e.variants.some((g) => g.id === d.id) ? `${n("variant")} · ${d.unit_quantity ?? ""}` : d.unit_quantity : n("closest"),
      v
    ].filter(Boolean).join(" · ")}
          </div>
        </div>
        <button
          class="button soft"
          ?disabled=${r.has(h)}
          @click=${() => m ? l(h, () => i.takeSubstitute(h, d.id)) : o({ kind: "substitute", id: h, take: !0 })}
        >
          ${n(m ? "take" : "pick")}
        </button>
      </div>
    `;
  }
};
St.styles = [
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

      .variants {
        margin: -4px 12px 10px 44px;
      }

      .variant {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        min-height: 48px;
        padding: 4px 8px;
        border: none;
        border-radius: 12px;
        font: inherit;
        color: inherit;
        text-align: left;
        background: none;
      }

      .variant[aria-checked="true"] {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
      }

      .variant .name {
        font-size: 14px;
      }

      .variant .muted {
        font-size: 13px;
      }

      .variant .difference {
        flex: none;
        font-size: 13px;
        color: var(--ph-muted);
      }

      .radio {
        width: 20px;
        height: 20px;
        flex: none;
        border: 2px solid var(--ph-muted);
        border-radius: 50%;
      }

      [aria-checked="true"] > .radio {
        border: 6px solid var(--ph-primary);
      }
    `
];
Ue([
  u({ attribute: !1 })
], St.prototype, "ctx", 2);
St = Ue([
  y("ph-list-view")
], St);
var ms = Object.defineProperty, fs = Object.getOwnPropertyDescriptor, Dt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? fs(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && ms(t, i, s), s;
};
let G = class extends b {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.productRow = (e) => a`<ph-product-row .ctx=${this.ctx} .product=${e}></ph-product-row>`, this.groupRow = (e) => a`<ph-product-row
      .ctx=${this.ctx}
      .product=${e[0]}
      .formats=${e}
    ></ph-product-row>`;
  }
  willUpdate(e) {
    const { refreshed_at: t, vegetarian: i, hiding: r } = this.ctx.state, s = r.aisles.length + r.sections.length > 0, n = `${t} ${i} ${s}`;
    e.has("ctx") && this.reading !== n && (this.reading = n, this.load());
  }
  async load() {
    await this.ctx.run(`new ${this.reading}`, async () => {
      this.products = await this.ctx.api.newProducts();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, { sections: i = [], others: r = [] } = this.products ?? {};
    if (i.length + r.length === 0)
      return a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "new_none")}
      </div>`;
    const s = ft(i, t), n = ft(r, t), o = ki(s, n);
    return a`
      ${this.renderProducts(e("new_in_sections"), s.shown)}
      ${this.renderProducts(e("new_others"), n.shown)}
      ${Lt(o, this.showAll, this.ctx, this.toggle)}
      ${Ot(o, this.showAll, this.ctx, this.productRow)}
    `;
  }
  renderProducts(e, t) {
    const i = Qt(t);
    return i.length ? a`<div class="section">${e} · ${i.length}</div>
          <div class="card">
            ${W(i, (r) => r[0].id, this.groupRow)}
          </div>` : c;
  }
};
G.styles = w;
Dt([
  u({ attribute: !1 })
], G.prototype, "ctx", 2);
Dt([
  f()
], G.prototype, "products", 2);
Dt([
  f()
], G.prototype, "showAll", 2);
G = Dt([
  y("ph-new-view")
], G);
var vs = Object.defineProperty, gs = Object.getOwnPropertyDescriptor, jt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? gs(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && vs(t, i, s), s;
};
let J = class extends b {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.productRow = (e) => a`<ph-product-row .ctx=${this.ctx} .product=${e}></ph-product-row>`, this.groupRow = (e) => a`<ph-product-row
      .ctx=${this.ctx}
      .product=${e[0]}
      .formats=${e}
    ></ph-product-row>`;
  }
  willUpdate(e) {
    const { refreshed_at: t, vegetarian: i, hiding: r } = this.ctx.state, s = r.aisles.length + r.sections.length > 0, n = `${t} ${i} ${s}`;
    e.has("ctx") && this.reading !== n && (this.reading = n, this.load());
  }
  async load() {
    await this.ctx.run(`promotions ${this.reading}`, async () => {
      this.products = await this.ctx.api.promotions();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, i = Pi(t.items), r = Si(t.items), s = /* @__PURE__ */ new Set([
      ...i.map((d) => D(d).product.id),
      ...r.map((d) => d.equivalent?.product.id)
    ]), n = (this.products ?? []).filter((d) => !s.has(d.id)), o = ft(n, t), l = Qt(o.shown);
    return n.length + i.length + r.length === 0 ? a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "promo_none")}
      </div>` : a`
      ${i.length ? a`<div class="section">${e("promo_in_list")} · ${i.length}</div>
            <div class="card">${i.map((d) => this.renderMine(d))}</div>` : c}
      ${r.length ? a`<div class="section">${e("promo_cheaper")} · ${r.length}</div>
            <div class="card">${r.map((d) => this.renderCheaper(d))}</div>` : c}
      ${l.length ? a`<div class="section">${e("promo_all")} · ${l.length}</div>
            <div class="card">
              ${W(l, (d) => d[0].id, this.groupRow)}
            </div>` : c}
      ${Lt(o, this.showAll, this.ctx, this.toggle)}
      ${Ot(o, this.showAll, this.ctx, this.productRow)}
    `;
  }
  renderMine(e) {
    const { change: t, format: i, localize: r } = this.ctx, { product: s, quantity: n } = D(e), o = e.selected ? n : 0;
    return a`
      <div class="row">
        ${A(s.image_url)}
        <div class="grow">
          <div class="name">${e.name}</div>
          ${E(s, i)} ${z(s, i)}
          ${M(s, r)} ${F(s, this.ctx)}
        </div>
        <ph-stepper
          .value=${o}
          .min=${0}
          .lessLabel=${r("less", { name: e.name })}
          .moreLabel=${r("plus", { name: e.name })}
          @step=${(l) => t(e, Me(e, l.detail))}
        ></ph-stepper>
      </div>
    `;
  }
  renderCheaper(e) {
    const { format: t, localize: i, open: r } = this.ctx, s = e.equivalent, { product: n, saving: o, percent: l } = s;
    return a`
      <div class="row">
        ${A(n.image_url)}
        <div class="grow">
          <div class="name">${n.name}</div>
          <div class="muted one-line">${i("instead_of", { name: e.name })}</div>
          ${z(n, t)}
        </div>
        <button
          class="button soft"
          @click=${() => r({ kind: "equivalent", id: e.product_id })}
        >
          ${o !== null && o > 0 ? t.less(o) : t.percentLess(l)}
        </button>
      </div>
    `;
  }
};
J.styles = w;
jt([
  u({ attribute: !1 })
], J.prototype, "ctx", 2);
jt([
  f()
], J.prototype, "products", 2);
jt([
  f()
], J.prototype, "showAll", 2);
J = jt([
  y("ph-promotions-view")
], J);
var $s = Object.defineProperty, bs = Object.getOwnPropertyDescriptor, Tt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? bs(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && $s(t, i, s), s;
};
let Q = class extends b {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.productRow = (e) => a`<ph-product-row .ctx=${this.ctx} .product=${e}></ph-product-row>`, this.groupRow = (e) => a`<ph-product-row
      .ctx=${this.ctx}
      .product=${e[0]}
      .formats=${e}
    ></ph-product-row>`, this.submit = (e) => {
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
          ${$(Ne)}
        </button>
        <div class="field">
          ${$(Bt, 20)}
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
    const i = ft(this.products, this.ctx.state), { shown: r } = i;
    return a`
      ${r.length ? a`<div class="card">
            ${W(Qt(r), (s) => s[0].id, this.groupRow)}
          </div>` : c}
      ${Lt(i, this.showAll, this.ctx, this.toggle)}
      ${Ot(i, this.showAll, this.ctx, this.productRow)}
    `;
  }
};
Q.styles = [
  w,
  Et,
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
Tt([
  u({ attribute: !1 })
], Q.prototype, "ctx", 2);
Tt([
  f()
], Q.prototype, "products", 2);
Tt([
  f()
], Q.prototype, "showAll", 2);
Q = Tt([
  y("ph-search-view")
], Q);
var _s = Object.defineProperty, xs = Object.getOwnPropertyDescriptor, S = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? xs(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (s = (r ? o(t, i, s) : o(s)) || s);
  return r && s && _s(t, i, s), s;
};
const ys = ["my_list", "promotions", "new_products", "cart"], _t = "picnicHaOverlay", ws = 5e3;
let k = class extends b {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "my_list", this.searching = !1, this.menu = !1, this.busy = /* @__PURE__ */ new Set(), this.asked = /* @__PURE__ */ new Map(), this.api = new os(() => this.hass), this.localize = ge("en"), this.format = new we("en", "UTC"), this.restart = () => {
      this.stop(), this.start();
    }, this.run = async (e, t) => {
      if (this.busy.has(e))
        return !1;
      this.busy = /* @__PURE__ */ new Set([...this.busy, e]);
      try {
        return await t(), !0;
      } catch (i) {
        return this.notify(qt(this.localize, i)), !1;
      } finally {
        this.busy = new Set([...this.busy].filter((i) => i !== e));
      }
    }, this.change = async (e, t) => {
      const i = e.product_id, r = { selected: e.selected, quantity: D(e).quantity, ...t };
      this.asked = new Map(this.asked).set(i, r);
      try {
        await this.api.update(i, t);
      } catch (s) {
        this.notify(qt(this.localize, s));
      } finally {
        this.asked.get(i) === r && (this.asked = new Map([...this.asked].filter(([s]) => s !== i)));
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
      this.searching && this.dialog === void 0 ? history.pushState({ ...history.state, [_t]: !0 }, "") : this.borrowStep(), this.dialog = e;
    }, this.openSearch = () => {
      this.borrowStep(), this.searching = !0;
    }, this.close = () => {
      if (this.searching && this.dialog !== void 0) {
        history.back();
        return;
      }
      const e = this.dialog !== void 0 || this.searching;
      this.clearOverlay(), e && history.state?.[_t] === !0 && history.back();
    }, this.onPop = () => {
      this.searching && this.dialog !== void 0 ? this.dialog = void 0 : this.clearOverlay();
    }, this.fill = async () => {
      let e;
      if (!await this.run("fill", async () => {
        e = await this.api.fillCart();
      }) || !e)
        return;
      const t = (r) => r.map((s) => s.name).join(", "), i = [
        e.not_added.length && this.localize("fill_missing", { names: t(e.not_added) }),
        e.out_of_stock.length && this.localize("fill_out_of_stock", { names: t(e.out_of_stock) })
      ].filter(Boolean);
      i.length ? this.notify(i.join(" · ")) : e.added.length ? this.notify(
        ct(this.localize, this.format.language, "fill_added", e.added.length)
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
        this.hear === e && (this.error = t, this.retry = setTimeout(this.restart, ws));
      }
    );
  }
  stop() {
    clearTimeout(this.retry), this.hear = void 0, this.unsubscribe?.then((e) => e()).catch(() => {
    }), this.unsubscribe = void 0;
  }
  willUpdate(e) {
    const t = this.hass.locale?.language ?? this.hass.language, i = this.hass.config.time_zone;
    (t !== this.format.language || i !== this.format.timeZone) && (this.localize = ge(t), this.format = new we(t, i), this.ctx = void 0), this.data && (!this.ctx || e.has("data") || e.has("busy") || e.has("asked")) && (this.ctx = {
      api: this.api,
      state: { ...this.data, items: bi(this.data.items, this.asked) },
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
    history.state?.[_t] !== !0 && history.pushState({ ...history.state, [_t]: !0 }, "");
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
                ${$(Bt)}
              </button>
              <button
                class="tool"
                aria-label=${this.localize("more")}
                aria-expanded=${this.menu ? "true" : "false"}
                @click=${() => this.menu = !this.menu}
              >
                ${$(Be)}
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
        ${this.renderVersion()}
      </div>
    `;
  }
  /** The panel's version; when it is older than the integration, the page wants a reload. */
  renderVersion() {
    const e = this.data.version;
    return a`<div class="version">
      Picnic HA ${"0.1.4"}
      ${e && e !== "0.1.4" ? a`<button @click=${() => location.reload()}>
            ${this.localize("reload", { version: e })}
          </button>` : c}
    </div>`;
  }
  /** "Vins, bières & apéritif, Bébé, Tic Tac" */
  hiddenSummary() {
    const { aisles: e, hiding: t } = this.data, i = [
      ...e.filter((r) => t.aisles.includes(r.id)).map((r) => r.name),
      ...t.sections.map((r) => r.name),
      ...t.words
    ];
    return i.length ? i.join(", ") : this.localize("hidden_none");
  }
  renderPage() {
    return this.error ? a`<div class="empty">${qt(this.localize, this.error)}</div>` : this.ctx ? a`
      ${this.renderDelivery()}
      <div class="views">
        ${ys.map(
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
    const t = e.arrival_start ?? e.start, i = e.arrival_end ?? e.end, r = e.on_the_way ? "order_on_the_way" : e.arrival_start ? "order_announced" : "order_placed";
    return a`
      <div class="card row delivery order">
        ${$(We, 26)}
        <div class="grow">
          <div class="name">${this.format.day(t)} · ${this.format.window({ start: t, end: i })}</div>
          <div class="muted one-line">${this.localize(r)}</div>
        </div>
      </div>
    `;
  }
  renderDelivery() {
    const e = Re(this.data), t = e?.cut_off;
    return a`
      ${this.data.orders.map((i) => this.renderOrder(i))}
      <button
        class="card row delivery"
        ?disabled=${!this.data.cart}
        @click=${() => this.open({ kind: "slot" })}
      >
        ${$(Ze, 26)}
        <div class="grow">
          <div class="name">
            ${e ? `${this.format.day(e.start)} · ${this.format.window(e)}` : this.localize(this.data.cart ? "no_slot" : "loading")}
          </div>
          ${t ? a`<div class="muted one-line">
                ${Date.parse(t) < Date.now() ? this.localize("cut_off_passed") : this.localize("order_before", { when: this.format.weekdayAndTime(t) })}
              </div>` : c}
        </div>
        ${$(It)}
      </button>
    `;
  }
  renderFooter() {
    return this.ctx ? a`<footer>
      <div>${this.view === "cart" ? this.renderCartTotal() : this.renderListTotal()}</div>
    </footer>` : c;
  }
  renderListTotal() {
    const { items: e } = this.ctx.state, t = De(e).length, i = je(e).length, r = t - i, s = kt(this.data)?.minimum, n = this.busy.has("fill");
    return a`
      <div class="grow">
        <div class="name">
          ${ct(this.localize, this.format.language, "products", i)} ·
          ${this.format.money(_i(e))}
        </div>
        ${r || s ? a`<div class="muted one-line">
              ${r ? ct(this.localize, this.format.language, "missing", r) : this.localize("minimum", { amount: this.format.round(s) })}
            </div>` : c}
      </div>
      <button class="button" ?disabled=${t === 0 || n} @click=${this.fill}>
        ${this.localize(n ? "filling" : "fill")}
      </button>
    `;
  }
  renderCartTotal() {
    const { cart: e } = this.data, t = e?.total_price ?? null, i = (kt(this.data)?.minimum ?? 0) - (t ?? 0);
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
    const i = e.state.items.find((r) => r.product_id === t.id);
    return i ? t.kind === "substitute" ? a`<ph-substitute-dialog
        .ctx=${e}
        .item=${i}
        .take=${t.take}
        .variant=${t.variant ?? !1}
        @dialog-closed=${t.variant ? () => this.open({ kind: "item", id: i.product_id }) : this.close}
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
k.styles = [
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

      .version {
        margin-top: 6px;
        padding: 10px 12px 4px;
        border-top: 1px solid var(--ph-divider);
        font-size: 12px;
        color: var(--ph-muted);
      }

      .menu .version button {
        min-height: 40px;
        padding: 0;
        font-size: 13px;
        color: var(--ph-primary);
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
S([
  u({ attribute: !1 })
], k.prototype, "hass", 2);
S([
  u({ type: Boolean })
], k.prototype, "narrow", 2);
S([
  f()
], k.prototype, "data", 2);
S([
  f()
], k.prototype, "error", 2);
S([
  f()
], k.prototype, "view", 2);
S([
  f()
], k.prototype, "searching", 2);
S([
  f()
], k.prototype, "dialog", 2);
S([
  f()
], k.prototype, "menu", 2);
S([
  f()
], k.prototype, "busy", 2);
S([
  f()
], k.prototype, "asked", 2);
k = S([
  y("picnic-ha-panel")
], k);
export {
  k as PicnicHaPanel
};
