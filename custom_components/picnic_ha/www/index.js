var ke = "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z", Se = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", Ce = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", ce = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", Le = "M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z", Oe = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", Ot = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", zt = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", de = "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z", ze = "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z", Ee = "M18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5M19.5,9.5L21.46,12H17V9.5M6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5M20,8H17V4H3C1.89,4 1,4.89 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8Z", Me = "M3,13.5L2.25,12H7.5L6.9,10.5H2L1.25,9H9.05L8.45,7.5H1.11L0.25,6H4A2,2 0 0,1 6,4H18V8H21L24,12V17H22A3,3 0 0,1 19,20A3,3 0 0,1 16,17H12A3,3 0 0,1 9,20A3,3 0 0,1 6,17H4V13.5H3M19,18.5A1.5,1.5 0 0,0 20.5,17A1.5,1.5 0 0,0 19,15.5A1.5,1.5 0 0,0 17.5,17A1.5,1.5 0 0,0 19,18.5M20.5,9.5H18V12H22.46L20.5,9.5M9,18.5A1.5,1.5 0 0,0 10.5,17A1.5,1.5 0 0,0 9,15.5A1.5,1.5 0 0,0 7.5,17A1.5,1.5 0 0,0 9,18.5Z";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pt = globalThis, Et = pt.ShadowRoot && (pt.ShadyCSS === void 0 || pt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Mt = Symbol(), Zt = /* @__PURE__ */ new WeakMap();
let he = class {
  constructor(t, i, r) {
    if (this._$cssResult$ = !0, r !== Mt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (Et && t === void 0) {
      const r = i !== void 0 && i.length === 1;
      r && (t = Zt.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), r && Zt.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const De = (e) => new he(typeof e == "string" ? e : e + "", void 0, Mt), y = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((r, s, o) => r + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + e[o + 1], e[0]);
  return new he(i, e, Mt);
}, Te = (e, t) => {
  if (Et) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const r = document.createElement("style"), s = pt.litNonce;
    s !== void 0 && r.setAttribute("nonce", s), r.textContent = i.cssText, e.appendChild(r);
  }
}, Kt = Et ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const r of t.cssRules) i += r.cssText;
  return De(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: je, defineProperty: qe, getOwnPropertyDescriptor: He, getOwnPropertyNames: Re, getOwnPropertySymbols: Ue, getPrototypeOf: Ne } = Object, _t = globalThis, Wt = _t.trustedTypes, Ie = Wt ? Wt.emptyScript : "", Ve = _t.reactiveElementPolyfillSupport, tt = (e, t) => e, mt = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? Ie : null;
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
} }, Dt = (e, t) => !je(e, t), Gt = { attribute: !0, type: String, converter: mt, reflect: !1, useDefault: !1, hasChanged: Dt };
Symbol.metadata ??= Symbol("metadata"), _t.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let V = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = Gt) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const r = Symbol(), s = this.getPropertyDescriptor(t, r, i);
      s !== void 0 && qe(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, i, r) {
    const { get: s, set: o } = He(this.prototype, t) ?? { get() {
      return this[i];
    }, set(n) {
      this[i] = n;
    } };
    return { get: s, set(n) {
      const c = s?.call(this);
      o?.call(this, n), this.requestUpdate(t, c, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Gt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(tt("elementProperties"))) return;
    const t = Ne(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(tt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(tt("properties"))) {
      const i = this.properties, r = [...Re(i), ...Ue(i)];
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
      for (const s of r) i.unshift(Kt(s));
    } else t !== void 0 && i.push(Kt(t));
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
    return Te(t, this.constructor.elementStyles), t;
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
      const o = (r.converter?.toAttribute !== void 0 ? r.converter : mt).toAttribute(i, r.type);
      this._$Em = t, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(t, i) {
    const r = this.constructor, s = r._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const o = r.getPropertyOptions(s), n = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : mt;
      this._$Em = s;
      const c = n.fromAttribute(i, o.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, i, r, s = !1, o) {
    if (t !== void 0) {
      const n = this.constructor;
      if (s === !1 && (o = this[t]), r ??= n.getPropertyOptions(t), !((r.hasChanged ?? Dt)(o, i) || r.useDefault && r.reflect && o === this._$Ej?.get(t) && !this.hasAttribute(n._$Eu(t, r)))) return;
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
        const { wrapped: n } = o, c = this[s];
        n !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, o, c);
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
V.elementStyles = [], V.shadowRootOptions = { mode: "open" }, V[tt("elementProperties")] = /* @__PURE__ */ new Map(), V[tt("finalized")] = /* @__PURE__ */ new Map(), Ve?.({ ReactiveElement: V }), (_t.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Tt = globalThis, Yt = (e) => e, ft = Tt.trustedTypes, Jt = ft ? ft.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ue = "$lit$", L = `lit$${Math.random().toFixed(9).slice(2)}$`, pe = "?" + L, Be = `<${pe}>`, j = document, it = () => j.createComment(""), st = (e) => e === null || typeof e != "object" && typeof e != "function", jt = Array.isArray, Fe = (e) => jt(e) || typeof e?.[Symbol.iterator] == "function", St = `[ 	
\f\r]`, Q = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Qt = /-->/g, Xt = />/g, M = RegExp(`>|${St}(?:([^\\s"'>=/]+)(${St}*=${St}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), te = /'/g, ee = /"/g, me = /^(?:script|style|textarea|title)$/i, fe = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), a = fe(1), Ze = fe(2), q = Symbol.for("lit-noChange"), d = Symbol.for("lit-nothing"), ie = /* @__PURE__ */ new WeakMap(), T = j.createTreeWalker(j, 129);
function ve(e, t) {
  if (!jt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Jt !== void 0 ? Jt.createHTML(t) : t;
}
const Ke = (e, t) => {
  const i = e.length - 1, r = [];
  let s, o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = Q;
  for (let c = 0; c < i; c++) {
    const l = e[c];
    let p, v, h = -1, f = 0;
    for (; f < l.length && (n.lastIndex = f, v = n.exec(l), v !== null); ) f = n.lastIndex, n === Q ? v[1] === "!--" ? n = Qt : v[1] !== void 0 ? n = Xt : v[2] !== void 0 ? (me.test(v[2]) && (s = RegExp("</" + v[2], "g")), n = M) : v[3] !== void 0 && (n = M) : n === M ? v[0] === ">" ? (n = s ?? Q, h = -1) : v[1] === void 0 ? h = -2 : (h = n.lastIndex - v[2].length, p = v[1], n = v[3] === void 0 ? M : v[3] === '"' ? ee : te) : n === ee || n === te ? n = M : n === Qt || n === Xt ? n = Q : (n = M, s = void 0);
    const m = n === M && e[c + 1].startsWith("/>") ? " " : "";
    o += n === Q ? l + Be : h >= 0 ? (r.push(p), l.slice(0, h) + ue + l.slice(h) + L + m) : l + L + (h === -2 ? c : m);
  }
  return [ve(e, o + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
};
class rt {
  constructor({ strings: t, _$litType$: i }, r) {
    let s;
    this.parts = [];
    let o = 0, n = 0;
    const c = t.length - 1, l = this.parts, [p, v] = Ke(t, i);
    if (this.el = rt.createElement(p, r), T.currentNode = this.el.content, i === 2 || i === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (s = T.nextNode()) !== null && l.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const h of s.getAttributeNames()) if (h.endsWith(ue)) {
          const f = v[n++], m = s.getAttribute(h).split(L), _ = /([.?@])?(.*)/.exec(f);
          l.push({ type: 1, index: o, name: _[2], strings: m, ctor: _[1] === "." ? Ge : _[1] === "?" ? Ye : _[1] === "@" ? Je : bt }), s.removeAttribute(h);
        } else h.startsWith(L) && (l.push({ type: 6, index: o }), s.removeAttribute(h));
        if (me.test(s.tagName)) {
          const h = s.textContent.split(L), f = h.length - 1;
          if (f > 0) {
            s.textContent = ft ? ft.emptyScript : "";
            for (let m = 0; m < f; m++) s.append(h[m], it()), T.nextNode(), l.push({ type: 2, index: ++o });
            s.append(h[f], it());
          }
        }
      } else if (s.nodeType === 8) if (s.data === pe) l.push({ type: 2, index: o });
      else {
        let h = -1;
        for (; (h = s.data.indexOf(L, h + 1)) !== -1; ) l.push({ type: 7, index: o }), h += L.length - 1;
      }
      o++;
    }
  }
  static createElement(t, i) {
    const r = j.createElement("template");
    return r.innerHTML = t, r;
  }
}
function B(e, t, i = e, r) {
  if (t === q) return t;
  let s = r !== void 0 ? i._$Co?.[r] : i._$Cl;
  const o = st(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(e), s._$AT(e, i, r)), r !== void 0 ? (i._$Co ??= [])[r] = s : i._$Cl = s), s !== void 0 && (t = B(e, s._$AS(e, t.values), s, r)), t;
}
class We {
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
    const { el: { content: i }, parts: r } = this._$AD, s = (t?.creationScope ?? j).importNode(i, !0);
    T.currentNode = s;
    let o = T.nextNode(), n = 0, c = 0, l = r[0];
    for (; l !== void 0; ) {
      if (n === l.index) {
        let p;
        l.type === 2 ? p = new G(o, o.nextSibling, this, t) : l.type === 1 ? p = new l.ctor(o, l.name, l.strings, this, t) : l.type === 6 && (p = new Qe(o, this, t)), this._$AV.push(p), l = r[++c];
      }
      n !== l?.index && (o = T.nextNode(), n++);
    }
    return T.currentNode = j, s;
  }
  p(t) {
    let i = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(t, r, i), i += r.strings.length - 2) : r._$AI(t[i])), i++;
  }
}
class G {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, i, r, s) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = r, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    t = B(this, t, i), st(t) ? t === d || t == null || t === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : t !== this._$AH && t !== q && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Fe(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== d && st(this._$AH) ? this._$AA.nextSibling.data = t : this.T(j.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: i, _$litType$: r } = t, s = typeof r == "number" ? this._$AC(t) : (r.el === void 0 && (r.el = rt.createElement(ve(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === s) this._$AH.p(i);
    else {
      const o = new We(s, this), n = o.u(this.options);
      o.p(i), this.T(n), this._$AH = o;
    }
  }
  _$AC(t) {
    let i = ie.get(t.strings);
    return i === void 0 && ie.set(t.strings, i = new rt(t)), i;
  }
  k(t) {
    jt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let r, s = 0;
    for (const o of t) s === i.length ? i.push(r = new G(this.O(it()), this.O(it()), this, this.options)) : r = i[s], r._$AI(o), s++;
    s < i.length && (this._$AR(r && r._$AB.nextSibling, s), i.length = s);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); t !== this._$AB; ) {
      const r = Yt(t).nextSibling;
      Yt(t).remove(), t = r;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class bt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, r, s, o) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = t, this.name = i, this._$AM = s, this.options = o, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = d;
  }
  _$AI(t, i = this, r, s) {
    const o = this.strings;
    let n = !1;
    if (o === void 0) t = B(this, t, i, 0), n = !st(t) || t !== this._$AH && t !== q, n && (this._$AH = t);
    else {
      const c = t;
      let l, p;
      for (t = o[0], l = 0; l < o.length - 1; l++) p = B(this, c[r + l], i, l), p === q && (p = this._$AH[l]), n ||= !st(p) || p !== this._$AH[l], p === d ? t = d : t !== d && (t += (p ?? "") + o[l + 1]), this._$AH[l] = p;
    }
    n && !s && this.j(t);
  }
  j(t) {
    t === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ge extends bt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === d ? void 0 : t;
  }
}
class Ye extends bt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== d);
  }
}
class Je extends bt {
  constructor(t, i, r, s, o) {
    super(t, i, r, s, o), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = B(this, t, i, 0) ?? d) === q) return;
    const r = this._$AH, s = t === d && r !== d || t.capture !== r.capture || t.once !== r.once || t.passive !== r.passive, o = t !== d && (r === d || s);
    s && this.element.removeEventListener(this.name, this, r), o && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Qe {
  constructor(t, i, r) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    B(this, t);
  }
}
const Xe = { I: G }, ti = Tt.litHtmlPolyfillSupport;
ti?.(rt, G), (Tt.litHtmlVersions ??= []).push("3.3.3");
const ei = (e, t, i) => {
  const r = i?.renderBefore ?? t;
  let s = r._$litPart$;
  if (s === void 0) {
    const o = i?.renderBefore ?? null;
    r._$litPart$ = s = new G(t.insertBefore(it(), o), o, void 0, i ?? {});
  }
  return s._$AI(e), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const qt = globalThis;
let $ = class extends V {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = ei(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return q;
  }
};
$._$litElement$ = !0, $.finalized = !0, qt.litElementHydrateSupport?.({ LitElement: $ });
const ii = qt.litElementPolyfillSupport;
ii?.({ LitElement: $ });
(qt.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const x = (e) => (t, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const si = { attribute: !0, type: String, converter: mt, reflect: !1, hasChanged: Dt }, ri = (e = si, t, i) => {
  const { kind: r, metadata: s } = i;
  let o = globalThis.litPropertyMetadata.get(s);
  if (o === void 0 && globalThis.litPropertyMetadata.set(s, o = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), o.set(i.name, e), r === "accessor") {
    const { name: n } = i;
    return { set(c) {
      const l = t.get.call(this);
      t.set.call(this, c), this.requestUpdate(n, l, e, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(n, void 0, e, c), c;
    } };
  }
  if (r === "setter") {
    const { name: n } = i;
    return function(c) {
      const l = this[n];
      t.call(this, c), this.requestUpdate(n, l, e, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + r);
};
function u(e) {
  return (t, i) => typeof i == "object" ? ri(e, t, i) : ((r, s, o) => {
    const n = s.hasOwnProperty(o);
    return s.constructor.createProperty(o, r), n ? Object.getOwnPropertyDescriptor(s, o) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function g(e) {
  return u({ ...e, state: !0, attribute: !1 });
}
function ge(e, t) {
  let i = e.price;
  for (const [r, s] of e.price_ranges)
    t >= r && (i = s);
  return i === null ? null : i * t;
}
function O(e) {
  return e.swap ?? { product: e.product, quantity: e.quantity };
}
function oi(e, t) {
  return e.map((i) => {
    const r = t.get(i.product_id);
    if (!r)
      return i;
    const { selected: s, quantity: o } = r;
    return i.swap ? { ...i, selected: s, swap: { ...i.swap, quantity: o } } : { ...i, selected: s, quantity: o };
  });
}
function $e(e, t) {
  const i = O(e).quantity + t;
  return !e.selected || i <= 0 ? { selected: t > 0 } : { quantity: i };
}
function _e(e) {
  return e.filter((t) => t.selected);
}
function be(e) {
  return _e(e).filter((t) => !t.out_of_stock);
}
function ni(e) {
  return be(e).reduce((t, i) => {
    const { product: r, quantity: s } = O(i);
    return t + (ge(r, s) ?? 0);
  }, 0);
}
function ai(e, t) {
  const i = new Set(t.map((s) => s.id)), r = t.map((s) => ({
    aisle: s,
    items: e.filter((o) => o.aisle_id === s.id)
  }));
  return r.push({
    aisle: null,
    items: e.filter((s) => s.aisle_id === null || !i.has(s.aisle_id))
  }), r.filter((s) => s.items.length > 0);
}
function Ht(e, t) {
  return t.vegetarian ? e.not_vegetarian ?? t.found[e.id] ?? null : null;
}
function ot(e, t, i) {
  const r = e.filter((s) => Ht(s, t) === null);
  return { shown: i ? e : r, count: e.length - r.length };
}
function li(e) {
  return e.filter((t) => O(t).product.promotion !== null);
}
function ci(e) {
  return e.filter((t) => t.equivalent?.product.promotion != null);
}
function vt(e) {
  return e.cart?.slots.find((t) => t.id === e.cart?.selected_slot_id);
}
function ye(e) {
  return e.cart?.slot_chosen ? vt(e) : void 0;
}
function di(e, t) {
  const i = /* @__PURE__ */ new Map();
  for (const r of [...e].sort((s, o) => Date.parse(s.start) - Date.parse(o.start))) {
    const s = t.dayKey(r.start);
    i.set(s, [...i.get(s) ?? [], r]);
  }
  return [...i].map(([r, s]) => ({ key: r, slots: s }));
}
const Rt = {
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
}, hi = {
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
}, ui = { en: Rt, fr: hi };
function se(e) {
  const t = ui[e.split("-")[0].toLowerCase()] ?? Rt;
  return (i, r = {}) => t[i].replace(/\{(\w+)\}/g, (s, o) => String(r[o] ?? s));
}
function et(e, t, i, r, s = {}) {
  const o = new Intl.PluralRules(t).select(r) === "one" ? "one" : "other";
  return e(`${i}_${o}`, { ...s, count: r });
}
function Ct(e, t) {
  const i = `error_${t?.code}`;
  return e(i in Rt ? i : "error_other");
}
function b(e, t = 24) {
  return a`<svg width=${t} height=${t} viewBox="0 0 24 24" aria-hidden="true">
    ${Ze`<path d=${e}></path>`}
  </svg>`;
}
function P(e, t = "") {
  return a`<div class="photo ${t}">
    ${e ? a`<img src=${e} alt="" loading="lazy" decoding="async" />` : d}
  </div>`;
}
function pi(e, t) {
  return a`${e.promotion !== null && e.old_price !== null ? a`<s>${t.money(e.old_price)}</s> ` : d}${t.money(e.price)}`;
}
function H(e, t) {
  return a`<div class="muted">
    ${e.unit_quantity ? `${e.unit_quantity} · ` : d}<span class="price"
      >${pi(e, t)}</span
    >
  </div>`;
}
function z(e, t) {
  const i = e.promotion === null ? null : t.promotion(e);
  return i === null ? d : a`<span class="chip">${i}</span>`;
}
function xe(e, t) {
  return e.new ? a`<span class="chip">${t("new_product")}</span>` : d;
}
function R(e, t) {
  return e.available === !1 ? a`<span class="chip missing">${t("out_of_stock")}</span>` : d;
}
function U(e, { localize: t, state: i }) {
  const r = Ht(e, i);
  return r === null ? d : a`<span class="chip missing">${t(`kind_${r}`)}</span>`;
}
function yt(e, t, { format: i, localize: r }, s) {
  return e === 0 ? d : a`<div class="card row hidden-line">
        <div class="grow">
          <div>${et(r, i.language, t ? "revealed" : "hidden", e)}</div>
          <div class="muted">${r("vegetarian")}</div>
        </div>
        <button class="button soft" aria-pressed=${t ? "true" : "false"} @click=${s}>
          ${r(t ? "hide" : "show")}
        </button>
      </div>`;
}
var mi = Object.defineProperty, fi = Object.getOwnPropertyDescriptor, Ut = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? fi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && mi(t, i, s), s;
};
let nt = class extends $ {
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
            <button aria-label=${this.closeLabel} @click=${this.close}>${b(ce)}</button>
          </header>
          <div class="content"><slot></slot></div>
          <footer><slot name="actions"></slot></footer>
        </div>
      </div>
    `;
  }
};
nt.styles = y`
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
Ut([
  u({ type: String })
], nt.prototype, "heading", 2);
Ut([
  u({ type: String })
], nt.prototype, "closeLabel", 2);
nt = Ut([
  x("ph-dialog")
], nt);
const A = y`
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
`, we = y`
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
var vi = Object.defineProperty, gi = Object.getOwnPropertyDescriptor, Nt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? gi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && vi(t, i, s), s;
};
let at = class extends $ {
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
    ` : d;
  }
  renderProduct(e, t, i = "") {
    const { format: r, localize: s } = this.ctx, o = [e.unit_quantity, r.unitPrice(e)].filter(Boolean);
    return a`
      <div class="row">
        ${P(e.image_url, "large")}
        <div class="grow">
          <div class="name two">${t > 1 ? `${t} × ` : ""}${e.name}</div>
          <div class="muted">${o.join(" · ")}</div>
          ${z(e, r)}
        </div>
        <div class="sum">
          <div class="name">${r.money(ge(e, t))}</div>
          ${i ? a`<div class="muted">${i}</div>` : d}
          ${e.promotion !== null && e.old_price !== null ? a`<div class="muted">
                ${s("usually", { amount: r.money(e.old_price) })}
              </div>` : d}
        </div>
      </div>
    `;
  }
  async choose(e) {
    const { api: t, close: i, run: r } = this.ctx, s = this.item.equivalent.product.id;
    await r("equivalent", () => t.choose(this.item.product_id, s, e)) && i();
  }
};
at.styles = [
  A,
  y`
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
Nt([
  u({ attribute: !1 })
], at.prototype, "ctx", 2);
Nt([
  u({ attribute: !1 })
], at.prototype, "item", 2);
at = Nt([
  x("ph-equivalent-dialog")
], at);
function $i(e) {
  const t = e.split("**");
  return t.length % 2 === 0 && (t.push(`**${t.pop()}`), t.splice(-2, 2, t.slice(-2).join(""))), t.map((i, r) => ({ text: i, bold: r % 2 === 1 })).filter((i) => i.text !== "");
}
function _i(e) {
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
    image_url: e.image_url
  };
}
var bi = Object.defineProperty, yi = Object.getOwnPropertyDescriptor, It = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? yi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && bi(t, i, s), s;
};
let lt = class extends $ {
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
        <button
          class="open"
          aria-label=${i("open_sheet", { name: s.name })}
          @click=${() => this.ctx.open({ kind: "product", product: s })}
        >
          ${P(s.image_url, "large")}
          <div class="grow">
            <div class="name two">${s.name}</div>
            ${H(s, t)} ${z(s, t)}
            ${xe(s, i)} ${R(s, i)}
            ${U(s, this.ctx)}
          </div>
        </button>
        <button
          class="round star ${o ? "on" : ""}"
          aria-pressed=${o ? "true" : "false"}
          aria-label="${i(o ? "remove_from_list" : "add_to_list")} : ${s.name}"
          ?disabled=${e.has(s.id)}
          @click=${() => this.toggle(o)}
        >
          ${b(de, 20)}
        </button>
        <button
          class="round"
          aria-label="${i("add_to_cart")} : ${s.name}"
          ?disabled=${e.has(s.id) || s.available === !1}
          @click=${this.addToCart}
        >
          ${b(zt, 22)}
        </button>
      </div>
    `;
  }
  async toggle(e) {
    const { api: t, localize: i, notify: r, run: s } = this.ctx, { id: o, name: n } = this.product;
    await s(o, () => e ? t.remove(o) : t.add(o)) && !e && r(i("added_to_list", { name: n }));
  }
};
lt.styles = [
  A,
  y`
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
It([
  u({ attribute: !1 })
], lt.prototype, "ctx", 2);
It([
  u({ attribute: !1 })
], lt.prototype, "product", 2);
lt = It([
  x("ph-product-row")
], lt);
var xi = Object.defineProperty, wi = Object.getOwnPropertyDescriptor, ht = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? wi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && xi(t, i, s), s;
};
function re(e) {
  return $i(e).map((t) => t.bold ? a`<b>${t.text}</b>` : t.text);
}
let N = class extends $ {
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
              ${t.highlights.map((i) => a`<li>${re(i)}</li>`)}
            </ul>` : d}
      ${this.renderAllergens(t)} ${this.renderFolds(t)} ${this.renderAlternatives(t)}
    `;
  }
  renderAllergens({ contains: e, may_contain: t }) {
    const { localize: i } = this.ctx;
    return !e.length && !t.length ? d : a`
      <div class="section">${i("allergens")}</div>
      ${e.length ? a`<div class="text">${i("contains", { list: e.join(", ") })}</div>` : d}
      ${t.length ? a`<div class="text muted">
              ${i("may_contain", { list: t.join(", ") })}
            </div>` : d}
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
    ` : d;
  }
  renderFold(e) {
    const t = this.unfolded.has(e.title);
    return a`
      <button
        class="fold"
        aria-expanded=${t ? "true" : "false"}
        @click=${() => this.toggle(e.title)}
      >
        <span class="grow">${e.title}</span>${b(Se, 22)}
      </button>
      ${t ? a`<div class="folded">
              ${e.paragraphs.map((i) => a`<div class="text">${re(i)}</div>`)}
              ${e.rows.length ? a`<table>
                      ${e.rows.map(
      (i) => a`<tr class=${i.part ? "part" : ""}>
                            <td>${i.name}</td>
                            <td>${i.value}</td>
                          </tr>`
    )}
                    </table>` : d}
            </div>` : d}
    `;
  }
  renderAlternatives(e) {
    const { ctx: t } = this, i = e.alternatives.filter((r) => Ht(r, t.state) === null);
    return i.length ? a`
      <div class="section">${t.localize("alternatives")}</div>
      <div class="card">
        ${i.map((r) => a`<ph-product-row .ctx=${t} .product=${r}></ph-product-row>`)}
      </div>
    ` : d;
  }
  toggle(e) {
    const t = new Set(this.unfolded);
    t.delete(e) || t.add(e), this.unfolded = t;
  }
};
N.styles = [
  A,
  y`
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
ht([
  u({ attribute: !1 })
], N.prototype, "ctx", 2);
ht([
  u({ attribute: !1 })
], N.prototype, "productId", 2);
ht([
  g()
], N.prototype, "sheet", 2);
ht([
  g()
], N.prototype, "unfolded", 2);
N = ht([
  x("ph-product-sheet")
], N);
var Ai = Object.defineProperty, Pi = Object.getOwnPropertyDescriptor, xt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Pi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Ai(t, i, s), s;
};
let F = class extends $ {
  constructor() {
    super(...arguments), this.renaming = !1, this.toggleRename = async () => {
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
      return d;
    const r = Math.max(0, e.daysSince(i));
    return a`<div class="muted last">
      ${r === 0 ? t("last_purchase_today") : et(t, e.language, "last_purchase", r, {
      date: e.shortDate(i)
    })}
    </div>`;
  }
  render() {
    const { format: e, localize: t } = this.ctx, { product: i } = O(this.item);
    return a`
      <ph-dialog .heading=${this.item.name} .closeLabel=${t("close")}>
        <div class="row">
          ${P(i.image_url, "large")}
          <div class="grow">
            <div class="name two">${i.name}</div>
            ${H(i, e)}
            <div class="muted">${e.unitPrice(i)}</div>
            ${z(i, e)} ${R(i, t)}
            ${U(i, this.ctx)}
          </div>
          <button
            class="round"
            aria-label=${t("rename")}
            aria-expanded=${this.renaming ? "true" : "false"}
            @click=${this.toggleRename}
          >
            ${b(Le, 22)}
          </button>
        </div>
        ${this.renaming ? a`<form id="form" @submit=${this.save}>
              <label for="name">${t("item_name")}</label>
              <input id="name" maxlength="100" autocomplete="off" .value=${this.item.name} />
            </form>` : d}
        ${this.renderLastPurchase()}
        ${this.item.swap ? a`<div class="muted">
                ${t("instead_of", { name: this.item.product.name })}
              </div>
              <button class="button soft back" @click=${this.undo}>${t("take_back")}</button>` : d}
        <ph-product-sheet .ctx=${this.ctx} .productId=${i.id}></ph-product-sheet>
        <div class="section">${t("substitutes")}</div>
        ${this.item.substitutes.map(
      (r, s) => this.renderSubstitute(r, s + 1)
    )}
        <button class="button soft back" @click=${this.addSubstitute}>
          ${b(zt, 20)}${t("substitute_add")}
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
        ${P(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${H(e, s)} ${R(e, o)}
          ${U(e, this.ctx)}
        </div>
        <button
          class="round star"
          aria-label="${o("substitute_remove")} : ${e.name}"
          ?disabled=${r.has("substitute")}
          @click=${() => n("substitute", () => i.removeSubstitute(this.item.product_id, e.id))}
        >
          ${b(ce, 20)}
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
F.styles = [
  A,
  y`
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
xt([
  u({ attribute: !1 })
], F.prototype, "ctx", 2);
xt([
  u({ attribute: !1 })
], F.prototype, "item", 2);
xt([
  g()
], F.prototype, "renaming", 2);
F = xt([
  x("ph-item-dialog")
], F);
var ki = Object.defineProperty, Si = Object.getOwnPropertyDescriptor, Vt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Si(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && ki(t, i, s), s;
};
let ct = class extends $ {
  constructor() {
    super(...arguments), this.addToCart = async () => {
      const { api: e, localize: t, notify: i, run: r } = this.ctx, { id: s, name: o } = this.product;
      await r(s, () => e.changeCart(s, 1)) && i(t("added_to_cart", { name: o }));
    };
  }
  /** An alternative opened from the sheet starts at its top. */
  updated(e) {
    e.get("product") && this.renderRoot.querySelector("ph-dialog")?.shadowRoot?.querySelector(".content")?.scrollTo(0, 0);
  }
  render() {
    const { busy: e, format: t, localize: i, state: r } = this.ctx, s = this.product, o = r.items.some((n) => n.product_id === s.id);
    return a`
      <ph-dialog .heading=${i("sheet")} .closeLabel=${i("close")}>
        <div class="row">
          ${P(s.image_url, "large")}
          <div class="grow">
            <div class="name two">${s.name}</div>
            ${H(s, t)}
            <div class="muted">${t.unitPrice(s)}</div>
            ${z(s, t)} ${xe(s, i)}
            ${R(s, i)} ${U(s, this.ctx)}
          </div>
        </div>
        <ph-product-sheet .ctx=${this.ctx} .productId=${s.id}></ph-product-sheet>
        <div slot="actions" class="actions">
          <button
            class="button soft"
            aria-pressed=${o ? "true" : "false"}
            ?disabled=${e.has(s.id)}
            @click=${() => this.toggle(o)}
          >
            ${b(o ? de : ze, 20)}${i(o ? "kept" : "keep")}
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
    `;
  }
  async toggle(e) {
    const { api: t, localize: i, notify: r, run: s } = this.ctx, { id: o, name: n } = this.product;
    await s(o, () => e ? t.remove(o) : t.add(o)) && !e && r(i("added_to_list", { name: n }));
  }
};
ct.styles = [
  A,
  y`
      .row {
        min-height: 84px;
        padding: 8px 0;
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
Vt([
  u({ attribute: !1 })
], ct.prototype, "ctx", 2);
Vt([
  u({ attribute: !1 })
], ct.prototype, "product", 2);
ct = Vt([
  x("ph-product-dialog")
], ct);
var Ci = Object.defineProperty, Li = Object.getOwnPropertyDescriptor, Bt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Li(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Ci(t, i, s), s;
};
let dt = class extends $ {
  render() {
    const { format: e, localize: t, state: i } = this.ctx, r = ye(i), s = vt(i), o = di(i.cart?.slots ?? [], e), n = o.find((c) => c.key === this.day) ?? o.find((c) => c.slots.some((l) => l.id === s?.id)) ?? o[0];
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
dt.styles = [
  A,
  y`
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
Bt([
  u({ attribute: !1 })
], dt.prototype, "ctx", 2);
Bt([
  g()
], dt.prototype, "day", 2);
dt = Bt([
  x("ph-slot-dialog")
], dt);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Oi = { CHILD: 2 }, zi = (e) => (...t) => ({ _$litDirective$: e, values: t });
let Ei = class {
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
const { I: Mi } = Xe, oe = (e) => e, ne = () => document.createComment(""), X = (e, t, i) => {
  const r = e._$AA.parentNode, s = t === void 0 ? e._$AB : t._$AA;
  if (i === void 0) {
    const o = r.insertBefore(ne(), s), n = r.insertBefore(ne(), s);
    i = new Mi(o, n, e, e.options);
  } else {
    const o = i._$AB.nextSibling, n = i._$AM, c = n !== e;
    if (c) {
      let l;
      i._$AQ?.(e), i._$AM = e, i._$AP !== void 0 && (l = e._$AU) !== n._$AU && i._$AP(l);
    }
    if (o !== s || c) {
      let l = i._$AA;
      for (; l !== o; ) {
        const p = oe(l).nextSibling;
        oe(r).insertBefore(l, s), l = p;
      }
    }
  }
  return i;
}, D = (e, t, i = e) => (e._$AI(t, i), e), Di = {}, Ti = (e, t = Di) => e._$AH = t, ji = (e) => e._$AH, Lt = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ae = (e, t, i) => {
  const r = /* @__PURE__ */ new Map();
  for (let s = t; s <= i; s++) r.set(e[s], s);
  return r;
}, Y = zi(class extends Ei {
  constructor(e) {
    if (super(e), e.type !== Oi.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e, t, i) {
    let r;
    i === void 0 ? i = t : t !== void 0 && (r = t);
    const s = [], o = [];
    let n = 0;
    for (const c of e) s[n] = r ? r(c, n) : n, o[n] = i(c, n), n++;
    return { values: o, keys: s };
  }
  render(e, t, i) {
    return this.dt(e, t, i).values;
  }
  update(e, [t, i, r]) {
    const s = ji(e), { values: o, keys: n } = this.dt(t, i, r);
    if (!Array.isArray(s)) return this.ut = n, o;
    const c = this.ut ??= [], l = [];
    let p, v, h = 0, f = s.length - 1, m = 0, _ = o.length - 1;
    for (; h <= f && m <= _; ) if (s[h] === null) h++;
    else if (s[f] === null) f--;
    else if (c[h] === n[m]) l[m] = D(s[h], o[m]), h++, m++;
    else if (c[f] === n[_]) l[_] = D(s[f], o[_]), f--, _--;
    else if (c[h] === n[_]) l[_] = D(s[h], o[_]), X(e, l[_ + 1], s[h]), h++, _--;
    else if (c[f] === n[m]) l[m] = D(s[f], o[m]), X(e, s[h], s[f]), f--, m++;
    else if (p === void 0 && (p = ae(n, m, _), v = ae(c, h, f)), p.has(c[h])) if (p.has(c[f])) {
      const S = v.get(n[m]), kt = S !== void 0 ? s[S] : null;
      if (kt === null) {
        const Ft = X(e, s[h]);
        D(Ft, o[m]), l[m] = Ft;
      } else l[m] = D(kt, o[m]), X(e, s[h], kt), s[S] = null;
      m++;
    } else Lt(s[f]), f--;
    else Lt(s[h]), h++;
    for (; m <= _; ) {
      const S = X(e, l[_ + 1]);
      D(S, o[m]), l[m++] = S;
    }
    for (; h <= f; ) {
      const S = s[h++];
      S !== null && Lt(S);
    }
    return this.ut = n, Ti(e, l), q;
  }
});
var qi = Object.defineProperty, Hi = Object.getOwnPropertyDescriptor, I = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Hi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && qi(t, i, s), s;
};
let C = class extends $ {
  constructor() {
    super(...arguments), this.take = !1, this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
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
            ${b(Ot, 20)}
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
      ...this.item.substitutes.map((c) => c.id)
    ]), s = (i ?? []).filter((c) => !r.has(c.id)), { shown: o, count: n } = ot(s, this.ctx.state, this.showAll);
    return s.length === 0 ? a`<div class="empty">
        ${t(this.found ? "search_nothing" : "substitute_none")}
      </div>` : a`
      ${this.found || !o.length ? d : a`<div class="section">${t("same_family")}</div>`}
      ${Y(
      o,
      (c) => c.id,
      (c) => this.renderProduct(c)
    )}
      ${yt(n, this.showAll, this.ctx, this.toggle)}
    `;
  }
  renderProduct(e) {
    const { busy: t, format: i, localize: r } = this.ctx;
    return a`
      <div class="row">
        ${P(e.image_url)}
        <div class="grow">
          <div class="name two">${e.name}</div>
          ${H(e, i)} ${z(e, i)}
          ${R(e, r)} ${U(e, this.ctx)}
        </div>
        <button
          class="round"
          aria-label="${r("substitute_add")} : ${e.name}"
          ?disabled=${t.has("substitute") || this.take && e.available === !1}
          @click=${() => this.choose(e)}
        >
          ${b(zt, 22)}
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
C.styles = [
  A,
  we,
  y`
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
I([
  u({ attribute: !1 })
], C.prototype, "ctx", 2);
I([
  u({ attribute: !1 })
], C.prototype, "item", 2);
I([
  u({ type: Boolean })
], C.prototype, "take", 2);
I([
  g()
], C.prototype, "family", 2);
I([
  g()
], C.prototype, "found", 2);
I([
  g()
], C.prototype, "showAll", 2);
C = I([
  x("ph-substitute-dialog")
], C);
class Ri {
  constructor(t) {
    this.hass = t, this.refresh = () => this.send("refresh"), this.setVegetarian = (i) => this.send("vegetarian", { vegetarian: i }), this.readCart = () => this.send("cart"), this.fillCart = () => this.send("cart/fill"), this.promotions = () => this.send("promotions"), this.newProducts = () => this.send("new"), this.search = (i) => this.send("search", { term: i }), this.sheet = (i) => this.send("product", { product_id: i }), this.add = (i) => this.send("list/add", { product_id: i }), this.remove = (i) => this.send("list/remove", { product_id: i }), this.update = (i, r) => this.send("list/update", { product_id: i, ...r }), this.choose = (i, r, s) => this.send("equivalent/choose", { product_id: i, equivalent_id: r, choice: s }), this.undo = (i) => this.send("equivalent/undo", { product_id: i }), this.candidates = (i) => this.send("substitute/candidates", { product_id: i }), this.addSubstitute = (i, r) => this.send("substitute/add", { product_id: i, other_id: r }), this.removeSubstitute = (i, r) => this.send("substitute/remove", { product_id: i, other_id: r }), this.takeSubstitute = (i, r) => this.send("substitute/take", { product_id: i, other_id: r }), this.changeCart = (i, r) => this.send("cart/change", { product_id: i, change: r }), this.chooseSlot = (i) => this.send("slot", { slot_id: i });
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
class le {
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
var Ui = Object.defineProperty, Ni = Object.getOwnPropertyDescriptor, J = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Ni(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Ui(t, i, s), s;
};
const Ii = 99;
let E = class extends $ {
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
        ?disabled=${this.disabled || this.value >= Ii}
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
E.styles = y`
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
J([
  u({ type: Number })
], E.prototype, "value", 2);
J([
  u({ type: Number })
], E.prototype, "min", 2);
J([
  u({ type: Boolean })
], E.prototype, "disabled", 2);
J([
  u({ type: String })
], E.prototype, "lessLabel", 2);
J([
  u({ type: String })
], E.prototype, "moreLabel", 2);
E = J([
  x("ph-stepper")
], E);
var Vi = Object.defineProperty, Bi = Object.getOwnPropertyDescriptor, Ae = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Bi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Vi(t, i, s), s;
};
let gt = class extends $ {
  render() {
    const { localize: e, state: t } = this.ctx;
    return t.cart ? t.cart.articles.length === 0 ? a`<div class="empty">${e("empty_cart")}</div>` : a`
      <div class="section">${e("cart")} · ${t.cart.total_count ?? ""}</div>
      <div class="card">
        ${Y(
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
          @click=${() => r({ kind: "product", product: _i(e) })}
        >
          ${P(e.image_url)}
          <div class="grow">
            <div class="name two">${e.name}</div>
            <div class="muted one-line">
              ${[e.unit_quantity, t.money(e.price)].filter(Boolean).join(" · ")}
            </div>
            ${e.promotion ? a`<span class="chip">${e.promotion}</span>` : d}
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
        @step=${(o) => s(e.id, () => t.changeCart(e.id, o.detail))}
      ></ph-stepper>
    `;
  }
};
gt.styles = [
  A,
  y`
      .times {
        padding: 0 10px;
      }
    `
];
Ae([
  u({ attribute: !1 })
], gt.prototype, "ctx", 2);
gt = Ae([
  x("ph-cart-view")
], gt);
var Fi = Object.defineProperty, Zi = Object.getOwnPropertyDescriptor, Pe = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Zi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Fi(t, i, s), s;
};
let $t = class extends $ {
  render() {
    const { state: e, localize: t } = this.ctx;
    return e.items.length === 0 ? a`<div class="empty">${t("empty_list")}</div>` : ai(e.items, e.aisles).map(
      (i) => a`
        <div class="section">${i.aisle?.name ?? t("other_aisle")}</div>
        <div class="card">
          ${Y(
        i.items,
        (r) => r.product_id,
        (r) => this.renderItem(r)
      )}
        </div>
      `
    );
  }
  renderItem(e) {
    const { change: t, format: i, localize: r, open: s } = this.ctx, { product: o, quantity: n } = O(e);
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
          <button class="open" @click=${() => s({ kind: "item", id: e.product_id })}>
            ${P(o.image_url)}
            <div class="grow">
              <div class="name">${e.name}</div>
              ${H(o, i)} ${z(o, i)}
              ${e.out_of_stock ? R(o, r) : this.renderSwap(e)}
              ${U(o, this.ctx)}
            </div>
          </button>
          ${e.selected ? a`<ph-stepper
                .value=${n}
                .lessLabel=${r("less", { name: e.name })}
                .moreLabel=${r("plus", { name: e.name })}
                @step=${(c) => t(e, $e(e, c.detail))}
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
    const { api: i, busy: r, format: s, localize: o, open: n, run: c } = this.ctx, { product: l, quantity: p, chosen: v } = t, h = e.product_id, f = `${p > 1 ? `${p} × ` : ""}${s.money(l.price)}`;
    return a`
      <div class="equivalent">
        ${P(l.image_url, "small")}
        <div class="grow">
          <div class="name">${l.name}</div>
          <div class="muted one-line">
            ${[v ? l.unit_quantity : o("closest"), f].filter(Boolean).join(" · ")}
          </div>
        </div>
        <button
          class="button soft"
          ?disabled=${r.has(h)}
          @click=${() => v ? c(h, () => i.takeSubstitute(h, l.id)) : n({ kind: "substitute", id: h, take: !0 })}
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
        ${P(s.image_url, "small")}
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
$t.styles = [
  A,
  y`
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
Pe([
  u({ attribute: !1 })
], $t.prototype, "ctx", 2);
$t = Pe([
  x("ph-list-view")
], $t);
var Ki = Object.defineProperty, Wi = Object.getOwnPropertyDescriptor, wt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Wi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Ki(t, i, s), s;
};
let Z = class extends $ {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    };
  }
  willUpdate(e) {
    const { refreshed_at: t, vegetarian: i } = this.ctx.state, r = `${t} ${i}`;
    e.has("ctx") && this.reading !== r && (this.reading = r, this.load());
  }
  async load() {
    await this.ctx.run(`new ${this.reading}`, async () => {
      this.products = await this.ctx.api.newProducts();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, { sections: i = [], promotions: r = [] } = this.products ?? {};
    if (i.length + r.length === 0)
      return a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "new_none")}
      </div>`;
    const s = ot(i, t, this.showAll), o = ot(r, t, this.showAll);
    return a`
      ${this.renderProducts(e("new_in_sections"), s.shown)}
      ${this.renderProducts(e("new_on_promotion"), o.shown)}
      ${yt(s.count + o.count, this.showAll, this.ctx, this.toggle)}
    `;
  }
  renderProducts(e, t) {
    return t.length ? a`<div class="section">${e} · ${t.length}</div>
          <div class="card">
            ${Y(
      t,
      (i) => i.id,
      (i) => a`<ph-product-row .ctx=${this.ctx} .product=${i}></ph-product-row>`
    )}
          </div>` : d;
  }
};
Z.styles = A;
wt([
  u({ attribute: !1 })
], Z.prototype, "ctx", 2);
wt([
  g()
], Z.prototype, "products", 2);
wt([
  g()
], Z.prototype, "showAll", 2);
Z = wt([
  x("ph-new-view")
], Z);
var Gi = Object.defineProperty, Yi = Object.getOwnPropertyDescriptor, At = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Yi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Gi(t, i, s), s;
};
let K = class extends $ {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    };
  }
  willUpdate(e) {
    const { refreshed_at: t, vegetarian: i } = this.ctx.state, r = `${t} ${i}`;
    e.has("ctx") && this.reading !== r && (this.reading = r, this.load());
  }
  async load() {
    await this.ctx.run(`promotions ${this.reading}`, async () => {
      this.products = await this.ctx.api.promotions();
    });
  }
  render() {
    const { localize: e, state: t } = this.ctx, i = li(t.items), r = ci(t.items), s = /* @__PURE__ */ new Set([
      ...i.map((l) => O(l).product.id),
      ...r.map((l) => l.equivalent?.product.id)
    ]), o = (this.products ?? []).filter((l) => !s.has(l.id)), { shown: n, count: c } = ot(o, t, this.showAll);
    return o.length + i.length + r.length === 0 ? a`<div class="empty">
        ${e(t.refreshing || !this.products ? "loading" : "promo_none")}
      </div>` : a`
      ${i.length ? a`<div class="section">${e("promo_in_list")} · ${i.length}</div>
            <div class="card">${i.map((l) => this.renderMine(l))}</div>` : d}
      ${r.length ? a`<div class="section">${e("promo_cheaper")} · ${r.length}</div>
            <div class="card">${r.map((l) => this.renderCheaper(l))}</div>` : d}
      ${n.length ? a`<div class="section">${e("promo_all")} · ${n.length}</div>
            <div class="card">
              ${Y(
      n,
      (l) => l.id,
      (l) => a`<ph-product-row .ctx=${this.ctx} .product=${l}></ph-product-row>`
    )}
            </div>` : d}
      ${yt(c, this.showAll, this.ctx, this.toggle)}
    `;
  }
  renderMine(e) {
    const { change: t, format: i, localize: r } = this.ctx, { product: s, quantity: o } = O(e), n = e.selected ? o : 0;
    return a`
      <div class="row">
        ${P(s.image_url)}
        <div class="grow">
          <div class="name">${e.name}</div>
          ${H(s, i)} ${z(s, i)}
          ${R(s, r)} ${U(s, this.ctx)}
        </div>
        <ph-stepper
          .value=${n}
          .min=${0}
          .lessLabel=${r("less", { name: e.name })}
          .moreLabel=${r("plus", { name: e.name })}
          @step=${(c) => t(e, $e(e, c.detail))}
        ></ph-stepper>
      </div>
    `;
  }
  renderCheaper(e) {
    const { format: t, localize: i, open: r } = this.ctx, s = e.equivalent, { product: o, saving: n, percent: c } = s;
    return a`
      <div class="row">
        ${P(o.image_url)}
        <div class="grow">
          <div class="name">${o.name}</div>
          <div class="muted one-line">${i("instead_of", { name: e.name })}</div>
          ${z(o, t)}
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
K.styles = A;
At([
  u({ attribute: !1 })
], K.prototype, "ctx", 2);
At([
  g()
], K.prototype, "products", 2);
At([
  g()
], K.prototype, "showAll", 2);
K = At([
  x("ph-promotions-view")
], K);
var Ji = Object.defineProperty, Qi = Object.getOwnPropertyDescriptor, Pt = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? Qi(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Ji(t, i, s), s;
};
let W = class extends $ {
  constructor() {
    super(...arguments), this.showAll = !1, this.toggle = () => {
      this.showAll = !this.showAll;
    }, this.submit = (e) => {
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
          ${b(ke)}
        </button>
        <div class="field">
          ${b(Ot, 20)}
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
    const { shown: i, count: r } = ot(this.products, this.ctx.state, this.showAll);
    return a`
      ${i.length ? a`<div class="card">
            ${Y(
      i,
      (s) => s.id,
      (s) => a`<ph-product-row .ctx=${this.ctx} .product=${s}></ph-product-row>`
    )}
          </div>` : d}
      ${yt(r, this.showAll, this.ctx, this.toggle)}
    `;
  }
};
W.styles = [
  A,
  we,
  y`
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
Pt([
  u({ attribute: !1 })
], W.prototype, "ctx", 2);
Pt([
  g()
], W.prototype, "products", 2);
Pt([
  g()
], W.prototype, "showAll", 2);
W = Pt([
  x("ph-search-view")
], W);
var Xi = Object.defineProperty, ts = Object.getOwnPropertyDescriptor, k = (e, t, i, r) => {
  for (var s = r > 1 ? void 0 : r ? ts(t, i) : t, o = e.length - 1, n; o >= 0; o--)
    (n = e[o]) && (s = (r ? n(t, i, s) : n(s)) || s);
  return r && s && Xi(t, i, s), s;
};
const es = ["my_list", "promotions", "new_products", "cart"], ut = "picnicHaOverlay", is = 5e3;
let w = class extends $ {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "my_list", this.searching = !1, this.menu = !1, this.busy = /* @__PURE__ */ new Set(), this.asked = /* @__PURE__ */ new Map(), this.api = new Ri(() => this.hass), this.localize = se("en"), this.format = new le("en", "UTC"), this.restart = () => {
      this.stop(), this.start();
    }, this.run = async (e, t) => {
      if (this.busy.has(e))
        return !1;
      this.busy = /* @__PURE__ */ new Set([...this.busy, e]);
      try {
        return await t(), !0;
      } catch (i) {
        return this.notify(Ct(this.localize, i)), !1;
      } finally {
        this.busy = new Set([...this.busy].filter((i) => i !== e));
      }
    }, this.change = async (e, t) => {
      const i = e.product_id, r = { selected: e.selected, quantity: O(e).quantity, ...t };
      this.asked = new Map(this.asked).set(i, r);
      try {
        await this.api.update(i, t);
      } catch (s) {
        this.notify(Ct(this.localize, s));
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
      this.searching && this.dialog === void 0 ? history.pushState({ ...history.state, [ut]: !0 }, "") : this.borrowStep(), this.dialog = e;
    }, this.openSearch = () => {
      this.borrowStep(), this.searching = !0;
    }, this.close = () => {
      if (this.searching && this.dialog !== void 0) {
        history.back();
        return;
      }
      const e = this.dialog !== void 0 || this.searching;
      this.clearOverlay(), e && history.state?.[ut] === !0 && history.back();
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
        et(this.localize, this.format.language, "fill_added", e.added.length)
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
        this.hear === e && (this.error = t, this.retry = setTimeout(this.restart, is));
      }
    );
  }
  stop() {
    clearTimeout(this.retry), this.hear = void 0, this.unsubscribe?.then((e) => e()).catch(() => {
    }), this.unsubscribe = void 0;
  }
  willUpdate(e) {
    const t = this.hass.locale?.language ?? this.hass.language, i = this.hass.config.time_zone;
    (t !== this.format.language || i !== this.format.timeZone) && (this.localize = se(t), this.format = new le(t, i), this.ctx = void 0), this.data && (!this.ctx || e.has("data") || e.has("busy") || e.has("asked")) && (this.ctx = {
      api: this.api,
      state: { ...this.data, items: oi(this.data.items, this.asked) },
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
    history.state?.[ut] !== !0 && history.pushState({ ...history.state, [ut]: !0 }, "");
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
      ${this.menu ? a`<div class="scrim" @click=${() => this.menu = !1}></div>` : d}
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Picnic HA</h1>
        ${this.ctx ? a`
              <button class="tool" aria-label=${this.localize("search")} @click=${this.openSearch}>
                ${b(Ot)}
              </button>
              <button
                class="tool"
                aria-label=${this.localize("more")}
                aria-expanded=${this.menu ? "true" : "false"}
                @click=${() => this.menu = !this.menu}
              >
                ${b(Oe)}
              </button>
            ` : d}
        ${this.menu ? this.renderMenu() : d}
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
        ${i === null ? d : a`<button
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
      </div>
    `;
  }
  renderPage() {
    return this.error ? a`<div class="empty">${Ct(this.localize, this.error)}</div>` : this.ctx ? a`
      ${this.renderDelivery()}
      <div class="views">
        ${es.map(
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
        ${b(Me, 26)}
        <div class="grow">
          <div class="name">${this.format.day(t)} · ${this.format.window({ start: t, end: i })}</div>
          <div class="muted one-line">${this.localize(r)}</div>
        </div>
      </div>
    `;
  }
  renderDelivery() {
    const e = ye(this.data), t = e?.cut_off;
    return a`
      ${this.data.orders.map((i) => this.renderOrder(i))}
      <button
        class="card row delivery"
        ?disabled=${!this.data.cart}
        @click=${() => this.open({ kind: "slot" })}
      >
        ${b(Ee, 26)}
        <div class="grow">
          <div class="name">
            ${e ? `${this.format.day(e.start)} · ${this.format.window(e)}` : this.localize(this.data.cart ? "no_slot" : "loading")}
          </div>
          ${t ? a`<div class="muted one-line">
                ${Date.parse(t) < Date.now() ? this.localize("cut_off_passed") : this.localize("order_before", { when: this.format.weekdayAndTime(t) })}
              </div>` : d}
        </div>
        ${b(Ce)}
      </button>
    `;
  }
  renderFooter() {
    return this.ctx ? a`<footer>
      <div>${this.view === "cart" ? this.renderCartTotal() : this.renderListTotal()}</div>
    </footer>` : d;
  }
  renderListTotal() {
    const { items: e } = this.ctx.state, t = _e(e).length, i = be(e).length, r = t - i, s = vt(this.data)?.minimum, o = this.busy.has("fill");
    return a`
      <div class="grow">
        <div class="name">
          ${et(this.localize, this.format.language, "products", i)} ·
          ${this.format.money(ni(e))}
        </div>
        ${r || s ? a`<div class="muted one-line">
              ${r ? et(this.localize, this.format.language, "missing", r) : this.localize("minimum", { amount: this.format.round(s) })}
            </div>` : d}
      </div>
      <button class="button" ?disabled=${t === 0 || o} @click=${this.fill}>
        ${this.localize(o ? "filling" : "fill")}
      </button>
    `;
  }
  renderCartTotal() {
    const { cart: e } = this.data, t = e?.total_price ?? null, i = (vt(this.data)?.minimum ?? 0) - (t ?? 0);
    return a`
      <div class="grow">
        <div class="name">
          ${this.format.money(t)}
          ${e?.total_savings ? a`<span class="chip">
                ${this.localize("cart_savings", { amount: this.format.money(e.total_savings) })}
              </span>` : d}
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
      return d;
    if (t.kind === "slot")
      return a`<ph-slot-dialog .ctx=${e} @dialog-closed=${this.close}></ph-slot-dialog>`;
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
        @dialog-closed=${this.close}
      ></ph-substitute-dialog>` : t.kind === "item" ? a`<ph-item-dialog
          .ctx=${e}
          .item=${i}
          @dialog-closed=${this.close}
        ></ph-item-dialog>` : a`<ph-equivalent-dialog
          .ctx=${e}
          .item=${i}
          @dialog-closed=${this.close}
        ></ph-equivalent-dialog>` : d;
  }
};
w.styles = [
  A,
  y`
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
k([
  u({ attribute: !1 })
], w.prototype, "hass", 2);
k([
  u({ type: Boolean })
], w.prototype, "narrow", 2);
k([
  g()
], w.prototype, "data", 2);
k([
  g()
], w.prototype, "error", 2);
k([
  g()
], w.prototype, "view", 2);
k([
  g()
], w.prototype, "searching", 2);
k([
  g()
], w.prototype, "dialog", 2);
k([
  g()
], w.prototype, "menu", 2);
k([
  g()
], w.prototype, "busy", 2);
k([
  g()
], w.prototype, "asked", 2);
w = k([
  x("picnic-ha-panel")
], w);
export {
  w as PicnicHaPanel
};
