var _e = "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z", be = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", ie = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", ye = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", Pt = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", St = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", xe = "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z", we = "M18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5M19.5,9.5L21.46,12H17V9.5M6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5M20,8H17V4H3C1.89,4 1,4.89 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8Z", Ae = "M3,13.5L2.25,12H7.5L6.9,10.5H2L1.25,9H9.05L8.45,7.5H1.11L0.25,6H4A2,2 0 0,1 6,4H18V8H21L24,12V17H22A3,3 0 0,1 19,20A3,3 0 0,1 16,17H12A3,3 0 0,1 9,20A3,3 0 0,1 6,17H4V13.5H3M19,18.5A1.5,1.5 0 0,0 20.5,17A1.5,1.5 0 0,0 19,15.5A1.5,1.5 0 0,0 17.5,17A1.5,1.5 0 0,0 19,18.5M20.5,9.5H18V12H22.46L20.5,9.5M9,18.5A1.5,1.5 0 0,0 10.5,17A1.5,1.5 0 0,0 9,15.5A1.5,1.5 0 0,0 7.5,17A1.5,1.5 0 0,0 9,18.5Z";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ct = globalThis, Ct = ct.ShadowRoot && (ct.ShadyCSS === void 0 || ct.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Et = Symbol(), Nt = /* @__PURE__ */ new WeakMap();
let re = class {
  constructor(t, s, r) {
    if (this._$cssResult$ = !0, r !== Et) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = s;
  }
  get styleSheet() {
    let t = this.o;
    const s = this.t;
    if (Ct && t === void 0) {
      const r = s !== void 0 && s.length === 1;
      r && (t = Nt.get(s)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), r && Nt.set(s, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ke = (e) => new re(typeof e == "string" ? e : e + "", void 0, Et), x = (e, ...t) => {
  const s = e.length === 1 ? e[0] : t.reduce((r, i, o) => r + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + e[o + 1], e[0]);
  return new re(s, e, Et);
}, Pe = (e, t) => {
  if (Ct) e.adoptedStyleSheets = t.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of t) {
    const r = document.createElement("style"), i = ct.litNonce;
    i !== void 0 && r.setAttribute("nonce", i), r.textContent = s.cssText, e.appendChild(r);
  }
}, It = Ct ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let s = "";
  for (const r of t.cssRules) s += r.cssText;
  return ke(s);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Se, defineProperty: Ce, getOwnPropertyDescriptor: Ee, getOwnPropertyNames: Oe, getOwnPropertySymbols: Le, getPrototypeOf: ze } = Object, ft = globalThis, Vt = ft.trustedTypes, Me = Vt ? Vt.emptyScript : "", Te = ft.reactiveElementPolyfillSupport, Q = (e, t) => e, dt = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? Me : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let s = e;
  switch (t) {
    case Boolean:
      s = e !== null;
      break;
    case Number:
      s = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        s = JSON.parse(e);
      } catch {
        s = null;
      }
  }
  return s;
} }, Ot = (e, t) => !Se(e, t), Bt = { attribute: !0, type: String, converter: dt, reflect: !1, useDefault: !1, hasChanged: Ot };
Symbol.metadata ??= Symbol("metadata"), ft.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let U = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, s = Bt) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(t, s), !s.noAccessor) {
      const r = Symbol(), i = this.getPropertyDescriptor(t, r, s);
      i !== void 0 && Ce(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, s, r) {
    const { get: i, set: o } = Ee(this.prototype, t) ?? { get() {
      return this[s];
    }, set(n) {
      this[s] = n;
    } };
    return { get: i, set(n) {
      const c = i?.call(this);
      o?.call(this, n), this.requestUpdate(t, c, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Bt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Q("elementProperties"))) return;
    const t = ze(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Q("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Q("properties"))) {
      const s = this.properties, r = [...Oe(s), ...Le(s)];
      for (const i of r) this.createProperty(i, s[i]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const s = litPropertyMetadata.get(t);
      if (s !== void 0) for (const [r, i] of s) this.elementProperties.set(r, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, r] of this.elementProperties) {
      const i = this._$Eu(s, r);
      i !== void 0 && this._$Eh.set(i, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const s = [];
    if (Array.isArray(t)) {
      const r = new Set(t.flat(1 / 0).reverse());
      for (const i of r) s.unshift(It(i));
    } else t !== void 0 && s.push(It(t));
    return s;
  }
  static _$Eu(t, s) {
    const r = s.attribute;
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
    const t = /* @__PURE__ */ new Map(), s = this.constructor.elementProperties;
    for (const r of s.keys()) this.hasOwnProperty(r) && (t.set(r, this[r]), delete this[r]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Pe(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, s, r) {
    this._$AK(t, r);
  }
  _$ET(t, s) {
    const r = this.constructor.elementProperties.get(t), i = this.constructor._$Eu(t, r);
    if (i !== void 0 && r.reflect === !0) {
      const o = (r.converter?.toAttribute !== void 0 ? r.converter : dt).toAttribute(s, r.type);
      this._$Em = t, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(t, s) {
    const r = this.constructor, i = r._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const o = r.getPropertyOptions(i), n = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : dt;
      this._$Em = i;
      const c = n.fromAttribute(s, o.type);
      this[i] = c ?? this._$Ej?.get(i) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, s, r, i = !1, o) {
    if (t !== void 0) {
      const n = this.constructor;
      if (i === !1 && (o = this[t]), r ??= n.getPropertyOptions(t), !((r.hasChanged ?? Ot)(o, s) || r.useDefault && r.reflect && o === this._$Ej?.get(t) && !this.hasAttribute(n._$Eu(t, r)))) return;
      this.C(t, s, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, s, { useDefault: r, reflect: i, wrapped: o }, n) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, n ?? s ?? this[t]), o !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || r || (s = void 0), this._$AL.set(t, s)), i === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (s) {
      Promise.reject(s);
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
        for (const [i, o] of this._$Ep) this[i] = o;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [i, o] of r) {
        const { wrapped: n } = o, c = this[i];
        n !== !0 || this._$AL.has(i) || c === void 0 || this.C(i, void 0, o, c);
      }
    }
    let t = !1;
    const s = this._$AL;
    try {
      t = this.shouldUpdate(s), t ? (this.willUpdate(s), this._$EO?.forEach((r) => r.hostUpdate?.()), this.update(s)) : this._$EM();
    } catch (r) {
      throw t = !1, this._$EM(), r;
    }
    t && this._$AE(s);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((s) => s.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
    this._$Eq &&= this._$Eq.forEach((s) => this._$ET(s, this[s])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
U.elementStyles = [], U.shadowRootOptions = { mode: "open" }, U[Q("elementProperties")] = /* @__PURE__ */ new Map(), U[Q("finalized")] = /* @__PURE__ */ new Map(), Te?.({ ReactiveElement: U }), (ft.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Lt = globalThis, Zt = (e) => e, ht = Lt.trustedTypes, Ft = ht ? ht.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, oe = "$lit$", E = `lit$${Math.random().toFixed(9).slice(2)}$`, ne = "?" + E, De = `<${ne}>`, D = document, tt = () => D.createComment(""), et = (e) => e === null || typeof e != "object" && typeof e != "function", zt = Array.isArray, je = (e) => zt(e) || typeof e?.[Symbol.iterator] == "function", xt = `[ 	
\f\r]`, G = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Kt = /-->/g, Wt = />/g, z = RegExp(`>|${xt}(?:([^\\s"'>=/]+)(${xt}*=${xt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Yt = /'/g, Gt = /"/g, ae = /^(?:script|style|textarea|title)$/i, le = (e) => (t, ...s) => ({ _$litType$: e, strings: t, values: s }), a = le(1), He = le(2), j = Symbol.for("lit-noChange"), d = Symbol.for("lit-nothing"), Jt = /* @__PURE__ */ new WeakMap(), T = D.createTreeWalker(D, 129);
function ce(e, t) {
  if (!zt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ft !== void 0 ? Ft.createHTML(t) : t;
}
const qe = (e, t) => {
  const s = e.length - 1, r = [];
  let i, o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = G;
  for (let c = 0; c < s; c++) {
    const l = e[c];
    let u, v, h = -1, m = 0;
    for (; m < l.length && (n.lastIndex = m, v = n.exec(l), v !== null); ) m = n.lastIndex, n === G ? v[1] === "!--" ? n = Kt : v[1] !== void 0 ? n = Wt : v[2] !== void 0 ? (ae.test(v[2]) && (i = RegExp("</" + v[2], "g")), n = z) : v[3] !== void 0 && (n = z) : n === z ? v[0] === ">" ? (n = i ?? G, h = -1) : v[1] === void 0 ? h = -2 : (h = n.lastIndex - v[2].length, u = v[1], n = v[3] === void 0 ? z : v[3] === '"' ? Gt : Yt) : n === Gt || n === Yt ? n = z : n === Kt || n === Wt ? n = G : (n = z, i = void 0);
    const p = n === z && e[c + 1].startsWith("/>") ? " " : "";
    o += n === G ? l + De : h >= 0 ? (r.push(u), l.slice(0, h) + oe + l.slice(h) + E + p) : l + E + (h === -2 ? c : p);
  }
  return [ce(e, o + (e[s] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
};
class st {
  constructor({ strings: t, _$litType$: s }, r) {
    let i;
    this.parts = [];
    let o = 0, n = 0;
    const c = t.length - 1, l = this.parts, [u, v] = qe(t, s);
    if (this.el = st.createElement(u, r), T.currentNode = this.el.content, s === 2 || s === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (i = T.nextNode()) !== null && l.length < c; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const h of i.getAttributeNames()) if (h.endsWith(oe)) {
          const m = v[n++], p = i.getAttribute(h).split(E), g = /([.?@])?(.*)/.exec(m);
          l.push({ type: 1, index: o, name: g[2], strings: p, ctor: g[1] === "." ? Re : g[1] === "?" ? Ne : g[1] === "@" ? Ie : vt }), i.removeAttribute(h);
        } else h.startsWith(E) && (l.push({ type: 6, index: o }), i.removeAttribute(h));
        if (ae.test(i.tagName)) {
          const h = i.textContent.split(E), m = h.length - 1;
          if (m > 0) {
            i.textContent = ht ? ht.emptyScript : "";
            for (let p = 0; p < m; p++) i.append(h[p], tt()), T.nextNode(), l.push({ type: 2, index: ++o });
            i.append(h[m], tt());
          }
        }
      } else if (i.nodeType === 8) if (i.data === ne) l.push({ type: 2, index: o });
      else {
        let h = -1;
        for (; (h = i.data.indexOf(E, h + 1)) !== -1; ) l.push({ type: 7, index: o }), h += E.length - 1;
      }
      o++;
    }
  }
  static createElement(t, s) {
    const r = D.createElement("template");
    return r.innerHTML = t, r;
  }
}
function R(e, t, s = e, r) {
  if (t === j) return t;
  let i = r !== void 0 ? s._$Co?.[r] : s._$Cl;
  const o = et(t) ? void 0 : t._$litDirective$;
  return i?.constructor !== o && (i?._$AO?.(!1), o === void 0 ? i = void 0 : (i = new o(e), i._$AT(e, s, r)), r !== void 0 ? (s._$Co ??= [])[r] = i : s._$Cl = i), i !== void 0 && (t = R(e, i._$AS(e, t.values), i, r)), t;
}
class Ue {
  constructor(t, s) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = s;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: s }, parts: r } = this._$AD, i = (t?.creationScope ?? D).importNode(s, !0);
    T.currentNode = i;
    let o = T.nextNode(), n = 0, c = 0, l = r[0];
    for (; l !== void 0; ) {
      if (n === l.index) {
        let u;
        l.type === 2 ? u = new K(o, o.nextSibling, this, t) : l.type === 1 ? u = new l.ctor(o, l.name, l.strings, this, t) : l.type === 6 && (u = new Ve(o, this, t)), this._$AV.push(u), l = r[++c];
      }
      n !== l?.index && (o = T.nextNode(), n++);
    }
    return T.currentNode = D, i;
  }
  p(t) {
    let s = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(t, r, s), s += r.strings.length - 2) : r._$AI(t[s])), s++;
  }
}
class K {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, s, r, i) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = t, this._$AB = s, this._$AM = r, this.options = i, this._$Cv = i?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const s = this._$AM;
    return s !== void 0 && t?.nodeType === 11 && (t = s.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, s = this) {
    t = R(this, t, s), et(t) ? t === d || t == null || t === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : t !== this._$AH && t !== j && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : je(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== d && et(this._$AH) ? this._$AA.nextSibling.data = t : this.T(D.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: s, _$litType$: r } = t, i = typeof r == "number" ? this._$AC(t) : (r.el === void 0 && (r.el = st.createElement(ce(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === i) this._$AH.p(s);
    else {
      const o = new Ue(i, this), n = o.u(this.options);
      o.p(s), this.T(n), this._$AH = o;
    }
  }
  _$AC(t) {
    let s = Jt.get(t.strings);
    return s === void 0 && Jt.set(t.strings, s = new st(t)), s;
  }
  k(t) {
    zt(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let r, i = 0;
    for (const o of t) i === s.length ? s.push(r = new K(this.O(tt()), this.O(tt()), this, this.options)) : r = s[i], r._$AI(o), i++;
    i < s.length && (this._$AR(r && r._$AB.nextSibling, i), s.length = i);
  }
  _$AR(t = this._$AA.nextSibling, s) {
    for (this._$AP?.(!1, !0, s); t !== this._$AB; ) {
      const r = Zt(t).nextSibling;
      Zt(t).remove(), t = r;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class vt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, s, r, i, o) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = t, this.name = s, this._$AM = i, this.options = o, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = d;
  }
  _$AI(t, s = this, r, i) {
    const o = this.strings;
    let n = !1;
    if (o === void 0) t = R(this, t, s, 0), n = !et(t) || t !== this._$AH && t !== j, n && (this._$AH = t);
    else {
      const c = t;
      let l, u;
      for (t = o[0], l = 0; l < o.length - 1; l++) u = R(this, c[r + l], s, l), u === j && (u = this._$AH[l]), n ||= !et(u) || u !== this._$AH[l], u === d ? t = d : t !== d && (t += (u ?? "") + o[l + 1]), this._$AH[l] = u;
    }
    n && !i && this.j(t);
  }
  j(t) {
    t === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Re extends vt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === d ? void 0 : t;
  }
}
class Ne extends vt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== d);
  }
}
class Ie extends vt {
  constructor(t, s, r, i, o) {
    super(t, s, r, i, o), this.type = 5;
  }
  _$AI(t, s = this) {
    if ((t = R(this, t, s, 0) ?? d) === j) return;
    const r = this._$AH, i = t === d && r !== d || t.capture !== r.capture || t.once !== r.once || t.passive !== r.passive, o = t !== d && (r === d || i);
    i && this.element.removeEventListener(this.name, this, r), o && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ve {
  constructor(t, s, r) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    R(this, t);
  }
}
const Be = { I: K }, Ze = Lt.litHtmlPolyfillSupport;
Ze?.(st, K), (Lt.litHtmlVersions ??= []).push("3.3.3");
const Fe = (e, t, s) => {
  const r = s?.renderBefore ?? t;
  let i = r._$litPart$;
  if (i === void 0) {
    const o = s?.renderBefore ?? null;
    r._$litPart$ = i = new K(t.insertBefore(tt(), o), o, void 0, s ?? {});
  }
  return i._$AI(e), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Mt = globalThis;
let _ = class extends U {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const s = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Fe(s, this.renderRoot, this.renderOptions);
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
_._$litElement$ = !0, _.finalized = !0, Mt.litElementHydrateSupport?.({ LitElement: _ });
const Ke = Mt.litElementPolyfillSupport;
Ke?.({ LitElement: _ });
(Mt.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w = (e) => (t, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const We = { attribute: !0, type: String, converter: dt, reflect: !1, hasChanged: Ot }, Ye = (e = We, t, s) => {
  const { kind: r, metadata: i } = s;
  let o = globalThis.litPropertyMetadata.get(i);
  if (o === void 0 && globalThis.litPropertyMetadata.set(i, o = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), o.set(s.name, e), r === "accessor") {
    const { name: n } = s;
    return { set(c) {
      const l = t.get.call(this);
      t.set.call(this, c), this.requestUpdate(n, l, e, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(n, void 0, e, c), c;
    } };
  }
  if (r === "setter") {
    const { name: n } = s;
    return function(c) {
      const l = this[n];
      t.call(this, c), this.requestUpdate(n, l, e, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + r);
};
function f(e) {
  return (t, s) => typeof s == "object" ? Ye(e, t, s) : ((r, i, o) => {
    const n = i.hasOwnProperty(o);
    return i.constructor.createProperty(o, r), n ? Object.getOwnPropertyDescriptor(i, o) : void 0;
  })(e, t, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function $(e) {
  return f({ ...e, state: !0, attribute: !1 });
}
function de(e, t) {
  let s = e.price;
  for (const [r, i] of e.price_ranges)
    t >= r && (s = i);
  return s === null ? null : s * t;
}
function O(e) {
  return e.swap ?? { product: e.product, quantity: e.quantity };
}
function Ge(e, t) {
  return e.map((s) => {
    const r = t.get(s.product_id);
    if (!r)
      return s;
    const { selected: i, quantity: o } = r;
    return s.swap ? { ...s, selected: i, swap: { ...s.swap, quantity: o } } : { ...s, selected: i, quantity: o };
  });
}
function he(e, t) {
  const s = O(e).quantity + t;
  return !e.selected || s <= 0 ? { selected: t > 0 } : { quantity: s };
}
function ue(e) {
  return e.filter((t) => t.selected);
}
function pe(e) {
  return ue(e).filter((t) => !t.out_of_stock);
}
function Je(e) {
  return pe(e).reduce((t, s) => {
    const { product: r, quantity: i } = O(s);
    return t + (de(r, i) ?? 0);
  }, 0);
}
function Qe(e, t) {
  const s = new Set(t.map((i) => i.id)), r = t.map((i) => ({
    aisle: i,
    items: e.filter((o) => o.aisle_id === i.id)
  }));
  return r.push({
    aisle: null,
    items: e.filter((i) => i.aisle_id === null || !s.has(i.aisle_id))
  }), r.filter((i) => i.items.length > 0);
}
function me(e, t) {
  return t.vegetarian ? e.not_vegetarian ?? t.found[e.id] ?? null : null;
}
function it(e, t, s) {
  const r = e.filter((i) => me(i, t) === null);
  return { shown: s ? e : r, count: e.length - r.length };
}
function Xe(e) {
  return e.filter((t) => O(t).product.promotion !== null);
}
function ts(e) {
  return e.filter((t) => t.equivalent?.product.promotion != null);
}
function ut(e) {
  return e.cart?.slots.find((t) => t.id === e.cart?.selected_slot_id);
}
function fe(e) {
  return e.cart?.slot_chosen ? ut(e) : void 0;
}
function es(e, t) {
  const s = /* @__PURE__ */ new Map();
  for (const r of [...e].sort((i, o) => Date.parse(i.start) - Date.parse(o.start))) {
    const i = t.dayKey(r.start);
    s.set(i, [...s.get(i) ?? [], r]);
  }
  return [...s].map(([r, i]) => ({ key: r, slots: i }));
}
const Tt = {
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
  revealed_one: "{count} product that is not vegetarian",
  revealed_other: "{count} products that are not vegetarian",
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
}, ss = {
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
  revealed_one: "{count} produit non végétarien",
  revealed_other: "{count} produits non végétariens",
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
}, is = { en: Tt, fr: ss };
function Qt(e) {
  const t = is[e.split("-")[0].toLowerCase()] ?? Tt;
  return (s, r = {}) => t[s].replace(/\{(\w+)\}/g, (i, o) => String(r[o] ?? i));
}
function X(e, t, s, r, i = {}) {
  const o = new Intl.PluralRules(t).select(r) === "one" ? "one" : "other";
  return e(`${s}_${o}`, { ...i, count: r });
}
function wt(e, t) {
  const s = `error_${t?.code}`;
  return e(s in Tt ? s : "error_other");
}
function b(e, t = 24) {
  return a`<svg width=${t} height=${t} viewBox="0 0 24 24" aria-hidden="true">
    ${He`<path d=${e}></path>`}
  </svg>`;
}
function A(e, t = "") {
  return a`<div class="photo ${t}">
    ${e ? a`<img src=${e} alt="" loading="lazy" decoding="async" />` : d}
  </div>`;
}
function rs(e, t) {
  return a`${e.promotion !== null && e.old_price !== null ? a`<s>${t.money(e.old_price)}</s> ` : d}${t.money(e.price)}`;
}
function N(e, t) {
  return a`<div class="muted">
    ${e.unit_quantity ? `${e.unit_quantity} · ` : d}<span class="price"
      >${rs(e, t)}</span
    >
  </div>`;
}
function H(e, t) {
  const s = e.promotion === null ? null : t.promotion(e);
  return s === null ? d : a`<span class="chip">${s}</span>`;
}
function os(e, t) {
  return e.new ? a`<span class="chip">${t("new_product")}</span>` : d;
}
function I(e, t) {
  return e.available === !1 ? a`<span class="chip missing">${t("out_of_stock")}</span>` : d;
}
function V(e, { localize: t, state: s }) {
  const r = me(e, s);
  return r === null ? d : a`<span class="chip missing">${t(`kind_${r}`)}</span>`;
}
function gt(e, t, { format: s, localize: r }, i) {
  return e === 0 ? d : a`<div class="card row hidden-line">
        <div class="grow">
          <div>${X(r, s.language, t ? "revealed" : "hidden", e)}</div>
          <div class="muted">${r("vegetarian")}</div>
        </div>
        <button class="button soft" aria-pressed=${t ? "true" : "false"} @click=${i}>
          ${r(t ? "hide" : "show")}
        </button>
      </div>`;
}
var ns = Object.defineProperty, as = Object.getOwnPropertyDescriptor, Dt = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? as(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && ns(t, s, i), i;
};
let rt = class extends _ {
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
            <button aria-label=${this.closeLabel} @click=${this.close}>${b(ie)}</button>
          </header>
          <div class="content"><slot></slot></div>
          <footer><slot name="actions"></slot></footer>
        </div>
      </div>
    `;
  }
};
rt.styles = x`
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
Dt([
  f({ type: String })
], rt.prototype, "heading", 2);
Dt([
  f({ type: String })
], rt.prototype, "closeLabel", 2);
rt = Dt([
  w("ph-dialog")
], rt);
const k = x`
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

  .empty {
    padding: 40px 24px;
    text-align: center;
    color: var(--ph-muted);
  }
`, ve = x`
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
var ls = Object.defineProperty, cs = Object.getOwnPropertyDescriptor, jt = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? cs(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && ls(t, s, i), i;
};
let ot = class extends _ {
  render() {
    const { format: e, localize: t } = this.ctx, s = this.item.equivalent;
    return s ? a`
      <ph-dialog .heading=${this.item.name} .closeLabel=${t("close")}>
        <div class="section">${t("in_my_list")}</div>
        ${this.renderProduct(this.item.product, this.item.quantity)}
        <div class="section">${t("cheaper")}</div>
        ${this.renderProduct(
      s.product,
      s.quantity,
      s.saving !== null && s.saving > 0 ? e.less(s.saving) : `${e.percentLess(s.percent)}/${s.product.unit}`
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
    ` : d;
  }
  renderProduct(e, t, s = "") {
    const { format: r, localize: i } = this.ctx, o = [e.unit_quantity, r.unitPrice(e)].filter(Boolean);
    return a`
      <div class="row">
        ${A(e.image_url, "large")}
        <div class="grow">
          <div class="name two">${t > 1 ? `${t} × ` : ""}${e.name}</div>
          <div class="muted">${o.join(" · ")}</div>
          ${H(e, r)}
        </div>
        <div class="sum">
          <div class="name">${r.money(de(e, t))}</div>
          ${s ? a`<div class="muted">${s}</div>` : d}
          ${e.promotion !== null && e.old_price !== null ? a`<div class="muted">
                ${i("usually", { amount: r.money(e.old_price) })}
              </div>` : d}
        </div>
      </div>
    `;
  }
  async choose(e) {
    const { api: t, close: s, run: r } = this.ctx, i = this.item.equivalent.product.id;
    await r("equivalent", () => t.choose(this.item.product_id, i, e)) && s();
  }
};
ot.styles = [
  k,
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
jt([
  f({ attribute: !1 })
], ot.prototype, "ctx", 2);
jt([
  f({ attribute: !1 })
], ot.prototype, "item", 2);
ot = jt([
  w("ph-equivalent-dialog")
], ot);
var ds = Object.defineProperty, hs = Object.getOwnPropertyDescriptor, Ht = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? hs(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && ds(t, s, i), i;
};
let nt = class extends _ {
  constructor() {
    super(...arguments), this.save = async (e) => {
      e.preventDefault(), await this.rename() && this.ctx.close();
    }, this.addSubstitute = async () => {
      await this.rename() && this.ctx.open({ kind: "substitute", id: this.item.product_id, take: !1 });
    }, this.takeOff = async () => {
      const { api: e, close: t, run: s } = this.ctx;
      await s("item", () => e.remove(this.item.product_id)) && t();
    }, this.undo = async () => {
      const { api: e, close: t, run: s } = this.ctx;
      await s("item", () => e.undo(this.item.product_id)) && t();
    };
  }
  /** When it last came: the date, and how long ago. */
  renderLastPurchase() {
    const { format: e, localize: t } = this.ctx, s = this.item.last_purchase;
    if (s === null)
      return d;
    const r = Math.max(0, e.daysSince(s));
    return a`<div class="muted last">
      ${r === 0 ? t("last_purchase_today") : X(t, e.language, "last_purchase", r, {
      date: e.shortDate(s)
    })}
    </div>`;
  }
  render() {
    const { format: e, localize: t } = this.ctx, { product: s } = O(this.item);
    return a`
      <ph-dialog .heading=${this.item.name} .closeLabel=${t("close")}>
        <div class="row">
          ${A(s.image_url, "large")}
          <div class="grow">
            <div class="name two">${s.name}</div>
            ${N(s, e)}
            <div class="muted">${e.unitPrice(s)}</div>
            ${H(s, e)} ${I(s, t)}
            ${V(s, this.ctx)}
          </div>
        </div>
        ${this.renderLastPurchase()}
        ${this.item.swap ? a`<div class="muted">
                ${t("instead_of", { name: this.item.product.name })}
              </div>
              <button class="button soft back" @click=${this.undo}>${t("take_back")}</button>` : d}
        <form id="form" @submit=${this.save}>
          <label for="name">${t("item_name")}</label>
          <input id="name" maxlength="100" autocomplete="off" .value=${this.item.name} />
        </form>
        <div class="section">${t("substitutes")}</div>
        ${this.item.substitutes.map(
      (r, i) => this.renderSubstitute(r, i + 1)
    )}
        <button class="button soft back" @click=${this.addSubstitute}>
          ${b(St, 20)}${t("substitute_add")}
        </button>
        <div slot="actions" class="actions">
          <button class="button danger" @click=${this.takeOff}>${t("item_remove")}</button>
          <button class="button" @click=${this.save}>${t("save")}</button>
        </div>
      </ph-dialog>
    `;
  }
  renderSubstitute(e, t) {
    const { api: s, busy: r, format: i, localize: o, run: n } = this.ctx;
    return a`
      <div class="row substitute">
        <span class="rank">${t}</span>
        ${A(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${N(e, i)} ${I(e, o)}
          ${V(e, this.ctx)}
        </div>
        <button
          class="round star"
          aria-label="${o("substitute_remove")} : ${e.name}"
          ?disabled=${r.has("substitute")}
          @click=${() => n("substitute", () => s.removeSubstitute(this.item.product_id, e.id))}
        >
          ${b(ie, 20)}
        </button>
      </div>
    `;
  }
  /** Keep the name typed, if it changed; answer whether the dialog can be left. */
  async rename() {
    const { api: e, run: t } = this.ctx, s = this.renderRoot.querySelector("#name").value.trim();
    return !s || s === this.item.name || t("item", () => e.update(this.item.product_id, { name: s }));
  }
};
nt.styles = [
  k,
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
Ht([
  f({ attribute: !1 })
], nt.prototype, "ctx", 2);
Ht([
  f({ attribute: !1 })
], nt.prototype, "item", 2);
nt = Ht([
  w("ph-item-dialog")
], nt);
var us = Object.defineProperty, ps = Object.getOwnPropertyDescriptor, qt = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? ps(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && us(t, s, i), i;
};
let at = class extends _ {
  render() {
    const { format: e, localize: t, state: s } = this.ctx, r = fe(s), i = ut(s), o = es(s.cart?.slots ?? [], e), n = o.find((c) => c.key === this.day) ?? o.find((c) => c.slots.some((l) => l.id === i?.id)) ?? o[0];
    return a`
      <ph-dialog .heading=${t("slot_title")} .closeLabel=${t("close")}>
        ${n ? a`
              <div class="days">
                ${o.map(
      (c) => a`<button
                    class="day"
                    aria-pressed=${c === n ? "true" : "false"}
                    @click=${() => this.day = c.key}
                  >
                    ${e.weekday(c.slots[0].start)}<b
                      >${e.dayNumber(c.slots[0].start)}</b
                    >
                  </button>`
    )}
              </div>
              ${n.slots[0].cut_off ? a`<div class="muted">
                    ${t("order_before", {
      when: e.weekdayAndTime(n.slots[0].cut_off)
    })}
                  </div>` : d}
              <div class="slots" role="radiogroup" aria-label=${t("slot_title")}>
                ${n.slots.map((c) => this.renderSlot(c, c.id === r?.id))}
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
    const { busy: s, format: r, localize: i } = this.ctx;
    return a`
      <button
        class="slot"
        role="radio"
        aria-checked=${t ? "true" : "false"}
        ?disabled=${!e.available || s.has("slot")}
        @click=${() => this.choose(e, t)}
      >
        <span class="radio"></span>
        <span class="grow">${r.window(e)}</span>
        <span class="muted">${e.available ? r.duration(e) : i("slot_full")}</span>
      </button>
    `;
  }
  async choose(e, t) {
    const { api: s, close: r, run: i } = this.ctx;
    (t || await i("slot", () => s.chooseSlot(e.id))) && r();
  }
};
at.styles = [
  k,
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
qt([
  f({ attribute: !1 })
], at.prototype, "ctx", 2);
qt([
  $()
], at.prototype, "day", 2);
at = qt([
  w("ph-slot-dialog")
], at);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ms = { CHILD: 2 }, fs = (e) => (...t) => ({ _$litDirective$: e, values: t });
let vs = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, s, r) {
    this._$Ct = t, this._$AM = s, this._$Ci = r;
  }
  _$AS(t, s) {
    return this.update(t, s);
  }
  update(t, s) {
    return this.render(...s);
  }
};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { I: gs } = Be, Xt = (e) => e, te = () => document.createComment(""), J = (e, t, s) => {
  const r = e._$AA.parentNode, i = t === void 0 ? e._$AB : t._$AA;
  if (s === void 0) {
    const o = r.insertBefore(te(), i), n = r.insertBefore(te(), i);
    s = new gs(o, n, e, e.options);
  } else {
    const o = s._$AB.nextSibling, n = s._$AM, c = n !== e;
    if (c) {
      let l;
      s._$AQ?.(e), s._$AM = e, s._$AP !== void 0 && (l = e._$AU) !== n._$AU && s._$AP(l);
    }
    if (o !== i || c) {
      let l = s._$AA;
      for (; l !== o; ) {
        const u = Xt(l).nextSibling;
        Xt(r).insertBefore(l, i), l = u;
      }
    }
  }
  return s;
}, M = (e, t, s = e) => (e._$AI(t, s), e), $s = {}, _s = (e, t = $s) => e._$AH = t, bs = (e) => e._$AH, At = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ee = (e, t, s) => {
  const r = /* @__PURE__ */ new Map();
  for (let i = t; i <= s; i++) r.set(e[i], i);
  return r;
}, W = fs(class extends vs {
  constructor(e) {
    if (super(e), e.type !== ms.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e, t, s) {
    let r;
    s === void 0 ? s = t : t !== void 0 && (r = t);
    const i = [], o = [];
    let n = 0;
    for (const c of e) i[n] = r ? r(c, n) : n, o[n] = s(c, n), n++;
    return { values: o, keys: i };
  }
  render(e, t, s) {
    return this.dt(e, t, s).values;
  }
  update(e, [t, s, r]) {
    const i = bs(e), { values: o, keys: n } = this.dt(t, s, r);
    if (!Array.isArray(i)) return this.ut = n, o;
    const c = this.ut ??= [], l = [];
    let u, v, h = 0, m = i.length - 1, p = 0, g = o.length - 1;
    for (; h <= m && p <= g; ) if (i[h] === null) h++;
    else if (i[m] === null) m--;
    else if (c[h] === n[p]) l[p] = M(i[h], o[p]), h++, p++;
    else if (c[m] === n[g]) l[g] = M(i[m], o[g]), m--, g--;
    else if (c[h] === n[g]) l[g] = M(i[h], o[g]), J(e, l[g + 1], i[h]), h++, g--;
    else if (c[m] === n[p]) l[p] = M(i[m], o[p]), J(e, i[h], i[m]), m--, p++;
    else if (u === void 0 && (u = ee(n, p, g), v = ee(c, h, m)), u.has(c[h])) if (u.has(c[m])) {
      const S = v.get(n[p]), yt = S !== void 0 ? i[S] : null;
      if (yt === null) {
        const Rt = J(e, i[h]);
        M(Rt, o[p]), l[p] = Rt;
      } else l[p] = M(yt, o[p]), J(e, i[h], yt), i[S] = null;
      p++;
    } else At(i[m]), m--;
    else At(i[h]), h++;
    for (; p <= g; ) {
      const S = J(e, l[g + 1]);
      M(S, o[p]), l[p++] = S;
    }
    for (; h <= m; ) {
      const S = i[h++];
      S !== null && At(S);
    }
    return this.ut = n, _s(e, l), j;
  }
});
var ys = Object.defineProperty, xs = Object.getOwnPropertyDescriptor, q = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? xs(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && ys(t, s, i), i;
};
let C = class extends _ {
  constructor() {
    super(...arguments), this.take = !1, this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.submit = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("input"), s = t.value.trim();
      if (!this.ctx.busy.has("substitutes")) {
        if (t.blur(), !s) {
          this.found = void 0, this.showAll = !1;
          return;
        }
        this.ctx.run("substitutes", async () => {
          this.found = await this.ctx.api.search(s), this.showAll = !1;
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
            ${b(Pt, 20)}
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
    const { busy: e, localize: t } = this.ctx, s = this.found ?? this.family;
    if (e.has("substitutes") || e.has("candidates"))
      return a`<div class="empty">${t("loading")}</div>`;
    const r = /* @__PURE__ */ new Set([
      this.item.product_id,
      ...this.item.substitutes.map((c) => c.id)
    ]), i = (s ?? []).filter((c) => !r.has(c.id)), { shown: o, count: n } = it(i, this.ctx.state, this.showAll);
    return i.length === 0 ? a`<div class="empty">
        ${t(this.found ? "search_nothing" : "substitute_none")}
      </div>` : a`
      ${this.found || !o.length ? d : a`<div class="section">${t("same_family")}</div>`}
      ${W(
      o,
      (c) => c.id,
      (c) => this.renderProduct(c)
    )}
      ${gt(n, this.showAll, this.ctx, this.toggle)}
    `;
  }
  renderProduct(e) {
    const { busy: t, format: s, localize: r } = this.ctx;
    return a`
      <div class="row">
        ${A(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${N(e, s)} ${H(e, s)}
          ${I(e, r)} ${V(e, this.ctx)}
        </div>
        <button
          class="round"
          aria-label="${r("substitute_add")} : ${e.name}"
          ?disabled=${t.has("substitute") || this.take && e.available === !1}
          @click=${() => this.choose(e)}
        >
          ${b(St, 22)}
        </button>
      </div>
    `;
  }
  async choose(e) {
    const { api: t, close: s, open: r, run: i } = this.ctx, o = this.item.product_id;
    await i("substitute", async () => {
      await t.addSubstitute(o, e.id), this.take && await t.takeSubstitute(o, e.id);
    }) && (this.take ? s() : r({ kind: "item", id: o }));
  }
};
C.styles = [
  k,
  ve,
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
q([
  f({ attribute: !1 })
], C.prototype, "ctx", 2);
q([
  f({ attribute: !1 })
], C.prototype, "item", 2);
q([
  f({ type: Boolean })
], C.prototype, "take", 2);
q([
  $()
], C.prototype, "family", 2);
q([
  $()
], C.prototype, "found", 2);
q([
  $()
], C.prototype, "showAll", 2);
C = q([
  w("ph-substitute-dialog")
], C);
class ws {
  constructor(t) {
    this.hass = t, this.refresh = () => this.send("refresh"), this.setVegetarian = (s) => this.send("vegetarian", { vegetarian: s }), this.readCart = () => this.send("cart"), this.fillCart = () => this.send("cart/fill"), this.promotions = () => this.send("promotions"), this.newProducts = () => this.send("new"), this.search = (s) => this.send("search", { term: s }), this.add = (s) => this.send("list/add", { product_id: s }), this.remove = (s) => this.send("list/remove", { product_id: s }), this.update = (s, r) => this.send("list/update", { product_id: s, ...r }), this.choose = (s, r, i) => this.send("equivalent/choose", { product_id: s, equivalent_id: r, choice: i }), this.undo = (s) => this.send("equivalent/undo", { product_id: s }), this.candidates = (s) => this.send("substitute/candidates", { product_id: s }), this.addSubstitute = (s, r) => this.send("substitute/add", { product_id: s, other_id: r }), this.removeSubstitute = (s, r) => this.send("substitute/remove", { product_id: s, other_id: r }), this.takeSubstitute = (s, r) => this.send("substitute/take", { product_id: s, other_id: r }), this.changeCart = (s, r) => this.send("cart/change", { product_id: s, change: r }), this.chooseSlot = (s) => this.send("slot", { slot_id: s });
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
  send(t, s = {}) {
    return this.hass().connection.sendMessagePromise({
      type: `picnic_ha/${t}`,
      ...s
    });
  }
}
class se {
  constructor(t, s) {
    this.language = t, this.timeZone = s, this.euros = new Intl.NumberFormat(t, { style: "currency", currency: "EUR" });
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
  weekday(t, s = "short") {
    return this.date(t, { weekday: s });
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
    const s = Math.round((Date.parse(t.end) - Date.parse(t.start)) / 6e4), r = Math.floor(s / 60), i = s % 60;
    return r === 0 ? `${i} min` : i === 0 ? `${r} h` : `${r} h ${String(i).padStart(2, "0")}`;
  }
  /** "20 nov." */
  shortDate(t) {
    return this.date(t, { day: "numeric", month: "short" });
  }
  /** How many days, at home, from a moment to now: 0 on the same day. */
  daysSince(t, s = Date.now()) {
    const r = (i) => Date.parse(`${i}T00:00:00Z`);
    return Math.round(
      (r(this.dayKey(new Date(s).toISOString())) - r(this.dayKey(t))) / 864e5
    );
  }
  /** The calendar day a moment falls on at home, to group by. */
  dayKey(t) {
    return new Intl.DateTimeFormat("en-CA", { timeZone: this.timeZone }).format(new Date(t));
  }
  date(t, s) {
    return new Intl.DateTimeFormat(this.language, { timeZone: this.timeZone, ...s }).format(
      new Date(t)
    );
  }
}
var As = Object.defineProperty, ks = Object.getOwnPropertyDescriptor, Y = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? ks(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && As(t, s, i), i;
};
const Ps = 99;
let L = class extends _ {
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
        ?disabled=${this.disabled || this.value >= Ps}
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
L.styles = x`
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
Y([
  f({ type: Number })
], L.prototype, "value", 2);
Y([
  f({ type: Number })
], L.prototype, "min", 2);
Y([
  f({ type: Boolean })
], L.prototype, "disabled", 2);
Y([
  f({ type: String })
], L.prototype, "lessLabel", 2);
Y([
  f({ type: String })
], L.prototype, "moreLabel", 2);
L = Y([
  w("ph-stepper")
], L);
var Ss = Object.defineProperty, Cs = Object.getOwnPropertyDescriptor, ge = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? Cs(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && Ss(t, s, i), i;
};
let pt = class extends _ {
  render() {
    const { localize: e, state: t } = this.ctx;
    return t.cart ? t.cart.articles.length === 0 ? a`<div class="empty">${e("empty_cart")}</div>` : a`
      <div class="section">${e("cart")} · ${t.cart.total_count ?? ""}</div>
      <div class="card">
        ${W(
      t.cart.articles,
      // A gift can be the same product as one that was bought.
      (s) => `${s.id}${s.fixed ? "-gift" : ""}`,
      (s) => this.renderArticle(s)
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
          ${e.promotion ? a`<span class="chip">${e.promotion}</span>` : d}
        </div>
        ${e.fixed ? a`<span class="muted times">× ${e.quantity}</span>` : this.renderStepper(e)}
      </div>
    `;
  }
  renderStepper(e) {
    const { api: t, busy: s, localize: r, run: i } = this.ctx;
    return a`
      <ph-stepper
        .value=${e.quantity}
        .min=${0}
        .disabled=${s.has(e.id)}
        .lessLabel=${r("less", { name: e.name })}
        .moreLabel=${r("plus", { name: e.name })}
        @step=${(o) => i(e.id, () => t.changeCart(e.id, o.detail))}
      ></ph-stepper>
    `;
  }
};
pt.styles = [
  k,
  x`
      .times {
        padding: 0 10px;
      }
    `
];
ge([
  f({ attribute: !1 })
], pt.prototype, "ctx", 2);
pt = ge([
  w("ph-cart-view")
], pt);
var Es = Object.defineProperty, Os = Object.getOwnPropertyDescriptor, $e = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? Os(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && Es(t, s, i), i;
};
let mt = class extends _ {
  render() {
    const { state: e, localize: t } = this.ctx;
    return e.items.length === 0 ? a`<div class="empty">${t("empty_list")}</div>` : Qe(e.items, e.aisles).map(
      (s) => a`
        <div class="section">${s.aisle?.name ?? t("other_aisle")}</div>
        <div class="card">
          ${W(
        s.items,
        (r) => r.product_id,
        (r) => this.renderItem(r)
      )}
        </div>
      `
    );
  }
  renderItem(e) {
    const { change: t, format: s, localize: r, open: i } = this.ctx, { product: o, quantity: n } = O(e);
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
              @change=${(c) => t(e, { selected: c.target.checked })}
            />
          </label>
          <button class="open" @click=${() => i({ kind: "item", id: e.product_id })}>
            ${A(o.image_url)}
            <div class="grow">
              <div class="name">${e.name}</div>
              ${N(o, s)} ${H(o, s)}
              ${e.out_of_stock ? I(o, r) : this.renderSwap(e)}
              ${V(o, this.ctx)}
            </div>
          </button>
          ${e.selected ? a`<ph-stepper
                .value=${n}
                .lessLabel=${r("less", { name: e.name })}
                .moreLabel=${r("plus", { name: e.name })}
                @step=${(c) => t(e, he(e, c.detail))}
              ></ph-stepper>` : a`<span class="muted times">× ${n}</span>`}
        </div>
        ${e.selected && e.proposal ? this.renderProposal(e, e.proposal) : d}
        ${e.selected && e.equivalent ? this.renderEquivalent(e, e.equivalent) : d}
      </div>
    `;
  }
  renderSwap({ swap: e }) {
    const { localize: t } = this.ctx;
    return e ? e.for_stock ? a`<span class="chip missing">${t("substitute")}</span>` : a`<span class="chip">${t("this_time")}</span>` : d;
  }
  /** Out of stock: a substitute is taken at once, the closest one is to be confirmed. */
  renderProposal(e, t) {
    const { api: s, busy: r, format: i, localize: o, open: n, run: c } = this.ctx, { product: l, quantity: u, chosen: v } = t, h = e.product_id, m = `${u > 1 ? `${u} × ` : ""}${i.money(l.price)}`;
    return a`
      <div class="equivalent">
        ${A(l.image_url, "small")}
        <div class="grow">
          <div class="name">${l.name}</div>
          <div class="muted one-line">
            ${[v ? l.unit_quantity : o("closest"), m].filter(Boolean).join(" · ")}
          </div>
        </div>
        <button
          class="button soft"
          ?disabled=${r.has(h)}
          @click=${() => v ? c(h, () => s.takeSubstitute(h, l.id)) : n({ kind: "substitute", id: h, take: !0 })}
        >
          ${o(v ? "take" : "pick")}
        </button>
      </div>
    `;
  }
  renderEquivalent(e, t) {
    const { format: s, open: r } = this.ctx, { product: i, saving: o, percent: n } = t;
    return a`
      <div class="equivalent">
        ${A(i.image_url, "small")}
        <div class="grow">
          <div class="name">${i.name}</div>
          <div class="muted one-line">
            ${s.money(i.price)} · ${this.reason(e, t)}
          </div>
        </div>
        <button
          class="button soft"
          @click=${() => r({ kind: "equivalent", id: e.product_id })}
        >
          ${o !== null && o > 0 ? s.less(o) : s.percentLess(n)}
        </button>
      </div>
    `;
  }
  /** Why it is cheaper, in the fewest words. */
  reason(e, t) {
    const { format: s, localize: r } = this.ctx, { product: i, quantity: o } = t;
    return i.promotion !== null ? i.old_price === null ? i.promotion : r("usually", { amount: s.money(i.old_price) }) : o !== e.quantity ? r("instead_price", {
      count: e.quantity,
      amount: s.money(e.product.price)
    }) : s.unitPrice(i);
  }
};
mt.styles = [
  k,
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
$e([
  f({ attribute: !1 })
], mt.prototype, "ctx", 2);
mt = $e([
  w("ph-list-view")
], mt);
var Ls = Object.defineProperty, zs = Object.getOwnPropertyDescriptor, Ut = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? zs(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && Ls(t, s, i), i;
};
let lt = class extends _ {
  constructor() {
    super(...arguments), this.addToCart = async () => {
      const { api: e, localize: t, notify: s, run: r } = this.ctx, { id: i, name: o } = this.product;
      await r(i, () => e.changeCart(i, 1)) && s(t("added_to_cart", { name: o }));
    };
  }
  render() {
    const { busy: e, format: t, localize: s, state: r } = this.ctx, i = this.product, o = r.items.some((n) => n.product_id === i.id);
    return a`
      <div class="row">
        ${A(i.image_url, "large")}
        <div class="grow">
          <div class="name two">${i.name}</div>
          ${N(i, t)} ${H(i, t)}
          ${os(i, s)} ${I(i, s)}
          ${V(i, this.ctx)}
        </div>
        <button
          class="round star ${o ? "on" : ""}"
          aria-pressed=${o ? "true" : "false"}
          aria-label="${s(o ? "remove_from_list" : "add_to_list")} : ${i.name}"
          ?disabled=${e.has(i.id)}
          @click=${() => this.toggle(o)}
        >
          ${b(xe, 20)}
        </button>
        <button
          class="round"
          aria-label="${s("add_to_cart")} : ${i.name}"
          ?disabled=${e.has(i.id) || i.available === !1}
          @click=${this.addToCart}
        >
          ${b(St, 22)}
        </button>
      </div>
    `;
  }
  async toggle(e) {
    const { api: t, localize: s, notify: r, run: i } = this.ctx, { id: o, name: n } = this.product;
    await i(o, () => e ? t.remove(o) : t.add(o)) && !e && r(s("added_to_list", { name: n }));
  }
};
lt.styles = [
  k,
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
Ut([
  f({ attribute: !1 })
], lt.prototype, "ctx", 2);
Ut([
  f({ attribute: !1 })
], lt.prototype, "product", 2);
lt = Ut([
  w("ph-product-row")
], lt);
var Ms = Object.defineProperty, Ts = Object.getOwnPropertyDescriptor, $t = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? Ts(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && Ms(t, s, i), i;
};
let B = class extends _ {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    };
  }
  willUpdate(e) {
    const { refreshed_at: t, vegetarian: s } = this.ctx.state, r = `${t} ${s}`;
    e.has("ctx") && this.reading !== r && (this.reading = r, this.load());
  }
  async load() {
    await this.ctx.run(`new ${this.reading}`, async () => {
      this.products = await this.ctx.api.newProducts();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, { sections: s = [], promotions: r = [] } = this.products ?? {};
    if (s.length + r.length === 0)
      return a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "new_none")}
      </div>`;
    const i = it(s, t, this.showAll), o = it(r, t, this.showAll);
    return a`
      ${this.renderProducts(e("new_in_sections"), i.shown)}
      ${this.renderProducts(e("new_on_promotion"), o.shown)}
      ${gt(i.count + o.count, this.showAll, this.ctx, this.toggle)}
    `;
  }
  renderProducts(e, t) {
    return t.length ? a`<div class="section">${e} · ${t.length}</div>
          <div class="card">
            ${W(
      t,
      (s) => s.id,
      (s) => a`<ph-product-row .ctx=${this.ctx} .product=${s}></ph-product-row>`
    )}
          </div>` : d;
  }
};
B.styles = k;
$t([
  f({ attribute: !1 })
], B.prototype, "ctx", 2);
$t([
  $()
], B.prototype, "products", 2);
$t([
  $()
], B.prototype, "showAll", 2);
B = $t([
  w("ph-new-view")
], B);
var Ds = Object.defineProperty, js = Object.getOwnPropertyDescriptor, _t = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? js(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && Ds(t, s, i), i;
};
let Z = class extends _ {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    };
  }
  willUpdate(e) {
    const { refreshed_at: t, vegetarian: s } = this.ctx.state, r = `${t} ${s}`;
    e.has("ctx") && this.reading !== r && (this.reading = r, this.load());
  }
  async load() {
    await this.ctx.run(`promotions ${this.reading}`, async () => {
      this.products = await this.ctx.api.promotions();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, s = Xe(t.items), r = ts(t.items), i = /* @__PURE__ */ new Set([
      ...s.map((l) => O(l).product.id),
      ...r.map((l) => l.equivalent?.product.id)
    ]), o = (this.products ?? []).filter((l) => !i.has(l.id)), { shown: n, count: c } = it(o, t, this.showAll);
    return o.length + s.length + r.length === 0 ? a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "promo_none")}
      </div>` : a`
      ${s.length ? a`<div class="section">${e("promo_in_list")} · ${s.length}</div>
            <div class="card">${s.map((l) => this.renderMine(l))}</div>` : d}
      ${r.length ? a`<div class="section">${e("promo_cheaper")} · ${r.length}</div>
            <div class="card">${r.map((l) => this.renderCheaper(l))}</div>` : d}
      ${n.length ? a`<div class="section">${e("promo_all")} · ${n.length}</div>
            <div class="card">
              ${W(
      n,
      (l) => l.id,
      (l) => a`<ph-product-row .ctx=${this.ctx} .product=${l}></ph-product-row>`
    )}
            </div>` : d}
      ${gt(c, this.showAll, this.ctx, this.toggle)}
    `;
  }
  renderMine(e) {
    const { change: t, format: s, localize: r } = this.ctx, { product: i, quantity: o } = O(e), n = e.selected ? o : 0;
    return a`
      <div class="row">
        ${A(i.image_url)}
        <div class="grow">
          <div class="name">${e.name}</div>
          ${N(i, s)} ${H(i, s)}
          ${I(i, r)} ${V(i, this.ctx)}
        </div>
        <ph-stepper
          .value=${n}
          .min=${0}
          .lessLabel=${r("less", { name: e.name })}
          .moreLabel=${r("plus", { name: e.name })}
          @step=${(c) => t(e, he(e, c.detail))}
        ></ph-stepper>
      </div>
    `;
  }
  renderCheaper(e) {
    const { format: t, localize: s, open: r } = this.ctx, i = e.equivalent, { product: o, saving: n, percent: c } = i;
    return a`
      <div class="row">
        ${A(o.image_url)}
        <div class="grow">
          <div class="name">${o.name}</div>
          <div class="muted one-line">${s("instead_of", { name: e.name })}</div>
          ${H(o, t)}
        </div>
        <button
          class="button soft"
          @click=${() => r({ kind: "equivalent", id: e.product_id })}
        >
          ${n !== null && n > 0 ? t.less(n) : t.percentLess(c)}
        </button>
      </div>
    `;
  }
};
Z.styles = k;
_t([
  f({ attribute: !1 })
], Z.prototype, "ctx", 2);
_t([
  $()
], Z.prototype, "products", 2);
_t([
  $()
], Z.prototype, "showAll", 2);
Z = _t([
  w("ph-promotions-view")
], Z);
var Hs = Object.defineProperty, qs = Object.getOwnPropertyDescriptor, bt = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? qs(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && Hs(t, s, i), i;
};
let F = class extends _ {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.submit = (e) => {
      e.preventDefault();
      const t = this.renderRoot.querySelector("input"), s = t.value.trim();
      !s || this.ctx.busy.has("search") || (t.blur(), this.ctx.run("search", async () => {
        this.products = await this.ctx.api.search(s), this.showAll = !1;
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
          ${b(_e)}
        </button>
        <div class="field">
          ${b(Pt, 20)}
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
    const { shown: s, count: r } = it(this.products, this.ctx.state, this.showAll);
    return a`
      ${s.length ? a`<div class="card">
            ${W(
      s,
      (i) => i.id,
      (i) => a`<ph-product-row .ctx=${this.ctx} .product=${i}></ph-product-row>`
    )}
          </div>` : d}
      ${gt(r, this.showAll, this.ctx, this.toggle)}
    `;
  }
};
F.styles = [
  k,
  ve,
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
bt([
  f({ attribute: !1 })
], F.prototype, "ctx", 2);
bt([
  $()
], F.prototype, "products", 2);
bt([
  $()
], F.prototype, "showAll", 2);
F = bt([
  w("ph-search-view")
], F);
var Us = Object.defineProperty, Rs = Object.getOwnPropertyDescriptor, P = (e, t, s, r) => {
  for (var i = r > 1 ? void 0 : r ? Rs(t, s) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (i = (r ? n(t, s, i) : n(i)) || i);
  return r && i && Us(t, s, i), i;
};
const Ns = ["my_list", "promotions", "new_products", "cart"], kt = "picnicHaOverlay", Is = 5e3;
let y = class extends _ {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "my_list", this.searching = !1, this.menu = !1, this.busy = /* @__PURE__ */ new Set(), this.asked = /* @__PURE__ */ new Map(), this.api = new ws(() => this.hass), this.localize = Qt("en"), this.format = new se("en", "UTC"), this.restart = () => {
      this.stop(), this.start();
    }, this.run = async (e, t) => {
      if (this.busy.has(e))
        return !1;
      this.busy = /* @__PURE__ */ new Set([...this.busy, e]);
      try {
        return await t(), !0;
      } catch (s) {
        return this.notify(wt(this.localize, s)), !1;
      } finally {
        this.busy = new Set([...this.busy].filter((s) => s !== e));
      }
    }, this.change = async (e, t) => {
      const s = e.product_id, r = { selected: e.selected, quantity: O(e).quantity, ...t };
      this.asked = new Map(this.asked).set(s, r);
      try {
        await this.api.update(s, t);
      } catch (i) {
        this.notify(wt(this.localize, i));
      } finally {
        this.asked.get(s) === r && (this.asked = new Map([...this.asked].filter(([i]) => i !== s)));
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
      this.clearOverlay(), e && history.state?.[kt] === !0 && history.back();
    }, this.onPop = () => this.clearOverlay(), this.fill = async () => {
      let e;
      if (!await this.run("fill", async () => {
        e = await this.api.fillCart();
      }) || !e)
        return;
      const t = (r) => r.map((i) => i.name).join(", "), s = [
        e.not_added.length && this.localize("fill_missing", { names: t(e.not_added) }),
        e.out_of_stock.length && this.localize("fill_out_of_stock", { names: t(e.out_of_stock) })
      ].filter(Boolean);
      s.length ? this.notify(s.join(" · ")) : e.added.length ? this.notify(
        X(this.localize, this.format.language, "fill_added", e.added.length)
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
        this.hear === e && (this.error = t, this.retry = setTimeout(this.restart, Is));
      }
    );
  }
  stop() {
    clearTimeout(this.retry), this.hear = void 0, this.unsubscribe?.then((e) => e()).catch(() => {
    }), this.unsubscribe = void 0;
  }
  willUpdate(e) {
    const t = this.hass.locale?.language ?? this.hass.language, s = this.hass.config.time_zone;
    (t !== this.format.language || s !== this.format.timeZone) && (this.localize = Qt(t), this.format = new se(t, s), this.ctx = void 0), this.data && (!this.ctx || e.has("data") || e.has("busy") || e.has("asked")) && (this.ctx = {
      api: this.api,
      state: { ...this.data, items: Ge(this.data.items, this.asked) },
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
    history.state?.[kt] !== !0 && history.pushState({ ...history.state, [kt]: !0 }, "");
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
      ${this.menu ? a`<div class="scrim" @click=${() => this.menu = !1}></div>` : d}
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Picnic HA</h1>
        ${this.ctx ? a`
              <button class="tool" aria-label=${this.localize("search")} @click=${this.openSearch}>
                ${b(Pt)}
              </button>
              <button
                class="tool"
                aria-label=${this.localize("more")}
                aria-expanded=${this.menu ? "true" : "false"}
                @click=${() => this.menu = !this.menu}
              >
                ${b(ye)}
              </button>
            ` : d}
        ${this.menu ? this.renderMenu() : d}
      </div>
    `;
  }
  renderMenu() {
    const { refreshed_at: e, refreshing: t, vegetarian: s } = this.data;
    return a`
      <div class="menu">
        <button ?disabled=${t} @click=${this.refresh}>
          ${this.localize(t ? "refreshing" : "refresh_prices")}
          <div class="muted">
            ${e ? this.localize("refreshed", { when: this.format.dayAndTime(e) }) : this.localize("never_refreshed")}
          </div>
        </button>
        ${s === null ? d : a`<button
              class="option"
              role="switch"
              aria-checked=${s ? "true" : "false"}
              @click=${() => this.run("vegetarian", () => this.api.setVegetarian(!s))}
            >
              <div class="grow">
                ${this.localize("vegetarian")}
                <div class="muted">${this.localize("vegetarian_for")}</div>
              </div>
              <span class="switch"></span>
            </button>`}
      </div>
    `;
  }
  renderPage() {
    return this.error ? a`<div class="empty">${wt(this.localize, this.error)}</div>` : this.ctx ? a`
      ${this.renderDelivery()}
      <div class="views">
        ${Ns.map(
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
    const t = e.arrival_start ?? e.start, s = e.arrival_end ?? e.end, r = e.on_the_way ? "order_on_the_way" : e.arrival_start ? "order_announced" : "order_placed";
    return a`
      <div class="card row delivery order">
        ${b(Ae, 26)}
        <div class="grow">
          <div class="name">${this.format.day(t)} · ${this.format.window({ start: t, end: s })}</div>
          <div class="muted one-line">${this.localize(r)}</div>
        </div>
      </div>
    `;
  }
  renderDelivery() {
    const e = fe(this.data), t = e?.cut_off;
    return a`
      ${this.data.orders.map((s) => this.renderOrder(s))}
      <button
        class="card row delivery"
        ?disabled=${!this.data.cart}
        @click=${() => this.open({ kind: "slot" })}
      >
        ${b(we, 26)}
        <div class="grow">
          <div class="name">
            ${e ? `${this.format.day(e.start)} · ${this.format.window(e)}` : this.localize(this.data.cart ? "no_slot" : "loading")}
          </div>
          ${t ? a`<div class="muted one-line">
                ${Date.parse(t) < Date.now() ? this.localize("cut_off_passed") : this.localize("order_before", { when: this.format.weekdayAndTime(t) })}
              </div>` : d}
        </div>
        ${b(be)}
      </button>
    `;
  }
  renderFooter() {
    return this.ctx ? a`<footer>
      <div>${this.view === "cart" ? this.renderCartTotal() : this.renderListTotal()}</div>
    </footer>` : d;
  }
  renderListTotal() {
    const { items: e } = this.ctx.state, t = ue(e).length, s = pe(e).length, r = t - s, i = ut(this.data)?.minimum, o = this.busy.has("fill");
    return a`
      <div class="grow">
        <div class="name">
          ${X(this.localize, this.format.language, "products", s)} ·
          ${this.format.money(Je(e))}
        </div>
        ${r || i ? a`<div class="muted one-line">
              ${r ? X(this.localize, this.format.language, "missing", r) : this.localize("minimum", { amount: this.format.round(i) })}
            </div>` : d}
      </div>
      <button class="button" ?disabled=${t === 0 || o} @click=${this.fill}>
        ${this.localize(o ? "filling" : "fill")}
      </button>
    `;
  }
  renderCartTotal() {
    const { cart: e } = this.data, t = e?.total_price ?? null, s = (ut(this.data)?.minimum ?? 0) - (t ?? 0);
    return a`
      <div class="grow">
        <div class="name">
          ${this.format.money(t)}
          ${e?.total_savings ? a`<span class="chip">
                ${this.localize("cart_savings", { amount: this.format.money(e.total_savings) })}
              </span>` : d}
        </div>
        <div class="muted">
          ${s > 0 && t !== null ? this.localize("minimum_left", { amount: this.format.money(s) }) : this.localize("cart_app")}
        </div>
      </div>
    `;
  }
  renderDialog() {
    const { ctx: e, dialog: t } = this;
    if (!e || !t)
      return d;
    if (t.kind === "slot")
      return a`<ph-slot-dialog .ctx=${e} @dialog-closed=${this.close}></ph-slot-dialog>`;
    const s = e.state.items.find((r) => r.product_id === t.id);
    return s ? t.kind === "substitute" ? a`<ph-substitute-dialog
        .ctx=${e}
        .item=${s}
        .take=${t.take}
        @dialog-closed=${this.close}
      ></ph-substitute-dialog>` : t.kind === "item" ? a`<ph-item-dialog
          .ctx=${e}
          .item=${s}
          @dialog-closed=${this.close}
        ></ph-item-dialog>` : a`<ph-equivalent-dialog
          .ctx=${e}
          .item=${s}
          @dialog-closed=${this.close}
        ></ph-equivalent-dialog>` : d;
  }
};
y.styles = [
  k,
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
  f({ attribute: !1 })
], y.prototype, "hass", 2);
P([
  f({ type: Boolean })
], y.prototype, "narrow", 2);
P([
  $()
], y.prototype, "data", 2);
P([
  $()
], y.prototype, "error", 2);
P([
  $()
], y.prototype, "view", 2);
P([
  $()
], y.prototype, "searching", 2);
P([
  $()
], y.prototype, "dialog", 2);
P([
  $()
], y.prototype, "menu", 2);
P([
  $()
], y.prototype, "busy", 2);
P([
  $()
], y.prototype, "asked", 2);
y = P([
  w("picnic-ha-panel")
], y);
export {
  y as PicnicHaPanel
};
