var Ze = "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z", We = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", Ft = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", Ke = "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z", Zt = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", ht = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", Ce = "M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z", Xe = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", Wt = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", lt = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", ze = "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z", Ge = "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z", Ye = "M18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5M19.5,9.5L21.46,12H17V9.5M6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5M20,8H17V4H3C1.89,4 1,4.89 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8Z", Je = "M3,13.5L2.25,12H7.5L6.9,10.5H2L1.25,9H9.05L8.45,7.5H1.11L0.25,6H4A2,2 0 0,1 6,4H18V8H21L24,12V17H22A3,3 0 0,1 19,20A3,3 0 0,1 16,17H12A3,3 0 0,1 9,20A3,3 0 0,1 6,17H4V13.5H3M19,18.5A1.5,1.5 0 0,0 20.5,17A1.5,1.5 0 0,0 19,15.5A1.5,1.5 0 0,0 17.5,17A1.5,1.5 0 0,0 19,18.5M20.5,9.5H18V12H22.46L20.5,9.5M9,18.5A1.5,1.5 0 0,0 10.5,17A1.5,1.5 0 0,0 9,15.5A1.5,1.5 0 0,0 7.5,17A1.5,1.5 0 0,0 9,18.5Z";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const xt = globalThis, Kt = xt.ShadowRoot && (xt.ShadyCSS === void 0 || xt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Xt = Symbol(), ce = /* @__PURE__ */ new WeakMap();
let Le = class {
  constructor(t, i, n) {
    if (this._$cssResult$ = !0, n !== Xt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (Kt && t === void 0) {
      const n = i !== void 0 && i.length === 1;
      n && (t = ce.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), n && ce.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Qe = (e) => new Le(typeof e == "string" ? e : e + "", void 0, Xt), x = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((n, s, r) => n + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + e[r + 1], e[0]);
  return new Le(i, e, Xt);
}, ti = (e, t) => {
  if (Kt) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const n = document.createElement("style"), s = xt.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = i.cssText, e.appendChild(n);
  }
}, he = Kt ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const n of t.cssRules) i += n.cssText;
  return Qe(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ei, defineProperty: ii, getOwnPropertyDescriptor: si, getOwnPropertyNames: ni, getOwnPropertySymbols: ri, getPrototypeOf: oi } = Object, Ct = globalThis, pe = Ct.trustedTypes, ai = pe ? pe.emptyScript : "", li = Ct.reactiveElementPolyfillSupport, dt = (e, t) => e, yt = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? ai : null;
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
} }, Gt = (e, t) => !ei(e, t), ue = { attribute: !0, type: String, converter: yt, reflect: !1, useDefault: !1, hasChanged: Gt };
Symbol.metadata ??= Symbol("metadata"), Ct.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let K = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = ue) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const n = Symbol(), s = this.getPropertyDescriptor(t, n, i);
      s !== void 0 && ii(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, i, n) {
    const { get: s, set: r } = si(this.prototype, t) ?? { get() {
      return this[i];
    }, set(o) {
      this[i] = o;
    } };
    return { get: s, set(o) {
      const d = s?.call(this);
      r?.call(this, o), this.requestUpdate(t, d, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? ue;
  }
  static _$Ei() {
    if (this.hasOwnProperty(dt("elementProperties"))) return;
    const t = oi(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(dt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(dt("properties"))) {
      const i = this.properties, n = [...ni(i), ...ri(i)];
      for (const s of n) this.createProperty(s, i[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [n, s] of i) this.elementProperties.set(n, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, n] of this.elementProperties) {
      const s = this._$Eu(i, n);
      s !== void 0 && this._$Eh.set(s, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const n = new Set(t.flat(1 / 0).reverse());
      for (const s of n) i.unshift(he(s));
    } else t !== void 0 && i.push(he(t));
    return i;
  }
  static _$Eu(t, i) {
    const n = i.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof t == "string" ? t.toLowerCase() : void 0;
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
    for (const n of i.keys()) this.hasOwnProperty(n) && (t.set(n, this[n]), delete this[n]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ti(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, i, n) {
    this._$AK(t, n);
  }
  _$ET(t, i) {
    const n = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, n);
    if (s !== void 0 && n.reflect === !0) {
      const r = (n.converter?.toAttribute !== void 0 ? n.converter : yt).toAttribute(i, n.type);
      this._$Em = t, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(t, i) {
    const n = this.constructor, s = n._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const r = n.getPropertyOptions(s), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : yt;
      this._$Em = s;
      const d = o.fromAttribute(i, r.type);
      this[s] = d ?? this._$Ej?.get(s) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, i, n, s = !1, r) {
    if (t !== void 0) {
      const o = this.constructor;
      if (s === !1 && (r = this[t]), n ??= o.getPropertyOptions(t), !((n.hasChanged ?? Gt)(r, i) || n.useDefault && n.reflect && r === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, n)))) return;
      this.C(t, i, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: n, reflect: s, wrapped: r }, o) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? i ?? this[t]), r !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || n || (i = void 0), this._$AL.set(t, i)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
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
        for (const [s, r] of this._$Ep) this[s] = r;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [s, r] of n) {
        const { wrapped: o } = r, d = this[s];
        o !== !0 || this._$AL.has(s) || d === void 0 || this.C(s, void 0, r, d);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (n) {
      throw t = !1, this._$EM(), n;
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
K.elementStyles = [], K.shadowRootOptions = { mode: "open" }, K[dt("elementProperties")] = /* @__PURE__ */ new Map(), K[dt("finalized")] = /* @__PURE__ */ new Map(), li?.({ ReactiveElement: K }), (Ct.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Yt = globalThis, me = (e) => e, wt = Yt.trustedTypes, fe = wt ? wt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Oe = "$lit$", E = `lit$${Math.random().toFixed(9).slice(2)}$`, Ee = "?" + E, di = `<${Ee}>`, B = document, pt = () => B.createComment(""), ut = (e) => e === null || typeof e != "object" && typeof e != "function", Jt = Array.isArray, ci = (e) => Jt(e) || typeof e?.[Symbol.iterator] == "function", Ht = `[ 	
\f\r]`, ot = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ve = /-->/g, ge = />/g, N = RegExp(`>|${Ht}(?:([^\\s"'>=/]+)(${Ht}*=${Ht}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), $e = /'/g, be = /"/g, Me = /^(?:script|style|textarea|title)$/i, De = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), a = De(1), hi = De(2), F = Symbol.for("lit-noChange"), c = Symbol.for("lit-nothing"), _e = /* @__PURE__ */ new WeakMap(), I = B.createTreeWalker(B, 129);
function je(e, t) {
  if (!Jt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return fe !== void 0 ? fe.createHTML(t) : t;
}
const pi = (e, t) => {
  const i = e.length - 1, n = [];
  let s, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ot;
  for (let d = 0; d < i; d++) {
    const l = e[d];
    let p, f, h = -1, g = 0;
    for (; g < l.length && (o.lastIndex = g, f = o.exec(l), f !== null); ) g = o.lastIndex, o === ot ? f[1] === "!--" ? o = ve : f[1] !== void 0 ? o = ge : f[2] !== void 0 ? (Me.test(f[2]) && (s = RegExp("</" + f[2], "g")), o = N) : f[3] !== void 0 && (o = N) : o === N ? f[0] === ">" ? (o = s ?? ot, h = -1) : f[1] === void 0 ? h = -2 : (h = o.lastIndex - f[2].length, p = f[1], o = f[3] === void 0 ? N : f[3] === '"' ? be : $e) : o === be || o === $e ? o = N : o === ve || o === ge ? o = ot : (o = N, s = void 0);
    const v = o === N && e[d + 1].startsWith("/>") ? " " : "";
    r += o === ot ? l + di : h >= 0 ? (n.push(p), l.slice(0, h) + Oe + l.slice(h) + E + v) : l + E + (h === -2 ? d : v);
  }
  return [je(e, r + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), n];
};
class mt {
  constructor({ strings: t, _$litType$: i }, n) {
    let s;
    this.parts = [];
    let r = 0, o = 0;
    const d = t.length - 1, l = this.parts, [p, f] = pi(t, i);
    if (this.el = mt.createElement(p, n), I.currentNode = this.el.content, i === 2 || i === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (s = I.nextNode()) !== null && l.length < d; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const h of s.getAttributeNames()) if (h.endsWith(Oe)) {
          const g = f[o++], v = s.getAttribute(h).split(E), _ = /([.?@])?(.*)/.exec(g);
          l.push({ type: 1, index: r, name: _[2], strings: v, ctor: _[1] === "." ? mi : _[1] === "?" ? fi : _[1] === "@" ? vi : zt }), s.removeAttribute(h);
        } else h.startsWith(E) && (l.push({ type: 6, index: r }), s.removeAttribute(h));
        if (Me.test(s.tagName)) {
          const h = s.textContent.split(E), g = h.length - 1;
          if (g > 0) {
            s.textContent = wt ? wt.emptyScript : "";
            for (let v = 0; v < g; v++) s.append(h[v], pt()), I.nextNode(), l.push({ type: 2, index: ++r });
            s.append(h[g], pt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Ee) l.push({ type: 2, index: r });
      else {
        let h = -1;
        for (; (h = s.data.indexOf(E, h + 1)) !== -1; ) l.push({ type: 7, index: r }), h += E.length - 1;
      }
      r++;
    }
  }
  static createElement(t, i) {
    const n = B.createElement("template");
    return n.innerHTML = t, n;
  }
}
function X(e, t, i = e, n) {
  if (t === F) return t;
  let s = n !== void 0 ? i._$Co?.[n] : i._$Cl;
  const r = ut(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(e), s._$AT(e, i, n)), n !== void 0 ? (i._$Co ??= [])[n] = s : i._$Cl = s), s !== void 0 && (t = X(e, s._$AS(e, t.values), s, n)), t;
}
class ui {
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
    const { el: { content: i }, parts: n } = this._$AD, s = (t?.creationScope ?? B).importNode(i, !0);
    I.currentNode = s;
    let r = I.nextNode(), o = 0, d = 0, l = n[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let p;
        l.type === 2 ? p = new tt(r, r.nextSibling, this, t) : l.type === 1 ? p = new l.ctor(r, l.name, l.strings, this, t) : l.type === 6 && (p = new gi(r, this, t)), this._$AV.push(p), l = n[++d];
      }
      o !== l?.index && (r = I.nextNode(), o++);
    }
    return I.currentNode = B, s;
  }
  p(t) {
    let i = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(t, n, i), i += n.strings.length - 2) : n._$AI(t[i])), i++;
  }
}
class tt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, i, n, s) {
    this.type = 2, this._$AH = c, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = n, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    t = X(this, t, i), ut(t) ? t === c || t == null || t === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : t !== this._$AH && t !== F && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : ci(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== c && ut(this._$AH) ? this._$AA.nextSibling.data = t : this.T(B.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: i, _$litType$: n } = t, s = typeof n == "number" ? this._$AC(t) : (n.el === void 0 && (n.el = mt.createElement(je(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(i);
    else {
      const r = new ui(s, this), o = r.u(this.options);
      r.p(i), this.T(o), this._$AH = r;
    }
  }
  _$AC(t) {
    let i = _e.get(t.strings);
    return i === void 0 && _e.set(t.strings, i = new mt(t)), i;
  }
  k(t) {
    Jt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let n, s = 0;
    for (const r of t) s === i.length ? i.push(n = new tt(this.O(pt()), this.O(pt()), this, this.options)) : n = i[s], n._$AI(r), s++;
    s < i.length && (this._$AR(n && n._$AB.nextSibling, s), i.length = s);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); t !== this._$AB; ) {
      const n = me(t).nextSibling;
      me(t).remove(), t = n;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class zt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, n, s, r) {
    this.type = 1, this._$AH = c, this._$AN = void 0, this.element = t, this.name = i, this._$AM = s, this.options = r, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = c;
  }
  _$AI(t, i = this, n, s) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = X(this, t, i, 0), o = !ut(t) || t !== this._$AH && t !== F, o && (this._$AH = t);
    else {
      const d = t;
      let l, p;
      for (t = r[0], l = 0; l < r.length - 1; l++) p = X(this, d[n + l], i, l), p === F && (p = this._$AH[l]), o ||= !ut(p) || p !== this._$AH[l], p === c ? t = c : t !== c && (t += (p ?? "") + r[l + 1]), this._$AH[l] = p;
    }
    o && !s && this.j(t);
  }
  j(t) {
    t === c ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class mi extends zt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === c ? void 0 : t;
  }
}
class fi extends zt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== c);
  }
}
class vi extends zt {
  constructor(t, i, n, s, r) {
    super(t, i, n, s, r), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = X(this, t, i, 0) ?? c) === F) return;
    const n = this._$AH, s = t === c && n !== c || t.capture !== n.capture || t.once !== n.once || t.passive !== n.passive, r = t !== c && (n === c || s);
    s && this.element.removeEventListener(this.name, this, n), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class gi {
  constructor(t, i, n) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    X(this, t);
  }
}
const $i = { I: tt }, bi = Yt.litHtmlPolyfillSupport;
bi?.(mt, tt), (Yt.litHtmlVersions ??= []).push("3.3.3");
const _i = (e, t, i) => {
  const n = i?.renderBefore ?? t;
  let s = n._$litPart$;
  if (s === void 0) {
    const r = i?.renderBefore ?? null;
    n._$litPart$ = s = new tt(t.insertBefore(pt(), r), r, void 0, i ?? {});
  }
  return s._$AI(e), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Qt = globalThis;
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = _i(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return F;
  }
};
b._$litElement$ = !0, b.finalized = !0, Qt.litElementHydrateSupport?.({ LitElement: b });
const xi = Qt.litElementPolyfillSupport;
xi?.({ LitElement: b });
(Qt.litElementVersions ??= []).push("4.2.2");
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
const yi = { attribute: !0, type: String, converter: yt, reflect: !1, hasChanged: Gt }, wi = (e = yi, t, i) => {
  const { kind: n, metadata: s } = i;
  let r = globalThis.litPropertyMetadata.get(s);
  if (r === void 0 && globalThis.litPropertyMetadata.set(s, r = /* @__PURE__ */ new Map()), n === "setter" && ((e = Object.create(e)).wrapped = !0), r.set(i.name, e), n === "accessor") {
    const { name: o } = i;
    return { set(d) {
      const l = t.get.call(this);
      t.set.call(this, d), this.requestUpdate(o, l, e, !0, d);
    }, init(d) {
      return d !== void 0 && this.C(o, void 0, e, d), d;
    } };
  }
  if (n === "setter") {
    const { name: o } = i;
    return function(d) {
      const l = this[o];
      t.call(this, d), this.requestUpdate(o, l, e, !0, d);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function u(e) {
  return (t, i) => typeof i == "object" ? wi(e, t, i) : ((n, s, r) => {
    const o = s.hasOwnProperty(r);
    return s.constructor.createProperty(r, n), o ? Object.getOwnPropertyDescriptor(s, r) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function m(e) {
  return u({ ...e, state: !0, attribute: !1 });
}
function Te(e, t) {
  let i = e.price;
  for (const [n, s] of e.price_ranges)
    t >= n && (i = s);
  return i === null ? null : i * t;
}
function D(e) {
  return e.swap ?? { product: e.product, quantity: e.quantity };
}
function te(e) {
  return [
    { ...D(e), variant: null },
    ...e.variants.map((t) => ({
      product: t,
      quantity: t.quantity,
      variant: t.id
    }))
  ].sort((t, i) => (t.product.unit_price ?? 1 / 0) - (i.product.unit_price ?? 1 / 0));
}
function Lt(e) {
  return te(e).filter((t) => t.quantity > 0);
}
function Vt(e) {
  return Lt(e).reduce((t, i) => t + i.quantity, 0);
}
function qe(e) {
  return Lt(e).filter((t) => t.product.available !== !1).reduce((t, i) => t + (Te(i.product, i.quantity) ?? 0), 0);
}
function Ai(e) {
  const t = Lt(e), i = (t.length > 1 ? t : te(e)).map((n) => n.product);
  return t.map((n) => `${n.quantity} × ${Ne(n.product, i)}`).join(", ");
}
function ki(e, t) {
  const i = Object.fromEntries(
    e.variants.map((n) => [n.id, n.quantity])
  );
  return {
    selected: e.selected,
    quantity: D(e).quantity,
    ...t,
    variants: { ...i, ...t.variants }
  };
}
function Pi(e, t) {
  return e.map((i) => {
    const n = t.get(i.product_id);
    if (!n)
      return i;
    const { selected: s, quantity: r } = n, o = i.variants.map((d) => ({
      ...d,
      quantity: n.variants[d.id] ?? d.quantity
    }));
    return i.swap ? { ...i, selected: s, variants: o, swap: { ...i.swap, quantity: r } } : { ...i, selected: s, variants: o, quantity: r };
  });
}
function It(e, t, i = null) {
  const n = i === null ? D(e).quantity : e.variants.find((r) => r.id === i)?.quantity ?? 0, s = Math.max(0, n + t);
  return !e.selected || Vt(e) - n + s <= 0 ? { selected: t > 0 } : i === null ? { quantity: s } : { variants: { [i]: s } };
}
function Re(e) {
  return e.filter((t) => t.selected);
}
function He(e) {
  return Re(e).filter(
    (t) => Lt(t).some((i) => i.product.available !== !1)
  );
}
function Si(e) {
  return He(e).reduce((t, i) => t + qe(i), 0);
}
function Ci(e, t) {
  const i = new Set(t.map((s) => s.id)), n = t.map((s) => ({
    aisle: s,
    items: e.filter((r) => r.aisle_id === s.id)
  }));
  return n.push({
    aisle: null,
    items: e.filter((s) => s.aisle_id === null || !i.has(s.aisle_id))
  }), n.filter((s) => s.items.length > 0);
}
function ee(e, t) {
  return t.vegetarian ? e.not_vegetarian ?? t.found[e.id] ?? null : null;
}
function At(e) {
  return ` ${(e.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).join(" ")} `;
}
function Bt(e, t) {
  const i = At(t);
  return i.trim() !== "" && At(e).includes(i);
}
function zi(e) {
  const t = e.trim().split(/\s+/), i = t.findIndex((n, s) => s > 0 && !/^\p{Lu}/u.test(n));
  return t.slice(0, i === -1 ? t.length : i).join(" ");
}
function Ue(e, t) {
  const i = t.trim(), n = e.words.some((s) => Bt(s, i) && Bt(i, s));
  return !i || n ? e : { ...e, words: [...e.words, i] };
}
function ie(e, t) {
  const { aisles: i, sections: n, words: s } = t.hiding;
  if (t.items.some((d) => d.product_id === e.id))
    return null;
  const r = s.find((d) => Bt(e.name, d));
  if (r !== void 0)
    return r;
  const o = e.place ?? t.places[e.id];
  return o ? i.includes(o[0]) ? t.aisles.find((d) => d.id === o[0])?.name ?? o[0] : n.find((d) => d.id === o[1])?.name ?? null : null;
}
function ft(e, t) {
  const i = { shown: [], notVegetarian: [], hidden: [] };
  for (const n of e)
    ie(n, t) !== null ? i.hidden.push(n) : ee(n, t) !== null ? i.notVegetarian.push(n) : i.shown.push(n);
  return i;
}
function se(e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e) {
    const n = t.get(i.name);
    n ? n.push(i) : t.set(i.name, [i]);
  }
  return [...t.values()].map(
    (i) => [...i].sort((n, s) => (n.price ?? 1 / 0) - (s.price ?? 1 / 0))
  );
}
function Ne(e, t) {
  const i = (d) => At(d).trim(), n = new Set(
    e.name.split(/\s+/).map(i).filter((d) => t.every((l) => At(l.name).includes(` ${d} `)))
  ), s = e.name.split(/\s+/).filter((d) => i(d) && !n.has(i(d))).join(" "), r = new Set(t.map((d) => d.unit_quantity));
  return [
    s.charAt(0).toUpperCase() + s.slice(1),
    !s || r.size > 1 ? e.unit_quantity : null
  ].filter(Boolean).join(" · ") || e.name;
}
function Li(...e) {
  return {
    shown: e.flatMap((t) => t.shown),
    notVegetarian: e.flatMap((t) => t.notVegetarian),
    hidden: e.flatMap((t) => t.hidden)
  };
}
function Oi(e) {
  return e.filter((t) => D(t).product.promotion !== null);
}
function Ei(e) {
  return e.filter((t) => t.equivalent?.product.promotion != null);
}
function kt(e) {
  return e.cart?.slots.find((t) => t.id === e.cart?.selected_slot_id);
}
function Ve(e) {
  return e.cart?.slot_chosen ? kt(e) : void 0;
}
function Mi(e, t) {
  const i = /* @__PURE__ */ new Map();
  for (const n of [...e].sort((s, r) => Date.parse(s.start) - Date.parse(r.start))) {
    const s = t.dayKey(n.start);
    i.set(s, [...i.get(s) ?? [], n]);
  }
  return [...i].map(([n, s]) => ({ key: n, slots: s }));
}
const ne = {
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
  cheapest_kg: "cheapest per kilo",
  cheapest_l: "cheapest per litre",
  cheapest_unit: "cheapest per unit",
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
}, Di = {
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
  cheapest_kg: "le moins cher au kilo",
  cheapest_l: "le moins cher au litre",
  cheapest_unit: "le moins cher à l'unité",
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
}, ji = { en: ne, fr: Di };
function xe(e) {
  const t = ji[e.split("-")[0].toLowerCase()] ?? ne;
  return (i, n = {}) => t[i].replace(/\{(\w+)\}/g, (s, r) => String(n[r] ?? s));
}
function ct(e, t, i, n, s = {}) {
  const r = new Intl.PluralRules(t).select(n) === "one" ? "one" : "other";
  return e(`${i}_${r}`, { ...s, count: n });
}
function Ut(e, t) {
  const i = `error_${t?.code}`;
  return e(i in ne ? i : "error_other");
}
function $(e, t = 24) {
  return a`<svg width=${t} height=${t} viewBox="0 0 24 24" aria-hidden="true">
    ${hi`<path d=${e}></path>`}
  </svg>`;
}
function A(e, t = "") {
  return a`<div class="photo ${t}">
    ${e ? a`<img src=${e} alt="" loading="lazy" decoding="async" />` : c}
  </div>`;
}
function Ti(e, t) {
  return a`${e.promotion !== null && e.old_price !== null ? a`<s>${t.money(e.old_price)}</s> ` : c}${t.money(e.price)}`;
}
function M(e, t) {
  const i = t.unitPrice(e);
  return a`<div class="muted">
      ${e.unit_quantity ? `${e.unit_quantity} · ` : c}<span class="price"
        >${Ti(e, t)}</span
      >
    </div>
    ${i ? a`<div class="muted">${i}</div>` : c}`;
}
function C(e, t) {
  const i = e.promotion === null ? null : t.promotion(e);
  return i === null ? c : a`<span class="chip">${i}</span>`;
}
function Ie(e, t) {
  return e.new ? a`<span class="chip">${t("new_product")}</span>` : c;
}
function O(e, t) {
  return e.available === !1 ? a`<span class="chip missing">${t("out_of_stock")}</span>` : c;
}
function Z(e, { localize: t, state: i }) {
  const n = ee(e, i);
  return n === null ? c : a`<span class="chip missing">${t(`kind_${n}`)}</span>`;
}
function re(e, { state: t }) {
  const i = ie(e, t);
  return i === null ? c : a`<span class="chip missing">${i}</span>`;
}
function Ot({ notVegetarian: e, hidden: t }, i, { format: n, localize: s }, r) {
  const o = e.length + t.length, d = t.length ? e.length ? "hidden_by_both" : "hidden_aisles" : "vegetarian";
  return o === 0 ? c : a`<div class="card row hidden-line">
        <div class="grow">
          <div>${ct(s, n.language, "hidden", o)}</div>
          <div class="muted">${s(d)}</div>
        </div>
        <button class="button soft" aria-pressed=${i ? "true" : "false"} @click=${r}>
          ${s(i ? "hide" : "show")}
        </button>
      </div>`;
}
function Et({ notVegetarian: e, hidden: t }, i, { localize: n }, s) {
  if (!i)
    return c;
  const r = (o, d) => d.length ? a`<div class="section">${o} · ${d.length}</div>
          <div class="card">${d.map(s)}</div>` : c;
  return a`${r(n("not_vegetarian"), e)}
  ${r(n("hidden_aisles"), t)}`;
}
var qi = Object.defineProperty, Ri = Object.getOwnPropertyDescriptor, oe = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? Ri(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && qi(t, i, s), s;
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
oe([
  u({ type: String })
], vt.prototype, "heading", 2);
oe([
  u({ type: String })
], vt.prototype, "closeLabel", 2);
vt = oe([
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
`, Mt = x`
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
var Hi = Object.defineProperty, Ui = Object.getOwnPropertyDescriptor, ae = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? Ui(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && Hi(t, i, s), s;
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
    const { format: n, localize: s } = this.ctx, r = [e.unit_quantity, n.unitPrice(e)].filter(Boolean);
    return a`
      <div class="row">
        ${A(e.image_url, "large")}
        <div class="grow">
          <div class="name two">${t > 1 ? `${t} × ` : ""}${e.name}</div>
          <div class="muted">${r.join(" · ")}</div>
          ${C(e, n)}
        </div>
        <div class="sum">
          <div class="name">${n.money(Te(e, t))}</div>
          ${i ? a`<div class="muted">${i}</div>` : c}
          ${e.promotion !== null && e.old_price !== null ? a`<div class="muted">
                ${s("usually", { amount: n.money(e.old_price) })}
              </div>` : c}
        </div>
      </div>
    `;
  }
  async choose(e) {
    const { api: t, close: i, run: n } = this.ctx, s = this.item.equivalent.product.id;
    await n("equivalent", () => t.choose(this.item.product_id, s, e)) && i();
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
ae([
  u({ attribute: !1 })
], gt.prototype, "ctx", 2);
ae([
  u({ attribute: !1 })
], gt.prototype, "item", 2);
gt = ae([
  y("ph-equivalent-dialog")
], gt);
var Ni = Object.defineProperty, Vi = Object.getOwnPropertyDescriptor, Dt = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? Vi(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && Ni(t, i, s), s;
};
let G = class extends b {
  constructor() {
    super(...arguments), this.sections = {}, this.addWord = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("form input");
      this.save(Ue(this.ctx.state.hiding, t.value)), t.value = "";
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
      (n) => a`<span class="word">
                    ${n}
                    <button
                      class="round"
                      aria-label=${e("word_unhide", { word: n })}
                      @click=${() => this.save({ words: i.filter((s) => s !== n) })}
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
        <div class="card">${t.aisles.map((n) => this.renderAisle(n))}</div>
        <div slot="actions" class="actions">
          <button class="button" @click=${this.close}>${e("close")}</button>
        </div>
      </ph-dialog>
    `;
  }
  renderAisle(e) {
    const { localize: t, state: i } = this.ctx, { aisles: n, sections: s } = i.hiding, r = n.includes(e.id), o = this.opened === e.id, d = this.sections[e.id];
    return a`
      <div class="row option">
        <button
          class="grow expand"
          aria-expanded=${o ? "true" : "false"}
          aria-label=${t("aisle_open", { name: e.name })}
          @click=${() => this.open(e.id)}
        >
          <span class="grow">${e.name}</span>
          ${$(o ? Ft : Zt, 20)}
        </button>
        <button
          class="toggle"
          role="switch"
          aria-checked=${r ? "true" : "false"}
          aria-label=${e.name}
          @click=${() => this.save({
      aisles: r ? n.filter((l) => l !== e.id) : [...n, e.id]
    })}
        >
          <span class="switch"></span>
        </button>
      </div>
      ${o ? d ? d.map((l) => {
      const p = r || s.some((f) => f.id === l.id);
      return a`<button
                class="row sub"
                role="switch"
                aria-checked=${p ? "true" : "false"}
                ?disabled=${r}
                @click=${() => this.save({
        sections: p ? s.filter((f) => f.id !== l.id) : [...s, { ...l, aisle_id: e.id }]
      })}
              >
                <span class="grow">${l.name}</span>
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
    const { api: t, run: i, state: n } = this.ctx;
    i("hiding", () => t.setHiding({ ...n.hiding, ...e }));
  }
};
G.styles = [
  w,
  Mt,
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
Dt([
  u({ attribute: !1 })
], G.prototype, "ctx", 2);
Dt([
  m()
], G.prototype, "opened", 2);
Dt([
  m()
], G.prototype, "sections", 2);
G = Dt([
  y("ph-hidden-dialog")
], G);
var Ii = Object.defineProperty, Bi = Object.getOwnPropertyDescriptor, et = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? Bi(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && Ii(t, i, s), s;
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
                @click=${(n) => this.step(n, -1)}
              >
                ${$(Ke, 28)}
              </button>
              <button
                class="round next"
                aria-label=${e("photo_next")}
                @click=${(n) => this.step(n, 1)}
              >
                ${$(Zt, 28)}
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
  m()
], j.prototype, "images", 2);
et([
  m()
], j.prototype, "index", 2);
j = et([
  y("ph-photo-viewer")
], j);
function Fi(e) {
  const t = e.split("**");
  return t.length % 2 === 0 && (t.push(`**${t.pop()}`), t.splice(-2, 2, t.slice(-2).join(""))), t.map((i, n) => ({ text: i, bold: n % 2 === 1 })).filter((i) => i.text !== "");
}
function ye(e) {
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
var Zi = Object.defineProperty, Wi = Object.getOwnPropertyDescriptor, bt = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? Wi(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && Zi(t, i, s), s;
};
let W = class extends b {
  constructor() {
    super(...arguments), this.formats = [], this.addToCart = async () => {
      const { api: e, localize: t, notify: i, run: n } = this.ctx, { id: s, name: r } = this.shown;
      await n(s, () => e.changeCart(s, 1)) && i(t("added_to_cart", { name: r }));
    };
  }
  render() {
    const { busy: e, format: t, localize: i, state: n } = this.ctx, s = this.shown, r = n.items.some((o) => o.product_id === s.id);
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
            ${M(s, t)} ${C(s, t)}
            ${Ie(s, i)} ${O(s, i)}
            ${Z(s, this.ctx)} ${re(s, this.ctx)}
          </div>
        </button>
        <button
          class="round star ${r ? "on" : ""}"
          aria-pressed=${r ? "true" : "false"}
          aria-label="${i(r ? "remove_from_list" : "add_to_list")} : ${s.name}"
          ?disabled=${e.has(s.id)}
          @click=${() => this.toggle(r)}
        >
          ${$(ze, 20)}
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
    const { api: t, localize: i, notify: n, run: s } = this.ctx, { id: r, name: o } = this.shown;
    await s(r, () => e ? t.remove(r) : t.add(r)) && !e && n(i("added_to_list", { name: o }));
  }
};
W.styles = [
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
], W.prototype, "ctx", 2);
bt([
  u({ attribute: !1 })
], W.prototype, "product", 2);
bt([
  u({ attribute: !1 })
], W.prototype, "formats", 2);
bt([
  m()
], W.prototype, "chosen", 2);
W = bt([
  y("ph-product-row")
], W);
var Ki = Object.defineProperty, Xi = Object.getOwnPropertyDescriptor, it = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? Xi(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && Ki(t, i, s), s;
};
function we(e) {
  return Fi(e).map((t) => t.bold ? a`<b>${t.text}</b>` : t.text);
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
              ${t.highlights.map((i) => a`<li>${we(i)}</li>`)}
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
      <div class="card">${i.map((n) => this.renderFold(n))}</div>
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
        <span class="grow">${e.title}</span>${$(Ft, 22)}
      </button>
      ${t ? a`<div class="folded">
              ${e.paragraphs.map((i) => a`<div class="text">${we(i)}</div>`)}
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
      (n) => ee(n, t.state) === null && ie(n, t.state) === null
    );
    return i.length ? a`
      <div class="section">${t.localize("alternatives")}</div>
      <div class="card">
        ${i.map((n) => a`<ph-product-row .ctx=${t} .product=${n}></ph-product-row>`)}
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
  m()
], T.prototype, "sheet", 2);
it([
  m()
], T.prototype, "unfolded", 2);
T = it([
  y("ph-product-sheet")
], T);
var Gi = Object.defineProperty, Yi = Object.getOwnPropertyDescriptor, st = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? Yi(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && Gi(t, i, s), s;
};
let q = class extends b {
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
    const n = Math.max(0, e.daysSince(i));
    return a`<div class="muted last">
      ${n === 0 ? t("last_purchase_today") : ct(t, e.language, "last_purchase", n, {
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
            ${M(i, e)}
            ${C(i, e)} ${O(i, t)}
            ${Z(i, this.ctx)}
          </div>
          <button
            class="round"
            aria-label=${t("rename")}
            aria-expanded=${this.renaming ? "true" : "false"}
            @click=${this.toggleRename}
          >
            ${$(Ce, 22)}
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
            <span class="grow">${t("product_details")}</span>${$(Ft, 22)}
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
      (n, s) => this.renderSubstitute(n, s + 1)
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
    const { api: e, busy: t, format: i, localize: n, open: s, run: r } = this.ctx, o = this.item.product_id, d = (l, p) => a`
      <div class="row substitute">
        ${A(l.image_url)}
        <div class="grow">
          <div class="name two">${l.name}</div>
          ${M(l, i)} ${C(l, i)}
          ${O(l, n)}
        </div>
        ${p}
      </div>
    `;
    return a`
      <div class="section">${n("variants")}</div>
      ${this.item.variants.map(
      (l) => d(
        l,
        a`<button
            class="round star"
            aria-label="${n("variant_remove")} : ${l.name}"
            ?disabled=${t.has("variant")}
            @click=${() => r("variant", () => e.removeVariant(o, l.id))}
          >
            ${$(ht, 20)}
          </button>`
      )
    )}
      <button
        class="button soft back"
        @click=${() => s({ kind: "substitute", id: o, take: !1, variant: !0 })}
      >
        ${$(lt, 20)}${n("variant_add")}
      </button>
      ${this.item.formats.length ? a`<div class="section">${n("formats")}</div>
            ${this.item.formats.map(
      (l) => d(
        l,
        a`<button
                  class="round"
                  aria-label="${n("format_add")} : ${l.unit_quantity ?? l.name}"
                  ?disabled=${t.has("variant")}
                  @click=${() => r("variant", () => e.addVariant(o, l.id))}
                >
                  ${$(lt, 22)}
                </button>`
      )
    )}` : c}
    `;
  }
  renderSubstitute(e, t) {
    const { api: i, busy: n, format: s, localize: r, run: o } = this.ctx;
    return a`
      <div class="row substitute">
        <span class="rank">${t}</span>
        ${A(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${M(e, s)} ${O(e, r)}
          ${Z(e, this.ctx)}
        </div>
        <button
          class="round star"
          aria-label="${r("substitute_remove")} : ${e.name}"
          ?disabled=${n.has("substitute")}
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
q.styles = [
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
], q.prototype, "ctx", 2);
st([
  u({ attribute: !1 })
], q.prototype, "item", 2);
st([
  m()
], q.prototype, "renaming", 2);
st([
  m()
], q.prototype, "zoomed", 2);
st([
  m()
], q.prototype, "sheetOpen", 2);
q = st([
  y("ph-item-dialog")
], q);
var Ji = Object.defineProperty, Qi = Object.getOwnPropertyDescriptor, nt = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? Qi(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && Ji(t, i, s), s;
};
let R = class extends b {
  constructor() {
    super(...arguments), this.hiding = !1, this.zoomed = !1, this.toggleHiding = async () => {
      if (this.hiding = !this.hiding, !this.hiding || this.place !== void 0)
        return;
      const { api: e, run: t, state: i } = this.ctx, { id: n } = this.product;
      await t(`place ${n}`, async () => {
        const r = (await e.sheet(n)).place, o = r && i.aisles.find((l) => l.id === r.aisle_id);
        if (!r || !o) {
          this.place = null;
          return;
        }
        const d = await e.sections(o.id);
        this.place = { aisle: o, section: d.find((l) => l.id === r.section_id) };
      }) || (this.place = null);
    }, this.addWord = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("#word");
      this.save(Ue(this.ctx.state.hiding, t.value));
    }, this.addToCart = async () => {
      const { api: e, localize: t, notify: i, run: n } = this.ctx, { id: s, name: r } = this.product;
      await n(s, () => e.changeCart(s, 1)) && i(t("added_to_cart", { name: r }));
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
    const { busy: e, format: t, localize: i, state: n } = this.ctx, s = this.product, r = n.items.some((o) => o.product_id === s.id);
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
            ${M(s, t)}
            ${C(s, t)} ${Ie(s, i)}
            ${O(s, i)} ${Z(s, this.ctx)}
            ${re(s, this.ctx)}
          </div>
          <button
            class="round"
            aria-label=${i("hide_menu")}
            aria-expanded=${this.hiding ? "true" : "false"}
            @click=${this.toggleHiding}
          >
            ${$(Ce, 22)}
          </button>
        </div>
        ${this.hiding ? this.renderHiding() : c}
        <ph-product-sheet .ctx=${this.ctx} .productId=${s.id}></ph-product-sheet>
        <div slot="actions" class="actions">
          <button
            class="button soft"
            aria-pressed=${r ? "true" : "false"}
            ?disabled=${e.has(s.id)}
            @click=${() => this.toggle(r)}
          >
            ${$(r ? ze : Ge, 20)}${i(r ? "kept" : "keep")}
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
    const { localize: e, state: t } = this.ctx, { aisles: i, sections: n } = t.hiding, s = this.place, r = !!s && i.includes(s.aisle.id), o = s?.section, d = !!o && n.some((l) => l.id === o.id);
    return a`
      <div class="section">${e("hide")}</div>
      <div class="card">
        ${s === void 0 ? a`<div class="muted empty">${e("loading")}</div>` : s === null ? c : a`${o ? a`<button
                      class="row option"
                      role="switch"
                      aria-checked=${r || d ? "true" : "false"}
                      ?disabled=${r}
                      @click=${() => this.save({
      sections: d ? n.filter((l) => l.id !== o.id) : [...n, { ...o, aisle_id: s.aisle.id }]
    })}
                    >
                      <span class="grow">${e("hide_section", { name: o.name })}</span>
                      <span class="switch"></span>
                    </button>` : c}
                <button
                  class="row option"
                  role="switch"
                  aria-checked=${r ? "true" : "false"}
                  @click=${() => this.save({
      aisles: r ? i.filter((l) => l !== s.aisle.id) : [...i, s.aisle.id]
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
                .value=${zi(this.product.name)}
              />
            </div>
            <button class="button soft">${e("hide")}</button>
          </div>
        </form>
      </div>
    `;
  }
  save(e) {
    const { api: t, run: i, state: n } = this.ctx;
    i("hiding", () => t.setHiding({ ...n.hiding, ...e }));
  }
  async toggle(e) {
    const { api: t, localize: i, notify: n, run: s } = this.ctx, { id: r, name: o } = this.product;
    await s(r, () => e ? t.remove(r) : t.add(r)) && !e && n(i("added_to_list", { name: o }));
  }
};
R.styles = [
  w,
  Mt,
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
nt([
  u({ attribute: !1 })
], R.prototype, "ctx", 2);
nt([
  u({ attribute: !1 })
], R.prototype, "product", 2);
nt([
  m()
], R.prototype, "hiding", 2);
nt([
  m()
], R.prototype, "place", 2);
nt([
  m()
], R.prototype, "zoomed", 2);
R = nt([
  y("ph-product-dialog")
], R);
var ts = Object.defineProperty, es = Object.getOwnPropertyDescriptor, le = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? es(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && ts(t, i, s), s;
};
let $t = class extends b {
  render() {
    const { format: e, localize: t, state: i } = this.ctx, n = Ve(i), s = kt(i), r = Mi(i.cart?.slots ?? [], e), o = r.find((d) => d.key === this.day) ?? r.find((d) => d.slots.some((l) => l.id === s?.id)) ?? r[0];
    return a`
      <ph-dialog .heading=${t("slot_title")} .closeLabel=${t("close")}>
        ${o ? a`
              <div class="days">
                ${r.map(
      (d) => a`<button
                    class="day"
                    aria-pressed=${d === o ? "true" : "false"}
                    @click=${() => this.day = d.key}
                  >
                    ${e.weekday(d.slots[0].start)}<b
                      >${e.dayNumber(d.slots[0].start)}</b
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
                ${o.slots.map((d) => this.renderSlot(d, d.id === n?.id))}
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
    const { busy: i, format: n, localize: s } = this.ctx;
    return a`
      <button
        class="slot"
        role="radio"
        aria-checked=${t ? "true" : "false"}
        ?disabled=${!e.available || i.has("slot")}
        @click=${() => this.choose(e, t)}
      >
        <span class="radio"></span>
        <span class="grow">${n.window(e)}</span>
        <span class="muted">${e.available ? n.duration(e) : s("slot_full")}</span>
      </button>
    `;
  }
  async choose(e, t) {
    const { api: i, close: n, run: s } = this.ctx;
    (t || await s("slot", () => i.chooseSlot(e.id))) && n();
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
le([
  u({ attribute: !1 })
], $t.prototype, "ctx", 2);
le([
  m()
], $t.prototype, "day", 2);
$t = le([
  y("ph-slot-dialog")
], $t);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const is = { CHILD: 2 }, ss = (e) => (...t) => ({ _$litDirective$: e, values: t });
let ns = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, i, n) {
    this._$Ct = t, this._$AM = i, this._$Ci = n;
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
const { I: rs } = $i, Ae = (e) => e, ke = () => document.createComment(""), at = (e, t, i) => {
  const n = e._$AA.parentNode, s = t === void 0 ? e._$AB : t._$AA;
  if (i === void 0) {
    const r = n.insertBefore(ke(), s), o = n.insertBefore(ke(), s);
    i = new rs(r, o, e, e.options);
  } else {
    const r = i._$AB.nextSibling, o = i._$AM, d = o !== e;
    if (d) {
      let l;
      i._$AQ?.(e), i._$AM = e, i._$AP !== void 0 && (l = e._$AU) !== o._$AU && i._$AP(l);
    }
    if (r !== s || d) {
      let l = i._$AA;
      for (; l !== r; ) {
        const p = Ae(l).nextSibling;
        Ae(n).insertBefore(l, s), l = p;
      }
    }
  }
  return i;
}, V = (e, t, i = e) => (e._$AI(t, i), e), os = {}, as = (e, t = os) => e._$AH = t, ls = (e) => e._$AH, Nt = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Pe = (e, t, i) => {
  const n = /* @__PURE__ */ new Map();
  for (let s = t; s <= i; s++) n.set(e[s], s);
  return n;
}, H = ss(class extends ns {
  constructor(e) {
    if (super(e), e.type !== is.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e, t, i) {
    let n;
    i === void 0 ? i = t : t !== void 0 && (n = t);
    const s = [], r = [];
    let o = 0;
    for (const d of e) s[o] = n ? n(d, o) : o, r[o] = i(d, o), o++;
    return { values: r, keys: s };
  }
  render(e, t, i) {
    return this.dt(e, t, i).values;
  }
  update(e, [t, i, n]) {
    const s = ls(e), { values: r, keys: o } = this.dt(t, i, n);
    if (!Array.isArray(s)) return this.ut = o, r;
    const d = this.ut ??= [], l = [];
    let p, f, h = 0, g = s.length - 1, v = 0, _ = r.length - 1;
    for (; h <= g && v <= _; ) if (s[h] === null) h++;
    else if (s[g] === null) g--;
    else if (d[h] === o[v]) l[v] = V(s[h], r[v]), h++, v++;
    else if (d[g] === o[_]) l[_] = V(s[g], r[_]), g--, _--;
    else if (d[h] === o[_]) l[_] = V(s[h], r[_]), at(e, l[_ + 1], s[h]), h++, _--;
    else if (d[g] === o[v]) l[v] = V(s[g], r[v]), at(e, s[h], s[g]), g--, v++;
    else if (p === void 0 && (p = Pe(o, v, _), f = Pe(d, h, g)), p.has(d[h])) if (p.has(d[g])) {
      const L = f.get(o[v]), Rt = L !== void 0 ? s[L] : null;
      if (Rt === null) {
        const de = at(e, s[h]);
        V(de, r[v]), l[v] = de;
      } else l[v] = V(Rt, r[v]), at(e, s[h], Rt), s[L] = null;
      v++;
    } else Nt(s[g]), g--;
    else Nt(s[h]), h++;
    for (; v <= _; ) {
      const L = at(e, l[_ + 1]);
      V(L, r[v]), l[v++] = L;
    }
    for (; h <= g; ) {
      const L = s[h++];
      L !== null && Nt(L);
    }
    return this.ut = o, as(e, l), F;
  }
});
var ds = Object.defineProperty, cs = Object.getOwnPropertyDescriptor, z = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? cs(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && ds(t, i, s), s;
};
let P = class extends b {
  constructor() {
    super(...arguments), this.take = !1, this.variant = !1, this.similar = [], this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.renderProduct = (e) => {
      const { busy: t, format: i, localize: n } = this.ctx, s = this.variant && this.item.variants.some((r) => r.id === e.id);
      return a`
      <div class="row">
        ${A(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${M(e, i)} ${C(e, i)}
          ${O(e, n)} ${Z(e, this.ctx)}
          ${re(e, this.ctx)}
        </div>
        <button
          class="round ${s ? "added" : ""}"
          aria-label="${n(
        s ? "variant_remove" : this.variant ? "variant_add" : "substitute_add"
      )} : ${e.name}"
          aria-pressed=${this.variant ? s ? "true" : "false" : c}
          ?disabled=${t.has("substitute") || this.take && e.available === !1}
          @click=${() => s ? this.takeBack(e) : this.choose(e)}
        >
          ${$(s ? We : lt, 22)}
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
            ${$(Wt, 20)}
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
    const { busy: e, localize: t } = this.ctx, i = this.variant ? this.sizes ?? this.item.formats : [], n = this.found ?? [...i, ...this.similar, ...this.family ?? []];
    if (e.has("substitutes") || e.has("candidates"))
      return a`<div class="empty">${t("loading")}</div>`;
    const s = /* @__PURE__ */ new Set([
      this.item.product_id,
      ...(this.variant ? [] : this.item.substitutes).map((l) => l.id)
    ]), r = n.filter(
      (l, p) => !s.has(l.id) && n.findIndex((f) => f.id === l.id) === p
    ), o = ft(r, this.ctx.state), { shown: d } = o;
    return r.length === 0 ? a`<div class="empty">
        ${t(this.found ? "search_nothing" : "substitute_none")}
      </div>` : a`
      ${this.found ? H(d, (l) => l.id, this.renderProduct) : this.renderSections(d, i)}
      ${Ot(o, this.showAll, this.ctx, this.toggle)}
      ${Et(o, this.showAll, this.ctx, this.renderProduct)}
    `;
  }
  /** What is proposed, by where it comes from: other sizes, Picnic's similar products, the same family. */
  renderSections(e, t) {
    const { localize: i } = this.ctx, n = (d) => new Set(d.map((l) => l.id)), s = n(t), r = n(this.similar);
    return [
      [i("formats"), e.filter((d) => s.has(d.id))],
      [
        i("similar"),
        e.filter((d) => !s.has(d.id) && r.has(d.id))
      ],
      [
        i("same_family"),
        e.filter((d) => !s.has(d.id) && !r.has(d.id))
      ]
    ].map(
      ([d, l]) => l.length ? a`<div class="section">${d}</div>
            ${H(l, (p) => p.id, this.renderProduct)}` : c
    );
  }
  async choose(e) {
    const { api: t, close: i, open: n, run: s } = this.ctx, r = this.item.product_id;
    if (this.variant) {
      await s("substitute", () => t.addVariant(r, e.id));
      return;
    }
    await s("substitute", async () => {
      await t.addSubstitute(r, e.id), this.take && await t.takeSubstitute(r, e.id);
    }) && (this.take ? i() : n({ kind: "item", id: r }));
  }
  takeBack(e) {
    const { api: t, run: i } = this.ctx;
    i("substitute", () => t.removeVariant(this.item.product_id, e.id));
  }
};
P.styles = [
  w,
  Mt,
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
z([
  u({ attribute: !1 })
], P.prototype, "ctx", 2);
z([
  u({ attribute: !1 })
], P.prototype, "item", 2);
z([
  u({ type: Boolean })
], P.prototype, "take", 2);
z([
  u({ type: Boolean })
], P.prototype, "variant", 2);
z([
  m()
], P.prototype, "family", 2);
z([
  m()
], P.prototype, "similar", 2);
z([
  m()
], P.prototype, "sizes", 2);
z([
  m()
], P.prototype, "found", 2);
z([
  m()
], P.prototype, "showAll", 2);
P = z([
  y("ph-substitute-dialog")
], P);
class hs {
  constructor(t) {
    this.hass = t, this.refresh = () => this.send("refresh"), this.setVegetarian = (i) => this.send("vegetarian", { vegetarian: i }), this.setHiding = (i) => this.send("hiding", { ...i }), this.sections = (i) => this.send("sections", { aisle_id: i }), this.readCart = () => this.send("cart"), this.fillCart = () => this.send("cart/fill"), this.promotions = () => this.send("promotions"), this.newProducts = () => this.send("new"), this.search = (i) => this.send("search", { term: i }), this.sheet = (i) => this.send("product", { product_id: i }), this.add = (i) => this.send("list/add", { product_id: i }), this.remove = (i) => this.send("list/remove", { product_id: i }), this.update = (i, n) => this.send("list/update", { product_id: i, ...n }), this.choose = (i, n, s) => this.send("equivalent/choose", { product_id: i, equivalent_id: n, choice: s }), this.undo = (i) => this.send("equivalent/undo", { product_id: i }), this.candidates = (i) => this.send("substitute/candidates", { product_id: i }), this.addSubstitute = (i, n) => this.send("substitute/add", { product_id: i, other_id: n }), this.removeSubstitute = (i, n) => this.send("substitute/remove", { product_id: i, other_id: n }), this.takeSubstitute = (i, n) => this.send("substitute/take", { product_id: i, other_id: n }), this.addVariant = (i, n) => this.send("variant/add", { product_id: i, other_id: n }), this.removeVariant = (i, n) => this.send("variant/remove", { product_id: i, other_id: n }), this.changeCart = (i, n) => this.send("cart/change", { product_id: i, change: n }), this.chooseSlot = (i) => this.send("slot", { slot_id: i });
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
class Se {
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
  /** "+0,94 €/kg": how much dearer per unit. */
  unitDifference(t, i) {
    return `+${this.euros.format(t)}/${i}`;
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
    const i = Math.round((Date.parse(t.end) - Date.parse(t.start)) / 6e4), n = Math.floor(i / 60), s = i % 60;
    return n === 0 ? `${s} min` : s === 0 ? `${n} h` : `${n} h ${String(s).padStart(2, "0")}`;
  }
  /** "20 nov." */
  shortDate(t) {
    return this.date(t, { day: "numeric", month: "short" });
  }
  /** How many days, at home, from a moment to now: 0 on the same day. */
  daysSince(t, i = Date.now()) {
    const n = (s) => Date.parse(`${s}T00:00:00Z`);
    return Math.round(
      (n(this.dayKey(new Date(i).toISOString())) - n(this.dayKey(t))) / 864e5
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
var ps = Object.defineProperty, us = Object.getOwnPropertyDescriptor, rt = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? us(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && ps(t, i, s), s;
};
const ms = 99;
let U = class extends b {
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
        ?disabled=${this.disabled || this.value >= ms}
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
U.styles = x`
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
rt([
  u({ type: Number })
], U.prototype, "value", 2);
rt([
  u({ type: Number })
], U.prototype, "min", 2);
rt([
  u({ type: Boolean })
], U.prototype, "disabled", 2);
rt([
  u({ type: String })
], U.prototype, "lessLabel", 2);
rt([
  u({ type: String })
], U.prototype, "moreLabel", 2);
U = rt([
  y("ph-stepper")
], U);
var fs = Object.defineProperty, vs = Object.getOwnPropertyDescriptor, Be = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? vs(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && fs(t, i, s), s;
};
let Pt = class extends b {
  render() {
    const { localize: e, state: t } = this.ctx;
    return t.cart ? t.cart.articles.length === 0 ? a`<div class="empty">${e("empty_cart")}</div>` : a`
      <div class="section">${e("cart")} · ${t.cart.total_count ?? ""}</div>
      <div class="card">
        ${H(
      t.cart.articles,
      // A gift can be the same product as one that was bought.
      (i) => `${i.id}${i.fixed ? "-gift" : ""}`,
      (i) => this.renderArticle(i)
    )}
      </div>
    ` : a`<div class="empty">${e("loading")}</div>`;
  }
  renderArticle(e) {
    const { format: t, localize: i, open: n } = this.ctx;
    return a`
      <div class="row">
        <button
          class="open"
          aria-label=${i("open_sheet", { name: e.name })}
          @click=${() => n({ kind: "product", product: ye(e) })}
        >
          ${A(e.image_url)}
          <div class="grow">
            <div class="name two">${e.name}</div>
            <div class="muted one-line">
              ${[e.unit_quantity, t.money(e.price)].filter(Boolean).join(" · ")}
            </div>
            ${e.unit_price === null ? c : a`<div class="muted">${t.unitPrice(ye(e))}</div>`}
            ${e.promotion ? a`<span class="chip">${e.promotion}</span>` : c}
          </div>
        </button>
        ${e.fixed ? a`<span class="muted times">× ${e.quantity}</span>` : this.renderStepper(e)}
      </div>
    `;
  }
  renderStepper(e) {
    const { api: t, busy: i, localize: n, run: s } = this.ctx;
    return a`
      <ph-stepper
        .value=${e.quantity}
        .min=${0}
        .disabled=${i.has(e.id)}
        .lessLabel=${n("less", { name: e.name })}
        .moreLabel=${n("plus", { name: e.name })}
        @step=${(r) => s(e.id, () => t.changeCart(e.id, r.detail))}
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
Be([
  u({ attribute: !1 })
], Pt.prototype, "ctx", 2);
Pt = Be([
  y("ph-cart-view")
], Pt);
var gs = Object.defineProperty, $s = Object.getOwnPropertyDescriptor, Fe = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? $s(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && gs(t, i, s), s;
};
let St = class extends b {
  render() {
    const { state: e, localize: t } = this.ctx;
    return e.items.length === 0 ? a`<div class="empty">${t("empty_list")}</div>` : Ci(e.items, e.aisles).map(
      (i) => a`
        <div class="section">${i.aisle?.name ?? t("other_aisle")}</div>
        <div class="card">
          ${H(
        i.items,
        (n) => n.product_id,
        (n) => this.renderItem(n)
      )}
        </div>
      `
    );
  }
  renderItem(e) {
    const { change: t, format: i, localize: n, open: s } = this.ctx, { product: r, quantity: o } = D(e), d = e.variants.length > 0, l = d ? Vt(e) : o;
    return a`
      <div>
        <div
          class="row ${e.selected ? "" : "off"} ${e.out_of_stock ? "missing" : ""}"
        >
          <label class="tick">
            <input
              type="checkbox"
              aria-label=${n("select", { name: e.name })}
              .checked=${e.selected}
              @change=${(p) => t(e, { selected: p.target.checked })}
            />
          </label>
          <button class="open" @click=${() => s({ kind: "item", id: e.product_id })}>
            ${A(r.image_url)}
            <div class="grow">
              <div class="name">${e.name}</div>
              ${d ? a`<div class="muted">${Ai(e)}</div>
                    <div class="muted">
                      <span class="price">${i.money(qe(e))}</span>
                    </div>` : a`${M(r, i)} ${C(r, i)}`}
              ${e.out_of_stock ? O(r, n) : this.renderSwap(e)}
              ${Z(r, this.ctx)}
            </div>
          </button>
          ${e.selected && !d ? a`<ph-stepper
                .value=${o}
                .lessLabel=${n("less", { name: e.name })}
                .moreLabel=${n("plus", { name: e.name })}
                @step=${(p) => t(e, It(e, p.detail))}
              ></ph-stepper>` : a`<span class="muted times">× ${l}</span>`}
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
  /**
   * The product and its variants, the cheapest per unit first, each with its own
   * stepper: at 0 it is not taken. Several are taken at once, each with its number.
   * The last one taken stops at 1, like the stepper of any item: the box unticks it.
   */
  renderVariants(e) {
    const { change: t, format: i, localize: n } = this.ctx, s = te(e), r = s.map((o) => o.product);
    return a`
      <div class="variants" role="group" aria-label=${n("variants_of", { name: e.name })}>
        ${H(
      s,
      (o) => o.variant ?? "own",
      (o) => {
        const { product: d, quantity: l } = o, p = Ne(d, r), f = [i.money(d.price), i.unitPrice(d)];
        return a`<div class="variant ${l ? "taken" : ""}">
              ${A(d.image_url, "small")}
              <div class="grow">
                <div class="name one-line">${p}</div>
                <div class="muted one-line">${f.filter(Boolean).join(" · ")}</div>
                ${this.renderGap(o, s[0])} ${C(d, i)}
                ${O(d, n)}
              </div>
              <ph-stepper
                .value=${l}
                .min=${l && l === Vt(e) ? 1 : 0}
                .lessLabel=${n("less", { name: `${e.name} ${p}` })}
                .moreLabel=${n("plus", { name: `${e.name} ${p}` })}
                @step=${(h) => t(e, It(e, h.detail, o.variant))}
              ></ph-stepper>
            </div>`;
      }
    )}
      </div>
    `;
  }
  /** "+0,94 €/kg" against the cheapest per unit, or that it is the cheapest; or nothing. */
  renderGap({ product: e }, t) {
    const { format: i, localize: n } = this.ctx, s = t.product;
    if (e.unit_price === null || s.unit_price === null || e.unit !== s.unit)
      return c;
    const r = e.unit_price - s.unit_price, o = e.unit === "kg" || e.unit === "l" ? e.unit : "unit";
    return r < 5e-3 ? a`<div class="muted one-line best">
          ${n(`cheapest_${o}`)}
        </div>` : a`<div class="muted one-line">${i.unitDifference(r, e.unit)}</div>`;
  }
  /** Out of stock: a variant or a substitute is taken at once, the closest one is to be confirmed. */
  renderProposal(e, t) {
    const { api: i, busy: n, format: s, localize: r, open: o, run: d } = this.ctx, { product: l, quantity: p, chosen: f } = t, h = e.product_id, g = `${p > 1 ? `${p} × ` : ""}${s.money(l.price)}`;
    return a`
      <div class="equivalent">
        ${A(l.image_url, "small")}
        <div class="grow">
          <div class="name">${l.name}</div>
          <div class="muted one-line">
            ${[
      f ? e.variants.some((v) => v.id === l.id) ? `${r("variant")} · ${l.unit_quantity ?? ""}` : l.unit_quantity : r("closest"),
      g
    ].filter(Boolean).join(" · ")}
          </div>
        </div>
        <button
          class="button soft"
          ?disabled=${n.has(h)}
          @click=${() => f ? d(h, () => i.takeSubstitute(h, l.id)) : o({ kind: "substitute", id: h, take: !0 })}
        >
          ${r(f ? "take" : "pick")}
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
        min-height: 48px;
        padding: 4px 4px 4px 8px;
        border-radius: 12px;
      }

      /* Taken this time: the quiet ground of a chosen line. */
      .variant.taken {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
      }

      .variant .name {
        font-size: 14px;
      }

      .variant .muted {
        font-size: 13px;
      }

      .variant .best {
        color: color-mix(in srgb, var(--ph-good) 70%, var(--primary-text-color, #212121));
      }
    `
];
Fe([
  u({ attribute: !1 })
], St.prototype, "ctx", 2);
St = Fe([
  y("ph-list-view")
], St);
var bs = Object.defineProperty, _s = Object.getOwnPropertyDescriptor, jt = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? _s(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && bs(t, i, s), s;
};
let Y = class extends b {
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
    const { refreshed_at: t, vegetarian: i, hiding: n } = this.ctx.state, s = n.aisles.length + n.sections.length > 0, r = `${t} ${i} ${s}`;
    e.has("ctx") && this.reading !== r && (this.reading = r, this.load());
  }
  async load() {
    await this.ctx.run(`new ${this.reading}`, async () => {
      this.products = await this.ctx.api.newProducts();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, { sections: i = [], others: n = [] } = this.products ?? {};
    if (i.length + n.length === 0)
      return a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "new_none")}
      </div>`;
    const s = ft(i, t), r = ft(n, t), o = Li(s, r);
    return a`
      ${this.renderProducts(e("new_in_sections"), s.shown)}
      ${this.renderProducts(e("new_others"), r.shown)}
      ${Ot(o, this.showAll, this.ctx, this.toggle)}
      ${Et(o, this.showAll, this.ctx, this.productRow)}
    `;
  }
  renderProducts(e, t) {
    const i = se(t);
    return i.length ? a`<div class="section">${e} · ${i.length}</div>
          <div class="card">
            ${H(i, (n) => n[0].id, this.groupRow)}
          </div>` : c;
  }
};
Y.styles = w;
jt([
  u({ attribute: !1 })
], Y.prototype, "ctx", 2);
jt([
  m()
], Y.prototype, "products", 2);
jt([
  m()
], Y.prototype, "showAll", 2);
Y = jt([
  y("ph-new-view")
], Y);
var xs = Object.defineProperty, ys = Object.getOwnPropertyDescriptor, Tt = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? ys(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && xs(t, i, s), s;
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
    const { refreshed_at: t, vegetarian: i, hiding: n } = this.ctx.state, s = n.aisles.length + n.sections.length > 0, r = `${t} ${i} ${s}`;
    e.has("ctx") && this.reading !== r && (this.reading = r, this.load());
  }
  async load() {
    await this.ctx.run(`promotions ${this.reading}`, async () => {
      this.products = await this.ctx.api.promotions();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, i = Oi(t.items), n = Ei(t.items), s = /* @__PURE__ */ new Set([
      ...i.map((l) => D(l).product.id),
      ...n.map((l) => l.equivalent?.product.id)
    ]), r = (this.products ?? []).filter((l) => !s.has(l.id)), o = ft(r, t), d = se(o.shown);
    return r.length + i.length + n.length === 0 ? a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "promo_none")}
      </div>` : a`
      ${i.length ? a`<div class="section">${e("promo_in_list")} · ${i.length}</div>
            <div class="card">${i.map((l) => this.renderMine(l))}</div>` : c}
      ${n.length ? a`<div class="section">${e("promo_cheaper")} · ${n.length}</div>
            <div class="card">${n.map((l) => this.renderCheaper(l))}</div>` : c}
      ${d.length ? a`<div class="section">${e("promo_all")} · ${d.length}</div>
            <div class="card">
              ${H(d, (l) => l[0].id, this.groupRow)}
            </div>` : c}
      ${Ot(o, this.showAll, this.ctx, this.toggle)}
      ${Et(o, this.showAll, this.ctx, this.productRow)}
    `;
  }
  renderMine(e) {
    const { change: t, format: i, localize: n } = this.ctx, { product: s, quantity: r } = D(e), o = e.selected ? r : 0;
    return a`
      <div class="row">
        ${A(s.image_url)}
        <div class="grow">
          <div class="name">${e.name}</div>
          ${M(s, i)} ${C(s, i)}
          ${O(s, n)} ${Z(s, this.ctx)}
        </div>
        <ph-stepper
          .value=${o}
          .min=${0}
          .lessLabel=${n("less", { name: e.name })}
          .moreLabel=${n("plus", { name: e.name })}
          @step=${(d) => t(e, It(e, d.detail))}
        ></ph-stepper>
      </div>
    `;
  }
  renderCheaper(e) {
    const { format: t, localize: i, open: n } = this.ctx, s = e.equivalent, { product: r, saving: o, percent: d } = s;
    return a`
      <div class="row">
        ${A(r.image_url)}
        <div class="grow">
          <div class="name">${r.name}</div>
          <div class="muted one-line">${i("instead_of", { name: e.name })}</div>
          ${C(r, t)}
        </div>
        <button
          class="button soft"
          @click=${() => n({ kind: "equivalent", id: e.product_id })}
        >
          ${o !== null && o > 0 ? t.less(o) : t.percentLess(d)}
        </button>
      </div>
    `;
  }
};
J.styles = w;
Tt([
  u({ attribute: !1 })
], J.prototype, "ctx", 2);
Tt([
  m()
], J.prototype, "products", 2);
Tt([
  m()
], J.prototype, "showAll", 2);
J = Tt([
  y("ph-promotions-view")
], J);
var ws = Object.defineProperty, As = Object.getOwnPropertyDescriptor, qt = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? As(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && ws(t, i, s), s;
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
          ${$(Ze)}
        </button>
        <div class="field">
          ${$(Wt, 20)}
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
    const i = ft(this.products, this.ctx.state), { shown: n } = i;
    return a`
      ${n.length ? a`<div class="card">
            ${H(se(n), (s) => s[0].id, this.groupRow)}
          </div>` : c}
      ${Ot(i, this.showAll, this.ctx, this.toggle)}
      ${Et(i, this.showAll, this.ctx, this.productRow)}
    `;
  }
};
Q.styles = [
  w,
  Mt,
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
qt([
  u({ attribute: !1 })
], Q.prototype, "ctx", 2);
qt([
  m()
], Q.prototype, "products", 2);
qt([
  m()
], Q.prototype, "showAll", 2);
Q = qt([
  y("ph-search-view")
], Q);
var ks = Object.defineProperty, Ps = Object.getOwnPropertyDescriptor, S = (e, t, i, n) => {
  for (var s = n > 1 ? void 0 : n ? Ps(t, i) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (s = (n ? o(t, i, s) : o(s)) || s);
  return n && s && ks(t, i, s), s;
};
const Ss = ["my_list", "promotions", "new_products", "cart"], _t = "picnicHaOverlay", Cs = 5e3;
let k = class extends b {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "my_list", this.searching = !1, this.menu = !1, this.busy = /* @__PURE__ */ new Set(), this.asked = /* @__PURE__ */ new Map(), this.api = new hs(() => this.hass), this.localize = xe("en"), this.format = new Se("en", "UTC"), this.restart = () => {
      this.stop(), this.start();
    }, this.run = async (e, t) => {
      if (this.busy.has(e))
        return !1;
      this.busy = /* @__PURE__ */ new Set([...this.busy, e]);
      try {
        return await t(), !0;
      } catch (i) {
        return this.notify(Ut(this.localize, i)), !1;
      } finally {
        this.busy = new Set([...this.busy].filter((i) => i !== e));
      }
    }, this.change = async (e, t) => {
      const i = e.product_id, n = ki(e, t);
      this.asked = new Map(this.asked).set(i, n);
      try {
        await this.api.update(i, t);
      } catch (s) {
        this.notify(Ut(this.localize, s));
      } finally {
        this.asked.get(i) === n && (this.asked = new Map([...this.asked].filter(([s]) => s !== i)));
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
      const t = (n) => n.map((s) => s.name).join(", "), i = [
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
        this.hear === e && (this.error = t, this.retry = setTimeout(this.restart, Cs));
      }
    );
  }
  stop() {
    clearTimeout(this.retry), this.hear = void 0, this.unsubscribe?.then((e) => e()).catch(() => {
    }), this.unsubscribe = void 0;
  }
  willUpdate(e) {
    const t = this.hass.locale?.language ?? this.hass.language, i = this.hass.config.time_zone;
    (t !== this.format.language || i !== this.format.timeZone) && (this.localize = xe(t), this.format = new Se(t, i), this.ctx = void 0), this.data && (!this.ctx || e.has("data") || e.has("busy") || e.has("asked")) && (this.ctx = {
      api: this.api,
      state: { ...this.data, items: Pi(this.data.items, this.asked) },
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
                ${$(Wt)}
              </button>
              <button
                class="tool"
                aria-label=${this.localize("more")}
                aria-expanded=${this.menu ? "true" : "false"}
                @click=${() => this.menu = !this.menu}
              >
                ${$(Xe)}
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
      Picnic HA ${"0.1.6"}
      ${e && e !== "0.1.6" ? a`<button @click=${() => location.reload()}>
            ${this.localize("reload", { version: e })}
          </button>` : c}
    </div>`;
  }
  /** "Vins, bières & apéritif, Bébé, Tic Tac" */
  hiddenSummary() {
    const { aisles: e, hiding: t } = this.data, i = [
      ...e.filter((n) => t.aisles.includes(n.id)).map((n) => n.name),
      ...t.sections.map((n) => n.name),
      ...t.words
    ];
    return i.length ? i.join(", ") : this.localize("hidden_none");
  }
  renderPage() {
    return this.error ? a`<div class="empty">${Ut(this.localize, this.error)}</div>` : this.ctx ? a`
      ${this.renderDelivery()}
      <div class="views">
        ${Ss.map(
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
    const t = e.arrival_start ?? e.start, i = e.arrival_end ?? e.end, n = e.on_the_way ? "order_on_the_way" : e.arrival_start ? "order_announced" : "order_placed";
    return a`
      <div class="card row delivery order">
        ${$(Je, 26)}
        <div class="grow">
          <div class="name">${this.format.day(t)} · ${this.format.window({ start: t, end: i })}</div>
          <div class="muted one-line">${this.localize(n)}</div>
        </div>
      </div>
    `;
  }
  renderDelivery() {
    const e = Ve(this.data), t = e?.cut_off;
    return a`
      ${this.data.orders.map((i) => this.renderOrder(i))}
      <button
        class="card row delivery"
        ?disabled=${!this.data.cart}
        @click=${() => this.open({ kind: "slot" })}
      >
        ${$(Ye, 26)}
        <div class="grow">
          <div class="name">
            ${e ? `${this.format.day(e.start)} · ${this.format.window(e)}` : this.localize(this.data.cart ? "no_slot" : "loading")}
          </div>
          ${t ? a`<div class="muted one-line">
                ${Date.parse(t) < Date.now() ? this.localize("cut_off_passed") : this.localize("order_before", { when: this.format.weekdayAndTime(t) })}
              </div>` : c}
        </div>
        ${$(Zt)}
      </button>
    `;
  }
  renderFooter() {
    return this.ctx ? a`<footer>
      <div>${this.view === "cart" ? this.renderCartTotal() : this.renderListTotal()}</div>
    </footer>` : c;
  }
  renderListTotal() {
    const { items: e } = this.ctx.state, t = Re(e).length, i = He(e).length, n = t - i, s = kt(this.data)?.minimum, r = this.busy.has("fill");
    return a`
      <div class="grow">
        <div class="name">
          ${ct(this.localize, this.format.language, "products", i)} ·
          ${this.format.money(Si(e))}
        </div>
        ${n || s ? a`<div class="muted one-line">
              ${n ? ct(this.localize, this.format.language, "missing", n) : this.localize("minimum", { amount: this.format.round(s) })}
            </div>` : c}
      </div>
      <button class="button" ?disabled=${t === 0 || r} @click=${this.fill}>
        ${this.localize(r ? "filling" : "fill")}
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
    const i = e.state.items.find((n) => n.product_id === t.id);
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
  m()
], k.prototype, "data", 2);
S([
  m()
], k.prototype, "error", 2);
S([
  m()
], k.prototype, "view", 2);
S([
  m()
], k.prototype, "searching", 2);
S([
  m()
], k.prototype, "dialog", 2);
S([
  m()
], k.prototype, "menu", 2);
S([
  m()
], k.prototype, "busy", 2);
S([
  m()
], k.prototype, "asked", 2);
k = S([
  y("picnic-ha-panel")
], k);
export {
  k as PicnicHaPanel
};
