var fe = "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z", ve = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", te = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", $e = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", _t = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", yt = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", ge = "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z", be = "M18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5M19.5,9.5L21.46,12H17V9.5M6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5M20,8H17V4H3C1.89,4 1,4.89 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8Z";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const nt = globalThis, xt = nt.ShadowRoot && (nt.ShadyCSS === void 0 || nt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, wt = Symbol(), Ut = /* @__PURE__ */ new WeakMap();
let ee = class {
  constructor(t, i, r) {
    if (this._$cssResult$ = !0, r !== wt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (xt && t === void 0) {
      const r = i !== void 0 && i.length === 1;
      r && (t = Ut.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), r && Ut.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const _e = (e) => new ee(typeof e == "string" ? e : e + "", void 0, wt), x = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((r, s, o) => r + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + e[o + 1], e[0]);
  return new ee(i, e, wt);
}, ye = (e, t) => {
  if (xt) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const r = document.createElement("style"), s = nt.litNonce;
    s !== void 0 && r.setAttribute("nonce", s), r.textContent = i.cssText, e.appendChild(r);
  }
}, Rt = xt ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const r of t.cssRules) i += r.cssText;
  return _e(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: xe, defineProperty: we, getOwnPropertyDescriptor: Ae, getOwnPropertyNames: Pe, getOwnPropertySymbols: ke, getPrototypeOf: Se } = Object, ut = globalThis, Ht = ut.trustedTypes, Ce = Ht ? Ht.emptyScript : "", Ee = ut.reactiveElementPolyfillSupport, K = (e, t) => e, at = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? Ce : null;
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
} }, At = (e, t) => !xe(e, t), Nt = { attribute: !0, type: String, converter: at, reflect: !1, useDefault: !1, hasChanged: At };
Symbol.metadata ??= Symbol("metadata"), ut.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let U = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = Nt) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const r = Symbol(), s = this.getPropertyDescriptor(t, r, i);
      s !== void 0 && we(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, i, r) {
    const { get: s, set: o } = Ae(this.prototype, t) ?? { get() {
      return this[i];
    }, set(n) {
      this[i] = n;
    } };
    return { get: s, set(n) {
      const l = s?.call(this);
      o?.call(this, n), this.requestUpdate(t, l, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Nt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(K("elementProperties"))) return;
    const t = Se(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(K("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(K("properties"))) {
      const i = this.properties, r = [...Pe(i), ...ke(i)];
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
      for (const s of r) i.unshift(Rt(s));
    } else t !== void 0 && i.push(Rt(t));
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
    return ye(t, this.constructor.elementStyles), t;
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
      const o = (r.converter?.toAttribute !== void 0 ? r.converter : at).toAttribute(i, r.type);
      this._$Em = t, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(t, i) {
    const r = this.constructor, s = r._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const o = r.getPropertyOptions(s), n = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : at;
      this._$Em = s;
      const l = n.fromAttribute(i, o.type);
      this[s] = l ?? this._$Ej?.get(s) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, i, r, s = !1, o) {
    if (t !== void 0) {
      const n = this.constructor;
      if (s === !1 && (o = this[t]), r ??= n.getPropertyOptions(t), !((r.hasChanged ?? At)(o, i) || r.useDefault && r.reflect && o === this._$Ej?.get(t) && !this.hasAttribute(n._$Eu(t, r)))) return;
      this.C(t, i, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: r, reflect: s, wrapped: o }, n) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, n ?? i ?? this[t]), o !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || r || (i = void 0), this._$AL.set(t, i)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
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
        for (const [s, o] of this._$Ep) this[s] = o;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [s, o] of r) {
        const { wrapped: n } = o, l = this[s];
        n !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, o, l);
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
U.elementStyles = [], U.shadowRootOptions = { mode: "open" }, U[K("elementProperties")] = /* @__PURE__ */ new Map(), U[K("finalized")] = /* @__PURE__ */ new Map(), Ee?.({ ReactiveElement: U }), (ut.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Pt = globalThis, It = (e) => e, lt = Pt.trustedTypes, Vt = lt ? lt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ie = "$lit$", C = `lit$${Math.random().toFixed(9).slice(2)}$`, se = "?" + C, Oe = `<${se}>`, D = document, Y = () => D.createComment(""), G = (e) => e === null || typeof e != "object" && typeof e != "function", kt = Array.isArray, ze = (e) => kt(e) || typeof e?.[Symbol.iterator] == "function", ft = `[ 	
\f\r]`, F = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Bt = /-->/g, Zt = />/g, L = RegExp(`>|${ft}(?:([^\\s"'>=/]+)(${ft}*=${ft}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ft = /'/g, Wt = /"/g, re = /^(?:script|style|textarea|title)$/i, oe = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), a = oe(1), Le = oe(2), j = Symbol.for("lit-noChange"), h = Symbol.for("lit-nothing"), Kt = /* @__PURE__ */ new WeakMap(), T = D.createTreeWalker(D, 129);
function ne(e, t) {
  if (!kt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Vt !== void 0 ? Vt.createHTML(t) : t;
}
const Me = (e, t) => {
  const i = e.length - 1, r = [];
  let s, o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = F;
  for (let l = 0; l < i; l++) {
    const c = e[l];
    let u, v, d = -1, m = 0;
    for (; m < c.length && (n.lastIndex = m, v = n.exec(c), v !== null); ) m = n.lastIndex, n === F ? v[1] === "!--" ? n = Bt : v[1] !== void 0 ? n = Zt : v[2] !== void 0 ? (re.test(v[2]) && (s = RegExp("</" + v[2], "g")), n = L) : v[3] !== void 0 && (n = L) : n === L ? v[0] === ">" ? (n = s ?? F, d = -1) : v[1] === void 0 ? d = -2 : (d = n.lastIndex - v[2].length, u = v[1], n = v[3] === void 0 ? L : v[3] === '"' ? Wt : Ft) : n === Wt || n === Ft ? n = L : n === Bt || n === Zt ? n = F : (n = L, s = void 0);
    const p = n === L && e[l + 1].startsWith("/>") ? " " : "";
    o += n === F ? c + Oe : d >= 0 ? (r.push(u), c.slice(0, d) + ie + c.slice(d) + C + p) : c + C + (d === -2 ? l : p);
  }
  return [ne(e, o + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
};
class J {
  constructor({ strings: t, _$litType$: i }, r) {
    let s;
    this.parts = [];
    let o = 0, n = 0;
    const l = t.length - 1, c = this.parts, [u, v] = Me(t, i);
    if (this.el = J.createElement(u, r), T.currentNode = this.el.content, i === 2 || i === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = T.nextNode()) !== null && c.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(ie)) {
          const m = v[n++], p = s.getAttribute(d).split(C), $ = /([.?@])?(.*)/.exec(m);
          c.push({ type: 1, index: o, name: $[2], strings: p, ctor: $[1] === "." ? De : $[1] === "?" ? je : $[1] === "@" ? qe : pt }), s.removeAttribute(d);
        } else d.startsWith(C) && (c.push({ type: 6, index: o }), s.removeAttribute(d));
        if (re.test(s.tagName)) {
          const d = s.textContent.split(C), m = d.length - 1;
          if (m > 0) {
            s.textContent = lt ? lt.emptyScript : "";
            for (let p = 0; p < m; p++) s.append(d[p], Y()), T.nextNode(), c.push({ type: 2, index: ++o });
            s.append(d[m], Y());
          }
        }
      } else if (s.nodeType === 8) if (s.data === se) c.push({ type: 2, index: o });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(C, d + 1)) !== -1; ) c.push({ type: 7, index: o }), d += C.length - 1;
      }
      o++;
    }
  }
  static createElement(t, i) {
    const r = D.createElement("template");
    return r.innerHTML = t, r;
  }
}
function R(e, t, i = e, r) {
  if (t === j) return t;
  let s = r !== void 0 ? i._$Co?.[r] : i._$Cl;
  const o = G(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(e), s._$AT(e, i, r)), r !== void 0 ? (i._$Co ??= [])[r] = s : i._$Cl = s), s !== void 0 && (t = R(e, s._$AS(e, t.values), s, r)), t;
}
class Te {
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
    const { el: { content: i }, parts: r } = this._$AD, s = (t?.creationScope ?? D).importNode(i, !0);
    T.currentNode = s;
    let o = T.nextNode(), n = 0, l = 0, c = r[0];
    for (; c !== void 0; ) {
      if (n === c.index) {
        let u;
        c.type === 2 ? u = new I(o, o.nextSibling, this, t) : c.type === 1 ? u = new c.ctor(o, c.name, c.strings, this, t) : c.type === 6 && (u = new Ue(o, this, t)), this._$AV.push(u), c = r[++l];
      }
      n !== c?.index && (o = T.nextNode(), n++);
    }
    return T.currentNode = D, s;
  }
  p(t) {
    let i = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(t, r, i), i += r.strings.length - 2) : r._$AI(t[i])), i++;
  }
}
class I {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, i, r, s) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = r, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    t = R(this, t, i), G(t) ? t === h || t == null || t === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : t !== this._$AH && t !== j && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : ze(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== h && G(this._$AH) ? this._$AA.nextSibling.data = t : this.T(D.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: i, _$litType$: r } = t, s = typeof r == "number" ? this._$AC(t) : (r.el === void 0 && (r.el = J.createElement(ne(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === s) this._$AH.p(i);
    else {
      const o = new Te(s, this), n = o.u(this.options);
      o.p(i), this.T(n), this._$AH = o;
    }
  }
  _$AC(t) {
    let i = Kt.get(t.strings);
    return i === void 0 && Kt.set(t.strings, i = new J(t)), i;
  }
  k(t) {
    kt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let r, s = 0;
    for (const o of t) s === i.length ? i.push(r = new I(this.O(Y()), this.O(Y()), this, this.options)) : r = i[s], r._$AI(o), s++;
    s < i.length && (this._$AR(r && r._$AB.nextSibling, s), i.length = s);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); t !== this._$AB; ) {
      const r = It(t).nextSibling;
      It(t).remove(), t = r;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class pt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, r, s, o) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = t, this.name = i, this._$AM = s, this.options = o, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = h;
  }
  _$AI(t, i = this, r, s) {
    const o = this.strings;
    let n = !1;
    if (o === void 0) t = R(this, t, i, 0), n = !G(t) || t !== this._$AH && t !== j, n && (this._$AH = t);
    else {
      const l = t;
      let c, u;
      for (t = o[0], c = 0; c < o.length - 1; c++) u = R(this, l[r + c], i, c), u === j && (u = this._$AH[c]), n ||= !G(u) || u !== this._$AH[c], u === h ? t = h : t !== h && (t += (u ?? "") + o[c + 1]), this._$AH[c] = u;
    }
    n && !s && this.j(t);
  }
  j(t) {
    t === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class De extends pt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === h ? void 0 : t;
  }
}
class je extends pt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== h);
  }
}
class qe extends pt {
  constructor(t, i, r, s, o) {
    super(t, i, r, s, o), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = R(this, t, i, 0) ?? h) === j) return;
    const r = this._$AH, s = t === h && r !== h || t.capture !== r.capture || t.once !== r.once || t.passive !== r.passive, o = t !== h && (r === h || s);
    s && this.element.removeEventListener(this.name, this, r), o && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ue {
  constructor(t, i, r) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    R(this, t);
  }
}
const Re = { I }, He = Pt.litHtmlPolyfillSupport;
He?.(J, I), (Pt.litHtmlVersions ??= []).push("3.3.3");
const Ne = (e, t, i) => {
  const r = i?.renderBefore ?? t;
  let s = r._$litPart$;
  if (s === void 0) {
    const o = i?.renderBefore ?? null;
    r._$litPart$ = s = new I(t.insertBefore(Y(), o), o, void 0, i ?? {});
  }
  return s._$AI(e), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const St = globalThis;
let g = class extends U {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Ne(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return j;
  }
};
g._$litElement$ = !0, g.finalized = !0, St.litElementHydrateSupport?.({ LitElement: g });
const Ie = St.litElementPolyfillSupport;
Ie?.({ LitElement: g });
(St.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w = (e) => (t, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ve = { attribute: !0, type: String, converter: at, reflect: !1, hasChanged: At }, Be = (e = Ve, t, i) => {
  const { kind: r, metadata: s } = i;
  let o = globalThis.litPropertyMetadata.get(s);
  if (o === void 0 && globalThis.litPropertyMetadata.set(s, o = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), o.set(i.name, e), r === "accessor") {
    const { name: n } = i;
    return { set(l) {
      const c = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(n, c, e, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(n, void 0, e, l), l;
    } };
  }
  if (r === "setter") {
    const { name: n } = i;
    return function(l) {
      const c = this[n];
      t.call(this, l), this.requestUpdate(n, c, e, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + r);
};
function f(e) {
  return (t, i) => typeof i == "object" ? Be(e, t, i) : ((r, s, o) => {
    const n = s.hasOwnProperty(o);
    return s.constructor.createProperty(o, r), n ? Object.getOwnPropertyDescriptor(s, o) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function b(e) {
  return f({ ...e, state: !0, attribute: !1 });
}
function _(e, t = 24) {
  return a`<svg width=${t} height=${t} viewBox="0 0 24 24" aria-hidden="true">
    ${Le`<path d=${e}></path>`}
  </svg>`;
}
function A(e, t = "") {
  return a`<div class="photo ${t}">
    ${e ? a`<img src=${e} alt="" loading="lazy" decoding="async" />` : h}
  </div>`;
}
function Ze(e, t) {
  return a`${e.promotion !== null && e.old_price !== null ? a`<s>${t.money(e.old_price)}</s> ` : h}${t.money(e.price)}`;
}
function H(e, t) {
  return a`<div class="muted">
    ${e.unit_quantity ? `${e.unit_quantity} · ` : h}<span class="price"
      >${Ze(e, t)}</span
    >
  </div>`;
}
function q(e, t) {
  const i = e.promotion === null ? null : t.promotion(e);
  return i === null ? h : a`<span class="chip">${i}</span>`;
}
function Fe(e, t) {
  return e.new ? a`<span class="chip">${t("new_product")}</span>` : h;
}
function N(e, t) {
  return e.available === !1 ? a`<span class="chip missing">${t("out_of_stock")}</span>` : h;
}
var We = Object.defineProperty, Ke = Object.getOwnPropertyDescriptor, Ct = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Ke(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && We(t, i, s), s;
};
let Q = class extends g {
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
            <button aria-label=${this.closeLabel} @click=${this.close}>${_(te)}</button>
          </header>
          <div class="content"><slot></slot></div>
          <footer><slot name="actions"></slot></footer>
        </div>
      </div>
    `;
  }
};
Q.styles = x`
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
Ct([
  f({ type: String })
], Q.prototype, "heading", 2);
Ct([
  f({ type: String })
], Q.prototype, "closeLabel", 2);
Q = Ct([
  w("ph-dialog")
], Q);
function ae(e, t) {
  let i = e.price;
  for (const [r, s] of e.price_ranges)
    t >= r && (i = s);
  return i === null ? null : i * t;
}
function E(e) {
  return e.swap ?? { product: e.product, quantity: e.quantity };
}
function Ye(e, t) {
  return e.map((i) => {
    const r = t.get(i.product_id);
    if (!r)
      return i;
    const { selected: s, quantity: o } = r;
    return i.swap ? { ...i, selected: s, swap: { ...i.swap, quantity: o } } : { ...i, selected: s, quantity: o };
  });
}
function le(e, t) {
  const i = E(e).quantity + t;
  return !e.selected || i <= 0 ? { selected: t > 0 } : { quantity: i };
}
function ce(e) {
  return e.filter((t) => t.selected);
}
function de(e) {
  return ce(e).filter((t) => !t.out_of_stock);
}
function Ge(e) {
  return de(e).reduce((t, i) => {
    const { product: r, quantity: s } = E(i);
    return t + (ae(r, s) ?? 0);
  }, 0);
}
function Je(e, t) {
  const i = new Set(t.map((s) => s.id)), r = t.map((s) => ({
    aisle: s,
    items: e.filter((o) => o.aisle_id === s.id)
  }));
  return r.push({
    aisle: null,
    items: e.filter((s) => s.aisle_id === null || !i.has(s.aisle_id))
  }), r.filter((s) => s.items.length > 0);
}
function Qe(e) {
  return e.filter((t) => E(t).product.promotion !== null);
}
function Xe(e) {
  return e.filter((t) => t.equivalent?.product.promotion != null);
}
function ct(e) {
  return e.cart?.slots.find((t) => t.id === e.cart?.selected_slot_id);
}
function he(e) {
  return e.cart?.slot_chosen ? ct(e) : void 0;
}
function ti(e, t) {
  const i = /* @__PURE__ */ new Map();
  for (const r of [...e].sort((s, o) => Date.parse(s.start) - Date.parse(o.start))) {
    const s = t.dayKey(r.start);
    i.set(s, [...i.get(s) ?? [], r]);
  }
  return [...i].map(([r, s]) => ({ key: r, slots: s }));
}
const P = x`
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

  .empty {
    padding: 40px 24px;
    text-align: center;
    color: var(--ph-muted);
  }
`, ue = x`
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
var ei = Object.defineProperty, ii = Object.getOwnPropertyDescriptor, Et = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? ii(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && ei(t, i, s), s;
};
let X = class extends g {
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
    ` : h;
  }
  renderProduct(e, t, i = "") {
    const { format: r, localize: s } = this.ctx, o = [e.unit_quantity, r.unitPrice(e)].filter(Boolean);
    return a`
      <div class="row">
        ${A(e.image_url, "large")}
        <div class="grow">
          <div class="name two">${t > 1 ? `${t} × ` : ""}${e.name}</div>
          <div class="muted">${o.join(" · ")}</div>
          ${q(e, r)}
        </div>
        <div class="sum">
          <div class="name">${r.money(ae(e, t))}</div>
          ${i ? a`<div class="muted">${i}</div>` : h}
          ${e.promotion !== null && e.old_price !== null ? a`<div class="muted">
                ${s("usually", { amount: r.money(e.old_price) })}
              </div>` : h}
        </div>
      </div>
    `;
  }
  async choose(e) {
    const { api: t, close: i, run: r } = this.ctx, s = this.item.equivalent.product.id;
    await r("equivalent", () => t.choose(this.item.product_id, s, e)) && i();
  }
};
X.styles = [
  P,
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
Et([
  f({ attribute: !1 })
], X.prototype, "ctx", 2);
Et([
  f({ attribute: !1 })
], X.prototype, "item", 2);
X = Et([
  w("ph-equivalent-dialog")
], X);
var si = Object.defineProperty, ri = Object.getOwnPropertyDescriptor, Ot = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? ri(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && si(t, i, s), s;
};
let tt = class extends g {
  constructor() {
    super(...arguments), this.save = async (e) => {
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
  render() {
    const { format: e, localize: t } = this.ctx, { product: i } = E(this.item);
    return a`
      <ph-dialog .heading=${this.item.name} .closeLabel=${t("close")}>
        <div class="row">
          ${A(i.image_url, "large")}
          <div class="grow">
            <div class="name two">${i.name}</div>
            ${H(i, e)}
            <div class="muted">${e.unitPrice(i)}</div>
            ${q(i, e)} ${N(i, t)}
          </div>
        </div>
        ${this.item.swap ? a`<div class="muted">
                ${t("instead_of", { name: this.item.product.name })}
              </div>
              <button class="button soft back" @click=${this.undo}>${t("take_back")}</button>` : h}
        <form id="form" @submit=${this.save}>
          <label for="name">${t("item_name")}</label>
          <input id="name" maxlength="100" autocomplete="off" .value=${this.item.name} />
        </form>
        <div class="section">${t("substitutes")}</div>
        ${this.item.substitutes.map(
      (r, s) => this.renderSubstitute(r, s + 1)
    )}
        <button class="button soft back" @click=${this.addSubstitute}>
          ${_(yt, 20)}${t("substitute_add")}
        </button>
        <div slot="actions" class="actions">
          <button class="button danger" @click=${this.takeOff}>${t("item_remove")}</button>
          <button class="button" @click=${this.save}>${t("save")}</button>
        </div>
      </ph-dialog>
    `;
  }
  renderSubstitute(e, t) {
    const { api: i, busy: r, format: s, localize: o, run: n } = this.ctx;
    return a`
      <div class="row substitute">
        <span class="rank">${t}</span>
        ${A(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${H(e, s)} ${N(e, o)}
        </div>
        <button
          class="round star"
          aria-label="${o("substitute_remove")} : ${e.name}"
          ?disabled=${r.has("substitute")}
          @click=${() => n("substitute", () => i.removeSubstitute(this.item.product_id, e.id))}
        >
          ${_(te, 20)}
        </button>
      </div>
    `;
  }
  /** Keep the name typed, if it changed; answer whether the dialog can be left. */
  async rename() {
    const { api: e, run: t } = this.ctx, i = this.renderRoot.querySelector("#name").value.trim();
    return !i || i === this.item.name || t("item", () => e.update(this.item.product_id, { name: i }));
  }
};
tt.styles = [
  P,
  x`
      .row {
        min-height: 84px;
        padding: 8px 0;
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
Ot([
  f({ attribute: !1 })
], tt.prototype, "ctx", 2);
Ot([
  f({ attribute: !1 })
], tt.prototype, "item", 2);
tt = Ot([
  w("ph-item-dialog")
], tt);
var oi = Object.defineProperty, ni = Object.getOwnPropertyDescriptor, zt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? ni(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && oi(t, i, s), s;
};
let et = class extends g {
  render() {
    const { format: e, localize: t, state: i } = this.ctx, r = he(i), s = ct(i), o = ti(i.cart?.slots ?? [], e), n = o.find((l) => l.key === this.day) ?? o.find((l) => l.slots.some((c) => c.id === s?.id)) ?? o[0];
    return a`
      <ph-dialog .heading=${t("slot_title")} .closeLabel=${t("close")}>
        ${n ? a`
              <div class="days">
                ${o.map(
      (l) => a`<button
                    class="day"
                    aria-pressed=${l === n ? "true" : "false"}
                    @click=${() => this.day = l.key}
                  >
                    ${e.weekday(l.slots[0].start)}<b
                      >${e.dayNumber(l.slots[0].start)}</b
                    >
                  </button>`
    )}
              </div>
              ${n.slots[0].cut_off ? a`<div class="muted">
                    ${t("order_before", {
      when: e.weekdayAndTime(n.slots[0].cut_off)
    })}
                  </div>` : h}
              <div class="slots" role="radiogroup" aria-label=${t("slot_title")}>
                ${n.slots.map((l) => this.renderSlot(l, l.id === r?.id))}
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
et.styles = [
  P,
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
zt([
  f({ attribute: !1 })
], et.prototype, "ctx", 2);
zt([
  b()
], et.prototype, "day", 2);
et = zt([
  w("ph-slot-dialog")
], et);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ai = { CHILD: 2 }, li = (e) => (...t) => ({ _$litDirective$: e, values: t });
let ci = class {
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
const { I: di } = Re, Yt = (e) => e, Gt = () => document.createComment(""), W = (e, t, i) => {
  const r = e._$AA.parentNode, s = t === void 0 ? e._$AB : t._$AA;
  if (i === void 0) {
    const o = r.insertBefore(Gt(), s), n = r.insertBefore(Gt(), s);
    i = new di(o, n, e, e.options);
  } else {
    const o = i._$AB.nextSibling, n = i._$AM, l = n !== e;
    if (l) {
      let c;
      i._$AQ?.(e), i._$AM = e, i._$AP !== void 0 && (c = e._$AU) !== n._$AU && i._$AP(c);
    }
    if (o !== s || l) {
      let c = i._$AA;
      for (; c !== o; ) {
        const u = Yt(c).nextSibling;
        Yt(r).insertBefore(c, s), c = u;
      }
    }
  }
  return i;
}, M = (e, t, i = e) => (e._$AI(t, i), e), hi = {}, ui = (e, t = hi) => e._$AH = t, pi = (e) => e._$AH, vt = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Jt = (e, t, i) => {
  const r = /* @__PURE__ */ new Map();
  for (let s = t; s <= i; s++) r.set(e[s], s);
  return r;
}, V = li(class extends ci {
  constructor(e) {
    if (super(e), e.type !== ai.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e, t, i) {
    let r;
    i === void 0 ? i = t : t !== void 0 && (r = t);
    const s = [], o = [];
    let n = 0;
    for (const l of e) s[n] = r ? r(l, n) : n, o[n] = i(l, n), n++;
    return { values: o, keys: s };
  }
  render(e, t, i) {
    return this.dt(e, t, i).values;
  }
  update(e, [t, i, r]) {
    const s = pi(e), { values: o, keys: n } = this.dt(t, i, r);
    if (!Array.isArray(s)) return this.ut = n, o;
    const l = this.ut ??= [], c = [];
    let u, v, d = 0, m = s.length - 1, p = 0, $ = o.length - 1;
    for (; d <= m && p <= $; ) if (s[d] === null) d++;
    else if (s[m] === null) m--;
    else if (l[d] === n[p]) c[p] = M(s[d], o[p]), d++, p++;
    else if (l[m] === n[$]) c[$] = M(s[m], o[$]), m--, $--;
    else if (l[d] === n[$]) c[$] = M(s[d], o[$]), W(e, c[$ + 1], s[d]), d++, $--;
    else if (l[m] === n[p]) c[p] = M(s[m], o[p]), W(e, s[d], s[m]), m--, p++;
    else if (u === void 0 && (u = Jt(n, p, $), v = Jt(l, d, m)), u.has(l[d])) if (u.has(l[m])) {
      const S = v.get(n[p]), mt = S !== void 0 ? s[S] : null;
      if (mt === null) {
        const qt = W(e, s[d]);
        M(qt, o[p]), c[p] = qt;
      } else c[p] = M(mt, o[p]), W(e, s[d], mt), s[S] = null;
      p++;
    } else vt(s[m]), m--;
    else vt(s[d]), d++;
    for (; p <= $; ) {
      const S = W(e, c[$ + 1]);
      M(S, o[p]), c[p++] = S;
    }
    for (; d <= m; ) {
      const S = s[d++];
      S !== null && vt(S);
    }
    return this.ut = n, ui(e, c), j;
  }
});
var mi = Object.defineProperty, fi = Object.getOwnPropertyDescriptor, B = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? fi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && mi(t, i, s), s;
};
let O = class extends g {
  constructor() {
    super(...arguments), this.take = !1, this.submit = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("input"), i = t.value.trim();
      if (!this.ctx.busy.has("substitutes")) {
        if (t.blur(), !i) {
          this.found = void 0;
          return;
        }
        this.ctx.run("substitutes", async () => {
          this.found = await this.ctx.api.search(i);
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
            ${_(_t, 20)}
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
    const r = /* @__PURE__ */ new Set([
      this.item.product_id,
      ...this.item.substitutes.map((o) => o.id)
    ]), s = (i ?? []).filter((o) => !r.has(o.id));
    return s.length === 0 ? a`<div class="empty">
        ${t(this.found ? "search_nothing" : "substitute_none")}
      </div>` : a`
      ${this.found ? h : a`<div class="section">${t("same_family")}</div>`}
      ${V(
      s,
      (o) => o.id,
      (o) => this.renderProduct(o)
    )}
    `;
  }
  renderProduct(e) {
    const { busy: t, format: i, localize: r } = this.ctx;
    return a`
      <div class="row">
        ${A(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${H(e, i)} ${q(e, i)}
          ${N(e, r)}
        </div>
        <button
          class="round"
          aria-label="${r("substitute_add")} : ${e.name}"
          ?disabled=${t.has("substitute") || this.take && e.available === !1}
          @click=${() => this.choose(e)}
        >
          ${_(yt, 22)}
        </button>
      </div>
    `;
  }
  async choose(e) {
    const { api: t, close: i, open: r, run: s } = this.ctx, o = this.item.product_id;
    await s("substitute", async () => {
      await t.addSubstitute(o, e.id), this.take && await t.takeSubstitute(o, e.id);
    }) && (this.take ? i() : r({ kind: "item", id: o }));
  }
};
O.styles = [
  P,
  ue,
  x`
      form {
        display: flex;
        padding: 12px 0 0;
      }

      .section {
        margin-left: 0;
      }

      .row {
        min-height: 76px;
        padding: 8px 0;
        border-top: 1px solid var(--ph-divider);
      }
    `
];
B([
  f({ attribute: !1 })
], O.prototype, "ctx", 2);
B([
  f({ attribute: !1 })
], O.prototype, "item", 2);
B([
  f({ type: Boolean })
], O.prototype, "take", 2);
B([
  b()
], O.prototype, "family", 2);
B([
  b()
], O.prototype, "found", 2);
O = B([
  w("ph-substitute-dialog")
], O);
class vi {
  constructor(t) {
    this.hass = t, this.refresh = () => this.send("refresh"), this.readCart = () => this.send("cart"), this.fillCart = () => this.send("cart/fill"), this.promotions = () => this.send("promotions"), this.newProducts = () => this.send("new"), this.search = (i) => this.send("search", { term: i }), this.add = (i) => this.send("list/add", { product_id: i }), this.remove = (i) => this.send("list/remove", { product_id: i }), this.update = (i, r) => this.send("list/update", { product_id: i, ...r }), this.choose = (i, r, s) => this.send("equivalent/choose", { product_id: i, equivalent_id: r, choice: s }), this.undo = (i) => this.send("equivalent/undo", { product_id: i }), this.candidates = (i) => this.send("substitute/candidates", { product_id: i }), this.addSubstitute = (i, r) => this.send("substitute/add", { product_id: i, other_id: r }), this.removeSubstitute = (i, r) => this.send("substitute/remove", { product_id: i, other_id: r }), this.takeSubstitute = (i, r) => this.send("substitute/take", { product_id: i, other_id: r }), this.changeCart = (i, r) => this.send("cart/change", { product_id: i, change: r }), this.chooseSlot = (i) => this.send("slot", { slot_id: i });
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
class Qt {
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
const Lt = {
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
  no_slot: "Choose a delivery slot",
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
  new_on_promotion: "On promotion",
  new_none: "Nothing new in your aisles or among the promotions.",
  add_to_list: "Keep in my list",
  remove_from_list: "Take off my list",
  add_to_cart: "Add to the cart",
  added_to_cart: "{name} is in the cart",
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
}, $i = {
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
  no_slot: "Choisir un créneau de livraison",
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
  new_on_promotion: "En promo",
  new_none: "Rien de nouveau dans vos rayons ni dans les promos.",
  add_to_list: "Garder dans ma liste",
  remove_from_list: "Retirer de ma liste",
  add_to_cart: "Ajouter au panier",
  added_to_cart: "{name} est dans le panier",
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
}, gi = { en: Lt, fr: $i };
function Xt(e) {
  const t = gi[e.split("-")[0].toLowerCase()] ?? Lt;
  return (i, r = {}) => t[i].replace(/\{(\w+)\}/g, (s, o) => String(r[o] ?? s));
}
function $t(e, t, i, r) {
  const s = new Intl.PluralRules(t).select(r) === "one" ? "one" : "other";
  return e(`${i}_${s}`, { count: r });
}
function gt(e, t) {
  const i = `error_${t?.code}`;
  return e(i in Lt ? i : "error_other");
}
var bi = Object.defineProperty, _i = Object.getOwnPropertyDescriptor, Z = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? _i(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && bi(t, i, s), s;
};
const yi = 99;
let z = class extends g {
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
        ?disabled=${this.disabled || this.value >= yi}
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
z.styles = x`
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
Z([
  f({ type: Number })
], z.prototype, "value", 2);
Z([
  f({ type: Number })
], z.prototype, "min", 2);
Z([
  f({ type: Boolean })
], z.prototype, "disabled", 2);
Z([
  f({ type: String })
], z.prototype, "lessLabel", 2);
Z([
  f({ type: String })
], z.prototype, "moreLabel", 2);
z = Z([
  w("ph-stepper")
], z);
var xi = Object.defineProperty, wi = Object.getOwnPropertyDescriptor, pe = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? wi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && xi(t, i, s), s;
};
let dt = class extends g {
  render() {
    const { localize: e, state: t } = this.ctx;
    return t.cart ? t.cart.articles.length === 0 ? a`<div class="empty">${e("empty_cart")}</div>` : a`
      <div class="section">${e("cart")} · ${t.cart.total_count ?? ""}</div>
      <div class="card">
        ${V(
      t.cart.articles,
      // A gift can be the same product as one that was bought.
      (i) => `${i.id}${i.fixed ? "-gift" : ""}`,
      (i) => this.renderArticle(i)
    )}
      </div>
    ` : a`<div class="empty">${e("loading")}</div>`;
  }
  renderArticle(e) {
    const { format: t } = this.ctx;
    return a`
      <div class="row">
        ${A(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          <div class="muted one-line">
            ${[e.unit_quantity, t.money(e.price)].filter(Boolean).join(" · ")}
          </div>
          ${e.promotion ? a`<span class="chip">${e.promotion}</span>` : h}
        </div>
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
        @step=${(o) => s(e.id, () => t.changeCart(e.id, o.detail))}
      ></ph-stepper>
    `;
  }
};
dt.styles = [
  P,
  x`
      .times {
        padding: 0 10px;
      }
    `
];
pe([
  f({ attribute: !1 })
], dt.prototype, "ctx", 2);
dt = pe([
  w("ph-cart-view")
], dt);
var Ai = Object.defineProperty, Pi = Object.getOwnPropertyDescriptor, me = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Pi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Ai(t, i, s), s;
};
let ht = class extends g {
  render() {
    const { state: e, localize: t } = this.ctx;
    return e.items.length === 0 ? a`<div class="empty">${t("empty_list")}</div>` : Je(e.items, e.aisles).map(
      (i) => a`
        <div class="section">${i.aisle?.name ?? t("other_aisle")}</div>
        <div class="card">
          ${V(
        i.items,
        (r) => r.product_id,
        (r) => this.renderItem(r)
      )}
        </div>
      `
    );
  }
  renderItem(e) {
    const { change: t, format: i, localize: r, open: s } = this.ctx, { product: o, quantity: n } = E(e);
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
            ${A(o.image_url)}
            <div class="grow">
              <div class="name">${e.name}</div>
              ${H(o, i)} ${q(o, i)}
              ${e.out_of_stock ? N(o, r) : this.renderSwap(e)}
            </div>
          </button>
          ${e.selected ? a`<ph-stepper
                .value=${n}
                .lessLabel=${r("less", { name: e.name })}
                .moreLabel=${r("plus", { name: e.name })}
                @step=${(l) => t(e, le(e, l.detail))}
              ></ph-stepper>` : a`<span class="muted times">× ${n}</span>`}
        </div>
        ${e.selected && e.proposal ? this.renderProposal(e, e.proposal) : h}
        ${e.selected && e.equivalent ? this.renderEquivalent(e, e.equivalent) : h}
      </div>
    `;
  }
  renderSwap({ swap: e }) {
    const { localize: t } = this.ctx;
    return e ? e.for_stock ? a`<span class="chip missing">${t("substitute")}</span>` : a`<span class="chip">${t("this_time")}</span>` : h;
  }
  /** Out of stock: a substitute is taken at once, the closest one is to be confirmed. */
  renderProposal(e, t) {
    const { api: i, busy: r, format: s, localize: o, open: n, run: l } = this.ctx, { product: c, quantity: u, chosen: v } = t, d = e.product_id, m = `${u > 1 ? `${u} × ` : ""}${s.money(c.price)}`;
    return a`
      <div class="equivalent">
        ${A(c.image_url, "small")}
        <div class="grow">
          <div class="name">${c.name}</div>
          <div class="muted one-line">
            ${[v ? c.unit_quantity : o("closest"), m].filter(Boolean).join(" · ")}
          </div>
        </div>
        <button
          class="button soft"
          ?disabled=${r.has(d)}
          @click=${() => v ? l(d, () => i.takeSubstitute(d, c.id)) : n({ kind: "substitute", id: d, take: !0 })}
        >
          ${o(v ? "take" : "pick")}
        </button>
      </div>
    `;
  }
  renderEquivalent(e, t) {
    const { format: i, open: r } = this.ctx, { product: s, saving: o, percent: n } = t;
    return a`
      <div class="equivalent">
        ${A(s.image_url, "small")}
        <div class="grow">
          <div class="name">${s.name}</div>
          <div class="muted one-line">
            ${i.money(s.price)} · ${this.reason(e, t)}
          </div>
        </div>
        <button
          class="button soft"
          @click=${() => r({ kind: "equivalent", id: e.product_id })}
        >
          ${o !== null && o > 0 ? i.less(o) : i.percentLess(n)}
        </button>
      </div>
    `;
  }
  /** Why it is cheaper, in the fewest words. */
  reason(e, t) {
    const { format: i, localize: r } = this.ctx, { product: s, quantity: o } = t;
    return s.promotion !== null ? s.old_price === null ? s.promotion : r("usually", { amount: i.money(s.old_price) }) : o !== e.quantity ? r("instead_price", {
      count: e.quantity,
      amount: i.money(e.product.price)
    }) : i.unitPrice(s);
  }
};
ht.styles = [
  P,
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
me([
  f({ attribute: !1 })
], ht.prototype, "ctx", 2);
ht = me([
  w("ph-list-view")
], ht);
var ki = Object.defineProperty, Si = Object.getOwnPropertyDescriptor, Mt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Si(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && ki(t, i, s), s;
};
let it = class extends g {
  constructor() {
    super(...arguments), this.addToCart = async () => {
      const { api: e, localize: t, notify: i, run: r } = this.ctx, { id: s, name: o } = this.product;
      await r(s, () => e.changeCart(s, 1)) && i(t("added_to_cart", { name: o }));
    };
  }
  render() {
    const { busy: e, format: t, localize: i, state: r } = this.ctx, s = this.product, o = r.items.some((n) => n.product_id === s.id);
    return a`
      <div class="row">
        ${A(s.image_url, "large")}
        <div class="grow">
          <div class="name two">${s.name}</div>
          ${H(s, t)} ${q(s, t)}
          ${Fe(s, i)} ${N(s, i)}
        </div>
        <button
          class="round star ${o ? "on" : ""}"
          aria-pressed=${o ? "true" : "false"}
          aria-label="${i(o ? "remove_from_list" : "add_to_list")} : ${s.name}"
          ?disabled=${e.has(s.id)}
          @click=${() => this.toggle(o)}
        >
          ${_(ge, 20)}
        </button>
        <button
          class="round"
          aria-label="${i("add_to_cart")} : ${s.name}"
          ?disabled=${e.has(s.id) || s.available === !1}
          @click=${this.addToCart}
        >
          ${_(yt, 22)}
        </button>
      </div>
    `;
  }
  async toggle(e) {
    const { api: t, localize: i, notify: r, run: s } = this.ctx, { id: o, name: n } = this.product;
    await s(o, () => e ? t.remove(o) : t.add(o)) && !e && r(i("added_to_list", { name: n }));
  }
};
it.styles = [
  P,
  x`
      :host {
        display: block;
      }

      .row {
        min-height: 80px;
        gap: 10px;
      }
    `
];
Mt([
  f({ attribute: !1 })
], it.prototype, "ctx", 2);
Mt([
  f({ attribute: !1 })
], it.prototype, "product", 2);
it = Mt([
  w("ph-product-row")
], it);
var Ci = Object.defineProperty, Ei = Object.getOwnPropertyDescriptor, Tt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Ei(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Ci(t, i, s), s;
};
let st = class extends g {
  willUpdate(e) {
    e.has("ctx") && this.readAt !== this.ctx.state.refreshed_at && (this.readAt = this.ctx.state.refreshed_at, this.load());
  }
  async load() {
    await this.ctx.run(`new ${this.readAt}`, async () => {
      this.products = await this.ctx.api.newProducts();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, { sections: i = [], promotions: r = [] } = this.products ?? {};
    return i.length + r.length === 0 ? a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "new_none")}
      </div>` : a`
      ${this.renderProducts(e("new_in_sections"), i)}
      ${this.renderProducts(e("new_on_promotion"), r)}
    `;
  }
  renderProducts(e, t) {
    return t.length ? a`<div class="section">${e} · ${t.length}</div>
          <div class="card">
            ${V(
      t,
      (i) => i.id,
      (i) => a`<ph-product-row .ctx=${this.ctx} .product=${i}></ph-product-row>`
    )}
          </div>` : h;
  }
};
st.styles = P;
Tt([
  f({ attribute: !1 })
], st.prototype, "ctx", 2);
Tt([
  b()
], st.prototype, "products", 2);
st = Tt([
  w("ph-new-view")
], st);
var Oi = Object.defineProperty, zi = Object.getOwnPropertyDescriptor, Dt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? zi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Oi(t, i, s), s;
};
let rt = class extends g {
  willUpdate(e) {
    e.has("ctx") && this.readAt !== this.ctx.state.refreshed_at && (this.readAt = this.ctx.state.refreshed_at, this.load());
  }
  async load() {
    await this.ctx.run(`promotions ${this.readAt}`, async () => {
      this.products = await this.ctx.api.promotions();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, i = Qe(t.items), r = Xe(t.items), s = /* @__PURE__ */ new Set([
      ...i.map((n) => E(n).product.id),
      ...r.map((n) => n.equivalent?.product.id)
    ]), o = (this.products ?? []).filter((n) => !s.has(n.id));
    return o.length + i.length + r.length === 0 ? a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "promo_none")}
      </div>` : a`
      ${i.length ? a`<div class="section">${e("promo_in_list")} · ${i.length}</div>
            <div class="card">${i.map((n) => this.renderMine(n))}</div>` : h}
      ${r.length ? a`<div class="section">${e("promo_cheaper")} · ${r.length}</div>
            <div class="card">${r.map((n) => this.renderCheaper(n))}</div>` : h}
      ${o.length ? a`<div class="section">${e("promo_all")} · ${o.length}</div>
            <div class="card">
              ${V(
      o,
      (n) => n.id,
      (n) => a`<ph-product-row .ctx=${this.ctx} .product=${n}></ph-product-row>`
    )}
            </div>` : h}
    `;
  }
  renderMine(e) {
    const { change: t, format: i, localize: r } = this.ctx, { product: s, quantity: o } = E(e), n = e.selected ? o : 0;
    return a`
      <div class="row">
        ${A(s.image_url)}
        <div class="grow">
          <div class="name">${e.name}</div>
          ${H(s, i)} ${q(s, i)}
          ${N(s, r)}
        </div>
        <ph-stepper
          .value=${n}
          .min=${0}
          .lessLabel=${r("less", { name: e.name })}
          .moreLabel=${r("plus", { name: e.name })}
          @step=${(l) => t(e, le(e, l.detail))}
        ></ph-stepper>
      </div>
    `;
  }
  renderCheaper(e) {
    const { format: t, localize: i, open: r } = this.ctx, s = e.equivalent, { product: o, saving: n, percent: l } = s;
    return a`
      <div class="row">
        ${A(o.image_url)}
        <div class="grow">
          <div class="name">${o.name}</div>
          <div class="muted one-line">${i("instead_of", { name: e.name })}</div>
          ${q(o, t)}
        </div>
        <button
          class="button soft"
          @click=${() => r({ kind: "equivalent", id: e.product_id })}
        >
          ${n !== null && n > 0 ? t.less(n) : t.percentLess(l)}
        </button>
      </div>
    `;
  }
};
rt.styles = P;
Dt([
  f({ attribute: !1 })
], rt.prototype, "ctx", 2);
Dt([
  b()
], rt.prototype, "products", 2);
rt = Dt([
  w("ph-promotions-view")
], rt);
var Li = Object.defineProperty, Mi = Object.getOwnPropertyDescriptor, jt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Mi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Li(t, i, s), s;
};
let ot = class extends g {
  constructor() {
    super(...arguments), this.submit = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("input"), i = t.value.trim();
      !i || this.ctx.busy.has("search") || (t.blur(), this.ctx.run("search", async () => {
        this.products = await this.ctx.api.search(i);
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
          ${_(fe)}
        </button>
        <div class="field">
          ${_(_t, 20)}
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
    return e.has("search") ? a`<div class="empty">${t("loading")}</div>` : this.products?.length ? a`<div class="card">
      ${V(
      this.products,
      (i) => i.id,
      (i) => a`<ph-product-row .ctx=${this.ctx} .product=${i}></ph-product-row>`
    )}
    </div>` : a`<div class="empty">
        ${t(this.products ? "search_nothing" : "search_start")}
      </div>`;
  }
};
ot.styles = [
  P,
  ue,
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
jt([
  f({ attribute: !1 })
], ot.prototype, "ctx", 2);
jt([
  b()
], ot.prototype, "products", 2);
ot = jt([
  w("ph-search-view")
], ot);
var Ti = Object.defineProperty, Di = Object.getOwnPropertyDescriptor, k = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Di(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Ti(t, i, s), s;
};
const ji = ["my_list", "promotions", "new_products", "cart"], bt = "picnicHaOverlay", qi = 5e3;
let y = class extends g {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "my_list", this.searching = !1, this.menu = !1, this.busy = /* @__PURE__ */ new Set(), this.asked = /* @__PURE__ */ new Map(), this.api = new vi(() => this.hass), this.localize = Xt("en"), this.format = new Qt("en", "UTC"), this.restart = () => {
      this.stop(), this.start();
    }, this.run = async (e, t) => {
      if (this.busy.has(e))
        return !1;
      this.busy = /* @__PURE__ */ new Set([...this.busy, e]);
      try {
        return await t(), !0;
      } catch (i) {
        return this.notify(gt(this.localize, i)), !1;
      } finally {
        this.busy = new Set([...this.busy].filter((i) => i !== e));
      }
    }, this.change = async (e, t) => {
      const i = e.product_id, r = { selected: e.selected, quantity: E(e).quantity, ...t };
      this.asked = new Map(this.asked).set(i, r);
      try {
        await this.api.update(i, t);
      } catch (s) {
        this.notify(gt(this.localize, s));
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
      this.borrowStep(), this.dialog = e;
    }, this.openSearch = () => {
      this.borrowStep(), this.searching = !0;
    }, this.close = () => {
      const e = this.dialog !== void 0 || this.searching;
      this.clearOverlay(), e && history.state?.[bt] === !0 && history.back();
    }, this.onPop = () => this.clearOverlay(), this.fill = async () => {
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
        $t(this.localize, this.format.language, "fill_added", e.added.length)
      ) : this.notify(this.localize("fill_nothing"));
    }, this.refresh = () => {
      this.menu = !1, this.run("refresh", this.api.refresh);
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
        this.hear === e && (this.error = t, this.retry = setTimeout(this.restart, qi));
      }
    );
  }
  stop() {
    clearTimeout(this.retry), this.hear = void 0, this.unsubscribe?.then((e) => e()).catch(() => {
    }), this.unsubscribe = void 0;
  }
  willUpdate(e) {
    const t = this.hass.locale?.language ?? this.hass.language, i = this.hass.config.time_zone;
    (t !== this.format.language || i !== this.format.timeZone) && (this.localize = Xt(t), this.format = new Qt(t, i), this.ctx = void 0), this.data && (!this.ctx || e.has("data") || e.has("busy") || e.has("asked")) && (this.ctx = {
      api: this.api,
      state: { ...this.data, items: Ye(this.data.items, this.asked) },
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
    history.state?.[bt] !== !0 && history.pushState({ ...history.state, [bt]: !0 }, "");
  }
  clearOverlay() {
    this.dialog = void 0, this.searching = !1, this.menu = !1;
  }
  show(e) {
    this.view = e, window.scrollTo({ top: 0 });
  }
  // Drawing
  render() {
    return this.searching && this.ctx ? a`<ph-search-view .ctx=${this.ctx}></ph-search-view>` : a`
      ${this.renderToolbar()}
      <main>${this.renderPage()}</main>
      ${this.renderFooter()} ${this.renderDialog()}
    `;
  }
  renderToolbar() {
    return a`
      ${this.menu ? a`<div class="scrim" @click=${() => this.menu = !1}></div>` : h}
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Picnic HA</h1>
        ${this.ctx ? a`
              <button class="tool" aria-label=${this.localize("search")} @click=${this.openSearch}>
                ${_(_t)}
              </button>
              <button
                class="tool"
                aria-label=${this.localize("more")}
                aria-expanded=${this.menu ? "true" : "false"}
                @click=${() => this.menu = !this.menu}
              >
                ${_($e)}
              </button>
            ` : h}
        ${this.menu ? this.renderMenu() : h}
      </div>
    `;
  }
  renderMenu() {
    const { refreshed_at: e, refreshing: t } = this.data;
    return a`
      <div class="menu">
        <button ?disabled=${t} @click=${this.refresh}>
          ${this.localize(t ? "refreshing" : "refresh_prices")}
          <div class="muted">
            ${e ? this.localize("refreshed", { when: this.format.dayAndTime(e) }) : this.localize("never_refreshed")}
          </div>
        </button>
      </div>
    `;
  }
  renderPage() {
    return this.error ? a`<div class="empty">${gt(this.localize, this.error)}</div>` : this.ctx ? a`
      ${this.renderDelivery()}
      <div class="views">
        ${ji.map(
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
  renderDelivery() {
    const e = he(this.data), t = e?.cut_off;
    return a`
      <button
        class="card row delivery"
        ?disabled=${!this.data.cart}
        @click=${() => this.open({ kind: "slot" })}
      >
        ${_(be, 26)}
        <div class="grow">
          <div class="name">
            ${e ? `${this.format.day(e.start)} · ${this.format.window(e)}` : this.localize(this.data.cart ? "no_slot" : "loading")}
          </div>
          ${t ? a`<div class="muted one-line">
                ${Date.parse(t) < Date.now() ? this.localize("cut_off_passed") : this.localize("order_before", { when: this.format.weekdayAndTime(t) })}
              </div>` : h}
        </div>
        ${_(ve)}
      </button>
    `;
  }
  renderFooter() {
    return this.ctx ? a`<footer>
      <div>${this.view === "cart" ? this.renderCartTotal() : this.renderListTotal()}</div>
    </footer>` : h;
  }
  renderListTotal() {
    const { items: e } = this.ctx.state, t = ce(e).length, i = de(e).length, r = t - i, s = ct(this.data)?.minimum, o = this.busy.has("fill");
    return a`
      <div class="grow">
        <div class="name">
          ${$t(this.localize, this.format.language, "products", i)} ·
          ${this.format.money(Ge(e))}
        </div>
        ${r || s ? a`<div class="muted one-line">
              ${r ? $t(this.localize, this.format.language, "missing", r) : this.localize("minimum", { amount: this.format.round(s) })}
            </div>` : h}
      </div>
      <button class="button" ?disabled=${t === 0 || o} @click=${this.fill}>
        ${this.localize(o ? "filling" : "fill")}
      </button>
    `;
  }
  renderCartTotal() {
    const { cart: e } = this.data, t = e?.total_price ?? null, i = (ct(this.data)?.minimum ?? 0) - (t ?? 0);
    return a`
      <div class="grow">
        <div class="name">
          ${this.format.money(t)}
          ${e?.total_savings ? a`<span class="chip">
                ${this.localize("cart_savings", { amount: this.format.money(e.total_savings) })}
              </span>` : h}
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
      return h;
    if (t.kind === "slot")
      return a`<ph-slot-dialog .ctx=${e} @dialog-closed=${this.close}></ph-slot-dialog>`;
    const i = e.state.items.find((r) => r.product_id === t.id);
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
        ></ph-equivalent-dialog>` : h;
  }
};
y.styles = [
  P,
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
k([
  f({ attribute: !1 })
], y.prototype, "hass", 2);
k([
  f({ type: Boolean })
], y.prototype, "narrow", 2);
k([
  b()
], y.prototype, "data", 2);
k([
  b()
], y.prototype, "error", 2);
k([
  b()
], y.prototype, "view", 2);
k([
  b()
], y.prototype, "searching", 2);
k([
  b()
], y.prototype, "dialog", 2);
k([
  b()
], y.prototype, "menu", 2);
k([
  b()
], y.prototype, "busy", 2);
k([
  b()
], y.prototype, "asked", 2);
y = k([
  w("picnic-ha-panel")
], y);
export {
  y as PicnicHaPanel
};
