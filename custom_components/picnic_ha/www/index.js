var Ne = "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z", we = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", Ve = "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z", Vt = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", ct = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", Ae = "M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z", Ie = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", It = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", at = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", ke = "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z", Be = "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z", Fe = "M18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5M19.5,9.5L21.46,12H17V9.5M6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5M20,8H17V4H3C1.89,4 1,4.89 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8Z", Ze = "M3,13.5L2.25,12H7.5L6.9,10.5H2L1.25,9H9.05L8.45,7.5H1.11L0.25,6H4A2,2 0 0,1 6,4H18V8H21L24,12V17H22A3,3 0 0,1 19,20A3,3 0 0,1 16,17H12A3,3 0 0,1 9,20A3,3 0 0,1 6,17H4V13.5H3M19,18.5A1.5,1.5 0 0,0 20.5,17A1.5,1.5 0 0,0 19,15.5A1.5,1.5 0 0,0 17.5,17A1.5,1.5 0 0,0 19,18.5M20.5,9.5H18V12H22.46L20.5,9.5M9,18.5A1.5,1.5 0 0,0 10.5,17A1.5,1.5 0 0,0 9,15.5A1.5,1.5 0 0,0 7.5,17A1.5,1.5 0 0,0 9,18.5Z";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const xt = globalThis, Bt = xt.ShadowRoot && (xt.ShadyCSS === void 0 || xt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ft = Symbol(), ne = /* @__PURE__ */ new WeakMap();
let Pe = class {
  constructor(t, i, s) {
    if (this._$cssResult$ = !0, s !== Ft) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (Bt && t === void 0) {
      const s = i !== void 0 && i.length === 1;
      s && (t = ne.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && ne.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const We = (e) => new Pe(typeof e == "string" ? e : e + "", void 0, Ft), x = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((s, r, n) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + e[n + 1], e[0]);
  return new Pe(i, e, Ft);
}, Ke = (e, t) => {
  if (Bt) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const s = document.createElement("style"), r = xt.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = i.cssText, e.appendChild(s);
  }
}, oe = Bt ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const s of t.cssRules) i += s.cssText;
  return We(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Xe, defineProperty: Ye, getOwnPropertyDescriptor: Ge, getOwnPropertyNames: Je, getOwnPropertySymbols: Qe, getPrototypeOf: ti } = Object, Ct = globalThis, ae = Ct.trustedTypes, ei = ae ? ae.emptyScript : "", ii = Ct.reactiveElementPolyfillSupport, lt = (e, t) => e, yt = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? ei : null;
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
} }, Zt = (e, t) => !Xe(e, t), le = { attribute: !0, type: String, converter: yt, reflect: !1, useDefault: !1, hasChanged: Zt };
Symbol.metadata ??= Symbol("metadata"), Ct.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let K = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = le) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(t, s, i);
      r !== void 0 && Ye(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, i, s) {
    const { get: r, set: n } = Ge(this.prototype, t) ?? { get() {
      return this[i];
    }, set(o) {
      this[i] = o;
    } };
    return { get: r, set(o) {
      const l = r?.call(this);
      n?.call(this, o), this.requestUpdate(t, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? le;
  }
  static _$Ei() {
    if (this.hasOwnProperty(lt("elementProperties"))) return;
    const t = ti(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(lt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(lt("properties"))) {
      const i = this.properties, s = [...Je(i), ...Qe(i)];
      for (const r of s) this.createProperty(r, i[r]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [s, r] of i) this.elementProperties.set(s, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, s] of this.elementProperties) {
      const r = this._$Eu(i, s);
      r !== void 0 && this._$Eh.set(r, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const r of s) i.unshift(oe(r));
    } else t !== void 0 && i.push(oe(t));
    return i;
  }
  static _$Eu(t, i) {
    const s = i.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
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
    for (const s of i.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ke(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, i, s) {
    this._$AK(t, s);
  }
  _$ET(t, i) {
    const s = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, s);
    if (r !== void 0 && s.reflect === !0) {
      const n = (s.converter?.toAttribute !== void 0 ? s.converter : yt).toAttribute(i, s.type);
      this._$Em = t, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(t, i) {
    const s = this.constructor, r = s._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const n = s.getPropertyOptions(r), o = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : yt;
      this._$Em = r;
      const l = o.fromAttribute(i, n.type);
      this[r] = l ?? this._$Ej?.get(r) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, i, s, r = !1, n) {
    if (t !== void 0) {
      const o = this.constructor;
      if (r === !1 && (n = this[t]), s ??= o.getPropertyOptions(t), !((s.hasChanged ?? Zt)(n, i) || s.useDefault && s.reflect && n === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, s)))) return;
      this.C(t, i, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: s, reflect: r, wrapped: n }, o) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? i ?? this[t]), n !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (i = void 0), this._$AL.set(t, i)), r === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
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
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [r, n] of s) {
        const { wrapped: o } = n, l = this[r];
        o !== !0 || this._$AL.has(r) || l === void 0 || this.C(r, void 0, n, l);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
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
K.elementStyles = [], K.shadowRootOptions = { mode: "open" }, K[lt("elementProperties")] = /* @__PURE__ */ new Map(), K[lt("finalized")] = /* @__PURE__ */ new Map(), ii?.({ ReactiveElement: K }), (Ct.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Wt = globalThis, de = (e) => e, wt = Wt.trustedTypes, ce = wt ? wt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Se = "$lit$", O = `lit$${Math.random().toFixed(9).slice(2)}$`, Ce = "?" + O, si = `<${Ce}>`, V = document, ht = () => V.createComment(""), pt = (e) => e === null || typeof e != "object" && typeof e != "function", Kt = Array.isArray, ri = (e) => Kt(e) || typeof e?.[Symbol.iterator] == "function", Ht = `[ 	
\f\r]`, nt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, he = /-->/g, pe = />/g, q = RegExp(`>|${Ht}(?:([^\\s"'>=/]+)(${Ht}*=${Ht}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ue = /'/g, me = /"/g, ze = /^(?:script|style|textarea|title)$/i, Le = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), a = Le(1), ni = Le(2), I = Symbol.for("lit-noChange"), c = Symbol.for("lit-nothing"), fe = /* @__PURE__ */ new WeakMap(), N = V.createTreeWalker(V, 129);
function Oe(e, t) {
  if (!Kt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ce !== void 0 ? ce.createHTML(t) : t;
}
const oi = (e, t) => {
  const i = e.length - 1, s = [];
  let r, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = nt;
  for (let l = 0; l < i; l++) {
    const d = e[l];
    let p, m, h = -1, v = 0;
    for (; v < d.length && (o.lastIndex = v, m = o.exec(d), m !== null); ) v = o.lastIndex, o === nt ? m[1] === "!--" ? o = he : m[1] !== void 0 ? o = pe : m[2] !== void 0 ? (ze.test(m[2]) && (r = RegExp("</" + m[2], "g")), o = q) : m[3] !== void 0 && (o = q) : o === q ? m[0] === ">" ? (o = r ?? nt, h = -1) : m[1] === void 0 ? h = -2 : (h = o.lastIndex - m[2].length, p = m[1], o = m[3] === void 0 ? q : m[3] === '"' ? me : ue) : o === me || o === ue ? o = q : o === he || o === pe ? o = nt : (o = q, r = void 0);
    const g = o === q && e[l + 1].startsWith("/>") ? " " : "";
    n += o === nt ? d + si : h >= 0 ? (s.push(p), d.slice(0, h) + Se + d.slice(h) + O + g) : d + O + (h === -2 ? l : g);
  }
  return [Oe(e, n + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class ut {
  constructor({ strings: t, _$litType$: i }, s) {
    let r;
    this.parts = [];
    let n = 0, o = 0;
    const l = t.length - 1, d = this.parts, [p, m] = oi(t, i);
    if (this.el = ut.createElement(p, s), N.currentNode = this.el.content, i === 2 || i === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (r = N.nextNode()) !== null && d.length < l; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const h of r.getAttributeNames()) if (h.endsWith(Se)) {
          const v = m[o++], g = r.getAttribute(h).split(O), _ = /([.?@])?(.*)/.exec(v);
          d.push({ type: 1, index: n, name: _[2], strings: g, ctor: _[1] === "." ? li : _[1] === "?" ? di : _[1] === "@" ? ci : zt }), r.removeAttribute(h);
        } else h.startsWith(O) && (d.push({ type: 6, index: n }), r.removeAttribute(h));
        if (ze.test(r.tagName)) {
          const h = r.textContent.split(O), v = h.length - 1;
          if (v > 0) {
            r.textContent = wt ? wt.emptyScript : "";
            for (let g = 0; g < v; g++) r.append(h[g], ht()), N.nextNode(), d.push({ type: 2, index: ++n });
            r.append(h[v], ht());
          }
        }
      } else if (r.nodeType === 8) if (r.data === Ce) d.push({ type: 2, index: n });
      else {
        let h = -1;
        for (; (h = r.data.indexOf(O, h + 1)) !== -1; ) d.push({ type: 7, index: n }), h += O.length - 1;
      }
      n++;
    }
  }
  static createElement(t, i) {
    const s = V.createElement("template");
    return s.innerHTML = t, s;
  }
}
function X(e, t, i = e, s) {
  if (t === I) return t;
  let r = s !== void 0 ? i._$Co?.[s] : i._$Cl;
  const n = pt(t) ? void 0 : t._$litDirective$;
  return r?.constructor !== n && (r?._$AO?.(!1), n === void 0 ? r = void 0 : (r = new n(e), r._$AT(e, i, s)), s !== void 0 ? (i._$Co ??= [])[s] = r : i._$Cl = r), r !== void 0 && (t = X(e, r._$AS(e, t.values), r, s)), t;
}
class ai {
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
    const { el: { content: i }, parts: s } = this._$AD, r = (t?.creationScope ?? V).importNode(i, !0);
    N.currentNode = r;
    let n = N.nextNode(), o = 0, l = 0, d = s[0];
    for (; d !== void 0; ) {
      if (o === d.index) {
        let p;
        d.type === 2 ? p = new tt(n, n.nextSibling, this, t) : d.type === 1 ? p = new d.ctor(n, d.name, d.strings, this, t) : d.type === 6 && (p = new hi(n, this, t)), this._$AV.push(p), d = s[++l];
      }
      o !== d?.index && (n = N.nextNode(), o++);
    }
    return N.currentNode = V, r;
  }
  p(t) {
    let i = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, i), i += s.strings.length - 2) : s._$AI(t[i])), i++;
  }
}
class tt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, i, s, r) {
    this.type = 2, this._$AH = c, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = s, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
    t = X(this, t, i), pt(t) ? t === c || t == null || t === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : t !== this._$AH && t !== I && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : ri(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== c && pt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(V.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: i, _$litType$: s } = t, r = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = ut.createElement(Oe(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === r) this._$AH.p(i);
    else {
      const n = new ai(r, this), o = n.u(this.options);
      n.p(i), this.T(o), this._$AH = n;
    }
  }
  _$AC(t) {
    let i = fe.get(t.strings);
    return i === void 0 && fe.set(t.strings, i = new ut(t)), i;
  }
  k(t) {
    Kt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let s, r = 0;
    for (const n of t) r === i.length ? i.push(s = new tt(this.O(ht()), this.O(ht()), this, this.options)) : s = i[r], s._$AI(n), r++;
    r < i.length && (this._$AR(s && s._$AB.nextSibling, r), i.length = r);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); t !== this._$AB; ) {
      const s = de(t).nextSibling;
      de(t).remove(), t = s;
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
  constructor(t, i, s, r, n) {
    this.type = 1, this._$AH = c, this._$AN = void 0, this.element = t, this.name = i, this._$AM = r, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = c;
  }
  _$AI(t, i = this, s, r) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) t = X(this, t, i, 0), o = !pt(t) || t !== this._$AH && t !== I, o && (this._$AH = t);
    else {
      const l = t;
      let d, p;
      for (t = n[0], d = 0; d < n.length - 1; d++) p = X(this, l[s + d], i, d), p === I && (p = this._$AH[d]), o ||= !pt(p) || p !== this._$AH[d], p === c ? t = c : t !== c && (t += (p ?? "") + n[d + 1]), this._$AH[d] = p;
    }
    o && !r && this.j(t);
  }
  j(t) {
    t === c ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class li extends zt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === c ? void 0 : t;
  }
}
class di extends zt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== c);
  }
}
class ci extends zt {
  constructor(t, i, s, r, n) {
    super(t, i, s, r, n), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = X(this, t, i, 0) ?? c) === I) return;
    const s = this._$AH, r = t === c && s !== c || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, n = t !== c && (s === c || r);
    r && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class hi {
  constructor(t, i, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    X(this, t);
  }
}
const pi = { I: tt }, ui = Wt.litHtmlPolyfillSupport;
ui?.(ut, tt), (Wt.litHtmlVersions ??= []).push("3.3.3");
const mi = (e, t, i) => {
  const s = i?.renderBefore ?? t;
  let r = s._$litPart$;
  if (r === void 0) {
    const n = i?.renderBefore ?? null;
    s._$litPart$ = r = new tt(t.insertBefore(ht(), n), n, void 0, i ?? {});
  }
  return r._$AI(e), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Xt = globalThis;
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = mi(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return I;
  }
};
b._$litElement$ = !0, b.finalized = !0, Xt.litElementHydrateSupport?.({ LitElement: b });
const fi = Xt.litElementPolyfillSupport;
fi?.({ LitElement: b });
(Xt.litElementVersions ??= []).push("4.2.2");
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
const vi = { attribute: !0, type: String, converter: yt, reflect: !1, hasChanged: Zt }, gi = (e = vi, t, i) => {
  const { kind: s, metadata: r } = i;
  let n = globalThis.litPropertyMetadata.get(r);
  if (n === void 0 && globalThis.litPropertyMetadata.set(r, n = /* @__PURE__ */ new Map()), s === "setter" && ((e = Object.create(e)).wrapped = !0), n.set(i.name, e), s === "accessor") {
    const { name: o } = i;
    return { set(l) {
      const d = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(o, d, e, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, e, l), l;
    } };
  }
  if (s === "setter") {
    const { name: o } = i;
    return function(l) {
      const d = this[o];
      t.call(this, l), this.requestUpdate(o, d, e, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function u(e) {
  return (t, i) => typeof i == "object" ? gi(e, t, i) : ((s, r, n) => {
    const o = r.hasOwnProperty(n);
    return r.constructor.createProperty(n, s), o ? Object.getOwnPropertyDescriptor(r, n) : void 0;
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
  for (const [s, r] of e.price_ranges)
    t >= s && (i = r);
  return i === null ? null : i * t;
}
function D(e) {
  return e.swap ?? { product: e.product, quantity: e.quantity };
}
function $i(e, t) {
  return e.map((i) => {
    const s = t.get(i.product_id);
    if (!s)
      return i;
    const { selected: r, quantity: n } = s;
    return i.swap ? { ...i, selected: r, swap: { ...i.swap, quantity: n } } : { ...i, selected: r, quantity: n };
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
function bi(e) {
  return je(e).reduce((t, i) => {
    const { product: s, quantity: r } = D(i);
    return t + (Ee(s, r) ?? 0);
  }, 0);
}
function _i(e, t) {
  const i = new Set(t.map((r) => r.id)), s = t.map((r) => ({
    aisle: r,
    items: e.filter((n) => n.aisle_id === r.id)
  }));
  return s.push({
    aisle: null,
    items: e.filter((r) => r.aisle_id === null || !i.has(r.aisle_id))
  }), s.filter((r) => r.items.length > 0);
}
function Yt(e, t) {
  return t.vegetarian ? e.not_vegetarian ?? t.found[e.id] ?? null : null;
}
function At(e) {
  return ` ${(e.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).join(" ")} `;
}
function Nt(e, t) {
  const i = At(t);
  return i.trim() !== "" && At(e).includes(i);
}
function xi(e) {
  const t = e.trim().split(/\s+/), i = t.findIndex((s, r) => r > 0 && !/^\p{Lu}/u.test(s));
  return t.slice(0, i === -1 ? t.length : i).join(" ");
}
function Te(e, t) {
  const i = t.trim(), s = e.words.some((r) => Nt(r, i) && Nt(i, r));
  return !i || s ? e : { ...e, words: [...e.words, i] };
}
function Gt(e, t) {
  const { aisles: i, sections: s, words: r } = t.hiding;
  if (t.items.some((l) => l.product_id === e.id))
    return null;
  const n = r.find((l) => Nt(e.name, l));
  if (n !== void 0)
    return n;
  const o = e.place ?? t.places[e.id];
  return o ? i.includes(o[0]) ? t.aisles.find((l) => l.id === o[0])?.name ?? o[0] : s.find((l) => l.id === o[1])?.name ?? null : null;
}
function mt(e, t) {
  const i = { shown: [], notVegetarian: [], hidden: [] };
  for (const s of e)
    Gt(s, t) !== null ? i.hidden.push(s) : Yt(s, t) !== null ? i.notVegetarian.push(s) : i.shown.push(s);
  return i;
}
function Jt(e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e) {
    const s = t.get(i.name);
    s ? s.push(i) : t.set(i.name, [i]);
  }
  return [...t.values()].map(
    (i) => [...i].sort((s, r) => (s.price ?? 1 / 0) - (r.price ?? 1 / 0))
  );
}
function yi(e, t) {
  const i = (l) => At(l).trim(), s = new Set(
    e.name.split(/\s+/).map(i).filter((l) => t.every((d) => At(d.name).includes(` ${l} `)))
  ), r = e.name.split(/\s+/).filter((l) => i(l) && !s.has(i(l))).join(" "), n = new Set(t.map((l) => l.unit_quantity));
  return [
    r.charAt(0).toUpperCase() + r.slice(1),
    !r || n.size > 1 ? e.unit_quantity : null
  ].filter(Boolean).join(" · ") || e.name;
}
function wi(e) {
  return [e.product, ...e.variants].sort(
    (t, i) => (t.unit_price ?? 1 / 0) - (i.unit_price ?? 1 / 0)
  );
}
function Ai(...e) {
  return {
    shown: e.flatMap((t) => t.shown),
    notVegetarian: e.flatMap((t) => t.notVegetarian),
    hidden: e.flatMap((t) => t.hidden)
  };
}
function ki(e) {
  return e.filter((t) => D(t).product.promotion !== null);
}
function Pi(e) {
  return e.filter((t) => t.equivalent?.product.promotion != null);
}
function kt(e) {
  return e.cart?.slots.find((t) => t.id === e.cart?.selected_slot_id);
}
function Re(e) {
  return e.cart?.slot_chosen ? kt(e) : void 0;
}
function Si(e, t) {
  const i = /* @__PURE__ */ new Map();
  for (const s of [...e].sort((r, n) => Date.parse(r.start) - Date.parse(n.start))) {
    const r = t.dayKey(s.start);
    i.set(r, [...i.get(r) ?? [], s]);
  }
  return [...i].map(([s, r]) => ({ key: s, slots: r }));
}
const Qt = {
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
}, zi = { en: Qt, fr: Ci };
function ve(e) {
  const t = zi[e.split("-")[0].toLowerCase()] ?? Qt;
  return (i, s = {}) => t[i].replace(/\{(\w+)\}/g, (r, n) => String(s[n] ?? r));
}
function dt(e, t, i, s, r = {}) {
  const n = new Intl.PluralRules(t).select(s) === "one" ? "one" : "other";
  return e(`${i}_${n}`, { ...r, count: s });
}
function qt(e, t) {
  const i = `error_${t?.code}`;
  return e(i in Qt ? i : "error_other");
}
function $(e, t = 24) {
  return a`<svg width=${t} height=${t} viewBox="0 0 24 24" aria-hidden="true">
    ${ni`<path d=${e}></path>`}
  </svg>`;
}
function A(e, t = "") {
  return a`<div class="photo ${t}">
    ${e ? a`<img src=${e} alt="" loading="lazy" decoding="async" />` : c}
  </div>`;
}
function Li(e, t) {
  return a`${e.promotion !== null && e.old_price !== null ? a`<s>${t.money(e.old_price)}</s> ` : c}${t.money(e.price)}`;
}
function E(e, t) {
  const i = t.unitPrice(e);
  return a`<div class="muted">
      ${e.unit_quantity ? `${e.unit_quantity} · ` : c}<span class="price"
        >${Li(e, t)}</span
      >
    </div>
    ${i ? a`<div class="muted">${i}</div>` : c}`;
}
function C(e, t) {
  const i = e.promotion === null ? null : t.promotion(e);
  return i === null ? c : a`<span class="chip">${i}</span>`;
}
function He(e, t) {
  return e.new ? a`<span class="chip">${t("new_product")}</span>` : c;
}
function M(e, t) {
  return e.available === !1 ? a`<span class="chip missing">${t("out_of_stock")}</span>` : c;
}
function B(e, { localize: t, state: i }) {
  const s = Yt(e, i);
  return s === null ? c : a`<span class="chip missing">${t(`kind_${s}`)}</span>`;
}
function te(e, { state: t }) {
  const i = Gt(e, t);
  return i === null ? c : a`<span class="chip missing">${i}</span>`;
}
function Lt({ notVegetarian: e, hidden: t }, i, { format: s, localize: r }, n) {
  const o = e.length + t.length, l = t.length ? e.length ? "hidden_by_both" : "hidden_aisles" : "vegetarian";
  return o === 0 ? c : a`<div class="card row hidden-line">
        <div class="grow">
          <div>${dt(r, s.language, "hidden", o)}</div>
          <div class="muted">${r(l)}</div>
        </div>
        <button class="button soft" aria-pressed=${i ? "true" : "false"} @click=${n}>
          ${r(i ? "hide" : "show")}
        </button>
      </div>`;
}
function Ot({ notVegetarian: e, hidden: t }, i, { localize: s }, r) {
  if (!i)
    return c;
  const n = (o, l) => l.length ? a`<div class="section">${o} · ${l.length}</div>
          <div class="card">${l.map(r)}</div>` : c;
  return a`${n(s("not_vegetarian"), e)}
  ${n(s("hidden_aisles"), t)}`;
}
var Oi = Object.defineProperty, Ei = Object.getOwnPropertyDescriptor, ee = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Ei(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && Oi(t, i, r), r;
};
let ft = class extends b {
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
            <button aria-label=${this.closeLabel} @click=${this.close}>${$(ct)}</button>
          </header>
          <div class="content"><slot></slot></div>
          <footer><slot name="actions"></slot></footer>
        </div>
      </div>
    `;
  }
};
ft.styles = x`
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
ee([
  u({ type: String })
], ft.prototype, "heading", 2);
ee([
  u({ type: String })
], ft.prototype, "closeLabel", 2);
ft = ee([
  y("ph-dialog")
], ft);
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
var Mi = Object.defineProperty, Di = Object.getOwnPropertyDescriptor, ie = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Di(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && Mi(t, i, r), r;
};
let vt = class extends b {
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
    const { format: s, localize: r } = this.ctx, n = [e.unit_quantity, s.unitPrice(e)].filter(Boolean);
    return a`
      <div class="row">
        ${A(e.image_url, "large")}
        <div class="grow">
          <div class="name two">${t > 1 ? `${t} × ` : ""}${e.name}</div>
          <div class="muted">${n.join(" · ")}</div>
          ${C(e, s)}
        </div>
        <div class="sum">
          <div class="name">${s.money(Ee(e, t))}</div>
          ${i ? a`<div class="muted">${i}</div>` : c}
          ${e.promotion !== null && e.old_price !== null ? a`<div class="muted">
                ${r("usually", { amount: s.money(e.old_price) })}
              </div>` : c}
        </div>
      </div>
    `;
  }
  async choose(e) {
    const { api: t, close: i, run: s } = this.ctx, r = this.item.equivalent.product.id;
    await s("equivalent", () => t.choose(this.item.product_id, r, e)) && i();
  }
};
vt.styles = [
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
ie([
  u({ attribute: !1 })
], vt.prototype, "ctx", 2);
ie([
  u({ attribute: !1 })
], vt.prototype, "item", 2);
vt = ie([
  y("ph-equivalent-dialog")
], vt);
var ji = Object.defineProperty, Ti = Object.getOwnPropertyDescriptor, Mt = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Ti(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && ji(t, i, r), r;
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
      (s) => a`<span class="word">
                    ${s}
                    <button
                      class="round"
                      aria-label=${e("word_unhide", { word: s })}
                      @click=${() => this.save({ words: i.filter((r) => r !== s) })}
                    >
                      ${$(ct, 18)}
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
        <div class="card">${t.aisles.map((s) => this.renderAisle(s))}</div>
        <div slot="actions" class="actions">
          <button class="button" @click=${this.close}>${e("close")}</button>
        </div>
      </ph-dialog>
    `;
  }
  renderAisle(e) {
    const { localize: t, state: i } = this.ctx, { aisles: s, sections: r } = i.hiding, n = s.includes(e.id), o = this.opened === e.id, l = this.sections[e.id];
    return a`
      <div class="row option">
        <button
          class="grow expand"
          aria-expanded=${o ? "true" : "false"}
          aria-label=${t("aisle_open", { name: e.name })}
          @click=${() => this.open(e.id)}
        >
          <span class="grow">${e.name}</span>
          ${$(o ? we : Vt, 20)}
        </button>
        <button
          class="toggle"
          role="switch"
          aria-checked=${n ? "true" : "false"}
          aria-label=${e.name}
          @click=${() => this.save({
      aisles: n ? s.filter((d) => d !== e.id) : [...s, e.id]
    })}
        >
          <span class="switch"></span>
        </button>
      </div>
      ${o ? l ? l.map((d) => {
      const p = n || r.some((m) => m.id === d.id);
      return a`<button
                class="row sub"
                role="switch"
                aria-checked=${p ? "true" : "false"}
                ?disabled=${n}
                @click=${() => this.save({
        sections: p ? r.filter((m) => m.id !== d.id) : [...r, { ...d, aisle_id: e.id }]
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
    const { api: t, run: i, state: s } = this.ctx;
    i("hiding", () => t.setHiding({ ...s.hiding, ...e }));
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
var Ri = Object.defineProperty, Hi = Object.getOwnPropertyDescriptor, et = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Hi(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && Ri(t, i, r), r;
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
          ${$(ct, 24)}
        </button>
        ${i ? a`<button
                class="round previous"
                aria-label=${e("photo_previous")}
                @click=${(s) => this.step(s, -1)}
              >
                ${$(Ve, 28)}
              </button>
              <button
                class="round next"
                aria-label=${e("photo_next")}
                @click=${(s) => this.step(s, 1)}
              >
                ${$(Vt, 28)}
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
function qi(e) {
  const t = e.split("**");
  return t.length % 2 === 0 && (t.push(`**${t.pop()}`), t.splice(-2, 2, t.slice(-2).join(""))), t.map((i, s) => ({ text: i, bold: s % 2 === 1 })).filter((i) => i.text !== "");
}
function ge(e) {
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
var Ui = Object.defineProperty, Ni = Object.getOwnPropertyDescriptor, $t = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Ni(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && Ui(t, i, r), r;
};
let F = class extends b {
  constructor() {
    super(...arguments), this.formats = [], this.addToCart = async () => {
      const { api: e, localize: t, notify: i, run: s } = this.ctx, { id: r, name: n } = this.shown;
      await s(r, () => e.changeCart(r, 1)) && i(t("added_to_cart", { name: n }));
    };
  }
  render() {
    const { busy: e, format: t, localize: i, state: s } = this.ctx, r = this.shown, n = s.items.some((o) => o.product_id === r.id);
    return a`
      <div class="row">
        <button
          class="open"
          aria-label=${i("open_sheet", { name: r.name })}
          @click=${() => this.ctx.open({ kind: "product", product: r })}
        >
          ${A(r.image_url, "large")}
          <div class="grow">
            <div class="name two">${r.name}</div>
            ${E(r, t)} ${C(r, t)}
            ${He(r, i)} ${M(r, i)}
            ${B(r, this.ctx)} ${te(r, this.ctx)}
          </div>
        </button>
        <button
          class="round star ${n ? "on" : ""}"
          aria-pressed=${n ? "true" : "false"}
          aria-label="${i(n ? "remove_from_list" : "add_to_list")} : ${r.name}"
          ?disabled=${e.has(r.id)}
          @click=${() => this.toggle(n)}
        >
          ${$(ke, 20)}
        </button>
        <button
          class="round"
          aria-label="${i("add_to_cart")} : ${r.name}"
          ?disabled=${e.has(r.id) || r.available === !1}
          @click=${this.addToCart}
        >
          ${$(at, 22)}
        </button>
      </div>
      ${this.formats.length > 1 ? a`<div class="pills">
            ${this.formats.map(
      (o) => a`<button
                class="pill"
                aria-pressed=${o.id === r.id ? "true" : "false"}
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
    const { api: t, localize: i, notify: s, run: r } = this.ctx, { id: n, name: o } = this.shown;
    await r(n, () => e ? t.remove(n) : t.add(n)) && !e && s(i("added_to_list", { name: o }));
  }
};
F.styles = [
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
$t([
  u({ attribute: !1 })
], F.prototype, "ctx", 2);
$t([
  u({ attribute: !1 })
], F.prototype, "product", 2);
$t([
  u({ attribute: !1 })
], F.prototype, "formats", 2);
$t([
  f()
], F.prototype, "chosen", 2);
F = $t([
  y("ph-product-row")
], F);
var Vi = Object.defineProperty, Ii = Object.getOwnPropertyDescriptor, it = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Ii(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && Vi(t, i, r), r;
};
function $e(e) {
  return qi(e).map((t) => t.bold ? a`<b>${t.text}</b>` : t.text);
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
              ${t.highlights.map((i) => a`<li>${$e(i)}</li>`)}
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
      <div class="card">${i.map((s) => this.renderFold(s))}</div>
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
        <span class="grow">${e.title}</span>${$(we, 22)}
      </button>
      ${t ? a`<div class="folded">
              ${e.paragraphs.map((i) => a`<div class="text">${$e(i)}</div>`)}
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
      (s) => Yt(s, t.state) === null && Gt(s, t.state) === null
    );
    return i.length ? a`
      <div class="section">${t.localize("alternatives")}</div>
      <div class="card">
        ${i.map((s) => a`<ph-product-row .ctx=${t} .product=${s}></ph-product-row>`)}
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
var Bi = Object.defineProperty, Fi = Object.getOwnPropertyDescriptor, bt = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Fi(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && Bi(t, i, r), r;
};
let Z = class extends b {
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
    const s = Math.max(0, e.daysSince(i));
    return a`<div class="muted last">
      ${s === 0 ? t("last_purchase_today") : dt(t, e.language, "last_purchase", s, {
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
            ${C(i, e)} ${M(i, t)}
            ${B(i, this.ctx)}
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
        <ph-product-sheet
          .ctx=${this.ctx}
          .productId=${i.id}
          noAlternatives
        ></ph-product-sheet>
        ${this.renderVariants()}
        <div class="section">${t("substitutes")}</div>
        ${this.item.substitutes.map(
      (s, r) => this.renderSubstitute(s, r + 1)
    )}
        <button class="button soft back" @click=${this.addSubstitute}>
          ${$(at, 20)}${t("substitute_add")}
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
    const { api: e, busy: t, format: i, localize: s, open: r, run: n } = this.ctx, o = this.item.product_id, l = (d, p) => a`
      <div class="row substitute">
        ${A(d.image_url)}
        <div class="grow">
          <div class="name two">${d.name}</div>
          ${E(d, i)} ${C(d, i)}
          ${M(d, s)}
        </div>
        ${p}
      </div>
    `;
    return a`
      <div class="section">${s("variants")}</div>
      ${this.item.variants.map(
      (d) => l(
        d,
        a`<button
            class="round star"
            aria-label="${s("variant_remove")} : ${d.name}"
            ?disabled=${t.has("variant")}
            @click=${() => n("variant", () => e.removeVariant(o, d.id))}
          >
            ${$(ct, 20)}
          </button>`
      )
    )}
      <button
        class="button soft back"
        @click=${() => r({ kind: "substitute", id: o, take: !1, variant: !0 })}
      >
        ${$(at, 20)}${s("variant_add")}
      </button>
      ${this.item.formats.length ? a`<div class="section">${s("formats")}</div>
            ${this.item.formats.map(
      (d) => l(
        d,
        a`<button
                  class="round"
                  aria-label="${s("format_add")} : ${d.unit_quantity ?? d.name}"
                  ?disabled=${t.has("variant")}
                  @click=${() => n("variant", () => e.addVariant(o, d.id))}
                >
                  ${$(at, 22)}
                </button>`
      )
    )}` : c}
    `;
  }
  renderSubstitute(e, t) {
    const { api: i, busy: s, format: r, localize: n, run: o } = this.ctx;
    return a`
      <div class="row substitute">
        <span class="rank">${t}</span>
        ${A(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${E(e, r)} ${M(e, n)}
          ${B(e, this.ctx)}
        </div>
        <button
          class="round star"
          aria-label="${n("substitute_remove")} : ${e.name}"
          ?disabled=${s.has("substitute")}
          @click=${() => o("substitute", () => i.removeSubstitute(this.item.product_id, e.id))}
        >
          ${$(ct, 20)}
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
Z.styles = [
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
bt([
  u({ attribute: !1 })
], Z.prototype, "ctx", 2);
bt([
  u({ attribute: !1 })
], Z.prototype, "item", 2);
bt([
  f()
], Z.prototype, "renaming", 2);
bt([
  f()
], Z.prototype, "zoomed", 2);
Z = bt([
  y("ph-item-dialog")
], Z);
var Zi = Object.defineProperty, Wi = Object.getOwnPropertyDescriptor, st = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Wi(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && Zi(t, i, r), r;
};
let R = class extends b {
  constructor() {
    super(...arguments), this.hiding = !1, this.zoomed = !1, this.toggleHiding = async () => {
      if (this.hiding = !this.hiding, !this.hiding || this.place !== void 0)
        return;
      const { api: e, run: t, state: i } = this.ctx, { id: s } = this.product;
      await t(`place ${s}`, async () => {
        const n = (await e.sheet(s)).place, o = n && i.aisles.find((d) => d.id === n.aisle_id);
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
      const { api: e, localize: t, notify: i, run: s } = this.ctx, { id: r, name: n } = this.product;
      await s(r, () => e.changeCart(r, 1)) && i(t("added_to_cart", { name: n }));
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
    const { busy: e, format: t, localize: i, state: s } = this.ctx, r = this.product, n = s.items.some((o) => o.product_id === r.id);
    return a`
      <ph-dialog .heading=${i("sheet")} .closeLabel=${i("close")}>
        <div class="row">
          <button
            class="zoom"
            aria-label=${i("photo_open")}
            @click=${() => this.zoomed = !0}
          >
            ${A(r.image_url, "large")}
          </button>
          <div class="grow">
            <div class="name two">${r.name}</div>
            ${E(r, t)}
            ${C(r, t)} ${He(r, i)}
            ${M(r, i)} ${B(r, this.ctx)}
            ${te(r, this.ctx)}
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
        <ph-product-sheet .ctx=${this.ctx} .productId=${r.id}></ph-product-sheet>
        <div slot="actions" class="actions">
          <button
            class="button soft"
            aria-pressed=${n ? "true" : "false"}
            ?disabled=${e.has(r.id)}
            @click=${() => this.toggle(n)}
          >
            ${$(n ? ke : Be, 20)}${i(n ? "kept" : "keep")}
          </button>
          <button
            class="button"
            ?disabled=${e.has(r.id) || r.available === !1}
            @click=${this.addToCart}
          >
            ${i("add_to_cart")}
          </button>
        </div>
      </ph-dialog>
      ${this.zoomed ? a`<ph-photo-viewer
            .ctx=${this.ctx}
            .productId=${r.id}
            .fallback=${r.image_url}
            @viewer-closed=${() => this.zoomed = !1}
          ></ph-photo-viewer>` : c}
    `;
  }
  renderHiding() {
    const { localize: e, state: t } = this.ctx, { aisles: i, sections: s } = t.hiding, r = this.place, n = !!r && i.includes(r.aisle.id), o = r?.section, l = !!o && s.some((d) => d.id === o.id);
    return a`
      <div class="section">${e("hide")}</div>
      <div class="card">
        ${r === void 0 ? a`<div class="muted empty">${e("loading")}</div>` : r === null ? c : a`${o ? a`<button
                      class="row option"
                      role="switch"
                      aria-checked=${n || l ? "true" : "false"}
                      ?disabled=${n}
                      @click=${() => this.save({
      sections: l ? s.filter((d) => d.id !== o.id) : [...s, { ...o, aisle_id: r.aisle.id }]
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
      aisles: n ? i.filter((d) => d !== r.aisle.id) : [...i, r.aisle.id]
    })}
                >
                  <span class="grow">${e("hide_aisle", { name: r.aisle.name })}</span>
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
                .value=${xi(this.product.name)}
              />
            </div>
            <button class="button soft">${e("hide")}</button>
          </div>
        </form>
      </div>
    `;
  }
  save(e) {
    const { api: t, run: i, state: s } = this.ctx;
    i("hiding", () => t.setHiding({ ...s.hiding, ...e }));
  }
  async toggle(e) {
    const { api: t, localize: i, notify: s, run: r } = this.ctx, { id: n, name: o } = this.product;
    await r(n, () => e ? t.remove(n) : t.add(n)) && !e && s(i("added_to_list", { name: o }));
  }
};
R.styles = [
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
st([
  u({ attribute: !1 })
], R.prototype, "ctx", 2);
st([
  u({ attribute: !1 })
], R.prototype, "product", 2);
st([
  f()
], R.prototype, "hiding", 2);
st([
  f()
], R.prototype, "place", 2);
st([
  f()
], R.prototype, "zoomed", 2);
R = st([
  y("ph-product-dialog")
], R);
var Ki = Object.defineProperty, Xi = Object.getOwnPropertyDescriptor, se = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Xi(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && Ki(t, i, r), r;
};
let gt = class extends b {
  render() {
    const { format: e, localize: t, state: i } = this.ctx, s = Re(i), r = kt(i), n = Si(i.cart?.slots ?? [], e), o = n.find((l) => l.key === this.day) ?? n.find((l) => l.slots.some((d) => d.id === r?.id)) ?? n[0];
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
                ${o.slots.map((l) => this.renderSlot(l, l.id === s?.id))}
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
    const { busy: i, format: s, localize: r } = this.ctx;
    return a`
      <button
        class="slot"
        role="radio"
        aria-checked=${t ? "true" : "false"}
        ?disabled=${!e.available || i.has("slot")}
        @click=${() => this.choose(e, t)}
      >
        <span class="radio"></span>
        <span class="grow">${s.window(e)}</span>
        <span class="muted">${e.available ? s.duration(e) : r("slot_full")}</span>
      </button>
    `;
  }
  async choose(e, t) {
    const { api: i, close: s, run: r } = this.ctx;
    (t || await r("slot", () => i.chooseSlot(e.id))) && s();
  }
};
gt.styles = [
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
se([
  u({ attribute: !1 })
], gt.prototype, "ctx", 2);
se([
  f()
], gt.prototype, "day", 2);
gt = se([
  y("ph-slot-dialog")
], gt);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Yi = { CHILD: 2 }, Gi = (e) => (...t) => ({ _$litDirective$: e, values: t });
let Ji = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, i, s) {
    this._$Ct = t, this._$AM = i, this._$Ci = s;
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
const { I: Qi } = pi, be = (e) => e, _e = () => document.createComment(""), ot = (e, t, i) => {
  const s = e._$AA.parentNode, r = t === void 0 ? e._$AB : t._$AA;
  if (i === void 0) {
    const n = s.insertBefore(_e(), r), o = s.insertBefore(_e(), r);
    i = new Qi(n, o, e, e.options);
  } else {
    const n = i._$AB.nextSibling, o = i._$AM, l = o !== e;
    if (l) {
      let d;
      i._$AQ?.(e), i._$AM = e, i._$AP !== void 0 && (d = e._$AU) !== o._$AU && i._$AP(d);
    }
    if (n !== r || l) {
      let d = i._$AA;
      for (; d !== n; ) {
        const p = be(d).nextSibling;
        be(s).insertBefore(d, r), d = p;
      }
    }
  }
  return i;
}, U = (e, t, i = e) => (e._$AI(t, i), e), ts = {}, es = (e, t = ts) => e._$AH = t, is = (e) => e._$AH, Ut = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const xe = (e, t, i) => {
  const s = /* @__PURE__ */ new Map();
  for (let r = t; r <= i; r++) s.set(e[r], r);
  return s;
}, W = Gi(class extends Ji {
  constructor(e) {
    if (super(e), e.type !== Yi.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e, t, i) {
    let s;
    i === void 0 ? i = t : t !== void 0 && (s = t);
    const r = [], n = [];
    let o = 0;
    for (const l of e) r[o] = s ? s(l, o) : o, n[o] = i(l, o), o++;
    return { values: n, keys: r };
  }
  render(e, t, i) {
    return this.dt(e, t, i).values;
  }
  update(e, [t, i, s]) {
    const r = is(e), { values: n, keys: o } = this.dt(t, i, s);
    if (!Array.isArray(r)) return this.ut = o, n;
    const l = this.ut ??= [], d = [];
    let p, m, h = 0, v = r.length - 1, g = 0, _ = n.length - 1;
    for (; h <= v && g <= _; ) if (r[h] === null) h++;
    else if (r[v] === null) v--;
    else if (l[h] === o[g]) d[g] = U(r[h], n[g]), h++, g++;
    else if (l[v] === o[_]) d[_] = U(r[v], n[_]), v--, _--;
    else if (l[h] === o[_]) d[_] = U(r[h], n[_]), ot(e, d[_ + 1], r[h]), h++, _--;
    else if (l[v] === o[g]) d[g] = U(r[v], n[g]), ot(e, r[h], r[v]), v--, g++;
    else if (p === void 0 && (p = xe(o, g, _), m = xe(l, h, v)), p.has(l[h])) if (p.has(l[v])) {
      const z = m.get(o[g]), Rt = z !== void 0 ? r[z] : null;
      if (Rt === null) {
        const re = ot(e, r[h]);
        U(re, n[g]), d[g] = re;
      } else d[g] = U(Rt, n[g]), ot(e, r[h], Rt), r[z] = null;
      g++;
    } else Ut(r[v]), v--;
    else Ut(r[h]), h++;
    for (; g <= _; ) {
      const z = ot(e, d[_ + 1]);
      U(z, n[g]), d[g++] = z;
    }
    for (; h <= v; ) {
      const z = r[h++];
      z !== null && Ut(z);
    }
    return this.ut = o, es(e, d), I;
  }
});
var ss = Object.defineProperty, rs = Object.getOwnPropertyDescriptor, L = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? rs(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && ss(t, i, r), r;
};
let P = class extends b {
  constructor() {
    super(...arguments), this.take = !1, this.variant = !1, this.similar = [], this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.renderProduct = (e) => {
      const { busy: t, format: i, localize: s } = this.ctx;
      return a`
      <div class="row">
        ${A(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${E(e, i)} ${C(e, i)}
          ${M(e, s)} ${B(e, this.ctx)}
          ${te(e, this.ctx)}
        </div>
        <button
          class="round"
          aria-label="${s("substitute_add")} : ${e.name}"
          ?disabled=${t.has("substitute") || this.take && e.available === !1}
          @click=${() => this.choose(e)}
        >
          ${$(at, 22)}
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
            ${$(It, 20)}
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
    const { busy: e, localize: t } = this.ctx, i = this.variant ? this.item.formats : [], s = this.found ?? [...i, ...this.similar, ...this.family ?? []];
    if (e.has("substitutes") || e.has("candidates"))
      return a`<div class="empty">${t("loading")}</div>`;
    const r = /* @__PURE__ */ new Set([
      this.item.product_id,
      ...(this.variant ? this.item.variants : this.item.substitutes).map((d) => d.id)
    ]), n = s.filter(
      (d, p) => !r.has(d.id) && s.findIndex((m) => m.id === d.id) === p
    ), o = mt(n, this.ctx.state), { shown: l } = o;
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
    const { localize: i } = this.ctx, s = (l) => new Set(l.map((d) => d.id)), r = s(t), n = s(this.similar);
    return [
      [i("formats"), e.filter((l) => r.has(l.id))],
      [
        i("similar"),
        e.filter((l) => !r.has(l.id) && n.has(l.id))
      ],
      [
        i("same_family"),
        e.filter((l) => !r.has(l.id) && !n.has(l.id))
      ]
    ].map(
      ([l, d]) => d.length ? a`<div class="section">${l}</div>
            ${W(d, (p) => p.id, this.renderProduct)}` : c
    );
  }
  async choose(e) {
    const { api: t, close: i, open: s, run: r } = this.ctx, n = this.item.product_id;
    await r("substitute", async () => {
      if (this.variant) {
        await t.addVariant(n, e.id);
        return;
      }
      await t.addSubstitute(n, e.id), this.take && await t.takeSubstitute(n, e.id);
    }) && (this.take ? i() : s({ kind: "item", id: n }));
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

      .row:not(.hidden-line) {
        min-height: 76px;
        padding: 8px 0;
        border-top: 1px solid var(--ph-divider);
      }
    `
];
L([
  u({ attribute: !1 })
], P.prototype, "ctx", 2);
L([
  u({ attribute: !1 })
], P.prototype, "item", 2);
L([
  u({ type: Boolean })
], P.prototype, "take", 2);
L([
  u({ type: Boolean })
], P.prototype, "variant", 2);
L([
  f()
], P.prototype, "family", 2);
L([
  f()
], P.prototype, "similar", 2);
L([
  f()
], P.prototype, "found", 2);
L([
  f()
], P.prototype, "showAll", 2);
P = L([
  y("ph-substitute-dialog")
], P);
class ns {
  constructor(t) {
    this.hass = t, this.refresh = () => this.send("refresh"), this.setVegetarian = (i) => this.send("vegetarian", { vegetarian: i }), this.setHiding = (i) => this.send("hiding", { ...i }), this.sections = (i) => this.send("sections", { aisle_id: i }), this.readCart = () => this.send("cart"), this.fillCart = () => this.send("cart/fill"), this.promotions = () => this.send("promotions"), this.newProducts = () => this.send("new"), this.search = (i) => this.send("search", { term: i }), this.sheet = (i) => this.send("product", { product_id: i }), this.add = (i) => this.send("list/add", { product_id: i }), this.remove = (i) => this.send("list/remove", { product_id: i }), this.update = (i, s) => this.send("list/update", { product_id: i, ...s }), this.choose = (i, s, r) => this.send("equivalent/choose", { product_id: i, equivalent_id: s, choice: r }), this.undo = (i) => this.send("equivalent/undo", { product_id: i }), this.candidates = (i) => this.send("substitute/candidates", { product_id: i }), this.addSubstitute = (i, s) => this.send("substitute/add", { product_id: i, other_id: s }), this.removeSubstitute = (i, s) => this.send("substitute/remove", { product_id: i, other_id: s }), this.takeSubstitute = (i, s) => this.send("substitute/take", { product_id: i, other_id: s }), this.addVariant = (i, s) => this.send("variant/add", { product_id: i, other_id: s }), this.removeVariant = (i, s) => this.send("variant/remove", { product_id: i, other_id: s }), this.chooseVariant = (i, s) => this.send("variant/choose", { product_id: i, other_id: s }), this.changeCart = (i, s) => this.send("cart/change", { product_id: i, change: s }), this.chooseSlot = (i) => this.send("slot", { slot_id: i });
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
class ye {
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
    const i = Math.round((Date.parse(t.end) - Date.parse(t.start)) / 6e4), s = Math.floor(i / 60), r = i % 60;
    return s === 0 ? `${r} min` : r === 0 ? `${s} h` : `${s} h ${String(r).padStart(2, "0")}`;
  }
  /** "20 nov." */
  shortDate(t) {
    return this.date(t, { day: "numeric", month: "short" });
  }
  /** How many days, at home, from a moment to now: 0 on the same day. */
  daysSince(t, i = Date.now()) {
    const s = (r) => Date.parse(`${r}T00:00:00Z`);
    return Math.round(
      (s(this.dayKey(new Date(i).toISOString())) - s(this.dayKey(t))) / 864e5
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
var os = Object.defineProperty, as = Object.getOwnPropertyDescriptor, rt = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? as(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && os(t, i, r), r;
};
const ls = 99;
let H = class extends b {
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
        ?disabled=${this.disabled || this.value >= ls}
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
H.styles = x`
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
], H.prototype, "value", 2);
rt([
  u({ type: Number })
], H.prototype, "min", 2);
rt([
  u({ type: Boolean })
], H.prototype, "disabled", 2);
rt([
  u({ type: String })
], H.prototype, "lessLabel", 2);
rt([
  u({ type: String })
], H.prototype, "moreLabel", 2);
H = rt([
  y("ph-stepper")
], H);
var ds = Object.defineProperty, cs = Object.getOwnPropertyDescriptor, qe = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? cs(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && ds(t, i, r), r;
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
    const { format: t, localize: i, open: s } = this.ctx;
    return a`
      <div class="row">
        <button
          class="open"
          aria-label=${i("open_sheet", { name: e.name })}
          @click=${() => s({ kind: "product", product: ge(e) })}
        >
          ${A(e.image_url)}
          <div class="grow">
            <div class="name two">${e.name}</div>
            <div class="muted one-line">
              ${[e.unit_quantity, t.money(e.price)].filter(Boolean).join(" · ")}
            </div>
            ${e.unit_price === null ? c : a`<div class="muted">${t.unitPrice(ge(e))}</div>`}
            ${e.promotion ? a`<span class="chip">${e.promotion}</span>` : c}
          </div>
        </button>
        ${e.fixed ? a`<span class="muted times">× ${e.quantity}</span>` : this.renderStepper(e)}
      </div>
    `;
  }
  renderStepper(e) {
    const { api: t, busy: i, localize: s, run: r } = this.ctx;
    return a`
      <ph-stepper
        .value=${e.quantity}
        .min=${0}
        .disabled=${i.has(e.id)}
        .lessLabel=${s("less", { name: e.name })}
        .moreLabel=${s("plus", { name: e.name })}
        @step=${(n) => r(e.id, () => t.changeCart(e.id, n.detail))}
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
var hs = Object.defineProperty, ps = Object.getOwnPropertyDescriptor, Ue = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? ps(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && hs(t, i, r), r;
};
let St = class extends b {
  render() {
    const { state: e, localize: t } = this.ctx;
    return e.items.length === 0 ? a`<div class="empty">${t("empty_list")}</div>` : _i(e.items, e.aisles).map(
      (i) => a`
        <div class="section">${i.aisle?.name ?? t("other_aisle")}</div>
        <div class="card">
          ${W(
        i.items,
        (s) => s.product_id,
        (s) => this.renderItem(s)
      )}
        </div>
      `
    );
  }
  renderItem(e) {
    const { change: t, format: i, localize: s, open: r } = this.ctx, { product: n, quantity: o } = D(e);
    return a`
      <div>
        <div
          class="row ${e.selected ? "" : "off"} ${e.out_of_stock ? "missing" : ""}"
        >
          <label class="tick">
            <input
              type="checkbox"
              aria-label=${s("select", { name: e.name })}
              .checked=${e.selected}
              @change=${(l) => t(e, { selected: l.target.checked })}
            />
          </label>
          <button class="open" @click=${() => r({ kind: "item", id: e.product_id })}>
            ${A(n.image_url)}
            <div class="grow">
              <div class="name">${e.name}</div>
              ${E(n, i)} ${C(n, i)}
              ${e.out_of_stock ? M(n, s) : this.renderSwap(e)}
              ${B(n, this.ctx)}
            </div>
          </button>
          ${e.selected ? a`<ph-stepper
                .value=${o}
                .lessLabel=${s("less", { name: e.name })}
                .moreLabel=${s("plus", { name: e.name })}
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
    const { api: t, busy: i, format: s, localize: r, run: n } = this.ctx, o = e.product_id;
    return a`
      <div class="variants" role="radiogroup" aria-label=${r("variants_of", { name: e.name })}>
        ${wi(e).map((l, d, p) => {
      const m = l.id === o, h = [s.money(l.price), s.unitPrice(l)], v = m ? null : this.difference(l, e.product);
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
              <div class="name one-line">${yi(l, p)}</div>
              <div class="muted one-line">${h.filter(Boolean).join(" · ")}</div>
              ${C(l, s)}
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
    const { api: i, busy: s, format: r, localize: n, open: o, run: l } = this.ctx, { product: d, quantity: p, chosen: m } = t, h = e.product_id, v = `${p > 1 ? `${p} × ` : ""}${r.money(d.price)}`;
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
          ?disabled=${s.has(h)}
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
var us = Object.defineProperty, ms = Object.getOwnPropertyDescriptor, Dt = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? ms(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && us(t, i, r), r;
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
    const { refreshed_at: t, vegetarian: i, hiding: s } = this.ctx.state, r = s.aisles.length + s.sections.length > 0, n = `${t} ${i} ${r}`;
    e.has("ctx") && this.reading !== n && (this.reading = n, this.load());
  }
  async load() {
    await this.ctx.run(`new ${this.reading}`, async () => {
      this.products = await this.ctx.api.newProducts();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, { sections: i = [], others: s = [] } = this.products ?? {};
    if (i.length + s.length === 0)
      return a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "new_none")}
      </div>`;
    const r = mt(i, t), n = mt(s, t), o = Ai(r, n);
    return a`
      ${this.renderProducts(e("new_in_sections"), r.shown)}
      ${this.renderProducts(e("new_others"), n.shown)}
      ${Lt(o, this.showAll, this.ctx, this.toggle)}
      ${Ot(o, this.showAll, this.ctx, this.productRow)}
    `;
  }
  renderProducts(e, t) {
    const i = Jt(t);
    return i.length ? a`<div class="section">${e} · ${i.length}</div>
          <div class="card">
            ${W(i, (s) => s[0].id, this.groupRow)}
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
var fs = Object.defineProperty, vs = Object.getOwnPropertyDescriptor, jt = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? vs(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && fs(t, i, r), r;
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
    const { refreshed_at: t, vegetarian: i, hiding: s } = this.ctx.state, r = s.aisles.length + s.sections.length > 0, n = `${t} ${i} ${r}`;
    e.has("ctx") && this.reading !== n && (this.reading = n, this.load());
  }
  async load() {
    await this.ctx.run(`promotions ${this.reading}`, async () => {
      this.products = await this.ctx.api.promotions();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, i = ki(t.items), s = Pi(t.items), r = /* @__PURE__ */ new Set([
      ...i.map((d) => D(d).product.id),
      ...s.map((d) => d.equivalent?.product.id)
    ]), n = (this.products ?? []).filter((d) => !r.has(d.id)), o = mt(n, t), l = Jt(o.shown);
    return n.length + i.length + s.length === 0 ? a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "promo_none")}
      </div>` : a`
      ${i.length ? a`<div class="section">${e("promo_in_list")} · ${i.length}</div>
            <div class="card">${i.map((d) => this.renderMine(d))}</div>` : c}
      ${s.length ? a`<div class="section">${e("promo_cheaper")} · ${s.length}</div>
            <div class="card">${s.map((d) => this.renderCheaper(d))}</div>` : c}
      ${l.length ? a`<div class="section">${e("promo_all")} · ${l.length}</div>
            <div class="card">
              ${W(l, (d) => d[0].id, this.groupRow)}
            </div>` : c}
      ${Lt(o, this.showAll, this.ctx, this.toggle)}
      ${Ot(o, this.showAll, this.ctx, this.productRow)}
    `;
  }
  renderMine(e) {
    const { change: t, format: i, localize: s } = this.ctx, { product: r, quantity: n } = D(e), o = e.selected ? n : 0;
    return a`
      <div class="row">
        ${A(r.image_url)}
        <div class="grow">
          <div class="name">${e.name}</div>
          ${E(r, i)} ${C(r, i)}
          ${M(r, s)} ${B(r, this.ctx)}
        </div>
        <ph-stepper
          .value=${o}
          .min=${0}
          .lessLabel=${s("less", { name: e.name })}
          .moreLabel=${s("plus", { name: e.name })}
          @step=${(l) => t(e, Me(e, l.detail))}
        ></ph-stepper>
      </div>
    `;
  }
  renderCheaper(e) {
    const { format: t, localize: i, open: s } = this.ctx, r = e.equivalent, { product: n, saving: o, percent: l } = r;
    return a`
      <div class="row">
        ${A(n.image_url)}
        <div class="grow">
          <div class="name">${n.name}</div>
          <div class="muted one-line">${i("instead_of", { name: e.name })}</div>
          ${C(n, t)}
        </div>
        <button
          class="button soft"
          @click=${() => s({ kind: "equivalent", id: e.product_id })}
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
var gs = Object.defineProperty, $s = Object.getOwnPropertyDescriptor, Tt = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? $s(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && gs(t, i, r), r;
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
          ${$(It, 20)}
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
    const i = mt(this.products, this.ctx.state), { shown: s } = i;
    return a`
      ${s.length ? a`<div class="card">
            ${W(Jt(s), (r) => r[0].id, this.groupRow)}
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
var bs = Object.defineProperty, _s = Object.getOwnPropertyDescriptor, S = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? _s(t, i) : t, n = e.length - 1, o; n >= 0; n--)
    (o = e[n]) && (r = (s ? o(t, i, r) : o(r)) || r);
  return s && r && bs(t, i, r), r;
};
const xs = ["my_list", "promotions", "new_products", "cart"], _t = "picnicHaOverlay", ys = 5e3;
let k = class extends b {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "my_list", this.searching = !1, this.menu = !1, this.busy = /* @__PURE__ */ new Set(), this.asked = /* @__PURE__ */ new Map(), this.api = new ns(() => this.hass), this.localize = ve("en"), this.format = new ye("en", "UTC"), this.restart = () => {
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
      const i = e.product_id, s = { selected: e.selected, quantity: D(e).quantity, ...t };
      this.asked = new Map(this.asked).set(i, s);
      try {
        await this.api.update(i, t);
      } catch (r) {
        this.notify(qt(this.localize, r));
      } finally {
        this.asked.get(i) === s && (this.asked = new Map([...this.asked].filter(([r]) => r !== i)));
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
      const t = (s) => s.map((r) => r.name).join(", "), i = [
        e.not_added.length && this.localize("fill_missing", { names: t(e.not_added) }),
        e.out_of_stock.length && this.localize("fill_out_of_stock", { names: t(e.out_of_stock) })
      ].filter(Boolean);
      i.length ? this.notify(i.join(" · ")) : e.added.length ? this.notify(
        dt(this.localize, this.format.language, "fill_added", e.added.length)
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
        this.hear === e && (this.error = t, this.retry = setTimeout(this.restart, ys));
      }
    );
  }
  stop() {
    clearTimeout(this.retry), this.hear = void 0, this.unsubscribe?.then((e) => e()).catch(() => {
    }), this.unsubscribe = void 0;
  }
  willUpdate(e) {
    const t = this.hass.locale?.language ?? this.hass.language, i = this.hass.config.time_zone;
    (t !== this.format.language || i !== this.format.timeZone) && (this.localize = ve(t), this.format = new ye(t, i), this.ctx = void 0), this.data && (!this.ctx || e.has("data") || e.has("busy") || e.has("asked")) && (this.ctx = {
      api: this.api,
      state: { ...this.data, items: $i(this.data.items, this.asked) },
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
                ${$(It)}
              </button>
              <button
                class="tool"
                aria-label=${this.localize("more")}
                aria-expanded=${this.menu ? "true" : "false"}
                @click=${() => this.menu = !this.menu}
              >
                ${$(Ie)}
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
      Picnic HA ${"0.1.3"}
      ${e && e !== "0.1.3" ? a`<button @click=${() => location.reload()}>
            ${this.localize("reload", { version: e })}
          </button>` : c}
    </div>`;
  }
  /** "Vins, bières & apéritif, Bébé, Tic Tac" */
  hiddenSummary() {
    const { aisles: e, hiding: t } = this.data, i = [
      ...e.filter((s) => t.aisles.includes(s.id)).map((s) => s.name),
      ...t.sections.map((s) => s.name),
      ...t.words
    ];
    return i.length ? i.join(", ") : this.localize("hidden_none");
  }
  renderPage() {
    return this.error ? a`<div class="empty">${qt(this.localize, this.error)}</div>` : this.ctx ? a`
      ${this.renderDelivery()}
      <div class="views">
        ${xs.map(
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
    const t = e.arrival_start ?? e.start, i = e.arrival_end ?? e.end, s = e.on_the_way ? "order_on_the_way" : e.arrival_start ? "order_announced" : "order_placed";
    return a`
      <div class="card row delivery order">
        ${$(Ze, 26)}
        <div class="grow">
          <div class="name">${this.format.day(t)} · ${this.format.window({ start: t, end: i })}</div>
          <div class="muted one-line">${this.localize(s)}</div>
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
        ${$(Fe, 26)}
        <div class="grow">
          <div class="name">
            ${e ? `${this.format.day(e.start)} · ${this.format.window(e)}` : this.localize(this.data.cart ? "no_slot" : "loading")}
          </div>
          ${t ? a`<div class="muted one-line">
                ${Date.parse(t) < Date.now() ? this.localize("cut_off_passed") : this.localize("order_before", { when: this.format.weekdayAndTime(t) })}
              </div>` : c}
        </div>
        ${$(Vt)}
      </button>
    `;
  }
  renderFooter() {
    return this.ctx ? a`<footer>
      <div>${this.view === "cart" ? this.renderCartTotal() : this.renderListTotal()}</div>
    </footer>` : c;
  }
  renderListTotal() {
    const { items: e } = this.ctx.state, t = De(e).length, i = je(e).length, s = t - i, r = kt(this.data)?.minimum, n = this.busy.has("fill");
    return a`
      <div class="grow">
        <div class="name">
          ${dt(this.localize, this.format.language, "products", i)} ·
          ${this.format.money(bi(e))}
        </div>
        ${s || r ? a`<div class="muted one-line">
              ${s ? dt(this.localize, this.format.language, "missing", s) : this.localize("minimum", { amount: this.format.round(r) })}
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
    const i = e.state.items.find((s) => s.product_id === t.id);
    return i ? t.kind === "substitute" ? a`<ph-substitute-dialog
        .ctx=${e}
        .item=${i}
        .take=${t.take}
        .variant=${t.variant ?? !1}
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
