window.__go = function() {
  (() => {
    var o2 = Object.create;
    var p1 = Object.defineProperty;
    var l2 = Object.getOwnPropertyDescriptor;
    var a2 = Object.getOwnPropertyNames;
    var c2 = Object.getPrototypeOf, h2 = Object.prototype.hasOwnProperty;
    var d2 = (n, t, s) => t in n ? p1(n, t, { enumerable: true, configurable: true, writable: true, value: s }) : n[t] = s;
    var F = (n, t, s) => () => {
      if (s) throw s[0];
      try {
        return n && (t = n(n = 0)), t;
      } catch (i) {
        throw s = [i], i;
      }
    };
    var un = (n, t) => () => {
      try {
        return t || n((t = { exports: {} }).exports, t), t.exports;
      } catch (s) {
        throw t = 0, s;
      }
    }, Pr = (n, t) => {
      for (var s in t) p1(n, s, { get: t[s], enumerable: true });
    }, p2 = (n, t, s, i) => {
      if (t && typeof t == "object" || typeof t == "function") for (let o of a2(t)) !h2.call(n, o) && o !== s && p1(n, o, { get: () => t[o], enumerable: !(i = l2(t, o)) || i.enumerable });
      return n;
    };
    var ie = (n, t, s) => (s = n != null ? o2(c2(n)) : {}, p2(t || !n || !n.__esModule ? p1(s, "default", { value: n, enumerable: true }) : s, n));
    var Ce = (n, t, s) => d2(n, typeof t != "symbol" ? t + "" : t, s);
    var le = un(($c, _r) => {
      g();
      _r.exports = window.React;
    });
    var e, g = F(() => {
      e = ie(le());
    });
    var Tr = un((Sc, Or) => {
      g();
      Or.exports = window.ReactDOM;
    });
    var Ir = un((zc, Lr) => {
      g();
      Lr.exports = window.__D.content;
    });
    var Fr = {};
    Pr(Fr, { default: () => m2 });
    var m2, Vr = F(() => {
      g();
      m2 = null;
    });
    var Hr = un((Ic, Gr) => {
      g();
      Gr.exports = window.__D.labs;
    });
    var Ur = un((jc, qr) => {
      g();
      qr.exports = window.__D.exam;
    });
    var tl = F(() => {
      g();
    });
    var q1, U1, Wi, nl, In, sl, re, il, Xi, Ki = F(() => {
      g();
      q1 = globalThis, U1 = q1.ShadowRoot && (q1.ShadyCSS === void 0 || q1.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Wi = /* @__PURE__ */ Symbol(), nl = /* @__PURE__ */ new WeakMap(), In = class {
        constructor(t, s, i) {
          if (this._$cssResult$ = true, i !== Wi) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
          this.cssText = t, this.t = s;
        }
        get styleSheet() {
          let t = this.o, s = this.t;
          if (U1 && t === void 0) {
            let i = s !== void 0 && s.length === 1;
            i && (t = nl.get(s)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && nl.set(s, t));
          }
          return t;
        }
        toString() {
          return this.cssText;
        }
      }, sl = (n) => new In(typeof n == "string" ? n : n + "", void 0, Wi), re = (n, ...t) => {
        let s = n.length === 1 ? n[0] : t.reduce((i, o, r) => i + ((l) => {
          if (l._$cssResult$ === true) return l.cssText;
          if (typeof l == "number") return l;
          throw Error("Value passed to 'css' function must be a 'css' function result: " + l + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
        })(o) + n[r + 1], n[0]);
        return new In(s, n, Wi);
      }, il = (n, t) => {
        if (U1) n.adoptedStyleSheets = t.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
        else for (let s of t) {
          let i = document.createElement("style"), o = q1.litNonce;
          o !== void 0 && i.setAttribute("nonce", o), i.textContent = s.cssText, n.appendChild(i);
        }
      }, Xi = U1 ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((t) => {
        let s = "";
        for (let i of t.cssRules) s += i.cssText;
        return sl(s);
      })(n) : n;
    });
    var l3, a3, c3, h3, d3, p3, Rt, rl, m3, u3, Bn, jn, W1, ol, Pt, Fn = F(() => {
      g();
      Ki();
      Ki();
      ({ is: l3, defineProperty: a3, getOwnPropertyDescriptor: c3, getOwnPropertyNames: h3, getOwnPropertySymbols: d3, getPrototypeOf: p3 } = Object), Rt = globalThis, rl = Rt.trustedTypes, m3 = rl ? rl.emptyScript : "", u3 = Rt.reactiveElementPolyfillSupport, Bn = (n, t) => n, jn = { toAttribute(n, t) {
        switch (t) {
          case Boolean:
            n = n ? m3 : null;
            break;
          case Object:
          case Array:
            n = n == null ? n : JSON.stringify(n);
        }
        return n;
      }, fromAttribute(n, t) {
        let s = n;
        switch (t) {
          case Boolean:
            s = n !== null;
            break;
          case Number:
            s = n === null ? null : Number(n);
            break;
          case Object:
          case Array:
            try {
              s = JSON.parse(n);
            } catch {
              s = null;
            }
        }
        return s;
      } }, W1 = (n, t) => !l3(n, t), ol = { attribute: true, type: String, converter: jn, reflect: false, useDefault: false, hasChanged: W1 };
      Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), Rt.litPropertyMetadata ?? (Rt.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
      Pt = class extends HTMLElement {
        static addInitializer(t) {
          this._$Ei(), (this.l ?? (this.l = [])).push(t);
        }
        static get observedAttributes() {
          return this.finalize(), this._$Eh && [...this._$Eh.keys()];
        }
        static createProperty(t, s = ol) {
          if (s.state && (s.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = true), this.elementProperties.set(t, s), !s.noAccessor) {
            let i = /* @__PURE__ */ Symbol(), o = this.getPropertyDescriptor(t, i, s);
            o !== void 0 && a3(this.prototype, t, o);
          }
        }
        static getPropertyDescriptor(t, s, i) {
          let { get: o, set: r } = c3(this.prototype, t) ?? { get() {
            return this[s];
          }, set(l) {
            this[s] = l;
          } };
          return { get: o, set(l) {
            let a = o?.call(this);
            r?.call(this, l), this.requestUpdate(t, a, i);
          }, configurable: true, enumerable: true };
        }
        static getPropertyOptions(t) {
          return this.elementProperties.get(t) ?? ol;
        }
        static _$Ei() {
          if (this.hasOwnProperty(Bn("elementProperties"))) return;
          let t = p3(this);
          t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
        }
        static finalize() {
          if (this.hasOwnProperty(Bn("finalized"))) return;
          if (this.finalized = true, this._$Ei(), this.hasOwnProperty(Bn("properties"))) {
            let s = this.properties, i = [...h3(s), ...d3(s)];
            for (let o of i) this.createProperty(o, s[o]);
          }
          let t = this[Symbol.metadata];
          if (t !== null) {
            let s = litPropertyMetadata.get(t);
            if (s !== void 0) for (let [i, o] of s) this.elementProperties.set(i, o);
          }
          this._$Eh = /* @__PURE__ */ new Map();
          for (let [s, i] of this.elementProperties) {
            let o = this._$Eu(s, i);
            o !== void 0 && this._$Eh.set(o, s);
          }
          this.elementStyles = this.finalizeStyles(this.styles);
        }
        static finalizeStyles(t) {
          let s = [];
          if (Array.isArray(t)) {
            let i = new Set(t.flat(1 / 0).reverse());
            for (let o of i) s.unshift(Xi(o));
          } else t !== void 0 && s.push(Xi(t));
          return s;
        }
        static _$Eu(t, s) {
          let i = s.attribute;
          return i === false ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
        }
        constructor() {
          super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
        }
        _$Ev() {
          this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
        }
        addController(t) {
          (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
        }
        removeController(t) {
          this._$EO?.delete(t);
        }
        _$E_() {
          let t = /* @__PURE__ */ new Map(), s = this.constructor.elementProperties;
          for (let i of s.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
          t.size > 0 && (this._$Ep = t);
        }
        createRenderRoot() {
          let t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
          return il(t, this.constructor.elementStyles), t;
        }
        connectedCallback() {
          this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t) => t.hostConnected?.());
        }
        enableUpdating(t) {
        }
        disconnectedCallback() {
          this._$EO?.forEach((t) => t.hostDisconnected?.());
        }
        attributeChangedCallback(t, s, i) {
          this._$AK(t, i);
        }
        _$ET(t, s) {
          let i = this.constructor.elementProperties.get(t), o = this.constructor._$Eu(t, i);
          if (o !== void 0 && i.reflect === true) {
            let r = (i.converter?.toAttribute !== void 0 ? i.converter : jn).toAttribute(s, i.type);
            this._$Em = t, r == null ? this.removeAttribute(o) : this.setAttribute(o, r), this._$Em = null;
          }
        }
        _$AK(t, s) {
          let i = this.constructor, o = i._$Eh.get(t);
          if (o !== void 0 && this._$Em !== o) {
            let r = i.getPropertyOptions(o), l = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : jn;
            this._$Em = o;
            let a = l.fromAttribute(s, r.type);
            this[o] = a ?? this._$Ej?.get(o) ?? a, this._$Em = null;
          }
        }
        requestUpdate(t, s, i, o = false, r) {
          if (t !== void 0) {
            let l = this.constructor;
            if (o === false && (r = this[t]), i ?? (i = l.getPropertyOptions(t)), !((i.hasChanged ?? W1)(r, s) || i.useDefault && i.reflect && r === this._$Ej?.get(t) && !this.hasAttribute(l._$Eu(t, i)))) return;
            this.C(t, s, i);
          }
          this.isUpdatePending === false && (this._$ES = this._$EP());
        }
        C(t, s, { useDefault: i, reflect: o, wrapped: r }, l) {
          i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, l ?? s ?? this[t]), r !== true || l !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (s = void 0), this._$AL.set(t, s)), o === true && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
        }
        async _$EP() {
          this.isUpdatePending = true;
          try {
            await this._$ES;
          } catch (s) {
            Promise.reject(s);
          }
          let t = this.scheduleUpdate();
          return t != null && await t, !this.isUpdatePending;
        }
        scheduleUpdate() {
          return this.performUpdate();
        }
        performUpdate() {
          if (!this.isUpdatePending) return;
          if (!this.hasUpdated) {
            if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
              for (let [o, r] of this._$Ep) this[o] = r;
              this._$Ep = void 0;
            }
            let i = this.constructor.elementProperties;
            if (i.size > 0) for (let [o, r] of i) {
              let { wrapped: l } = r, a = this[o];
              l !== true || this._$AL.has(o) || a === void 0 || this.C(o, void 0, r, a);
            }
          }
          let t = false, s = this._$AL;
          try {
            t = this.shouldUpdate(s), t ? (this.willUpdate(s), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(s)) : this._$EM();
          } catch (i) {
            throw t = false, this._$EM(), i;
          }
          t && this._$AE(s);
        }
        willUpdate(t) {
        }
        _$AE(t) {
          this._$EO?.forEach((s) => s.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t)), this.updated(t);
        }
        _$EM() {
          this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
        }
        get updateComplete() {
          return this.getUpdateComplete();
        }
        getUpdateComplete() {
          return this._$ES;
        }
        shouldUpdate(t) {
          return true;
        }
        update(t) {
          this._$Eq && (this._$Eq = this._$Eq.forEach((s) => this._$ET(s, this[s]))), this._$EM();
        }
        updated(t) {
        }
        firstUpdated(t) {
        }
      };
      Pt.elementStyles = [], Pt.shadowRootOptions = { mode: "open" }, Pt[Bn("elementProperties")] = /* @__PURE__ */ new Map(), Pt[Bn("finalized")] = /* @__PURE__ */ new Map(), u3?.({ ReactiveElement: Pt }), (Rt.reactiveElementVersions ?? (Rt.reactiveElementVersions = [])).push("2.1.2");
    });
    function yl(n, t) {
      if (!tr(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
      return al !== void 0 ? al.createHTML(t) : t;
    }
    function U0(n, t, s = n, i) {
      if (t === pt) return t;
      let o = i !== void 0 ? s._$Co?.[i] : s._$Cl, r = qn(t) ? void 0 : t._$litDirective$;
      return o?.constructor !== r && (o?._$AO?.(false), r === void 0 ? o = void 0 : (o = new r(n), o._$AT(n, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = o : s._$Cl = o), o !== void 0 && (t = U0(n, o._$AS(n, t.values), o, i)), t;
    }
    var Gn, ll, X1, al, ul, e0, fl, f3, y0, Hn, qn, tr, g3, Yi, Vn, cl, hl, f0, dl, pl, gl, nr, O, q, a6, pt, je, ml, g0, y3, Un, Ji, Wn, W0, Zi, Qi, Ri, er, x3, xl, X0 = F(() => {
      g();
      Gn = globalThis, ll = (n) => n, X1 = Gn.trustedTypes, al = X1 ? X1.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, ul = "$lit$", e0 = `lit$${Math.random().toFixed(9).slice(2)}$`, fl = "?" + e0, f3 = `<${fl}>`, y0 = document, Hn = () => y0.createComment(""), qn = (n) => n === null || typeof n != "object" && typeof n != "function", tr = Array.isArray, g3 = (n) => tr(n) || typeof n?.[Symbol.iterator] == "function", Yi = `[ 	
\f\r]`, Vn = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, cl = /-->/g, hl = />/g, f0 = RegExp(`>|${Yi}(?:([^\\s"'>=/]+)(${Yi}*=${Yi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), dl = /'/g, pl = /"/g, gl = /^(?:script|style|textarea|title)$/i, nr = (n) => (t, ...s) => ({ _$litType$: n, strings: t, values: s }), O = nr(1), q = nr(2), a6 = nr(3), pt = /* @__PURE__ */ Symbol.for("lit-noChange"), je = /* @__PURE__ */ Symbol.for("lit-nothing"), ml = /* @__PURE__ */ new WeakMap(), g0 = y0.createTreeWalker(y0, 129);
      y3 = (n, t) => {
        let s = n.length - 1, i = [], o, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", l = Vn;
        for (let a = 0; a < s; a++) {
          let h = n[a], d, u, c = -1, m = 0;
          for (; m < h.length && (l.lastIndex = m, u = l.exec(h), u !== null); ) m = l.lastIndex, l === Vn ? u[1] === "!--" ? l = cl : u[1] !== void 0 ? l = hl : u[2] !== void 0 ? (gl.test(u[2]) && (o = RegExp("</" + u[2], "g")), l = f0) : u[3] !== void 0 && (l = f0) : l === f0 ? u[0] === ">" ? (l = o ?? Vn, c = -1) : u[1] === void 0 ? c = -2 : (c = l.lastIndex - u[2].length, d = u[1], l = u[3] === void 0 ? f0 : u[3] === '"' ? pl : dl) : l === pl || l === dl ? l = f0 : l === cl || l === hl ? l = Vn : (l = f0, o = void 0);
          let p = l === f0 && n[a + 1].startsWith("/>") ? " " : "";
          r += l === Vn ? h + f3 : c >= 0 ? (i.push(d), h.slice(0, c) + ul + h.slice(c) + e0 + p) : h + e0 + (c === -2 ? a : p);
        }
        return [yl(n, r + (n[s] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
      }, Un = class n {
        constructor({ strings: t, _$litType$: s }, i) {
          let o;
          this.parts = [];
          let r = 0, l = 0, a = t.length - 1, h = this.parts, [d, u] = y3(t, s);
          if (this.el = n.createElement(d, i), g0.currentNode = this.el.content, s === 2 || s === 3) {
            let c = this.el.content.firstChild;
            c.replaceWith(...c.childNodes);
          }
          for (; (o = g0.nextNode()) !== null && h.length < a; ) {
            if (o.nodeType === 1) {
              if (o.hasAttributes()) for (let c of o.getAttributeNames()) if (c.endsWith(ul)) {
                let m = u[l++], p = o.getAttribute(c).split(e0), f = /([.?@])?(.*)/.exec(m);
                h.push({ type: 1, index: r, name: f[2], strings: p, ctor: f[1] === "." ? Zi : f[1] === "?" ? Qi : f[1] === "@" ? Ri : W0 }), o.removeAttribute(c);
              } else c.startsWith(e0) && (h.push({ type: 6, index: r }), o.removeAttribute(c));
              if (gl.test(o.tagName)) {
                let c = o.textContent.split(e0), m = c.length - 1;
                if (m > 0) {
                  o.textContent = X1 ? X1.emptyScript : "";
                  for (let p = 0; p < m; p++) o.append(c[p], Hn()), g0.nextNode(), h.push({ type: 2, index: ++r });
                  o.append(c[m], Hn());
                }
              }
            } else if (o.nodeType === 8) if (o.data === fl) h.push({ type: 2, index: r });
            else {
              let c = -1;
              for (; (c = o.data.indexOf(e0, c + 1)) !== -1; ) h.push({ type: 7, index: r }), c += e0.length - 1;
            }
            r++;
          }
        }
        static createElement(t, s) {
          let i = y0.createElement("template");
          return i.innerHTML = t, i;
        }
      };
      Ji = class {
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
          let { el: { content: s }, parts: i } = this._$AD, o = (t?.creationScope ?? y0).importNode(s, true);
          g0.currentNode = o;
          let r = g0.nextNode(), l = 0, a = 0, h = i[0];
          for (; h !== void 0; ) {
            if (l === h.index) {
              let d;
              h.type === 2 ? d = new Wn(r, r.nextSibling, this, t) : h.type === 1 ? d = new h.ctor(r, h.name, h.strings, this, t) : h.type === 6 && (d = new er(r, this, t)), this._$AV.push(d), h = i[++a];
            }
            l !== h?.index && (r = g0.nextNode(), l++);
          }
          return g0.currentNode = y0, o;
        }
        p(t) {
          let s = 0;
          for (let i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, s), s += i.strings.length - 2) : i._$AI(t[s])), s++;
        }
      }, Wn = class n {
        get _$AU() {
          return this._$AM?._$AU ?? this._$Cv;
        }
        constructor(t, s, i, o) {
          this.type = 2, this._$AH = je, this._$AN = void 0, this._$AA = t, this._$AB = s, this._$AM = i, this.options = o, this._$Cv = o?.isConnected ?? true;
        }
        get parentNode() {
          let t = this._$AA.parentNode, s = this._$AM;
          return s !== void 0 && t?.nodeType === 11 && (t = s.parentNode), t;
        }
        get startNode() {
          return this._$AA;
        }
        get endNode() {
          return this._$AB;
        }
        _$AI(t, s = this) {
          t = U0(this, t, s), qn(t) ? t === je || t == null || t === "" ? (this._$AH !== je && this._$AR(), this._$AH = je) : t !== this._$AH && t !== pt && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : g3(t) ? this.k(t) : this._(t);
        }
        O(t) {
          return this._$AA.parentNode.insertBefore(t, this._$AB);
        }
        T(t) {
          this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
        }
        _(t) {
          this._$AH !== je && qn(this._$AH) ? this._$AA.nextSibling.data = t : this.T(y0.createTextNode(t)), this._$AH = t;
        }
        $(t) {
          let { values: s, _$litType$: i } = t, o = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = Un.createElement(yl(i.h, i.h[0]), this.options)), i);
          if (this._$AH?._$AD === o) this._$AH.p(s);
          else {
            let r = new Ji(o, this), l = r.u(this.options);
            r.p(s), this.T(l), this._$AH = r;
          }
        }
        _$AC(t) {
          let s = ml.get(t.strings);
          return s === void 0 && ml.set(t.strings, s = new Un(t)), s;
        }
        k(t) {
          tr(this._$AH) || (this._$AH = [], this._$AR());
          let s = this._$AH, i, o = 0;
          for (let r of t) o === s.length ? s.push(i = new n(this.O(Hn()), this.O(Hn()), this, this.options)) : i = s[o], i._$AI(r), o++;
          o < s.length && (this._$AR(i && i._$AB.nextSibling, o), s.length = o);
        }
        _$AR(t = this._$AA.nextSibling, s) {
          for (this._$AP?.(false, true, s); t !== this._$AB; ) {
            let i = ll(t).nextSibling;
            ll(t).remove(), t = i;
          }
        }
        setConnected(t) {
          this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
        }
      }, W0 = class {
        get tagName() {
          return this.element.tagName;
        }
        get _$AU() {
          return this._$AM._$AU;
        }
        constructor(t, s, i, o, r) {
          this.type = 1, this._$AH = je, this._$AN = void 0, this.element = t, this.name = s, this._$AM = o, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = je;
        }
        _$AI(t, s = this, i, o) {
          let r = this.strings, l = false;
          if (r === void 0) t = U0(this, t, s, 0), l = !qn(t) || t !== this._$AH && t !== pt, l && (this._$AH = t);
          else {
            let a = t, h, d;
            for (t = r[0], h = 0; h < r.length - 1; h++) d = U0(this, a[i + h], s, h), d === pt && (d = this._$AH[h]), l || (l = !qn(d) || d !== this._$AH[h]), d === je ? t = je : t !== je && (t += (d ?? "") + r[h + 1]), this._$AH[h] = d;
          }
          l && !o && this.j(t);
        }
        j(t) {
          t === je ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
        }
      }, Zi = class extends W0 {
        constructor() {
          super(...arguments), this.type = 3;
        }
        j(t) {
          this.element[this.name] = t === je ? void 0 : t;
        }
      }, Qi = class extends W0 {
        constructor() {
          super(...arguments), this.type = 4;
        }
        j(t) {
          this.element.toggleAttribute(this.name, !!t && t !== je);
        }
      }, Ri = class extends W0 {
        constructor(t, s, i, o, r) {
          super(t, s, i, o, r), this.type = 5;
        }
        _$AI(t, s = this) {
          if ((t = U0(this, t, s, 0) ?? je) === pt) return;
          let i = this._$AH, o = t === je && i !== je || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== je && (i === je || o);
          o && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
        }
        handleEvent(t) {
          typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
        }
      }, er = class {
        constructor(t, s, i) {
          this.element = t, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = i;
        }
        get _$AU() {
          return this._$AM._$AU;
        }
        _$AI(t) {
          U0(this, t);
        }
      }, x3 = Gn.litHtmlPolyfillSupport;
      x3?.(Un, Wn), (Gn.litHtmlVersions ?? (Gn.litHtmlVersions = [])).push("3.3.3");
      xl = (n, t, s) => {
        let i = s?.renderBefore ?? t, o = i._$litPart$;
        if (o === void 0) {
          let r = s?.renderBefore ?? null;
          i._$litPart$ = o = new Wn(t.insertBefore(Hn(), r), r, void 0, s ?? {});
        }
        return o._$AI(n), o;
      };
    });
    var Xn, T, b3, bl = F(() => {
      g();
      Fn();
      Fn();
      X0();
      X0();
      Xn = globalThis, T = class extends Pt {
        constructor() {
          super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
        }
        createRenderRoot() {
          var s;
          let t = super.createRenderRoot();
          return (s = this.renderOptions).renderBefore ?? (s.renderBefore = t.firstChild), t;
        }
        update(t) {
          let s = this.render();
          this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = xl(s, this.renderRoot, this.renderOptions);
        }
        connectedCallback() {
          super.connectedCallback(), this._$Do?.setConnected(true);
        }
        disconnectedCallback() {
          super.disconnectedCallback(), this._$Do?.setConnected(false);
        }
        render() {
          return pt;
        }
      };
      T._$litElement$ = true, T.finalized = true, Xn.litElementHydrateSupport?.({ LitElement: T });
      b3 = Xn.litElementPolyfillSupport;
      b3?.({ LitElement: T });
      (Xn.litElementVersions ?? (Xn.litElementVersions = [])).push("4.2.2");
    });
    var vl = F(() => {
      g();
    });
    var R = F(() => {
      g();
      Fn();
      X0();
      bl();
      vl();
    });
    var I, wl = F(() => {
      g();
      I = (n) => (t, s) => {
        s !== void 0 ? s.addInitializer(() => {
          customElements.define(n, t);
        }) : customElements.define(n, t);
      };
    });
    function N(n) {
      return (t, s) => typeof s == "object" ? w3(n, t, s) : ((i, o, r) => {
        let l = o.hasOwnProperty(r);
        return o.constructor.createProperty(r, i), l ? Object.getOwnPropertyDescriptor(o, r) : void 0;
      })(n, t, s);
    }
    var v3, w3, sr = F(() => {
      g();
      Fn();
      v3 = { attribute: true, type: String, converter: jn, reflect: false, hasChanged: W1 }, w3 = (n = v3, t, s) => {
        let { kind: i, metadata: o } = s, r = globalThis.litPropertyMetadata.get(o);
        if (r === void 0 && globalThis.litPropertyMetadata.set(o, r = /* @__PURE__ */ new Map()), i === "setter" && ((n = Object.create(n)).wrapped = true), r.set(s.name, n), i === "accessor") {
          let { name: l } = s;
          return { set(a) {
            let h = t.get.call(this);
            t.set.call(this, a), this.requestUpdate(l, h, n, true, a);
          }, init(a) {
            return a !== void 0 && this.C(l, void 0, n, a), a;
          } };
        }
        if (i === "setter") {
          let { name: l } = s;
          return function(a) {
            let h = this[l];
            t.call(this, a), this.requestUpdate(l, h, n, true, a);
          };
        }
        throw Error("Unsupported decorator location: " + i);
      };
    });
    var kl = F(() => {
      g();
      sr();
    });
    var $l = F(() => {
      g();
    });
    var x0, K0 = F(() => {
      g();
      x0 = (n, t, s) => (s.configurable = true, s.enumerable = true, Reflect.decorate && typeof t != "object" && Object.defineProperty(n, t, s), s);
    });
    function xt(n, t) {
      return (s, i, o) => {
        let r = (l) => l.renderRoot?.querySelector(n) ?? null;
        if (t) {
          let { get: l, set: a } = typeof i == "object" ? s : o ?? /* @__PURE__ */ (() => {
            let h = /* @__PURE__ */ Symbol();
            return { get() {
              return this[h];
            }, set(d) {
              this[h] = d;
            } };
          })();
          return x0(s, i, { get() {
            let h = l.call(this);
            return h === void 0 && (h = r(this), (h !== null || this.hasUpdated) && a.call(this, h)), h;
          } });
        }
        return x0(s, i, { get() {
          return r(this);
        } });
      };
    }
    var Nl = F(() => {
      g();
      K0();
    });
    var Cl = F(() => {
      g();
      K0();
    });
    var Sl = F(() => {
      g();
      K0();
    });
    var El = F(() => {
      g();
      K0();
    });
    var zl = F(() => {
      g();
      K0();
    });
    var ee = F(() => {
      g();
      wl();
      sr();
      kl();
      $l();
      Nl();
      Cl();
      Sl();
      El();
      zl();
    });
    var _t = F(() => {
      g();
    });
    var Ot, it, Ml = F(() => {
      g();
      R();
      ee();
      _t();
      Ot = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, it = class extends T {
        constructor() {
          super(...arguments), this.color = "red", this.offColor = "#444", this.background = "black", this.digits = 1, this.colon = false, this.colonValue = false, this.pins = "top", this.values = [0, 0, 0, 0, 0, 0, 0, 0];
        }
        get pinInfo() {
          let t = (s) => {
            let { startX: i, cols: o, bottomY: r } = this.pinPositions, l = (s - 1) % o, a = 1 - Math.floor((s - 1) / o), d = i + 1.27 + (a ? l : o - l - 1) * 2.54, u = this.pins === "top" ? a ? r + 1 : 1 : a ? r + 2 : 0;
            return { number: s, x: d * 3.78, y: u * 3.78 };
          };
          switch (this.digits) {
            case 4:
              return [{ name: "A", ...t(13), signals: [], description: "Segment A" }, { name: "B", ...t(9), signals: [], description: "Segment B" }, { name: "C", ...t(4), signals: [], description: "Segment C" }, { name: "D", ...t(2), signals: [], description: "Segment D" }, { name: "E", ...t(1), signals: [], description: "Segment E" }, { name: "F", ...t(12), signals: [], description: "Segment F" }, { name: "G", ...t(5), signals: [], description: "Segment G" }, { name: "DP", ...t(3), signals: [], description: "Decimal Point" }, { name: "DIG1", ...t(14), signals: [], description: "Digit 1 Common" }, { name: "DIG2", ...t(11), signals: [], description: "Digit 2 Common" }, { name: "DIG3", ...t(10), signals: [], description: "Digit 3 Common" }, { name: "DIG4", ...t(6), signals: [], description: "Digit 4 Common" }, { name: "COM", ...t(7), signals: [], description: "Common pin" }, { name: "CLN", ...t(8), signals: [], description: "Colon" }];
            case 3:
              return [{ name: "A", ...t(11), signals: [], description: "Segment A" }, { name: "B", ...t(7), signals: [], description: "Segment B" }, { name: "C", ...t(4), signals: [], description: "Segment C" }, { name: "D", ...t(2), signals: [], description: "Segment D" }, { name: "E", ...t(1), signals: [], description: "Segment E" }, { name: "F", ...t(10), signals: [], description: "Segment F" }, { name: "G", ...t(5), signals: [], description: "Segment G" }, { name: "DP", ...t(3), signals: [], description: "Decimal Point" }, { name: "DIG1", ...t(12), signals: [], description: "Digit 1 Common" }, { name: "DIG2", ...t(9), signals: [], description: "Digit 2 Common" }, { name: "DIG3", ...t(8), signals: [], description: "Digit 3 Common" }];
            case 2:
              return [{ name: "DIG1", ...t(8), signals: [], description: "Digit 1 Common" }, { name: "DIG2", ...t(7), signals: [], description: "Digit 2 Common" }, { name: "A", ...t(10), signals: [], description: "Segment A" }, { name: "B", ...t(9), signals: [], description: "Segment B" }, { name: "C", ...t(1), signals: [], description: "Segment C" }, { name: "D", ...t(4), signals: [], description: "Segment D" }, { name: "E", ...t(3), signals: [], description: "Segment E" }, { name: "F", ...t(6), signals: [], description: "Segment F" }, { name: "G", ...t(5), signals: [], description: "Segment G" }, { name: "DP", ...t(2), signals: [], description: "Decimal Point" }];
            default:
              return [{ name: "COM.1", ...t(3), signals: [], description: "Common" }, { name: "COM.2", ...t(8), signals: [], description: "Common" }, { name: "A", ...t(7), signals: [], description: "Segment A" }, { name: "B", ...t(6), signals: [], description: "Segment B" }, { name: "C", ...t(4), signals: [], description: "Segment C" }, { name: "D", ...t(2), signals: [], description: "Segment D" }, { name: "E", ...t(1), signals: [], description: "Segment E" }, { name: "F", ...t(9), signals: [], description: "Segment F" }, { name: "G", ...t(10), signals: [], description: "Segment G" }, { name: "DP", ...t(5), signals: [], description: "Decimal Point" }];
          }
        }
        static get styles() {
          return re`
      polygon {
        transform: scale(0.9);
        transform-origin: 50% 50%;
        transform-box: fill-box;
      }
    `;
        }
        get pinPositions() {
          let { digits: t } = this, i = Math.ceil((t === 4 ? 14 : t === 3 ? 12 : 10) / 2);
          return { startX: (12.55 * t - i * 2.54) / 2, bottomY: this.pins === "extend" ? 21 : 18, cols: i };
        }
        get yOffset() {
          return this.pins === "extend" ? 2 : 0;
        }
        update(t) {
          (t.has("digits") || t.has("pins")) && this.dispatchEvent(new CustomEvent("pininfo-change")), super.update(t);
        }
        renderDigit(t, s) {
          let i = (o) => this.values[s + o] ? this.color : this.offColor;
          return q`
      <g transform="skewX(-8) translate(${t}, ${this.yOffset + 2.4}) scale(0.81)">
        <polygon points="2 0 8 0 9 1 8 2 2 2 1 1" fill="${i(0)}" />
        <polygon points="10 2 10 8 9 9 8 8 8 2 9 1" fill="${i(1)}" />
        <polygon points="10 10 10 16 9 17 8 16 8 10 9 9" fill="${i(2)}" />
        <polygon points="8 18 2 18 1 17 2 16 8 16 9 17" fill="${i(3)}" />
        <polygon points="0 16 0 10 1 9 2 10 2 16 1 17" fill="${i(4)}" />
        <polygon points="0 8 0 2 1 1 2 2 2 8 1 9" fill=${i(5)} />
        <polygon points="2 8 8 8 9 9 8 10 2 10 1 9" fill=${i(6)} />
      </g>
      <circle cx="${t + 7.4}" cy="${this.yOffset + 16}" r="0.89" fill="${i(7)}" />
    `;
        }
        renderColon() {
          let { yOffset: t } = this, s = 1.5 + 12.7 * Math.round(this.digits / 2), i = this.colonValue ? this.color : this.offColor;
          return q`
      <g transform="skewX(-8)"  fill="${i}">
        <circle cx="${s}" cy="${t + 5.75}" r="0.89" />
        <circle cx="${s}" cy="${t + 13.25}" r="0.89" />
      </g>
    `;
        }
        renderPins() {
          let { cols: t, bottomY: s, startX: i } = this.pinPositions;
          return q`
      <g fill="url(#pin-pattern)" transform="translate(${i}, 0)">
        <rect height="2" width=${t * 2.54} />
        <rect height="2" width=${t * 2.54} transform="translate(0, ${s})" />
      </g>
    `;
        }
        render() {
          let { digits: t, colon: s, pins: i, yOffset: o } = this, r = 12.55 * t, l = i === "extend" ? 23 : 22, a = [];
          for (let h = 0; h < t; h++) a.push(this.renderDigit(3.5 + h * 12.7, h * 8));
          return O`
      <svg
        width="${r}mm"
        height="${l}mm"
        version="1.1"
        viewBox="0 0 ${r} ${l}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="2" width="2.54" patternUnits="userSpaceOnUse">
            ${i === "extend" ? q`<rect x="1.02" y="0" height="2" width="0.5" fill="#aaa" />` : q`<circle cx="1.27" cy="1" r="0.5" fill="#aaa" />`}
          </pattern>
        </defs>
        <rect x="0" y="${o}" width="${r}" height="20.5" />
        ${a}<!-- -->
        ${s ? this.renderColon() : null}<!-- -->
        ${i !== "none" ? this.renderPins() : null}
      </svg>
    `;
        }
      };
      Ot([N()], it.prototype, "color", void 0);
      Ot([N()], it.prototype, "offColor", void 0);
      Ot([N()], it.prototype, "background", void 0);
      Ot([N({ type: Number })], it.prototype, "digits", void 0);
      Ot([N({ type: Boolean })], it.prototype, "colon", void 0);
      Ot([N({ type: Boolean })], it.prototype, "colonValue", void 0);
      Ot([N()], it.prototype, "pins", void 0);
      Ot([N({ type: Array })], it.prototype, "values", void 0);
      it = Ot([I("wokwi-7segment")], it);
    });
    var Y, ve, ce, Te, ge, xe, we = F(() => {
      g();
      Y = (n) => ({ type: "analog", channel: n }), ve = (n, t = 0) => ({ type: "i2c", signal: n, bus: t }), ce = (n, t = 0) => ({ type: "spi", signal: n, bus: t }), Te = (n, t = 0) => ({ type: "usart", signal: n, bus: t }), ge = () => ({ type: "power", signal: "GND" }), xe = (n) => ({ type: "power", signal: "VCC", voltage: n });
    });
    function k3() {
      return typeof navigator == "object" ? navigator.userAgent : "";
    }
    function $3() {
      return k3().indexOf("Macintosh") >= 0;
    }
    function K1(n) {
      return $3() ? n.metaKey : n.ctrlKey;
    }
    var Ee, bt = F(() => {
      g();
      Ee = [" ", "Spacebar"];
    });
    var Kn, t0, Al = F(() => {
      g();
      R();
      ee();
      we();
      bt();
      Kn = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, t0 = class extends T {
        constructor() {
          super(...arguments), this.xValue = 0, this.yValue = 0, this.pressed = false, this.pinInfo = [{ name: "VCC", x: 33, y: 115.8, signals: [xe()] }, { name: "VERT", x: 42.6012, y: 115.8, signals: [Y(0)] }, { name: "HORZ", x: 52.2024, y: 115.8, signals: [Y(1)] }, { name: "SEL", x: 61.8036, y: 115.8, signals: [] }, { name: "GND", x: 71.4048, y: 115.8, signals: [ge()] }];
        }
        static get styles() {
          return re`
      #knob {
        transition: transform 0.3s;
      }

      #knob:hover {
        fill: #222;
      }

      #knob:focus {
        outline: none;
        stroke: #4d90fe;
        stroke-width: 0.5;
      }

      .controls {
        opacity: 0;
        transition: opacity 0.3s;
        cursor: pointer;
      }

      #knob:focus ~ .controls,
      #knob:hover ~ .controls {
        opacity: 1;
      }

      .controls:hover {
        opacity: 1;
      }

      .controls path {
        pointer-events: none;
      }

      .controls .region {
        pointer-events: fill;
        fill: none;
      }

      .controls .region:hover + path {
        fill: #fff;
      }

      .controls circle:hover {
        stroke: #fff;
      }

      .controls circle.pressed {
        fill: #fff;
      }
    `;
        }
        render() {
          let { xValue: t, yValue: s } = this;
          return O`
      <svg
        width="27.2mm"
        height="31.8mm"
        viewBox="0 0 27.2 31.8"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <filter id="noise" primitiveUnits="objectBoundingBox">
            <feTurbulence baseFrequency="2 2" type="fractalNoise" />
            <feColorMatrix
              values=".1 0 0 0 .1
                      .1 0 0 0 .1
                      .1 0 0 0 .1
                      0 0 0 0 1"
            />
            <feComposite in2="SourceGraphic" operator="lighter" />
            <feComposite result="body" in2="SourceAlpha" operator="in" />
          </filter>
          <radialGradient id="g-knob" cx="13.6" cy="13.6" r="10.6" gradientUnits="userSpaceOnUse">
            <stop offset="0" />
            <stop offset="0.9" />
            <stop stop-color="#777" offset="1" />
          </radialGradient>
          <radialGradient
            id="g-knob-base"
            cx="13.6"
            cy="13.6"
            r="13.6"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" />
            <stop stop-color="#444" offset=".8" />
            <stop stop-color="#555" offset=".9" />
            <stop offset="1" />
          </radialGradient>
          <path
            id="pin"
            fill="silver"
            stroke="#a2a2a2"
            stroke-width=".024"
            d="M8.726 29.801a.828.828 0 00-.828.829.828.828 0 00.828.828.828.828 0 00.829-.828.828.828 0 00-.829-.829zm-.004.34a.49.49 0 01.004 0 .49.49 0 01.49.489.49.49 0 01-.49.49.49.49 0 01-.489-.49.49.49 0 01.485-.49z"
          />
        </defs>
        <path
          d="M1.3 0v31.7h25.5V0zm2.33.683a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm20.5 0a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm-20.5 26.8a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm20.4 0a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm-12.7 2.66a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.489.489.489 0 01.485-.489zm2.57 0a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.489.489.489 0 01.485-.489zm2.49.013a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.489.489.489 0 01.485-.489zm-7.62.007a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.49.489.489 0 01.485-.488zm10.2.013a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.49.489.489 0 01.485-.488z"
          fill="#bd1e34"
        />
        <g fill="#fff" font-family="sans-serif" stroke-width=".03">
          <text text-anchor="middle" font-size="1.2" letter-spacing=".053">
            <tspan x="4.034" y="25.643">Analog</tspan>
            <tspan x="4.061" y="27.159">Joystick</tspan>
          </text>
          <text transform="rotate(-90)" text-anchor="start" font-size="1.2">
            <tspan x="-29.2" y="9.2">VCC</tspan>
            <tspan x="-29.2" y="11.74">VERT</tspan>
            <tspan x="-29.2" y="14.28">HORZ</tspan>
            <tspan x="-29.2" y="16.82">SEL</tspan>
            <tspan x="-29.2" y="19.36">GND</tspan>
          </text>
        </g>
        <ellipse cx="13.6" cy="13.7" rx="13.6" ry="13.7" fill="url(#g-knob-base)" />
        <path
          d="M48.2 65.5s.042.179-.093.204c-.094.017-.246-.077-.322-.17-.094-.115-.082-.205-.009-.285.11-.122.299-.075.299-.075s-.345-.303-.705-.054c-.32.22-.228.52.06.783.262.237.053.497-.21.463-.18-.023-.252-.167-.21-.256.038-.076.167-.122.167-.122s-.149-.06-.324.005c-.157.06-.286.19-.276.513v1.51s.162-.2.352-.403c.214-.229.311-.384.53-.366.415.026.714-.159.918-.454.391-.569.085-1.2-.178-1.29"
          fill="#fff"
        />
        <circle
          id="knob"
          cx="13.6"
          cy="13.6"
          transform="translate(${2.5 * -t}, ${2.5 * -s})"
          r="10.6"
          fill="url(#g-knob)"
          filter="url(#noise)"
          tabindex="0"
          @keyup=${(i) => this.keyup(i)}
          @keydown=${(i) => this.keydown(i)}
        />
        <g fill="none" stroke="#fff" stroke-width=".142">
          <path
            d="M7.8 31.7l-.383-.351v-1.31l.617-.656h1.19l.721.656.675-.656h1.18l.708.656.662-.656h1.25l.643.656.63-.656h1.21l.695.656.636-.656h1.17l.753.656v1.3l-.416.39"
          />
          <path
            d="M9.5 31.7l.381-.344.381.331M12.1 31.7l.381-.344.381.331M14.7 31.7l.381-.344.381.331M17.2 31.7l.381-.344.381.331"
            stroke-linecap="square"
            stroke-linejoin="bevel"
          />
        </g>
        <g class="controls" stroke-width="0.6" stroke-linejoin="bevel" fill="#aaa">
          <rect
            class="region"
            y="8.5"
            x="1"
            height="10"
            width="7"
            @mousedown=${(i) => this.mousedown(i, 1, 0)}
            @mouseup=${() => this.mouseup(true, false)}
          />
          <path d="m 7.022,11.459 -3.202,2.497 3.202,2.497" />

          <rect
            class="region"
            y="1.38"
            x="7.9"
            height="7"
            width="10"
            @mousedown=${(i) => this.mousedown(i, 0, 1)}
            @mouseup=${() => this.mouseup(false, true)}
          />
          <path d="m 16.615,7.095 -2.497,-3.202 -2.497,3.202" />

          <rect
            class="region"
            y="8.5"
            x="18"
            height="10"
            width="7"
            @mousedown=${(i) => this.mousedown(i, -1, 0)}
            @mouseup=${() => this.mouseup(true, false)}
          />
          <path d="m 19.980,16.101 3.202,-2.497 -3.202,-2.497" />

          <rect
            class="region"
            y="17"
            x="7.9"
            height="7"
            width="10"
            @mousedown=${(i) => this.mousedown(i, 0, -1)}
            @mouseup=${() => this.mouseup(false, true)}
          />
          <path d="m 11.620,20.112 2.497,3.202 2.497,-3.202" />

          <circle
            cx="13.6"
            cy="13.6"
            r="3"
            stroke="#aaa"
            class=${this.pressed ? "pressed" : ""}
            @mousedown=${(i) => this.press(i)}
            @mouseup=${() => this.release()}
          />
        </g>
        <use xlink:href="#pin" x="0" />
        <use xlink:href="#pin" x="2.54" />
        <use xlink:href="#pin" x="5.08" />
        <use xlink:href="#pin" x="7.62" />
        <use xlink:href="#pin" x="10.16" />
      </svg>
    `;
        }
        keydown(t) {
          switch (t.key) {
            case "ArrowUp":
              this.yValue = 1, this.valueChanged();
              break;
            case "ArrowDown":
              this.yValue = -1, this.valueChanged();
              break;
            case "ArrowLeft":
              this.xValue = 1, this.valueChanged();
              break;
            case "ArrowRight":
              this.xValue = -1, this.valueChanged();
              break;
          }
          Ee.includes(t.key) && this.press();
        }
        keyup(t) {
          switch (t.key) {
            case "ArrowUp":
            case "ArrowDown":
              this.yValue = 0, this.valueChanged();
              break;
            case "ArrowLeft":
            case "ArrowRight":
              this.xValue = 0, this.valueChanged();
              break;
          }
          Ee.includes(t.key) && this.release();
        }
        mousedown(t, s, i) {
          s && (this.xValue = s), i && (this.yValue = i), this.valueChanged(), this.knob?.focus(), t.preventDefault();
        }
        mouseup(t, s) {
          t && (this.xValue = 0), s && (this.yValue = 0), this.valueChanged(), this.knob?.focus();
        }
        press(t) {
          this.pressed = true, this.dispatchEvent(new InputEvent("button-press")), this.knob?.focus(), t?.preventDefault();
        }
        release() {
          this.pressed = false, this.dispatchEvent(new InputEvent("button-release")), this.knob?.focus();
        }
        valueChanged() {
          this.dispatchEvent(new InputEvent("input"));
        }
      };
      Kn([N({ type: Number })], t0.prototype, "xValue", void 0);
      Kn([N({ type: Number })], t0.prototype, "yValue", void 0);
      Kn([N()], t0.prototype, "pressed", void 0);
      Kn([xt("#knob")], t0.prototype, "knob", void 0);
      t0 = Kn([I("wokwi-analog-joystick")], t0);
    });
    var n0, Yn = F(() => {
      g();
      R();
      n0 = q`
  <pattern id="pins-female" width="2.54" height="2.54" patternUnits="userSpaceOnUse">
    <rect x="0" y="0" width="2.54" height="2.54" fill="#333"></rect>
    <rect x="1.079" y="0.896" width="0.762" height="0.762" style="fill: #191919"></rect>
    <path
      transform="translate(1.079, 1.658) rotate(180 0 0)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.25"
    ></path>
    <path
      transform="translate(1.841, 1.658) rotate(90 0 0)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.3; fill: #fff"
    ></path>
    <path
      transform="translate(1.841, 0.896)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.15; fill: #fff"
    ></path>
    <path
      transform="translate(1.079, 0.896) rotate(270 0 0)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.35"
    ></path>
  </pattern>
`;
    });
    var b0, vt, Dl = F(() => {
      g();
      R();
      ee();
      Yn();
      we();
      bt();
      b0 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, vt = class extends T {
        constructor() {
          super(...arguments), this.led13 = false, this.ledRX = false, this.ledTX = false, this.ledPower = false, this.resetPressed = false, this.pinInfo = [{ name: "SCL", x: 90, y: 9, signals: [ve("SCL")] }, { name: "SDA", x: 100, y: 9, signals: [ve("SDA")] }, { name: "AREF", x: 109, y: 9, signals: [] }, { name: "GND.1", x: 119, y: 9, signals: [{ type: "power", signal: "GND" }] }, { name: "13", x: 129, y: 9, signals: [{ type: "pwm" }] }, { name: "12", x: 138, y: 9, signals: [{ type: "pwm" }] }, { name: "11", x: 148, y: 9, signals: [{ type: "pwm" }] }, { name: "10", x: 157.5, y: 9, signals: [{ type: "pwm" }] }, { name: "9", x: 167.5, y: 9, signals: [{ type: "pwm" }] }, { name: "8", x: 177, y: 9, signals: [{ type: "pwm" }] }, { name: "7", x: 190, y: 9, signals: [{ type: "pwm" }] }, { name: "6", x: 200, y: 9, signals: [{ type: "pwm" }] }, { name: "5", x: 209.5, y: 9, signals: [{ type: "pwm" }] }, { name: "4", x: 219, y: 9, signals: [{ type: "pwm" }] }, { name: "3", x: 228.5, y: 9, signals: [{ type: "pwm" }] }, { name: "2", x: 238, y: 9, signals: [{ type: "pwm" }] }, { name: "1", x: 247.5, y: 9, signals: [Te("TX")] }, { name: "0", x: 257.5, y: 9, signals: [Te("RX")] }, { name: "14", x: 270.5, y: 9, signals: [Te("TX", 3)] }, { name: "15", x: 280, y: 9, signals: [Te("RX", 3)] }, { name: "16", x: 289.5, y: 9, signals: [Te("TX", 2)] }, { name: "17", x: 299, y: 9, signals: [Te("RX", 2)] }, { name: "18", x: 308.5, y: 9, signals: [Te("TX", 1)] }, { name: "19", x: 318.5, y: 9, signals: [Te("RX", 1)] }, { name: "20", x: 328, y: 9, signals: [ve("SDA")] }, { name: "21", x: 337.5, y: 9, signals: [ve("SCL")] }, { name: "5V.1", x: 361, y: 8, signals: [{ type: "power", signal: "VCC", voltage: 5 }] }, { name: "5V.2", x: 371, y: 8, signals: [{ type: "power", signal: "VCC", voltage: 5 }] }, { name: "22", x: 361, y: 17.5, signals: [] }, { name: "23", x: 371, y: 17.5, signals: [] }, { name: "24", x: 361, y: 27.25, signals: [] }, { name: "25", x: 371, y: 27.25, signals: [] }, { name: "26", x: 361, y: 36.75, signals: [] }, { name: "27", x: 371, y: 36.75, signals: [] }, { name: "28", x: 361, y: 46.25, signals: [] }, { name: "29", x: 371, y: 46.25, signals: [] }, { name: "30", x: 361, y: 56, signals: [] }, { name: "31", x: 371, y: 56, signals: [] }, { name: "32", x: 361, y: 65.5, signals: [] }, { name: "33", x: 371, y: 65.5, signals: [] }, { name: "34", x: 361, y: 75, signals: [] }, { name: "35", x: 371, y: 75, signals: [] }, { name: "36", x: 361, y: 84.5, signals: [] }, { name: "37", x: 371, y: 84.5, signals: [] }, { name: "38", x: 361, y: 94.25, signals: [] }, { name: "39", x: 371, y: 94.25, signals: [] }, { name: "40", x: 361, y: 103.75, signals: [] }, { name: "41", x: 371, y: 103.75, signals: [] }, { name: "42", x: 361, y: 113.5, signals: [] }, { name: "43", x: 371, y: 113.5, signals: [] }, { name: "44", x: 361, y: 123, signals: [{ type: "pwm" }] }, { name: "45", x: 371, y: 123, signals: [{ type: "pwm" }] }, { name: "46", x: 361, y: 132.75, signals: [{ type: "pwm" }] }, { name: "47", x: 371, y: 132.75, signals: [] }, { name: "48", x: 361, y: 142.25, signals: [] }, { name: "49", x: 371, y: 142.25, signals: [] }, { name: "50", x: 361, y: 152, signals: [ce("MISO")] }, { name: "51", x: 371, y: 152, signals: [ce("MOSI")] }, { name: "52", x: 361, y: 161.5, signals: [ce("SCK")] }, { name: "53", x: 371, y: 161.5, signals: [] }, { name: "GND.4", x: 361, y: 171.25, signals: [{ type: "power", signal: "GND" }] }, { name: "GND.5", x: 371, y: 171.25, signals: [{ type: "power", signal: "GND" }] }, { name: "IOREF", x: 136, y: 184.5, signals: [] }, { name: "RESET", x: 145.5, y: 184.5, signals: [] }, { name: "3.3V", x: 155, y: 184.5, signals: [{ type: "power", signal: "VCC", voltage: 3.3 }] }, { name: "5V", x: 164.5, y: 184.5, signals: [{ type: "power", signal: "VCC", voltage: 5 }] }, { name: "GND.2", x: 174.25, y: 184.5, signals: [{ type: "power", signal: "GND" }] }, { name: "GND.3", x: 183.75, y: 184.5, signals: [{ type: "power", signal: "GND" }] }, { name: "VIN", x: 193.5, y: 184.5, signals: [{ type: "power", signal: "VCC" }] }, { name: "A0", x: 208.5, y: 184.5, signals: [Y(0)] }, { name: "A1", x: 218, y: 184.5, signals: [Y(1)] }, { name: "A2", x: 227.5, y: 184.5, signals: [Y(2)] }, { name: "A3", x: 237.25, y: 184.5, signals: [Y(3)] }, { name: "A4", x: 246.75, y: 184.5, signals: [Y(4)] }, { name: "A5", x: 256.25, y: 184.5, signals: [Y(5)] }, { name: "A6", x: 266, y: 184.5, signals: [Y(6)] }, { name: "A7", x: 275.5, y: 184.5, signals: [Y(7)] }, { name: "A8", x: 290.25, y: 184.5, signals: [Y(8)] }, { name: "A9", x: 300, y: 184.5, signals: [Y(9)] }, { name: "A10", x: 309.5, y: 184.5, signals: [Y(10)] }, { name: "A11", x: 319.25, y: 184.5, signals: [Y(11)] }, { name: "A12", x: 328.75, y: 184.5, signals: [Y(12)] }, { name: "A13", x: 338.5, y: 184.5, signals: [Y(13)] }, { name: "A14", x: 348, y: 184.5, signals: [Y(14)] }, { name: "A15", x: 357.75, y: 184.5, signals: [Y(15)] }];
        }
        static get styles() {
          return re`
      text {
        font-size: 2px;
        font-family: monospace;
      }
      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: white;
        outline: none;
      }
    `;
        }
        render() {
          let { ledPower: t, led13: s, ledRX: i, ledTX: o } = this;
          return O`
      <svg
        width="102.66mm"
        height="50.80mm"
        version="1.1"
        viewBox="-4 0 102.66 50.80"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <g id="led-body" fill="#eee">
            <rect x="0" y="0" height="1.2" width="2.6" fill="#c6c6c6" />
            <rect x="0.6" y="-0.1" width="1.35" height="1.4" stroke="#aaa" stroke-width="0.05" />
          </g>
        </defs>

        <filter id="ledFilter" x="-0.8" y="-0.8" height="2.2" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>

        ${n0}

        <pattern id="pin-male" width="2.54" height="4.80" patternUnits="userSpaceOnUse">
          <rect ry="0.3" rx="0.3" width="2.12" height="4.80" fill="#565656" />
          <ellipse cx="1" cy="1.13" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
          <ellipse cx="1" cy="3.67" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
        </pattern>

        <!-- PCB -->
        <path
          d="M2.105.075v50.653h94.068v-1.206l2.412-2.412V14.548l-2.412-2.413V2.487L93.785.075zm14.443.907a1.505 1.505 0 01.03 0 1.505 1.505 0 011.504 1.505 1.505 1.505 0 01-1.504 1.506 1.505 1.505 0 01-1.506-1.506A1.505 1.505 0 0116.548.982zm71.154 0a1.505 1.505 0 01.03 0 1.505 1.505 0 011.505 1.505 1.505 1.505 0 01-1.505 1.506 1.505 1.505 0 01-1.506-1.506A1.505 1.505 0 0187.702.982zM64.818 15.454a1.505 1.505 0 011.504 1.506 1.505 1.505 0 01-1.504 1.505 1.505 1.505 0 01-1.506-1.505 1.505 1.505 0 011.506-1.506zm0 26.532a1.505 1.505 0 011.504 1.506 1.505 1.505 0 01-1.504 1.505 1.505 1.505 0 01-1.506-1.505 1.505 1.505 0 011.506-1.506zm-49.476 4.825a1.505 1.505 0 01.03 0 1.505 1.505 0 011.505 1.504 1.505 1.505 0 01-1.506 1.506 1.505 1.505 0 01-1.505-1.506 1.505 1.505 0 011.476-1.504zm78.39 0a1.505 1.505 0 01.03 0 1.505 1.505 0 011.504 1.504 1.505 1.505 0 01-1.504 1.506 1.505 1.505 0 01-1.506-1.506 1.505 1.505 0 011.476-1.504z"
          fill="#2b6b99"
        />

        <!-- reset button -->
        <rect
          transform="rotate(269.81)"
          x="-28.046"
          y="68.977"
          width="6.2151"
          height="6.0268"
          fill="#9b9b9b"
        />
        <g fill="#e6e6e6">
          <rect transform="rotate(269.81)" x="-29.725" y="69.518" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-29.741" y="71.4" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-29.764" y="73.425" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-21.831" y="73.59" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-21.854" y="69.517" width="1.695" height=".84994" />
        </g>
        <circle
          id="reset-button"
          transform="rotate(269.81)"
          cx="-24.9"
          cy="72.092"
          r="1.5405"
          fill="#960000"
          stroke="#777"
          stroke-width="0.15"
          tabindex="0"
          @mousedown=${() => this.down()}
          @touchstart=${() => this.down()}
          @mouseup=${() => this.up()}
          @mouseleave=${() => this.leave()}
          @touchend=${() => this.leave()}
          @keydown=${(r) => Ee.includes(r.key) && this.down()}
          @keyup=${(r) => Ee.includes(r.key) && this.up()}
        />

        <!-- USB Connector -->
        <g style="fill:#b3b2b2;stroke:#b3b2b2;stroke-width:0.010">
          <ellipse cx="3.84" cy="9.56" rx="1.12" ry="1.03" />
          <ellipse cx="3.84" cy="21.04" rx="1.12" ry="1.03" />
          <g fill="#000">
            <rect width="11" height="11.93" x="-0.05" y="9.72" rx="0.2" ry="0.2" opacity="0.24" />
          </g>
          <rect x="-4" y="9.37" height="11.85" width="14.46" />
          <rect x="-4" y="9.61" height="11.37" width="14.05" fill="#706f6f" />
          <rect x="-4" y="9.71" height="11.17" width="13.95" fill="#9d9d9c" />
        </g>

        <!-- Power jack -->
        <g stroke-width=".254" fill="black" transform="translate(0 -4)">
          <path
            d="m-2.58 48.53v2.289c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-2.289z"
            fill="#252728"
            opacity=".3"
          />
          <path
            d="m11.334 42.946c0-0.558-0.509-1.016-1.132-1.016h-10.043v9.652h10.043c0.622 0 1.132-0.457 1.132-1.016z"
            opacity=".3"
          />
          <path
            d="m-2.072 40.914c-0.279 0-0.507 0.204-0.507 0.454v8.435c0 0.279 0.228 0.507 0.507 0.507h1.722c0.279 0 0.507-0.228 0.507-0.507v-8.435c0-0.249-0.228-0.454-0.507-0.454z"
          />
          <path
            d="m-2.58 48.784v1.019c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-1.019z"
            opacity=".3"
          />
          <path
            d="m11.334 43.327c0.139 0 0.254 0.114 0.254 0.254v4.064c0 0.139-0.114 0.254-0.254 0.254"
          />
          <path
            d="m11.334 42.438c0-0.558-0.457-1.016-1.016-1.016h-10.16v8.382h10.16c0.558 0 1.016-0.457 1.016-1.016z"
          />
          <path
            d="m10.064 49.804h-9.906v-8.382h1.880c-1.107 0-1.363 1.825-1.363 3.826 0 1.765 1.147 3.496 3.014 3.496h6.374z"
            opacity=".3"
          />
          <rect x="10.064" y="41.422" width=".254" height="8.382" fill="#ffffff" opacity=".2" />
          <path
            d="m10.318 48.744v1.059c0.558 0 1.016-0.457 1.016-1.016v-0.364c0 0.313-1.016 0.320-1.016 0.320z"
            opacity=".3"
          />
        </g>

        <!-- Pin Headers -->
        <g transform="translate(18.4 1.07)">
          <rect width="${0.38 + 2.54 * 10}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(44.81 1.07)">
          <rect width="${0.38 + 2.54 * 8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(66 1.07)">
          <rect width="${0.38 + 2.54 * 8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(27.93 47.5)">
          <rect width="${0.38 + 2.54 * 8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(49.63 47.5)">
          <rect width="${0.38 + 2.54 * 8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(71.34 47.5)">
          <rect width="${0.38 + 2.54 * 8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(90.1 0.8)">
          <rect width="${0.38 + 2.54 * 2}" height="${2.54 * 18}" fill="url(#pins-female)"></rect>
        </g>

        <!-- MCU -->
        <rect x="43" y="17.55" fill="#000" width="13.5" height="13.5" rx="0.5" />

        <!-- Programming Headers -->
        <g transform="translate(61.5 21.09)">
          <rect width="4.80" height="7" fill="url(#pin-male)" />
        </g>

        <!-- LEDs -->
        <g transform="translate(72.20 15.58)">
          <use xlink:href="#led-body" />
          ${t && q`<circle cx="1.3" cy="0.55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff">
          <tspan x="68" y="16.75">PWR</tspan>
        </text>

        <g transform="translate(26 13.86)">
          <use xlink:href="#led-body" />
          ${s && q`<circle cx="1.3" cy="0.55" r="1.3" fill="#ff8080" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26 18.52)">
          <use xlink:href="#led-body" />
          ${o && q`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26 20.75)">
          <use xlink:href="#led-body" />
          ${i && q`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff">
          <tspan x="29.4" y="15">L</tspan>
          <tspan x="29.4" y="19.8">TX</tspan>
          <tspan x="29.4" y="22">RX</tspan>
          <tspan x="26.5" y="20"></tspan>
        </text>

        <!-- Pin Labels -->
        <rect x="28.27" y="7.6" width="31.5" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="40.84" y="9.8">PWM</tspan>
        </text>

        <rect x="60.5" y="11.8" width="25.4" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="65" y="14.2">COMMUNICATION</tspan>
        </text>

        <text
          transform="translate(22.6 3.4) rotate(270 0 0)"
          fill="#fff"
          style="font-size: 2px; text-anchor: end; font-family: monospace"
        >
          <tspan x="0" dy="2.54">AREF</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">13</tspan>
          <tspan x="0" dy="2.54">12</tspan>
          <tspan x="0" dy="2.54">11</tspan>
          <tspan x="0" dy="2.54">10</tspan>
          <tspan x="0" dy="2.54">9</tspan>
          <tspan x="0" dy="2.54">8</tspan>
          <tspan x="0" dy="4.08">7</tspan>
          <tspan x="0" dy="2.54">6</tspan>
          <tspan x="0" dy="2.54">5</tspan>
          <tspan x="0" dy="2.54">4</tspan>
          <tspan x="0" dy="2.54">3</tspan>
          <tspan x="0" dy="2.54">2</tspan>
          <tspan x="0" dy="2.54">TX→ 1</tspan>
          <tspan x="0" dy="2.54">RX← 0</tspan>
          <tspan x="0" dy="3.34">TX3 14</tspan>
          <tspan x="0" dy="2.54">RX3 15</tspan>
          <tspan x="0" dy="2.54">TX2 16</tspan>
          <tspan x="0" dy="2.54">RX2 17</tspan>
          <tspan x="0" dy="2.54">TX1 18</tspan>
          <tspan x="0" dy="2.54">RX1 19</tspan>
          <tspan x="0" dy="2.54">SDA 20</tspan>
          <tspan x="0" dy="2.54">SCL 21</tspan>
          <tspan x="0" dy="2.54">&#160;</tspan>
        </text>

        <rect x="36" y="41.46" width="12.44" height="0.16" fill="#fff"></rect>
        <rect x="50" y="41.46" width="39" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="39" y="40.96">POWER</tspan>
          <tspan x="65" y="40.96">ANALOG IN</tspan>
        </text>
        <text transform="translate(30.19 47) rotate(270 0 0)" fill="#fff" style="font-weight: 700">
          <tspan x="0" dy="2.54">IOREF</tspan>
          <tspan x="0" dy="2.54">RESET</tspan>
          <tspan x="0" dy="2.54">3.3V</tspan>
          <tspan x="0" dy="2.54">5V</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">Vin</tspan>
          <tspan x="0" dy="3.74">A0</tspan>
          <tspan x="0" dy="2.54">A1</tspan>
          <tspan x="0" dy="2.54">A2</tspan>
          <tspan x="0" dy="2.54">A3</tspan>
          <tspan x="0" dy="2.54">A4</tspan>
          <tspan x="0" dy="2.54">A5</tspan>
          <tspan x="0" dy="2.54">A6</tspan>
          <tspan x="0" dy="2.54">A7</tspan>
          <tspan x="0" dy="3.74">A8</tspan>
          <tspan x="0" dy="2.54">A9</tspan>
          <tspan x="0" dy="2.54">A10</tspan>
          <tspan x="0" dy="2.54">A11</tspan>
          <tspan x="0" dy="2.54">A12</tspan>
          <tspan x="0" dy="2.54">A13</tspan>
          <tspan x="0" dy="1.84">A14</tspan>
          <tspan x="0" dy="1.84">A15</tspan>
          <tspan x="0" dy="2.54"></tspan>
        </text>

        <!-- Logo -->
        <text x="51.85" y="36" style="font-size:4px;font-weight:bold;line-height:1.25;fill:#fff">
          Arduino MEGA
        </text>
      </svg>
    `;
        }
        down() {
          this.resetPressed || (this.resetPressed = true, this.resetButton.style.stroke = "#333", this.dispatchEvent(new CustomEvent("button-press", { detail: "reset" })));
        }
        up() {
          this.resetPressed && (this.resetPressed = false, this.resetButton.style.stroke = "", this.dispatchEvent(new CustomEvent("button-release", { detail: "reset" })));
        }
        leave() {
          this.resetButton.blur(), this.up();
        }
      };
      b0([N()], vt.prototype, "led13", void 0);
      b0([N()], vt.prototype, "ledRX", void 0);
      b0([N()], vt.prototype, "ledTX", void 0);
      b0([N()], vt.prototype, "ledPower", void 0);
      b0([N()], vt.prototype, "resetPressed", void 0);
      b0([xt("#reset-button")], vt.prototype, "resetButton", void 0);
      vt = b0([I("wokwi-arduino-mega")], vt);
    });
    var v0, wt, Pl = F(() => {
      g();
      R();
      ee();
      we();
      bt();
      v0 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, wt = class extends T {
        constructor() {
          super(...arguments), this.led13 = false, this.ledRX = false, this.ledTX = false, this.ledPower = false, this.resetPressed = false, this.pinInfo = [{ name: "12", x: 19.7, y: 4.8, signals: [ce("MISO")] }, { name: "11", x: 29.3, y: 4.8, signals: [ce("MOSI"), { type: "pwm" }] }, { name: "10", x: 38.9, y: 4.8, signals: [ce("SS"), { type: "pwm" }] }, { name: "9", x: 48.5, y: 4.8, signals: [{ type: "pwm" }] }, { name: "8", x: 58.1, y: 4.8, signals: [] }, { name: "7", x: 67.7, y: 4.8, signals: [] }, { name: "6", x: 77.3, y: 4.8, signals: [{ type: "pwm" }] }, { name: "5", x: 86.9, y: 4.8, signals: [{ type: "pwm" }] }, { name: "4", x: 96.5, y: 4.8, signals: [] }, { name: "3", x: 106.1, y: 4.8, signals: [{ type: "pwm" }] }, { name: "2", x: 115.7, y: 4.8, signals: [] }, { name: "GND.2", x: 125.3, y: 4.8, signals: [{ type: "power", signal: "GND" }] }, { name: "RESET.2", x: 134.9, y: 4.8, signals: [] }, { name: "0", x: 144.5, y: 4.8, signals: [Te("TX")] }, { name: "1", x: 154.1, y: 4.8, signals: [Te("RX")] }, { name: "13", x: 19.7, y: 62.4, signals: [ce("SCK")] }, { name: "3.3V", x: 29.3, y: 62.4, signals: [{ type: "power", signal: "VCC", voltage: 3.3 }] }, { name: "AREF", x: 38.9, y: 62.4, signals: [] }, { name: "A0", x: 48.5, y: 62.4, signals: [Y(0)] }, { name: "A1", x: 58.1, y: 62.4, signals: [Y(1)] }, { name: "A2", x: 67.7, y: 62.4, signals: [Y(2)] }, { name: "A3", x: 77.3, y: 62.4, signals: [Y(3)] }, { name: "A4", x: 86.9, y: 62.4, signals: [Y(4), ve("SDA")] }, { name: "A5", x: 96.5, y: 62.4, signals: [Y(5), ve("SCL")] }, { name: "A6", x: 106.1, y: 62.4, signals: [Y(6)] }, { name: "A7", x: 115.7, y: 62.4, signals: [Y(7)] }, { name: "5V", x: 125.3, y: 62.4, signals: [{ type: "power", signal: "VCC", voltage: 5 }] }, { name: "RESET", x: 134.9, y: 62.4, signals: [] }, { name: "GND.1", x: 144.5, y: 62.4, signals: [{ type: "power", signal: "GND" }] }, { name: "VIN", x: 154.1, y: 62.4, signals: [{ type: "power", signal: "VCC" }] }, { name: "12.2", x: 163.7, y: 43.2, signals: [ce("MISO")], noBreadboard: true }, { name: "5V.2", x: 154.1, y: 43.2, signals: [{ type: "power", signal: "VCC", voltage: 5 }], noBreadboard: true }, { name: "13.2", x: 163.7, y: 33.6, signals: [ce("SCK")], noBreadboard: true }, { name: "11.2", x: 154.1, y: 33.6, signals: [ce("MOSI"), { type: "pwm" }], noBreadboard: true }, { name: "RESET.3", x: 163.7, y: 24, signals: [], noBreadboard: true }, { name: "GND.3", x: 154.1, y: 24, signals: [{ type: "power", signal: "GND" }], noBreadboard: true }];
        }
        static get styles() {
          return re`
      text {
        font-size: 1px;
        font-family: monospace;
        user-select: none;
      }

      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: white;
        outline: none;
      }
    `;
        }
        render() {
          let { ledPower: t, led13: s, ledRX: i, ledTX: o } = this;
          return O`
      <svg
        width="44.9mm"
        height="17.8mm"
        viewBox="-1.4 0 44.9 17.8"
        font-weight="bold"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <filter id="solderPlate" style="color-interpolation-filters:sRGB;">
            <feTurbulence result="r0" type="fractalNoise" baseFrequency="1" numOctaves="1" />
            <feComposite
              result="r1"
              in="r0"
              in2="SourceGraphic"
              operator="arithmetic"
              k1=".6"
              k2=".6"
              k3="1.2"
              k4=".25"
            />
            <feBlend result="r2" in="r1" in2="SourceGraphic" mode="luminosity" />
            <feComposite result="r3" in="r2" in2="SourceGraphic" operator="in" />
          </filter>
          <pattern id="pins-tqfp-0.5mm" width="1" height=".5" patternUnits="userSpaceOnUse">
            <rect fill="#333" width="1" height=".2" y=".17" />
          </pattern>
          <pattern id="pins-pth-0.75" width="2.54" height="2.54" patternUnits="userSpaceOnUse">
            <circle r=".75" cx="1.27" cy="1.27" fill="#333" filter="url(#solderPlate)" />
            <g stroke="#333" stroke-width=".05" paint-order="stroke fill">
              <circle r=".375" cx="1.27" cy="1.27" fill="#eee" />
            </g>
          </pattern>
          <pattern id="pins-pth-1.00" width="2.54" height="2.54" patternUnits="userSpaceOnUse">
            <circle r=".75" cx="1.27" cy="1.27" fill="#333" filter="url(#solderPlate)" />
            <g stroke="#333" stroke-width=".05" paint-order="stroke fill">
              <circle r=".5" cx="1.27" cy="1.27" fill="#eee" />
            </g>
          </pattern>
          <g id="led-body" fill="#eee">
            <rect x="0" y="0" height="1.2" width="2.6" fill="#333" filter="url(#solderPlate)" />
            <rect x=".6" y="-0.1" width="1.35" height="1.4" stroke="#aaa" stroke-width=".05" />
          </g>
          <filter id="ledFilter" x="-0.8" y="-0.8" height="2.2" width="2.8">
            <feGaussianBlur stdDeviation=".5" />
          </filter>
        </defs>

        <!-- PCB -->
        <g id="pcb" fill="#fff">
          <rect width="43.5" height="17.8" x="0" y="0" fill="#1b7e84" />
          <circle cx="1" cy="1" r=".889" />
          <circle cx="42.42" cy="1" r=".889" />
          <circle cx="42.42" cy="16.6" r=".889" />
          <circle cx="1" cy="16.6" r=".889" />
        </g>

        <!-- silkscreen -->
        <g id="silkscreen" fill="#eee" text-anchor="middle">
          <rect x="30.48" y="0" width="2.54" height="3.2" />
          <rect x="35.56" y="14.6" width="2.54" height="3.2" />
          <g fill="#1b7e84" transform="translate(1.27 1.27)">
            <circle r=".85" cx="30.48" />
            <circle r=".85" cx="35.56" cy="15.24" />
          </g>
          <g transform="translate(1.27 3)">
            <text x="2.54">D12</text>
            <text x="5.08">D11</text>
            <text x="7.62">D10</text>
            <text x="10.16">D9</text>
            <text x="12.7">D8</text>
            <text x="15.24">D7</text>
            <text x="17.78">D6</text>
            <text x="20.32">D5</text>
            <text x="22.86">D4</text>
            <text x="25.4">D3</text>
            <text x="27.94">D2</text>
            <text x="30.48" fill="#1b7e84">GND</text>
            <text x="33.02">RST</text>
            <text x="35.56" font-size="200%">↓</text>
            <text x="35.56" y="1">RX0</text>
            <text x="38.1" font-size="200%">↑</text>
            <text x="38.1" y="1">TX1</text>
          </g>
          <g transform="translate(1.27 15.5)">
            <text x="2.54">D13</text>
            <text x="5.08">3V3</text>
            <text x="7.62">AREF</text>
            <text x="10.16">A0</text>
            <text x="12.7">A1</text>
            <text x="15.24">A2</text>
            <text x="17.78">A3</text>
            <text x="20.32">A4</text>
            <text x="22.86">A5</text>
            <text x="25.4">A6</text>
            <text x="27.94">A7</text>
            <text x="30.48">5V</text>
            <text x="33.02">RST</text>
            <text x="35.56" fill="#1b7e84">GND</text>
            <text x="38.1">VIN</text>
          </g>
          <g transform="rotate(90)">
            <text x="8.7" y="-22.5">RESET</text>
            <text x="5.6" y="-32.2">TX</text>
            <text x="5.6" y="-30.7" font-size="200%">↓</text>
            <text x="7.6" y="-32.2">RX</text>
            <text x="7.6" y="-30.7" font-size="200%">↑</text>
            <text x="9.6" y="-30.7">ON</text>
            <text x="11.6" y="-30.7">L</text>
          </g>
        </g>

        <!-- MCU -->
        <g id="mcu" transform="rotate(45 -2.978 23.39)">
          <g fill="url(#pins-tqfp-0.5mm)" filter="url(#solderPlate)">
            <rect x="-2.65" y="-1.975" width="5.3" height="3.95" />
            <rect x="-2.65" y="-1.975" width="5.3" height="3.95" transform="rotate(90)" />
          </g>
          <rect x="-2.275" y="-2.275" width="4.55" height="4.55" fill="#444" />
          <circle transform="rotate(45)" cx=".012" cy="-2.5" r=".35" fill="#222" />
        </g>

        <!-- pins -->
        <g id="pins" fill="url(#pins-pth-0.75)">
          <g id="pins-pin1" fill="#333" filter="url(#solderPlate)">
            <rect x="${15.5 * 2.54 - 0.875}" y="${0.5 * 2.54 - 0.875}" width="1.75" height="1.75" />
            <rect x="${15.5 * 2.54 - 0.875}" y="${6.5 * 2.54 - 0.875}" width="1.75" height="1.75" />
          </g>
          <rect x="2.54" width="${15 * 2.54}" height="2.54" />
          <rect x="2.54" y="${6 * 2.54}" width="${15 * 2.54}" height="2.54" />
        </g>

        <!-- programming header -->
        <g id="pgm-header" fill="url(#pins-pth-1.00)" stroke="#eee" stroke-width=".1">
          <g id="pgm-pin1" stroke="none" fill="#333" filter="url(#solderPlate)">
            <rect x="${16.5 * 2.54 - 0.875}" y="${4.5 * 2.54 - 0.875}" width="1.75" height="1.75" />
          </g>
          <rect x="${15 * 2.54}" y="${2 * 2.54}" width="${2 * 2.54}" height="${3 * 2.54}" />
        </g>

        <!-- USB mini type B -->
        <g id="usb-mini-b" stroke-width=".1" paint-order="stroke fill">
          <g fill="#333" filter="url(#solderPlate)">
            <rect x=".3" y="3.8" width="1.6" height="9.8" />
            <rect x="5.5" y="3.8" width="1.6" height="9.8" />
            <rect x="7.3" y="7.07" width="1.1" height=".48" />
            <rect x="7.3" y="7.82" width="1.1" height=".48" />
            <rect x="7.3" y="8.58" width="1.1" height=".48" />
            <rect x="7.3" y="9.36" width="1.1" height=".48" />
            <rect x="7.3" y="10.16" width="1.1" height=".48" />
          </g>
          <rect x="-1.4" y="4.8" width="8.9" height="7.8" fill="#999" stroke-width=".26" />
          <rect x="-1.25" y="5" width="8.6" height="7.4" fill="#ccc" stroke="#bbb" />
          <g fill="none" stroke="#333" stroke-width=".26" stroke-linecap="round">
            <path d="m2.6 5.9h-3.3v0.9h3.3m0 3.7h-3.3v0.9h3.3M-0.6 7.6l4.3 0.3v1.5l-4.3 0.3" />
            <path d="m3.3 7.9v1.5" stroke-width="1" stroke-linecap="butt" />
            <path d="m6 6.4v4.5" stroke-width=".35" />
          </g>
        </g>

        <!-- LEDs -->
        <g transform="translate(27.7 5)">
          <use xlink:href="#led-body" />
          ${o && q`<circle cx="1.3" cy=".55" r="1.3" fill="#ff8080" filter="url(#ledFilter)" />`}
        </g>
        <g transform="translate(27.7 7)">
          <use xlink:href="#led-body" />
          ${i && q`<circle cx="1.3" cy=".55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>
        <g transform="translate(27.7 9)">
          <use xlink:href="#led-body" />
          ${t && q`<circle cx="1.3" cy=".55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>
        <g transform="translate(27.7 11)">
          <use xlink:href="#led-body" />
          ${s && q`<circle cx="1.3" cy=".55" r="1.3" fill="#ffff80" filter="url(#ledFilter)" />`}
        </g>

        <!-- reset button -->
        <g stroke-width=".1" paint-order="fill stroke">
          <rect x="24.3" y="6.3" width="1" height="4.8" filter="url(#solderPlate)" fill="#333" />
          <rect x="23.54" y="6.8" width="2.54" height="3.8" fill="#ccc" stroke="#888" />
          <circle
            id="reset-button"
            cx="24.8"
            cy="8.7"
            r="1"
            fill="#eeb"
            stroke="#777"
            tabindex="0"
            @mousedown=${() => this.down()}
            @touchstart=${() => this.down()}
            @mouseup=${() => this.up()}
            @mouseleave=${() => this.leave()}
            @touchend=${() => this.leave()}
            @keydown=${(r) => Ee.includes(r.key) && this.down()}
            @keyup=${(r) => Ee.includes(r.key) && this.up()}
          />
        </g>
      </svg>
    `;
        }
        down() {
          this.resetPressed || (this.resetPressed = true, this.resetButton.style.stroke = "#333", this.dispatchEvent(new CustomEvent("button-press", { detail: "reset" })));
        }
        up() {
          this.resetPressed && (this.resetPressed = false, this.resetButton.style.stroke = "", this.dispatchEvent(new CustomEvent("button-release", { detail: "reset" })));
        }
        leave() {
          this.resetButton.blur(), this.up();
        }
      };
      v0([N()], wt.prototype, "led13", void 0);
      v0([N()], wt.prototype, "ledRX", void 0);
      v0([N()], wt.prototype, "ledTX", void 0);
      v0([N()], wt.prototype, "ledPower", void 0);
      v0([N()], wt.prototype, "resetPressed", void 0);
      v0([xt("#reset-button")], wt.prototype, "resetButton", void 0);
      wt = v0([I("wokwi-arduino-nano")], wt);
    });
    var w0, kt, _l = F(() => {
      g();
      R();
      ee();
      Yn();
      we();
      bt();
      w0 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, kt = class extends T {
        constructor() {
          super(...arguments), this.led13 = false, this.ledRX = false, this.ledTX = false, this.ledPower = false, this.resetPressed = false, this.pinInfo = [{ name: "A5.2", x: 87, y: 9, signals: [Y(5), ve("SCL")] }, { name: "A4.2", x: 97, y: 9, signals: [Y(4), ve("SDA")] }, { name: "AREF", x: 106, y: 9, signals: [] }, { name: "GND.1", x: 115.5, y: 9, signals: [{ type: "power", signal: "GND" }] }, { name: "13", x: 125, y: 9, signals: [ce("SCK")] }, { name: "12", x: 134.5, y: 9, signals: [ce("MISO")] }, { name: "11", x: 144, y: 9, signals: [ce("MOSI"), { type: "pwm" }] }, { name: "10", x: 153.5, y: 9, signals: [ce("SS"), { type: "pwm" }] }, { name: "9", x: 163, y: 9, signals: [{ type: "pwm" }] }, { name: "8", x: 173, y: 9, signals: [] }, { name: "7", x: 189, y: 9, signals: [] }, { name: "6", x: 198.5, y: 9, signals: [{ type: "pwm" }] }, { name: "5", x: 208, y: 9, signals: [{ type: "pwm" }] }, { name: "4", x: 217.5, y: 9, signals: [] }, { name: "3", x: 227, y: 9, signals: [{ type: "pwm" }] }, { name: "2", x: 236.5, y: 9, signals: [] }, { name: "1", x: 246, y: 9, signals: [Te("TX")] }, { name: "0", x: 255.5, y: 9, signals: [Te("RX")] }, { name: "IOREF", x: 131, y: 191.5, signals: [] }, { name: "RESET", x: 140.5, y: 191.5, signals: [] }, { name: "3.3V", x: 150, y: 191.5, signals: [{ type: "power", signal: "VCC", voltage: 3.3 }] }, { name: "5V", x: 160, y: 191.5, signals: [{ type: "power", signal: "VCC", voltage: 5 }] }, { name: "GND.2", x: 169.5, y: 191.5, signals: [{ type: "power", signal: "GND" }] }, { name: "GND.3", x: 179, y: 191.5, signals: [{ type: "power", signal: "GND" }] }, { name: "VIN", x: 188.5, y: 191.5, signals: [{ type: "power", signal: "VCC" }] }, { name: "A0", x: 208, y: 191.5, signals: [Y(0)] }, { name: "A1", x: 217.5, y: 191.5, signals: [Y(1)] }, { name: "A2", x: 227, y: 191.5, signals: [Y(2)] }, { name: "A3", x: 236.5, y: 191.5, signals: [Y(3)] }, { name: "A4", x: 246, y: 191.5, signals: [Y(4), ve("SDA")] }, { name: "A5", x: 255.5, y: 191.5, signals: [Y(5), ve("SCL")] }];
        }
        static get styles() {
          return re`
      text {
        font-size: 2px;
        font-family: monospace;
        user-select: none;
      }

      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: white;
        outline: none;
      }
    `;
        }
        render() {
          let { ledPower: t, led13: s, ledRX: i, ledTX: o } = this;
          return O`
      <svg
        width="72.58mm"
        height="53.34mm"
        version="1.1"
        viewBox="-4 0 72.58 53.34"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <g id="led-body" fill="#eee">
            <rect x="0" y="0" height="1.2" width="2.6" fill="#c6c6c6" />
            <rect x="0.6" y="-0.1" width="1.35" height="1.4" stroke="#aaa" stroke-width="0.05" />
          </g>
        </defs>

        <filter id="ledFilter" x="-0.8" y="-0.8" height="2.2" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>

        ${n0}

        <pattern id="pin-male" width="2.54" height="4.80" patternUnits="userSpaceOnUse">
          <rect ry="0.3" rx="0.3" width="2.12" height="4.80" fill="#565656" />
          <ellipse cx="1" cy="1.13" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
          <ellipse cx="1" cy="3.67" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
        </pattern>

        <pattern id="mcu-leads" width="2.54" height="0.508" patternUnits="userSpaceOnUse">
          <path
            d="M 0.254,0 C 0.114,0 0,0.114 0,0.254 v 0 c 0,0.139 0,0.253 0,0.253 h 1.523 c 0,0 0,-0.114 0,-0.253 v 0 C 1.523,0.114 1.409,0 1.269,0 Z"
            fill="#ddd"
          />
        </pattern>

        <!-- PCB -->
        <path
          d="m0.999 0a1 1 0 0 0-0.999 0.999v51.34a1 1 0 0 0 0.999 0.999h64.04a1 1 0 0 0 0.999-0.999v-1.54l2.539-2.539v-32.766l-2.539-2.539v-11.43l-1.524-1.523zm14.078 0.835h0.325l0.212 0.041h0l0.105 0.021 0.300 0.124 0.270 0.180 0.229 0.229 0.180 0.270 0.017 0.042 0.097 0.234 0.01 0.023 0.050 0.252 0.013 0.066v0.325l-0.063 0.318-0.040 0.097-0.083 0.202-0 0.001-0.180 0.270-0.229 0.229-0.270 0.180-0.300 0.124-0.106 0.020-0.212 0.042h-0.325l-0.212-0.042-0.106-0.020-0.300-0.124-0.270-0.180-0.229-0.229-0.180-0.270-0 -0.001-0.083-0.202-0.040-0.097-0.063-0.318v-0.325l0.013-0.066 0.050-0.252 0.01-0.023 0.097-0.234 0.017-0.042 0.180-0.270 0.229-0.229 0.270-0.180 0.300-0.124 0.105-0.021zm50.799 15.239h0.325l0.212 0.042 0.105 0.021 0.300 0.124 0.270 0.180 0.229 0.229 0.180 0.270 0.014 0.035 0.110 0.264 0.01 0.051 0.053 0.267v0.325l-0.03 0.152-0.033 0.166-0.037 0.089-0.079 0.191-0 0.020-0.180 0.270-0.229 0.229-0.270 0.180-0.071 0.029-0.228 0.094-0.106 0.021-0.212 0.042h-0.325l-0.212-0.042-0.106-0.021-0.228-0.094-0.071-0.029-0.270-0.180-0.229-0.229-0.180-0.270-0 -0.020-0.079-0.191-0.036-0.089-0.033-0.166-0.030-0.152v-0.325l0.053-0.267 0.010-0.051 0.109-0.264 0.014-0.035 0.180-0.270 0.229-0.229 0.270-0.180 0.300-0.124 0.105-0.021zm0 27.94h0.325l0.180 0.036 0.138 0.027 0.212 0.087 0.058 0.024 0.029 0.012 0.270 0.180 0.229 0.229 0.180 0.270 0.124 0.300 0.063 0.319v0.325l-0.063 0.318-0.124 0.300-0.180 0.270-0.229 0.229-0.270 0.180-0.300 0.124-0.106 0.021-0.212 0.042h-0.325l-0.212-0.042-0.105-0.021-0.300-0.124-0.270-0.180-0.229-0.229-0.180-0.270-0.124-0.300-0.063-0.318v-0.325l0.063-0.319 0.124-0.300 0.180-0.270 0.229-0.229 0.270-0.180 0.029-0.012 0.058-0.024 0.212-0.087 0.137-0.027zm-52.07 5.080h0.325l0.212 0.041 0.106 0.021 0.300 0.124 0.270 0.180 0.229 0.229 0.121 0.182 0.058 0.087h0l0.114 0.275 0.01 0.023 0.063 0.318v0.325l-0.035 0.179-0.027 0.139-0.01 0.023-0.114 0.275h-0l-0.180 0.270-0.229 0.229-0.270 0.180-0.300 0.124-0.106 0.020-0.212 0.042h-0.325l-0.212-0.042-0.105-0.020-0.300-0.124-0.270-0.180-0.229-0.229-0.180-0.270-0.114-0.275-0.01-0.023-0.027-0.139-0.036-0.179v-0.325l0.063-0.318 0.01-0.023 0.114-0.275 0.058-0.087 0.121-0.182 0.229-0.229 0.270-0.180 0.300-0.124 0.105-0.021z"
          fill="#2b6b99"
        />

        <!-- reset button -->
        <rect x="3.816" y="1.4125" width="6.2151" height="6.0268" fill="#9b9b9b" />
        <g fill="#e6e6e6">
          <rect x="2.1368" y="1.954" width="1.695" height=".84994" />
          <rect x="2.121" y="3.8362" width="1.695" height=".84994" />
          <rect x="2.0974" y="5.8608" width="1.695" height=".84994" />
          <rect x="10.031" y="6.0256" width="1.695" height=".84994" />
          <rect x="10.008" y="1.9528" width="1.695" height=".84994" />
        </g>
        <circle
          id="reset-button"
          cx="6.9619"
          cy="4.5279"
          r="1.5405"
          fill="#960000"
          stroke="#777"
          stroke-width="0.15"
          tabindex="0"
          @mousedown=${() => this.down()}
          @touchstart=${() => this.down()}
          @mouseup=${() => this.up()}
          @mouseleave=${() => this.leave()}
          @touchend=${() => this.leave()}
          @keydown=${(r) => Ee.includes(r.key) && this.down()}
          @keyup=${(r) => Ee.includes(r.key) && this.up()}
        />

        <!-- USB Connector -->
        <g style="fill:#b3b2b2;stroke:#b3b2b2;stroke-width:0.010">
          <ellipse cx="3.84" cy="9.56" rx="1.12" ry="1.03" />
          <ellipse cx="3.84" cy="21.04" rx="1.12" ry="1.03" />
          <g fill="#000">
            <rect width="11" height="11.93" x="-0.05" y="9.72" rx="0.2" ry="0.2" opacity="0.24" />
          </g>
          <rect x="-4" y="9.37" height="11.85" width="14.46" />
          <rect x="-4" y="9.61" height="11.37" width="14.05" fill="#706f6f" />
          <rect x="-4" y="9.71" height="11.17" width="13.95" fill="#9d9d9c" />
        </g>

        <!-- Power jack -->
        <g stroke-width=".254" fill="black">
          <path
            d="m-2.58 48.53v2.289c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-2.289z"
            fill="#252728"
            opacity=".3"
          />
          <path
            d="m11.334 42.946c0-0.558-0.509-1.016-1.132-1.016h-10.043v9.652h10.043c0.622 0 1.132-0.457 1.132-1.016z"
            opacity=".3"
          />
          <path
            d="m-2.072 40.914c-0.279 0-0.507 0.204-0.507 0.454v8.435c0 0.279 0.228 0.507 0.507 0.507h1.722c0.279 0 0.507-0.228 0.507-0.507v-8.435c0-0.249-0.228-0.454-0.507-0.454z"
          />
          <path
            d="m-2.58 48.784v1.019c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-1.019z"
            opacity=".3"
          />
          <path
            d="m11.334 43.327c0.139 0 0.254 0.114 0.254 0.254v4.064c0 0.139-0.114 0.254-0.254 0.254"
          />
          <path
            d="m11.334 42.438c0-0.558-0.457-1.016-1.016-1.016h-10.16v8.382h10.16c0.558 0 1.016-0.457 1.016-1.016z"
          />
          <path
            d="m10.064 49.804h-9.906v-8.382h1.880c-1.107 0-1.363 1.825-1.363 3.826 0 1.765 1.147 3.496 3.014 3.496h6.374z"
            opacity=".3"
          />
          <rect x="10.064" y="41.422" width=".254" height="8.382" fill="#ffffff" opacity=".2" />
          <path
            d="m10.318 48.744v1.059c0.558 0 1.016-0.457 1.016-1.016v-0.364c0 0.313-1.016 0.320-1.016 0.320z"
            opacity=".3"
          />
        </g>

        <!-- Pin Headers -->
        <g transform="translate(17.497 1.27)">
          <rect width="${0.38 + 2.54 * 10}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(44.421 1.27)">
          <rect width="${0.38 + 2.54 * 8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(26.641 49.53)">
          <rect width="${0.38 + 2.54 * 8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(49.501 49.53)">
          <rect width="${0.38 + 2.54 * 6}" height="2.54" fill="url(#pins-female)"></rect>
        </g>

        <!-- MCU -->
        <g>
          <path
            d="m64.932 41.627h-36.72c-0.209 0-0.379-0.170-0.379-0.379v-8.545c0-0.209 0.170-0.379 0.379-0.379h36.72c0.209 0 0.379 0.170 0.379 0.379v8.545c0 0.209-0.169 0.379-0.379 0.379z"
            fill="#292c2d"
          />
          <path
            d="m65.019 40.397c0 0.279-0.228 0.508-0.508 0.508h-35.879c-0.279 0-0.507 0.025-0.507-0.254v-6.338c0-0.279 0.228-0.508 0.507-0.508h35.879c0.279 0 0.508 0.228 0.508 0.508z"
            opacity=".3"
          />
          <path
            d="m65.019 40.016c0 0.279-0.228 0.508-0.508 0.508h-35.879c-0.279 0-0.507 0.448-0.507-0.508v-6.084c0-0.279 0.228-0.508 0.507-0.508h35.879c0.279 0 0.508 0.228 0.508 0.508z"
            fill="#3c4042"
          />
          <rect
            transform="translate(29.205, 32.778)"
            fill="url(#mcu-leads)"
            height="0.508"
            width="35.56"
          ></rect>
          <rect
            transform="translate(29.205, 41.159) scale(1 -1)"
            fill="url(#mcu-leads)"
            height="0.508"
            width="35.56"
          ></rect>
          <g fill="#252728">
            <circle cx="33.269" cy="36.847" r="1" />
            <circle cx="59.939" cy="36.847" r="1" />
            <path d="M65 38.05a1.13 1.13 0 010-2.26v2.27z" />
          </g>
        </g>

        <!-- Programming Headers -->
        <g transform="translate(14.1 4.4)">
          <rect width="7" height="4.80" fill="url(#pin-male)" />
        </g>

        <g transform="translate(63 27.2) rotate(270 0 0)">
          <rect width="7" height="4.80" fill="url(#pin-male)" />
        </g>

        <!-- LEDs -->
        <g transform="translate(57.3, 16.21)">
          <use xlink:href="#led-body" />
          ${t && q`<circle cx="1.3" cy="0.55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff">
          <tspan x="60.88" y="17.5">ON</tspan>
        </text>

        <g transform="translate(26.87,11.69)">
          <use xlink:href="#led-body" />
          ${s && q`<circle cx="1.3" cy="0.55" r="1.3" fill="#ff8080" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26.9, 16.2)">
          <use xlink:href="#led-body" />
          ${o && q`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26.9, 18.5)">
          <use xlink:href="#led-body" />
          ${i && q`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff" style="text-anchor: end">
          <tspan x="26.5" y="13">L</tspan>
          <tspan x="26.5" y="17.5">TX</tspan>
          <tspan x="26.5" y="19.8">RX</tspan>
          <tspan x="26.5" y="20">&#160;</tspan>
        </text>

        <!-- Pin Labels -->
        <rect x="28.27" y="10.34" width="36.5" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="40.84" y="9.48">DIGITAL (PWM ~)</tspan>
        </text>
        <text
          transform="translate(22.6 4) rotate(270 0 0)"
          fill="#fff"
          style="font-size: 2px; text-anchor: end; font-family: monospace"
        >
          <tspan x="0" dy="2.54">AREF</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">13</tspan>
          <tspan x="0" dy="2.54">12</tspan>
          <tspan x="0" dy="2.54">~11</tspan>
          <tspan x="0" dy="2.54">~10</tspan>
          <tspan x="0" dy="2.54">~9</tspan>
          <tspan x="0" dy="2.54">8</tspan>
          <tspan x="0" dy="4.08">7</tspan>
          <tspan x="0" dy="2.54">~6</tspan>
          <tspan x="0" dy="2.54">~5</tspan>
          <tspan x="0" dy="2.54">4</tspan>
          <tspan x="0" dy="2.54">~3</tspan>
          <tspan x="0" dy="2.54">2</tspan>
          <tspan x="0" dy="2.54">TX→1</tspan>
          <tspan x="0" dy="2.54">RX←0</tspan>
          <tspan x="0" dy="2.54">&#160;</tspan>
        </text>

        <rect x="33.90" y="42.76" width="12.84" height="0.16" fill="#fff"></rect>
        <rect x="49.48" y="42.76" width="14.37" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="41" y="44.96">POWER</tspan>
          <tspan x="53.5" y="44.96">ANALOG IN</tspan>
        </text>
        <text transform="translate(29.19 49) rotate(270 0 0)" fill="#fff" style="font-weight: 700">
          <tspan x="0" dy="2.54">IOREF</tspan>
          <tspan x="0" dy="2.54">RESET</tspan>
          <tspan x="0" dy="2.54">3.3V</tspan>
          <tspan x="0" dy="2.54">5V</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">Vin</tspan>
          <tspan x="0" dy="4.54">A0</tspan>
          <tspan x="0" dy="2.54">A1</tspan>
          <tspan x="0" dy="2.54">A2</tspan>
          <tspan x="0" dy="2.54">A3</tspan>
          <tspan x="0" dy="2.54">A4</tspan>
          <tspan x="0" dy="2.54">A5</tspan>
        </text>

        <!-- Logo -->
        <path
          style="fill:none;stroke:#fff;stroke-width:1.03"
          d="m 34.21393,12.01079 c -1.66494,-0.13263 -3.06393,1.83547 -2.37559,3.36182 0.66469,1.65332 3.16984,2.10396 4.36378,0.77797 1.15382,-1.13053 1.59956,-2.86476 3.00399,-3.75901 1.43669,-0.9801 3.75169,-0.0547 4.02384,1.68886 0.27358,1.66961 -1.52477,3.29596 -3.15725,2.80101 -1.20337,-0.27199 -2.06928,-1.29866 -2.56193,-2.37788 -0.6046,-1.0328 -1.39499,-2.13327 -2.62797,-2.42367 -0.2191,-0.0497 -0.44434,-0.0693 -0.66887,-0.0691 z"
        />
        <path
          style="fill:none;stroke:#fff;stroke-width:0.56"
          d="m 39.67829,14.37519 h 1.75141 m -0.89321,-0.8757 v 1.7514 m -7.30334,-0.8757 h 2.10166"
        />
        <text x="31" y="20.2" style="font-size:2.8px;font-weight:bold;line-height:1.25;fill:#fff">
          ARDUINO
        </text>

        <rect
          style="fill:none;stroke:#fff;stroke-width:0.1;stroke-dasharray:0.1, 0.1"
          width="11"
          height="5.45"
          x="45.19"
          y="11.83"
          rx="1"
          ry="1"
        />

        <text x="46.5" y="16" style="font-size:5px; line-height:1.25" fill="#fff">UNO</text>
      </svg>
    `;
        }
        down() {
          this.resetPressed || (this.resetPressed = true, this.resetButton.style.stroke = "#333", this.dispatchEvent(new CustomEvent("button-press", { detail: "reset" })));
        }
        up() {
          this.resetPressed && (this.resetPressed = false, this.resetButton.style.stroke = "", this.dispatchEvent(new CustomEvent("button-release", { detail: "reset" })));
        }
        leave() {
          this.resetButton.blur(), this.up();
        }
      };
      w0([N()], kt.prototype, "led13", void 0);
      w0([N()], kt.prototype, "ledRX", void 0);
      w0([N()], kt.prototype, "ledTX", void 0);
      w0([N()], kt.prototype, "ledPower", void 0);
      w0([N()], kt.prototype, "resetPressed", void 0);
      w0([xt("#reset-button")], kt.prototype, "resetButton", void 0);
      kt = w0([I("wokwi-arduino-uno")], kt);
    });
    var Tt, N3, C3, Y1, J1, Ol, Tl, rt, Ll = F(() => {
      g();
      R();
      ee();
      _t();
      Tt = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, N3 = 60, C3 = 77, Y1 = 9, J1 = 4.7, Ol = 9, Tl = 5, rt = class extends T {
        constructor() {
          super(...arguments), this.outerHandLength = 30, this.outerHandAngle = 0, this.outerHandColor = "gold", this.outerHandShape = "plain", this.innerHandLength = 30, this.innerHandAngle = 0, this.innerHandColor = "silver", this.innerHandShape = "plain", this.handMap = { outerPlainHand: (t) => ({ xOff: Y1, yOff: Y1, path: `m 0 0 c 0 5 4 9 9 9 c 3.3 0 6.1 -1.7 7.7 -4.3 h 24.9 h ${t} c 1.4 -1.5 1.9 -3.6 1.8 -4.7 c 0 -1.4 -0.4 -3.2 -1.9 -4.6 h -${t} h -24.8 c -1.6 -2.7 -4.5 -4.4 -7.8 -4.4 c -5 0 -9 4.1 -9 9 z m 3.5 0 c 0 -3 2.4 -5.4 5.5 -5.4 s 5.5 2.4 5.5 5.4 s -2.5 5.4 -5.5 5.4 s -5.5 -2.4 -5.5 -5.4 z` }), outerArrowHand: (t) => ({ xOff: Y1, yOff: Y1, path: `m 0 0 c 0 5 4 9 9 9 c 3.89 0 7.16 -2.42 8.43 -5.85 c 0.3 -0.58 0.78 -1.16 1.27 -1.45 c 0.6 -0.3 1.29 -0.4 1.99 -0.2 c 0 0 0 0 0 0 h 0.01 l 0.9 3.3 h 20 l ${t} -4.7 l -${t} -4.9 h -20.138 l -0.9 3.3 c -0.7 0.2 -1.4 0.1 -2 -0.2 c -0.6 -0.3 -1.1 -0.8 -1.3 -1.5 c 0 0 -0.01 0.02 -0.02 0.02 c -1.38 -3.72 -4.38 -5.72 -8.38 -5.72 c -5 0 -9 4 -9 9 z m 3.5 0 c 0 -3.1 2.5 -5.5 5.5 -5.5 s 5.5 2.5 5.5 5.5 s -2.5 5.5 -5.5 5.5 s -5.5 -2.5 -5.5 -5.5 z` }), outerOrnateHand: () => ({ xOff: Ol, yOff: Ol, path: "m 0 0 c 0 5 4 9 9 9 c 4.951 0.028 9.683 -3.101 9.6 -7.6 c 0 0 1.1 1.4 3.3 1.2 c -0.2 1 0.3 1.2 0.3 1.2 c 0.6 -1.5 6.4 -6.3 8.6 -0.3 c -3.1 -0.3 -1.8 3.8 0.5 1.6 c 0 0 0.9 2.3 4 2.1 c -0.8 1.7 3.1 2.1 1.7 -0.4 c 0 0 2.7 -1 2.3 -3.9 c 0 0 0.8 0.6 2.6 0.6 c 2.7 0.2 6.2 -3.7 16 -2.9 l 0.6 -0.7 l -0.6 -0.8 c -8.9 0.7 -13 -2.3 -16 -3 c -1.9 0 -2.5 0.8 -2.5 0.8 c 0 0 0.3 -2.6 -2.5 -4.1 c 0.8 -0.8 0 -1.6 -0.8 -1.6 c -0.5 0 -1 0.4 -0.8 1.5 c 0 0 -2.8 -0.8 -4 2.1 c 0 0 -1.4 -2 -2.5 0.3 c 0.2 0.5 0 0.9 0.8 1.2 c 0.2 0.3 1.2 -0.2 1.2 -0.2 c 0 0 -0.6 3.2 -3.9 3 c 0 0 -2.7 0.1 -4.8 -3.3 c -0.3 0.5 -0.3 0.7 -0.3 0.7 v 0.7 c 0 0 -2.1 -0.4 -3.4 1.2 c -0.06 -4.37 -4.449 -7.347 -9.41 -7.385 c -5 0 -9 4 -9 9 z m 44 -2.2 c 2.1 1.2 4.1 1.5 4.1 1.5 c -0.4 0.7 -0.5 0.7 0 1.6 c 0 0 -2.6 0.2 -4.1 1.4 c 0 0 0.2 -1.7 -0.6 -2.2 c 1 -0.6 0.6 -2.2 0.6 -2.2 z m -2.3 -0.5 c 1.3 0.1 1.6 1.1 1.6 1.1 c 0.1 0.4 -1.2 0.8 -1.1 1.1 l 0.3 0.5 l -0.2 0.6 c 0 0.3 0.6 0.4 1.2 1 c -0.5 0.6 -0.5 1.3 -2.1 1.3 c -1.1 0 -3.1 -2.5 -4.2 -2.9 c 1.1 -0.1 2.5 -2.8 4.5 -2.8 z m -10.8 0.9 c 0.5 1 2 1.9 2 1.9 c -1.4 0.7 -2 1.7 -2 1.7 c -1 -1.2 -2.2 -1.9 -2.2 -1.9 c 1.3 -0.6 2.2 -1.8 2.2 -1.8 z m -10.1 0.4 c 1.4 0 1.5 1.1 3.656 1.552 c -2 0.3 -2.4 1.5 -3.6 1.4 c -1.5 -0.1 -1.6 -1.3 -1.6 -1.3 c 0 0 -0.2 -1.5 1.6 -1.6 c 0 0 0 0 0.1 0 z m 14.1 2.1 c 3.1 0.1 3.1 3.2 3.1 3.2 c -0.3 1.7 -2.5 2.6 -2.5 2.6 c -2.5 0.2 -3.3 -1.5 -3.3 -1.5 c 0 0 1.4 0.6 1.8 -1 c -0.4 -2 -2.2 -0.8 -2.2 -0.8 c 0.3 -2.3 3 -2.5 3 -2.5 z" }), innerPlainHand: (t) => ({ xOff: J1, yOff: J1, path: `m 0 0 c 0 2.6 2.1 4.7 4.7 4.7 c 1.3 0 1.3 0 2.4 -0.4 h 2 h 27.7 h ${t} c 1.2 -1.2 1.8 -3.3 1.8 -4.3 c 0 -1 -0.7 -3.3 -1.9 -4.2 h -${t} h -27.7 h -1.9 c -0.2 0 -1.3 -0.5 -2.6 -0.5 c -2.6 0 -4.7 2.1 -4.7 4.7 z m 2.7 0 c 0 -1.1 0.9 -2 2 -2 s 2 0.9 2 2 s -0.9 2 -2 2 s -2 -0.9 -2 -2 z` }), innerArrowHand: (t) => ({ xOff: J1, yOff: J1, path: `m 0 0 c 0 2.6 2.1 4.7 4.7 4.7 c 1.37 0 2.59 -0.59 3.44 -1.52 c 0.7 -0.7 1.5 -1.2 2.5 -1.5 s 2 -0.3 2.9 -0.1 l 0.46 3.37 l ${t}.44 -4.96 l -${t}.34 -5.03 l -0.75 3.53 c -0.81 0.1 -1.81 0.1 -2.71 -0.2 c -1 -0.3 -1.8 -0.8 -2.5 -1.5 c -0.86 -0.93 -2.08 -1.52 -3.44 -1.52 c -2.6 0 -4.7 2.1 -4.7 4.7 z m 2.7 0 c 0 -1.1 0.9 -2 2 -2 s 2 0.9 2 2 s -0.9 2 -2 2 s -2 -0.9 -2 -2 z` }), innerOrnateHand: () => ({ xOff: Tl, yOff: Tl, path: "m 0 0 c 0 5 5 5 5 5 c 5 0 4.6565 -5.696 5 -2.6 l 0.028 1.101 l 1.4525 0.016 l 0.55 -1.5 c 0 0 1.05 1.55 3.3 1.75 c 2.35 0.05 3.2 -0.85 3.2 -0.85 l 0.05 0.75 l 0.95 -0.05 l -0.05 1 l 4 -2.4 c 0.4 1.35 1.75 1.5 1.75 1.5 c 0.65 0.1 1.85 -0.95 1.85 -0.95 l 0.7 1.45 l 1 -1.75 l 1 1 l 0.35 -1.45 c 2.4 1.45 4.15 1.2 4.15 1.2 c 2.95 -0.1 3.9 -1.05 6.6 -1.95 c 4.85 -0.7 10.3 -0.1 10.3 -0.1 l -0.25 1.65 l 3.85 -1.45 l 15.2 -0.3 l 0.45 -0.4 l -0.55 -0.4 l -15.4 -0.25 l -3.6 -1.55 l 0.4 1.8 c 0 0 -4.75 -0.85 -10.1 -0.25 l -0.25 -1.05 l -1.05 0.85 c 0 0 0.45 -2.2 0.25 -3.8 c -1.15 2.55 -1.95 6.25 -6.45 6.3 c -4.4 -0.35 -5.7 -4.05 -5.7 -4.05 l -0.45 1 l -0.5 -0.5 l -0.55 0.75 c 0 0 -0.85 -0.6 -2.35 -0.75 c -1.85 0.15 -2.35 0.45 -2.35 0.45 l -0.25 -1.45 l -1.2 1.25 l -0.5 -0.8 l -1.05 1.05 l -0.6 -0.85 c -0.6 -0.45 -1.15 -0.55 -1.75 -0.3 c 0 0 -0.6 0.25 -0.8 0.75 c 0 0 -0.45 -0.7 -1.2 -0.85 c -0.75 -0.05 -2.3 1.3 -2.3 1.3 l -0.6175 -2.289 l -1.469 -0.032 l -0.0165 1.2265 c -0.3785 2.4515 0.0485 -3.212 -5.036 -3.228 c -4 0 -5.004 2.518 -5 5 z m 13.25 -1.2 c 0 0 0.15 1.3 1.05 1.3 c 0 0 0.5 -0.25 0.7 -0.8 c 0 0 0.35 0.85 0.75 0.9 c 0.9 -0.1 0.85 -1.25 1.15 -1.3 c 0 0 0.9 0.35 0.9 2.15 c 0 0 -0.6 1.7 -3 1.65 c 0 0 -2.05 -0.15 -2.55 -1.95 c 0 0 -0.15 -1.5 0.95 -2 z m 10.5 0.55 c 1.05 0 1.4 0.25 1.4 0.25 c 0.75 0.45 1 1.2 1 1.2 c 0.05 1.6 -0.85 1.55 -1.65 1.6 c 0 0 -0.95 -0.35 -1.3 -1.35 l -3.1 1.75 c 0 0 0.45 -2.5 2.8 -3.45 c 0.35 -0.05 0.6 -0.05 0.85 -0.05 z" }) };
        }
        get pinInfo() {
          let t = (s) => ({ x: 45, y: (28.9 + s * 2.54) * 3.78 });
          return [{ name: "A1-", ...t(0), number: 1, signals: [] }, { name: "A1+", ...t(1), number: 2, signals: [] }, { name: "B1+", ...t(2), number: 3, signals: [] }, { name: "B1-", ...t(3), number: 4, signals: [] }, { name: "A2-", ...t(4), number: 5, signals: [] }, { name: "A2+", ...t(5), number: 6, signals: [] }, { name: "B2+", ...t(6), number: 7, signals: [] }, { name: "B2-", ...t(7), number: 8, signals: [] }];
        }
        cap(t) {
          return t.charAt(0).toUpperCase() + t.slice(1);
        }
        constrain(t, s, i) {
          return Math.max(s, Math.min(t, i));
        }
        handPath(t, s, i) {
          let o = this.handMap[t + this.cap(s) + "Hand"];
          return o === void 0 && (o = this.handMap[t + "PlainHand"]), o(i);
        }
        render() {
          let t = this.constrain(this.innerHandLength, 20, 70), s = this.constrain(this.outerHandLength, 20, 70), i = this.handPath("inner", this.innerHandShape, t), o = this.handPath("outer", this.outerHandShape, s), r = N3, l = C3;
          return O` <svg
      xmlns="http://www.w3.org/2000/svg"
      width="56mm"
      height="67.5mm"
      viewBox="0 0 212 255"
    >
      <defs>
        <style>
          .cls-1 {
            fill: #939598;
          }
          .cls-2 {
            fill: #d2d2d2;
          }
          .cls-3 {
            fill: #808285;
          }
          .cls-4 {
            fill: #ed1f24;
          }
          .cls-5 {
            fill: #70bf44;
          }
          .cls-6 {
            fill: #414042;
          }
          .cls-h {
            fill: 'blue';
            stroke: #000;
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-width: 0.1px;
            transform-box: fill-box;
          }
        </style>
        <linearGradient id="hole-gradient">
          <stop stop-color="#4f4f4f" offset="-25%" />
          <stop stop-color="grey" offset="75%" />
        </linearGradient>
      </defs>
      <g transform="translate(45 30)">
        <!-- pins - translate to top of base, between holes -->
        <g transform="scale(${3.78}) translate(2 20.5) ">
          <path id="pin-1" class="cls-3" d="m 0 0 h -2 c -0.5 0.5 -0.5 0.5 0 1 h 2 z" />
          <use href="#pin-1" y="2.54" />
          <use href="#pin-1" y="5.08" />
          <use href="#pin-1" y="7.62" />
          <use href="#pin-1" y="10.16" />
          <use href="#pin-1" y="12.70" />
          <use href="#pin-1" y="15.24" />
          <use href="#pin-1" y="17.78" />
        </g>

        <!-- scaled body -->
        <g>
          <!-- base -->
          <path
            class="cls-6"
            d="m 42.81 0 c -21.15 6.64 -37 25.23 -39.61 47.87 c -1.87 1.6 -3.08 3.95 -3.08 6.61 c 0 2.67 1.21 5.01 3.08 6.61 c 0.33 2.84 0.89 5.6 1.63 8.31 l 0 88.29 c -0.69 2.57 -1.23 5.2 -1.56 7.89 c -1.97 1.6 -3.27 4.01 -3.27 6.76 c 0 2.75 1.25 5.09 3.19 6.69 c 2.49 22.4 17.95 40.81 38.68 47.73 l 36.12 0 c 20.57 -6.87 35.96 -25.09 38.63 -47.27 c 2.08 -1.6 3.44 -4.08 3.44 -6.89 c 0 -2.81 -1.36 -5.31 -3.44 -6.89 c -0.35 -2.91 -0.93 -5.73 -1.71 -8.49 l 0 -87.35 c 0.77 -2.76 1.35 -5.59 1.71 -8.49 c 2.08 -1.6 3.44 -4.08 3.44 -6.89 c 0 -2.81 -1.36 -5.31 -3.44 -6.89 c -2.72 -22.52 -18.52 -40.96 -39.57 -47.59 l -34.23 0 z"
          />

          <!-- ribs -->
          <g>
            <path
              class="cls-3"
              d="M 62.89 0.01 l -5.96 0 l 0 29.99 c -1.17 0.25 -2.26 0.67 -3.32 1.17 l -13.17 -16.82 c -1.008 -1.717 -2.824 -3.461 -4.943 -2.697 c -1.398 0.505 -1.946 1.096 -1.423 4.207 l 0.006 0.01 l 14.77 18.86 c -1.36 1.51 -2.4 3.27 -3.06 5.22 l -39.71 -4.28 c -0.67 1.89 -1.24 3.82 -1.69 5.8 l 40.6 4.37 c 0.06 1.19 0.28 2.33 0.61 3.43 l -40.79 22.6 l 0 6.81 l 18.6 -10.32 l 0 42.07 l -18.6 0 l 0 5.96 l 18.6 0 l 0 41.9 l -18.58 -10.36 l 0 6.82 l 40.81 22.72 c -0.36 1.13 -0.59 2.32 -0.67 3.54 l -40.64 4.56 c 0.46 1.98 1.03 3.91 1.7 5.8 l 39.7 -4.45 c 0.64 1.91 1.64 3.61 2.94 5.11 l -14.06 18.38 l 0.04 0.04 c -0.34 0.51 -0.58 1.1 -0.58 1.75 c 0 1.77 1.44 3.2 3.2 3.2 c 1.6 0 2.88 -1.2 3.1 -2.75 l 13 -17 c 1.12 0.56 2.3 1.03 3.56 1.3 l 0 29.53 l 5.96 0 l 0 -29.44 c 1.35 -0.24 2.63 -0.68 3.83 -1.27 l 13.25 16.92 c 0.24 1.52 1.51 2.71 3.11 2.71 c 1.77 0 3.2 -1.44 3.2 -3.2 c 0 -1.05 -0.53 -1.95 -1.32 -2.52 l 0.13 -0.11 l -13.6 -17.37 c 1.31 -1.47 2.34 -3.16 3 -5.04 l 39.34 4.24 c 0.66 -1.89 1.24 -3.83 1.69 -5.8 l -40.17 -4.33 c -0.07 -1.4 -0.34 -2.74 -0.76 -4.02 l 40.33 -22.37 l 0 -6.81 l -18.8 10.42 l 0 -90.26 l 18.8 10.46 l 0 -6.81 l -40.27 -22.41 c 0.34 -1.08 0.56 -2.22 0.66 -3.39 l 40.22 -4.51 c -0.45 -1.97 -1.04 -3.9 -1.69 -5.8 l -39.25 4.4 c -0.7 -2.12 -1.82 -4.05 -3.31 -5.65 l 13 -17.01 c 1.16 -0.48 1.99 -1.63 1.99 -2.96 c 0 -1.78 -1.44 -3.2 -3.2 -3.2 c -1.08 0 -1.99 0.57 -2.58 1.38 l -0.02 -0.02 l -14.02 18.33 c -1.12 -0.51 -2.32 -0.89 -3.56 -1.12 l 0 -29.91 z m 27.27 116.38 l 0 45.41 l -18.53 10.28 c -2.23 -2.57 -5.27 -4.4 -8.75 -5.03 l 0 -38.57 c 6.17 -1.12 11.05 -5.93 12.24 -12.09 z m -45 0 c 1.16 6 5.81 10.74 11.77 12.01 l 0 38.72 c -3.37 0.72 -6.28 2.59 -8.42 5.13 l -18.66 -10.38 l 0 -45.5 l 15.31 0 z m -15.31 -5.96 l 0 -45.63 l 18.51 -10.27 c 2.15 2.64 5.12 4.58 8.57 5.31 l 0 2.56 c -7.02 1.37 -12.33 7.55 -12.33 14.97 c 0 7.43 5.31 13.62 12.33 14.98 l 0 6.2 c -5.9 1.26 -10.56 5.93 -11.76 11.88 z m 45.26 0 c -1.24 -6.1 -6.1 -10.84 -12.23 -11.95 l 0 -6.13 c 6.99 -1.4 12.27 -7.58 12.27 -14.98 c 0 -7.4 -5.27 -13.57 -12.27 -14.97 l 0 -2.49 c 3.57 -0.66 6.67 -2.56 8.91 -5.23 l 18.36 10.23 l 0 45.52 l -15.06 0 z"
            />
          </g>

          <!-- holes -->
          <g>
            <g>
              <circle cx="4" cy="54.25" r="6.5" class="cls-1" />
              <circle cx="4" cy="54.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
            <g>
              <circle cx="4" cy="172.25" r="6.5" class="cls-1" />
              <circle cx="4" cy="172.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
            <g>
              <circle cx="115" cy="54.25" r="6.5" class="cls-1" />
              <circle cx="115" cy="54.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
            <g>
              <circle cx="115" cy="172.25" r="6.5" class="cls-1" />
              <circle cx="115" cy="172.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
          </g>

          <!-- outer ('hours') hand -->
          <g>
            <path
              class="cls-h"
              transform="
                translate(${r} ${l + o.yOff})   
                rotate(${270 + this.outerHandAngle}) 
                translate(-${o.xOff}, -${o.yOff})"
              fill="${this.outerHandColor}"
              d="${o.path}"
            />
          </g>

          <!-- inner ('minutes') hand -->
          <g>
            <path
              class="cls-h"
              transform="
                  translate(${r} ${l + i.yOff})
                  rotate(${270 + this.innerHandAngle}) 
                  translate(-${i.xOff}, -${i.yOff})"
              fill="${this.innerHandColor}"
              d="${i.path}"
            />
          </g>
        </g>
      </g>
    </svg>`;
        }
      };
      Tt([N()], rt.prototype, "outerHandLength", void 0);
      Tt([N({ type: Number })], rt.prototype, "outerHandAngle", void 0);
      Tt([N()], rt.prototype, "outerHandColor", void 0);
      Tt([N()], rt.prototype, "outerHandShape", void 0);
      Tt([N()], rt.prototype, "innerHandLength", void 0);
      Tt([N({ type: Number })], rt.prototype, "innerHandAngle", void 0);
      Tt([N()], rt.prototype, "innerHandColor", void 0);
      Tt([N()], rt.prototype, "innerHandShape", void 0);
      rt = Tt([I("wokwi-biaxial-stepper")], rt);
    });
    var ir, Y0, Il = F(() => {
      g();
      R();
      ee();
      we();
      ir = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, Y0 = class extends T {
        constructor() {
          super(...arguments), this.led1 = false, this.led2 = false, this.pinInfo = [{ name: "AOUT", y: 11, x: 0, number: 1, signals: [] }, { name: "GND", y: 20.5, x: 0, number: 2, signals: [ge()] }, { name: "VCC", y: 30.5, x: 0, number: 3, signals: [xe()] }, { name: "DOUT", y: 40.5, x: 0, number: 4, signals: [] }];
        }
        render() {
          let { led2: t, led1: s } = this;
          return O`
      <svg
        width="37.056mm"
        height="13.346mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 140 50.4"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <pattern id="pin-pattern" height="3.6" width="14" patternUnits="userSpaceOnUse">
            <path
              d="m5.09 1.3c0-0.618-0.502-1.12-1.12-1.12h-3.97v2.6h3.97c0.618 0 1.12-0.502 1.12-1.12z"
              fill="#eaecec"
            />
            <path
              d="m5.09 1.3c0-0.297-0.118-0.582-0.328-0.792-0.211-0.21-0.496-0.328-0.793-0.328h-1.14v2.6h1.14c0.297 0 0.582-0.118 0.793-0.328 0.21-0.21 0.328-0.495 0.328-0.793z"
              fill="#adafb0"
            />
          </pattern>
          <g id="header-pin">
            <path d="m3.4 1.8v-6.55h-6.55v6.55z" fill="#433b38" />
            <path
              d="m0 0c0.382 0 0.748-0.152 1.02-0.422 0.27-0.27 0.421-0.637 0.421-1.02s-0.151-0.748-0.421-1.02c-0.271-0.27-0.637-0.422-1.02-0.422h-26.1c-0.233 0-0.423 0.19-0.423 0.424v2.04c0 0.233 0.19 0.423 0.423 0.423h26.1z"
              fill="#9f9f9f"
            />
          </g>
        </defs>

        <!-- Board -->
        <path
          d="m133 0h-113v50.4h113zm-84.3 16.8c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#931917"
        />
        <path
          d="m48.8 13.9c6.24 0 11.3 5.07 11.3 11.3 0 6.24-5.07 11.3-11.3 11.3s-11.3-5.07-11.3-11.3c0-6.24 5.07-11.3 11.3-11.3zm0 2.88c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#d6d6d2"
        />

        <!-- Chip -->
        <rect transform="translate(87,26)" width="5" height="14.5" fill="url(#pin-pattern)" />
        <rect
          transform="translate(74,40) rotate(180)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect x="73.5" y="25.2" width="13.9" height="15.6" fill="#3b3838" />
        <path
          d="m88.7 40.9v3.24h-6.63c0-1.02-0.721-1.85-1.61-1.85s-1.61 0.827-1.61 1.85h-6.62v-3.24"
          fill="none"
          stroke="#fff"
          stroke-width=".4px"
        />
        <path d="m72.2 25.2v-1.74h16.5v1.74" fill="none" stroke="#fff" stroke-width=".4px" />

        <!-- PCB pins -->
        <path d="m31 44.6v-38h-8.39v38z" fill="none" stroke="#fff" stroke-width=".4px" />
        <use xlink:href="#header-pin" x="26.6" y="12.4" />
        <use xlink:href="#header-pin" x="26.6" y="22.1" />
        <use xlink:href="#header-pin" x="26.6" y="31.9" />
        <use xlink:href="#header-pin" x="26.6" y="41.6" />

        <!-- Potentiometer -->
        <rect x="65.3" y="2.76" width="28.2" height="14.2" fill="#4875ce" />
        <path
          d="m94.9 2.1c0-0.221-0.179-0.4-0.4-0.4h-30.1c-0.221 0-0.4 0.179-0.4 0.4v15.5c0 0.221 0.179 0.4 0.4 0.4h30.1c0.221 0 0.4-0.179 0.4-0.4zm-0.4 0h-30.1v15.5h30.1z"
          fill="#fff"
        />
        <circle cx="69.9" cy="6.54" r="2.31" fill="#f1d99f" />
        <path
          d="m69.3 4.34c0.196-0.066 0.405-0.096 0.622-0.096 0.216 0 0.426 0.03 0.622 0.096v4.42c-0.196 0.066-0.406 0.096-0.622 0.096-0.217 0-0.426-0.03-0.622-0.096z"
          fill="#a4987a"
        />

        <!-- LED2 -->
        <rect
          x="50.5"
          y="1.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="2.12" width="3.98" height="3.28" fill="#f1d99f" />

        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${t && q`<circle cx="56" cy="4" r="5" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- LED1 -->
        <rect
          x="50.5"
          y="44.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="45.1" width="3.98" height="3.28" fill="#f1d99f" />

        ${s && q`<circle cx="56" cy="47" r="5" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- Resistors -->
        <rect
          x="32.3"
          y="1.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="2.52" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="1.92"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="2.64" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="3.05" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="43.9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="44.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="45" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="9.72" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="10.1" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="36.8"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="37.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="38" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="32.3"
          y="44.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="45.5" width="3.97" height="2.47" fill="#171514" />

        <!-- Texts -->
        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px">
          <tspan x="33.049" y="12.085">AO</tspan>
          <tspan x="33.049" y="41.951">DO</tspan>
          <tspan x="33.049" y="22.067">G</tspan>
          <tspan x="32.964001" y="32.418999" font-size="5.25px">+</tspan>
        </text>

        <text
          transform="rotate(90 92.4 -43.2)"
          fill="#ffffff"
          font-family="sans-serif"
          font-size="3.72px"
          x="137.13"
          y="3.60"
        >
          L2
        </text>

        <text
          transform="rotate(90 92.4 -.394)"
          fill="#ffffff"
          font-family="sans-serif"
          font-size="3.72px"
          x="137.13"
          y="46.38"
        >
          L1
        </text>

        <!-- Microphone -->
        <path
          d="m110 24.7c0-1.29-1.05-2.34-2.34-2.34h-1e-3c-1.29 0-2.34 1.05-2.34 2.34v0.989c0 1.3 1.05 2.34 2.34 2.34h1e-3c1.29 0 2.34-1.05 2.34-2.34v-0.989z"
          fill="#f8f3e9"
        />
        <circle cx="108" cy="25.2" r="1.14" fill="#3b3838" />
        <path
          d="m115 6.29c1.29 0 2.34-1.05 2.34-2.34v-1e-3c0-1.29-1.05-2.34-2.34-2.34h-0.99c-1.29 0-2.34 1.05-2.34 2.34v1e-3c0 1.29 1.05 2.34 2.34 2.34h0.99z"
          fill="#f8f3e9"
        />
        <path
          d="m116 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m118 27.8c0-0.622-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66v3.03c0 0.622 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686 0.622 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66z"
          fill="#f8f3e9"
        />
        <circle cx="115" cy="29.3" r="1.14" fill="#3b3838" />
        <path
          d="m129 47.7c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66 0-0.621-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66 0 0.622 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m128 45.4c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.513-1.14-1.14 0.512-1.14 1.14-1.14 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m129 6.29c0.621 0 1.22-0.247 1.66-0.687 0.439-0.439 0.686-1.04 0.686-1.66v-1e-3c0-0.621-0.247-1.22-0.686-1.66-0.44-0.439-1.04-0.686-1.66-0.686h-3.03c-0.621 0-1.22 0.247-1.66 0.686-0.44 0.44-0.687 1.04-0.687 1.66v1e-3c0 0.621 0.247 1.22 0.687 1.66 0.439 0.44 1.04 0.687 1.66 0.687z"
          fill="#f8f3e9"
        />
        <path
          d="m128 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m117 41.4c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66s-0.247-1.22-0.686-1.66c-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66s0.247 1.22 0.687 1.66c0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m114 39.1c0 0.631-0.512 1.14-1.14 1.14-0.631 0-1.14-0.513-1.14-1.14s0.512-1.14 1.14-1.14c0.632 0 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m117 9.6c0.621 0 1.22 0.247 1.66 0.686 0.439 0.44 0.686 1.04 0.686 1.66 0 0.621-0.247 1.22-0.686 1.66-0.44 0.44-1.04 0.687-1.66 0.687h-3.03c-0.621 0-1.22-0.247-1.66-0.687-0.44-0.439-0.687-1.04-0.687-1.66 0-0.622 0.247-1.22 0.687-1.66 0.439-0.439 1.04-0.686 1.66-0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m114 11.9c0-0.631-0.512-1.14-1.14-1.14-0.631 0-1.14 0.513-1.14 1.14s0.512 1.14 1.14 1.14c0.632 0 1.14-0.512 1.14-1.14z"
          fill="#3b3838"
        />
        <path
          d="m118 19.2c0-0.621-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66v3.03c0 0.621 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686 0.622 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66z"
          fill="#f8f3e9"
        />
        <circle cx="115" cy="20.7" r="1.14" fill="#3b3838" />
        <path
          d="m139 9.6h-16.2c-0.391 0-0.766 0.155-1.04 0.431-0.277 0.277-0.432 0.652-0.432 1.04v28.8c0 0.391 0.155 0.766 0.432 1.04 0.276 0.277 0.651 0.432 1.04 0.432h16.2z"
          fill="#e1e0da"
        />
        <rect x="139" y="9.6" width="1.55" height="31.8" fill="#3b3838" />
        <path
          d="m121 29.3 17.7-3.26v-16.5h-16.2c-0.391 0-0.766 0.155-1.04 0.431-0.277 0.277-0.432 0.652-0.432 1.04z"
          fill="#f3f0f4"
        />
        <path
          d="m121 28.5h-4.93c-0.21 0-0.411 0.083-0.56 0.232-0.148 0.148-0.231 0.349-0.231 0.559v0.022c0 0.21 0.083 0.411 0.231 0.559 0.149 0.149 0.35 0.232 0.56 0.232h4.93z"
          fill="#afafaf"
        />
        <path
          d="m121 20h-4.93c-0.21 0-0.411 0.084-0.56 0.232-0.148 0.148-0.231 0.35-0.231 0.559v0.022c0 0.21 0.083 0.411 0.231 0.559 0.149 0.149 0.35 0.232 0.56 0.232h4.93z"
          fill="#afafaf"
        />
        <path
          d="m115 6.29c1.29 0 2.34-1.05 2.34-2.34v-1e-3c0-1.29-1.05-2.34-2.34-2.34h-0.99c-1.29 0-2.34 1.05-2.34 2.34v1e-3c0 1.29 1.05 2.34 2.34 2.34h0.99z"
          fill="#f8f3e9"
        />
        <path
          d="m116 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
      </svg>
    `;
        }
      };
      ir([N()], Y0.prototype, "led1", void 0);
      ir([N()], Y0.prototype, "led2", void 0);
      Y0 = ir([I("wokwi-big-sound-sensor")], Y0);
    });
    var Bl, Jn, jl = F(() => {
      g();
      R();
      ee();
      Bl = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, Jn = class extends T {
        constructor() {
          super(...arguments), this.hasSignal = false, this.pinInfo = [{ name: "1", x: 27, y: 84, signals: [] }, { name: "2", x: 37, y: 84, signals: [] }];
        }
        static get styles() {
          return re`
      :host {
        display: inline-block;
      }

      .buzzer-container {
        display: flex;
        flex-direction: column;
        width: 75px;
      }

      .music-note {
        position: relative;
        left: 40px;
        animation-duration: 1.5s;
        animation-name: animate-note;
        animation-iteration-count: infinite;
        animation-timing-function: linear;
        transform: scale(1.5);
        fill: blue;
        offset-path: path(
          'm0 0c-0.9-0.92-1.8-1.8-2.4-2.8-0.56-0.92-0.78-1.8-0.58-2.8 0.2-0.92 0.82-1.8 1.6-2.8 0.81-0.92 1.8-1.8 2.6-2.8 0.81-0.92 1.4-1.8 1.6-2.8 0.2-0.92-0.02-1.8-0.58-2.8-0.56-0.92-1.5-1.8-2.4-2.8'
        );
        offset-rotate: 0deg;
      }

      @keyframes animate-note {
        0% {
          offset-distance: 0%;
          opacity: 0;
        }
        10% {
          offset-distance: 10%;
          opacity: 1;
        }
        75% {
          offset-distance: 75%;
          opacity: 1;
        }
        100% {
          offset-distance: 100%;
          opacity: 0;
        }
      }
    `;
        }
        renderSVG() {
          return O`<svg
      width="17mm"
      height="20mm"
      version="1.1"
      viewBox="0 0 17 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="m7.23 16.5v3.5" fill="none" stroke="#000" stroke-width=".5" />
      <path d="m9.77 16.5v3.5" fill="#f00" stroke="#f00" stroke-width=".5" />
      <g stroke="#000">
        <g>
          <ellipse cx="8.5" cy="8.5" rx="8.15" ry="8.15" fill="#1a1a1a" stroke-width=".7" />
          <circle
            cx="8.5"
            cy="8.5"
            r="6.3472"
            fill="none"
            stroke-width=".3"
            style="paint-order:normal"
          />
          <circle
            cx="8.5"
            cy="8.5"
            r="4.3488"
            fill="none"
            stroke-width=".3"
            style="paint-order:normal"
          />
        </g>
        <circle cx="8.5" cy="8.5" r="1.3744" fill="#ccc" stroke-width=".25" />
      </g>
    </svg>`;
        }
        render() {
          let t = this.hasSignal;
          return O`
      <div class="buzzer-container">
        <svg
          class="music-note"
          style="visibility: ${t ? "" : "hidden"}"
          xmlns="http://www.w3.org/2000/svg"
          width="8"
          height="8"
          viewBox="0 0 8 8"
        >
          <path
            d="M8 0c-5 0-6 1-6 1v4.09c-.15-.05-.33-.09-.5-.09-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5v-3.97c.73-.23 1.99-.44 4-.5v2.06c-.15-.05-.33-.09-.5-.09-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5v-5.5z"
          />
        </svg>
        ${this.renderSVG()}
      </div>
    `;
        }
      };
      Bl([N()], Jn.prototype, "hasSignal", void 0);
      Jn = Bl([I("wokwi-buzzer")], Jn);
    });
    var S3, Z1, Fl = F(() => {
      g();
      R();
      ee();
      S3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, Z1 = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "VCC", x: 15, y: 114.9, signals: [{ type: "power", signal: "VCC" }], number: 1 }, { name: "SDA", x: 24.5, y: 114.9, signals: [], number: 2 }, { name: "NC", x: 34.1, y: 114.9, signals: [], number: 3 }, { name: "GND", x: 43.8, y: 114.9, signals: [{ type: "power", signal: "GND" }], number: 4 }];
        }
        render() {
          return O`
      <svg
        width="15.1mm"
        height="30.885mm"
        version="1.1"
        viewBox="0 0 15.1 30.885"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="#ccc" stroke-linecap="round" stroke-width=".21">
          <rect x="3.57" y="23.885" width=".75" height="7" rx=".2" />
          <rect x="6.11" y="23.885" width=".75" height="7" rx=".2" />
          <rect x="8.65" y="23.885" width=".75" height="7" rx=".2" />
          <rect x="11.19" y="23.885" width=".75" height="7" rx=".2" />
        </g>
        <path
          d="M15.05 23.995V5.033m0 0c0-.107-1.069-4.962-2.662-4.96L2.803.09C1.193.09.05 4.926.05 5.033v18.962c0 .107.086.192.192.192h14.616a.192.192 0 00.192-.192M7.615.948h.004c1.08 0 1.956.847 1.956 1.892s-.876 1.892-1.956 1.892-1.956-.847-1.956-1.892c0-1.044.873-1.89 1.952-1.892zM4.967 8.66H5.9a.21.21 0 01.211.21v.935a.21.21 0 01-.21.21h-.934a.21.21 0 01-.212-.21V8.87a.21.21 0 01.212-.211zm2.168 0h.934a.21.21 0 01.21.21v.935a.21.21 0 01-.21.21h-.934a.21.21 0 01-.21-.21V8.87a.21.21 0 01.21-.211zm2.152 0h.935a.21.21 0 01.21.21v.935a.21.21 0 01-.21.21h-.935a.21.21 0 01-.21-.21V8.87a.21.21 0 01.21-.211zm5.757 0v1.356m0 0h-3.217a.553.553 0 01-.554-.554v-.249a.55.55 0 01.554-.553h3.217M.05 8.66h3.282c.307 0 .554.247.554.553v.25a.552.552 0 01-.554.553H.05m0 1.054h3.282c.307 0 .554.247.554.554v.249a.552.552 0 01-.554.554H.05m4.917-1.357H5.9a.21.21 0 01.211.211v.934a.21.21 0 01-.21.211h-.934a.21.21 0 01-.212-.21v-.935a.21.21 0 01.212-.21zm2.168 0h.934a.21.21 0 01.211.211v.934a.21.21 0 01-.211.211h-.934a.21.21 0 01-.21-.21v-.935a.21.21 0 01.21-.21zm2.153 0h.934a.21.21 0 01.21.211v.934a.21.21 0 01-.21.211h-.934a.21.21 0 01-.211-.21v-.935a.21.21 0 01.21-.21zm2.539 0h3.217v1.356h-3.217a.552.552 0 01-.554-.553v-.25c0-.306.247-.553.554-.553zM.05 13.547h3.282c.307 0 .553.247.553.554v.249a.552.552 0 01-.553.553H.05m4.916-1.356H5.9a.21.21 0 01.211.211v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.935a.21.21 0 01.21-.21zm2.169 0h.933a.21.21 0 01.212.211v.934a.21.21 0 01-.212.211h-.933a.21.21 0 01-.211-.21v-.935a.21.21 0 01.21-.21zm2.152 0h.934a.21.21 0 01.211.211v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.935a.21.21 0 01.21-.21zm5.757 1.356h-3.217a.552.552 0 01-.554-.553v-.25c0-.306.247-.553.554-.553h3.217m0 3.791h-3.218a.553.553 0 01-.553-.554v-.249c0-.306.247-.553.553-.553h3.218m-14.994 0h3.282c.307 0 .553.247.553.553v.25a.552.552 0 01-.553.553H.05m4.916-1.356H5.9a.21.21 0 01.211.211v.934a.21.21 0 01-.21.21h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.21zm2.169 0h.934a.21.21 0 01.21.211v.934a.21.21 0 01-.21.21h-.934a.21.21 0 01-.211-.21v-.934a.21.21 0 01.211-.21zm2.152 0h.934a.21.21 0 01.211.211v.934a.21.21 0 01-.21.21h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.21zM.05 18.362h3.282c.307 0 .553.247.553.554v.25a.552.552 0 01-.553.552H.05m4.916-1.355H5.9a.21.21 0 01.211.21v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.211zm2.169 0h.933a.21.21 0 01.212.21v.934a.21.21 0 01-.212.211h-.933a.21.21 0 01-.211-.21v-.934a.21.21 0 01.21-.211zm2.152 0h.934a.21.21 0 01.211.21v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.211zm5.757 1.355h-3.218a.552.552 0 01-.553-.553v-.25c0-.306.247-.552.553-.552h3.218M10.49 5.056V7.31a.192.192 0 01-.193.193h-.85a.192.192 0 01-.193-.193V5.056H8.23v2.286a.192.192 0 01-.192.192h-.851a.192.192 0 01-.193-.192V5.056H5.94v2.286a.192.192 0 01-.193.192h-.85a.192.192 0 01-.193-.192V5.056C.033 5.025.05 5.033.05 5.033m15 0l-4.56.023v0"
          fill="#f2f2f2"
          stroke="#000"
          stroke-linecap="round"
          stroke-width=".1"
        />
        <text
          x="3.7415893"
          y="22.863354"
          fill="#000000"
          font-family="sans-serif"
          font-size="2.2px"
          stroke-width=".05"
          style="line-height:1.25"
        >
          DHT22
        </text>
      </svg>
    `;
        }
      };
      Z1 = S3([I("wokwi-dht22")], Z1);
    });
    var Vl, Zn, Gl = F(() => {
      g();
      R();
      ee();
      Vl = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, Zn = class extends T {
        constructor() {
          super(...arguments), this.values = [0, 0, 0, 0, 0, 0, 0, 0], this.pinInfo = [{ name: "1a", number: 1, y: 51.3, x: 8.1, signals: [] }, { name: "2a", number: 2, y: 51.3, x: 17.7, signals: [] }, { name: "3a", number: 3, y: 51.3, x: 27.3, signals: [] }, { name: "4a", number: 4, y: 51.3, x: 36.9, signals: [] }, { name: "5a", number: 5, y: 51.3, x: 46.5, signals: [] }, { name: "6a", number: 6, y: 51.3, x: 56.1, signals: [] }, { name: "7a", number: 7, y: 51.3, x: 65.7, signals: [] }, { name: "8a", number: 8, y: 51.3, x: 75.3, signals: [] }, { name: "8b", number: 9, y: 3, x: 75.3, signals: [] }, { name: "7b", number: 10, y: 3, x: 65.7, signals: [] }, { name: "6b", number: 11, y: 3, x: 56.1, signals: [] }, { name: "5b", number: 12, y: 3, x: 46.5, signals: [] }, { name: "4b", number: 13, y: 3, x: 36.9, signals: [] }, { name: "3b", number: 14, y: 3, x: 27.3, signals: [] }, { name: "2b", number: 15, y: 3, x: 17.7, signals: [] }, { name: "1b", number: 16, y: 3, x: 8.1, signals: [] }];
        }
        toggleSwitch(t) {
          this.values[t] = this.values[t] ? 0 : 1, this.dispatchEvent(new InputEvent("switch-change", { detail: t })), this.requestUpdate();
        }
        onKeyDown(t) {
          t.stopPropagation();
          let i = ["1", "2", "3", "4", "5", "6", "7", "8"].indexOf(t.key);
          i !== -1 && this.toggleSwitch(i);
        }
        drawSwitch(t, s) {
          return q` 
        <rect
        @click=${() => this.toggleSwitch(t)}
        x="${s + 4.693}"
        y="21.2"
        width="5.8168"
        height="13"
      />
      <use
        @click=${() => this.toggleSwitch(t)}
        xlink:href="#switch"
        x="${s}"
        y=${this.values[t] ? -7.2 : 0}
      />`;
        }
        preventTextSelection(t) {
          t.detail > 1 && t.preventDefault();
        }
        render() {
          return O`
      <svg
        tabindex="0"
        @keydown=${this.onKeyDown}
        @mousedown=${this.preventTextSelection}
        width="82.87"
        height="55.355"
        version="1.1"
        viewBox="0 0 82.87 55.355"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <path
            id="switch"
            transform="translate(-66.856 -41.367)"
            fill="#fffef4"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width=".77094"
            d="m72.096 69.764s1.3376 0.38247 2.1066 0.39196c0.76893 0.0095 2.44-0.39196 2.44-0.39196 0.39596-0.06361 0.72389 0.32286 0.72389 0.72389v4.3678c0 0.40104-0.52337 0.72389-0.72389 0.72389s-1.6592-0.41225-2.4288-0.40316c-0.76958 0.0091-2.1177 0.40316-2.1177 0.40316-0.39396 0.075-0.72389-0.32286-0.72389-0.72389v-4.3678c0-0.40104 0.32286-0.72389 0.72389-0.72389z"
          />
        </defs>

        <!-- Pins -->
        <g
          transform="translate(-66.856 -41.367)"
          fill="#454837"
          fill-opacity=".49194"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width=".76744"
        >
          <rect x="73" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="82.6" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="92.2" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="101.8" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="111.4" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="121" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="130.6" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="140.2" y="87" width="2" height="6.5" rx=".7" ry=".7" />

          <rect x="73" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="82.6" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="92.2" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="101.8" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="111.4" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="121" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="130.6" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="140.2" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
        </g>

        <!-- Board -->
        <rect x="0" y="8.5" width="90.5" height="38.0831" fill="#d72c2c" />

        <!-- Text -->
        <text fill="#fffef4" font-family="sans-serif" font-size="7.66px" style="line-height:1.25">
          <tspan x="6.340" y="18.03">ON</tspan>
          <tspan x="4.35" y="43.28">1</tspan>
          <tspan x="14.485" y="43.28">2</tspan>
          <tspan x="23.956" y="43.28">3</tspan>
          <tspan x="33.57" y="43.28">4</tspan>
          <tspan x="43.05" y="43.28">5</tspan>
          <tspan x="52.36" y="43.28">6</tspan>
          <tspan x="62.45" y="43.28">7</tspan>
          <tspan x="71.92" y="43.28">8</tspan>
        </text>

        <!-- Switches -->
        <g fill="#917c6f" stroke-width=".77094">
          ${this.drawSwitch(0, 0)}<!-- -->
          ${this.drawSwitch(1, 9.6)}<!-- -->
          ${this.drawSwitch(2, 19.4)}<!-- -->
          ${this.drawSwitch(3, 29.1)}<!-- -->
          ${this.drawSwitch(4, 38.5)}<!-- -->
          ${this.drawSwitch(5, 48.1)}<!-- -->
          ${this.drawSwitch(6, 57.7)}<!-- -->
          ${this.drawSwitch(7, 67.3)}<!-- -->
        </g>
      </svg>
    `;
        }
      };
      Vl([N({ type: Array })], Zn.prototype, "values", void 0);
      Zn = Vl([I("wokwi-dip-switch-8")], Zn);
    });
    var E3, Q1, Hl = F(() => {
      g();
      R();
      ee();
      we();
      E3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, Q1 = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "GND", y: 15, x: 9.5, number: 1, signals: [ge()] }, { name: "5V", y: 25, x: 9.5, number: 2, signals: [xe(5)] }, { name: "SDA", y: 34.5, x: 9.5, number: 3, signals: [ve("SDA")] }, { name: "SCL", y: 44, x: 9.5, number: 4, signals: [ve("SCL")] }, { name: "SQW", y: 54, x: 9.5, number: 5, signals: [] }];
        }
        render() {
          return O`
      <svg
        width="25.8mm"
        height="22.212mm"
        version="1.1"
        viewBox="0 0 25.8 22.212"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m2.961 0c-1.6405 0-2.961 1.3207-2.961 2.9611v16.29c0 1.6405 1.3206 2.961 2.961 2.961h19.878c1.6405 0 2.961-1.3206 2.961-2.961v-2.1407c-2.4623-2.4996-2.4864-1.3794-2.4996-5.5588-0.01319-4.1794 0.11192-2.4623 2.4996-5.5961v-2.9945c0-1.6405-1.3206-2.9611-2.961-2.9611zm20.214 1.5792h1.04e-4c3e-3 -1.1e-5 0.0061-1.1e-5 0.0091 0 0.67598-1.6e-5 1.224 0.54798 1.224 1.224 1.5e-5 0.67598-0.54798 1.224-1.224 1.224-0.67598 1.5e-5 -1.224-0.54798-1.224-1.224-3.4e-5 -0.67241 0.54238-1.2189 1.2148-1.224zm-20.564 1.9405c0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291 2.4e-5 0.29985-0.24306 0.54294-0.54291 0.54291-0.29985 2.4e-5 -0.54294-0.24306-0.54291-0.54291-2.4e-5 -0.29985 0.24306-0.54294 0.54291-0.54291zm-0.02958 2.5853c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291-3.2e-5 0.29981-0.2431 0.54283-0.54291 0.54281-0.29977-3.2e-5 -0.54278-0.24304-0.54281-0.54281-2.9e-5 -0.29858 0.24107-0.54114 0.53965-0.54291zm0.02632 2.5062h1.04e-4c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291-3.2e-5 0.29981-0.2431 0.54284-0.54291 0.54281-0.29981 2.4e-5 -0.54288-0.243-0.54291-0.54281-2.9e-5 -0.29858 0.24107-0.54114 0.53965-0.54291zm0.02652 2.5853c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29977 3.2e-5 0.54278 0.24304 0.54281 0.54281 2.4e-5 0.29981-0.243 0.54288-0.54281 0.54291-0.29985 2.4e-5 -0.54294-0.24306-0.54291-0.54291 2.7e-5 -0.29858 0.24117-0.5411 0.53975-0.54281zm-0.02652 2.5325h1.04e-4c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291-3.2e-5 0.29981-0.2431 0.54284-0.54291 0.54281-0.29981 2.4e-5 -0.54288-0.243-0.54291-0.54281-2.9e-5 -0.29858 0.24107-0.54114 0.53965-0.54291zm-0.02663 4.4895c3e-3 -1.1e-5 0.0061-1.1e-5 0.0091 0 0.6759 4.2e-5 1.2238 0.54795 1.2238 1.2238 1.5e-5 0.67594-0.54791 1.2239-1.2238 1.224-0.67598 1.5e-5 -1.224-0.54798-1.224-1.224 2.2e-5 -0.67241 0.54248-1.2189 1.2149-1.2238z"
          fill="#015abe"
        />
        <g fill="#ffe680">
          <path
            d="m2.6116 3.0997a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.5853 5.685a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.6116 8.1911a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.638 10.776a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.6116 13.309a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
        </g>
        <text transform="rotate(90)" font-size="1.3px" fill="#e6e6e6">
          <tspan x="0.78" y="-3.81">GND</tspan>
          <tspan x="5.75" y="-0.43">5V</tspan>
          <tspan x="7.89" y="-3.81">SDA</tspan>
          <tspan x="10.45" y="-0.49">SCL</tspan>
          <tspan x="13" y="-3.97">SQW</tspan>
        </text>
        <g fill="#999">
          <rect x="6.5174" y="9.8" width=".62" height="1.971" rx=".2" ry=".2" />
          <rect x="6.5174" y="4.29" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="7.8138" y="4.26" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="7.8138" y="9.77" width=".621" height="1.97" rx=".2" ry=".2" />
          <rect x="9.0674" y="4.26" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="10.321" y="4.26" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="9.0674" y="9.77" width=".621" height="1.97" rx=".2" ry=".2" />
          <rect x="10.321" y="9.77" width=".621" height="1.97" rx=".2" ry=".2" />
          <rect x="8.8304" y="13" width="1.38" height="1.43" rx=".2" ry=".2" />
          <rect x="5.0064" y="18.56" width="1.38" height="1.43" rx=".2" ry=".2" />
          <rect x="5.0064" y="13.02" width="1.38" height="1.43" rx=".2" ry=".2" />
          <rect x="8.8118" y="18.57" width="1.38" height="1.43" rx=".2" ry=".2" />
        </g>
        <rect x="6.2656" y="6.1049" width="5.1111" height="3.8244" fill="#1a1a1a" />
        <rect x="5.9653" y="12.746" width="3.173" height="7.7357" fill="#1a1a1a" />
        <text fill="#e6e6e6">
          <tspan x="10.5" y="19.8" font-size="2.1px">RTC</tspan>
          <tspan x="10.1" y="21.5" font-size="1.38px">DS1307</tspan>
        </text>
        <path
          d="m23.105 6.4546-0.093544 11.038h-7.6239l-1.4032-2.666-0.14032-7.2965 1.1514-1.1171z"
          fill="#e7d652"
        />
        <path
          transform="scale(.26458)"
          d="m65.771 8.0801c-0.74122-0.056466-0.96289 0.40508-0.96289 0.99805v10.564h-7.7773l-11.018 11.018v26.67l11.191 11.193 7.0625-0.029297v11.404c0.030992 0.86246 0.40014 1.3613 1.3613 1.3613h9.8711c0.79548 0 1.1738-0.34656 1.1738-1.0801v-10.686h7.377s-0.091892-1.0897 0.49805-1.2539c4.3436-1.2091 5.1203-2.5601 5.7949-4.0449 2.0727-4.5618-6.7065-7.6884-6.1094-21.266 0.5971-13.577 7.9939-12.227 6.2988-18.801-0.48161-1.8679-2.1495-3.113-5.6328-3.3926-0.48254-0.038702-0.44922-0.99414-0.44922-0.99414h-7.5781v-10.717c0.00373-0.74652-0.24336-0.94531-1.0918-0.94531h-10.01zm-1.5918 16.668a7.937 7.937 0 0 1 0.14844 0 7.937 7.937 0 0 1 7.9375 7.9355 7.937 7.937 0 0 1-7.9375 7.9375 7.937 7.937 0 0 1-7.9355-7.9375 7.937 7.937 0 0 1 7.7871-7.9355zm0 24.707a7.937 7.937 0 0 1 0.14844 0 7.937 7.937 0 0 1 7.9375 7.9355 7.937 7.937 0 0 1-7.9375 7.9375 7.937 7.937 0 0 1-7.9355-7.9375 7.937 7.937 0 0 1 7.7871-7.9355z"
          fill="#e6e6e6"
        />
        <path
          d="m2.5877 17.819a1.6229 1.6229 0 0 0-1.6198 1.6229 1.6229 1.6229 0 0 0 1.6228 1.6228 1.6229 1.6229 0 0 0 1.6229-1.6228 1.6229 1.6229 0 0 0-1.6229-1.6229 1.6229 1.6229 0 0 0-0.0031 0zm0.0031 0.43845a1.1471 1.1471 0 0 1 1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471-1.1471 1.1471 1.1471 0 0 1 1.1471-1.1471z"
          fill="#e7e3c4"
        />
        <path
          d="m23.181 1.1802a1.6229 1.6229 0 0 0-1.6198 1.6229 1.6229 1.6229 0 0 0 1.6228 1.6228 1.6229 1.6229 0 0 0 1.6229-1.6228 1.6229 1.6229 0 0 0-1.6229-1.6229 1.6229 1.6229 0 0 0-0.0031 0zm0.0031 0.43845a1.1471 1.1471 0 0 1 1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471-1.1471 1.1471 1.1471 0 0 1 1.1471-1.1471z"
          fill="#e7e3c4"
        />
        <path
          d="m15.049 3.0132c-0.14489 0.02316-0.26986-0.0058-0.27922-0.06459-0.0094-0.05874 0.1005-0.1251 0.24541-0.1481 0.14481-0.023 0.26976 0.0058 0.27913 0.06451 0.0094 0.05874-0.1004 0.12518-0.24531 0.14818m-0.1376 0.60509c-0.05307 0.027-0.1501-0.05691-0.21671-0.18746-0.06668-0.13072-0.07782-0.2587-0.02468-0.2857 0.0529-0.02693 0.14978 0.05697 0.21654 0.18761 0.06668 0.13054 0.0779 0.25845 0.02485 0.28555m-0.57077-0.24323c-0.10363 0.10379-0.22167 0.1538-0.26376 0.11171-0.04214-0.04199 0.0078-0.16022 0.1114-0.26399 0.10354-0.10394 0.22158-0.15395 0.26384-0.11189 0.04206 0.04201-0.0078 0.1603-0.11148 0.26416m-0.39663-0.72272c0.02685-0.05307 0.15476-0.04201 0.2853 0.02443 0.13079 0.06645 0.21504 0.16341 0.18802 0.21638-0.027 0.05289-0.15476 0.04209-0.28545-0.02435-0.13072-0.06643-0.21487-0.16341-0.18786-0.21646m0.75238-0.38413c0.05882 0.0091 0.0879 0.13424 0.06492 0.27913-0.0227 0.14491-0.08873 0.25478-0.14762 0.24556-0.05866-0.0093-0.08784-0.13425-0.06509-0.27905 0.02285-0.14491 0.08896-0.25485 0.1478-0.24564m1.8552 0.39655c-0.01218-0.07703-0.05401-0.09906-0.15492-0.13127-0.07663-0.02462-0.58986-0.18811-0.58986-0.18811s-0.35776-0.1352-0.62286 0.05595c-0.03575 0.02579-0.07278 0.05512-0.10988 0.08638 0.03118-0.03718 0.06051-0.07413 0.08625-0.10987 0.19057-0.26551 0.05482-0.62311 0.05482-0.62311s-0.16438-0.51284-0.18915-0.5896c-0.03245-0.10067-0.05449-0.14251-0.1316-0.15445-0.07724-0.01225-0.1109 0.0207-0.17278 0.1066-0.04713 0.06524-0.36128 0.5029-0.36128 0.5029s-0.23885 0.29846-0.13922 0.6098c0.01352 0.04176 0.02998 0.08607 0.04834 0.13112-0.02582-0.0412-0.05193-0.08053-0.07798-0.11598-0.19371-0.26314-0.5755-0.24479-0.5755-0.24479s-0.53864-0.0021-0.61911-0.0022c-0.10594-3.55e-4 -0.15243 0.0079-0.18784 0.07734-0.03543 0.06949-0.01451 0.11194 0.04809 0.19723 0.04751 0.06501 0.3668 0.4989 0.3668 0.4989s0.20998 0.3196 0.53673 0.32088c0.04391 2.18e-4 0.09096-0.0018 0.13928-0.0053a1.9307 1.9307 0 0 0-0.13406 0.03824c-0.31025 0.1029-0.4105 0.47187-0.4105 0.47187s-0.16847 0.51163-0.19363 0.58824c-0.03285 0.1005-0.03951 0.14722 0.01563 0.20228 0.0552 0.0553 0.10202 0.04847 0.20252 0.01532 0.07653-0.02508 0.58791-0.19459 0.58791-0.19459s0.36858-0.10106 0.47076-0.41146c0.01388-0.04166 0.02645-0.08704 0.03816-0.13383-0.0035 0.04824-0.0053 0.09521-0.0049 0.13912 0.0018 0.32683 0.32169 0.53625 0.32169 0.53625s0.43436 0.31815 0.49943 0.36576c0.08559 0.06228 0.12791 0.08319 0.19748 0.0477 0.0694-0.03543 0.07751-0.08192 0.07701-0.18786-1.97e-4 -0.08048-0.0035-0.61911-0.0035-0.61911s0.01794-0.38188-0.24564-0.5751c-0.03543-0.02596-0.07463-0.05201-0.11579-0.07765 0.04495 0.0181 0.08902 0.03454 0.13102 0.04768 0.31134 0.09929 0.60947-0.14018 0.60947-0.14018s0.43694-0.31486 0.50226-0.36199c0.08575-0.06203 0.11852-0.09609 0.10634-0.17311"
          fill="#fff"
        />
        <text fill="#fff" font-size="2.5px" font-weight="bold">
          <tspan x="12.6" y="12.7">+</tspan>
        </text>
      </svg>
    `;
        }
      };
      Q1 = E3([I("wokwi-ds1307")], Q1);
    });
    var rr, J0, ql = F(() => {
      g();
      R();
      ee();
      we();
      rr = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, J0 = class extends T {
        constructor() {
          super(...arguments), this.led1 = false, this.ledPower = false, this.pinInfo = [{ name: "VIN", x: 5, y: 158.5, signals: [{ type: "power", signal: "VCC" }] }, { name: "GND.2", x: 5, y: 149, signals: [{ type: "power", signal: "GND" }] }, { name: "D13", x: 5, y: 139.5, signals: [ce("MOSI", 0), { type: "pwm" }] }, { name: "D12", x: 5, y: 130.4, signals: [ce("MISO", 0), { type: "pwm" }] }, { name: "D14", x: 5, y: 120, signals: [ce("SCK", 0), { type: "pwm" }] }, { name: "D27", x: 5, y: 110.8, signals: [{ type: "pwm" }] }, { name: "D26", x: 5, y: 101, signals: [{ type: "pwm" }] }, { name: "D25", x: 5, y: 91.3, signals: [{ type: "pwm" }] }, { name: "D33", x: 5, y: 81.7, signals: [{ type: "pwm" }] }, { name: "D32", x: 5, y: 72.2, signals: [{ type: "pwm" }] }, { name: "D35", x: 5, y: 62.9, signals: [] }, { name: "D34", x: 5, y: 53.1, signals: [] }, { name: "VN", x: 5, y: 44, signals: [] }, { name: "VP", x: 5, y: 34, signals: [] }, { name: "EN", x: 5, y: 24, signals: [] }, { name: "3V3", x: 101.3, y: 158.5, signals: [{ type: "power", signal: "VCC", voltage: 3.3 }] }, { name: "GND.1", x: 101.3, y: 149, signals: [{ type: "power", signal: "GND" }] }, { name: "D15", x: 101.3, y: 139.5, signals: [ce("SS", 0), { type: "pwm" }] }, { name: "D2", x: 101.3, y: 130.4, signals: [{ type: "pwm" }] }, { name: "D4", x: 101.3, y: 120, signals: [{ type: "pwm" }] }, { name: "RX2", x: 101.3, y: 110.8, signals: [Te("RX", 2), { type: "pwm" }] }, { name: "TX2", x: 101.3, y: 101, signals: [Te("TX", 2), { type: "pwm" }] }, { name: "D5", x: 101.3, y: 91.3, signals: [ce("SS", 1), { type: "pwm" }] }, { name: "D18", x: 101.3, y: 81.7, signals: [ce("SCK", 1), { type: "pwm" }] }, { name: "D19", x: 101.3, y: 72.2, signals: [ce("MISO", 1), { type: "pwm" }] }, { name: "D21", x: 101.3, y: 62.9, signals: [ve("SDA"), { type: "pwm" }] }, { name: "RX0", x: 101.3, y: 53.1, signals: [Te("RX", 0), { type: "pwm" }] }, { name: "TX0", x: 101.3, y: 44, signals: [Te("TX", 0), { type: "pwm" }] }, { name: "D22", x: 101.3, y: 34, signals: [ve("SCL"), { type: "pwm" }] }, { name: "D23", x: 101.3, y: 24, signals: [ce("MOSI", 1), { type: "pwm" }] }];
        }
        render() {
          let { ledPower: t, led1: s } = this;
          return O`
      <svg
        width="28.2mm"
        height="54.053mm"
        version="1.1"
        viewBox="0 0 107 201"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="4.6" width="5" patternUnits="userSpaceOnUse">
            <path
              d="m3.5 2.85c0.268 1.82e-4 0.525-0.106 0.716-0.296 0.187-0.19 0.296-0.445 0.297-0.713l5.7e-4 -0.836c1.82e-4 -0.268-0.109-0.525-0.296-0.716-0.19-0.19-0.447-0.296-0.715-0.297l-3.5-0.0024-0.0019 2.85z"
              fill="#d1c479"
              stroke-width="3.11"
            />
          </pattern>
          <pattern id="small-pin-pattern" height="4.6" width="2.5" patternUnits="userSpaceOnUse">
            <path
              d="m1.4 1.32c0-0.138-0.0547-0.271-0.153-0.37-0.098-0.0965-0.23-0.153-0.368-0.153h-0.432c-0.138 0-0.271 0.0563-0.37 0.153-0.098 0.098-0.153 0.231-0.153 0.37v1.81h1.47z"
              fill="#f5f9f0"
              stroke-width="1.61"
            />
          </pattern>
          <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        <!-- Board -->
        <path
          d="m7.56 0c-4.19 0-7.56 3.37-7.56 7.56v181c0 4.19 3.37 7.56 7.56 7.56h91.5c4.19 0 7.56-3.37 7.56-7.56v-181c0-4.19-3.37-7.56-7.56-7.56zm1.11 2.5a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24zm88.9 0.217a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24zm3.75 15.8a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.5 0.438a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.6 9.15a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.8 0.344a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.8 9.7a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 0.27a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.6 9.24a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 0.0391a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0.0762 9.58a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.6 0.0371a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0 9.58a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 0.422a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0 9.51a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.5 0.115a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.4 9.54a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.5 0.0391a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.5 9.7a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.5 0.346a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 9.35a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 0.154a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 9.43a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 0.23a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0 9.58a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.23a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 9.35a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.152a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.8 9.51a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.154a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 9.43a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.152a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm3.79 24.7a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24zm88.7 0.217a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24z"
          fill="#1a1a1a"
          fill-rule="evenodd"
        />

        <!-- ESP32 Chip -->
        <rect transform="translate(85,34)" width="4.8" height="55" fill="url(#pin-pattern)"></rect>
        <rect
          transform="translate(20.5,87) rotate(180)"
          width="4.8"
          height="55"
          fill="url(#pin-pattern)"
        ></rect>
        <rect
          transform="translate(80,98) rotate(90)"
          width="4.8"
          height="55"
          fill="url(#pin-pattern)"
        ></rect>
        <rect x="20" y="24.8" width="65.6" height="73.3" fill="#808080" fill-rule="evenodd" />

        <!-- Regulator -->
        <g fill="#ececec" fill-rule="evenodd">
          <rect x="19.3" y="143" width="7.21" height="11.5" />
          <rect x="39.8" y="139" width="6.59" height="3.07" />
          <rect x="40" y="147" width="6.59" height="3.07" />
          <rect x="40.2" y="156" width="6.59" height="3.07" />
        </g>
        <rect x="26.3" y="137" width="14" height="24.7" fill="#4d4d4d" fill-rule="evenodd" />

        <!-- Buttons -->
        <g stroke-width="1.24">
          <rect x="77.6" y="177" width="11.1" height="9.96" fill="#cecccb" />
          <circle cx="83.2" cy="182" r="3.48" fill="#ffdc8e" />
          <g fill="#cecccb">
            <path d="m80.7 190h-1.34v1.64c0 0.734 0.595 1.33 1.33 1.33h0.0099z" />
            <path d="m80.7 175h-1.34v-1.64c0-0.734 0.595-1.33 1.33-1.33h0.0099z" />
            <rect x="81" y="190" width="5.23" height="2.59" />
            <rect x="81" y="173" width="5.23" height="2.59" />
            <path
              d="m84.5 175c0.062 0 0.122 0.0248 0.166 0.0682 0.0434 0.0446 0.0682 0.104 0.0682 0.167 0 0.134 0.0533 0.263 0.149 0.358 0.0955 0.0942 0.224 0.148 0.358 0.148h0.0236c0.141 0 0.277-0.0558 0.376-0.155s0.155-0.234 0.155-0.374v-0.564h2.16v3.09h-1.69v0.744h-2.16v-0.392h-1.87v0.392h-2.16v-0.744h-1.69v-3.09h2.16v0.564c0 0.14 0.0558 0.275 0.155 0.374s0.234 0.155 0.376 0.155h0.0236c0.135 0 0.263-0.0533 0.358-0.148 0.0955-0.0955 0.149-0.224 0.149-0.358 0-0.0632 0.0248-0.123 0.0682-0.167 0.0446-0.0434 0.104-0.0682 0.167-0.0682z"
            />
            <path
              d="m81.8 190c-0.0632 0-0.123-0.0248-0.167-0.0694-0.0434-0.0434-0.0682-0.103-0.0682-0.166 0-0.134-0.0533-0.263-0.149-0.358-0.0955-0.0955-0.223-0.149-0.358-0.149h-0.0236c-0.141 0-0.277 0.0558-0.376 0.156-0.0992 0.0992-0.155 0.234-0.155 0.374v0.564h-2.16v-3.09h1.69v-0.745h2.16v0.393h1.87v-0.393h2.16v0.745h1.69v3.09h-2.16v-0.564c0-0.14-0.0558-0.275-0.155-0.374-0.0992-0.1-0.234-0.156-0.376-0.156h-0.0236c-0.134 0-0.263 0.0533-0.358 0.149s-0.149 0.224-0.149 0.358c0 0.0632-0.0248 0.123-0.0682 0.166-0.0446 0.0446-0.104 0.0694-0.166 0.0694z"
            />
          </g>
        </g>
        <g stroke-width="1.24">
          <rect x="17.7" y="177" width="11.1" height="9.96" fill="#cecccb" />
          <circle cx="23.3" cy="182" r="3.48" fill="#ffdc8e" />
          <g fill="#cecccb">
            <path d="m20.8 189h-1.34v1.64c0 0.734 0.595 1.33 1.33 1.33h0.0099z" />
            <path d="m20.8 175h-1.34v-1.64c0-0.734 0.595-1.33 1.33-1.33h0.0099z" />
            <rect x="21" y="189" width="5.23" height="2.59" />
            <rect x="21" y="172" width="5.23" height="2.59" />
            <path
              d="m24.5 175c0.062 0 0.122 0.0248 0.166 0.0682 0.0434 0.0446 0.0682 0.104 0.0682 0.167 0 0.134 0.0533 0.263 0.149 0.358 0.0955 0.0942 0.224 0.148 0.358 0.148h0.0236c0.141 0 0.277-0.0558 0.376-0.155s0.155-0.234 0.155-0.374v-0.564h2.16v3.09h-1.69v0.744h-2.16v-0.392h-1.87v0.392h-2.16v-0.744h-1.69v-3.09h2.16v0.564c0 0.14 0.0558 0.275 0.155 0.374s0.234 0.155 0.376 0.155h0.0236c0.135 0 0.263-0.0533 0.358-0.148 0.0955-0.0955 0.149-0.224 0.149-0.358 0-0.0632 0.0248-0.123 0.0682-0.167 0.0446-0.0434 0.104-0.0682 0.167-0.0682z"
            />
            <path
              d="m21.9 189c-0.0632 0-0.123-0.0248-0.167-0.0694-0.0434-0.0434-0.0682-0.103-0.0682-0.166 0-0.134-0.0533-0.263-0.149-0.358-0.0955-0.0955-0.223-0.149-0.358-0.149h-0.0236c-0.141 0-0.277 0.0558-0.376 0.156-0.0992 0.0992-0.155 0.234-0.155 0.374v0.564h-2.16v-3.09h1.69v-0.745h2.16v0.393h1.87v-0.393h2.16v0.745h1.69v3.09h-2.16v-0.564c0-0.14-0.0558-0.275-0.155-0.374-0.0992-0.1-0.234-0.156-0.376-0.156h-0.0236c-0.134 0-0.263 0.0533-0.358 0.149s-0.149 0.224-0.149 0.358c0 0.0632-0.0248 0.123-0.0682 0.166-0.0446 0.0446-0.104 0.0694-0.166 0.0694z"
            />
          </g>
        </g>

        <!-- USB Connection -->
        <path
          d="m66.4 197 1.06 2.24c0.0651 0.142 0.0731 0.302 0.0207 0.448-0.0525 0.147-0.16 0.266-0.301 0.332-0.14 0.0665-0.302 0.0744-0.448 0.022-0.146-0.0525-0.266-0.16-0.332-0.301l-0.724-1.54-3e-3 0.207c-6e-3 0.488-0.206 0.955-0.556 1.3-0.35 0.342-0.821 0.529-1.31 0.522l-22.2-0.29c-0.489-6e-3 -0.955-0.206-1.3-0.556-0.341-0.35-0.529-0.821-0.522-1.31l3e-3 -0.207-0.764 1.52c-0.0701 0.14-0.192 0.244-0.34 0.292-0.147 0.0486-0.307 0.0365-0.446-0.0336l-1e-3 -1e-5c-0.138-0.0701-0.244-0.192-0.292-0.34-0.0486-0.147-0.0365-0.307 0.0336-0.447l1.11-2.21-0.602-8e-3 0.269-20.6 28.2 0.369-0.269 20.6z"
          fill="#cecccb"
          stroke-width="1.26"
        />
        <path
          d="m60.7 177-0.0236 1.8c-7.9e-4 0.0607 0.0301 0.116 0.0802 0.148 0.522 0.329 3.38 2.12 3.38 2.12l-0.0217 1.66-1.74-0.0227-0.0156 1.19-2.63-0.0344 0.0156-1.19-1.66-0.0217 0.0413-3.16c2e-3 -0.136-0.0496-0.265-0.143-0.361-0.0948-0.096-0.223-0.151-0.357-0.152l-1.58-0.0207-0.0172 1.31-6.46-0.0845 0.0172-1.31-1.58-0.0207c-0.134-2e-3 -0.264 0.0496-0.36 0.143-0.0973 0.0936-0.152 0.221-0.154 0.357l-0.0413 3.16-1.66-0.0217-0.0156 1.19-2.63-0.0344 0.0156-1.19-1.74-0.0228 0.0217-1.66s2.91-1.73 3.43-2.03c0.0522-0.0309 0.0833-0.0848 0.0841-0.146l0.0236-1.8z"
          fill="#989898"
          stroke-width="1.26"
        />

        <!-- LEDs -->
        <g stroke-width="1.44">
          <rect x="35" y="108" width="3.83" height="9.3" fill="#e5e5e5" />
          <rect x="35" y="111" width="3.83" height="5.31" fill="#f5ecde" />
          ${t && q`<circle cx="37" cy="112.5" r="4" fill="red" filter="url(#ledFilter)" />`}

          <rect x="69.5" y="108" width="3.83" height="9.3" fill="#e5e5e5" />
          <rect x="69.5" y="110" width="3.83" height="5.31" fill="#f5ecde" />
          ${s && q`<circle cx="71.5" cy="112.5" r="4" fill="blue" filter="url(#ledFilter)" />`}
        </g>

        <!-- Small Chip-->
        <rect
          transform="translate(69,137)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect
          transform="translate(82.8,160.5) rotate(180)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect
          transform="translate(87.2,142) rotate(90)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect
          transform="translate(64,155.8) rotate(270)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect x="66.9" y="140" width="17.4" height="17.4" fill="#333" stroke-width="1.61" />

        <!-- Texts -->
        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px" transform="rotate(270)">
          <tspan x="-162.21" y="12.285">VIN</tspan>
          <tspan x="-153.37" y="12.317">GND</tspan>
          <tspan x="-143.03" y="12.269">D13</tspan>
          <tspan x="-132.81" y="12.130">D12</tspan>
          <tspan x="-123.10" y="12.514">D14</tspan>
          <tspan x="-113.82" y="12.481">D27</tspan>
          <tspan x="-103.55" y="12.580">D26</tspan>
          <tspan x="-94.204" y="12.509">D25</tspan>
          <tspan x="-84.482" y="12.632">D33</tspan>
          <tspan x="-74.139" y="12.294">D32</tspan>
          <tspan x="-64.263" y="12.750">D35</tspan>
          <tspan x="-54.385" y="12.631">D34</tspan>
          <tspan x="-44.529" y="12.468">VN</tspan>
          <tspan x="-35.205" y="12.546">VP</tspan>
          <tspan x="-25.439" y="12.846">EN</tspan>
          <tspan x="-163.01" y="95.712">3V3</tspan>
          <tspan x="-153.64" y="95.392">GND</tspan>
          <tspan x="-142.86" y="95.431">D15</tspan>
          <tspan x="-131.36" y="95.296">D2</tspan>
          <tspan x="-122.53" y="95.505">D4</tspan>
          <tspan x="-114.75" y="95.613">RX2</tspan>
          <tspan x="-104.84" y="95.442">TX2</tspan>
          <tspan x="-93.899" y="95.430">D5</tspan>
          <tspan x="-85.460" y="95.585">D18</tspan>
          <tspan x="-75.415" y="95.747">D19</tspan>
          <tspan x="-65.796" y="95.687">D21</tspan>
          <tspan x="-55.802" y="95.818">RX0</tspan>
          <tspan x="-45.850" y="95.613">TX0</tspan>
          <tspan x="-36.582" y="96.012">D22</tspan>
          <tspan x="-26.250" y="95.903">D23</tspan>
        </text>
        <text x="30" y="59" fill="#cecccb" font-family="sans-serif" font-size="15px">ESP32</text>

        <!-- Antenna -->
        <path
          d="m24.3 22.1v-18.8h8v11.5h10.2v-11h8.5v10.5h10v-10.5h17.8v20.2"
          fill="none"
          stroke="#4f4c48"
          stroke-width="1px"
        />
        <path d="m69.7 4.16v19.5" fill="none" stroke="#4f4c48" stroke-width="1px" />
      </svg>
    `;
        }
      };
      rr([N()], J0.prototype, "led1", void 0);
      rr([N()], J0.prototype, "ledPower", void 0);
      J0 = rr([I("wokwi-esp32-devkit-v1")], J0);
    });
    var or, Z0, Ul = F(() => {
      g();
      R();
      ee();
      we();
      or = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, Z0 = class extends T {
        constructor() {
          super(...arguments), this.ledPower = false, this.ledSignal = false, this.pinInfo = [{ name: "VCC", y: 14.6, x: 199, number: 1, signals: [xe()] }, { name: "GND", y: 24.3, x: 199, number: 2, signals: [ge()] }, { name: "DOUT", y: 34, x: 199, number: 3, signals: [] }, { name: "AOUT", y: 43.7, x: 199, number: 4, signals: [] }];
        }
        render() {
          let { ledPower: t, ledSignal: s } = this;
          return O`
      <svg
        width="52.904mm"
        height="16.267mm"
        version="1.1"
        viewBox="0 0 200 61.5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m180 1.49e-7h-136v61.5h136zm-129 52c1.9 0 3.44 1.5 3.44 3.34s-1.54 3.34-3.44 3.34-3.44-1.5-3.44-3.34 1.54-3.34 3.44-3.34zm98.3-29.8c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55zm-98.3-19.4c1.9 0 3.44 1.5 3.44 3.34 0 1.84-1.54 3.34-3.44 3.34s-3.44-1.5-3.44-3.34c0-1.84 1.54-3.34 3.44-3.34z"
          fill="#1c2546"
        />
        <rect
          x="45.5"
          y="20.1"
          width="11.2"
          height="22.2"
          fill="none"
          stroke="#fff"
          stroke-width="1.08px"
        />
        <circle cx="51.1" cy="25.6" r="3.14" fill="#dae3eb" />
        <circle cx="51.1" cy="36.8" r="3.14" fill="#dae3eb" />
        <path
          d="m51.1 25.7c0-0.199-0.079-0.39-0.219-0.53-0.141-0.141-0.332-0.22-0.53-0.22h-13.2v1.5h13.2c0.198 0 0.389-0.079 0.53-0.219 0.14-0.141 0.219-0.332 0.219-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m51.1 36.7c0-0.198-0.079-0.389-0.219-0.53-0.141-0.14-0.332-0.219-0.53-0.219h-13.2v1.5h13.2c0.198 0 0.389-0.079 0.53-0.22 0.14-0.14 0.219-0.331 0.219-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m35.2 20.1h-25.2c-5.49 0-9.94 4.45-9.94 9.94v1e-3c0 5.49 4.45 9.94 9.94 9.94h25.2z"
          fill="#29261c"
        />
        <clipPath id="c">
          <path
            d="m35.18 20.14h-25.2c-5.49 0-9.94 4.45-9.94 9.94v1e-3c0 5.49 4.45 9.94 9.94 9.94h25.2z"
          />
        </clipPath>
        <g clip-path="url(#c)">
          <path
            d="m37.68 21.94c-12.6 0-25.1-0.227-37.7 0.917-0.196 0.018 0 4.25 0 4.25 12.8-1.41 25-1.08 37.7-0.669z"
            fill="#47434d"
          />
        </g>
        <rect x="32.6" y="17.9" width="5.06" height="25.7" fill="#29261c" />
        <clipPath id="b">
          <rect x="32.68" y="17.94" width="5.06" height="25.7" />
        </clipPath>
        <g clip-path="url(#b)">
          <path
            d="m51.98 20.84c-12.6 0-25.1-0.228-37.7 0.916-0.195 0.018 0 4.25 0 4.25 12.8-1.41 25-1.08 37.7-0.669z"
            fill="#47434d"
          />
        </g>
        <g fill="none" stroke-width="1.08px">
          <g stroke="#fff">
            <path d="m70.2 32.4h-7.47v9.67h7.47" />
            <path d="m136 10.4v-7.47h-9.67v7.47" />
            <path d="m155 12.8h7.47v-9.67h-7.47" />
            <path d="m155 55.8h7.47v-9.67h-7.47" />
            <path d="m136 43v-7.47h-9.67v7.47" />
            <path d="m70.2 45.2h-7.47v9.67h7.47" />
            <path d="m75.1 32.4h7.47v9.67h-7.47" />
            <path d="m136 15.2v7.47h-9.67v-7.47" />
            <path d="m151 12.8h-7.47v-9.67h7.47" />
            <path d="m151 55.8h-7.47v-9.67h7.47" />
            <path d="m136 47.9v7.47h-9.67v-7.47" />
            <path d="m75.1 45.2h7.47v9.67h-7.47" />
            <path
              d="m75.1 20h4.46c2.67 0 4.83 2.16 4.83 4.84v1e-3c0 2.67-2.16 4.84-4.83 4.84h-4.46"
            />
            <path
              d="m75.1 6.62h4.46c2.67 0 4.83 2.16 4.83 4.83v1e-3c0 2.67-2.16 4.84-4.83 4.84h-4.46"
            />
            <path
              d="m70.2 20h-4.46c-2.67 0-4.83 2.16-4.83 4.84v1e-3c0 2.67 2.16 4.84 4.83 4.84h4.46"
            />
            <path
              d="m70.2 6.62h-4.46c-2.67 0-4.83 2.16-4.83 4.83v1e-3c0 2.67 2.16 4.84 4.83 4.84h4.46"
            />
          </g>
          <ellipse cx="51.1" cy="6.11" rx="3.43" ry="3.34" stroke="#a8b6ba" />
          <ellipse cx="51.1" cy="55.4" rx="3.43" ry="3.34" stroke="#a8b6ba" />
          <g stroke="#fff">
            <path d="m50.6 44.7v4.75" />
            <path d="m50.6 12.1v4.75" />
            <path d="m53 14.5h-4.75" />
          </g>
        </g>
        <g fill="#dae3eb">
          <rect x="64.3" y="8.69" width="16.7" height="5.52" />
          <rect x="64.3" y="22" width="16.7" height="5.52" />
          <rect x="64.3" y="34.5" width="16.7" height="5.52" />
        </g>
        <rect x="68.4" y="34.3" width="8.43" height="5.9" fill="#29261c" />
        <path d="m134 21.2v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m134 17v-8.43h-5.9v8.43z" fill="#29261c" />

        <!-- LEDs -->
        <rect x="145" y="5.23" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="149" y="5.04" width="8.43" height="5.9" fill="#fffefe" />
        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${t && q`<circle cx="153.2" cy="7.5" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}
        <rect x="145" y="48.3" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="149" y="48.1" width="8.43" height="5.9" fill="#fffefe" />
        ${s && q`<circle cx="153.2" cy="51.3" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}

        <path d="m134 53.8v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m134 49.7v-8.43h-5.9v8.43z" fill="#29261c" />
        <rect x="64.3" y="47.5" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="68.4" y="8.5" width="8.43" height="5.9" fill="#907463" />
        <rect x="68.4" y="21.8" width="8.43" height="5.9" fill="#907463" />
        <rect x="68.4" y="47.3" width="8.43" height="5.9" fill="#29261c" />
        <g fill="#dae3eb">
          <path
            d="m99.2 34.6h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m99.2 40.4h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m99.2 46.2h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m99.2 52h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m111 55.1h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m111 49.3h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m111 43.5h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m111 37.7h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
        </g>
        <rect x="97.6" y="33.2" width="16.1" height="23.3" fill="#29261c" />
        <rect x="89.4" width="32.1" height="32.1" fill="#466fb5" />
        <g fill="none" stroke="#2e60aa" stroke-width="1.63px">
          <path d="m95.6 7.35 13.9 17.1" />
          <path d="m112 8.62-14.9 13.2" />
          <path d="m114 12.7-19.2 5.13" />
          <path d="m114 17.3-19.5-4.06" />
          <path d="m113 21.8-5.14-4.58" />
          <path d="m105 27.6v-9.83" />
          <path d="m100 24.7 3.14-5.18" />
        </g>
        <circle cx="105" cy="16" r="6.56" fill="#bcc2d5" />
        <clipPath id="a">
          <circle cx="105.08" cy="16.04" r="6.56" />
        </clipPath>
        <g clip-path="url(#a)" fill="none" stroke="#3f3c40" stroke-width="2.5px">
          <path d="m105.08 6.74v18.6" />
          <path d="m115.08 16.04h-18.6" />
        </g>
        <path
          d="m149 19.8c5.5 0 9.96 4.46 9.96 9.96s-4.46 9.96-9.96 9.96-9.96-4.46-9.96-9.96 4.46-9.96 9.96-9.96zm0 2.4c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55z"
          fill="#d4d0d1"
        />
        <path
          d="m169.1 10.2v38.6h8.39v-38.6z"
          fill="#1c2546"
          stroke="#fff"
          stroke-linejoin="round"
          stroke-width=".9px"
        />
        <g fill="#29261c">
          <path d="m170 40.75v6.55h6.55v-6.55z" />
          <path d="m170 31.05v6.55h6.55v-6.55z" />
          <path d="m170 21.25v6.55h6.55v-6.55z" />
          <path d="m170 11.55v6.55h6.55v-6.55z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m173 42.55c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.271-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.423v-2.04c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />
          <path
            d="m173 32.85c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.271-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.423v-2.04c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />
          <path
            d="m173 23.15c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.27-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.03c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />

          <path
            d="m173 13.45c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.27-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.03c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />
        </g>
        <text fill="#fffefe" font-family="sans-serif" font-size="8px">
          <tspan x="171" y="10">+</tspan>
          <tspan x="164.3" y="26.5">-</tspan>
          <tspan x="162.5" y="36.9">D</tspan>
          <tspan x="171" y="56">A</tspan>
        </text>
      </svg>
    `;
        }
      };
      or([N()], Z0.prototype, "ledPower", void 0);
      or([N()], Z0.prototype, "ledSignal", void 0);
      Z0 = or([I("wokwi-flame-sensor")], Z0);
    });
    var Qn, s0, Wl = F(() => {
      g();
      R();
      ee();
      Yn();
      we();
      bt();
      Qn = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, s0 = class extends T {
        constructor() {
          super(...arguments), this.led1 = false, this.ledPower = false, this.resetPressed = false, this.pinInfo = [{ name: "GND.1", x: 218.5, y: 23.3, signals: [{ type: "power", signal: "GND" }] }, { name: "VCC.1", x: 218.5, y: 32.9, signals: [{ type: "power", signal: "VCC", voltage: 5 }] }, { name: "PB4", x: 218.5, y: 42.5, signals: [Y(2), { type: "pwm" }] }, { name: "PB5", x: 218.5, y: 52.2, signals: [Y(0)] }, { name: "PB3", x: 218.5, y: 61.7, signals: [Y(3)] }, { name: "PB2", x: 218.5, y: 71.2, signals: [ce("SCK"), ve("SCL"), Y(1)] }, { name: "PB1", x: 218.5, y: 80.9, signals: [ce("MISO"), { type: "pwm" }] }, { name: "PB0", x: 218.5, y: 90.5, signals: [ce("MOSI"), ve("SDA"), { type: "pwm" }] }, { name: "VIN", x: 132.7, y: 8.1, signals: [{ type: "power", signal: "VCC" }] }, { name: "GND.2", x: 142.9, y: 8.1, signals: [{ type: "power", signal: "GND" }] }, { name: "VCC.2", x: 153, y: 8.1, signals: [{ type: "power", signal: "VCC", voltage: 5 }] }];
        }
        static get styles() {
          return re`
      text {
        font-size: 2px;
        font-family: monospace;
        user-select: none;
      }
      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: #eee;
        outline: none;
      }
    `;
        }
        render() {
          let { ledPower: t, led1: s } = this;
          return O`
      <svg
        width="64mm"
        height="30mm"
        version="1.1"
        viewBox="0 0 64 30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="ledFilter" x="-0.8" y="-0.8" height="2.8" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>

        ${n0}

        <!-- PCB -->
        <path
          d="M63.1 0H12.5v30h50.6V0zM22.2 25.9a1.57 1.57 0 11-.002 3.142A1.57 1.57 0 0122.2 25.9zm38.4 0a1.57 1.57 0 11-.002 3.138A1.57 1.57 0 0160.6 25.9zM22.2 1a1.57 1.57 0 110 3.14 1.57 1.57 0 010-3.14zm38.4 0a1.57 1.57 0 11-.002 3.142A1.57 1.57 0 0160.6 1z"
          fill="#2c8240"
        />

        <!-- Holes -->
        <g fill="#e6e6e6">
          <path
            d="M30.6 3.3a.752.752 0 10-1.503 0v1.46a.752.752 0 001.503 0V3.3zM26.3 3.3a.752.752 0 00-1.504 0v1.46a.752.752 0 001.504 0V3.3z"
          />
          <path
            d="M48.2 6.44a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748zM54.2 6.44a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748zM54.2 2.09a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748zM48.2 2.09a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748z"
          />
        </g>

        <g fill="#848400">
          <circle cx="15.4" cy="20.8" r="1.57" />
          <circle cx="15.4" cy="9.28" r="1.57" />
          <circle cx="29.2" cy="7.69" r=".94" />
          <circle cx="21.7" cy="7.69" r=".94" />
          <circle cx="21.7" cy="10.5" r=".94" />
          <circle cx="29.2" cy="10.5" r=".94" />
          <circle cx="36.7" cy="10.6" r=".94" />
          <circle cx="33.6" cy="10.6" r=".94" />
          <circle cx="36.7" cy="20.5" r=".94" />
          <circle cx="33.6" cy="20.5" r=".94" />
          <circle cx="20.6" cy="22.7" r=".94" />
          <circle cx="21.8" cy="19.8" r=".94" />
          <circle cx="29.3" cy="19.8" r=".94" />
          <circle cx="30.6" cy="16.9" r=".94" />
          <circle cx="20.6" cy="16.9" r=".94" />
          <circle cx="30.6" cy="13.9" r=".94" />
          <circle cx="17.8" cy="11.7" r=".94" />
          <circle cx="17.8" cy="13.9" r=".94" />
          <circle cx="20.6" cy="13.9" r=".94" />
          <circle cx="17.8" cy="16.1" r=".94" />
          <circle cx="17.8" cy="18.3" r=".94" />
          <circle cx="30.6" cy="22.7" r=".94" />
          <circle cx="33.6" cy="27" r=".94" />
          <circle cx="33.6" cy="24.8" r=".94" />
          <circle cx="38.4" cy="27" r=".94" />
          <circle cx="38.4" cy="24.8" r=".94" />
        </g>

        <g fill="#fff">
          <circle cx="15.4" cy="20.8" r="1.05" />
          <circle cx="15.4" cy="9.28" r="1.05" />
          <circle cx="29.2" cy="7.69" r=".52" />
          <circle cx="21.7" cy="7.69" r=".52" />
          <circle cx="21.7" cy="10.5" r=".52" />
          <circle cx="29.2" cy="10.5" r=".52" />
          <circle cx="36.7" cy="10.6" r=".52" />
          <circle cx="33.6" cy="10.6" r=".52" />
          <circle cx="36.7" cy="20.5" r=".52" />
          <circle cx="33.6" cy="20.5" r=".52" />
          <circle cx="20.6" cy="22.7" r=".52" />
          <circle cx="21.8" cy="19.8" r=".52" />
          <circle cx="29.3" cy="19.8" r=".52" />
          <circle cx="30.6" cy="16.9" r=".52" />
          <circle cx="20.6" cy="16.9" r=".52" />
          <circle cx="30.6" cy="13.9" r=".52" />
          <circle cx="17.8" cy="11.7" r=".52" />
          <circle cx="17.8" cy="13.9" r=".52" />
          <circle cx="20.6" cy="13.9" r=".52" />
          <circle cx="17.8" cy="16.1" r=".52" />
          <circle cx="17.8" cy="18.3" r=".52" />
          <circle cx="30.6" cy="22.7" r=".52" />
          <circle cx="33.6" cy="27" r=".52" />
          <circle cx="33.6" cy="24.8" r=".52" />
          <circle cx="38.4" cy="27" r=".52" />
          <circle cx="38.4" cy="24.8" r=".52" />
        </g>

        <!-- USB Connector -->
        <g fill="#b2b2b2">
          <path d="M15.6 11h1.02v1.53H15.6zM16.6 11.5h1.38v.45H16.6z" />
          <path d="M15.6 13.2h1.02v1.53H15.6zM16.6 13.7h1.38v.45H16.6z" />
          <path d="M15.6 15.3h1.02v1.53H15.6zM16.6 15.9h1.38v.45H16.6z" />
          <path d="M15.6 17.5h1.02v1.53H15.6zM16.6 18.1h1.38v.45H16.6z" />
        </g>

        <path d="M-.145 9.97h15.8v10.1h-15.8z" fill="#999" />
        <path d="M-.147 9.97h15v9.24h-15z" fill="#ccc" />
        <path
          d="M11.4 14.6h.682v.877H11.4zM2.45 16.3h1.41v2.08H2.45zM2.45 11.1h1.41v2.08H2.45z"
          fill="#999"
        />

        <!-- Pin Headers -->
        <g transform="translate(59.1 4.7) rotate(90 0 0)">
          <rect width="${0.38 + 2.54 * 8}" height="2.54" fill="url(#pins-female)" />
        </g>

        <!-- Pin Labels -->
        <text fill="#fff">
          <tspan x="59.5" dy="6.54">GND</tspan>
          <tspan x="59.5" dy="2.54">VCC</tspan>
          <tspan x="60.5" dy="2.54">5</tspan>
          <tspan x="60.5" dy="2.54">4</tspan>
          <tspan x="60.5" dy="2.54">3</tspan>
          <tspan x="60.5" dy="2.54">2</tspan>
          <tspan x="60.5" dy="2.54">1</tspan>
          <tspan x="60.5" dy="2.54">0</tspan>
        </text>

        <!-- Pin Bar -->
        <path d="M41.8 1.37l-.588-.588h-1.53l-.587.588v1.53l.587.587h1.53l.588-.587V2.22z" />
        <path d="M39.2 1.37l-.588-.587h-1.53l-.588.587v1.53l.588.587h1.53l.588-.587V2.22z" />
        <path d="M34.4 3.48h1.53l.588-.587v-1.53l-.588-.587H34.4l-.587.587v1.53l.587.587z" />

        <g fill="#8c8663">
          <path d="M40.1 1.7h.863v.864H40.1z" />
          <path d="M37.4 1.7h.863v.864H37.4z" />
          <path d="M34.7 1.7h.863v.864H34.7z" />
        </g>

        <text transform="translate(33.1 6) rotate(270 0 0)" fill="#fff" style="font-size: 1.4">
          <tspan x="0" dy="2.5">VIN</tspan>
          <tspan x="0" dy="2.5">GND</tspan>
          <tspan x="0" dy="2.5">VCC</tspan>
        </text>

        <!-- MCU -->
        <path
          d="M52.6 17.7h1.22v.873H52.6zM50.2 17.7h1.22v.873H50.2zM47.8 17.7h1.22v.873H47.8zM45.3 17.7h1.22v.873H45.3zM45.3 10.6h1.22v.858H45.3zM47.8 10.6h1.22v.858H47.8zM50.2 10.6h1.22v.858H50.2zM52.6 10.6h1.22v.858H52.6z"
          fill="#b2b2b2"
        />
        <path d="M44.7 11.5h9.77v6.28H44.7z" fill="#313131" />

        <g fill="#212121">
          <path d="M54.4 15.7a1.13 1.13 0 010-2.26v2.27z" />
          <circle cx="53.3" cy="12.6" r=".52" />
        </g>

        <text x="45.14" y="13.4" fill="olive" style="font-family: sans-serif; font-size: 1.6">
          <tspan x="45.14" y="13.4">ATTINY85</tspan>
        </text>

        <!-- LED Silk -->
        <path
          d="M34.6 27.65a2.003 2.003 0 001.01-1.74m.001 0a2 2 0 00-.711-1.53m-3.31 1.53c0 .741.41 1.42 1.06 1.77m-.341-3.32a2.01 2.01 0 00-.723 1.54m7.79 1.74a2.003 2.003 0 001.01-1.74m-.001 0a2 2 0 00-.711-1.53m-3.31 1.53c0 .741.41 1.42 1.06 1.77m-.342-3.32a2.008 2.008 0 00-.723 1.54"
          fill="none"
          stroke="#fff"
          stroke-width=".25"
        />

        <!-- Power LED -->
        <g fill="#00d300">
          <circle cx="33.6" cy="25.9" r="1.6" fill-opacity=".64" />
          <circle cx="33.6" cy="25.9" r="1.2" fill-opacity=".92" />
        </g>
        ${t && q`<circle cx="33.6" cy="25.9" r="1.8" fill="#03f704" filter="url(#ledFilter)" />`}

        <!-- LED1 -->
        <g fill="#d8e208">
          <circle cx="38.35" cy="25.9" r="1.6" fill-opacity=".64" />
          <circle cx="38.35" cy="25.9" r="1.2" fill-opacity=".92" />
        </g>
        ${s && q`<circle cx="38.35" cy="25.9" r="1.8" fill="#fcfd00" filter="url(#ledFilter)" />`}

        <g fill="#fff">
          <text x="32.5" dy="23.4">ON</text>
          <text x="36.3" dy="23.4">LED1</text>
        </g>

        <!-- Capacitors -->
        <circle cx="41" cy="9.6" r="2.7" />
        <circle cx="41" cy="9.6" r="1.74" fill="#b2b2b2" />
        <path
          d="M41.1 11.3c-.429.003-.664-.089-1.1-.35l-.288 1.01c.396.226.842.349 1.3.356a2.84 2.84 0 001.4-.375l-.256-1.02c-.425.26-.555.371-1.06.375z"
          fill="#fff"
        />

        <ellipse cx="34.7" cy="7.91" rx="2.68" ry="1.13" fill="#f60" />
        <ellipse cx="34.7" cy="7.5" rx="1.25" ry=".413" />

        <!-- Diodes -->
        <g fill="#b2b2b2">
          <path
            d="M29.55 7.69a.357.357 0 00-.356-.357h-7.5a.356.356 0 000 .713h7.5c.196 0 .356-.16.356-.356z"
          />
          <path
            d="M29.55 10.5a.357.357 0 00-.356-.357h-7.5a.356.356 0 000 .713h7.5c.196 0 .356-.16.356-.356z"
          />
          <path
            d="M29.65 19.8a.357.357 0 00-.356-.356h-7.5a.357.357 0 100 .713h7.5c.196 0 .356-.16.356-.357z"
          />
        </g>

        <g fill="#ff2a2a">
          <path d="M23.2 8.88h4.47c.135 0 .111-2.38 0-2.38H23.2c-.145 0-.157 2.38 0 2.38z" />
          <path d="M27.7 11.7h-4.47c-.135 0-.112-2.38 0-2.38h4.47c.145 0 .157 2.38 0 2.38z" />
          <path d="M27.7 21h-4.47c-.134 0-.111-2.38 0-2.38h4.47c.145 0 .158 2.38 0 2.38z" />
        </g>

        <g fill="#fff" fill-opacity=".74">
          <path d="M24.1 9.32h.563v2.38H24.1z" />
          <path d="M24 18.6h.563v2.38H24z" />
          <path d="M26.4 6.5h.563v2.38H26.4z" />
        </g>

        <g fill-opacity=".4">
          <path
            d="M23.2 6.5c.205-.005.406 0 .609 0h3.86c.026 0 .057.24.052.24h-4.59c-.006 0 .025-.239.066-.24z"
          />
          <path
            d="M27.7 9.32c-.206-.005-.407 0-.609 0h-3.86c-.026 0-.057.239-.052.239h4.59c.006 0-.024-.238-.065-.239z"
          />
          <path
            d="M27.7 18.6c-.205-.005-.406 0-.609 0h-3.86c-.026 0-.057.239-.052.239h4.59c.006 0-.025-.238-.066-.239z"
          />
        </g>

        <!-- Resistors -->
        <g fill="#b2b2b2">
          <path
            d="M31 13.9a.356.356 0 00-.356-.356h-10.1a.356.356 0 100 .712h10.1A.356.356 0 0031 13.9z"
          />
          <path
            d="M31 16.9a.356.356 0 00-.356-.356h-10.1a.356.356 0 100 .713h10.1c.197 0 .356-.16.356-.357z"
          />
          <path
            d="M31 22.7a.356.356 0 00-.356-.356h-10.1a.356.356 0 100 .713h10.1c.197 0 .356-.16.356-.357z"
          />
          <path
            d="M33.6 10.2a.356.356 0 00-.356.356v9.98a.356.356 0 00.713 0v-9.98a.356.356 0 00-.357-.356z"
          />
          <path
            d="M36.7 10.2a.356.356 0 00-.357.356v9.98a.356.356 0 00.713 0v-9.98a.356.356 0 00-.356-.356z"
          />
        </g>

        <g fill="#d9b477">
          <path
            d="M23.8 15.8a1.369 1.369 0 00-.477-.103h-.69a.253.253 0 00-.25.25v1.86c0 .138.113.25.25.25h.69c.138 0 .352-.047.477-.102l.025-.013c.152-.062.314-.097.478-.102h2.49c.138 0 .352.047.477.102l.026.013c.124.057.339.102.477.102h.689c.138 0 .25-.112.251-.25v-1.86a.252.252 0 00-.251-.25h-.689a1.42 1.42 0 00-.477.103l-.026.012a1.369 1.369 0 01-.477.103h-2.49c-.138 0-.353-.048-.478-.103L23.8 15.8z"
          />
          <path
            d="M23.7 12.8a1.351 1.351 0 00-.477-.103h-.69a.252.252 0 00-.25.25v1.86c0 .138.112.25.25.25h.69c.137 0 .352-.047.477-.102l.025-.012c.125-.058.34-.103.477-.103h2.49c.138 0 .353.048.478.103l.025.012c.125.057.34.102.477.102h.69c.137 0 .25-.113.25-.25v-1.86a.252.252 0 00-.25-.25h-.69a1.42 1.42 0 00-.477.103l-.025.012a1.357 1.357 0 01-.478.103h-2.49a1.42 1.42 0 01-.477-.103L23.7 12.8z"
          />
          <path
            d="M23.8 21.6a1.373 1.373 0 00-.477-.102h-.69a.25.25 0 00-.25.25v1.86c0 .138.112.25.25.25h.69c.137 0 .352-.048.477-.103l.025-.012c.125-.057.34-.102.477-.102h2.49c.138 0 .353.047.477.102l.026.012c.125.058.339.103.477.103h.69c.137 0 .25-.113.25-.25v-1.86a.251.251 0 00-.25-.25h-.69c-.138 0-.352.047-.477.102l-.026.013a1.368 1.368 0 01-.477.102h-2.49a1.42 1.42 0 01-.477-.102L23.8 21.6z"
          />
          <path
            d="M34.7 13.8c.058-.125.103-.34.103-.477v-.69a.252.252 0 00-.25-.25h-1.86a.25.25 0 00-.25.25v.69c0 .137.047.352.102.477l.013.025c.057.125.102.34.102.477v2.49c0 .138-.047.353-.102.477l-.013.026a1.373 1.373 0 00-.102.477v.69c0 .138.112.25.25.25h1.86a.252.252 0 00.25-.25v-.69c0-.138-.048-.352-.103-.477l-.012-.026a1.369 1.369 0 01-.103-.477v-2.49c0-.137.048-.352.103-.477l.012-.025z"
          />
          <path
            d="M37.7 13.7c.058-.124.103-.339.103-.477v-.69a.253.253 0 00-.25-.25h-1.86a.252.252 0 00-.25.25v.69c0 .138.047.353.102.477l.012.026c.058.124.103.339.103.477v2.49c0 .138-.047.352-.103.477l-.012.026a1.346 1.346 0 00-.102.477v.69c0 .138.112.25.25.25h1.86a.253.253 0 00.25-.25v-.69a1.41 1.41 0 00-.103-.477l-.012-.026a1.369 1.369 0 01-.103-.477v-2.49c0-.138.048-.353.103-.477l.012-.026z"
          />
        </g>

        <path d="M24.6 21.71h.642v1.92H24.6z" fill="#008000" />

        <g fill="#00f">
          <path
            d="M23.9 12.85a.809.809 0 01-.107-.04l-.025-.013a1.378 1.378 0 00-.478-.102h-.03v2.36h.03c.138 0 .353-.047.478-.103l.025-.012a.688.688 0 01.107-.04V12.9z"
          />
          <path
            d="M23.9 15.85a.822.822 0 01-.108-.04l-.025-.013a1.373 1.373 0 00-.477-.102h-.03v2.36h.03c.137 0 .352-.047.477-.102l.025-.013a.7.7 0 01.108-.04V15.9z"
          />
        </g>

        <g fill="#8a3d06">
          <path
            d="M24 21.66a.696.696 0 01-.108-.039l-.025-.013a1.397 1.397 0 00-.477-.103h-.03v2.36h.03c.137 0 .352-.048.477-.103l.025-.012a.583.583 0 01.108-.04V21.7z"
          />
          <path
            d="M34.64 13.9c.013-.04.025-.077.04-.107l.013-.026c.057-.124.102-.339.102-.477v-.03h-2.36v.03c0 .138.047.353.103.477l.012.026c.015.03.028.067.04.107h2.05z"
          />
          <path
            d="M37.65 13.9a.822.822 0 01.04-.108l.013-.025c.057-.125.102-.34.102-.477v-.03h-2.36v.03c0 .137.047.352.102.477l.012.025c.016.03.028.068.04.108h2.05z"
          />
        </g>

        <g fill="#ad9f4e">
          <path d="M27.8 12.7h.244v2.36H27.8z" />
          <path d="M27.9 15.7h.244v2.36H27.9z" />
          <path d="M35.5 17.8h2.36v.244H35.5z" />
          <path d="M27.8 21.5h.244v2.36H27.8z" />
          <path d="M32.4 17.8h2.36v.244H32.4z" />
        </g>

        <g fill="#b3b3b3">
          <path d="M24.5 12.9h.642v1.92H24.5z" />
          <path d="M24.5 15.9h.642v1.92H24.5z" />
        </g>

        <g fill="#c40808">
          <path d="M25.9 21.72h.642v1.92H25.9z" />
          <path d="M32.65 15.8h1.92v.642H32.6z" />
          <path d="M35.65 15.8h1.92v.642H35.7z" />
        </g>

        <g fill="#1a1a1a">
          <path d="M25.8 12.9h.642v1.92H25.8z" />
          <path d="M25.8 15.9h.642v1.92H25.8z" />
          <path d="M32.65 14.5h1.92v.642H32.6z" />
          <path d="M35.65 14.5h1.92v.642H35.7z" />
        </g>

        <!-- Regulator -->
        <ellipse cx="27.7" cy="2.93" rx="2.31" ry="2.3" fill="#1a1a1a" />
        <path d="M25.4 2.93h4.61v2.3H25.4z" />

        <!-- Reset Button  -->
        <path
          d="M46.1 6.1h1.17v.69H46.1zM52.2 6.1h1.17v.69H52.2zM52.2 1.74h1.17v.69H52.2zM46.1 1.74h1.17v.69H46.1z"
          fill="#b2b2b2"
        />
        <path
          d="M52.5 2.16a.535.535 0 00-.534-.535h-4.49a.535.535 0 00-.534.535v4.28c0 .295.239.535.534.535h4.49c.295 0 .534-.24.534-.535V2.16z"
          fill="#999"
        />

        <circle cx="47.8" cy="6.18" r=".4" />
        <circle cx="51.7" cy="6.18" r=".4" />
        <circle cx="51.7" cy="2.42" r=".4" />
        <circle cx="47.8" cy="2.42" r=".4" />

        <g stroke-width=".1" paint-order="fill stroke">
          <circle
            id="reset-button"
            cx="49.7"
            cy="4.3"
            r="1.4"
            fill="#000"
            stroke="#3f3f3f"
            tabindex="0"
            @mousedown=${() => this.down()}
            @touchstart=${() => this.down()}
            @mouseup=${() => this.up()}
            @mouseleave=${() => this.leave()}
            @touchend=${() => this.leave()}
            @keydown=${(i) => Ee.includes(i.key) && this.down()}
            @keyup=${(i) => Ee.includes(i.key) && this.up()}
          />
        </g>

        <!-- Logo -->
        <g fill="#fff">
          <path d="M55.5 25.1h-3.54v2.42h3.54V25.1zm-.174.174v2.07h-3.19v-2.07h3.19z" />
          <path
            d="M56 23.6a.514.514 0 00-.514-.514h-14a.514.514 0 00-.514.514v1.03c0 .283.23.514.514.514h14A.515.515 0 0056 24.63V23.6z"
          />
        </g>
        <text
          x="41.14"
          y="24.9"
          fill="#2c8240"
          style="font-family: sans-serif; font-weight: bold; font-size: 2.15"
        >
          FRANZININHO
        </text>
        <text
          x="52.2"
          y="26.95"
          fill="#fff"
          style="font-family: sans-serif; font-weight: bold; font-size: 1.78"
        >
          DIY
        </text>
      </svg>
    `;
        }
        down() {
          this.resetPressed || (this.resetPressed = true, this.resetButton.style.stroke = "#333", this.dispatchEvent(new CustomEvent("button-press", { detail: "reset" })));
        }
        up() {
          this.resetPressed && (this.resetPressed = false, this.resetButton.style.stroke = "", this.dispatchEvent(new CustomEvent("button-release", { detail: "reset" })));
        }
        leave() {
          this.resetButton.blur(), this.up();
        }
      };
      Qn([N()], s0.prototype, "led1", void 0);
      Qn([N()], s0.prototype, "ledPower", void 0);
      Qn([N()], s0.prototype, "resetPressed", void 0);
      Qn([xt("#reset-button")], s0.prototype, "resetButton", void 0);
      s0 = Qn([I("wokwi-franzininho")], s0);
    });
    var lr, Q0, Xl = F(() => {
      g();
      R();
      ee();
      we();
      lr = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, Q0 = class extends T {
        constructor() {
          super(...arguments), this.ledPower = false, this.ledD0 = false, this.pinInfo = [{ name: "AOUT", y: 16.5, x: 137, number: 1, signals: [] }, { name: "DOUT", y: 26.4, x: 137, number: 2, signals: [] }, { name: "GND", y: 36.5, x: 137, number: 3, signals: [ge()] }, { name: "VCC", y: 46.2, x: 137, number: 4, signals: [xe()] }];
        }
        render() {
          let { ledPower: t, ledD0: s } = this;
          return O`
      <svg
        width="36.232mm"
        height="16.617mm"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 137 59.5"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <pattern id="a" width="4.1" height="4.1" patternUnits="userSpaceOnUse">
            <path
              d="m0 0v4.09h0.4v-0.85l0.42 0.381v0.469h0.4v-0.0996l0.109 0.0996h0.711v-0.799l0.42 0.379v0.42h0.398v-0.0488l0.0547 0.0488h0.766v-0.75l0.42 0.381v0.369h0.4v-4.09h-0.4v0.311l-0.334-0.311h-0.598l0.111 0.0996v0.9l-0.42-0.379v-0.621h-0.398v0.25l-0.277-0.25h-0.6l0.0566 0.0508v0.9l-0.42-0.381v-0.57h-0.4v0.201l-0.223-0.201zm0.4 0.359 0.42 0.381v0.9l-0.42-0.381zm1.64 0.0508 0.42 0.391v0.889l-0.42-0.379zm1.64 0.0605 0.42 0.379v0.891l-0.42-0.381zm-2.46 0.639 0.42 0.381v0.9l-0.42-0.381zm1.64 0.0508 0.42 0.381v0.898l-0.42-0.379zm-2.46 0.641 0.42 0.379v0.9l-0.42-0.379zm1.64 0.0488 0.42 0.381v0.9l-0.42-0.381zm1.64 0.0508 0.42 0.379v0.9l-0.42-0.379zm-2.46 0.65 0.42 0.379v0.9l-0.42-0.379zm1.64 0.0488 0.42 0.381v0.9l-0.42-0.381z"
              fill="#949392"
            />
          </pattern>
          <g id="pin">
            <path
              fill="#c6bf95"
              d="m29 4.6c0.382 0 0.748-0.152 1.02-0.422s0.422-0.636 0.422-1.02v-1e-3c0-0.382-0.152-0.748-0.422-1.02s-0.636-0.422-1.02-0.422h-26.1c-0.234 0-0.423 0.189-0.423 0.423v2.04c0 0.234 0.189 0.423 0.423 0.423h26.1z"
            />
            <rect x="0" y="0" width="6.9" height="6.9" />
          </g>
        </defs>

        <!-- Board -->
        <path
          d="m113 0h-113v59.5h113zm-1.6 53.2c0 2.62-2.12 4.74-4.74 4.74s-4.74-2.12-4.74-4.74c0-2.62 2.12-4.74 4.74-4.74s4.74 2.12 4.74 4.74zm-110 0c0 2.62 2.12 4.74 4.74 4.74 2.62 0 4.74-2.12 4.74-4.74 0-2.62-2.12-4.74-4.74-4.74-2.62 0-4.74 2.12-4.74 4.74zm105-51.6c2.62 0 4.74 2.12 4.74 4.74 0 2.62-2.12 4.74-4.74 4.74s-4.74-2.12-4.74-4.74c0-2.62 2.12-4.74 4.74-4.74zm-101 0c-2.62 0-4.74 2.12-4.74 4.74 0 2.62 2.12 4.74 4.74 4.74 2.62 0 4.74-2.12 4.74-4.74 0-2.62-2.12-4.74-4.74-4.74z"
          fill="#0664af"
        />

        <!-- Pins -->
        <use xlink:href="#pin" x="107" y="12" />
        <use xlink:href="#pin" x="107" y="21.3" />
        <use xlink:href="#pin" x="107" y="31.1" />
        <use xlink:href="#pin" x="107" y="40.9" />

        <!-- Sensor -->
        <circle cx="47.7" cy="29.8" r="31.2" fill="none" stroke="#fff" stroke-width=".4px" />
        <circle cx="47.7" cy="29.8" r="28.8" fill="#dedede" />
        <circle cx="47.7" cy="29.8" r="25.8" fill="#d0ccc4" />
        <circle cx="47.7" cy="29.8" r="21.4" fill="#bab3ad" />
        <circle cx="47.7" cy="29.8" r="21.4" fill="url(#a)" />

        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px">
          <tspan x="94.656" y="16.729">AOUT</tspan>
          <tspan x="94.656" y="26.098">DOUT</tspan>
          <tspan x="94.656" y="35.911">GND</tspan>
          <tspan x="94.656" y="45.696">VCC</tspan>
        </text>

        <!-- LEDs -->

        <rect
          style="opacity:1;fill:#999999;stroke-width:1.5747;paint-order:stroke markers fill"
          id="rect17"
          width="8.5262499"
          height="3.8281121"
          x="81.321793"
          y="5.8179226"
        />
        <rect
          style="opacity:1;fill:#e6e6e6;stroke-width:2.05589;paint-order:stroke markers fill"
          id="rect18"
          width="4.8444595"
          height="3.8281121"
          x="83.162689"
          y="5.8179226"
        />
        ${t && q`<circle cx="85.5" cy="8" r="1.8" fill="#03f704" filter="url(#ledFilter)" />`}
        <rect
          style="fill:#999999;stroke-width:1.5747;paint-order:stroke markers fill"
          id="rect17-9"
          width="8.5262499"
          height="3.8281121"
          x="81.018036"
          y="48.700188"
        />
        <rect
          style="fill:#e6e6e6;stroke-width:2.05589;paint-order:stroke markers fill"
          id="rect18-0"
          width="4.8444595"
          height="3.8281121"
          x="82.858932"
          y="48.700188"
        />
        ${s && q`<circle cx="85" cy="50" r="1.8" fill="#03f704" filter="url(#ledFilter)" />`}
        <text fill="#ffffff" font-family="sans-serif" font-size="3px">
          <tspan x="80.213432" y="4.7265162">PWR LED</tspan>
          <tspan x="80.463821" y="55.852409">D0 LED</tspan>
        </text>
      </svg>
    `;
        }
      };
      lr([N()], Q0.prototype, "ledPower", void 0);
      lr([N()], Q0.prototype, "ledD0", void 0);
      Q0 = lr([I("wokwi-gas-sensor")], Q0);
    });
    var z3, R1, Kl = F(() => {
      g();
      R();
      ee();
      z3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, R1 = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "VCC", x: 71.3, y: 94.5, signals: [{ type: "power", signal: "VCC", voltage: 5 }] }, { name: "TRIG", x: 81.3, y: 94.5, signals: [] }, { name: "ECHO", x: 91.3, y: 94.5, signals: [] }, { name: "GND", x: 101.3, y: 94.5, signals: [{ type: "power", signal: "GND" }] }];
        }
        render() {
          return O`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 0 45 25"
        height="25mm"
        width="45mm"
        font-family="monospace"
      >
        <defs>
          <pattern patternUnits="userSpaceOnUse" width="2" height="2" id="checkerboard">
            <path d="M0 0h1v1H0zM1 1h1v1H1z" />
          </pattern>
          <radialGradient id="grad1" cx="8.96" cy="10.04" r="3.58" gradientUnits="userSpaceOnUse">
            <stop stop-color="#777" offset="0" />
            <stop stop-color="#b9b9b9" offset="1" />
          </radialGradient>
          <g id="sensor-unit">
            <circle cx="8.98" cy="10" r="8.61" fill="#dcdcdc" />
            <circle cx="8.98" cy="10" r="7.17" fill="#222" />
            <circle cx="8.98" cy="10" r="5.53" fill="#777" fill-opacity=".992" />
            <circle cx="8.98" cy="10" r="3.59" fill="url(#grad1)" />
            <circle cx="8.99" cy="10" r=".277" fill="#777" fill-opacity=".818" />
            <circle cx="8.98" cy="10" r="5.53" fill="url(#checkerboard)" opacity=".397" />
          </g>
        </defs>
        <path
          d="M0 0v20.948h45V0zm1.422.464a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1zm41.956 0a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1zM1.422 18.484a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1zm41.956 0a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1z"
          fill="#456f93"
        />
        <path
          d="M15.293 5.888l2.934-2.934v3.124l2.944 2.943v10.143M23.269 19.037v-2.473l-.966-.965v-12.5l2.577 1.488 4.741 4.741"
          fill="none"
          stroke="#355a7c"
          stroke-width=".858"
        />
        <use xlink:href="#sensor-unit" />
        <use xlink:href="#sensor-unit" x="27.12" />
        <g fill="none" stroke="#505132" stroke-width=".368">
          <circle cx="43.4" cy="1.46" r="1" />
          <circle cx="43.4" cy="19.5" r="1" />
          <circle cx="1.43" cy="1.46" r="1" />
          <circle cx="1.43" cy="19.5" r="1" />
        </g>
        <rect
          ry="2.07"
          y=".626"
          x="17.111"
          height="4.139"
          width="10.272"
          fill="#878787"
          stroke="#424242"
          stroke-width=".368"
        />
        <g fill="black">
          <rect x="17.87" y="18" ry=".568" width="2.25" height="2.271" />
          <rect x="20.41" y="18" ry=".568" width="2.25" height="2.271" />
          <rect x="22.95" y="18" ry=".568" width="2.25" height="2.271" />
          <rect x="25.49" y="18" ry=".568" width="2.25" height="2.271" />
        </g>
        <g fill="#ccc" stroke-linecap="round" stroke-width=".21">
          <rect x="18.61" y="19" width=".75" height="7" rx=".2" />
          <rect x="21.15" y="19" width=".75" height="7" rx=".2" />
          <rect x="23.69" y="19" width=".75" height="7" rx=".2" />
          <rect x="26.23" y="19" width=".75" height="7" rx=".2" />
        </g>
        <text font-weight="400" font-size="2.2" fill="#e6e6e6" stroke-width=".055">
          <tspan y="8" x="17.6">HC-SR04</tspan>
        </text>
        <text
          transform="rotate(-90)"
          font-weight="400"
          font-size="1.55"
          fill="#e6e6e6"
          stroke-width=".039"
        >
          <tspan x="-17.591" y="19.561">VCC</tspan>
          <tspan x="-17.591" y="22.101">TRIG</tspan>
          <tspan x="-17.591" y="24.641">ECHO</tspan>
          <tspan x="-17.591" y="27.181">GND</tspan>
        </text>
      </svg>
    `;
        }
      };
      R1 = z3([I("wokwi-hc-sr04")], R1);
    });
    var M3, es, Yl = F(() => {
      g();
      R();
      ee();
      we();
      M3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, es = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "GND", y: 17.8, x: 87, number: 1, signals: [ge()] }, { name: "VCC", y: 27.5, x: 87, number: 2, signals: [xe()] }, { name: "OUT", y: 37.5, x: 87, number: 3, signals: [] }];
        }
        render() {
          return O`
      <svg
        width="23.4mm"
        height="20.943mm"
        version="1.1"
        viewBox="0 0 88.4 79.2"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m71.2 0h-71.2v55.6h71.2zm-62.6 41.4c2.65 0 4.79 2.15 4.79 4.79 0 2.64-2.15 4.79-4.79 4.79-2.64 0-4.79-2.15-4.79-4.79 0-2.65 2.15-4.79 4.79-4.79zm0-36.7c2.65 0 4.79 2.15 4.79 4.79 0 2.64-2.15 4.79-4.79 4.79-2.64 0-4.79-2.15-4.79-4.79 0-2.65 2.15-4.79 4.79-4.79z"
          fill="#19365e"
        />
        <g transform="rotate(-90 31 151)">
          <text
            x="132.20599"
            y="184.995"
            fill="#fffefe"
            font-family="sans-serif"
            font-size="10.3px"
          >
            s
          </text>
        </g>
        <circle cx="22.6" cy="46.9" r="3.23" fill="#bbb9b9" />
        <circle cx="33.4" cy="46.9" r="3.23" fill="#bbb9b9" />
        <path d="m57.5 13.5v28.6h8.39v-28.6z" fill="none" stroke="#fff" stroke-width=".9px" />
        <g fill="#29261c">
          <path d="m58.4 34.2v6.55h6.55v-6.55z" />
          <path d="m58.4 24.5v6.55h6.55v-6.55z" />
          <path d="m58.4 14.8v6.56h6.55v-6.56z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m61.9 36.1c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 26.3c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 16.6c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.636-0.422 1.02v1e-3c0 0.382 0.152 0.748 0.422 1.02s0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.189-0.423-0.423-0.423h-26.1z"
          />
        </g>
        <g
          transform="translate(-6.88 -4.2)"
          fill="#0e0f0d"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.83px"
        >
          <circle cx="29.8" cy="22.6" r="2.59" />
          <circle cx="29.8" cy="12.2" r="2.59" />
          <circle cx="29.8" cy="41.3" r="2.59" />
          <circle cx="39.9" cy="22.6" r="2.59" />
          <circle cx="39.9" cy="12.2" r="2.59" />
          <circle cx="39.9" cy="41.3" r="2.59" />
        </g>
        <circle
          cx="8.58"
          cy="9.42"
          r="4.79"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.1px"
        />
        <circle
          cx="8.58"
          cy="46.2"
          r="4.79"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.1px"
        />
        <g transform="translate(-6.88 -4.2)">
          <rect x="26.5" y="59.8" width="16.4" height="20.9" fill="#d3d9de" />
          <circle cx="34.8" cy="64.3" r="2.37" fill="#a8b2c8" />
          <path
            d="m40.7 62.8h-2.75v19.2c0 0.364 0.145 0.713 0.403 0.971 0.257 0.258 0.607 0.402 0.971 0.402h1e-3c0.364 0 0.714-0.144 0.971-0.402 0.258-0.258 0.403-0.607 0.403-0.971v-19.2z"
            fill="#b9c5de"
          />
          <rect x="37.9" y="62.8" width="2.75" height="17.9" fill="#a8b2c8" />
          <path
            d="m32.4 69.5h-2.75v12.5c0 0.364 0.145 0.713 0.402 0.971 0.258 0.258 0.607 0.402 0.972 0.402s0.714-0.144 0.972-0.402c0.257-0.258 0.402-0.607 0.402-0.971v-12.5z"
            fill="#b9c5de"
          />
          <g fill="#a8b2c8">
            <rect x="29.6" y="69.5" width="2.75" height="11.2" />
            <path
              d="m35.5 72.2c0.142 0 0.277-0.056 0.377-0.156 0.101-0.1 0.157-0.236 0.157-0.377v-1.68c0-0.142-0.056-0.277-0.157-0.377-0.1-0.1-0.235-0.157-0.377-0.157h-3.97c-0.364 0-0.714 0.145-0.971 0.403-0.258 0.257-0.403 0.607-0.403 0.971v1e-3c0 0.364 0.145 0.713 0.403 0.971 0.257 0.258 0.607 0.402 0.971 0.402h3.97z"
            />
            <path
              d="m38.8 65.5c0.141 0 0.277-0.056 0.377-0.156s0.157-0.236 0.157-0.377v-1.68c0-0.142-0.057-0.277-0.157-0.377-0.1-0.101-0.236-0.157-0.377-0.157h-3.97c-0.364 0-0.714 0.145-0.972 0.403-0.257 0.257-0.402 0.607-0.402 0.971v1e-3c0 0.364 0.145 0.713 0.402 0.971 0.258 0.258 0.608 0.402 0.972 0.402h3.97z"
            />
          </g>
        </g>
        <path
          d="m31.8 15h2.49v-6.79c0-0.33-0.131-0.647-0.365-0.88-0.233-0.234-0.55-0.365-0.88-0.365h-1e-3c-0.33 0-0.647 0.131-0.88 0.365-0.234 0.233-0.365 0.55-0.365 0.88z"
          fill="#d2d2d2"
        />
        <path
          d="m21.7 15h2.49v-6.79c0-0.33-0.131-0.647-0.365-0.88-0.233-0.234-0.55-0.365-0.88-0.365h-1e-3c-0.33 0-0.647 0.131-0.88 0.365-0.234 0.233-0.365 0.55-0.365 0.88z"
          fill="#d2d2d2"
        />
        <g transform="translate(-6.88 -4.2)">
          <rect x="47" y="29.2" width="13.4" height="4.43" fill="#bbb9b9" />
          <rect x="50.3" y="29" width="6.77" height="4.74" fill="#29261c" />
        </g>
        <g transform="translate(-6.88 -4.2)">
          <rect x="47" y="20" width="13.4" height="4.43" fill="#bbb9b9" />
          <rect x="50.3" y="19.9" width="6.77" height="4.74" fill="#29261c" />
        </g>
        <path
          d="m38.9 23.3h15.9v7.76h-15.9z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".6px"
        />
        <path
          d="m38.9 14.1h15.9v7.76h-15.9z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".6px"
        />
        <path
          d="m37.4 15.4h-19v19.1c0 5.24 4.24 9.48 9.48 9.48 5.24 0 9.48-4.24 9.48-9.48z"
          fill="#fdfefe"
        />
        <clipPath id="c">
          <path d="m44.3 19.6h-19v19.1c0 5.24 4.24 9.48 9.48 9.48 5.24 0 9.48-4.24 9.48-9.48z" />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#c)">
          <path
            d="m30.6 18.1c0 8.12-1.48 16.2-0.263 24.3 0.388 2.58 1.14 4.94 2.59 7.11 0.478 0.718 0.956 1.5 1.51 2.16 0.201 0.236 0.416 0.375 0.672 0.529 0.102 0.061 0.438 0.157 0.319 0.157-3.1 0-5.53-2.5-7.49-4.64-4.21-4.59-5.36-8.3-5.88-14.5-0.078-0.921-0.402-1.9-0.353-2.81 0.073-1.36 0.578-2.79 0.921-4.11 0.564-2.16 1.08-4.18 2.51-5.92 0.417-0.508 0.545-1.27 1.08-1.69 0.624-0.494 2.43-0.722 3.1-0.28 0.189 0.124 0.829 0.279 0.829 0.56"
            fill="#fff"
          />
        </g>
        <path
          d="m35.4 15.4h-15v18.8c0 1.98 0.789 3.89 2.19 5.29 1.4 1.4 3.31 2.19 5.29 2.19s3.89-0.788 5.29-2.19c1.4-1.4 2.19-3.31 2.19-5.29z"
          fill="#d5d5d5"
        />
        <clipPath id="b">
          <path
            d="m42.3 19.6h-15v18.8c0 1.98 0.789 3.89 2.19 5.29 1.4 1.4 3.31 2.19 5.29 2.19s3.89-0.788 5.29-2.19c1.4-1.4 2.19-3.31 2.19-5.29z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#b)">
          <g fill="#b1b1b1">
            <path d="m31.4 29.6v-10h-3.02v13.7h12.9l-3.67-3.65z" />
            <path d="m41.3 30.4-3.18-3.2v-7.56h3.18z" />
          </g>
          <path
            d="m30.6 18.1c0 8.12-1.48 16.2-0.263 24.3 0.388 2.58 1.14 4.94 2.59 7.11 0.478 0.718 0.956 1.5 1.51 2.16 0.201 0.236 0.416 0.375 0.672 0.529 0.102 0.061 0.438 0.157 0.319 0.157-3.1 0-5.53-2.5-7.49-4.64-4.21-4.59-5.36-8.3-5.88-14.5-0.078-0.921-0.402-1.9-0.353-2.81 0.073-1.36 0.578-2.79 0.921-4.11 0.564-2.16 1.08-4.18 2.51-5.92 0.417-0.508 0.545-1.27 1.08-1.69 0.624-0.494 2.43-0.722 3.1-0.28 0.189 0.124 0.829 0.279 0.829 0.56"
            fill="#e2e2e2"
          />
          <clipPath id="a">
            <path
              d="m30.6 18.1c0 8.12-1.48 16.2-0.263 24.3 0.388 2.58 1.14 4.94 2.59 7.11 0.478 0.718 0.956 1.5 1.51 2.16 0.201 0.236 0.416 0.375 0.672 0.529 0.102 0.061 0.438 0.157 0.319 0.157-3.1 0-5.53-2.5-7.49-4.64-4.21-4.59-5.36-8.3-5.88-14.5-0.078-0.921-0.402-1.9-0.353-2.81 0.073-1.36 0.578-2.79 0.921-4.11 0.564-2.16 1.08-4.18 2.51-5.92 0.417-0.508 0.545-1.27 1.08-1.69 0.624-0.494 2.43-0.722 3.1-0.28 0.189 0.124 0.829 0.279 0.829 0.56"
            />
          </clipPath>
          <g clip-path="url(#a)">
            <path d="m31.4 29.6v-10h-3.02v13.7h12.9l-3.67-3.65z" fill="#c7c7c7" />
          </g>
        </g>
        <rect x="17.3" y="11.7" width="21.3" height="3.68" fill="#fdfefe" />
        <path
          d="m64 9.39h-4.68"
          fill="none"
          stroke="#fffefe"
          stroke-linejoin="miter"
          stroke-width=".85px"
        />
      </svg>
    `;
        }
      };
      es = M3([I("wokwi-heart-beat-sensor")], es);
    });
    var Jl, Rn, Zl = F(() => {
      g();
      R();
      ee();
      we();
      Jl = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, Rn = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "VCC", y: 55, x: 7, number: 1, signals: [xe()] }, { name: "DT", y: 36.3, x: 7, number: 2, signals: [] }, { name: "SCK", y: 46.2, x: 7, number: 3, signals: [] }, { name: "GND", y: 26.5, x: 7, number: 4, signals: [ge()] }];
        }
        get dimension() {
          switch (this.type) {
            case "50kg":
              return { width: 580, height: 430 };
            case "5kg":
              return { width: 507, height: 269 };
            case "gauge":
              return { width: 509, height: 200 };
            default:
              return { width: 580, height: 430 };
          }
        }
        static get styles() {
          return re`
      text {
        user-select: none;
      }
    `;
        }
        renderSensor() {
          switch (this.type) {
            case "gauge":
              return q`
       <!-- Gauge Pressure Sensor -->
       <g
         transform="translate(412.5 99.5) scale(-1 1) translate(-94.5 -56.5)">
         <path d="m53.5 56.5l135-56" stroke="#F01919" stroke-linecap="square" stroke-width="3" />
         <path d="m54.5 56.5l133-33" stroke="#000" stroke-linecap="square" stroke-width="3" />
         <path d="m52.5 56.5l133-7" stroke="#C8C8C8" stroke-linecap="square" stroke-width="3" />
         <path d="m51.5 56.5l136 18" stroke="#24C22B" stroke-linecap="square" stroke-width="3" />
         <path
           d="m50.5 113c-14.636 0-26.5-25.296-26.5-56.5s11.864-56.5 26.5-56.5 26.5 25.296 26.5 56.5-11.864 56.5-26.5 56.5zm-1-88c3.5899 0 6.5-3.134 6.5-7s-2.9101-7-6.5-7-6.5 3.134-6.5 7 2.9101 7 6.5 7zm0 77c3.5899 0 6.5-3.134 6.5-7s-2.9101-7-6.5-7-6.5 3.134-6.5 7 2.9101 7 6.5 7z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <path d="m0 54.1l33-5.1v17l-33-5.1v-6.8z" fill="#D8D8D8" stroke="#979797" />
         <circle cx="50" cy="57" r="20" fill="#D8D8D8" stroke="#979797" />
         <text
           transform="translate(50 56.5) scale(-1 1) translate(-50 -56.5)"
           fill="#FBFBFB"
           font-family="Arial-BoldItalicMT, Arial"
           font-size="16"
           font-style="italic"
           font-weight="bold"
         >
           <tspan x="38.4414062" y="62">GP</tspan>
         </text>
       </g>`;
            case "5kg":
              return q`
       <!-- 5kg Load Sensor -->
       <g
         transform="translate(413 133.5) scale(-1 1) translate(-94 -133.5)">
         <path
           d="m0.5 0.5v266h62v-266h-62zm31 123c-12.698 0-23-9.8445-23-22 0-12.155 10.302-22 23-22s23 9.8445 23 22c0 12.155-10.302 22-23 22zm0 57c-12.698 0-23-9.8445-23-22s10.302-22 23-22 23 9.8445 23 22-10.302 22-23 22z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <path d="m53.5 51.5l133-10" stroke="#F01919" stroke-linecap="square" stroke-width="3" />
         <path d="m54.5 57.5l131 8" stroke="#000" stroke-linecap="square" stroke-width="3" />
         <path d="m55.5 64.5l130 27" stroke="#C8C8C8" stroke-linecap="square" stroke-width="3" />
         <path d="m56.5 71.5l131 43" stroke="#24C22B" stroke-linecap="square" stroke-width="3" />
         <rect x="3.5" y="43.5" width="57" height="33" rx="11" fill="url(#e)" stroke="#979797" />
         <text
           transform="translate(28.5 245) scale(-1 1) translate(-28.5 -245)"
           fill="#FBFBFB"
           font-family="Arial-ItalicMT, Arial"
           font-size="14"
           font-style="italic"
         >
           <tspan x="17.2138672" y="250">5kg</tspan>
         </text>
       </g>`;
            default:
              return q`
       <!-- 50kg Load Sensor -->
       <g
         transform="translate(448 212) scale(-1 1) translate(-131 -212)"
       >
         <path
           d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <g transform="translate(18 17)" fill="#D8D8D8">
           <path
             d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
           />
           <rect x="61" y="24" width="13" height="24" />
           <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
         </g>
         <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
         <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
         <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
         <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <g transform="translate(0 106)">
           <path
             d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
             fill="#D8D8D8"
             stroke="#979797"
           />
           <g transform="translate(18 17)" fill="#D8D8D8">
             <path
               d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
             />
             <rect x="61" y="24" width="13" height="24" />
             <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
           </g>
           <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
           <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
           <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
           <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         </g>
         <path
           d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <g transform="translate(18 17)" fill="#D8D8D8">
           <path
             d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
           />
           <rect x="61" y="24" width="13" height="24" />
           <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
         </g>
         <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
         <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
         <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
         <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <g transform="translate(0 212)">
           <path
             d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
             fill="#D8D8D8"
             stroke="#979797"
           />
           <g transform="translate(18 17)" fill="#D8D8D8">
             <path
               d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
             />
             <rect x="61" y="24" width="13" height="24" />
             <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
           </g>
           <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
           <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
           <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
           <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         </g>
         <g transform="translate(0 318)">
           <path
             d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
             fill="#D8D8D8"
             stroke="#979797"
           />
           <g transform="translate(18 17)" fill="#D8D8D8">
             <path
               d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
             />
             <rect x="61" y="24" width="13" height="24" />
             <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
           </g>
           <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
           <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
           <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
           <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         </g>
         <path d="m128.5 53.5h82" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m201.5 68.5h60" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m211.5 44.5h50" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m213.5 94.5h48" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m225.5 118.5h36" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m128.5 371.25h94" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m225.5 118.5v253" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m128.5 265.25h83" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m213.5 96.5v169" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m201.5 71.5v88" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m211.5 44.5v9" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m128.5 159.25h71" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m136.5 164.5v212" stroke="#D3D1D1" stroke-linecap="square" stroke-width="3" />
         <path d="m147.25 58v212" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <path d="m162.25 48v317.5" stroke="#8A8198" stroke-linecap="square" stroke-width="3" />
         <path d="m180.25 154.5v104" stroke="#999B7D" stroke-linecap="square" stroke-width="3" />
         <path d="m129 376.23h6" stroke="#D3D1D1" stroke-linecap="square" stroke-width="3" />
         <path d="m136.5 164.15h-8" stroke="#D3D1D1" stroke-linecap="square" stroke-width="3" />
         <path d="m146.5 58.15h-18" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <path d="m161.5 48.208h-34" stroke="#8A8198" stroke-linecap="square" stroke-width="3" />
         <path d="m180.5 154.1h-52" stroke="#999B7D" stroke-linecap="square" stroke-width="3" />
         <path d="m180.5 260.2h-51" stroke="#999B7D" stroke-linecap="square" stroke-width="3" />
         <path d="m161.5 366.2h-34" stroke="#8A8198" stroke-linecap="square" stroke-width="3" />
         <path d="m146.5 270.25h-18" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <text
           transform="translate(94.5 265) scale(-1 1) translate(-94.5 -265)"
           fill="#FBFBFB"
           font-family="Arial-BoldItalicMT, Arial"
           font-size="14"
           font-style="italic"
           font-weight="bold"
         >
           <tspan x="87.1137695" y="270">A-</tspan>
           <tspan x="87.5" y="164">E-</tspan>
           <tspan x="85.7431641" y="57">E+</tspan>
           <tspan x="86.2431641" y="377">A+</tspan>
         </text>
       </g>`;
          }
        }
        render() {
          let { width: t, height: s } = this.dimension;
          return O`
      <svg
        width="${+t / 10}mm"
        height="${+s / 10}mm"
        viewBox="0 0 ${t} ${s}"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <path
            id="f"
            d="m317 74c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 25c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 23c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-120c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm-298 98c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-25c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm9.5 115c-6.3513 0-11.5-5.1487-11.5-11.5s5.1487-11.5 11.5-11.5 11.5 5.1487 11.5 11.5-5.1487 11.5-11.5 11.5zm0-156c-6.3513 0-11.5-5.1487-11.5-11.5s5.1487-11.5 11.5-11.5 11.5 5.1487 11.5 11.5-5.1487 11.5-11.5 11.5zm-28.5-34h340v200h-340v-200z"
          />
          <path id="d" d="m0 0h340v200h-340v-200z" />
          <mask id="g" x="0" y="0" width="340" height="200" fill="white">
            <use xlink:href="#d" />
          </mask>
          <linearGradient id="a" y1="50%" y2="50%">
            <stop stop-color="#767676" offset="0" />
            <stop stop-color="#FFFEDF" offset="1" />
          </linearGradient>
          <radialGradient id="b" r="100%">
            <stop stop-color="#8A8A8A" offset="0" />
            <stop offset="1" />
          </radialGradient>
          <radialGradient
            id="e"
            r="100%"
            gradientTransform="translate(.5 .5) scale(.58621 1) rotate(90) translate(-.5 -.5)"
          >
            <stop stop-color="#fff" offset="0" />
            <stop stop-color="#E7E7E7" offset="1" />
          </radialGradient>
        </defs>
        <g fill="none" fill-rule="evenodd">
          <mask id="c" fill="white">
            <use xlink:href="#f" />
          </mask>
          <g
            fill="#1C8944"
            mask="url(#c)"
            stroke="#ADA216"
            stroke-dasharray="1,1"
            stroke-opacity=".53643"
            stroke-width="4"
          >
            <use mask="url(#g)" xlink:href="#d" />
          </g>
          <g fill="#D2CDC3" mask="url(#c)">
            <g transform="translate(10 34)">
              <rect y="25" width="17" height="18" />
              <rect x="298" width="17" height="18" />
            </g>
          </g>
          <g mask="url(#c)">
            <g transform="translate(6 27)">
              <rect x="298" y="1" width="26" height="147" stroke="#fff" stroke-width="2" />
              <rect x="1" y="25" width="25" height="102" stroke="#fff" stroke-width="2" />
              <text
                font-family="Arial-BoldItalicMT, Arial"
                font-size="14"
                font-style="italic"
                font-weight="bold"
              >
                <tspan x="28.4448242" y="45" fill="#FBFBFB">GND</tspan>
                <tspan x="28.1689453" y="69" fill="#FBFBFB">DT</tspan>
                <tspan x="27.2207031" y="94" fill="#FBFBFB">SCK</tspan>
                <tspan x="28.2207031" y="119" fill="#FBFBFB">VCC</tspan>
                <tspan x="274" y="45" fill="#FBFBFB">E-</tspan>
                <tspan x="274.492188" y="18" fill="#FBFBFB">E+</tspan>
                <tspan x="274.058594" y="117" fill="#FBFBFB">B-</tspan>
                <tspan x="274.050781" y="140" fill="#FBFBFB">B+</tspan>
                <tspan x="274.058594" y="69" fill="#FBFBFB">A-</tspan>
                <tspan x="274.050781" y="94" fill="#FBFBFB">A+</tspan>
                <tspan x="98.2929688" y="160" fill="#FBFBFB">Load Cell Amp</tspan>
                <tspan x="126.132812" y="140" fill="#FBFBFB">HX711</tspan>
              </text>
            </g>
          </g>
          <g mask="url(#c)">
            <g transform="translate(122 28)">
              <rect
                x="14.5"
                y=".5"
                width="36"
                height="98"
                fill="#434341"
                fill-rule="evenodd"
                stroke="#3B3939"
              />
              <rect x="51" y="2" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="15" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="27" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="40" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="52" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="65" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="77" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="90" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect
                transform="translate(7 5) scale(-1 1) translate(-7 -5)"
                y="2"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 18) scale(-1 1) translate(-7 -18)"
                y="15"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 31) scale(-1 1) translate(-7 -31)"
                y="28"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 43) scale(-1 1) translate(-7 -43)"
                y="40"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 56) scale(-1 1) translate(-7 -56)"
                y="53"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 68) scale(-1 1) translate(-7 -68)"
                y="65"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 80) scale(-1 1) translate(-7 -80)"
                y="77"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 93) scale(-1 1) translate(-7 -93)"
                y="90"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <circle
                cx="20"
                cy="5"
                r="3"
                fill="#211919"
                fill-opacity=".54978"
                fill-rule="evenodd"
                stroke="#000"
              />
              <text
                transform="translate(27 52) rotate(-90) translate(-27 -52)"
                fill="none"
                font-family="Arial-BoldItalicMT, Arial"
                font-size="12"
                font-style="italic"
                font-weight="bold"
              >
                <tspan x="9.09960938" y="56" fill="#BBBBBB">HX711</tspan>
              </text>
            </g>
          </g>
          ${this.renderSensor()}
        </g>
      </svg>
    `;
        }
      };
      Jl([N()], Rn.prototype, "type", void 0);
      Rn = Jl([I("wokwi-hx711")], Rn);
    });
    var ar, R0, Ql = F(() => {
      g();
      R();
      ee();
      we();
      ar = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, R0 = class extends T {
        constructor() {
          super(...arguments), this.screenWidth = 240, this.screenHeight = 320, this.flipHorizontal = false, this.flipVertical = false, this.pinInfo = [{ name: "VCC", x: 48.3, y: 287.2, signals: [{ type: "power", signal: "VCC" }] }, { name: "GND", x: 57.9012, y: 287.2, signals: [{ type: "power", signal: "GND" }] }, { name: "CS", x: 67.5024, y: 287.2, signals: [ce("SS")] }, { name: "RST", x: 77.1036, y: 287.2, signals: [] }, { name: "D/C", x: 86.7048, y: 287.2, signals: [] }, { name: "MOSI", x: 96.306, y: 287.2, signals: [ce("MOSI")] }, { name: "SCK", x: 105.9072, y: 287.2, signals: [ce("SCK")] }, { name: "LED", x: 115.5084, y: 287.2, signals: [] }, { name: "MISO", x: 125.1096, y: 287.2, signals: [ce("MISO")] }];
        }
        static get styles() {
          return re`
      .container {
        position: relative;
      }

      .container > canvas {
        position: absolute;
        left: 8px;
        top: 28px;
        width: 159px;
        height: 212px;
      }

      .pixelated {
        image-rendering: crisp-edges; /* firefox */
        image-rendering: pixelated; /* chrome/webkit */
      }
    `;
        }
        get canvas() {
          return this.shadowRoot?.querySelector("canvas");
        }
        firstUpdated() {
          this.dispatchEvent(new CustomEvent("canvas-ready"));
        }
        renderSVG() {
          return O`<svg
      width="46.5mm"
      height="77.6mm"
      version="1.1"
      viewBox="0 0 46.5 77.6"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <!-- Board -->
      <path
        d="m8.8e-7 3.37e-6v77.6h46.5v-77.6zm43.1 1.78a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm-39.4 0.0946a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm0 70.7a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm39.4 0.0946a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm-31 2.68h1.41v1.34h-1.41zm2.53 0h1.41v1.34h-1.41zm2.56 0h1.41v1.34h-1.41zm2.54 0h1.41v1.34h-1.41zm12.7 0h1.41v1.34h-1.41zm-10.1 0.0119h1.41v1.34h-1.41zm2.54 0.0119h1.41v1.34h-1.41zm5.08 0h1.41v1.34h-1.41zm-2.53 0.0114h1.41v1.34h-1.41z"
        fill="#931917"
        stroke-width="0"
      />

      <!-- LCD Panel -->
      <path d="m0.17 5.65v64.6h46.1v-64.6zm6.46 62.9h34.7v1.7h-34.7z" fill="#f6e1f1" />
      <rect
        x="11.2"
        y="66.7"
        width="24.2"
        height="6.24"
        rx="1"
        ry="1"
        fill="#bdab16"
        opacity=".4"
      />
      <rect x="1.62" y="6.79" width="43.3" height="61.9" />
      <rect
        x="10.8"
        y="74.6"
        width="24.2"
        height="2.83"
        fill="none"
        stroke="#fff"
        stroke-width=".27"
      />

      <!-- Pins -->
      <g fill="#ccc">
        <path
          d="m11.8 75v1.99h1.98v-1.99zm0.988 0.397a0.6 0.6 0 0 1 0.0041 0 0.6 0.6 0 0 1 0.6 0.6 0.6 0.6 0 0 1-0.6 0.6 0.6 0.6 0 0 1-0.6-0.6 0.6 0.6 0 0 1 0.596-0.6z"
        />
        <path
          id="round-pin"
          d="m15.3 75a1 1 0 0 0-0.987 1 1 1 0 0 0 1 1 1 1 0 0 0 1-1 1 1 0 0 0-1-1 1 1 0 0 0-0.0134 0zm0.0093 0.4a0.6 0.6 0 0 1 0.0041 0 0.6 0.6 0 0 1 0.6 0.6 0.6 0.6 0 0 1-0.6 0.6 0.6 0.6 0 0 1-0.6-0.6 0.6 0.6 0 0 1 0.596-0.6z"
        />
        <use xlink:href="#round-pin" x="2.54" />
        <use xlink:href="#round-pin" x="5.08" />
        <use xlink:href="#round-pin" x="7.62" />
        <use xlink:href="#round-pin" x="10.16" />
        <use xlink:href="#round-pin" x="12.7" />
        <use xlink:href="#round-pin" x="15.24" />
        <use xlink:href="#round-pin" x="17.78" />
      </g>
      <text font-family="monospace" font-size="3.5px" fill="#fff">
        <tspan x="8.2" y="76.9">1</tspan>
        <tspan x="35.6" y="76.9">9</tspan>
        <tspan x="14.2" y="4.3" font-size="4.6px">ILI9341</tspan>
      </text>
    </svg>`;
        }
        render() {
          let { screenWidth: t, screenHeight: s, flipHorizontal: i, flipVertical: o } = this, h = i || o ? `transform: scaleX(${i ? -1 : 1}) scaleY(${o ? -1 : 1});` : "";
          return O`
      <div class="container">
        ${this.renderSVG()}
        <canvas
          width="${t}"
          height="${s}"
          class="pixelated"
          style=${h}
        ></canvas>
      </div>
    `;
        }
      };
      ar([N()], R0.prototype, "flipHorizontal", void 0);
      ar([N()], R0.prototype, "flipVertical", void 0);
      R0 = ar([I("wokwi-ili9341")], R0);
    });
    var A3, ts, Rl = F(() => {
      g();
      R();
      ee();
      we();
      A3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, ts = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "GND", y: 87.75, x: 20.977, number: 1, signals: [ge()] }, { name: "VCC", y: 87.75, x: 30.578, number: 2, signals: [xe()] }, { name: "DAT", y: 87.75, x: 40.18, number: 3, signals: [] }];
        }
        render() {
          return O`
      <svg
        version="1.1"
        viewBox="0 0 61.1 88.7"
        width="16.178mm"
        height="23.482mm"
        font-family="sans-serif"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="#171514">
          <path
            d="m61.1 4.85c0-2.68-2.17-4.85-4.85-4.85h-51.4c-2.68 0-4.85 2.17-4.85 4.85v61c0 2.68 2.17 4.85 4.85 4.85h51.4c2.68 0 4.85-2.17 4.85-4.85zm-7.43 53.3c2.29 0 4.14 1.86 4.14 4.14 0 2.28-1.85 4.14-4.14 4.14s-4.14-1.86-4.14-4.14c0-2.29 1.85-4.14 4.14-4.14zm-46.3 0c2.29 0 4.14 1.86 4.14 4.14 0 2.28-1.85 4.14-4.14 4.14-2.29 0-4.14-1.86-4.14-4.14 0-2.29 1.85-4.14 4.14-4.14z"
            stroke-width=".987"
          />
          <rect x="16.5" y="58.2" width="28.2" height="8.28" stroke="#fff" stroke-width=".888px" />
          <rect x="14.2" y="23" width="11.3" height="4.66" stroke="#fff" stroke-width=".888px" />
        </g>
        <rect x="15.2" y="23.7" width="9.44" height="3.23" fill="#a19e9e" stroke-width=".987" />
        <g fill="#171514" stroke="#fff" stroke-width=".888px">
          <rect x="14.2" y="33" width="11.3" height="4.66" />
          <rect x="31.6" y="23" width="11.3" height="4.66" />
          <rect x="31.6" y="33" width="11.3" height="4.66" />
        </g>
        <g fill="#433b38" stroke-width=".987">
          <rect x="17.7" y="59.1" width="6.47" height="6.47" />
          <rect x="27.3" y="59.1" width="6.47" height="6.47" />
          <rect x="37" y="59.1" width="6.47" height="6.47" />
        </g>
        <g fill="#9f9f9f" stroke-width=".987">
          <path
            d="m22.4 62.5c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
          />
          <path
            d="m32 62.5c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
          />
          <path
            d="m41.6 62.5c0-0.377-0.15-0.739-0.417-1.01s-0.629-0.417-1.01-0.417c-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.419 0.419h2.01c0.231 0 0.419-0.188 0.419-0.419v-25.8z"
          />
        </g>
        <text transform="rotate(90)" fill="#ffffff" font-size="5px">
          <tspan x="45.369" y="-37.601">DAT</tspan>
          <tspan x="45.609" y="-28.801">VCC</tspan>
          <tspan x="45.359" y="-20.2">GND</tspan>
          <text font-size="5.71px">
            <tspan
              x="16.234 18.076 22.422 24.263 28.608 32.018 35.112 36.639 40.05 43.144 46.553"
              y="-52.266"
            >
              IR Reciever
            </tspan>
          </text>
        </text>
        <g fill="none" stroke="#fff">
          <path
            d="m56.3 6.32c-0.654 0.514-1.48 0.82-2.37 0.82-0.895 0-1.72-0.306-2.37-0.82"
            stroke-width=".316px"
          />
          <path
            d="m57.4 7.97c-0.949 0.745-2.14 1.19-3.44 1.19-1.3 0-2.49-0.445-3.44-1.19"
            stroke-width=".395px"
          />
          <path
            d="m58.9 9.32c-1.38 1.08-3.11 1.73-5 1.73s-3.62-0.646-5-1.73"
            stroke-width=".395px"
          />
        </g>
        <path
          d="m20.4 10.2h-6.13c-0.382 0-0.691 0.309-0.691 0.691v6.2c0 0.382 0.309 0.691 0.691 0.691h13c0.931 0.0563 1.88 0.0563 2.81 0h12.7c0.381 0 0.691-0.309 0.691-0.691v-6.2c0-0.382-0.31-0.691-0.691-0.691h-5.88c-1.39-3.12-4.55-5.31-8.23-5.31-3.68 0-6.84 2.19-8.23 5.31zm0.463 0.691c1.18-3.1 4.21-5.31 7.77-5.31 3.55 0 6.59 2.21 7.76 5.31h6.35v6.2h-12.7c-0.914 0.0563-1.85 0.0563-2.77 0h-13v-6.2z"
          fill="#fff"
          stroke-width=".987"
        />
        <path
          d="m28.6 6.32c4.01 0 7.27 3.26 7.27 7.27 0 4.01-14.5 4.01-14.5 0 0-4.01 3.26-7.27 7.27-7.27z"
          fill="#2d2624"
          stroke-width=".987"
        />
        <clipPath id="b">
          <path
            d="m37.2 14.5c4.06 0 7.36 3.3 7.36 7.36 0 4.06-14.7 4.06-14.7 0 0-4.06 3.3-7.36 7.36-7.36z"
          />
        </clipPath>
        <g transform="matrix(.987 0 0 .987 -8.13 -8.03)" clip-path="url(#b)">
          <path
            d="m37.2 12.3c-0.069 0.303 0.377 0.714 0.536 0.965 0.504 0.799 0.744 1.43 1.07 2.3 1.01 2.7 0.775 5.41 0.775 8.2 0 0.121 0.155-0.196 0.262-0.254 0.233-0.126 0.484-0.232 0.724-0.345 0.727-0.341 1.47-0.602 2.24-0.833 2.84-0.852 4.9-0.521 6.1-3.77 0.26-0.704 0.404-1.57 0.22-2.31-0.225-0.9-2.44-3.28-3.27-3.7-1.35-0.675-3.05-0.667-4.43-1.01-1.3-0.326-3.08-0.498-4.11 0.524"
            fill="#483f3c"
          />
        </g>
        <rect x="19.1" y="11" width="19.1" height="5.51" fill="#2d2624" stroke-width=".987" />
        <clipPath id="a"><rect x="27.6" y="19.3" width="19.3" height="5.58" /></clipPath>
        <g transform="matrix(.987 0 0 .987 -8.13 -8.03)" clip-path="url(#a)">
          <path
            d="m38.1 18.8c0.144 0.284 0.197 0.749 0.286 1.07 0.466 1.68 0.509 3.53 0.399 5.27-0.041 0.653-0.374 1.31-0.374 1.96 0 0.041 0.076-0.032 0.116-0.043 0.154-0.042 0.14-0.034 0.29-0.06 0.375-0.063 0.754-0.104 1.13-0.153 0.884-0.115 1.77-0.241 2.66-0.34 2.32-0.26 5.58 0.4 6.53-2.44 0.185-0.557 0.236-1.13 0.289-1.72 0.054-0.587 0.14-1.38-0.037-1.95-0.922-3-4.9-1.81-7.22-1.81-0.773 0-1.54 0.084-2.3 0.236-0.055 0.011-0.659 0.108-0.659 0.114"
            fill="#483f3c"
          />
        </g>
        <g fill="#a19e9e" stroke-width=".987">
          <circle cx="16.5" cy="14" r="1.44" />
          <circle cx="40.5" cy="14" r="1.44" />
          <rect x="15.2" y="33.7" width="9.44" height="3.23" />
          <rect x="32.5" y="23.7" width="9.44" height="3.23" />
          <rect x="32.5" y="33.7" width="9.44" height="3.23" />
        </g>
        <g stroke-width=".987">
          <rect x="17.9" y="23.7" width="3.93" height="3.23" fill="#8e7147" />
          <rect x="34.8" y="24.1" width="4.88" height="2.44" fill="#171514" />
          <rect x="34.8" y="34.1" width="4.88" height="2.44" fill="#171514" />
          <text fill="#ffffff" font-size="2.2px" stroke-width=".987">
            <tspan x="35.267719 36.591557 37.915394" y="26.1">103</tspan>
            <tspan x="35.267719 36.591557 37.915394" y="36.12">102</tspan>
          </text>
          <rect x="17.9" y="33.7" width="3.93" height="3.23" fill="#ccf9f9" />
        </g>
      </svg>
    `;
        }
      };
      ts = A3([I("wokwi-ir-receiver")], ts);
    });
    var D3, P3, _3, ns, ea = F(() => {
      g();
      R();
      ee();
      bt();
      D3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, P3 = { power: 162, menu: 226, test: 34, plus: 2, back: 194, prev: 224, play: 168, next: 144, 0: 104, minus: 152, c: 176, 1: 48, 2: 24, 3: 122, 4: 16, 5: 56, 6: 90, 7: 66, 8: 74, 9: 82 }, _3 = { o: "power", m: "menu", t: "test", "+": "plus", b: "back", arrowleft: "prev", p: "play", arrowright: "next", 0: "0", "-": "minus", c: "c", 1: "1", 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9" }, ns = class extends T {
        static get styles() {
          return re`
      use {
        fill: #fff;
      }

      use.red {
        fill: #e6252e;
      }

      use.black {
        fill: #121115;
      }

      use[tabindex] {
        cursor: pointer;
      }

      use.active {
        fill: #8c8;
      }

      use.red.active,
      use.black.active {
        fill: green;
      }

      use:focus {
        --circle-stroke-color: cyan;
        outline: none;
      }
    `;
        }
        eventHandler(t, s, i) {
          t.focus();
          let o = P3[s];
          switch (i) {
            case "up":
              t.classList.remove("active"), this.dispatchEvent(new CustomEvent("button-release", { detail: { key: s, irCode: o } }));
              break;
            case "down":
              t.classList.add("active"), this.dispatchEvent(new CustomEvent("button-press", { detail: { key: s, irCode: o } }));
              break;
          }
        }
        buttonEvent(t, s) {
          let i = t.target;
          if (!(i instanceof SVGElement)) return null;
          let o = i.dataset.btn ?? "";
          o != null && (t.preventDefault(), this.eventHandler(i, o, s));
        }
        keyboardEvent(t, s) {
          Ee.includes(t.key) && this.buttonEvent(t, s);
          let i = t.target, o = _3[t.key.toLowerCase()];
          if (!(i instanceof SVGElement) || o == null) return;
          let r = this.shadowRoot?.querySelector(`use[data-btn="${o}"]`);
          r && r instanceof SVGElement && this.eventHandler(r, o, s);
        }
        render() {
          return O`
      <svg
        version="1.1"
        viewBox="0 0 151 316"
        width="40mm"
        height="83.653mm"
        font-family="sans-serif"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        @mousedown=${(t) => this.buttonEvent(t, "down")}
        @mouseup=${(t) => this.buttonEvent(t, "up")}
        @touchstart=${(t) => this.buttonEvent(t, "down")}
        @touchend=${(t) => this.buttonEvent(t, "up")}
        @keydown=${(t) => this.keyboardEvent(t, "down")}
        @keyup=${(t) => this.keyboardEvent(t, "up")}
      >
        <defs>
          <g id="button" stroke-width="1.29">
            <path
              fill="#272726"
              d="m0 -17.5c-9.73 0-17.6 7.9-17.6 17.6 0 9.73 7.9 17.6 17.6 17.6 9.73 0 17.6-7.9 17.6-17.6 0-9.73-7.9-17.6-17.6-17.6zm0 1.29c9.01 0 16.3 7.32 16.3 16.3 0 9.01-7.32 16.3-16.3 16.3-9.02 0-16.3-7.32-16.3-16.3 0-9.02 7.32-16.3 16.3-16.3z"
            />
            <circle r="16.3" style="stroke: var(--circle-stroke-color)" />
          </g>
          <circle id="button2" r="16.3" style="stroke: var(--circle-stroke-color)" />
        </defs>
        <path
          d="m149 21.3c0-10.5-8.52-19-19-19h-109c-10.5 0-19 8.52-19 19v274c0 10.5 8.52 19 19 19h109c10.5 0 19-8.52 19-19z"
          fill="#fff"
          stroke="#272726"
          stroke-width="4.53px"
        />
        <use xlink:href="#button2" x="29.6" y="37.9" data-btn="power" class="red" tabindex="0" />
        <use xlink:href="#button" x="121.4" y="37.9" data-btn="menu" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="75.2" data-btn="test" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="75.5" y="75.2" data-btn="plus" class="black" tabindex="0" />
        <use xlink:href="#button" x="121.4" y="75.2" data-btn="back" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="29.6" y="113" data-btn="prev" class="black" tabindex="0" />
        <use xlink:href="#button" x="75.5" y="113" data-btn="play" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="121.4" y="113" data-btn="next" class="black" tabindex="0" />
        <use xlink:href="#button" x="29.6" y="152" data-btn="0" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="75.5" y="152" data-btn="minus" class="black" tabindex="0" />
        <use xlink:href="#button" x="121.4" y="152" data-btn="c" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="190" data-btn="1" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="75.5" y="190" data-btn="2" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="121.4" y="190" data-btn="3" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="228" data-btn="4" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="75.5" y="228" data-btn="5" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="121.4" y="228" data-btn="6" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="266" data-btn="7" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="75.5" y="266" data-btn="8" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="121.4" y="266" data-btn="9" tabindex="0" fill="#fff" />
        <g style="pointer-events: none">
          <g fill="none" stroke="#fff" stroke-width="1.94px">
            <path
              d="m33.5 33c2.05 1.28 3.42 3.56 3.42 6.16 0 4.01-3.26 7.26-7.26 7.26-4.01 0-7.26-3.25-7.26-7.26 0-2.49 1.26-4.69 3.17-6"
            />
            <path d="m29.6 29.3v7.41" />
          </g>
          <path d="m80.9 113-9.58 4.79v-9.58z" fill="#121115" stroke-width="1.29" />
          <path d="m123.4 113-9.58 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m129.4 113-8.95 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m129.4 109v9.58" fill="none" stroke="#fff" stroke-width="1.29" />
          <path d="m27.9 113 9.58 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m21.8 113 8.95 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m22.4 109v9.58" fill="none" stroke="#fff" stroke-width="1.29" />
          <text fill="#e6252e" font-size="9.72px" font-weight="700" stroke-width="1.29">
            <tspan x="106.892 115.469 122.432 129.931" y="41.288">MENU</tspan>
            <tspan x="16.488 22.904 29.866 36.829" y="78.679">TEST</tspan>
          </text>
          <g fill="none" stroke="#fff" stroke-width="1.29">
            <path d="m67.7 152h15.5" />
            <path d="m67.7 75.2h15.5M75.5 67.4v15.5" />
          </g>
          <g fill="#121115" stroke-width="1.29">
            <path
              d="m119.4 70.7v -3.25l-6.95 4.84 6.71 4.45 0.111-2.2s6.65-0.357 7.05 3.15c0.397 3.51-6.66 5.21-6.66 5.21s10.9-2.33 10.7-6.82c-0.276-5.4-10.9-5.39-10.9-5.39z"
            />
            <text font-size="13.9px" font-weight="700">
              <tspan x="25.312" y="156.434">0</tspan>
              <tspan x="116.973" y="156.498">C</tspan>
              <tspan x="25.312" y="194.685">1</tspan>
              <tspan x="71.776" y="194.685">2</tspan>
              <tspan x="118.06" y="194.6">3</tspan>
              <tspan x="25.312" y="232.851">4</tspan>
              <tspan x="71.776" y="232.679">5</tspan>
              <tspan x="118.199" y="232.767">6</tspan>
              <tspan x="25.312" y="270.931">7</tspan>
              <tspan x="71.776" y="270.931">8</tspan>
              <tspan x="118.124" y="270.931">9</tspan>
            </text>
          </g>
          <g fill="#fff" stroke-width="1.29">
            <path
              d="m18 28.5c0.687-0.757 1.5-1.41 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0828 1.35-0.129 2.03-0.147 0.68-0.0181 1.36-0.0078 2.03 0.0427 1.02 0.0789 2.03 0.243 3 0.511 2.48 0.686 4.72 2.02 6.31 4.19 0.0323 0.0479 0.097 0.0608 0.145 0.0298 0.0479-0.0323 0.0621-0.097 0.0298-0.145-0.846-1.45-1.96-2.62-3.27-3.53-0.894-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.543-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.21 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0298 0.111 0.0155 0.146 0.0453 0.0362 0.11 0.0298 0.146-0.0155z"
            />
            <path
              d="m64 65.5c0.687-0.757 1.5-1.41 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0815 1.35-0.129 2.03-0.147 0.679-0.0181 1.36-0.0078 2.03 0.044 1.02 0.0776 2.03 0.242 3 0.51 2.48 0.686 4.72 2.02 6.31 4.19 0.031 0.0479 0.0957 0.0621 0.145 0.0298 0.0479-0.031 0.0608-0.0957 0.0297-0.145-0.847-1.45-1.97-2.62-3.27-3.53-0.892-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.545-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.22 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0285 0.111 0.0155 0.147 0.0453 0.0362 0.111 0.0285 0.147-0.0168z"
            />
            <path
              d="m18 104c0.687-0.757 1.5-1.42 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0815 1.35-0.129 2.03-0.147 0.68-0.0181 1.36-8e-3 2.03 0.044 1.02 0.0776 2.03 0.242 3 0.51 2.48 0.686 4.72 2.02 6.31 4.19 0.0323 0.0478 0.097 0.0621 0.145 0.0297 0.0479-0.031 0.0621-0.0957 0.0298-0.145-0.846-1.45-1.96-2.62-3.27-3.53-0.894-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.543-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.21 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0298 0.111 0.0155 0.147 0.0453 0.0362 0.11 0.0285 0.146-0.0168z"
            />
            <path
              d="m110.4 104c0.687-0.757 1.5-1.42 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0815 1.35-0.129 2.03-0.147 0.68-0.0181 1.36-8e-3 2.03 0.044 1.02 0.0776 2.03 0.242 3 0.51 2.48 0.686 4.72 2.02 6.31 4.19 0.031 0.0478 0.0957 0.0621 0.145 0.0297 0.0479-0.031 0.0608-0.0957 0.0298-0.145-0.847-1.45-1.97-2.62-3.27-3.53-0.892-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.545-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.22 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0285 0.111 0.0155 0.147 0.0453 0.0362 0.111 0.0285 0.147-0.0168z"
            />
            <path
              d="m64 142c0.687-0.758 1.5-1.42 2.39-1.99 1.26-0.815 2.7-1.43 4.22-1.87 0.974-0.279 1.98-0.481 3-0.605 0.673-0.0828 1.35-0.129 2.03-0.147 0.679-0.0181 1.36-9e-3 2.03 0.0427 1.02 0.0789 2.03 0.243 3 0.511 2.48 0.686 4.72 2.02 6.31 4.19 0.031 0.0491 0.0957 0.0621 0.145 0.031 0.0479-0.0323 0.0608-0.097 0.0297-0.145-0.847-1.45-1.97-2.62-3.27-3.54-0.892-0.623-1.87-1.12-2.91-1.5-1.19-0.435-2.45-0.71-3.73-0.829-0.545-0.0504-1.09-0.0698-1.64-0.0569-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.459-3.16 0.838-0.772 0.29-1.51 0.632-2.22 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.044-0.0285 0.11 0.0155 0.146 0.0453 0.0362 0.111 0.0284 0.147-0.0155z"
            />
          </g>
        </g>
      </svg>
    `;
        }
      };
      ns = D3([I("wokwi-ir-remote")], ns);
    });
    var O3, ss, is, ta, na, sa, ia, rs, ra = F(() => {
      g();
      R();
      ee();
      O3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, ss = 5.1, is = 32.7, ta = 5.5, na = 25, sa = 45, ia = 74, rs = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "NO2", x: ta, y: ss, signals: [], number: 8 }, { name: "NC2", x: na, y: ss, signals: [], number: 6 }, { name: "P2", x: sa, y: ss, signals: [], number: 4 }, { name: "COIL2", x: ia, y: ss, signals: [{ type: "power", signal: "GND" }], number: 1 }, { name: "NO1", x: ta, y: is, signals: [], number: 9 }, { name: "NC1", x: na, y: is, signals: [], number: 11 }, { name: "P1", x: sa, y: is, signals: [], number: 13 }, { name: "COIL1", x: ia, y: is, signals: [], number: 16 }];
        }
        render() {
          return O`
      <svg
        width="21mm"
        height="10mm"
        version="1.1"
        viewBox="0 0 21 10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke-width=".4" fill="#f7b93c" stroke="#dda137">
          <rect x=".20" y=".20" width="20.6" height="9.61" ry=".58" />
          <rect x="20.2" y="4.5" width=".40" height="1" fill="#dda137" />
        </g>
        <g fill="none" stroke="#dda137" stroke-width=".47">
          <ellipse cx="1.6" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="6.68" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="11.76" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="19.38" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="1.6" cy="8.65" rx=".76" ry=".76" />
          <ellipse cx="6.68" cy="8.65" rx=".76" ry=".76" />
          <ellipse cx="11.76" cy="8.65" rx=".76" ry=".76" />
          <ellipse cx="19.38" cy="8.65" rx=".76" ry=".76" />
        </g>
        <text fill="#4a3510" font-family="sans-serif" font-size="2.8222px">
          <tspan x="1.07" y="6.03">KS2E-M-DC5</tspan>
        </text>
      </svg>
    `;
        }
      };
      rs = O3([I("wokwi-ks2e-m-dc5")], rs);
    });
    var os, k0, oa = F(() => {
      g();
      R();
      ee();
      we();
      os = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, k0 = class extends T {
        constructor() {
          super(...arguments), this.angle = 0, this.stepSize = 18, this.pressed = false, this.arrowTimer = null, this.pinInfo = [{ name: "CLK", y: 7.9, x: 116, number: 1, signals: [] }, { name: "DT", y: 17.4, x: 116, number: 2, signals: [] }, { name: "SW", y: 27, x: 116, number: 3, signals: [] }, { name: "VCC", y: 36.3, x: 116, number: 4, signals: [xe()] }, { name: "GND", y: 45.5, x: 116, number: 5, signals: [ge()] }];
        }
        static get styles() {
          return re`
      svg {
        user-select: none;
      }

      .arrow-container {
        cursor: pointer;
      }

      svg:hover .arrow {
        fill: #666;
        stroke: #666;
        stroke-width: 1.5px;
        transition: stroke-width 0.3s;
      }

      .arrow-container:hover .arrow {
        fill: white;
      }

      svg:hover .handle:hover {
        stroke: #ccc;
        stroke-width: 1.5px;
        transition: stroke-width 0.3s;
      }

      svg:hover .handle.active {
        fill: white;
        stroke: white;
        stroke-width: 1.5px;
        transition: stroke-width 0.3s;
      }

      .handle {
        cursor: pointer;
      }

      g[tabindex]:focus {
        outline: none;
      }

      g[tabindex]:focus + .focus-indicator {
        opacity: 1;
      }
    `;
        }
        render() {
          return O`
      <svg
        width="30.815mm"
        height="18.63mm"
        version="1.1"
        viewBox="0 0 116 70.4"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <linearGradient
            id="a"
            x1="158"
            x2="170"
            y1="86.5"
            y2="86.5"
            gradientTransform="translate(-75.1 -60.1)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#4d4d4d" offset="0" />
            <stop stop-color="#4d4d4d" stop-opacity="0" offset="1" />
          </linearGradient>
        </defs>

        <!-- Board -->
        <path
          d="m0 0v70.4h99v-70.4zm18 56.5a6.5 6.5 0 0 1 6.5 6.5 6.5 6.5 0 0 1-6.5 6.5 6.5 6.5 0 0 1-6.5-6.5 6.5 6.5 0 0 1 6.5-6.5zm63.8 0.213a6.5 6.5 0 0 1 6.5 6.5 6.5 6.5 0 0 1-6.5 6.5 6.5 6.5 0 0 1-6.5-6.5 6.5 6.5 0 0 1 6.5-6.5z"
          fill="#1a1a1a"
          fill-rule="evenodd"
        />

        <!-- Rotator -->
        <g fill="#ccc" fill-rule="evenodd">
          <rect x="9.05" y="17.4" width="6.95" height="2.47" rx=".756" />
          <rect x="9.15" y="26.5" width="6.95" height="2.47" rx=".756" />
          <rect x="9.05" y="36.1" width="6.95" height="2.47" rx=".756" />
        </g>

        <g tabindex="0" @keydown=${this.keydown} @keyup=${this.keyup}>
          <rect x="12.2" y="8.05" width="48.4" height="41" rx="7.12" fill="#e6e6e6" />

          <circle cx="36.6" cy="28.5" r="13.5" fill="#666" />
          <rect x="32.5" y="7.87" width="7.42" height="41.5" fill="#666" />

          <!-- Handle -->
          <path
            transform="rotate(${this.angle}, 36.244, 28.5)"
            d="m36.3 21.4a7.03 7.14 0 0
              0-3.74 1.1v12.1a7.03 7.14 0 0 0 3.74 1.1 7.03 7.14 0 0 0 7.03-7.14 7.03 7.14 0 0
              0-7.03-7.14z"
            fill="#ccc"
            stroke="#060606"
            stroke-width=".3"
            class="handle ${this.pressed ? "active" : ""}"
            @mousedown=${this.press}
            @mouseup=${this.release}
            @mouseleave=${this.release}
          />

          <!-- Counter Clockwise Arrow -->
          <g
            class="arrow-container"
            @click=${this.counterClockwiseStep}
            @mousedown=${this.counterclockwiseArrowPress}
            @mouseup=${this.arrowRelease}
            @mouseleave=${this.arrowRelease}
          >
            <circle cx="20" cy="43" r="12" fill="red" opacity="0" />
            <path
              d="m21 44.5c-5.17-1.78-7.55-5.53-6.6-11.2 0.0662-0.327 0.107-0.938 0.272-1.06 0.204-0.137 0.312-0.116 0.39-0.1 0.0775 0.0152 0.139 0.0274 0.189 0.102 0.846 3.81 3.13 6.84 6.57 7.59 0.304-0.787 0.461-3.32 0.826-3.24 0.428 0.0848 4.31 5.73 4.93 6.65-0.978 0.839-6.07 4.44-6.95 4.28 0 0 0.206-2.19 0.362-2.96z"
              fill="#b3b3b3"
              stroke="#000"
              stroke-width=".0625px"
              class="arrow"
            />
          </g>

          <!-- Clockwise Arrow -->
          <g
            class="arrow-container"
            @click=${this.clockwiseStep}
            @mousedown=${this.clockwiseArrowPress}
            @mouseup=${this.arrowRelease}
            @mouseleave=${this.arrowRelease}
          >
            <circle cx="20" cy="15" r="12" fill="red" opacity="0" />
            <path
              d="m21.2 12.1c-5.17 1.78-7.55 5.53-6.6 11.2 0.0662 0.327 0.107 0.938 0.272 1.06 0.204 0.137 0.312 0.116 0.39 0.1 0.0775-0.0152 0.139-0.0274 0.189-0.102 0.846-3.81 3.13-6.84 6.57-7.59 0.304 0.787 0.461 3.32 0.826 3.24 0.428-0.0848 4.31-5.73 4.93-6.65-0.978-0.839-6.07-4.44-6.95-4.28 0 0 0.206 2.19 0.362 2.96z"
              fill="#b3b3b3"
              stroke="#022"
              stroke-width=".0625px"
              class="arrow"
            />
          </g>
        </g>

        <!-- Focus indicator for the group above-->
        <rect
          class="focus-indicator"
          x="10.2"
          y="6.05"
          width="52.4"
          height="45"
          rx="7.12"
          stroke="white"
          stroke-width="2"
          fill="none"
          opacity="0"
        />

        <!-- Chip Pins -->
        <rect
          x="83"
          y="1.72"
          width="10.9"
          height="49.2"
          fill="url(#a)"
          fill-rule="evenodd"
          opacity=".65"
          stroke="#fff"
          stroke-width="1.16"
        />
        <g fill="#ccc" fill-rule="evenodd">
          <rect x="86.9" y="6.54" width="28.9" height="2.47" rx=".877" />
          <rect x="86.8" y="15.9" width="28.9" height="2.47" rx=".877" />
          <rect x="87.1" y="25.6" width="28.9" height="2.47" rx=".877" />
          <rect x="87.1" y="34.9" width="28.9" height="2.47" rx=".877" />
          <rect x="87.6" y="44.1" width="28.9" height="2.47" rx=".877" />
        </g>
        <g fill="#ffffff" font-family="sans-serif" letter-spacing="0px" word-spacing="0px">
          <text x="65.55" y="12.13" font-size="7.29px" fill="#ffffff" stroke-width=".182">CLK</text>
          <text x="65.02" y="21.93" font-size="7.44px" fill="#ffffff">DT</text>
          <text x="65.29" y="31.26" font-size="7.54px" fill="#ffffff">SW</text>
          <text x="70.42" y="39.99" font-size="6.82px" fill="#ffffff">+</text>
          <text x="64.31" y="49.74" font-size="7.59px" fill="#ffffff">GND</text>
        </g>
      </svg>
    `;
        }
        clockwiseStep() {
          this.angle = (this.angle + this.stepSize) % 360, this.dispatchEvent(new InputEvent("rotate-cw"));
        }
        counterClockwiseStep() {
          this.angle = (this.angle - this.stepSize + 360) % 360, this.dispatchEvent(new InputEvent("rotate-ccw"));
        }
        press() {
          this.pressed || (this.dispatchEvent(new InputEvent("button-press")), this.pressed = true);
        }
        release() {
          this.pressed && (this.dispatchEvent(new InputEvent("button-release")), this.pressed = false);
        }
        counterclockwiseArrowPress() {
          this.arrowTimer = setInterval(() => {
            this.counterClockwiseStep();
          }, 300);
        }
        clockwiseArrowPress() {
          this.arrowTimer = setInterval(() => {
            this.clockwiseStep();
          }, 300);
        }
        arrowRelease() {
          this.arrowTimer != null && (clearInterval(this.arrowTimer), this.arrowTimer = null);
        }
        keydown(t) {
          switch (t.key) {
            case "ArrowUp":
            case "ArrowRight":
              this.clockwiseStep(), t.preventDefault();
              break;
            case "ArrowDown":
            case "ArrowLeft":
              this.counterClockwiseStep(), t.preventDefault();
              break;
            case " ":
              this.press(), t.preventDefault();
              break;
          }
        }
        keyup(t) {
          t.key === " " && (t.preventDefault(), this.release());
        }
      };
      os([N()], k0.prototype, "angle", void 0);
      os([N()], k0.prototype, "stepSize", void 0);
      os([N()], k0.prototype, "pressed", void 0);
      k0 = os([I("wokwi-ky-040")], k0);
    });
    var ls, cr = F(() => {
      g();
      ls = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 4, 0, 0, 4, 0, 10, 10, 10, 0, 0, 0, 0, 0, 10, 10, 31, 10, 31, 10, 10, 0, 4, 30, 5, 14, 20, 15, 4, 0, 3, 19, 8, 4, 2, 25, 24, 0, 6, 9, 5, 2, 21, 9, 22, 0, 6, 4, 2, 0, 0, 0, 0, 0, 8, 4, 2, 2, 2, 4, 8, 0, 2, 4, 8, 8, 8, 4, 2, 0, 0, 4, 21, 14, 21, 4, 0, 0, 0, 4, 4, 31, 4, 4, 0, 0, 0, 0, 0, 0, 6, 4, 2, 0, 0, 0, 0, 31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 6, 0, 0, 16, 8, 4, 2, 1, 0, 0, 14, 17, 25, 21, 19, 17, 14, 0, 4, 6, 4, 4, 4, 4, 14, 0, 14, 17, 16, 8, 4, 2, 31, 0, 31, 8, 4, 8, 16, 17, 14, 0, 8, 12, 10, 9, 31, 8, 8, 0, 31, 1, 15, 16, 16, 17, 14, 0, 12, 2, 1, 15, 17, 17, 14, 0, 31, 17, 16, 8, 4, 4, 4, 0, 14, 17, 17, 14, 17, 17, 14, 0, 14, 17, 17, 30, 16, 8, 6, 0, 0, 6, 6, 0, 6, 6, 0, 0, 0, 6, 6, 0, 6, 4, 2, 0, 8, 4, 2, 1, 2, 4, 8, 0, 0, 0, 31, 0, 31, 0, 0, 0, 2, 4, 8, 16, 8, 4, 2, 0, 14, 17, 16, 8, 4, 0, 4, 0, 14, 17, 16, 22, 21, 21, 14, 0, 14, 17, 17, 17, 31, 17, 17, 0, 15, 17, 17, 15, 17, 17, 15, 0, 14, 17, 1, 1, 1, 17, 14, 0, 7, 9, 17, 17, 17, 9, 7, 0, 31, 1, 1, 15, 1, 1, 31, 0, 31, 1, 1, 15, 1, 1, 1, 0, 14, 17, 1, 29, 17, 17, 30, 0, 17, 17, 17, 31, 17, 17, 17, 0, 14, 4, 4, 4, 4, 4, 14, 0, 28, 8, 8, 8, 8, 9, 6, 0, 17, 9, 5, 3, 5, 9, 17, 0, 1, 1, 1, 1, 1, 1, 31, 0, 17, 27, 21, 21, 17, 17, 17, 0, 17, 17, 19, 21, 25, 17, 17, 0, 14, 17, 17, 17, 17, 17, 14, 0, 15, 17, 17, 15, 1, 1, 1, 0, 14, 17, 17, 17, 21, 9, 22, 0, 15, 17, 17, 15, 5, 9, 17, 0, 30, 1, 1, 14, 16, 16, 15, 0, 31, 4, 4, 4, 4, 4, 4, 0, 17, 17, 17, 17, 17, 17, 14, 0, 17, 17, 17, 17, 17, 10, 4, 0, 17, 17, 17, 21, 21, 21, 10, 0, 17, 17, 10, 4, 10, 17, 17, 0, 17, 17, 17, 10, 4, 4, 4, 0, 31, 16, 8, 4, 2, 1, 31, 0, 7, 1, 1, 1, 1, 1, 7, 0, 17, 10, 31, 4, 31, 4, 4, 0, 14, 8, 8, 8, 8, 8, 14, 0, 4, 10, 17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 31, 0, 2, 4, 8, 0, 0, 0, 0, 0, 0, 0, 14, 16, 30, 17, 30, 0, 1, 1, 13, 19, 17, 17, 15, 0, 0, 0, 14, 1, 1, 17, 14, 0, 16, 16, 22, 25, 17, 17, 30, 0, 0, 0, 14, 17, 31, 1, 14, 0, 12, 18, 2, 7, 2, 2, 2, 0, 0, 30, 17, 17, 30, 16, 14, 0, 1, 1, 13, 19, 17, 17, 17, 0, 4, 0, 6, 4, 4, 4, 14, 0, 8, 0, 12, 8, 8, 9, 6, 0, 1, 1, 9, 5, 3, 5, 9, 0, 6, 4, 4, 4, 4, 4, 14, 0, 0, 0, 11, 21, 21, 17, 17, 0, 0, 0, 13, 19, 17, 17, 17, 0, 0, 0, 14, 17, 17, 17, 14, 0, 0, 0, 15, 17, 15, 1, 1, 0, 0, 0, 22, 25, 30, 16, 16, 0, 0, 0, 13, 19, 1, 1, 1, 0, 0, 0, 14, 1, 14, 16, 15, 0, 2, 2, 7, 2, 2, 18, 12, 0, 0, 0, 17, 17, 17, 25, 22, 0, 0, 0, 17, 17, 17, 10, 4, 0, 0, 0, 17, 21, 21, 21, 10, 0, 0, 0, 17, 10, 4, 10, 17, 0, 0, 0, 17, 17, 30, 16, 14, 0, 0, 0, 31, 8, 4, 2, 31, 0, 8, 4, 4, 2, 4, 4, 8, 0, 4, 4, 4, 4, 4, 4, 4, 0, 2, 4, 4, 8, 4, 4, 2, 0, 0, 4, 8, 31, 8, 4, 0, 0, 0, 4, 2, 31, 2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 5, 7, 0, 28, 4, 4, 4, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 7, 0, 0, 0, 0, 0, 1, 2, 4, 0, 0, 0, 0, 6, 6, 0, 0, 0, 0, 31, 16, 31, 16, 8, 4, 0, 0, 0, 31, 16, 12, 4, 2, 0, 0, 0, 8, 4, 6, 5, 4, 0, 0, 0, 4, 31, 17, 16, 12, 0, 0, 0, 31, 4, 4, 4, 31, 0, 0, 0, 8, 31, 12, 10, 9, 0, 0, 0, 2, 31, 18, 10, 2, 0, 0, 0, 0, 14, 8, 8, 31, 0, 0, 0, 15, 8, 15, 8, 15, 0, 0, 0, 0, 21, 21, 16, 12, 0, 0, 0, 0, 31, 0, 0, 0, 0, 31, 16, 20, 12, 4, 4, 2, 0, 16, 8, 4, 6, 5, 4, 4, 0, 4, 31, 17, 17, 16, 8, 4, 0, 0, 31, 4, 4, 4, 4, 31, 0, 8, 31, 8, 12, 10, 9, 8, 0, 2, 31, 18, 18, 18, 18, 9, 0, 4, 31, 4, 31, 4, 4, 4, 0, 0, 30, 18, 17, 16, 8, 6, 0, 2, 30, 9, 8, 8, 8, 4, 0, 0, 31, 16, 16, 16, 16, 31, 0, 10, 31, 10, 10, 8, 4, 2, 0, 0, 3, 16, 19, 16, 8, 7, 0, 0, 31, 16, 8, 4, 10, 17, 0, 2, 31, 18, 10, 2, 2, 28, 0, 0, 17, 17, 18, 16, 8, 6, 0, 0, 30, 18, 21, 24, 8, 6, 0, 8, 7, 4, 31, 4, 4, 2, 0, 0, 21, 21, 21, 16, 8, 4, 0, 14, 0, 31, 4, 4, 4, 2, 0, 2, 2, 2, 6, 10, 2, 2, 0, 4, 4, 31, 4, 4, 2, 1, 0, 0, 14, 0, 0, 0, 0, 31, 0, 0, 31, 16, 10, 4, 10, 1, 0, 4, 31, 8, 4, 14, 21, 4, 0, 8, 8, 8, 8, 8, 4, 2, 0, 0, 4, 8, 17, 17, 17, 17, 0, 1, 1, 31, 1, 1, 1, 30, 0, 0, 31, 16, 16, 16, 8, 6, 0, 0, 2, 5, 8, 16, 16, 0, 0, 4, 31, 4, 4, 21, 21, 4, 0, 0, 31, 16, 16, 10, 4, 8, 0, 0, 14, 0, 14, 0, 14, 16, 0, 0, 4, 2, 1, 17, 31, 16, 0, 0, 16, 16, 10, 4, 10, 1, 0, 0, 31, 2, 31, 2, 2, 28, 0, 2, 2, 31, 18, 10, 2, 2, 0, 0, 14, 8, 8, 8, 8, 31, 0, 0, 31, 16, 31, 16, 16, 31, 0, 14, 0, 31, 16, 16, 8, 4, 0, 9, 9, 9, 9, 8, 4, 2, 0, 0, 4, 5, 5, 21, 21, 13, 0, 0, 1, 1, 17, 9, 5, 3, 0, 0, 31, 17, 17, 17, 17, 31, 0, 0, 31, 17, 17, 16, 8, 4, 0, 0, 3, 0, 16, 16, 8, 7, 0, 4, 9, 2, 0, 0, 0, 0, 0, 7, 5, 7, 0, 0, 0, 0, 0, 0, 0, 18, 21, 9, 9, 22, 0, 10, 0, 14, 16, 30, 17, 30, 0, 0, 0, 14, 17, 15, 17, 15, 1, 0, 0, 14, 1, 6, 17, 14, 0, 0, 0, 17, 17, 17, 25, 23, 1, 0, 0, 30, 5, 9, 17, 14, 0, 0, 0, 12, 18, 17, 17, 15, 1, 0, 0, 30, 17, 17, 17, 30, 16, 0, 0, 28, 4, 4, 5, 2, 0, 0, 8, 11, 8, 0, 0, 0, 0, 8, 0, 12, 8, 8, 8, 8, 8, 0, 5, 2, 5, 0, 0, 0, 0, 0, 4, 14, 5, 21, 14, 4, 0, 2, 2, 7, 2, 7, 2, 30, 0, 14, 0, 13, 19, 17, 17, 17, 0, 10, 0, 14, 17, 17, 17, 14, 0, 0, 0, 13, 19, 17, 17, 15, 1, 0, 0, 22, 25, 17, 17, 30, 16, 0, 14, 17, 31, 17, 17, 14, 0, 0, 0, 0, 26, 21, 11, 0, 0, 0, 0, 14, 17, 17, 10, 27, 0, 10, 0, 17, 17, 17, 17, 25, 22, 31, 1, 2, 4, 2, 1, 31, 0, 0, 0, 31, 10, 10, 10, 25, 0, 31, 0, 17, 10, 4, 10, 17, 0, 0, 0, 17, 17, 17, 17, 30, 16, 0, 16, 15, 4, 31, 4, 4, 0, 0, 0, 31, 2, 30, 18, 17, 0, 0, 0, 31, 21, 31, 17, 17, 0, 0, 4, 0, 31, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 31, 31, 31, 31, 31, 31, 31, 31]);
    });
    var tt, la, aa, hr, Fe, dr = F(() => {
      g();
      R();
      ee();
      cr();
      we();
      _t();
      tt = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, la = 3.55, aa = 5.95, hr = { green: "#6cb201", blue: "#000eff" }, Fe = class extends T {
        constructor() {
          super(...arguments), this.color = "black", this.background = "green", this.characters = new Uint8Array(32), this.font = ls, this.cursor = false, this.blink = false, this.cursorX = 0, this.cursorY = 0, this.backlight = true, this.pins = "full", this.screenOnly = false, this.numCols = 16, this.numRows = 2;
        }
        get text() {
          return Array.from(this.characters).map((t) => String.fromCharCode(t)).join("");
        }
        set text(t) {
          this.characters = new Uint8Array(t.split("").map((s) => s.charCodeAt(0)));
        }
        static get styles() {
          return re`
      .cursor-blink {
        animation: cursor-blink;
      }

      @keyframes cursor-blink {
        from {
          opacity: 0;
        }
        25% {
          opacity: 1;
        }
        75% {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }
    `;
        }
        get panelHeight() {
          return this.rows * 5.75;
        }
        get pinInfo() {
          let { panelHeight: t } = this, s = 87.5 + t * 3.78;
          return this.pins === "i2c" ? [{ name: "GND", x: 4, y: 32, number: 1, signals: [{ type: "power", signal: "GND" }] }, { name: "VCC", x: 4, y: 41.5, number: 2, signals: [{ type: "power", signal: "VCC" }] }, { name: "SDA", x: 4, y: 51, number: 3, signals: [ve("SDA")] }, { name: "SCL", x: 4, y: 60.5, number: 4, signals: [ve("SCL")] }] : [{ name: "VSS", x: 32, y: s, number: 1, signals: [{ type: "power", signal: "GND" }] }, { name: "VDD", x: 41.5, y: s, number: 2, signals: [{ type: "power", signal: "VCC" }] }, { name: "V0", x: 51.5, y: s, number: 3, signals: [] }, { name: "RS", x: 60.5, y: s, number: 4, signals: [] }, { name: "RW", x: 70.5, y: s, number: 5, signals: [] }, { name: "E", x: 80, y: s, number: 6, signals: [] }, { name: "D0", x: 89.5, y: s, number: 7, signals: [] }, { name: "D1", x: 99.5, y: s, number: 8, signals: [] }, { name: "D2", x: 109, y: s, number: 9, signals: [] }, { name: "D3", x: 118.5, y: s, number: 10, signals: [] }, { name: "D4", x: 128, y: s, number: 11, signals: [] }, { name: "D5", x: 137.5, y: s, number: 12, signals: [] }, { name: "D6", x: 147, y: s, number: 13, signals: [] }, { name: "D7", x: 156.5, y: s, number: 14, signals: [] }, { name: "A", x: 166.5, y: s, number: 15, signals: [] }, { name: "K", x: 176, y: s, number: 16, signals: [] }];
        }
        get cols() {
          return this.numCols;
        }
        get rows() {
          return this.numRows;
        }
        update(t) {
          t.has("pins") && this.dispatchEvent(new CustomEvent("pininfo-change")), super.update(t);
        }
        path(t) {
          let o = [], { cols: r } = this;
          for (let l = 0; l < t.length; l++) {
            let a = l % r * la, h = Math.floor(l / r) * aa;
            for (let d = 0; d < 8; d++) {
              let u = this.font[t[l] * 8 + d];
              for (let c = 0; c < 5; c++) if (u & 1 << c) {
                let m = (a + c * 0.6).toFixed(2), p = (h + d * 0.7).toFixed(2);
                o.push(`M ${m} ${p}h0.55v0.65h-0.55Z`);
              }
            }
          }
          return o.join(" ");
        }
        renderCursor() {
          let { cols: t, rows: s, cursor: i, cursorX: o, cursorY: r, blink: l, color: a } = this, h = 12.45 + o * la, d = 12.55 + r * aa;
          if (o < 0 || o >= t || r < 0 || r >= s) return null;
          let u = [];
          if (l && u.push(q`
        <rect x="${h}" y="${d}" width="2.95" height="5.55" fill="${a}">
          <animate
            attributeName="opacity"
            values="0;0;0;0;1;1;0;0;0;0"
            dur="1s"
            fill="freeze"
            repeatCount="indefinite"
          />
        </rect>
      `), i) {
            let c = d + 4.8999999999999995;
            u.push(q`<rect x="${h}" y="${c}" width="2.95" height="0.65" fill="${a}" />`);
          }
          return u;
        }
        renderI2CPins() {
          return q`
      <rect x="7.55" y="-2.5" height="2.5" width="10.16" fill="url(#pins)" transform="rotate(90)" />
      <text fill="white" font-size="1.5px" font-family= "monospace">
      <tspan y="6.8" x="0.7" fill="white">1</tspan>
      <tspan y="8.9" x="2.3" fill="white">GND</tspan>
      <tspan y="11.4" x="2.3" fill="white">VCC</tspan>
      <tspan y="14" x="2.3" fill="white">SDA</tspan>
      <tspan y="16.6" x="2.3" fill="white">SCL</tspan>
      </text>
    `;
        }
        renderPins(t) {
          let s = t + 21.1;
          return q`
      <g transform="translate(0, ${s})">
        <rect x="7.55" y="1" height="2.5" width="40.64" fill="url(#pins)" />
        <text fill="white" font-size="1.5px" font-family= "monospace">
          <tspan x="6" y="2.7">1</tspan>
          <tspan x="7.2" y="0.7">VSS</tspan>
          <tspan x="9.9" y="0.7">VDD</tspan>
          <tspan x="12.7" y="0.7">V0</tspan>
          <tspan x="15.2" y="0.7">RS</tspan>
          <tspan x="17.8" y="0.7">RW</tspan>
          <tspan x="20.8" y="0.7">E</tspan>
          <tspan x="22.7" y="0.7">D0</tspan>
          <tspan x="25.3" y="0.7">D1</tspan>
          <tspan x="27.9" y="0.7">D2</tspan>
          <tspan x="30.4" y="0.7">D3</tspan>
          <tspan x="33" y="0.7">D4</tspan>
          <tspan x="35.6" y="0.7">D5</tspan>
          <tspan x="38.2" y="0.7">D6</tspan>
          <tspan x="40.8" y="0.7">D7</tspan>
          <tspan x="43.6" y="0.7">A</tspan>
          <tspan x="46.2" y="0.7">K</tspan>
          <tspan x="48" y="2.7">16</tspan>
        </text>
      </g>
    `;
        }
        render() {
          let { color: t, characters: s, background: i, pins: o, panelHeight: r, cols: l } = this, a = this.backlight ? 0 : 0.5, h = i in hr ? hr[i] : hr, d = l * 3.5125, u = this.screenOnly ? d : d + 23.8, c = this.screenOnly ? r : r + 24.5, m = 12.45, p = 12.55, f = this.screenOnly ? `${m} ${p} ${d} ${r}` : `0 0 ${u} ${c}`;
          return O`
      <svg
        width="${u}mm"
        height="${c}mm"
        version="1.1"
        viewBox="${f}"
        style="font-size: 1.5px; font-family: monospace"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="characters"
            width="3.55"
            height="5.95"
            patternUnits="userSpaceOnUse"
            x="12.45"
            y="12.55"
          >
            <rect width="2.95" height="5.55" fill-opacity="0.05" />
          </pattern>
          <pattern id="pins" width="2.54" height="3.255" patternUnits="userSpaceOnUse" y="1.1">
            <path
              fill="#92926d"
              d="M0,0.55c0,0 0.21,-0.52 0.87,-0.52 0.67,0 0.81,0.51 0.81,0.51v1.81h-1.869z"
            />
            <circle r="0.45" cx="0.827" cy="0.9" color="black" />
          </pattern>
        </defs>
        <rect width="${u}" height="${c}" fill="#087f45" />
        <rect x="4.95" y="5.7" width="${d + 15}" height="${r + 13.7}" />
        <rect
          x="7.55"
          y="10.3"
          width="${d + 9.8}"
          height="${r + 4.5}"
          rx="1.5"
          ry="1.5"
          fill="${h}"
        />
        <rect
          x="7.55"
          y="10.3"
          width="${d + 9.8}"
          height="${r + 4.5}"
          rx="1.5"
          ry="1.5"
          opacity="${a}"
        />
        ${o === "i2c" ? this.renderI2CPins() : null}
        ${o === "full" ? this.renderPins(r) : null}
        <rect
          x="${m}"
          y="${p}"
          width="${d}"
          height="${r}"
          fill="url(#characters)"
        />
        <path
          d="${this.path(s)}"
          transform="translate(${m}, ${p})"
          fill="${t}"
        />
        ${this.renderCursor()}
      </svg>
    `;
        }
      };
      tt([N()], Fe.prototype, "color", void 0);
      tt([N()], Fe.prototype, "background", void 0);
      tt([N({ type: Array })], Fe.prototype, "characters", void 0);
      tt([N()], Fe.prototype, "font", void 0);
      tt([N()], Fe.prototype, "cursor", void 0);
      tt([N()], Fe.prototype, "blink", void 0);
      tt([N()], Fe.prototype, "cursorX", void 0);
      tt([N()], Fe.prototype, "cursorY", void 0);
      tt([N()], Fe.prototype, "backlight", void 0);
      tt([N()], Fe.prototype, "pins", void 0);
      tt([N()], Fe.prototype, "screenOnly", void 0);
      tt([N()], Fe.prototype, "text", null);
      Fe = tt([I("wokwi-lcd1602")], Fe);
    });
    var ca, ha = F(() => {
      g();
      ca = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 6, 14, 30, 14, 6, 2, 0, 8, 12, 14, 15, 14, 12, 8, 0, 18, 9, 27, 0, 0, 0, 0, 0, 27, 18, 9, 0, 0, 0, 0, 0, 4, 14, 31, 0, 4, 14, 31, 0, 31, 14, 4, 0, 31, 14, 4, 0, 0, 14, 31, 31, 31, 14, 0, 0, 16, 16, 20, 18, 31, 2, 4, 0, 4, 14, 21, 4, 4, 4, 4, 0, 4, 4, 4, 4, 21, 14, 4, 0, 0, 4, 8, 31, 8, 4, 0, 0, 0, 4, 2, 31, 2, 4, 0, 0, 8, 4, 2, 4, 8, 0, 31, 0, 2, 4, 8, 4, 2, 0, 31, 0, 0, 4, 4, 14, 14, 31, 0, 0, 0, 31, 14, 14, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 4, 0, 0, 4, 0, 10, 10, 10, 0, 0, 0, 0, 0, 10, 10, 31, 10, 31, 10, 10, 0, 4, 30, 5, 14, 20, 15, 4, 0, 3, 19, 8, 4, 2, 25, 24, 0, 6, 9, 5, 2, 21, 9, 22, 0, 6, 4, 2, 0, 0, 0, 0, 0, 8, 4, 2, 2, 2, 4, 8, 0, 2, 4, 8, 8, 8, 4, 2, 0, 0, 4, 21, 14, 21, 4, 0, 0, 0, 4, 4, 31, 4, 4, 0, 0, 0, 0, 0, 0, 6, 4, 2, 0, 0, 0, 0, 31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 6, 0, 0, 16, 8, 4, 2, 1, 0, 0, 14, 17, 25, 21, 19, 17, 14, 0, 4, 6, 4, 4, 4, 4, 14, 0, 14, 17, 16, 8, 4, 2, 31, 0, 31, 8, 4, 8, 16, 17, 14, 0, 8, 12, 10, 9, 31, 8, 8, 0, 31, 1, 15, 16, 16, 17, 14, 0, 12, 2, 1, 15, 17, 17, 14, 0, 31, 17, 16, 8, 4, 4, 4, 0, 14, 17, 17, 14, 17, 17, 14, 0, 14, 17, 17, 30, 16, 8, 6, 0, 0, 6, 6, 0, 6, 6, 0, 0, 0, 6, 6, 0, 6, 4, 2, 0, 8, 4, 2, 1, 2, 4, 8, 0, 0, 0, 31, 0, 31, 0, 0, 0, 2, 4, 8, 16, 8, 4, 2, 0, 14, 17, 16, 8, 4, 0, 4, 0, 14, 17, 16, 22, 21, 21, 14, 0, 4, 10, 17, 17, 31, 17, 17, 0, 15, 17, 17, 15, 17, 17, 15, 0, 14, 17, 1, 1, 1, 17, 14, 0, 7, 9, 17, 17, 17, 9, 7, 0, 31, 1, 1, 15, 1, 1, 31, 0, 31, 1, 1, 15, 1, 1, 1, 0, 14, 17, 1, 29, 17, 17, 30, 0, 17, 17, 17, 31, 17, 17, 17, 0, 14, 4, 4, 4, 4, 4, 14, 0, 28, 8, 8, 8, 8, 9, 6, 0, 17, 9, 5, 3, 5, 9, 17, 0, 1, 1, 1, 1, 1, 1, 31, 0, 17, 27, 21, 21, 17, 17, 17, 0, 17, 17, 19, 21, 25, 17, 17, 0, 14, 17, 17, 17, 17, 17, 14, 0, 15, 17, 17, 15, 1, 1, 1, 0, 14, 17, 17, 17, 21, 9, 22, 0, 15, 17, 17, 15, 5, 9, 17, 0, 14, 17, 1, 14, 16, 17, 14, 0, 31, 4, 4, 4, 4, 4, 4, 0, 17, 17, 17, 17, 17, 17, 14, 0, 17, 17, 17, 17, 17, 10, 4, 0, 17, 17, 17, 21, 21, 21, 10, 0, 17, 17, 10, 4, 10, 17, 17, 0, 17, 17, 17, 10, 4, 4, 4, 0, 31, 16, 8, 4, 2, 1, 31, 0, 14, 2, 2, 2, 2, 2, 14, 0, 0, 1, 2, 4, 8, 16, 0, 0, 14, 8, 8, 8, 8, 8, 14, 0, 4, 10, 17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 31, 0, 2, 4, 8, 0, 0, 0, 0, 0, 0, 0, 14, 16, 30, 17, 30, 0, 1, 1, 13, 19, 17, 17, 15, 0, 0, 0, 14, 1, 1, 17, 14, 0, 16, 16, 22, 25, 17, 17, 30, 0, 0, 0, 14, 17, 31, 1, 14, 0, 12, 18, 2, 7, 2, 2, 2, 0, 0, 0, 30, 17, 30, 16, 14, 0, 1, 1, 13, 19, 17, 17, 17, 0, 4, 0, 4, 6, 4, 4, 14, 0, 8, 0, 12, 8, 8, 9, 6, 0, 1, 1, 9, 5, 3, 5, 9, 0, 6, 4, 4, 4, 4, 4, 14, 0, 0, 0, 11, 21, 21, 21, 21, 0, 0, 0, 13, 19, 17, 17, 17, 0, 0, 0, 14, 17, 17, 17, 14, 0, 0, 0, 15, 17, 15, 1, 1, 0, 0, 0, 22, 25, 30, 16, 16, 0, 0, 0, 13, 19, 1, 1, 1, 0, 0, 0, 14, 1, 14, 16, 15, 0, 2, 2, 7, 2, 2, 18, 12, 0, 0, 0, 17, 17, 17, 25, 22, 0, 0, 0, 17, 17, 17, 10, 4, 0, 0, 0, 17, 17, 21, 21, 10, 0, 0, 0, 17, 10, 4, 10, 17, 0, 0, 0, 17, 17, 30, 16, 14, 0, 0, 0, 31, 8, 4, 2, 31, 0, 8, 4, 4, 2, 4, 4, 8, 0, 4, 4, 4, 4, 4, 4, 4, 0, 2, 4, 4, 8, 4, 4, 2, 0, 0, 0, 0, 22, 9, 0, 0, 0, 4, 10, 17, 17, 17, 31, 0, 0, 31, 17, 1, 15, 17, 17, 15, 30, 20, 20, 18, 17, 31, 17, 17, 0, 21, 21, 21, 14, 21, 21, 21, 0, 15, 16, 16, 12, 16, 16, 15, 0, 17, 17, 25, 21, 19, 17, 17, 10, 4, 17, 17, 25, 21, 19, 17, 0, 30, 20, 20, 20, 20, 21, 18, 0, 31, 17, 17, 17, 17, 17, 17, 0, 17, 17, 17, 10, 4, 2, 1, 0, 17, 17, 17, 17, 17, 31, 16, 0, 17, 17, 17, 30, 16, 16, 16, 0, 0, 21, 21, 21, 21, 21, 31, 0, 21, 21, 21, 21, 21, 31, 16, 0, 3, 2, 2, 14, 18, 18, 14, 0, 17, 17, 17, 19, 21, 21, 19, 0, 14, 17, 20, 26, 16, 17, 14, 0, 0, 0, 18, 21, 9, 9, 22, 0, 4, 12, 20, 20, 4, 7, 7, 0, 31, 17, 1, 1, 1, 1, 1, 0, 0, 0, 31, 10, 10, 10, 25, 0, 31, 1, 2, 4, 2, 1, 31, 0, 0, 0, 30, 9, 9, 9, 6, 12, 20, 28, 20, 20, 23, 27, 24, 0, 0, 16, 14, 5, 4, 4, 8, 0, 4, 14, 14, 14, 31, 4, 0, 0, 14, 17, 17, 31, 17, 17, 14, 0, 0, 14, 17, 17, 17, 10, 27, 0, 12, 18, 4, 10, 17, 17, 14, 0, 0, 0, 26, 21, 11, 0, 0, 0, 0, 10, 31, 31, 31, 14, 4, 0, 0, 0, 14, 1, 6, 17, 14, 0, 14, 17, 17, 17, 17, 17, 17, 0, 27, 27, 27, 27, 27, 27, 27, 0, 4, 0, 0, 4, 4, 4, 4, 0, 4, 14, 5, 5, 21, 14, 4, 0, 12, 2, 2, 7, 2, 18, 13, 0, 0, 17, 14, 10, 14, 17, 0, 0, 17, 10, 31, 4, 31, 4, 4, 0, 4, 4, 4, 0, 4, 4, 4, 0, 12, 18, 4, 10, 4, 9, 6, 0, 8, 20, 4, 31, 4, 5, 2, 0, 31, 17, 21, 29, 21, 17, 31, 0, 14, 16, 30, 17, 30, 0, 31, 0, 0, 20, 10, 5, 10, 20, 0, 0, 9, 21, 21, 23, 21, 21, 9, 0, 30, 17, 17, 30, 20, 18, 17, 0, 31, 17, 21, 17, 25, 21, 31, 0, 4, 2, 6, 0, 0, 0, 0, 6, 9, 9, 9, 6, 0, 0, 0, 0, 4, 4, 31, 4, 4, 0, 31, 6, 9, 4, 2, 15, 0, 0, 0, 7, 8, 6, 8, 7, 0, 0, 0, 7, 9, 7, 1, 9, 29, 9, 24, 0, 17, 17, 17, 25, 23, 1, 1, 0, 30, 25, 25, 30, 24, 24, 24, 0, 0, 0, 0, 6, 6, 0, 0, 0, 0, 0, 10, 17, 21, 21, 10, 2, 3, 2, 2, 7, 0, 0, 0, 0, 14, 17, 17, 17, 14, 0, 31, 0, 0, 5, 10, 20, 10, 5, 0, 17, 9, 5, 10, 13, 10, 30, 8, 17, 9, 5, 10, 21, 16, 8, 28, 3, 2, 3, 18, 27, 20, 28, 16, 0, 4, 0, 4, 2, 1, 17, 14, 2, 4, 4, 10, 17, 31, 17, 17, 8, 4, 4, 10, 17, 31, 17, 17, 4, 10, 0, 14, 17, 31, 17, 17, 22, 9, 0, 14, 17, 31, 17, 17, 10, 0, 4, 10, 17, 31, 17, 17, 4, 10, 4, 14, 17, 31, 17, 17, 0, 28, 6, 5, 29, 7, 5, 29, 14, 17, 1, 1, 17, 14, 8, 12, 2, 4, 0, 31, 1, 15, 1, 31, 8, 4, 0, 31, 1, 15, 1, 31, 4, 10, 0, 31, 1, 15, 1, 31, 0, 10, 0, 31, 1, 15, 1, 31, 2, 4, 0, 14, 4, 4, 4, 14, 8, 4, 0, 14, 4, 4, 4, 14, 4, 10, 0, 14, 4, 4, 4, 14, 0, 10, 0, 14, 4, 4, 4, 14, 0, 14, 18, 18, 23, 18, 18, 14, 22, 9, 0, 17, 19, 21, 25, 17, 2, 4, 14, 17, 17, 17, 17, 14, 8, 4, 14, 17, 17, 17, 17, 14, 4, 10, 0, 14, 17, 17, 17, 14, 22, 9, 0, 14, 17, 17, 17, 14, 10, 0, 14, 17, 17, 17, 17, 14, 0, 0, 17, 10, 4, 10, 17, 0, 0, 14, 4, 14, 21, 14, 4, 14, 2, 4, 17, 17, 17, 17, 17, 14, 8, 4, 17, 17, 17, 17, 17, 14, 4, 10, 0, 17, 17, 17, 17, 14, 10, 0, 17, 17, 17, 17, 17, 14, 8, 4, 17, 10, 4, 4, 4, 4, 3, 2, 14, 18, 18, 14, 2, 7, 0, 12, 18, 18, 14, 18, 18, 13, 2, 4, 0, 14, 16, 30, 17, 30, 8, 4, 0, 14, 16, 30, 17, 30, 4, 10, 0, 14, 16, 30, 17, 30, 22, 9, 0, 14, 16, 30, 17, 30, 0, 10, 0, 14, 16, 30, 17, 30, 4, 10, 4, 14, 16, 30, 17, 30, 0, 0, 11, 20, 30, 5, 21, 10, 0, 0, 14, 1, 17, 14, 4, 6, 2, 4, 0, 14, 17, 31, 1, 14, 8, 4, 0, 14, 17, 31, 1, 14, 4, 10, 0, 14, 17, 31, 1, 14, 0, 10, 0, 14, 17, 31, 1, 14, 2, 4, 0, 4, 6, 4, 4, 14, 8, 4, 0, 4, 6, 4, 4, 14, 4, 10, 0, 4, 6, 4, 4, 14, 0, 10, 0, 4, 6, 4, 4, 14, 0, 5, 2, 5, 8, 30, 17, 14, 22, 9, 0, 13, 19, 17, 17, 17, 2, 4, 0, 14, 17, 17, 17, 14, 8, 4, 0, 14, 17, 17, 17, 14, 0, 4, 10, 0, 14, 17, 17, 14, 0, 22, 9, 0, 14, 17, 17, 14, 0, 10, 0, 14, 17, 17, 17, 14, 0, 0, 4, 0, 31, 0, 4, 0, 0, 8, 4, 14, 21, 14, 4, 2, 2, 4, 0, 17, 17, 17, 25, 22, 8, 4, 0, 17, 17, 17, 25, 22, 4, 10, 0, 17, 17, 17, 25, 22, 0, 10, 0, 17, 17, 17, 25, 22, 0, 8, 4, 17, 17, 30, 16, 14, 0, 6, 4, 12, 20, 12, 4, 14, 0, 10, 0, 17, 17, 30, 16, 14]);
    });
    var T3, as, da = F(() => {
      g();
      ee();
      dr();
      T3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, as = class extends Fe {
        constructor() {
          super(...arguments), this.numCols = 20, this.numRows = 4;
        }
      };
      as = T3([I("wokwi-lcd2004")], as);
    });
    var ds, L3, Le, $t, Nt, e1, I3, cs, en, hs, B3, $0, pa = F(() => {
      g();
      R();
      ee();
      _t();
      ds = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, L3 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], Le = 3.78, $t = 1.27 * Le, Nt = 8.83 * Le, e1 = "#9eff3c", I3 = "#2c95fa", cs = "#6cf9dc", en = "#f1d73c", hs = "#dc012d", B3 = { GYR: [e1, e1, e1, e1, e1, en, en, en, hs, hs], BCYR: [I3, cs, cs, cs, cs, en, en, en, hs, hs] }, $0 = class extends T {
        constructor() {
          super(...arguments), this.color = "red", this.offColor = "#444", this.pinInfo = [{ name: "A1", x: $t, y: 1.27 * Le, number: 1, description: "Anode 1", signals: [] }, { name: "A2", x: $t, y: 3.81 * Le, number: 2, description: "Anode 2", signals: [] }, { name: "A3", x: $t, y: 6.35 * Le, number: 3, description: "Anode 3", signals: [] }, { name: "A4", x: $t, y: 8.89 * Le, number: 4, description: "Anode 4", signals: [] }, { name: "A5", x: $t, y: 11.43 * Le, number: 5, description: "Anode 5", signals: [] }, { name: "A6", x: $t, y: 13.97 * Le, number: 6, description: "Anode 6", signals: [] }, { name: "A7", x: $t, y: 16.51 * Le, number: 7, description: "Anode 7", signals: [] }, { name: "A8", x: $t, y: 19.05 * Le, number: 8, description: "Anode 8", signals: [] }, { name: "A9", x: $t, y: 21.59 * Le, number: 9, description: "Anode 9", signals: [] }, { name: "A10", x: $t, y: 24.13 * Le, number: 10, description: "Anode 10", signals: [] }, { name: "C1", x: Nt, y: 1.27 * Le, number: 20, description: "Cathode 1", signals: [] }, { name: "C2", x: Nt, y: 3.81 * Le, number: 19, description: "Cathode 2", signals: [] }, { name: "C3", x: Nt, y: 6.35 * Le, number: 18, description: "Cathode 3", signals: [] }, { name: "C4", x: Nt, y: 8.89 * Le, number: 17, description: "Cathode 4", signals: [] }, { name: "C5", x: Nt, y: 11.43 * Le, number: 16, description: "Cathode 5", signals: [] }, { name: "C6", x: Nt, y: 13.97 * Le, number: 15, description: "Cathode 6", signals: [] }, { name: "C7", x: Nt, y: 16.51 * Le, number: 14, description: "Cathode 7", signals: [] }, { name: "C8", x: Nt, y: 19.05 * Le, number: 13, description: "Cathode 8", signals: [] }, { name: "C9", x: Nt, y: 21.59 * Le, number: 12, description: "Cathode 9", signals: [] }, { name: "C10", x: Nt, y: 24.13 * Le, number: 11, description: "Cathode 10", signals: [] }], this.values = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        }
        render() {
          let { values: t, color: s, offColor: i } = this, o = B3[s];
          return O`
      <svg
        width="10.1mm"
        height="25.5mm"
        version="1.1"
        viewBox="0 0 10.1 25.5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <pattern id="pin-pattern" height="2.54" width="10.1" patternUnits="userSpaceOnUse">
          <circle cx="1.27" cy="1.27" r="0.5" fill="#aaa" />
          <circle cx="8.83" cy="1.27" r="0.5" fill="#aaa" />
        </pattern>
        <path d="m1.4 0h8.75v25.5h-10.1v-24.2z" />
        <rect width="10.1" height="25.4" fill="url(#pin-pattern)" />
        ${L3.map((r) => q`<rect x="2.5" y="${0.4 + r * 2.54}" width="5" height="1.74" fill="${t[r] ? o?.[r] ?? s : i}"/>`)}
      </svg>
    `;
        }
      };
      ds([N()], $0.prototype, "color", void 0);
      ds([N()], $0.prototype, "offColor", void 0);
      ds([N({ type: Array })], $0.prototype, "values", void 0);
      $0 = ds([I("wokwi-led-bar-graph")], $0);
    });
    var N0, j3, Ct, ma = F(() => {
      g();
      R();
      ee();
      N0 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, j3 = { red: "#ff8080", green: "#80ff80", blue: "#8080ff", yellow: "#ffff80", orange: "#ffcf80", white: "#ffffff", purple: "#ff80ff" }, Ct = class extends T {
        constructor() {
          super(...arguments), this.value = false, this.brightness = 1, this.color = "red", this.lightColor = null, this.label = "", this.flip = false;
        }
        get pinInfo() {
          let t = this.flip ? 15 : 25, s = this.flip ? 25 : 15;
          return [{ name: "A", x: t, y: 42, signals: [], description: "Anode" }, { name: "C", x: s, y: 42, signals: [], description: "Cathode" }];
        }
        static get styles() {
          return re`
      :host {
        display: inline-block;
      }

      .led-container {
        display: flex;
        flex-direction: column;
        width: 40px;
      }

      .led-label {
        font-size: 10px;
        text-align: center;
        color: gray;
        position: relative;
        line-height: 1;
        top: -8px;
      }
    `;
        }
        update(t) {
          t.has("flip") && this.dispatchEvent(new CustomEvent("pininfo-change")), super.update(t);
        }
        renderSVG() {
          let { color: t, lightColor: s, flip: i } = this, o = s || j3[t?.toLowerCase()] || t, r = this.brightness ? 0.3 + this.brightness * 0.7 : 0, l = this.value && this.brightness > Number.EPSILON;
          return O`<svg
      width="40"
      height="50"
      transform="scale(${i ? -1 : 1} 1)"
      version="1.2"
      viewBox="-10 -5 35.456 39.618"
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="light1" x="-0.8" y="-0.8" height="2.2" width="2.8">
        <feGaussianBlur stdDeviation="2" />
      </filter>
      <filter id="light2" x="-0.8" y="-0.8" height="2.2" width="2.8">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <rect x="2.5099" y="20.382" width="2.1514" height="9.8273" fill="#8c8c8c" />
      <path
        d="m12.977 30.269c0-1.1736-0.86844-2.5132-1.8916-3.4024-0.41616-0.3672-1.1995-1.0015-1.1995-1.4249v-5.4706h-2.1614v5.7802c0 1.0584 0.94752 1.8785 1.9462 2.7482 0.44424 0.37584 1.3486 1.2496 1.3486 1.7694"
        fill="#8c8c8c"
      />

      <path
        d="m14.173 13.001v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
        opacity=".3"
      />
      <path
        d="m14.173 13.001v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
        fill="#e6e6e6"
        opacity=".5"
      />
      <path
        d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
        fill="#d1d1d1"
        opacity=".9"
      />
      <g>
        <path
          d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
          opacity=".7"
        />
        <path
          d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v3.1054c1.4738 1.6502 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586-7.4e-4 -1.1412-0.47444-2.2025-1.283-3.1047z"
          opacity=".25"
        />
        <ellipse cx="7.0877" cy="16.106" rx="7.087" ry="4.9608" opacity=".25" />
      </g>
      <polygon
        points="2.2032 16.107 3.1961 16.107 3.1961 13.095 6.0156 13.095 10.012 8.8049 3.407 8.8049 2.2032 9.648"
        fill="#666666"
      />
      <polygon
        points="11.215 9.0338 7.4117 13.095 11.06 13.095 11.06 16.107 11.974 16.107 11.974 8.5241 10.778 8.5241"
        fill="#666666"
      />
      <path
        d="m14.173 13.001v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
        fill="${t}"
        opacity=".65"
      />
      <g fill="#ffffff">
        <path
          d="m10.388 3.7541 1.4364-0.2736c-0.84168-1.1318-2.0822-1.9577-3.5417-2.2385l0.25416 1.0807c0.76388 0.27072 1.4068 0.78048 1.8511 1.4314z"
          opacity=".5"
        />
        <path
          d="m0.76824 19.926v1.5199c0.64872 0.5292 1.4335 0.97632 2.3076 1.3169v-1.525c-0.8784-0.33624-1.6567-0.78194-2.3076-1.3118z"
          opacity=".5"
        />
        <path
          d="m11.073 20.21c-0.2556 0.1224-0.52992 0.22968-0.80568 0.32976-0.05832 0.01944-0.11736 0.04032-0.17784 0.05832-0.56376 0.17928-1.1614 0.31896-1.795 0.39456-0.07488 0.0094-0.1512 0.01872-0.22464 0.01944-0.3204 0.03024-0.64368 0.05832-0.97056 0.05832-0.14832 0-0.30744-0.01512-0.4716-0.02376-1.2002-0.05688-2.3306-0.31464-3.2976-0.73944l-2e-5 -8.3895v-4.8254c0-1.471 0.84816-2.7295 2.0736-3.3494l-0.02232-0.05328-1.2478-1.512c-1.6697 1.003-2.79 2.8224-2.79 4.9118v11.905c-0.04968-0.04968-0.30816-0.30888-0.48024-0.52992l-0.30744 0.6876c1.4011 1.4818 3.8088 2.4617 6.5426 2.4617 1.6798 0 3.2371-0.37368 4.5115-1.0022l-0.52704-0.40896-0.01006 0.0072z"
          opacity=".5"
        />
      </g>
      <g class="light" style="display: ${l ? "" : "none"}">
        <ellipse
          cx="8"
          cy="10"
          rx="10"
          ry="10"
          fill="${o}"
          filter="url(#light2)"
          style="opacity: ${r}"
        ></ellipse>
        <ellipse cx="8" cy="10" rx="2" ry="2" fill="white" filter="url(#light1)"></ellipse>
        <ellipse
          cx="8"
          cy="10"
          rx="3"
          ry="3"
          fill="white"
          filter="url(#light1)"
          style="opacity: ${r}"
        ></ellipse>
      </g>
    </svg> `;
        }
        render() {
          return O`
      <div class="led-container">
        ${this.renderSVG()}
        <span class="led-label">${this.label}</span>
      </div>
    `;
        }
      };
      N0([N()], Ct.prototype, "value", void 0);
      N0([N()], Ct.prototype, "brightness", void 0);
      N0([N()], Ct.prototype, "color", void 0);
      N0([N()], Ct.prototype, "lightColor", void 0);
      N0([N()], Ct.prototype, "label", void 0);
      N0([N({ type: Boolean })], Ct.prototype, "flip", void 0);
      Ct = N0([I("wokwi-led")], Ct);
    });
    var t1, pr, ps, i0, ua = F(() => {
      g();
      R();
      ee();
      _t();
      t1 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, pr = 3, ps = 6, i0 = class extends T {
        constructor() {
          super(...arguments), this.pixels = 16, this.pixelSpacing = 0, this.background = "#363", this.animation = false, this.pixelElements = null, this.animationFrame = null, this.animateStep = () => {
            let t = (/* @__PURE__ */ new Date()).getTime(), { pixels: s } = this, i = (o) => o % 2e3 > 1e3 ? 1 - o % 1e3 / 1e3 : o % 1e3 / 1e3;
            for (let o = 0; o < s; o++) this.setPixel(o, { r: i(o * 100 + t), g: i(o * 100 + t + 200), b: i(o * 100 + t + 400) });
            this.animationFrame = requestAnimationFrame(this.animateStep);
          };
        }
        get radius() {
          return (this.pixelSpacing + 5) * this.pixels / 2 / Math.PI + ps;
        }
        get pinInfo() {
          let { radius: t } = this, s = 2.54, i = (t * 2 + pr) * 3.78, o = t * 3.78, r = s * 3.78;
          return [{ name: "GND", x: o - 1.5 * r, y: i, signals: [{ type: "power", signal: "GND" }] }, { name: "VCC", x: o - 0.5 * r, y: i, signals: [{ type: "power", signal: "VCC" }] }, { name: "DIN", x: o + 0.5 * r, y: i, signals: [] }, { name: "DOUT", x: o + 1.5 * r, y: i, signals: [] }];
        }
        getPixelElements() {
          return this.shadowRoot ? (this.pixelElements || (this.pixelElements = Array.from(this.shadowRoot.querySelectorAll("rect.pixel"))), this.pixelElements) : null;
        }
        setPixel(t, { r: s, g: i, b: o }) {
          let r = this.getPixelElements();
          r && (t < 0 || t >= r.length || (r[t].style.fill = `rgb(${s * 255},${i * 255},${o * 255})`));
        }
        reset() {
          let t = this.getPixelElements();
          for (let s of t ?? []) s.style.fill = "";
        }
        update(t) {
          (t.has("pixels") || t.has("pixelSpacing")) && this.dispatchEvent(new CustomEvent("pininfo-change")), super.update(t);
        }
        updated() {
          this.animation && !this.animationFrame ? this.animationFrame = requestAnimationFrame(this.animateStep) : !this.animation && this.animationFrame && (cancelAnimationFrame(this.animationFrame), this.animationFrame = null);
        }
        render() {
          let { pixels: t, radius: s, background: i } = this, o = [], r = s * 2, l = s * 2 + pr;
          for (let a = 0; a < t; a++) {
            let h = a / t * 360;
            o.push(q`<rect
          class="pixel"
          x="${s - 2.5}"
          y="${ps / 2 - 2.5}"
          width="5"
          height="5"
          fill="white"
          stroke="black"
          stroke-width="0.25"
          transform="rotate(${h} ${s} ${s})"/>`);
          }
          return this.pixelElements = null, O`
      <svg
        width="${r}mm"
        height="${l}mm"
        version="1.1"
        viewBox="0 0 ${r} ${l}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="2" width="2.54" patternUnits="userSpaceOnUse">
            <rect x="1.02" y="0" height="2" width="0.5" fill="#aaa" />
          </pattern>
        </defs>
        <rect
          fill="url(#pin-pattern)"
          height="${pr + 1}"
          width=${4 * 2.54}
          transform="translate(${s - 4 * 2.54 / 2}, ${s * 2 - 1})"
        />
        <circle
          cx="${s}"
          cy="${s}"
          r="${s - ps / 2}"
          fill="transparent"
          stroke-width="${ps}"
          stroke="${i}"
        />
        ${o}
      </svg>
    `;
        }
      };
      t1([N()], i0.prototype, "pixels", void 0);
      t1([N({ type: Number })], i0.prototype, "pixelSpacing", void 0);
      t1([N()], i0.prototype, "background", void 0);
      t1([N()], i0.prototype, "animation", void 0);
      i0 = t1([I("wokwi-led-ring")], i0);
    });
    function G3(n) {
      return !isNaN(parseFloat(n));
    }
    var ms, F3, V3, C0, fa = F(() => {
      g();
      R();
      ee();
      Yn();
      bt();
      ms = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, F3 = [10.7, 25, 39.3, 53.6], V3 = [7, 22, 37, 52];
      C0 = class extends T {
        constructor() {
          super(...arguments), this.columns = "4", this.connector = false, this.keys = ["1", "2", "3", "A", "4", "5", "6", "B", "7", "8", "9", "C", "*", "0", "#", "D"], this.pressedKeys = /* @__PURE__ */ new Set();
        }
        get pinInfo() {
          return this.columns === "3" ? [{ name: "R1", x: 76.5, y: 338, signals: [] }, { name: "R2", x: 86, y: 338, signals: [] }, { name: "R3", x: 95.75, y: 338, signals: [] }, { name: "R4", x: 105.25, y: 338, signals: [] }, { name: "C1", x: 115, y: 338, signals: [] }, { name: "C2", x: 124.5, y: 338, signals: [] }, { name: "C3", x: 134, y: 338, signals: [] }] : [{ name: "R1", x: 100, y: 338, signals: [] }, { name: "R2", x: 110, y: 338, signals: [] }, { name: "R3", x: 119.5, y: 338, signals: [] }, { name: "R4", x: 129, y: 338, signals: [] }, { name: "C1", x: 138.5, y: 338, signals: [] }, { name: "C2", x: 148, y: 338, signals: [] }, { name: "C3", x: 157.75, y: 338, signals: [] }, { name: "C4", x: 167.5, y: 338, signals: [] }];
        }
        static get styles() {
          return re`
      text {
        fill: #dfe2e5;
        user-select: none;
      }

      g[tabindex] {
        cursor: pointer;
      }

      g[tabindex]:focus,
      g[tabindex]:active {
        stroke: white;
        outline: none;
      }

      .blue-key:focus,
      .red-key:focus {
        filter: url(#shadow);
      }

      .blue-key:active,
      .blue-key.pressed {
        fill: #4e50d7;
      }

      .red-key:active,
      .red-key.pressed {
        fill: #ab040b;
      }

      g[tabindex]:focus text {
        stroke: none;
      }

      g[tabindex]:active text,
      .blue-key.pressed text,
      .red-key.pressed text {
        fill: white;
        stroke: none;
      }
    `;
        }
        update(t) {
          t.has("columns") && this.dispatchEvent(new CustomEvent("pininfo-change")), super.update(t);
        }
        renderKey(t, s) {
          let i = this.keys[t * 4 + s] ?? "", o = G3(i) ? "blue-key" : "red-key", r = i.toUpperCase();
          return q`<g
      transform="translate(${V3[s]} ${F3[t]})"
      tabindex="0"
      class=${o}
      data-key-name=${r}
      @blur=${(l) => {
            this.up(i, l.currentTarget);
          }}
      @mousedown=${() => this.down(i)}
      @mouseup=${() => this.up(i)}
      @touchstart=${() => this.down(i)}
      @touchend=${() => this.up(i)}
      @keydown=${(l) => Ee.includes(l.key) && this.down(i, l.currentTarget)}
      @keyup=${(l) => Ee.includes(l.key) && this.up(i, l.currentTarget)}
    >
      <rect width="11.2" height="11" rx="1.4" ry="1.4" stroke="#b1b5b9" stroke-width=".75" />
      <text x="5.6" y="8.1">${i}</text>
    </g>`;
        }
        render() {
          let { connector: t } = this, s = this.columns === "4", i = 15, o = 2.54, r = s ? 70.336 : 70.336 - i, l = s ? o * 8 : o * 7, a = 76 + (t ? 15 : 0);
          return O`
      <svg
        width="${r}mm"
        height="${a}mm"
        version="1.1"
        viewBox="0 0 ${r} ${a}"
        font-family="sans-serif"
        font-size="8.2px"
        text-anchor="middle"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        @keydown=${(h) => this.keyStrokeDown(h.key)}
        @keyup=${(h) => this.keyStrokeUp(h.key)}
      >
        <defs>
          <pattern id="wires" width="2.54" height="8" patternUnits="userSpaceOnUse">
            <rect width="2.54" height="8" fill="#eee" />
            <rect x="0.77" width="1" height="6" fill="#d9d5bc" />
            <circle cx="1.27" cy="6" r="0.75" fill="#d9d5bc" />
            <rect x="0.52" y="6" width="1.5" height="2" fill="#d9d5bc" />
          </pattern>
          <pattern id="wires-marks" width="2.54" height="8" patternUnits="userSpaceOnUse">
            <rect x="0.52" y="6" width="1.5" height="2" fill="#746d41" />
          </pattern>
          ${n0}
          <filter id="shadow">
            <feDropShadow dx="0" dy="0" stdDeviation="0.5" flood-color="#ffff99" />
          </filter>
        </defs>

        <!-- Keypad outline -->
        <rect x="0" y="0" width="${r}" height="76" rx="5" ry="5" fill="#454449" />
        <rect
          x="2.78"
          y="3.25"
          width="${s ? 65 : 65 - i}"
          height="68.6"
          rx="3.5"
          ry="3.5"
          fill="none"
          stroke="#b1b5b9"
          stroke-width="1"
        />

        <!-- Connector -->
        ${t ? q`
            <g transform="translate(${(r - l) / 2}, 76)">
              <rect width="${l}" height="8" fill="url(#wires)" />
              <rect width="10.16" height="8" fill="url(#wires-marks)" />
              <rect y="8" width="${l}" height="7" fill="#333" />
              <rect transform="translate(0, 12)" width="${l}" height="2.54" fill="url(#pins-female)" />
            </g>
          ` : null}

        <!-- Blue keys -->
        <g fill="#4e90d7">
          <g>${this.renderKey(0, 0)}</g>
          <g>${this.renderKey(0, 1)}</g>
          <g>${this.renderKey(0, 2)}</g>
          <g>${this.renderKey(1, 0)}</g>
          <g>${this.renderKey(1, 1)}</g>
          <g>${this.renderKey(1, 2)}</g>
          <g>${this.renderKey(2, 0)}</g>
          <g>${this.renderKey(2, 1)}</g>
          <g>${this.renderKey(2, 2)}</g>
          <g>${this.renderKey(3, 1)}</g>
        </g>

        <!-- Red keys -->
        <g fill="#e94541">
          <g>${this.renderKey(3, 0)}</g>
          <g>${this.renderKey(3, 2)}</g>
          ${s && q`
              <g>${this.renderKey(0, 3)}</g>
              <g>${this.renderKey(1, 3)}</g>
              <g>${this.renderKey(2, 3)}</g>
              <g>${this.renderKey(3, 3)}</g>
          `}
        </g>
      </svg>
    `;
        }
        keyIndex(t) {
          let s = this.keys.indexOf(t);
          return { row: Math.floor(s / 4), column: s % 4 };
        }
        down(t, s) {
          this.pressedKeys.has(t) || (s && s.classList.add("pressed"), this.pressedKeys.add(t), this.dispatchEvent(new CustomEvent("button-press", { detail: { key: t, ...this.keyIndex(t) } })));
        }
        up(t, s) {
          this.pressedKeys.has(t) && (s && s.classList.remove("pressed"), this.pressedKeys.delete(t), this.dispatchEvent(new CustomEvent("button-release", { detail: { key: t, ...this.keyIndex(t) } })));
        }
        keyStrokeDown(t) {
          let s = t.toUpperCase(), i = this.shadowRoot?.querySelector(`[data-key-name="${s}"]`);
          i && this.down(s, i);
        }
        keyStrokeUp(t) {
          let s = t.toUpperCase(), i = this.shadowRoot?.querySelector(`[data-key-name="${s}"]`), o = this.shadowRoot?.querySelectorAll(".pressed");
          t === "Shift" && o?.forEach((r) => {
            let l = r.dataset.keyName;
            l && this.up(l, r);
          }), i && this.up(s, i);
        }
      };
      ms([N()], C0.prototype, "columns", void 0);
      ms([N()], C0.prototype, "connector", void 0);
      ms([N({ type: Array })], C0.prototype, "keys", void 0);
      C0 = ms([I("wokwi-membrane-keypad")], C0);
    });
    var H3, us, ga = F(() => {
      g();
      R();
      ee();
      we();
      H3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, us = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "CD", x: 76.734, y: 9.3744, signals: [] }, { name: "DO", x: 76.734, y: 18.8622, signals: [ce("MISO")] }, { name: "GND", x: 76.734, y: 28.4634, signals: [{ type: "power", signal: "GND" }] }, { name: "SCK", x: 76.734, y: 38.178, signals: [ce("SCK")] }, { name: "VCC", x: 76.734, y: 47.628, signals: [{ type: "power", signal: "VCC" }] }, { name: "DI", x: 76.734, y: 57.456, signals: [ce("MOSI")] }, { name: "CS", x: 76.734, y: 66.906, signals: [ce("SS")] }];
        }
        render() {
          return O`
      <svg
        width="21.6mm"
        height="20.4mm"
        version="1.1"
        viewBox="0 0 21.6 20.4"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- Board -->
        <rect width="21.6" height="20.4" fill="#a1111b" />

        <!-- Card and socket -->
        <rect
          x="1.32"
          y="4.59"
          width="3.13"
          height="8.06"
          fill="#262626"
          stroke="#d5b7b5"
          stroke-width=".232"
        />
        <rect x="4.08" y=".0367" width="10.7" height="17.8" rx=".772" ry=".772" fill="#262626" />
        <path
          d="m3.79 2.49-1.62 0.0292v1.38c0.474 0.0438 0.486 0.0027 0.489 0.197 0.0026 0.194-0.0698 0.237-1.2 0.257v0.939c0.388 0.0184 0.665-0.0702 0.679 0.211l0.176 3.66-0.413 0.434 0.0207 0.733 0.103 0.114 1.15 0.031 0.114-0.114-0.031-0.764-0.361-0.403 0.0413-3.62c0.0103-0.258 0.176-0.283 0.176-0.283h0.34c0.109 0 0.197 0.0689 0.197 0.154v5.29c0 0.0856-0.088 0.154-0.197 0.154h-1.99v6.96h5.2c-0.0402-1.41-0.191-5.31-0.0968-6 0.0155-0.114 0.263-0.0662 0.272-0.0303 0.0551 0.222 0.0216 2.55 0.234 5.65 0.431 0.234 0.17-0.655 0.423-0.635 0.242 0.0186-0.0802 0.81 0.394 0.635 0.384-4 0.0656-5.8 0.365-5.71 0.299 0.0904-0.204 5.36 0.0438 6.09h4.18s-0.17-4.16-0.285-5.96c-0.0099-0.155 0.473-0.156 0.467 0-0.0653 1.63 0.0803 5.67 0.0803 5.67 0.533 0.0657 0.168-0.755 0.46-0.745 0.279 0.0104-0.0511 0.854 0.387 0.745 0 0 0.218-4.08 0.226-5.69 7.07e-4 -0.146 0.375-0.139 0.372 0.0073-0.0227 1.42-0.131 5.97-0.131 5.97h1.01l-0.0656-14.3s-0.24-0.0383-0.352 0.0012c-3.96 1.4-7.81 1.06-10.7-0.0304-0.175-0.212-0.146-0.993-0.146-0.993z"
          fill="#dbded9"
        />
        <rect
          x="5.84"
          y="6.42"
          width="3.97"
          height="1.97"
          rx=".3"
          ry=".3"
          fill="#262626"
          stroke="#ebebeb"
          stroke-width=".08"
        />
        <rect
          x="10.4"
          y="6.42"
          width="3.97"
          height="1.97"
          rx=".3"
          ry=".3"
          fill="#262626"
          stroke="#ebebeb"
          stroke-width=".08"
        />
        <path
          d="m4.08 1.21s2.37 0.327 5.27 0.327c2.9 0 5.42-0.327 5.42-0.327v0.57s-0.949 0.331-5.42 0.327c-4.47-0.0037-5.27-0.327-5.27-0.327z"
          fill="#020202"
          stroke="#000"
          stroke-width=".027"
        />
        <g fill="#fcfff9">
          <rect x="1.19" y="10.9" width=".275" height="6.95" />
          <rect x="1.19" y="4.36" width=".275" height=".945" />
          <rect x="1.84" y="2.52" width=".33" height="1.38" />
        </g>

        <!-- Pins & labels -->
        <text font-family="sans-serif" fill="#ffffff" font-size="1.6px" stroke-width=".0327">
          <tspan x="16.61" y="2.90">CD</tspan>
          <tspan x="16.45" y="5.45">DO</tspan>
          <tspan x="15.39" y="7.98">GND</tspan>
          <tspan x="15.65" y="10.62">SCK</tspan>
          <tspan x="15.68" y="13.06">VCC</tspan>
          <tspan x="16.88" y="15.57">DI</tspan>
          <tspan x="16.67" y="18.24">CS</tspan>
        </text>
        <g fill="#fff" stroke="#d9cb97" stroke-width=".381">
          <ellipse cx="20.3" cy="2.48" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="4.99" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="7.53" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="10.1" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="12.6" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="15.2" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="17.7" rx=".814" ry=".814" />
        </g>
      </svg>
    `;
        }
      };
      us = H3([I("wokwi-microsd-card")], us);
    });
    var ya, n1, xa = F(() => {
      g();
      R();
      ee();
      we();
      ya = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, n1 = class extends T {
        constructor() {
          super(...arguments), this.led1 = false, this.pinInfo = [{ name: "INT", x: 7.28, y: 5.78, signals: [] }, { name: "AD0", x: 16.9, y: 5.78, signals: [] }, { name: "XCL", x: 26.4, y: 5.78, signals: [] }, { name: "XDA", x: 36, y: 5.78, signals: [] }, { name: "SDA", x: 45.6, y: 5.78, signals: [ve("SDA")] }, { name: "SCL", x: 55.2, y: 5.78, signals: [ve("SCL")] }, { name: "GND", x: 64.8, y: 5.78, signals: [ge()] }, { name: "VCC", x: 74.4, y: 5.78, signals: [xe()] }];
        }
        render() {
          let { led1: t } = this;
          return O`
      <svg
        width="21.6mm"
        height="16.2mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 81.6 61.2"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="2.1" width="14" patternUnits="userSpaceOnUse">
            <path
              d=" m2.09 1.32c0.124 0 0.243-0.049 0.331-0.137 0.086-0.086 0.137-0.206 0.137-0.33v-0.387c0-0.124-0.050-0.242-0.137-0.33-0.087-0.087-0.207-0.137-0.331-0.137h-1.62v1.32z"
              fill="#f5f9f0"
            />
          </pattern>
        </defs>

        <!-- Board -->
        <path
          d="m81.6 0h-81.6v61.2h81.6zm-10 44.9c3.8 0 6.88 3.08 6.88 6.88 0 3.8-3.08 6.89-6.88 6.89-3.8 0-6.89-3.09-6.89-6.89 0-3.8 3.09-6.88 6.89-6.88zm-61.6 0c3.8 0 6.89 3.08 6.89 6.88 0 3.8-3.09 6.89-6.89 6.89-3.8 0-6.88-3.09-6.88-6.89 0-3.8 3.08-6.88 6.88-6.88zm-2.74-41.9c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8-2.8-1.26-2.8-2.8 1.26-2.81 2.8-2.81zm19.2 0c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8c-1.55 0-2.8-1.26-2.8-2.8s1.26-2.81 2.8-2.81zm-9.58 0c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8c-1.55 0-2.8-1.26-2.8-2.8s1.26-2.81 2.8-2.81zm19.2 0c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8c-1.55 0-2.8-1.26-2.8-2.8s1.26-2.81 2.8-2.81zm9.58 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8c-1.55 0-2.81-1.26-2.81-2.8s1.26-2.81 2.81-2.81zm19.2 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8-2.81-1.26-2.81-2.8 1.26-2.81 2.81-2.81zm-9.58 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8c-1.55 0-2.81-1.26-2.81-2.8s1.26-2.81 2.81-2.81zm19.2 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8c-1.55 0-2.81-1.26-2.81-2.8s1.26-2.81 2.81-2.81z"
          fill="#16619d"
        />

        <!-- Right Chip -->
        <g fill="#fefdf4">
          <rect x="74.5" y="23.1" width="2.01" height="4.81" />
          <rect x="67.8" y="33" width="2.01" height="4.81" />
          <rect x="71.2" y="23.1" width="2.01" height="4.81" />
          <rect x="67.8" y="23.1" width="2.01" height="4.81" />
          <rect x="74.5" y="33" width="2.01" height="4.81" />
        </g>
        <g fill="#31322e">
          <rect x="74.5" y="25.5" width="2.01" height="2.4" />
          <rect x="67.8" y="33" width="2.01" height="2.4" />
          <rect x="71.2" y="25.5" width="2.01" height="2.4" />
          <rect x="67.8" y="25.5" width="2.01" height="2.4" />
          <rect x="74.5" y="33" width="2.01" height="2.4" />
        </g>

        <!-- Resistors -->
        <g fill="#e5e5e5">
          <rect x="12" y="21.3" width="3.83" height="9.3" />
          <rect x="17.7" y="21.3" width="3.83" height="9.3" />
          <rect x="56.5" y="21.3" width="3.83" height="9.3" />
          <rect x="51.2" y="21.3" width="3.83" height="9.3" />
          <rect x="17.7" y="35.6" width="3.83" height="9.3" />
          <rect x="23.3" y="21.3" width="3.83" height="9.3" />
          <rect x="62.2" y="21.3" width="3.83" height="9.3" />
          <rect x="51.2" y="35.8" width="3.83" height="9.3" />
          <rect x="56.9" y="35.8" width="3.83" height="9.3" />
        </g>
        <path d="m76 42.6v-3.13h-7.59v3.13z" fill="#fefdf4" />
        <rect x="23.1" y="35.6" width="3.83" height="9.3" fill="#e5e5e5" />

        <g fill="#26232b">
          <rect x="17.7" y="23.4" width="3.83" height="5.31" />
          <rect x="56.5" y="23.4" width="3.83" height="5.31" />
          <rect x="51.2" y="23.4" width="3.83" height="5.31" />
          <rect x="17.7" y="37.7" width="3.83" height="5.31" />
        </g>
        <g fill="#d8c18d">
          <rect x="23.3" y="23.4" width="3.83" height="5.31" />
          <rect x="62.2" y="23.4" width="3.83" height="5.31" />
          <rect x="51.2" y="37.8" width="3.83" height="5.31" />
          <rect x="56.9" y="37.8" width="3.83" height="5.31" />
          <path d="m74.3 42.6v-3.13h-4.33v3.13z" />
        </g>
        <g>
          <rect x="23.1" y="37.7" width="3.83" height="5.31" fill="#a06352" />
          <rect x="31.8" y="47.1" width="15.6" height="6.03" fill="#f3c338" />
          <rect x="67.3" y="27.9" width="9.76" height="5.28" fill="#010303" />
        </g>

        <!-- MPU6050 Chip -->
        <rect transform="translate(47,26)" width="5" height="14.5" fill="url(#pin-pattern)" />
        <rect
          transform="translate(32.3,40) rotate(180)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(46.5,40.7) rotate(90)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(32.3,26) rotate(270)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect x="31.8" y="25.4" width="15.6" height="15.6" />

        <!-- LED -->
        <rect x="12" y="23.4" width="3.83" height="5.31" fill="#f5ecde" />
        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${t && q`<circle cx="13.9" cy="25.5" r="3.5" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- PCB Pins-->
        <g fill="none" stroke="#d0ae88" stroke-width=".648px">
          <circle cx="64.8" cy="5.78" r="2.81" />
          <circle cx="55.2" cy="5.78" r="2.81" />
          <circle cx="45.6" cy="5.78" r="2.81" />
          <circle cx="36" cy="5.78" r="2.81" />
          <circle cx="26.4" cy="5.78" r="2.81" />
          <circle cx="16.9" cy="5.78" r="2.81" />
          <circle cx="7.28" cy="5.78" r="2.81" />
          <circle cx="74.4" cy="5.78" r="2.81" />
        </g>

        <!-- Text -->
        <text
          transform="rotate(90)"
          fill="#ffffff"
          font-family="sans-serif"
          font-size="3.6px"
          x="10.056"
        >
          <tspan x="10.056" y="-6">INT</tspan>
          <tspan x="10.056" y="-15.5">AD0</tspan>
          <tspan x="10.056" y="-25.157">XCL</tspan>
          <tspan x="10.056" y="-34.5">XDA</tspan>
          <tspan x="10.056" y="-44.38">SDA</tspan>
          <tspan x="9.911" y="-54">SCL</tspan>
          <tspan x="10.057" y="-63.54">GND</tspan>
          <tspan x="10.057" y="-73">VCC</tspan>
        </text>
      </svg>
    `;
        }
      };
      ya([N()], n1.prototype, "led1", void 0);
      n1 = ya([I("wokwi-mpu6050")], n1);
    });
    var tn, Lt, ba = F(() => {
      g();
      R();
      ee();
      we();
      tn = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, Lt = class extends T {
        constructor() {
          super(...arguments), this.ledRed = 0, this.ledGreen = 0, this.ledBlue = 0, this.ledBuiltIn = false, this.ledPower = false, this.pinInfo = [{ name: "D12", x: 20.1, y: 1, signals: [ce("MISO"), { type: "pwm" }], description: "GPIO04" }, { name: "D11", x: 29.8, y: 1, signals: [ce("MOSI"), { type: "pwm" }], description: "GPIO07" }, { name: "D10", x: 39.3, y: 1, signals: [{ type: "pwm" }], description: "GPIO05" }, { name: "D9", x: 48.9, y: 1, signals: [{ type: "pwm" }], description: "GPIO21" }, { name: "D8", x: 58.5, y: 1, signals: [{ type: "pwm" }], description: "GPIO20" }, { name: "D7", x: 68.1, y: 1, signals: [{ type: "pwm" }], description: "GPIO19" }, { name: "D6", x: 77.7, y: 1, signals: [{ type: "pwm" }], description: "GPIO18" }, { name: "D5", x: 87.3, y: 1, signals: [{ type: "pwm" }], description: "GPIO17" }, { name: "D4", x: 96.9, y: 1, signals: [{ type: "pwm" }], description: "GPIO16" }, { name: "D3", x: 106.5, y: 1, signals: [{ type: "pwm" }], description: "GPIO15" }, { name: "D2", x: 116.1, y: 1, signals: [{ type: "pwm" }], description: "GPIO25" }, { name: "GND.1", x: 125.2, y: 1, signals: [{ type: "power", signal: "GND" }] }, { name: "RESET", x: 135.3, y: 1, signals: [] }, { name: "RX", x: 153.9, y: 1, signals: [Te("RX")], description: "GPIO1" }, { name: "TX", x: 144.5, y: 1, signals: [Te("TX")], description: "GPIO0" }, { name: "D13", x: 20.1, y: 67.5, signals: [ce("SCK")], description: "GPIO6" }, { name: "3.3V", x: 29.7, y: 67.5, signals: [{ type: "power", signal: "VCC", voltage: 3.3 }] }, { name: "AREF", x: 39.3, y: 67.5, signals: [] }, { name: "A0", x: 48.8, y: 67.5, signals: [Y(0)], description: "GPIO26" }, { name: "A1", x: 58.5, y: 67.5, signals: [Y(1)], description: "GPIO27" }, { name: "A2", x: 68, y: 67.5, signals: [Y(2)], description: "GPIO28" }, { name: "A3", x: 77.6, y: 67.5, signals: [Y(3)], description: "GPIO29" }, { name: "A4", x: 87.3, y: 67.5, signals: [Y(4)], description: "GPIO12" }, { name: "A5", x: 96.9, y: 67.5, signals: [Y(5)], description: "GPIO13" }, { name: "A6", x: 106.5, y: 67.5, signals: [Y(6)] }, { name: "A7", x: 116.1, y: 67.5, signals: [Y(7)] }, { name: "5V", x: 125.5, y: 67.5, signals: [{ type: "power", signal: "VCC", voltage: 5 }] }, { name: "RESET.2", x: 134.9, y: 67.5, signals: [] }, { name: "GND.2", x: 145.3, y: 67.5, signals: [{ type: "power", signal: "GND" }] }, { name: "VIN", x: 154.1, y: 67.5, signals: [{ type: "power", signal: "VCC" }] }];
        }
        render() {
          let { ledPower: t, ledBuiltIn: s, ledRed: i, ledGreen: o, ledBlue: r } = this, l = Math.max(i, o, r), a = l ? 0.3 + l * 0.7 : 0;
          return O`
      <svg
        width="44.573mm"
        height="17.956mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 168 67.9"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pad-pattern" height="10" width="9.58" patternUnits="userSpaceOnUse">
            <path
              d="m5.88 0.00992v5.57c0 1.63-1.32 2.95-2.94 2.95h-0.0025c-1.63 0-2.94-1.32-2.94-2.95v-5.57h0.805c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14zm-2.95 7.65c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14z"
              fill="#ffdc8e"
              stroke-width="1.24"
            />
          </pattern>
          <pattern id="pin-pattern" height="10" width="1.3" patternUnits="userSpaceOnUse">
            <path
              d="m0.5 0c-0.205 0-0.37 0.165-0.37 0.37v1.08h0.739v-1.08c0-0.205-0.165-0.37-0.37-0.37z"
              fill="#eaecec"
            />
          </pattern>
        </defs>

        <!-- Board -->
        <path
          d="m156 0h12.2v67.9h-12.2c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.959-2.14-2.14-2.14-1.18 0-2.14 0.96-2.14 2.14h-5.29c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.29c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-12.2v-67.9h12.2v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.29v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.29v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14zm7.38 58.8c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm-153 0c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm67 1.42c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-9.58 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-47.9 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm76.6 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-67.1 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm19.2 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-9.58 0c1.18 0 2.14 0.96 2.14 2.14s-0.959 2.14-2.14 2.14c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14zm47.9 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm-28.8 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm86.3 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-38.3 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm19.2 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm9.58 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-19.2 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm38.3 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-144-58.3c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm153 0c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm-28.1 5.71c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-19.2 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-28.8 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm67.1 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm9.57 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.959 2.14-2.14 2.14zm-57.5 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-19.2 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm76.7 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-86.3 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.959 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14z"
          fill="#1a466b"
        />
        <path
          d="m148 67.9v-5.57c0-1.9-1.54-3.44-3.44-3.44h-2e-3c-1.9 0-3.44 1.54-3.44 3.44v5.57h-1.47v-9.55h9.88v9.55zm-0.756-6.78 7e-3 0.0161c-0.459-1.03-1.49-1.75-2.69-1.75h-2e-3c-0.661 0-1.27 0.218-1.76 0.587 0.492-0.368 1.1-0.587 1.76-0.587h2e-3c1.19 0 2.22 0.712 2.68 1.73zm-4.55-1.07c0.0186-0.0161 0.0372-0.031 0.0558-0.0459-0.0186 0.0149-0.0372 0.0298-0.0558 0.0459zm-0.0942 0.0794c0.0124-0.0112 0.026-0.0236 0.0397-0.0347l0.0136-0.0112c-0.0186 0.0149-0.036 0.031-0.0533 0.0459zm-0.343 0.36c0.0744-0.0918 0.154-0.18 0.239-0.263-0.0856 0.0831-0.165 0.171-0.239 0.263zm-0.0967 0.129c0.0236-0.0347 0.0496-0.0682 0.0756-0.1-0.026 0.0322-0.0521 0.0657-0.0756 0.1zm-0.0409 0.057c9e-3 -0.0124 0.0174-0.0248 0.026-0.036-9e-3 0.0112-0.0174 0.0236-0.026 0.036zm-0.18 0.301v-0.0012 0.0012l-7e-3 0.0124zm5.56 6.93v-5.57c0-0.423-0.0893-0.825-0.25-1.19 0.161 0.365 0.25 0.766 0.25 1.19zm-5.82-6.24c5e-3 -0.0223 0.01-0.0446 0.0161-0.067-6e-3 0.0223-0.0112 0.0446-0.0161 0.067zm-4e-3 0.0136v0.0037z"
          fill="#fff"
        />

        <!-- Flash memory chip -->
        <path
          d="m59.9 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m59.9 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#1d1d1b"
        />
        <path
          d="m63 14.4c0-0.394-0.32-0.714-0.715-0.714h-0.738c-0.394 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m63 14.4c0-0.394-0.32-0.714-0.715-0.714h-0.738c-0.394 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#1d1d1b"
        />
        <path
          d="m66 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.739c-0.394 0-0.714 0.32-0.714 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m66 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.739c-0.394 0-0.714 0.32-0.714 0.714v0.0012h2.17z"
          fill="#1d1d1b"
        />
        <path
          d="m68.9 14.4c0-0.394-0.321-0.714-0.715-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m68.9 14.4v-0.0012c0-0.394-0.321-0.714-0.715-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012z"
          fill="#1d1d1b"
        />
        <path
          d="m66.8 32.1c0 0.394 0.32 0.714 0.715 0.714h0.738c0.394 0 0.715-0.32 0.715-0.714z"
          fill="#eaecec"
        />
        <path
          d="m68.9 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.226-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <path
          d="m63.8 32.1c0 0.394 0.32 0.714 0.714 0.714h0.739c0.394 0 0.714-0.32 0.714-0.714z"
          fill="#eaecec"
        />
        <path
          d="m66 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.226-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <path
          d="m60.7 32.1c0 0.394 0.321 0.714 0.715 0.714h0.738c0.396 0 0.715-0.32 0.715-0.714z"
          fill="#eaecec"
        />
        <path
          d="m62.9 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.227-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <path
          d="m57.8 32.1c0 0.394 0.32 0.714 0.715 0.714h0.738c0.394 0 0.714-0.32 0.714-0.714z"
          fill="#eaecec"
        />
        <path
          d="m59.9 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.226-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <rect x="56.7" y="14.1" width="13.3" height="18.4" fill="#3b3838" />

        <!-- Mounting holes -->
        <g fill="none" stroke="#ffdc8e" stroke-width=".496px">
          <circle cx="10.4" cy="62.4" r="3.56" />
          <circle cx="163.5" cy="62.4" r="3.56" />
          <circle cx="10.2" cy="5.52" r="3.56" />
          <circle cx="163" cy="5.52" r="3.56" />
        </g>

        <!-- Pads -->
        <rect transform="translate(17, 0)" width="142" height="9.5" fill="url(#pad-pattern)" />
        <rect
          transform="translate(17, 68) scale(1,-1)"
          width="142"
          height="9.5"
          fill="url(#pad-pattern)"
        />

        <!-- RP2040 -->
        <rect
          transform="translate(79,37.8) scale(1,-1)"
          width="19.5"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect transform="translate(79,12.5)" width="19.5" height="2" fill="url(#pin-pattern)" />
        <rect
          transform="translate(102.3,15.5) rotate(90)"
          width="19.5"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(75.5,34.5) rotate(270)"
          width="19.5"
          height="2"
          fill="url(#pin-pattern)"
        />

        <!-- Accelerometer chip -->
        <rect transform="translate(90,42)" width="3.8" height="2" fill="url(#pin-pattern)" />
        <rect
          transform="translate(90,57.5) scale(1,-1)"
          width="3.8"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(100,47.5) rotate(90)"
          width="4.8"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(84,52.5) rotate(270)"
          width="4.8"
          height="2"
          fill="url(#pin-pattern)"
        />

        <!-- Crypto chip -->
        <rect transform="translate(104,40)" width="4.8" height="2" fill="url(#pin-pattern)" />
        <rect
          transform="translate(104,57) scale(1,-1)"
          width="4.8"
          height="2"
          fill="url(#pin-pattern)"
        />

        <rect x="85.3" y="43.7" width="13.4" height="12.4" fill="#3b3838" stroke-width="1.24" />

        <rect x="76.9" y="14.1" width="23.8" height="22.2" fill="#3b3838" />

        <!-- Microphone -->
        <g stroke-width="1.24">
          <path d="m52.7 25.8v-11.7h-16.1v11.7z" fill="#3b3838" />
          <circle cx="46.7" cy="19.9" r="2.77" fill="#3b3838" />
          <path
            d="m46.7 17.1c1.53 0 2.78 1.24 2.78 2.78 0 1.53-1.24 2.78-2.78 2.78-1.53 0-2.78-1.24-2.78-2.78 0-1.53 1.24-2.78 2.78-2.78zm0 3.72c-0.523 0-0.949-0.425-0.949-0.949s0.425-0.949 0.949-0.949 0.949 0.425 0.949 0.949-0.425 0.949-0.949 0.949z"
            fill="#ffdc8e"
          />
        </g>

        <path d="m111 55.5v-14h-9.03v14z" fill="#3b3838" />

        <!-- WiFi module -->
        <rect x="112" y="10.1" width="56" height="45.4" fill="#418e54" />
        <path
          d="m160 53.6h-3.05v-41.9h11.3v41.9h-2.36c0-0.764-0.308-1.38-0.687-1.38-0.378 0-0.686 0.619-0.686 1.38h-3.17c0-0.764-0.308-1.38-0.687-1.38s-0.687 0.619-0.687 1.38z"
          fill="#cecccb"
        />
        <rect x="115" y="11.7" width="41.9" height="41.9" fill="#e4e4e4" />
        <path d="m157 11.7h-41.9v41.9h41.9zm-0.868 0.868v40.2h-40.2v-40.2z" fill="#ffdc8e" />
        <path
          d="m165 11.2h-3.86v35.3c0 0.0868 0.0347 0.171 0.0967 0.233s0.146 0.098 0.234 0.098h3.19c0.0868 0 0.171-0.036 0.233-0.098s0.098-0.146 0.098-0.233v-35.3z"
          fill="#448f53"
        />

        <!-- USB connector -->
        <path
          d="m3.2 47.5-2.18 1.07c-0.138 0.0657-0.295 0.0756-0.439 0.026-0.145-0.0496-0.263-0.154-0.33-0.291-0.067-0.136-0.0769-0.295-0.0273-0.439s0.154-0.263 0.291-0.33l1.5-0.73h-0.203c-0.479 0-0.939-0.19-1.28-0.529-0.34-0.339-0.529-0.799-0.529-1.28v-21.8c0-0.48 0.19-0.939 0.529-1.28 0.339-0.339 0.799-0.529 1.28-0.529h0.203l-1.5-0.73c-0.138-0.067-0.242-0.185-0.291-0.33-0.0496-0.144-0.0397-0.301 0.0273-0.438v-0.0012c0.067-0.136 0.185-0.242 0.33-0.291 0.144-0.0496 0.301-0.0397 0.439 0.0273l2.18 1.06v-0.591h20.2v27.7h-20.2z"
          fill="#cecccb"
        />
        <path
          d="m23.4 41.7h-1.77c-0.0595 0-0.113 0.031-0.144 0.0806-0.316 0.516-2.04 3.34-2.04 3.34h-1.63v-1.71h-1.17v-2.58h1.17v-1.63h3.1c0.133 0 0.259-0.0521 0.352-0.145 0.093-0.0942 0.145-0.221 0.145-0.352v-1.55h-1.29v-6.34h1.29v-1.55c0-0.131-0.0521-0.258-0.145-0.351-0.093-0.0942-0.219-0.146-0.352-0.146h-3.1v-1.63h-1.17v-2.58h1.17v-1.71h1.63s1.73 2.83 2.04 3.34c0.031 0.0508 0.0843 0.0806 0.144 0.0806h1.77z"
          fill="#989898"
        />

        <!-- Reset button -->
        <g stroke-width="1.24">
          <rect x="42.9" y="32.7" width="11.1" height="9.96" fill="#cecccb" />
          <circle cx="48.5" cy="37.7" r="3.48" fill="#ffdc8e" />
          <g fill="#cecccb">
            <path d="m46 44.9h-1.34v1.64c0 0.734 0.595 1.33 1.33 1.33h0.0099z" />
            <path d="m46 30.7h-1.34v-1.64c0-0.734 0.595-1.33 1.33-1.33h0.0099z" />
            <rect x="46.2" y="45.2" width="5.23" height="2.59" />
            <rect x="46.2" y="27.7" width="5.23" height="2.59" />
            <path
              d="m49.7 30.6c0.062 0 0.122 0.0248 0.166 0.0682 0.0434 0.0446 0.0682 0.104 0.0682 0.167 0 0.134 0.0533 0.263 0.149 0.358 0.0955 0.0942 0.224 0.148 0.358 0.148h0.0236c0.141 0 0.277-0.0558 0.376-0.155s0.155-0.234 0.155-0.374v-0.564h2.16v3.09h-1.69v0.744h-2.16v-0.392h-1.87v0.392h-2.16v-0.744h-1.69v-3.09h2.16v0.564c0 0.14 0.0558 0.275 0.155 0.374s0.234 0.155 0.376 0.155h0.0236c0.135 0 0.263-0.0533 0.358-0.148 0.0955-0.0955 0.149-0.224 0.149-0.358 0-0.0632 0.0248-0.123 0.0682-0.167 0.0446-0.0434 0.104-0.0682 0.167-0.0682z"
            />
            <path
              d="m47.1 44.9c-0.0632 0-0.123-0.0248-0.167-0.0694-0.0434-0.0434-0.0682-0.103-0.0682-0.166 0-0.134-0.0533-0.263-0.149-0.358s-0.223-0.149-0.358-0.149h-0.0236c-0.141 0-0.277 0.0558-0.376 0.156-0.0992 0.0992-0.155 0.234-0.155 0.374v0.564h-2.16v-3.09h1.69v-0.745h2.16v0.393h1.87v-0.393h2.16v0.745h1.69v3.09h-2.16v-0.564c0-0.14-0.0558-0.275-0.155-0.374-0.0992-0.1-0.234-0.156-0.376-0.156h-0.0236c-0.134 0-0.263 0.0533-0.358 0.149s-0.149 0.224-0.149 0.358c0 0.0632-0.0248 0.123-0.0682 0.166-0.0446 0.0446-0.104 0.0694-0.166 0.0694z"
            />
          </g>
        </g>

        <!-- Arduino Logo -->
        <path
          d="m135 33.7c-0.911 0.472-2.46 1.57-3.14 2.23-0.718 0.699-1.3 1.49-1.5 2.49-0.219 1.13-0.187 2.26 0.207 3.35 0.642 1.77 2.29 3.03 4.09 3.09 1.95 0.0707 3.7-0.982 4.44-2.8 0.851-2.08 0.553-4.05-0.885-5.8-0.885-1.08-2.05-1.84-3.2-2.57m-0.0223-3.06c1.35-0.861 2.68-1.72 3.58-3.06 1.05-1.54 1.24-3.22 0.656-4.98-0.624-1.86-2.27-3.09-4.2-3.15-1.9-0.0583-3.48 1.03-4.28 2.68-0.391 0.808-0.495 1.67-0.505 2.55-0.0149 1.26 0.384 2.36 1.23 3.29 0.998 1.11 2.26 1.87 3.52 2.67m2.43 1.5c0.605 0.49 1.2 0.934 1.76 1.43 1.45 1.29 2.44 2.85 2.78 4.77 0.541 3.09-0.298 5.73-2.83 7.66-3.65 2.79-8.84 1.41-10.8-2.83-1.25-2.77-1.04-6.6 1.76-9.15 0.627-0.572 1.33-1.06 2-1.59 0.114-0.0905 0.239-0.167 0.403-0.28-0.186-0.13-0.336-0.238-0.49-0.341-1.01-0.686-1.96-1.44-2.73-2.41-1.21-1.51-1.72-3.24-1.66-5.17 0.0533-1.62 0.494-3.12 1.48-4.41 1.65-2.17 3.84-3.24 6.57-2.9 2.85 0.345 4.86 1.96 5.85 4.63 1.19 3.17 0.508 6.06-1.76 8.56-0.593 0.653-1.34 1.17-2.01 1.75-0.112 0.0955-0.238 0.174-0.379 0.275"
          fill-rule="nonzero"
        />
        <path d="m137 22.3v4.51h-1.44v-4.51z" />
        <path
          d="m137 37.4v1.34h1.34v1.62h-1.34v1.36h-1.62v-1.34h-1.35v-1.64h1.34v-1.35z"
          fill-rule="nonzero"
        />

        <!-- LEDs -->
        <g stroke-width="1.24">
          <rect x="8.47" y="12.6" width="11.9" height="4.06" fill="#a19e9e" />
          <rect x="8.47" y="50.9" width="11.9" height="4.06" fill="#a19e9e" />

          <!-- LED BUILTIN -->
          <rect x="11.9" y="12.6" width="4.94" height="4.06" fill="#f1d99f" />

          <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
            <feGaussianBlur stdDeviation="2" />
          </filter>

          ${s && q`<circle cx="14.5" cy="14.5" r="3" fill="red" filter="url(#ledFilter)" />`}

          <!-- LED POWER -->
          <rect x="11.9" y="50.9" width="4.94" height="4.06" fill="#f1d99f" />
          ${t && q`<circle cx="14.5" cy="53" r="3" fill="#80ff80" filter="url(#ledFilter)" />`}

          <!-- LED RGB -->
          <g fill="#ffdc8e">
            <rect x="33.4" y="23.6" width="1.25" height="1.25" />
            <rect x="30.2" y="23.6" width="1.25" height="1.25" />
            <rect x="33.4" y="26.8" width="1.25" height="1.25" />
            <rect x="30.2" y="26.8" width="1.25" height="1.25" />
          </g>
          <rect x="30.8" y="24.1" width="3.4" height="3.4" fill="#cecccb" />

          <circle
            cx="32.4"
            cy="25.4"
            r="3"
            fill="rgb(${i * 255}, ${o * 255}, ${r * 255})"
            filter="url(#ledFilter)"
            opacity="${a}"
          />

          <path
            d="m122 0.00992v5.57c0 1.9 1.54 3.44 3.44 3.44h1e-3c1.9 0 3.44-1.54 3.44-3.44v-5.57h1.47v9.55h-9.88v-9.55zm0.756 6.78-7e-3 -0.0161c0.459 1.03 1.49 1.75 2.69 1.75h1e-3c0.661 0 1.27-0.218 1.76-0.587-0.491 0.368-1.1 0.587-1.76 0.587h-1e-3c-1.2 0-2.22-0.712-2.69-1.73zm4.55 1.07c-0.0186 0.0161-0.0384 0.031-0.057 0.0459 0.0186-0.0149 0.0384-0.0298 0.057-0.0459zm0.0942-0.0794c-0.0136 0.0112-0.0273 0.0236-0.0397 0.0347l-0.0136 0.0112c0.0174-0.0149 0.036-0.031 0.0533-0.0459zm0.342-0.36c-0.0744 0.0918-0.154 0.18-0.239 0.263 0.0856-0.0831 0.165-0.171 0.239-0.263zm0.098-0.129c-0.0248 0.0347-0.0496 0.0682-0.0756 0.1 0.026-0.0322 0.0508-0.0657 0.0756-0.1zm0.0397-0.057c-9e-3 0.0124-0.0161 0.0248-0.0248 0.036 9e-3 -0.0112 0.0161-0.0236 0.0248-0.036zm0.181-0.301-1e-3 0.00124 1e-3 -0.00124 6e-3 -0.0124zm-5.56-6.93v5.57c0 0.424 0.0893 0.826 0.25 1.19-0.161-0.365-0.25-0.766-0.25-1.19zm5.82 6.24c-5e-3 0.0223-0.01 0.0446-0.0161 0.067 6e-3 -0.0223 0.0112-0.0446 0.0161-0.067zm4e-3 -0.0136 1e-3 -0.00372z"
            fill="#fff"
          />
        </g>
      </svg>
    `;
        }
      };
      tn([N()], Lt.prototype, "ledRed", void 0);
      tn([N()], Lt.prototype, "ledGreen", void 0);
      tn([N()], Lt.prototype, "ledBlue", void 0);
      tn([N()], Lt.prototype, "ledBuiltIn", void 0);
      tn([N()], Lt.prototype, "ledPower", void 0);
      Lt = tn([I("wokwi-nano-rp2040-connect")], Lt);
    });
    var fs, S0, va = F(() => {
      g();
      R();
      ee();
      we();
      fs = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, S0 = class extends T {
        constructor() {
          super(...arguments), this.r = 0, this.g = 0, this.b = 0, this.pinInfo = [{ name: "VDD", y: 3.5, x: 1, number: 1, signals: [xe()] }, { name: "DOUT", y: 14, x: 1, number: 2, signals: [] }, { name: "VSS", y: 14, x: 21, number: 3, signals: [{ type: "power", signal: "GND" }] }, { name: "DIN", y: 3.5, x: 21, number: 4, signals: [ge()] }];
        }
        render() {
          let { r: t, g: s, b: i } = this, o = (b) => b > 1e-3 ? 0.7 + b * 0.3 : 0, r = Math.max(t, s, i), l = Math.min(t, s, i), a = r - l, h = Math.max(1, 2 - a * 20), d = 0.1 + Math.max(r * 2 - a * 5, 0), u = (b) => b > 5e-3 ? 0.1 + b * 0.9 : 0, c = (b) => b > 5e-3 ? d + b * (1 - d) : 0, m = (b) => r ? Math.floor(Math.min(u(b / r) * h, 1) * 255) : 255, p = `rgb(${m(t)}, ${m(s)}, ${m(i)})`, f = 242 - (r > 0.1 && a < 0.2 ? Math.floor(r * 50 * (1 - a / 0.2)) : 0), y = `rgb(${f}, ${f}, ${f})`;
          return O`
      <svg
        width="5.6631mm"
        height="5mm"
        version="1.1"
        viewBox="0 0 5.6631 5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="light1" x="-0.8" y="-0.8" height="2.8" width="2.8">
          <feGaussianBlur stdDeviation="${Math.max(0.1, r)}" />
        </filter>
        <filter id="light2" x="-0.8" y="-0.8" height="2.2" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>
        <rect x=".33308" y="0" width="5" height="5" fill="${y}" />
        <rect x="0" y=".5" width=".35" height=".9" fill="#c3c2c3" />
        <rect x="0" y="3.1" width=".35" height=".9" fill="#c3c2c3" />
        <rect x="5.3" y="3.1" width=".35" height=".9" fill="#c3c2c3" />
        <rect x="5.3" y=".5" width=".35" height=".9" fill="#c3c2c3" />
        <circle cx="2.8331" cy="2.5" r="2.1" fill="#ddd" />
        <circle cx="2.8331" cy="2.5" r="1.7325" fill="#e6e6e6" />
        <g fill="#bfbfbf">
          <path
            d="m4.3488 3.3308s-0.0889-0.087-0.0889-0.1341c0-0.047-6e-3 -1.1533-6e-3 -1.1533s-0.0591-0.1772-0.2008-0.1772c-0.14174 0-0.81501 0.012-0.81501 0.012s-0.24805 0.024-0.23624 0.3071c0.0118 0.2835 0.032 2.0345 0.032 2.0345 0.54707-0.046 1.0487-0.3494 1.3146-0.8888z"
          />
          <path
            d="m4.34 1.6405h-1.0805s-0.24325 0.019-0.26204-0.2423l6e-3 -0.6241c0.57782 0.075 1.0332 0.3696 1.3366 0.8706z"
          />
          <path
            d="m2.7778 2.6103-0.17127 0.124-0.8091-0.012c-0.17122-0.019-0.17062-0.2078-0.17062-0.2078-1e-3 -0.3746 1e-3 -0.2831-9e-3 -0.8122l-0.31248-0.018s0.43453-0.9216 1.4786-0.9174c-1.1e-4 0.6144-4e-3 1.2289-6e-3 1.8434z"
          />
          <path
            d="m2.7808 3.0828-0.0915-0.095h-0.96857l-0.0915 0.1447-3e-3 0.1127c0 0.065-0.12108 0.08-0.12108 0.08h-0.20909c0.55906 0.9376 1.4867 0.9155 1.4867 0.9155 1e-3 -0.3845-2e-3 -0.7692-2e-3 -1.1537z"
          />
        </g>
        <path
          d="m4.053 1.8619c-0.14174 0-0.81494 0.013-0.81494 0.013s-0.24797 0.024-0.23616 0.3084c3e-3 0.077 5e-3 0.3235 9e-3 0.5514h1.247c-2e-3 -0.33-4e-3 -0.6942-4e-3 -0.6942s-0.0593-0.1781-0.20102-0.1781z"
          fill="#666"
        />
        <ellipse
          cx="2.5"
          cy="2.3"
          rx="0.3"
          ry="0.3"
          fill="red"
          opacity=${o(t)}
          filter="url(#light1)"
        ></ellipse>
        <ellipse
          cx="3.5"
          cy="3.2"
          rx="0.3"
          ry="0.3"
          fill="green"
          opacity=${o(s)}
          filter="url(#light1)"
        ></ellipse>
        <ellipse
          cx="3.3"
          cy="1.45"
          rx="0.3"
          ry="0.3"
          fill="blue"
          opacity=${o(i)}
          filter="url(#light1)"
        ></ellipse>
        <ellipse
          cx="3"
          cy="2.5"
          rx="2.2"
          ry="2.2"
          opacity="${c(r)}"
          fill="${p}"
          filter="url(#light2)"
        ></ellipse>
      </svg>
    `;
        }
      };
      fs([N()], S0.prototype, "r", void 0);
      fs([N()], S0.prototype, "g", void 0);
      fs([N()], S0.prototype, "b", void 0);
      S0 = fs([I("wokwi-neopixel")], S0);
    });
    var E0, gs, ys, St, wa = F(() => {
      g();
      R();
      ee();
      we();
      _t();
      E0 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, gs = 5.66, ys = 5, St = class extends T {
        constructor() {
          super(...arguments), this.rows = 8, this.cols = 8, this.rowSpacing = 1, this.colSpacing = 1, this.blurLight = false, this.animation = false, this.pixelElements = null, this.animationFrame = null, this.animateStep = () => {
            let t = (/* @__PURE__ */ new Date()).getTime(), { rows: s, cols: i } = this, o = (r) => r % 2e3 > 1e3 ? 1 - r % 1e3 / 1e3 : r % 1e3 / 1e3;
            for (let r = 0; r < s; r++) for (let l = 0; l < i; l++) {
              let a = Math.sqrt((r - s / 2 + 0.5) ** 2 + (l - i / 2 + 0.5) ** 2);
              this.setPixel(r, l, { r: o(a * 100 + t), g: o(a * 100 + t + 200), b: o(a * 100 + t + 400) });
            }
            this.animationFrame = requestAnimationFrame(this.animateStep);
          };
        }
        get pinInfo() {
          let { cols: t, rows: s, rowSpacing: i, colSpacing: o } = this, l = 2.54 * 3.78, a = t * (o + gs) / 2 * 3.78, h = s * (i + ys) * 3.78;
          return [{ name: "GND", x: a - 1.5 * l, y: h, signals: [ge()] }, { name: "VCC", x: a - 0.5 * l, y: h, signals: [xe()] }, { name: "DIN", x: a + 0.5 * l, y: h, signals: [] }, { name: "DOUT", x: a + 1.5 * l, y: h, signals: [] }];
        }
        static get styles() {
          return re`
      :host {
        display: flex;
      }
    `;
        }
        getPixelElements() {
          return this.shadowRoot ? (this.pixelElements || (this.pixelElements = Array.from(this.shadowRoot.querySelectorAll("g.pixel")).map((t) => Array.from(t.querySelectorAll("ellipse")))), this.pixelElements) : null;
        }
        reset() {
          let t = this.getPixelElements();
          if (t) for (let [s, i, o, r] of t) s.style.opacity = "0", i.style.opacity = "0", o.style.opacity = "0", r.style.opacity = "0";
        }
        setPixel(t, s, i) {
          let o = this.getPixelElements();
          if (t < 0 || s < 0 || t >= this.rows || s >= this.cols || !o) return null;
          let { r, g: l, b: a } = i, h = (w) => w > 1e-3 ? 0.7 + w * 0.3 : 0, d = Math.max(r, l, a), u = Math.min(r, l, a), c = d - u, m = Math.max(1, 2 - c * 20), p = 0.1 + Math.max(d * 2 - c * 5, 0), f = (w) => w > 5e-3 ? 0.1 + w * 0.9 : 0, y = (w) => w > 5e-3 ? p + w * (1 - p) : 0, b = (w) => d ? Math.floor(Math.min(f(w / d) * m, 1) * 255) : 255, x = `rgb(${b(r)}, ${b(l)}, ${b(a)})`, v = o[t * this.cols + s], [E, $, S, A] = v;
          E.style.opacity = h(r).toFixed(2), $.style.opacity = h(l).toFixed(2), S.style.opacity = h(a).toFixed(2), A.style.opacity = y(d).toFixed(2), A.style.fill = x;
        }
        update(t) {
          (t.has("rows") || t.has("cols") || t.has("rowSpacing") || t.has("colSpacing")) && this.dispatchEvent(new CustomEvent("pininfo-change")), super.update(t);
        }
        updated() {
          this.animation && !this.animationFrame ? this.animationFrame = requestAnimationFrame(this.animateStep) : !this.animation && this.animationFrame && (cancelAnimationFrame(this.animationFrame), this.animationFrame = null);
        }
        renderPixels() {
          let t = [], { cols: s, rows: i, colSpacing: o, rowSpacing: r } = this, l = gs + o, a = ys + r;
          for (let h = 0; h < i; h++) for (let d = 0; d < s; d++) t.push(q`
        <g transform="translate(${l * d}, ${a * h})" class="pixel">
          <ellipse cx="2.5" cy="2.3" rx="0.3" ry="0.3" fill="red" opacity="0" />
          <ellipse cx="3.5" cy="3.2" rx="0.3" ry="0.3" fill="green" opacity="0" />
          <ellipse cx="3.3" cy="1.45" rx="0.3" ry="0.3" fill="blue" opacity="0" />
          <ellipse cx="3" cy="2.5" rx="2.2" ry="2.2" opacity="0" />
        </g>`);
          return this.pixelElements = null, t;
        }
        render() {
          let { cols: t, rows: s, rowSpacing: i, colSpacing: o, blurLight: r } = this, l = gs + o, a = ys + i, h = gs * t + o * (t - 1), d = ys * s + i * (s - 1);
          return O`
      <svg
        width="${h}mm"
        height="${d}mm"
        version="1.1"
        viewBox="0 0 ${h} ${d}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="blurLight" x="-0.8" y="-0.8" height="2.8" width="2.8">
          <feGaussianBlur stdDeviation="0.3" />
        </filter>

        <pattern id="pixel" width="${l}" height="${a}" patternUnits="userSpaceOnUse">
          <rect x=".33308" y="0" width="5" height="5" fill="#fff" />
          <rect x=".016709" y=".4279" width=".35114" height=".9" fill="#eaeaea" />
          <rect x="0" y="3.6518" width=".35114" height=".9" fill="#eaeaea" />
          <rect x="5.312" y="3.6351" width=".35114" height=".9" fill="#eaeaea" />
          <rect x="5.312" y=".3945" width=".35114" height=".9" fill="#eaeaea" />
          <circle cx="2.8331" cy="2.5" r="2.1" fill="#ddd" />
          <circle cx="2.8331" cy="2.5" r="1.7325" fill="#e6e6e6" />
          <g fill="#bfbfbf">
            <path
              d="m4.3488 3.3308s-0.0889-0.087-0.0889-0.1341c0-0.047-6e-3 -1.1533-6e-3 -1.1533s-0.0591-0.1772-0.2008-0.1772c-0.14174 0-0.81501 0.012-0.81501 0.012s-0.24805 0.024-0.23624 0.3071c0.0118 0.2835 0.032 2.0345 0.032 2.0345 0.54707-0.046 1.0487-0.3494 1.3146-0.8888z"
            />
            <path
              d="m4.34 1.6405h-1.0805s-0.24325 0.019-0.26204-0.2423l6e-3 -0.6241c0.57782 0.075 1.0332 0.3696 1.3366 0.8706z"
            />
            <path
              d="m2.7778 2.6103-0.17127 0.124-0.8091-0.012c-0.17122-0.019-0.17062-0.2078-0.17062-0.2078-1e-3 -0.3746 1e-3 -0.2831-9e-3 -0.8122l-0.31248-0.018s0.43453-0.9216 1.4786-0.9174c-1.1e-4 0.6144-4e-3 1.2289-6e-3 1.8434z"
            />
            <path
              d="m2.7808 3.0828-0.0915-0.095h-0.96857l-0.0915 0.1447-3e-3 0.1127c0 0.065-0.12108 0.08-0.12108 0.08h-0.20909c0.55906 0.9376 1.4867 0.9155 1.4867 0.9155 1e-3 -0.3845-2e-3 -0.7692-2e-3 -1.1537z"
            />
          </g>
          <path
            d="m4.053 1.8619c-0.14174 0-0.81494 0.013-0.81494 0.013s-0.24797 0.024-0.23616 0.3084c3e-3 0.077 5e-3 0.3235 9e-3 0.5514h1.247c-2e-3 -0.33-4e-3 -0.6942-4e-3 -0.6942s-0.0593-0.1781-0.20102-0.1781z"
            fill="#666"
          />
        </pattern>
        <rect width="${h}" height="${d}" fill="url(#pixel)"></rect>
        <g style="${r ? "filter: url(#blurLight)" : ""}">${this.renderPixels()}</g>
      </svg>
    `;
        }
      };
      E0([N()], St.prototype, "rows", void 0);
      E0([N()], St.prototype, "cols", void 0);
      E0([N({ attribute: "rowspacing" })], St.prototype, "rowSpacing", void 0);
      E0([N({ attribute: "colspacing" })], St.prototype, "colSpacing", void 0);
      E0([N()], St.prototype, "blurLight", void 0);
      E0([N()], St.prototype, "animation", void 0);
      St = E0([I("wokwi-neopixel-matrix")], St);
    });
    var q3, xs, ka = F(() => {
      g();
      R();
      ee();
      we();
      q3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, xs = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "GND", y: 26.2, x: 135, number: 1, signals: [ge()] }, { name: "VCC", y: 35.8, x: 135, number: 2, signals: [xe()] }, { name: "OUT", y: 45.5, x: 135, number: 3, signals: [Y(0)] }];
        }
        render() {
          return O`
      <svg
        width="35.826mm"
        height="19mm"
        version="1.1"
        viewBox="0 0 135.4 71.782"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="a">
            <path
              d="m15.336 49.725c-0.945 0.682-2.127 1.088-3.411 1.088-3.104 0-5.612-2.374-5.612-5.281s2.508-5.281 5.612-5.281c1.038 0 2.009 0.266 2.842 0.728 2.108 0.79 3.314 1.004 5.699 0.917 0 0-2.134 1.335-1.968 2.97 0.149 1.458 3.053 2.494 3.053 2.494-2.438 0.388-4.177 1.403-6.215 2.365z"
            />
          </clipPath>
        </defs>
        <path
          d="m115.3 0h-90.421v71.782h90.421zm-66.145 56.313c3.27 0 5.925 2.608 5.925 5.878s-2.655 5.924-5.925 5.924-5.925-2.654-5.925-5.924 2.655-5.878 5.925-5.878zm16.013-7.96c3.27 0 5.925 2.654 5.925 5.924s-2.655 5.925-5.925 5.925-5.924-2.655-5.924-5.925 2.654-5.924 5.924-5.924zm-33.698 1.324c2.29 0 4.149 1.859 4.149 4.148 0 2.29-1.859 4.149-4.149 4.149-2.289 0-4.148-1.859-4.148-4.149 0-2.289 1.859-4.148 4.148-4.148zm59.914 0.635c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-11.4-8.143c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-14.816-1.811c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm0-15.974c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm14.816-3.203c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-14.816-9.601c3.27 0 5.925 2.654 5.925 5.924s-2.655 5.925-5.925 5.925-5.924-2.655-5.924-5.925 2.654-5.924 5.924-5.924zm-33.698 2.228c2.29 0 4.149 1.859 4.149 4.148 0 2.29-1.859 4.149-4.149 4.149-2.289 0-4.148-1.859-4.148-4.149 0-2.289 1.859-4.148 4.148-4.148zm59.914 0.288c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-48.154-5.701c0-1.635 2.963-4.729 5.925-4.729s5.925 3.094 5.925 4.729c0 3.27-2.655 7.121-5.925 7.121s-5.925-3.851-5.925-7.121z"
          fill="#0f3661"
        />
        <path
          d="m104.45 21.602v28.578h8.389v-28.578z"
          fill="none"
          stroke="#fff"
          stroke-width=".9px"
        />
        <g fill="#29261c">
          <path d="m105.37 42.328v6.554h6.554v-6.554z" />
          <path d="m105.37 32.604v6.554h6.554v-6.554z" />
          <path d="m105.37 22.865v6.554h6.554v-6.554z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m108.85 44.165c-0.382 0-0.749 0.151-1.019 0.422-0.27 0.27-0.422 0.636-0.422 1.018v1e-3c0 0.382 0.152 0.748 0.422 1.018s0.637 0.422 1.019 0.422h26.131c0.234 0 0.424-0.189 0.424-0.423v-2.035c0-0.234-0.19-0.423-0.424-0.423h-26.131z"
          />
          <path
            d="m108.85 34.441c-0.382 0-0.749 0.151-1.019 0.422-0.27 0.27-0.422 0.636-0.422 1.018v1e-3c0 0.382 0.152 0.748 0.422 1.018s0.637 0.422 1.019 0.422h26.131c0.234 0 0.424-0.189 0.424-0.423v-2.035c0-0.234-0.19-0.423-0.424-0.423h-26.131z"
          />
          <path
            d="m108.85 24.701c-0.382 0-0.749 0.152-1.019 0.422-0.27 0.271-0.422 0.637-0.422 1.019s0.152 0.749 0.422 1.019 0.637 0.422 1.019 0.422h26.131c0.234 0 0.424-0.19 0.424-0.423v-2.035c0-0.234-0.19-0.424-0.424-0.424h-26.131z"
          />
        </g>
        <path d="m96.494 43.126v-14.495h-4.787v14.495z" fill="#bbb9b9" />
        <path d="m96.661 39.537v-7.317h-5.121v7.317z" fill="#29261c" />
        <g fill="none" stroke="#bbb9b9" stroke-linejoin="miter">
          <circle cx="31.465" cy="17.956" r="4.149" stroke-width="2.5px" />
          <circle cx="31.465" cy="53.825" r="4.149" stroke-width="2.5px" />
          <circle cx="65.163" cy="54.277" r="5.925" stroke-width=".95px" />
          <circle cx="65.163" cy="17.504" r="5.925" stroke-width=".95px" />
          <circle cx="65.163" cy="28.082" r="3.698" stroke-width="2.23px" />
          <circle cx="65.163" cy="44.056" r="3.698" stroke-width="2.23px" />
          <circle cx="49.15" cy="62.191" r="5.925" stroke-width=".75px" />
          <circle cx="49.15" cy="9.591" r="5.925" stroke-width=".75px" />
        </g>
        <ellipse cx="48.82" cy="25.397" rx="6.375" ry="4.839" fill="#bababa" />
        <ellipse cx="48.82" cy="46.384" rx="6.375" ry="4.839" fill="#bbb9b9" />
        <circle cx="48.82" cy="25.397" r="2.612" fill="#eceee9" />
        <circle cx="48.82" cy="46.384" r="2.612" fill="#eceee9" />
        <path
          d="m48.82 25.397c-8.828 4.288-19.813 9.008-38 11.393"
          fill="none"
          stroke="#d6d8d4"
          stroke-linejoin="miter"
          stroke-width=".95px"
        />
        <path
          d="m48.82 45.922c-9.482-5.223-20.452-6.013-38-4.789"
          fill="none"
          stroke="#d8d8d3"
          stroke-linejoin="miter"
          stroke-width=".95px"
        />
        <path
          d="m9.023 43.72c-0.945 0.682-2.127 1.088-3.411 1.088-3.104 0-5.612-2.374-5.612-5.281s2.508-5.281 5.612-5.281c1.038 0 2.009 0.266 2.842 0.728 2.108 0.79 3.314 1.004 5.699 0.917 0 0-2.134 1.335-1.968 2.97 0.149 1.458 3.053 2.494 3.053 2.494-2.438 0.388-4.177 1.403-6.215 2.365z"
          fill="#151312"
        />
        <g transform="translate(-6.313,-6.005)" clip-path="url(#a)">
          <path
            d="m16.648 41.782c-0.617 0-1.284-0.077-1.895 0-2.276 0.284-4.755 1.806-6.429 3.282-0.732 0.645-1.351 1.332-1.854 2.171-0.172 0.287-0.363 0.562-0.527 0.852-8e-3 0.012-0.215 0.396-0.248 0.362-0.152-0.151-0.044-0.995-0.044-1.151 0-1.394 0.015-2.694 0.341-4.059 0.435-1.827 0.867-4.205 2.407-5.497 0.593-0.497 1.419-0.714 2.138-0.941 0.989-0.311 2.096-0.55 3.145-0.406 1.754 0.241 3.113 2.109 3.428 3.768 0.08 0.421-0.08 0.892-0.08 1.31"
            fill="#615a59"
          />
        </g>
        <g r="3.698" fill="none" stroke="#bbb9b9" stroke-linejoin="miter" stroke-width="2.23px">
          <circle cx="91.379" cy="17.794" />
          <circle cx="91.379" cy="54.01" />
        </g>

        <path
          d="m79.979 41.028c3.519 0 6.375 2.168 6.375 4.839 0 2.67-2.856 4.839-6.375 4.839-3.518 0-6.375-2.169-6.375-4.839 0-2.671 2.857-4.839 6.375-4.839zm0 1.141c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698z"
          fill="#bbb9b9"
        />
        <path
          d="m79.979 20.04c3.519 0 6.375 2.169 6.375 4.839 0 2.671-2.856 4.839-6.375 4.839-3.518 0-6.375-2.168-6.375-4.839 0-2.67 2.857-4.839 6.375-4.839zm0 1.141c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698z"
          fill="#bbb9b9"
        />
        <path
          d="m89.905 44.462v-17.142h8.391v17.142z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".65px"
        />
        <text fill="#fffefe" font-family="sans-serif" transform="rotate(-90)">
          <tspan x="-39.297 -37.036 -34.776" y="95.418" font-size="3.735px">103</tspan>
          <tspan x="-61.485" y="111.57" font-size="9.778px">S</tspan>
          <tspan x="-15.512" y="111.573" font-size="15.828px">-</tspan>
        </text>
      </svg>
    `;
        }
      };
      xs = q3([I("wokwi-ntc-temperature-sensor")], xs);
    });
    var mr, nn, $a = F(() => {
      g();
      R();
      ee();
      we();
      mr = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, nn = class extends T {
        constructor() {
          super(...arguments), this.ledDO = false, this.ledPower = false, this.pinInfo = [{ name: "VCC", x: 172, y: 16, signals: [xe()] }, { name: "GND", x: 172, y: 26, signals: [ge()] }, { name: "DO", x: 172, y: 35.8, signals: [] }, { name: "AO", x: 172, y: 45.5, signals: [Y(0)] }];
        }
        render() {
          let { ledPower: t, ledDO: s } = this;
          return O`
      <svg
        width="45.95mm"
        height="16.267mm"
        version="1.1"
        viewBox="0 0 174 61.5"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <!-- board -->
        <path
          d="m153 0h-136v61.5h136zm-129 52c1.9 0 3.44 1.5 3.44 3.34s-1.54 3.34-3.44 3.34-3.44-1.5-3.44-3.34 1.54-3.34 3.44-3.34zm98.3-29.8c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55zm-98.3-19.4c1.9 0 3.44 1.5 3.44 3.34 0 1.84-1.54 3.34-3.44 3.34s-3.44-1.5-3.44-3.34c0-1.84 1.54-3.34 3.44-3.34z"
          fill="#1c2546"
        />

        <!--Photo sensor-->
        <rect
          x="18.9"
          y="20.1"
          width="11.2"
          height="22.2"
          fill="none"
          stroke="#fff"
          stroke-width="1.08px"
        />
        <circle cx="24.5" cy="25.6" r="3.14" fill="#dae3eb" />
        <circle cx="24.5" cy="36.8" r="3.14" fill="#dae3eb" />
        <path
          d="m24.5 25.7c0-0.199-0.079-0.39-0.22-0.53-0.14-0.141-0.331-0.22-0.529-0.22h-23c-0.199 0-0.389 0.079-0.53 0.22-0.14 0.14-0.219 0.331-0.219 0.53 0 0.198 0.079 0.389 0.219 0.53 0.141 0.14 0.331 0.219 0.53 0.219h23c0.198 0 0.389-0.079 0.529-0.219 0.141-0.141 0.22-0.332 0.22-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m24.5 36.7c0-0.198-0.079-0.389-0.22-0.53-0.14-0.14-0.331-0.219-0.529-0.219h-23c-0.199 0-0.389 0.079-0.53 0.219-0.14 0.141-0.219 0.332-0.219 0.53 0 0.199 0.079 0.39 0.219 0.53 0.141 0.141 0.331 0.22 0.53 0.22h23c0.198 0 0.389-0.079 0.529-0.22 0.141-0.14 0.22-0.331 0.22-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m8.64 22.8c0-0.375-0.304-0.679-0.679-0.679h-6.14c-0.375 0-0.679 0.304-0.679 0.679v16.8c0 0.375 0.304 0.679 0.679 0.679h6.14c0.375 0 0.679-0.304 0.679-0.679v-16.8z"
          fill="#cc4247"
        />
        <clipPath>
          <path
            d="m27.9 29c0-0.375-0.304-0.679-0.679-0.679h-6.14c-0.375 0-0.679 0.304-0.679 0.679v16.8c0 0.375 0.304 0.679 0.679 0.679h6.14c0.375 0 0.679-0.304 0.679-0.679v-16.8z"
          />
        </clipPath>

        <!-- Holes -->
        <g fill="none" stroke-width="1.08px">
          <ellipse cx="24.5" cy="6.11" rx="3.43" ry="3.34" stroke="#a8b6ba" />
          <ellipse cx="24.5" cy="55.4" rx="3.43" ry="3.34" stroke="#a8b6ba" />

          <!-- +/- -->
          <g stroke="#fff">
            <path d="m24 44.7v4.75" />
            <path d="m24 12.1v4.75" />
            <path d="m26.4 14.5h-4.75" />
          </g>
        </g>

        <!-- Resistors -->
        <g fill="#dae3eb">
          <rect x="37.7" y="8.69" width="16.7" height="5.52" />
          <rect x="37.7" y="22" width="16.7" height="5.52" />
          <rect x="37.7" y="34.5" width="16.7" height="5.52" />
        </g>
        <rect x="41.9" y="34.3" width="8.43" height="5.9" fill="#29261c" />
        <path d="m108 21.2v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m108 17v-8.43h-5.9v8.43z" fill="#29261c" />
        <path d="m108 53.8v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m108 49.7v-8.43h-5.9v8.43z" fill="#29261c" />
        <rect x="37.7" y="47.5" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="41.9" y="8.5" width="8.43" height="5.9" fill="#907463" />
        <rect x="41.9" y="21.8" width="8.43" height="5.9" fill="#907463" />
        <rect x="41.9" y="47.3" width="8.43" height="5.9" fill="#29261c" />

        <!-- LEDs -->
        <rect x="118" y="4.77" width="13" height="4.29" fill="#dae3eb" />
        <rect x="121" y="4.62" width="6.55" height="4.59" fill="#fffefe" />
        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${t && q`<circle cx="124.5" cy="7" r="4" fill="green" filter="url(#ledFilter)" />`}

        <rect x="118" y="52.6" width="13" height="4.29" fill="#dae3eb" />
        <rect x="121" y="52.5" width="6.55" height="4.59" fill="#fffefe" />
        ${s && q`<circle cx="124.5" cy="55" r="4" fill="red" filter="url(#ledFilter)" />`}

        <!-- Chip -->
        <g fill="#dae3eb">
          <path
            d="m72.7 34.6h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m72.7 40.4h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m72.7 46.2h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.288 0.677 0.449 1.08 0.449h9.67z"
          />
          <path
            d="m72.7 52h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.288 0.677 0.449 1.08 0.449h9.67z"
          />
          <path
            d="m84.4 55.1h9.67c0.406 0 0.796-0.161 1.08-0.449 0.288-0.287 0.449-0.677 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m84.4 49.3h9.67c0.406 0 0.796-0.161 1.08-0.449 0.288-0.287 0.449-0.677 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m84.4 43.5h9.67c0.406 0 0.796-0.161 1.08-0.448 0.288-0.288 0.449-0.678 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m84.4 37.7h9.67c0.406 0 0.796-0.161 1.08-0.448 0.288-0.288 0.449-0.678 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
        </g>
        <rect x="70.3" y="33.2" width="16.1" height="23.3" fill="#29261c" />

        <!-- Decorations -->
        <rect x="62.8" y="7.63e-9" width="32.1" height="32.1" fill="#466fb5" />
        <circle cx="78.9" cy="16" r="6.56" fill="#bcc2d5" />
        <path d="m78.9 6.72v18.6" fill="none" stroke="#3f3c40" stroke-width="2.5px" />
        <path d="m88.2 16h-18.6" fill="none" stroke="#3f3c40" stroke-width="2.5px" />
        <path
          d="m123 19.8c5.5 0 9.96 4.46 9.96 9.96s-4.46 9.96-9.96 9.96-9.96-4.46-9.96-9.96 4.46-9.96 9.96-9.96zm0 2.4c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55z"
          fill="#d4d0d1"
        />

        <!-- Text -->
        <text fill="#fffefe" font-size="4.4px" font-family="sans-serif">
          <tspan x="117.46" y="13.90">PWR</tspan>
          <tspan x="117.46" y="18.41">LED</tspan>
          <tspan x="133.16" y="17.37">VCC</tspan>
          <tspan x="133.16" y="26.87">GND</tspan>
          <tspan x="135.42" y="36.55">DO</tspan>
          <tspan x="135.42" y="46.359">AO</tspan>
          <tspan x="117.44" y="45.53">DO</tspan>
          <tspan x="117.44" y="50.036">LED</tspan>
        </text>

        <!-- Board pins -->
        <path
          d="m143 11.7v38h8.39v-38z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="round"
          stroke-width=".4px"
        />
        <g fill="#433b38">
          <path d="m144 42.1v6.55h6.55v-6.55z" />
          <path d="m144 32.3v6.55h6.55v-6.55z" />
          <path d="m144 22.6v6.55h6.55v-6.55z" />
          <path d="m144 12.9v6.55h6.55v-6.55z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m147 43.9c-0.382 0-0.748 0.152-1.02 0.422-0.27 0.27-0.421 0.636-0.421 1.02v1e-3c0 0.382 0.151 0.748 0.421 1.02 0.271 0.271 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.19-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m147 34.2c-0.382 0-0.748 0.152-1.02 0.422-0.27 0.27-0.421 0.636-0.421 1.02v1e-3c0 0.382 0.151 0.748 0.421 1.02 0.271 0.271 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.19-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m147 24.4c-0.382 0-0.748 0.151-1.02 0.422-0.27 0.27-0.421 0.636-0.421 1.02v1e-3c0 0.382 0.151 0.748 0.421 1.02 0.271 0.27 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.19 0.423-0.423v-2.04c0-0.234-0.19-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m147 14.7c-0.382 0-0.748 0.152-1.02 0.422-0.27 0.27-0.421 0.637-0.421 1.02s0.151 0.749 0.421 1.02c0.271 0.27 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.19 0.423-0.424v-2.03c0-0.234-0.19-0.424-0.423-0.424h-26.1z"
          />
        </g>
      </svg>
    `;
        }
      };
      mr([N()], nn.prototype, "ledDO", void 0);
      mr([N()], nn.prototype, "ledPower", void 0);
      nn = mr([I("wokwi-photoresistor-sensor")], nn);
    });
    var U3, bs, Na = F(() => {
      g();
      R();
      ee();
      we();
      U3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, bs = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "VCC", y: 92, x: 36.178, number: 1, signals: [xe()] }, { name: "OUT", y: 92, x: 45.9175, number: 2, signals: [] }, { name: "GND", y: 92, x: 55.6415, number: 3, signals: [ge()] }];
        }
        render() {
          return O`
      <svg
        width="24mm"
        height="24.448mm"
        version="1.1"
        viewBox="0 0 90.7 92.4"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="#c6bf95">
          <path
            d="m54.2 91c0 0.383 0.151 0.749 0.422 1.02 0.27 0.27 0.636 0.422 1.02 0.422h1e-3c0.382 0 0.748-0.152 1.02-0.422s0.422-0.636 0.422-1.02v-26.1c0-0.234-0.189-0.423-0.423-0.423h-2.04c-0.234 0-0.423 0.189-0.423 0.423v26.1z"
          />
          <path
            d="m44.5 91c0 0.383 0.151 0.749 0.422 1.02 0.27 0.27 0.636 0.422 1.02 0.422h1e-3c0.382 0 0.748-0.152 1.02-0.422s0.422-0.636 0.422-1.02v-26.1c0-0.234-0.189-0.423-0.423-0.423h-2.04c-0.234 0-0.423 0.189-0.423 0.423v26.1z"
          />
          <path
            d="m34.7 91c0 0.383 0.152 0.749 0.422 1.02s0.637 0.422 1.02 0.422 0.749-0.152 1.02-0.422 0.422-0.636 0.422-1.02v-26.1c0-0.234-0.19-0.423-0.424-0.423h-2.03c-0.234 0-0.424 0.189-0.424 0.423v26.1z"
          />
        </g>
        <path
          d="m90.7 0h-90.7v74.3h90.7zm-5.38 32.1c2.09 0 3.78 1.7 3.78 3.78s-1.7 3.78-3.78 3.78c-2.09 0-3.78-1.7-3.78-3.78s1.7-3.78 3.78-3.78zm-77.1 0c2.09 0 3.78 1.7 3.78 3.78s-1.7 3.78-3.78 3.78c-2.09 0-3.78-1.7-3.78-3.78s1.7-3.78 3.78-3.78z"
          fill="#253674"
        />
        <rect x="14.3" y="1.28" width="65.5" height="65.5" fill="#dde5e3" />
        <rect x="17.1" y="4.14" width="59.8" height="59.8" fill="#d1dfe1" />
        <circle cx="46.7" cy="33.8" r="31" fill="#d3d5d6" />
        <circle cx="46.7" cy="33.8" r="28.2" fill="#d9e1e1" />
        <clipPath id="a">
          <circle cx="52.5" cy="39.2" r="28.2" />
        </clipPath>
        <g transform="translate(-5.81 -5.45)" clip-path="url(#a)" fill="#fbfcfb">
          <path
            d="m52.8 13.7c11.2 2.94 21.3 18.3 21.8 30.5 0 0 6.16-8.84-2.25-20.6-7.05-9.89-19.5-9.87-19.5-9.87z"
          />
          <path
            d="m52.2 64.8c-7.37 0.013-19.8-6.53-22.1-14 0 0-0.102 4.33 6.99 10.2 5.95 4.94 15.1 3.75 15.1 3.75z"
          />
          <g fill="none" stroke="#d2d8d8" stroke-width=".4px">
            <path d="m32.9 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />

            <path d="m49.3 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />

            <path d="m65.6 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />

            <path d="m81.9 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
          </g>
        </g>
        <text fill="#ffffff" font-family="sans-serif">
          <tspan x="33.293" y="73.864" font-size="9.88px">+</tspan>
          <tspan x="43.531" y="72.609" font-size="6.38px">D</tspan>
        </text>
        <path d="m57.9 70.8h-4.67v-0.81h4.67z" fill="#fff" />
      </svg>
    `;
        }
      };
      bs = U3([I("wokwi-pir-motion-sensor")], bs);
    });
    var vs, ws, sn, ur = F(() => {
      g();
      vs = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4, EVENT: 5, ELEMENT: 6 }, ws = (n) => (...t) => ({ _$litDirective$: n, values: t }), sn = class {
        constructor(t) {
        }
        get _$AU() {
          return this._$AM._$AU;
        }
        _$AT(t, s, i) {
          this._$Ct = t, this._$AM = s, this._$Ci = i;
        }
        _$AS(t, s) {
          return this.update(t, s);
        }
        update(t, s) {
          return this.render(...s);
        }
      };
    });
    var Ca, W3, ks, Sa = F(() => {
      g();
      X0();
      ur();
      Ca = "important", W3 = " !" + Ca, ks = ws(class extends sn {
        constructor(n) {
          if (super(n), n.type !== vs.ATTRIBUTE || n.name !== "style" || n.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
        }
        render(n) {
          return Object.keys(n).reduce((t, s) => {
            let i = n[s];
            return i == null ? t : t + `${s = s.includes("-") ? s : s.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${i};`;
          }, "");
        }
        update(n, [t]) {
          let { style: s } = n.element;
          if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
          for (let i of this.ft) t[i] == null && (this.ft.delete(i), i.includes("-") ? s.removeProperty(i) : s[i] = null);
          for (let i in t) {
            let o = t[i];
            if (o != null) {
              this.ft.add(i);
              let r = typeof o == "string" && o.endsWith(W3);
              i.includes("-") || r ? s.setProperty(i, r ? o.slice(0, -11) : o, r ? Ca : "") : s[i] = o;
            }
          }
          return pt;
        }
      });
    });
    var fr = F(() => {
      g();
      Sa();
    });
    var rn, gr = F(() => {
      g();
      rn = (n, t, s) => {
        let i = Math.min(s, t);
        return Math.max(i, n);
      };
    });
    function Ea(n, t) {
      let s = t.transformPoint({ x: n.left, y: n.top }), i = t.transformPoint({ x: n.right, y: n.top }), o = t.transformPoint({ x: n.left, y: n.bottom }), r = t.transformPoint({ x: n.right, y: n.bottom }), l = Math.min(s.x, i.x, o.x, r.x), a = Math.min(s.y, i.y, o.y, r.y), h = Math.max(s.x, i.x, o.x, r.x), d = Math.max(s.y, i.y, o.y, r.y);
      return new DOMRect(l, a, h - l, d - a);
    }
    var za = F(() => {
      g();
    });
    function $s(n, t, s) {
      let { userAgent: i } = navigator;
      if (i.indexOf("Epiphany") >= 0 || i.indexOf("Safari") >= 0) {
        let r = n.getCTM(), l = t?.getCTM(), a = t?.getBoundingClientRect(), h = t?.ownerSVGElement?.getBoundingClientRect();
        if (!a || !h || !l || !r) return null;
        let d = h.x + h.width / 2, u = h.y + h.height / 2, c = d - (a.x + a.width / 2), m = u - (a.y + a.height / 2), p = Math.atan2(m, c) / Math.PI * 180, f = new DOMMatrix().rotate(p), y = Ea(s, f), b = y.width / a.width, x = y.height / a.height, v = l.inverse().multiply(r);
        return f.inverse().translate(y.left, y.top).multiply(v.inverse()).scale(b, x).translate(-a.left, -a.top);
      } else return n.getScreenCTM()?.inverse() || null;
    }
    var yr = F(() => {
      g();
      za();
    });
    var z0, Ns, Et, Ma = F(() => {
      g();
      R();
      ee();
      fr();
      we();
      gr();
      yr();
      z0 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, Ns = { x: 9.91, y: 8.18 }, Et = class extends T {
        constructor() {
          super(...arguments), this.min = 0, this.max = 1023, this.value = 0, this.step = 1, this.startDegree = -135, this.endDegree = 135, this.pressed = false, this.pageToKnobMatrix = null, this.pinInfo = [{ name: "GND", x: 29, y: 68.5, number: 1, signals: [{ type: "power", signal: "GND" }] }, { name: "SIG", x: 39, y: 68.5, number: 2, signals: [Y(0)] }, { name: "VCC", x: 49, y: 68.5, number: 3, signals: [{ type: "power", signal: "VCC" }] }];
        }
        static get styles() {
          return re`
      #rotating {
        transform-origin: 10px 8px;
        transform: rotate(var(--knob-angle, 0deg));
      }

      svg text {
        font-size: 1px;
        line-height: 1.25;
        letter-spacing: 0px;
        word-spacing: 0px;
        fill: #ffffff;
      }
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      input:focus + svg #knob {
        stroke: #ccdae3;
        filter: url(#outline);
      }
    `;
        }
        mapToMinMax(t, s, i) {
          return t * (i - s) + s;
        }
        percentFromMinMax(t, s, i) {
          return (t - s) / (i - s);
        }
        renderSVG() {
          let t = rn(0, 1, this.percentFromMinMax(this.value, this.min, this.max)), s = (this.endDegree - this.startDegree) * t + this.startDegree;
          return O`<svg
      role="slider"
      width="20mm"
      height="20mm"
      version="1.1"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
      @click="${this.focusInput}"
      @mousedown=${this.down}
      @mousemove=${this.move}
      @mouseup=${this.up}
      @touchstart=${this.down}
      @touchmove=${this.move}
      @touchend=${this.up}
      style=${ks({ "--knob-angle": s + "deg" })}
    >
      <defs>
        <filter id="outline">
          <feDropShadow id="glow" dx="0" dy="0" stdDeviation="0.5" flood-color="cyan" />
        </filter>
      </defs>
      <rect
        x=".15"
        y=".15"
        width="19.5"
        height="19.5"
        ry="1.23"
        fill="#045881"
        stroke="#045881"
        stroke-width=".30"
      />
      <rect x="5.4" y=".70" width="9.1" height="1.9" fill="#ccdae3" stroke-width=".15" />
      <ellipse
        id="knob"
        cx=${Ns.x}
        cy=${Ns.y}
        rx="7.27"
        ry="7.43"
        fill="#e4e8eb"
        stroke-width=".15"
      />
      <rect x="6" y="17" width="8" height="2" fill-opacity="0" stroke="#fff" stroke-width=".30" />
      <g stroke-width=".15">
        <text x="6.21" y="16.6">GND</text>
        <text x="9.2" y="16.63">SIG</text>
        <text x="11.5" y="16.59">VCC</text>
      </g>
      <g fill="#fff" stroke-width=".15">
        <ellipse cx="1.68" cy="1.81" rx=".99" ry=".96" />
        <ellipse cx="1.48" cy="18.37" rx=".99" ry=".96" />
        <ellipse cx="17.97" cy="18.47" rx=".99" ry=".96" />
        <ellipse cx="18.07" cy="1.91" rx=".99" ry=".96" />
      </g>
      <g fill="#b3b1b0" stroke-width=".15">
        <ellipse cx="7.68" cy="18" rx=".61" ry=".63" />
        <ellipse cx="10.22" cy="18" rx=".61" ry=".63" />
        <ellipse cx="12.76" cy="18" rx=".61" ry=".63" />
      </g>
      <ellipse cx="9.95" cy="8.06" rx="6.60" ry="6.58" fill="#c3c2c3" stroke-width=".15" />
      <rect id="rotating" x="10" y="2" width=".42" height="3.1" stroke-width=".15" />
      <rect x="0" y="9.5" width="1" height="1" fill="none" id="firefox-workaround" />
    </svg>`;
        }
        render() {
          return O`
      <input
        tabindex="0"
        type="range"
        class="hide-input"
        max="${this.max}"
        min="${this.min}"
        value="${this.value}"
        step="${this.step}"
        aria-valuemin="${this.min}"
        aria-valuenow="${this.value}"
        @input="${this.onValueChange}"
      />
      ${this.renderSVG()}
    `;
        }
        focusInput() {
          this.shadowRoot?.querySelector(".hide-input")?.focus();
        }
        onValueChange(t) {
          let s = t.target;
          this.updateValue(parseFloat(s.value));
        }
        down(t) {
          (t.button === 0 || window.navigator.maxTouchPoints) && (this.pressed = true, t.stopPropagation(), t.preventDefault(), this.updateKnobMatrix());
        }
        move(t) {
          let { pressed: s } = this;
          s && this.rotateHandler(t);
        }
        up() {
          this.pressed = false;
        }
        updateKnobMatrix() {
          let t = this.shadowRoot?.querySelector("#knob"), s = this.shadowRoot?.querySelector("#firefox-workaround");
          this.pageToKnobMatrix = t && s ? $s(t, s, new DOMRect(0, 9.5, 1, 1)) : null;
        }
        rotateHandler(t) {
          if (t.stopPropagation(), t.preventDefault(), !this.pageToKnobMatrix) return;
          let s = t.type === "touchmove", i = s ? t.touches[0].pageX : t.pageX, o = s ? t.touches[0].pageY : t.pageY, r = new DOMPointReadOnly(i, o).matrixTransform(this.pageToKnobMatrix), l = Ns.x - r.x, a = Ns.y - r.y, h = Math.round(Math.atan2(a, l) * 180 / Math.PI);
          h < 0 && (h += 360), h -= 90, l > 0 && a <= 0 && h > 0 && (h -= 360), h = rn(this.startDegree, this.endDegree, h);
          let d = this.percentFromMinMax(h, this.startDegree, this.endDegree), u = this.mapToMinMax(d, this.min, this.max);
          this.updateValue(u);
        }
        updateValue(t) {
          let s = rn(this.min, this.max, t), i = Math.round(s / this.step) * this.step;
          this.value = Math.round(i * 100) / 100, this.dispatchEvent(new InputEvent("input", { detail: this.value }));
        }
      };
      z0([N({ type: Number })], Et.prototype, "min", void 0);
      z0([N({ type: Number })], Et.prototype, "max", void 0);
      z0([N()], Et.prototype, "value", void 0);
      z0([N()], Et.prototype, "step", void 0);
      z0([N()], Et.prototype, "startDegree", void 0);
      z0([N()], Et.prototype, "endDegree", void 0);
      Et = z0([I("wokwi-potentiometer")], Et);
    });
    var s1, xr, M0, r0, Aa = F(() => {
      g();
      R();
      ee();
      bt();
      s1 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, r0 = (M0 = class extends T {
        constructor() {
          super(), this.color = "red", this.pressed = false, this.label = "", this.xray = false, this.pinInfo = [{ name: "1.l", x: 0, y: 2.2, signals: [] }, { name: "2.l", x: 0, y: 21, signals: [] }, { name: "1.r", x: 28, y: 2.2, signals: [] }, { name: "2.r", x: 28, y: 21, signals: [] }], this.uniqueId = "pushbutton" + xr.pushbuttonCounter++;
        }
        static get styles() {
          return re`
      :host {
        display: inline-flex;
        flex-direction: column;
      }

      button {
        border: none;
        background: none;
        padding: 0;
        margin: 0;
        text-decoration: none;
        -webkit-appearance: none;
        -moz-appearance: none;
      }

      .button-active-circle {
        opacity: 0;
      }

      button:active .button-active-circle {
        opacity: 1;
      }

      .clickable-element {
        cursor: pointer;
      }

      .label {
        width: 0;
        min-width: 100%;
        font-size: 12px;
        text-align: center;
        color: gray;
        position: relative;
        line-height: 1;
        top: -2px;
      }
    `;
        }
        renderSVG() {
          let { color: t, uniqueId: s, xray: i } = this, o = this.pressed ? `url(#grad-down-${s})` : `url(#grad-up-${s})`;
          return O`<svg
      width="7.4129977mm"
      height="6mm"
      version="1.1"
      viewBox="-3 0 7.4954476 6"
      id="svg17"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:svg="http://www.w3.org/2000/svg"
    >
      <defs id="defs8">
        <linearGradient id="grad-up-${s}" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="#ffffff" offset="0" id="stop1" />
          <stop stop-color="${t}" offset="0.3" id="stop2" />
          <stop stop-color="${t}" offset="0.5" id="stop3" />
          <stop offset="1" id="stop4" />
        </linearGradient>
        <linearGradient
          id="grad-down-${s}"
          x1="9.8219995"
          x2="2.178"
          y1="9.8219995"
          y2="2.178"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#ffffff" offset="0" id="stop5" />
          <stop stop-color="${t}" offset="0.3" id="stop6" />
          <stop stop-color="${t}" offset="0.5" id="stop7" />
          <stop offset="1" id="stop8" />
        </linearGradient>
      </defs>
      <rect
        x="-2.2698734"
        y="-0.033367086"
        width="6.0667338"
        height="6.0667338"
        rx="0.22244692"
        ry="0.22244692"
        fill="#464646"
        id="rect8"
        style="stroke-width:0.505561"
      />
      <rect
        x="-1.8907025"
        y="0.3458038"
        width="5.3083925"
        height="5.3083925"
        rx="0.1066734"
        ry="0.1066734"
        fill="#eaeaea"
        id="rect9"
        style="stroke-width:0.505561"
      />
      <g
        class="clickable-element"
        id="g17"
        transform="matrix(0.50556117,0,0,0.50556117,-2.2698734,-0.03336708)"
      >
        <circle cx="6" cy="6" r="3.822" fill="${o}" id="circle15" />
        <circle
          class="button-active-circle"
          cx="6"
          cy="6"
          r="3.822"
          fill="url(#grad-down-${s})"
          id="circle16"
          style="fill:url(#grad-down-$%7BuniqueId%7D)"
        />
        <circle
          cx="6"
          cy="6"
          r="2.9000001"
          fill="${t}"
          stroke="#2f2f2f"
          stroke-opacity="0.47"
          stroke-width="0.08"
          id="circle17"
        />
        <rect
          style="fill:#b3b3b3;stroke-width:1.72987;paint-order:stroke markers fill"
          id="rect18"
          width="1.455145"
          height="0.85429525"
          x="-1.4441905"
          y="0.59993488"
          rx="0.014974313"
        />
        ${i ? q`
             <rect
       style="opacity:0.3;fill:#b3b3b3;stroke-width:3.86235;paint-order:stroke markers fill"
       id="rect18-7"
       width="12.124171"
       height="0.51113945"
       x="-0.047361366"
       y="0.90351838"
       rx="0.12476496" />
    <rect
       style="opacity:0.3;fill:#b3b3b3;stroke-width:3.86235;paint-order:stroke markers fill"
       id="rect18-7-4"
                width="12.124171"
                height="0.51113945"
                x="-0.098103404"
                y="10.614529"
                rx="0.12476496"
              />
            ` : ""}
        <rect
          style="fill:#b3b3b3;stroke-width:1.69238;paint-order:stroke markers fill"
          id="rect18-5"
          width="1.3927531"
          height="0.85429525"
          x="-1.3971666"
          y="10.694777"
          rx="0.014332262"
        />
        <rect
          style="fill:#b3b3b3;stroke-width:1.69238;paint-order:stroke markers fill"
          id="rect18-0"
          width="1.3927531"
          height="0.85429525"
          x="11.989052"
          y="0.59516686"
          rx="0.014332262"
        />
        <rect
          style="fill:#b3b3b3;stroke-width:1.69238;paint-order:stroke markers fill"
          id="rect18-0-4"
          width="1.3927531"
          height="0.85429525"
          x="11.985411"
          y="10.744086"
          rx="0.014332262"
        />
      </g>
    </svg>`;
        }
        render() {
          let { color: t, label: s } = this;
          return O`
      <button
        aria-label="${s} ${t} pushbutton 6mm"
        @mousedown=${this.down}
        @mouseup=${this.up}
        @touchstart=${this.down}
        @touchend=${this.up}
        @pointerleave=${this.up}
        @keydown=${(i) => Ee.includes(i.key) && this.down()}
        @keyup=${(i) => Ee.includes(i.key) && this.up(i)}
      >
        ${this.renderSVG()}
      </button>
      <span class="label">${this.label}</span>
    `;
        }
        down() {
          this.pressed || (this.pressed = true, this.dispatchEvent(new Event("button-press")));
        }
        up(t) {
          this.pressed && !K1(t) && (this.pressed = false, this.dispatchEvent(new Event("button-release")));
        }
      }, xr = M0, M0.pushbuttonCounter = 0, M0);
      s1([N()], r0.prototype, "color", void 0);
      s1([N()], r0.prototype, "pressed", void 0);
      s1([N()], r0.prototype, "label", void 0);
      s1([N({ type: Boolean, attribute: "xray" })], r0.prototype, "xray", void 0);
      r0 = xr = s1([I("wokwi-pushbutton-6mm")], r0);
    });
    var i1, br, A0, o0, Da = F(() => {
      g();
      R();
      ee();
      bt();
      i1 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, o0 = (A0 = class extends T {
        constructor() {
          super(), this.color = "red", this.pressed = false, this.label = "", this.xray = false, this.sticky = false, this.pinInfo = [{ name: "1.l", x: 0, y: 13, signals: [] }, { name: "2.l", x: 0, y: 32, signals: [] }, { name: "1.r", x: 67, y: 13, signals: [] }, { name: "2.r", x: 67, y: 32, signals: [] }], this.uniqueId = "pushbutton" + br.pushbuttonCounter++;
        }
        static get styles() {
          return re`
      :host {
        display: inline-flex;
        flex-direction: column;
      }

      button {
        border: none;
        background: none;
        padding: 0;
        margin: 0;
        text-decoration: none;
        -webkit-appearance: none;
        -moz-appearance: none;
      }

      .button-active-circle {
        opacity: 0;
      }

      button:active .button-active-circle {
        opacity: 1;
      }

      .clickable-element {
        cursor: pointer;
      }

      .label {
        width: 0;
        min-width: 100%;
        font-size: 12px;
        text-align: center;
        color: gray;
        position: relative;
        line-height: 1;
        top: -2px;
      }
    `;
        }
        renderSVG() {
          let { color: t, uniqueId: s, xray: i } = this, o = this.pressed ? `url(#grad-down-${s})` : `url(#grad-up-${s})`;
          return O`<svg
      width="17.802mm"
      height="12mm"
      version="1.1"
      viewBox="-3 0 18 12"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <defs>
        <linearGradient id="grad-up-${s}" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="#ffffff" offset="0" />
          <stop stop-color="${t}" offset="0.3" />
          <stop stop-color="${t}" offset="0.5" />
          <stop offset="1" />
        </linearGradient>
        <linearGradient id="grad-down-${s}" x1="1" x2="0" y1="1" y2="0">
          <stop stop-color="#ffffff" offset="0" />
          <stop stop-color="${t}" offset="0.3" />
          <stop stop-color="${t}" offset="0.5" />
          <stop offset="1" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="12" height="12" rx=".44" ry=".44" fill="#464646" />
      <rect x=".75" y=".75" width="10.5" height="10.5" rx=".211" ry=".211" fill="#eaeaea" />
      ${i ? q`
      <rect
        style="opacity:0.3;fill:#999999;stroke-width:0.563001;paint-order:stroke markers fill"
        id="rect17"
        width="12.087865"
        height="1.0371729"
        x="-0.00075517414"
        y="2.9106798"
      />
      <rect
        style="opacity:0.3;fill:#999999;stroke-width:0.534365;paint-order:stroke markers fill"
        id="rect17-3"
        width="12.087865"
        height="0.93434691"
        x="-0.071111664"
        y="8.0458994"
      />
    ` : ""}
      <g fill="#1b1b1">
        <circle cx="1.767" cy="1.7916" r=".37" />
        <circle cx="10.161" cy="1.7916" r=".37" />
        <circle cx="10.161" cy="10.197" r=".37" />
        <circle cx="1.767" cy="10.197" r=".37" />
      </g>
      <g fill="#999" stroke-width="1.0154">
        <path
          d="m12.365 2.426c0.06012 0 0.10849 0.0469 0.1085 0.10522v0.38698h2.2173c0.12023 0 0.217 0.0938 0.217 0.21045v0.50721c0 0.1166-0.09677 0.21045-0.217 0.21045h-2.2173v0.40101c0 0.0583-0.0484 0.10528-0.1085 0.10528h-0.36835v-1.9266z"
        />
        <path
          d="m12.365 7.5c0.06012 0 0.10849 0.0469 0.1085 0.10522v0.38698h2.2173c0.12023 0 0.217 0.0938 0.217 0.21045v0.50721c0 0.1166-0.09677 0.21045-0.217 0.21045h-2.2173v0.40101c0 0.0583-0.0484 0.10528-0.1085 0.10528h-0.36835v-1.9266z"
        />
        <path
          d="m-0.35085 4.3526c-0.06012 0-0.10849-0.0469-0.1085-0.10522v-0.38698h-2.2173c-0.12023 0-0.217-0.0938-0.217-0.21045v-0.50721c0-0.1166 0.09677-0.21045 0.217-0.21045h2.2173v-0.40101c0-0.0583 0.0484-0.10528 0.1085-0.10528h0.36835v1.9266z"
        />
        <path
          d="m-0.35085 9.4266c-0.06012 0-0.10849-0.0469-0.1085-0.10522v-0.38698h-2.2173c-0.12023 0-0.217-0.0938-0.217-0.21045v-0.50721c0-0.1166 0.09677-0.21045 0.217-0.21045h2.2173v-0.40101c0-0.0583 0.0484-0.10528 0.1085-0.10528h0.36835v1.9266z"
        />
      </g>
      <g class="clickable-element">
        <circle cx="6" cy="6" r="3.822" fill="${o}" />
        <circle
          class="button-active-circle"
          cx="6"
          cy="6"
          r="3.822"
          fill="url(#grad-down-${s})"
        />
        <circle
          cx="6"
          cy="6"
          r="2.9"
          fill="${t}"
          stroke="#2f2f2f"
          stroke-opacity=".47"
          stroke-width=".08"
        />
      </g>
    </svg>`;
        }
        render() {
          let { color: t, label: s } = this;
          return O`
      <button
        aria-label="${s} ${t} pushbutton"
        @mousedown=${this.down}
        @mouseup=${this.up}
        @touchstart=${this.down}
        @touchend=${this.up}
        @pointerleave=${this.leave}
        @keydown=${(i) => Ee.includes(i.key) && this.down()}
        @keyup=${(i) => Ee.includes(i.key) && this.up(i)}
      >
        ${this.renderSVG()}
      </button>
      <span class="label">${this.label}</span>
    `;
        }
        down() {
          this.pressed || (this.pressed = true, this.dispatchEvent(new Event("button-press")));
        }
        up(t) {
          this.pressed && (K1(t) ? this.sticky = true : (this.sticky = false, this.pressed = false, this.dispatchEvent(new Event("button-release"))));
        }
        leave(t) {
          this.sticky || this.up(t);
        }
      }, br = A0, A0.pushbuttonCounter = 0, A0);
      i1([N()], o0.prototype, "color", void 0);
      i1([N()], o0.prototype, "pressed", void 0);
      i1([N()], o0.prototype, "label", void 0);
      i1([N({ type: Boolean, attribute: "xray" })], o0.prototype, "xray", void 0);
      o0 = br = i1([I("wokwi-pushbutton")], o0);
    });
    var Pa, vr, r1, _a = F(() => {
      g();
      R();
      ee();
      Pa = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, vr = { [-2]: "#C3C7C0", [-1]: "#F1D863", 0: "#000000", 1: "#8F4814", 2: "#FB0000", 3: "#FC9700", 4: "#FCF800", 5: "#00B800", 6: "#0000FF", 7: "#A803D6", 8: "#808080", 9: "#FCFCFC" }, r1 = class extends T {
        constructor() {
          super(...arguments), this.value = "1000", this.pinInfo = [{ name: "1", x: 0, y: 5.65, signals: [] }, { name: "2", x: 58.8, y: 5.65, signals: [] }];
        }
        static get styles() {
          return re`
      :host {
        display: flex;
      }
    `;
        }
        breakValue(t) {
          let s = t >= 1e10 ? 9 : t >= 1e9 ? 8 : t >= 1e8 ? 7 : t >= 1e7 ? 6 : t >= 1e6 ? 5 : t >= 1e5 ? 4 : t >= 1e4 ? 3 : t >= 1e3 ? 2 : t >= 100 ? 1 : t >= 10 ? 0 : t >= 1 ? -1 : -2, i = Math.round(t / 10 ** s);
          return t === 0 ? [0, 0] : [Math.round(i % 100), s];
        }
        render() {
          let { value: t } = this, s = parseFloat(t), [i, o] = this.breakValue(s), r = vr[Math.floor(i / 10)], l = vr[i % 10], a = vr[o];
          return O`
      <svg
        width="15.645mm"
        height="3mm"
        version="1.1"
        viewBox="0 0 15.645 3"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <linearGradient
            id="a"
            x2="0"
            y1="22.332"
            y2="38.348"
            gradientTransform="matrix(.14479 0 0 .14479 -23.155 -4.0573)"
            gradientUnits="userSpaceOnUse"
            spreadMethod="reflect"
          >
            <stop stop-color="#323232" offset="0" />
            <stop stop-color="#fff" stop-opacity=".42268" offset="1" />
          </linearGradient>
        </defs>
        <rect y="1.1759" width="15.558" height=".63826" fill="#aaa" />
        <g stroke-width=".14479" fill="#d5b597">
          <path
            id="body"
            d="m4.6918 0c-1.0586 0-1.9185 0.67468-1.9185 1.5022 0 0.82756 0.85995 1.4978 1.9185 1.4978 0.4241 0 0.81356-0.11167 1.1312-0.29411h4.0949c0.31802 0.18313 0.71075 0.29411 1.1357 0.29411 1.0586 0 1.9185-0.67015 1.9185-1.4978 0-0.8276-0.85995-1.5022-1.9185-1.5022-0.42499 0-0.81773 0.11098-1.1357 0.29411h-4.0949c-0.31765-0.18244-0.7071-0.29411-1.1312-0.29411z"
          />
          <use xlink:href="#body" fill="url(#a)" opacity=".44886" />
          <rect x="4" y="0" width="1" height="3" fill="${r}" clip-path="url(#g)" />

          <path d="m6 0.29411v2.4117h0.96v-2.4117z" fill="${l}" />
          <path d="m7.8 0.29411v2.4117h0.96v-2.4117z" fill="${a}" />

          <rect x="10.69" y="0" width="1" height="3" fill="#F1D863" clip-path="url(#g)" />
          <clippath id="g">
            <use xlink:href="#body" />
          </clippath>
        </g>
      </svg>
    `;
        }
      };
      Pa([N()], r1.prototype, "value", void 0);
      r1 = Pa([I("wokwi-resistor")], r1);
    });
    var Cs, D0, Oa = F(() => {
      g();
      R();
      ee();
      Cs = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, D0 = class extends T {
        constructor() {
          super(...arguments), this.ledRed = 0, this.ledGreen = 0, this.ledBlue = 0, this.pinInfo = [{ name: "R", x: 8.5, y: 44, signals: [] }, { name: "COM", x: 18, y: 54, signals: [] }, { name: "G", x: 26.4, y: 44, signals: [] }, { name: "B", x: 35.7, y: 44, signals: [] }];
        }
        render() {
          let { ledRed: t, ledGreen: s, ledBlue: i } = this, o = Math.max(t, s, i), r = o ? 0.2 + o * 0.6 : 0;
          return O`
      <svg
        width="42.129"
        height="72.582"
        version="1.2"
        viewBox="-17 -10 37.3425 57.5115"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- LED Legs -->
        <g fill="none" stroke="#9D9999" stroke-linecap="round" stroke-width="1.5px">
          <path d="m4.1 15.334 3.0611 9.971" />
          <path d="m8 14.4 5.9987 4.0518 1.1777 6.5679" stroke-linejoin="round" />
          <path d="m-4.3 14.184-5.0755 5.6592-0.10206 6.1694" stroke-linejoin="round" />
          <path d="m-1.1 15.607-0.33725 18.4" />
        </g>

        <!-- LED Body -->
        <path
          d="m8.3435 5.65v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
          opacity=".3"
        />
        <path
          d="m8.3435 5.65v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
          fill="#e6e6e6"
          opacity=".5"
        />
        <path
          d="m8.3435 5.65v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
          fill="#d1d1d1"
          opacity=".9"
        />
        <g transform="translate(-5.8295 -7.351)">
          <path
            d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
            opacity=".7"
          />
          <path
            d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v3.1054c1.4738 1.6502 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586-7.4e-4 -1.1412-0.47444-2.2025-1.283-3.1047z"
            opacity=".25"
          />
          <ellipse cx="7.0877" cy="16.106" rx="7.087" ry="4.9608" opacity=".25" />
        </g>
        <polygon
          transform="translate(-5.8295 -7.351)"
          points="3.1961 13.095 6.0156 13.095 10.012 8.8049 3.407 8.8049 2.2032 9.648 2.2032 16.107 3.1961 16.107"
          fill="#666"
        />
        <polygon
          transform="translate(-5.8295 -7.351)"
          points="11.06 13.095 11.06 16.107 11.974 16.107 11.974 8.5241 10.778 8.5241 11.215 9.0338 7.4117 13.095"
          fill="#666"
        />
        <path
          d="m8.3435 5.65v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
          fill="white"
          opacity=".65"
        />
        <g transform="translate(-5.8295 -7.351)" fill="#fff">
          <path
            d="m10.388 3.7541 1.4364-0.2736c-0.84168-1.1318-2.0822-1.9577-3.5417-2.2385l0.25416 1.0807c0.76388 0.27072 1.4068 0.78048 1.8511 1.4314z"
            opacity=".5"
          />
          <path
            d="m0.76824 19.926v1.5199c0.64872 0.5292 1.4335 0.97632 2.3076 1.3169v-1.525c-0.8784-0.33624-1.6567-0.78194-2.3076-1.3118z"
            opacity=".5"
          />
          <path
            d="m11.073 20.21c-0.2556 0.1224-0.52992 0.22968-0.80568 0.32976-0.05832 0.01944-0.11736 0.04032-0.17784 0.05832-0.56376 0.17928-1.1614 0.31896-1.795 0.39456-0.07488 0.0094-0.1512 0.01872-0.22464 0.01944-0.3204 0.03024-0.64368 0.05832-0.97056 0.05832-0.14832 0-0.30744-0.01512-0.4716-0.02376-1.2002-0.05688-2.3306-0.31464-3.2976-0.73944l-2e-5 -8.3895v-4.8254c0-1.471 0.84816-2.7295 2.0736-3.3494l-0.02232-0.05328-1.2478-1.512c-1.6697 1.003-2.79 2.8224-2.79 4.9118v11.905c-0.04968-0.04968-0.30816-0.30888-0.48024-0.52992l-0.30744 0.6876c1.4011 1.4818 3.8088 2.4617 6.5426 2.4617 1.6798 0 3.2371-0.37368 4.5115-1.0022l-0.52704-0.40896-0.01006 0.0072z"
            opacity=".5"
          />
        </g>

        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="ledFilterRed" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="${t * 3}" />
        </filter>
        <filter id="ledFilterGreen" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="${s * 3}" />
        </filter>
        <filter id="ledFilterBlue" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="${i * 3}" />
        </filter>

        <circle
          cx="1.7"
          cy="3"
          r="${t * 5 + 2}"
          fill="rgb(255, 0, 0)"
          opacity="${Math.min(t * 20, 0.3)}"
          filter="url(#ledFilterRed)"
        />
        <circle
          cx="2.7"
          cy="5"
          r="${s * 5 + 2}"
          fill="rgb(0, 255, 0)"
          opacity="${Math.min(s * 20, 0.3)}"
          filter="url(#ledFilterGreen)"
        />
        <circle
          cx="0.7"
          cy="5"
          r="${i * 5 + 2}"
          fill="rgb(1,85,253)"
          opacity="${Math.min(i * 20, 0.3)}"
          filter="url(#ledFilterBlue)"
        />

        <circle
          cx="1.7"
          cy="4"
          r="10"
          fill="rgb(${t * 255}, ${s * 255 + i * 90}, ${i * 255})"
          filter="url(#ledFilter)"
          opacity="${r}"
        />

        <!-- Grey hollow around the LED -->
        <circle
          cx="1.7"
          cy="4"
          r="13"
          stroke="#666"
          stroke-width="1"
          fill="none"
          filter="url(#ledFilter)"
          opacity="${r}"
        />
      </svg>
    `;
        }
      };
      Cs([N()], D0.prototype, "ledRed", void 0);
      Cs([N()], D0.prototype, "ledGreen", void 0);
      Cs([N()], D0.prototype, "ledBlue", void 0);
      D0 = Cs([I("wokwi-rgb-led")], D0);
    });
    var Ta, La = F(() => {
      g();
      X0();
      ur();
      Ta = ws(class extends sn {
        constructor(n) {
          if (super(n), n.type !== vs.ATTRIBUTE || n.name !== "class" || n.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
        }
        render(n) {
          return " " + Object.keys(n).filter((t) => n[t]).join(" ") + " ";
        }
        update(n, [t]) {
          if (this.st === void 0) {
            this.st = /* @__PURE__ */ new Set(), n.strings !== void 0 && (this.nt = new Set(n.strings.join(" ").split(/\s/).filter((i) => i !== "")));
            for (let i in t) t[i] && !this.nt?.has(i) && this.st.add(i);
            return this.render(t);
          }
          let s = n.element.classList;
          for (let i of this.st) i in t || (s.remove(i), this.st.delete(i));
          for (let i in t) {
            let o = !!t[i];
            o === this.st.has(i) || this.nt?.has(i) || (o ? (s.add(i), this.st.add(i)) : (s.remove(i), this.st.delete(i)));
          }
          return pt;
        }
      });
    });
    var Ia = F(() => {
      g();
      La();
    });
    var X3, Ss, Ba = F(() => {
      g();
      R();
      ee();
      Ia();
      fr();
      we();
      X3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, Ss = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "GND", x: 122, y: 286, signals: [ge()] }, { name: "DIAL", x: 131.6, y: 286, signals: [] }, { name: "PULSE", x: 141.2, y: 286, signals: [] }], this.digit = "", this.stylesMapping = {}, this.classes = { "rotate-path": true }, this.degrees = [320, 56, 87, 115, 143, 173, 204, 232, 260, 290];
        }
        static get styles() {
          return re`
      .text {
        cursor: grab;
        user-select: none;
      }
      input:focus + svg #container {
        stroke: #4e50d7;
        stroke-width: 3;
      }
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      .rotate-path {
        transform-origin: 133px 133px;
        transition: transform 1000ms ease-in;
      }
      .dialer-anim {
        transform: rotate(var(--angle));
      }
    `;
        }
        removeDialerAnim() {
          this.classes = { ...this.classes, "dialer-anim": false }, this.stylesMapping = { "--angle": 0 }, this.requestUpdate();
        }
        dial(t) {
          this.digit = t, this.addDialerAnim(t);
        }
        onValueChange(t) {
          let s = t.target;
          this.digit = parseInt(s.value), this.dial(this.digit), s.value = "";
        }
        addDialerAnim(t) {
          requestAnimationFrame(() => {
            this.dispatchEvent(new CustomEvent("dial-start", { detail: { digit: this.digit } })), this.classes = { ...this.classes, "dialer-anim": true };
            let s = this.degrees[t];
            this.stylesMapping = { "--angle": s + "deg" }, this.requestUpdate();
          });
        }
        focusInput() {
          this.shadowRoot?.querySelector(".hide-input")?.focus();
        }
        renderSVG() {
          return O`<svg
      width="266"
      height="286"
      @click="${this.focusInput}"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Pins -->
      <g fill="#9f9f9f" stroke-width=".987">
        <path
          d="m123.4 266c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
        />
        <path
          d="m133 266c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
        />
        <path
          d="m142.6 266c0-0.377-0.15-0.739-0.417-1.01s-0.629-0.417-1.01-0.417c-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.419 0.419h2.01c0.231 0 0.419-0.188 0.419-0.419v-25.8z"
        />
      </g>
      <g transform="translate(1 1)">
        <circle stroke="#979797" stroke-width="3" fill="#1F1F1F" cx="133" cy="133" r="131" />
        <circle stroke="#fff" stroke-width="2" fill="#D8D8D8" cx="133" cy="133" r="72" />
        <path
          class=${Ta(this.classes)}
          @transitionstart="${() => {
            this.classes["dialer-anim"] || this.dispatchEvent(new CustomEvent("dial", { detail: { digit: this.digit } }));
          }}"
          @transitionend="${() => {
            this.classes["dialer-anim"] || this.dispatchEvent(new CustomEvent("dial-end", { detail: { digit: this.digit } })), this.removeDialerAnim();
          }}"
          d="M133.5,210 C146.478692,210 157,220.521308 157,233.5 C157,246.478692 146.478692,257 133.5,257 C120.521308,257 110,246.478692 110,233.5 C110,220.521308 120.521308,210 133.5,210 Z M83.5,197 C96.4786916,197 107,207.521308 107,220.5 C107,233.478692 96.4786916,244 83.5,244 C70.5213084,244 60,233.478692 60,220.5 C60,207.521308 70.5213084,197 83.5,197 Z M45.5,163 C58.4786916,163 69,173.521308 69,186.5 C69,199.478692 58.4786916,210 45.5,210 C32.5213084,210 22,199.478692 22,186.5 C22,173.521308 32.5213084,163 45.5,163 Z M32.5,114 C45.4786916,114 56,124.521308 56,137.5 C56,150.478692 45.4786916,161 32.5,161 C19.5213084,161 9,150.478692 9,137.5 C9,124.521308 19.5213084,114 32.5,114 Z M234.5,93 C247.478692,93 258,103.521308 258,116.5 C258,129.478692 247.478692,140 234.5,140 C221.521308,140 211,129.478692 211,116.5 C211,103.521308 221.521308,93 234.5,93 Z M41.5,64 C54.4786916,64 65,74.5213084 65,87.5 C65,100.478692 54.4786916,111 41.5,111 C28.5213084,111 18,100.478692 18,87.5 C18,74.5213084 28.5213084,64 41.5,64 Z M214.5,46 C227.478692,46 238,56.5213084 238,69.5 C238,82.4786916 227.478692,93 214.5,93 C201.521308,93 191,82.4786916 191,69.5 C191,56.5213084 201.521308,46 214.5,46 Z M76.5,26 C89.4786916,26 100,36.5213084 100,49.5 C100,62.4786916 89.4786916,73 76.5,73 C63.5213084,73 53,62.4786916 53,49.5 C53,36.5213084 63.5213084,26 76.5,26 Z M173.5,15 C186.478692,15 197,25.5213084 197,38.5 C197,51.4786916 186.478692,62 173.5,62 C160.521308,62 150,51.4786916 150,38.5 C150,25.5213084 160.521308,15 173.5,15 Z M123.5,7 C136.478692,7 147,17.5213084 147,30.5 C147,43.4786916 136.478692,54 123.5,54 C110.521308,54 100,43.4786916 100,30.5 C100,17.5213084 110.521308,7 123.5,7 Z"
          id="slots"
          stroke="#fff"
          fill-opacity="0.5"
          fill="#D8D8D8"
          style=${ks(this.stylesMapping)}
        ></path>
      </g>
      <circle id="container" fill-opacity=".5" fill="#070707" cx="132.5" cy="132.5" r="132.5" />
      <g class="text" font-family="Marker Felt, monospace" font-size="21" fill="#FFF">
        <text @mouseup=${() => this.dial(0)} x="129" y="243">0</text>
        <text @mouseup=${() => this.dial(9)} x="78" y="230">9</text>
        <text @mouseup=${() => this.dial(8)} x="40" y="194">8</text>
        <text @mouseup=${() => this.dial(7)} x="28" y="145">7</text>
        <text @mouseup=${() => this.dial(6)} x="35" y="97">6</text>
        <text @mouseup=${() => this.dial(5)} x="72" y="58">5</text>
        <text @mouseup=${() => this.dial(4)} x="117" y="41">4</text>
        <text @mouseup=${() => this.dial(3)} x="168" y="47">3</text>
        <text @mouseup=${() => this.dial(2)} x="210" y="79">2</text>
        <text @mouseup=${() => this.dial(1)} x="230" y="126">1</text>
      </g>
      <path
        d="M182.738529,211.096297 L177.320119,238.659185 L174.670528,252.137377 L188.487742,252.137377 L182.738529,211.096297 Z"
        stroke="#979797"
        fill="#D8D8D8"
        transform="translate(181.562666, 230.360231) rotate(-22.000000) translate(-181.562666, -230.360231)"
      ></path>
    </svg>`;
        }
        render() {
          return O`
      <input
        tabindex="0"
        type="number"
        class="hide-input"
        value="${this.digit}"
        @input="${this.onValueChange}"
      />
      ${this.renderSVG()}
    `;
        }
      };
      Ss = X3([I("wokwi-rotary-dialer")], Ss);
    });
    var Es, P0, ja = F(() => {
      g();
      R();
      ee();
      Es = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, P0 = class extends T {
        constructor() {
          super(...arguments), this.angle = 0, this.horn = "single", this.hornColor = "#ccc", this.pinInfo = [{ name: "GND", x: 0, y: 50, signals: [{ type: "power", signal: "GND" }] }, { name: "V+", x: 0, y: 59.5, signals: [{ type: "power", signal: "VCC" }] }, { name: "PWM", x: 0, y: 69, signals: [{ type: "pwm" }] }];
        }
        hornPath() {
          switch (this.horn) {
            case "cross":
              return "m119.54 50.354h-18.653v-18.653a8.4427 8.4427 0 0 0-8.4427-8.4427h-1.9537a8.4427 8.4427 0 0 0-8.4427 8.4427v18.653h-18.653a8.4427 8.4427 0 0 0-8.4427 8.4427v1.9537a8.4427 8.4427 0 0 0 8.4427 8.4427h18.653v18.653a8.4427 8.4427 0 0 0 8.4427 8.4427h1.9537a8.4427 8.4427 0 0 0 8.4427-8.4427v-18.653h18.653a8.4427 8.4427 0 0 0 8.4426-8.4427v-1.9537a8.4427 8.4427 0 0 0-8.4426-8.4427zm-57.447 12.136a2.7165 2.7165 0 1 1 2.7119-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm8.7543 0a2.7165 2.7165 0 1 1 2.7119-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm20.621-34.813a2.7165 2.7165 0 1 1-2.7165 2.7165 2.7165 2.7165 0 0 1 2.7165-2.7165zm0 8.7543a2.7165 2.7165 0 1 1-2.7165 2.7165 2.7165 2.7165 0 0 1 2.7165-2.7165zm0 55.438a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm0-8.7543a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm5.9215-17.42a8.3729 8.3729 0 1 1 0-11.843 8.3729 8.3729 0 0 1 0 11.843zm14.704-3.205a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm8.7543 0a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165z";
            case "double":
              return "m101.63 57.808c-0.0768-0.48377-0.16978-0.8838-0.23258-1.1629l-4.112-51.454c0-2.8654-2.6026-5.1912-5.8145-5.1912s-5.8145 2.3258-5.8145 5.1912l-4.1004 51.447c-0.07443 0.28607-0.16746 0.69774-0.24421 1.1629a12.473 12.473 0 0 0 0 3.9306c0.07675 0.48377 0.16978 0.8838 0.24421 1.1629l4.1004 51.461c0 2.8654 2.6026 5.1912 5.8145 5.1912s5.8145-2.3258 5.8145-5.1912l4.1004-51.447c0.0744-0.28607 0.16746-0.69774 0.23258-1.1629a12.473 12.473 0 0 0 0.0116-3.9376zm-4.2376 7.8868a8.3426 8.3426 0 0 1-3.5375 2.1072c-0.25816 0.07443-0.52098 0.13955-0.7838 0.19072a8.7217 8.7217 0 0 1-1.1978 0.1442c-0.26747 0.01163-0.53726 0.01163-0.80473 0a8.7217 8.7217 0 0 1-1.1978-0.1442c-0.26282-0.05117-0.52563-0.11629-0.78379-0.19072a8.3729 8.3729 0 0 1 0-16.048c0.25816-0.07675 0.52098-0.13955 0.78379-0.19072a8.7217 8.7217 0 0 1 1.1978-0.1442c0.26747-0.01163 0.53726-0.01163 0.80473 0a8.7217 8.7217 0 0 1 1.1978 0.1442c0.26282 0.05117 0.52563 0.11396 0.7838 0.19072a8.3729 8.3729 0 0 1 3.5375 13.955zm-5.9215-54.996a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.3729a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 72.565a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791zm0-8.6055a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791zm0-8.3729a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791zm0-8.6055a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791z";
            default:
              return "m101.6 59.589-4.3167-54.166c0-2.8654-2.6026-5.1912-5.8145-5.1912s-5.8145 2.3258-5.8145 5.1912l-4.3167 54.166a8.3264 8.3264 0 0 0-0.10234 1.2792c0 5.047 4.5818 9.1381 10.234 9.1381s10.234-4.0911 10.234-9.1381a8.3264 8.3264 0 0 0-0.10233-1.2792zm-10.131-48.658a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.3729a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm5.9215 29.412a8.3729 8.3729 0 1 1 0-11.843 8.3729 8.3729 0 0 1 0 11.843z";
          }
        }
        render() {
          return O`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        width="45mm"
        height="31.63mm"
        version="1.1"
        viewBox="0 0 170.08 119.55"
      >
        <defs>
          <g id="pin">
            <rect x="0" y="-1.91" width="3.72" height="3.71" />
            <path d="m2.026 -1.91h13.532l-13.425 0.51865z" />
            <path d="m2.026 1.80h13.532l-13.425-0.50702z" />
            <rect fill="#ccc" x="0.33" y="-1.23" width="3.04" height="2.46" rx=".15" />
          </g>
        </defs>
        <g stroke-width="2.7" fill="none">
          <path
            stroke="#b44200"
            d="m 83.32,56.6 c0,0 -32.99,0.96 -43.32,0 -6.20,-0.58 -10.60,-6.20 -14.87,-6.31"
          />
          <path stroke="#ff2300" d="m83.326 59.6h-62.971" />
          <path
            stroke="#f47b00"
            d="m 83.32,62.6 c0,0 -32.60,-0.61 -43.33,-0.15 -6.87,0.29 -12.01,6.82 -14.77,6.73"
          />
        </g>
        <rect fill="#666" y="45.5" width="25.71" height="28" rx="1.14" />
        <use xlink:href="#pin" x="4.7" y="50.06" />
        <use xlink:href="#pin" x="4.7" y="59.66" />
        <use xlink:href="#pin" x="4.7" y="69.26" />
        <path
          fill="#4d4d4d"
          d="m163.92 66.867a7.09 7.09 0 1 1 5.8145-11.136 0.18 0.18 0 0 0 0.33-0.10234v-14.346h-17.664v36.98h17.676v-14.346a0.18 0.18 0 0 0-0.333-0.107 7.08 7.08 0 0 1-5.83 3.06z"
        />
        <path
          fill="#4d4d4d"
          d="m55.068 66.75a7.09 7.09 0 1 0-5.8261-11.136 0.18 0.18 0 0 1-0.33-0.10234v-14.346h17.676v36.98h-17.676v-14.346a0.18 0.18 0 0 1 0.333-0.107 7.08 7.08 0 0 0 5.83 3.06z"
        />
        <rect fill="#666" x="64.255" y="37.911" width="90.241" height="43.725" rx="5.3331" />
        <path fill="gray" d="m110.07 50.005h-14.42v19.537h14.42a9.7684 9.7684 0 0 0 0-19.537z" />
        <circle fill="#999" cx="91.467" cy="59.773" r="18.606" />
        <path
          fill=${this.hornColor}
          transform="translate(91.467 59.773) rotate(${this.angle ?? 0}) translate(-91.467 -59.773)"
          d="${this.hornPath()}"
        />
        <circle fill="gray" cx="91.467" cy="59.773" r="8.3729" />
        <circle fill="#ccc" cx="91.467" cy="59.773" r="6.2494" />
        <path
          fill="#666"
          d="m94.911 62.543-2.3839-2.4165a0.42562 0.42562 0 0 1 0-0.60471l2.4281-2.3863a0.64657 0.64657 0 0 0 0.06512-0.8652 0.62797 0.62797 0 0 0-0.93032-0.05117l-2.4351 2.4049a0.4326 0.4326 0 0 1-0.60703 0l-2.3863-2.4165a0.6489 0.6489 0 0 0-0.8652-0.06512 0.63262 0.63262 0 0 0-0.05117 0.93032l2.4049 2.4328a0.42795 0.42795 0 0 1 0 0.60703l-2.4142 2.3863a0.65122 0.65122 0 0 0-0.06745 0.8652 0.63029 0.63029 0 0 0 0.93032 0.05117l2.4351-2.4049a0.42562 0.42562 0 0 1 0.60471 0l2.3863 2.4398a0.63262 0.63262 0 0 0 0.93032-0.04186 0.64657 0.64657 0 0 0-0.04419-0.8652z"
        />
      </svg>
    `;
        }
      };
      Es([N()], P0.prototype, "angle", void 0);
      Es([N()], P0.prototype, "horn", void 0);
      Es([N()], P0.prototype, "hornColor", void 0);
      P0 = Es([I("wokwi-servo")], P0);
    });
    var on, It, Fa = F(() => {
      g();
      R();
      ee();
      we();
      gr();
      yr();
      _t();
      on = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, It = class extends T {
        constructor() {
          super(...arguments), this.travelLength = 30, this.value = 0, this.min = 0, this.max = 100, this.step = 2, this.isPressed = false, this.zoom = 1, this.pageToLocalTransformationMatrix = null, this.up = () => {
            this.isPressed && (this.isPressed = false);
          }, this.mouseMove = (t) => {
            this.isPressed && this.updateValueFromXCoordinate(new DOMPointReadOnly(t.pageX, t.pageY));
          };
        }
        get pinInfo() {
          return [{ name: "VCC", x: 1, y: 43, number: 1, signals: [{ type: "power", signal: "VCC" }] }, { name: "SIG", x: 1, y: 63, number: 2, signals: [Y(0)] }, { name: "GND", x: 93.6 + this.travelLength * 3.78, y: 43, number: 3, signals: [{ type: "power", signal: "GND" }] }];
        }
        static get styles() {
          return re`
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      input:focus + svg #tip {
        /* some style to add when the element has focus */
        filter: url(#outline);
      }
    `;
        }
        update(t) {
          t.has("travelLength") && this.dispatchEvent(new CustomEvent("pininfo-change")), super.update(t);
        }
        renderSVG() {
          let { value: t, min: s, max: i, travelLength: o } = this, a = t / (i - s) * o + -15;
          return O`<svg
      width="${o + 25}mm"
      height="29mm"
      version="1.1"
      viewBox="0 0 ${o + 25} 29"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <defs>
        <filter id="outline">
          <feDropShadow dx="0" dy="0" stdDeviation="1" flood-color="#4faaff" />
        </filter>
        <linearGradient
          id="tipGradient"
          x1="36.482"
          x2="50.447"
          y1="91.25"
          y2="91.25"
          gradientTransform="matrix(.8593 0 0 1.1151 -14.849 -92.256)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#1a1a1a" offset="0" />
          <stop stop-color="#595959" offset=".4" />
          <stop stop-color="#595959" offset=".6" />
          <stop stop-color="#1a1a1a" offset="1" />
        </linearGradient>
        <radialGradient
          id="bodyGradient"
          cx="62.59"
          cy="65.437"
          r="22.5"
          gradientTransform="matrix(1.9295 3.7154e-8 0 .49697 -98.268 -23.02)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#d2d2d2" offset="0" />
          <stop stop-color="#7a7a7a" offset="1" />
        </radialGradient>
        <g id="screw">
          <circle cx="0" cy="0" r="1" fill="#858585" stroke="#000" stroke-width=".05" />
          <path d="m0 1 0-2" fill="none" stroke="#000" stroke-width=".151" />
        </g>
      </defs>
      <!-- pins -->
      <g fill="#ccc">
        <rect x="0" y="11" width="5" height="0.75" />
        <rect x="${o + 20}" y="11" width="5" height="0.75" />
        <rect x="0" y="16.25" width="5" height="0.75" />
      </g>
      <g transform="translate(5 5)">
        <!-- Body -->
        <rect
          id="sliderCase"
          x="0"
          y="5"
          width="${o + 15}"
          height="9"
          rx=".2"
          ry=".2"
          fill="url(#bodyGradient)"
          fill-rule="evenodd"
        />
        <rect
          x="3.25"
          y="8"
          width="${o + 8.5}"
          height="3"
          rx=".1"
          ry=".1"
          fill="#3f1e1e"
        />
        <!-- Screw Left -->
        <g transform="translate(1.625 9.5) rotate(45)">
          <use href="#screw" />
        </g>
        <!-- Screw Right -->
        <g transform="translate(${o + 13.375} 9.5) rotate(45)">
          <use href="#screw" />
        </g>
        <!-- Tip -->
        <g
          id="tip"
          transform="translate(${a} 0)"
          @mousedown=${this.down}
          @touchstart=${this.down}
          @touchmove=${this.touchMove}
          @touchend=${this.up}
          @keydown=${this.down}
          @keyup=${this.up}
          @click="${this.focusInput}"
        >
          <rect x="19.75" y="8.6" width="5.5" height="1.8" />
          <rect
            x="16.5"
            y="0"
            width="12"
            height="19"
            fill="url(#tipGradient)"
            stroke-width="2.6518"
            rx=".1"
            ry=".1"
          />
          <rect x="22.2" y="0" width=".6" height="19" fill="#efefef" />
        </g>
      </g>
      <rect x="0" y="14" width="1" height="1" fill="none" id="firefox-workaround" />
    </svg>`;
        }
        render() {
          return O`
      <input
        tabindex="0"
        type="range"
        min="${this.min}"
        max="${this.max}"
        value="${this.value}"
        step="${this.step}"
        aria-valuemin="${this.min}"
        aria-valuenow="${this.value}"
        aria-valuemax="${this.max}"
        @input="${this.onInputValueChange}"
        class="hide-input"
      />
      ${this.renderSVG()}
    `;
        }
        connectedCallback() {
          super.connectedCallback(), window.addEventListener("mouseup", this.up), window.addEventListener("mousemove", this.mouseMove), window.addEventListener("mouseleave", this.up);
        }
        disconnectedCallback() {
          super.disconnectedCallback(), window.removeEventListener("mouseup", this.up), window.removeEventListener("mousemove", this.mouseMove), window.removeEventListener("mouseleave", this.up);
        }
        focusInput() {
          this.shadowRoot?.querySelector(".hide-input")?.focus();
        }
        down() {
          this.isPressed || this.updateCaseDisplayProperties(), this.isPressed = true;
        }
        updateCaseDisplayProperties() {
          let t = this.shadowRoot?.querySelector("#sliderCase"), s = this.shadowRoot?.querySelector("#firefox-workaround");
          t && s && (this.pageToLocalTransformationMatrix = $s(t, s, new DOMRect(0, 14, 1, 1)));
          let i = getComputedStyle(window.document.body)?.zoom;
          i !== void 0 ? this.zoom = Number(i) : this.zoom = 1;
        }
        onInputValueChange(t) {
          let s = t.target;
          s.value && this.updateValue(Number(s.value));
        }
        touchMove(t) {
          if (this.isPressed && t.targetTouches.length > 0) {
            let s = t.targetTouches[0];
            this.updateValueFromXCoordinate(new DOMPointReadOnly(s.pageX, s.pageY));
          }
        }
        updateValueFromXCoordinate(t) {
          if (this.pageToLocalTransformationMatrix) {
            let s = new DOMPointReadOnly(t.x / this.zoom, t.y / this.zoom);
            s = s.matrixTransform(this.pageToLocalTransformationMatrix);
            let o = s.x - 7.5, r = this.travelLength / (this.max - this.min);
            this.updateValue(Math.round(o / r));
          }
        }
        updateValue(t) {
          this.value = rn(this.min, this.max, t), this.dispatchEvent(new InputEvent("input", { detail: this.value }));
        }
      };
      on([N({ type: Number })], It.prototype, "travelLength", void 0);
      on([N({ type: Number })], It.prototype, "value", void 0);
      on([N({ type: Number })], It.prototype, "min", void 0);
      on([N({ type: Number })], It.prototype, "max", void 0);
      on([N({ type: Number })], It.prototype, "step", void 0);
      It = on([I("wokwi-slide-potentiometer")], It);
    });
    var Va, o1, Ga = F(() => {
      g();
      R();
      ee();
      Va = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, o1 = class extends T {
        constructor() {
          super(...arguments), this.value = 0, this.pinInfo = [{ name: "1", number: 1, y: 34, x: 6.5, signals: [] }, { name: "2", number: 2, y: 34, x: 16, signals: [] }, { name: "3", number: 3, y: 34, x: 25.5, signals: [] }];
        }
        static get styles() {
          return re`
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      svg #handle {
        transition: transform 0.2s linear;
      }
      input:checked + svg #handle {
        transform: translate(2px, 0);
      }
      input:focus + svg #handle {
        stroke-width: 0.4px;
        stroke: #8080ff;
      }
    `;
        }
        onClick() {
          let t = this.shadowRoot?.querySelector(".hide-input");
          t && (t.checked = !t.checked, this.onValueChange(t), t?.focus());
        }
        onValueChange(t) {
          this.value = t.checked ? 1 : 0, this.dispatchEvent(new InputEvent("input", { detail: this.value }));
        }
        renderSVG() {
          return O`<svg
      width="8.5mm"
      height="9.23mm"
      version="1.1"
      viewBox="0 0 8.5 9.23"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
      @click="${this.onClick}"
    >
      <defs>
        <radialGradient
          id="a"
          cx="9.33"
          cy="122"
          r="4.25"
          gradientTransform="matrix(1.75 -.511 .28 .959 -41.2 8.15)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#808080" offset="0" />
          <stop stop-color="#b5b5b5" offset="1" />
        </radialGradient>
      </defs>
      <g fill="#aaa" stroke-width=".0673">
        <rect x="4" y="5" width=".5" height="4.2" rx=".25" ry=".25" />
        <rect x="1.54" y="5" width=".5" height="4.2" rx=".25" ry=".25" />
        <rect x="6.5" y="5" width=".5" height="4.2" rx=".25" ry=".25" />
      </g>
      <path
        id="handle"
        d="m2.74 0.128 0.145-0.128 0.177 0.0725 0.174-0.0725 0.151 0.0725 0.154-0.0725 0.151 0.0725 0.128-0.0725 0.134 0.0725 0.123-0.0725 0.145 0.128 2e-5 2h-1.48z"
        stroke-width=".0623"
      />
      <rect x="0" y="2.06" width="8.5" height="3.48" fill="url(#a)" stroke-width=".0548" />
      <rect x=".0322" y="4.74" width="1.55" height=".805" stroke-width=".0637" />
      <rect x="6.95" y="4.74" width="1.55" height=".805" stroke-width=".0637" />
      <rect x="2.55" y="4.74" width="3.47" height=".805" stroke-width=".0955" />
    </svg>`;
        }
        render() {
          let { value: t } = this;
          return O`
      <input
        tabindex="0"
        type="checkbox"
        class="hide-input"
        .checked=${t}
        @input="${(s) => this.onValueChange(s.target)}"
      />
      ${this.renderSVG()}
    `;
        }
      };
      Va([N()], o1.prototype, "value", void 0);
      o1 = Va([I("wokwi-slide-switch")], o1);
    });
    var wr, ln, Ha = F(() => {
      g();
      R();
      ee();
      we();
      wr = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, ln = class extends T {
        constructor() {
          super(...arguments), this.ledPower = false, this.ledSignal = false, this.pinInfo = [{ name: "AOUT", y: 11, x: 0, number: 1, signals: [] }, { name: "GND", y: 20.5, x: 0, number: 2, signals: [ge()] }, { name: "VCC", y: 30.5, x: 0, number: 3, signals: [xe()] }, { name: "DOUT", y: 40.5, x: 0, number: 4, signals: [] }];
        }
        render() {
          let { ledPower: t, ledSignal: s } = this;
          return O`
      <svg
        width="35.211mm"
        height="13.346mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 133 50.4"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <pattern id="pin-pattern" height="3.6" width="14" patternUnits="userSpaceOnUse">
            <path
              d="m5.09 1.3c0-0.618-0.502-1.12-1.12-1.12h-3.97v2.6h3.97c0.618 0 1.12-0.502 1.12-1.12z"
              fill="#eaecec"
            />
            <path
              d="m5.09 1.3c0-0.297-0.118-0.582-0.328-0.792-0.211-0.21-0.496-0.328-0.793-0.328h-1.14v2.6h1.14c0.297 0 0.582-0.118 0.793-0.328 0.21-0.21 0.328-0.495 0.328-0.793z"
              fill="#adafb0"
            />
          </pattern>
          <g id="header-pin">
            <path d="m3.4 1.8v-6.55h-6.55v6.55z" fill="#433b38" />
            <path
              d="m0 0c0.382 0 0.748-0.152 1.02-0.422 0.27-0.27 0.421-0.637 0.421-1.02s-0.151-0.748-0.421-1.02c-0.271-0.27-0.637-0.422-1.02-0.422h-26.1c-0.233 0-0.423 0.19-0.423 0.424v2.04c0 0.233 0.19 0.423 0.423 0.423h26.1z"
              fill="#9f9f9f"
            />
          </g>
        </defs>

        <!-- Board -->
        <path
          d="m133 8.69v-8.69h-113v50.4h113v-8.69h-10.9c-0.444 0-0.804-0.36-0.804-0.804v-31.5c0-0.444 0.36-0.804 0.804-0.804zm-84.3 8.1c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#931917"
        />

        <!-- Chip  -->
        <rect transform="translate(87,26)" width="5" height="14.5" fill="url(#pin-pattern)" />
        <rect
          transform="translate(74,40) rotate(180)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />

        <rect x="73.5" y="25.2" width="13.9" height="15.6" fill="#3b3838" />
        <path
          d="m88.7 40.9v3.24h-6.63c0-1.02-0.721-1.85-1.61-1.85s-1.61 0.827-1.61 1.85h-6.62v-3.24"
          fill="none"
          stroke="#fff"
          stroke-width=".4px"
        />
        <path d="m72.2 25.2v-1.74h16.5v1.74" fill="none" stroke="#fff" stroke-width=".4px" />

        <!-- PCB pins -->
        <path d="m31 44.6v-38h-8.39v38z" fill="none" stroke="#fff" stroke-width=".4px" />
        <use xlink:href="#header-pin" x="26.6" y="12.4" />
        <use xlink:href="#header-pin" x="26.6" y="22.1" />
        <use xlink:href="#header-pin" x="26.6" y="31.9" />
        <use xlink:href="#header-pin" x="26.6" y="41.6" />

        <path
          d="m48.8 13.9c6.24 0 11.3 5.07 11.3 11.3 0 6.24-5.07 11.3-11.3 11.3s-11.3-5.07-11.3-11.3c0-6.24 5.07-11.3 11.3-11.3zm0 2.88c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#d6d6d2"
        />
        <rect x="65.3" y="2.76" width="28.2" height="14.2" fill="#4875ce" />
        <path
          d="m94.9 2.1c0-0.221-0.179-0.4-0.4-0.4h-30.1c-0.221 0-0.4 0.179-0.4 0.4v15.5c0 0.221 0.179 0.4 0.4 0.4h30.1c0.221 0 0.4-0.179 0.4-0.4zm-0.4 0h-30.1v15.5h30.1z"
          fill="#fff"
        />
        <circle cx="69.9" cy="6.54" r="2.31" fill="#f1d99f" />
        <path
          d="m69.3 4.34c0.196-0.066 0.405-0.096 0.622-0.096 0.216 0 0.426 0.03 0.622 0.096v4.42c-0.196 0.066-0.406 0.096-0.622 0.096-0.217 0-0.426-0.03-0.622-0.096z"
          fill="#a4987a"
        />

        <!-- LEDs -->
        <rect
          x="50.5"
          y="1.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="2.12" width="3.98" height="3.28" fill="#f1d99f" />

        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${t && q`<circle cx="56" cy="4" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}

        <rect
          x="50.5"
          y="44.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="45.1" width="3.98" height="3.28" fill="#f1d99f" />

        ${s && q`<circle cx="56" cy="47" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- Resistors -->
        <rect
          x="32.3"
          y="1.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="2.52" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="1.92"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="2.64" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="3.05" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="43.9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="44.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="45" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="9.72" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="10.1" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="36.8"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="37.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="38" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="32.3"
          y="44.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="45.5" width="3.97" height="2.47" fill="#171514" />

        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px">
          <tspan x="33.049" y="12.085">AO</tspan>
          <tspan x="33.049" y="41.951">DO</tspan>
          <tspan x="33.049" y="22.067">G</tspan>
          <tspan x="32.964001" y="32.418999" font-size="5.25px">+</tspan>
          <tspan x="52.675778" y="9.31008">PWR</tspan>
          <tspan x="52.675778" y="13.100851">LED</tspan>
          <tspan x="52.675778" y="40">DO</tspan>
          <tspan x="52.675778" y="43.4">LED</tspan>
        </text>

        <path
          d="m110 24.7c0-1.29-1.05-2.34-2.34-2.34h-1e-3c-1.29 0-2.34 1.05-2.34 2.34v0.989c0 1.3 1.05 2.34 2.34 2.34h1e-3c1.29 0 2.34-1.05 2.34-2.34v-0.989z"
          fill="#f8f3e9"
        />
        <circle cx="108" cy="25.2" r="1.14" fill="#3b3838" />
        <path
          d="m115 6.29c1.29 0 2.34-1.05 2.34-2.34v-1e-3c0-1.29-1.05-2.34-2.34-2.34h-0.99c-1.29 0-2.34 1.05-2.34 2.34v1e-3c0 1.29 1.05 2.34 2.34 2.34h0.99z"
          fill="#f8f3e9"
        />
        <path
          d="m116 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m129 47.7c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66 0-0.621-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66 0 0.622 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m128 45.4c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.513-1.14-1.14 0.512-1.14 1.14-1.14 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m129 6.29c0.621 0 1.22-0.247 1.66-0.687 0.439-0.439 0.686-1.04 0.686-1.66v-1e-3c0-0.621-0.247-1.22-0.686-1.66-0.44-0.439-1.04-0.686-1.66-0.686h-3.03c-0.621 0-1.22 0.247-1.66 0.686-0.44 0.44-0.687 1.04-0.687 1.66v1e-3c0 0.621 0.247 1.22 0.687 1.66 0.439 0.44 1.04 0.687 1.66 0.687z"
          fill="#f8f3e9"
        />
        <path
          d="m128 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m117 41.4c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66s-0.247-1.22-0.686-1.66c-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66s0.247 1.22 0.687 1.66c0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#dddcdb"
        />
        <path
          d="m117 9.6c0.621 0 1.22 0.247 1.66 0.686 0.439 0.44 0.686 1.04 0.686 1.66 0 0.621-0.247 1.22-0.686 1.66-0.44 0.44-1.04 0.687-1.66 0.687h-3.03c-0.621 0-1.22-0.247-1.66-0.687-0.44-0.439-0.687-1.04-0.687-1.66 0-0.622 0.247-1.22 0.687-1.66 0.439-0.439 1.04-0.686 1.66-0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m114 11.9c0-0.631-0.512-1.14-1.14-1.14-0.631 0-1.14 0.513-1.14 1.14s0.512 1.14 1.14 1.14c0.632 0 1.14-0.512 1.14-1.14z"
          fill="#3b3838"
        />
        <circle cx="122" cy="23.7" r="11.3" fill="#d6d6d2" />
        <circle cx="122" cy="23.7" r="10.2" fill="#3b3838" />
        <path
          d="m114 39.1c0 0.631-0.512 1.14-1.14 1.14-0.631 0-1.14-0.513-1.14-1.14s0.512-1.14 1.14-1.14c0.632 0 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
      </svg>
    `;
        }
      };
      wr([N()], ln.prototype, "ledPower", void 0);
      wr([N()], ln.prototype, "ledSignal", void 0);
      ln = wr([I("wokwi-small-sound-sensor")], ln);
    });
    var qa, l1, Ua = F(() => {
      g();
      R();
      ee();
      we();
      qa = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, l1 = class extends T {
        static get styles() {
          return re`
      .container {
        position: relative;
      }

      .container > canvas {
        position: absolute;
        left: 11.5px;
        top: 27px;
      }

      .pixelated {
        image-rendering: crisp-edges; /* firefox */
        image-rendering: pixelated; /* chrome/webkit */
      }
    `;
        }
        constructor() {
          super(), this.width = 150, this.height = 116, this.screenWidth = 128, this.screenHeight = 64, this.canvas = void 0, this.ctx = null, this.pinInfo = [{ name: "DATA", x: 36.5, y: 12.5, signals: [ve("SDA")] }, { name: "CLK", x: 45.5, y: 12.5, signals: [ve("SCL")] }, { name: "DC", x: 54.5, y: 12.5, signals: [] }, { name: "RST", x: 64.5, y: 12.5, signals: [] }, { name: "CS", x: 74.5, y: 12.5, signals: [] }, { name: "3V3", x: 83.5, y: 12.5, signals: [{ type: "power", signal: "VCC", voltage: 3.3 }] }, { name: "VIN", x: 93.5, y: 12.5, signals: [{ type: "power", signal: "VCC" }] }, { name: "GND", x: 103.5, y: 12, signals: [{ type: "power", signal: "GND" }] }], this.imageData = new ImageData(this.screenWidth, this.screenHeight);
        }
        redraw() {
          this.ctx?.putImageData(this.imageData, 0, 0);
        }
        initContext() {
          this.canvas = this.shadowRoot?.querySelector("canvas"), this.ctx = this.canvas?.getContext("2d");
        }
        firstUpdated() {
          this.initContext(), this.ctx?.putImageData(this.imageData, 0, 0);
        }
        updated() {
          this.imageData && this.redraw();
        }
        renderSVG() {
          let { width: t, height: s, screenWidth: i, screenHeight: o } = this;
          return O`<svg width="${t}" height="${s}" xmlns="http://www.w3.org/2000/svg">
      <rect stroke="#BE9B72" fill="#025CAF" x=".5" y=".5" width="148" height="114" rx="13" />

      <g transform="translate(6 6)" fill="#59340A" stroke="#BE9B72" stroke-width="0.6px">
        <circle cx="130" cy="6" r="5.5" />
        <circle cx="6" cy="6" r="5.5" />
        <circle cx="130" cy="96" r="5.5" />
        <circle cx="6" cy="96" r="5.5" />
      </g>

      <!-- 128 x 64 screen -->
      <rect x="11.4" y="26" fill="#1A1A1A" width="${i}" height="${o}" />

      <!-- All texts -->
      <text
        fill="#FFF"
        text-anchor="middle"
        font-size="5"
        font-weight="300"
        font-family="monospace"
      >
        <tspan x="37" y="8">Data</tspan>
        <tspan x="56" y="8">SA0</tspan>
        <tspan x="78" y="8">CS</tspan>
        <tspan x="97" y="8">Vin</tspan>
        <tspan x="41" y="23">C1k</tspan>
        <tspan x="53" y="23">DC</tspan>
        <tspan x="64" y="23">Rst</tspan>
        <tspan x="80" y="23">3v3</tspan>
        <tspan x="99" y="23">Gnd</tspan>
      </text>

      <!-- Star -->
      <path
        fill="#FFF"
        d="M115.5 10.06l-1.59 2.974-3.453.464 2.495 2.245-.6 3.229 3.148-1.528 3.148 1.528-.6-3.23 2.495-2.244-3.453-.464-1.59-2.974z"
        stroke="#FFF"
      />

      <!-- PINS -->
      <g transform="translate(33 9)" fill="#9D9D9A" stroke-width="0.4">
        <circle stroke="#262626" cx="70.5" cy="3.5" r="3.5" />
        <circle stroke="#007ADB" cx="60.5" cy="3.5" r="3.5" />
        <circle stroke="#9D5B96" cx="50.5" cy="3.5" r="3.5" />
        <circle stroke="#009E9B" cx="41.5" cy="3.5" r="3.5" />
        <circle stroke="#E8D977" cx="31.5" cy="3.5" r="3.5" />
        <circle stroke="#C08540" cx="21.5" cy="3.5" r="3.5" />
        <circle stroke="#B4AEAB" cx="12.5" cy="3.5" r="3.5" />
        <circle stroke="#E7DBDB" cx="3.5" cy="3.5" r="3.5" />
      </g>
    </svg>`;
        }
        render() {
          let { screenWidth: t, screenHeight: s } = this;
          return O` <div class="container">
      ${this.renderSVG()}
      <canvas width="${t}" height="${s}" class="pixelated"></canvas>
    </div>`;
        }
      };
      qa([N()], l1.prototype, "imageData", void 0);
      l1 = qa([I("wokwi-ssd1306")], l1);
    });
    var an, kr, Bt, Wa = F(() => {
      g();
      R();
      ee();
      _t();
      an = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, kr = 23, Bt = class extends T {
        constructor() {
          super(...arguments), this.angle = 0, this.arrow = "", this.value = "", this.units = "", this.size = kr, this.nemaSpecMap = { 8: { id: 8, frameSize: 20.4, holeRadius: 0.5, shaftRadius: 3.5, cornerRadius: 2.5, cornerOffset: 2.5, bodyRadius: 7.7, textSize: 10, valueYPosition: 16.5, unitsYPosition: 19.7 }, 11: { id: 11, frameSize: 28.2, holeRadius: 1.25, shaftRadius: 5, cornerRadius: 2.5, cornerOffset: 2.5, bodyRadius: 11, textSize: 12, valueYPosition: 21.5, unitsYPosition: 24 }, 14: { id: 14, frameSize: 35.2, holeRadius: 1.5, shaftRadius: 5, cornerRadius: 4.5, cornerOffset: 4.5, bodyRadius: 11, textSize: 14, valueYPosition: 26, unitsYPosition: 32 }, 17: { id: 17, frameSize: 42.3, holeRadius: 1.5, shaftRadius: 5, cornerRadius: 5, cornerOffset: 5.5, bodyRadius: 14, textSize: 16, valueYPosition: 30.5, unitsYPosition: 33.7 }, 23: { id: 23, frameSize: 57.3, holeRadius: 2.5, shaftRadius: 6.35, cornerRadius: 5, cornerOffset: 5.5, bodyRadius: 19.5, textSize: 24, valueYPosition: 41, unitsYPosition: 46 }, 34: { id: 34, frameSize: 86, holeRadius: 3.25, shaftRadius: 14, cornerRadius: 3.25, cornerOffset: 8.4, bodyRadius: 36.5, textSize: 32, valueYPosition: 68, unitsYPosition: 75 } };
        }
        get pinInfo() {
          let t = this.nemaSpecMap[this.size] ?? this.nemaSpecMap[kr], s = (t.frameSize / 2 - 3.75) * 3.78 + 1, i = (t.frameSize + 5) * 3.78;
          return [{ name: "A-", y: i, x: s, number: 1, signals: [] }, { name: "A+", y: i, x: s + 2.54 * 3.78, number: 2, signals: [] }, { name: "B+", y: i, x: s + 5.08 * 3.78, number: 3, signals: [] }, { name: "B-", y: i, x: s + 7.62 * 3.78, number: 4, signals: [] }];
        }
        update(t) {
          t.has("size") && this.dispatchEvent(new CustomEvent("pininfo-change")), super.update(t);
        }
        render() {
          let t = this.nemaSpecMap[this.size] ?? this.nemaSpecMap[kr], s = t.cornerRadius, i = t.holeRadius, o = t.shaftRadius, r = t.frameSize, l = t.cornerOffset, a = t.bodyRadius, h = o / 2, d = r / 2, u = i * 0.9, c = i * 1.1, m = Math.sqrt(0.75 * Math.pow(o, 2));
          return O`<svg
      width="${r + 1}mm"
      height="${r + 5}mm"
      version="1.1"
      viewBox="0 0 ${(1 + r) * 3.78} ${(5 + r) * 3.78}"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <defs>
        <linearGradient
          id="frame-gradient"
          x1="-${r * 0.2}"
          x2="${r * 2}"
          y1="${r}"
          y2="${r}"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#666" offset="0" />
          <stop stop-color="#fff" offset="1" />
        </linearGradient>
        <linearGradient
          id="shaft-gradient"
          x1="0"
          x2="0"
          y1="-5"
          y2="5"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#9d9d9d" offset="0" />
          <stop stop-color="#9d9d9d" stop-opacity="0" offset="1" />
        </linearGradient>
        <linearGradient
          id="body-gradient"
          x1="${r * 0.1}"
          x2="${r * 0.7}"
          y1="${r}"
          y2="${r}"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#9d9d9d" offset="0" />
          <stop stop-color="#fdfafa" offset=".29501" />
          <stop offset="1" stop-color="#2a2a2a" />
        </linearGradient>
      </defs>
      <!-- Body -->
      <g transform="translate(1,1)">
        <g transform="scale(${3.78})">
          <!-- Pins -->
          <path
            id="pin"
            transform="translate(${d - 3.75} ${r})"
            fill="#9f9f9f"
            d="m 0 0 c .5 0 .5 0 .5 .5 v 4.55 c -.5 .5 -.5 .5 -1 0 v -4.5 c 0 -.5 0 -.5 .5 -.5"
          />
          <use xlink:href="#pin" x="2.54" />
          <use xlink:href="#pin" x="5.08" />
          <use xlink:href="#pin" x="7.62" />

          <g stroke-linecap="round" stroke-linejoin="round">
            <rect
              width="${r}"
              height="${r}"
              rx="${s}"
              ry="${s}"
              fill="url(#frame-gradient)"
              stroke="#000"
              stroke-width=".3245"
            />
            <circle cx="${l}" cy="${l}" r="${c}" fill="#666" />
            <circle
              cx="${l}"
              cy="${l}"
              r="${u}"
              fill="#e6e6e6"
            />
            <circle
              cx="${r - l}"
              cy="${l}"
              r="${c}"
              fill="#666"
            />
            <circle
              cx="${r - l}"
              cy="${l}"
              r="${u}"
              fill="#e6e6e6"
            />
            <circle
              cx="${l}"
              cy="${r - l}"
              r="${c}"
              fill="#666"
            />
            <circle
              cx="${l}"
              cy="${r - l}"
              r="${u}"
              fill="#e6e6e6"
            />
            <circle
              cx="${r - l}"
              cy="${r - l}"
              r="${c}"
              fill="#666"
            />
            <circle
              cx="${r - l}"
              cy="${r - l}"
              r="${u}"
              fill="#e6e6e6"
            />
          </g>

          <!-- motor body -->
          <circle
            cx="${d}"
            cy="${d}"
            r="${a}"
            fill="#868686"
            fill-opacity=".89602"
            opacity=".73"
            stroke="url(#body-gradient)"
            stroke-width="1.41429"
          />
          <!-- Rotator -->
          <g>
            <path
              id="arrow-path"
              transform="
                rotate(${this.angle}, ${d},${d}) 
                translate(${d} ${d})"
              fill="${this.arrow || "transparent"}"
              d="m 0 0 l -${o} 0 l ${o} 
                -${d - 3} l ${o} ${d - 3} z"
            />
            <path
              id="shaft-path"
              transform="
                translate(${d}, ${d}) 
                rotate(${this.angle}) 
                translate(0, 0)"
              d="m -${h} -${m} a ${o} ${o} 0 1 0 ${o} 0 z"
              fill="#4d4d4d"
              stroke="url(#shaft-gradient)"
              stroke-width=".57968"
            />
          </g>

          <!-- Text -->
          <text font-family="arial" font-size="14.667px" text-align="center" text-anchor="middle">
            <tspan
              x="${d}"
              y="${t.valueYPosition}"
              font-size="${t.textSize / 3.78}px"
            >
              ${this.value}
            </tspan>
            <tspan
              x="${d}"
              y="${t.unitsYPosition}"
              font-size="${0.7 * t.textSize / 3.78}px"
            >
              ${this.units}
            </tspan>
          </text>
        </g>
      </g>
    </svg>`;
        }
      };
      an([N({ type: Number })], Bt.prototype, "angle", void 0);
      an([N()], Bt.prototype, "arrow", void 0);
      an([N()], Bt.prototype, "value", void 0);
      an([N()], Bt.prototype, "units", void 0);
      an([N()], Bt.prototype, "size", void 0);
      Bt = an([I("wokwi-stepper-motor")], Bt);
    });
    var K3, zs, Xa = F(() => {
      g();
      R();
      ee();
      we();
      K3 = function(n, t, s, i) {
        var o = arguments.length, r = o < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, s) : i, l;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, s, i);
        else for (var a = n.length - 1; a >= 0; a--) (l = n[a]) && (r = (o < 3 ? l(r) : o > 3 ? l(t, s, r) : l(t, s)) || r);
        return o > 3 && r && Object.defineProperty(t, s, r), r;
      }, zs = class extends T {
        constructor() {
          super(...arguments), this.pinInfo = [{ name: "GND", y: 18, x: 88, number: 1, signals: [ge()] }, { name: "VCC", y: 27.8, x: 88, number: 2, signals: [xe()] }, { name: "OUT", y: 37.5, x: 88, number: 3, signals: [] }];
        }
        render() {
          return O`
      <svg
        width="23.4mm"
        height="14.7mm"
        version="1.1"
        viewBox="0 0 88.4 55.6"
        font-family="sans-serif"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m71.2 0h-71.2v55.6h71.2zm-54.1 43.8c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96zm13.8-3.78c2.03 0 3.68 1.7 3.68 3.78s-1.65 3.78-3.68 3.78-3.68-1.7-3.68-3.78 1.65-3.78 3.68-3.78zm0-31.5c2.03 0 3.68 1.7 3.68 3.78 0 2.09-1.65 3.78-3.68 3.78s-3.68-1.7-3.68-3.78c0-2.09 1.65-3.78 3.68-3.78zm-13.8-6.6c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96z"
          fill="#19365e"
        />
        <clipPath id="g">
          <path
            d="m78.1 4.2h-71.2v55.6h71.2zm-54.1 43.8c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96zm13.8-3.78c2.03 0 3.68 1.7 3.68 3.78s-1.65 3.78-3.68 3.78-3.68-1.7-3.68-3.78 1.65-3.78 3.68-3.78zm0-31.5c2.03 0 3.68 1.7 3.68 3.78 0 2.09-1.65 3.78-3.68 3.78s-3.68-1.7-3.68-3.78c0-2.09 1.65-3.78 3.68-3.78zm-13.8-6.6c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#g)">
          <path
            d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            fill="#1b2f4c"
          />
        </g>
        <text
          transform="rotate(-90 31 151)"
          x="132.20"
          y="184.995"
          fill="#fffefe"
          font-size="10.3px"
        >
          s
        </text>
        <g fill="#bbb9b9">
          <ellipse cx="18.5" cy="18.5" rx="5.21" ry="3.44" />
          <ellipse cx="42.3" cy="18.5" rx="5.21" ry="3.44" />
          <ellipse cx="18.5" cy="37.2" rx="5.21" ry="3.44" />
          <ellipse cx="42.3" cy="37.2" rx="5.21" ry="3.44" />
        </g>
        <path d="m57.5 13.5v28.6h8.39v-28.6z" fill="none" stroke="#fff" stroke-width=".9px" />
        <g fill="#29261c">
          <path d="m58.4 34.2v6.55h6.55v-6.55z" />
          <path d="m58.4 24.5v6.55h6.55v-6.55z" />
          <path d="m58.4 14.8v6.56h6.55v-6.56z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m61.9 36.1c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 26.3c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 16.6c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.636-0.422 1.02v1e-3c0 0.382 0.152 0.748 0.422 1.02s0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.189-0.423-0.423-0.423h-26.1z"
          />
        </g>
        <g fill="#0e0f0d" stroke="#bbb9b9" stroke-linejoin="miter" stroke-width="1.83px" r="2.59">
          <circle cx="42.2" cy="18.4" />
          <circle cx="18.4" cy="18.4" />
          <circle cx="18.4" cy="37.1" />
          <circle cx="42.2" cy="37.1" />
        </g>
        <ellipse
          cx="17.1"
          cy="48.7"
          rx="4.82"
          ry="4.96"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.12px"
        />
        <path
          d="m30.8 39.6c-2.26 0-4.1 1.88-4.1 4.21 0 2.33 1.84 4.21 4.1 4.21s4.1-1.88 4.1-4.21c0-2.33-1.84-4.21-4.1-4.21zm0 0.855c1.8 0 3.25 1.51 3.25 3.36s-1.45 3.36-3.25 3.36-3.25-1.51-3.25-3.36 1.45-3.36 3.25-3.36z"
          fill="#bbb9b9"
        />
        <clipPath id="f">
          <path
            d="m37.7 43.8c-2.26 0-4.1 1.88-4.1 4.21 0 2.33 1.84 4.21 4.1 4.21s4.1-1.88 4.1-4.21c0-2.33-1.84-4.21-4.1-4.21zm0 0.855c1.8 0 3.25 1.51 3.25 3.36s-1.45 3.36-3.25 3.36-3.25-1.51-3.25-3.36 1.45-3.36 3.25-3.36z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#f)">
          <path
            d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            fill="#8e8e8e"
          />
        </g>
        <ellipse
          cx="30.8"
          cy="12.3"
          rx="3.68"
          ry="3.78"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width=".86px"
        />
        <ellipse
          cx="17.1"
          cy="6.86"
          rx="4.82"
          ry="4.96"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.12px"
        />
        <path
          d="m24.6 33.6-1.62-1.89s-3.45 2.95-5.16 4.41c-0.251 0.215-0.407 0.521-0.432 0.85-0.026 0.329 0.08 0.655 0.295 0.906v1e-3c0.215 0.25 0.521 0.406 0.85 0.431 0.329 0.026 0.655-0.08 0.906-0.295 1.72-1.47 5.16-4.42 5.16-4.42z"
          fill="#d2d2d2"
        />
        <clipPath id="e">
          <path
            d="m31.5 37.8-1.62-1.89s-3.45 2.95-5.16 4.41c-0.251 0.215-0.407 0.521-0.432 0.85-0.026 0.329 0.08 0.655 0.295 0.906v1e-3c0.215 0.25 0.521 0.406 0.85 0.431 0.329 0.026 0.655-0.08 0.906-0.295 1.72-1.47 5.16-4.42 5.16-4.42z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#e)">
          <path
            d="m31 36.9c-0.189 0.025-0.301 0.185-0.449 0.294-0.418 0.309-0.808 0.635-1.19 0.985-1 0.927-2.03 1.82-3.05 2.73-0.259 0.231-0.576 0.388-0.836 0.617-0.587 0.517-1.13 1.14-1.91 1.35-0.089 0.025-0.25 0.124-0.334 0.124-0.057 0 0.112-6e-3 0.168 0 0.093 9e-3 0.179 0.032 0.275 0.037 0.342 0.017 0.701 0.016 1.04-5e-3 0.994-0.062 2.05-0.419 3.01-0.675 1.54-0.411 2.9-1.01 4.09-2.12 0.52-0.486 0.938-1.08 1.38-1.64 0.582-0.723 1.1-1.47 1.41-2.35 0.018-0.052-0.326-0.106-0.365-0.114-0.472-0.095-0.911-0.123-1.4-0.123-0.655 0-1.44 0.626-2 0.894-0.412 0.196-1.25 0.443-1.56 0.866"
            fill="#ececec"
          />
        </g>
        <g transform="translate(-6.88 -4.2)">
          <path d="m56.6 33.8v10.9h3.6v-10.9z" fill="#bbb9b9" />
          <path d="m56.5 36.5v5.5h3.85v-5.5z" fill="#29261c" />
        </g>
        <g transform="translate(-6.88 -4.2)">
          <path d="m56.6 19.7v10.9h3.6v-10.9z" fill="#bbb9b9" />
          <clipPath id="d">
            <path d="m56.6 19.7v10.9h3.6v-10.9z" />
          </clipPath>
          <g clip-path="url(#d)">
            <path
              d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
              fill="#9c9b9b"
            />
          </g>
          <path d="m56.5 22.4v5.5h3.85v-5.5z" fill="#29261c" />
          <clipPath id="c">
            <path d="m56.5 22.4v5.5h3.85v-5.5z" />
          </clipPath>
          <g clip-path="url(#c)">
            <path
              d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            />
          </g>
        </g>
        <path
          d="m54.7 28.6v12.9h-6.3v-12.9z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".49px"
        />
        <path d="m48.2 14.3v13.4h6.79v-13.4zm0.489 5.11v-4.62h5.81v4.62 7.76h-5.81z" fill="#fff" />
        <clipPath id="b">
          <path d="m55 18.5v13.4h6.79v-13.4zm0.489 5.11v-4.62h5.81v4.62 7.76h-5.81z" />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#b)">
          <path
            d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            fill="#d4d4d4"
          />
        </g>
        <path
          d="m61.6 10.4v-4.68"
          fill="none"
          stroke="#fffefe"
          stroke-linejoin="miter"
          stroke-width=".85px"
        />
        <g fill="#a19e9e">
          <circle cx="4.64" cy="41.4" r="2.88" />
          <circle cx="4.64" cy="14.2" r="2.88" />
          <circle cx="51.4" cy="8.74" r="2.88" />
          <circle cx="51.4" cy="45.6" r="2.88" />
        </g>
        <g fill="#29261c">
          <circle cx="51.4" cy="45.6" r="1.47" />
          <circle cx="4.64" cy="41.4" r="1.47" />
          <circle cx="4.64" cy="14.2" r="1.47" />
          <circle cx="51.4" cy="8.74" r="1.47" />
        </g>
        <path
          d="m45.4 12.3 1.65 1.86s3.4-3 5.09-4.5c0.247-0.219 0.397-0.527 0.417-0.857 0.02-0.329-0.091-0.653-0.31-0.901h-1e-3c-0.218-0.247-0.527-0.398-0.856-0.418-0.33-0.02-0.654 0.092-0.901 0.311-1.69 1.5-5.09 4.5-5.09 4.5z"
          fill="#d2d2d2"
        />
        <clipPath id="a">
          <path
            d="m52.2 16.5 1.65 1.86s3.4-3 5.09-4.5c0.247-0.219 0.397-0.527 0.417-0.857 0.02-0.329-0.091-0.653-0.31-0.901h-1e-3c-0.218-0.247-0.527-0.398-0.856-0.418-0.33-0.02-0.654 0.092-0.901 0.311-1.69 1.5-5.09 4.5-5.09 4.5z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#a)">
          <path
            d="m52.8 17.4c0.188-0.028 0.297-0.19 0.444-0.302 0.413-0.316 0.797-0.648 1.17-1 0.986-0.943 2-1.86 3-2.78 0.255-0.235 0.569-0.398 0.825-0.63 0.579-0.527 1.11-1.16 1.89-1.38 0.088-0.026 0.248-0.127 0.332-0.129 0.057-1e-3 -0.112 8e-3 -0.168 3e-3 -0.093-7e-3 -0.18-0.03-0.276-0.033-0.342-0.011-0.701-4e-3 -1.04 0.023-0.993 0.079-2.04 0.453-2.99 0.725-1.53 0.437-2.89 1.06-4.05 2.19-0.512 0.494-0.92 1.1-1.36 1.66-0.569 0.733-1.08 1.49-1.37 2.37-0.017 0.053 0.328 0.101 0.367 0.108 0.474 0.088 0.913 0.107 1.4 0.099 0.654-0.011 1.42-0.649 1.98-0.927"
            fill="#ececec"
          />
        </g>
        <path
          d="m42.2 6.32c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.256 0.299 0.706 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.256 0.334-0.705 0.078-1-1.83-2.14-8.55-9.99-10.4-12.1z"
          fill="#4a91ce"
        />
      </svg>
    `;
        }
      };
      zs = K3([I("wokwi-tilt-switch")], zs);
    });
    var Ka = {};
    Pr(Ka, { AnalogJoystickElement: () => t0, ArduinoMegaElement: () => vt, ArduinoNanoElement: () => wt, ArduinoUnoElement: () => kt, BiaxialStepperElement: () => rt, BigSoundSensorElement: () => Y0, BuzzerElement: () => Jn, Dht22Element: () => Z1, DipSwitch8Element: () => Zn, Ds1307Element: () => Q1, ESP32DevkitV1Element: () => J0, FlameSensorElement: () => Z0, FranzininhoElement: () => s0, GasSensorElement: () => Q0, HCSR04Element: () => R1, HX711Element: () => Rn, HeartBeatSensorElement: () => es, ILI9341Element: () => R0, IRReceiverElement: () => ts, IRRemoteElement: () => ns, KS2EMDC5Element: () => rs, KY040Element: () => k0, LCD1602Element: () => Fe, LCD2004Element: () => as, LEDElement: () => Ct, LEDRingElement: () => i0, LedBarGraphElement: () => $0, MPU6050Element: () => n1, MembraneKeypadElement: () => C0, MicrosdCardElement: () => us, NTCTemperatureSensorElement: () => xs, NanoRP2040ConnectElement: () => Lt, NeoPixelElement: () => S0, NeopixelMatrixElement: () => St, PIRMotionSensorElement: () => bs, PhotoresistorSensorElement: () => nn, PotentiometerElement: () => Et, Pushbutton6mmElement: () => r0, PushbuttonElement: () => o0, RGBLedElement: () => D0, ResistorElement: () => r1, RotaryDialerElement: () => Ss, SSD1306Element: () => l1, ServoElement: () => P0, SevenSegmentElement: () => it, SlidePotentiometerElement: () => It, SlideSwitchElement: () => o1, SmallSoundSensorElement: () => ln, StepperMotorElement: () => Bt, TiltSwitchElement: () => zs, fontA00: () => ls, fontA02: () => ca });
    var Ya = F(() => {
      g();
      tl();
      Ml();
      Al();
      Dl();
      Pl();
      _l();
      Ll();
      Il();
      jl();
      Fl();
      Gl();
      Hl();
      ql();
      Ul();
      Wl();
      Xl();
      Kl();
      Yl();
      Zl();
      Ql();
      Rl();
      ea();
      ra();
      oa();
      dr();
      cr();
      ha();
      da();
      pa();
      ma();
      ua();
      fa();
      ga();
      xa();
      ba();
      va();
      wa();
      ka();
      $a();
      Na();
      Ma();
      Aa();
      Da();
      _a();
      Oa();
      Ba();
      ja();
      Fa();
      Ga();
      Ha();
      Ua();
      Wa();
      Xa();
    });
    g();
    var i2 = ie(Tr()), zt = ie(le());
    g();
    var z1 = ie(le());
    g();
    var Br = ie(Ir()), j = Br.default, ze = new Map(j.articles.map((n) => [n.id, n])), ut = new Map(j.columns.map((n) => [n.id, n])), a0 = new Map(j.terms.map((n) => [n.id, n])), _0 = (n) => j.articles.filter((t) => t.column === n), c0 = { tutorial: "教程", example: "范例工程", note: "知识点", case: "项目拆解" }, Ve = (n) => (n.kind === "example" ? "/x/" : "/a/") + n.id;
    g();
    var m1 = ie(le()), _s = (0, m1.createContext)(null);
    function Se() {
      let n = (0, m1.useContext)(_s);
      if (!n) throw new Error("缺少 NavContext");
      return n;
    }
    function D(n) {
      let { Link: t } = Se();
      return e.createElement(t, { ...n });
    }
    g();
    var O0 = ie(le()), Os = new EventTarget();
    function jr(n, t) {
      try {
        let s = localStorage.getItem("vckb:" + n);
        return s ? JSON.parse(s) : t;
      } catch {
        return t;
      }
    }
    function Z(n, t) {
      let [s, i] = (0, O0.useState)(t);
      (0, O0.useEffect)(() => {
        let r = () => i(jr(n, t));
        return r(), Os.addEventListener(n, r), () => Os.removeEventListener(n, r);
      }, [n]);
      let o = (0, O0.useCallback)((r) => {
        let l = typeof r == "function" ? r(jr(n, t)) : r;
        i(l);
        try {
          localStorage.setItem("vckb:" + n, JSON.stringify(l));
        } catch {
        }
        Os.dispatchEvent(new Event(n));
      }, [n]);
      return [s, o];
    }
    var Ke = () => Z("done", {});
    g();
    var nt = ie(le());
    g();
    var u1 = ie(le());
    async function Ts(n, t) {
      let s;
      try {
        s = await fetch(n, t);
      } catch {
        throw new Error("连不上服务器，请检查后端是否已经启动");
      }
      if (s.ok) return s.json();
      let i = await s.json().catch(() => null);
      throw new Error(typeof i?.detail == "string" ? i.detail : s.status === 422 ? "有内容不符合要求，请检查长度和必填项" : `服务器返回了 ${s.status}`);
    }
    var Wr = (n) => ({ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(n) }), u2 = { full: true, submit: async (n) => {
      await Ts("/api/entries", Wr(n));
    }, published: () => Ts("/api/entries"), three: () => Promise.resolve().then(() => (Vr(), Fr)), need: () => Promise.resolve(), pic: (n) => `/pics/${n}`, shot: (n) => `/shots/${n}.webp`, labCode: async () => (await Promise.resolve().then(() => ie(Hr()))).default, exam: async () => (await Promise.resolve().then(() => ie(Ur()))).default, compose: (n) => Ts("/api/compose", Wr({ task: n })) }, Ls = (0, u1.createContext)(u2), ae = () => (0, u1.useContext)(Ls);
    g();
    var f1 = ie(le());
    async function Is(n) {
      try {
        return await navigator.clipboard.writeText(n), true;
      } catch {
        let t = document.createElement("textarea");
        t.value = n, t.style.position = "fixed", t.style.opacity = "0", document.body.appendChild(t), t.select();
        let s = false;
        try {
          s = document.execCommand("copy");
        } catch {
          s = false;
        }
        return t.remove(), s;
      }
    }
    function oe({ text: n, children: t = "复制", className: s = "btn" }) {
      let [i, o] = (0, f1.useState)(""), r = (0, f1.useRef)(void 0);
      return e.createElement("button", { type: "button", className: s, onClick: async () => {
        o(await Is(typeof n == "function" ? n() : n) ? "ok" : "no"), clearTimeout(r.current), r.current = setTimeout(() => o(""), 1800);
      } }, e.createElement("span", { "aria-live": "polite" }, i === "ok" ? "已复制" : i === "no" ? "没能复制，请手动选中" : t));
    }
    function Oe({ title: n, lead: t }) {
      return e.createElement("header", { className: "card phead" }, e.createElement("h1", null, n), e.createElement("p", null, t));
    }
    g();
    var h0 = [{ id: "cents", lv: "入门", t: "金额相加不出错", d: "输入一组以元为单位的字符串，返回总和，保留两位小数的字符串。不能用浮点数直接相加。", fn: "total", start: `function total(list) {
  // 例如 total(["0.1", "0.2"]) 应该得到 "0.30"
}`, tests: [[[["0.1", "0.2"]], "0.30"], [[["1204.50", "33.8", "99"]], "1337.30"], [[[]], "0.00"], [[["0.07", "0.01"]], "0.08"]], hint: "先全部换算成整数分。Math.round 能修掉乘 100 时的误差。", sol: `function total(list) {
  const cents = list.reduce((s, x) => s + Math.round(Number(x) * 100), 0);
  return (cents / 100).toFixed(2);
}`, why: "0.1 + 0.2 在电脑里不等于 0.3。所有和钱有关的程序都用整数分。" }, { id: "dedupe", lv: "入门", t: "去重并保持顺序", d: "输入对象数组，按 id 去重，保留第一次出现的那个，顺序不变。", fn: "unique", start: `function unique(rows) {

}`, tests: [[[[{ id: 1, n: "a" }, { id: 2, n: "b" }, { id: 1, n: "c" }]], [{ id: 1, n: "a" }, { id: 2, n: "b" }]], [[[]], []], [[[{ id: "1" }, { id: 1 }]], [{ id: "1" }, { id: 1 }]]], hint: "用一个 Set 记住见过的 id。", sol: `function unique(rows) {
  const seen = new Set();
  return rows.filter((r) => !seen.has(r.id) && seen.add(r.id));
}`, why: "两层循环是平方级，一万条就要一亿次；用 Set 只走一遍。" }, { id: "group", lv: "入门", t: "按类别汇总", d: "输入 {type, amount} 数组，返回每类的合计，按合计从大到小排成 [类别, 合计]；合计相同按类别名称排序。", fn: "summary", start: `function summary(rows) {

}`, tests: [[[[{ type: "吃", amount: 30 }, { type: "行", amount: 50 }, { type: "吃", amount: 40 }]], [["吃", 70], ["行", 50]]], [[[{ type: "b", amount: 1 }, { type: "a", amount: 1 }]], [["a", 1], ["b", 1]]], [[[]], []]], hint: "先用 Map 累加，再排序。排序函数要处理相等的情况。", sol: `function summary(rows) {
  const m = new Map();
  for (const r of rows) m.set(r.type, (m.get(r.type) ?? 0) + r.amount);
  return [...m].sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1));
}`, why: "排序不处理相等，结果就会时对时错，测试也会偶尔失败。" }, { id: "brackets", lv: "进阶", t: "括号是否配对", d: "判断字符串里的 ()[]{} 是否正确配对，其他字符忽略。", fn: "balanced", start: `function balanced(s) {

}`, tests: [[["a(b[c]{d})"], true], [["(]"], false], [["(()"], false], [[""], true], [["}{"], false]], hint: "遇到左括号入栈，遇到右括号看栈顶是不是对应的那个。", sol: `function balanced(s) {
  const pair = { ')': '(', ']': '[', '}': '{' }, stack = [];
  for (const c of s) {
    if ('([{'.includes(c)) stack.push(c);
    else if (pair[c] && stack.pop() !== pair[c]) return false;
  }
  return stack.length === 0;
}`, why: "最后一行最容易漏：左括号多了，循环里发现不了。" }, { id: "page", lv: "进阶", t: "算出要显示哪些页码", d: '当前第 cur 页，共 all 页。始终显示首页、末页、当前页和它左右各一页，中间断开处放 "…"。', fn: "pages", start: `function pages(cur, all) {
  // pages(5, 10) → [1, "…", 4, 5, 6, "…", 10]
}`, tests: [[[5, 10], [1, "…", 4, 5, 6, "…", 10]], [[1, 1], [1]], [[2, 5], [1, 2, 3, "…", 5]], [[3, 5], [1, 2, 3, 4, 5]], [[10, 10], [1, "…", 9, 10]]], hint: "先收集要显示的页码并排序，再看相邻两个是不是差 1。", sol: `function pages(cur, all) {
  const set = [...new Set([1, cur - 1, cur, cur + 1, all])].filter((p) => p >= 1 && p <= all).sort((a, b) => a - b), out = [];
  set.forEach((p, i) => { if (i && p - set[i - 1] > 1) out.push('…'); out.push(p); });
  return out;
}`, why: "边界全在首尾两端。先收集再处理，比写一堆 if 不容易错。" }, { id: "retry", lv: "进阶", t: "重试的等待时间", d: "第 n 次失败后（从 1 开始）等 first × 2^(n−1) 毫秒，不超过 most。返回前 times 次的等待时间。", fn: "waits", start: `function waits(first, most, times) {

}`, tests: [[[100, 1e3, 5], [100, 200, 400, 800, 1e3]], [[500, 500, 3], [500, 500, 500]], [[1, 1e6, 0], []]], hint: "Math.min 封顶。", sol: `function waits(first, most, times) {
  return Array.from({ length: times }, (_, i) => Math.min(first * 2 ** i, most));
}`, why: "不封顶，第 20 次要等一百多小时；不加倍，刚恢复的服务会再次被压垮。真实系统还要加一点随机。" }, { id: "lru", lv: "深入", t: "最近最少使用缓存", d: '写一个函数，输入容量和操作列表 ["put",键,值] 或 ["get",键]，返回每次 get 的结果，没有则为 null。满了淘汰最久没用的，读取也算使用。', fn: "lru", start: `function lru(size, ops) {

}`, tests: [[[2, [["put", "a", 1], ["put", "b", 2], ["get", "a"], ["put", "c", 3], ["get", "b"], ["get", "a"], ["get", "c"]]], [1, null, 1, 3]], [[1, [["put", "a", 1], ["put", "a", 2], ["get", "a"]]], [2]], [[2, [["get", "x"]]], [null]]], hint: "JavaScript 的 Map 会记住插入顺序。先删再插，就排到了最后。", sol: `function lru(size, ops) {
  const m = new Map(), out = [];
  for (const [op, k, v] of ops) {
    if (op === 'get') {
      if (!m.has(k)) { out.push(null); continue; }
      const x = m.get(k); m.delete(k); m.set(k, x); out.push(x);
    } else {
      m.delete(k); m.set(k, v);
      if (m.size > size) m.delete(m.keys().next().value);
    }
  }
  return out;
}`, why: "更新已有的键也要移到最后，这是最常漏掉的一种情况。" }, { id: "topo", lv: "深入", t: "排出任务顺序", d: "输入任务数 n 和依赖 [先, 后] 列表，返回一个可行顺序；有多个可选时选编号小的。有循环返回 []。", fn: "plan", start: `function plan(n, deps) {
  // 任务编号 0 到 n-1
}`, tests: [[[3, [[0, 1], [1, 2]]], [0, 1, 2]], [[3, [[2, 0]]], [1, 2, 0]], [[2, [[0, 1], [1, 0]]], []], [[1, []], [0]]], hint: "每次取入度为 0 的最小编号，取走后把它指向的任务入度减 1。", sol: `function plan(n, deps) {
  const indeg = Array(n).fill(0), next = Array.from({ length: n }, () => []), out = [];
  for (const [a, b] of deps) { next[a].push(b); indeg[b]++; }
  const ready = indeg.map((d, i) => (d ? -1 : i)).filter((i) => i >= 0);
  while (ready.length) {
    ready.sort((a, b) => a - b);
    const x = ready.shift(); out.push(x);
    for (const y of next[x]) if (--indeg[y] === 0) ready.push(y);
  }
  return out.length === n ? out : [];
}`, why: "排不满 n 个就说明有环。软件构建、课程先修、本站的排期工具都用它。" }, { id: "fix-page", bug: true, lv: "入门", t: "修缺陷：最后一页总是少数据", d: "返回第 page 页（从 1 开始）的内容和总页数。用户反馈：25 条数据、每页 10 条时，看不到第 3 页。", fn: "paginate", start: `function paginate(rows, page, size) {
  const pages = Math.floor(rows.length / size);
  const start = page * size;
  return { pages, rows: rows.slice(start, start + size) };
}`, tests: [[[[1, 2, 3, 4, 5], 1, 2], { pages: 3, rows: [1, 2] }], [[[1, 2, 3, 4, 5], 3, 2], { pages: 3, rows: [5] }], [[[], 1, 10], { pages: 0, rows: [] }], [[[1, 2], 1, 2], { pages: 1, rows: [1, 2] }]], hint: "两处：页数该向上还是向下取整？第 1 页应该从下标几开始？", sol: `function paginate(rows, page, size) {
  const pages = Math.ceil(rows.length / size);
  const start = (page - 1) * size;
  return { pages, rows: rows.slice(start, start + size) };
}`, why: "从 0 开始还是从 1 开始，是最常见的缺陷来源。接口文档里要写明。" }, { id: "fix-sort", bug: true, lv: "入门", t: "修缺陷：价格排序乱了", d: "按价格从低到高排序，不要改动传进来的数组。用户反馈：100 元排在 9 元前面，而且刷新后原列表也乱了。", fn: "byPrice", start: `function byPrice(list) {
  return list.sort();
}`, tests: [[[[9, 100, 25]], [9, 25, 100]], [[[3]], [3]], [[[10, 9, 2, 33]], [2, 9, 10, 33]]], hint: "sort 默认按文字比较。另外它会直接改原数组。", sol: `function byPrice(list) {
  return [...list].sort((a, b) => a - b);
}`, why: '默认按字符串排，"100" 小于 "9"。直接改传进来的数据，会在别处引发很难查的问题。' }, { id: "fix-stock", bug: true, lv: "进阶", t: "修缺陷：退款金额不对", d: "订单由多件商品组成，用了一张满减券。退其中一件时，按比例分摊优惠，返回该退多少分（四舍五入）。用户反馈：退款退多了。", fn: "refund", start: `function refund(items, coupon, i) {
  // items: [{ price: 单价(分), n: 数量 }]，coupon: 优惠(分)，i: 退第几种(全部数量)
  return items[i].price - coupon;
}`, tests: [[[[{ price: 1e3, n: 1 }, { price: 3e3, n: 1 }], 400, 0], 900], [[[{ price: 1e3, n: 2 }], 500, 0], 1500], [[[{ price: 999, n: 1 }, { price: 1, n: 1 }], 0, 1], 1], [[[{ price: 500, n: 3 }, { price: 500, n: 1 }], 200, 1], 450]], hint: "先算这种商品的小计（单价乘数量），再按它占总价的比例分摊优惠。", sol: `function refund(items, coupon, i) {
  const total = items.reduce((s, x) => s + x.price * x.n, 0);
  const part = items[i].price * items[i].n;
  return Math.round(part - (coupon * part) / total);
}`, why: "漏了数量，也漏了分摊。涉及钱的代码，先用两三个手算的例子当测试。" }, { id: "fix-async", bug: true, lv: "进阶", t: "修缺陷：缓存返回了别人的数据", d: '给函数加缓存：同样的参数只算一次。返回 [结果列表, 实际计算次数]。用户反馈：("1","23") 和 ("12","3") 得到了同一个结果。', fn: "cached", start: `function cached(calls) {
  let n = 0;
  const slow = (a, b) => { n++; return a + '-' + b; };
  const memo = {};
  const f = (a, b) => {
    const key = a + b;
    if (!memo[key]) memo[key] = slow(a, b);
    return memo[key];
  };
  return [calls.map(([a, b]) => f(a, b)), n];
}`, tests: [[[[["1", "23"], ["12", "3"]]], [["1-23", "12-3"], 2]], [[[["a", "b"], ["a", "b"]]], [["a-b", "a-b"], 1]], [[[["", "x"], ["x", ""]]], [["-x", "x-"], 2]]], hint: "两组不同的参数拼成了同一个键。", sol: `function cached(calls) {
  let n = 0;
  const slow = (a, b) => { n++; return a + '-' + b; };
  const memo = new Map();
  const f = (a, b) => {
    const key = JSON.stringify([a, b]);
    if (!memo.has(key)) memo.set(key, slow(a, b));
    return memo.get(key);
  };
  return [calls.map(([a, b]) => f(a, b)), n];
}`, why: "缓存键必须能唯一代表参数。真实系统里漏了用户编号，就会把甲的数据给乙看。" }, { id: "fix-date", bug: true, lv: "进阶", t: "修缺陷：会员到期日算错", d: "从 [年, 月, 日] 加 n 个月，月份从 1 开始。如果那个月没有这一天，就取月底。用户反馈：1 月 31 日开通一个月，到期日变成了 3 月 3 日。", fn: "addMonths", start: `function addMonths([y, m, d], n) {
  const t = new Date(Date.UTC(y, m - 1 + n, d));
  return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()];
}`, tests: [[[[2026, 1, 31], 1], [2026, 2, 28]], [[[2028, 1, 31], 1], [2028, 2, 29]], [[[2026, 11, 15], 3], [2027, 2, 15]], [[[2026, 3, 31], 1], [2026, 4, 30]]], hint: "先算出目标月有多少天：下个月的第 0 天就是这个月的最后一天。", sol: `function addMonths([y, m, d], n) {
  const last = new Date(Date.UTC(y, m + n, 0)).getUTCDate();
  const t = new Date(Date.UTC(y, m - 1 + n, Math.min(d, last)));
  return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()];
}`, why: "日期里藏着闰年、月底、时区。能用成熟的库就不要自己写，但要知道坑在哪。" }, { id: "merge", lv: "进阶", t: "合并时间段", d: "输入若干 [开始, 结束]，把有重叠或首尾相接的合并，按开始时间排序。", fn: "merge", start: `function merge(list) {

}`, tests: [[[[[1, 3], [2, 6], [8, 10]]], [[1, 6], [8, 10]]], [[[[5, 6], [1, 5]]], [[1, 6]]], [[[]], []], [[[[1, 10], [2, 3]]], [[1, 10]]]], hint: "先按开始排序，再和结果里最后一段比较。结束时间要取较大的那个。", sol: `function merge(list) {
  const out = [];
  for (const [a, b] of [...list].sort((x, y) => x[0] - y[0])) {
    const t = out[out.length - 1];
    if (t && a <= t[1]) t[1] = Math.max(t[1], b);
    else out.push([a, b]);
  }
  return out;
}`, why: "最常漏的是后一段被前一段完全包住。会议室预定、日志去重都用得上。" }, { id: "window", lv: "进阶", t: "最长不重复子串", d: "返回字符串里最长的、没有重复字符的一段有多长。", fn: "longest", start: `function longest(s) {

}`, tests: [[["abcabcbb"], 3], [["bbbb"], 1], [[""], 0], [["abba"], 2], [["pwwkew"], 3]], hint: "用左右两个位置围成窗口。遇到重复字符时，左边只能往右走，不能往回退。", sol: `function longest(s) {
  const at = new Map(); let l = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    if (at.has(s[r])) l = Math.max(l, at.get(s[r]) + 1);
    at.set(s[r], r);
    best = Math.max(best, r - l + 1);
  }
  return best;
}`, why: '"abba" 专门抓左边界往回退的错误。' }, { id: "debounce", lv: "进阶", t: "限流：每个用户每分钟最多几次", d: "输入上限 max 和按时间排好的请求 [[用户, 秒], ...]，返回每个请求是否放行。窗口是最近 60 秒（不含整 60 秒之前的那次），被拒绝的不计数。", fn: "limit", start: `function limit(max, reqs) {

}`, tests: [[[2, [["a", 0], ["a", 10], ["a", 20], ["b", 20], ["a", 60], ["a", 61]]], [true, true, false, true, true, false]], [[1, []], []], [[1, [["a", 0], ["a", 59], ["a", 60]]], [true, false, true]]], hint: "每个用户存一个放行时间的列表，先去掉 60 秒之前的，再看还剩几个。", sol: `function limit(max, reqs) {
  const seen = new Map();
  return reqs.map(([u, t]) => {
    const q = (seen.get(u) ?? []).filter((x) => x > t - 60);
    const ok = q.length < max;
    if (ok) q.push(t);
    seen.set(u, q);
    return ok;
  });
}`, why: "固定按整分钟清零的写法，会在分钟交界处放过两倍的请求。" }, { id: "path", lv: "进阶", t: "整理路径", d: "把含有 . 和 .. 的绝对路径化简。不能跳出根目录。", fn: "clean", start: `function clean(path) {
  // clean("/a/./b/../c") → "/a/c"
}`, tests: [[["/a/./b/../c"], "/a/c"], [["/../../x"], "/x"], [["/"], "/"], [["/a//b/"], "/a/b"], [["/a/.."], "/"]], hint: "按 / 切开，用栈：普通名字入栈，.. 出栈，空和 . 跳过。", sol: `function clean(path) {
  const s = [];
  for (const x of path.split('/')) {
    if (x === '..') s.pop();
    else if (x && x !== '.') s.push(x);
  }
  return '/' + s.join('/');
}`, why: "文件下载接口不做这一步，就可能被人用 ../../ 读到系统文件。" }, { id: "diff", lv: "深入", t: "找出两份列表的差别", d: "比较旧、新两个对象数组，按 id 返回 { added, removed, changed }，都只放 id，按各自在数组里的顺序。内容用 JSON 比较。", fn: "compare", start: `function compare(before, after) {

}`, tests: [[[[{ id: 1, v: "a" }, { id: 2, v: "b" }], [{ id: 2, v: "B" }, { id: 3, v: "c" }]], { added: [3], removed: [1], changed: [2] }], [[[], []], { added: [], removed: [], changed: [] }], [[[{ id: 1, v: 1 }], [{ id: 1, v: 1 }]], { added: [], removed: [], changed: [] }]], hint: "把旧列表放进 Map。遍历新列表时能判断新增和修改，剩下的就是删除。", sol: `function compare(before, after) {
  const old = new Map(before.map((x) => [x.id, x])), now = new Set(after.map((x) => x.id)), added = [], changed = [];
  for (const x of after) {
    if (!old.has(x.id)) added.push(x.id);
    else if (JSON.stringify(old.get(x.id)) !== JSON.stringify(x)) changed.push(x.id);
  }
  return { added, removed: before.filter((x) => !now.has(x.id)).map((x) => x.id), changed };
}`, why: "界面更新、数据同步、配置下发，核心都是这一步。" }, { id: "schedule", lv: "深入", t: "最少需要几间会议室", d: "输入若干会议 [开始, 结束]，返回同一时刻最多有几场。一场结束的时刻可以立刻开始下一场。", fn: "rooms", start: `function rooms(list) {

}`, tests: [[[[[0, 30], [5, 10], [15, 20]]], 2], [[[[1, 2], [2, 3]]], 1], [[[]], 0], [[[[1, 5], [1, 5], [1, 5]]], 3]], hint: "把开始记作 +1，结束记作 −1，按时间排。时间相同时，结束要排在前面。", sol: `function rooms(list) {
  const ev = list.flatMap(([a, b]) => [[a, 1], [b, -1]]).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  let now = 0, best = 0;
  for (const [, d] of ev) { now += d; best = Math.max(best, now); }
  return best;
}`, why: "同一时刻先处理结束还是开始，答案会差一。这就是要先写边界测试的原因。" }, { id: "template", lv: "深入", t: "安全地填充模板", d: '把 "你好 {name}" 里的占位符换成数据，并对 & < > " 转义。数据里没有的保留原样。', fn: "render", start: `function render(tpl, data) {

}`, tests: [[["你好 {name}", { name: "小林" }], "你好 小林"], [["{x}", { x: '<b>&"' }], "&lt;b&gt;&amp;&quot;"], [["{a}{b}", { a: 0 }], "0{b}"], [["{a}", { a: "{b}", b: 1 }], "{b}"], [["{toString}", {}], "{toString}"]], hint: "用一次 replace 加函数处理，不要循环替换，否则数据里的占位符会被再次替换。判断有没有这个键要用 Object.hasOwn。", sol: `function render(tpl, data) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  return tpl.replace(/\\{(\\w+)\\}/g, (m, k) => Object.hasOwn(data, k) ? String(data[k]).replace(/[&<>"]/g, (c) => map[c]) : m);
}`, why: "五个测试对应五个真实漏洞：不转义会被注入脚本，二次替换和 toString 会泄露不该出现的东西。" }, { id: "graph", lv: "深入", t: "改了这个文件，要重新测试哪些", d: "输入依赖 { 文件: [它用到的文件] } 和改动的文件，返回所有受影响的文件（含自己），按字母排序。依赖可能有环。", fn: "affected", start: `function affected(deps, changed) {

}`, tests: [[[{ app: ["ui", "api"], ui: ["core"], api: ["core"], core: [] }, "core"], ["api", "app", "core", "ui"]], [[{ a: ["b"], b: ["a"] }, "a"], ["a", "b"]], [[{ a: [], b: [] }, "a"], ["a"]]], hint: "先把箭头反过来：谁用到了我。再从改动的文件出发广度优先，记住走过的。", sol: `function affected(deps, changed) {
  const used = {};
  for (const [f, l] of Object.entries(deps)) for (const d of l) (used[d] ??= []).push(f);
  const seen = new Set([changed]), q = [changed];
  while (q.length) for (const f of used[q.shift()] ?? []) if (!seen.has(f)) { seen.add(f); q.push(f); }
  return [...seen].sort();
}`, why: "大公司的自动测试靠它省下九成时间。不记住走过的点，遇到环就停不下来。" }, { id: "csv", lv: "深入", t: "解析一行 CSV", d: "按逗号切开一行，支持双引号包住的字段，里面可以有逗号，两个双引号表示一个双引号。", fn: "csv", start: `function csv(line) {
  // 1,"a,b","他说""好""" → ["1", "a,b", "他说\\"好\\""]
}`, tests: [[["a,b,c"], ["a", "b", "c"]], [['1,"a,b",2'], ["1", "a,b", "2"]], [['"他说""好"""'], ['他说"好"']], [["a,,"], ["a", "", ""]], [[""], [""]]], hint: "逐个字符走，用一个变量记住现在是不是在引号里。引号里遇到两个连着的双引号，当成一个。", sol: `function csv(line) {
  const out = ['']; let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) { if (c !== '"') out[out.length - 1] += c; else if (line[i + 1] === '"') { out[out.length - 1] += '"'; i++; } else q = false; }
    else if (c === '"') q = true;
    else if (c === ',') out.push('');
    else out[out.length - 1] += c;
  }
  return out;
}`, why: '直接 split(",") 是数据导入出错的头号原因。' }], g1 = (n) => n.replace(/(\bfor\s*\((?:[^()]|\([^()]*\))*\)|\bwhile\s*\((?:[^()]|\([^()]*\))*\)|\bdo)\s*\{/g, "$1{__tick();"), Xr = (n, t) => JSON.stringify(n) === JSON.stringify(t);
    g();
    function Gt({ id: n, onTerm: t, net: s = true }) {
      let i = a0.get(n), { shot: o } = ae();
      return e.createElement("div", { className: "term" }, e.createElement("p", { className: "term-h" }, e.createElement("b", null, i.n), e.createElement("span", null, i.c)), e.createElement("p", null, i.d, "。"), i.p ? e.createElement("dl", { className: "plain" }, e.createElement("dt", null, "生活里像什么"), e.createElement("dd", null, i.p.like, "。"), e.createElement("dt", null, "它其实是什么"), e.createElement("dd", null, i.p.real, "。"), e.createElement("dt", null, "在哪里能看到"), e.createElement("dd", null, i.p.see, "。", i.p.img && e.createElement("img", { src: o(i.p.img), alt: i.n + "的实际样子", loading: "lazy" })), e.createElement("dt", null, "常见误解"), e.createElement("dd", null, i.p.wrong, "。")) : e.createElement("p", { className: "more" }, i.m, "。"), i.al.length > 0 && e.createElement("p", { className: "hint" }, "也叫：", i.al.join("、")), e.createElement("div", { className: "chips" }, e.createElement("span", null, "相关"), i.r.map((r) => e.createElement("button", { key: r, onClick: () => t(r) }, a0.get(r).n))), i.arts.length > 0 && e.createElement("ul", { className: "term-a" }, i.arts.slice(0, 3).map((r) => e.createElement("li", { key: r }, e.createElement(D, { to: Ve(ze.get(r)) }, ze.get(r).title)))), s && e.createElement(D, { to: "/graph/" + n, className: "all" }, "在概念网络里看"));
    }
    function T0({ html: n }) {
      let { shot: t, pic: s } = ae(), { go: i, href: o } = Se(), [r, l] = (0, nt.useState)(null), a = (0, nt.useRef)(null), [h, d] = (0, nt.useState)(null), u = (0, nt.useMemo)(() => ({ __html: n.replace(/href="(\/(?:[axl]\/|c\/|lab|hw|sim|prompts|plan|career|exam|code|graph|mind|atlas|feed|learn)[^"]*)"/g, (y, b) => `href="${o(b)}" data-to="${b}"`).replace(/data-l="([\w.]+)"/g, (y, b) => `src="${s(b)}" tabindex="0"`).replace(/data-shot="(\w+)"/g, (y, b) => `src="${t(b)}" tabindex="0" role="button"`) }), [n, o, t, s]), c = (0, nt.useMemo)(() => e.createElement("div", { className: "md", dangerouslySetInnerHTML: u }), [u]), m = (y = false) => d((b) => (y && b?.from.focus(), null)), p = (y) => {
        let b = y.getBoundingClientRect(), x = a.current.getBoundingClientRect(), v = Math.min(340, x.width);
        d({ id: y.dataset.t, x: Math.max(0, Math.min(b.left - x.left, x.width - v)), y: b.bottom - x.top + 6, from: y });
      }, f = async (y) => {
        let b = y.target, x = b.closest("a[data-to]"), v = b.closest(".cp"), E = b.closest(".tm"), $ = b.closest(".rn");
        if ($) {
          let S = $.closest(".code"), A = f2(Mt(S.querySelector("pre").innerHTML));
          S.querySelector(".rn-out")?.remove();
          let w = document.createElement("div");
          w.className = "rn-out" + (A.bad ? " bad" : ""), w.setAttribute("role", "status"), w.textContent = A.text, S.appendChild(w);
          return;
        }
        if (b.tagName === "IMG") {
          l({ src: b.src, alt: b.alt });
          return;
        }
        if (E) {
          h?.from === E ? m() : p(E);
          return;
        }
        if (x && !y.metaKey && !y.ctrlKey && (y.preventDefault(), i(x.dataset.to)), v) {
          let S = v.closest(".code").querySelector("pre"), A = await Is(S.querySelector(".ln") ? Mt(S.innerHTML) : S.textContent);
          v.textContent = A ? "已复制" : "请手动选中", setTimeout(() => {
            v.textContent = "复制";
          }, 1600);
        }
      };
      return (0, nt.useEffect)(() => {
        if (!h) return;
        let y = (x) => {
          let v = x.target;
          !v.closest(".pop") && !v.closest(".tm") && m();
        }, b = (x) => {
          x.key === "Escape" && m(true);
        };
        return addEventListener("pointerdown", y), addEventListener("keydown", b), () => {
          removeEventListener("pointerdown", y), removeEventListener("keydown", b);
        };
      }, [h]), e.createElement("div", { className: "prose", ref: a, onClick: f, onKeyDown: (y) => {
        let b = y.target;
        b.classList.contains("tm") && (y.key === "Enter" || y.key === " ") && (y.preventDefault(), p(b));
      } }, c, r && e.createElement(d0, { ...r, close: () => l(null) }), h && e.createElement("div", { className: "pop", role: "dialog", "aria-label": "名词解释", style: { left: h.x, top: h.y } }, e.createElement(Gt, { id: h.id, onTerm: (y) => d({ ...h, id: y }) }), e.createElement("button", { className: "x", "aria-label": "关闭", onClick: () => m(true) }, "×")));
    }
    function f2(n) {
      let t = window, s = [], i = 0, o = (h) => {
        if (typeof h == "string") return h;
        try {
          return typeof h == "function" || h instanceof Error ? String(h) : JSON.stringify(h, (d, u) => typeof u == "bigint" ? u + "n" : u === void 0 ? "undefined" : u) ?? String(h);
        } catch {
          return String(h);
        }
      }, r = (...h) => {
        s.length < 200 && s.push(h.map(o).join(" "));
      };
      t.__tick = () => {
        if (++i > 2e5) throw new Error("循环次数太多，已停下");
      }, t.__con = { log: r, info: r, warn: r, error: r, table: r, dir: r, debug: r, assert: (h, ...d) => {
        h || r("断言失败", ...d);
      }, time() {
      }, timeEnd() {
      }, group: r, groupEnd() {
      }, count: r, clear() {
      }, trace: r }, t.__say = (h) => r(h), t.__e = null;
      let l = n.split(`
`).map((h) => {
        let d = h.match(/^([\w$'"\[(!+\-~`.][^\n]*?);?\s*(\/\/.*)?$/);
        return !d || /^(var|let|const|if|for|while|do|switch|function|class|return|throw|try|import|export|async|else|case|break|continue|console|alert|delete|debugger)\b/.test(h) || /[{,(\[&|?:+*/=.]$/.test(d[1]) || /^[^'"`(]*[^=!<>]=[^=>]/.test(d[1]) || (d[1].match(/[([{]/g)?.length ?? 0) !== (d[1].match(/[)\]}]/g)?.length ?? 0) ? h : `console.log(${d[1]})`;
      }).join(`
`), a = (h) => {
        t.__e = null, s.length = 0, i = 0;
        let d = document.createElement("script");
        d.textContent = `try{(function(console,alert,confirm,prompt,__tick){${g1(h)}
})(window.__con,window.__say,()=>true,()=>null,window.__tick)}catch(e){window.__e=e}`;
        let u = (c) => {
          t.__e ?? (t.__e = c.error ?? c.message), c.preventDefault();
        };
        addEventListener("error", u), document.head.appendChild(d), d.remove(), removeEventListener("error", u);
      };
      return a(l), t.__e && String(t.__e).includes("Syntax") && a(n), t.__e && s.push("报错：" + String(t.__e?.message ?? t.__e)), { text: s.join(`
`) || "运行完毕，没有输出。在最后加一行 console.log(变量名) 看看", bad: !!t.__e };
    }
    function d0({ src: n, alt: t, close: s }) {
      let i = (0, nt.useRef)(null);
      return (0, nt.useEffect)(() => {
        i.current?.showModal();
      }, []), e.createElement("dialog", { className: "zoomer", ref: i, onClose: s, onClick: (o) => {
        o.target === i.current && i.current.close();
      } }, e.createElement("img", { src: n, alt: t }), e.createElement("p", null, t), e.createElement("button", { className: "btn", onClick: () => i.current.close() }, "关闭"));
    }
    function Mt(n) {
      let t = document.createElement("template");
      return t.innerHTML = n, [...t.content.querySelectorAll(".ln")].map((s) => s.textContent === " " ? "" : s.textContent).join(`
`);
    }
    g();
    var y1 = ie(le());
    function Kr({ i: n, title: t, repo: s }) {
      let { shot: i, full: o } = ae(), [r, l] = (0, y1.useState)(0), [a, h] = (0, y1.useState)(false), [d, u] = (0, y1.useState)(false), c = o && !n.live.includes("github.com");
      return e.createElement("section", { className: "case-p", "aria-label": "项目参数" }, e.createElement("p", { className: "case-w" }, n.what), e.createElement("div", { className: "chips" }, n.kw.map((m) => e.createElement("span", { key: m, className: "kwd" }, m))), e.createElement("div", { className: "case-g" }, e.createElement("dl", null, [["前端", n.front], ["后端", n.back], ["数据", n.data], ["部署", n.deploy], ["最难的地方", n.hard]].map(([m, p]) => e.createElement("div", { key: m }, e.createElement("dt", null, m), e.createElement("dd", null, p))), e.createElement("div", null, e.createElement("dt", null, "跑起来"), e.createElement("dd", null, e.createElement("code", null, n.run), e.createElement(oe, { className: "link", text: n.run })))), e.createElement("div", { className: "win" }, e.createElement("div", { className: "win-bar" }, e.createElement("span", null, n.live.replace("https://", "")), c && e.createElement("button", { onClick: () => u(!d) }, d ? "看截图" : "载入真实网站"), n.shot.length > 0 && !d && e.createElement("button", { onClick: () => h(true) }, "放大"), e.createElement("a", { href: n.live, target: "_blank", rel: "noreferrer" }, "打开网站")), d ? e.createElement("iframe", { src: n.live, title: t, loading: "lazy", sandbox: "allow-scripts allow-same-origin allow-pointer-lock" }) : n.shot.length ? e.createElement("button", { className: "win-img", onClick: () => h(true), "aria-label": "放大效果图" }, e.createElement("img", { src: i(n.shot[r]), alt: t + "的运行效果" })) : e.createElement("div", { className: "win-none" }, e.createElement("p", null, n.note), e.createElement("a", { className: "btn main", href: n.live, target: "_blank", rel: "noreferrer" }, "去官网看效果")), n.shot.length > 1 && !d && e.createElement("div", { className: "win-t" }, n.shot.map((m, p) => e.createElement("button", { key: m, "aria-pressed": p === r, onClick: () => l(p) }, e.createElement("img", { src: i(m), alt: `第 ${p + 1} 张` })))), e.createElement("p", { className: "cred" }, d ? "如果是空白，说明对方不允许被嵌入，请点“打开网站”。" : n.note + "。", s && e.createElement(e.Fragment, null, " ", e.createElement("a", { className: "lk", href: s, target: "_blank", rel: "noreferrer" }, "源码仓库"))))), a && e.createElement(d0, { src: i(n.shot[r]), alt: t + "。" + n.note, close: () => h(false) }));
    }
    g();
    var yn = ie(le()), at = 168, Ht = 52, fn = 26, Bs = 78, L0 = 18, gn = 30, g2 = (n) => [...n].reduce((t, s) => t + (s.charCodeAt(0) > 255 ? 13 : 7.2), 0), Yr = (n, t) => {
      let s = 0, i = "";
      for (let o of n) {
        if (s += o.charCodeAt(0) > 255 ? 14 : 7.8, s > t) return i + "…";
        i += o;
      }
      return i;
    };
    function y2(n) {
      let t = Math.max(...n.rows.map((d) => d.nodes.length)) * (at + fn) - fn + L0 * 2, s = /* @__PURE__ */ new Map();
      n.rows.forEach((d, u) => {
        let c = d.nodes.length * (at + fn) - fn, m = (t - c) / 2;
        d.nodes.forEach((p, f) => s.set(p.id, { x: m + f * (at + fn), y: u * (gn + Ht + L0 + Bs) + gn, row: u, i: f }));
      });
      let i = n.rows.length * (gn + Ht + L0 + Bs) - Bs, o = /* @__PURE__ */ new Map(), r = (d) => {
        let u = s.get(d.a), c = s.get(d.b);
        return u.row === c.row ? ["s", "s"] : u.row < c.row ? ["b", "t"] : ["t", "b"];
      };
      n.edges.forEach((d, u) => r(d).forEach((c, m) => {
        let p = (m ? d.b : d.a) + c;
        o.set(p, [...o.get(p) ?? [], u]);
      })), o.forEach((d, u) => d.sort((c, m) => {
        let p = (f) => {
          let y = n.edges[f], b = u.slice(0, -1);
          return s.get(y.a === b ? y.b : y.a).x;
        };
        return p(c) - p(m);
      }));
      let l = (d, u, c) => {
        let m = o.get(d + u);
        return s.get(d).x + at * (m.indexOf(c) + 1) / (m.length + 1);
      }, a = [...s.values()].map((d) => [d.x - 2, d.y - 2, d.x + at + 2, d.y + Ht + 2]), h = n.edges.map((d, u) => {
        let c = s.get(d.a), m = s.get(d.b), p;
        if (c.row === m.row) {
          let x = l(d.a, "s", u), v = l(d.b, "s", u), E = c.y + Ht, $ = 26 + Math.min(18, Math.abs(c.i - m.i) * 9);
          p = [x, E, x, E + $, v, E + $, v, E];
        } else {
          let x = c.row < m.row, v = l(d.a, x ? "b" : "t", u), E = l(d.b, x ? "t" : "b", u), $ = x ? c.y + Ht : c.y, S = x ? m.y : m.y + Ht, A = (S - $) * 0.5;
          p = [v, $, v, $ + A, E, S - A, E, S];
        }
        let f = (x, v) => (1 - x) ** 3 * p[v] + 3 * (1 - x) ** 2 * x * p[v + 2] + 3 * (1 - x) * x * x * p[v + 4] + x ** 3 * p[v + 6], y = g2(d.t) + 8, b = null;
        if (d.t) for (let x of [0.5, 0.38, 0.62, 0.28, 0.72, 0.2, 0.8, 0.14, 0.86]) {
          let v = Math.max(y / 2, Math.min(t - y / 2, f(x, 0))), E = f(x, 1), $ = [v - y / 2, E - 9, v + y / 2, E + 9];
          if (!a.some((S) => S[0] < $[2] && $[0] < S[2] && S[1] < $[3] && $[1] < S[3])) {
            a.push($), b = { x: v, y: E, w: y };
            break;
          }
        }
        return { e: d, d: `M${p[0]} ${p[1]}C${p[2]} ${p[3]} ${p[4]} ${p[5]} ${p[6]} ${p[7]}`, lab: b };
      });
      return { W: t, H: i + 14, at: s, edges: h };
    }
    function x1({ d: n, name: t, onOpen: s, repo: i }) {
      let o = (0, yn.useMemo)(() => y2(n), [n]), r = (0, yn.useMemo)(() => n.rows.flatMap((c) => c.nodes), [n]), [l, a] = (0, yn.useState)(r[0].id), h = r.find((c) => c.id === l), d = n.edges.filter((c) => c.a === l || c.b === l), u = (c) => r.find((m) => m.id === c).label;
      return e.createElement("section", { className: "dia", "aria-label": "架构图" }, e.createElement("h2", { id: "dia" }, "架构图"), e.createElement("details", { className: "howread" }, e.createElement("summary", null, "这张图怎么读"), e.createElement("p", null, "横条是一层，方块是一个文件或服务，箭头从“发起的人”指向“被找的人”。从最上面的方块开始，沿一条红线走到底，先不管其他线。点任意方块，会标出和它有关的线，下方说明它负责什么。虚线是可选或间接的关系。")), e.createElement("div", { className: "dia-in" }, e.createElement("svg", { viewBox: `0 0 ${o.W} ${o.H}`, style: { minWidth: Math.min(o.W, 1100) * 0.82, maxWidth: o.W }, role: "group", "aria-label": t + "的架构图" }, e.createElement("defs", null, ["", "on"].map((c) => e.createElement("marker", { key: c, id: "ar" + c, viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "8", markerHeight: "8", orient: "auto" }, e.createElement("path", { className: "ah " + c, d: "M0 .5L7.5 4 0 7.5z" })))), n.rows.map((c, m) => {
        let p = c.nodes.map((y) => o.at.get(y.id)), f = Math.min(...p.map((y) => y.x)) - L0;
        return e.createElement("g", { key: c.name }, e.createElement("rect", { className: "band c" + m % 6, x: f + 2, y: p[0].y - gn + 1, width: Math.max(...p.map((y) => y.x)) + at + L0 - f - 4, height: gn + Ht + L0 - 4, rx: "6" }), e.createElement("text", { className: "bn c" + m % 6, x: f + 14, y: p[0].y - 10 }, c.name));
      }), o.edges.map(({ e: c, d: m }, p) => {
        let f = c.a === l || c.b === l;
        return e.createElement("path", { key: p, className: "eg" + (f ? " on" : "") + (c.o ? " opt" : ""), d: m, markerEnd: `url(#ar${f ? "on" : ""})` });
      }), o.edges.map(({ e: c, lab: m }, p) => m && e.createElement("g", { key: p, className: "el" + (c.a === l || c.b === l ? " on" : "") }, e.createElement("rect", { x: m.x - m.w / 2, y: m.y - 9, width: m.w, height: "18", rx: "3" }), e.createElement("text", { x: m.x, y: m.y + 4.5 }, c.t))), n.rows.map((c, m) => c.nodes.map((p) => {
        let f = o.at.get(p.id);
        return e.createElement("g", { key: p.id, className: "nd c" + m % 6 + (p.id === l ? " on" : ""), role: "button", tabIndex: 0, "aria-pressed": p.id === l, "aria-label": p.label + "，" + p.note, onClick: () => a(p.id), onKeyDown: (y) => {
          (y.key === "Enter" || y.key === " ") && (y.preventDefault(), a(p.id));
        } }, e.createElement("rect", { x: f.x, y: f.y, width: at, height: Ht, rx: "5" }), e.createElement("text", { className: "t", x: f.x + at / 2, y: f.y + 22 }, Yr(p.label, at - 16)), e.createElement("text", { className: "p", x: f.x + at / 2, y: f.y + 40 }, Yr(p.path.split("/").slice(-2).join("/"), at - 18)));
      })))), e.createElement("div", { className: "dia-say", "aria-live": "polite" }, e.createElement("p", null, e.createElement("b", null, h.label), e.createElement("code", null, h.path)), e.createElement("p", null, h.note), e.createElement("ul", null, d.map((c, m) => e.createElement("li", { key: m }, c.a === l ? e.createElement(e.Fragment, null, "去往 ", e.createElement("button", { onClick: () => a(c.b) }, u(c.b))) : e.createElement(e.Fragment, null, "来自 ", e.createElement("button", { onClick: () => a(c.a) }, u(c.a))), c.t && e.createElement("span", null, c.t)))), s && e.createElement("button", { className: "btn", onClick: () => s(h.path) }, "看这个文件的代码"), i && e.createElement("a", { className: "btn", href: `${i}/${h.path.endsWith("/") ? "tree" : "blob"}/HEAD/${h.path.replace(/\/$/, "")}`, target: "_blank", rel: "noreferrer" }, "在 GitHub 打开")));
    }
    g();
    function Jr({ id: n, questions: t }) {
      let [s, i] = Z("quiz:" + n, {}), o = Object.keys(s).length, r = t.filter((l, a) => s[a] === l.a).length;
      return e.createElement("section", { className: "quiz", "aria-labelledby": "quiz" }, e.createElement("h2", { id: "quiz" }, "自测题"), e.createElement("p", { className: "hint", "aria-live": "polite" }, o ? `已答 ${o} / ${t.length}，答对 ${r} 道。` : "选一个答案，马上看到解释。建议先做题再回头看正文。", o > 0 && e.createElement("button", { className: "link", onClick: () => i({}) }, "重做")), e.createElement("ol", null, t.map((l, a) => {
        let h = s[a], d = h !== void 0;
        return e.createElement("li", { key: a }, e.createElement("fieldset", { disabled: d }, e.createElement("legend", null, l.q), l.o.map((u, c) => e.createElement("label", { key: c, className: d ? c === l.a ? "yes" : c === h ? "no" : "" : "" }, e.createElement("input", { type: "radio", name: `${n}-${a}`, checked: h === c, onChange: () => i((m) => ({ ...m, [a]: c })) }), e.createElement("span", null, String.fromCharCode(65 + c), ". ", u)))), d && e.createElement("p", { className: "why", role: "status" }, e.createElement("b", null, h === l.a ? "答对了。" : `正确答案是 ${String.fromCharCode(65 + l.a)}。`), l.w));
      })));
    }
    g();
    var bn = ie(le());
    g();
    var xn = [{ n: "前端与图形", cats: ["前端", "图形"], light: "#2f6fd0", dark: "#7fb0ff" }, { n: "后端与网络", cats: ["后端", "数据库", "架构", "网络"], light: "#0b7a75", dark: "#5fd0c5" }, { n: "编程与工程", cats: ["编程", "工程"], light: "#5a6472", dark: "#b4bdc9" }, { n: "安全", cats: ["安全"], light: "#b3261e", dark: "#ff8f85" }, { n: "AI 与科研", cats: ["AI", "机器学习", "科研"], light: "#7a3fb5", dark: "#c9a0f5" }, { n: "计算机基础", cats: ["数据结构", "算法", "操作系统", "组成原理"], light: "#9a5b00", dark: "#f0b35a" }, { n: "硬件", cats: ["硬件"], light: "#2c7a2f", dark: "#7fd08a" }, { n: "创作与设计", cats: ["设计", "动画", "影视", "绘画"], light: "#b0306f", dark: "#f49ac4" }], Zr = (n) => xn.findIndex((t) => t.cats.includes(n));
    function b1(n) {
      let t = j.terms.filter((l) => !n.off?.has(Zr(l.c))), s = new Set(t.map((l) => l.id)), i = t.map((l) => ({ id: l.id, label: l.n, kind: "term", g: Zr(l.c) })), o = /* @__PURE__ */ new Map(), r = (l, a) => {
        let h = l < a ? l + " " + a : a + " " + l;
        o.has(h) || o.set(h, [l, a]);
      };
      if (t.forEach((l) => l.r.forEach((a) => s.has(a) && r(l.id, a))), n.arts) {
        let l = /* @__PURE__ */ new Set();
        t.forEach((a) => a.arts.forEach((h) => {
          let d = "@" + h;
          l.has(h) || (l.add(h), i.push({ id: d, label: ze.get(h).title.split("：")[0], kind: "art", g: -1 })), r(a.id, d);
        }));
      }
      return { nodes: i, links: [...o.values()] };
    }
    function v1(n, t, s) {
      let i = /* @__PURE__ */ new Map();
      n.links.forEach(([l, a]) => {
        i.set(l, [...i.get(l) ?? [], a]), i.set(a, [...i.get(a) ?? [], l]);
      });
      let o = new Set(t), r = t;
      for (let l = 0; l < s; l++) r = r.flatMap((a) => i.get(a) ?? []).filter((a) => !o.has(a)), r.forEach((a) => o.add(a));
      return { nodes: n.nodes.filter((l) => o.has(l.id)), links: n.links.filter(([l, a]) => o.has(l) && o.has(a)) };
    }
    var Qr = (n) => !!n && a0.has(n);
    g();
    var Ie = ie(le());
    g();
    function Rr(n) {
      return n.map((t, s) => {
        let i = 14 * Math.sqrt(s + 0.5), o = s * 2.39996;
        return { ...t, x: (t.hx ?? 0) + i * Math.cos(o), y: (t.hy ?? 0) + i * Math.sin(o), vx: 0, vy: 0 };
      });
    }
    function js(n, t, s, i = 1) {
      for (let r = 0; r < n.length; r++) for (let l = r + 1; l < n.length; l++) {
        let a = n[r], h = n[l], d = h.x - a.x, u = h.y - a.y, c = d * d + u * u;
        if (c > 16e4 * i) continue;
        c < 1 && (d = 0.5 + r * 0.01, u = 0.5 - l * 0.01, c = 1);
        let m = Math.sqrt(c), p = a.r + h.r + 8, f = (900 * i / c + (m < p ? (p - m) * 0.25 : 0)) * s, y = d / m * f, b = u / m * f;
        a.vx -= y, a.vy -= b, h.vx += y, h.vy += b;
      }
      let o = new Array(n.length).fill(0);
      t.forEach((r) => {
        o[r.a]++, o[r.b]++;
      });
      for (let r of t) {
        let l = n[r.a], a = n[r.b], h = a.x - l.x, d = a.y - l.y, u = Math.hypot(h, d) || 1, c = (u - 62 * i) / u * 0.32 * s / Math.sqrt(Math.min(o[r.a], o[r.b]) || 1);
        l.vx += h * c, l.vy += d * c, a.vx -= h * c, a.vy -= d * c;
      }
      for (let r of n) {
        if (r.fixed) {
          r.vx = r.vy = 0;
          continue;
        }
        r.vx = (r.vx - (r.x - (r.hx ?? 0)) * 0.014 * s) * 0.62, r.vy = (r.vy - (r.y - (r.hy ?? 0)) * 0.014 * s) * 0.62;
        let l = Math.hypot(r.vx, r.vy), a = l > 24 ? 24 / l : 1;
        r.x += r.vx * a, r.y += r.vy * a;
      }
    }
    var w1 = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), x2 = [0, 1, 3, 4, 7, 6, 5, 2], b2 = () => getComputedStyle(document.documentElement).colorScheme.includes("dark");
    function Fs({ net: n, sel: t, onPick: s, wheel: i = true, labels: o = "auto" }) {
      let r = (0, Ie.useRef)(null), l = (0, Ie.useRef)(null), a = (0, Ie.useRef)({ sel: t, onPick: s }), h = (0, Ie.useRef)(null);
      return a.current = { sel: t, onPick: s }, (0, Ie.useEffect)(() => {
        let d = r.current, u = l.current, c = u.getContext("2d"), m = new Map(n.nodes.map((L, U) => [L.id, U])), p = n.links.map(([L, U]) => ({ a: m.get(L), b: m.get(U) })), f = n.nodes.map(() => 0), y = n.nodes.map(() => /* @__PURE__ */ new Set());
        p.forEach((L) => {
          f[L.a]++, f[L.b]++, y[L.a].add(L.b), y[L.b].add(L.a);
        });
        let b = n.nodes.length < 60, x = b ? 2.4 : 1.7, v = b ? 0 : 400, E = (L) => {
          let U = n.nodes[L], se = U.g >= 0 ? U.g : n.nodes[[...y[L]][0]]?.g ?? 0, ue = x2.indexOf(se) / xn.length * 6.283 - 1.2;
          return { hx: Math.cos(ue) * v * 1.45, hy: Math.sin(ue) * v * 0.85 };
        }, $ = Rr(n.nodes.map((L, U) => ({ id: L.id, r: L.kind === "art" ? 3.5 : (b ? 6 : 5) + Math.sqrt(f[U]) * 2, ...E(U) })));
        for (let L = 0; L < 320; L++) js($, p, 1 - L / 360, x);
        let S = 0, A = 0, w = 0, _ = 0, G = -1, z = { x: 0, y: 0, k: 1 }, X = false, P = () => {
          let L = $.map((ne) => ne.x), U = $.map((ne) => ne.y), se = Math.min(...L) - 40, ue = Math.max(...L) + 40, J = Math.min(...U) - 30, te = Math.max(...U) + 30, de = Math.min(w / (ue - se), _ / (te - J), 1.7);
          z = { k: de, x: w / 2 - (se + ue) / 2 * de, y: _ / 2 - (J + te) / 2 * de };
        }, H = () => {
          A = 0, S > 0.02 && (js($, p, S, x), S *= 0.985, K());
          let L = b2(), U = w1("--text"), se = w1("--text2"), ue = w1("--card"), J = devicePixelRatio || 1, te = G >= 0 ? G : m.get(a.current.sel ?? "") ?? -1, de = (pe) => n.nodes[pe].g < 0 ? se : xn[n.nodes[pe].g][L ? "dark" : "light"];
          c.setTransform(J, 0, 0, J, 0, 0), c.clearRect(0, 0, w, _), c.translate(z.x, z.y), c.scale(z.k, z.k);
          let ne = (pe) => te < 0 || pe === te || y[te].has(pe);
          for (let pe of p) {
            let be = te >= 0 && (pe.a === te || pe.b === te);
            c.globalAlpha = te < 0 ? 0.3 : be ? 0.9 : b ? 0.35 : 0.07, c.strokeStyle = be ? de(te) : se, c.lineWidth = (be ? 1.6 : 1) / z.k, c.beginPath(), c.moveTo($[pe.a].x, $[pe.a].y), c.lineTo($[pe.b].x, $[pe.b].y), c.stroke();
          }
          $.forEach((pe, be) => {
            c.globalAlpha = ne(be) || b ? 1 : 0.16, c.fillStyle = de(be), c.beginPath(), n.nodes[be].kind === "art" ? c.rect(pe.x - pe.r, pe.y - pe.r, pe.r * 2, pe.r * 2) : c.arc(pe.x, pe.y, pe.r, 0, 7), c.fill(), be === te && (c.lineWidth = 2 / z.k, c.strokeStyle = U, c.stroke());
          });
          let ye = Math.max(11, Math.min(14, 12.5 * Math.sqrt(z.k))) / z.k;
          c.font = `${ye}px ${w1("--font")}`, c.textAlign = "center", c.textBaseline = "top", c.lineJoin = "round";
          let Ae = [], _e = $.map((pe, be) => be).sort((pe, be) => +(be === te) - +(pe === te) || Number(y[te]?.has(be) ?? 0) - Number(y[te]?.has(pe) ?? 0) || f[be] - f[pe]);
          for (let pe of _e) {
            if (!ne(pe) && !b || o === "auto" && te < 0 && n.nodes[pe].kind === "art" && z.k < 1.5) continue;
            let be = $[pe], hn = n.nodes[pe].label, dn = c.measureText(hn).width, lt = [be.x - dn / 2, be.y + be.r + 2 / z.k, be.x + dn / 2, be.y + be.r + ye + 2 / z.k];
            pe !== te && Ae.some((mt) => mt[0] < lt[2] && lt[0] < mt[2] && mt[1] < lt[3] && lt[1] < mt[3]) || (Ae.push(lt), c.globalAlpha = 1, c.lineWidth = 3 / z.k, c.strokeStyle = ue, c.strokeText(hn, be.x, lt[1]), c.fillStyle = U, c.fillText(hn, be.x, lt[1]));
          }
          c.globalAlpha = 1;
        }, K = () => {
          A || (A = requestAnimationFrame(H));
        }, Pe = (L, U = w / 2, se = _ / 2) => {
          let ue = Math.min(5, Math.max(0.2, z.k * L));
          z = { k: ue, x: U - (U - z.x) * ue / z.k, y: se - (se - z.y) * ue / z.k }, X = true, K();
        };
        h.current = { fit: () => {
          P(), K();
        }, zoom: Pe, wake: K, look: (L) => {
          let U = $[m.get(L) ?? -1];
          if (!U) return;
          let se = Math.max(z.k, 1.1);
          z = { k: se, x: w / 2 - U.x * se, y: _ / 2 - U.y * se }, X = true, K();
        } };
        let me = new ResizeObserver(() => {
          if (w = d.clientWidth, _ = d.clientHeight, !w || !_) return;
          let L = devicePixelRatio || 1;
          u.width = w * L, u.height = _ * L, u.style.width = w + "px", u.style.height = _ + "px", X || P(), K();
        });
        me.observe(d);
        let k = (L) => {
          let U = u.getBoundingClientRect();
          return [L.clientX - U.left, L.clientY - U.top];
        }, C = (L, U) => {
          let se = (L - z.x) / z.k, ue = (U - z.y) / z.k, J = -1, te = (B ? 16 : 9) / z.k;
          return $.forEach((de, ne) => {
            let ye = Math.hypot(de.x - se, de.y - ue) - de.r;
            ye < te && (te = ye, J = ne);
          }), J;
        }, B = null, V = /* @__PURE__ */ new Map(), W = (L) => {
          let [U, se] = k(L);
          V.set(L.pointerId, [U, se]), B = { x: U, y: se, i: -1, moved: 0 }, B.i = C(U, se);
          try {
            u.setPointerCapture(L.pointerId);
          } catch {
          }
        }, Q = (L) => {
          let [U, se] = k(L), ue = V.get(L.pointerId);
          if (!ue) {
            let J = C(U, se);
            J !== G && (G = J, u.style.cursor = J >= 0 ? "pointer" : "grab", K());
            return;
          }
          if (V.size === 2) {
            let J = [...V].find(([ne]) => ne !== L.pointerId)[1], te = Math.hypot(ue[0] - J[0], ue[1] - J[1]), de = Math.hypot(U - J[0], se - J[1]);
            te && Pe(de / te, (U + J[0]) / 2, (se + J[1]) / 2);
          } else if (B && (B.moved += Math.hypot(U - ue[0], se - ue[1]), B.moved > 5)) {
            if (X = true, B.i >= 0) {
              let J = $[B.i];
              J.fixed = true, J.x = (U - z.x) / z.k, J.y = (se - z.y) / z.k, matchMedia("(prefers-reduced-motion: reduce)").matches || (S = Math.max(S, 0.35));
            } else z.x += U - ue[0], z.y += se - ue[1];
            K();
          }
          V.set(L.pointerId, [U, se]);
        }, Ne = (L) => {
          B && B.moved <= 5 && B.i >= 0 && V.size === 1 && L.type === "pointerup" && a.current.onPick(n.nodes[B.i].id), B && B.i >= 0 && ($[B.i].fixed = false), V.delete(L.pointerId), B = null;
        }, Ue = () => {
          !V.size && G >= 0 && (G = -1, K());
        }, ot = (L) => {
          if (!i && !L.ctrlKey && !L.metaKey) return;
          L.preventDefault();
          let U = u.getBoundingClientRect();
          Pe(Math.exp(-L.deltaY * (L.ctrlKey ? 0.01 : 16e-4)), L.clientX - U.left, L.clientY - U.top);
        }, h1 = new AbortController(), Ft = { signal: h1.signal };
        u.addEventListener("pointerdown", W, Ft), u.addEventListener("pointermove", Q, Ft), u.addEventListener("pointerup", Ne, Ft), u.addEventListener("pointercancel", Ne, Ft), u.addEventListener("pointerleave", Ue, Ft), u.addEventListener("wheel", ot, { ...Ft, passive: false });
        let Vt = matchMedia("(prefers-color-scheme: dark)"), M = new MutationObserver(K);
        return Vt.addEventListener("change", K), M.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }), () => {
          cancelAnimationFrame(A), me.disconnect(), M.disconnect(), Vt.removeEventListener("change", K), h1.abort();
        };
      }, [n, i, o]), (0, Ie.useEffect)(() => {
        h.current?.wake();
      }, [t]), e.createElement("div", { className: "net", ref: r }, e.createElement("canvas", { ref: l, role: "img", "aria-label": `概念网络，共 ${n.nodes.length} 个点。右侧列表提供同样的内容` }), e.createElement("div", { className: "zoom" }, e.createElement("button", { "aria-label": "缩小", onClick: () => h.current?.zoom(0.75) }, "−"), e.createElement("button", { onClick: () => h.current?.fit() }, "适应"), e.createElement("button", { "aria-label": "放大", onClick: () => h.current?.zoom(1.33) }, "+")));
    }
    function Vs({ id: n }) {
      let { go: t } = Se(), s = Qr(n) ? n : "", [i, o] = (0, Ie.useState)(s), [r, l] = (0, Ie.useState)(false), [a, h] = (0, Ie.useState)(/* @__PURE__ */ new Set()), [d, u] = (0, Ie.useState)(!!s), [c, m] = (0, Ie.useState)(2), [p, f] = (0, Ie.useState)("");
      (0, Ie.useEffect)(() => {
        s && (o(s), u(true));
      }, [s]);
      let y = (0, Ie.useMemo)(() => b1({ arts: r, off: a }), [r, a]), b = d && i ? i : "", x = (0, Ie.useMemo)(() => b && y.nodes.some((S) => S.id === b) ? v1(y, [b], c) : y, [y, b, c]), v = (0, Ie.useMemo)(() => {
        let S = p.trim().toLowerCase();
        return S ? j.terms.filter((A) => [A.n, ...A.al].some((w) => w.toLowerCase().includes(S))).slice(0, 8) : [];
      }, [p]), E = (S) => {
        o(S), f(""), S[0] !== "@" && n && t("/graph/" + S);
      }, $ = i[0] === "@" ? ze.get(i.slice(1)) : void 0;
      return e.createElement("div", { className: "full" }, e.createElement("header", { className: "card phead" }, e.createElement("h1", null, "概念网络"), e.createElement("p", null, j.terms.length, " 个名词之间的关系。点一个圆点看解释，拖动可以移动，滚轮缩放。连线多的点更大，说明它牵涉面广。")), e.createElement("div", { className: "desk two" }, e.createElement("section", { className: "desk-main", "aria-label": "网络图" }, e.createElement("div", { className: "desk-bar wrap" }, e.createElement("div", { className: "seg", role: "group", "aria-label": "范围" }, e.createElement("button", { "aria-pressed": !b, onClick: () => u(false) }, "全部"), e.createElement("button", { "aria-pressed": !!b, disabled: !i, onClick: () => u(true) }, "只看选中的周围")), b && e.createElement("label", { className: "inl" }, "距离", e.createElement("input", { type: "range", min: 1, max: 3, value: c, onChange: (S) => m(+S.target.value) }), c, " 步"), e.createElement("label", { className: "inl" }, e.createElement("input", { type: "checkbox", checked: r, onChange: (S) => l(S.target.checked) }), "显示教程")), e.createElement(Fs, { net: x, sel: i, onPick: E }), e.createElement("ul", { className: "legend gl" }, xn.map((S, A) => e.createElement("li", { key: S.n }, e.createElement("button", { "aria-pressed": !a.has(A), onClick: () => h((w) => {
        let _ = new Set(w);
        return _.delete(A) || _.add(A), _;
      }) }, e.createElement("i", { style: { "--l": S.light, "--d": S.dark } }), S.n))))), e.createElement("aside", { className: "desk-side", "aria-label": "名词解释" }, e.createElement("label", { className: "field" }, "查一个名词", e.createElement("input", { value: p, placeholder: "例如 事务、I2C、过拟合", onChange: (S) => f(S.target.value), onKeyDown: (S) => {
        S.key === "Enter" && v[0] && E(v[0].id);
      } })), p.trim() && e.createElement("ul", { className: "found" }, v.map((S) => e.createElement("li", { key: S.id }, e.createElement("button", { onClick: () => E(S.id) }, e.createElement("b", null, S.n), S.c))), !v.length && e.createElement("li", { className: "hint" }, "没有这个词")), $ ? e.createElement("div", { className: "term" }, e.createElement("p", { className: "term-h" }, e.createElement("b", null, $.title)), e.createElement("p", null, $.summary), e.createElement(D, { to: Ve($), className: "all" }, "打开这篇")) : i ? e.createElement(Gt, { id: i, onTerm: E, net: false }) : e.createElement("p", { className: "hint pad0" }, "还没有选中名词。可以从这些开始："), !i && e.createElement("div", { className: "chips" }, ["http", "transaction", "agent", "gpio", "process", "state"].map((S) => e.createElement("button", { key: S, onClick: () => E(S) }, j.terms.find((A) => A.id === S).n))))));
    }
    function eo({ id: n, terms: t }) {
      let { go: s } = Se(), [i, o] = (0, bn.useState)(false), [r, l] = (0, bn.useState)(""), a = (0, bn.useMemo)(() => v1(b1({ arts: false }), t, 1), [t]);
      return e.createElement("section", { className: "rel", "aria-label": "本文概念" }, e.createElement("h2", null, "本文涉及的概念"), e.createElement("div", { className: "chips" }, t.map((h) => e.createElement("button", { key: h, "aria-pressed": r === h, onClick: () => l(r === h ? "" : h) }, a0.get(h).n))), r && e.createElement("div", { className: "rel-card" }, e.createElement(Gt, { id: r, onTerm: l })), e.createElement("button", { className: "btn", "aria-expanded": i, onClick: () => o(!i) }, i ? "收起关系图" : "看这些概念的关系图"), i && e.createElement(e.Fragment, null, e.createElement(Fs, { key: n, net: a, sel: r, onPick: l, wheel: false }), e.createElement("p", { className: "hint" }, "点圆点看解释，按住 Ctrl 滚动可缩放。", e.createElement("button", { className: "link", onClick: () => s("/graph") }, "打开完整的概念网络"))), !i && e.createElement(D, { to: "/graph", className: "all" }, "完整的概念网络"));
    }
    g();
    var ct = ie(le());
    var to = (n) => n ? /^(ide_|w_|hw_)/.test(n) ? "图：Arduino 官方文档，CC BY-SA 4.0" : n.startsWith("ws_") ? "实际截图：Wireshark，抓的是本站的范例程序" : n.startsWith("gd_") ? "图：Godot 官方文档，CC BY 3.0" : /^(sch|erc|pcb|t_menu)/.test(n) ? "实际截图：KiCad 及其自带示例工程" : n.startsWith("bl_") ? "实际截图：Blender" : n.startsWith("dsh") ? "实际截图：DeepSeek Harness 预览版" : "实际截图" : "本站实际运行的输出";
    function Gs({ s: n, big: t }) {
      let { shot: s } = ae();
      if (n.term) return e.createElement("pre", { className: "tty", tabIndex: 0, "aria-label": n.t + "的终端输出" }, n.term.split(`
`).map((o, r) => e.createElement("span", { key: r, className: o.startsWith("$ ") ? "cmd" : /^(FAILED|E |.*(Error|ERROR|error:|undefined reference))/.test(o) ? "bad" : "" }, o || " ")));
      let i = e.createElement("img", { src: s(n.img), alt: n.t + "。" + n.cap, loading: "lazy" });
      return t ? e.createElement("button", { className: "pic", onClick: t, "aria-label": "放大：" + n.t }, i) : i;
    }
    function v2({ s: n, close: t }) {
      let s = (0, ct.useRef)(null);
      return (0, ct.useEffect)(() => {
        s.current?.showModal();
      }, []), e.createElement("dialog", { className: "zoomer", ref: s, onClose: t, onClick: (i) => {
        i.target === s.current && s.current.close();
      } }, e.createElement(Gs, { s: n }), e.createElement("p", null, e.createElement("b", null, n.t), n.cap), e.createElement("button", { className: "btn", onClick: () => s.current.close() }, "关闭"));
    }
    function k1({ steps: n, now: t, toc: s }) {
      let i = (0, ct.useMemo)(() => new Map(s.map((u, c) => [u.id, c])), [s]), [o, r] = (0, ct.useState)(0), [l, a] = (0, ct.useState)(false), h = (0, ct.useRef)("");
      (0, ct.useEffect)(() => {
        if (!t || t === h.current) return;
        h.current = t;
        let u = i.get(t) ?? 0, m = n.findIndex((p) => p.s === t);
        m < 0 && n.forEach((p, f) => {
          (i.get(p.s ?? "") ?? 0) <= u && (m = f);
        }), m >= 0 && r(m);
      }, [t, n, i]);
      let d = n[o];
      return e.createElement("section", { className: "dock", "aria-label": "操作配图" }, e.createElement("h2", null, "操作图 ", o + 1, " / ", n.length), e.createElement("p", { className: "dock-t" }, e.createElement("b", null, d.t)), e.createElement(Gs, { s: d, big: () => a(true) }), e.createElement("p", { className: "dock-c" }, d.cap, "。"), e.createElement("p", { className: "cred" }, to(d.img)), e.createElement("div", { className: "dock-b" }, e.createElement("button", { className: "btn", disabled: !o, onClick: () => r(o - 1) }, "上一步"), e.createElement("button", { className: "btn", disabled: o === n.length - 1, onClick: () => r(o + 1) }, "下一步"), d.s && e.createElement("button", { className: "link", onClick: () => document.getElementById(d.s)?.scrollIntoView() }, "到对应正文")), l && e.createElement(v2, { s: d, close: () => a(false) }));
    }
    function $1({ steps: n }) {
      return e.createElement("details", { className: "mtoc steps" }, e.createElement("summary", null, "操作配图（", n.length, " 张）"), e.createElement("ol", null, n.map((t, s) => e.createElement("li", { key: s }, e.createElement("b", null, s + 1, ". ", t.t), e.createElement(Gs, { s: t }), e.createElement("p", null, t.cap, "。"), e.createElement("p", { className: "cred" }, to(t.img))))));
    }
    g();
    var Hs = ie(le());
    function no({ how: n, onOpen: t }) {
      return e.createElement("section", { className: "how" }, e.createElement("h2", null, "从零开始，按什么顺序写"), e.createElement("ol", null, n.map(([s, i, o], r) => e.createElement("li", { key: r }, e.createElement("b", null, s), e.createElement("button", { className: "link", onClick: () => t(i) }, i), e.createElement("p", null, o, "。")))));
    }
    function so({ w: n, repo: t }) {
      let [s, i] = (0, Hs.useState)(0), [o, r] = (0, Hs.useState)(0), l = n.files[s], a = l.notes[o], h = l.start + l.rows.length - 1, d = (u) => {
        i(u), r(0);
      };
      return e.createElement("section", { className: "walk" }, e.createElement("h2", { id: "order" }, "如果让你来写，按什么顺序"), e.createElement("ol", { className: "order" }, n.order.map(([u, c]) => e.createElement("li", { key: u }, e.createElement("b", null, u), e.createElement("p", null, c, "。")))), e.createElement("h2", { id: "lines" }, "逐行读关键源码"), e.createElement("p", { className: "hint" }, "选了 ", n.files.length, " 段最能说明设计思路的代码。点右边的解释，左边会标出对应的行；也可以直接点代码行。"), e.createElement("div", { className: "tabs2", role: "tablist", "aria-label": "源码片段" }, n.files.map((u, c) => e.createElement("button", { key: c, role: "tab", "aria-selected": c === s, onClick: () => d(c) }, u.path.split("/").pop(), e.createElement("span", null, u.start, " 到 ", u.start + u.rows.length - 1, " 行")))), e.createElement("p", { className: "idea" }, e.createElement("b", null, "这一段的思路："), l.idea), e.createElement("div", { className: "wk" }, e.createElement("div", { className: "wk-code" }, e.createElement("p", { className: "wk-path" }, l.path, t && e.createElement("a", { href: `${t}/blob/HEAD/${l.path}`, target: "_blank", rel: "noreferrer" }, "完整文件")), e.createElement("pre", { tabIndex: 0 }, l.rows.map((u, c) => {
        let m = l.start + c, p = l.notes.findIndex(([y, b]) => m >= y && m <= b), f = m >= a[0] && m <= a[1];
        return e.createElement("span", { key: c, className: "wl" + (f ? " on" : "") + (p >= 0 ? " has" : ""), onClick: () => {
          p >= 0 && r(p);
        } }, e.createElement("i", null, m), e.createElement("span", { dangerouslySetInnerHTML: { __html: u || " " } }));
      }))), e.createElement("ol", { className: "wk-note", "aria-label": "逐行解释" }, l.notes.map(([u, c, m], p) => e.createElement("li", { key: p }, e.createElement("button", { "aria-pressed": p === o, onClick: () => r(p) }, e.createElement("b", null, u === c ? `第 ${u} 行` : `${u} 到 ${c} 行`), m))))), e.createElement("div", { className: "pager" }, e.createElement("button", { disabled: !s && !o, onClick: () => o ? r(o - 1) : (i(s - 1), r(n.files[s - 1].notes.length - 1)) }, "上一条"), e.createElement("span", null, o + 1, " / ", l.notes.length), e.createElement("button", { disabled: s === n.files.length - 1 && o === l.notes.length - 1, onClick: () => o < l.notes.length - 1 ? r(o + 1) : d(s + 1) }, "下一条")), e.createElement("p", { className: "hint" }, "源码第 ", l.start, " 到 ", h, " 行，", n.license, "。其余部分请看原项目。"));
    }
    g();
    var $e = ie(le());
    g();
    var he = ie(le());
    g();
    var vn = (n, t) => {
      let s = n[0]?.[1] ?? 1;
      for (let [i, o] of n) {
        if (i > t) break;
        s = o;
      }
      return s;
    };
    function io(n, t) {
      let s = 1e6 / t, i = [[0, 1]], o = [], r = s * 2;
      for (let l of n) {
        let a = l.charCodeAt(0) & 255;
        i.push([r, 0]), o.push({ at: r, end: r + s, t: "起始" }), r += s;
        for (let h = 0; h < 8; h++) {
          let d = a >> h & 1;
          i.push([r, d]), o.push({ at: r, end: r + s, t: String(d) }), r += s;
        }
        i.push([r, 1]), o.push({ at: r, end: r + s, t: "停止" }), r += s;
      }
      return { w: i, marks: o, end: r + s * 2 };
    }
    function ro(n, t, s) {
      let i = 1e6 / t, o = [], r = 0;
      for (let l = 0; l < 64; l++) {
        let a = n.find(([c, m], p) => c >= r && m === 0 && (p === 0 || n[p - 1][1] === 1));
        if (!a || a[0] > s) break;
        let h = Array.from({ length: 9 }, (c, m) => a[0] + i * (m + 1.5)), d = h.slice(0, 8).reduce((c, m, p) => c | vn(n, m) << p, 0), u = vn(n, h[8]) === 1;
        o.push({ c: d >= 32 && d < 127 ? String.fromCharCode(d) : "□", ok: u, at: h }), r = h[8];
      }
      return o;
    }
    function oo(n) {
      let t = [[0, 1]], s = [[0, 1]], i = [], o = 10, r = 5;
      if (n.pull === "none") return { sda: [[0, 0]], scl: [[0, 0]], marks: [], end: 120, result: "两根线一直是低电平，主机以为总线被占用", ok: false };
      let l = (f) => {
        t.push([o, f]), s.push([o + r, 1], [o + r * 3, 0]), o += r * 4;
      }, a = (f) => {
        f !== "起始" && (t.push([o, 1]), s.push([o + r, 1]), o += r * 2), t.push([o, 0]), s.push([o + r, 0]), i.push({ at: o - r, end: o + r * 2, t: f }), o += r * 2;
      }, h = (f, y, b) => {
        let x = o;
        for (let E = 7; E >= 0; E--) l(f >> E & 1);
        i.push({ at: x, end: o, t: y });
        let v = o;
        return l(b ? 0 : 1), i.push({ at: v, end: o, t: b ? "应答" : "无应答", bad: !b }), b;
      }, d = () => {
        t.push([o, 0]), s.push([o + r, 1]), t.push([o + r * 2, 1]), i.push({ at: o, end: o + r * 3, t: "停止" }), o += r * 4;
      }, u = (f) => "0x" + f.toString(16).toUpperCase().padStart(2, "0"), c = n.ask === n.real;
      if (a("起始"), !h(n.ask << 1, `地址 ${u(n.ask)} 写`, c)) return d(), { sda: t, scl: s, marks: i, end: o, result: `没有设备应答 ${u(n.ask)}，读取失败`, ok: false };
      h(n.reg, `寄存器 ${u(n.reg)}`, true), a("重新起始"), h(n.ask << 1 | 1, `地址 ${u(n.ask)} 读`, true);
      let m = o;
      for (let f = 7; f >= 0; f--) l(n.data >> f & 1);
      i.push({ at: m, end: o, t: `数据 ${u(n.data)}` });
      let p = o;
      return l(1), i.push({ at: p, end: o, t: "不再读" }), d(), { sda: t, scl: s, marks: i, end: o, result: n.pull === "weak" ? "上升沿太慢，高速时会偶尔读错" : `读到 ${u(n.data)}`, ok: n.pull === "ok" };
    }
    function qs(n, t, s) {
      let i = s, o = () => (i = i * 16807 % 2147483647) / 2147483647, r = [[0, 1]];
      for (let [l, a] of [[n, 0], [t, 1]]) {
        let h = l;
        for (let d = 0; d < 3 + Math.floor(o() * 4); d++) r.push([h, a]), h += 0.4 + o() * 1.6, r.push([h, 1 - a]), h += 0.3 + o() * 1.2;
        r.push([h, a]);
      }
      return r;
    }
    function Us(n) {
      let t = 0;
      for (let s = 1; s < n.length; s++) n[s][1] === 0 && n[s - 1][1] === 1 && t++;
      return t;
    }
    function Ws(n, t, s) {
      let i = [[0, n[0][1]]], o = n[0][1];
      return n.forEach(([r, l], a) => {
        let h = n[a + 1]?.[0] ?? s;
        l !== o && h - r >= t && (o = l, i.push([r + t, l]));
      }), i;
    }
    var lo = (n) => [...n].sort((t, s) => t - s)[Math.floor(n.length / 2)], ao = (n) => n.reduce((t, s) => t + s, 0) / n.length, co = (n) => Math.max(0, Math.min(180, (n - 500) / 2e3 * 180)), ho = (n) => n * 58;
    function po(n, t, s, i) {
      return n && t || s && i ? "short" : n && i ? "forward" : s && t ? "back" : t && i || n && s ? "brake" : "coast";
    }
    function mo(n, t, s, i, o, r) {
      return n.state === "ok" ? t >= i ? { state: "pending", since: s } : n : n.state === "pending" ? t < i ? { state: "ok", since: s } : s - n.since >= r ? { state: "alarm", since: s } : n : t <= o ? { state: "ok", since: s } : n;
    }
    var N1 = [{ id: "power", n: "电源没有接上", fix: "所有点都是 0 伏，问题在最前面" }, { id: "wire", n: "引脚到电阻的线断了", fix: "B 有电而 C 没有，断在它们之间" }, { id: "pin", n: "引脚没有设为输出，或程序没有运行", fix: "A 有电，B 没有，供电正常但引脚没有输出高电平" }, { id: "res", n: "电阻虚焊", fix: "C 有电而 D 没有，电压到不了灯" }, { id: "rev", n: "发光二极管装反了", fix: "没有电流，电阻上没有压降，所以 C 和 D 都是 3.3 伏，而 E 是 0 伏" }, { id: "gnd", n: "灯的负极没有接地", fix: "没有回路就没有电流，C 和 D 都是电源电压。E 本该是 0 伏，却量到了电压" }];
    function Xs(n, t) {
      return { none: [3.3, 3.28, 3.28, 2.02, 0], power: [0, 0, 0, 0, 0], pin: [3.3, 0, 0, 0, 0], wire: [3.3, 3.3, 0, 0, 0], res: [3.3, 3.3, 3.3, 0, 0], rev: [3.3, 3.3, 3.3, 3.3, 0], gnd: [3.3, 3.3, 3.3, 3.3, 1.6] }[n]["ABCDE".indexOf(t)];
    }
    g();
    var B0 = ie(le());
    var I0 = 86, Ks = 700, C1 = 74;
    function ft({ traces: n, end: t, unit: s, marks: i = [], dots: o = [], now: r, label: l }) {
      let a = (p) => I0 + p / t * Ks, h = n.length * C1 + 44 + (i.length ? 26 : 0), d = i.length ? 34 : 10, u = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4, 5e4].find((p) => t / p <= 8) ?? t, c = Array.from({ length: Math.floor(t / u) + 1 }, (p, f) => f * u), m = (p, f) => {
        let y = p.max ?? 1, b = (E) => f + 50 - Math.max(0, Math.min(y, E)) / y * 42;
        if (p.pts) return p.pts.map(([E, $], S) => `${S ? "L" : "M"}${a(E).toFixed(1)} ${b($).toFixed(1)}`).join("");
        let x = p.wave, v = `M${I0} ${b(x[0][1] * y)}`;
        return x.forEach(([E, $], S) => {
          if (!S || E > t) return;
          let A = Math.min(x[S + 1]?.[0] ?? t, t);
          if (p.slow && $) for (let w = 0; w <= 8; w++) {
            let _ = (A - E) * w / 8;
            v += `L${a(E + _).toFixed(1)} ${b(y * (1 - Math.exp(-_ / p.slow))).toFixed(1)}`;
          }
          else v += `H${a(E).toFixed(1)}V${b($ * y)}`;
        }), v + `H${a(t)}`;
      };
      return e.createElement(e.Fragment, null, e.createElement("div", { className: "scope" }, e.createElement("svg", { viewBox: `0 0 800 ${h}`, role: "img", "aria-label": l }, c.map((p) => e.createElement("g", { key: p, className: "gr" }, e.createElement("path", { d: `M${a(p)} ${d}V${d + n.length * C1 - 14}` }), e.createElement("text", { x: a(p), y: h - 8 }, p))), e.createElement("text", { className: "gu", x: "8", y: h - 8 }, s), i.map((p, f) => {
        let y = a(p.end) - a(p.at);
        return e.createElement("g", { key: f, className: "mk" + (p.bad ? " bad" : "") + (r !== void 0 && r >= p.at && r < p.end ? " on" : "") }, e.createElement("rect", { x: a(p.at) + 1, y: 4, width: Math.max(2, y - 2), height: 22, rx: "2" }), y > p.t.length * 8 && e.createElement("text", { x: a(p.at) + y / 2, y: 20 }, p.t));
      }), n.map((p, f) => {
        let y = d + f * C1;
        return e.createElement("g", { key: p.n }, e.createElement("text", { className: "tn", x: "8", y: y + 26 }, p.n), r !== void 0 && p.wave && e.createElement("text", { className: "tv", x: "8", y: y + 44 }, vn(p.wave, r) ? "高" : "低"), p.at?.map((b, x) => e.createElement("g", { key: b.t, className: "th" }, e.createElement("path", { d: `M${I0} ${y + 50 - b.v / (p.max ?? 1) * 42}H${I0 + Ks}` }), e.createElement("text", { className: x % 2 ? "lt" : "", x: x % 2 ? I0 + 6 : I0 + Ks - 4, y: y + 46 - b.v / (p.max ?? 1) * 42 }, b.t))), e.createElement("path", { className: "tr " + (p.c ?? "ca"), d: m(p, y) }));
      }), o.map((p, f) => p < t && e.createElement("circle", { key: f, className: "sd", cx: a(p), cy: d + (n[0].wave && vn(n[0].wave, p) ? 8 : 50), r: "3.5" })), r !== void 0 && e.createElement("path", { className: "nw", d: `M${a(r)} ${d - 4}V${d + n.length * C1 - 14}` }))), e.createElement("details", { className: "howread" }, e.createElement("summary", null, "这张图怎么读"), e.createElement("p", null, "横着是时间，竖着是电压高低，像心电图一样从左往右看。先找节奏最规律的那条（时钟），它每跳一下，就看另一条此刻是高还是低。上方的色块已经把每一段翻译成了文字。")));
    }
    function j0(n) {
      let [t, s] = (0, B0.useState)(0), i = (0, B0.useRef)(0);
      return (0, B0.useEffect)(() => {
        if (!n) return;
        let o = 0;
        i.current = 0;
        let r = (l) => {
          i.current && s((a) => a + Math.min(100, l - i.current)), i.current = l, o = requestAnimationFrame(r);
        };
        return o = requestAnimationFrame(r), () => cancelAnimationFrame(o);
      }, [n]), t;
    }
    function qt({ name: n, value: t, set: s, items: i }) {
      return e.createElement("div", { className: "ctl" }, e.createElement("span", null, n), e.createElement("div", { className: "seg", role: "group", "aria-label": n }, i.map(([o, r]) => e.createElement("button", { key: o, "aria-pressed": o === t, onClick: () => s(o) }, r))));
    }
    function He({ name: n, value: t, set: s, min: i, max: o, step: r = 1, show: l }) {
      return e.createElement("label", { className: "ctl" }, e.createElement("span", null, n), e.createElement("input", { type: "range", min: i, max: o, step: r, value: t, onChange: (a) => s(+a.target.value) }), e.createElement("b", null, l));
    }
    var ht = ({ children: n, bad: t }) => e.createElement("p", { className: "say" + (t ? " bad" : ""), "aria-live": "polite" }, n), wn = ({ on: n, set: t }) => e.createElement("button", { className: "btn", onClick: () => t(!n) }, n ? "暂停" : "播放");
    function w2() {
      let [n, t] = (0, he.useState)(40), [s, i] = (0, he.useState)(1e3), [o, r] = (0, he.useState)(true), l = j0(o && s < 10), a = 1e3 / s, h = s < 10 ? +(l % a < a * n / 100) : (n / 100) ** 0.6, d = [[0, 0]];
      if (n) for (let u = 0; u < 4; u++) d.push([u * a, 1]), n < 100 && d.push([u * a + a * n / 100, 0]);
      return e.createElement(e.Fragment, null, e.createElement(He, { name: "占空比", value: n, set: t, min: 0, max: 100, show: n + "%" }), e.createElement(qt, { name: "频率", value: s, set: i, items: [[2, "2 赫兹"], [100, "100 赫兹"], [1e3, "1000 赫兹"]] }), e.createElement("svg", { className: "sch", viewBox: "0 0 800 150", role: "img", "aria-label": "引脚经电阻接发光二极管再接地" }, e.createElement("rect", { className: "chip", x: "40", y: "35", width: "130", height: "80", rx: "4" }), e.createElement("text", { x: "105", y: "70" }, "单片机"), e.createElement("text", { className: "s", x: "105", y: "92" }, "PWM 引脚"), e.createElement("path", { className: "w", d: "M170 75H290M390 75H500M560 75H680V115" }), e.createElement("rect", { className: "part", x: "290", y: "60", width: "100", height: "30", rx: "2" }), e.createElement("text", { x: "340", y: "80" }, "330 Ω"), e.createElement("circle", { className: "glow", cx: "530", cy: "75", r: "46", style: { opacity: h * 0.55 } }), e.createElement("circle", { className: "led", cx: "530", cy: "75", r: "26", style: { opacity: 0.25 + h * 0.75 } }), e.createElement("path", { className: "w", d: "M660 115H700M667 122H693M674 129H686" })), e.createElement(ft, { label: "PWM 波形", unit: (a >= 100, "毫秒"), end: a * 4, traces: [{ n: "引脚电压", max: 3.3, wave: d, at: [{ v: 3.3 * n / 100, t: `平均 ${(3.3 * n / 100).toFixed(2)} V` }] }] }), e.createElement(ht, null, s < 10 ? "频率太低，眼睛能看出在闪。" : s === 100 ? "肉眼看着是稳定的，但相机拍会有条纹。" : "开关得足够快，看到的是平均亮度。", "引脚只有高和低两种电压，变化的是通电时间的比例。", s < 10 && e.createElement(wn, { on: o, set: r })));
    }
    function k2() {
      let [n, t] = (0, he.useState)(7), [s, i] = (0, he.useState)(20), [o, r] = (0, he.useState)({ raw: 0, ok: 0 }), l = (0, he.useMemo)(() => qs(20, 95, n), [n]), a = s ? Ws(l, s, 160) : l;
      return e.createElement(e.Fragment, null, e.createElement("div", { className: "ctl" }, e.createElement("button", { className: "big-key", onClick: () => {
        let d = n + 13, u = qs(20, 95, d);
        t(d), r((c) => ({ raw: c.raw + Us(u), ok: c.ok + Us(s ? Ws(u, s, 160) : u) }));
      } }, "按一下"), e.createElement("b", null, "不消抖：", o.raw, " 次"), e.createElement("b", null, "消抖后：", o.ok, " 次"), o.raw > 0 && e.createElement("button", { className: "link", onClick: () => r({ raw: 0, ok: 0 }) }, "清零")), e.createElement(He, { name: "稳定多久才承认", value: s, set: (d) => {
        i(d), r({ raw: 0, ok: 0 });
      }, min: 0, max: 50, show: s + " 毫秒" }), e.createElement(ft, { label: "按键抖动波形", unit: "毫秒", end: 160, traces: [{ n: "引脚原始", wave: l }, { n: "程序认为", wave: a, c: "cb" }] }), e.createElement(ht, { bad: s < 6 }, s < 6 ? "等待太短，抖动会被当成多次按下。" : s > 35 ? "抖动都滤掉了，但按下后要等一会儿才有反应，手会觉得迟钝。" : "抖动被滤掉，每次按下只算一次。", "金属触点碰到一起会弹跳几下，所以一次按下在引脚上是好几个脉冲。"));
    }
    var uo = [[4800, "4800"], [9600, "9600"], [19200, "19200"], [115200, "115200"]];
    function $2() {
      let [n, t] = (0, he.useState)("Hi"), [s, i] = (0, he.useState)(9600), [o, r] = (0, he.useState)(9600), l = io(n || " ", s), a = ro(l.w, o, l.end), h = a.map((u) => u.c).join(""), d = h === n && a.every((u) => u.ok);
      return e.createElement(e.Fragment, null, e.createElement("label", { className: "ctl" }, e.createElement("span", null, "发送内容"), e.createElement("input", { value: n, maxLength: 3, onChange: (u) => t(u.target.value.replace(/[^ -~]/g, "")) })), e.createElement(qt, { name: "发送方波特率", value: s, set: i, items: uo }), e.createElement(qt, { name: "接收方波特率", value: o, set: r, items: uo }), e.createElement(ft, { label: "串口波形和接收方的采样点", unit: "微秒", end: l.end, marks: l.marks, dots: a.flatMap((u) => u.at), traces: [{ n: "TX 线", wave: l.w }] }), e.createElement(ht, { bad: !d }, "接收方在圆点处读电平，得到“", h || "什么都没有", "”。", d ? "两边速度一致，圆点正好落在每一位的中间。" : `两边速度不同，圆点落在了错误的位上${a.some((u) => !u.ok) ? "，停止位也不对，硬件会报帧错误" : ""}。这就是乱码的来历。`));
    }
    function N2() {
      let [n, t] = (0, he.useState)("ok"), [s, i] = (0, he.useState)(118), [o, r] = (0, he.useState)(0), l = (0, he.useMemo)(() => oo({ ask: s, real: 118, pull: n, reg: 208, data: 88 }), [s, n]), a = Math.min(o, l.end), h = l.marks.find((u) => a >= u.at && a < u.end), d = { 起始: "SCL 为高时，SDA 由高变低，告诉所有设备“要开始了”", 重新起始: "不放开总线，直接改成读方向", 应答: "第 9 个时钟，对方把 SDA 拉低，表示收到", 无应答: "第 9 个时钟 SDA 还是高，说明没有设备认领这个地址", 不再读: "主机读够了，故意不应答", 停止: "SCL 为高时，SDA 由低变高，总线放开" };
      return e.createElement(e.Fragment, null, e.createElement(qt, { name: "上拉电阻", value: n, set: (u) => {
        t(u), r(0);
      }, items: [["ok", "4.7 kΩ"], ["weak", "100 kΩ，太大"], ["none", "没接"]] }), e.createElement(qt, { name: "访问的地址", value: s, set: (u) => {
        i(u), r(0);
      }, items: [[118, "0x76，正确"], [119, "0x77，错误"]] }), e.createElement(ft, { label: "I2C 两根线的波形", unit: "微秒", end: l.end, marks: l.marks, now: n === "none" ? void 0 : a, traces: [{ n: "SCL 时钟", wave: l.scl, slow: n === "weak" ? 5 : 0 }, { n: "SDA 数据", wave: l.sda, slow: n === "weak" ? 5 : 0, c: "cb" }] }), n !== "none" && e.createElement(He, { name: "移动光标", value: a, set: r, min: 0, max: Math.floor(l.end), show: h?.t ?? "空闲" }), e.createElement(ht, { bad: !l.ok }, l.result, "。", h ? (d[h.t] ?? (h.t.startsWith("数据") ? "设备把寄存器的内容一位位放到 SDA 上，高位在前" : "SCL 每来一个脉冲，读一位 SDA，高位在前")) + "。" : "", n === "none" ? "设备只能把线拉低，不能推高。没有上拉电阻，线就永远回不到高电平。" : n === "weak" ? "电阻太大，给线上的寄生电容充电很慢，上升沿变成斜坡。" : ""));
    }
    function C2() {
      let [n, t] = (0, he.useState)(80), [s, i] = (0, he.useState)(true), [o, r] = (0, he.useState)(true), l = j0(o), a = n > 400, h = ho(n), d = 2600, u = l % d / d, c = 130 + Math.min(n, 450) * 1.35, m = u * 2 <= 1 ? 130 + (c - 130) * u * 2 : c - (c - 130) * (u * 2 - 1);
      return e.createElement(e.Fragment, null, e.createElement(He, { name: "障碍物距离", value: n, set: t, min: 3, max: 450, show: n + " 厘米" }), e.createElement(qt, { name: "ECHO 接法", value: s ? 1 : 0, set: (p) => i(!!p), items: [[1, "经过分压"], [0, "直接接 3.3 V 引脚"]] }), e.createElement("svg", { className: "sch", viewBox: "0 0 800 150", role: "img", "aria-label": `声波往返，距离 ${n} 厘米` }, e.createElement("rect", { className: "chip", x: "30", y: "40", width: "90", height: "70", rx: "4" }), e.createElement("circle", { className: "part", cx: "58", cy: "75", r: "17" }), e.createElement("circle", { className: "part", cx: "96", cy: "75", r: "17" }), e.createElement("rect", { className: "wall", x: c, y: "15", width: "16", height: "120" }), !(a && u > 0.5) && [0, 12, 24].map((p) => e.createElement("path", { key: p, className: "snd", d: u < 0.5 ? `M${m - p} 45Q${m - p + 14} 75 ${m - p} 105` : `M${m + p} 45Q${m + p - 14} 75 ${m + p} 105`, style: { opacity: 1 - p / 34 } })), e.createElement("path", { className: "dim", d: `M130 135H${c}` }), e.createElement("text", { x: (130 + c) / 2, y: "131" }, n, " cm")), e.createElement(ft, { label: "触发和回波", unit: "微秒", end: 3e4, traces: [{ n: "TRIG", wave: [[0, 0], [300, 1], [600, 0]] }, { n: "ECHO", max: s ? 3.3 : 5, wave: a ? [[0, 0]] : [[0, 0], [900, 1], [900 + h, 0]], c: "cb", at: s ? [] : [{ v: 3.6, t: "3.3 V 引脚的承受上限约 3.6 V" }] }] }), e.createElement(ht, { bad: a || !s }, a ? "超出量程，没有回波。程序必须设超时，并把结果当作“没测到”，不能当成 0 厘米。" : `回波宽度 ${h.toLocaleString("en-US")} 微秒 ÷ 58 = ${n} 厘米。声音走了一个来回，所以要除以 2。`, !s && "注意：模块输出 5 伏，直接接会损坏引脚，要用 1 kΩ 和 2 kΩ 分压。", " ", e.createElement(wn, { on: o, set: r })));
    }
    function S2() {
      let [n, t] = (0, he.useState)(1500), s = co(n), i = (180 - s) * Math.PI / 180;
      return e.createElement(e.Fragment, null, e.createElement(He, { name: "高电平时间", value: n, set: t, min: 500, max: 2500, step: 10, show: (n / 1e3).toFixed(2) + " 毫秒" }), e.createElement("svg", { className: "sch", viewBox: "0 0 800 170", role: "img", "aria-label": `舵机转到 ${Math.round(s)} 度` }, e.createElement("rect", { className: "chip", x: "340", y: "110", width: "120", height: "50", rx: "4" }), e.createElement("text", { x: "400", y: "140" }, "舵机"), e.createElement("path", { className: "arc", d: "M310 110A90 90 0 0 1 490 110" }), e.createElement("path", { className: "arm", d: `M400 110L${400 + 82 * Math.cos(i)} ${110 - 82 * Math.sin(i)}` }), e.createElement("circle", { className: "part", cx: "400", cy: "110", r: "10" }), e.createElement("text", { x: "290", y: "115" }, "0°"), e.createElement("text", { x: "515", y: "115" }, "180°"), e.createElement("text", { x: "600", y: "60", className: "n" }, Math.round(s), "°")), e.createElement(ft, { label: "舵机控制脉冲", unit: "毫秒", end: 40, traces: [{ n: "信号", wave: [[0, 0], [1, 1], [1 + n / 1e3, 0], [21, 1], [21 + n / 1e3, 0]] }] }), e.createElement(ht, null, "每 20 毫秒发一个脉冲，舵机只看脉冲有多宽，不看占空比。", n < 700 || n > 2300 ? "已经接近极限。多数便宜舵机到不了这里，会顶住外壳嗡嗡响并发热。" : "停止发脉冲，它就不再用力保持角度。"));
    }
    function E2() {
      let [n, t] = (0, he.useState)([true, false, false, true]), [s, i] = (0, he.useState)(true), o = j0(s), r = po(n[0], n[1], n[2], n[3]), l = r === "forward" ? 1 : r === "back" ? -1 : 0, a = (0, he.useRef)(0), h = (0, he.useRef)(0);
      a.current += l * (o - h.current) * 0.35, h.current = o;
      let d = [["前进", [true, false, false, true]], ["后退", [false, true, true, false]], ["滑行", [false, false, false, false]], ["刹车", [false, true, false, true]]], u = { forward: "M300 20V95H500V170", back: "M500 20V95H300V170", brake: "M300 95H500V150H300V95", short: n[0] && n[1] ? "M300 20V170" : "M500 20V170", coast: "" }[r], c = { forward: "左上和右下导通，电流从左往右流过电机，正转。", back: "右上和左下导通，电流反过来，反转。", coast: "全部断开，电机靠惯性慢慢停。", brake: "电机两端接在一起，自己发的电又拖住自己，停得很快。", short: "同一侧上下同时导通，电源直接接地！几毫秒内就会烧坏。驱动芯片内部有保护，自己搭的电路必须避免。" }[r];
      return e.createElement(e.Fragment, null, e.createElement("div", { className: "ctl" }, e.createElement("span", null, "常用状态"), e.createElement("div", { className: "seg" }, d.map(([m, p]) => e.createElement("button", { key: m, "aria-pressed": p.join() === n.join(), onClick: () => t(p) }, m)))), e.createElement("div", { className: "ctl" }, e.createElement("span", null, "单独控制开关"), ["左上", "左下", "右上", "右下"].map((m, p) => e.createElement("label", { key: m, className: "inl" }, e.createElement("input", { type: "checkbox", checked: n[p], onChange: () => t(n.map((f, y) => y === p ? !f : f)) }), m))), e.createElement("svg", { className: "sch", viewBox: "0 0 800 195", role: "img", "aria-label": "H 桥，" + c }, e.createElement("path", { className: "w", d: "M240 20H560M240 170H560M300 20V40M300 80V110M300 150V170M500 20V40M500 80V110M500 150V170M300 95H370M430 95H500" }), e.createElement("text", { x: "215", y: "25" }, "电源"), e.createElement("text", { x: "215", y: "175" }, "地"), [[300, 40, 0], [300, 110, 1], [500, 40, 2], [500, 110, 3]].map(([m, p, f]) => e.createElement("path", { key: f, className: "sw" + (n[f] ? " on" : ""), d: n[f] ? `M${m} ${p}V${p + 40}` : `M${m} ${p}V${p + 6}L${m + 18} ${p + 34}M${m} ${p + 36}V${p + 40}` })), u && e.createElement("path", { className: "flow" + (r === "short" ? " bad" : ""), d: u, style: { strokeDashoffset: -(o / 22) % 24 } }), e.createElement("circle", { className: "chip", cx: "400", cy: "95", r: "30" }), e.createElement("path", { className: "arm", d: "M400 95L400 72", transform: `rotate(${a.current % 360} 400 95)` })), e.createElement(ht, { bad: r === "short" }, c, " ", e.createElement(wn, { on: s, set: i })));
    }
    function z2() {
      let [n, t] = (0, he.useState)(1.6), [s, i] = (0, he.useState)(0.15), [o, r] = (0, he.useState)(true), [l, a] = (0, he.useState)(true), h = j0(l), d = Math.floor(h / 120), u = (0, he.useRef)([]), c = (0, he.useRef)(-1);
      if (c.current !== d) {
        c.current = d;
        let f = (y) => {
          let b = Math.sin(y * 127.1) * 43758.5453;
          return b - Math.floor(b);
        };
        u.current = [...u.current, Math.max(0, Math.min(3.3, n + (f(d) - 0.5) * 2 * s + (o && d % 17 === 9 ? 1.4 : 0)))].slice(-80);
      }
      let m = u.current, p = (f) => m.map((y, b) => [b, f(m.slice(Math.max(0, b - 4), b + 1))]);
      return e.createElement(e.Fragment, null, e.createElement(He, { name: "真实电压", value: n, set: t, min: 0.2, max: 3, step: 0.05, show: n.toFixed(2) + " V" }), e.createElement(He, { name: "噪声", value: s, set: i, min: 0, max: 0.6, step: 0.05, show: "±" + s.toFixed(2) + " V" }), e.createElement("div", { className: "ctl" }, e.createElement("label", { className: "inl" }, e.createElement("input", { type: "checkbox", checked: o, onChange: (f) => r(f.target.checked) }), "偶尔出现毛刺"), e.createElement(wn, { on: l, set: a })), e.createElement(ft, { label: "原始读数与两种滤波", unit: "第几次", end: 80, traces: [{ n: "原始", max: 3.3, pts: m.map((f, y) => [y, f]) }, { n: "5 次平均", max: 3.3, pts: p(ao), c: "cb" }, { n: "5 次中位数", max: 3.3, pts: p(lo), c: "cc" }] }), e.createElement(ht, null, "突然拖动“真实电压”，看三条线谁跟得快。平均能压低细碎的噪声，但一个毛刺会拖累后面好几次；中位数会把毛刺整个丢掉。实际常常先取中位数，再做平均。"));
    }
    function M2() {
      let [n, t] = (0, he.useState)(26), [s, i] = (0, he.useState)(true), [o, r] = (0, he.useState)(true), l = j0(o), a = Math.floor(l / 200), h = (0, he.useRef)({ s: { state: "ok", since: 0 }, seen: -1, box: 0, hist: [] }), d = h.current;
      d.seen !== a && (d.seen = a, d.s = mo(d.s, n, a, 30, 28, 10), d.hist = [...d.hist, [a, n]].slice(-60), a % 2 === 0 && d.box++, s && a % 6 === 0 && (d.box = 0));
      let u = d.hist[0]?.[0] ?? 0, c = (m, p, f) => e.createElement("g", { className: "fs" + (d.s.state === p ? " on " + p : "") }, e.createElement("rect", { x: m, y: "52", width: "130", height: "50", rx: "25" }), e.createElement("text", { x: m + 65, y: "83" }, f));
      return e.createElement(e.Fragment, null, e.createElement(He, { name: "温度", value: n, set: t, min: 20, max: 38, step: 0.5, show: n.toFixed(1) + " °C" }), e.createElement("div", { className: "ctl" }, e.createElement("label", { className: "inl" }, e.createElement("input", { type: "checkbox", checked: s, onChange: (m) => i(m.target.checked) }), "网络正常"), e.createElement("b", null, "待发送：", d.box, " 条"), e.createElement(wn, { on: o, set: r })), e.createElement("svg", { className: "sch", viewBox: "0 0 800 150", role: "img", "aria-label": "报警状态机，当前 " + d.s.state }, c(60, "ok", "正常"), c(335, "pending", "待确认"), c(610, "alarm", "报警"), ["M190 66H335", "M465 77H610", "M335 90H190", "M675 102C675 152 125 152 125 104"].map((m) => e.createElement("path", { key: m, className: "ar", d: m, markerEnd: "url(#sa)" })), e.createElement("defs", null, e.createElement("marker", { id: "sa", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "8", markerHeight: "8", orient: "auto" }, e.createElement("path", { d: "M0 0L8 4 0 8z" }))), e.createElement("text", { className: "s", x: "262", y: "58" }, "到 30°"), e.createElement("text", { className: "s", x: "262", y: "108" }, "回落"), e.createElement("text", { className: "s", x: "537", y: "69" }, "持续 10 秒"), e.createElement("text", { className: "s", x: "400", y: "128" }, "降到 28°"), d.s.state === "pending" && e.createElement("text", { className: "s", x: "400", y: "44" }, "已经 ", a - d.s.since, " 秒")), e.createElement(ft, { label: "最近一分钟的温度", unit: "秒", end: 60, traces: [{ n: "温度", max: 20, pts: d.hist.map(([m, p]) => [m - u, p - 20]), at: [{ v: 10, t: "30° 触发" }, { v: 8, t: "28° 解除" }] }] }), e.createElement(ht, { bad: d.s.state === "alarm" }, d.s.state === "alarm" ? "正在报警。把温度降到 29 度，它不会停，要到 28 度。这段差距叫回差，防止在临界点反复响。" : d.s.state === "pending" ? "超过 30 度了，先等 10 秒确认，避免一阵热风就误报。" : "把温度拖到 30 度以上试试。", !s && "断网时读数先存在本机，恢复后一次补发。"));
    }
    function A2() {
      let [n, t] = (0, he.useState)(10), [s, i] = (0, he.useState)(1), o = n * s, r = 1e3 / (2 * Math.PI * o), l = o * 6;
      return e.createElement(e.Fragment, null, e.createElement(He, { name: "电阻", value: n, set: t, min: 1, max: 100, show: n + " kΩ" }), e.createElement(qt, { name: "电容", value: s, set: i, items: [[0.1, "0.1 μF"], [1, "1 μF"], [10, "10 μF"], [100, "100 μF"]] }), e.createElement(ft, { label: "电容充电曲线", unit: "毫秒", end: l, traces: [{ n: "电容电压", max: 3.3, pts: Array.from({ length: 61 }, (a, h) => [l * h / 60, 3.3 * (1 - Math.exp(-h / 10))]), at: [{ v: 3.3 * 0.632, t: "63.2%，用时 1τ" }, { v: 3.3 * 0.95, t: "95%，用时 3τ" }] }] }), e.createElement(ht, null, "τ = ", n, " kΩ × ", s, " μF = ", +o.toFixed(2), " 毫秒，大约 ", +(o * 5).toFixed(1), " 毫秒充满。用作低通滤波时，截止频率约 ", r >= 10 ? r.toFixed(0) : r.toFixed(2), " 赫兹，比它快的变化会被削弱。"));
    }
    var D2 = [["A", 90, "电源脚"], ["B", 235, "引脚"], ["C", 360, "电阻前"], ["D", 505, "灯正极"], ["E", 640, "灯负极"]];
    function Ys() {
      let n = (f) => {
        let y = N1.filter((b) => b.id !== f);
        return y[Math.floor(Math.random() * y.length)].id;
      }, [t, s] = (0, he.useState)("wire"), [i, o] = (0, he.useState)([]), [r, l] = (0, he.useState)(""), [a, h] = (0, he.useState)({ n: 0, ok: 0 });
      (0, he.useEffect)(() => {
        s(n());
      }, []);
      let d = N1.find((f) => f.id === t), u = i[i.length - 1], c = u ? Xs(t, u) : null, m = r === t, p = () => {
        s(n(t)), o([]), l("");
      };
      return e.createElement("div", null, e.createElement("svg", { className: "sch", viewBox: "0 0 800 210", role: "group", "aria-label": "不亮的指示灯电路，有五个测量点" }, e.createElement("rect", { className: "chip", x: "60", y: "40", width: "150", height: "80", rx: "4" }), e.createElement("text", { x: "135", y: "75" }, "单片机"), e.createElement("text", { className: "s", x: "135", y: "97" }, "程序让引脚输出高"), e.createElement("path", { className: "w", d: "M210 80H385M475 80H545M595 80H690V120" }), e.createElement("rect", { className: "part", x: "385", y: "65", width: "90", height: "30", rx: "2" }), e.createElement("text", { x: "430", y: "85" }, "330 Ω"), e.createElement("path", { className: "led off", d: "M550 62V98L590 80zM590 62V98" }), e.createElement("path", { className: "w", d: "M670 120H710M677 127H703M684 134H696" }), D2.map(([f, y, b]) => {
        let x = f === "A" ? 40 : 80;
        return e.createElement("g", { key: f, className: "pt" + (u === f ? " on" : ""), role: "button", tabIndex: 0, "aria-label": `量 ${f}，${b}`, onClick: () => o((v) => [...v, f]), onKeyDown: (v) => {
          (v.key === "Enter" || v.key === " ") && (v.preventDefault(), o((E) => [...E, f]));
        } }, e.createElement("circle", { cx: y, cy: x, r: "13" }), e.createElement("text", { x: y, y: x + 5 }, f), e.createElement("text", { className: "s", x: y, y: x + (f === "A" ? -20 : 34) }, b));
      }), e.createElement("g", { className: "dmm" }, e.createElement("rect", { x: "300", y: "140", width: "200", height: "60", rx: "6" }), e.createElement("text", { x: "400", y: "180" }, c === null ? "----" : c.toFixed(2) + " V"))), e.createElement("p", { className: "hint" }, "灯应该亮，但是没亮。黑表笔已经接地，点 A 到 E 测电压。已测 ", i.length, " 次", i.length > 0 && "：" + [...new Set(i)].map((f) => `${f}=${Xs(t, f).toFixed(2)}`).join("，")), e.createElement("fieldset", { className: "guess", disabled: !!r }, e.createElement("legend", null, "故障是什么？"), N1.map((f) => e.createElement("button", { key: f.id, className: "btn" + (r && f.id === t ? " yes" : r === f.id ? " no" : ""), onClick: () => {
        l(f.id), h((y) => ({ n: y.n + 1, ok: y.ok + +(f.id === t) }));
      } }, f.n))), r && e.createElement(ht, { bad: !m }, m ? `对了，用了 ${i.length} 次测量。` : `不对，是“${d.n}”。`, d.fix, "。", m && i.length > 4 && "试试先量中间的 C 点，一次就能排除一半。", " ", e.createElement("button", { className: "btn main", onClick: p }, "换一个故障")), a.n > 0 && e.createElement("p", { className: "hint" }, "做了 ", a.n, " 题，对 ", a.ok, " 题。"));
    }
    var S1 = [{ id: "pwm", n: "PWM 调光", one: "用开和关的比例控制亮度", C: w2, link: "hw-modules", code: `from machine import Pin, PWM

led = PWM(Pin(2), freq=1000)
led.duty_u16(65535 * 40 // 100)   # 占空比 40%` }, { id: "button", n: "按键消抖", one: "为什么按一次会触发好几次", C: k2, link: "hw-modules", code: `# 电平一变就重新计时，稳定超过 25 毫秒才承认
if v != self.last:
    self.last, self.at = v, now
elif v != self.stable and time.ticks_diff(now, self.at) > 25:
    self.stable = v
    return v == 0` }, { id: "uart", n: "串口", one: "波特率不一致为什么会乱码", C: $2, link: "exam-mcu", code: `from machine import UART

u = UART(1, baudrate=9600, tx=17, rx=16)   # 两边 TX 和 RX 要交叉接
u.write("Hi")` }, { id: "i2c", n: "I2C 总线", one: "看清地址、应答和上拉电阻", C: N2, link: "hw-modules", code: `from machine import I2C, Pin

i2c = I2C(0, scl=Pin(22), sda=Pin(21), freq=100_000)
print([hex(a) for a in i2c.scan()])          # 第一步永远是扫地址
print(i2c.readfrom_mem(0x76, 0xD0, 1))   # BMP280 的编号寄存器，应读到 0x58` }, { id: "sonar", n: "超声波测距", one: "声音的来回时间变成距离", C: C2, link: "arduino-car", code: `us = time_pulse_us(echo, 1, 30000)      # 必须给超时
cm = us / 58 if us > 0 else None        # 没有回波不能当成 0` }, { id: "servo", n: "舵机", one: "脉冲宽度决定角度", C: S2, link: "hw-modules", code: `servo = PWM(Pin(13), freq=50)
servo.duty_ns(1_500_000)      # 1.5 毫秒，中间位置` }, { id: "bridge", n: "H 桥驱动电机", one: "四个开关怎样让电机正反转", C: E2, link: "arduino-car", code: `digitalWrite(IN1, speed > 0);   // 方向
digitalWrite(IN2, speed < 0);
analogWrite(PWM_PIN, abs(speed)); // 速度` }, { id: "filter", n: "读数滤波", one: "平均和中位数各适合什么", C: z2, link: "esp32-station", code: `self.buf.append(x)
if len(self.buf) > 5:
    self.buf.pop(0)
return sorted(self.buf)[len(self.buf) // 2]` }, { id: "station", n: "报警状态机", one: "延时确认、回差和断网补发", C: M2, link: "esp32-station", code: `if self.state == self.OK and temp >= self.high:
    self.state, self.since = self.PENDING, now
elif self.state == self.ALARM and temp <= self.low:
    self.state = self.OK` }, { id: "rc", n: "RC 充电与滤波", one: "时间常数和截止频率", C: A2, link: "exam-mcu", code: `τ = R × C
V(t) = Vcc × (1 − e^(−t/τ))
f = 1 ÷ (2π R C)` }];
    function Js({ id: n }) {
      let t = S1.find((o) => o.id === n) ?? S1[0], { go: s } = Se(), i = ze.get(t.link);
      return e.createElement("div", { className: "full" }, e.createElement("header", { className: "card phead" }, e.createElement("h1", null, "信号实验"), e.createElement("p", null, "固件与接线编辑请使用", e.createElement(D, { to: "/sim" }, "仿真台"), "。本页按协议生成信号波形，支持串口与 I2C 解码。")), e.createElement("div", { className: "desk sim" }, e.createElement("div", { className: "desk-list" }, e.createElement("label", { className: "desk-pick" }, "选择实验", e.createElement("select", { value: t.id, onChange: (o) => s("/sim/" + o.target.value) }, S1.map((o) => e.createElement("option", { key: o.id, value: o.id }, o.n)))), e.createElement("div", { className: "desk-nav" }, e.createElement("ul", null, S1.map((o) => e.createElement("li", { key: o.id }, e.createElement("button", { "aria-current": o.id === t.id ? "page" : void 0, onClick: () => s("/sim/" + o.id) }, o.n)))))), e.createElement("section", { className: "sim-main", "aria-label": t.n }, e.createElement("h2", null, t.n, e.createElement("span", null, t.one)), e.createElement(t.C, { key: t.id }), e.createElement("div", { className: "sim-code" }, e.createElement("p", null, e.createElement("b", null, t.id === "fault" ? "排查顺序" : t.id === "rc" ? "公式" : "对应的代码"), e.createElement(oe, { className: "link", text: t.code })), e.createElement("pre", null, t.code)), e.createElement("p", null, "详细讲解：", e.createElement(D, { to: (i.kind === "example" ? "/x/" : "/a/") + i.id, className: "lk" }, i.title)))));
    }
    var Zs = ["浏览器", "后端", "数据库", "后端", "浏览器"], P2 = { none: { at: 99, code: "200", user: "已发送" }, net: { at: 0, code: "没有状态码", user: "网络断开了。内容已保留，恢复后点这里重试" }, auth: { at: 1, code: "403", user: "你没有权限在这里留言，请换一个账号" }, db: { at: 2, code: "500", user: "服务器暂时出错，留言没有保存，请稍后再试" } };
    function _2() {
      let [n, t] = (0, $e.useState)("none"), [s, i] = (0, $e.useState)(-1), o = (0, $e.useRef)(void 0), r = P2[n], l = s >= 0 && s === r.at, a = s >= 4;
      return (0, $e.useEffect)(() => () => clearTimeout(o.current), []), e.createElement("div", null, e.createElement("div", { className: "demo-ctl" }, e.createElement("button", { className: "btn", onClick: () => {
        clearTimeout(o.current);
        let d = (u) => {
          i(u), u < 4 && u !== r.at && (o.current = setTimeout(() => d(u + 1), 520));
        };
        d(0);
      } }, "发送一条留言"), e.createElement("div", { className: "seg", role: "group", "aria-label": "模拟故障" }, [["none", "一切正常"], ["net", "断网"], ["auth", "没有权限"], ["db", "数据库出错"]].map(([d, u]) => e.createElement("button", { key: d, "aria-pressed": n === d, onClick: () => {
        clearTimeout(o.current), t(d), i(-1);
      } }, u)))), e.createElement("ol", { className: "trip" }, Zs.map((d, u) => e.createElement("li", { key: u, className: u === s && l ? "bad" : u <= s ? "lit" : "" }, e.createElement("b", null, d), e.createElement("span", null, ["打包请求", "检查权限", "写入数据", "组织响应", "更新页面"][u])))), e.createElement("p", { className: "demo-say", "aria-live": "polite" }, s < 0 ? "点发送，看这条留言走到哪里。" : l ? e.createElement(e.Fragment, null, "停在", Zs[s], "。状态码：", r.code, "。用户应该看到：“", r.user, "”。") : a ? e.createElement(e.Fragment, null, "走完全程。状态码：200。用户看到：“已发送”。") : `正在经过${Zs[s]}……`));
    }
    var E1 = { lin: { n: "匀速", f: (n) => n, say: "每格距离相同，看不出重量，像被传送带拖着走。" }, io: { n: "缓入缓出", f: (n) => n * n * (3 - 2 * n), say: "两头密、中间疏，像有质量的东西启动再停下。" }, out: { n: "快出慢停", f: (n) => 1 - (1 - n) ** 3, say: "开头疏、结尾密，反应干脆，适合界面里的进入动作。" }, over: { n: "冲过头再回来", f: (n) => 1 + 2.7 * (n - 1) ** 3 + 1.7 * (n - 1) ** 2, say: "越过终点再收回来，显得有弹性，用多了会轻浮。" } };
    function O2() {
      let [n, t] = (0, $e.useState)("io"), [s, i] = (0, $e.useState)(12), [o, r] = (0, $e.useState)(0), l = (0, $e.useRef)(0), a = (0, $e.useMemo)(() => Array.from({ length: s + 1 }, (u, c) => E1[n].f(c / s)), [n, s]), h = (u) => 40 + u * 480, d = () => {
        cancelAnimationFrame(l.current);
        let u = performance.now(), c = (m) => {
          let p = Math.floor((m - u) / 1e3 * 12);
          r(Math.min(s, p)), p < s && (l.current = requestAnimationFrame(c));
        };
        l.current = requestAnimationFrame(c);
      };
      return (0, $e.useEffect)(() => () => cancelAnimationFrame(l.current), []), e.createElement("div", null, e.createElement("div", { className: "demo-ctl" }, e.createElement("button", { className: "btn", onClick: d }, "播放"), e.createElement("div", { className: "seg", role: "group", "aria-label": "间距类型" }, Object.entries(E1).map(([u, c]) => e.createElement("button", { key: u, "aria-pressed": n === u, onClick: () => {
        t(u), r(0);
      } }, c.n))), e.createElement("label", { className: "slide" }, "张数 ", s, e.createElement("input", { type: "range", min: 4, max: 24, value: s, onChange: (u) => {
        i(+u.target.value), r(0);
      } }))), e.createElement("svg", { viewBox: "0 0 600 130", className: "demo-svg", role: "img", "aria-label": `${E1[n].n}的间距图` }, e.createElement("line", { x1: "40", x2: "560", y1: "100", y2: "100", className: "ax" }), a.map((u, c) => e.createElement("g", { key: c }, e.createElement("circle", { cx: h(u), cy: "55", r: "20", className: "ghost" }), e.createElement("line", { x1: h(u), x2: h(u), y1: "94", y2: "106", className: "ax" }))), e.createElement("circle", { cx: h(a[Math.min(o, s)]), cy: "55", r: "20", className: "ball" })), e.createElement("p", { className: "demo-say" }, E1[n].say, "按每秒 12 张播放，刻度越稀，动得越快。"));
    }
    var fo = { a: { n: "只靠色相区分", bg: "#c98a78", sub: "#7fa06b", main: "#7c93c9" }, b: { n: "明度也拉开", bg: "#e9dccb", sub: "#9fb08d", main: "#24386b" } };
    function T2() {
      let [n, t] = (0, $e.useState)("a"), [s, i] = (0, $e.useState)(false), o = fo[n];
      return e.createElement("div", null, e.createElement("div", { className: "demo-ctl" }, e.createElement("div", { className: "seg", role: "group", "aria-label": "配色方案" }, ["a", "b"].map((r) => e.createElement("button", { key: r, "aria-pressed": n === r, onClick: () => t(r) }, fo[r].n))), e.createElement("label", { className: "tick" }, e.createElement("input", { type: "checkbox", checked: s, onChange: (r) => i(r.target.checked) }), "去掉颜色")), e.createElement("svg", { viewBox: "0 0 600 220", className: "demo-svg", style: { filter: s ? "grayscale(1)" : "none" }, role: "img", "aria-label": "山坡上的小屋和人物" }, e.createElement("rect", { width: "600", height: "220", fill: o.bg }), e.createElement("path", { d: "M0 170 L140 80 L260 150 L390 70 L600 165 V220 H0Z", fill: o.sub }), e.createElement("g", { fill: o.main }, e.createElement("path", { d: "M388 128l44-34 44 34v46h-88z" }), e.createElement("circle", { cx: "300", cy: "140", r: "9" }), e.createElement("path", { d: "M291 150h18l5 34h-28z" }))), e.createElement("p", { className: "demo-say" }, s ? n === "a" ? "去色后，小屋和人融进了山里。明度没有拉开，颜色再漂亮也托不住主角。" : "去色后主角依然清楚。明暗关系已经把画面立住了。" : "先勾选“去掉颜色”，再比较两种配色。"));
    }
    function L2() {
      let [n, t] = (0, $e.useState)(20), [s, i] = (0, $e.useState)(false), [o, r] = (0, $e.useState)(1), l = (0, $e.useMemo)(() => {
        let u = o * 9301 + 49297, c = () => (u = u * 16807 % 2147483647) / 2147483647;
        return c(), c(), Array.from({ length: 200 }, () => Array.from({ length: n }, c));
      }, [n, o]), a = s ? 0.05 / n : 0.05, h = l.filter((u) => u.some((c) => c < a)).length, d = Math.round(h / 200 * 100);
      return e.createElement("div", null, e.createElement("div", { className: "demo-ctl" }, e.createElement("button", { className: "btn", onClick: () => r((u) => u + 1) }, "重做 200 次实验"), e.createElement("label", { className: "slide" }, "每次检验 ", n, " 个指标", e.createElement("input", { type: "range", min: 1, max: 40, value: n, onChange: (u) => t(+u.target.value) })), e.createElement("label", { className: "tick" }, e.createElement("input", { type: "checkbox", checked: s, onChange: (u) => i(u.target.checked) }), "做多重比较校正")), e.createElement("div", { className: "noise", role: "img", "aria-label": `200 次实验中有 ${h} 次出现假阳性` }, l.map((u, c) => e.createElement("i", { key: c, className: u.some((m) => m < a) ? "hot" : "" }))), e.createElement("p", { className: "demo-say" }, "这里的所有指标其实都没有真实差别，但 ", d, "% 的实验至少碰出了一个“显著”。", s ? "校正之后，误报回到了 5% 左右。" : "指标越多，越容易碰巧。试试勾选校正。"));
    }
    function I2() {
      let [n, t] = (0, $e.useState)(5), [s, i] = (0, $e.useState)(10), [o, r] = (0, $e.useState)(20), l = n / (s + o), a = l * o, h = l * l * s, d = a > 3.3;
      return e.createElement("div", null, e.createElement("div", { className: "demo-ctl" }, e.createElement("label", { className: "slide" }, "输入 ", n.toFixed(1), " V", e.createElement("input", { type: "range", min: 3, max: 12, step: 0.5, value: n, onChange: (u) => t(+u.target.value) })), e.createElement("label", { className: "slide" }, "上电阻 ", s, " kΩ", e.createElement("input", { type: "range", min: 1, max: 50, value: s, onChange: (u) => i(+u.target.value) })), e.createElement("label", { className: "slide" }, "下电阻 ", o, " kΩ", e.createElement("input", { type: "range", min: 1, max: 50, value: o, onChange: (u) => r(+u.target.value) }))), e.createElement("svg", { viewBox: "0 0 600 170", className: "demo-svg", role: "img", "aria-label": `输出电压 ${a.toFixed(2)} 伏` }, e.createElement("g", { className: "wire" }, e.createElement("path", { d: "M60 40H230M290 40H350V60M350 110V130H60" }), e.createElement("rect", { x: "230", y: "30", width: "60", height: "20" }), e.createElement("rect", { x: "340", y: "60", width: "20", height: "50" }), e.createElement("path", { d: "M350 50H470" })), e.createElement("circle", { cx: "350", cy: "50", r: "4", className: "dot" }), e.createElement("text", { x: "60", y: "28" }, n.toFixed(1), " V"), e.createElement("text", { x: "235", y: "20" }, s, " kΩ"), e.createElement("text", { x: "372", y: "90" }, o, " kΩ"), e.createElement("text", { x: "482", y: "56", className: d ? "hot" : "" }, a.toFixed(2), " V"), e.createElement("text", { x: "60", y: "152" }, "地")), e.createElement("p", { className: "demo-say" }, "电流 ", l.toFixed(2), " mA，上电阻发热 ", h.toFixed(2), " mW。", d ? "输出超过 3.3 V，会损坏多数 3.3 V 单片机的引脚。把下电阻调小。" : "输出在 3.3 V 以内，可以接到 3.3 V 单片机的模拟引脚。"));
    }
    function B2() {
      let { three: n } = ae(), t = (0, $e.useRef)(null), s = (0, $e.useRef)(null), [i, o] = (0, $e.useState)({ n: 200, inst: false, light: true, loop: false }), [r, l] = (0, $e.useState)({ calls: 0, frames: 0 }), [a, h] = (0, $e.useState)("");
      (0, $e.useEffect)(() => {
        let u = false, c = () => {
        };
        return n().then((m) => {
          if (u || !t.current) return;
          let p = t.current, f;
          try {
            f = new m.WebGLRenderer({ antialias: true });
          } catch {
            h("这台设备打不开三维画面，不影响阅读正文。");
            return;
          }
          f.setPixelRatio(Math.min(devicePixelRatio, 2)), p.appendChild(f.domElement);
          let y = new m.Scene(), b = new m.PerspectiveCamera(45, 2, 0.1, 100), x = new m.BoxGeometry(0.5, 0.5, 0.5), v = new m.MeshStandardMaterial({ color: "#2f6fed" });
          y.background = new m.Color("#eef1f5");
          let E = new m.DirectionalLight("#ffffff", 2), $ = new m.HemisphereLight("#ffffff", "#8d99ae", 1.2);
          E.position.set(3, 5, 2), y.add(E, $);
          let S = new m.Group(), A = 0.6, w = 0, _ = 0, G = false, z = null;
          y.add(S);
          let X = () => {
            w = 0, _++, b.position.set(Math.sin(A) * 9, 5.5, Math.cos(A) * 9), b.lookAt(0, 0, 0), f.render(y, b), l({ calls: f.info.render.calls, frames: _ }), G && P();
          }, P = () => {
            w || (w = requestAnimationFrame(X));
          }, H = (me, k) => [(me % k - (k - 1) / 2) * 0.8, 0, (Math.floor(me / k) - (k - 1) / 2) * 0.8];
          s.current = { set(me) {
            y.remove(S), S.traverse((C) => {
              C.isInstancedMesh && C.dispose();
            }), S = new m.Group();
            let k = Math.ceil(Math.sqrt(me.n));
            if (me.inst) {
              let C = new m.InstancedMesh(x, v, me.n), B = new m.Matrix4();
              for (let V = 0; V < me.n; V++) C.setMatrixAt(V, B.makeTranslation(...H(V, k)));
              S.add(C);
            } else for (let C = 0; C < me.n; C++) {
              let B = new m.Mesh(x, v);
              B.position.set(...H(C, k)), S.add(B);
            }
            S.scale.setScalar(Math.min(1, 9 / (k * 0.8))), y.add(S), E.visible = $.visible = me.light, G = me.loop, P();
          } };
          let K = new ResizeObserver(() => {
            let me = p.clientWidth, k = p.clientHeight;
            !me || !k || (f.setSize(me, k), b.aspect = me / k, b.updateProjectionMatrix(), P());
          });
          K.observe(p);
          let Pe = f.domElement;
          Pe.onpointerdown = (me) => {
            z = me.clientX, Pe.setPointerCapture(me.pointerId);
          }, Pe.onpointermove = (me) => {
            z !== null && (A -= (me.clientX - z) * 0.01, z = me.clientX, P());
          }, Pe.onpointerup = Pe.onpointercancel = () => {
            z = null;
          }, s.current.set(i), c = () => {
            G = false, cancelAnimationFrame(w), K.disconnect(), x.dispose(), v.dispose(), f.dispose(), Pe.remove(), s.current = null;
          };
        }).catch(() => h("三维库没有加载成功，请检查网络后刷新。")), () => {
          u = true, c();
        };
      }, [n]);
      let d = (u) => {
        let c = { ...i, ...u };
        o(c), s.current?.set(c);
      };
      return e.createElement("div", null, e.createElement("div", { className: "demo-ctl" }, e.createElement("label", { className: "slide" }, "方块数量 ", i.n, e.createElement("input", { type: "range", min: 1, max: 1e3, value: i.n, onChange: (u) => d({ n: +u.target.value }) })), e.createElement("label", { className: "tick" }, e.createElement("input", { type: "checkbox", checked: i.inst, onChange: (u) => d({ inst: u.target.checked }) }), "使用 InstancedMesh"), e.createElement("label", { className: "tick" }, e.createElement("input", { type: "checkbox", checked: i.light, onChange: (u) => d({ light: u.target.checked }) }), "开灯"), e.createElement("label", { className: "tick" }, e.createElement("input", { type: "checkbox", checked: i.loop, onChange: (u) => d({ loop: u.target.checked }) }), "不停重画")), a ? e.createElement("p", { className: "demo-say" }, a) : e.createElement("div", { className: "stage", ref: t, role: "img", "aria-label": "可以左右拖动旋转的方块阵列" }), e.createElement("p", { className: "demo-say" }, "每帧绘制 ", r.calls, " 次，已画 ", r.frames, " 帧。勾选 InstancedMesh，看绘制次数怎样变化；关灯会全黑；勾选“不停重画”，画面没变，帧数却一直涨。"));
    }
    var go = { request: _2, animate: O2, value: T2, stats: L2, circuit: I2, three: B2, fault: Ys };
    function kn({ id: n, body: t }) {
      let s = ze.get(n), i = ut.get(s.column), o = _0(s.column), r = o.findIndex((b) => b.id === n), l = o[r - 1], a = o[r + 1], [h, d] = Ke(), [u, c] = (0, z1.useState)(""), m = t.demo ? go[t.demo] : void 0, p = [...t.diagram ? [{ id: "dia", level: 2, text: "架构图" }] : [], ...t.toc, ...t.walk ? [{ id: "order", level: 2, text: "按什么顺序写" }, { id: "lines", level: 2, text: "逐行读关键源码" }] : [], ...t.quiz ? [{ id: "quiz", level: 2, text: `自测题（${t.quiz.length} 道）` }] : []];
      (0, z1.useEffect)(() => {
        let b = () => {
          let x = "";
          for (let v of document.querySelectorAll("#dia,.md h2[id],.md h3[id],#order,#lines,#quiz")) v.getBoundingClientRect().top < 110 && (x = v.id);
          c(x || t.toc[0]?.id || "");
        };
        return b(), addEventListener("scroll", b, { passive: true }), () => removeEventListener("scroll", b);
      }, [n, t.toc]);
      let f = (b) => {
        document.getElementById(b)?.scrollIntoView(), c(b);
      }, y = () => e.createElement("ul", null, p.map((b) => e.createElement("li", { key: b.id, className: "t" + b.level }, e.createElement("button", { "aria-current": u === b.id ? "location" : void 0, onClick: () => f(b.id) }, b.text))));
      return e.createElement("div", { className: "cols art" + (t.steps ? " withsteps" : "") }, e.createElement("aside", { className: "side left" }, e.createElement("div", { className: "card stick" }, e.createElement("h2", null, e.createElement(D, { to: "/c/" + i.id }, i.name)), e.createElement("ul", null, o.map((b) => e.createElement("li", { key: b.id }, e.createElement(D, { to: Ve(b), "aria-current": b.id === n ? "page" : void 0 }, b.title)))))), e.createElement("article", { className: "card post" }, e.createElement("h1", null, s.title), e.createElement("div", { className: "info" }, e.createElement("span", { className: "kind" }, c0[s.kind]), e.createElement("span", null, "更新于 ", t.updated), e.createElement("span", null, s.words, " 字"), s.kind === "tutorial" && e.createElement("span", null, "难度：", s.level), e.createElement("span", null, "专栏：", e.createElement(D, { to: "/c/" + i.id }, i.name))), s.kind === "tutorial" && e.createElement("p", { className: "abs" }, e.createElement("b", null, "摘要："), s.summary), e.createElement("details", { className: "mtoc" }, e.createElement("summary", null, "文章目录"), e.createElement(y, null)), t.steps && e.createElement($1, { steps: t.steps }), m && e.createElement("section", { className: "demo", "aria-label": "互动演示" }, e.createElement("h2", null, "动手试试"), e.createElement(m, null)), t.info && e.createElement(Kr, { i: t.info, title: s.title, repo: t.sources[0]?.u }), t.diagram && e.createElement(x1, { d: t.diagram, name: s.title, repo: t.sources[0]?.u }), e.createElement(T0, { html: t.html }), t.walk && e.createElement(so, { w: t.walk, repo: t.sources[0]?.u }), t.terms && t.terms.length > 2 && e.createElement(eo, { id: n, terms: t.terms }), t.quiz && e.createElement(Jr, { id: n, questions: t.quiz }), t.sources.length > 0 && e.createElement("section", { className: "src" }, e.createElement("h2", null, "参考来源"), e.createElement("p", null, "本文由以下资料归纳改写，代码另行编写。"), e.createElement("ul", null, t.sources.map((b) => e.createElement("li", { key: b.u }, e.createElement("a", { href: b.u, target: "_blank", rel: "noreferrer" }, b.n), e.createElement("span", null, "许可：", b.l), e.createElement("span", null, "用途：", b.w))))), e.createElement("div", { className: "end" }, e.createElement("button", { className: h[n] ? "btn" : "btn main", onClick: () => d((b) => ({ ...b, [n]: !b[n] })) }, h[n] ? "已学完，点此取消" : "标记为学完")), e.createElement("nav", { className: "pn", "aria-label": "前后文章" }, l ? e.createElement(D, { to: Ve(l) }, e.createElement("span", null, "上一篇"), l.title) : e.createElement("i", null), a ? e.createElement(D, { to: Ve(a) }, e.createElement("span", null, "下一篇"), a.title) : e.createElement("i", null))), e.createElement("aside", { className: "side right" }, e.createElement("div", { className: "card stick" }, t.steps && e.createElement(k1, { steps: t.steps, now: u, toc: t.toc }), e.createElement("h2", null, "目录"), e.createElement(y, null))));
    }
    g();
    var Be = ie(le());
    g();
    var j2 = (n) => n.charCodeAt(0) > 255 ? 15 : 8.4, M1 = (n) => n.kind === "choice" ? `${n.text}：${n.options?.[n.pick ?? 0]?.name ?? "未定"}` : n.text;
    function F2(n) {
      let t = [], s = "", i = 0, o = 0;
      for (let r of n.match(/[A-Za-z0-9.+#/-]+|\s|./gu) ?? [""]) {
        let l = [...r].reduce((a, h) => a + j2(h), 0);
        i + l > 190 && s && !/^[，。、：；）]$/.test(r) && (t.push(s), o = Math.max(o, i), s = "", i = 0), !(!s && r === " ") && (s += r, i += l);
      }
      return t.push(s), o = Math.max(o, i), { lines: t, w: Math.ceil(o) + 26, h: t.length * 21 + 13 };
    }
    function yo(n, t, s = false) {
      let i = [], o = /* @__PURE__ */ new Map(), r = (x, v, E, $) => {
        let S = { node: x, x: 0, y: 0, ...F2(M1(x)), depth: v, side: E, dir: 1, parent: $, hidden: 0 };
        return i.push(S), t[x.id] ? S.hidden = A1(x) - 1 : o.set(S, x.children.map((A, w) => r(A, v + 1, v ? E : w, S))), S;
      }, l = r(n, 0, 0), a = (x) => {
        let v = o.get(x) ?? [];
        return v.length ? Math.max(x.h, v.reduce((E, $) => E + a($) + 10, 0)) : x.h;
      }, h = o.get(l) ?? [];
      if (s && h.length > 2) {
        let x = h.reduce(($, S) => $ + a(S), 0), v = 0, E = ($) => {
          $.dir = -1, (o.get($) ?? []).forEach(E);
        };
        h.forEach(($, S) => {
          let A = a($);
          S && v + A / 2 > x / 2 && E($), v += A;
        });
      }
      let d = (x, v) => {
        let E = [];
        i.forEach((w) => {
          w.depth && w.dir === v && (E[w.depth] = Math.max(E[w.depth] ?? 0, w.w));
        });
        let $ = [0, l.w + 50];
        for (let w = 2; w <= E.length; w++) $[w] = $[w - 1] + (E[w - 1] ?? 0) + 46;
        let S = 0, A = (w) => {
          w.x = v === 1 ? $[w.depth] : l.w - $[w.depth] - w.w;
          let _ = o.get(w) ?? [], G = S;
          if (_.length) {
            if (_.forEach(A), w.y = (_[0].y + _[_.length - 1].y + _[_.length - 1].h) / 2 - w.h / 2, w.y < G) {
              let z = G - w.y, X = (P) => {
                P.y += z, (o.get(P) ?? []).forEach(X);
              };
              _.forEach(X), w.y = G, S += z;
            }
          } else w.y = S;
          S = Math.max(S, w.y + w.h + 10) + (w.depth === 1 ? 14 : 0);
        };
        return x.forEach(A), S;
      }, u = h.filter((x) => x.dir === 1), c = h.filter((x) => x.dir === -1), m = d(u, 1), p = d(c, -1), f = Math.max(m, p, l.h) / 2;
      i.forEach((x) => {
        x.depth && (x.y += f - (x.dir === 1 ? m : p) / 2);
      }), l.y = f - l.h / 2;
      let y = Math.min(...i.map((x) => x.x)), b = Math.min(...i.map((x) => x.y));
      return i.forEach((x) => {
        x.x -= y, x.y -= b;
      }), { nodes: i, w: Math.max(...i.map((x) => x.x + x.w)), h: Math.max(...i.map((x) => x.y + x.h)) };
    }
    var A1 = (n) => 1 + n.children.reduce((t, s) => t + A1(s), 0);
    function p0(n, t) {
      if (n.id === t) return n;
      for (let s of n.children) {
        let i = p0(s, t);
        if (i) return i;
      }
    }
    function Qs(n, t, s) {
      return n.id === t ? s(n) : { ...n, children: n.children.map((i) => Qs(i, t, s)).filter(Boolean) };
    }
    function xo(n) {
      let t = [`# ${n.title}`, "", n.one, ""], s = (i, o) => i.children.forEach((r) => {
        let l = r.kind === "choice" ? r.options?.[r.pick ?? 0] : void 0;
        t.push(`${"  ".repeat(o)}- ${r.kind === "limit" ? "注意：" : ""}${M1(r)}${l?.why ? `（${l.why}）` : ""}${r.note ? `：${r.note}` : ""}`), s(r, o + 1);
      });
      return s(n.root, 0), t.join(`
`);
    }
    function bo(n) {
      let t = [], s = [], i = [], o = (r, l) => r.children.forEach((a) => {
        if (a.kind === "choice") {
          let h = a.options?.[a.pick ?? 0];
          t.push(`- ${a.text}：${h?.name}。理由：${h?.why}。没有选：${a.options?.filter((d) => d !== h).map((d) => d.name).join("、") || "无"}`);
        } else if (a.kind === "limit") s.push(`- ${a.text}`);
        else if (!l.length) {
          let h = a.children.filter((d) => d.kind === "node").map((d) => d.text);
          h.length && i.push(`- ${a.text}：${h.join("、")}`);
        }
        o(a, [...l, a.text]);
      });
      return o(n.root, []), [`我要做：${n.title}。${n.one}。`, "", "模块", ...i, "", "已定的技术选择", ...t.length ? t : ["- 还没有，请先给我三个方案比较"], "", "现实约束，方案必须逐条回应", ...s.length ? s : ["- 还没有列出，请先帮我找出最可能忽略的五条"], "", "请按这个顺序来：", "1. 先指出这张架构里矛盾、缺失或过度设计的地方，不要写代码。", "2. 向我提问，直到能写出三条验收标准和明确不做的事。", "3. 选出最小的一条完整流程作为第一片，说明它经过哪些模块。", "4. 我确认后，只实现这一片，并用运行结果证明它满足验收标准。"].join(`
`);
    }
    var st = (n, t, s = "node", i = []) => ({ id: n, text: t, kind: s, children: i }), V2 = { id: "blank", title: "我的工程", group: "我的", one: "从空白开始，先写目标，再长出模块", root: st("r", "我的工程", "root", [st("r-0", "目标", "node", [st("r-0-0", "给谁用"), st("r-0-1", "怎样算做好"), st("r-0-2", "明确不做")]), st("r-1", "界面"), st("r-2", "数据"), st("r-3", "规则"), st("r-4", "上线与维护"), st("r-5", "现实特点", "node", [st("r-5-0", "写下最可能出事的三件事", "limit")])]) }, $n = [...j.maps, V2], vo = [...new Set($n.map((n) => n.group))];
    function Rs({ id: n }) {
      let t = $n.find((s) => s.id === n) ?? $n[0];
      return e.createElement("div", { className: "full" }, e.createElement(Oe, { title: "工程选型图", lead: "动手做一个工程之前用的图，和讲知识点的思维导图不同。选一张接近的，点节点看说明、换技术方案、增删内容，再复制成提示词交给 AI。" }), e.createElement(G2, { key: t.id, base: t }));
    }
    function G2({ base: n }) {
      let { go: t } = Se(), [s, i] = Z("atlas:" + n.id, null), o = s ?? n.root, r = { ...n, title: o.text, root: o }, [l, a] = (0, Be.useState)("r"), [h, d] = (0, Be.useState)({}), [u, c] = (0, Be.useState)("map"), [m, p] = (0, Be.useState)(false), f = p0(o, l) ?? o, y = (x, v) => {
        let E = Qs(o, x, v);
        E && i(E);
      }, b = (x) => {
        let v = f.id + "-n" + Date.now().toString(36);
        y(f.id, (E) => ({ ...E, children: [...E.children, st(v, x === "limit" ? "新的约束" : "新节点", x)] })), d((E) => ({ ...E, [f.id]: false })), a(v);
      };
      return e.createElement("div", { className: "desk" }, e.createElement("div", { className: "desk-list" }, e.createElement("label", { className: "desk-pick" }, "选择工程", e.createElement("select", { value: n.id, onChange: (x) => t("/atlas/" + x.target.value) }, vo.map((x) => e.createElement("optgroup", { key: x, label: x }, $n.filter((v) => v.group === x).map((v) => e.createElement("option", { key: v.id, value: v.id }, v.title)))))), e.createElement("div", { className: "desk-nav" }, vo.map((x) => e.createElement("div", { key: x }, e.createElement("h2", null, x), e.createElement("ul", null, $n.filter((v) => v.group === x).map((v) => e.createElement("li", { key: v.id }, e.createElement("button", { "aria-current": v.id === n.id ? "page" : void 0, onClick: () => t("/atlas/" + v.id) }, v.title)))))))), e.createElement("section", { className: "desk-main", "aria-label": r.title }, e.createElement("div", { className: "desk-bar" }, e.createElement("p", null, e.createElement("b", null, r.title), e.createElement("span", null, n.one)), e.createElement("div", { className: "seg", role: "group", "aria-label": "显示方式" }, e.createElement("button", { "aria-pressed": u === "map", onClick: () => c("map") }, "导图"), e.createElement("button", { "aria-pressed": u === "list", onClick: () => c("list") }, "大纲"))), u === "map" ? e.createElement(ei, { root: o, sel: l, setSel: a, fold: h, setFold: d }) : e.createElement("div", { className: "outline" }, e.createElement(D1, { n: o, sel: l, setSel: a })), e.createElement("ul", { className: "legend" }, e.createElement("li", { className: "k-choice" }, "需要你选择"), e.createElement("li", { className: "k-limit" }, "现实约束"), e.createElement("li", { className: "k-node" }, "组成部分，点小圆点收起"))), e.createElement("aside", { className: "desk-side", "aria-label": "节点详情" }, e.createElement("label", { className: "field" }, "名称", e.createElement("input", { value: f.text, onChange: (x) => y(f.id, (v) => ({ ...v, text: x.target.value })) })), f.kind === "choice" && e.createElement("fieldset", { className: "opts" }, e.createElement("legend", null, "选一个，理由会写进导出的提示词"), f.options?.map((x, v) => e.createElement("label", { key: v, className: (f.pick ?? 0) === v ? "on" : "" }, e.createElement("input", { type: "radio", name: "o" + f.id, checked: (f.pick ?? 0) === v, onChange: () => y(f.id, (E) => ({ ...E, pick: v })) }), e.createElement("span", null, e.createElement("b", null, x.name), x.why)))), f.kind === "limit" && e.createElement("p", { className: "hint" }, "这是现实约束，导出的提示词会要求 AI 逐条回应它。"), f.kind !== "choice" && e.createElement("label", { className: "field" }, "说明", e.createElement("textarea", { rows: 3, value: f.note ?? "", placeholder: "为什么需要它，有什么要注意", onChange: (x) => y(f.id, (v) => ({ ...v, note: x.target.value })) })), e.createElement("div", { className: "acts" }, e.createElement("button", { className: "btn", onClick: () => b("node") }, "加下级"), e.createElement("button", { className: "btn", onClick: () => b("limit") }, "加约束"), f.id !== "r" && e.createElement("button", { className: "btn", onClick: () => {
        let x = f.id.slice(0, f.id.lastIndexOf("-"));
        y(f.id, () => null), a(p0(o, x) ? x : "r");
      } }, "删除", f.children.length ? `（含 ${A1(f) - 1} 个下级）` : "")), e.createElement("div", { className: "export" }, e.createElement("h2", null, "导出"), e.createElement(oe, { className: "btn main", text: () => bo(r) }, "复制为提示词"), e.createElement(oe, { className: "btn", text: () => xo(r) }, "复制为 Markdown"), s && (m ? e.createElement("p", { className: "hint" }, "会丢掉你的全部改动。", e.createElement("button", { className: "link", onClick: () => {
        i(null), p(false), a("r");
      } }, "确定恢复"), e.createElement("button", { className: "link", onClick: () => p(false) }, "不恢复")) : e.createElement("button", { className: "link", onClick: () => p(true) }, "恢复原图")), e.createElement("p", { className: "hint" }, "改动自动保存在这台设备上。"))));
    }
    function D1({ n, sel: t, setSel: s }) {
      return e.createElement(e.Fragment, null, e.createElement("button", { className: "ol k-" + n.kind, "aria-pressed": t === n.id, onClick: () => s(n.id) }, M1(n), n.note && e.createElement("span", null, n.note)), n.children.length > 0 && e.createElement("ul", null, n.children.map((i) => e.createElement("li", { key: i.id }, e.createElement(D1, { n: i, sel: t, setSel: s })))));
    }
    function ei({ root: n, sel: t, setSel: s, fold: i, setFold: o }) {
      let [r, l] = (0, Be.useState)(true), { nodes: a, w: h, h: d } = (0, Be.useMemo)(() => yo(n, i, r), [n, i, r]), u = (0, Be.useRef)(null), [c, m] = (0, Be.useState)({ x: 24, y: 24, k: 1 }), p = (0, Be.useRef)(/* @__PURE__ */ new Map()), f = (0, Be.useRef)(0), [y, b] = (0, Be.useState)(false), x = () => {
        let w = u.current;
        if (!w) return;
        let _ = w.getBoundingClientRect();
        if (!_.width) return;
        let G = Math.min((_.width - 56) / h, (_.height - 48) / d, 1.15), z = Math.max(G, _.width < 640 ? 0.8 : 0.6), X = a[0], P = h * z <= _.width - 40 ? (_.width - h * z) / 2 : r ? _.width / 2 - (X.x + X.w / 2) * z : 18, H = d * z <= _.height - 40 ? (_.height - d * z) / 2 : _.height / 2 - (X.y + X.h / 2) * z;
        m({ k: z, x: P, y: H });
      };
      (0, Be.useEffect)(() => {
        let w = new ResizeObserver(([_]) => {
          let G = _.contentRect.width >= 700;
          l(G), b(true);
        });
        return w.observe(u.current), () => w.disconnect();
      }, []), (0, Be.useEffect)(() => {
        y && x();
      }, [y, r]);
      let v = (w, _, G) => m((z) => {
        let X = u.current.getBoundingClientRect(), P = _ ?? X.width / 2, H = G ?? X.height / 2, K = Math.min(2, Math.max(0.25, z.k * w));
        return { k: K, x: P - (P - z.x) * K / z.k, y: H - (H - z.y) * K / z.k };
      });
      (0, Be.useEffect)(() => {
        let w = u.current, _ = (G) => {
          if (!G.ctrlKey && !G.metaKey) return;
          G.preventDefault();
          let z = w.getBoundingClientRect();
          v(Math.exp(-G.deltaY * 0.01), G.clientX - z.left, G.clientY - z.top);
        };
        return w.addEventListener("wheel", _, { passive: false }), () => w.removeEventListener("wheel", _);
      }, []);
      let E = (w) => {
        p.current.set(w.pointerId, { x: w.clientX, y: w.clientY }), f.current = 0;
      }, $ = (w) => {
        let _ = p.current, G = _.get(w.pointerId);
        if (!G) return;
        let z = { x: w.clientX, y: w.clientY }, X = u.current.getBoundingClientRect();
        if (_.size === 2) {
          let P = [..._.entries()].find(([Pe]) => Pe !== w.pointerId)[1], H = Math.hypot(G.x - P.x, G.y - P.y), K = Math.hypot(z.x - P.x, z.y - P.y);
          H > 0 && v(K / H, (z.x + P.x) / 2 - X.left, (z.y + P.y) / 2 - X.top);
        } else {
          let P = z.x - G.x, H = z.y - G.y;
          if (f.current += Math.abs(P) + Math.abs(H), f.current > 4) {
            try {
              u.current.setPointerCapture(w.pointerId);
            } catch {
            }
            m((K) => ({ ...K, x: K.x + P, y: K.y + H }));
          }
        }
        _.set(w.pointerId, z);
      }, S = (w) => {
        p.current.delete(w.pointerId);
      }, A = (w) => `mn k-${w.node.kind} dp${Math.min(w.depth, 3)} ${w.dir === -1 ? " left" : ""}`;
      return e.createElement("div", { className: "canvas", ref: u, onPointerDown: E, onPointerMove: $, onPointerUp: S, onPointerCancel: S }, e.createElement("div", { className: "plane", style: { transform: `translate(${c.x}px,${c.y}px) scale(${c.k})`, width: h, height: d } }, e.createElement("svg", { width: h, height: d, "aria-hidden": "true" }, a.map((w) => {
        let _ = w.parent;
        if (!_) return null;
        let G = w.dir, z = G === 1 ? _.x + _.w : _.x, X = _.y + _.h / 2, P = G === 1 ? w.x : w.x + w.w, H = w.y + w.h / 2, K = P - 23 * G;
        return e.createElement("path", { key: w.node.id, className: `e${Math.min(w.depth, 3)}`, d: `M${z} ${X}H${K - 12 * G}C${K} ${X} ${K} ${H} ${P} ${H}` });
      })), a.map((w) => e.createElement("div", { key: w.node.id, className: A(w), style: { left: w.x, top: w.y, width: w.w, height: w.h } }, e.createElement("button", { "aria-pressed": t === w.node.id, onClick: () => {
        f.current <= 4 && s(w.node.id);
      } }, w.lines.map((_, G) => e.createElement("span", { key: G }, _))), w.node.children.length > 0 && w.depth > 0 && e.createElement("button", { className: "fold", "aria-label": i[w.node.id] ? "展开" : "收起", onClick: () => o((_) => ({ ..._, [w.node.id]: !_[w.node.id] })) }, w.hidden || "")))), e.createElement("div", { className: "zoom", onPointerDown: (w) => w.stopPropagation() }, e.createElement("button", { "aria-label": "缩小", onClick: () => v(0.8) }, "−"), e.createElement("button", { onClick: x }, "适应"), e.createElement("button", { "aria-label": "放大", onClick: () => v(1.25) }, "+")));
    }
    g();
    g();
    var H2 = ie(le());
    function P1({ a: n, done: t, showColumn: s = true }) {
      let { shot: i } = ae();
      return e.createElement("li", { className: "item" + (n.cover ? " pic-r" : "") }, n.cover && e.createElement(D, { to: Ve(n), className: "cov" }, e.createElement("img", { src: i(n.cover), alt: n.title, loading: "lazy" })), e.createElement("h3", null, e.createElement(D, { to: Ve(n) }, n.title)), e.createElement("p", null, n.summary), e.createElement("div", { className: "meta" }, s && e.createElement(D, { to: "/c/" + n.column }, ut.get(n.column).name), (n.kind === "tutorial" || n.kind === "example") && e.createElement("span", null, n.level), e.createElement("span", null, n.lines ? `${n.lines} 行代码` : `${n.words} 字`), n.tags.map((o) => e.createElement("span", { className: "tag", key: o }, o)), t && e.createElement("span", { className: "ok" }, "已学完")));
    }
    function ti({ id: n }) {
      let [t] = Ke(), s = n ? ut.get(n) : void 0;
      if (!s) return e.createElement("div", { className: "narrow" }, e.createElement(Oe, { title: "全部专栏", lead: "技术与创作文章索引。" }), e.createElement("ul", { className: "columns" }, j.columns.map((o) => {
        let r = _0(o.id);
        return e.createElement("li", { className: "card", key: o.id }, e.createElement("h2", null, e.createElement(D, { to: "/c/" + o.id }, o.name)), e.createElement("p", null, o.brief), e.createElement("ul", null, r.slice(0, 4).map((l) => e.createElement("li", { key: l.id }, e.createElement(D, { to: Ve(l) }, l.title)))), e.createElement(D, { className: "all", to: "/c/" + o.id }, "全部 ", r.length, " 篇"));
      })));
      let i = _0(s.id);
      return e.createElement("div", { className: "cols col" }, e.createElement("aside", { className: "card side" }, e.createElement("h2", null, "专栏"), e.createElement("ul", null, j.columns.map((o) => e.createElement("li", { key: o.id }, e.createElement(D, { to: "/c/" + o.id, "aria-current": o.id === s.id ? "page" : void 0 }, o.name))))), e.createElement("div", null, e.createElement(Oe, { title: s.name, lead: s.brief }), e.createElement(Editorial.Strip, { D, id: s.id }), ["tutorial", "example", "case", "note"].map((o) => {
        let r = i.filter((l) => l.kind === o);
        return r.length > 0 && e.createElement("section", { className: "card block", key: o }, e.createElement("h2", null, c0[o]), e.createElement("ul", { className: "list" }, r.map((l) => e.createElement(P1, { key: l.id, a: l, done: t[l.id], showColumn: false }))));
      })));
    }
    g();
    var m0 = ie(le());
    var wo = { domain: "web", title: "", one: "", l1: "", l2: "", l3: "", check: "", prompt: "", breaks: "", source: "", author: "" }, ko = [{ k: "title", n: "主题名称", ph: "表单校验", min: 2, max: 40 }, { k: "one", n: "一句话说明", ph: "让错误在提交之前就被发现", min: 4, max: 80 }, { k: "l1", n: "先弄懂", ph: "用打比方或日常经验，说清它是什么", min: 10, max: 1200, rows: 3 }, { k: "l2", n: "怎么选、怎么定", ph: "什么情况下选什么，理由是什么", min: 10, max: 1200, rows: 3 }, { k: "l3", n: "出了问题怎么查", ph: "出问题时先看哪里，常见的错在哪", min: 10, max: 1200, rows: 3 }, { k: "check", n: "过关标准", ph: "学会的人能做到什么", min: 4, max: 200 }, { k: "prompt", n: "需求说明", ph: "做一个……", min: 10, max: 1200, rows: 3 }, { k: "breaks", n: "故意弄坏哪里", ph: "绕过前端，直接请求接口", min: 4, max: 300 }, { k: "source", n: "资料来源（选填）", ph: "官方文档或论文的链接", min: 0, max: 500 }, { k: "author", n: "署名（选填）", ph: "不填则显示匿名", min: 0, max: 40 }], q2 = (n) => ["- id: 请起一个英文编号", ...[["title", n.title], ["one", n.one], ["l1", n.l1], ["l2", n.l2], ["l3", n.l3], ["pass", n.check]].map(([t, s]) => `  ${t}: ${JSON.stringify(s)}`), "  vc:", `    name: ${JSON.stringify(n.title + "示例")}`, `    prompt: ${JSON.stringify(n.prompt)}`, `    break: ${JSON.stringify(n.breaks)}`, "  next: []", `# 专栏 ${n.domain}  来源 ${n.source || "未填"}  作者 ${n.author || "匿名"}`].join(`
`);
    function ni() {
      let n = ae(), [t, s] = Z("entry", wo), [i, o] = (0, m0.useState)(false), [r, l] = (0, m0.useState)(""), [a, h] = (0, m0.useState)(""), [d, u] = (0, m0.useState)([]);
      (0, m0.useEffect)(() => {
        n.published().then(u).catch(() => u([]));
      }, [n]);
      let c = (p) => {
        let f = t[p.k].trim().length;
        return f < p.min ? f ? `再写 ${p.min - f} 个字` : "这一项必填" : f > p.max ? `超出 ${f - p.max} 个字` : "";
      }, m = async () => {
        o(true), h("");
        let p = ko.find(c);
        if (p) {
          document.getElementById("f-" + p.k)?.focus();
          return;
        }
        l("run");
        try {
          await n.submit({ ...t, author: t.author.trim() || "匿名" }), l("ok"), s(wo), o(false);
        } catch (f) {
          l(""), h(f.message);
        }
      };
      return e.createElement("div", { className: "narrow" }, e.createElement(Oe, { title: "投稿", lead: "按固定格式写一个知识点。提交后先审核再发布。" }), d.length > 0 && e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "已发布的投稿"), e.createElement("ul", { className: "pub" }, d.map((p) => e.createElement("li", { key: p.id }, e.createElement("details", null, e.createElement("summary", null, e.createElement("b", null, p.title), e.createElement("span", null, p.one)), e.createElement("h3", null, "先弄懂"), e.createElement("p", null, p.l1), e.createElement("h3", null, "怎么选、怎么定"), e.createElement("p", null, p.l2), e.createElement("h3", null, "出了问题怎么查"), e.createElement("p", null, p.l3), e.createElement("p", { className: "hint" }, p.author, p.source && `，来源：${p.source}`)))))), e.createElement("div", { className: "card pad form" }, e.createElement("label", { className: "field" }, "专栏", e.createElement("select", { value: t.domain, onChange: (p) => s((f) => ({ ...f, domain: p.target.value })) }, j.columns.filter((p) => p.id !== "cases").map((p) => e.createElement("option", { key: p.id, value: p.id }, p.name)))), ko.map((p) => {
        let f = i ? c(p) : "", y = { id: "f-" + p.k, value: t[p.k], placeholder: p.ph, "aria-invalid": !!f, "aria-describedby": f ? "e-" + p.k : void 0, onChange: (b) => {
          l(""), s((x) => ({ ...x, [p.k]: b.target.value }));
        } };
        return e.createElement("label", { className: "field", key: p.k }, p.n, p.rows ? e.createElement("textarea", { rows: p.rows, ...y }) : e.createElement("input", { ...y }), f && e.createElement("span", { className: "err", id: "e-" + p.k }, f));
      }), e.createElement("div", { className: "acts" }, n.full && e.createElement("button", { className: "btn main", onClick: m, disabled: r === "run" }, r === "run" ? "正在提交" : "提交审核"), e.createElement(oe, { className: n.full ? "btn" : "btn main", text: () => q2(t) }, "复制为内容文件")), e.createElement("p", { className: "hint", "aria-live": "polite" }, r === "ok" ? "已提交，审核通过后会出现在这一页。" : n.full ? "草稿自动保存在这台设备上，提交后由管理员审核。" : "这是预览版，草稿只保存在这台设备上。部署完整版后，投稿会进入审核队列。"), a && e.createElement("p", { className: "err", role: "alert" }, a)));
    }
    g();
    var gt = ie(le());
    g();
    function _1(n) {
      let t = new Map(n.map((l) => [l.id, l])), s = [], i = /* @__PURE__ */ new Map(), o = "", r = (l) => {
        if (!(o || i.get(l.id) === 2)) {
          if (i.get(l.id) === 1) {
            o = `“${l.n}”绕了一圈又依赖自己`;
            return;
          }
          i.set(l.id, 1);
          for (let a of l.dep) {
            let h = t.get(a);
            h ? r(h) : o || (o = `“${l.n}”依赖了不存在的任务 ${a}`);
          }
          i.set(l.id, 2), s.push(l);
        }
      };
      return n.forEach(r), o ? { err: o } : { ok: s };
    }
    function Nn(n, t) {
      let s = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
      for (let l of n) {
        let a = Math.max(0, ...l.dep.map((h) => i.get(h)));
        s.set(l.id, a), i.set(l.id, a + t(l));
      }
      let o = Math.max(0, ...i.values()), r = /* @__PURE__ */ new Map();
      for (let l of [...n].reverse()) r.set(l.id, Math.min(o, ...n.filter((a) => a.dep.includes(l.id)).map((a) => r.get(a.id) - t(a))));
      return { end: o, rows: n.map((l) => ({ t: l, s: s.get(l.id), e: i.get(l.id), slack: Math.round((r.get(l.id) - i.get(l.id)) * 100) / 100 })) };
    }
    function U2(n, t) {
      let { a: s, m: i, b: o } = n;
      if (o <= s) return s;
      let r = (i - s) / (o - s);
      return t < r ? s + Math.sqrt(t * (o - s) * (i - s)) : o - Math.sqrt((1 - t) * (o - s) * (o - i));
    }
    function $o(n, t, s = 5e3) {
      let i = [], o = /* @__PURE__ */ new Map();
      for (let l = 0; l < s; l++) {
        let a = new Map(n.map((d) => [d.id, U2(d, t())])), h = Nn(n, (d) => a.get(d.id));
        i.push(h.end), h.rows.forEach((d) => {
          d.slack < 1e-6 && o.set(d.t.id, (o.get(d.t.id) ?? 0) + 1);
        });
      }
      i.sort((l, a) => l - a);
      let r = (l) => i[Math.min(s - 1, Math.floor(l * s))];
      return { p50: r(0.5), p80: r(0.8), p95: r(0.95), within: (l) => i.filter((a) => a <= l).length / s, crit: new Map([...o].map(([l, a]) => [l, a / s])), ends: i };
    }
    function si(n) {
      let t = n.price * n.margin, s = n.churn > 0 ? t / n.churn : 1 / 0;
      return { gross: t, ltv: s, ratio: n.cac > 0 ? s / n.cac : 1 / 0, payback: t > 0 ? n.cac / t : 1 / 0, breakeven: t > 0 ? Math.ceil(n.fixed / t) : 1 / 0 };
    }
    g();
    var Qe = ie(le());
    g();
    function yt(n) {
      let t = n >>> 0, s = () => {
        t = t + 1831565813 >>> 0;
        let o = t;
        return o = Math.imul(o ^ o >>> 15, o | 1), o ^= o + Math.imul(o ^ o >>> 7, o | 61), ((o ^ o >>> 14) >>> 0) / 4294967296;
      }, i = (o, r) => o + Math.floor(s() * (r - o + 1));
      return { int: i, pick: (o) => o[i(0, o.length - 1)], shuffle: (o) => {
        let r = [...o];
        for (let l = r.length - 1; l > 0; l--) {
          let a = i(0, l);
          [r[l], r[a]] = [r[a], r[l]];
        }
        return r;
      } };
    }
    function Ye(n, t, s, i = "") {
      let o = /* @__PURE__ */ new Set([t]);
      for (let l of s) o.size < 4 && Number.isFinite(l) && l >= 0 && o.add(Math.round(l * 100) / 100);
      for (let l = 1; o.size < 4; l++) o.add(t + l), o.size < 4 && t - l >= 0 && o.add(t - l);
      let r = n.shuffle([...o]);
      return { o: r.map((l) => `${l}${i}`), a: r.indexOf(t) };
    }
    var Ut = (n) => [24, 16, 8, 0].map((t) => n >>> t & 255).join(".");
    function No(n, t, s = 0) {
      let i = new Map(n.map((d) => [d.name, d.run])), o = [], r = [...n].sort((d, u) => d.at - u.at), l = (d, u, c) => {
        let m = o[o.length - 1];
        m && m[0] === d && m[2] === u ? m[2] = c : o.push([d, u, c]);
      }, a = 0;
      if (t === "rr") {
        let d = [], u = [...r];
        for (; u.length || d.length; ) {
          for (d.length || (a = Math.max(a, u[0].at)); u.length && u[0].at <= a; ) d.push(u.shift());
          let c = d.shift(), m = Math.min(s, i.get(c.name));
          for (l(c.name, a, a + m), a += m, i.set(c.name, i.get(c.name) - m); u.length && u[0].at <= a; ) d.push(u.shift());
          i.get(c.name) && d.push(c);
        }
      } else for (; [...i.values()].some(Boolean); ) {
        let d = r.filter((p) => p.at <= a && i.get(p.name));
        if (!d.length) {
          a++;
          continue;
        }
        let u = (p) => t === "fcfs" ? p.at : i.get(p.name), c = d.reduce((p, f) => u(f) < u(p) ? f : p), m = t === "srtf" ? 1 : c.run;
        l(c.name, a, a + m), a += m, i.set(c.name, i.get(c.name) - m);
      }
      let h = n.map((d) => {
        let u = Math.max(...o.filter((c) => c[0] === d.name).map((c) => c[2]));
        return { ...d, end: u, turn: u - d.at, wait: u - d.at - d.run };
      });
      return { gantt: o, rows: h, turn: h.reduce((d, u) => d + u.turn, 0) / n.length, wait: h.reduce((d, u) => d + u.wait, 0) / n.length };
    }
    function Cn(n, t, s) {
      let i = [], o = 0, r = [];
      return n.forEach((l, a) => {
        let h = i.indexOf(l);
        if (h >= 0) {
          s === "lru" && (i.splice(h, 1), i.push(l)), r.push(`${l} 命中`);
          return;
        }
        if (o++, i.length === t) {
          let d = 0;
          if (s === "opt") {
            let u = (c) => {
              let m = n.indexOf(c, a + 1);
              return m < 0 ? 1 / 0 : m;
            };
            i.forEach((c, m) => {
              u(c) > u(i[d]) && (d = m);
            });
          }
          r.push(`${l} 换出 ${i.splice(d, 1)[0]}`);
        } else r.push(`${l} 装入`);
        i.push(l);
      }), { n: o, steps: r };
    }
    function Y2(n, t, s) {
      let i = Array(n).fill(1 / 0), o = /* @__PURE__ */ new Set(), r = [];
      for (i[s] = 0; ; ) {
        let l = -1;
        for (let a = 0; a < n; a++) !o.has(a) && i[a] < 1 / 0 && (l < 0 || i[a] < i[l]) && (l = a);
        if (l < 0) return { d: i, rows: r };
        o.add(l);
        for (let [a, h, d] of t) a === l && i[l] + d < i[h] && (i[h] = i[l] + d);
        r.push({ u: l, d: [...i] });
      }
    }
    function J2(n) {
      let t = [...n], s = [], i = 0;
      for (; t.length > 1; ) {
        t.sort((l, a) => l - a);
        let o = t.shift(), r = t.shift();
        s.push(`${o}+${r}=${o + r}`), i += o + r, t.push(o + r);
      }
      return { sum: i, steps: s };
    }
    var So = (n, t, s, i) => {
      let o = /* @__PURE__ */ new Set();
      for (; o.size < t; ) o.add(n.int(s, i));
      return [...o];
    }, F0 = { "exam-ds": [(n) => {
      let t = So(n, 5, 2, 20), s = J2(t);
      return { k: "树", q: `用权值 ${t.join("、")} 构造哈夫曼树，带权路径长度是`, ...Ye(n, s.sum, [s.sum - t.reduce((i, o) => i + o, 0), s.sum + Math.min(...t), t.reduce((i, o) => i + o, 0) * 2]), w: `每次合并最小的两个：${s.steps.join("，")}，把和相加。` };
    }, (n) => {
      let t = n.int(10, 40), s = n.int(0, t - 1), i = n.int(1, t - 2), o = (s + i) % t;
      return { k: "栈与队列", q: `循环队列用数组 A[0..${t - 1}] 存放，front 指向队头元素，rear 指向队尾的下一个位置。当 front=${s}，rear=${o} 时，元素个数是`, ...Ye(n, i, [Math.abs(o - s), i + 1, t - i]), w: `(rear − front + ${t}) % ${t} = ${i}。` };
    }, (n) => {
      let t = n.int(5, 40), s = n.int(1, 30);
      return { k: "树", q: `一棵二叉树度为 2 的结点有 ${t} 个，度为 1 的结点有 ${s} 个，结点总数是`, ...Ye(n, 2 * t + 1 + s, [2 * t + s, t + s, 2 * t + s + 2]), w: `叶子数 = ${t}+1，总数 = ${t + 1}+${t}+${s}。` };
    }, (n) => {
      let t = n.int(20, 1200), s = Math.floor(Math.log2(t)) + 1;
      return { k: "树", q: `有 ${t} 个结点的完全二叉树，高度是（根为第 1 层）`, ...Ye(n, s, [s - 1, s + 1, s + 2]), w: `⌊log₂${t}⌋ + 1 = ${s}。` };
    }], "exam-co": [(n) => {
      let t = n.pick([28, 30, 32]), s = n.pick([5, 6, 7]), i = n.pick([4, 5, 6]), o = n.pick([1, 2, 3]), r = 10 + i - s - o, l = t - r - s;
      return { k: "Cache", q: `主存地址 ${t} 位，按字节编址。Cache 数据区 ${2 ** i} KB，块大小 ${2 ** s} B，${2 ** o} 路组相联，标记字段的位数是`, ...Ye(n, l, [l - o, l + o, r]), w: `块内 ${s} 位；共 2^${10 + i - s} 块，分成 2^${r} 组，组号 ${r} 位；标记 ${t}−${r}−${s}=${l}。` };
    }, (n) => {
      let t = n.int(4, 7), s = n.int(1, 5), i = n.pick([20, 50, 100, 200]);
      return { k: "流水线", q: `${t} 段流水线，每段 ${s} ns，连续执行 ${i} 条指令，没有停顿，总时间是`, ...Ye(n, (t + i - 1) * s, [i * s, t * i * s, (t + i) * s], " ns"), w: `(${t}+${i}−1)×${s} = ${(t + i - 1) * s} ns。` };
    }, (n) => {
      let t = n.pick([90, 92, 95, 98]), s = n.int(1, 5), i = n.pick([50, 80, 100]), o = Math.round((s + (100 - t) * i / 100) * 100) / 100;
      return { k: "Cache", q: `Cache 命中率 ${t}%，访问 Cache 需 ${s} ns，访问主存需 ${i} ns，先访问 Cache、不命中再访问主存，平均访问时间是`, ...Ye(n, o, [(t * s + (100 - t) * i) / 100, t * i / 100, s + i], " ns"), w: `${s} + ${100 - t}% × ${i} = ${o} ns。` };
    }, (n) => {
      let t = -n.int(2, 127), s = (l) => l.toString(16).toUpperCase().padStart(2, "0") + "H", i = s(256 + t), o = [.../* @__PURE__ */ new Set([s(-t), s(255 + t), s(128 - t), s((257 + t) % 256)])].filter((l) => l !== i);
      for (; o.length < 3; ) o.push(s(n.int(1, 254)));
      let r = n.shuffle([i, ...new Set(o.filter((l) => l !== i))].slice(0, 4));
      return r.length === 4 && new Set(r).size === 4 ? { k: "数据表示", q: `8 位机器中，${t} 的补码是`, o: r, a: r.indexOf(i), w: `256 − ${-t} = ${256 + t}，即 ${i}。` } : F0["exam-co"][1](n);
    }], "exam-os": [(n) => {
      let t = n.pick([1, 2, 4]), s = n.int(1, 7), i = n.int(1, t * 1024 - 1), o = n.int(8, 30), r = s * t * 1024 + i, l = o * t * 1024 + i;
      return { k: "内存", q: `页大小 ${t} KB，逻辑地址 ${r}（十进制），页表中第 ${s} 页对应页框 ${o}，物理地址是`, ...Ye(n, l, [o * t * 1024, r + o, (o + 1) * t * 1024 + i]), w: `${r} ÷ ${t * 1024} = ${s} 余 ${i}，${o}×${t * 1024}+${i} = ${l}。` };
    }, (n) => {
      let t = n.int(3, 6), s = n.int(2, 5);
      return { k: "死锁", q: `${t} 个进程共享同类资源，每个进程最多需要 ${s} 个，要保证不死锁，资源总数至少为`, ...Ye(n, t * (s - 1) + 1, [t * (s - 1), t * s, t * s - 1]), w: `${t}×(${s}−1)+1 = ${t * (s - 1) + 1}。` };
    }, (n) => {
      let t = Array.from({ length: 10 }, () => n.int(1, 5)), s = 3, i = n.pick(["lru", "fifo"]), o = Cn(t, s, i);
      return { k: "内存", q: `页面访问序列 ${t.join(" ")}，分配 ${s} 个页框（开始为空），采用 ${i === "lru" ? "LRU" : "FIFO"}，缺页次数是`, ...Ye(n, o.n, [Cn(t, s, i === "lru" ? "fifo" : "lru").n, Cn(t, s, "opt").n, o.n + 1]), w: o.steps.join("，") + "。" };
    }, (n) => {
      let t = n.pick([5400, 6e3, 7200, 1e4, 15e3]), s = Math.round(3e4 / t * 100) / 100;
      return { k: "文件与磁盘", q: `磁盘转速 ${t} 转/分，平均旋转延迟约为`, ...Ye(n, s, [s * 2, 6e4 / t / 4, s + 1], " ms"), w: `一圈 60000÷${t} ms，平均等半圈。` };
    }], "exam-net": [(n) => {
      let t = n.int(25, 29), s = 2 ** (32 - t), i = n.int(1, 254), o = (192 << 24 | 168 << 16 | n.int(0, 200) << 8) >>> 0, r = o + Math.floor(i / s) * s, l = Ut(r + s - 1), a = n.shuffle([l, Ut(r), Ut(r + s), Ut(o + 255) === l ? Ut(r + s - 2) : Ut(o + 255)]);
      return new Set(a).size === 4 ? { k: "网络层", q: `主机地址 ${Ut(o + i)}/${t}，它所在子网的广播地址是`, o: a, a: a.indexOf(l), w: `每个子网 ${s} 个地址，网络地址 ${Ut(r)}，最后一个是广播地址。` } : F0["exam-net"][1](n);
    }, (n) => {
      let t = n.int(1, 90) * 100, s = n.int(2, 14) * 100, i = n.int(2, 14) * 100;
      return { k: "传输层", q: `主机甲向乙连续发送两个 TCP 段，序号分别为 ${t} 和 ${t + s}，第二段携带 ${i} 字节数据。乙正确收到两段后，返回的确认号是`, ...Ye(n, t + s + i, [t + s, t + s + i - 1, t + i]), w: `${t + s}+${i} = ${t + s + i}，表示期望收到的下一个字节。` };
    }, (n) => {
      let t = n.pick([1, 2, 5]), s = n.pick([10, 100]), i = 2 * (t * 1e3) / 2e8 * s * 1e6;
      return { k: "链路层", q: `长 ${t} km 的电缆，传播速度 2×10⁸ m/s，速率 ${s} Mbps，采用 CSMA/CD，最短帧长为`, ...Ye(n, i, [i / 2, i * 2, i / 8], " 比特"), w: `2 × ${t * 5} μs × ${s} Mbps = ${i} 比特。` };
    }, (n) => {
      let t = n.pick([1e3, 2e3, 4e3]), s = n.pick([10, 20, 50]), i = n.pick([50, 100, 200]), o = t / s, r = Math.ceil((o + 2 * i) / o);
      return { k: "链路层", q: `数据帧长 ${t} 比特，信道速率 ${s} kbps，单向传播时延 ${i} ms，忽略确认帧长度。要使信道利用率达到 100%，发送窗口至少为`, ...Ye(n, r, [r - 1, Math.ceil((o + i) / o), r * 2]), w: `发送一帧 ${o} ms，往返共 ${o + 2 * i} ms，⌈${o + 2 * i}÷${o}⌉ = ${r}。` };
    }] }, Co = (n) => n.map(([t, s, i]) => `${t}[${s}–${i}]`).join(" "), qe = (n) => String(Math.round(n * 100) / 100), Eo = { "exam-ds": [(n) => {
      let t = [];
      for (let o = 0; o < 5; o++) t.push([o, o + 1, n.int(1, 9)]), o < 4 && t.push([o, o + 2, n.int(2, 12)]);
      t.push([0, 3, n.int(8, 18)]);
      let s = Y2(6, t, 0), i = (o) => o === 1 / 0 ? "∞" : o;
      return { k: "图", q: `带权有向图有顶点 0 到 5，边（起点→终点:权值）为：
${t.map(([o, r, l]) => `${o}→${r}:${l}`).join("，")}。
用 Dijkstra 算法求从顶点 0 到其余各顶点的最短路径。`, parts: [{ q: "列表写出每一轮选中的顶点和更新后的距离", p: 6, a: s.rows.map((o) => `选 ${o.u}：` + o.d.map((r, l) => `${l}=${i(r)}`).slice(1).join("  ")).join(`
`) }, { q: "写出到各顶点的最短距离", p: 2, a: s.d.map((o, r) => `到 ${r}：${i(o)}`).slice(1).join("，") }, { q: "说明该算法为什么不能用于有负权边的图", p: 2, a: "每轮选中距离最小的顶点后就不再修改。有负权边时，之后可能出现更短的路径，已经确定的结果就错了。" }] };
    }, (n) => {
      let t = n.pick([11, 13]), s = So(n, 8, 10, 99), i = Array(t).fill(null), o = [], r = [];
      for (let d of s) {
        let u = d % t, c = 1;
        for (; i[u] !== null; ) u = (u + 1) % t, c++;
        i[u] = d, o.push(c), r.push(`${d}：${d}%${t}=${d % t}，放在 ${u}，比较 ${c} 次`);
      }
      let l = Array.from({ length: t }, (d, u) => {
        let c = 1, m = u;
        for (; i[m] !== null; ) m = (m + 1) % t, c++;
        return c;
      }), a = o.reduce((d, u) => d + u, 0), h = l.reduce((d, u) => d + u, 0);
      return { k: "查找", q: `散列表长度 ${t}，散列函数 H(key)=key mod ${t}，用线性探测法处理冲突，依次插入 ${s.join("、")}。`, parts: [{ q: "画出散列表，写出每个关键字的比较次数", p: 5, a: r.join(`
`) + `
表：` + i.map((d, u) => `[${u}]${d ?? "空"}`).join(" ") }, { q: "求等概率下查找成功的平均查找长度", p: 2, a: `${a}/8 = ${qe(a / 8)}` }, { q: "求等概率下查找失败的平均查找长度", p: 3, a: `从地址 0 到 ${t - 1} 依次为 ${l.join("、")}，共 ${h}，${h}/${t} = ${qe(h / t)}` }] };
    }], "exam-co": [(n) => {
      let t = n.pick([5, 6]), s = n.pick([3, 4, 5]), i = n.pick([1, 2]), o = n.pick([20, 24]), r = 10 + s - t - i, l = o - r - t, a = n.int(2 ** (o - 2), 2 ** o - 1), h = 2 ** t, d = n.pick([64, 128]), u = h / 4;
      return { k: "Cache", q: `某计算机主存地址 ${o} 位，按字节编址。Cache 数据区 ${2 ** s} KB，块大小 ${h} B，采用 ${2 ** i} 路组相联，LRU 替换，回写方式。int 型占 4 B，数组 a[${d}][${d}] 按行优先存放，起始地址按块对齐，Cache 初始为空。`, parts: [{ q: "主存地址中标记、组号、块内地址各占几位", p: 3, a: `块内 ${t} 位；共 ${2 ** (10 + s - t)} 块、${2 ** r} 组，组号 ${r} 位；标记 ${o}−${r}−${t} = ${l} 位` }, { q: `主存地址 ${a.toString(16).toUpperCase()}H 映射到哪一组，标记是多少（十六进制）`, p: 3, a: `组号 = 地址右移 ${t} 位后取低 ${r} 位 = ${a >> t & 2 ** r - 1}；标记 = ${(a >> t + r).toString(16).toUpperCase()}H` }, { q: "按行依次读取整个数组一遍，命中率是多少", p: 3, a: `每块 ${u} 个元素，只有第一个不命中，命中率 = ${u - 1}/${u} = ${qe((u - 1) / u * 100)}%` }, { q: "每行 Cache 除数据外还要保存哪些信息，总容量至少增加多少位", p: 4, a: `有效位 1、脏位 1、LRU ${i} 位、标记 ${l} 位，共 ${2 + i + l} 位；${2 ** (10 + s - t)} 行 × ${2 + i + l} = ${2 ** (10 + s - t) * (2 + i + l)} 位` }] };
    }, (n) => {
      let t = n.pick([1, 2, 4]), s = n.pick([[50, 20, 10, 20], [40, 30, 10, 20], [45, 25, 15, 15]]), i = [1, n.int(4, 6), n.int(3, 4), n.int(2, 3)], o = s.reduce((a, h, d) => a + h * i[d] / 100, 0), r = i[1] - n.int(1, 2), l = o - s[1] * (i[1] - r) / 100;
      return { k: "性能", q: `某处理器主频 ${t} GHz，程序共执行 10⁹ 条指令，各类指令的比例和 CPI 如下：
运算 ${s[0]}%，CPI ${i[0]}；取数 ${s[1]}%，CPI ${i[1]}；存数 ${s[2]}%，CPI ${i[2]}；转移 ${s[3]}%，CPI ${i[3]}。`, parts: [{ q: "求平均 CPI 和 MIPS", p: 3, a: `CPI = ${s.map((a, h) => `${a / 100}×${i[h]}`).join(" + ")} = ${qe(o)}；MIPS = ${t * 1e3}/${qe(o)} ≈ ${qe(t * 1e3 / o)}` }, { q: "求程序的执行时间", p: 2, a: `10⁹ × ${qe(o)} ÷ (${t}×10⁹) = ${qe(o / t)} 秒` }, { q: `改进后取数指令的 CPI 降为 ${r}，整个程序的加速比是多少`, p: 3, a: `新的 CPI = ${qe(l)}，加速比 = ${qe(o)}/${qe(l)} ≈ ${qe(o / l)}` }] };
    }], "exam-os": [(n) => {
      let t = ["P1", "P2", "P3", "P4"].map((r, l) => ({ name: r, at: l ? l + n.int(0, 2) : 0, run: n.int(2, 8) }));
      t.forEach((r, l) => {
        l && r.at <= t[l - 1].at && (r.at = t[l - 1].at + 1);
      });
      let s = n.pick([2, 3]), i = No(t, "srtf"), o = No(t, "rr", s);
      return { k: "调度", q: `有 4 个进程，到达时间和运行时间如下：
${t.map((r) => `${r.name}：到达 ${r.at}，运行 ${r.run}`).join("；")}。
时间片用完的同时有新进程到达时，新到达的先进入就绪队列。`, parts: [{ q: "采用最短剩余时间优先，画出甘特图，求平均周转时间", p: 4, a: `${Co(i.gantt)}
周转：${i.rows.map((r) => `${r.name}=${r.turn}`).join("，")}，平均 ${qe(i.turn)}` }, { q: `采用时间片为 ${s} 的轮转调度，画出甘特图，求平均等待时间`, p: 4, a: `${Co(o.gantt)}
等待：${o.rows.map((r) => `${r.name}=${r.wait}`).join("，")}，平均 ${qe(o.wait)}` }] };
    }, (n) => {
      let t = Array.from({ length: 12 }, () => n.int(1, 6)), s = n.pick([3, 4]), i = Cn(t, s, "lru"), o = Cn(t, s, "opt"), r = n.pick([90, 95]), l = n.pick([100, 200]);
      return { k: "内存", q: `某进程的页面访问序列为 ${t.join("、")}，系统分配 ${s} 个页框，开始时都为空。`, parts: [{ q: "采用 LRU，写出过程和缺页次数", p: 3, a: `${i.steps.join("，")}
共 ${i.n} 次，缺页率 ${qe(i.n / 12 * 100)}%` }, { q: "采用最佳置换，缺页次数是多少", p: 2, a: `${o.steps.join("，")}
共 ${o.n} 次` }, { q: `若使用一级页表，内存访问 ${l} ns，快表访问 10 ns、命中率 ${r}%，忽略缺页，求有效访问时间`, p: 3, a: `${r}%×(10+${l}) + ${100 - r}%×(10+2×${l}) = ${qe((r * (10 + l) + (100 - r) * (10 + 2 * l)) / 100)} ns` }] };
    }], "exam-net": [(n) => {
      let t = n.int(10, 200), s = [n.int(65, 120), n.int(33, 60), n.int(17, 29)], i = s.map((a) => Math.ceil(Math.log2(a + 2))), o = 0, r = i.map((a) => {
        let h = o;
        return o += 2 ** a, { p: 32 - a, net: `202.118.${t}.${h}`, first: h + 1, last: h + 2 ** a - 2, cast: h + 2 ** a - 1 };
      }), l = r[1].first + n.int(1, 10);
      return { k: "网络层", q: `某单位分到地址块 202.118.${t}.0/24，要分给三个部门：甲 ${s[0]} 台，乙 ${s[1]} 台，丙 ${s[2]} 台主机。`, parts: [{ q: "给出划分方案：每个部门的网络地址、前缀长度、可用地址范围", p: 5, a: ["甲", "乙", "丙"].map((a, h) => `${a}：${r[h].net}/${r[h].p}，可用 .${r[h].first} 到 .${r[h].last}，广播 .${r[h].cast}`).join(`
`) }, { q: `主机 202.118.${t}.${l} 属于哪个部门？它发给外网的分组，首先要用哪个协议得到什么地址`, p: 2, a: "属于乙。用 ARP 得到默认网关的 MAC 地址。" }, { q: "路由器在对外通告时，应该通告几条路由", p: 2, a: `一条：202.118.${t}.0/24。对外聚合，内部再按更长的前缀区分。` }] };
    }, (n) => {
      let s = n.pick([8, 16]), i = s + n.int(2, 6), o = [], r = Math.floor(i / 2), l = 1;
      for (; o.length < 40 && (o.push(l), !(l >= i)); ) l = l < s ? Math.min(l * 2, s) : l + 1;
      let a = [];
      for (l = 1; a.length < 7; ) a.push(l), l = l < r ? Math.min(l * 2, r) : l + 1;
      return { k: "传输层", q: `TCP 连接的拥塞窗口初始为 1 个 MSS，慢开始门限为 ${s} 个 MSS，接收窗口足够大。当拥塞窗口增大到 ${i} 时发生超时。`, parts: [{ q: "写出超时之前每个往返时间的拥塞窗口", p: 3, a: o.join("、") }, { q: "超时后新的门限是多少，写出之后 7 个往返的拥塞窗口", p: 4, a: `门限 ${r}；${a.join("、")}` }, { q: `如果在窗口为 ${i} 时收到的是三个重复确认，窗口会变成多少`, p: 2, a: `门限和窗口都变为 ${r}，然后每个往返加 1（快恢复）。` }] };
    }] };
    g();
    var Je = { "exam-ds": "数据结构", "exam-co": "计算机组成原理", "exam-os": "操作系统", "exam-net": "计算机网络", "exam-db": "数据库", "exam-se": "软件工程", "exam-ml": "机器学习", "exam-security": "信息安全", "exam-mcu": "单片机与电路", "exam-web": "Web 开发", "exam-graphics": "计算机图形学" }, Sn = ["exam-ds", "exam-co", "exam-os", "exam-net"], li = { "exam-ds": { c: 10, b: ["gen", "static"] }, "exam-co": { c: 12, b: ["gen", "gen"] }, "exam-os": { c: 10, b: ["gen", "static"] }, "exam-net": { c: 8, b: ["gen"] } };
    function ai(n, t, s) {
      let i = yt(s), o = [], r = [], l = (d, u) => {
        let c = i.shuffle(F0[d] ?? []), m = c.slice(0, Math.min(c.length, Math.ceil(u / 3))).map((f) => f(i)), p = i.shuffle(n[d]?.choice ?? []);
        i.shuffle([...m, ...p.slice(0, u - m.length)]).forEach((f) => o.push({ ...a(f), s: d }));
      }, a = (d) => {
        let u = i.shuffle(d.o);
        return { ...d, o: u, a: u.indexOf(d.o[d.a]) };
      }, h = (d, u) => {
        let c = i.shuffle(Eo[d] ?? []), m = i.shuffle(n[d]?.big ?? []);
        u.forEach((p) => {
          let f = p === "gen" ? c.shift()?.(i) : m.shift();
          f && r.push({ ...f, s: d });
        });
      };
      return t === "408" ? (Sn.forEach((d) => l(d, li[d].c)), Sn.forEach((d) => h(d, li[d].b)), { id: t, name: "408 全真模拟", seed: s, minutes: 180, choices: o, bigs: r }) : (l(t, Sn.includes(t) ? 15 : 8), Sn.includes(t) && h(t, li[t].b), { id: t, name: `${Je[t]} 单科卷`, seed: s, minutes: Sn.includes(t) ? 60 : 15, choices: o, bigs: r });
    }
    var L1 = (n) => n.parts.reduce((t, s) => t + s.p, 0), ci = (n) => n.choices.length * 2 + n.bigs.reduce((t, s) => t + L1(s), 0);
    function zo(n, t) {
      let s = n.choices.map((a, h) => t.pick[h] === a.a), i = s.filter(Boolean).length * 2, o = n.bigs.reduce((a, h, d) => a + h.parts.reduce((u, c, m) => u + (t.got[`${d}-${m}`] ?? 0), 0), 0), r = /* @__PURE__ */ new Map(), l = (a, h, d, u) => {
        let c = a + h, m = r.get(c) ?? { s: a, k: h, got: 0, full: 0 };
        m.got += d, m.full += u, r.set(c, m);
      };
      return n.choices.forEach((a, h) => l(a.s, a.k, s[h] ? 2 : 0, 2)), n.bigs.forEach((a, h) => l(a.s, a.k, a.parts.reduce((d, u, c) => d + (t.got[`${h}-${c}`] ?? 0), 0), L1(a))), { choice: i, big: o, total: i + o, full: ci(n), right: s, topics: [...r.values()].sort((a, h) => a.got / a.full - h.got / h.full) };
    }
    var En = 10, hi = () => (/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE"), Z2 = () => new Date(Date.now() - 864e5).toLocaleDateString("sv-SE");
    function Q2(n, t) {
      let s = yt(t), i = s.shuffle(Object.entries(n).flatMap(([u, c]) => c.choice.map((m) => {
        let p = s.shuffle(m.o);
        return { k: "quiz", s: u, q: m.q, o: p, a: p.indexOf(m.o[m.a]), w: m.w };
      }))), o = j.terms.filter((u) => u.p), r = s.shuffle(o.map((u) => ({ k: "plain", t: u, o: s.shuffle([u, ...s.shuffle(o.filter((c) => c !== u)).slice(0, 2)]) }))), l = s.shuffle(j.labs.map((u) => ({ k: "lab", l: u }))), a = s.shuffle(j.photos.flatMap((u) => (u.spots ?? []).map((c, m) => ({ k: "spot", p: u, i: m })))), h = [], d = [r, i, a, i, l];
      for (; i.length; ) d.forEach((u) => {
        let c = u.shift();
        c && h.push(c);
      });
      return h;
    }
    g();
    var pi = ie(le());
    function Mo({ p: n }) {
      let { shot: t } = ae(), [s, i] = (0, pi.useState)(0), [o, r] = (0, pi.useState)({}), l = n.spots;
      return e.createElement("section", { className: "hot" }, e.createElement("h2", null, n.t), e.createElement("p", { className: "howto" }, e.createElement("b", null, "怎么看："), n.read), e.createElement("div", { className: "hot-in" }, e.createElement("div", null, e.createElement("figure", { className: "hot-pic" }, e.createElement("img", { src: t(n.img), alt: n.t }), l?.map(([a, h, d], u) => e.createElement("button", { key: u, style: { left: a + "%", top: h + "%" }, "aria-label": d, "aria-pressed": u === s, onClick: () => i(u) }, u + 1))), e.createElement("p", { className: "cred" }, "图：", n.credit, "，标注为本站所加")), e.createElement("div", null, l && e.createElement("ol", { className: "hot-l" }, l.map(([, , a, h], d) => e.createElement("li", { key: d }, e.createElement("button", { "aria-pressed": d === s, onClick: () => i(d) }, e.createElement("b", null, d + 1, ". ", a), e.createElement("span", null, h))))), n.steps && e.createElement(e.Fragment, null, e.createElement("h3", null, "跟着接，做完一步勾一步"), e.createElement("ol", { className: "wire" }, n.steps.map((a, h) => e.createElement("li", { key: h }, e.createElement("label", null, e.createElement("input", { type: "checkbox", checked: !!o[h], onChange: () => r((d) => ({ ...d, [h]: !d[h] })) }), e.createElement("span", null, a)))))))), n.code && e.createElement("div", { className: "sim-code" }, e.createElement("p", null, e.createElement("b", null, "接好后运行这段"), e.createElement(oe, { className: "link", text: n.code })), e.createElement("pre", null, n.code)), n.bad && e.createElement("p", { className: "say bad" }, e.createElement("b", null, "接不通时："), n.bad));
    }
    function mi({ id: n }) {
      let t = j.photos.find((o) => o.id === n) ?? j.photos[0], { go: s } = Se(), { shot: i } = ae();
      return e.createElement("div", { className: "narrow wide" }, e.createElement("header", { className: "card phead" }, e.createElement("h1", null, "实物图册"), e.createElement("p", null, "开发板与接线图。每个零件都标出名字和用途。接线步骤根据官方资料整理，本站没有逐一实测，通电前请对照你手上模块的说明。")), e.createElement("div", { className: "thumbs card" }, j.photos.map((o) => e.createElement("button", { key: o.id, "aria-pressed": o.id === t.id, onClick: () => s("/hw/" + o.id) }, e.createElement("img", { src: i(o.img), alt: "", loading: "lazy" }), e.createElement("span", null, o.t)))), e.createElement("div", { className: "card pad" }, e.createElement(Mo, { key: t.id, p: t })), e.createElement("div", { className: "card pad more-l" }, e.createElement("h2", null, "接下来"), e.createElement("p", null, "信号看不见，去", e.createElement(D, { to: "/sim" }, "仿真台"), "看波形。不知道买哪块板，看", e.createElement(D, { to: "/a/hw-boards" }, "选板指南"), "。接好了不工作，按", e.createElement(D, { to: "/a/hw-debug" }, "排错顺序"), "一步步量。")));
    }
    g();
    var At = ie(le());
    var e4 = (n) => `我要复现并扩展一个小实验：${n.t}。
问题：${n.q}？
假设：${n.h}。
设计：${n.d}。
已知结果：${n.r}。
局限：${n.lim}。

下一步我想做：${n.next}。
请先不要写代码：
1. 说出什么结果会推翻新的假设
2. 列出自变量、因变量、对照、重复次数
3. 指出最可能出错的一处实现细节，以及怎样用小例子检查它
我确认后再写代码，并先用假数据测试。`;
    function ui({ id: n }) {
      let t = j.labs.find((s) => s.id === n);
      return t ? e.createElement(n4, { key: t.id, l: t }) : e.createElement(t4, null);
    }
    function t4() {
      let { shot: n } = ae(), t = (0, At.useMemo)(() => [...new Set(j.labs.map((r) => r.f))], []), [s, i] = (0, At.useState)(""), o = j.labs.filter((r) => !s || r.f === s);
      return e.createElement("div", { className: "narrow wide" }, e.createElement(Oe, { title: "科研项目", lead: "20 个能在普通电脑上跑完的小研究。每个都有问题、假设、对照、真实结果、局限和论文写法。结果图全部由本站代码运行得到，规模用来学方法，不能直接当论文。" }), e.createElement("div", { className: "card pad labhow" }, e.createElement("b", null, "怎么用："), "先遮住结果猜一猜，再看图；读懂局限；最后做“下一步”。想先补方法，看", e.createElement(D, { to: "/a/experiment-method" }, "实验怎么设计"), "、", e.createElement(D, { to: "/a/matplotlib-guide" }, "科研画图"), "、", e.createElement(D, { to: "/a/paper-writing" }, "论文写作"), "、", e.createElement(D, { to: "/a/cs-frontier" }, "前沿方向"), "。", e.createElement("label", { className: "inl" }, "领域", e.createElement("select", { value: s, onChange: (r) => i(r.target.value) }, e.createElement("option", { value: "" }, "全部"), t.map((r) => e.createElement("option", { key: r }, r))))), e.createElement("div", { className: "tiles" }, o.map((r) => e.createElement(D, { key: r.id, to: "/lab/" + r.id, className: "tile card" }, e.createElement("img", { src: n("lab_" + r.id), alt: "", loading: "lazy" }), e.createElement("span", { className: "kind" }, r.f), e.createElement("b", null, r.t), e.createElement("p", null, r.q, "？")))));
    }
    function n4({ l: n }) {
      let { shot: t, labCode: s } = ae(), [i, o] = (0, At.useState)(true), [r, l] = (0, At.useState)(false), [a, h] = (0, At.useState)(""), d = j.labs.indexOf(n), u = j.labs[(d + 1) % j.labs.length];
      return (0, At.useEffect)(() => {
        s().then((c) => h(c[n.id]));
      }, [n.id, s]), e.createElement("div", { className: "narrow" }, e.createElement("article", { className: "card post lab" }, e.createElement("p", { className: "crumb" }, e.createElement(D, { to: "/lab" }, "科研项目"), " / ", n.f), e.createElement("h1", null, n.t), e.createElement("h2", null, "一、问题和假设"), e.createElement("p", null, e.createElement("b", null, "研究问题　"), n.q, "？"), e.createElement("p", null, e.createElement("b", null, "待检验的假设　"), n.h, "。"), e.createElement("h2", null, "二、怎么做"), e.createElement("p", null, n.d, "。"), e.createElement("h2", null, "三、结果"), i ? e.createElement(e.Fragment, null, e.createElement("figure", { className: "fg" }, e.createElement("img", { src: t("lab_" + n.id), alt: n.t + "的实验结果图", onClick: () => l(true) }), e.createElement("figcaption", null, "原站实验文件 ", n.file, " · 点击放大")), e.createElement("p", { className: "say" }, n.r, "。")) : null, i && e.createElement(e.Fragment, null, e.createElement("h2", null, "四、这个实验说明不了什么"), e.createElement("p", null, n.lim, "。"), e.createElement("h2", null, "五、结果表述"), e.createElement("blockquote", null, e.createElement("p", null, n.paper, "。")), e.createElement("p", { className: "hint" }, "只写数据支持的部分，不要把小实验的结论推广到大系统。"), e.createElement("h2", null, "六、AI 辅助分析"), e.createElement("p", null, n.ai, "。"), e.createElement("h2", null, "七、延伸问题"), e.createElement("p", null, n.next, "。"), e.createElement(oe, { className: "btn main", text: e4(n) }, "复制扩展实验的提示词")), e.createElement("h2", null, "源码"), e.createElement("p", { className: "hint" }, n.file, " 里的一个函数，共 ", n.lines, " 行。下方仅收录核心函数。"), e.createElement("div", { className: "code" }, e.createElement("div", { className: "code-bar" }, e.createElement("span", null, "python"), e.createElement(oe, { className: "cp", text: () => Mt(a) })), e.createElement("pre", { tabIndex: 0, dangerouslySetInnerHTML: { __html: a || " " } })), e.createElement("nav", { className: "pn" }, e.createElement(D, { to: "/lab" }, e.createElement("span", null, "返回"), "全部项目"), e.createElement(D, { to: "/lab/" + u.id }, e.createElement("span", null, "下一个"), u.t))), r && e.createElement(d0, { src: t("lab_" + n.id), alt: n.t, close: () => l(false) }));
    }
    g();
    var We = ie(le());
    g();
    var fi = [{ id: "coupon", t: "领取优惠券的接口", ctx: "每人限领一张，总量 1000 张。活动开始时会有很多人同时点。", code: `app.post('/coupon', async (req, res) => {
  const userId = req.body.userId;
  const used = await db.get('SELECT count(*) AS n FROM claims');
  if (used.n >= 1000) return res.status(409).json({ msg: '领完了' });
  const mine = await db.get('SELECT 1 FROM claims WHERE user_id = ?', [userId]);
  if (mine) return res.status(409).json({ msg: '已领过' });
  await db.run('INSERT INTO claims(user_id, at) VALUES(?, ?)', [userId, Date.now()]);
  res.json({ ok: true });
});`, bad: [[2, "用户编号由客户端传来，谁都能替别人领。应该从登录状态里取"], [3, "先查再插入，中间有空隙。同时来 100 个请求会一起通过检查，超发。要放进事务，或用唯一约束加条件更新"], [5, "同样的空隙：同一个人连点两下会领两张。应该给 user_id 加唯一约束"]], ok: [[7, "用了参数占位，没有注入问题"]] }, { id: "upload", t: "头像上传", ctx: "保存用户上传的图片，再返回地址。", code: `import os, shutil
from flask import request

SAVE = "/var/www/avatars"

def upload():
    f = request.files["file"]
    path = os.path.join(SAVE, f.filename)
    f.save(path)
    os.system("convert " + path + " -resize 200x200 " + path)
    print("uploaded", f.filename, request.headers.get("Authorization"))
    return {"url": "/avatars/" + f.filename}`, bad: [[8, "直接用客户端给的文件名，写成 ../../ 就能覆盖别处的文件，重名也会互相覆盖。应该自己生成名字"], [9, "没有检查大小和类型。有人能传一个几 GB 的文件，或者传一个网页脚本"], [10, "把文件名拼进命令行，名字里带分号就能执行任意命令。改用图片库，或把参数放进列表"], [11, "把登录令牌写进了日志，能看日志的人就能冒充用户"]] }, { id: "cache", t: "给用户主页加缓存", ctx: "主页接口很慢，这个改动给它加了 10 分钟缓存。主页上有余额和昵称。", code: `const cache = new Map();

async function home(req) {
  const key = req.path;
  if (cache.has(key)) return cache.get(key).data;
  const data = await buildHome(req.user.id);
  cache.set(key, { data, at: Date.now() });
  return data;
}

async function rename(req) {
  await db.updateName(req.user.id, req.body.name);
  return { ok: true };
}`, bad: [[4, "缓存键里没有用户编号。第二个人打开主页，会看到第一个人的余额"], [5, "取出来时没有检查 at，说好的 10 分钟过期根本没有实现"], [7, "只进不出，内存会一直涨。要有上限和淘汰"], [12, "改了昵称却没有清掉缓存，用户会以为没改成功"]] }, { id: "test", t: "修复支付重复扣款，并附测试", ctx: "说明写着：修复网络重试导致的重复扣款，测试全部通过。", code: `def pay(order_id, amount, key):
    if key in done:
        return done[key]
    result = gateway.charge(order_id, amount)
    done[key] = result
    return result

def test_retry():
    try:
        pay("o1", 100, "k1")
        pay("o1", 100, "k1")
        assert gateway.count == 1
    except Exception:
        pass

@skip("偶尔失败，先跳过")
def test_two_users_same_time():
    ...`, bad: [[4, "扣款成功、但还没记下结果时程序崩溃，重试就会再扣一次。要先登记“处理中”，并把编号一起传给支付平台"], [13, "把所有异常都吞掉了，断言失败也算通过。这个测试永远不会红"], [16, "最关键的并发测试被跳过，说明里却写全部通过"], [2, "done 只在内存里，重启或多台机器时就失效了"]] }, { id: "loop", t: "订单列表加上商品名", ctx: "后台订单页要显示商品名，每页 50 单。", code: `async function orders(page: number) {
  const list = await db.all('SELECT * FROM orders ORDER BY id DESC LIMIT 50 OFFSET ?', [page * 50]);
  for (const o of list) {
    o.product = await db.get('SELECT name FROM products WHERE id = ?', [o.product_id]);
  }
  const total = (await db.all('SELECT * FROM orders')).length;
  return { list, pages: Math.ceil(total / 50) };
}`, bad: [[4, "每一单都单独查一次数据库，50 单就是 50 次。改成一次关联查询，或收集编号后一次取回"], [6, "为了数个数，把整张表都读进了内存。用 SELECT count(*)"]], ok: [[2, "分页和排序写法没问题。数据量很大时翻到后面会慢，但后台页面可以接受"], [7, "向上取整是对的"]] }], gi = [{ id: "pool", t: "周五 18:20，下单接口大量超时", log: `18:02 发布 v2.31（新增：下单后发送短信）
18:15 [warn] db pool: 48/50 in use
18:19 [error] POST /orders 504 upstream timeout (30.0s)
18:19 [warn] db pool: 50/50 in use, 212 waiting
18:20 [info] sms provider: avg latency 28.4s (normal 0.3s)
18:20 [info] db cpu 9%, slow queries 0
18:21 [info] GET /products 504 upstream timeout`, qs: [["第一步做什么？", ["开始看 v2.31 的全部代码", "关掉短信功能或回滚到上一版，同时告诉大家正在处理", "把数据库连接池调到 500", "重启数据库"], 1, "先止血，再查原因。18:02 刚发布，回滚代价最小"], ["最可能的根本原因是？", ["数据库太慢", "在事务里等短信接口返回，连接一直被占着", "用户太多", "商品接口有缺陷"], 1, "数据库处理器只有 9%，也没有慢查询，却没有空闲连接，说明连接被别的事占着。短信变慢的时间正好吻合"], ["为什么商品接口也超时了？", ["商品接口也发短信", "它和下单共用同一个连接池，拿不到连接", "网络断了", "缓存过期"], 1, "一个地方占满共用资源，会拖垮无关的功能"], ["长期怎样避免？", ["换更快的短信商", "事务里不做外部调用，提交后放进队列再发，并设置超时", "增加服务器", "禁止周五发布"], 1, "外部服务一定会有变慢的一天。隔离和超时才能保证它慢时你不倒"]] }, { id: "disk", t: "凌晨 3:10，网站全部返回 500", log: `03:09 [error] write failed: No space left on device
03:10 [error] session store: read-only file system
$ df -h
/dev/sda1   100G  100G     0  100% /
$ df -i
/dev/sda1   6.5M  0.4M  6.1M    7% /
$ du -xh / | sort -rh | head -4
71G  /var/log/app/debug.log
12G  /var/lib/postgresql
 6G  /usr
 2G  /home`, qs: [["最先做什么最安全？", ["删掉 /var/lib/postgresql 腾出地方", "把 debug.log 清空（truncate），释放空间", "重装系统", "重启服务器"], 1, "数据库目录绝对不能动。日志可以清"], ["有人直接用 rm 删了 debug.log，空间却没有释放，为什么？", ["硬盘坏了", "程序还打开着这个文件，要重启程序或改用清空", "要等一天", "没有权限"], 1, "文件名没了，内容要等最后一个打开它的程序关闭才释放"], ["哪条信息说明不是“小文件太多”的问题？", ["df -h 显示 100%", "df -i 只用了 7%", "数据库占 12G", "时间是凌晨"], 1, "inode 还剩很多，说明文件个数没到上限，是体积满了"], ["事后最应该加的是？", ["人工每天登录看一次", "日志自动切割和保留期限，硬盘到 80% 就报警", "换更大的硬盘", "把日志全部关掉"], 1, "换大硬盘只是晚一点再出同样的事"]] }, { id: "data", t: "客服反馈：几个用户的余额变成了负数", log: `14:02 [info] withdraw user=881 amount=500 balance=500 -> 0
14:02 [info] withdraw user=881 amount=500 balance=500 -> 0
14:03 [warn] reconcile user=881 expected=0 actual=-500
$ grep -c "reconcile" today.log
17
代码片段：
  bal = SELECT balance FROM accounts WHERE id = :id
  if bal >= amount:
      UPDATE accounts SET balance = balance - :amount WHERE id = :id`, qs: [["日志里哪个细节说明是并发问题？", ["金额都是 500", "两次提现都读到余额 500，时间相同", "有 17 条对账警告", "用户编号是 881"], 1, "第二次读到的应该是 0。两个请求同时读到旧值"], ["最小而正确的修复是？", ["前端把按钮变灰", "更新时加条件 AND balance >= :amount，并检查影响的行数", "每次提现前等 1 秒", "把余额改成不能为负的数字类型就完事"], 1, "判断和扣减在同一条语句里就没有空隙。数据库约束可以再加一道保险，但要处理报错"], ["17 个受影响的用户怎么处理？", ["直接在生产库里改成 0", "先备份，写一个能重复执行的脚本，核对清单后由两个人确认再执行，并通知用户", "不告诉用户", "等他们来投诉"], 1, "涉及钱的数据修复，要留记录、可复核、可撤回"], ["复盘报告里，根本原因应该写？", ["某某写代码不认真", "提现的检查和扣减不是原子操作，而且缺少并发测试", "用户手速太快", "数据库不够好"], 1, "写系统缺了什么，才能防止下一次"]] }], s4 = [(n) => {
      let t = [n.int(2, 5), n.int(3, 8), n.int(2, 6), n.int(4, 9), n.int(1, 4)], s = [["A", []], ["B", ["A"]], ["C", ["A"]], ["D", ["B"]], ["E", ["C", "D"]]].map(([r, l], a) => ({ id: r, n: r, dep: l, a: t[a], m: t[a], b: t[a] })), i = _1(s), o = Nn("ok" in i ? i.ok : [], (r) => r.m);
      return { q: `任务 A 要 ${t[0]} 天；B（${t[1]} 天）和 C（${t[2]} 天）都要等 A；D（${t[3]} 天）要等 B；E（${t[4]} 天）要等 C 和 D。人手足够，最快几天完成？`, ans: o.end, tol: 0, unit: "天", how: `最长的一条是 A→B→D→E：${t[0]}+${t[1]}+${t[3]}+${t[4]}=${o.end}。C 有余量，早点晚点不影响` };
    }, (n) => {
      let t = n.pick([0.7, 0.8, 0.9]), s = n.int(3, 6), i = Math.round(t ** s * 100);
      return { q: `${s} 个任务同时进行，每个都有 ${t * 100}% 的把握按时。全部按时的把握是百分之几？（四舍五入）`, ans: i, tol: 1, unit: "%", how: `${t} 的 ${s} 次方约等于 ${i}%。所以并行越多，越要给汇合点留余量` };
    }, (n) => {
      let t = n.pick([20, 50, 80, 200]), s = n.pick([10, 20, 30]), i = n.pick([5, 8, 10]), o = Math.round(t * 1e4 * s / 86400 * i);
      return { q: `每天 ${t} 万活跃用户，每人平均 ${s} 次请求，高峰是平均的 ${i} 倍。高峰每秒大约多少次请求？`, ans: o, tol: Math.max(2, o * 0.1), unit: "次/秒", how: `${t} 万 × ${s} ÷ 86400 × ${i} ≈ ${o}。误差一成以内都算对，规划要的是数量级` };
    }, (n) => {
      let t = n.int(2, 5), s = t + n.int(1, 4), i = s + n.int(5, 12), o = Math.round((t + 4 * s + i) / 6 * 10) / 10;
      return { q: `一个任务顺利 ${t} 天，一般 ${s} 天，倒霉 ${i} 天。用（顺利 + 4×一般 + 倒霉）÷ 6 估算，是几天？（保留一位小数）`, ans: o, tol: 0.1, unit: "天", how: `(${t}+${4 * s}+${i})÷6=${o}。注意它比“一般”要大，因为坏情况拖得更久` };
    }, (n) => {
      let t = [[n.int(2, 9) * 10, n.int(1, 5)], [n.int(2, 9) * 10, n.int(1, 5)], [n.int(2, 9) * 10, n.int(1, 5)]], s = t.map(([o, r]) => o / r), i = s.indexOf(Math.max(...s));
      return s.filter((o) => o === s[i]).length > 1 && (t[i][0] += 5), { q: `三个功能，每晚一周上线分别损失 ${t[0][0]}、${t[1][0]}、${t[2][0]} 万元，分别要做 ${t[0][1]}、${t[1][1]}、${t[2][1]} 周。只有一个小组，先做第几个？（填 1、2 或 3）`, ans: i + 1, tol: 0, unit: "号", how: `用每周损失除以工期：${t.map(([o, r]) => Math.round(o / r * 10) / 10).join("、")}。先做比值最大的，总损失最小` };
    }, (n) => {
      let t = n.int(4, 8), s = n.pick([10, 15, 20]), i = n.pick([0.6, 0.7, 0.75]), o = Math.round(t * s * i);
      return { q: `${t} 个人，${s} 个工作日。开会、请假、救火平均占掉 ${Math.round((1 - i) * 100)}% 的时间。能排进去多少人天的任务？`, ans: o, tol: 1, unit: "人天", how: `${t}×${s}×${i}=${o}。按满负荷 ${t * s} 人天去排，一定延期` };
    }, (n) => {
      let t = n.int(3, 5) * 100, s = t + n.int(2, 6) * 100, i = n.pick([10, 20, 25]), o = 0, r = t;
      for (; r < s; ) r *= 1 + i / 100, o++;
      return { q: `现在的服务器能撑每秒 ${s} 次请求，目前高峰是 ${t} 次，每月增长 ${i}%。第几个月会撑不住？`, ans: o, tol: 0, unit: "个月", how: `每月乘以 ${1 + i / 100}，第 ${o} 个月达到或超过 ${s}。扩容要提前动手，别等到那天` };
    }], i4 = [["项目最不确定的是“识别准确率能不能到 90%”。第一周应该做什么？", ["搭好登录和页面，让进展看得见", "用最简陋的方式，拿 50 条真实数据测准确率", "招人", "写详细设计"], 1, "先做最可能推翻计划的事"], ["离上线还有两周，发现第三方审核要三周。你最应该？", ["先不说，想办法催", "当天说明影响，给出“延期、换方案、先上不需要审核的部分”三个选择", "让团队加班", "降低质量"], 1, "审核时间加班也压不短，早说才有选择"], ["两个方案，一个快但换不回来，一个慢两周但随时能退。涉及全部用户的数据。选哪个？", ["快的，时间就是金钱", "能退的。不可逆的决定值得多花时间", "抛硬币", "两个都做"], 1, "按“能不能反悔”决定花多少时间"], ["有人说这个项目很重要，要求排到最前面。你先问？", ["为什么不早说", "晚一个月会损失什么，谁会受影响", "领导同意了吗", "要多少人"], 1, "用延误的代价排序，而不是看谁声音大"], ["任务已经花了三个月，数据显示没有人用。沉没的三个月应该怎样影响决定？", ["再坚持三个月，不然白做了", "不影响。只看从现在起继续投入值不值", "加大推广", "换个名字"], 1, "花掉的时间收不回来，不应该进入计算"], ["计划里没有写停止条件，最大的风险是？", ["格式不规范", "出现坏信号时，每个人都能找到继续做的理由", "看起来不专业", "没有风险"], 1, "停止条件要在还没有感情时写好"], ["给大型活动扩容，你有两种估算：按平均流量、按去年高峰乘以增长。用哪个？", ["平均，省钱", "去年高峰乘以增长，再留余量，并准备好降级开关", "取中间", "不用估"], 1, "系统是在高峰时倒下的，不是在平均时"], ["评审时大家都没意见。最该做什么？", ["通过", "指定一个人专门找它会怎样失败", "散会", "再开一次"], 1, "没有意见常常说明没人认真想过"]];
    function Ao(n) {
      let t = yt(n);
      return { num: t.shuffle(s4).slice(0, 4).map((s) => s(t)), judge: t.shuffle(i4).slice(0, 4).map(([s, i, o, r]) => {
        let l = t.shuffle(i);
        return { q: s, o: l, a: l.indexOf(i[o]), w: r };
      }) };
    }
    var yi = (n, t) => {
      let s = Number(t.replace(/[，,\s%天]/g, ""));
      return t.trim() !== "" && Number.isFinite(s) && Math.abs(s - n.ans) <= n.tol + 1e-9;
    };
    function Do(n, t) {
      let s = new Set(n.bad.map((r) => r[0])), i = t.filter((r) => s.has(r)).length, o = t.length - i;
      return Math.max(0, Math.round((i - o * 0.5) / s.size * 100));
    }
    function Po(n) {
      let t = n.filter((o) => o.real !== null && o.hi > 0), s = t.length;
      if (!s) return { n: s, hit: 0, over: 0, k: 1 };
      let i = t.map((o) => o.real / Math.max(0.1, (o.lo + o.hi) / 2)).sort((o, r) => o - r);
      return { n: s, hit: t.filter((o) => o.real >= o.lo && o.real <= o.hi).length / s, over: t.filter((o) => o.real > o.hi).length / s, k: Math.round((s % 2 ? i[(s - 1) / 2] : (i[s / 2 - 1] + i[s / 2]) / 2) * 10) / 10 };
    }
    var Wt = [{ id: "fix", n: "周一：修缺陷", d: "读懂别人的代码，找出并修好一个真实缺陷", pass: 100 }, { id: "build", n: "周二：写功能", d: "按需求写一个函数，过全部测试", pass: 100 }, { id: "review", n: "周三：审代码", d: "在同事的改动里找出真问题，不乱报", pass: 70 }, { id: "incident", n: "周四：处理故障", d: "看日志，止血、定位、修复、复盘", pass: 75 }, { id: "plan", n: "周五：做规划", d: "算数量级、排顺序、做取舍。专家线 85 分", pass: 75 }], I1 = (n) => Wt.every((t) => (n[t.id] ?? 0) >= t.pass);
    var r4 = { name: "团购接龙整理工具", who: "每周要整理三次以上接龙的小区团长", why: "访谈 5 人，4 人上周刚整理过，平均 40 分钟，2 人出过漏单", stop: "上线 4 周后，每周使用的人少于 3 个就停", days: 14, tasks: [{ id: "1", n: "收集 50 条真实接龙并标好答案", dep: [], a: 1, m: 2, b: 4 }, { id: "2", n: "提取功能，准确率达到 90%", dep: ["1"], a: 2, m: 4, b: 9 }, { id: "3", n: "页面：粘贴、核对、修改", dep: ["1"], a: 2, m: 3, b: 6 }, { id: "4", n: "登录和保存", dep: ["3"], a: 1, m: 2, b: 6 }, { id: "5", n: "导出订单表", dep: ["2", "3"], a: 1, m: 1, b: 3 }, { id: "6", n: "请 5 位团长试用并修改", dep: ["4", "5"], a: 3, m: 4, b: 8 }], risks: [{ r: "短信服务审核超过一周，登录会晚上线", p: 2, i: 3, now: "今天提交审核，同时准备邮箱登录", who: "我" }, { r: "老人写法太乱，提取准确率上不去", p: 2, i: 3, now: "先测 50 条，低于 70% 就改成固定格式", who: "我" }] };
    function bi() {
      return e.createElement("div", { className: "narrow wide" }, e.createElement(Oe, { title: "立项工作台", lead: "项目范围、任务依赖、排期与风险估算。" }), e.createElement(o4, null));
    }
    function o4() {
      let [n, t] = Z("plan", r4), s = (0, We.useMemo)(() => _1(n.tasks), [n.tasks]), i = "ok" in s ? s.ok : null, o = (0, We.useMemo)(() => {
        if (!i?.length) return null;
        let p = yt(7);
        return $o(i, () => p.int(0, 999999) / 1e6, 3e3);
      }, [i]), r = (0, We.useMemo)(() => i ? Nn(i, (p) => p.m) : null, [i]), l = (p, f) => t((y) => ({ ...y, [p]: f })), a = (p, f) => l("tasks", n.tasks.map((y, b) => b === p ? { ...y, ...f } : y)), h = (p, f) => l("risks", n.risks.map((y, b) => b === p ? { ...y, ...f } : y)), d = (p) => Math.max(0, Math.min(400, Number(p) || 0)), u = o ? o.within(n.days) : 0, c = (p) => (Math.round(p * 10) / 10).toString(), m = () => [`# 立项书：${n.name}`, `给谁：${n.who}`, `证据：${n.why}`, `停止条件：${n.stop}`, "", "## 时间", o ? `计划 ${n.days} 个工作日，按时完成的把握约 ${Math.round(u * 100)}%。五成把握要 ${c(o.p50)} 天，八成要 ${c(o.p80)} 天，九成五要 ${c(o.p95)} 天。` : "", "", "| 任务 | 依赖 | 顺利 / 一般 / 倒霉（天） | 拖期风险 |", "|---|---|---|---|", ...n.tasks.map((p) => `| ${p.id}. ${p.n} | ${p.dep.join("、") || "无"} | ${p.a} / ${p.m} / ${p.b} | ${o ? Math.round((o.crit.get(p.id) ?? 0) * 100) : "-"}% |`), "", "## 风险", "| 如果发生 | 可能性 | 影响 | 现在就做 | 负责人 |", "|---|---|---|---|---|", ...n.risks.map((p) => `| ${p.r} | ${"低中高"[p.p - 1]} | ${"低中高"[p.i - 1]} | ${p.now} | ${p.who} |`), "", "拖期风险：模拟中该任务落在关键路径上的比例。"].join(`
`);
      return e.createElement(e.Fragment, null, e.createElement("section", { className: "card pad plan" }, e.createElement("h2", null, "一页纸"), e.createElement("div", { className: "pf" }, e.createElement("label", { className: "field" }, "项目", e.createElement("input", { value: n.name, onChange: (p) => l("name", p.target.value) })), e.createElement("label", { className: "field" }, "给谁用", e.createElement("input", { value: n.who, onChange: (p) => l("who", p.target.value) })), e.createElement("label", { className: "field" }, "凭什么认为有人要（写过去发生的事）", e.createElement("textarea", { rows: 2, value: n.why, onChange: (p) => l("why", p.target.value) })), e.createElement("label", { className: "field" }, "什么情况下停", e.createElement("textarea", { rows: 2, value: n.stop, onChange: (p) => l("stop", p.target.value) })))), e.createElement("section", { className: "card pad plan" }, e.createElement("h2", null, "任务和估时"), e.createElement("p", { className: "hint" }, "每个任务要能判断做没做完。估三个数：顺利、一般、倒霉（十次里碰到一次的情况），单位是工作日。"), e.createElement("div", { className: "tb" }, e.createElement("table", null, e.createElement("thead", null, e.createElement("tr", null, e.createElement("th", null, "号"), e.createElement("th", null, "任务"), e.createElement("th", null, "要先做完"), e.createElement("th", null, "顺利"), e.createElement("th", null, "一般"), e.createElement("th", null, "倒霉"), e.createElement("th", null))), e.createElement("tbody", null, n.tasks.map((p, f) => e.createElement("tr", { key: p.id }, e.createElement("td", null, p.id), e.createElement("td", null, e.createElement("input", { "aria-label": "任务", value: p.n, onChange: (y) => a(f, { n: y.target.value }) })), e.createElement("td", null, e.createElement("input", { "aria-label": "依赖的编号", className: "sm", placeholder: "如 1,2", defaultValue: p.dep.join(","), onBlur: (y) => a(f, { dep: y.target.value.split(/[,，、\s]+/).filter(Boolean) }) })), ["a", "m", "b"].map((y) => e.createElement("td", { key: y }, e.createElement("input", { "aria-label": { a: "顺利", m: "一般", b: "倒霉" }[y], className: "xs", type: "number", min: 0, step: 0.5, value: p[y], onChange: (b) => a(f, { [y]: d(b.target.value) }) }))), e.createElement("td", null, e.createElement("button", { className: "link", onClick: () => l("tasks", n.tasks.filter((y) => y.id !== p.id).map((y) => ({ ...y, dep: y.dep.filter((b) => b !== p.id) }))) }, "删除"))))))), e.createElement("button", { className: "btn", onClick: () => l("tasks", [...n.tasks, { id: String(Math.max(0, ...n.tasks.map((p) => +p.id || 0)) + 1), n: "新任务", dep: [], a: 1, m: 2, b: 4 }]) }, "加一个任务"), "err" in s && e.createElement("p", { className: "say bad" }, s.err, "，请改一下依赖。"), n.tasks.some((p) => !(p.a <= p.m && p.m <= p.b)) && e.createElement("p", { className: "say bad" }, "有任务的三个数不是从小到大。")), o && r && e.createElement("section", { className: "card pad plan" }, e.createElement("h2", null, "多久能做完"), e.createElement("div", { className: "odds" }, e.createElement("p", { className: u < 0.5 ? "low" : "" }, e.createElement("b", null, Math.round(u * 100), "%"), "按时的把握"), e.createElement("label", { className: "ctl" }, e.createElement("span", null, "计划工作日"), e.createElement("input", { type: "range", min: 1, max: Math.ceil(o.p95 * 1.4), value: n.days, onChange: (p) => l("days", +p.target.value) }), e.createElement("b", null, n.days, " 天"))), e.createElement(a4, { ends: o.ends, days: n.days }), e.createElement("p", { className: "say" }, "如果只把“一般”加起来，会以为 ", c(r.end), " 天能完。实际上五成把握要 ", c(o.p50), " 天，八成 ", c(o.p80), " 天，九成五 ", c(o.p95), " 天。", u < 0.5 ? "现在的计划多半会延期：加时间、减范围，或者先解决最不确定的任务。" : "对外承诺时，用八成把握的那个数。"), e.createElement("h3", null, "先后关系"), e.createElement("p", { className: "hint" }, "怎么读：横向是时间。红色的在关键路径上，晚一天全体就晚一天；灰色虚线是可以拖的余量。"), e.createElement(c4, { s: r })), e.createElement("section", { className: "card pad plan" }, e.createElement("h2", null, "风险"), e.createElement("div", { className: "tb" }, e.createElement("table", null, e.createElement("thead", null, e.createElement("tr", null, e.createElement("th", null, "如果……就会……"), e.createElement("th", null, "可能性"), e.createElement("th", null, "影响"), e.createElement("th", null, "现在就做"), e.createElement("th", null, "负责人"), e.createElement("th", null))), e.createElement("tbody", null, n.risks.map((p, f) => e.createElement("tr", { key: f }, e.createElement("td", null, e.createElement("input", { "aria-label": "风险", value: p.r, onChange: (y) => h(f, { r: y.target.value }) })), ["p", "i"].map((y) => e.createElement("td", { key: y }, e.createElement("select", { "aria-label": y === "p" ? "可能性" : "影响", value: p[y], onChange: (b) => h(f, { [y]: +b.target.value }) }, ["低", "中", "高"].map((b, x) => e.createElement("option", { key: b, value: x + 1 }, b))))), e.createElement("td", null, e.createElement("input", { "aria-label": "现在就做", value: p.now, onChange: (y) => h(f, { now: y.target.value }) })), e.createElement("td", null, e.createElement("input", { "aria-label": "负责人", className: "sm", value: p.who, onChange: (y) => h(f, { who: y.target.value }) })), e.createElement("td", null, e.createElement("button", { className: "link", onClick: () => l("risks", n.risks.filter((y, b) => b !== f)) }, "删除"))))))), e.createElement("button", { className: "btn", onClick: () => l("risks", [...n.risks, { r: "", p: 2, i: 2, now: "", who: "" }]) }, "加一条风险")), e.createElement("section", { className: "card pad plan" }, e.createElement("h2", null, "交出去"), e.createElement(oe, { className: "btn main", text: m }, "复制立项书"), e.createElement(oe, { className: "btn", text: () => `你是预算有限、倾向于否决的审批人。请逐条挑这份立项书的毛病：哪个判断没有证据，哪个任务估得太乐观，哪个风险没写。最后给出通过、补材料或不通过。

` + m() }, "复制给 AI 挑毛病"), e.createElement("p", { className: "hint" }, "内容自动保存在这台设备。概率由 3000 次随机模拟得到，准不准取决于你估的三个数。")));
    }
    function a4({ ends: n, days: t }) {
      let s = Math.floor(n[0]), i = Math.ceil(n[n.length - 1]) + 1, o = Math.min(40, Math.max(8, i - s)), r = (i - s) / o, l = Array(o).fill(0);
      n.forEach((d) => l[Math.min(o - 1, Math.floor((d - s) / r))]++);
      let a = Math.max(...l), h = (d) => 20 + (d - s) / (i - s) * 760;
      return e.createElement("svg", { className: "hist", viewBox: "0 0 800 170", role: "img", "aria-label": "完工天数的分布" }, l.map((d, u) => e.createElement("rect", { key: u, className: s + (u + 0.5) * r <= t ? "in" : "", x: h(s + u * r) + 1, width: 760 / o - 2, y: 132 - d / a * 116, height: d / a * 116 })), Array.from({ length: 7 }, (d, u) => s + (i - s) * u / 6).map((d) => e.createElement("text", { key: d, x: h(d), y: "154" }, Math.round(d))), t >= s && t <= i && e.createElement("path", { d: `M${h(t)} 8V134` }), e.createElement("text", { className: "u", x: "780", y: "168" }, "工作日"));
    }
    function c4({ s: n }) {
      let t = n.rows.length * 30 + 26, s = (i) => 210 + i / (n.end || 1) * 570;
      return e.createElement("div", { className: "tb" }, e.createElement("svg", { className: "gantt", viewBox: `0 0 800 ${t}`, style: { minWidth: 560 }, role: "img", "aria-label": "甘特图" }, n.rows.map((i, o) => e.createElement("g", { key: i.t.id }, e.createElement("text", { x: "4", y: o * 30 + 21 }, i.t.id, ". ", i.t.n.slice(0, 13), i.t.n.length > 13 ? "…" : ""), i.slack > 0 && e.createElement("path", { d: `M${s(i.e)} ${o * 30 + 16}H${s(i.e + i.slack)}` }), e.createElement("rect", { className: i.slack ? "" : "cr", x: s(i.s), y: o * 30 + 6, width: Math.max(3, s(i.e) - s(i.s)), height: "20", rx: "2" }))), [0, 0.25, 0.5, 0.75, 1].map((i) => e.createElement("text", { key: i, className: "u", x: s(n.end * i), y: t - 4 }, Math.round(n.end * i * 10) / 10, " 天"))));
    }
    g();
    var p4 = j.maps2;
    function _o() {
      return e.createElement("div", { className: "narrow" }, e.createElement("header", { className: "lrn-h" }, e.createElement("h1", null, "名校公开课对照表"), e.createElement("p", null, "按这些课的主题，找到本站对应的内容。这里只列主题，不含原课的讲义和录像，看原课请去原作者的账号。")), p4.map((n) => e.createElement("section", { key: n.n, className: "card pad mp" }, e.createElement("h2", null, n.n), e.createElement("p", { className: "hint" }, n.note, "。"), e.createElement("ul", null, n.rows.map(([t, ...s]) => e.createElement("li", { key: t }, e.createElement("b", null, t), e.createElement("span", null, s.map((i) => {
        let o = i.startsWith("/learn/") ? j.course.tracks.find((a) => a.id === i.slice(7)) : void 0, r = j.articles.find((a) => a.id === i), l = i.startsWith("/lab/") ? j.labs.find((a) => a.id === i.slice(5)) : void 0;
        return e.createElement(D, { key: i, to: o || l ? i : (r?.kind === "example" ? "/x/" : "/a/") + i, className: "lk" }, o ? o.n + " 课程" : l ? l.t : r.title.split("：")[0]);
      }))))))));
    }
    g();
    var et = ie(le());
    g();
    var dt = (n) => n.stages.flatMap((t) => t.l);
    function Xt(n) {
      let [t, s] = n.split("."), i = j.course.tracks.find((l) => l.id === t), o = +s;
      if (!i || !o) return null;
      let r = 0;
      for (let l = 0; l < i.stages.length; l++) for (let a = 0; a < i.stages[l].l.length; a++) if (++r === o) return { t: i, s: l, i: a, n: o, id: i.stages[l].l[a] };
      return null;
    }
    function Re(n) {
      if (n[0] === "@") {
        let s = ze.get(n.slice(1));
        return { title: s.title, kind: s.kind === "example" ? "工程" : "本站", words: s.words, pics: s.cover ? 1 : 0, code: 0, lines: s.lines };
      }
      let t = j.course.meta[n];
      return { title: t.t, kind: "教程", words: t.w, pics: t.n, code: t.c };
    }
    var zn = (n) => Math.max(1, Math.round(dt(n).reduce((t, s) => t + (Re(s).lines ? Re(s).lines / 6 : Re(s).words / 320 + Re(s).code * 1.5 + 5), 0) / 60));
    var Mn = { c: "hw_uno", cpp: "w_motor", python: "jupyter", js: "todo", ts: "lamp", rust: "lab_probing", java: "docs1", linux: "ws_list", sec: "ws_all", webdev: "board", db: "docs2", hw: "hw_s3", ml: "lab_reduce_dim", aiapp: "dsh_after", anim: "bl_curve", game: "gd_editor", art: "metwave", eng: "pcb3d", csbase: "lab_quicksort", research: "lab_double_descent", career: "p_fullstack", biz: "lab_peeking", mathai: "lab_label_noise", dl: "lab_diffusion", llm: "lab_ngram", mlsys: "lab_matmul", pyweb: "ws_all", app: "p_excalidraw", unity: "unity_scene", ue: "bl_const" };
    g();
    var Kt = 80, wi = 0.8, ki = 30, $i = 40;
    function Oo(n, t) {
      return n.must.map((s) => {
        let [i, o] = String(s).split(":"), r = t.find((a) => a.id === i), l = o?.split(",").map(Number);
        return { t: r, ids: r.stages.filter((a, h) => !l || l.includes(h + 1)).flatMap((a) => a.l) };
      });
    }
    function F1(n, t, s) {
      let i = yt(s), o = (c, m, p, f, y) => {
        let b = i.shuffle(m);
        return { q: c, o: b, a: b.indexOf(m[p]), w: f, s: y };
      }, r = n.qs.map(([c, m, p, f]) => o(c, m.map(String), p, f, "role")), l = /* @__PURE__ */ new Set(), a = [], h = n.pool, d = 0, u = 0;
      for (; r.length + a.length < ki && u < 200; ) {
        let c = h[d++ % h.length], m = t[c].choice, p = F0[c] ?? [], f = p.length && i.int(0, 2) === 0 ? i.pick(p)(i) : i.pick(m);
        if (l.has(f.q)) {
          u++;
          continue;
        }
        l.add(f.q), a.push(o(f.q, f.o, f.a, f.w, c));
      }
      return i.shuffle([...r, ...a]);
    }
    var Ni = (n, t) => Math.round(n.filter((s, i) => t[i] === s.a).length / n.length * 100);
    var y4 = { role: "", best: {}, work: {}, name: "", date: {} }, { roles: Ci, course: x4 } = j;
    function An() {
      return Z("grad", y4);
    }
    function V1(n, t, s, i = {}) {
      let o = I1(i), r = Oo(n, x4.tracks), l = [...new Set(r.flatMap((m) => m.ids))], a = l.filter((m) => t[m] || t[m.slice(1)]).length, h = n.work.filter((m, p) => (s.work[`${n.id}${p}`] ?? "").trim().length > 3).length, d = a >= l.length * wi, u = (s.best[n.id] ?? 0) >= Kt, c = h === n.work.length;
      return { req: r, ids: l, ok: a, works: h, a: d, b: u, c, all: d && u && c && o, wk: o };
    }
    g();
    var Yt = ie(le());
    g();
    var Ei = ["入门", "进阶", "深入"], zi = [["先查授权", "只能改编许可证允许的资料，并写明名称、链接、许可证、用了哪部分。没有写许可的，默认不能搬。"], ["先说生活里像什么", "抽象概念先给一个日常类比，再说它其实是什么、在哪里能亲眼看到。"], ["从搭环境开始", "技术类文章第一次出现的工具，要写清怎么装、怎样算装好。"], ["例子真的跑过", "每段代码都要自己运行过，把真实输出或报错贴进来。没跑过就写“未运行”。"], ["有图", "至少一张实际截图、实物照或真实结果图，并说明这张图怎么读。不要用 AI 生成的示意图冒充实物。"], ["写出什么时候不适用", "每个办法都有代价。只讲优点的稿子会被退回。"], ["能检验", "结尾给出 3 到 6 条能自己勾选的检查项。"], ["说人话", "短句，先结论后理由。不用排比，不喊口号，不写“赋能”“抓手”“在当今时代”。"]];
    function Mi(n) {
      return `请为中文知识库写一篇教程。主题：${n.topic || "______"}。读者：${n.who || "会用电脑但没学过这个的人"}。

先做这三件事，等我确认后再写正文：
1. 列出你打算参考的资料，每份写名称、链接、许可证。许可证不允许改编的只能放链接，不能改写它的内容。你没有亲自打开确认过的，标“未确认”。
2. 列出小节标题，每节用一句话说明读者学完能做什么。
3. 说出这个主题最常见的三个误解。

写正文时遵守：
${zi.map(([s, i], o) => `${o + 1}. ${s}。${i}`).join(`
`)}

格式要求（程序会检查，不符合会被退回）：
- 整篇是一个 Markdown 文件，开头是这样的信息块：
---
title: 不超过 40 个字，说清读者能得到什么
column: ${n.column}
level: ${n.level}
tags: [两到四个词]
summary: 30 到 160 字，写具体内容，不写“本文将介绍”
sources:
- {n: 资料名称, u: "https://...", l: 许可证, w: 用了哪部分}
---
- 小节用“## 一、”“## 二、”编号，至少 4 节；不要用一级标题
- 正文 800 字以上，或 400 字加 30 行代码；技术类至少一段标明语言的代码或一张表格
- 图片写成 ![这张图说明什么](shot:图片名)，图片另存为 webp，放到 content/shots/
- 结尾有“## 检查”一节，用“- [ ] ”列出检查项
- 不写“首先/其次/最后/综上所述”，不用感叹号，不夸自己

${n.src ? `可以使用的资料：
${n.src}

` : ""}全部写完后做两件事：
1. 把每段代码实际运行一遍，贴出输出。你没有运行环境就明说，由我来跑。
2. 自己逐条对照上面的要求，列出不符合的地方并改掉。不确定的事实单独列出来，不要写进正文。
文件名：（用英文小写和连字符起一个文件名，例如 redis-basics）`;
    }
    function To(n) {
      let t = n.replace(/\r\n/g, `
`).trim().match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/), s = t?.[1] ?? "", i = t?.[2] ?? n, o = (f) => s.match(new RegExp(`^${f}:\\s*(.+)$`, "m"))?.[1].trim() ?? "", r = i.replace(/```[\s\S]*?```/g, ""), l = r.replace(/[\s#>*`|\-[\]()]/g, "").length, a = (r.match(/^## /gm) ?? []).length, h = s.match(/^\s*-\s*\{.*\}/gm) ?? [], d = (i.match(/^```/gm) ?? []).length, u = [...i.matchAll(/^```(\S*)/gm)].filter((f, y) => y % 2 === 0), c = o("summary").length, m = (i.match(/```[\s\S]*?```/g) ?? []).reduce((f, y) => f + y.split(`
`).length - 2, 0), p = [...new Set(r.match(/赋能|抓手|在当今时代|综上所述|随着.{2,12}的发展|本文将介绍|众所周知|不言而喻/g) ?? [])];
      return [{ n: "有开头信息块", ok: !!t, must: true, fix: "文件最前面要有用 --- 包起来的 title、column 等信息" }, { n: "标题 4 到 40 字", ok: o("title").length >= 4 && o("title").length <= 40, must: true, fix: `现在是 ${o("title").length} 个字` }, { n: "难度是入门、进阶或深入", ok: Ei.includes(o("level")), must: true, fix: "改 level 那一行" }, { n: "摘要 30 到 160 字", ok: c >= 30 && c <= 160, must: true, fix: `现在是 ${c} 个字` }, { n: "标签 2 到 4 个", ok: (() => {
        let f = o("tags").replace(/[[\]]/g, "").split(/[,，]/).filter((y) => y.trim()).length;
        return f >= 2 && f <= 4;
      })(), must: true, fix: "写成 tags: [甲, 乙]" }, { n: "每个来源都有链接和许可证", ok: h.length > 0 && h.every((f) => /u:\s*"?https?:/.test(f) && /\bl:\s*[^,}]+/.test(f)), must: true, fix: '写成 - {n: 名称, u: "https://...", l: 许可证, w: 用了哪部分}' }, { n: "至少 4 个小节", ok: a >= 4, must: true, fix: `现在有 ${a} 个` }, { n: "正文 800 字以上，或 400 字加 30 行代码", ok: l >= 800 || l >= 400 && m >= 30, must: true, fix: `现在约 ${l} 字，${m} 行代码` }, { n: "有代码或表格", ok: d >= 2 || /^\|.+\|\s*\n\|[\s:|-]+\|/m.test(i), must: false, fix: "技术类文章加一段能运行的代码，或一张对比表" }, { n: "代码块成对并标明语言", ok: d % 2 === 0 && u.every((f) => f[1]), must: true, fix: "写成 ```python，结尾单独一行 ```" }, { n: "没有一级标题", ok: !/^# /m.test(r), must: true, fix: "标题写在信息块里，正文从 ## 开始" }, { n: "有检查清单", ok: (i.match(/^- \[ \] /gm) ?? []).length >= 3, must: false, fix: "结尾加 3 到 6 条 - [ ] 检查项" }, { n: "有配图", ok: /!\[[^\]]+\]\((shot:\w+|https?:)/.test(i), must: false, fix: "加一张实际截图或结果图" }, { n: "写了代价或不适用的情况", ok: /(代价|缺点|不适合|不适用|局限|什么时候不|注意|陷阱|误解|风险)/.test(r), must: false, fix: "加一段说明什么时候不该用" }, { n: "没有套话", ok: p.length === 0, must: false, fix: "删掉：" + p.join("、") }];
    }
    function Lo(n) {
      let t = { id: "", n: "", d: "", stages: [] };
      for (let s of n.split(`
`).map((i) => i.trim())) if (/^# /.test(s)) {
        let [i, o = ""] = s.slice(2).split(/[|｜]/).map((r) => r.trim());
        t.n = i, t.d = o;
      } else /^## /.test(s) ? t.stages.push({ n: s.slice(3).trim(), l: [] }) : /^[-*]\s+/.test(s) && t.stages.length && t.stages[t.stages.length - 1].l.push(s.replace(/^[-*]\s+/, ""));
      return t.id = "my-" + [...t.n].reduce((s, i) => s * 31 + i.charCodeAt(0) >>> 0, 7).toString(36).slice(0, 5), t.n && t.stages.some((s) => s.l.length) ? t : null;
    }
    var Ai = (n, t) => `${n.id}-${String(t + 1).padStart(2, "0")}`;
    function Di(n) {
      let t = 0;
      return `# ${n.id} | ${n.n} | 共建 | ${n.d || n.n} | gear
` + n.stages.map((s, i) => `## ${i + 1} ${s.n.replace(/^\d+\s*/, "")}
` + s.l.map(() => "@" + Ai(n, t++)).join(`
`)).join(`
`);
    }
    function Io(n) {
      let t = (l) => l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), s = (l) => t(l).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/!\[([^\]]*)\]\(shot:\w+\)/g, "<em>［配图：$1］</em>").replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>').replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1"), i = [], o = n.replace(/\r\n/g, `
`).replace(/^---\n[\s\S]*?\n---\n/, "").split(`
`), r = 0;
      for (; r < o.length; ) {
        let l = o[r];
        if (/^```/.test(l)) {
          let a = [];
          for (r++; r < o.length && !/^```/.test(o[r]); ) a.push(o[r++]);
          r++, i.push(`<pre class="mdout">${t(a.join(`
`))}</pre>`);
          continue;
        }
        if (/^#{2,4} /.test(l)) {
          let a = l.match(/^#+/)[0].length;
          i.push(`<h${a}>${s(l.slice(a + 1))}</h${a}>`), r++;
          continue;
        }
        if (/^\|/.test(l) && /^\|[\s:|-]+\|?$/.test(o[r + 1] ?? "")) {
          let a = (u) => u.replace(/^\||\|$/g, "").split("|").map((c) => s(c.trim())), h = a(l);
          r += 2;
          let d = [];
          for (; /^\|/.test(o[r] ?? ""); ) d.push("<tr>" + a(o[r++]).map((u) => `<td>${u}</td>`).join("") + "</tr>");
          i.push(`<div class="tb"><table><thead><tr>${h.map((u) => `<th>${u}</th>`).join("")}</tr></thead><tbody>${d.join("")}</tbody></table></div>`);
          continue;
        }
        if (/^([-*]|\d+\.) /.test(l)) {
          let a = /^\d/.test(l), h = [];
          for (; /^([-*]|\d+\.) /.test(o[r] ?? ""); ) h.push(`<li>${s(o[r++].replace(/^([-*]|\d+\.) (\[ \] )?/, ""))}</li>`);
          i.push(a ? `<ol>${h.join("")}</ol>` : `<ul>${h.join("")}</ul>`);
          continue;
        }
        if (/^> /.test(l)) {
          i.push(`<blockquote><p>${s(l.slice(2))}</p></blockquote>`), r++;
          continue;
        }
        l.trim() && i.push(`<p>${s(l)}</p>`), r++;
      }
      return i.join("");
    }
    var N4 = `# Redis 入门 | 从安装到做一个排行榜
## 搭环境
- 安装 Redis，并确认能连上
## 基本用法
- 字符串和过期时间
- 哈希、列表、集合
## 项目
- 做一个实时排行榜`;
    function Pi({ id: n }) {
      let [t, s] = (0, Yt.useState)(["write", "check", "course"].includes(n ?? "") ? n : "write");
      return (0, Yt.useEffect)(() => {
        ["write", "check", "course"].includes(n ?? "") && s(n);
      }, [n]), e.createElement("div", { className: "narrow make" }, e.createElement("header", { className: "lrn-h" }, e.createElement("h1", null, "一起写这个知识库"), e.createElement("p", null, "可以用 AI 帮忙，但标准不降。复制要求给它，写完贴回来检查，通过了再交。")), e.createElement("div", { className: "card pad tabline" }, e.createElement("div", { className: "seg", role: "group", "aria-label": "步骤" }, [["write", "1 复制写稿要求"], ["check", "2 检查和预览"], ["course", "3 搭一门新课"]].map(([i, o]) => e.createElement("button", { key: i, "aria-pressed": t === i, onClick: () => s(i) }, o))), e.createElement("p", null, "只想分享一个小知识点，用", e.createElement(D, { to: "/contribute" }, "简短投稿"), "。")), t === "write" ? e.createElement(S4, null) : t === "check" ? e.createElement(E4, null) : e.createElement(z4, null));
    }
    function C4({ file: n }) {
      let t = [["先把上面的要求存成文件", `mkdir -p content/articles && nano ${n}`], ["Claude Code", `claude -p "$(cat ${n})" > draft.md`], ["Codex", `codex exec "$(cat ${n})" > draft.md`], ["检查格式", "python scripts/kb.py check draft.md"], ["检查通过后入库", "python scripts/kb.py add draft.md 文件名"], ["重建网站数据", "python scripts/build_content.py"]];
      return e.createElement("div", { className: "cli" }, e.createElement("h3", null, "喜欢用命令行"), e.createElement("p", { className: "hint" }, "在源码包的根目录运行。其他编程智能体同理，把文件内容交给它即可。第一稿之后，要自己读一遍、跑一遍代码。"), t.map(([s, i]) => e.createElement("div", { key: s }, e.createElement("span", null, s), e.createElement("code", null, i), e.createElement(oe, { className: "link", text: i }))));
    }
    function S4() {
      let [n, t] = Z("make", { topic: "", who: "", column: "eng", level: "入门", src: "" }), s = (o) => (r) => t((l) => ({ ...l, [o]: r.target.value })), i = Mi(n);
      return e.createElement(e.Fragment, null, e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "八条标准"), e.createElement("ol", { className: "rules" }, zi.map(([o, r]) => e.createElement("li", { key: o }, e.createElement("b", null, o), r)))), e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "填几项，得到给 AI 的要求"), e.createElement("div", { className: "pf" }, e.createElement("label", { className: "field" }, "主题", e.createElement("input", { value: n.topic, placeholder: "例如：用 Redis 做排行榜", onChange: s("topic") })), e.createElement("label", { className: "field" }, "写给谁", e.createElement("input", { value: n.who, placeholder: "例如：会写 Python，没用过 Redis 的人", onChange: s("who") })), e.createElement("label", { className: "field" }, "专栏", e.createElement("select", { value: n.column, onChange: s("column") }, j.columns.map((o) => e.createElement("option", { key: o.id, value: o.id }, o.name)))), e.createElement("label", { className: "field" }, "难度", e.createElement("select", { value: n.level, onChange: s("level") }, Ei.map((o) => e.createElement("option", { key: o }, o))))), e.createElement("label", { className: "field" }, "你确认过授权的资料（选填，一行一个）", e.createElement("textarea", { rows: 3, value: n.src, placeholder: "名称，链接，许可证", onChange: s("src") })), e.createElement("pre", { className: "mdout tall" }, i), e.createElement(oe, { className: "btn main", text: i }, "复制写稿要求"), e.createElement(C4, { file: "prompt.md" })));
    }
    function E4() {
      let [n, t] = Z("draft", ""), [s, i] = Z("drafts", []), [o, r] = (0, Yt.useState)(false), l = (0, Yt.useMemo)(() => To(n), [n]), a = l.filter((c) => !c.ok), h = a.filter((c) => c.must), d = n.match(/^title:\s*(.+)$/m)?.[1] ?? "没有标题", u = (0, Yt.useMemo)(() => o ? Io(n) : "", [o, n]);
      return e.createElement(e.Fragment, null, e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "把稿子贴进来"), e.createElement("textarea", { className: "dr", "aria-label": "稿件", rows: 14, spellCheck: false, value: n, placeholder: `---
title: ……
---
## 一、……`, onChange: (c) => t(c.target.value) }), n.trim() ? e.createElement(e.Fragment, null, e.createElement("p", { className: "say" + (h.length ? " bad" : "") }, h.length ? `还有 ${h.length} 项必须改。` : a.length ? `格式合格。建议再改 ${a.length} 处。` : "全部通过。交之前，找一个新手照着做一遍。"), e.createElement("ul", { className: "pck-l" }, l.map((c) => e.createElement("li", { key: c.n, className: c.ok ? "ok" : "no" }, e.createElement("b", null, c.ok ? "通过" : c.must ? "必须改" : "建议改", "　", c.n), !c.ok && e.createElement("span", null, c.fix)))), e.createElement("div", { className: "acts" }, e.createElement("button", { className: "btn", onClick: () => r(!o) }, o ? "收起预览" : "预览"), e.createElement("button", { className: "btn", disabled: h.length > 0, onClick: () => i((c) => [{ id: String(Date.now()), t: d, md: n, at: (/* @__PURE__ */ new Date()).toLocaleDateString("zh-CN") }, ...c].slice(0, 30)) }, "存到我的稿件"), h.length > 0 && e.createElement(oe, { className: "btn main", text: `这篇稿子没有通过检查，请逐条修改，只改有问题的地方，改完把全文给我：
${a.map((c, m) => `${m + 1}. ${c.n}：${c.fix}`).join(`
`)}

${n}` }, "复制给 AI 修改"), !h.length && e.createElement(oe, { className: "btn main", text: n }, "复制全文去提交"))) : e.createElement("p", { className: "hint" }, "程序只检查格式和有没有写到，不判断对错。事实、授权和代码要你自己核对。")), o && e.createElement("section", { className: "card post" }, e.createElement("h1", null, d), e.createElement("div", { className: "md", dangerouslySetInnerHTML: { __html: u } })), s.length > 0 && e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "我的稿件（只在这台设备）"), e.createElement("ul", { className: "req" }, s.map((c) => e.createElement("li", { key: c.id }, e.createElement("button", { onClick: () => {
        t(c.md), r(true), scrollTo(0, 0);
      } }, e.createElement("b", null, c.t), e.createElement("span", null, c.at)), e.createElement("button", { className: "link", onClick: () => i((m) => m.filter((p) => p.id !== c.id)) }, "删除"))))));
    }
    function z4() {
      let [n, t] = Z("outline", N4), [s] = Z("make", { topic: "", who: "", column: "eng", level: "入门", src: "" }), i = Lo(n), o = 0;
      return e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "先写大纲"), e.createElement("p", null, "“# 课名 | 一句话说明”，“## 阶段”，“- 一课”。第一个阶段请从搭环境开始。"), e.createElement("textarea", { className: "dr", "aria-label": "课程大纲", rows: 10, value: n, onChange: (r) => t(r.target.value) }), i ? e.createElement(e.Fragment, null, e.createElement("p", { className: "say" }, i.n, "：", i.stages.length, " 个阶段，", i.stages.reduce((r, l) => r + l.l.length, 0), " 课。"), e.createElement("ol", { className: "crs" }, i.stages.map((r, l) => e.createElement("li", { key: l }, e.createElement("b", null, r.n), e.createElement("ul", null, r.l.map((a) => {
        let h = Ai(i, o++);
        return e.createElement("li", { key: h }, e.createElement("span", null, a, e.createElement("small", null, h, ".md")), e.createElement(oe, { className: "link", text: Mi({ ...s, topic: `${a}（《${i.n}》第 ${o} 课，文件名用 ${h}）` }) }, "复制这一课的要求"));
      }))))), e.createElement("h3", null, "写完以后"), e.createElement("p", null, "把每一课存成对应的文件名，放进 content/articles，再把下面这段加到 content/learn/curriculum.txt 末尾，重建后就会出现在“课程”里，带进度和搜索。"), e.createElement("pre", { className: "mdout" }, Di(i)), e.createElement(oe, { className: "btn main", text: Di(i) }, "复制课程表")) : e.createElement("p", { className: "say bad" }, "还读不出一门课：需要一个 # 课名、至少一个 ## 阶段和一个 - 课。"));
    }
    g();
    var Ii = ie(le());
    g();
    var Pn = ie(le());
    var G0 = { days: {}, refs: {} }, Dt = (n = /* @__PURE__ */ new Date()) => n.toLocaleDateString("sv-SE"), Li = 5, Jt = (n) => Object.values(n ?? {}).reduce((t, s) => t + s, 0);
    function L4(n) {
      let [, t, s] = n.split("/");
      return t === "l" ? s.split(".")[0] : t === "learn" && s ? s : { sim: "仿真台", exam: "考试", job: "岗位", work: "工作", top: "论文", plan: "规划", code: "工程", career: "岗位", feed: "刷一刷", lab: "科研", x: "工程", a: "文章", hw: "硬件图册",lib:"书库",read:"书库",eyes:"眼界库",studio:"工作室",kit:"工作室" }[t] ?? "";
    }
    function jo(n) {
      let [, t] = Z("time", G0);
      (0, Pn.useEffect)(() => {
        let s = Date.now(), i = () => {
          s = Date.now();
        }, o = ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"];
        o.forEach((l) => addEventListener(l, i, { passive: true }));
        let r = setInterval(() => {
          let l = L4(n);
          !l || document.hidden || Date.now() - s > 12e4 || t((a) => {
            let h = Dt(), d = { ...a.days?.[h] ?? {} };
            d[l] = (d[l] ?? 0) + Li;
            let u = { ...a.refs ?? {} };
            return n.startsWith("/l/") && (u[n.slice(3)] = (u[n.slice(3)] ?? 0) + Li), { days: { ...a.days ?? {}, [h]: d }, refs: u };
          });
        }, Li * 1e3);
        return () => {
          clearInterval(r), o.forEach((l) => removeEventListener(l, i));
        };
      }, [n, t]);
    }
    var Zt = (n) => n < 60 ? "不到 1 分钟" : n < 3600 ? Math.floor(n / 60) + " 分钟" : `${Math.floor(n / 3600)} 小时${Math.floor(n / 60) % 60 ? ` ${Math.floor(n / 60) % 60} 分` : ""}`;
    function Fo() {
      let [n, t] = Z("pomo", { end: 0, k: "work", n: 0 }), [s, i] = (0, Pn.useState)(0);
      (0, Pn.useEffect)(() => {
        if (i(Date.now()), !n.end) return;
        let r = setInterval(() => i(Date.now()), 1e3);
        return () => clearInterval(r);
      }, [n.end]);
      let o = n.end ? Math.max(0, Math.round((n.end - s) / 1e3)) : 0;
      return { p: n, left: o, over: n.end > 0 && s > 0 && o === 0, start: (r, l) => {
        t((a) => ({ end: Date.now() + l * 6e4, k: r, n: a.n })), i(Date.now());
      }, stop: (r = false) => t((l) => ({ ...l, end: 0, n: l.n + (r && l.k === "work" ? 1 : 0) })) };
    }
    var Vo = ["sources7","cwork","cfree","cstep","cpass","want","planform","rd","mine","own","boards", "done", "time", "goal", "grad", "feed", "pass", "exam:log", "exam:wrong", "ask", "plan", "code", "ino", "unit", "ghp", "pomo", "week", "rebuild", "est", "solo", "peek", "drafts", "outline", "make"];
    function Bi() {
      let [n, t] = Z("time", G0), [s] = Ke(), [i] = An(), [o] = Z("week", {}), [r] = Z("goal", 60), [l, a] = (0, Ii.useState)(""), h = n.days ?? {}, d = /* @__PURE__ */ new Date(), u = (d.getDay() + 6) % 7, c = 20, m = Array.from({ length: c * 7 }, (P, H) => {
        let K = new Date(d);
        return K.setDate(d.getDate() - ((c - 1) * 7 + u) + H), { k: Dt(K), f: K > d };
      }), p = Object.values(h).reduce((P, H) => P + Jt(H), 0), f = m.slice(-7).reduce((P, H) => P + Jt(h[H.k]), 0), y = {};
      Object.values(h).forEach((P) => Object.entries(P).forEach(([H, K]) => {
        y[H] = (y[H] ?? 0) + K;
      }));
      let b = Object.entries(y).sort((P, H) => H[1] - P[1]).slice(0, 10), x = Math.max(1, ...b.map((P) => P[1])), v = (P) => j.course.tracks.find((H) => H.id === P)?.n ?? P, E = 0;
      for (let P = m.findIndex((H) => H.k === Dt()); P >= 0; P--) if (Jt(h[m[P].k]) >= 300) E++;
      else if (m[P].k !== Dt()) break;
      let $ = j.roles.find((P) => P.id === i.role), S = $ && V1($, s, i, o), A = Object.values(s).filter(Boolean).length, w = Object.entries(n.refs ?? {}).slice(-6).reverse().map(([P, H]) => ({ s: Xt(P), v: H, k: P })).filter((P) => P.s), _ = () => {
        let P = Object.fromEntries(Vo.map((H) => [H, localStorage.getItem("vckb:" + H)]).filter(([, H]) => H));
        return JSON.stringify({ v: 1, at: Dt(), data: P });
      }, G = (P) => {
        try {
          let H = JSON.parse(P);
          if (H.v !== 1 || typeof H.data != "object") throw 0;
          for (let K of Vo) typeof H.data[K] == "string" && (JSON.parse(H.data[K]), localStorage.setItem("vckb:" + K, H.data[K]));
          a("已恢复，正在刷新……"), setTimeout(() => location.reload(), 600);
        } catch {
          a("这段文字不是本站导出的记录，没有做任何改动");
        }
      }, [z, X] = (0, Ii.useState)("");
      return e.createElement("div", { className: "narrow me" }, e.createElement("header", { className: "lrn-h" }, e.createElement("h1", null, "学习记录"), e.createElement("p", null, "学习时间、进度、课内修改稿和项目笔记保存在当前浏览器，没有上传。")), e.createElement("section", { className: "card pad nums" }, e.createElement("p", null, e.createElement("b", null, Zt(Jt(h[Dt()]))), "今天，目标 ", r, " 分钟"), e.createElement("p", null, e.createElement("b", null, Zt(f)), "本周"), e.createElement("p", null, e.createElement("b", null, Zt(p)), "一共"), e.createElement("p", null, e.createElement("b", null, E, " 天"), "连续学习（每天 5 分钟以上）"), e.createElement("p", null, e.createElement("b", null, A), "学完的课和文章")), e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "最近 ", c, " 周"), e.createElement("div", { className: "heat", role: "img", "aria-label": `最近 ${c} 周的学习热力图` }, m.map((P) => {
        let H = Jt(h[P.k]) / 60;
        return e.createElement("i", { key: P.k, title: `${P.k}：${Math.round(H)} 分钟`, className: P.f ? "f" : "h" + (H < 1 ? 0 : H < r * 0.34 ? 1 : H < r * 0.67 ? 2 : H < r ? 3 : 4) });
      })), e.createElement("p", { className: "hint" }, "一列是一周，从周一到周日。颜色越深学得越久，最深表示达到了每日目标。")), b.length > 0 && e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "时间花在哪里"), e.createElement("ul", { className: "spent" }, b.map(([P, H]) => e.createElement("li", { key: P }, e.createElement("span", null, v(P)), e.createElement("i", { style: { width: H / x * 100 + "%" } }), e.createElement("b", null, Zt(H)))))), w.length > 0 && e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "最近学的课"), e.createElement("ul", { className: "req" }, w.map((P) => e.createElement("li", { key: P.k }, e.createElement(D, { to: "/l/" + P.k }, e.createElement("b", null, Re(P.s.id).title), e.createElement("span", null, P.s.t.n)), e.createElement("em", null, Zt(P.v)))))), e.createElement(Editorial.Backup, { clearTime: () => t(G0) }));
    }
    g();
    var Ge = ie(le());
    var I4 = { pick: {}, text: {}, got: {}, flag: {} }, ji = "ABCD", B4 = (n) => [Math.floor(n / 3600), Math.floor(n / 60) % 60, Math.floor(n) % 60].map((t) => String(t).padStart(2, "0")).join(":");
    function Fi() {
      let { exam: n } = ae(), [t, s] = (0, Ge.useState)(null), [i, o] = (0, Ge.useState)(false), [r, l] = Z("exam:run", null), [a, h] = Z("exam:log", []), [d, u] = Z("exam:wrong", {});
      (0, Ge.useEffect)(() => {
        n().then(s, () => o(true));
      }, [n]);
      let c = (0, Ge.useMemo)(() => t && r ? ai(t, r.id, r.seed) : null, [t, r?.id, r?.seed]);
      if (i) return e.createElement("div", { className: "narrow card pad" }, e.createElement("h1", null, "题库没有加载出来"), e.createElement("p", null, "请刷新页面再试。"));
      if (!t) return e.createElement("div", { className: "narrow card pad" }, e.createElement("p", null, "正在读取题库……"));
      let m = (f, y = Math.floor(Math.random() * 9e5) + 1e5) => {
        let b = ai(t, f, y);
        l({ id: f, seed: y, left: b.minutes * 60, at: Date.now(), ans: I4, done: false }), scrollTo(0, 0);
      };
      if (!r || !c) return e.createElement(j4, { start: m, log: a, wrong: d });
      if (r.done) return e.createElement(V4, { p: c, run: r, setRun: l, log: a, setLog: h, again: () => m(r.id) });
      let p = (f) => {
        l((y) => ({ ...y, left: f, at: null, done: true })), u((y) => {
          let b = { ...y };
          return c.choices.forEach((x, v) => {
            let E = `${x.s}|${x.k}`;
            r.ans.pick[v] !== x.a ? b[E] = (b[E] ?? 0) + 1 : b[E] && b[E]--;
          }), Object.fromEntries(Object.entries(b).filter(([, x]) => x > 0));
        }), scrollTo(0, 0);
      };
      return e.createElement(F4, { key: r.seed, p: c, run: r, setRun: l, submit: p });
    }
    function j4({ start: n, log: t, wrong: s }) {
      let [i, o] = (0, Ge.useState)(""), [r, l] = (0, Ge.useState)("408"), a = Object.entries(s).sort((h, d) => d[1] - h[1]).slice(0, 6);
      return e.createElement("div", { className: "narrow exam-home" }, e.createElement(Oe, { title: "模拟考试", lead: "限时试卷包含单项选择题和综合题。交卷后可查阅逐题解析和给分依据。" }), e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "408 全真模拟"), e.createElement("p", null, "题量、分值和时间与考研大纲相同：单选 40 道共 80 分，综合题 7 道共 70 分，限时 180 分钟。题目由本站编写，不是历年真题。"), e.createElement("button", { className: "btn main", onClick: () => n("408") }, "开始 408 模拟")), e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "单科卷"), e.createElement("ul", { className: "subj" }, Object.entries(Je).map(([h, d], u) => e.createElement("li", { key: h }, e.createElement("button", { onClick: () => n(h) }, e.createElement("b", null, d), e.createElement("span", null, u < 4 ? "15 道单选加综合题，60 分钟" : "8 道单选，15 分钟")))))), a.length > 0 && e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "你常错的章节"), e.createElement("ul", { className: "weak" }, a.map(([h, d]) => {
        let [u, c] = h.split("|");
        return e.createElement("li", { key: h }, e.createElement(D, { to: "/a/" + u }, Je[u], "：", c), e.createElement("span", null, "累计错 ", d, " 道"));
      }))), t.length > 0 && e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "考试记录"), e.createElement("div", { className: "tb" }, e.createElement("table", null, e.createElement("thead", null, e.createElement("tr", null, e.createElement("th", null, "时间"), e.createElement("th", null, "试卷"), e.createElement("th", null, "得分"), e.createElement("th", null, "用时"), e.createElement("th", null, "试卷编号"))), e.createElement("tbody", null, t.slice(0, 10).map((h, d) => e.createElement("tr", { key: d }, e.createElement("td", null, h.when), e.createElement("td", null, h.id === "408" ? "408 全真模拟" : Je[h.id]), e.createElement("td", null, h.got, " / ", h.full), e.createElement("td", null, h.mins, " 分钟"), e.createElement("td", null, e.createElement("button", { className: "link", onClick: () => n(h.id, h.seed) }, h.seed, "，重做")))))))), e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "和同学考同一份"), e.createElement("p", null, "试卷编号相同，题目就完全相同。"), e.createElement("div", { className: "ctl" }, e.createElement("select", { "aria-label": "试卷", value: r, onChange: (h) => l(h.target.value) }, e.createElement("option", { value: "408" }, "408 全真模拟"), Object.entries(Je).map(([h, d]) => e.createElement("option", { key: h, value: h }, d))), e.createElement("input", { "aria-label": "试卷编号", inputMode: "numeric", placeholder: "例如 520131", value: i, onChange: (h) => o(h.target.value.replace(/\D/g, "").slice(0, 6)) }), e.createElement("button", { className: "btn", disabled: !i, onClick: () => n(r, +i) }, "按编号开始"))));
    }
    function F4({ p: n, run: t, setRun: s, submit: i }) {
      let [, o] = (0, Ge.useState)(0), [r, l] = (0, Ge.useState)(false), a = Math.max(0, t.left - (t.at ? (Date.now() - t.at) / 1e3 : 0)), h = (0, Ge.useRef)(false), d = t.ans, u = !t.at;
      (0, Ge.useEffect)(() => {
        let b = setInterval(() => o((x) => x + 1), 1e3);
        return () => clearInterval(b);
      }, []), (0, Ge.useEffect)(() => {
        a <= 0 && !h.current && (h.current = true, i(0));
      });
      let c = (b) => s((x) => x && { ...x, ans: b(x.ans) }), m = Object.keys(d.pick).length, p = new Set(Object.entries(d.text).filter(([, b]) => b.trim()).map(([b]) => b.split("-")[0])).size, f = (b) => {
        let x = document.getElementById(b);
        x?.scrollIntoView(), x?.focus({ preventScroll: true });
      }, y = "";
      return e.createElement("div", { className: "cols exam" }, e.createElement("div", { className: "card post" }, e.createElement("h1", null, n.name), e.createElement("p", { className: "hint" }, "试卷编号 ", n.seed, "，满分 ", ci(n), " 分，限时 ", n.minutes, " 分钟。答案自动保存，刷新或关闭页面后可以继续。"), u ? e.createElement("div", { className: "paused" }, e.createElement("p", null, "考试已暂停，题目先收起来了。"), e.createElement("button", { className: "btn main", onClick: () => s((b) => b && { ...b, at: Date.now() }) }, "继续考试")) : e.createElement(e.Fragment, null, e.createElement("h2", null, "一、单项选择题（每题 2 分）"), e.createElement("ol", { className: "qs" }, n.choices.map((b, x) => {
        let v = b.s !== y && n.id === "408" ? e.createElement("h3", null, Je[y = b.s]) : null;
        return e.createElement("li", { key: x, id: "q" + x, tabIndex: -1 }, v, e.createElement("fieldset", null, e.createElement("legend", null, x + 1, ". ", b.q), b.o.map((E, $) => e.createElement("label", { key: $, className: d.pick[x] === $ ? "on" : "" }, e.createElement("input", { type: "radio", name: "q" + x, checked: d.pick[x] === $, onChange: () => c((S) => ({ ...S, pick: { ...S.pick, [x]: $ } })) }), e.createElement("span", null, ji[$], ". ", E)))), e.createElement("label", { className: "inl" }, e.createElement("input", { type: "checkbox", checked: !!d.flag[x], onChange: (E) => c(($) => ({ ...$, flag: { ...$.flag, [x]: E.target.checked } })) }), "标记，稍后再看"));
      })), n.bigs.length > 0 && e.createElement(e.Fragment, null, e.createElement("h2", null, "二、综合应用题"), e.createElement("p", { className: "hint" }, "像考场上一样写出步骤。也可以写在纸上，交卷后对照给分点自己打分。"), e.createElement("ol", { className: "qs" }, n.bigs.map((b, x) => e.createElement("li", { key: x, id: "b" + x, tabIndex: -1 }, e.createElement("p", { className: "stem" }, e.createElement("b", null, n.choices.length + x + 1, ". （", L1(b), " 分，", Je[b.s], "）"), b.q.trim()), b.parts.map((v, E) => e.createElement("label", { key: E, className: "field" }, "（", E + 1, "）", v.q, "（", v.p, " 分）", e.createElement("textarea", { rows: v.p > 6 ? 9 : 4, value: d.text[`${x}-${E}`] ?? "", onChange: ($) => {
        let S = $.target.value;
        c((A) => ({ ...A, text: { ...A.text, [`${x}-${E}`]: S } }));
      } }))))))), e.createElement("div", { className: "end" }, e.createElement("button", { className: "btn main", onClick: () => {
        l(true), f("sheet");
      } }, "交卷")))), e.createElement("aside", { className: "side sheet", id: "sheet", tabIndex: -1 }, e.createElement("div", { className: "card stick pad" }, e.createElement("p", { className: "clock" + (a < 600 ? " low" : ""), role: "timer", "aria-label": "剩余时间" }, B4(a)), !u && e.createElement("button", { className: "btn", onClick: () => s((b) => b && { ...b, left: a, at: null }) }, "暂停"), e.createElement("h2", null, "答题卡"), e.createElement("div", { className: "cells" }, n.choices.map((b, x) => e.createElement("button", { key: x, className: (d.pick[x] !== void 0 ? "fill" : "") + (d.flag[x] ? " flag" : ""), "aria-label": `第 ${x + 1} 题，${d.pick[x] !== void 0 ? "已答" : "未答"}${d.flag[x] ? "，已标记" : ""}`, onClick: () => f("q" + x) }, x + 1))), n.bigs.length > 0 && e.createElement("div", { className: "cells big" }, n.bigs.map((b, x) => e.createElement("button", { key: x, className: Object.keys(d.text).some((v) => v.startsWith(x + "-") && d.text[v].trim()) ? "fill" : "", "aria-label": `综合题第 ${n.choices.length + x + 1} 题`, onClick: () => f("b" + x) }, n.choices.length + x + 1))), e.createElement("p", { className: "hint" }, "单选已答 ", m, " / ", n.choices.length, n.bigs.length > 0 && `，综合题已写 ${p} / ${n.bigs.length}`), r ? e.createElement("div", { className: "confirm" }, e.createElement("p", null, m < n.choices.length ? `还有 ${n.choices.length - m} 道单选没答。` : "单选都答完了。", "交卷后不能再改。"), e.createElement("button", { className: "btn main", onClick: () => i(a) }, "确定交卷"), e.createElement("button", { className: "btn", onClick: () => l(false) }, "再检查一下")) : e.createElement("button", { className: "btn main", onClick: () => l(true) }, "交卷"), e.createElement("button", { className: "link", onClick: () => s(() => null) }, "放弃这份试卷"))));
    }
    function V4({ p: n, run: t, setRun: s, log: i, setLog: o, again: r }) {
      let l = t.ans, a = (0, Ge.useMemo)(() => zo(n, l), [n, l]), [h, d] = (0, Ge.useState)(true), u = Math.max(1, Math.round((n.minutes * 60 - t.left) / 60)), c = n.bigs.every((x, v) => x.parts.every((E, $) => l.got[`${v}-${$}`] !== void 0)), m = i[0]?.seed === n.seed && i[0]?.got === a.total, p = (x, v) => s((E) => E && { ...E, ans: { ...E.ans, got: { ...E.ans.got, [x]: v } } }), f = () => {
        let x = /* @__PURE__ */ new Date(), v = `${x.getMonth() + 1}月${x.getDate()}日 ${String(x.getHours()).padStart(2, "0")}:${String(x.getMinutes()).padStart(2, "0")}`;
        o((E) => [{ id: n.id, seed: n.seed, when: v, got: a.total, full: a.full, mins: u }, ...E].slice(0, 30));
      }, y = a.right.filter((x) => !x).length, b = () => ["我刚做完一份模拟卷，请按给分点批改我的综合题。", "要求：先逐问给分并说明扣分原因；只指出第一处错误，不要直接给完整答案；最后总结我最该补的一个知识点。", ...n.bigs.map((x, v) => [`
【第 ${n.choices.length + v + 1} 题】${x.q.trim()}`, ...x.parts.map((E, $) => `（${$ + 1}）${E.q}（${E.p} 分）
我的作答：${l.text[`${v}-${$}`]?.trim() || "（空）"}
参考答案：${E.a}`)].join(`
`))].join(`
`);
      return e.createElement("div", { className: "narrow exam-rep" }, e.createElement("header", { className: "card phead" }, e.createElement("h1", null, n.name, "：成绩"), e.createElement("p", { className: "score" }, e.createElement("b", null, a.total), " / ", a.full, " 分"), e.createElement("p", null, "单选 ", a.choice, " / ", n.choices.length * 2, n.bigs.length > 0 && `，综合题 ${a.big} / ${a.full - n.choices.length * 2}${c ? "" : "（还没有打完分）"}`, "。用时 ", u, " 分钟，试卷编号 ", n.seed, "。"), e.createElement("div", { className: "acts" }, e.createElement("button", { className: "btn main", disabled: m, onClick: f }, m ? "已记入考试记录" : "记入考试记录"), e.createElement("button", { className: "btn", onClick: r }, "换一份再考"), e.createElement("button", { className: "btn", onClick: () => s(null) }, "回到考试首页"))), e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "先补哪里"), e.createElement("p", { className: "hint" }, "按得分率从低到高排列。"), e.createElement("ul", { className: "topics" }, a.topics.slice(0, 12).map((x) => e.createElement("li", { key: x.s + x.k }, e.createElement(D, { to: "/a/" + x.s }, Je[x.s], "：", x.k), e.createElement("meter", { min: 0, max: x.full, low: x.full * 0.6, high: x.full * 0.85, optimum: x.full, value: x.got }, x.got, "/", x.full), e.createElement("span", null, x.got, " / ", x.full))))), n.bigs.length > 0 && e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "综合题：对照给分点打分"), e.createElement("p", { className: "hint" }, "步骤对、结果错，可以给一半。对自己严一点，考试时老师不会猜你的意思。"), e.createElement(oe, { className: "btn", text: b }, "复制给 AI 批改"), e.createElement("ol", { className: "qs" }, n.bigs.map((x, v) => e.createElement("li", { key: v }, e.createElement("p", { className: "stem" }, e.createElement("b", null, n.choices.length + v + 1, ". "), x.q.trim()), x.parts.map((E, $) => {
        let S = `${v}-${$}`;
        return e.createElement("div", { key: $, className: "ref" }, e.createElement("p", null, e.createElement("b", null, "（", $ + 1, "）", E.q)), e.createElement("p", { className: "mine" }, e.createElement("span", null, "你的作答"), l.text[S]?.trim() || "没有作答"), e.createElement("div", { className: "key" }, e.createElement("span", null, "参考答案"), e.createElement("pre", null, E.a)), e.createElement(G4, { p: E.p, v: l.got[S], set: (A) => p(S, A) }));
      }))))), e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "单选讲解"), e.createElement("div", { className: "seg", role: "group", "aria-label": "显示范围" }, e.createElement("button", { "aria-pressed": h, onClick: () => d(true) }, "只看错题（", y, "）"), e.createElement("button", { "aria-pressed": !h, onClick: () => d(false) }, "全部")), h && !y && e.createElement("p", null, "单选全对。"), e.createElement("ol", { className: "qs" }, n.choices.map((x, v) => h && a.right[v] ? null : e.createElement("li", { key: v }, e.createElement("fieldset", { disabled: true }, e.createElement("legend", null, v + 1, ". ", x.q), x.o.map((E, $) => e.createElement("label", { key: $, className: $ === x.a ? "yes" : l.pick[v] === $ ? "no" : "" }, e.createElement("input", { type: "radio", readOnly: true, checked: l.pick[v] === $ }), e.createElement("span", null, ji[$], ". ", E)))), e.createElement("p", { className: "why" }, e.createElement("b", null, l.pick[v] === void 0 ? "没有作答，" : a.right[v] ? "答对了。" : "", a.right[v] ? "" : `正确答案是 ${ji[x.a]}。`), x.w, e.createElement(D, { to: "/a/" + x.s, className: "lk" }, ze.get(x.s).title.split("：")[0])))))));
    }
    function G4({ p: n, v: t, set: s }) {
      return e.createElement("div", { className: "ctl give" }, e.createElement("span", null, "给自己"), e.createElement("div", { className: "seg", role: "group", "aria-label": "得分" }, [.../* @__PURE__ */ new Set([0, Math.round(n / 2), n])].map((i) => e.createElement("button", { key: i, "aria-pressed": t === i, onClick: () => s(i) }, i, " 分"))), n > 3 && e.createElement("input", { type: "number", "aria-label": "其他分数", min: 0, max: n, value: t ?? "", placeholder: "其他", onChange: (i) => s(Math.max(0, Math.min(n, Math.round(+i.target.value)))) }));
    }
    g();
    var _n = ie(le());
    function H4(n, t) {
      return [`mkdir -p ${n} && cd ${n}`, ...t.map((s) => `${s.path.includes("/") ? `mkdir -p '${s.path.slice(0, s.path.lastIndexOf("/"))}' && ` : ""}cat > '${s.path}' <<'__EOF__'
${Mt(s.html)}
__EOF__`)].join(`
`) + `
`;
    }
    function On({ id: n, body: t }) {
      let s = ze.get(n), i = t.files, [o, r] = (0, _n.useState)("read"), [l, a] = (0, _n.useState)(0), h = i[l], d = (0, _n.useMemo)(() => {
        let c = /* @__PURE__ */ new Map();
        return i.forEach((m, p) => {
          let f = m.path.lastIndexOf("/"), y = f < 0 ? "" : m.path.slice(0, f);
          c.set(y, [...c.get(y) ?? [], { i: p, name: m.path.slice(f + 1) }]);
        }), [...c].sort((m, p) => m[0].localeCompare(p[0]));
      }, [i]), u = (c) => {
        let m = i.findIndex((p) => p.path === c);
        m >= 0 && (a(m), r("code"), scrollTo(0, 0));
      };
      return e.createElement("div", { className: "narrow wide" }, e.createElement("header", { className: "card phead" }, e.createElement("p", { className: "crumb" }, e.createElement(D, { to: "/x" }, "范例工程"), " / ", e.createElement(D, { to: "/c/" + s.column }, ut.get(s.column).name)), e.createElement("h1", null, s.title), e.createElement("div", { className: "info" }, e.createElement("span", null, i.length, " 个文件，", s.lines, " 行"), e.createElement("span", null, "难度：", s.level), e.createElement("span", null, s.tags.join("、"))), e.createElement("div", { className: "seg", role: "group", "aria-label": "切换内容" }, e.createElement("button", { "aria-pressed": o === "read", onClick: () => r("read") }, "架构讲解"), e.createElement("button", { "aria-pressed": o === "code", onClick: () => r("code") }, "全部代码"))), o === "read" ? e.createElement("div", { className: "exread" + (t.steps ? "" : " one") }, e.createElement("article", { className: "card post" }, t.steps && e.createElement($1, { steps: t.steps }), t.diagram && e.createElement(x1, { d: t.diagram, name: s.title, onOpen: u }), t.how && e.createElement(no, { how: t.how, onOpen: u }), e.createElement(T0, { html: t.html }), e.createElement("div", { className: "end" }, e.createElement("button", { className: "btn main", onClick: () => {
        r("code"), scrollTo(0, 0);
      } }, "开始读代码"))), t.steps && e.createElement("aside", { className: "side right" }, e.createElement("div", { className: "card stick" }, e.createElement(k1, { steps: t.steps, now: "", toc: t.toc })))) : e.createElement("div", { className: "ide card" }, e.createElement("nav", { className: "tree", "aria-label": "文件" }, e.createElement("p", { className: "hint" }, "数字是建议的阅读顺序"), d.map(([c, m]) => e.createElement("div", { key: c }, c && e.createElement("p", null, c, "/"), e.createElement("ul", null, m.map((p) => e.createElement("li", { key: p.i, className: c ? "in" : "" }, e.createElement("button", { "aria-current": p.i === l ? "true" : void 0, onClick: () => a(p.i) }, e.createElement("i", null, p.i + 1), p.name)))))), e.createElement(oe, { className: "btn", text: () => H4(n, i) }, "复制整个工程"), e.createElement("p", { className: "hint" }, "粘贴到 macOS、Linux 或 WSL 的终端，会自动建好所有文件。")), e.createElement("section", { className: "view", "aria-label": h.path }, e.createElement("label", { className: "pick" }, "文件", e.createElement("select", { value: l, onChange: (c) => a(+c.target.value) }, i.map((c, m) => e.createElement("option", { key: c.path, value: m }, m + 1, ". ", c.path)))), e.createElement("div", { className: "view-top" }, e.createElement("p", null, e.createElement("b", null, h.path), e.createElement("span", null, h.note)), e.createElement(oe, { key: h.path, className: "btn", text: () => Mt(h.html) })), e.createElement("div", { className: "code" }, e.createElement("pre", { tabIndex: 0, dangerouslySetInnerHTML: { __html: h.html } })), e.createElement("div", { className: "pager" }, e.createElement("button", { disabled: !l, onClick: () => a(l - 1) }, "上一个文件"), e.createElement("button", { disabled: l === i.length - 1, onClick: () => a(l + 1) }, "下一个文件")))));
    }
    function Go() {
      let n = j.articles.filter((t) => t.kind === "example");
      return e.createElement("div", { className: "narrow" }, e.createElement(Oe, { title: "范例工程", lead: `${n.length} 个可以运行的多文件项目，共 ${n.reduce((t, s) => t + (s.lines ?? 0), 0).toLocaleString("en-US")} 行带注释的代码。先看架构讲解，再按顺序读代码。` }), e.createElement("section", { className: "card" }, e.createElement("ul", { className: "list" }, n.map((t) => e.createElement(P1, { key: t.id, a: t })))));
    }
    g();
    var Tn = ie(le());
    var Ho = [...new Set(j.minds.map((n) => n.group))];
    function Vi({ id: n }) {
      let t = j.minds.find((i) => i.id === n) ?? j.minds[0], { go: s } = Se();
      return e.createElement("div", { className: "full" }, e.createElement("header", { className: "card phead" }, e.createElement("h1", null, "思维导图"), e.createElement("p", null, "每张图讲一个技术栈：里面有哪些知识点，以及写一个工程时按什么顺序想。要给具体工程选技术方案，用", e.createElement(D, { to: "/atlas" }, "工程选型图"), "；想看模块之间怎么连接，看", e.createElement(D, { to: "/x" }, "范例工程"), "里的架构图。从中间往外读：蓝色是大类，白框是具体知识点，标着数字的一支是动手时的先后顺序。")), e.createElement("div", { className: "desk" }, e.createElement("div", { className: "desk-list" }, e.createElement("label", { className: "desk-pick" }, "选择技术栈", e.createElement("select", { value: t.id, onChange: (i) => s("/mind/" + i.target.value) }, Ho.map((i) => e.createElement("optgroup", { key: i, label: i }, j.minds.filter((o) => o.group === i).map((o) => e.createElement("option", { key: o.id, value: o.id }, o.title)))))), e.createElement("div", { className: "desk-nav" }, Ho.map((i) => e.createElement("div", { key: i }, e.createElement("h2", null, i), e.createElement("ul", null, j.minds.filter((o) => o.group === i).map((o) => e.createElement("li", { key: o.id }, e.createElement("button", { "aria-current": o.id === t.id ? "page" : void 0, onClick: () => s("/mind/" + o.id) }, o.title)))))))), e.createElement(q4, { key: t.id, m: t })));
    }
    function q4({ m: n }) {
      let [t, s] = (0, Tn.useState)("r"), [i, o] = (0, Tn.useState)(""), [r, l] = (0, Tn.useState)({}), [a, h] = (0, Tn.useState)("map"), d = p0(n.root, t) ?? n.root, u = (c) => {
        s(c), o(p0(n.root, c)?.t ?? "");
      };
      return e.createElement(e.Fragment, null, e.createElement("section", { className: "desk-main", "aria-label": n.title }, e.createElement("div", { className: "desk-bar" }, e.createElement("p", null, e.createElement("b", null, n.title), e.createElement("span", null, n.one)), e.createElement("div", { className: "seg", role: "group", "aria-label": "显示方式" }, e.createElement("button", { "aria-pressed": a === "map", onClick: () => h("map") }, "导图"), e.createElement("button", { "aria-pressed": a === "list", onClick: () => h("list") }, "大纲"))), a === "map" ? e.createElement(ei, { root: n.root, sel: t, setSel: u, fold: r, setFold: l }) : e.createElement("div", { className: "outline" }, e.createElement(D1, { n: n.root, sel: t, setSel: u }))), e.createElement("aside", { className: "desk-side", "aria-label": "节点说明" }, e.createElement("p", { className: "mind-n" }, e.createElement("b", null, d.text)), d.note && e.createElement("p", { className: "mind-d" }, d.note, "。"), d.children.length > 0 && e.createElement("ul", { className: "mind-c" }, d.children.map((c) => e.createElement("li", { key: c.id }, e.createElement("button", { onClick: () => u(c.id) }, e.createElement("b", null, c.text), c.note && e.createElement("span", null, c.note))))), i && e.createElement(Gt, { id: i, onTerm: o }), !i && !d.note && !d.children.length && e.createElement("p", { className: "hint" }, "这一项在下面的教程里有详细讲解。"), e.createElement("h2", { className: "mind-h" }, "学这个技术栈看这些"), e.createElement("ul", { className: "term-a" }, n.links.map((c) => e.createElement("li", { key: c }, e.createElement(D, { to: Ve(ze.get(c)) }, ze.get(c).title))))));
    }
    g();
    var G1 = ie(le());
    g();
    function qo(n) {
      let t = (s) => s.test(n);
      return [{ n: "目标", ok: n.trim().length > 7 && t(/(帮我|请|实现|写|做|分析|修|整理|生成|检查|审查|翻译|设计|解释|列出|比较|改)/), why: "模型不知道要交付什么，就会给一篇泛泛的介绍", add: "目标：交付______，用来______" }, { n: "背景", ok: t(/(背景|现在|目前|因为|正在|用户是|我是|面向|给.{1,12}(看|用|讲)|场景|读者)/), why: "缺少读者和场景，只能按最普通的情况写", add: "背景：给______用，目前______" }, { n: "范围和不做", ok: t(/(不要|不能|不用|只(要|改|处理|报|写|看)|仅|除了|无需|禁止|不许|范围)/), why: "没写不做什么，它会顺手多做，改动就难审查", add: "只改______，不要动______" }, { n: "验收标准", ok: t(/(\d+\s*(字|条|个|段|行|秒|步|%|项|次|句|分钟)|通过|测试|标准|必须|满足|等于|不超过|至少)/), why: "“写好一点”没法判断做到没有", add: "做到这些算完成：1.______ 2.______（写成能检查的）" }, { n: "输出格式", ok: t(/(格式|表格|JSON|json|列表|markdown|Markdown|分点|按.{1,8}(排|输出)|每(条|段|行)|先.{1,20}再)/), why: "没有形状，每次结果长得都不一样", add: "输出格式：先______，再______" }, { n: "例子", ok: t(/(例如|比如|示例|例子|像这样|→|=>|输入[:：]|样例)/), why: "一个好例子胜过三句形容", add: "例子：输入______ → 输出______；边界情况：______" }, { n: "不确定时怎么办", ok: t(/(不确定|不知道|没有.{0,6}(就|则|时)|缺少|先问|问我|找不到|停下|拿不准|说明原因)/), why: "不说明，它会自己编一个补上", add: "信息不够时先问我，最多三个问题；资料里没有的，写“没有找到”" }, { n: "怎样证明做对了", ok: t(/(运行|测试|依据|来源|引用|证据|核对|验证|命令|出处|自查|检查)/), why: "只听它说“完成了”不可靠", add: "完成后给出验证方法：运行______，应看到______" }];
    }
    var Uo = (n) => [...new Set(n.match(/世界顶级|资深专家|完美|高质量|尽可能好|认真|仔细|好一点|专业一点|高级感|大气|优化一下|随便|你懂的|等等/g) ?? [])];
    var Wo = [{ k: "goal", n: "要做什么", ph: "一个记录猫咪体重的网页", miss: "还没说要做什么", need: true }, { k: "who", n: "给谁用，在什么场景", ph: "我和家人，用手机在宠物医院门口记", miss: "没写给谁用", need: true }, { k: "must", n: "必须能做到", ph: "一行写一条", miss: "没写必须有的功能", need: true, area: true }, { k: "done", n: "验收标准", ph: `刷新后数据还在
体重输入负数会被拦下`, miss: "没有验收标准，做完说不清对不对", need: true, area: true }, { k: "not", n: "明确不做", ph: `不做登录
不做多人共享`, miss: "没写不做什么，AI 容易多做", need: true, area: true }, { k: "stack", n: "技术与环境（选填）", ph: "不懂可以留空", miss: "", need: false }], U4 = (n) => (n ?? "").split(`
`).map((t) => t.trim()).filter(Boolean);
    function W4(n) {
      let t = [`我要做：${n.goal?.trim() || "______"}`, `使用者和场景：${n.who?.trim() || "______"}`], s = (i, o) => {
        let r = U4(o);
        t.push("", i, ...r.length ? r.map((l, a) => `${a + 1}. ${l}`) : ["1. ______"]);
      };
      return s("必须能做到", n.must), s("验收标准，每条都要能当场验证", n.done), s("明确不做", n.not), t.push("", n.stack?.trim() ? `技术与环境：${n.stack.trim()}` : "技术方案：请给出两种真正不同的方案，比较难度、维护和费用，等我选定。"), t.push("", "工作方式", "1. 先复述你的理解，列出不确定的地方和打算采用的假设，等我确认。", "2. 每次只做一个能单独验证的小步，做完给出运行结果作为证据。", "3. 不许为了通过检查而修改检查本身。", "4. 遇到需要我决定的事就停下来问。"), t.join(`
`);
    }
    function Gi() {
      let [n, t] = Z("prompt", {}), s = ae(), i = Wo.filter((a) => a.need && !n[a.k]?.trim()), o = W4(n), r = Object.values(n).some((a) => a?.trim()), l = ["好看", "高级", "简单", "快一点", "智能", "大气"].filter((a) => Object.values(n).join("").includes(a));
      return e.createElement("div", { className: "narrow" }, e.createElement(Oe, { title: "需求说明生成器", lead: "左边填，右边自动生成可以直接发给 AI 的任务说明。内容只保存在这台设备上。" }), e.createElement(K4, null), e.createElement("div", { className: "maker" }, e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "填写"), Wo.map((a) => e.createElement("label", { className: "field", key: a.k }, a.n, "area" in a ? e.createElement("textarea", { rows: 3, value: n[a.k] ?? "", placeholder: a.ph, onChange: (h) => t((d) => ({ ...d, [a.k]: h.target.value })) }) : e.createElement("input", { value: n[a.k] ?? "", placeholder: a.ph, onChange: (h) => t((d) => ({ ...d, [a.k]: h.target.value })) })))), e.createElement("section", { className: "card pad" }, e.createElement("h2", null, "生成结果"), e.createElement("pre", { className: "out", tabIndex: 0 }, o), e.createElement("div", { className: "acts" }, e.createElement(oe, { className: "btn main", text: o })), r && e.createElement("ul", { className: "lint", "aria-live": "polite" }, i.map((a) => e.createElement("li", { key: a.k }, a.miss)), l.map((a) => e.createElement("li", { key: a }, "“", a, "”没法验收，换成能看见或能测量的说法")), !i.length && !l.length && e.createElement("li", { className: "fine" }, "可以发出去了")), s.full && e.createElement(X4, { text: o, ready: !i.length }), e.createElement("p", { className: "hint" }, "写法说明见", e.createElement(D, { to: "/a/write-spec" }, "《需求说明怎么写》"), "，其他场景见", e.createElement(D, { to: "/a/prompt-recipes" }, "《常用提示词十条》"), "。"))));
    }
    function X4({ text: n, ready: t }) {
      let s = ae(), [i, o] = (0, G1.useState)(""), [r, l] = (0, G1.useState)(""), [a, h] = (0, G1.useState)(null);
      return e.createElement("div", { className: "compose" }, e.createElement("button", { className: "btn", disabled: !t || i === "run", onClick: async () => {
        o("run"), l("");
        try {
          h(await s.compose(n)), o("");
        } catch (d) {
          o("err"), l(d.message);
        }
      } }, i === "run" ? "正在起草、审查、修订……" : "让模型出方案"), i === "err" && e.createElement("p", { className: "err", role: "alert" }, r), a && e.createElement("div", null, e.createElement("h3", null, "修订后的方案"), e.createElement("pre", { className: "out" }, a.final), e.createElement("details", null, e.createElement("summary", null, "初稿"), e.createElement("pre", { className: "out" }, a.draft)), e.createElement("details", null, e.createElement("summary", null, "审查意见"), e.createElement("pre", { className: "out" }, a.review))));
    }
    function K4() {
      let [n, t] = Z("pcheck", ""), s = qo(n), i = s.filter((r) => !r.ok), o = Uo(n);
      return e.createElement("section", { className: "card pad pck" }, e.createElement("h2", null, "提示词体检"), e.createElement("p", null, "把你平时写的提示词贴进来，看缺了哪几样。方法见", e.createElement(D, { to: "/a/prompt-patterns", className: "lk" }, "二十种提示词写法"), "。"), e.createElement("textarea", { "aria-label": "你的提示词", rows: 5, value: n, placeholder: "例如：帮我写一个登录页面，好看一点", onChange: (r) => t(r.target.value) }), n.trim() ? e.createElement(e.Fragment, null, e.createElement("p", { className: "say" + (i.length > 3 ? " bad" : "") }, "写到了 ", s.length - i.length, " / ", s.length, " 项。", i.length === 0 ? "该有的都有了。接下来拿 20 个真实例子试，比继续改措辞有用。" : i.length > 3 ? "太简单了，模型只能猜。先补下面前两项。" : "不错，再补一两处。", o.length > 0 && `“${o.join("、")}”基本不起作用，可以删掉。`), e.createElement("ul", { className: "pck-l" }, s.map((r) => e.createElement("li", { key: r.n, className: r.ok ? "ok" : "no" }, e.createElement("b", null, r.ok ? "有" : "缺", "　", r.n), !r.ok && e.createElement("span", null, r.why, "。")))), i.length > 0 && e.createElement(oe, { className: "btn main", text: n.trim() + `

` + i.map((r) => r.add).join(`
`) }, "复制补全后的骨架"), e.createElement("p", { className: "hint" }, "只检查有没有写到，不判断写得好不好。简单的小事不需要八项全有。")) : e.createElement("p", { className: "hint" }, "贴入后立刻出结果，内容只留在你的浏览器里。"));
    }
    g();
    var Ln = ie(le());
    var Y4 = (n) => n >= 1e4 ? (n / 1e4).toFixed(1).replace(/\.0$/, "") + " 万" : n.toLocaleString("en-US"), J4 = j.resources.reduce((n, t) => n + t.items.length, 0);
    function Hi() {
      let [n, t] = (0, Ln.useState)(""), [s, i] = (0, Ln.useState)(""), o = (0, Ln.useMemo)(() => j.resources.filter((r) => !n || r.id === n).map((r) => ({ ...r, items: r.items.filter((l) => (l.name + l.d + (l.repo ?? "")).toLowerCase().includes(s.trim().toLowerCase())) })).filter((r) => r.items.length), [n, s]);
      return e.createElement("div", { className: "narrow" }, e.createElement(Oe, { title: "开源资源", lead: `${J4} 个工具、素材库和科研平台。星标和许可证取自 ${j.synced} 的 GitHub 数据，使用前请再看一眼原页面。` }), e.createElement("div", { className: "card pad" }, e.createElement("div", { className: "filter" }, e.createElement("div", { className: "chips", role: "group", "aria-label": "分类" }, e.createElement("button", { "aria-pressed": !n, onClick: () => t("") }, "全部"), j.resources.map((r) => e.createElement("button", { key: r.id, "aria-pressed": n === r.id, onClick: () => t(r.id) }, r.name))), e.createElement("input", { value: s, onChange: (r) => i(r.target.value), placeholder: "按名称或用途筛选", "aria-label": "筛选资源" })), !o.length && e.createElement("p", { className: "hint" }, "没有符合条件的资源，换个词试试。"), o.map((r) => e.createElement("section", { key: r.id, className: "res" }, e.createElement("h2", null, r.name), e.createElement("div", { className: "tb" }, e.createElement("table", null, e.createElement("thead", null, e.createElement("tr", null, e.createElement("th", null, "名称"), e.createElement("th", null, "用途"), e.createElement("th", null, "许可证"), e.createElement("th", null, "星标"))), e.createElement("tbody", null, r.items.map((l) => e.createElement("tr", { key: l.url }, e.createElement("td", null, e.createElement("a", { href: l.url, target: "_blank", rel: "noreferrer" }, l.name)), e.createElement("td", null, l.d), e.createElement("td", null, l.lic), e.createElement("td", null, l.stars ? Y4(l.stars) : "")))))))), e.createElement("p", { className: "hint" }, "标着“逐件不同”的素材库，每次下载都要看那一件的授权。")));
    }
    g();
    var Xe = ie(le());
    g();
    var u0 = ie(le());
    var Xo = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
    function Ko() {
      let { path: n } = Se();
      jo(n);
      let [t] = Z("time", G0), [s, i] = Z("goal", 60), [o, r] = (0, u0.useState)(false), l = (0, u0.useRef)(null), { p: a, left: h, over: d, start: u, stop: c } = Fo(), m = Jt(t.days?.[Dt()]);
      return (0, u0.useEffect)(() => r(false), [n]), (0, u0.useEffect)(() => {
        if (!o) return;
        let p = (y) => {
          l.current?.contains(y.target) || r(false);
        }, f = (y) => {
          y.key === "Escape" && r(false);
        };
        return addEventListener("pointerdown", p), addEventListener("keydown", f), () => {
          removeEventListener("pointerdown", p), removeEventListener("keydown", f);
        };
      }, [o]), e.createElement("div", { className: "chip-w", ref: l }, e.createElement("button", { className: "clock-chip" + (d ? " over" : ""), "aria-expanded": o, "aria-label": "学习计时", onClick: () => r(!o) }, e.createElement("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }, e.createElement("circle", { cx: "12", cy: "13", r: "8" }), e.createElement("path", { d: "M12 9v4l3 2M9 2h6" })), a.end ? d ? a.k === "work" ? "休息一下" : "继续学" : Xo(h) : Math.floor(m / 60) + " 分"), o && e.createElement("div", { className: "chip-pop", role: "dialog", "aria-label": "学习计时" }, e.createElement("p", null, e.createElement("b", null, "今天学了 ", Zt(m))), e.createElement("div", { className: "bar" }, e.createElement("i", { style: { width: Math.min(100, m / 60 / s * 100) + "%" } })), e.createElement("label", null, "每日目标 ", e.createElement("input", { type: "number", min: 5, max: 600, step: 5, value: s, onChange: (p) => i(Math.max(5, Math.min(600, +p.target.value || 60))) }), " 分钟"), e.createElement("div", { className: "acts" }, a.end ? e.createElement(e.Fragment, null, e.createElement("b", { className: "clock" }, d ? "到时间了" : Xo(h)), d ? e.createElement("button", { className: "btn main", onClick: () => {
        c(true), a.k === "work" && u("rest", 5);
      } }, a.k === "work" ? "休息 5 分钟" : "好") : e.createElement("button", { className: "btn", onClick: () => c() }, "停止")) : e.createElement(e.Fragment, null, e.createElement("button", { className: "btn main", onClick: () => u("work", 25) }, "专注 25 分钟"), e.createElement("button", { className: "btn", onClick: () => u("work", 50) }, "50 分钟"))), e.createElement("p", { className: "hint" }, "专注了 ", a.n, " 次。离开页面或两分钟没操作，不计时。"), e.createElement(D, { to: "/me", className: "all" }, "查看学习记录")));
    }
    var Z4 = [{ n: "首页", to: "/" }, { n: "课程", to: "/learn" }, { n: "仿真台", to: "/sim" }, { n: "刷一刷", to: "/feed" }, { n: "项目", sub: [["/x", "范例工程", "14 个多文件示例与源码"], ["/top", "学生论文", "本科生与研究生的会议论文"], ["/oss", "开源项目", "40 个项目的代码阅读线索"], ["/c/cases", "开源拆解", "架构、参数与源码注释"], ["/design", "商业设计案例", "品牌、海报与数字产品"], ["/art", "馆藏作品解析", "构图、色彩与局部标注"]] }, { n: "硬件", sub: [["/hw", "实物图册", "标注过的板子和接线步骤"], ["/sim/lab", "信号实验", "串口、I2C、滤波的波形"]] }, { n: "图谱", sub: [["/mind", "思维导图", "每个技术栈有什么知识点"], ["/graph", "概念网络", "189 个名词和它们的关系"], ["/atlas", "工程选型图", "动手前选技术方案"]] }, { n: "练习", sub: [["/exam", "模拟考试", "408 与单科试题"]] }, { n: "工作流", to: "/now" }, { n: "工具", sub: [["/kb", "知识库", "精选、私人、公共与企业资料"], ["/flow", "企业工作流", "检索、起草、审批与写回"], ["/kb/ai", "AI 访问", "MCP、接口与访问令牌"], ["/lib", "书库", "原著、文章与参考文献"], ["/eyes", "眼界库", "各领域作品与制作技术"], ["/studio", "工作室", "制作手册与分镜表"], ["/job", "岗位参考", "工作内容、课程与范例"], ["/me", "学习记录", "时间、修改稿与备份"], ["/make", "共建", "复制写稿标准，检查稿件"], ["/plan", "立项工作台", "排期、风险、立项书"], ["/prompts", "提示词", "体检和需求说明"], ["/resources", "资源", "开源项目和工具"], ["/map", "公开课对照", "南大、清华的课对应哪里"], ["/c", "全部文章", "按专栏浏览"]] }];
    function Q4() {
      return (0, Xe.useMemo)(() => {
        let n = j.articles.map((t) => ({ title: t.title, sub: t.summary, tag: `${c0[t.kind]}，${ut.get(t.column).name}`, to: Ve(t), hay: [t.title, t.summary, ...t.tags, ...t.heads].join(" ").toLowerCase(), w: t.kind === "tutorial" ? 2 : t.kind === "example" ? 1 : 0 }));
        return j.maps.forEach((t) => n.push({ title: t.title, sub: t.one, tag: "工程选型图", to: "/atlas/" + t.id, hay: (t.title + t.one).toLowerCase(), w: 0 })), j.course.tracks.forEach((t) => {
          n.push({ title: t.n + " 课程", sub: t.d, tag: "课程", to: "/learn/" + t.id, hay: (t.n + t.d + "课程").toLowerCase(), w: 5 });
          let s = 0;
          t.stages.forEach((i) => i.l.forEach((o) => {
            s++;
            let r = j.course.meta[o];
            r && n.push({ title: r.t, sub: `${t.n}，${i.n}`, tag: "课", to: `/l/${t.id}.${s}`, hay: (r.t + " " + t.n).toLowerCase(), w: 2 });
          }));
        }), n.push(...Editorial.index()), j.roles.forEach((t) => n.push({ title: t.n, tag: "岗位", to: "/job", sub: "岗位与工程参考", hay: (t.n + "岗位").toLowerCase(), w: 3 })), j.photos.forEach((t) => n.push({ title: t.t, sub: t.read, tag: "实物图", to: "/hw/" + t.id, hay: [t.t, t.read, ...(t.spots ?? []).map((s) => s[2])].join(" ").toLowerCase(), w: 1 })), j.minds.forEach((t) => n.push({ title: t.title, sub: t.one, tag: "思维导图", to: "/mind/" + t.id, hay: (t.title + t.one + "思维导图").toLowerCase(), w: 1 })), j.terms.forEach((t) => n.push({ title: t.n, sub: t.d, tag: "名词", to: "/graph/" + t.id, hay: [t.n, ...t.al].join(" ").toLowerCase(), w: 3 })), j.resources.forEach((t) => t.items.forEach((s) => n.push({ title: s.name, sub: s.d, tag: "资源", url: s.url, hay: [s.name, s.d, s.repo].join(" ").toLowerCase(), w: 0 }))), n;
      }, []);
    }
    function R4() {
      let n = Q4(), { go: t } = Se(), [s, i] = (0, Xe.useState)(""), [o, r] = (0, Xe.useState)(false), [l, a] = (0, Xe.useState)(0), h = (0, Xe.useRef)(null), d = (0, Xe.useMemo)(() => {
        let m = s.trim().toLowerCase().split(/\s+/).filter(Boolean);
        return m.length ? n.filter((p) => m.every((f) => p.hay.includes(f))).map((p) => ({ h: p, s: p.w + m.reduce((f, y) => f + (p.title.toLowerCase().includes(y) ? 6 : 0) + (p.sub.toLowerCase().includes(y) ? 2 : 0), 0) })).sort((p, f) => f.s - p.s).slice(0, 8).map((p) => p.h) : [];
      }, [s, n]);
      (0, Xe.useEffect)(() => {
        let m = (p) => {
          h.current?.contains(p.target) || r(false);
        };
        return addEventListener("pointerdown", m), () => removeEventListener("pointerdown", m);
      }, []);
      let u = (m) => {
        m && (r(false), i(""), m.to ? t(m.to) : window.open(m.url, "_blank", "noopener"));
      }, c = o && !!s.trim();
      return e.createElement("div", { className: "search", ref: h, role: "search", onBlur: (m) => {
        m.currentTarget.contains(m.relatedTarget) || r(false);
      } }, e.createElement("input", { value: s, placeholder: "搜索教程、知识点、工具", "aria-label": "搜索", role: "combobox", "aria-expanded": c, "aria-controls": "hits", "aria-activedescendant": c && d[l] ? "hit" + l : void 0, autoComplete: "off", onFocus: () => r(true), onChange: (m) => {
        i(m.target.value), a(0), r(true);
      }, onKeyDown: (m) => {
        m.nativeEvent.isComposing || (m.key === "ArrowDown" && (m.preventDefault(), a((p) => Math.min(d.length - 1, p + 1))), m.key === "ArrowUp" && (m.preventDefault(), a((p) => Math.max(0, p - 1))), m.key === "Enter" && u(d[l]), m.key === "Escape" && r(false));
      } }), e.createElement("button", { type: "button", className: "search-go", onClick: () => u(d[l]) }, "搜索"), c && e.createElement("ul", { className: "hits", id: "hits", role: "listbox" }, d.map((m, p) => e.createElement("li", { key: p, id: "hit" + p, role: "option", "aria-selected": p === l, onPointerEnter: () => a(p), onClick: () => u(m) }, e.createElement("b", null, m.title), e.createElement("em", null, m.tag), e.createElement("span", null, m.sub))), !d.length && e.createElement("li", { className: "none" }, "没有找到“", s.trim(), "”，换个词试试")));
    }
    function e3() {
      let { shot: n } = ae();
      return e.createElement("img", { className: "face", src: n("avatar"), alt: "" });
    }
    function t3({ n, sub: t, on: s }) {
      let [i, o] = (0, Xe.useState)(false), r = (0, Xe.useRef)(null), { path: l } = Se();
      return (0, Xe.useEffect)(() => o(false), [l]), (0, Xe.useEffect)(() => {
        if (!i) return;
        let a = (d) => {
          r.current?.contains(d.target) || o(false);
        }, h = (d) => {
          d.key === "Escape" && o(false);
        };
        return addEventListener("pointerdown", a), addEventListener("keydown", h), () => {
          removeEventListener("pointerdown", a), removeEventListener("keydown", h);
        };
      }, [i]), e.createElement("div", { className: "menu", ref: r }, e.createElement("button", { "aria-expanded": i, "aria-current": s ? "page" : void 0, onClick: () => o(!i) }, n), i && e.createElement("ul", null, t.map(([a, h, d]) => e.createElement("li", { key: a }, e.createElement(D, { to: a }, e.createElement("b", null, h), e.createElement("span", null, d))))));
    }
    function qi({ children: n }) {
      let { path: t } = Se(), s = t.split("/")[1], i = (o) => o === "/c" ? false : t === o || o === "/learn" && s === "l" || o !== "/" && t.startsWith(o + "/") && !(o === "/sim" && t === "/sim/lab");
      return e.createElement("div", { className: t === "/" ? "on-land" : "" }, e.createElement("a", { className: "skip", href: "#main", onClick: (o) => {
        o.preventDefault(), document.getElementById("main")?.focus();
      } }, "跳到正文"), e.createElement("header", { className: "top" }, e.createElement("div", { className: "top-in" }, e.createElement(D, { to: "/", className: "logo" }, e.createElement(e3, null), "V-CSDN"), e.createElement("nav", { "aria-label": "主导航" }, Z4.map((o) => o.to ? e.createElement(D, { key: o.n, to: o.to, "aria-current": i(o.to) ? "page" : void 0 }, o.n) : e.createElement(t3, { key: o.n, n: o.n, sub: o.sub, on: o.sub.some(([r]) => t === r || t.startsWith(r + "/")) }))), e.createElement(R4, null), e.createElement(Ko, null), e.createElement(Editorial.AccountChip, { D }))), e.createElement("main", { id: "main", tabIndex: -1, className: "main" }, n), e.createElement("footer", { className: "foot" }, e.createElement("p", null, "V-CSDN 是个人学习项目，与 CSDN、OpenAI 无关。头像由站主提供，来自小红书用户 9449095784 的水印图片。教程根据开源资料归纳改写，来源和许可证写在每篇文末。开源项目数据更新于 ", j.synced, "。", window.__WEB && e.createElement("a", { href: Editorial.offlineUrl, download: "V-CSDN.html" }, "下载离线版"), e.createElement(D, { to: "/make" }, "投稿"), e.createElement(D, { to: "/atlas" }, "工程选型图"))));
    }
    g();
    var Me = ie(le());
    g();
    var H0 = [{ id: "bluepill-analog", n: "STM32 Blue Pill analogRead()", one: "旋钮的电压变成数字，再去控制灯的亮度", kind: "bluepill", bx: 60, by: 60, parts: [{ id: "pot", type: "potentiometer", x: 330, y: 70, pins: { GND: "GND.1", SIG: "PA0", VCC: "3V3.1" }, a: { value: 0.35 } }, { id: "led", type: "led", x: 480, y: 90, pins: { A: "PA8", C: "GND.2" }, a: { color: "red" }, label: "串 220Ω" }], why: ["旋钮两端接 3.3V 和 GND，中间脚的电压就在 0 到 3.3 伏之间变化", "PA0 能读模拟电压，PA8 能输出 PWM", "不能接 5V：Blue Pill 的模拟脚承受不了"], tryit: ["转动旋钮，看串口数字和灯的亮度", "把 10 位改成 12 位：在 setup 里加 analogReadResolution(12)，再把 1023 改成 4095", "把 PA0 改成 PA1，看悬空引脚读到什么"], src: `// 旋钮接 PA0，灯接 PA8
const int POT = PA0;
const int LED = PA8;

void setup() {
  Serial.begin(115200);
  pinMode(POT, INPUT_ANALOG);
  pinMode(LED, OUTPUT);
}

void loop() {
  int value = analogRead(POT);              // 0 到 1023
  float volts = value * 3.3 / 1023;
  analogWrite(LED, map(value, 0, 1023, 0, 255));

  Serial.print("analogRead = ");
  Serial.print(value);
  Serial.print("   ");
  Serial.print(volts);
  Serial.println(" V");
  delay(200);
}
` }, { id: "uno-blink", n: "Arduino UNO 闪灯", one: "第一个程序。证明供电、下载、时钟都正常", kind: "uno", bx: 40, by: 70, parts: [{ id: "led", type: "led", x: 400, y: 80, pins: { A: "12", C: "GND.1" }, a: { color: "green" }, label: "串 220Ω" }], why: ["长脚（正极）接 12 号引脚，短脚接 GND", "真实接线一定要串一个 220 欧左右的电阻，否则灯和引脚都会过流"], tryit: ["把 500 改成 100，看闪得多快", "把两个 delay 改成不一样", "把 12 改成 LED_BUILTIN，看板子上的 L 灯"], src: `const int LED = 12;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(500);
  digitalWrite(LED, LOW);
  delay(500);
}
` }, { id: "uno-button", n: "按键开关灯（消抖）", one: "按一下亮，再按一下灭，而且只认一次", kind: "uno", bx: 40, by: 70, parts: [{ id: "btn", type: "pushbutton", x: 390, y: 220, pins: { "1.l": "2", "2.l": "GND.2" }, a: { color: "blue" } }, { id: "led", type: "led", x: 420, y: 70, pins: { A: "12", C: "GND.1" }, a: { color: "yellow" }, label: "串 220Ω" }], why: ["按键一端接 2 号引脚，另一端接 GND", "用 INPUT_PULLUP，松开时引脚被内部电阻拉到高电平，按下变低", "所以代码里“按下”是 LOW，不是 HIGH"], tryit: ["把 INPUT_PULLUP 改成 INPUT，不碰按键看灯会怎样", "按住按键不放，看它会不会一直切换"], src: `const int BTN = 2;
const int LED = 12;
bool on = false;
int stable = HIGH, last = HIGH;
unsigned long changedAt = 0;

void setup() {
  pinMode(BTN, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int now = digitalRead(BTN);
  if (now != last) {            // 电平一变就重新计时
    last = now;
    changedAt = millis();
  }
  if (now != stable && millis() - changedAt > 25) {
    stable = now;               // 稳定 25 毫秒才承认
    if (stable == LOW) {
      on = !on;
      digitalWrite(LED, on);
      Serial.println(on ? "ON" : "OFF");
    }
  }
}
` }, { id: "uno-traffic", n: "红绿灯（状态机）", one: "用状态机写，按键能申请过马路", kind: "uno", bx: 40, by: 70, parts: [{ id: "r", type: "led", x: 400, y: 30, pins: { A: "13", C: "GND.1" }, a: { color: "red" } }, { id: "y", type: "led", x: 455, y: 30, pins: { A: "12", C: "GND.1" }, a: { color: "yellow" } }, { id: "g", type: "led", x: 510, y: 30, pins: { A: "11", C: "GND.1" }, a: { color: "green" } }, { id: "btn", type: "pushbutton", x: 420, y: 230, pins: { "1.l": "2", "2.l": "GND.2" }, a: { color: "black" } }], why: ["三盏灯各占一个引脚，负极都接到同一个 GND", "每盏灯各串一个 220 欧电阻，不要三盏共用一个"], tryit: ["绿灯时按按键，看它是不是提前变黄", "加一个黄灯闪烁的夜间状态"], src: `enum State { GREEN, YELLOW, RED };
State state = GREEN;
unsigned long since = 0;
bool asked = false;

const int R = 13, Y = 12, G = 11, BTN = 2;

void enter(State s) {
  state = s;
  since = millis();
  digitalWrite(R, s == RED);
  digitalWrite(Y, s == YELLOW);
  digitalWrite(G, s == GREEN);
  Serial.println(s == RED ? "RED" : s == YELLOW ? "YELLOW" : "GREEN");
}

void setup() {
  Serial.begin(9600);
  pinMode(R, OUTPUT); pinMode(Y, OUTPUT); pinMode(G, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  enter(GREEN);
}

void loop() {
  unsigned long spent = millis() - since;
  if (digitalRead(BTN) == LOW) asked = true;

  switch (state) {
    case GREEN:                       // 有人按键，至少亮 1 秒后就让行
      if (spent > 6000 || (asked && spent > 1000)) enter(YELLOW);
      break;
    case YELLOW:
      if (spent > 1000) { asked = false; enter(RED); }
      break;
    case RED:
      if (spent > 4000) enter(GREEN);
      break;
  }
}
` }, { id: "uno-servo", n: "旋钮控制舵机", one: "转多少，舵机就跟多少", kind: "uno", bx: 40, by: 70, parts: [{ id: "pot", type: "potentiometer", x: 390, y: 260, pins: { GND: "GND.3", SIG: "A0", VCC: "5V" }, a: { value: 0.5 } }, { id: "sv", type: "servo", x: 400, y: 50, pins: { GND: "GND.1", "V+": "5V", PWM: "9" }, a: { horn: "single" } }], why: ["舵机三根线：棕色地，红色电源，橙色信号", "信号接带波浪号的 9 号引脚", "真实项目里舵机要单独供电，并和 UNO 共地"], tryit: ["让舵机反着转：把 0, 180 改成 180, 0", "只在角度变化超过 2 度时才转，减少抖动"], src: `#include <Servo.h>

Servo arm;

void setup() {
  arm.attach(9);
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(A0);
  int angle = map(raw, 0, 1023, 0, 180);
  arm.write(angle);
  Serial.println(angle);
  delay(30);
}
` }, { id: "uno-sonar", n: "超声波倒车雷达", one: "越近响得越快", kind: "uno", bx: 40, by: 80, parts: [{ id: "us", type: "hc-sr04", x: 400, y: 20, pins: { VCC: "5V", TRIG: "8", ECHO: "7", GND: "GND.1" }, a: { cm: 60 } }, { id: "bz", type: "buzzer", x: 420, y: 210, pins: { 1: "4", 2: "GND.2" } }], why: ["TRIG 由板子发出，ECHO 由模块返回", "HC-SR04 用 5 伏，UNO 也是 5 伏，可以直接接；ESP32 要分压"], tryit: ["拖动距离，听感节奏的变化", "把距离拖到 400 以上，看 0 是怎么处理的"], src: `const int TRIG = 8, ECHO = 7, BUZZ = 4;

long readCm() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long us = pulseIn(ECHO, HIGH, 25000);   // 一定要给超时
  return us / 58;                          // 0 表示没测到
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  long cm = readCm();
  Serial.print(cm);
  Serial.println(" cm");
  if (cm == 0 || cm > 100) {               // 没测到或很远，不响
    noTone(BUZZ);
    delay(100);
    return;
  }
  tone(BUZZ, 880);
  delay(40);
  noTone(BUZZ);
  delay(cm * 6);                           // 越近，停得越短
}
` }, { id: "uno-lcd", n: "温湿度显示屏", one: "DHT22 读数，显示在 LCD1602 上", kind: "uno", bx: 40, by: 230, parts: [{ id: "dht", type: "dht22", x: 420, y: 300, pins: { VCC: "5V", SDA: "2", GND: "GND.3" }, a: { temp: 26.5, hum: 58 } }, { id: "lcd", type: "lcd1602", x: 60, y: 15, pins: { GND: "GND.1", VCC: "5V", SDA: "A4", SCL: "A5" }, a: { pins: "i2c" } }], why: ["屏幕背后有 I2C 转接板，只要四根线", "UNO 的 SDA 是 A4，SCL 是 A5", "DHT22 两次读取至少隔 2 秒"], tryit: ["拖动温度到 30 以上，第二行出现 HOT", "地址不对时屏幕没有字，真实模块常见 0x27 和 0x3F"], src: `#include <LiquidCrystal_I2C.h>
#include <DHT.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);
DHT dht(2, DHT22);

void setup() {
  lcd.init();
  lcd.backlight();
  dht.begin();
}

void loop() {
  float t = dht.readTemperature();
  float h = dht.readHumidity();

  if (isnan(t)) {
    lcd.setCursor(0, 0);
    lcd.print("Sensor error    ");
    delay(2000);
    return;
  }
  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(t, 1);
  lcd.print(" C   ");
  lcd.setCursor(0, 1);
  lcd.print("Hum:  ");
  lcd.print(h, 0);
  lcd.print(" %  ");
  lcd.print(t > 30 ? "HOT " : "    ");
  delay(2000);
}
` }, { id: "uno-ring", n: "彩虹灯环", one: "一根数据线控制 16 颗彩灯", kind: "uno", bx: 40, by: 80, parts: [{ id: "ring", type: "led-ring", x: 400, y: 60, pins: { GND: "GND.1", VCC: "5V", DIN: "6" }, a: { pixels: 16 } }], why: ["每颗灯收到数据后留下自己的，再传给下一颗，所以只要一根线", "16 颗全亮白色约 1 安，真实项目要单独供电"], tryit: ["把 256 改大，彩虹转得更快", "改成只亮一颗，绕圈跑"], src: `#include <Adafruit_NeoPixel.h>

const int N = 16;
Adafruit_NeoPixel ring(N, 6, NEO_GRB + NEO_KHZ800);
long hue = 0;

void setup() {
  ring.begin();
  ring.setBrightness(160);
}

void loop() {
  for (int i = 0; i < N; i++) {
    ring.setPixelColor(i, ring.ColorHSV(hue + i * 65536L / N));
  }
  ring.show();
  hue += 256;
  delay(10);
}
` }, { id: "esp32-oled", n: "ESP32 + OLED 光线曲线", one: "把光线强弱画成滚动的曲线", kind: "esp32", bx: 70, by: 60, parts: [{ id: "ldr", type: "photoresistor-sensor", x: 300, y: 260, pins: { VCC: "3V3", GND: "GND.1", AO: "D34" }, a: { value: 0.5 } }, { id: "oled", type: "ssd1306", x: 320, y: 30, pins: { GND: "GND.1", VIN: "3V3", CLK: "D22", DATA: "D21" } }], why: ["ESP32 的 I2C 默认是 D21 数据、D22 时钟", "光线接 D34：它属于 ADC1，开了 Wi-Fi 也能用"], tryit: ["慢慢拖动光线，看曲线跟着走", "在曲线上加一条报警线"], src: `#include <Wire.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 oled(128, 64, &Wire, -1);
int history[128];

void setup() {
  Serial.begin(115200);
  oled.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  oled.setTextColor(SSD1306_WHITE);
}

void loop() {
  int raw = analogRead(34);                 // ESP32 是 0 到 4095
  int percent = map(raw, 0, 4095, 0, 100);

  for (int i = 0; i < 127; i++) history[i] = history[i + 1];
  history[127] = map(percent, 0, 100, 63, 20);

  oled.clearDisplay();
  oled.setTextSize(2);
  oled.setCursor(0, 0);
  oled.print("Light ");
  oled.print(percent);
  oled.print("%");
  for (int x = 1; x < 128; x++) {
    oled.drawLine(x - 1, history[x - 1], x, history[x], SSD1306_WHITE);
  }
  oled.display();
  delay(30);
}
` }, { id: "esp32-alarm", n: "ESP32 温度报警器", one: "带延时确认和回差，不会误报也不会反复响", kind: "esp32", bx: 70, by: 60, parts: [{ id: "dht", type: "dht22", x: 320, y: 60, pins: { VCC: "3V3", SDA: "D15", GND: "GND.1" }, a: { temp: 26, hum: 45 } }, { id: "led", type: "led", x: 460, y: 80, pins: { A: "D4", C: "GND.1" }, a: { color: "red" }, label: "串 220Ω" }, { id: "bz", type: "buzzer", x: 440, y: 240, pins: { 1: "D5", 2: "GND.1" } }], why: ["DHT22 的数据脚要接 10 千欧上拉到 3.3V，很多模块板上已经焊好", "蜂鸣器如果很响，说明电流大，要加三极管"], tryit: ["把温度拖到 32，等 3 秒看报警", "再降到 29，它不会停；降到 27 才停"], src: `#include <DHT.h>

DHT dht(15, DHT22);
const int LED = 4, BUZZ = 5;

const float HIGH_T = 30.0;    // 到 30 度开始确认
const float LOW_T = 28.0;     // 降到 28 度才解除
bool alarmOn = false;
unsigned long hotSince = 0;

void setup() {
  Serial.begin(115200);
  pinMode(LED, OUTPUT);
  dht.begin();
}

void loop() {
  float t = dht.readTemperature();

  if (!alarmOn) {
    if (t < HIGH_T) hotSince = 0;
    else if (hotSince == 0) hotSince = millis();
    else if (millis() - hotSince > 3000) alarmOn = true;
  } else if (t <= LOW_T) {
    alarmOn = false;
    hotSince = 0;
  }

  digitalWrite(LED, alarmOn);
  if (alarmOn) tone(BUZZ, 1200);
  else noTone(BUZZ);

  Serial.print(t, 1);
  Serial.println(alarmOn ? "  ALARM" : hotSince ? "  checking" : "  ok");
  delay(500);
}
` }, { id: "uno-serial", n: "串口命令行", one: "在串口里打字，控制灯", kind: "uno", bx: 40, by: 70, parts: [{ id: "led", type: "led", x: 420, y: 80, pins: { A: "9", C: "GND.1" }, a: { color: "white" }, label: "串 220Ω" }], why: ["灯接 9 号引脚，因为它支持 PWM，能调亮度", "串口占用 0 和 1 号引脚，不要接别的东西"], tryit: ["在串口框里输入 on、off、120 再回车", "加一条 blink 命令"], src: `const int LED = 9;

void setup() {
  Serial.begin(9600);
  pinMode(LED, OUTPUT);
  Serial.println("Type: on, off, or 0-255");
}

void loop() {
  if (!Serial.available()) return;
  String cmd = Serial.readStringUntil('\\n');
  cmd.trim();

  if (cmd == "on") analogWrite(LED, 255);
  else if (cmd == "off") analogWrite(LED, 0);
  else if (cmd.length() > 0 && isDigit(cmd[0])) {
    int v = constrain(cmd.toInt(), 0, 255);
    analogWrite(LED, v);
    Serial.print("brightness ");
    Serial.println(v);
    return;
  } else {
    Serial.println("? " + cmd);
    return;
  }
  Serial.println("ok");
}
` }];
    g();
    g();
    var fe = class extends Error {
      constructor(s, i) {
        super(s);
        Ce(this, "line");
        this.line = i;
      }
    }, Qt = { void: "void", int: "int", short: "int", word: "int", long: "long", float: "float", double: "float", bool: "bool", boolean: "bool", byte: "byte", char: "char", String: "str", size_t: "long", int8_t: "int", int16_t: "int", uint16_t: "long", int32_t: "long", uint32_t: "long", uint8_t: "byte", auto: "float" }, Ui = ["Servo", "LiquidCrystal_I2C", "DHT", "Adafruit_NeoPixel", "Adafruit_SSD1306"], Yo = /* @__PURE__ */ new Set(["const", "static", "unsigned", "signed", "volatile", "constexpr", "inline"]), n3 = ["<<=", ">>=", "...", "->", "++", "--", "<<", ">>", "<=", ">=", "==", "!=", "&&", "||", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "::"], s3 = { "||": 1, "&&": 2, "|": 3, "^": 4, "&": 5, "==": 6, "!=": 6, "<": 7, ">": 7, "<=": 7, ">=": 7, "<<": 8, ">>": 8, "+": 9, "-": 9, "*": 10, "/": 10, "%": 10 }, i3 = /* @__PURE__ */ new Set(["delay", "delayMicroseconds", "pulseIn"]), r3 = { analogRead: "int", digitalRead: "int", millis: "long", micros: "long", map: "long", random: "long", pulseIn: "long", sqrt: "float", pow: "float", sin: "float", cos: "float", tan: "float", log: "float", exp: "float", fabs: "float", isnan: "bool", floor: "float", ceil: "float", round: "long" }, Jo = { readTemperature: "float", readHumidity: "float", available: "int", read: "int", parseInt: "long", parseFloat: "float", readString: "str", readStringUntil: "str", length: "int", toInt: "long", toFloat: "float", indexOf: "int", substring: "str", startsWith: "bool", endsWith: "bool", equals: "bool", charAt: "char", Color: "long", ColorHSV: "long", numPixels: "int", begin: "bool" };
    function Zo(n) {
      let t = [], s = /* @__PURE__ */ new Map(), i = 0, o = 1, r = (l, a) => t.push({ t: l, v: a, l: o });
      for (; i < n.length; ) {
        let l = n[i];
        if (l === `
`) {
          o++, i++;
          continue;
        }
        if (/\s/.test(l)) {
          i++;
          continue;
        }
        if (n.startsWith("//", i)) {
          for (; i < n.length && n[i] !== `
`; ) i++;
          continue;
        }
        if (n.startsWith("/*", i)) {
          let u = n.indexOf("*/", i);
          if (u < 0) throw new fe("注释没有结束，缺少 */", o);
          o += n.slice(i, u).split(`
`).length - 1, i = u + 2;
          continue;
        }
        if (l === "#") {
          let u = n.indexOf(`
`, i);
          u < 0 && (u = n.length);
          let c = n.slice(i, u).replace(/\/\/.*$/, "").match(/^#\s*(\w+)\s*(.*)$/);
          if (c?.[1] === "define") {
            let m = c[2].match(/^(\w+)(\(?)\s*(.*)$/);
            if (!m) throw new fe("#define 写错了", o);
            if (m[2]) throw new fe("仿真器不支持带参数的宏，请改成函数", o);
            s.set(m[1], Zo(m[3]).map((p) => ({ ...p, l: o })));
          }
          i = u;
          continue;
        }
        let a, h = n.slice(i, i + 400);
        if (a = h.match(/^(0[xX][\da-fA-F]+|0b[01]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+)[uUlLfF]*/)) {
          r("num", a[1]), i += a[0].length;
          continue;
        }
        if (a = h.match(/^[A-Za-z_]\w*/)) {
          let u = s.get(a[0]);
          u ? u.forEach((c) => t.push({ ...c, l: o })) : r("id", a[0]), i += a[0].length;
          continue;
        }
        if (a = h.match(/^"((?:[^"\\\n]|\\.)*)"/)) {
          r("str", a[1]), i += a[0].length;
          continue;
        }
        if (a = h.match(/^'((?:[^'\\]|\\.))'/)) {
          r("chr", a[1]), i += a[0].length;
          continue;
        }
        if (l === '"') throw new fe("字符串少了右边的双引号", o);
        let d = n3.find((u) => n.startsWith(u, i)) ?? ("+-*/%=<>!&|^~?:;,.(){}[]".includes(l) ? l : "");
        if (!d) throw new fe(/[，。；：（）“”‘’]/.test(l) ? `这里用了中文标点“${l}”，请换成英文的` : `认不出的字符 ${l}`, o);
        r("op", d), i += d.length;
      }
      return t;
    }
    function Qo(n, t = true) {
      let s = Zo(n);
      s.push({ t: "end", v: "文件末尾", l: n.split(`
`).length });
      let i = 0, o = 0, r = [/* @__PURE__ */ new Map()], l = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), h = [], d = () => s[i], u = (k = 1) => s[Math.min(i + k, s.length - 1)], c = (k) => d().v === k && d().t !== "str" && d().t !== "chr", m = (k) => c(k) ? (i++, true) : false, p = (k) => {
        if (!m(k)) {
          let C = k === ";" ? s[Math.max(0, i - 1)] : d();
          throw new fe(k === ";" ? "这一行末尾少了分号 ;" : `这里应该是 ${k}，却看到了 ${d().v}`, C.l);
        }
      }, f = () => {
        if (d().t !== "id") throw new fe(`这里应该是一个名字，却看到了 ${d().v}`, d().l);
        return s[i++].v;
      }, y = (k) => {
        for (let C = r.length - 1; C >= 0; C--) {
          let B = r[C].get(k);
          if (B) return B;
        }
      }, b = (k, C) => {
        r[r.length - 1].set(k, C);
      }, x = (k) => k.t === "id" && (k.v in Qt || Yo.has(k.v) || Ui.includes(k.v) || a.has(k.v)), v = () => {
        let k, C, B = false, V = false, W = d().l;
        for (; ; ) {
          let Q = d().v;
          if (d().t !== "id") break;
          if (Q === "static" && (B = true), Q === "unsigned" && (V = true), Yo.has(Q)) {
            i++;
            continue;
          }
          if (Q in Qt && !(k && Q !== "long" && Q !== "int")) {
            k = k === "long" ? "long" : Qt[Q], i++;
            continue;
          }
          if (!k && !C && Ui.includes(Q)) {
            C = Q, k = "obj", i++;
            break;
          }
          if (!k && a.has(Q)) {
            k = "int", i++;
            break;
          }
          break;
        }
        if (V && (!k || k === "int") && (k = "long"), c("*") || c("&")) throw new fe("仿真器不支持指针和引用", W);
        return { ty: k ?? "int", cls: C, st: B };
      }, E = (k, C) => {
        switch (C) {
          case "int":
            return t ? `A.i16(${k.js})` : k.ty === "float" ? `Math.trunc(${k.js})` : k.js;
          case "long":
            return k.ty === "float" ? `Math.trunc(${k.js})` : k.js;
          case "byte":
            return `((${k.js})&255)`;
          case "bool":
            return `+!!(${k.js})`;
          case "char":
            return k.js;
          case "str":
            return k.ty === "str" ? k.js : `A.str(${k.js},"${k.ty}")`;
          default:
            return k.js;
        }
      }, $ = (k, C) => k === "float" || C === "float" ? "float" : k === "long" || C === "long" ? "long" : "int", S = () => {
        let k = [];
        if (m(")")) return k;
        do
          k.push(z());
        while (m(","));
        return p(")"), k;
      }, A = () => {
        let k = s[i++];
        if (k.t === "num") return { js: k.v, ty: /^0[xXb]/.test(k.v) ? "long" : /[.eE]/.test(k.v) ? "float" : +k.v > 32767 ? "long" : "int" };
        if (k.t === "str") {
          let C = k.v;
          for (; d().t === "str"; ) C += s[i++].v;
          return { js: `"${C}"`, ty: "str" };
        }
        if (k.t === "chr") return { js: String(JSON.parse(`"${k.v === '"' ? '\\"' : k.v === "\\'" ? "'" : k.v.replace("\\0", "\\u0000")}"`).charCodeAt(0)), ty: "char" };
        if (k.v === "(") {
          if (x(d())) {
            let B = v();
            p(")");
            let V = _();
            return { js: `(${E({ ...V, js: `(${V.js})` }, B.ty)})`, ty: B.ty };
          }
          let C = z();
          return p(")"), { js: `(${C.js})`, ty: C.ty };
        }
        if (k.t === "id") {
          let C = k.v;
          if (C === "true") return { js: "1", ty: "bool" };
          if (C === "false") return { js: "0", ty: "bool" };
          if (C === "sizeof") {
            p("(");
            let V = x(d()) ? (v(), { js: "0" }) : z();
            return p(")"), { js: `A.size(${V.js})`, ty: "int" };
          }
          if (C in Qt && c("(")) {
            i++;
            let V = S();
            return { js: `(${E(V[0], Qt[C])})`, ty: Qt[C] };
          }
          let B = y(C);
          if (c("(") && !B) {
            i++;
            let V = S();
            return C === "F" ? V[0] : l.has(C) ? { js: `(yield* ${C}(${V.map((W) => W.js).join(",")}))`, ty: l.get(C) } : ["min", "max", "abs", "constrain", "sq"].includes(C) ? { js: `A.${C}(${V.map((W) => W.js).join(",")})`, ty: V.reduce((W, Q) => $(W, Q.ty), "int") } : C === "attachInterrupt" ? { js: `A.attachInterrupt(${V.map((W) => W.js).join(",")})`, ty: "void" } : { js: i3.has(C) ? `(yield* A.call("${C}",${k.l},[${V.map((W) => W.js).join(",")}]))` : `A.call("${C}",${k.l},[${V.map((W) => W.js).join(",")}])`, ty: r3[C] ?? "int" };
          }
          return B ? { js: B.js, ty: B.ty, lv: true } : l.has(C) ? { js: C, ty: "void" } : { js: `A.get("${C}",${k.l})`, ty: C === "Serial" || C === "Serial1" || C === "Wire" || C === "WiFi" ? "obj" : "int" };
        }
        throw new fe(k.t === "end" ? "代码没有写完，检查大括号和小括号是不是成对" : `这里不应该出现 ${k.v}`, k.l);
      }, w = () => {
        let k = A();
        for (; ; ) if (m("[")) {
          let C = z();
          p("]"), k = k.ty === "str" ? { js: `(${k.js}.charCodeAt(${C.js})||0)`, ty: "char" } : { js: `${k.js}[A.idx(${k.js},${C.js},${d().l})]`, ty: k.ty, lv: true };
        } else if (m(".")) {
          let C = d().l, B = f();
          if (!c("(")) throw new fe(`仿真器不支持成员 ${B}`, C);
          i++;
          let V = S(), W = V.map((Q) => Q.js);
          if (k.ty === "str") if (["trim", "toUpperCase", "toLowerCase"].includes(B)) k = { js: `(${k.js}=${k.js}.${B}())`, ty: "str" };
          else if (B === "length") k = { js: `${k.js}.length`, ty: "int" };
          else if (B === "toInt") k = { js: `(parseInt(${k.js})||0)`, ty: "long" };
          else if (B === "toFloat") k = { js: `(parseFloat(${k.js})||0)`, ty: "float" };
          else if (B === "equals") k = { js: `+(${k.js}===${W[0]})`, ty: "bool" };
          else if (B === "charAt") k = { js: `(${k.js}.charCodeAt(${W[0]})||0)`, ty: "char" };
          else if (["indexOf", "substring", "startsWith", "endsWith"].includes(B)) k = { js: `${k.js}.${B}(${V.map((Q) => Q.ty === "char" ? `String.fromCharCode(${Q.js})` : Q.js).join(",")})`, ty: Jo[B] };
          else throw new fe(`String 没有 ${B} 这个方法`, C);
          else (B === "print" || B === "println") && V.length && W.splice(0, V.length, `A.str(${V[0].js},"${V[0].ty}"${V[1] ? "," + V[1].js : ""})`), k = { js: `A.on(${k.js},"${B}",${C})(${W.join(",")})`, ty: Jo[B] ?? "int" };
        } else if (c("++") || c("--")) {
          if (!k.lv) throw new fe("++ 和 -- 只能用在变量上", d().l);
          k = { js: `(${k.js}${s[i++].v})`, ty: k.ty };
        } else return k;
      }, _ = () => {
        let k = d();
        if (k.t === "op") {
          if (c("!")) return i++, { js: `+!(${_().js})`, ty: "bool" };
          if (c("-") || c("~") || c("+")) {
            i++;
            let C = _();
            return { js: `(${k.v}(${C.js}))`, ty: C.ty === "byte" ? "int" : C.ty };
          }
          if (c("++") || c("--")) {
            i++;
            let C = _();
            return { js: `(${k.v}${C.js})`, ty: C.ty };
          }
          if (c("&") && u().t === "id" && u().v === "Wire") return i++, w();
          if (c("&") || c("*")) throw new fe("仿真器不支持指针", k.l);
        }
        return w();
      }, G = (k) => {
        let C = _();
        for (; ; ) {
          let B = d(), V = B.t === "op" ? s3[B.v] : void 0;
          if (!V || V < k) return C;
          i++;
          let W = G(V + 1), Q = B.v;
          if (Q === "&&" || Q === "||") C = { js: `+(!!(${C.js})${Q}!!(${W.js}))`, ty: "bool" };
          else if (V === 6 || V === 7) C = { js: `+(${C.js}${Q === "==" ? "===" : Q === "!=" ? "!==" : Q}${W.js})`, ty: "bool" };
          else if (Q === "+" && (C.ty === "str" || W.ty === "str")) C = { js: `(${E(C, "str")}+${E(W, "str")})`, ty: "str" };
          else {
            let Ne = $(C.ty, W.ty);
            Q === "/" ? C = { js: Ne === "float" ? `(${C.js}/${W.js})` : `A.div(${C.js},${W.js},${B.l})`, ty: Ne } : C = { js: `(${C.js}${Q}${W.js})`, ty: Ne };
          }
        }
      }, z = () => {
        let k = G(1);
        if (m("?")) {
          let B = z();
          p(":");
          let V = z();
          return { js: `(${k.js}?${B.js}:${V.js})`, ty: B.ty === "str" ? "str" : $(B.ty, V.ty) };
        }
        let C = d().v;
        if (d().t === "op" && /^([+\-*/%&|^]|<<|>>)?=$/.test(C)) {
          if (!k.lv) throw new fe("等号左边必须是变量。判断相等要用两个等号 ==", d().l);
          let B = d().l;
          i++;
          let V = z();
          if (C === "=") return { js: `(${k.js}=${E(V, k.ty)})`, ty: k.ty };
          let W = C.slice(0, -1);
          if (k.ty === "str") return { js: `(${k.js}+=${E(V, "str")})`, ty: "str" };
          let Q = $(k.ty, V.ty);
          return { js: `(${k.js}=${E({ js: W === "/" && Q !== "float" ? `A.div(${k.js},${V.js},${B})` : `(${k.js}${W}${V.js})`, ty: Q }, k.ty)})`, ty: k.ty };
        }
        return k;
      }, X = (k) => {
        if (m("{")) {
          let C = [];
          for (; !c("}") && (C.push(X(k)), !!m(",")); ) ;
          return p("}"), `[${C.join(",")}]`;
        }
        return E(z(), k);
      }, P = (k) => {
        let C = v(), B = [];
        do {
          if (c("*") || c("&")) throw new fe("仿真器不支持指针和引用", d().l);
          let V = d().l, W = f(), Q = C.st && !k ? `${W}$${o++}` : k ? W : `${W}_`;
          if (k && y(W)) throw new fe(`${W} 重复定义了`, V);
          let Ne, Ue = [];
          for (; m("["); ) Ue.push(c("]") ? "" : z().js), p("]");
          if (C.cls) Ne = `A.make("${C.cls}",[${m("(") ? S().map((ot) => ot.js).join(",") : ""}])`;
          else if (Ue.length) if (m("=")) Ne = C.ty === "char" && d().t === "str" ? A().js : X(C.ty), Ue[0] && (Ne = `A.pad(${Ne},${Ue[0]})`);
          else {
            if (Ue.some((ot) => !ot)) throw new fe(`数组 ${W} 要写明大小`, V);
            Ne = `A.zeros([${Ue.join(",")}],${C.ty === "str" ? '""' : 0})`;
          }
          else m("=") ? Ne = X(C.ty) : c("(") ? (i++, Ne = E(S()[0] ?? { js: "0", ty: "int" }, C.ty)) : Ne = C.ty === "str" ? '""' : "0";
          b(W, { js: Q, ty: Ue.length && C.ty === "char" && Ne[0] === '"' ? "str" : C.ty, arr: Ue.length > 0 }), C.st && !k ? h.push(`let ${Q}=${Ne};`) : B.push(`let ${Q}=${Ne};`);
        } while (m(","));
        return p(";"), B.join("");
      }, H = () => {
        p("{"), r.push(/* @__PURE__ */ new Map());
        let k = "";
        for (; !c("}"); ) {
          if (d().t === "end") throw new fe("大括号没有成对，少了一个 }", d().l);
          k += K();
        }
        return i++, r.pop(), `{${k}}`;
      }, K = () => {
        let k = d(), C = `yield ${k.l};`;
        if (c("{")) return H();
        if (m(";")) return "";
        if (k.t === "id") {
          if (m("if")) {
            p("(");
            let W = z();
            p(")");
            let Q = K();
            return `${C}if(${W.js}){${Q}}` + (m("else") ? `else{${K()}}` : "");
          }
          if (m("while")) {
            p("(");
            let W = z();
            return p(")"), `while(${W.js}){${C}${K()}}`;
          }
          if (m("do")) {
            let W = K();
            if (!m("while")) throw new fe("do 后面要有 while", d().l);
            p("(");
            let Q = z();
            return p(")"), p(";"), `do{${C}${W}}while(${Q.js});`;
          }
          if (m("for")) {
            p("("), r.push(/* @__PURE__ */ new Map());
            let W = c(";") ? (i++, "") : x(d()) ? P(false) : (() => {
              let ot = z().js;
              for (; m(","); ) ot += "," + z().js;
              return p(";"), ot + ";";
            })(), Q = c(";") ? "1" : z().js;
            p(";");
            let Ne = "";
            if (!c(")")) for (Ne = z().js; m(","); ) Ne += "," + z().js;
            p(")");
            let Ue = K();
            return r.pop(), `${C}{${W}for(;${Q};${Ne}){${C}${Ue}}}`;
          }
          if (m("switch")) {
            p("(");
            let W = z();
            p(")"), p("{");
            let Q = "";
            for (r.push(/* @__PURE__ */ new Map()); !c("}"); ) if (m("case")) {
              let Ne = G(1);
              p(":"), Q += `case ${Ne.js}:`;
            } else if (c("default")) i++, p(":"), Q += "default:";
            else {
              if (d().t === "end") throw new fe("switch 少了右边的大括号", k.l);
              Q += K();
            }
            return i++, r.pop(), `${C}switch(${W.js}){${Q}}`;
          }
          if (m("break")) return p(";"), "break;";
          if (m("continue")) return p(";"), `{${C}continue;}`;
          if (m("return")) {
            let W = c(";") ? "" : z().js;
            return p(";"), `${C}return ${W};`;
          }
          if (x(k) && !(k.v in Qt && u().v === "(")) return C + P(false);
        }
        let V = z().js;
        for (; m(","); ) V += "," + z().js;
        return p(";"), `${C}${V};`;
      };
      {
        let k = [];
        for (let C of s) if (C.t === "op" && (C.v === "{" && k.push(C.l), C.v === "}" && !k.pop())) throw new fe("多了一个右大括号 }", C.l);
        if (k.length) throw new fe("这个左大括号 { 没有配对的 }", k.pop());
      }
      for (let k = 0, C = 0; k < s.length; k++) {
        let B = s[k].v;
        if (B === "{" && C++, B === "}" && C--, !C && s[k].t === "id" && s[k + 1]?.v === "(" && x(s[k - 1] ?? s[k]) && !Ui.includes(s[k - 1].v)) {
          let V = k + 1, W = 0;
          do
            s[V].v === "(" && W++, s[V].v === ")" && W--, V++;
          while (W && V < s.length);
          (s[V]?.v === "{" || s[V]?.v === ";" && (s[k + 2].v === ")" || x(s[k + 2]))) && l.set(B, Qt[s[k - 1].v] ?? "int");
        }
      }
      let Pe = "", me = ["setup", "loop"].filter((k) => !l.has(k));
      if (me.length) throw new fe(`缺少 ${me.join(" 和 ")} 函数`, 1);
      for (; d().t !== "end"; ) {
        if (m(";")) continue;
        if (m("enum")) {
          if (d().v === "class") throw new fe("仿真器不支持 enum class，去掉 class 即可", d().l);
          d().t === "id" && a.add(f()), m(":") && v(), p("{");
          let B = 0;
          for (; !c("}"); ) {
            let V = f();
            if (m("=") && (B = +z().js), b(V, { js: String(B), ty: "int" }), B++, !m(",")) break;
          }
          p("}"), p(";");
          continue;
        }
        if (c("struct") || c("class") || c("template")) throw new fe(`仿真器不支持 ${d().v}`, d().l);
        if (!x(d())) throw new fe(`这里应该是变量或函数的定义，却看到了 ${d().v}${d().v === "}" ? "，前面多了一个大括号" : ""}`, d().l);
        let k = i;
        v();
        let C = f();
        if (c("(") && l.has(C)) {
          i++, r.push(/* @__PURE__ */ new Map());
          let B = [];
          if (!m(")")) {
            do {
              if (c("void") && u().v === ")") {
                i++;
                break;
              }
              let V = v(), W = f();
              m("[") && p("]"), b(W, { js: W + "_", ty: V.ty }), B.push(W + "_");
            } while (m(","));
            p(")");
          }
          if (m(";")) {
            r.pop();
            continue;
          }
          Pe += `function* ${C}(${B.join(",")})${H()}
`, r.pop();
        } else i = k, Pe += P(true) + `
`;
      }
      return { js: `"use strict";return function(A){${h.length, ""}${Pe}${h.join("")}return{setup,loop}}`, lines: n.split(`
`).length };
    }
    var q0 = { uno: { n: "Arduino UNO R3", v: 5, adc: 10, led: "13", avr: true, mhz: 16 }, esp32: { n: "ESP32 DevKit V1", v: 3.3, adc: 12, led: "D2", avr: false, mhz: 240 }, bluepill: { n: "STM32 Blue Pill", v: 3.3, adc: 12, led: "PC13", avr: false, mhz: 72 } };
    function o3(n, t) {
      return n === "uno" ? t < 14 ? String(t) : "A" + (t - 14) : n === "bluepill" ? "P" + "ABC"[t >> 4] + (t & 15) : { 36: "VP", 39: "VN", 16: "RX2", 17: "TX2", 1: "TX0", 3: "RX0" }[t] ?? "D" + t;
    }
    var Ro = { HIGH: 1, LOW: 0, INPUT: 0, OUTPUT: 1, INPUT_PULLUP: 2, INPUT_ANALOG: 3, INPUT_PULLDOWN: 4, DEC: 10, HEX: 16, BIN: 2, OCT: 8, PI: Math.PI, DHT22: 22, DHT11: 11, NEO_GRB: 0, NEO_KHZ800: 0, SSD1306_WHITE: 1, SSD1306_BLACK: 0, WHITE: 1, BLACK: 0, SSD1306_SWITCHCAPVCC: 2, CHANGE: 1, FALLING: 2, RISING: 3, SERIAL_8N1: 0, NAN: NaN }, H1 = class {
      constructor(t, s, i, o) {
        Ce(this, "kind");
        Ce(this, "parts");
        Ce(this, "t", 0);
        Ce(this, "line", 0);
        Ce(this, "serial", "");
        Ce(this, "rx", []);
        Ce(this, "pins", /* @__PURE__ */ new Map());
        Ce(this, "servo", /* @__PURE__ */ new Map());
        Ce(this, "tone", /* @__PURE__ */ new Map());
        Ce(this, "lcd", null);
        Ce(this, "oled", null);
        Ce(this, "pix", []);
        Ce(this, "input", {});
        Ce(this, "err", "");
        Ce(this, "log", []);
        Ce(this, "bauds", 0);
        Ce(this, "gen");
        Ce(this, "wait", 0);
        Ce(this, "irq", /* @__PURE__ */ new Map());
        Ce(this, "seed", 12345);
        Ce(this, "lastLv", /* @__PURE__ */ new Map());
        Ce(this, "steps", 0);
        Ce(this, "res", 0);
        this.kind = t, this.parts = i, i.forEach((l) => {
          var h, d, u, c, m, p;
          let a = l.a ?? {};
          a.value !== void 0 && (this.input[l.id] = +a.value), l.type === "dht22" && ((h = this.input)[d = l.id + ".t"] ?? (h[d] = +(a.temp ?? 24)), (u = this.input)[c = l.id + ".h"] ?? (u[c] = +(a.hum ?? 50))), l.type === "hc-sr04" && ((m = this.input)[p = l.id] ?? (m[p] = +(a.cm ?? 60)));
        });
        let r = o(Qo(s, q0[t].avr).js)(this.api());
        this.gen = (function* () {
          for (yield* r.setup(); ; ) yield* r.loop(), yield 0;
        })();
      }
      get b() {
        return q0[this.kind];
      }
      pin(t) {
        let s = this.pins.get(t);
        return s || this.pins.set(t, s = { mode: 0, out: 0, pwm: null, hi: 0, since: 0 }), s;
      }
      ext(t) {
        let s = this.b.v, i = (o) => /^GND/.test(o) ? 0 : /^(5V|VIN)/.test(o) ? 5 : /^(3V3|3\.3V|3\.3)/.test(o) ? 3.3 : null;
        for (let o of this.parts) for (let [r, l] of Object.entries(o.pins)) if (l === t) {
          if (o.type === "pushbutton") {
            if (this.input[o.id]) {
              let a = Object.entries(o.pins).find(([d]) => d !== r)?.[1] ?? "", h = i(a);
              if (h !== null) return Math.min(h, s);
            }
            if (o.a?.pull === "down") return 0;
            if (o.a?.pull === "up") return s;
          }
          if (o.type === "potentiometer" && r === "SIG" || o.type === "photoresistor-sensor" && r === "AO") return (this.input[o.id] ?? 0) * s;
        }
        return null;
      }
      read(t) {
        let s = this.pin(t);
        if (s.mode === 1) return s.out;
        let i = this.ext(t);
        return i !== null ? +(i > this.b.v / 2) : s.mode === 2 ? 1 : s.mode === 4 ? 0 : +(this.rnd() > 0.5);
      }
      rnd() {
        return this.seed = this.seed * 48271 % 2147483647, this.seed / 2147483647;
      }
      set(t, s, i) {
        let o = this.pin(t);
        o.pwm === null && o.out && (o.hi += this.t - o.since), o.since = this.t, (o.out !== s || o.pwm !== i) && (this.log.push({ t: this.t, p: t, v: i ?? s }), this.log.length > 400 && this.log.shift()), o.out = s, o.pwm = i;
      }
      level(t, s) {
        let i = this.pin(t);
        if (i.pwm !== null) return i.pwm;
        let o = i.hi + (i.out ? this.t - i.since : 0);
        return i.hi = 0, i.since = this.t, s > 0 ? Math.min(1, o / s) : i.out;
      }
      run(t, s = 4e4) {
        let i = this.t, o = i + t, r = 0;
        try {
          for (; this.t < o && r < s && !this.err; ) {
            if (this.wait > 0) {
              let a = Math.min(this.wait, o - this.t, this.irq.size ? 1e3 : 1 / 0);
              this.t += a, this.wait -= a, this.irq.size && this.poll();
              continue;
            }
            let l = this.gen.next();
            r++, this.steps++, typeof l.value == "number" ? (l.value && (this.line = l.value), this.t += this.b.avr ? 4 : 1) : l.value && (this.wait = l.value.us), this.irq.size && r % 16 === 0 && this.poll();
          }
        } catch (l) {
          this.err = l instanceof fe ? `第 ${l.line} 行：${l.message}` : l instanceof RangeError ? "函数互相调用太深，可能是无限递归" : `第 ${this.line} 行：${l.message}`;
        }
        return this.t - i;
      }
      poll() {
        for (let [t, s] of this.irq) {
          let i = this.read(t), o = this.lastLv.get(t) ?? i;
          if (this.lastLv.set(t, i), i !== o && (s.m === 1 || s.m === 2 && !i || s.m === 3 && i)) {
            let r = s.f(), l = 0;
            for (; !r.next().done && l++ < 5e3; ) ;
          }
        }
      }
      api() {
        let t = this, s = (c) => o3(t.kind, c), i = (c, m, p) => m === "str" ? String(c) : m === "char" ? String.fromCharCode(c) : m === "float" ? Number.isNaN(c) ? "nan" : c.toFixed(p ?? 2) : p && p !== 10 ? Math.trunc(c).toString(p).toUpperCase() : String(Math.trunc(Number(c))), o = (c) => {
          t.serial = (t.serial + c).slice(-6e3), t.t += c.length * (t.b.avr ? 12 : 3);
        }, r = { $: "Serial", begin: (c) => (t.bauds = c, 1), print: (c = "") => o(c), println: (c = "") => o(c + `
`), available: () => t.rx.length, read: () => t.rx.shift() ?? -1, peek: () => t.rx[0] ?? -1, flush: () => 0, setTimeout: () => 0, write: (c) => o(String.fromCharCode(c)), readString: () => {
          let c = String.fromCharCode(...t.rx);
          return t.rx = [], c;
        }, readStringUntil: (c) => {
          let m = "";
          for (; t.rx.length; ) {
            let p = t.rx.shift();
            if (p === c) break;
            m += String.fromCharCode(p);
          }
          return m;
        }, parseInt: () => {
          let c = "";
          for (; t.rx.length && /[\s,]/.test(String.fromCharCode(t.rx[0])); ) t.rx.shift();
          for (; t.rx.length && /[-\d]/.test(String.fromCharCode(t.rx[0])); ) c += String.fromCharCode(t.rx.shift());
          return parseInt(c) || 0;
        } }, l = { pinMode: (c, m) => {
          t.pin(s(c)).mode = m;
        }, digitalWrite: (c, m) => t.set(s(c), +!!m, null), digitalRead: (c) => t.read(s(c)), analogReadResolution: (c) => {
          t.res = c;
        }, analogWriteResolution: () => 0, analogRead: (c) => {
          let m = t.kind === "uno" && c < 6 ? "A" + c : s(c), p = t.ext(m), f = t.res || (t.kind === "bluepill" ? 10 : t.b.adc), y = 2 ** f - 1;
          return t.t += t.b.avr ? 112 : 10, p === null ? Math.floor(y * (0.3 + t.rnd() * 0.3)) : Math.max(0, Math.min(y, Math.round(p / t.b.v * y + (t.rnd() - 0.5) * (f > 10 ? 6 : 1.4))));
        }, analogWrite: (c, m) => t.set(s(c), +(m > 0), Math.max(0, Math.min(1, m / 255))), ledcAttach: () => 1, ledcWrite: (c, m) => t.set(s(c), +(m > 0), Math.max(0, Math.min(1, m / 255))), millis: () => Math.floor(t.t / 1e3), micros: () => Math.floor(t.t), map: (c, m, p, f, y) => Math.trunc((c - m) * (y - f) / (p - m) + f), random: (c, m) => m === void 0 ? Math.floor(t.rnd() * c) : c + Math.floor(t.rnd() * (m - c)), randomSeed: (c) => {
          t.seed = Math.abs(c) + 1;
        }, tone: (c, m) => {
          t.tone.set(s(c), m);
        }, noTone: (c) => {
          t.tone.delete(s(c));
        }, digitalPinToInterrupt: (c) => c, isnan: (c) => +Number.isNaN(c), sqrt: Math.sqrt, pow: Math.pow, sin: Math.sin, cos: Math.cos, tan: Math.tan, log: Math.log, exp: Math.exp, fabs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, bitRead: (c, m) => c >> m & 1, bit: (c) => 1 << c, isDigit: (c) => +(c > 47 && c < 58), noInterrupts: () => 0, interrupts: () => 0 }, a = { delay: (c) => ({ us: Math.max(0, c) * 1e3 }), delayMicroseconds: (c) => ({ us: Math.max(0, c) }), pulseIn: (c, m, p = 1e6) => {
          let f = t.parts.find((x) => x.type === "hc-sr04" && x.pins.ECHO === s(c));
          if (!f) return { us: p, r: 0 };
          let y = t.input[f.id], b = Math.round(y * 58.2);
          return y > 400 || b > p ? { us: Math.min(p, 38e3), r: 0 } : { us: b + 450, r: b };
        } }, h = function* (c, m) {
          let p = a[c](...m);
          return yield { us: p.us }, p.r ?? 0;
        }, d = (c, m) => {
          if (c === "Servo") {
            let A = "";
            return { $: c, attach: (w) => {
              A = s(w), t.servo.set(A, 90);
            }, write: (w) => {
              if (!A) throw new Error("舵机还没有 attach 到引脚");
              t.servo.set(A, Math.max(0, Math.min(180, w)));
            }, read: () => t.servo.get(A) ?? 0, detach: () => {
              A = "";
            }, writeMicroseconds: (w) => t.servo.set(A, Math.max(0, Math.min(180, (w - 544) / 1856 * 180))) };
          }
          if (c === "LiquidCrystal_I2C") {
            let A = m[1] ?? 16, w = m[2] ?? 2, _ = 0, G = 0, z = () => t.lcd ?? (t.lcd = { rows: Array(w).fill(" ".repeat(A)), light: false }), X = (P) => {
              let H = z();
              for (let K of P) _ < A && G < w && (H.rows[G] = H.rows[G].slice(0, _) + K + H.rows[G].slice(_ + 1)), _++;
            };
            return { $: c, init: () => z(), begin: () => (z(), 1), backlight: () => {
              z().light = true;
            }, noBacklight: () => {
              z().light = false;
            }, clear: () => {
              z().rows = Array(w).fill(" ".repeat(A)), _ = G = 0;
            }, home: () => {
              _ = G = 0;
            }, setCursor: (P, H) => {
              _ = P, G = H;
            }, print: X, write: (P) => X(String.fromCharCode(P)) };
          }
          if (c === "DHT") {
            let A = () => t.parts.find((_) => _.type === "dht22" && _.pins.SDA === s(m[0])), w = false;
            return { $: c, begin: () => (w = true, 1), readTemperature: () => w && A() ? t.input[A().id + ".t"] : NaN, readHumidity: () => w && A() ? t.input[A().id + ".h"] : NaN };
          }
          if (c === "Adafruit_NeoPixel") {
            let A = m[0], w = 255, _ = Array(A).fill(0), G = (z, X, P) => (z & 255) << 16 | (X & 255) << 8 | P & 255;
            return { $: c, begin: () => 1, show: () => {
              t.pix = _.map((z) => G((z >> 16) * w / 255, (z >> 8 & 255) * w / 255, (z & 255) * w / 255)), t.t += A * 30;
            }, clear: () => {
              _ = Array(A).fill(0);
            }, setBrightness: (z) => {
              w = z;
            }, numPixels: () => A, Color: G, setPixelColor: (z, X, P, H) => {
              z >= 0 && z < A && (_[z] = P === void 0 ? X : G(X, P, H));
            }, ColorHSV: (z, X = 255, P = 255) => {
              let H = (z % 65536 + 65536) % 65536 / 65536 * 6, K = (Pe) => {
                let me = (Pe + H) % 6;
                return Math.round(P - P * X / 255 * Math.max(0, Math.min(me, 4 - me, 1)));
              };
              return G(K(5), K(3), K(1));
            } };
          }
          let p = m[0] ?? 128, f = m[1] ?? 64, y = new Uint8Array(p * f), b = 0, x = 0, v = 1, E = (A, w, _ = 1) => {
            A = Math.round(A), w = Math.round(w), A >= 0 && w >= 0 && A < p && w < f && (y[w * p + A] = _);
          }, $ = (A) => {
            for (let w of A) {
              if (w === `
`) {
                b = 0, x += 8 * v;
                continue;
              }
              let _ = el[w] ?? el["?"];
              for (let G = 0; G < 5; G++) for (let z = 0; z < 7; z++) if (_[G] >> z & 1) for (let X = 0; X < v; X++) for (let P = 0; P < v; P++) E(b + G * v + X, x + z * v + P);
              b += 6 * v;
            }
          }, S = (A, w, _, G, z = 1) => {
            let X = Math.max(Math.abs(_ - A), Math.abs(G - w), 1);
            for (let P = 0; P <= X; P++) E(A + (_ - A) * P / X, w + (G - w) * P / X, z);
          };
          return { $: c, begin: () => 1, clearDisplay: () => {
            y = new Uint8Array(p * f);
          }, display: () => {
            t.oled = y.slice(), t.t += 2e4;
          }, setTextSize: (A) => {
            v = A;
          }, setTextColor: () => 0, setCursor: (A, w) => {
            b = A, x = w;
          }, print: $, println: (A = "") => $(A + `
`), drawPixel: E, drawLine: S, drawRect: (A, w, _, G, z = 1) => {
            S(A, w, A + _ - 1, w, z), S(A, w + G - 1, A + _ - 1, w + G - 1, z), S(A, w, A, w + G - 1, z), S(A + _ - 1, w, A + _ - 1, w + G - 1, z);
          }, fillRect: (A, w, _, G, z = 1) => {
            for (let X = 0; X < G; X++) S(A, w + X, A + _ - 1, w + X, z);
          }, drawCircle: (A, w, _, G = 1) => {
            for (let z = 0; z < 90; z++) E(A + _ * Math.cos(z / 14.3), w + _ * Math.sin(z / 14.3), G);
          } };
        }, u = (c, m) => c.length > 1 ? Array.from({ length: c[0] }, () => u(c.slice(1), m)) : Array(c[0]).fill(m);
        return { get: (c, m) => {
          if (c in Ro) return Ro[c];
          if (c === "Serial") return r;
          if (c === "Wire") return { $: "Wire", begin: () => 1, setClock: () => 0 };
          if (c === "LED_BUILTIN") return t.kind === "uno" ? 13 : t.kind === "esp32" ? 2 : 45;
          let p = c.match(/^A(\d)$/);
          if (p && t.kind === "uno") return 14 + +p[1];
          let f = c.match(/^P([ABC])(\d+)$/);
          if (f && t.kind === "bluepill") return "ABC".indexOf(f[1]) * 16 + +f[2];
          throw new fe(`没有定义过 ${c}`, m);
        }, call: (c, m, p) => {
          if (c in a) return h(c, p);
          let f = l[c];
          if (!f) throw new fe(`仿真器不认识函数 ${c}`, m);
          return f(...p);
        }, on: (c, m, p) => {
          let f = c?.[m];
          if (typeof f != "function") throw new fe(`${c?.$ ?? "它"} 没有 ${m} 这个方法，或仿真器还不支持`, p);
          return f;
        }, make: d, str: i, zeros: u, pad: (c, m) => Array.isArray(c) ? [...c, ...Array(Math.max(0, m - c.length)).fill(0)] : c, size: (c) => Array.isArray(c) ? c.length : 1, idx: (c, m, p) => {
          if (m < 0 || m >= c.length) throw new fe(`数组越界：下标 ${m}，但只有 ${c.length} 个元素。真实的板子不会提醒你，会读到乱七八糟的内容`, p);
          return m;
        }, i16: (c) => Math.trunc(c) << 16 >> 16, div: (c, m, p) => {
          if (!m) throw new fe("除数是 0", p);
          return Math.trunc(c / m);
        }, min: Math.min, max: Math.max, abs: Math.abs, sq: (c) => c * c, constrain: (c, m, p) => Math.min(p, Math.max(m, c)), attachInterrupt: (c, m, p) => {
          let f = s(c);
          t.irq.set(f, { f: m, m: p }), t.lastLv.set(f, t.read(f));
        } };
      }
    }, el = Object.fromEntries('  0,0,0,0,0;! 0,0,95,0,0;" 0,7,0,7,0;# 20,127,20,127,20;% 35,19,8,100,98;( 0,28,34,65,0;) 0,65,34,28,0;* 20,8,62,8,20;+ 8,8,62,8,8;- 8,8,8,8,8;. 0,96,96,0,0;/ 32,16,8,4,2;0 62,81,73,69,62;1 0,66,127,64,0;2 66,97,81,73,70;3 33,65,69,75,49;4 24,20,18,127,16;5 39,69,69,69,57;6 60,74,73,73,48;7 1,113,9,5,3;8 54,73,73,73,54;9 6,73,73,41,30;: 0,54,54,0,0;< 8,20,34,65,0;= 20,20,20,20,20;> 0,65,34,20,8;? 2,1,81,9,6;A 126,17,17,17,126;B 127,73,73,73,54;C 62,65,65,65,34;D 127,65,65,34,28;E 127,73,73,73,65;F 127,9,9,9,1;G 62,65,73,73,122;H 127,8,8,8,127;I 0,65,127,65,0;J 32,64,65,63,1;K 127,8,20,34,65;L 127,64,64,64,64;M 127,2,12,2,127;N 127,4,8,16,127;O 62,65,65,65,62;P 127,9,9,9,6;Q 62,65,81,33,94;R 127,9,25,41,70;S 70,73,73,73,49;T 1,1,127,1,1;U 63,64,64,64,63;V 31,32,64,32,31;W 63,64,56,64,63;X 99,20,8,20,99;Y 7,8,112,8,7;Z 97,81,73,69,67;a 32,84,84,84,120;b 127,72,68,68,56;c 56,68,68,68,32;d 56,68,68,72,127;e 56,84,84,84,24;f 8,126,9,1,2;g 12,82,82,82,62;h 127,8,4,4,120;i 0,68,125,64,0;j 32,64,68,61,0;k 127,16,40,68,0;l 0,65,127,64,0;m 124,4,24,4,120;n 124,8,4,4,120;o 56,68,68,68,56;p 124,20,20,20,8;q 8,20,20,24,124;r 124,8,4,4,8;s 72,84,84,84,32;t 4,63,68,64,32;u 60,64,64,32,124;v 28,32,64,32,28;w 60,64,48,64,60;x 68,40,16,40,68;y 12,80,80,80,60;z 68,100,84,76,68'.split(";").map((n) => [n[0], n.slice(2).split(",").map(Number)]));
    var $r = 660, Nr = 470, Ja = ["VBAT", "PC13", "PC14", "PC15", "PA0", "PA1", "PA2", "PA3", "PA4", "PA5", "PA6", "PA7", "PB0", "PB1", "PB10", "PB11", "RST", "3V3.2", "GND.2", "GND.3"], Za = ["3V3.1", "GND.1", "5V", "PB9", "PB8", "PB7", "PB6", "PB5", "PB4", "PB3", "PA15", "PA12", "PA11", "PA10", "PA9", "PA8", "PB15", "PB14", "PB13", "PB12"], Y3 = (n) => {
      let t = window;
      t.__ino = null;
      let s = document.createElement("script");
      return s.textContent = `window.__ino=(function(){${n}})()`, document.head.appendChild(s), s.remove(), t.__ino;
    };
    function J3() {
      let n = document.createElement("div"), t = (i) => 16 + i * 11.2;
      n.style.cssText = "width:106px;height:250px";
      let s = (i, o, r, l) => i.map((a, h) => `<rect x="${o - 3.4}" y="${t(h) - 3.4}" width="6.800" height="6.800" fill="#d8b64a"/><circle cx="${o}" cy="${t(h)}" r="1.900" fill="#333"/><text x="${r}" y="${t(h) + 2.4}" text-anchor="${l}">${a.replace(/^P/, "").replace(/\.\d$/, "")}</text>`).join("");
      return n.innerHTML = `<svg width="106" height="250" viewBox="0 0 106 250" style="display:block;font:6.400px sans-serif;fill:#fff"><rect width="106" height="250" rx="5" fill="#1f5fae"/>${s(Ja, 7, 13, "start")}${s(Za, 99, 93, "end")}<rect x="33" y="96" width="40" height="40" rx="2" fill="#23262b" transform="rotate(45 53 116)"/><text x="53" y="114" text-anchor="middle">STM32</text><text x="53" y="122" text-anchor="middle">F103C8</text><rect x="42" y="231" width="22" height="19" rx="2" fill="#c9cdd3"/><rect x="38" y="28" width="30" height="9" fill="#efe9c8"/><circle cx="53" cy="205" r="6" fill="#ddd"/><circle cx="53" cy="205" r="3.500" fill="#555"/><rect x="36" y="60" width="7" height="4" fill="#7a1f1f"/><text x="36" y="58">PWR</text><rect class="l13" x="62" y="60" width="7" height="4" fill="#3b4a3b"/><text x="60" y="58">PC13</text></svg>`, n.pinInfo = [...Ja.map((i, o) => ({ name: i, x: 7, y: t(o) })), ...Za.map((i, o) => ({ name: i, x: 99, y: t(o) }))], n;
    }
    var Z3 = { uno: "wokwi-arduino-uno", esp32: "wokwi-esp32-devkit-v1", bluepill: "" }, Qa = ["#1f8f3a", "#1b66d2", "#e08a00", "#8a3fc0", "#0a9aa6", "#b5651d"], Q3 = (n) => n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(#\w+)|\b(void|int|long|float|double|bool|boolean|byte|char|const|static|unsigned|volatile|enum|if|else|for|while|do|switch|case|default|break|continue|return|true|false|String|HIGH|LOW|INPUT|OUTPUT|INPUT_PULLUP|INPUT_ANALOG|Servo|DHT|LiquidCrystal_I2C|Adafruit_\w+)\b|\b(\d[\w.]*)\b|\b(\w+)(?=\()/g, (t, s, i, o, r, l, a) => `<i class="${s ? "c" : i ? "q" : o ? "p" : r ? "k" : l ? "n" : "f"}">${t}</i>`);
    function Cr({ id: n }) {
      let t = H0.find((s) => s.id === n) ?? H0[0];
      return e.createElement(R3, { key: t.id, b: t });
    }
    function R3({ b: n }) {
      let { go: t } = Se(), [s, i] = Z("ino", {}), o = s[n.id] ?? n.src, r = (0, Me.useRef)(null), l = (0, Me.useRef)(null), a = (0, Me.useRef)(/* @__PURE__ */ new Map()), h = (0, Me.useRef)(null), d = (0, Me.useRef)(null), [u, c] = (0, Me.useState)(false), [m, p] = (0, Me.useState)(null), [f, y] = (0, Me.useState)({ t: 0, sp: 100, serial: "", line: 0 }), [b, x] = (0, Me.useState)(""), [v, E] = (0, Me.useState)(false), [$, S] = (0, Me.useState)(1), [A, w] = (0, Me.useState)([]), [_, G] = (0, Me.useState)(""), [z, X] = (0, Me.useState)("code"), [P, H] = (0, Me.useState)({}), [K, Pe] = (0, Me.useState)(false), me = (0, Me.useRef)(null), k = (0, Me.useMemo)(() => {
        let M = 0;
        return n.parts.flatMap((L) => Object.entries(L.pins).map(([U, se]) => ({ k: L.id + U, p: L, a: U, to: se, c: /^GND/.test(se) ? "#222" : /^(5V|3V3|3\.3|VIN)/.test(se) ? "#d02b20" : Qa[M++ % Qa.length] })));
      }, [n]);
      (0, Me.useEffect)(() => {
        let M = true, L = r.current, U = a.current;
        Promise.resolve().then(() => (Ya(), Ka)).then(async () => {
          if (!M) return;
          L.replaceChildren(), U.clear();
          let J = (ne, ye, Ae, _e) => {
            ye.style.position = "absolute", ye.style.left = Ae + "px", ye.style.top = _e + "px", L.appendChild(ye), U.set(ne, ye);
          };
          J("$", n.kind === "bluepill" ? J3() : document.createElement(Z3[n.kind]), n.bx, n.by);
          for (let ne of n.parts) {
            let ye = document.createElement("wokwi-" + ne.type);
            for (let [Ae, _e] of Object.entries(ne.a ?? {})) ["value", "temp", "hum", "cm", "pull"].includes(Ae) || (ye[Ae] = _e);
            ne.type === "potentiometer" && (ye.min = 0, ye.max = 1023, ye.value = Math.round(+(ne.a?.value ?? 0) * 1023), ye.addEventListener("input", (Ae) => C(ne.id, +Ae.detail / 1023))), ne.type === "pushbutton" && (ye.addEventListener("button-press", () => C(ne.id, 1)), ye.addEventListener("button-release", () => C(ne.id, 0))), J(ne.id, ye, ne.x, ne.y);
          }
          if (await Promise.all([...U.values()].map((ne) => ne.updateComplete)), !M) return;
          let te = {}, de = (ne, ye) => {
            let Ae = U.get(ne), _e = Ae.pinInfo.find((pe) => pe.name === ye);
            if (!_e) throw new Error(`${ne} 没有引脚 ${ye}`);
            return [parseFloat(Ae.style.left) + _e.x, parseFloat(Ae.style.top) + _e.y];
          };
          w(k.map((ne, ye) => {
            let [Ae, _e] = de("$", ne.to), [pe, be] = de(ne.p.id, ne.a), hn = n.kind === "uno" || n.kind === "esp32" ? 201 : 250, dn = _e < n.by + hn / 2, lt = n.kind === "uno" ? dn ? "t" : "b" : Ae > n.bx + 50 ? "r" : "l", mt = te[lt] = (te[lt] ?? 0) + 1, r2 = 7, Dr = ne.p.type === "lcd1602" ? -1 : 0, Ds = Math.max(n.bx + (n.kind === "uno" ? 274 : 106) + 8 + ye * r2, 0), d1 = !Dr && be > (U.get(ne.p.id).offsetHeight || 60) * 0.55 + ne.p.y, pn;
            if (Dr) {
              let mn = _e - 10 - mt * 5;
              pn = `M${Ae} ${_e}V${mn}H${pe - 8 - ye * 6}V${be}H${pe}`;
            } else {
              let mn = d1 ? be + 10 + ye % 5 * 6 : be;
              if (n.kind === "uno") {
                let Ps = dn ? _e - 8 - mt * 6 : _e + 8 + mt * 6;
                pn = `M${Ae} ${_e}V${Ps}H${Ds}V${mn}H${pe}` + (d1 ? `V${be}` : "");
              } else if (lt === "r") pn = `M${Ae} ${_e}H${Ds}V${mn}H${pe}` + (d1 ? `V${be}` : "");
              else {
                let Ps = n.by - 10 - mt * 6;
                pn = `M${Ae} ${_e}H${Ae - 8 - mt * 6}V${Ps}H${Ds}V${mn}H${pe}` + (d1 ? `V${be}` : "");
              }
            }
            return { d: pn, c: ne.c, k: ne.k };
          })), Pe(true);
        });
        let se = {};
        n.parts.forEach((J) => {
          J.type === "dht22" && (se[J.id + ".t"] = +(J.a?.temp ?? 24), se[J.id + ".h"] = +(J.a?.hum ?? 50)), J.type === "hc-sr04" && (se[J.id] = +(J.a?.cm ?? 60)), (J.type === "photoresistor-sensor" || J.type === "potentiometer") && (se[J.id] = +(J.a?.value ?? 0));
        }), H(se);
        let ue = new ResizeObserver(() => {
          l.current && S(Math.min(1.35, l.current.clientWidth / $r));
        });
        return ue.observe(l.current), () => {
          M = false, ue.disconnect(), h.current = null, d.current?.c.close(), d.current = null;
        };
      }, [n]);
      let C = (M, L) => {
        h.current && (h.current.input[M] = L), H((U) => ({ ...U, [M]: L }));
      }, B = () => {
        try {
          let M = new H1(n.kind, o, n.parts, Y3);
          Object.assign(M.input, P), h.current = M, p(null), c(true), y({ t: 0, sp: 100, serial: "", line: 0 });
        } catch (M) {
          h.current = null, c(false), p({ l: M instanceof fe ? M.line : 0, m: M.message });
        }
      }, V = () => {
        c(false), h.current = null, Q(null, 0), W();
      }, W = () => {
        d.current && (d.current.g.gain.value = 0);
      }, Q = (M, L) => {
        let U = a.current.get("$");
        if (!U) return;
        let se = q0[n.kind].led, ue = M ? M.level(se, L) : 0;
        n.kind === "uno" ? (U.ledPower = !!M, U.led13 = ue > 0.3) : n.kind === "esp32" ? (U.ledPower = !!M, U.led1 = ue > 0.3) : U.querySelector(".l13")?.setAttribute("fill", M && !ue && M.pin("PC13").mode === 1 ? "#66ff7a" : "#3b4a3b");
        for (let J of n.parts) {
          let te = a.current.get(J.id);
          if (J.type === "led") {
            let de = M ? J.pins.A === se ? ue : M.level(J.pins.A, L) : 0;
            te.value = de > 0.01, te.brightness = Math.min(1, 0.15 + de * 0.85);
          }
          if (J.type === "servo" && (te.angle = M?.servo.get(J.pins.PWM) ?? 0), J.type === "buzzer" && (te.hasSignal = !!M?.tone.has(J.pins[1])), J.type === "lcd1602" && (te.text = M?.lcd ? M.lcd.rows.join(`
`) : "", te.backlight = !!M?.lcd?.light), J.type === "led-ring" && (M?.pix.length ? M.pix : Array(16).fill(0)).forEach((de, ne) => te.setPixel?.(ne, { r: (de >> 16) / 255, g: (de >> 8 & 255) / 255, b: (de & 255) / 255 })), J.type === "ssd1306") {
            let de = new ImageData(128, 64);
            M?.oled && M.oled.forEach((ne, ye) => {
              de.data.set(ne ? [170, 225, 255, 255] : [0, 0, 0, 255], ye * 4);
            }), te.imageData = de, te.redraw?.();
          }
          J.type === "photoresistor-sensor" && (te.ledPower = !!M);
        }
      };
      (0, Me.useEffect)(() => {
        if (!u) return;
        let M = 0, L = performance.now(), U = 0, se = 0, ue = 0, J = (te) => {
          let de = h.current;
          if (!de) return;
          let ne = Math.min(60, te - L);
          L = te;
          let ye = de.run(ne * 1e3);
          Q(de, ye), se += ye, ue += ne;
          let Ae = [...de.tone.values()][0];
          if (d.current && (d.current.g.gain.value = Ae ? 0.04 : 0, Ae && (d.current.o.frequency.value = Ae)), te - U > 90 && (y({ t: de.t / 1e6, sp: ue ? Math.round(se / 10 / ue) : 100, serial: de.serial, line: de.line }), U = te, ue > 1500 && (se *= 0.5, ue *= 0.5)), de.err) {
            let _e = de.err.match(/^第 (\d+) 行：(.*)$/);
            p({ l: _e ? +_e[1] : 0, m: _e ? _e[2] : de.err }), y({ t: de.t / 1e6, sp: 0, serial: de.serial, line: de.line }), c(false), W();
            return;
          }
          M = requestAnimationFrame(J);
        };
        return M = requestAnimationFrame(J), () => cancelAnimationFrame(M);
      }, [u]), (0, Me.useEffect)(() => {
        me.current && (me.current.scrollTop = me.current.scrollHeight);
      }, [f.serial]);
      let Ne = (M) => {
        i((L) => ({ ...L, [n.id]: M })), p(null);
      }, Ue = o.split(`
`).length, ot = m?.l || (u ? f.line : 0), h1 = (M) => `${String(Math.floor(M / 60)).padStart(2, "0")}:${(M % 60).toFixed(2).padStart(5, "0")}`, Ft = () => {
        if (v) {
          W(), E(false);
          return;
        }
        if (!d.current) {
          let M = new AudioContext(), L = M.createOscillator(), U = M.createGain();
          L.type = "square", U.gain.value = 0, L.connect(U).connect(M.destination), L.start(), d.current = { c: M, o: L, g: U };
        }
        E(true);
      }, Vt = (M, L, U, se, ue, J, te = 1) => e.createElement("label", { key: M, className: "knob" }, e.createElement("span", null, L), e.createElement("input", { type: "range", min: U, max: se, step: ue, value: (P[M] ?? 0) * te, onChange: (de) => {
        C(M, +de.target.value / te);
        let ne = a.current.get(M);
        ne && n.parts.find((ye) => ye.id === M)?.type === "potentiometer" && (ne.value = Math.round(+de.target.value / te * 1023));
      } }), e.createElement("b", null, Math.round((P[M] ?? 0) * te * 10) / 10, J));
      return e.createElement("div", { className: "bench" }, e.createElement("header", { className: "bn-top" }, e.createElement("label", null, e.createElement("span", null, "项目"), e.createElement("select", { value: n.id, onChange: (M) => t("/sim/" + M.target.value) }, ["bluepill", "uno", "esp32"].map((M) => e.createElement("optgroup", { key: M, label: q0[M].n }, H0.filter((L) => L.kind === M).map((L) => e.createElement("option", { key: L.id, value: L.id }, L.n)))))), e.createElement("p", null, n.one), e.createElement(D, { to: "/sim", className: "btn" }, "固件仿真台"), e.createElement(D, { to: "/sim/lab", className: "btn" }, "信号实验")), e.createElement("div", { className: "bn-main" }, e.createElement("section", { className: "bn-l", "aria-label": "代码" }, e.createElement("div", { className: "bn-tabs", role: "tablist" }, [["code", "sketch.ino"], ["wire", "接线表"], ["try", "参数说明"]].map(([M, L]) => e.createElement("button", { key: M, role: "tab", "aria-selected": z === M, onClick: () => X(M) }, L)), s[n.id] !== void 0 && s[n.id] !== n.src && e.createElement("button", { className: "rst", onClick: () => {
        i((M) => {
          let L = { ...M };
          return delete L[n.id], L;
        }), p(null);
      } }, "还原代码")), z === "code" && e.createElement("div", { className: "ed" }, e.createElement("pre", { className: "gut", "aria-hidden": "true" }, Array.from({ length: Ue }, (M, L) => L + 1).join(`
`)), e.createElement("div", { className: "ed-in", style: { height: Ue * 21 + 24 } }, ot > 0 && e.createElement("i", { className: m ? "ln-bad" : "ln-now", style: { top: (ot - 1) * 21 + 10 } }), e.createElement("pre", { "aria-hidden": "true", dangerouslySetInnerHTML: { __html: Q3(o) + `
` } }), e.createElement("textarea", { "aria-label": "Arduino 代码", spellCheck: false, wrap: "off", value: o, onChange: (M) => Ne(M.target.value), onKeyDown: (M) => {
        if (M.key === "Tab" && !M.shiftKey) {
          M.preventDefault();
          let L = M.currentTarget, U = L.selectionStart;
          Ne(o.slice(0, U) + "  " + o.slice(L.selectionEnd)), requestAnimationFrame(() => L.setSelectionRange(U + 2, U + 2));
        }
        M.key === "Enter" && (M.ctrlKey || M.metaKey) && (M.preventDefault(), B());
      } }))), z === "wire" && e.createElement("div", { className: "bn-doc" }, e.createElement("p", null, "把鼠标放到一行上，右边对应的线会变粗。先接地，再接电源，最后接信号。"), e.createElement("table", null, e.createElement("thead", null, e.createElement("tr", null, e.createElement("th", null, "元件"), e.createElement("th", null, "脚"), e.createElement("th", null, "接到板子"), e.createElement("th", null, "线色"))), e.createElement("tbody", null, k.map((M) => e.createElement("tr", { key: M.k, className: _ === M.k ? "on" : "", onPointerEnter: () => G(M.k), onPointerLeave: () => G("") }, e.createElement("td", null, ec[M.p.type], M.p.a?.color ? `（${tc[String(M.p.a.color)] ?? ""}）` : ""), e.createElement("td", null, nc[M.a] ?? M.a), e.createElement("td", null, e.createElement("b", null, M.to.replace(/\.\d$/, ""))), e.createElement("td", null, e.createElement("i", { style: { background: M.c } })))))), e.createElement("h3", null, "为什么这样接"), e.createElement("ul", null, n.why.map((M) => e.createElement("li", { key: M }, M)))), z === "try" && e.createElement("div", { className: "bn-doc" }, e.createElement("h3", null, "改一改，再点运行"), e.createElement("ol", null, n.tryit.map((M) => e.createElement("li", { key: M }, M))), e.createElement(oe, { className: "btn", text: `这是我在仿真器里的 Arduino 代码（${q0[n.kind].n}）。我想做到：${n.tryit[0]}。
请先不要给完整代码，告诉我要改哪一行、为什么，再给我一个能验证的办法。

${o}` }, "复制给 AI 陪练"), e.createElement("p", { className: "hint" }, "支持变量、数组、函数、循环、switch、enum、String 和常用库；不支持指针、struct 和自己写的类。时间按语句估算，不是逐条指令仿真，微秒级的时序以真板子为准。")), m && e.createElement("p", { className: "bn-err", role: "alert" }, m.l ? e.createElement("button", { onClick: () => {
        X("code");
      } }, "第 ", m.l, " 行") : null, m.m)), e.createElement("section", { className: "bn-r", "aria-label": "仿真" }, e.createElement("div", { className: "bn-bar" }, u ? e.createElement(e.Fragment, null, e.createElement("button", { className: "run stop", onClick: V, "aria-label": "停止" }, e.createElement("i", null)), e.createElement("button", { className: "run re", onClick: B, "aria-label": "重新开始" }, "↻")) : e.createElement("button", { className: "run", onClick: B, disabled: !K, "aria-label": "运行" }, e.createElement("i", null)), e.createElement("span", { className: "clk", role: "timer" }, u || f.t ? h1(f.t) : "点绿色按钮运行"), u && e.createElement("span", { className: "sp" }, Math.min(100, f.sp), "%"), n.parts.some((M) => M.type === "buzzer") && e.createElement("button", { className: "link", "aria-pressed": v, onClick: Ft }, v ? "关掉声音" : "打开声音")), e.createElement("div", { className: "bstage", ref: l, style: { height: Nr * $ } }, e.createElement("div", { style: { width: $r, height: Nr, transform: `scale(${$})`, transformOrigin: "0 0", position: "relative" } }, e.createElement("div", { ref: r }), e.createElement("svg", { className: "wires", width: $r, height: Nr, "aria-hidden": "true" }, A.map((M) => e.createElement("g", { key: M.k, className: _ === M.k ? "on" : "" }, e.createElement("path", { d: M.d, stroke: "#fff", strokeWidth: "5" }), e.createElement("path", { d: M.d, stroke: M.c, strokeWidth: "2.600" })))), n.parts.filter((M) => M.label).map((M) => e.createElement("span", { key: M.id, className: "plab", style: { left: M.x - 14, top: M.y - 18 } }, M.label)))), n.parts.some((M) => ["dht22", "hc-sr04", "photoresistor-sensor", "potentiometer"].includes(M.type)) && e.createElement("div", { className: "knobs" }, n.parts.flatMap((M) => M.type === "dht22" ? [Vt(M.id + ".t", "温度", -10, 50, 0.5, "°C"), Vt(M.id + ".h", "湿度", 0, 100, 1, "%")] : M.type === "hc-sr04" ? [Vt(M.id, "障碍物距离", 2, 450, 1, " cm")] : M.type === "photoresistor-sensor" ? [Vt(M.id, "光线", 0, 100, 1, "%", 100)] : M.type === "potentiometer" ? [Vt(M.id, "旋钮", 0, 100, 1, "%", 100)] : [])), e.createElement("div", { className: "ser" }, e.createElement("p", null, e.createElement("b", null, "串口监视器"), f.serial && e.createElement("button", { className: "link", onClick: () => {
        h.current && (h.current.serial = ""), y((M) => ({ ...M, serial: "" }));
      } }, "清空")), e.createElement("pre", { ref: me, tabIndex: 0, "aria-live": "off" }, f.serial || (u ? "" : "Serial.println 打印的内容会出现在这里")), e.createElement("div", { className: "ser-in" }, e.createElement("input", { "aria-label": "发送到串口", value: b, placeholder: "输入后回车发送", onChange: (M) => x(M.target.value), onKeyDown: (M) => {
        M.key === "Enter" && h.current && b && (h.current.rx.push(...[...b + `
`].map((L) => L.charCodeAt(0) & 255)), x(""));
      } }))))));
    }
    var ec = { led: "发光二极管", pushbutton: "按键", potentiometer: "旋钮", servo: "舵机", buzzer: "蜂鸣器", dht22: "DHT22 温湿度", "hc-sr04": "HC-SR04 超声波", lcd1602: "LCD1602 屏幕", ssd1306: "OLED 屏幕", "led-ring": "彩色灯环", "photoresistor-sensor": "光敏模块" }, tc = { red: "红", green: "绿", yellow: "黄", white: "白", blue: "蓝", black: "黑" }, nc = { A: "长脚（正极）", C: "短脚（负极）", "1.l": "左上脚", "2.l": "左下脚", 1: "正极", 2: "负极", AO: "模拟输出 AO", SIG: "中间脚 SIG", DATA: "DATA（SDA）", CLK: "CLK（SCL）" };
    g();
    var Ze = ie(le());
    var { tracks: Sr } = j.course, sc = Sr.reduce((n, t) => n + dt(t).length, 0), a1 = [{ "img": "hw_uno", "cap": "Arduino UNO 开发板", "to": "/hw/uno", "key": "white" }, { "img": "lab_reduce_dim", "cap": "手写数字的降维投影", "to": "/lab/reduce_dim", "key": "white" }, { "img": "metwave", "cap": "葛饰北斋《神奈川冲浪里》", "to": "/art/wave", "key": "none" }, { "img": "artshower", "cap": "歌川广重《大桥安宅骤雨》", "to": "/art/shower", "key": "none" }], ic = [{ "v": "clip_traffic", "h": "Arduino 交通灯控制", "p": "信号灯的切换顺序与程序中的引脚状态、延时参数相对应。", "to": "/sim/uno-traffic", "go": "查看控制程序" }, { "v": "clip_oled", "h": "ESP32 与 OLED 显示", "p": "开发板读取光照传感器的采样值。显示屏上的曲线随输入变化。", "to": "/sim/esp32-oled", "go": "查看接线与程序" }, { "v": "clip_game", "h": "Canvas 平台跳跃", "p": "范例工程中可以查看按键输入、碰撞检测、运动更新和画面绘制的实现。", "to": "/x/canvas-game", "go": "查看游戏源码" }], rc = `attribute vec3 a;attribute vec3 ca;attribute vec3 b;attribute vec3 cb;attribute float r;uniform float m,t,px,asp;uniform vec2 p;uniform float hold,ox;varying vec3 c;varying float al;
void main(){float d=clamp(m*1.7-r*.7,0.,1.);d=d*d*(3.-2.*d);vec3 q=mix(a,b,d);float s=sin(3.14159*d);float g=r*6.283+t*.25;q.xy+=s*vec2(cos(g+q.y*3.),sin(g*1.3+q.x*3.))*(.16+.5*r);q.z+=s*(r-.5)*1.6;q.z+=sin(t*.6+q.x*2.2+r*6.)*.02;
float yw=p.x*.22,pt=-p.y*.16;q.xz=mat2(cos(yw),-sin(yw),sin(yw),cos(yw))*q.xz;q.yz=mat2(cos(pt),-sin(pt),sin(pt),cos(pt))*q.yz;float w=1./(2.1-q.z);vec2 o=q.xy*w*2.1;o.x+=ox;vec2 e=o*vec2(1.,1.)-p*vec2(asp,1.);float l=length(e);o+=normalize(e+1e-4)*hold*.16*exp(-l*l*9.);
gl_Position=vec4(o.x/asp,o.y,0.,1.);gl_PointSize=px*w*2.1*(1.+s*1.4);c=mix(ca,cb,d);al=1.-s*.35;}`, oc = "precision mediump float;varying vec3 c;varying float al;void main(){vec2 u=gl_PointCoord-.5;float d=dot(u,u);if(d>.25)discard;gl_FragColor=vec4(c,al*smoothstep(.25,.12,d));}";
    async function lc(n, t, s) {
      let i = new Image();
      i.src = n, await i.decode();
      let o = 340, r = Math.round(i.height / i.width * o), l = document.createElement("canvas");
      l.width = o, l.height = r;
      let a = l.getContext("2d", { willReadFrequently: true });
      a.drawImage(i, 0, 0, o, r);
      let h = a.getImageData(0, 0, o, r).data, d = [];
      for (let f = 0; f < o * r; f++) {
        let y = h[f * 4], b = h[f * 4 + 1], x = h[f * 4 + 2], v = Math.max(y, b, x), E = Math.min(y, b, x);
        (t === "white" ? E < 226 || v - E > 22 : v > 14) && d.push(f);
      }
      let u = new Float32Array(s * 6), c = 1.62 / Math.max(r, o * 0.62), m = 7, p = () => (m = m * 16807 % 2147483647) / 2147483647;
      for (let f = 0; f < s; f++) {
        let y = d[Math.floor((f + p()) / s * d.length)] ?? 0, b = y % o, x = y / o | 0, v = h[y * 4] / 255, E = h[y * 4 + 1] / 255, $ = h[y * 4 + 2] / 255, S = v * 0.3 + E * 0.59 + $ * 0.11, A = 1 + Math.max(0, 0.42 - S) * 1.5;
        u.set([(b + p() - o / 2) * c, -(x + p() - r / 2) * c, (S - 0.5) * 0.34, Math.min(1, v * A + 0.03), Math.min(1, E * A + 0.03), Math.min(1, $ * A + 0.04)], f * 6);
      }
      return u;
    }
    function ac({ scene: n, onReady: t }) {
      let s = (0, Ze.useRef)(null), i = (0, Ze.useRef)(n), { shot: o } = ae();
      return i.current = n, (0, Ze.useEffect)(() => {
        let r = s.current, l = r.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: false });
        if (!l) {
          t(false);
          return;
        }
        let a = true, h = 0, d = innerWidth < 760, u = d ? 16e3 : 38e3, c = matchMedia("(prefers-reduced-motion: reduce)").matches, m = new AbortController();
        return Promise.all(a1.map((p) => lc(o(p.img), p.key, u))).then((p) => {
          if (!a) return;
          let f = (C, B) => {
            let V = l.createShader(C);
            return l.shaderSource(V, B), l.compileShader(V), V;
          }, y = l.createProgram();
          if (l.attachShader(y, f(l.VERTEX_SHADER, rc)), l.attachShader(y, f(l.FRAGMENT_SHADER, oc)), l.linkProgram(y), !l.getProgramParameter(y, l.LINK_STATUS)) {
            t(false);
            return;
          }
          l.useProgram(y);
          let b = p.map((C) => {
            let B = l.createBuffer();
            return l.bindBuffer(l.ARRAY_BUFFER, B), l.bufferData(l.ARRAY_BUFFER, C, l.STATIC_DRAW), B;
          }), x = l.createBuffer(), v = (C) => l.getAttribLocation(y, C), E = (C) => l.getUniformLocation(y, C);
          l.bindBuffer(l.ARRAY_BUFFER, x), l.bufferData(l.ARRAY_BUFFER, Float32Array.from({ length: u }, () => Math.random()), l.STATIC_DRAW), l.enableVertexAttribArray(v("r")), l.vertexAttribPointer(v("r"), 1, l.FLOAT, false, 0, 0);
          let $ = (C, B, V) => {
            l.bindBuffer(l.ARRAY_BUFFER, b[C]);
            for (let [W, Q] of [[B, 0], [V, 12]]) l.enableVertexAttribArray(v(W)), l.vertexAttribPointer(v(W), 3, l.FLOAT, false, 24, Q);
          };
          l.enable(l.BLEND), l.blendFunc(l.SRC_ALPHA, l.ONE_MINUS_SRC_ALPHA);
          let S = 0, A = 0, w = c ? 1 : 0, _ = 0, G = 0, z = 0, X = 0, P = 0, H = 0, K = performance.now(), Pe = 0;
          $(1, "a", "ca"), S = 1, $(0, "b", "cb");
          let me = () => {
            let C = Math.min(devicePixelRatio || 1, 2);
            r.width = r.clientWidth * C, r.height = r.clientHeight * C, l.viewport(0, 0, r.width, r.height);
          };
          let ro2 = new ResizeObserver(me);
          ro2.observe(r), m.signal.addEventListener("abort", () => ro2.disconnect(), { once: true }), me(), addEventListener("pointermove", (C) => {
            let B = r.getBoundingClientRect();
            _ = (C.clientX - B.left) / B.width * 2 - 1, G = -((C.clientY - B.top) / B.height * 2 - 1), H = C.pointerType === "mouse" && Math.abs(G) < 1 ? 1 : 0;
          }, { signal: m.signal }), t(true);
          let k = (C) => {
            if (h = requestAnimationFrame(k), r.getBoundingClientRect().bottom < 0 || document.hidden) {
              K = C;
              return;
            }
            let B = Math.min(0.05, (C - K) / 1e3);
            K = C, Pe += c ? 0 : B, w >= 1 && i.current !== A && (S = A, A = i.current, $(S, "a", "ca"), $(A, "b", "cb"), w = 0), w = c ? 1 : Math.min(1, w + B / 1.9), z += (_ - z) * 0.06, X += (G - X) * 0.06, P += (H - P) * 0.08;
            let V = r.width / r.height;
            l.clearColor(0, 0, 0, 0), l.clear(l.COLOR_BUFFER_BIT), l.uniform1f(E("m"), w), l.uniform1f(E("t"), Pe), l.uniform1f(E("asp"), V), l.uniform1f(E("ox"), V > 1.25 ? V * 0.4 : 0), l.uniform1f(E("px"), r.height / 178 * (d ? 1.15 : 1)), l.uniform2f(E("p"), z, X), l.uniform1f(E("hold"), c ? 0 : P), l.drawArrays(l.POINTS, 0, u);
          };
          h = requestAnimationFrame(k);
        }).catch(() => a && t(false)), () => {
          a = false, cancelAnimationFrame(h), m.abort(), l.getExtension("WEBGL_lose_context")?.loseContext();
        };
      }, []), e.createElement("canvas", { ref: s, className: "dust", "aria-hidden": "true" });
    }
    function cc({ c: n, i: t }) {
      let { shot: s } = ae(), i = (0, Ze.useRef)(null), o = (0, Ze.useRef)(null);
      return (0, Ze.useEffect)(() => {
        let r = i.current, l = matchMedia("(prefers-reduced-motion: reduce)").matches, a = new IntersectionObserver(([c]) => {
          o.current && (c.isIntersecting && !l ? o.current.play().catch(() => {
          }) : o.current.pause());
        }, { threshold: 0.25 });
        if (a.observe(r), l) return () => a.disconnect();
        let h = 0, d = () => {
          h = 0;
          let c = r.getBoundingClientRect(), m = Math.max(0, Math.min(1, 1 - (c.top - innerHeight * 0.12) / (innerHeight * 0.85)));
          r.style.setProperty("--k", String(m));
        }, u = () => {
          h || (h = requestAnimationFrame(d));
        };
        return d(), addEventListener("scroll", u, { passive: true }), () => {
          a.disconnect(), removeEventListener("scroll", u), cancelAnimationFrame(h);
        };
      }, []), e.createElement("section", { className: "clip" + (t % 2 ? " flip" : ""), ref: i }, e.createElement("div", { className: "clip-v" }, e.createElement("video", { ref: o, src: s(n.v), muted: true, loop: true, playsInline: true, preload: "auto", "aria-label": n.h + "的实际录屏" })), e.createElement("div", { className: "clip-t" }, e.createElement("h2", null, n.h), e.createElement("p", null, n.p), e.createElement(D, { to: n.to }, n.go)));
    }
    function Er() {
      let { shot: n } = ae(), [t, s] = (0, Ze.useState)(0), [i, o] = (0, Ze.useState)(null), [r, l] = (0, Ze.useState)(""), a = (0, Ze.useRef)(null);
      return (0, Ze.useEffect)(() => {
        if (i === null || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let h = setTimeout(() => s((d) => (d + 1) % a1.length), 5600);
        return () => clearTimeout(h);
      }, [t, i]), e.createElement("div", { className: "land" }, e.createElement("section", { className: "l-hero" }, i !== false && e.createElement(ac, { scene: t, onReady: o }), i === false && e.createElement(Editorial.SoftLanding, { scene: t, items: a1, shot: n, sample: lc }), e.createElement("div", { className: "l-t" }, e.createElement("h1", null, "V-CSDN"), e.createElement("p", null, Sr.length, " 个方向 · ", sc, " 课 · ", j.articles.filter((h) => h.kind === "example").length, " 个范例工程"), e.createElement("div", null, e.createElement(D, { to: "/learn", className: "l-b" }, "看全部课程"), e.createElement(D, { to: "/sim", className: "l-b line2" }, "打开仿真台"), e.createElement(D, { to: "/columns", className: "l-b line2" }, "专栏索引"))), e.createElement("div", { className: "l-cap" }, e.createElement(D, { to: a1[t].to }, a1[t].cap), e.createElement("div", { role: "group", "aria-label": "切换画面" }, a1.map((h, d) => e.createElement("button", { key: d, "aria-label": h.cap, "aria-pressed": d === t, onClick: () => s(d) }))))), ic.map((h, d) => e.createElement(cc, { key: h.v, c: h, i: d })), e.createElement(Editorial.LandingShelf, { D }), e.createElement("section", { className: "l-list", onPointerMove: (h) => {
        a.current && (a.current.style.transform = `translate(${h.clientX}px,${h.clientY}px)`);
      }, onPointerLeave: () => l("") }, e.createElement("h2", null, "课程目录"), e.createElement("ul", null, Sr.map((h) => e.createElement("li", { key: h.id, onPointerEnter: () => l(h.id) }, e.createElement(D, { to: "/learn/" + h.id }, e.createElement("b", null, h.n), e.createElement("span", null, h.stages[0].n.replace(/^\d+ /, "")), e.createElement("em", null, dt(h).length, " 课 / ", zn(h), " 小时"))))), e.createElement("div", { className: "l-pre" + (r ? " on" : ""), ref: a, "aria-hidden": "true" }, r && e.createElement("img", { src: n(Mn[r]), alt: "" }))), e.createElement("section", { className: "l-end" }, e.createElement(D, { to: "/feed", className: "l-b" }, "浏览文章"), e.createElement(D, { to: "/columns", className: "l-b line2" }, "专栏索引")));
    }
    g();
    var l0 = ie(le());
    var { tracks: cn, src: jt } = j.course, hc = [...new Set(cn.map((n) => n.g))], dc = cn.reduce((n, t) => n + dt(t).length, 0);
    function zr({ id: n }) {
      let t = cn.find((s) => s.id === n);
      return t ? e.createElement(mc, { key: t.id, id: t.id }) : e.createElement(pc, null);
    }
    function Ra(n) {
      let { need: t } = ae(), [s, i] = (0, l0.useState)(false);
      return (0, l0.useEffect)(() => {
        let o = true;
        return i(false), t(n).then(() => o && i(true)), () => {
          o = false;
        };
      }, [n, t]), s;
    }
    var Ms = (n, t) => t.filter((s) => n[s] || n[s.slice(1)]).length;
    function pc() {
      let { shot: n } = ae(), [t] = Ke();
      return e.createElement("div", { className: "lrn" }, e.createElement("header", { className: "lrn-h" }, e.createElement("h1", null, "全部课程"), e.createElement("p", null, cn.length, " 个方向 · ", dc-38, " 节常规课程 · 38 节项目与原著")), e.createElement(Editorial.Preview7,{D,shot:n}),e.createElement(Editorial.Strip, { D }), hc.map((s) => e.createElement("section", { key: s }, e.createElement("h2", null, s), e.createElement("div", { className: "trk" }, cn.filter((i) => i.g === s).map((i) => {
        let o = dt(i), r = Ms(t, o);
        return e.createElement(D, { key: i.id, to: "/learn/" + i.id, className: "tk" }, e.createElement("img", { src: n(Mn[i.id]), alt: "", loading: "lazy" }), e.createElement("div", null, e.createElement("b", null, i.n), e.createElement("p", null, i.d), e.createElement("ol", null, i.stages.slice(0, 7).map((l) => e.createElement("li", { key: l.n }, l.n.replace(/^\d+ /, "")))), e.createElement("span", null, o.length, " 课，约 ", zn(i), " 小时", r > 0 && `，学完 ${r}`), r > 0 && e.createElement("i", { style: { width: r / o.length * 100 + "%" } })));
      })))));
    }
    function mc({ id: n }) {
      let t = cn.find((c) => c.id === n), { shot: s, pic: i } = ae(), o = Ra(n), [r] = Ke(), l = dt(t), a = Ms(r, l), h = l.findIndex((c) => !r[c] && !r[c.slice(1)]), d = [...new Set(l.filter((c) => c[0] !== "@").map((c) => j.course.meta[c].s))], u = 0;
      return e.createElement("div", { className: "lrn trk-p" }, e.createElement("header", { className: "tr-h" }, e.createElement("div", null, e.createElement("p", { className: "crumb" }, e.createElement(D, { to: "/learn" }, "全部课程"), " / ", t.g), e.createElement("h1", null, t.n), e.createElement("p", null, t.d, "。"), e.createElement("p", { className: "nums2" }, e.createElement("b", null, t.stages.length), " 个阶段 ", e.createElement("b", null, l.length), " 课 约 ", e.createElement("b", null, zn(t)), " 小时", a > 0 && e.createElement(e.Fragment, null, " 已学完 ", e.createElement("b", null, a))), e.createElement(D, { className: "btn main big", to: `/l/${t.id}.${Math.max(0, h) + 1}` }, a ? "接着学第 " + (h + 1) + " 课" : "从第一课开始")), e.createElement("img", { src: s(Mn[t.id]), alt: "" })), e.createElement(Editorial.Track7,{D,id:n}),e.createElement(Editorial.Strip, { D, id: n }), e.createElement("nav", { className: "stg", "aria-label": "阶段" }, t.stages.map((c, m) => {
        let p = Ms(r, c.l);
        return e.createElement("a", { key: m, href: "#st" + m, className: p === c.l.length ? "full" : "", onClick: (f) => {
          f.preventDefault(), document.getElementById("st" + m)?.scrollIntoView({ behavior: "smooth" });
        } }, e.createElement("b", null, c.n), e.createElement("span", null, p, " / ", c.l.length));
      })), t.stages.map((c, m) => e.createElement("section", { key: m, id: "st" + m, className: "st" }, e.createElement("h2", null, c.n), c.d && e.createElement("p", null, c.d), e.createElement("ol", null, c.l.map((p) => {
        let f = Re(p), y = ++u, b = j.course.meta[p]?.i, x = p[0] === "@" ? ze.get(p.slice(1)).cover : void 0;
        return e.createElement("li", { key: p, className: r[p] || r[p.slice(1)] ? "ok" : y === h + 1 ? "now" : "" }, e.createElement(D, { to: `/l/${t.id}.${y}` }, e.createElement("em", null, y), e.createElement("span", { className: "lt" }, e.createElement("b", null, f.title), e.createElement("small", null, p.startsWith("ref7-") ? "课内研读 · "+j.course.meta[p].tabCount+" 项" : f.kind === "工程" ? `完整工程，${f.lines} 行代码` : e.createElement(e.Fragment, null, f.words.toLocaleString("en-US"), " 字", f.code > 0 && `，${f.code} 段例子`, f.pics > 0 && `，${f.pics} 张图`))), (b && o || x) && e.createElement("img", { src: b ? i(b) : s(x), alt: "", loading: "lazy" })));
      })))), d.length > 0 && e.createElement("section", { className: "st from" }, e.createElement("h2", null, "教程来源"), e.createElement("p", null, "公开教程及许可见下表。外链资料的访问条件见原站。"), e.createElement("ul", null, d.map((c) => e.createElement("li", { key: c }, e.createElement("a", { href: jt[c].u, target: "_blank", rel: "noreferrer" }, jt[c].n), e.createElement("span", null, jt[c].l), jt[c].mt && e.createElement("span", null, "中文由上游机器翻译"), jt[c].en && e.createElement("span", null, "英文"))))));
    }
    function e2({ at: n, body: t, lesson: s }) {
      let i = Xt(n), [o, r] = Ke(), l = dt(i.t), a = i.id[0] === "@" ? i.id.slice(1) : i.id, [h, d] = (0, l0.useState)(false), u = Ra(i.t.id), c = 0, m = s && ["js"].includes(s.s), p = (0, l0.useMemo)(() => s ? m ? s.html.replace(/<span>(?:js|javascript)<\/span>/g, '<span>JavaScript</span><button type="button" class="rn">运行</button>') : s.html : "", [s, m]);
      (0, l0.useEffect)(() => {
        document.querySelector(".syl [aria-current]")?.scrollIntoView({ block: "nearest" }), Editorial.prefetch(l[i.n]);
      }, [n]);
      let f = e.createElement("nav", { className: "ls-n", "aria-label": "课程翻页" }, i.n > 1 ? e.createElement(D, { to: `/l/${i.t.id}.${i.n - 1}` }, e.createElement("span", null, "上一课"), Re(l[i.n - 2]).title) : e.createElement("i", null), e.createElement("button", { className: o[a] ? "btn" : "btn main", onClick: () => r((y) => ({ ...y, [a]: !y[a] })) }, o[a] ? "已学完，点此取消" : "学完了"), i.n < l.length ? e.createElement(D, { to: `/l/${i.t.id}.${i.n + 1}` }, e.createElement("span", null, "下一课"), Re(l[i.n]).title) : e.createElement(D, { to: "/learn/" + i.t.id }, e.createElement("span", null, "这个方向学完了"), "回到目录"));
      if(!s?.reading7) f=e.createElement(e.Fragment,null,e.createElement(Editorial.Clip,{at:n,title:s?.t||Re(i.id).title,D}),e.createElement(Editorial.Related7,{D,at:n}),f);
      return e.createElement("div", { className: "ls" }, e.createElement("aside", { className: "syl" + (h ? " open" : "") }, e.createElement("button", { className: "syl-b", "aria-expanded": h, onClick: () => d(!h) }, "目录：第 ", i.n, " / ", l.length, " 课"), e.createElement("div", null, e.createElement(D, { to: "/learn/" + i.t.id, className: "syl-t" }, i.t.n), e.createElement("div", { className: "bar" }, e.createElement("i", { style: { width: Ms(o, l) / l.length * 100 + "%" } })), i.t.stages.map((y, b) => e.createElement("div", { key: b }, e.createElement("h3", null, y.n), e.createElement("ol", null, y.l.map((x) => {
        let v = ++c;
        return e.createElement("li", { key: x }, e.createElement(D, { to: `/l/${i.t.id}.${v}`, "aria-current": v === i.n ? "page" : void 0, className: o[x] || o[x.slice(1)] ? "ok" : "" }, Re(x).title.split("：")[0]));
      })))))), e.createElement("div", { className: "ls-m" }, s?.reading7 ? e.createElement("div",{className:"card rv7-article"},e.createElement(Editorial.Reading7,{D,at:n,key:n}),f) : s ? e.createElement("article", { className: "card post" }, e.createElement("p", { className: "crumb" }, i.t.n, " / ", i.t.stages[i.s].n), e.createElement("h1", null, s.t), e.createElement("p", { className: "ls-src" }, "来自 ", e.createElement("a", { href: s.o, target: "_blank", rel: "noreferrer" }, jt[s.s].n), "，", jt[s.s].l, jt[s.s].mt && "，中文由上游机器翻译，个别句子不通顺时请看原文", jt[s.s].en && "，英文原文，没有授权清楚的中文版", m && "。代码可以直接点“运行”", s.html.includes("rn-out real") && "。标着“真实输出”的例子由本站实际运行得到"), s.toc.length > 2 && e.createElement("details", { className: "ls-toc" }, e.createElement("summary", null, "本课目录"), e.createElement("ul", null, s.toc.map((y) => e.createElement("li", { key: y.id, className: "t" + y.level }, e.createElement("button", { onClick: () => document.getElementById(y.id)?.scrollIntoView() }, y.text))))), e.createElement(T0, { key: u ? 1 : 0, html: p }), f) : t && e.createElement(e.Fragment, null, t.files ? e.createElement(On, { id: a, body: t }) : e.createElement(kn, { id: a, body: t }), e.createElement("div", { className: "card ls-w" }, f))));
    }
    var As = window.__D, uc = As.exam, fc = As.labs, gc = As.lessons, c1 = As.articles, Ar = (n) => "#" + (n === "/" ? "home" : n.slice(1).replace("/", "-")), t2 = (n) => {
      let t = n.replace(/^#/, "");
      return !t || t === "home" ? "/" : "/" + t.replace("-", "/");
    }, n2 = /* @__PURE__ */ new Map();
    function yc(n) {
      let t = n2.get(n);
      if (!t) {
        let s = 0;
        t = Promise.all(Array.from({ length: s }, (i, o) => new Promise((r) => {
          let l = document.createElement("script");
          l.src = `packs/${n}-${o + 1}.js`, l.onload = l.onerror = () => r(), document.head.appendChild(l);
        }))).then(() => {
        }), n2.set(n, t);
      }
      return t;
    }
    var s2 = () => Promise.reject(new Error("预览版没有后端")), Mr, xc = () => Promise.resolve(window.THREE), bc = { full: false, submit: s2, published: () => Promise.resolve([]), compose: s2, three: () => Editorial.three(), shot: (n) => n === "unity_scene" ? window.__PICS["295fa13ee7.avif"] : n === "artshower" ? window.__ART[37386] : window.__SHOTS[n], pic: (n) => window.__PICS[n] ?? "", need: (n) => yc(n), exam: () => Editorial.part("exam"), labCode: () => Editorial.part("labs") };
    function vc({ to: n, ...t }) {
      return e.createElement("a", { href: Ar(n), ...t });
    }
    function wc() {
      let [n, t] = (0, zt.useState)(() => t2(location.hash));
      (0, zt.useEffect)(() => {
        let a = () => t(t2(location.hash));
        return addEventListener("hashchange", a), () => removeEventListener("hashchange", a);
      }, []);
      let s = (0, zt.useCallback)((a) => {
        location.hash = Ar(a);
      }, []), i = (0, zt.useMemo)(() => ({ path: n, go: s, href: Ar, Link: vc }), [n, s]), [, o, r] = n.split("/");
      (0, zt.useLayoutEffect)(() => {
        ["atlas", "mind", "graph", "sim"].includes(o) || scrollTo(0, 0);
      }, [n, o]);
      let k = Editorial.routeNeeds(o, r, Xt, ze), [, B] = (0, zt.useState)(0);
      let l = k ? e.createElement(Editorial.Gate, { key: n, need: k, done: () => B((a) => a + 1) }) : Editorial.handles(o, r) ? e.createElement(Editorial.Page, { key: n, route: o, id: r, D, data: j }) : o === "a" && ze.has(r) && c1[r] && !c1[r].files ? e.createElement(kn, { key: r, id: r, body: c1[r] }) : o === "x" ? c1[r]?.files ? e.createElement(On, { key: r, id: r, body: c1[r] }) : e.createElement(Go, null) : o === "c" ? e.createElement(ti, { id: r }) : o === "atlas" ? e.createElement(Rs, { id: r }) : o === "mind" ? e.createElement(Vi, { id: r }) : o === "graph" ? e.createElement(Vs, { id: r }) : o === "sim" ? !r || H0.some((a) => a.id === r) ? e.createElement(Cr, { id: r }) : e.createElement(Js, { id: r === "lab" ? void 0 : r }) : o === "me" ? e.createElement(Bi, null) : o === "make" ? e.createElement(Pi, { id: r }) : o === "map" ? e.createElement(_o, null) : o === "learn" ? e.createElement(zr, { id: r }) : o === "l" && Xt(r) ? e.createElement(e2, { key: r, at: r, lesson: gc[Xt(r).id], body: c1[Xt(r).id.slice(1)] }) : o === "exam" ? e.createElement(Fi, null) : o === "hw" ? e.createElement(mi, { id: r }) : o === "lab" ? e.createElement(ui, { id: r }) : o === "plan" ? e.createElement(bi, { id: r }) : o === "prompts" ? e.createElement(Gi, null) : o === "resources" ? e.createElement(Hi, null) : o === "contribute" ? e.createElement(ni, null) : o === "a" ? e.createElement("div", { className: "narrow card pad" }, e.createElement("h1", null, "没有这篇文章"), e.createElement("p", null, "链接可能写错了，可以用上方搜索找一找。")) : e.createElement(Er, null);
      return e.createElement(_s.Provider, { value: i }, e.createElement(Ls.Provider, { value: bc }, e.createElement(qi, null, l)));
    }
    (0, i2.createRoot)(document.getElementById("root")).render(e.createElement(wc, null));
  })();
  /*! Bundled license information:
  
  @lit/reactive-element/css-tag.js:
    (**
     * @license
     * Copyright 2019 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     *)
  
  @lit/reactive-element/reactive-element.js:
  lit-html/lit-html.js:
  lit-element/lit-element.js:
  @lit/reactive-element/decorators/custom-element.js:
  @lit/reactive-element/decorators/property.js:
  @lit/reactive-element/decorators/state.js:
  @lit/reactive-element/decorators/event-options.js:
  @lit/reactive-element/decorators/base.js:
  @lit/reactive-element/decorators/query.js:
  @lit/reactive-element/decorators/query-all.js:
  @lit/reactive-element/decorators/query-async.js:
  @lit/reactive-element/decorators/query-assigned-nodes.js:
  lit-html/directive.js:
    (**
     * @license
     * Copyright 2017 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     *)
  
  lit-html/is-server.js:
    (**
     * @license
     * Copyright 2022 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     *)
  
  @lit/reactive-element/decorators/query-assigned-elements.js:
    (**
     * @license
     * Copyright 2021 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     *)
  
  lit-html/directives/style-map.js:
  lit-html/directives/class-map.js:
    (**
     * @license
     * Copyright 2018 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     *)
  */
};
