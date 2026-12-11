var Article = (function (e) {
  "use strict";
  const t = (e) =>
    void 0 === e || "auto" === e || "instant" === e || "smooth" === e;
  function r(e, t) {
    ((this.scrollLeft = e), (this.scrollTop = t));
  }
  const n = (e, t, r = "cannot convert to dictionary.") =>
      `Failed to execute '${e}' on '${t}': ${r}`,
    i = (e, t, r) =>
      n(
        e,
        t,
        `The provided value '${r}' is not a valid enum value of type ScrollBehavior.`,
      ),
    a = (e, t, r) => {
      var n;
      const i = `__SEAMLESS.BACKUP$${t}`;
      return (
        e[i] ||
          !e[t] ||
          (null === (n = e[t]) || void 0 === n ? void 0 : n.__isPolyfill) ||
          (e[i] = e[t]),
        e[i] || r
      );
    },
    s = (e) => {
      const t = typeof e;
      return null !== e && ("object" === t || "function" === t);
    },
    o = (e) =>
      "scrollBehavior" in window.document.documentElement.style &&
      !0 !== (null == e ? void 0 : e.forcePolyfill),
    c = (e) => {
      Object.defineProperty(e, "__isPolyfill", { value: !0 });
    },
    l = (e, t) => {
      (c(t),
        [
          HTMLElement.prototype,
          SVGElement.prototype,
          Element.prototype,
        ].forEach((r) => {
          (a(r, e), (r[e] = t));
        }));
    },
    u = (e) =>
      e.ownerDocument.scrollingElement || e.ownerDocument.documentElement;
  const d = (e) => 0.5 * (1 - Math.cos(Math.PI * e));
  function _() {
    var e;
    let t;
    return (
      (t = (null === (e = window.performance) || void 0 === e ? void 0 : e.now)
        ? () => window.performance.now()
        : () => window.Date.now()),
      (_ = t),
      t()
    );
  }
  const f = (e) => {
      const t = (_() - e.timeStamp) / (e.duration || 500);
      if (t > 1) return (e.method(e.targetX, e.targetY), void e.callback());
      const r = (e.timingFunc || d)(t),
        n = e.startX + (e.targetX - e.startX) * r,
        i = e.startY + (e.targetY - e.startY) * r;
      (e.method(n, i),
        (e.rafId = window.requestAnimationFrame(() => {
          f(e);
        })));
    },
    h = (e) => (isFinite(e) ? Number(e) : 0),
    p = (e, t, n) => {
      var i, s;
      if (
        !((e) => {
          var t;
          return null !== (t = e.isConnected) && void 0 !== t
            ? t
            : !(
                e.ownerDocument &&
                1 & e.ownerDocument.compareDocumentPosition(e)
              );
        })(e)
      )
        return;
      const o = e.scrollLeft,
        c = e.scrollTop,
        l = h(null !== (i = t.left) && void 0 !== i ? i : o),
        u = h(null !== (s = t.top) && void 0 !== s ? s : c);
      if (l === o && u === c) return;
      const d = a(HTMLElement.prototype, "scroll", r),
        p = a(Object.getPrototypeOf(e), "scroll", d).bind(e);
      if ("smooth" !== t.behavior) return void p(l, u);
      const m = () => {
          (window.removeEventListener("wheel", v),
            window.removeEventListener("touchmove", v));
        },
        g = Object.assign(Object.assign({}, n), {
          timeStamp: _(),
          startX: o,
          startY: c,
          targetX: l,
          targetY: u,
          rafId: 0,
          method: p,
          callback: () => {
            m();
            const t = 9 === e.nodeType;
            e.dispatchEvent(
              (function (e) {
                if ("function" == typeof Event)
                  return new Event("scrollend", { bubbles: e, cancelable: !1 });
                const t = document.createEvent("Event");
                return (t.initEvent("scrollend", e, !1), t);
              })(t),
            );
          },
        }),
        v = () => {
          (window.cancelAnimationFrame(g.rafId), m());
        };
      (window.addEventListener("wheel", v, { passive: !0, once: !0 }),
        window.addEventListener("touchmove", v, { passive: !0, once: !0 }),
        f(g));
    },
    m = (e) => (r, a, o) => {
      const [c, l] =
        (d = r).window === d
          ? [u(r.document.documentElement), "Window"]
          : [r, "Element"];
      var d;
      const _ = null != a ? a : {};
      if (!s(_)) throw new TypeError(n(e, l));
      if (!t(_.behavior)) throw new TypeError(i(e, l, _.behavior));
      ("scrollBy" === e &&
        ((_.left = h(_.left) + c.scrollLeft), (_.top = h(_.top) + c.scrollTop)),
        p(c, _, o));
    },
    g = m("scroll"),
    v = m("scrollTo"),
    $ = m("scrollBy"),
    b = g,
    w = (e) => {
      switch (e) {
        case "horizontal-tb":
        case "lr":
        case "lr-tb":
        case "rl":
        case "rl-tb":
          return 0;
        case "vertical-rl":
        case "tb":
        case "tb-rl":
          return 1;
        case "vertical-lr":
        case "tb-lr":
          return 2;
        case "sideways-rl":
          return 3;
        case "sideways-lr":
          return 4;
      }
      return 0;
    },
    y = (e, t, r, n) => {
      let i = 0;
      switch ((t || (i ^= 2), e)) {
        case 0:
          ((i = (i >> 1) | ((1 & i) << 1)), ([r, n] = [n, r]));
          break;
        case 1:
        case 3:
          i ^= 1;
          break;
        case 4:
          i ^= 2;
      }
      return [i, r, n];
    },
    k = (e) =>
      !(1 & ~y(w(e.writingMode), "rtl" !== e.direction, void 0, void 0)[0]),
    C = (e, t, r, n, i, a, s) =>
      0 !== e
        ? e
        : (i < t && a > r) || (i > t && a < r)
          ? null
          : (i <= t && s <= n) || (a >= r && s >= n)
            ? 2
            : (a > r && s < n) || (i < t && s > n)
              ? 3
              : null,
    E = (e) => "visible" !== e && "clip" !== e,
    x = (e, t) =>
      (e.clientHeight < e.scrollHeight || e.clientWidth < e.scrollWidth) &&
      (E(t.overflowY) || E(t.overflowX) || e === u(e)),
    M = (e) => {
      const t = e.parentNode,
        r = e.parentElement;
      if (null === r && null !== t) {
        if (11 === t.nodeType) return t.host;
        if (9 === t.nodeType)
          return ((e) => {
            var t;
            try {
              return (
                (null === (t = e.ownerDocument.defaultView) || void 0 === t
                  ? void 0
                  : t.frameElement) || null
              );
            } catch (e) {
              return null;
            }
          })(e);
      }
      return r;
    },
    T = (e, t, r) => (e < t ? t : e > r ? r : e),
    D = (e, t, r) => {
      switch (e) {
        case 1:
          return (t + r) / 2;
        case 3:
          return r;
        case 2:
        case 0:
          return t;
      }
    },
    L = (e, t) => {
      var r, n, i;
      const a =
          null === (r = e.ownerDocument.defaultView) || void 0 === r
            ? void 0
            : r.visualViewport,
        [s, o, c, l] =
          e === u(e)
            ? [
                0,
                0,
                null !== (n = null == a ? void 0 : a.width) && void 0 !== n
                  ? n
                  : e.clientWidth,
                null !== (i = null == a ? void 0 : a.height) && void 0 !== i
                  ? i
                  : e.clientHeight,
              ]
            : [t.left, t.top, e.clientWidth, e.clientHeight],
        d = s + e.clientLeft,
        _ = o + e.clientTop;
      return [_, d + c, _ + l, d];
    },
    S = (e, t) => {
      const r = [];
      let n = e.ownerDocument,
        i = n.defaultView;
      if (!i) return r;
      const a = window.getComputedStyle(e),
        s = "rtl" !== a.direction,
        o = w(
          a.writingMode ||
            a.getPropertyValue("-webkit-writing-mode") ||
            a.getPropertyValue("-ms-writing-mode"),
        ),
        [c, l] = ((e, t, r) => {
          const [n, i, a] = y(t, r, e.block || "start", e.inline || "nearest");
          return [i, a].map((e, t) => {
            switch (e) {
              case "center":
                return 1;
              case "nearest":
                return 0;
              default:
                return ("start" === e) == !((n >> t) & 1) ? 2 : 3;
            }
          });
        })(t, o, s);
      let [u, d, _, f] = ((e, t, r) => {
        const { top: n, right: i, bottom: a, left: s } = t,
          o =
            ((c = e.ownerDocument),
            ["scroll-margin", "scroll-snap-margin"].filter(
              (e) => e in c.documentElement.style,
            )[0]);
        var c;
        if (!o) return [n, i, a, s];
        const l = (e) => {
          const t = r.getPropertyValue(`${o}-${e}`);
          return parseInt(t, 10) || 0;
        };
        return [n - l("top"), i + l("right"), a + l("bottom"), s - l("left")];
      })(e, e.getBoundingClientRect(), a);
      for (let a = M(e); null !== a; a = M(a)) {
        if (n !== a.ownerDocument) {
          if (((n = a.ownerDocument), (i = n.defaultView), !i)) break;
          const { left: e, top: t } = a.getBoundingClientRect();
          ((u += t), (d += e), (_ += t), (f += e));
        }
        const e = i.getComputedStyle(a);
        if ("fixed" === e.position) break;
        if (!x(a, e)) continue;
        const s = a.getBoundingClientRect(),
          [o, h, p, m] = L(a, s),
          g = C(c, m, h, a.clientWidth, f, d, d - f),
          v = C(l, o, p, a.clientHeight, u, _, _ - u),
          $ = null === g ? 0 : D(g, f, d) - D(g, m, h),
          b = null === v ? 0 : D(v, u, _) - D(v, o, p),
          w = k(e)
            ? T($, -a.scrollWidth + a.clientWidth - a.scrollLeft, -a.scrollLeft)
            : T($, -a.scrollLeft, a.scrollWidth - a.clientWidth - a.scrollLeft),
          y = T(b, -a.scrollTop, a.scrollHeight - a.clientHeight - a.scrollTop);
        (r.push([
          a,
          {
            left: a.scrollLeft + w,
            top: a.scrollTop + y,
            behavior: t.behavior,
          },
        ]),
          (u = Math.max(u - y, o)),
          (d = Math.min(d - w, h)),
          (_ = Math.min(_ - y, p)),
          (f = Math.max(f - w, m)));
      }
      return r;
    },
    I = (e, r, n) => {
      const a = r || {};
      if (!t(a.behavior))
        throw new TypeError(i("scrollIntoView", "Element", a.behavior));
      S(e, a).forEach(([e, t]) => {
        b(e, t, n);
      });
    },
    j = (e, t) => (r) => {
      if (o(r)) return;
      const n = { scroll: g, scrollTo: v, scrollBy: $ }[e];
      t(e, function () {
        const e = arguments;
        if (1 === arguments.length) return void n(this, e[0], r);
        n(this, { left: e[0], top: e[1] });
      });
    },
    A = j("scroll", l),
    z = j("scrollTo", l),
    Y = j("scrollBy", l),
    O = (e, t) => {
      (c(t), a(window, e), (window[e] = t));
    },
    H = j("scroll", O),
    V = j("scrollTo", O),
    P = j("scrollBy", O);
  function B(e) {
    I(this, { block: null == e || e ? "start" : "end", inline: "nearest" });
  }
  const N = (e) => {
    if (o(e)) return;
    const t = a(window.HTMLElement.prototype, "scrollIntoView", B);
    l("scrollIntoView", function () {
      const r = arguments,
        n = r[0];
      1 === r.length && s(n) ? I(this, n, e) : t.apply(this, r);
    });
  };
  function q() {}
  function F(e) {
    return e();
  }
  function R() {
    return Object.create(null);
  }
  function U(e) {
    e.forEach(F);
  }
  function W(e) {
    return "function" == typeof e;
  }
  function Z(e, t) {
    return e != e
      ? t == t
      : e !== t || (e && "object" == typeof e) || "function" == typeof e;
  }
  let G;
  function X(e, t) {
    return (G || (G = document.createElement("a")), (G.href = t), e === G.href);
  }
  function J(e, ...t) {
    if (null == e) return q;
    const r = e.subscribe(...t);
    return r.unsubscribe ? () => r.unsubscribe() : r;
  }
  function K(e) {
    let t;
    return (J(e, (e) => (t = e))(), t);
  }
  function Q(e, t, r) {
    e.$$.on_destroy.push(J(t, r));
  }
  function ee(e, t, r, n) {
    if (e) {
      const i = te(e, t, r, n);
      return e[0](i);
    }
  }
  function te(e, t, r, n) {
    return e[1] && n
      ? (function (e, t) {
          for (const r in t) e[r] = t[r];
          return e;
        })(r.ctx.slice(), e[1](n(t)))
      : r.ctx;
  }
  function re(e, t, r, n) {
    if (e[2] && n) {
      const i = e[2](n(r));
      if (void 0 === t.dirty) return i;
      if ("object" == typeof i) {
        const e = [],
          r = Math.max(t.dirty.length, i.length);
        for (let n = 0; n < r; n += 1) e[n] = t.dirty[n] | i[n];
        return e;
      }
      return t.dirty | i;
    }
    return t.dirty;
  }
  function ne(e, t, r, n, i, a) {
    if (i) {
      const s = te(t, r, n, a);
      e.p(s, i);
    }
  }
  function ie(e) {
    if (e.ctx.length > 32) {
      const t = [],
        r = e.ctx.length / 32;
      for (let e = 0; e < r; e++) t[e] = -1;
      return t;
    }
    return -1;
  }
  function ae(e, t, r) {
    return (e.set(r), t);
  }
  const se =
    "undefined" != typeof window
      ? window
      : "undefined" != typeof globalThis
        ? globalThis
        : global;
  let oe,
    ce = !1;
  function le(e, t, r, n) {
    for (; e < t;) {
      const i = e + ((t - e) >> 1);
      r(i) <= n ? (e = i + 1) : (t = i);
    }
    return e;
  }
  function ue(e, t) {
    if (ce) {
      for (
        !(function (e) {
          if (e.hydrate_init) return;
          e.hydrate_init = !0;
          let t = e.childNodes;
          if ("HEAD" === e.nodeName) {
            const e = [];
            for (let r = 0; r < t.length; r++) {
              const n = t[r];
              void 0 !== n.claim_order && e.push(n);
            }
            t = e;
          }
          const r = new Int32Array(t.length + 1),
            n = new Int32Array(t.length);
          r[0] = -1;
          let i = 0;
          for (let e = 0; e < t.length; e++) {
            const a = t[e].claim_order,
              s =
                (i > 0 && t[r[i]].claim_order <= a
                  ? i + 1
                  : le(1, i, (e) => t[r[e]].claim_order, a)) - 1;
            n[e] = r[s] + 1;
            const o = s + 1;
            ((r[o] = e), (i = Math.max(o, i)));
          }
          const a = [],
            s = [];
          let o = t.length - 1;
          for (let e = r[i] + 1; 0 != e; e = n[e - 1]) {
            for (a.push(t[e - 1]); o >= e; o--) s.push(t[o]);
            o--;
          }
          for (; o >= 0; o--) s.push(t[o]);
          (a.reverse(), s.sort((e, t) => e.claim_order - t.claim_order));
          for (let t = 0, r = 0; t < s.length; t++) {
            for (; r < a.length && s[t].claim_order >= a[r].claim_order;) r++;
            const n = r < a.length ? a[r] : null;
            e.insertBefore(s[t], n);
          }
        })(e),
          (void 0 === e.actual_end_child ||
            (null !== e.actual_end_child &&
              e.actual_end_child.parentNode !== e)) &&
            (e.actual_end_child = e.firstChild);
        null !== e.actual_end_child &&
        void 0 === e.actual_end_child.claim_order;
      )
        e.actual_end_child = e.actual_end_child.nextSibling;
      t !== e.actual_end_child
        ? (void 0 === t.claim_order && t.parentNode === e) ||
          e.insertBefore(t, e.actual_end_child)
        : (e.actual_end_child = t.nextSibling);
    } else (t.parentNode === e && null === t.nextSibling) || e.appendChild(t);
  }
  function de(e, t, r) {
    e.insertBefore(t, r || null);
  }
  function _e(e, t, r) {
    ce && !r
      ? ue(e, t)
      : (t.parentNode === e && t.nextSibling == r) ||
        e.insertBefore(t, r || null);
  }
  function fe(e) {
    e.parentNode && e.parentNode.removeChild(e);
  }
  function he(e, t) {
    for (let r = 0; r < e.length; r += 1) e[r] && e[r].d(t);
  }
  function pe(e) {
    return document.createElement(e);
  }
  function me(e) {
    return document.createElementNS("http://www.w3.org/2000/svg", e);
  }
  function ge(e) {
    return document.createTextNode(e);
  }
  function ve() {
    return ge(" ");
  }
  function $e() {
    return ge("");
  }
  function be(e, t, r, n) {
    return (e.addEventListener(t, r, n), () => e.removeEventListener(t, r, n));
  }
  function we(e) {
    return function (t) {
      return (t.preventDefault(), e.call(this, t));
    };
  }
  function ye(e) {
    return function (t) {
      return (t.stopPropagation(), e.call(this, t));
    };
  }
  function ke(e, t, r) {
    null == r
      ? e.removeAttribute(t)
      : e.getAttribute(t) !== r && e.setAttribute(t, r);
  }
  function Ce(e) {
    return Array.from(e.childNodes);
  }
  function Ee(e) {
    void 0 === e.claim_info &&
      (e.claim_info = { last_index: 0, total_claimed: 0 });
  }
  function xe(e, t, r, n, i = !1) {
    Ee(e);
    const a = (() => {
      for (let n = e.claim_info.last_index; n < e.length; n++) {
        const a = e[n];
        if (t(a)) {
          const t = r(a);
          return (
            void 0 === t ? e.splice(n, 1) : (e[n] = t),
            i || (e.claim_info.last_index = n),
            a
          );
        }
      }
      for (let n = e.claim_info.last_index - 1; n >= 0; n--) {
        const a = e[n];
        if (t(a)) {
          const t = r(a);
          return (
            void 0 === t ? e.splice(n, 1) : (e[n] = t),
            i
              ? void 0 === t && e.claim_info.last_index--
              : (e.claim_info.last_index = n),
            a
          );
        }
      }
      return n();
    })();
    return (
      (a.claim_order = e.claim_info.total_claimed),
      (e.claim_info.total_claimed += 1),
      a
    );
  }
  function Me(e, t, r, n) {
    return xe(
      e,
      (e) => e.nodeName === t,
      (e) => {
        const t = [];
        for (let n = 0; n < e.attributes.length; n++) {
          const i = e.attributes[n];
          r[i.name] || t.push(i.name);
        }
        t.forEach((t) => e.removeAttribute(t));
      },
      () => n(t),
    );
  }
  function Te(e, t, r) {
    return Me(e, t, r, pe);
  }
  function De(e, t, r) {
    return Me(e, t, r, me);
  }
  function Le(e, t) {
    return xe(
      e,
      (e) => 3 === e.nodeType,
      (e) => {
        const r = "" + t;
        if (e.data.startsWith(r)) {
          if (e.data.length !== r.length) return e.splitText(r.length);
        } else e.data = r;
      },
      () => ge(t),
      !0,
    );
  }
  function Se(e) {
    return Le(e, " ");
  }
  function Ie(e, t, r) {
    for (let n = r; n < e.length; n += 1) {
      const r = e[n];
      if (8 === r.nodeType && r.textContent.trim() === t) return n;
    }
    return e.length;
  }
  function je(e, t) {
    const r = Ie(e, "HTML_TAG_START", 0),
      n = Ie(e, "HTML_TAG_END", r);
    if (r === n) return new He(void 0, t);
    Ee(e);
    const i = e.splice(r, n - r + 1);
    (fe(i[0]), fe(i[i.length - 1]));
    const a = i.slice(1, i.length - 1);
    for (const t of a)
      ((t.claim_order = e.claim_info.total_claimed),
        (e.claim_info.total_claimed += 1));
    return new He(a, t);
  }
  function Ae(e, t) {
    ((t = "" + t), e.data !== t && (e.data = t));
  }
  function ze(e, t, r, n) {
    null == r
      ? e.style.removeProperty(t)
      : e.style.setProperty(t, r, n ? "important" : "");
  }
  function Ye(e, t, r) {
    e.classList[r ? "add" : "remove"](t);
  }
  class Oe {
    constructor(e = !1) {
      ((this.is_svg = !1), (this.is_svg = e), (this.e = this.n = null));
    }
    c(e) {
      this.h(e);
    }
    m(e, t, r = null) {
      (this.e ||
        (this.is_svg
          ? (this.e = me(t.nodeName))
          : (this.e = pe(11 === t.nodeType ? "TEMPLATE" : t.nodeName)),
        (this.t = "TEMPLATE" !== t.tagName ? t : t.content),
        this.c(e)),
        this.i(r));
    }
    h(e) {
      ((this.e.innerHTML = e),
        (this.n = Array.from(
          "TEMPLATE" === this.e.nodeName
            ? this.e.content.childNodes
            : this.e.childNodes,
        )));
    }
    i(e) {
      for (let t = 0; t < this.n.length; t += 1) de(this.t, this.n[t], e);
    }
    p(e) {
      (this.d(), this.h(e), this.i(this.a));
    }
    d() {
      this.n.forEach(fe);
    }
  }
  class He extends Oe {
    constructor(e, t = !1) {
      (super(t), (this.e = this.n = null), (this.l = e));
    }
    c(e) {
      this.l ? (this.n = this.l) : super.c(e);
    }
    i(e) {
      for (let t = 0; t < this.n.length; t += 1) _e(this.t, this.n[t], e);
    }
  }
  function Ve(e, t) {
    return new e(t);
  }
  function Pe(e) {
    oe = e;
  }
  function Be() {
    if (!oe)
      throw new Error("Function called outside component initialization");
    return oe;
  }
  function Ne(e) {
    Be().$$.on_mount.push(e);
  }
  function qe(e) {
    Be().$$.on_destroy.push(e);
  }
  function Fe(e, t) {
    const r = e.$$.callbacks[t.type];
    r && r.slice().forEach((e) => e.call(this, t));
  }
  const Re = [],
    Ue = [];
  let We = [];
  const Ze = [],
    Ge = Promise.resolve();
  let Xe = !1;
  function Je(e) {
    We.push(e);
  }
  const Ke = new Set();
  let Qe = 0;
  function et() {
    if (0 !== Qe) return;
    const e = oe;
    do {
      try {
        for (; Qe < Re.length;) {
          const e = Re[Qe];
          (Qe++, Pe(e), tt(e.$$));
        }
      } catch (e) {
        throw ((Re.length = 0), (Qe = 0), e);
      }
      for (Pe(null), Re.length = 0, Qe = 0; Ue.length;) Ue.pop()();
      for (let e = 0; e < We.length; e += 1) {
        const t = We[e];
        Ke.has(t) || (Ke.add(t), t());
      }
      We.length = 0;
    } while (Re.length);
    for (; Ze.length;) Ze.pop()();
    ((Xe = !1), Ke.clear(), Pe(e));
  }
  function tt(e) {
    if (null !== e.fragment) {
      (e.update(), U(e.before_update));
      const t = e.dirty;
      ((e.dirty = [-1]),
        e.fragment && e.fragment.p(e.ctx, t),
        e.after_update.forEach(Je));
    }
  }
  const rt = new Set();
  let nt;
  function it() {
    nt = { r: 0, c: [], p: nt };
  }
  function at() {
    (nt.r || U(nt.c), (nt = nt.p));
  }
  function st(e, t) {
    e && e.i && (rt.delete(e), e.i(t));
  }
  function ot(e, t, r, n) {
    if (e && e.o) {
      if (rt.has(e)) return;
      (rt.add(e),
        nt.c.push(() => {
          (rt.delete(e), n && (r && e.d(1), n()));
        }),
        e.o(t));
    } else n && n();
  }
  function ct(e) {
    e && e.c();
  }
  function lt(e, t) {
    e && e.l(t);
  }
  function ut(e, t, r, n) {
    const { fragment: i, after_update: a } = e.$$;
    (i && i.m(t, r),
      n ||
        Je(() => {
          const t = e.$$.on_mount.map(F).filter(W);
          (e.$$.on_destroy ? e.$$.on_destroy.push(...t) : U(t),
            (e.$$.on_mount = []));
        }),
      a.forEach(Je));
  }
  function dt(e, t) {
    const r = e.$$;
    null !== r.fragment &&
      (!(function (e) {
        const t = [],
          r = [];
        (We.forEach((n) => (-1 === e.indexOf(n) ? t.push(n) : r.push(n))),
          r.forEach((e) => e()),
          (We = t));
      })(r.after_update),
      U(r.on_destroy),
      r.fragment && r.fragment.d(t),
      (r.on_destroy = r.fragment = null),
      (r.ctx = []));
  }
  function _t(e, t) {
    (-1 === e.$$.dirty[0] &&
      (Re.push(e), Xe || ((Xe = !0), Ge.then(et)), e.$$.dirty.fill(0)),
      (e.$$.dirty[(t / 31) | 0] |= 1 << (t % 31)));
  }
  function ft(e, t, r, n, i, a, s, o = [-1]) {
    const c = oe;
    Pe(e);
    const l = (e.$$ = {
      fragment: null,
      ctx: [],
      props: a,
      update: q,
      not_equal: i,
      bound: R(),
      on_mount: [],
      on_destroy: [],
      on_disconnect: [],
      before_update: [],
      after_update: [],
      context: new Map(t.context || (c ? c.$$.context : [])),
      callbacks: R(),
      dirty: o,
      skip_bound: !1,
      root: t.target || c.$$.root,
    });
    s && s(l.root);
    let u = !1;
    if (
      ((l.ctx = r
        ? r(e, t.props || {}, (t, r, ...n) => {
            const a = n.length ? n[0] : r;
            return (
              l.ctx &&
                i(l.ctx[t], (l.ctx[t] = a)) &&
                (!l.skip_bound && l.bound[t] && l.bound[t](a), u && _t(e, t)),
              r
            );
          })
        : []),
      l.update(),
      (u = !0),
      U(l.before_update),
      (l.fragment = !!n && n(l.ctx)),
      t.target)
    ) {
      if (t.hydrate) {
        ce = !0;
        const e = Ce(t.target);
        (l.fragment && l.fragment.l(e), e.forEach(fe));
      } else l.fragment && l.fragment.c();
      (t.intro && st(e.$$.fragment),
        ut(e, t.target, t.anchor, t.customElement),
        (ce = !1),
        et());
    }
    Pe(c);
  }
  class ht {
    $destroy() {
      (dt(this, 1), (this.$destroy = q));
    }
    $on(e, t) {
      if (!W(t)) return q;
      const r = this.$$.callbacks[e] || (this.$$.callbacks[e] = []);
      return (
        r.push(t),
        () => {
          const e = r.indexOf(t);
          -1 !== e && r.splice(e, 1);
        }
      );
    }
    $set(e) {
      var t;
      this.$$set &&
        ((t = e), 0 !== Object.keys(t).length) &&
        ((this.$$.skip_bound = !0), this.$$set(e), (this.$$.skip_bound = !1));
    }
  }
  const pt = [];
  function mt(e, t = q) {
    let r;
    const n = new Set();
    function i(t) {
      if (Z(e, t) && ((e = t), r)) {
        const t = !pt.length;
        for (const t of n) (t[1](), pt.push(t, e));
        if (t) {
          for (let e = 0; e < pt.length; e += 2) pt[e][0](pt[e + 1]);
          pt.length = 0;
        }
      }
    }
    return {
      set: i,
      update: function (t) {
        i(t(e));
      },
      subscribe: function (a, s = q) {
        const o = [a, s];
        return (
          n.add(o),
          1 === n.size && (r = t(i) || q),
          a(e),
          () => {
            (n.delete(o), 0 === n.size && r && (r(), (r = null)));
          }
        );
      },
    };
  }
  var gt =
    "undefined" != typeof globalThis
      ? globalThis
      : "undefined" != typeof window
        ? window
        : "undefined" != typeof global
          ? global
          : "undefined" != typeof self
            ? self
            : {};
  function vt(e) {
    var t = { exports: {} };
    return (e(t, t.exports), t.exports);
  }
  var $t = vt(function (e, t) {
      e.exports = (function () {
        var e = 1e3,
          t = 6e4,
          r = 36e5,
          n = "millisecond",
          i = "second",
          a = "minute",
          s = "hour",
          o = "day",
          c = "week",
          l = "month",
          u = "quarter",
          d = "year",
          _ = "date",
          f = "Invalid Date",
          h =
            /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,
          p =
            /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
          m = {
            name: "en",
            weekdays:
              "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split(
                "_",
              ),
            months:
              "January_February_March_April_May_June_July_August_September_October_November_December".split(
                "_",
              ),
            ordinal: function (e) {
              var t = ["th", "st", "nd", "rd"],
                r = e % 100;
              return "[" + e + (t[(r - 20) % 10] || t[r] || t[0]) + "]";
            },
          },
          g = function (e, t, r) {
            var n = String(e);
            return !n || n.length >= t
              ? e
              : "" + Array(t + 1 - n.length).join(r) + e;
          },
          v = {
            s: g,
            z: function (e) {
              var t = -e.utcOffset(),
                r = Math.abs(t),
                n = Math.floor(r / 60),
                i = r % 60;
              return (t <= 0 ? "+" : "-") + g(n, 2, "0") + ":" + g(i, 2, "0");
            },
            m: function e(t, r) {
              if (t.date() < r.date()) return -e(r, t);
              var n = 12 * (r.year() - t.year()) + (r.month() - t.month()),
                i = t.clone().add(n, l),
                a = r - i < 0,
                s = t.clone().add(n + (a ? -1 : 1), l);
              return +(-(n + (r - i) / (a ? i - s : s - i)) || 0);
            },
            a: function (e) {
              return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
            },
            p: function (e) {
              return (
                { M: l, y: d, w: c, d: o, D: _, h: s, m: a, s: i, ms: n, Q: u }[
                  e
                ] ||
                String(e || "")
                  .toLowerCase()
                  .replace(/s$/, "")
              );
            },
            u: function (e) {
              return void 0 === e;
            },
          },
          $ = "en",
          b = {};
        b[$] = m;
        var w = "$isDayjsObject",
          y = function (e) {
            return e instanceof x || !(!e || !e[w]);
          },
          k = function e(t, r, n) {
            var i;
            if (!t) return $;
            if ("string" == typeof t) {
              var a = t.toLowerCase();
              (b[a] && (i = a), r && ((b[a] = r), (i = a)));
              var s = t.split("-");
              if (!i && s.length > 1) return e(s[0]);
            } else {
              var o = t.name;
              ((b[o] = t), (i = o));
            }
            return (!n && i && ($ = i), i || (!n && $));
          },
          C = function (e, t) {
            if (y(e)) return e.clone();
            var r = "object" == typeof t ? t : {};
            return ((r.date = e), (r.args = arguments), new x(r));
          },
          E = v;
        ((E.l = k),
          (E.i = y),
          (E.w = function (e, t) {
            return C(e, {
              locale: t.$L,
              utc: t.$u,
              x: t.$x,
              $offset: t.$offset,
            });
          }));
        var x = (function () {
            function m(e) {
              ((this.$L = k(e.locale, null, !0)),
                this.parse(e),
                (this.$x = this.$x || e.x || {}),
                (this[w] = !0));
            }
            var g = m.prototype;
            return (
              (g.parse = function (e) {
                ((this.$d = (function (e) {
                  var t = e.date,
                    r = e.utc;
                  if (null === t) return new Date(NaN);
                  if (E.u(t)) return new Date();
                  if (t instanceof Date) return new Date(t);
                  if ("string" == typeof t && !/Z$/i.test(t)) {
                    var n = t.match(h);
                    if (n) {
                      var i = n[2] - 1 || 0,
                        a = (n[7] || "0").substring(0, 3);
                      return r
                        ? new Date(
                            Date.UTC(
                              n[1],
                              i,
                              n[3] || 1,
                              n[4] || 0,
                              n[5] || 0,
                              n[6] || 0,
                              a,
                            ),
                          )
                        : new Date(
                            n[1],
                            i,
                            n[3] || 1,
                            n[4] || 0,
                            n[5] || 0,
                            n[6] || 0,
                            a,
                          );
                    }
                  }
                  return new Date(t);
                })(e)),
                  this.init());
              }),
              (g.init = function () {
                var e = this.$d;
                ((this.$y = e.getFullYear()),
                  (this.$M = e.getMonth()),
                  (this.$D = e.getDate()),
                  (this.$W = e.getDay()),
                  (this.$H = e.getHours()),
                  (this.$m = e.getMinutes()),
                  (this.$s = e.getSeconds()),
                  (this.$ms = e.getMilliseconds()));
              }),
              (g.$utils = function () {
                return E;
              }),
              (g.isValid = function () {
                return !(this.$d.toString() === f);
              }),
              (g.isSame = function (e, t) {
                var r = C(e);
                return this.startOf(t) <= r && r <= this.endOf(t);
              }),
              (g.isAfter = function (e, t) {
                return C(e) < this.startOf(t);
              }),
              (g.isBefore = function (e, t) {
                return this.endOf(t) < C(e);
              }),
              (g.$g = function (e, t, r) {
                return E.u(e) ? this[t] : this.set(r, e);
              }),
              (g.unix = function () {
                return Math.floor(this.valueOf() / 1e3);
              }),
              (g.valueOf = function () {
                return this.$d.getTime();
              }),
              (g.startOf = function (e, t) {
                var r = this,
                  n = !!E.u(t) || t,
                  u = E.p(e),
                  f = function (e, t) {
                    var i = E.w(
                      r.$u ? Date.UTC(r.$y, t, e) : new Date(r.$y, t, e),
                      r,
                    );
                    return n ? i : i.endOf(o);
                  },
                  h = function (e, t) {
                    return E.w(
                      r
                        .toDate()
                        [e].apply(
                          r.toDate("s"),
                          (n ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(t),
                        ),
                      r,
                    );
                  },
                  p = this.$W,
                  m = this.$M,
                  g = this.$D,
                  v = "set" + (this.$u ? "UTC" : "");
                switch (u) {
                  case d:
                    return n ? f(1, 0) : f(31, 11);
                  case l:
                    return n ? f(1, m) : f(0, m + 1);
                  case c:
                    var $ = this.$locale().weekStart || 0,
                      b = (p < $ ? p + 7 : p) - $;
                    return f(n ? g - b : g + (6 - b), m);
                  case o:
                  case _:
                    return h(v + "Hours", 0);
                  case s:
                    return h(v + "Minutes", 1);
                  case a:
                    return h(v + "Seconds", 2);
                  case i:
                    return h(v + "Milliseconds", 3);
                  default:
                    return this.clone();
                }
              }),
              (g.endOf = function (e) {
                return this.startOf(e, !1);
              }),
              (g.$set = function (e, t) {
                var r,
                  c = E.p(e),
                  u = "set" + (this.$u ? "UTC" : ""),
                  f = ((r = {}),
                  (r[o] = u + "Date"),
                  (r[_] = u + "Date"),
                  (r[l] = u + "Month"),
                  (r[d] = u + "FullYear"),
                  (r[s] = u + "Hours"),
                  (r[a] = u + "Minutes"),
                  (r[i] = u + "Seconds"),
                  (r[n] = u + "Milliseconds"),
                  r)[c],
                  h = c === o ? this.$D + (t - this.$W) : t;
                if (c === l || c === d) {
                  var p = this.clone().set(_, 1);
                  (p.$d[f](h),
                    p.init(),
                    (this.$d = p.set(
                      _,
                      Math.min(this.$D, p.daysInMonth()),
                    ).$d));
                } else f && this.$d[f](h);
                return (this.init(), this);
              }),
              (g.set = function (e, t) {
                return this.clone().$set(e, t);
              }),
              (g.get = function (e) {
                return this[E.p(e)]();
              }),
              (g.add = function (n, u) {
                var _,
                  f = this;
                n = Number(n);
                var h = E.p(u),
                  p = function (e) {
                    var t = C(f);
                    return E.w(t.date(t.date() + Math.round(e * n)), f);
                  };
                if (h === l) return this.set(l, this.$M + n);
                if (h === d) return this.set(d, this.$y + n);
                if (h === o) return p(1);
                if (h === c) return p(7);
                var m =
                    ((_ = {}), (_[a] = t), (_[s] = r), (_[i] = e), _)[h] || 1,
                  g = this.$d.getTime() + n * m;
                return E.w(g, this);
              }),
              (g.subtract = function (e, t) {
                return this.add(-1 * e, t);
              }),
              (g.format = function (e) {
                var t = this,
                  r = this.$locale();
                if (!this.isValid()) return r.invalidDate || f;
                var n = e || "YYYY-MM-DDTHH:mm:ssZ",
                  i = E.z(this),
                  a = this.$H,
                  s = this.$m,
                  o = this.$M,
                  c = r.weekdays,
                  l = r.months,
                  u = r.meridiem,
                  d = function (e, r, i, a) {
                    return (e && (e[r] || e(t, n))) || i[r].slice(0, a);
                  },
                  _ = function (e) {
                    return E.s(a % 12 || 12, e, "0");
                  },
                  h =
                    u ||
                    function (e, t, r) {
                      var n = e < 12 ? "AM" : "PM";
                      return r ? n.toLowerCase() : n;
                    };
                return n.replace(p, function (e, n) {
                  return (
                    n ||
                    (function (e) {
                      switch (e) {
                        case "YY":
                          return String(t.$y).slice(-2);
                        case "YYYY":
                          return E.s(t.$y, 4, "0");
                        case "M":
                          return o + 1;
                        case "MM":
                          return E.s(o + 1, 2, "0");
                        case "MMM":
                          return d(r.monthsShort, o, l, 3);
                        case "MMMM":
                          return d(l, o);
                        case "D":
                          return t.$D;
                        case "DD":
                          return E.s(t.$D, 2, "0");
                        case "d":
                          return String(t.$W);
                        case "dd":
                          return d(r.weekdaysMin, t.$W, c, 2);
                        case "ddd":
                          return d(r.weekdaysShort, t.$W, c, 3);
                        case "dddd":
                          return c[t.$W];
                        case "H":
                          return String(a);
                        case "HH":
                          return E.s(a, 2, "0");
                        case "h":
                          return _(1);
                        case "hh":
                          return _(2);
                        case "a":
                          return h(a, s, !0);
                        case "A":
                          return h(a, s, !1);
                        case "m":
                          return String(s);
                        case "mm":
                          return E.s(s, 2, "0");
                        case "s":
                          return String(t.$s);
                        case "ss":
                          return E.s(t.$s, 2, "0");
                        case "SSS":
                          return E.s(t.$ms, 3, "0");
                        case "Z":
                          return i;
                      }
                      return null;
                    })(e) ||
                    i.replace(":", "")
                  );
                });
              }),
              (g.utcOffset = function () {
                return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
              }),
              (g.diff = function (n, _, f) {
                var h,
                  p = this,
                  m = E.p(_),
                  g = C(n),
                  v = (g.utcOffset() - this.utcOffset()) * t,
                  $ = this - g,
                  b = function () {
                    return E.m(p, g);
                  };
                switch (m) {
                  case d:
                    h = b() / 12;
                    break;
                  case l:
                    h = b();
                    break;
                  case u:
                    h = b() / 3;
                    break;
                  case c:
                    h = ($ - v) / 6048e5;
                    break;
                  case o:
                    h = ($ - v) / 864e5;
                    break;
                  case s:
                    h = $ / r;
                    break;
                  case a:
                    h = $ / t;
                    break;
                  case i:
                    h = $ / e;
                    break;
                  default:
                    h = $;
                }
                return f ? h : E.a(h);
              }),
              (g.daysInMonth = function () {
                return this.endOf(l).$D;
              }),
              (g.$locale = function () {
                return b[this.$L];
              }),
              (g.locale = function (e, t) {
                if (!e) return this.$L;
                var r = this.clone(),
                  n = k(e, t, !0);
                return (n && (r.$L = n), r);
              }),
              (g.clone = function () {
                return E.w(this.$d, this);
              }),
              (g.toDate = function () {
                return new Date(this.valueOf());
              }),
              (g.toJSON = function () {
                return this.isValid() ? this.toISOString() : null;
              }),
              (g.toISOString = function () {
                return this.$d.toISOString();
              }),
              (g.toString = function () {
                return this.$d.toUTCString();
              }),
              m
            );
          })(),
          M = x.prototype;
        return (
          (C.prototype = M),
          [
            ["$ms", n],
            ["$s", i],
            ["$m", a],
            ["$H", s],
            ["$W", o],
            ["$M", l],
            ["$y", d],
            ["$D", _],
          ].forEach(function (e) {
            M[e[1]] = function (t) {
              return this.$g(t, e[0], e[1]);
            };
          }),
          (C.extend = function (e, t) {
            return (e.$i || (e(t, x, C), (e.$i = !0)), C);
          }),
          (C.locale = k),
          (C.isDayjs = y),
          (C.unix = function (e) {
            return C(1e3 * e);
          }),
          (C.en = b[$]),
          (C.Ls = b),
          (C.p = {}),
          C
        );
      })();
    }),
    bt = vt(function (e, t) {
      e.exports = function (e, t) {
        var r = t.prototype,
          n = r.format;
        r.format = function (e) {
          var t = this,
            r = this.$locale();
          if (!this.isValid()) return n.bind(this)(e);
          var i = this.$utils(),
            a = (e || "YYYY-MM-DDTHH:mm:ssZ").replace(
              /\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g,
              function (e) {
                switch (e) {
                  case "Q":
                    return Math.ceil((t.$M + 1) / 3);
                  case "Do":
                    return r.ordinal(t.$D);
                  case "gggg":
                    return t.weekYear();
                  case "GGGG":
                    return t.isoWeekYear();
                  case "wo":
                    return r.ordinal(t.week(), "W");
                  case "w":
                  case "ww":
                    return i.s(t.week(), "w" === e ? 1 : 2, "0");
                  case "W":
                  case "WW":
                    return i.s(t.isoWeek(), "W" === e ? 1 : 2, "0");
                  case "k":
                  case "kk":
                    return i.s(
                      String(0 === t.$H ? 24 : t.$H),
                      "k" === e ? 1 : 2,
                      "0",
                    );
                  case "X":
                    return Math.floor(t.$d.getTime() / 1e3);
                  case "x":
                    return t.$d.getTime();
                  case "z":
                    return "[" + t.offsetName() + "]";
                  case "zzz":
                    return "[" + t.offsetName("long") + "]";
                  default:
                    return e;
                }
              },
            );
          return n.bind(this)(a);
        };
      };
    }),
    wt = vt(function (e, t) {
      var r;
      e.exports =
        ((r = {
          LTS: "h:mm:ss A",
          LT: "h:mm A",
          L: "MM/DD/YYYY",
          LL: "MMMM D, YYYY",
          LLL: "MMMM D, YYYY h:mm A",
          LLLL: "dddd, MMMM D, YYYY h:mm A",
        }),
        function (e, t, n) {
          var i = t.prototype,
            a = i.format;
          ((n.en.formats = r),
            (i.format = function (e) {
              void 0 === e && (e = "YYYY-MM-DDTHH:mm:ssZ");
              var t = this.$locale().formats,
                n = (function (e, t) {
                  return e.replace(
                    /(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,
                    function (e, n, i) {
                      var a = i && i.toUpperCase();
                      return (
                        n ||
                        t[i] ||
                        r[i] ||
                        t[a].replace(
                          /(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,
                          function (e, t, r) {
                            return t || r.slice(1);
                          },
                        )
                      );
                    },
                  );
                })(e, void 0 === t ? {} : t);
              return a.call(this, n);
            }));
        });
    });
  const yt = mt("auto"),
    kt = mt({}),
    Ct = mt([]),
    Et = mt(),
    xt = mt(),
    Mt = mt(),
    Tt = mt(0),
    Dt = mt(!1),
    Lt = mt(!1),
    St = mt(!1),
    It = mt(!1),
    jt = mt(!1),
    At = mt(""),
    zt = mt({
      isSupported: "object" == typeof window.speechSynthesis,
      status: "inactive",
    }),
    Yt = mt({ open: !1, text: "", onCancel: () => {} });
  var Ot = vt(function (e, t) {
    (window,
      (e.exports = (function (e) {
        var t = {};
        function r(n) {
          if (t[n]) return t[n].exports;
          var i = (t[n] = { i: n, l: !1, exports: {} });
          return (e[n].call(i.exports, i, i.exports, r), (i.l = !0), i.exports);
        }
        return (
          (r.m = e),
          (r.c = t),
          (r.d = function (e, t, n) {
            r.o(e, t) ||
              Object.defineProperty(e, t, { enumerable: !0, get: n });
          }),
          (r.r = function (e) {
            ("undefined" != typeof Symbol &&
              Symbol.toStringTag &&
              Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
              Object.defineProperty(e, "__esModule", { value: !0 }));
          }),
          (r.t = function (e, t) {
            if ((1 & t && (e = r(e)), 8 & t)) return e;
            if (4 & t && "object" == typeof e && e && e.__esModule) return e;
            var n = Object.create(null);
            if (
              (r.r(n),
              Object.defineProperty(n, "default", { enumerable: !0, value: e }),
              2 & t && "string" != typeof e)
            )
              for (var i in e)
                r.d(
                  n,
                  i,
                  function (t) {
                    return e[t];
                  }.bind(null, i),
                );
            return n;
          }),
          (r.n = function (e) {
            var t =
              e && e.__esModule
                ? function () {
                    return e.default;
                  }
                : function () {
                    return e;
                  };
            return (r.d(t, "a", t), t);
          }),
          (r.o = function (e, t) {
            return Object.prototype.hasOwnProperty.call(e, t);
          }),
          (r.p = ""),
          r((r.s = 1))
        );
      })([
        function (e, t, r) {
          var n;
          /*! Hammer.JS - v2.0.7 - 2016-04-22
           * http://hammerjs.github.io/
           *
           * Copyright (c) 2016 Jorik Tangelder;
           * Licensed under the MIT license */ !(function (i, a) {
            var s,
              o = ["", "webkit", "Moz", "MS", "ms", "o"],
              c = a.createElement("div"),
              l = Math.round,
              u = Math.abs,
              d = Date.now;
            function _(e, t, r) {
              return setTimeout($(e, r), t);
            }
            function f(e, t, r) {
              return !!Array.isArray(e) && (h(e, r[t], r), !0);
            }
            function h(e, t, r) {
              var n;
              if (e)
                if (e.forEach) e.forEach(t, r);
                else if (void 0 !== e.length)
                  for (n = 0; n < e.length;) (t.call(r, e[n], n, e), n++);
                else for (n in e) e.hasOwnProperty(n) && t.call(r, e[n], n, e);
            }
            function p(e, t, r) {
              var n = "DEPRECATED METHOD: " + t + "\n" + r + " AT \n";
              return function () {
                var t = new Error("get-stack-trace"),
                  r =
                    t && t.stack
                      ? t.stack
                          .replace(/^[^\(]+?[\n$]/gm, "")
                          .replace(/^\s+at\s+/gm, "")
                          .replace(
                            /^Object.<anonymous>\s*\(/gm,
                            "{anonymous}()@",
                          )
                      : "Unknown Stack Trace",
                  a = i.console && (i.console.warn || i.console.log);
                return (a && a.call(i.console, n, r), e.apply(this, arguments));
              };
            }
            s =
              "function" != typeof Object.assign
                ? function (e) {
                    if (null == e)
                      throw new TypeError(
                        "Cannot convert undefined or null to object",
                      );
                    for (var t = Object(e), r = 1; r < arguments.length; r++) {
                      var n = arguments[r];
                      if (null != n)
                        for (var i in n) n.hasOwnProperty(i) && (t[i] = n[i]);
                    }
                    return t;
                  }
                : Object.assign;
            var m = p(
                function (e, t, r) {
                  for (var n = Object.keys(t), i = 0; i < n.length;)
                    ((!r || (r && void 0 === e[n[i]])) && (e[n[i]] = t[n[i]]),
                      i++);
                  return e;
                },
                "extend",
                "Use `assign`.",
              ),
              g = p(
                function (e, t) {
                  return m(e, t, !0);
                },
                "merge",
                "Use `assign`.",
              );
            function v(e, t, r) {
              var n,
                i = t.prototype;
              (((n = e.prototype = Object.create(i)).constructor = e),
                (n._super = i),
                r && s(n, r));
            }
            function $(e, t) {
              return function () {
                return e.apply(t, arguments);
              };
            }
            function b(e, t) {
              return "function" == typeof e
                ? e.apply((t && t[0]) || void 0, t)
                : e;
            }
            function w(e, t) {
              return void 0 === e ? t : e;
            }
            function y(e, t, r) {
              h(x(t), function (t) {
                e.addEventListener(t, r, !1);
              });
            }
            function k(e, t, r) {
              h(x(t), function (t) {
                e.removeEventListener(t, r, !1);
              });
            }
            function C(e, t) {
              for (; e;) {
                if (e == t) return !0;
                e = e.parentNode;
              }
              return !1;
            }
            function E(e, t) {
              return e.indexOf(t) > -1;
            }
            function x(e) {
              return e.trim().split(/\s+/g);
            }
            function M(e, t, r) {
              if (e.indexOf && !r) return e.indexOf(t);
              for (var n = 0; n < e.length;) {
                if ((r && e[n][r] == t) || (!r && e[n] === t)) return n;
                n++;
              }
              return -1;
            }
            function T(e) {
              return Array.prototype.slice.call(e, 0);
            }
            function D(e, t, r) {
              for (var n = [], i = [], a = 0; a < e.length;) {
                var s = t ? e[a][t] : e[a];
                (M(i, s) < 0 && n.push(e[a]), (i[a] = s), a++);
              }
              return (
                r &&
                  (n = t
                    ? n.sort(function (e, r) {
                        return e[t] > r[t];
                      })
                    : n.sort()),
                n
              );
            }
            function L(e, t) {
              for (
                var r, n, i = t[0].toUpperCase() + t.slice(1), a = 0;
                a < o.length;
              ) {
                if ((n = (r = o[a]) ? r + i : t) in e) return n;
                a++;
              }
            }
            var S = 1;
            function I(e) {
              var t = e.ownerDocument || e;
              return t.defaultView || t.parentWindow || i;
            }
            var j = "ontouchstart" in i,
              A = void 0 !== L(i, "PointerEvent"),
              z =
                j &&
                /mobile|tablet|ip(ad|hone|od)|android/i.test(
                  navigator.userAgent,
                ),
              Y = ["x", "y"],
              O = ["clientX", "clientY"];
            function H(e, t) {
              var r = this;
              ((this.manager = e),
                (this.callback = t),
                (this.element = e.element),
                (this.target = e.options.inputTarget),
                (this.domHandler = function (t) {
                  b(e.options.enable, [e]) && r.handler(t);
                }),
                this.init());
            }
            function V(e, t, r) {
              var n = r.pointers.length,
                i = r.changedPointers.length,
                a = 1 & t && n - i == 0,
                s = 12 & t && n - i == 0;
              ((r.isFirst = !!a),
                (r.isFinal = !!s),
                a && (e.session = {}),
                (r.eventType = t),
                (function (e, t) {
                  var r = e.session,
                    n = t.pointers,
                    i = n.length;
                  (r.firstInput || (r.firstInput = P(t)),
                    i > 1 && !r.firstMultiple
                      ? (r.firstMultiple = P(t))
                      : 1 === i && (r.firstMultiple = !1));
                  var a = r.firstInput,
                    s = r.firstMultiple,
                    o = s ? s.center : a.center,
                    c = (t.center = B(n));
                  ((t.timeStamp = d()),
                    (t.deltaTime = t.timeStamp - a.timeStamp),
                    (t.angle = R(o, c)),
                    (t.distance = F(o, c)),
                    (function (e, t) {
                      var r = t.center,
                        n = e.offsetDelta || {},
                        i = e.prevDelta || {},
                        a = e.prevInput || {};
                      ((1 !== t.eventType && 4 !== a.eventType) ||
                        ((i = e.prevDelta =
                          { x: a.deltaX || 0, y: a.deltaY || 0 }),
                        (n = e.offsetDelta = { x: r.x, y: r.y })),
                        (t.deltaX = i.x + (r.x - n.x)),
                        (t.deltaY = i.y + (r.y - n.y)));
                    })(r, t),
                    (t.offsetDirection = q(t.deltaX, t.deltaY)));
                  var l,
                    _,
                    f = N(t.deltaTime, t.deltaX, t.deltaY);
                  ((t.overallVelocityX = f.x),
                    (t.overallVelocityY = f.y),
                    (t.overallVelocity = u(f.x) > u(f.y) ? f.x : f.y),
                    (t.scale = s
                      ? ((l = s.pointers),
                        F((_ = n)[0], _[1], O) / F(l[0], l[1], O))
                      : 1),
                    (t.rotation = s
                      ? (function (e, t) {
                          return R(t[1], t[0], O) + R(e[1], e[0], O);
                        })(s.pointers, n)
                      : 0),
                    (t.maxPointers = r.prevInput
                      ? t.pointers.length > r.prevInput.maxPointers
                        ? t.pointers.length
                        : r.prevInput.maxPointers
                      : t.pointers.length),
                    (function (e, t) {
                      var r,
                        n,
                        i,
                        a,
                        s = e.lastInterval || t,
                        o = t.timeStamp - s.timeStamp;
                      if (
                        8 != t.eventType &&
                        (o > 25 || void 0 === s.velocity)
                      ) {
                        var c = t.deltaX - s.deltaX,
                          l = t.deltaY - s.deltaY,
                          d = N(o, c, l);
                        ((n = d.x),
                          (i = d.y),
                          (r = u(d.x) > u(d.y) ? d.x : d.y),
                          (a = q(c, l)),
                          (e.lastInterval = t));
                      } else
                        ((r = s.velocity),
                          (n = s.velocityX),
                          (i = s.velocityY),
                          (a = s.direction));
                      ((t.velocity = r),
                        (t.velocityX = n),
                        (t.velocityY = i),
                        (t.direction = a));
                    })(r, t));
                  var h = e.element;
                  (C(t.srcEvent.target, h) && (h = t.srcEvent.target),
                    (t.target = h));
                })(e, r),
                e.emit("hammer.input", r),
                e.recognize(r),
                (e.session.prevInput = r));
            }
            function P(e) {
              for (var t = [], r = 0; r < e.pointers.length;)
                ((t[r] = {
                  clientX: l(e.pointers[r].clientX),
                  clientY: l(e.pointers[r].clientY),
                }),
                  r++);
              return {
                timeStamp: d(),
                pointers: t,
                center: B(t),
                deltaX: e.deltaX,
                deltaY: e.deltaY,
              };
            }
            function B(e) {
              var t = e.length;
              if (1 === t) return { x: l(e[0].clientX), y: l(e[0].clientY) };
              for (var r = 0, n = 0, i = 0; i < t;)
                ((r += e[i].clientX), (n += e[i].clientY), i++);
              return { x: l(r / t), y: l(n / t) };
            }
            function N(e, t, r) {
              return { x: t / e || 0, y: r / e || 0 };
            }
            function q(e, t) {
              return e === t
                ? 1
                : u(e) >= u(t)
                  ? e < 0
                    ? 2
                    : 4
                  : t < 0
                    ? 8
                    : 16;
            }
            function F(e, t, r) {
              r || (r = Y);
              var n = t[r[0]] - e[r[0]],
                i = t[r[1]] - e[r[1]];
              return Math.sqrt(n * n + i * i);
            }
            function R(e, t, r) {
              r || (r = Y);
              var n = t[r[0]] - e[r[0]],
                i = t[r[1]] - e[r[1]];
              return (180 * Math.atan2(i, n)) / Math.PI;
            }
            H.prototype = {
              handler: function () {},
              init: function () {
                (this.evEl && y(this.element, this.evEl, this.domHandler),
                  this.evTarget &&
                    y(this.target, this.evTarget, this.domHandler),
                  this.evWin &&
                    y(I(this.element), this.evWin, this.domHandler));
              },
              destroy: function () {
                (this.evEl && k(this.element, this.evEl, this.domHandler),
                  this.evTarget &&
                    k(this.target, this.evTarget, this.domHandler),
                  this.evWin &&
                    k(I(this.element), this.evWin, this.domHandler));
              },
            };
            var U = { mousedown: 1, mousemove: 2, mouseup: 4 };
            function W() {
              ((this.evEl = "mousedown"),
                (this.evWin = "mousemove mouseup"),
                (this.pressed = !1),
                H.apply(this, arguments));
            }
            v(W, H, {
              handler: function (e) {
                var t = U[e.type];
                (1 & t && 0 === e.button && (this.pressed = !0),
                  2 & t && 1 !== e.which && (t = 4),
                  this.pressed &&
                    (4 & t && (this.pressed = !1),
                    this.callback(this.manager, t, {
                      pointers: [e],
                      changedPointers: [e],
                      pointerType: "mouse",
                      srcEvent: e,
                    })));
              },
            });
            var Z = {
                pointerdown: 1,
                pointermove: 2,
                pointerup: 4,
                pointercancel: 8,
                pointerout: 8,
              },
              G = { 2: "touch", 3: "pen", 4: "mouse", 5: "kinect" },
              X = "pointerdown",
              J = "pointermove pointerup pointercancel";
            function K() {
              ((this.evEl = X),
                (this.evWin = J),
                H.apply(this, arguments),
                (this.store = this.manager.session.pointerEvents = []));
            }
            (i.MSPointerEvent &&
              !i.PointerEvent &&
              ((X = "MSPointerDown"),
              (J = "MSPointerMove MSPointerUp MSPointerCancel")),
              v(K, H, {
                handler: function (e) {
                  var t = this.store,
                    r = !1,
                    n = e.type.toLowerCase().replace("ms", ""),
                    i = Z[n],
                    a = G[e.pointerType] || e.pointerType,
                    s = "touch" == a,
                    o = M(t, e.pointerId, "pointerId");
                  (1 & i && (0 === e.button || s)
                    ? o < 0 && (t.push(e), (o = t.length - 1))
                    : 12 & i && (r = !0),
                    o < 0 ||
                      ((t[o] = e),
                      this.callback(this.manager, i, {
                        pointers: t,
                        changedPointers: [e],
                        pointerType: a,
                        srcEvent: e,
                      }),
                      r && t.splice(o, 1)));
                },
              }));
            var Q = {
              touchstart: 1,
              touchmove: 2,
              touchend: 4,
              touchcancel: 8,
            };
            function ee() {
              ((this.evTarget = "touchstart"),
                (this.evWin = "touchstart touchmove touchend touchcancel"),
                (this.started = !1),
                H.apply(this, arguments));
            }
            function te(e, t) {
              var r = T(e.touches),
                n = T(e.changedTouches);
              return (12 & t && (r = D(r.concat(n), "identifier", !0)), [r, n]);
            }
            v(ee, H, {
              handler: function (e) {
                var t = Q[e.type];
                if ((1 === t && (this.started = !0), this.started)) {
                  var r = te.call(this, e, t);
                  (12 & t &&
                    r[0].length - r[1].length == 0 &&
                    (this.started = !1),
                    this.callback(this.manager, t, {
                      pointers: r[0],
                      changedPointers: r[1],
                      pointerType: "touch",
                      srcEvent: e,
                    }));
                }
              },
            });
            var re = {
              touchstart: 1,
              touchmove: 2,
              touchend: 4,
              touchcancel: 8,
            };
            function ne() {
              ((this.evTarget = "touchstart touchmove touchend touchcancel"),
                (this.targetIds = {}),
                H.apply(this, arguments));
            }
            function ie(e, t) {
              var r = T(e.touches),
                n = this.targetIds;
              if (3 & t && 1 === r.length)
                return ((n[r[0].identifier] = !0), [r, r]);
              var i,
                a,
                s = T(e.changedTouches),
                o = [],
                c = this.target;
              if (
                ((a = r.filter(function (e) {
                  return C(e.target, c);
                })),
                1 === t)
              )
                for (i = 0; i < a.length;) ((n[a[i].identifier] = !0), i++);
              for (i = 0; i < s.length;)
                (n[s[i].identifier] && o.push(s[i]),
                  12 & t && delete n[s[i].identifier],
                  i++);
              return o.length ? [D(a.concat(o), "identifier", !0), o] : void 0;
            }
            function ae() {
              H.apply(this, arguments);
              var e = $(this.handler, this);
              ((this.touch = new ne(this.manager, e)),
                (this.mouse = new W(this.manager, e)),
                (this.primaryTouch = null),
                (this.lastTouches = []));
            }
            function se(e, t) {
              1 & e
                ? ((this.primaryTouch = t.changedPointers[0].identifier),
                  oe.call(this, t))
                : 12 & e && oe.call(this, t);
            }
            function oe(e) {
              var t = e.changedPointers[0];
              if (t.identifier === this.primaryTouch) {
                var r = { x: t.clientX, y: t.clientY };
                this.lastTouches.push(r);
                var n = this.lastTouches;
                setTimeout(function () {
                  var e = n.indexOf(r);
                  e > -1 && n.splice(e, 1);
                }, 2500);
              }
            }
            function ce(e) {
              for (
                var t = e.srcEvent.clientX, r = e.srcEvent.clientY, n = 0;
                n < this.lastTouches.length;
                n++
              ) {
                var i = this.lastTouches[n],
                  a = Math.abs(t - i.x),
                  s = Math.abs(r - i.y);
                if (a <= 25 && s <= 25) return !0;
              }
              return !1;
            }
            (v(ne, H, {
              handler: function (e) {
                var t = re[e.type],
                  r = ie.call(this, e, t);
                r &&
                  this.callback(this.manager, t, {
                    pointers: r[0],
                    changedPointers: r[1],
                    pointerType: "touch",
                    srcEvent: e,
                  });
              },
            }),
              v(ae, H, {
                handler: function (e, t, r) {
                  var n = "touch" == r.pointerType,
                    i = "mouse" == r.pointerType;
                  if (!(
                    i &&
                    r.sourceCapabilities &&
                    r.sourceCapabilities.firesTouchEvents
                  )) {
                    if (n) se.call(this, t, r);
                    else if (i && ce.call(this, r)) return;
                    this.callback(e, t, r);
                  }
                },
                destroy: function () {
                  (this.touch.destroy(), this.mouse.destroy());
                },
              }));
            var le = L(c.style, "touchAction"),
              ue = void 0 !== le,
              de = (function () {
                if (!ue) return !1;
                var e = {},
                  t = i.CSS && i.CSS.supports;
                return (
                  [
                    "auto",
                    "manipulation",
                    "pan-y",
                    "pan-x",
                    "pan-x pan-y",
                    "none",
                  ].forEach(function (r) {
                    e[r] = !t || i.CSS.supports("touch-action", r);
                  }),
                  e
                );
              })();
            function _e(e, t) {
              ((this.manager = e), this.set(t));
            }
            function fe(e) {
              ((this.options = s({}, this.defaults, e || {})),
                (this.id = S++),
                (this.manager = null),
                (this.options.enable = w(this.options.enable, !0)),
                (this.state = 1),
                (this.simultaneous = {}),
                (this.requireFail = []));
            }
            function he(e) {
              return 16 & e
                ? "cancel"
                : 8 & e
                  ? "end"
                  : 4 & e
                    ? "move"
                    : 2 & e
                      ? "start"
                      : "";
            }
            function pe(e) {
              return 16 == e
                ? "down"
                : 8 == e
                  ? "up"
                  : 2 == e
                    ? "left"
                    : 4 == e
                      ? "right"
                      : "";
            }
            function me(e, t) {
              var r = t.manager;
              return r ? r.get(e) : e;
            }
            function ge() {
              fe.apply(this, arguments);
            }
            function ve() {
              (ge.apply(this, arguments), (this.pX = null), (this.pY = null));
            }
            function $e() {
              ge.apply(this, arguments);
            }
            function be() {
              (fe.apply(this, arguments),
                (this._timer = null),
                (this._input = null));
            }
            function we() {
              ge.apply(this, arguments);
            }
            function ye() {
              ge.apply(this, arguments);
            }
            function ke() {
              (fe.apply(this, arguments),
                (this.pTime = !1),
                (this.pCenter = !1),
                (this._timer = null),
                (this._input = null),
                (this.count = 0));
            }
            function Ce(e, t) {
              return (
                ((t = t || {}).recognizers = w(
                  t.recognizers,
                  Ce.defaults.preset,
                )),
                new Ee(e, t)
              );
            }
            function Ee(e, t) {
              var r;
              ((this.options = s({}, Ce.defaults, t || {})),
                (this.options.inputTarget = this.options.inputTarget || e),
                (this.handlers = {}),
                (this.session = {}),
                (this.recognizers = []),
                (this.oldCssProps = {}),
                (this.element = e),
                (this.input = new (
                  (r = this).options.inputClass || (A ? K : z ? ne : j ? ae : W)
                )(r, V)),
                (this.touchAction = new _e(this, this.options.touchAction)),
                xe(this, !0),
                h(
                  this.options.recognizers,
                  function (e) {
                    var t = this.add(new e[0](e[1]));
                    (e[2] && t.recognizeWith(e[2]),
                      e[3] && t.requireFailure(e[3]));
                  },
                  this,
                ));
            }
            function xe(e, t) {
              var r,
                n = e.element;
              n.style &&
                (h(e.options.cssProps, function (i, a) {
                  ((r = L(n.style, a)),
                    t
                      ? ((e.oldCssProps[r] = n.style[r]), (n.style[r] = i))
                      : (n.style[r] = e.oldCssProps[r] || ""));
                }),
                t || (e.oldCssProps = {}));
            }
            ((_e.prototype = {
              set: function (e) {
                ("compute" == e && (e = this.compute()),
                  ue &&
                    this.manager.element.style &&
                    de[e] &&
                    (this.manager.element.style[le] = e),
                  (this.actions = e.toLowerCase().trim()));
              },
              update: function () {
                this.set(this.manager.options.touchAction);
              },
              compute: function () {
                var e = [];
                return (
                  h(this.manager.recognizers, function (t) {
                    b(t.options.enable, [t]) &&
                      (e = e.concat(t.getTouchAction()));
                  }),
                  (function (e) {
                    if (E(e, "none")) return "none";
                    var t = E(e, "pan-x"),
                      r = E(e, "pan-y");
                    return t && r
                      ? "none"
                      : t || r
                        ? t
                          ? "pan-x"
                          : "pan-y"
                        : E(e, "manipulation")
                          ? "manipulation"
                          : "auto";
                  })(e.join(" "))
                );
              },
              preventDefaults: function (e) {
                var t = e.srcEvent,
                  r = e.offsetDirection;
                if (this.manager.session.prevented) t.preventDefault();
                else {
                  var n = this.actions,
                    i = E(n, "none") && !de.none,
                    a = E(n, "pan-y") && !de["pan-y"],
                    s = E(n, "pan-x") && !de["pan-x"];
                  if (i) {
                    var o = 1 === e.pointers.length,
                      c = e.distance < 2,
                      l = e.deltaTime < 250;
                    if (o && c && l) return;
                  }
                  if (!s || !a)
                    return i || (a && 6 & r) || (s && 24 & r)
                      ? this.preventSrc(t)
                      : void 0;
                }
              },
              preventSrc: function (e) {
                ((this.manager.session.prevented = !0), e.preventDefault());
              },
            }),
              (fe.prototype = {
                defaults: {},
                set: function (e) {
                  return (
                    s(this.options, e),
                    this.manager && this.manager.touchAction.update(),
                    this
                  );
                },
                recognizeWith: function (e) {
                  if (f(e, "recognizeWith", this)) return this;
                  var t = this.simultaneous;
                  return (
                    t[(e = me(e, this)).id] ||
                      ((t[e.id] = e), e.recognizeWith(this)),
                    this
                  );
                },
                dropRecognizeWith: function (e) {
                  return (
                    f(e, "dropRecognizeWith", this) ||
                      ((e = me(e, this)), delete this.simultaneous[e.id]),
                    this
                  );
                },
                requireFailure: function (e) {
                  if (f(e, "requireFailure", this)) return this;
                  var t = this.requireFail;
                  return (
                    -1 === M(t, (e = me(e, this))) &&
                      (t.push(e), e.requireFailure(this)),
                    this
                  );
                },
                dropRequireFailure: function (e) {
                  if (f(e, "dropRequireFailure", this)) return this;
                  e = me(e, this);
                  var t = M(this.requireFail, e);
                  return (t > -1 && this.requireFail.splice(t, 1), this);
                },
                hasRequireFailures: function () {
                  return this.requireFail.length > 0;
                },
                canRecognizeWith: function (e) {
                  return !!this.simultaneous[e.id];
                },
                emit: function (e) {
                  var t = this,
                    r = this.state;
                  function n(r) {
                    t.manager.emit(r, e);
                  }
                  (r < 8 && n(t.options.event + he(r)),
                    n(t.options.event),
                    e.additionalEvent && n(e.additionalEvent),
                    r >= 8 && n(t.options.event + he(r)));
                },
                tryEmit: function (e) {
                  if (this.canEmit()) return this.emit(e);
                  this.state = 32;
                },
                canEmit: function () {
                  for (var e = 0; e < this.requireFail.length;) {
                    if (!(33 & this.requireFail[e].state)) return !1;
                    e++;
                  }
                  return !0;
                },
                recognize: function (e) {
                  var t = s({}, e);
                  if (!b(this.options.enable, [this, t]))
                    return (this.reset(), void (this.state = 32));
                  (56 & this.state && (this.state = 1),
                    (this.state = this.process(t)),
                    30 & this.state && this.tryEmit(t));
                },
                process: function (e) {},
                getTouchAction: function () {},
                reset: function () {},
              }),
              v(ge, fe, {
                defaults: { pointers: 1 },
                attrTest: function (e) {
                  var t = this.options.pointers;
                  return 0 === t || e.pointers.length === t;
                },
                process: function (e) {
                  var t = this.state,
                    r = e.eventType,
                    n = 6 & t,
                    i = this.attrTest(e);
                  return n && (8 & r || !i)
                    ? 16 | t
                    : n || i
                      ? 4 & r
                        ? 8 | t
                        : 2 & t
                          ? 4 | t
                          : 2
                      : 32;
                },
              }),
              v(ve, ge, {
                defaults: {
                  event: "pan",
                  threshold: 10,
                  pointers: 1,
                  direction: 30,
                },
                getTouchAction: function () {
                  var e = this.options.direction,
                    t = [];
                  return (
                    6 & e && t.push("pan-y"),
                    24 & e && t.push("pan-x"),
                    t
                  );
                },
                directionTest: function (e) {
                  var t = this.options,
                    r = !0,
                    n = e.distance,
                    i = e.direction,
                    a = e.deltaX,
                    s = e.deltaY;
                  return (
                    i & t.direction ||
                      (6 & t.direction
                        ? ((i = 0 === a ? 1 : a < 0 ? 2 : 4),
                          (r = a != this.pX),
                          (n = Math.abs(e.deltaX)))
                        : ((i = 0 === s ? 1 : s < 0 ? 8 : 16),
                          (r = s != this.pY),
                          (n = Math.abs(e.deltaY)))),
                    (e.direction = i),
                    r && n > t.threshold && i & t.direction
                  );
                },
                attrTest: function (e) {
                  return (
                    ge.prototype.attrTest.call(this, e) &&
                    (2 & this.state ||
                      (!(2 & this.state) && this.directionTest(e)))
                  );
                },
                emit: function (e) {
                  ((this.pX = e.deltaX), (this.pY = e.deltaY));
                  var t = pe(e.direction);
                  (t && (e.additionalEvent = this.options.event + t),
                    this._super.emit.call(this, e));
                },
              }),
              v($e, ge, {
                defaults: { event: "pinch", threshold: 0, pointers: 2 },
                getTouchAction: function () {
                  return ["none"];
                },
                attrTest: function (e) {
                  return (
                    this._super.attrTest.call(this, e) &&
                    (Math.abs(e.scale - 1) > this.options.threshold ||
                      2 & this.state)
                  );
                },
                emit: function (e) {
                  if (1 !== e.scale) {
                    var t = e.scale < 1 ? "in" : "out";
                    e.additionalEvent = this.options.event + t;
                  }
                  this._super.emit.call(this, e);
                },
              }),
              v(be, fe, {
                defaults: {
                  event: "press",
                  pointers: 1,
                  time: 251,
                  threshold: 9,
                },
                getTouchAction: function () {
                  return ["auto"];
                },
                process: function (e) {
                  var t = this.options,
                    r = e.pointers.length === t.pointers,
                    n = e.distance < t.threshold,
                    i = e.deltaTime > t.time;
                  if (((this._input = e), !n || !r || (12 & e.eventType && !i)))
                    this.reset();
                  else if (1 & e.eventType)
                    (this.reset(),
                      (this._timer = _(
                        function () {
                          ((this.state = 8), this.tryEmit());
                        },
                        t.time,
                        this,
                      )));
                  else if (4 & e.eventType) return 8;
                  return 32;
                },
                reset: function () {
                  clearTimeout(this._timer);
                },
                emit: function (e) {
                  8 === this.state &&
                    (e && 4 & e.eventType
                      ? this.manager.emit(this.options.event + "up", e)
                      : ((this._input.timeStamp = d()),
                        this.manager.emit(this.options.event, this._input)));
                },
              }),
              v(we, ge, {
                defaults: { event: "rotate", threshold: 0, pointers: 2 },
                getTouchAction: function () {
                  return ["none"];
                },
                attrTest: function (e) {
                  return (
                    this._super.attrTest.call(this, e) &&
                    (Math.abs(e.rotation) > this.options.threshold ||
                      2 & this.state)
                  );
                },
              }),
              v(ye, ge, {
                defaults: {
                  event: "swipe",
                  threshold: 10,
                  velocity: 0.3,
                  direction: 30,
                  pointers: 1,
                },
                getTouchAction: function () {
                  return ve.prototype.getTouchAction.call(this);
                },
                attrTest: function (e) {
                  var t,
                    r = this.options.direction;
                  return (
                    30 & r
                      ? (t = e.overallVelocity)
                      : 6 & r
                        ? (t = e.overallVelocityX)
                        : 24 & r && (t = e.overallVelocityY),
                    this._super.attrTest.call(this, e) &&
                      r & e.offsetDirection &&
                      e.distance > this.options.threshold &&
                      e.maxPointers == this.options.pointers &&
                      u(t) > this.options.velocity &&
                      4 & e.eventType
                  );
                },
                emit: function (e) {
                  var t = pe(e.offsetDirection);
                  (t && this.manager.emit(this.options.event + t, e),
                    this.manager.emit(this.options.event, e));
                },
              }),
              v(ke, fe, {
                defaults: {
                  event: "tap",
                  pointers: 1,
                  taps: 1,
                  interval: 300,
                  time: 250,
                  threshold: 9,
                  posThreshold: 10,
                },
                getTouchAction: function () {
                  return ["manipulation"];
                },
                process: function (e) {
                  var t = this.options,
                    r = e.pointers.length === t.pointers,
                    n = e.distance < t.threshold,
                    i = e.deltaTime < t.time;
                  if ((this.reset(), 1 & e.eventType && 0 === this.count))
                    return this.failTimeout();
                  if (n && i && r) {
                    if (4 != e.eventType) return this.failTimeout();
                    var a =
                        !this.pTime || e.timeStamp - this.pTime < t.interval,
                      s =
                        !this.pCenter ||
                        F(this.pCenter, e.center) < t.posThreshold;
                    if (
                      ((this.pTime = e.timeStamp),
                      (this.pCenter = e.center),
                      s && a ? (this.count += 1) : (this.count = 1),
                      (this._input = e),
                      0 === this.count % t.taps)
                    )
                      return this.hasRequireFailures()
                        ? ((this._timer = _(
                            function () {
                              ((this.state = 8), this.tryEmit());
                            },
                            t.interval,
                            this,
                          )),
                          2)
                        : 8;
                  }
                  return 32;
                },
                failTimeout: function () {
                  return (
                    (this._timer = _(
                      function () {
                        this.state = 32;
                      },
                      this.options.interval,
                      this,
                    )),
                    32
                  );
                },
                reset: function () {
                  clearTimeout(this._timer);
                },
                emit: function () {
                  8 == this.state &&
                    ((this._input.tapCount = this.count),
                    this.manager.emit(this.options.event, this._input));
                },
              }),
              (Ce.VERSION = "2.0.7"),
              (Ce.defaults = {
                domEvents: !1,
                touchAction: "compute",
                enable: !0,
                inputTarget: null,
                inputClass: null,
                preset: [
                  [we, { enable: !1 }],
                  [$e, { enable: !1 }, ["rotate"]],
                  [ye, { direction: 6 }],
                  [ve, { direction: 6 }, ["swipe"]],
                  [ke],
                  [ke, { event: "doubletap", taps: 2 }, ["tap"]],
                  [be],
                ],
                cssProps: {
                  userSelect: "none",
                  touchSelect: "none",
                  touchCallout: "none",
                  contentZooming: "none",
                  userDrag: "none",
                  tapHighlightColor: "rgba(0,0,0,0)",
                },
              }),
              (Ee.prototype = {
                set: function (e) {
                  return (
                    s(this.options, e),
                    e.touchAction && this.touchAction.update(),
                    e.inputTarget &&
                      (this.input.destroy(),
                      (this.input.target = e.inputTarget),
                      this.input.init()),
                    this
                  );
                },
                stop: function (e) {
                  this.session.stopped = e ? 2 : 1;
                },
                recognize: function (e) {
                  var t = this.session;
                  if (!t.stopped) {
                    var r;
                    this.touchAction.preventDefaults(e);
                    var n = this.recognizers,
                      i = t.curRecognizer;
                    (!i || (i && 8 & i.state)) && (i = t.curRecognizer = null);
                    for (var a = 0; a < n.length;)
                      ((r = n[a]),
                        2 === t.stopped ||
                        (i && r != i && !r.canRecognizeWith(i))
                          ? r.reset()
                          : r.recognize(e),
                        !i && 14 & r.state && (i = t.curRecognizer = r),
                        a++);
                  }
                },
                get: function (e) {
                  if (e instanceof fe) return e;
                  for (var t = this.recognizers, r = 0; r < t.length; r++)
                    if (t[r].options.event == e) return t[r];
                  return null;
                },
                add: function (e) {
                  if (f(e, "add", this)) return this;
                  var t = this.get(e.options.event);
                  return (
                    t && this.remove(t),
                    this.recognizers.push(e),
                    (e.manager = this),
                    this.touchAction.update(),
                    e
                  );
                },
                remove: function (e) {
                  if (f(e, "remove", this)) return this;
                  if ((e = this.get(e))) {
                    var t = this.recognizers,
                      r = M(t, e);
                    -1 !== r && (t.splice(r, 1), this.touchAction.update());
                  }
                  return this;
                },
                on: function (e, t) {
                  if (void 0 !== e && void 0 !== t) {
                    var r = this.handlers;
                    return (
                      h(x(e), function (e) {
                        ((r[e] = r[e] || []), r[e].push(t));
                      }),
                      this
                    );
                  }
                },
                off: function (e, t) {
                  if (void 0 !== e) {
                    var r = this.handlers;
                    return (
                      h(x(e), function (e) {
                        t ? r[e] && r[e].splice(M(r[e], t), 1) : delete r[e];
                      }),
                      this
                    );
                  }
                },
                emit: function (e, t) {
                  this.options.domEvents &&
                    (function (e, t) {
                      var r = a.createEvent("Event");
                      (r.initEvent(e, !0, !0),
                        (r.gesture = t),
                        t.target.dispatchEvent(r));
                    })(e, t);
                  var r = this.handlers[e] && this.handlers[e].slice();
                  if (r && r.length) {
                    ((t.type = e),
                      (t.preventDefault = function () {
                        t.srcEvent.preventDefault();
                      }));
                    for (var n = 0; n < r.length;) (r[n](t), n++);
                  }
                },
                destroy: function () {
                  (this.element && xe(this, !1),
                    (this.handlers = {}),
                    (this.session = {}),
                    this.input.destroy(),
                    (this.element = null));
                },
              }),
              s(Ce, {
                INPUT_START: 1,
                INPUT_MOVE: 2,
                INPUT_END: 4,
                INPUT_CANCEL: 8,
                STATE_POSSIBLE: 1,
                STATE_BEGAN: 2,
                STATE_CHANGED: 4,
                STATE_ENDED: 8,
                STATE_RECOGNIZED: 8,
                STATE_CANCELLED: 16,
                STATE_FAILED: 32,
                DIRECTION_NONE: 1,
                DIRECTION_LEFT: 2,
                DIRECTION_RIGHT: 4,
                DIRECTION_UP: 8,
                DIRECTION_DOWN: 16,
                DIRECTION_HORIZONTAL: 6,
                DIRECTION_VERTICAL: 24,
                DIRECTION_ALL: 30,
                Manager: Ee,
                Input: H,
                TouchAction: _e,
                TouchInput: ne,
                MouseInput: W,
                PointerEventInput: K,
                TouchMouseInput: ae,
                SingleTouchInput: ee,
                Recognizer: fe,
                AttrRecognizer: ge,
                Tap: ke,
                Pan: ve,
                Swipe: ye,
                Pinch: $e,
                Rotate: we,
                Press: be,
                on: y,
                off: k,
                each: h,
                merge: g,
                extend: m,
                assign: s,
                inherit: v,
                bindFn: $,
                prefixed: L,
              }),
              ((void 0 !== i
                ? i
                : "undefined" != typeof self
                  ? self
                  : {}
              ).Hammer = Ce),
              void 0 ===
                (n = function () {
                  return Ce;
                }.call(t, r, t, e)) || (e.exports = n));
          })(window, document);
        },
        function (e, t, r) {
          r.r(t);
          var n = r(0),
            i = r.n(n),
            a = ["swipe", "swipeleft", "swiperight", "swipeup", "swipedown"],
            s = function (e, t) {
              var r = new i.a(e);
              r.get("swipe").set(t);
              for (
                var n = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  s = 0,
                  o = a;
                s < o.length;
                s++
              )
                n(o[s]);
              return {
                update: function (e) {
                  r.get("swipe").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = a; e < t.length; e++) {
                    var n = t[e];
                    r.off(n);
                  }
                },
              };
            },
            o = [
              "pan",
              "panstart",
              "panmove",
              "panend",
              "pancancel",
              "panleft",
              "panright",
              "panup",
              "pandown",
            ],
            c = function (e, t) {
              var r = new i.a(e);
              r.get("pan").set(t);
              for (
                var n = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  a = 0,
                  s = o;
                a < s.length;
                a++
              )
                n(s[a]);
              return {
                update: function (e) {
                  r.get("pan").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = o; e < t.length; e++) {
                    var n = t[e];
                    r.off(n);
                  }
                },
              };
            },
            l = [
              "pinch",
              "pinchstart",
              "pinchmove",
              "pinchend",
              "pinchcancel",
              "pinchin",
              "pinchout",
            ],
            u = function (e, t) {
              var r = new i.a(e);
              r.get("pinch").set(t);
              for (
                var n = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  a = 0,
                  s = l;
                a < s.length;
                a++
              )
                n(s[a]);
              return {
                update: function (e) {
                  r.get("pinch").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = l; e < t.length; e++) {
                    var n = t[e];
                    r.off(n);
                  }
                },
              };
            },
            d = ["press", "pressup"],
            _ = function (e, t) {
              var r = new i.a(e);
              r.get("press").set(t);
              for (
                var n = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  a = 0,
                  s = d;
                a < s.length;
                a++
              )
                n(s[a]);
              return {
                update: function (e) {
                  r.get("press").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = d; e < t.length; e++) {
                    var n = t[e];
                    r.off(n);
                  }
                },
              };
            },
            f = [
              "rotate",
              "rotatestart",
              "rotatemove",
              "rotateend",
              "rotatecancel",
            ],
            h = function (e, t) {
              var r = new i.a(e);
              r.get("rotate").set(t);
              for (
                var n = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  a = 0,
                  s = f;
                a < s.length;
                a++
              )
                n(s[a]);
              return {
                update: function (e) {
                  r.get("rotate").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = f; e < t.length; e++) {
                    var n = t[e];
                    r.off(n);
                  }
                },
              };
            },
            p = ["tap"],
            m = function (e, t) {
              var r = new i.a(e);
              r.get("tap").set(t);
              for (
                var n = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  a = 0,
                  s = p;
                a < s.length;
                a++
              )
                n(s[a]);
              return {
                update: function (e) {
                  r.get("tap").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = p; e < t.length; e++) {
                    var n = t[e];
                    r.off(n);
                  }
                },
              };
            };
          (r.d(t, "Hammer", function () {
            return i.a;
          }),
            r.d(t, "swipe", function () {
              return s;
            }),
            r.d(t, "pan", function () {
              return c;
            }),
            r.d(t, "pinch", function () {
              return u;
            }),
            r.d(t, "press", function () {
              return _;
            }),
            r.d(t, "rotate", function () {
              return h;
            }),
            r.d(t, "tap", function () {
              return m;
            }),
            (t.default = {
              Hammer: i.a,
              swipe: s,
              pan: c,
              pinch: u,
              press: _,
              rotate: h,
              tap: m,
            }));
        },
      ])));
  });
  function Ht(e) {
    let t, r, n, i;
    return {
      c() {
        ((t = me("svg")),
          (r = me("path")),
          (n = me("path")),
          (i = me("path")),
          this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var a = Ce(t);
        ((r = De(a, "path", {
          d: !0,
          "stroke-width": !0,
          "stroke-linejoin": !0,
        })),
          Ce(r).forEach(fe),
          (n = De(a, "path", {
            d: !0,
            "stroke-width": !0,
            "stroke-linejoin": !0,
          })),
          Ce(n).forEach(fe),
          (i = De(a, "path", {
            d: !0,
            "stroke-width": !0,
            "stroke-linejoin": !0,
          })),
          Ce(i).forEach(fe),
          a.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          r,
          "d",
          "M12.6667 14H13.5417C13.9281 13.9988 14.2983 13.8404 14.5716 13.5593C14.8448 13.2783 14.9988 12.8975 15 12.5V6.5C14.9988 6.10254 14.8448 5.7217 14.5716 5.44065C14.2983 5.1596 13.9281 5.00119 13.5417 5H2.45833C2.07191 5.00119 1.70165 5.1596 1.42841 5.44065C1.15517 5.7217 1.00115 6.10254 1 6.5V12.5C1.00115 12.8975 1.15517 13.2783 1.42841 13.5593C1.70165 13.8404 2.07191 13.9988 2.45833 14H3.33333",
        ),
          ke(r, "stroke-width", "1.84173"),
          ke(r, "stroke-linejoin", "round"),
          ke(
            n,
            "d",
            "M11.24 9H4.76C4.34026 9 4 9.36644 4 9.81846V15.1815C4 15.6336 4.34026 16 4.76 16H11.24C11.6597 16 12 15.6336 12 15.1815V9.81846C12 9.36644 11.6597 9 11.24 9Z",
          ),
          ke(n, "stroke-width", "1.84173"),
          ke(n, "stroke-linejoin", "round"),
          ke(
            i,
            "d",
            "M12.6318 4.36848V3.42111C12.6307 3.00273 12.4778 2.60185 12.2066 2.30601C11.9354 2.01017 11.568 1.84341 11.1844 1.84216H4.81602C4.43251 1.84341 4.06503 2.01017 3.79384 2.30601C3.52266 2.60185 3.3698 3.00273 3.36865 3.42111V4.36848",
          ),
          ke(i, "stroke-width", "1.84173"),
          ke(i, "stroke-linejoin", "round"),
          ke(t, "class", "ac-icon-print svelte-12ay8b2"),
          ke(t, "width", "16"),
          ke(t, "height", "17"),
          ke(t, "viewBox", "0 0 16 17"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, a) {
        (_e(e, t, a), ue(t, r), ue(t, n), ue(t, i));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Vt(e) {
    return [];
  }
  class Pt extends ht {
    constructor(e) {
      (super(), ft(this, e, Vt, Ht, Z, {}));
    }
  }
  function Bt(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "fill-rule", "evenodd"),
          ke(r, "clip-rule", "evenodd"),
          ke(
            r,
            "d",
            "M9.81045 0.663936C9.43502 0.39262 8.92792 0.39262 8.55248 0.663936L6.03659 2.48209C5.55591 2.82947 5.44784 3.50075 5.79521 3.98144C6.14259 4.46212 6.81387 4.57019 7.29456 4.22281L8.10762 3.63524V9.716C8.10762 10.3091 8.5884 10.7898 9.18147 10.7898C9.77454 10.7898 10.2553 10.3091 10.2553 9.716V3.63524L11.0684 4.22281C11.5491 4.57019 12.2203 4.46212 12.5677 3.98144C12.9151 3.50075 12.807 2.82947 12.3263 2.48209L9.81045 0.663936ZM3.23678 6.99969C3.23678 6.37838 2.73311 5.87471 2.1118 5.87471C1.49049 5.87471 0.986816 6.37838 0.986816 6.99969V12.9543C0.986816 14.7052 2.40626 16.1247 4.15723 16.1247H13.8425C15.5934 16.1247 17.0129 14.7052 17.0129 12.9543V6.99969C17.0129 6.37838 16.5092 5.87471 15.8879 5.87471C15.2666 5.87471 14.7629 6.37838 14.7629 6.99969V12.9543C14.7629 13.4626 14.3508 13.8747 13.8425 13.8747H4.15723C3.64888 13.8747 3.23678 13.4626 3.23678 12.9543V6.99969Z",
          ),
          ke(t, "class", "ac-icon-share svelte-18if43t"),
          ke(t, "width", "18"),
          ke(t, "height", "17"),
          ke(t, "viewBox", "0 0 18 17"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Nt(e) {
    return [];
  }
  class qt extends ht {
    constructor(e) {
      (super(), ft(this, e, Nt, Bt, Z, {}));
    }
  }
  var Ft = {
      cgs_article_cell_favorite_add_action: "Afegeix als preferits",
      cgs_article_cell_favorite_remove_action: "Elimina dels preferits",
      cgs_article_cell_more_options_action: "Més opcions",
      cgs_article_cell_reading_time: "{time} min",
      cgs_article_reader_audio_listen: "Escoltar",
      cgs_article_reader_bookmark_cancel: "Cancellar",
      cgs_article_reader_bookmark_confirmation: "L'article ha estat registrat",
      cgs_article_reader_dropdown_bookmark: "Deseu aquest article",
      cgs_article_reader_dropdown_print: "Imprimeix algunes pàgines",
      cgs_article_reader_dropdown_share_this_article:
        "Comparteix aquesta publicació",
      cgs_article_reader_error_close: "Tanca",
      cgs_article_reader_error_description:
        "Estem experimentant petits problemes tècnics. Si us plau, torneu-ho a intentar en uns moments.",
      cgs_article_reader_error_title: "¡Vaja!",
      cgs_article_reader_error_try_again: "Torna a provar-ho",
      cgs_article_reader_issue_banner_button: "Ver este publicación",
      cgs_article_reader_issue_banner_from_issue:
        "Este artículo proviene del n.{issueNumber}",
      cgs_article_reader_issue_banner_published_on:
        "Publicado en {releaseDate}",
      cgs_article_reader_next: "Següent",
      cgs_article_reader_previous: "Anterior",
      cgs_article_reader_reading_time: "{time} min",
      cgs_article_reader_results: "Resultat - {index} de {total}",
      cgs_article_reader_share_copy: "Per copiar",
      cgs_article_reader_share_copy_link: "Copio l'enllaç:",
      cgs_article_reader_share_email_body:
        "Hola, t'aconsello que llegeixis l'article {articleTitle} al següent enllaç: {articleLink}.",
      cgs_article_reader_share_share_article: "Comparteix aquest article",
      cgs_article_reader_share_share_article_via:
        "Comparteixo aquest article a través de:",
      cgs_block_container_see_all_button: "Veure-ho tot",
      cgs_button_loading_description: "S'està carregant",
      cgs_cell_locked_label: "Contingut bloquejat",
      cgs_content_info_read_button: "Llegeix",
      cgs_issue_cell_free_pages_tag: {
        one: "{count} pàgina gratuïta",
        other: "{count} pàgines gratuïtes",
      },
      cgs_pdf_reader_ad_block_description:
        "Si vols que les teves preferències de lectura es guardin de forma automàtica, has de desactivar el teu bloquejador d'anuncis.",
      cgs_pdf_reader_ad_block_title:
        "Estàs utilitzant un bloquejador d'anuncis",
      cgs_pdf_reader_article_card_reading_time: "{time} min",
      cgs_pdf_reader_audio_dialog_description:
        "La reproducció s'aturarà en sortir d'aquesta publicació",
      cgs_pdf_reader_audio_dialog_leave: "Surt de la publicació",
      cgs_pdf_reader_audio_dialog_stay: "Queda't i segueix escoltant",
      cgs_pdf_reader_audio_dialog_title:
        "S'està reproduint un article d'àudio...",
      cgs_pdf_reader_back_cover_ad_message:
        "Aquest contingut desapareixerà en {time} segons",
      cgs_pdf_reader_bookmark_article_confirmation:
        "L'article ha estat registrat",
      cgs_pdf_reader_bookmark_page_confirmation: "La pàgina s'ha desat",
      cgs_pdf_reader_bookmark_page_view_library: "Veure la biblioteca",
      cgs_pdf_reader_bottom_bar_all: "Tots",
      cgs_pdf_reader_dropdown_display: "Visualització",
      cgs_pdf_reader_dropdown_download: "Descarrega",
      cgs_pdf_reader_dropdown_listen: "Escolta",
      cgs_pdf_reader_dropdown_print_some_pages: "Imprimeix algunes pàgines",
      cgs_pdf_reader_dropdown_share_this_edition:
        "Comparteix aquesta publicació",
      cgs_pdf_reader_dropdown_theme: "Tema",
      cgs_pdf_reader_dropdown_tutorial: "Guia",
      cgs_pdf_reader_error_close: "Tanca",
      cgs_pdf_reader_error_code: "Code: <span>{code}</span>",
      cgs_pdf_reader_error_description:
        "Estem experimentant petits problemes tècnics. Si us plau, torneu-ho a intentar en uns moments.",
      cgs_pdf_reader_error_title: "¡Vaja!",
      cgs_pdf_reader_error_try_again: "Torna a provar-ho",
      cgs_pdf_reader_search_minimum_characters:
        "La cerca ha d'incloure almenys 3 caràcters",
      cgs_pdf_reader_search_no_result_description:
        "Si us plau, comprova els termes de la teva cerca o inicia una nova cerca",
      cgs_pdf_reader_search_no_result_title:
        'Ho sentim, no s\'han trobat resultats per "{search}"',
      cgs_pdf_reader_search_placeholder: "Introdueix la cerca",
      cgs_pdf_reader_search_results: { one: "Resultat", other: "Resultats" },
      cgs_pdf_reader_share_copy: "Per copiar",
      cgs_pdf_reader_share_copy_link: "Copio l'enllaç:",
      cgs_pdf_reader_share_email_body:
        "Hola, us aconsello llegir {editionTitle} al següent enllaç: {editionLink}",
      cgs_pdf_reader_share_share_edition: "Comparteix aquesta publicació",
      cgs_pdf_reader_share_share_edition_via:
        "Comparteixo aquesta publicació a través de:",
      cgs_pdf_reader_toast_box_cancel: "Cancellar",
      cgs_pdf_reader_tutorial_articles_description:
        "Personalitza la teva experiència de lectura: mode fosc, mida de text, brillantor, tot accessible amb un sol clic.",
      cgs_pdf_reader_tutorial_articles_title:
        "<span>Una experiència de</span>lectura d'articles millorada",
      cgs_pdf_reader_tutorial_navigate_description:
        "Troba els teus temes favorits gràcies a les etiquetes a la part inferior de la pantalla. Feu clic a la fletxa per mostrar i amagar totes les pàgines.",
      cgs_pdf_reader_tutorial_navigate_title:
        "Navega fàcilment<span>al teu número</span>",
      cgs_pdf_reader_tutorial_notification_description:
        "Descobreix les noves funcions",
      cgs_pdf_reader_tutorial_notification_title: "Benvingut al teu lector",
      cgs_pdf_reader_tutorial_save_description:
        "Guarda els teus articles preferits i els que vulguis llegir més tard.",
      cgs_pdf_reader_tutorial_save_title: "Guarda els articles",
      cgs_pdf_reader_tutorial_share_description:
        "Comparteix fàcilment amb altres els teus articles preferits.",
      cgs_pdf_reader_tutorial_share_title:
        "T'ha agradat un article?<span>Comparteix-lo!</span>",
      cgs_pdf_reader_tutorial_skip: "Omet",
      cgs_pdf_reader_tutorial_start_to_read: "Comença a llegir",
      cgs_pdf_reader_tutorial_summary_description:
        "Descobreix un cop d'ull el contingut del teu número, fes scroll i filtra per trobar fàcilment l'article que cerques.",
      cgs_pdf_reader_tutorial_summary_title:
        "<span>Trobeu tots els articles a la</span>taula de contingut",
    },
    Rt = {
      cgs_article_cell_favorite_add_action: "Zu Favoriten hinzufügen",
      cgs_article_cell_favorite_remove_action: "Aus Favoriten entfernen",
      cgs_article_cell_more_options_action: "Mehr Optionen",
      cgs_article_cell_reading_time: "{time} min",
      cgs_article_reader_audio_listen: "Anhören",
      cgs_article_reader_bookmark_cancel: "Abbrechen",
      cgs_article_reader_bookmark_confirmation: "Der Artikel wurde gespeichert",
      cgs_article_reader_dropdown_bookmark:
        "Diesen Artikel als Lesezeichen speichern",
      cgs_article_reader_dropdown_print: "Einige Seiten drucken",
      cgs_article_reader_dropdown_share_this_article: "Diese Ausgabe teilen",
      cgs_article_reader_error_close: "Schließen",
      cgs_article_reader_error_description:
        "Wir haben einige technische Probleme. Versuchen Sie es in wenigen Augenblicken erneut.",
      cgs_article_reader_error_title: "Hoppla!",
      cgs_article_reader_error_try_again: "Erneut versuchen",
      cgs_article_reader_issue_banner_button: "Diese Ausgabe öffnen",
      cgs_article_reader_issue_banner_from_issue:
        "Dieser Artikel stammt aus Nr.{issueNumber}",
      cgs_article_reader_issue_banner_published_on:
        "Veröffentlicht am {releaseDate}",
      cgs_article_reader_next: "Weiter",
      cgs_article_reader_previous: "Zurück",
      cgs_article_reader_reading_time: "{time} min",
      cgs_article_reader_results: "Ergebnis - {index} von {total}",
      cgs_article_reader_share_copy: "Kopieren",
      cgs_article_reader_share_copy_link: "Link kopieren:",
      cgs_article_reader_share_email_body:
        "Hallo, vielleicht interessiert dich der Artikel {articleTitle}, verfügbar unter folgendem Link: {articleLink}",
      cgs_article_reader_share_share_article: "Diesen Artikel teilen",
      cgs_article_reader_share_share_article_via:
        "Ich teile diesen Artikel über:",
      cgs_block_container_see_all_button: "Alle anzeigen",
      cgs_button_loading_description: "Wird geladen",
      cgs_cell_locked_label: "Gesperrter Inhalt",
      cgs_content_info_read_button: "Lesen",
      cgs_issue_cell_free_pages_tag: {
        one: "{count} kostenlose Seite",
        other: "{count} kostenlose Seiten",
      },
      cgs_pdf_reader_ad_block_description:
        "Indem Sie Ihren Werbeblocker deaktivieren, können Ihre Leseeinstellungen automatisch gespeichert werden.",
      cgs_pdf_reader_ad_block_title: "Sie verwenden einen Werbeblocker.",
      cgs_pdf_reader_article_card_reading_time: "{time} min",
      cgs_pdf_reader_audio_dialog_description:
        "Das Audio wird gestoppt, wenn Sie diese Ausgabe verlassen",
      cgs_pdf_reader_audio_dialog_leave: "Ausgabe verlassen",
      cgs_pdf_reader_audio_dialog_stay: "Bleiben und weiter zuhören",
      cgs_pdf_reader_audio_dialog_title:
        "Ein Audioartikel wird gerade abgespielt...",
      cgs_pdf_reader_back_cover_ad_message:
        "Dieser Inhalt verschwindet in {time} Sekunden",
      cgs_pdf_reader_bookmark_article_confirmation:
        "Der Artikel wurde gespeichert",
      cgs_pdf_reader_bookmark_page_confirmation: "Die Seite wurde gespeichert",
      cgs_pdf_reader_bookmark_page_view_library: "Bibliothek anzeigen",
      cgs_pdf_reader_bottom_bar_all: "Alle",
      cgs_pdf_reader_dropdown_display: "Anzeige",
      cgs_pdf_reader_dropdown_download: "Herunterladen",
      cgs_pdf_reader_dropdown_listen: "Anhören",
      cgs_pdf_reader_dropdown_print_some_pages: "Einige Seiten drucken",
      cgs_pdf_reader_dropdown_share_this_edition: "Diese Ausgabe teilen",
      cgs_pdf_reader_dropdown_theme: "Thema",
      cgs_pdf_reader_dropdown_tutorial: "Leitfaden",
      cgs_pdf_reader_error_close: "Schließen",
      cgs_pdf_reader_error_code: "Code: <span>{code}</span>",
      cgs_pdf_reader_error_description:
        "Wir haben einige technische Probleme. Versuchen Sie es in einem Moment erneut.",
      cgs_pdf_reader_error_title: "Hoppla!",
      cgs_pdf_reader_error_try_again: "Erneut versuchen",
      cgs_pdf_reader_search_minimum_characters:
        "Ihre Suche muss mindestens drei Zeichen enthalten",
      cgs_pdf_reader_search_no_result_description:
        "Bitte überprüfen Sie Ihre Suche oder versuchen Sie es erneut",
      cgs_pdf_reader_search_no_result_title:
        'Leider konnten wir keine Übereinstimmung für "{search}" finden',
      cgs_pdf_reader_search_placeholder: "Suche eingeben",
      cgs_pdf_reader_search_results: { one: "Ergebnis", other: "Ergebnisse" },
      cgs_pdf_reader_share_copy: "Kopieren",
      cgs_pdf_reader_share_copy_link: "Den Link kopieren:",
      cgs_pdf_reader_share_email_body:
        "Hallo, vielleicht interessiert Sie diese Ausgabe von {editionTitle}: {editionLink}",
      cgs_pdf_reader_share_share_edition: "Diese Ausgabe teilen",
      cgs_pdf_reader_share_share_edition_via: "Ich teile diese Ausgabe über:",
      cgs_pdf_reader_toast_box_cancel: "Abbrechen",
      cgs_pdf_reader_tutorial_articles_description:
        "Passe dein Leseerlebnis an: Dunkelmodus, Schriftgröße, Helligkeit, alles mit einem Klick erreichbar.",
      cgs_pdf_reader_tutorial_articles_title:
        "<span>Ein verbessertes</span>Leseerlebnis für Artikel",
      cgs_pdf_reader_tutorial_navigate_description:
        "Finden Sie Ihre Lieblingsthemen dank der Tags am unteren Bildschirmrand. Klicken Sie auf den Pfeil, um alle Seiten ein- und auszublenden.",
      cgs_pdf_reader_tutorial_navigate_title:
        "Einfach durch<span>deine ausgabe navigieren</span>",
      cgs_pdf_reader_tutorial_notification_description:
        "Entdecke die neuen Funktionen",
      cgs_pdf_reader_tutorial_notification_title:
        "Willkommen in deiner leseansicht",
      cgs_pdf_reader_tutorial_save_description:
        "Mit einem Klick kannst du deine Artikel für später speichern oder teilen.",
      cgs_pdf_reader_tutorial_save_title: "Artikel speichern",
      cgs_pdf_reader_tutorial_share_description:
        "Teilen Sie Ihre Lieblingsartikel ganz einfach mit anderen.",
      cgs_pdf_reader_tutorial_share_title:
        "Ein artikel hat dir gefallen?<span>Speichern und teilen!</span>",
      cgs_pdf_reader_tutorial_skip: "Überspringen",
      cgs_pdf_reader_tutorial_start_to_read: "Lesen beginnen",
      cgs_pdf_reader_tutorial_summary_description:
        "Entdecke auf einen Blick den gesamten Inhalt einer Ausgabe. Scrolle und filtere, um schnell den passenden Artikel zu finden.",
      cgs_pdf_reader_tutorial_summary_title:
        "<span>Finden Sie alle Artikel im</span>Inhaltsverzeichnis",
    },
    Ut = {
      cgs_article_cell_favorite_add_action: "Add to favorites",
      cgs_article_cell_favorite_remove_action: "Remove from favorites",
      cgs_article_cell_more_options_action: "More options",
      cgs_article_cell_reading_time: "{time} min",
      cgs_article_reader_audio_listen: "Listen",
      cgs_article_reader_bookmark_cancel: "Cancel",
      cgs_article_reader_bookmark_confirmation: "The article has been saved",
      cgs_article_reader_dropdown_bookmark: "Bookmark this article",
      cgs_article_reader_dropdown_print: "Print some pages",
      cgs_article_reader_dropdown_share_this_article: "Share this issue",
      cgs_article_reader_error_close: "Close",
      cgs_article_reader_error_description:
        "We are having some technical issues. Try again in a few moments.",
      cgs_article_reader_error_title: "Oops!",
      cgs_article_reader_error_try_again: "Try again",
      cgs_article_reader_issue_banner_button: "Open this issue",
      cgs_article_reader_issue_banner_from_issue:
        "This article comes from no.{issueNumber}",
      cgs_article_reader_issue_banner_published_on:
        "Published on {releaseDate}",
      cgs_article_reader_next: "Next",
      cgs_article_reader_previous: "Previous",
      cgs_article_reader_reading_time: "{time} min",
      cgs_article_reader_results: "Result - {index} out of {total}",
      cgs_article_reader_share_copy: "Copy",
      cgs_article_reader_share_copy_link: "Copy the link:",
      cgs_article_reader_share_email_body:
        "Hello, you might be interested in the article {articleTitle} available at the following link: {articleLink}",
      cgs_article_reader_share_share_article: "Share this article",
      cgs_article_reader_share_share_article_via:
        "I'm sharing this article via:",
      cgs_block_container_see_all_button: "See all",
      cgs_button_loading_description: "Loading",
      cgs_cell_locked_label: "Locked content",
      cgs_content_info_read_button: "Read",
      cgs_issue_cell_free_pages_tag: {
        one: "{count} free page",
        other: "{count} free pages",
      },
      cgs_pdf_reader_ad_block_description:
        "By disabling your Ad blocker, you will allow your reading preferences to be saved automatically.",
      cgs_pdf_reader_ad_block_title: "You are using an ad blocker",
      cgs_pdf_reader_article_card_reading_time: "{time} min",
      cgs_pdf_reader_audio_dialog_description:
        "The audio will stop when you leave this issue",
      cgs_pdf_reader_audio_dialog_leave: "Leave the issue",
      cgs_pdf_reader_audio_dialog_stay: "Stay and keep listening",
      cgs_pdf_reader_audio_dialog_title:
        "An audio article is currently playing...",
      cgs_pdf_reader_back_cover_ad_message:
        "This content will disappear in {time} seconds",
      cgs_pdf_reader_bookmark_article_confirmation:
        "The article has been saved",
      cgs_pdf_reader_bookmark_page_confirmation: "The page has been saved",
      cgs_pdf_reader_bookmark_page_view_library: "View library",
      cgs_pdf_reader_bottom_bar_all: "All",
      cgs_pdf_reader_dropdown_display: "Display",
      cgs_pdf_reader_dropdown_download: "Download",
      cgs_pdf_reader_dropdown_listen: "Listen",
      cgs_pdf_reader_dropdown_print_some_pages: "Print some pages",
      cgs_pdf_reader_dropdown_share_this_edition: "Share this issue",
      cgs_pdf_reader_dropdown_theme: "Theme",
      cgs_pdf_reader_dropdown_tutorial: "Guide",
      cgs_pdf_reader_error_close: "Close",
      cgs_pdf_reader_error_code: "Code: <span>{code}</span>",
      cgs_pdf_reader_error_description:
        "We are having some technical issues. Try again in a few moments.",
      cgs_pdf_reader_error_title: "Oops!",
      cgs_pdf_reader_error_try_again: "Try again",
      cgs_pdf_reader_search_minimum_characters:
        "Your search must include at least three characters",
      cgs_pdf_reader_search_no_result_description:
        "Please double check your search or try again",
      cgs_pdf_reader_search_no_result_title:
        'Sorry we couldn\'t find any match for "{search}"',
      cgs_pdf_reader_search_placeholder: "Enter your search",
      cgs_pdf_reader_search_results: { one: "Result", other: "Results" },
      cgs_pdf_reader_share_copy: "Copy",
      cgs_pdf_reader_share_copy_link: "Copy the link:",
      cgs_pdf_reader_share_email_body:
        "Hello, you might be interested in reading this issue of {editionTitle}: {editionLink}",
      cgs_pdf_reader_share_share_edition: "Share this issue",
      cgs_pdf_reader_share_share_edition_via: "I'm sharing this edition via:",
      cgs_pdf_reader_toast_box_cancel: "Cancel",
      cgs_pdf_reader_tutorial_articles_description:
        "Customize your reading experience: dark mode, text size, brightness, all accessible in one click.",
      cgs_pdf_reader_tutorial_articles_title:
        "<span>An enhanced article</span>reading experience",
      cgs_pdf_reader_tutorial_navigate_description:
        "Find your favorite subjects thanks to tags at the bottom of the screen. Click on the arrow to show and hide all pages.",
      cgs_pdf_reader_tutorial_navigate_title:
        "Navigate easily<span>in your issue</span>",
      cgs_pdf_reader_tutorial_notification_description:
        "Discover the new features",
      cgs_pdf_reader_tutorial_notification_title: "Welcome to your reader!",
      cgs_pdf_reader_tutorial_save_description:
        "Save your favorite articles and those you want to read later.",
      cgs_pdf_reader_tutorial_save_title: "Save articles",
      cgs_pdf_reader_tutorial_share_description:
        "Easily share with others your favorite articles.",
      cgs_pdf_reader_tutorial_share_title:
        "Liked an article?<span>Share it!</span>",
      cgs_pdf_reader_tutorial_skip: "Skip",
      cgs_pdf_reader_tutorial_start_to_read: "Start to read",
      cgs_pdf_reader_tutorial_summary_description:
        "Discover at a glance the content of your issue, scroll and filter to easily find the article you are looking for.",
      cgs_pdf_reader_tutorial_summary_title:
        "<span>Find all articles in the</span>table of contents",
    },
    Wt = {
      cgs_article_cell_favorite_add_action: "Agregar a favoritos",
      cgs_article_cell_favorite_remove_action: "Eliminar de favoritos",
      cgs_article_cell_more_options_action: "Más opciones",
      cgs_article_cell_reading_time: "{time} min",
      cgs_article_reader_audio_listen: "Escuchar",
      cgs_article_reader_bookmark_cancel: "Cancelar",
      cgs_article_reader_bookmark_confirmation: "El artículo está registrado",
      cgs_article_reader_dropdown_bookmark: "Guarde este artículo",
      cgs_article_reader_dropdown_print: "Imprimir algunas páginas",
      cgs_article_reader_dropdown_share_this_article:
        "Comparte esta publicaciòn",
      cgs_article_reader_error_close: "Cerrar",
      cgs_article_reader_error_description:
        "Estamos experimentando pequeños problemas técnicos. Por favor, inténtelo de nuevo en unos momentos.",
      cgs_article_reader_error_title: "¡Ay!",
      cgs_article_reader_error_try_again: "Inténtalo de nuevo",
      cgs_article_reader_issue_banner_button: "Ver este publicación",
      cgs_article_reader_issue_banner_from_issue:
        "Este artículo proviene del n.{issueNumber}",
      cgs_article_reader_issue_banner_published_on:
        "Publicado en {releaseDate}",
      cgs_article_reader_next: "Siguiente",
      cgs_article_reader_previous: "Previo",
      cgs_article_reader_reading_time: "{time} min",
      cgs_article_reader_results: "Resultado - {index} de {total}",
      cgs_article_reader_share_copy: "Copiar",
      cgs_article_reader_share_copy_link: "Copio el enlace :",
      cgs_article_reader_share_email_body:
        "Hola, te aconsejo que leas el artículo {articleTitle} en el siguiente enlace : {articleLink}.",
      cgs_article_reader_share_share_article: "Comparte este artículo",
      cgs_article_reader_share_share_article_via:
        "Comparte este artículoComparto este artículo a través de :",
      cgs_block_container_see_all_button: "Ver todo",
      cgs_button_loading_description: "Cargando",
      cgs_cell_locked_label: "Contenido bloqueado",
      cgs_content_info_read_button: "Leer",
      cgs_issue_cell_free_pages_tag: {
        one: "{count} página gratis",
        other: "{count} páginas gratis",
      },
      cgs_pdf_reader_ad_block_description:
        "Si deseas que tus preferencias de lectura se guarden de manera automática, tienes que desactiva tu bloqueador de anuncios.",
      cgs_pdf_reader_ad_block_title:
        "Estas utilizando un bloqueador de anuncios",
      cgs_pdf_reader_article_card_reading_time: "{time} min",
      cgs_pdf_reader_audio_dialog_description:
        "La reproducción se detendrá al salir de esta publicación",
      cgs_pdf_reader_audio_dialog_leave: "Salir de la publicación",
      cgs_pdf_reader_audio_dialog_stay: "Permanecer y seguir escuchando",
      cgs_pdf_reader_audio_dialog_title:
        "Se está reproduciendo un artículo de audio...",
      cgs_pdf_reader_back_cover_ad_message:
        "Este contenido desaparecerá en {time} segundos",
      cgs_pdf_reader_bookmark_article_confirmation:
        "El artículo está registrado",
      cgs_pdf_reader_bookmark_page_confirmation: "La página está guardada",
      cgs_pdf_reader_bookmark_page_view_library: "Ver biblioteca",
      cgs_pdf_reader_bottom_bar_all: "Todos",
      cgs_pdf_reader_dropdown_display: "Vista",
      cgs_pdf_reader_dropdown_download: "Descargar",
      cgs_pdf_reader_dropdown_listen: "Escuchar",
      cgs_pdf_reader_dropdown_print_some_pages: "Imprimir algunas páginas",
      cgs_pdf_reader_dropdown_share_this_edition: "Comparte esta publicaciòn",
      cgs_pdf_reader_dropdown_theme: "Tema",
      cgs_pdf_reader_dropdown_tutorial: "Guía",
      cgs_pdf_reader_error_close: "Cerrar",
      cgs_pdf_reader_error_code: "Code : <span>{code}</span>",
      cgs_pdf_reader_error_description:
        "Estamos experimentando pequeños problemas técnicos. Por favor, inténtelo de nuevo en unos momentos.",
      cgs_pdf_reader_error_title: "¡Ay!",
      cgs_pdf_reader_error_try_again: "Inténtalo de nuevo",
      cgs_pdf_reader_search_minimum_characters:
        "Su búsqueda debe incluir al menos 3 caracteres",
      cgs_pdf_reader_search_no_result_description:
        "Por favor, revisa los términos de tu búsqueda o inicia una nueva búsqueda",
      cgs_pdf_reader_search_no_result_title:
        'Lo sentimos, no se han encontrado resultados para "{search}"',
      cgs_pdf_reader_search_placeholder: "Introduce tu búsqueda",
      cgs_pdf_reader_search_results: { one: "Resultado", other: "Resultados" },
      cgs_pdf_reader_share_copy: "Copiar",
      cgs_pdf_reader_share_copy_link: "Copio el enlace :",
      cgs_pdf_reader_share_email_body:
        "Hola, te aconsejo leer {editionTitle} en el siguiente enlace : {editionLink}",
      cgs_pdf_reader_share_share_edition: "Comparta este publicaciòn",
      cgs_pdf_reader_share_share_edition_via:
        "Comparto esta publicación a través de :",
      cgs_pdf_reader_toast_box_cancel: "Cancelar",
      cgs_pdf_reader_tutorial_articles_description:
        "Personaliza tu experiencia de lectura : modo oscuro, tamaño de texto, brillo, todo accesible con un solo clic.",
      cgs_pdf_reader_tutorial_articles_title:
        "<span>Una experiencia de</span>lectura de artículos mejorada",
      cgs_pdf_reader_tutorial_navigate_description:
        "Encuentra tus temas favoritos gracias a las etiquetas en la parte inferior de la pantalla. Haga clic en la flecha para mostrar y ocultar todas las páginas.",
      cgs_pdf_reader_tutorial_navigate_title:
        "Navega fácilmente<span>en tu número</span>",
      cgs_pdf_reader_tutorial_notification_description:
        "Descubre las nuevas funciones",
      cgs_pdf_reader_tutorial_notification_title: "¡Bienvenido a tu lector!",
      cgs_pdf_reader_tutorial_save_description:
        "Guarda tus artículos favoritos y los que quieras leer más tarde.",
      cgs_pdf_reader_tutorial_save_title: "Guarda artículos",
      cgs_pdf_reader_tutorial_share_description:
        "Comparta fácilmente con otros tus artículos favoritos.",
      cgs_pdf_reader_tutorial_share_title:
        "¿Te ha gustado un artículo?<span>¡Compártelo!</span>",
      cgs_pdf_reader_tutorial_skip: "Omitir",
      cgs_pdf_reader_tutorial_start_to_read: "Empieza a leer",
      cgs_pdf_reader_tutorial_summary_description:
        "Descubre de un vistazo el contenido de tu número, haz scroll y filtra para encontrar fácilmente el artículo que buscas.",
      cgs_pdf_reader_tutorial_summary_title:
        "<span>Encuentre todos los artículos en la</span>tabla de contenido",
    };
  const Zt = {
    ca: Ft,
    de: Rt,
    en: Ut,
    es: Wt,
    fr: {
      cgs_article_cell_favorite_add_action: "Ajouter aux favoris",
      cgs_article_cell_favorite_remove_action: "Retirer des favoris",
      cgs_article_cell_more_options_action: "Plus d'options",
      cgs_article_cell_reading_time: "{time} min",
      cgs_article_reader_audio_listen: "Écouter",
      cgs_article_reader_bookmark_cancel: "Annuler",
      cgs_article_reader_bookmark_confirmation:
        "L'article a bien été enregistré",
      cgs_article_reader_dropdown_bookmark: "Enregistrer cet article",
      cgs_article_reader_dropdown_print: "Imprimer des pages",
      cgs_article_reader_dropdown_share_this_article: "Partager cette édition",
      cgs_article_reader_error_close: "Fermer",
      cgs_article_reader_error_description:
        "Nous rencontrons des petits soucis techniques. Réessayez dans quelques instants.",
      cgs_article_reader_error_title: "Oups !",
      cgs_article_reader_error_try_again: "Réessayer",
      cgs_article_reader_issue_banner_button: "Voir ce numéro",
      cgs_article_reader_issue_banner_from_issue:
        "Cet article est issu du n°{issueNumber}",
      cgs_article_reader_issue_banner_published_on: "Paru le {releaseDate}",
      cgs_article_reader_next: "Suivant",
      cgs_article_reader_previous: "Précédent",
      cgs_article_reader_reading_time: "{time} min",
      cgs_article_reader_results: "Résultats - {index} sur {total}",
      cgs_article_reader_share_copy: "Copier",
      cgs_article_reader_share_copy_link: "Je copie le lien :",
      cgs_article_reader_share_email_body:
        "Bonjour, je vous conseille de lire l'article {articleTitle} au lien suivant : {articleLink}.",
      cgs_article_reader_share_share_article: "Partager cet article",
      cgs_article_reader_share_share_article_via:
        "Je partage cet article via :",
      cgs_block_container_see_all_button: "Tout voir",
      cgs_button_loading_description: "Chargement en cours",
      cgs_cell_locked_label: "Contenu verrouillé",
      cgs_content_info_read_button: "Lire",
      cgs_issue_cell_free_pages_tag: {
        one: "{count} page gratuite",
        other: "{count} pages gratuites",
      },
      cgs_pdf_reader_ad_block_description:
        "Si vous souhaitez que vos préférences de lecture soient sauvegardées automatiquement, veuillez désactiver votre bloqueur de publicité.",
      cgs_pdf_reader_ad_block_title: "Vous utilisez un bloqueur de publicité",
      cgs_pdf_reader_article_card_reading_time: "{time} min",
      cgs_pdf_reader_audio_dialog_description:
        "La lecture audio s'arrêtera si vous quittez cette édition",
      cgs_pdf_reader_audio_dialog_leave: "Quitter l'édition",
      cgs_pdf_reader_audio_dialog_stay: "Rester dans l'édition",
      cgs_pdf_reader_audio_dialog_title:
        "Un article audio est en cours de lecture...",
      cgs_pdf_reader_back_cover_ad_message:
        "Ce contenu disparaîtra dans {time} secondes",
      cgs_pdf_reader_bookmark_article_confirmation:
        "L'article a bien été enregistré",
      cgs_pdf_reader_bookmark_page_confirmation:
        "La page a bien été enregistrée",
      cgs_pdf_reader_bookmark_page_view_library: "Voir la librairie",
      cgs_pdf_reader_bottom_bar_all: "Tous",
      cgs_pdf_reader_dropdown_display: "Affichage",
      cgs_pdf_reader_dropdown_download: "Télécharger",
      cgs_pdf_reader_dropdown_listen: "Écouter",
      cgs_pdf_reader_dropdown_print_some_pages: "Imprimer des pages",
      cgs_pdf_reader_dropdown_share_this_edition: "Partager cette édition",
      cgs_pdf_reader_dropdown_theme: "Thème",
      cgs_pdf_reader_dropdown_tutorial: "Guide",
      cgs_pdf_reader_error_close: "Fermer",
      cgs_pdf_reader_error_code: "Code : <span>{code}</span>",
      cgs_pdf_reader_error_description:
        "Nous rencontrons des petits soucis techniques. Réessayez dans quelques instants.",
      cgs_pdf_reader_error_title: "Oups !",
      cgs_pdf_reader_error_try_again: "Réessayer",
      cgs_pdf_reader_search_minimum_characters:
        "Votre recherche doit inclure au minimum 3 caractères",
      cgs_pdf_reader_search_no_result_description:
        "Veuillez vérifier les termes recherchés ou lancer une nouvelle recherche",
      cgs_pdf_reader_search_no_result_title:
        'Désolé, nous ne trouvons pas de résultat pour "{search}"',
      cgs_pdf_reader_search_placeholder: "Tapez votre recherche",
      cgs_pdf_reader_search_results: { one: "Résultat", other: "Résultats" },
      cgs_pdf_reader_share_copy: "Copier",
      cgs_pdf_reader_share_copy_link: "Je copie le lien :",
      cgs_pdf_reader_share_email_body:
        "Bonjour, je vous conseille de lire {editionTitle} au lien suivant : {editionLink}",
      cgs_pdf_reader_share_share_edition: "Partager cette édition",
      cgs_pdf_reader_share_share_edition_via: "Je partage cette edition via :",
      cgs_pdf_reader_toast_box_cancel: "Annuler",
      cgs_pdf_reader_tutorial_articles_description:
        "Personnalisez votre expérience de lecture : mode sombre, taille de texte, luminosité, le tout accessible en un clic.",
      cgs_pdf_reader_tutorial_articles_title:
        "<span>Les articles, votre expérience de</span>lecture enrichie",
      cgs_pdf_reader_tutorial_navigate_description:
        "Trouvez vos sujets favoris grâce aux tags en bas de l'écran. Affichez et masquez l'ensemble des pages en cliquant sur la flèche.",
      cgs_pdf_reader_tutorial_navigate_title:
        "Naviguez simplement<span>dans votre numéro</span>",
      cgs_pdf_reader_tutorial_notification_description:
        "Explorez l'interface et les fonctionnalités",
      cgs_pdf_reader_tutorial_notification_title:
        "Bienvenue dans votre liseuse !",
      cgs_pdf_reader_tutorial_save_description:
        "En un clic, sauvegardez vos articles pour plus tard et conservez vos favoris.",
      cgs_pdf_reader_tutorial_save_title: "Sauvegardez des articles",
      cgs_pdf_reader_tutorial_share_description:
        "Partagez facilement avec d'autres vos articles préférés.",
      cgs_pdf_reader_tutorial_share_title:
        "Un article vous a plu ?<span>Partagez-le !</span>",
      cgs_pdf_reader_tutorial_skip: "Passer",
      cgs_pdf_reader_tutorial_start_to_read: "Commencer à lire",
      cgs_pdf_reader_tutorial_summary_description:
        "Découvrez en un clin d'oeil le contenu de votre numéro, faites défiler et filtrez afin de trouver facilement l'article que vous souhaitez lire.",
      cgs_pdf_reader_tutorial_summary_title:
        "<span>Trouvez tous les articles dans le</span>sommaire",
    },
    it: {
      cgs_article_cell_favorite_add_action: "Aggiungi ai preferiti",
      cgs_article_cell_favorite_remove_action: "Rimuovi dai preferiti",
      cgs_article_cell_more_options_action: "Altre opzioni",
      cgs_article_cell_reading_time: "{time} min",
      cgs_article_reader_audio_listen: "Ascoltare",
      cgs_article_reader_bookmark_cancel: "Annulla",
      cgs_article_reader_bookmark_confirmation: "L'articolo è stato registrato",
      cgs_article_reader_dropdown_bookmark: "Salva questo articolo",
      cgs_article_reader_dropdown_print: "Stampa alcune pagine",
      cgs_article_reader_dropdown_share_this_article:
        "Condividi questa pubblicazione",
      cgs_article_reader_error_close: "Termina",
      cgs_article_reader_error_description:
        "Stiamo riscontrando alcuni problemi tecnici. Riprova tra qualche istante.",
      cgs_article_reader_error_title: "Oops !",
      cgs_article_reader_error_try_again: "Riprova",
      cgs_article_reader_issue_banner_button: "Vedi questo numero",
      cgs_article_reader_issue_banner_from_issue:
        "Questo articolo proviene dal n.{issueNumber}",
      cgs_article_reader_issue_banner_published_on:
        "Pubblicato su {releaseDate}",
      cgs_article_reader_next: "Seguente",
      cgs_article_reader_previous: "Precedente",
      cgs_article_reader_reading_time: "{time} min",
      cgs_article_reader_results: "Risultato - {index} su {total}",
      cgs_article_reader_share_copy: "Copiare",
      cgs_article_reader_share_copy_link: "Copio il link:",
      cgs_article_reader_share_email_body:
        "Ciao, ti consiglio di leggere l'articolo {articleTitle} al seguente link: {articleLink}.",
      cgs_article_reader_share_share_article: "Condividi questo articolo",
      cgs_article_reader_share_share_article_via:
        "Condividi questo articoloCondivido questo articolo via:",
      cgs_block_container_see_all_button: "Vedi tutto",
      cgs_button_loading_description: "Caricamento in corso",
      cgs_cell_locked_label: "Contenuto bloccato",
      cgs_content_info_read_button: "Leggi",
      cgs_issue_cell_free_pages_tag: {
        one: "{count} pagina gratuita",
        other: "{count} pagine gratuite",
      },
      cgs_pdf_reader_ad_block_description:
        "Se desideri che le tue preferenze di lettura vengano salvate automaticamente, ti consigliamo di disattivare il blocco pubblicità.",
      cgs_pdf_reader_ad_block_title: "Stai utilizzando un blocco annunci",
      cgs_pdf_reader_article_card_reading_time: "{time} min",
      cgs_pdf_reader_audio_dialog_description:
        "Se esci, l'audio si interromperà",
      cgs_pdf_reader_audio_dialog_leave: "Uscire comunque",
      cgs_pdf_reader_audio_dialog_stay: "Rimani e continua ad ascoltare",
      cgs_pdf_reader_audio_dialog_title:
        "È in riproduzione un articolo audio...",
      cgs_pdf_reader_back_cover_ad_message:
        "Questo contenuto scomparirà tra {time} secondi",
      cgs_pdf_reader_bookmark_article_confirmation:
        "L'articolo è stato registrato",
      cgs_pdf_reader_bookmark_page_confirmation: "La pagina è stata salvata",
      cgs_pdf_reader_bookmark_page_view_library: "Visualizza la libreria",
      cgs_pdf_reader_bottom_bar_all: "Tutto",
      cgs_pdf_reader_dropdown_display: "Visualizza",
      cgs_pdf_reader_dropdown_download: "Scarica",
      cgs_pdf_reader_dropdown_listen: "Ascolta",
      cgs_pdf_reader_dropdown_print_some_pages: "Stampa alcune pagine",
      cgs_pdf_reader_dropdown_share_this_edition:
        "Condividi questa pubblicazione",
      cgs_pdf_reader_dropdown_theme: "Tema",
      cgs_pdf_reader_dropdown_tutorial: "Guida",
      cgs_pdf_reader_error_close: "Termina",
      cgs_pdf_reader_error_code: "Code: <span>{code}</span>",
      cgs_pdf_reader_error_description:
        "Stiamo riscontrando alcuni problemi tecnici. Riprova tra qualche istante.",
      cgs_pdf_reader_error_title: "Oops !",
      cgs_pdf_reader_error_try_again: "Riprova",
      cgs_pdf_reader_search_minimum_characters:
        "La tua ricerca deve includere almeno 3 caratteri",
      cgs_pdf_reader_search_no_result_description:
        "Si prega di ricontrollare la ricerca o riprovare",
      cgs_pdf_reader_search_no_result_title:
        'Spiacenti, non siamo riusciti a trovare alcun risultato per "{search}"',
      cgs_pdf_reader_search_placeholder: "Inserisci la tua ricerca",
      cgs_pdf_reader_search_results: { one: "risultato", other: "risultati" },
      cgs_pdf_reader_share_copy: "Copiare",
      cgs_pdf_reader_share_copy_link: "Copio il link:",
      cgs_pdf_reader_share_email_body:
        "Ciao, potresti essere interessato a leggere questo numero di {editionTitle}: {editionLink}",
      cgs_pdf_reader_share_share_edition: "Condividi questa pubblicazione",
      cgs_pdf_reader_share_share_edition_via:
        "Condividendo questa pubblicazione via:",
      cgs_pdf_reader_toast_box_cancel: "Annulla",
      cgs_pdf_reader_tutorial_articles_description:
        "Personalizza la tua esperienza di lettura: modalità dark, dimensione del testo, luminosità, tutto accessibile con un clic.",
      cgs_pdf_reader_tutorial_articles_title:
        "<span>Articoli, la tua esperienza di</span>lettura arricchita",
      cgs_pdf_reader_tutorial_navigate_description:
        "Trova i tuoi argomenti preferiti grazie ai tag nella parte inferiore dello schermo. Clicca sulla freccia per mostrare e nascondere tutte le pagine.",
      cgs_pdf_reader_tutorial_navigate_title:
        "Naviga facilmente<span>nel tuo numero</span>",
      cgs_pdf_reader_tutorial_notification_description:
        "Scopri le nuove funzionalità",
      cgs_pdf_reader_tutorial_notification_title: "Benvenuto nel tuo lettore!",
      cgs_pdf_reader_tutorial_save_description:
        "Salva i tuoi articoli preferiti e quelli che vuoi leggere più tardi.",
      cgs_pdf_reader_tutorial_save_title: "Salva articoli",
      cgs_pdf_reader_tutorial_share_description:
        "Condividi facilmente con gli altri i tuoi articoli preferiti.",
      cgs_pdf_reader_tutorial_share_title:
        "Ti è piaciuto un articolo?<span>Condividilo!</span>",
      cgs_pdf_reader_tutorial_skip: "Salta",
      cgs_pdf_reader_tutorial_start_to_read: "Inizia a leggere",
      cgs_pdf_reader_tutorial_summary_description:
        "Scopri a colpo d'occhio il contenuto del tuo numero, scorri e filtra per trovare facilmente l'articolo che desideri leggere.",
      cgs_pdf_reader_tutorial_summary_title:
        "<span>Trova tutti gli articoli nel</span>sommario",
    },
    nl: {
      cgs_article_cell_favorite_add_action: "Toevoegen aan favorieten",
      cgs_article_cell_favorite_remove_action: "Verwijderen uit favorieten",
      cgs_article_cell_more_options_action: "Meer opties",
      cgs_article_cell_reading_time: "{time} min",
      cgs_article_reader_audio_listen: "Luisteren",
      cgs_article_reader_bookmark_cancel: "Annuleren",
      cgs_article_reader_bookmark_confirmation: "Het artikel is opgeslagen",
      cgs_article_reader_dropdown_bookmark: "Bewaar dit artikel",
      cgs_article_reader_dropdown_print: "Enkele pagina's afdrukken",
      cgs_article_reader_dropdown_share_this_article: "Deel deze editie",
      cgs_article_reader_error_close: "Sluiten",
      cgs_article_reader_error_description:
        "We ondervinden wat kleine technische problemen. Probeer het later nog eens.",
      cgs_article_reader_error_title: "Oeps!",
      cgs_article_reader_error_try_again: "Probeer het nog eens",
      cgs_article_reader_issue_banner_button: "Open editie",
      cgs_article_reader_issue_banner_from_issue:
        "Dit artikel komt uit editie {issueNumber}",
      cgs_article_reader_issue_banner_published_on:
        "Gepubliceerd op {releaseDate}",
      cgs_article_reader_next: "Volgende",
      cgs_article_reader_previous: "Vorige",
      cgs_article_reader_reading_time: "{time} min",
      cgs_article_reader_results: "Resultaat - {index} van de {total}",
      cgs_article_reader_share_copy: "Kopieer",
      cgs_article_reader_share_copy_link: "Kopieer de link:",
      cgs_article_reader_share_email_body:
        "Hallo, misschien ben je geïnteresseerd in het artikel {articleTitle} dat beschikbaar is via de volgende link:{articleLink}",
      cgs_article_reader_share_share_article: "Deel dit artikel",
      cgs_article_reader_share_share_article_via: "Ik deel dit artikel via:",
      cgs_block_container_see_all_button: "Alles bekijken",
      cgs_button_loading_description: "Bezig met laden",
      cgs_cell_locked_label: "Vergrendelde inhoud",
      cgs_content_info_read_button: "Lezen",
      cgs_issue_cell_free_pages_tag: {
        one: "{count} gratis pagina",
        other: "{count} gratis pagina's",
      },
      cgs_pdf_reader_ad_block_description:
        "Als je je adblocker uitzet, kunnen we je leesvoorkeuren automatisch opslaan.",
      cgs_pdf_reader_ad_block_title: "We zien dat je een adblocker gebruikt",
      cgs_pdf_reader_article_card_reading_time: "{time} min",
      cgs_pdf_reader_audio_dialog_description:
        "De audio zal stoppen als je dit blad sluit",
      cgs_pdf_reader_audio_dialog_leave: "Blad sluiten",
      cgs_pdf_reader_audio_dialog_stay: "Blijven luisteren",
      cgs_pdf_reader_audio_dialog_title:
        "Er speelt op dit moment een audioartikel af...",
      cgs_pdf_reader_back_cover_ad_message:
        "Deze inhoud verdwijnt over {time} seconden",
      cgs_pdf_reader_bookmark_article_confirmation: "Het artikel is opgeslagen",
      cgs_pdf_reader_bookmark_page_confirmation: "De pagina is opgeslagen",
      cgs_pdf_reader_bookmark_page_view_library: "Bibliotheek bekijken",
      cgs_pdf_reader_bottom_bar_all: "Alles",
      cgs_pdf_reader_dropdown_display: "Weergave",
      cgs_pdf_reader_dropdown_download: "Downloaden",
      cgs_pdf_reader_dropdown_listen: "Luister",
      cgs_pdf_reader_dropdown_print_some_pages: "Enkele pagina's afdrukken",
      cgs_pdf_reader_dropdown_share_this_edition: "Deel deze editie",
      cgs_pdf_reader_dropdown_theme: "Thema",
      cgs_pdf_reader_dropdown_tutorial: "Gids",
      cgs_pdf_reader_error_close: "Sluiten",
      cgs_pdf_reader_error_code: "Code: <span>{code}</span>",
      cgs_pdf_reader_error_description:
        "We ondervinden wat kleine technische problemen. Probeer het later nog eens.",
      cgs_pdf_reader_error_title: "Oeps!",
      cgs_pdf_reader_error_try_again: "Probeer het nog eens",
      cgs_pdf_reader_search_minimum_characters:
        "Uw zoekopdracht moet minimaal drie tekens bevatten",
      cgs_pdf_reader_search_no_result_description:
        "Controleer je zoekopdracht nogmaals of probeer het opnieuw",
      cgs_pdf_reader_search_no_result_title:
        'Sorry, we konden geen resultaten vinden voor "{search}"',
      cgs_pdf_reader_search_placeholder: "Waar zoek je naar?",
      cgs_pdf_reader_search_results: { one: "resultaat", other: "resultaten" },
      cgs_pdf_reader_share_copy: "Kopieer",
      cgs_pdf_reader_share_copy_link: "Kopieer de link:",
      cgs_pdf_reader_share_email_body:
        "Hallo, misschien bent u geïnteresseerd in het lezen van deze uitgave van {editionTitle}: {editionLink}",
      cgs_pdf_reader_share_share_edition: "Deel deze uitgave",
      cgs_pdf_reader_share_share_edition_via: "Ik deel deze kwestie via:",
      cgs_pdf_reader_toast_box_cancel: "Annuleren",
      cgs_pdf_reader_tutorial_articles_description:
        "Pas je leeservaring aan: donkere modus, tekstgrootte, helderheid, allemaal toegankelijk met één klik.",
      cgs_pdf_reader_tutorial_articles_title:
        "<span>Een verbeterde</span>leeservaring voor artikelen",
      cgs_pdf_reader_tutorial_navigate_description:
        "Vind je favoriete onderwerpen dankzij tags onderaan het scherm. Klik op de pijl om alle pagina's te tonen en te verbergen.",
      cgs_pdf_reader_tutorial_navigate_title:
        "Blader gemakkelijk<span>door je editie</span>",
      cgs_pdf_reader_tutorial_notification_description:
        "Ontdek de nieuwe functies",
      cgs_pdf_reader_tutorial_notification_title: "Welkom in je Reader!",
      cgs_pdf_reader_tutorial_save_description:
        "Bewaar je favoriete artikelen en de artikelen die je later wilt lezen.",
      cgs_pdf_reader_tutorial_save_title: "Artikelen opslaan",
      cgs_pdf_reader_tutorial_share_description:
        "Deel eenvoudig je favoriete artikelen met anderen.",
      cgs_pdf_reader_tutorial_share_title:
        "Heb je genoten van een artikel?<span>Deel het!</span>",
      cgs_pdf_reader_tutorial_skip: "Overslaan",
      cgs_pdf_reader_tutorial_start_to_read: "Begin met lezen",
      cgs_pdf_reader_tutorial_summary_description:
        "Ontdek in één oogopslag de inhoud van je editie, scroll en filter om gemakkelijk het artikel te vinden dat je zoekt.",
      cgs_pdf_reader_tutorial_summary_title:
        "<span>Vind alle artikelen in de</span>inhoudsopgave",
    },
  };
  function Gt(e, t = {}) {
    const { language: r } = K(Et),
      n = (function (e, t = {}) {
        return Object.assign(Object.assign({}, Zt[e]), t[e]);
      })(r);
    return (function (e, t, r = {}) {
      let n;
      const i = e[t];
      return i
        ? ((n =
            "object" == typeof i
              ? 1 === Number(r.count)
                ? i.one
                : i.other
              : i),
          "string" != typeof n
            ? (console.warn(`Missing plural form for translation key: ${t}.`),
              t)
            : Object.entries(r).reduce(
                (e, [t, r]) => e.replaceAll(`{${t}}`, `${r}`),
                n,
              ))
        : (console.warn(`Missing translation key: ${t}.`), t);
    })(n, e, t);
  }
  var Xt,
    Jt = { exports: {} };
  Xt ||
    ((Xt = 1),
    (Jt.exports = (function () {
      var e = 1e3,
        t = 6e4,
        r = 36e5,
        n = "millisecond",
        i = "second",
        a = "minute",
        s = "hour",
        o = "day",
        c = "week",
        l = "month",
        u = "quarter",
        d = "year",
        _ = "date",
        f = "Invalid Date",
        h =
          /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,
        p =
          /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
        m = {
          name: "en",
          weekdays:
            "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split(
              "_",
            ),
          months:
            "January_February_March_April_May_June_July_August_September_October_November_December".split(
              "_",
            ),
          ordinal: function (e) {
            var t = ["th", "st", "nd", "rd"],
              r = e % 100;
            return "[" + e + (t[(r - 20) % 10] || t[r] || t[0]) + "]";
          },
        },
        g = function (e, t, r) {
          var n = String(e);
          return !n || n.length >= t
            ? e
            : "" + Array(t + 1 - n.length).join(r) + e;
        },
        v = {
          s: g,
          z: function (e) {
            var t = -e.utcOffset(),
              r = Math.abs(t),
              n = Math.floor(r / 60),
              i = r % 60;
            return (t <= 0 ? "+" : "-") + g(n, 2, "0") + ":" + g(i, 2, "0");
          },
          m: function e(t, r) {
            if (t.date() < r.date()) return -e(r, t);
            var n = 12 * (r.year() - t.year()) + (r.month() - t.month()),
              i = t.clone().add(n, l),
              a = r - i < 0,
              s = t.clone().add(n + (a ? -1 : 1), l);
            return +(-(n + (r - i) / (a ? i - s : s - i)) || 0);
          },
          a: function (e) {
            return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
          },
          p: function (e) {
            return (
              { M: l, y: d, w: c, d: o, D: _, h: s, m: a, s: i, ms: n, Q: u }[
                e
              ] ||
              String(e || "")
                .toLowerCase()
                .replace(/s$/, "")
            );
          },
          u: function (e) {
            return void 0 === e;
          },
        },
        $ = "en",
        b = {};
      b[$] = m;
      var w = "$isDayjsObject",
        y = function (e) {
          return e instanceof x || !(!e || !e[w]);
        },
        k = function e(t, r, n) {
          var i;
          if (!t) return $;
          if ("string" == typeof t) {
            var a = t.toLowerCase();
            (b[a] && (i = a), r && ((b[a] = r), (i = a)));
            var s = t.split("-");
            if (!i && s.length > 1) return e(s[0]);
          } else {
            var o = t.name;
            ((b[o] = t), (i = o));
          }
          return (!n && i && ($ = i), i || (!n && $));
        },
        C = function (e, t) {
          if (y(e)) return e.clone();
          var r = "object" == typeof t ? t : {};
          return ((r.date = e), (r.args = arguments), new x(r));
        },
        E = v;
      ((E.l = k),
        (E.i = y),
        (E.w = function (e, t) {
          return C(e, { locale: t.$L, utc: t.$u, x: t.$x, $offset: t.$offset });
        }));
      var x = (function () {
          function m(e) {
            ((this.$L = k(e.locale, null, !0)),
              this.parse(e),
              (this.$x = this.$x || e.x || {}),
              (this[w] = !0));
          }
          var g = m.prototype;
          return (
            (g.parse = function (e) {
              ((this.$d = (function (e) {
                var t = e.date,
                  r = e.utc;
                if (null === t) return new Date(NaN);
                if (E.u(t)) return new Date();
                if (t instanceof Date) return new Date(t);
                if ("string" == typeof t && !/Z$/i.test(t)) {
                  var n = t.match(h);
                  if (n) {
                    var i = n[2] - 1 || 0,
                      a = (n[7] || "0").substring(0, 3);
                    return r
                      ? new Date(
                          Date.UTC(
                            n[1],
                            i,
                            n[3] || 1,
                            n[4] || 0,
                            n[5] || 0,
                            n[6] || 0,
                            a,
                          ),
                        )
                      : new Date(
                          n[1],
                          i,
                          n[3] || 1,
                          n[4] || 0,
                          n[5] || 0,
                          n[6] || 0,
                          a,
                        );
                  }
                }
                return new Date(t);
              })(e)),
                this.init());
            }),
            (g.init = function () {
              var e = this.$d;
              ((this.$y = e.getFullYear()),
                (this.$M = e.getMonth()),
                (this.$D = e.getDate()),
                (this.$W = e.getDay()),
                (this.$H = e.getHours()),
                (this.$m = e.getMinutes()),
                (this.$s = e.getSeconds()),
                (this.$ms = e.getMilliseconds()));
            }),
            (g.$utils = function () {
              return E;
            }),
            (g.isValid = function () {
              return this.$d.toString() !== f;
            }),
            (g.isSame = function (e, t) {
              var r = C(e);
              return this.startOf(t) <= r && r <= this.endOf(t);
            }),
            (g.isAfter = function (e, t) {
              return C(e) < this.startOf(t);
            }),
            (g.isBefore = function (e, t) {
              return this.endOf(t) < C(e);
            }),
            (g.$g = function (e, t, r) {
              return E.u(e) ? this[t] : this.set(r, e);
            }),
            (g.unix = function () {
              return Math.floor(this.valueOf() / 1e3);
            }),
            (g.valueOf = function () {
              return this.$d.getTime();
            }),
            (g.startOf = function (e, t) {
              var r = this,
                n = !!E.u(t) || t,
                u = E.p(e),
                f = function (e, t) {
                  var i = E.w(
                    r.$u ? Date.UTC(r.$y, t, e) : new Date(r.$y, t, e),
                    r,
                  );
                  return n ? i : i.endOf(o);
                },
                h = function (e, t) {
                  return E.w(
                    r
                      .toDate()
                      [e].apply(
                        r.toDate("s"),
                        (n ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(t),
                      ),
                    r,
                  );
                },
                p = this.$W,
                m = this.$M,
                g = this.$D,
                v = "set" + (this.$u ? "UTC" : "");
              switch (u) {
                case d:
                  return n ? f(1, 0) : f(31, 11);
                case l:
                  return n ? f(1, m) : f(0, m + 1);
                case c:
                  var $ = this.$locale().weekStart || 0,
                    b = (p < $ ? p + 7 : p) - $;
                  return f(n ? g - b : g + (6 - b), m);
                case o:
                case _:
                  return h(v + "Hours", 0);
                case s:
                  return h(v + "Minutes", 1);
                case a:
                  return h(v + "Seconds", 2);
                case i:
                  return h(v + "Milliseconds", 3);
                default:
                  return this.clone();
              }
            }),
            (g.endOf = function (e) {
              return this.startOf(e, !1);
            }),
            (g.$set = function (e, t) {
              var r,
                c = E.p(e),
                u = "set" + (this.$u ? "UTC" : ""),
                f = ((r = {}),
                (r[o] = u + "Date"),
                (r[_] = u + "Date"),
                (r[l] = u + "Month"),
                (r[d] = u + "FullYear"),
                (r[s] = u + "Hours"),
                (r[a] = u + "Minutes"),
                (r[i] = u + "Seconds"),
                (r[n] = u + "Milliseconds"),
                r)[c],
                h = c === o ? this.$D + (t - this.$W) : t;
              if (c === l || c === d) {
                var p = this.clone().set(_, 1);
                (p.$d[f](h),
                  p.init(),
                  (this.$d = p.set(_, Math.min(this.$D, p.daysInMonth())).$d));
              } else f && this.$d[f](h);
              return (this.init(), this);
            }),
            (g.set = function (e, t) {
              return this.clone().$set(e, t);
            }),
            (g.get = function (e) {
              return this[E.p(e)]();
            }),
            (g.add = function (n, u) {
              var _,
                f = this;
              n = Number(n);
              var h = E.p(u),
                p = function (e) {
                  var t = C(f);
                  return E.w(t.date(t.date() + Math.round(e * n)), f);
                };
              if (h === l) return this.set(l, this.$M + n);
              if (h === d) return this.set(d, this.$y + n);
              if (h === o) return p(1);
              if (h === c) return p(7);
              var m = ((_ = {}), (_[a] = t), (_[s] = r), (_[i] = e), _)[h] || 1,
                g = this.$d.getTime() + n * m;
              return E.w(g, this);
            }),
            (g.subtract = function (e, t) {
              return this.add(-1 * e, t);
            }),
            (g.format = function (e) {
              var t = this,
                r = this.$locale();
              if (!this.isValid()) return r.invalidDate || f;
              var n = e || "YYYY-MM-DDTHH:mm:ssZ",
                i = E.z(this),
                a = this.$H,
                s = this.$m,
                o = this.$M,
                c = r.weekdays,
                l = r.months,
                u = r.meridiem,
                d = function (e, r, i, a) {
                  return (e && (e[r] || e(t, n))) || i[r].slice(0, a);
                },
                _ = function (e) {
                  return E.s(a % 12 || 12, e, "0");
                },
                h =
                  u ||
                  function (e, t, r) {
                    var n = e < 12 ? "AM" : "PM";
                    return r ? n.toLowerCase() : n;
                  };
              return n.replace(p, function (e, n) {
                return (
                  n ||
                  (function (e) {
                    switch (e) {
                      case "YY":
                        return String(t.$y).slice(-2);
                      case "YYYY":
                        return E.s(t.$y, 4, "0");
                      case "M":
                        return o + 1;
                      case "MM":
                        return E.s(o + 1, 2, "0");
                      case "MMM":
                        return d(r.monthsShort, o, l, 3);
                      case "MMMM":
                        return d(l, o);
                      case "D":
                        return t.$D;
                      case "DD":
                        return E.s(t.$D, 2, "0");
                      case "d":
                        return String(t.$W);
                      case "dd":
                        return d(r.weekdaysMin, t.$W, c, 2);
                      case "ddd":
                        return d(r.weekdaysShort, t.$W, c, 3);
                      case "dddd":
                        return c[t.$W];
                      case "H":
                        return String(a);
                      case "HH":
                        return E.s(a, 2, "0");
                      case "h":
                        return _(1);
                      case "hh":
                        return _(2);
                      case "a":
                        return h(a, s, !0);
                      case "A":
                        return h(a, s, !1);
                      case "m":
                        return String(s);
                      case "mm":
                        return E.s(s, 2, "0");
                      case "s":
                        return String(t.$s);
                      case "ss":
                        return E.s(t.$s, 2, "0");
                      case "SSS":
                        return E.s(t.$ms, 3, "0");
                      case "Z":
                        return i;
                    }
                    return null;
                  })(e) ||
                  i.replace(":", "")
                );
              });
            }),
            (g.utcOffset = function () {
              return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
            }),
            (g.diff = function (n, _, f) {
              var h,
                p = this,
                m = E.p(_),
                g = C(n),
                v = (g.utcOffset() - this.utcOffset()) * t,
                $ = this - g,
                b = function () {
                  return E.m(p, g);
                };
              switch (m) {
                case d:
                  h = b() / 12;
                  break;
                case l:
                  h = b();
                  break;
                case u:
                  h = b() / 3;
                  break;
                case c:
                  h = ($ - v) / 6048e5;
                  break;
                case o:
                  h = ($ - v) / 864e5;
                  break;
                case s:
                  h = $ / r;
                  break;
                case a:
                  h = $ / t;
                  break;
                case i:
                  h = $ / e;
                  break;
                default:
                  h = $;
              }
              return f ? h : E.a(h);
            }),
            (g.daysInMonth = function () {
              return this.endOf(l).$D;
            }),
            (g.$locale = function () {
              return b[this.$L];
            }),
            (g.locale = function (e, t) {
              if (!e) return this.$L;
              var r = this.clone(),
                n = k(e, t, !0);
              return (n && (r.$L = n), r);
            }),
            (g.clone = function () {
              return E.w(this.$d, this);
            }),
            (g.toDate = function () {
              return new Date(this.valueOf());
            }),
            (g.toJSON = function () {
              return this.isValid() ? this.toISOString() : null;
            }),
            (g.toISOString = function () {
              return this.$d.toISOString();
            }),
            (g.toString = function () {
              return this.$d.toUTCString();
            }),
            m
          );
        })(),
        M = x.prototype;
      return (
        (C.prototype = M),
        [
          ["$ms", n],
          ["$s", i],
          ["$m", a],
          ["$H", s],
          ["$W", o],
          ["$M", l],
          ["$y", d],
          ["$D", _],
        ].forEach(function (e) {
          M[e[1]] = function (t) {
            return this.$g(t, e[0], e[1]);
          };
        }),
        (C.extend = function (e, t) {
          return (e.$i || (e(t, x, C), (e.$i = !0)), C);
        }),
        (C.locale = k),
        (C.isDayjs = y),
        (C.unix = function (e) {
          return C(1e3 * e);
        }),
        (C.en = b[$]),
        (C.Ls = b),
        (C.p = {}),
        C
      );
    })()));
  const Kt = Symbol.for("cgs.tracking"),
    Qt = [];
  for (let e = 0; e < 256; ++e) Qt.push((e + 256).toString(16).slice(1));
  const er = (e) => e[Kt];
  let tr = "";
  const rr = () => {
      const e = K(Et);
      ((tr = K(At)),
        er(e.cgsInstance).trackEvent("article_opened", {
          article_id: tr,
          is_smart_reading: e.isFromSmartReader,
        }));
    },
    nr = () => {
      const e = K(Et),
        t = tr;
      t &&
        ((tr = ""),
        er(e.cgsInstance).trackEvent("article_closed", {
          article_id: t,
          is_smart_reading: e.isFromSmartReader,
        }));
    },
    ir = () => {
      "hidden" === document.visibilityState ? nr() : tr || rr();
    };
  function ar() {
    const e = K(yt);
    return "auto" === e
      ? window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : e;
  }
  function sr(e) {
    const t = K(Et),
      r = t.fontSizeMin,
      n = t.fontSizeMax;
    return Math.min(Math.max(r, e), n);
  }
  function or(e = "", t = null) {
    const r = K(kt),
      n = K(Ct),
      i = K(Et),
      a = K(At);
    if (
      (e || ((e = a), (t = Boolean(n.find((e) => e === a)))),
      t || "function" != typeof i.bookmark.set)
    ) {
      if (t && "function" == typeof i.bookmark.unset) {
        if (i.bookmark.unset(e, r[e])) {
          ((e) => {
            const t = K(Et);
            er(t.cgsInstance).trackEvent("article_unsaved", { article_id: e });
          })(e);
          const t = n.filter((t) => t !== e);
          Ct.set(t);
        }
      }
    } else {
      i.bookmark.set(e, r[e]) &&
        (Ct.set([...n, e]),
        Yt.set({
          open: !0,
          text: Gt("cgs_article_reader_bookmark_confirmation"),
          onCancel: () => or(e, !t),
        }),
        ((e) => {
          const t = K(Et);
          er(t.cgsInstance).trackEvent("article_saved", { article_id: e });
        })(e));
    }
  }
  function cr(e) {
    try {
      return window.localStorage.getItem(e);
    } catch (e) {
      return null;
    }
  }
  function lr(e) {
    try {
      window.localStorage.removeItem(e);
    } catch (e) {
      console.error("Content blocked");
    }
  }
  function ur(e, t) {
    try {
      window.localStorage.setItem(e, t);
    } catch (e) {
      console.error("Content blocked");
    }
  }
  function dr() {
    window.print();
  }
  function _r(e) {
    const t = K(Et);
    t.cgsInstance.triggers.send(e, t.onTrigger);
  }
  function fr() {
    const e = K(At),
      t = K(kt)[e];
    t &&
      _r({
        type: K(Ct).includes(e) ? "article.unfavorite" : "article.favorite",
        article: { id: e, title: t.title, publicationId: t.publicationId },
      });
  }
  function hr(e) {
    let t, r, n;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), (n = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Ce(t);
        ((r = De(i, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Ce(r).forEach(fe),
          (n = De(i, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Ce(n).forEach(fe),
          i.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "fill-rule", "evenodd"),
          ke(r, "clip-rule", "evenodd"),
          ke(
            r,
            "d",
            "M2.89995 2.50029C2.89995 2.22415 3.12381 2.00029 3.39995 2.00029H12.6C12.8761 2.00029 13.1 2.22285 13.1 2.49899V13.5147C13.1 13.6743 12.9222 13.7689 12.7893 13.6806L8.55313 10.8676C8.21793 10.645 7.78197 10.645 7.44677 10.8676L3.21059 13.6806C3.07765 13.7689 2.89995 13.6735 2.89995 13.514V2.50029ZM3.39995 0.300293H12.6C13.8092 0.300293 14.8 1.2782 14.8 2.49899V13.5147C14.8 15.0425 13.1019 15.9288 11.8489 15.0968L7.99995 12.541L4.15099 15.0968C2.88812 15.9354 1.19995 15.0299 1.19995 13.514V2.50029C1.19995 1.28527 2.18493 0.300293 3.39995 0.300293Z",
          ),
          ke(n, "fill-rule", "evenodd"),
          ke(n, "clip-rule", "evenodd"),
          ke(
            n,
            "d",
            "M3.4 2.2001C3.23431 2.2001 3.1 2.33441 3.1 2.5001L3.1 13.5138L7.33619 10.7008C7.73843 10.4337 8.26157 10.4337 8.66382 10.7008L12.9 13.5138V2.4988C12.9 2.33379 12.7664 2.2001 12.6 2.2001H3.4ZM3.4 0.100098H12.6C13.9189 0.100098 15 1.16671 15 2.4988V13.5145C15 15.2043 13.1223 16.1822 11.7383 15.2632L8 12.7808L4.26168 15.2632C2.86587 16.1901 1 15.1893 1 13.5138V2.5001C1 1.17461 2.07452 0.100098 3.4 0.100098ZM8 12.5408L11.849 15.0966C13.102 15.9286 14.8 15.0423 14.8 13.5145V2.4988C14.8 1.27801 13.8093 0.300098 12.6 0.300098H3.4C2.18497 0.300098 1.2 1.28507 1.2 2.5001V13.5138C1.2 15.0297 2.88817 15.9352 4.15104 15.0966L8 12.5408ZM3.4 2.0001C3.12386 2.0001 2.9 2.22395 2.9 2.5001V13.5138C2.9 13.6733 3.0777 13.7687 3.21064 13.6804L7.44682 10.8674C7.78202 10.6448 8.21798 10.6448 8.55318 10.8674L12.7894 13.6804C12.9223 13.7687 13.1 13.6741 13.1 13.5145V2.4988C13.1 2.22265 12.8761 2.0001 12.6 2.0001H3.4Z",
          ),
          ke(t, "class", "ac-icon-bookmark-empty svelte-1ry8atm"),
          ke(t, "width", "16"),
          ke(t, "height", "16"),
          ke(t, "viewBox", "0 0 16 16"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ue(t, r), ue(t, n));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function pr(e) {
    return [];
  }
  class mr extends ht {
    constructor(e) {
      (super(), ft(this, e, pr, hr, Z, {}));
    }
  }
  function gr(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "fill-rule", "evenodd"),
          ke(r, "clip-rule", "evenodd"),
          ke(
            r,
            "d",
            "M1.53632 15.1126C1.99541 15.8542 3.16363 15.2683 3.89658 14.7844L7.42735 12.4533C7.73051 12.2532 8.12383 12.2532 8.42698 12.4533L11.9578 14.7844C12.2267 14.962 12.9799 15.4224 13.6808 15.4224C14.4989 15.4224 14.4919 14.5368 14.4854 13.725C14.4848 13.6536 14.4842 13.5827 14.4842 13.5131V2.52351C14.4842 1.38654 13.522 0.464844 12.3352 0.464844H3.51918C2.33229 0.464844 1.37012 1.38654 1.37012 2.52351V13.5131C1.37012 13.826 1.37012 14.8441 1.53632 15.1126Z",
          ),
          ke(t, "class", "ac-icon-bookmark-full svelte-lp0cwq"),
          ke(t, "width", "16"),
          ke(t, "height", "16"),
          ke(t, "viewBox", "0 0 16 16"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function vr(e) {
    return [];
  }
  class $r extends ht {
    constructor(e) {
      (super(), ft(this, e, vr, gr, Z, {}));
    }
  }
  function br(e) {
    let t, r, n, i, a;
    const s = e[6].default,
      o = ee(s, e, e[5], null);
    return {
      c() {
        ((t = pe("button")), o && o.c(), this.h());
      },
      l(e) {
        t = Te(e, "BUTTON", { class: !0, "data-testid": !0 });
        var r = Ce(t);
        (o && o.l(r), r.forEach(fe), this.h());
      },
      h() {
        (ke(
          t,
          "class",
          (r = "ac-topbarbutton" + (e[0] && ` ${e[0]}`) + " svelte-o0893y"),
        ),
          (t.disabled = e[2]),
          ke(t, "data-testid", e[3]),
          Ye(t, "active", e[1]));
      },
      m(r, s) {
        (_e(r, t, s),
          o && o.m(t, null),
          (n = !0),
          i ||
            ((a = be(t, "click", function () {
              W(e[4]) && e[4].apply(this, arguments);
            })),
            (i = !0)));
      },
      p(i, [a]) {
        ((e = i),
          o &&
            o.p &&
            (!n || 32 & a) &&
            ne(o, s, e, e[5], n ? re(s, e[5], a, null) : ie(e[5]), null),
          (!n ||
            (1 & a &&
              r !==
                (r =
                  "ac-topbarbutton" +
                  (e[0] && ` ${e[0]}`) +
                  " svelte-o0893y"))) &&
            ke(t, "class", r),
          (!n || 4 & a) && (t.disabled = e[2]),
          (!n || 8 & a) && ke(t, "data-testid", e[3]),
          (!n || 3 & a) && Ye(t, "active", e[1]));
      },
      i(e) {
        n || (st(o, e), (n = !0));
      },
      o(e) {
        (ot(o, e), (n = !1));
      },
      d(e) {
        (e && fe(t), o && o.d(e), (i = !1), a());
      },
    };
  }
  function wr(e, t, r) {
    let { $$slots: n = {}, $$scope: i } = t,
      { class: a = "" } = t,
      { isActive: s = !1 } = t,
      { disabled: o = !1 } = t,
      { testid: c = "" } = t,
      { onClick: l } = t;
    return (
      (e.$$set = (e) => {
        ("class" in e && r(0, (a = e.class)),
          "isActive" in e && r(1, (s = e.isActive)),
          "disabled" in e && r(2, (o = e.disabled)),
          "testid" in e && r(3, (c = e.testid)),
          "onClick" in e && r(4, (l = e.onClick)),
          "$$scope" in e && r(5, (i = e.$$scope)));
      }),
      [a, s, o, c, l, i, n]
    );
  }
  class yr extends ht {
    constructor(e) {
      (super(),
        ft(this, e, wr, br, Z, {
          class: 0,
          isActive: 1,
          disabled: 2,
          testid: 3,
          onClick: 4,
        }));
    }
  }
  function kr(e) {
    let t, r;
    return (
      (t = new mr({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Cr(e) {
    let t, r;
    return (
      (t = new $r({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Er(e) {
    let t, r, n, i;
    const a = [Cr, kr],
      s = [];
    function o(e, t) {
      return e[1] ? 0 : 1;
    }
    return (
      (t = o(e)),
      (r = s[t] = a[t](e)),
      {
        c() {
          (r.c(), (n = $e()));
        },
        l(e) {
          (r.l(e), (n = $e()));
        },
        m(e, r) {
          (s[t].m(e, r), _e(e, n, r), (i = !0));
        },
        p(e, i) {
          let c = t;
          ((t = o(e)),
            t !== c &&
              (it(),
              ot(s[c], 1, 1, () => {
                s[c] = null;
              }),
              at(),
              (r = s[t]),
              r || ((r = s[t] = a[t](e)), r.c()),
              st(r, 1),
              r.m(n.parentNode, n)));
        },
        i(e) {
          i || (st(r), (i = !0));
        },
        o(e) {
          (ot(r), (i = !1));
        },
        d(e) {
          (s[t].d(e), e && fe(n));
        },
      }
    );
  }
  function xr(e) {
    let t, r;
    return (
      (t = new yr({
        props: {
          class: "ac-bookmarkbutton",
          disabled: e[0],
          testid: "article-save-button",
          onClick: e[2],
          $$slots: { default: [Er] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, [r]) {
          const n = {};
          (1 & r && (n.disabled = e[0]),
            34 & r && (n.$$scope = { dirty: r, ctx: e }),
            t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Mr(e, t, r) {
    let n, i, a;
    (Q(e, At, (e) => r(3, (i = e))), Q(e, Ct, (e) => r(4, (a = e))));
    let { disabled: s = !1 } = t;
    return (
      (e.$$set = (e) => {
        "disabled" in e && r(0, (s = e.disabled));
      }),
      (e.$$.update = () => {
        24 & e.$$.dirty && r(1, (n = Boolean(a.find((e) => e === i))));
      }),
      [
        s,
        n,
        function () {
          (fr(), or(i, n));
        },
        i,
        a,
      ]
    );
  }
  class Tr extends ht {
    constructor(e) {
      (super(), ft(this, e, Mr, xr, Z, { disabled: 0 }));
    }
  }
  function Dr(e, t, r) {
    const n = e.slice();
    return ((n[10] = t[r]), n);
  }
  function Lr(e) {
    let t,
      r,
      n,
      i,
      a,
      s = e[10].text + "",
      o =
        e[10].component &&
        (function (e) {
          let t, r, n, i, a;
          var s = e[10].component;
          function o(e) {
            return {};
          }
          s && (r = Ve(s, o()));
          return {
            c() {
              ((t = pe("div")), r && ct(r.$$.fragment));
            },
            l(e) {
              t = Te(e, "DIV", {});
              var n = Ce(t);
              (r && lt(r.$$.fragment, n), n.forEach(fe));
            },
            m(s, o) {
              (_e(s, t, o),
                r && ut(r, t, null),
                (n = !0),
                i || ((a = be(t, "click", ye(we(e[3])))), (i = !0)));
            },
            p(e, n) {
              if (s !== (s = e[10].component)) {
                if (r) {
                  it();
                  const e = r;
                  (ot(e.$$.fragment, 1, 0, () => {
                    dt(e, 1);
                  }),
                    at());
                }
                s
                  ? ((r = Ve(s, o())),
                    ct(r.$$.fragment),
                    st(r.$$.fragment, 1),
                    ut(r, t, null))
                  : (r = null);
              }
            },
            i(e) {
              n || (r && st(r.$$.fragment, e), (n = !0));
            },
            o(e) {
              (r && ot(r.$$.fragment, e), (n = !1));
            },
            d(e) {
              (e && fe(t), r && dt(r), (i = !1), a());
            },
          };
        })(e);
    return {
      c() {
        ((t = pe("div")), (r = ge(s)), (n = ve()), o && o.c(), (i = $e()));
      },
      l(e) {
        t = Te(e, "DIV", {});
        var a = Ce(t);
        ((r = Le(a, s)), a.forEach(fe), (n = Se(e)), o && o.l(e), (i = $e()));
      },
      m(e, s) {
        (_e(e, t, s),
          ue(t, r),
          _e(e, n, s),
          o && o.m(e, s),
          _e(e, i, s),
          (a = !0));
      },
      p(e, t) {
        e[10].component && o.p(e, t);
      },
      i(e) {
        a || (st(o), (a = !0));
      },
      o(e) {
        (ot(o), (a = !1));
      },
      d(e) {
        (e && fe(t), e && fe(n), o && o.d(e), e && fe(i));
      },
    };
  }
  function Sr(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o = !e[10].divider && Lr(e);
    return {
      c() {
        ((t = pe("li")), (r = pe("button")), o && o.c(), (n = ve()), this.h());
      },
      l(e) {
        t = Te(e, "LI", {});
        var i = Ce(t);
        r = Te(i, "BUTTON", { class: !0 });
        var a = Ce(r);
        (o && o.l(a), a.forEach(fe), (n = Se(i)), i.forEach(fe), this.h());
      },
      h() {
        (ke(r, "class", "ac-dropdown-item svelte-r6fhfp"),
          Ye(r, "ac-dropdown-divider", e[10].divider));
      },
      m(c, l) {
        (_e(c, t, l),
          ue(t, r),
          o && o.m(r, null),
          ue(t, n),
          (i = !0),
          a || ((s = be(r, "click", e[10].onClick)), (a = !0)));
      },
      p(t, r) {
        (e = t)[10].divider || o.p(e, r);
      },
      i(e) {
        i || (st(o), (i = !0));
      },
      o(e) {
        (ot(o), (i = !1));
      },
      d(e) {
        (e && fe(t), o && o.d(), (a = !1), s());
      },
    };
  }
  function Ir(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o = e[1],
      c = [];
    for (let t = 0; t < o.length; t += 1) c[t] = Sr(Dr(e, o, t));
    const l = (e) =>
      ot(c[e], 1, 1, () => {
        c[e] = null;
      });
    return {
      c() {
        ((t = pe("div")), (r = pe("nav")), (n = pe("ul")));
        for (let e = 0; e < c.length; e += 1) c[e].c();
        this.h();
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Ce(t);
        r = Te(i, "NAV", { class: !0 });
        var a = Ce(r);
        n = Te(a, "UL", {});
        var s = Ce(n);
        for (let e = 0; e < c.length; e += 1) c[e].l(s);
        (s.forEach(fe), a.forEach(fe), i.forEach(fe), this.h());
      },
      h() {
        (ke(r, "class", "ac-dropdown svelte-r6fhfp"),
          ke(t, "class", "ac-dropdown-backdrop svelte-r6fhfp"));
      },
      m(o, l) {
        (_e(o, t, l), ue(t, r), ue(r, n));
        for (let e = 0; e < c.length; e += 1) c[e] && c[e].m(n, null);
        ((i = !0),
          a ||
            ((s = [
              be(window, "wheel", e[0]),
              be(r, "click", ye(e[2])),
              be(t, "click", e[0]),
            ]),
            (a = !0)));
      },
      p(e, [t]) {
        if (2 & t) {
          let r;
          for (o = e[1], r = 0; r < o.length; r += 1) {
            const i = Dr(e, o, r);
            c[r]
              ? (c[r].p(i, t), st(c[r], 1))
              : ((c[r] = Sr(i)), c[r].c(), st(c[r], 1), c[r].m(n, null));
          }
          for (it(), r = o.length; r < c.length; r += 1) l(r);
          at();
        }
      },
      i(e) {
        if (!i) {
          for (let e = 0; e < o.length; e += 1) st(c[e]);
          i = !0;
        }
      },
      o(e) {
        c = c.filter(Boolean);
        for (let e = 0; e < c.length; e += 1) ot(c[e]);
        i = !1;
      },
      d(e) {
        (e && fe(t), he(c, e), (a = !1), U(s));
      },
    };
  }
  function jr(e, t, r) {
    let n, i, a;
    (Q(e, Et, (e) => r(4, (n = e))),
      Q(e, It, (e) => r(5, (i = e))),
      Q(e, jt, (e) => r(6, (a = e))));
    const s = [];
    return (
      n.bookmark.enabled &&
        s.push({
          text: Gt("cgs_article_reader_dropdown_bookmark"),
          component: Tr,
          onClick: function () {
            (fr(), or());
          },
        }),
      n.print.enabled &&
        s.push({
          text: Gt("cgs_article_reader_dropdown_print"),
          component: Pt,
          onClick: function () {
            (dr(), ae(It, (i = !1), i));
          },
        }),
      n.share.enabled &&
        s.push({
          text: Gt("cgs_article_reader_dropdown_share_this_article"),
          component: qt,
          onClick: function () {
            (ae(jt, (a = !0), a), ae(It, (i = !1), i));
          },
        }),
      [
        function () {
          ae(It, (i = !1), i);
        },
        s,
        function (t) {
          Fe.call(this, e, t);
        },
        function (t) {
          Fe.call(this, e, t);
        },
      ]
    );
  }
  class Ar extends ht {
    constructor(e) {
      (super(), ft(this, e, jr, Ir, Z, {}));
    }
  }
  function zr(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o,
      c,
      l,
      u,
      d,
      _,
      f,
      h,
      p,
      m,
      g,
      v,
      $,
      b,
      w,
      y,
      k,
      C,
      E,
      x,
      M,
      T,
      D,
      L;
    return {
      c() {
        ((t = me("svg")),
          (r = me("mask")),
          (n = me("path")),
          (i = me("g")),
          (a = me("path")),
          (s = me("path")),
          (o = me("path")),
          (c = me("path")),
          (l = me("path")),
          (u = me("path")),
          (d = me("path")),
          (_ = me("path")),
          (f = me("path")),
          (h = me("path")),
          (p = me("path")),
          (m = me("path")),
          (g = me("path")),
          (v = me("path")),
          ($ = me("path")),
          (b = me("path")),
          (w = me("path")),
          (y = me("path")),
          (k = me("mask")),
          (C = me("path")),
          (E = me("g")),
          (x = me("path")),
          (M = me("path")),
          (T = me("path")),
          (D = me("path")),
          (L = me("path")),
          this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var S = Ce(t);
        r = De(S, "mask", {
          id: !0,
          style: !0,
          maskUnits: !0,
          x: !0,
          y: !0,
          width: !0,
          height: !0,
        });
        var I = Ce(r);
        ((n = De(I, "path", { d: !0, fill: !0 })),
          Ce(n).forEach(fe),
          I.forEach(fe),
          (i = De(S, "g", { mask: !0 })));
        var j = Ce(i);
        ((a = De(j, "path", { d: !0, fill: !0 })),
          Ce(a).forEach(fe),
          (s = De(j, "path", { opacity: !0, d: !0, fill: !0 })),
          Ce(s).forEach(fe),
          (o = De(j, "path", {
            d: !0,
            fill: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linejoin": !0,
          })),
          Ce(o).forEach(fe),
          (c = De(j, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linecap": !0,
          })),
          Ce(c).forEach(fe),
          (l = De(j, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linecap": !0,
          })),
          Ce(l).forEach(fe),
          (u = De(j, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linecap": !0,
          })),
          Ce(u).forEach(fe),
          (d = De(j, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linecap": !0,
          })),
          Ce(d).forEach(fe),
          (_ = De(j, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linecap": !0,
          })),
          Ce(_).forEach(fe),
          (f = De(j, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linecap": !0,
          })),
          Ce(f).forEach(fe),
          (h = De(j, "path", { d: !0, fill: !0 })),
          Ce(h).forEach(fe),
          (p = De(j, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linecap": !0,
            "stroke-linejoin": !0,
          })),
          Ce(p).forEach(fe),
          j.forEach(fe),
          (m = De(S, "path", { d: !0, fill: !0 })),
          Ce(m).forEach(fe),
          (g = De(S, "path", { d: !0, fill: !0 })),
          Ce(g).forEach(fe),
          (v = De(S, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linecap": !0,
          })),
          Ce(v).forEach(fe),
          ($ = De(S, "path", { d: !0, fill: !0 })),
          Ce($).forEach(fe),
          (b = De(S, "path", { d: !0, fill: !0 })),
          Ce(b).forEach(fe),
          (w = De(S, "path", { d: !0, fill: !0 })),
          Ce(w).forEach(fe),
          (y = De(S, "path", { d: !0, fill: !0 })),
          Ce(y).forEach(fe),
          (k = De(S, "mask", {
            id: !0,
            style: !0,
            maskUnits: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
          })));
        var A = Ce(k);
        ((C = De(A, "path", { d: !0, fill: !0 })),
          Ce(C).forEach(fe),
          A.forEach(fe),
          (E = De(S, "g", { mask: !0 })));
        var z = Ce(E);
        ((x = De(z, "path", { d: !0, fill: !0 })),
          Ce(x).forEach(fe),
          z.forEach(fe),
          (M = De(S, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
          })),
          Ce(M).forEach(fe),
          (T = De(S, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
          })),
          Ce(T).forEach(fe),
          (D = De(S, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linecap": !0,
          })),
          Ce(D).forEach(fe),
          (L = De(S, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linecap": !0,
          })),
          Ce(L).forEach(fe),
          S.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          n,
          "d",
          "M63.4037 121.192C96.87 121.192 124 94.0623 124 60.5961C124 27.1298 96.87 0 63.4037 0C29.9374 0 2.80762 27.1298 2.80762 60.5961C2.80762 94.0623 29.9374 121.192 63.4037 121.192Z",
        ),
          ke(n, "fill", "#EDF9F6"),
          ke(r, "id", "mask0_21044_15937"),
          ze(r, "mask-type", "alpha"),
          ke(r, "maskUnits", "userSpaceOnUse"),
          ke(r, "x", "2"),
          ke(r, "y", "0"),
          ke(r, "width", "122"),
          ke(r, "height", "122"),
          ke(
            a,
            "d",
            "M63.4037 121.192C96.87 121.192 124 94.0623 124 60.5961C124 27.1298 96.87 0 63.4037 0C29.9374 0 2.80762 27.1298 2.80762 60.5961C2.80762 94.0623 29.9374 121.192 63.4037 121.192Z",
          ),
          ke(a, "fill", "#E9F1F6"),
          ke(s, "opacity", "0.5"),
          ke(
            s,
            "d",
            "M131.276 56.4961H9.76855C0.931999 56.4961 -6.23145 63.6595 -6.23145 72.4961V108.711C-6.23145 117.548 0.932003 124.711 9.76856 124.711H131.276C140.113 124.711 147.276 117.548 147.276 108.711V72.4961C147.276 63.6595 140.113 56.4961 131.276 56.4961Z",
          ),
          ke(s, "fill", "#A5C7DB"),
          ke(
            o,
            "d",
            "M45.5794 122.38C33.9423 116.396 34.0195 99.7323 45.7117 93.8558L100.234 66.4527C102.937 65.0942 105.97 64.5298 108.981 64.8251L124.613 66.3581C134.822 67.3593 141.465 77.5738 138.24 87.3118L120.71 140.245C117.622 149.57 106.939 153.936 98.2036 149.444L45.5794 122.38Z",
          ),
          ke(o, "fill", "white"),
          ke(o, "stroke", "#0068A4"),
          ke(o, "stroke-width", "1.61417"),
          ke(o, "stroke-miterlimit", "10"),
          ke(o, "stroke-linejoin", "round"),
          ke(c, "d", "M93.2666 86.132L116.026 69.9902"),
          ke(c, "stroke", "#D9EAF5"),
          ke(c, "stroke-width", "1.61417"),
          ke(c, "stroke-miterlimit", "10"),
          ke(c, "stroke-linecap", "round"),
          ke(l, "d", "M88.1982 84.3559L110.926 69.1504"),
          ke(l, "stroke", "#D9EAF5"),
          ke(l, "stroke-width", "1.61417"),
          ke(l, "stroke-miterlimit", "10"),
          ke(l, "stroke-linecap", "round"),
          ke(u, "d", "M99.2061 87.6178L121.546 70.6367"),
          ke(u, "stroke", "#D9EAF5"),
          ke(u, "stroke-width", "1.61417"),
          ke(u, "stroke-miterlimit", "10"),
          ke(u, "stroke-linecap", "round"),
          ke(d, "d", "M103.694 89.8127L126.519 71.4434"),
          ke(d, "stroke", "#D9EAF5"),
          ke(d, "stroke-width", "1.61417"),
          ke(d, "stroke-miterlimit", "10"),
          ke(d, "stroke-linecap", "round"),
          ke(_, "d", "M83.4199 82.5163L105.663 68.2793"),
          ke(_, "stroke", "#D9EAF5"),
          ke(_, "stroke-width", "1.61417"),
          ke(_, "stroke-miterlimit", "10"),
          ke(_, "stroke-linecap", "round"),
          ke(f, "d", "M96.9141 102.339L131.942 71.8633"),
          ke(f, "stroke", "#D9EAF5"),
          ke(f, "stroke-width", "1.61417"),
          ke(f, "stroke-miterlimit", "10"),
          ke(f, "stroke-linecap", "round"),
          ke(
            h,
            "d",
            "M85.7535 96.4464C85.5523 96.3788 85.488 96.1262 85.6324 95.9707C85.7018 95.8959 85.8055 95.863 85.9055 95.8831C88.6708 96.4399 90.8775 96.6544 92.556 96.496C94.267 96.3346 95.4292 95.8826 96.1071 95.1724C96.7528 94.4944 96.8174 93.8811 96.2686 93.3322C95.7197 92.7834 95.0095 92.3637 94.1056 92.0732C93.0725 91.7503 92.0717 91.6212 91.1355 91.7181C90.5221 91.7826 89.5536 92.0086 88.2945 92.396L86.2284 93.0094C84.1945 93.6228 82.4512 93.9456 80.9662 94.0102C79.4812 94.0748 77.9638 93.8165 76.3497 93.2999C74.6386 92.7511 73.315 91.9763 72.3465 90.9755C71.378 89.9747 71.4103 88.9094 72.4434 87.844C72.9599 87.2952 73.6701 86.811 74.5418 86.4236C75.4134 86.0362 75.8977 85.7779 75.9623 85.7133C76.1237 85.5519 76.1237 85.3905 75.9623 85.2614C75.8715 85.1887 75.7603 85.1059 75.6172 85.0186C75.4315 84.9054 75.3838 84.6454 75.5375 84.4916C75.6199 84.4092 75.7414 84.3797 75.8525 84.4151L82.8299 86.6419C83.0254 86.7043 83.0854 86.9516 82.9403 87.0967C82.8766 87.1604 82.7857 87.1886 82.6971 87.1728C80.8104 86.8371 78.9867 86.7165 77.2859 86.811C75.5426 86.9078 74.3158 87.3275 73.6378 88.0377C73.1536 88.5543 73.089 89.0385 73.4441 89.5551C73.7993 90.0716 74.4449 90.459 75.3489 90.7496C76.4465 91.1047 77.415 91.2338 78.2221 91.137C79.0292 91.0401 80.4497 90.685 82.4189 90.1039L84.8079 89.3936C85.8733 89.0708 86.9063 88.8771 87.8748 88.8125C89.715 88.6834 91.5874 88.9094 93.4599 89.5228C95.2032 90.0716 96.5914 90.911 97.5599 92.0409C98.5284 93.1385 98.3993 94.3653 97.1402 95.6889C96.8497 95.9795 96.4945 96.27 96.0748 96.5606C95.6552 96.8188 95.1386 97.0771 94.5898 97.3031L94.1952 97.4656C94.0926 97.5078 93.9938 97.5593 93.893 97.6055C93.8711 97.6155 93.8497 97.6255 93.8298 97.6359C93.7729 97.6658 93.7074 97.7173 93.6542 97.7535C93.5675 97.8126 93.5079 97.8835 93.4608 97.9773C93.4073 98.0837 93.4393 98.1776 93.5567 98.2716C93.6555 98.3506 93.7785 98.4297 93.9405 98.5235C94.1207 98.6279 94.1615 98.8719 94.0198 99.0245C93.9344 99.1164 93.8031 99.1499 93.6842 99.1099L85.7535 96.4464Z",
          ),
          ke(h, "fill", "#3DCFB2"),
          ke(p, "d", "M60.4658 93.7832L126.453 121.773"),
          ke(p, "stroke", "#0068A4"),
          ke(p, "stroke-width", "1.61417"),
          ke(p, "stroke-miterlimit", "10"),
          ke(p, "stroke-linecap", "round"),
          ke(p, "stroke-linejoin", "round"),
          ke(i, "mask", "url(#mask0_21044_15937)"),
          ke(
            m,
            "d",
            "M68.57 69.9233C68.6341 69.9251 68.6921 69.9264 68.7562 69.9275C70.4357 69.9574 95.1066 70.4384 101.498 73.0575C107.245 75.4142 102.887 78.0937 99.2385 79.7725C95.6228 81.4512 98.27 82.1937 107.439 85.5835C116.607 89.0055 116.994 98.7229 96.6881 103.985C83.6456 107.343 59.4007 108.15 48.9086 104.211C39.4496 100.692 45.4543 97.7544 48.1984 96.0756C50.4905 94.6551 49.1669 92.6536 44.9378 90.5551C41.4511 88.8118 39.4173 86.2937 44.1307 84.0662C48.8441 81.8709 57.9803 82.5488 55.107 79.611C53.1145 77.5737 48.6068 75.5675 46.0306 74.529C44.9159 74.0796 44.1956 72.9673 44.2891 71.769C44.3993 70.3569 45.5975 69.2792 47.0134 69.3189L68.57 69.9233Z",
          ),
          ke(m, "fill", "#A5C7DB"),
          ke(
            g,
            "d",
            "M37.9045 71.5774C35.8466 70.9298 33.7041 72.1828 32.9978 74.2212C31.9936 77.1191 30.4732 80.0281 28.3764 80.1592C24.1795 80.3852 14.0748 70.1836 13.5906 68.634C13.4975 68.3342 13.5303 67.9383 13.6433 67.4953C14.06 65.861 13.4692 64.0249 11.858 63.5267C10.8052 63.2012 9.65776 63.5679 9.08653 64.5103C8.23901 65.9084 7.19064 67.9984 7.32758 69.6025C7.55356 72.2497 23.663 88.3269 29.926 88.1009C34.1961 87.946 38.0871 80.7859 40.1131 76.2951C40.9781 74.3777 39.9109 72.2087 37.9045 71.5774Z",
          ),
          ke(g, "fill", "white"),
          ke(
            v,
            "d",
            "M15.0433 64.5017V64.5017C12.098 63.591 8.66011 64.5533 7.68905 67.4792C7.44502 68.2146 7.30401 68.9489 7.3598 69.6025C7.58579 72.2497 23.6952 88.3269 29.9582 88.1009C34.2253 87.9461 38.1139 80.796 40.141 76.3046C41.0077 74.3844 39.934 72.2131 37.922 71.5886V71.5886C35.8695 70.9516 33.7389 72.2032 33.0367 74.2343C32.0326 77.1385 30.51 80.0601 28.4086 80.1915C26.4393 80.3206 23.1464 78.093 20.1763 75.5749",
          ),
          ke(v, "stroke", "#0068A4"),
          ke(v, "stroke-width", "1.61417"),
          ke(v, "stroke-miterlimit", "10"),
          ke(v, "stroke-linecap", "round"),
          ke(
            $,
            "d",
            "M56.4307 16.3672C55.6881 16.3672 54.9779 16.4318 54.2354 16.5286C35.0913 18.1751 25.7614 23.2113 16.1732 24.8577C7.94089 26.2782 1.03223 34.7042 1.03223 46.8428C1.03223 58.1097 6.87553 67.4073 14.3976 68.6664C24.893 71.7442 41.5507 74.7634 50.4106 76.2971C51.2415 76.441 52.0494 76.6656 52.8686 76.8653C54.0194 77.1458 55.2089 77.2861 56.3984 77.2861C67.9881 77.2861 77.3826 63.6625 77.3826 46.8428C77.3826 30.0231 68.0204 16.3672 56.4307 16.3672Z",
          ),
          ke($, "fill", "white"),
          ke(
            b,
            "d",
            "M77.4149 46.8418C77.4149 63.6615 68.0204 77.3174 56.4307 77.3174C54.7842 77.3174 53.2023 77.0268 51.685 76.5426C49.6188 76.1875 47.0362 75.7355 44.0984 75.219C34.9944 73.5725 22.759 71.1513 14.4299 68.6977C6.90782 67.4387 1.03223 58.141 1.03223 46.8741C1.03223 34.9615 7.68262 26.6324 15.7212 24.9859C15.8826 24.9536 16.044 24.9213 16.2055 24.889C25.7936 23.2426 35.1558 18.2064 54.2677 16.5599C54.9779 16.4631 55.7204 16.3985 56.4629 16.3985C68.0204 16.3662 77.4149 30.0221 77.4149 46.8418Z",
          ),
          ke(b, "fill", "white"),
          ke(
            w,
            "d",
            "M14.3976 68.6669C6.87559 67.4078 1 58.1102 1 46.8433C1 35.3313 8.91568 41.8206 13.3157 52.4585C18.5252 65.0536 32.4798 72.8628 44.0661 75.1881C34.9622 73.5094 22.7268 71.0882 14.3976 68.6669Z",
          ),
          ke(w, "fill", "#E9F1F6"),
          ke(
            y,
            "d",
            "M56.4307 73.508C65.916 73.508 73.6055 61.5836 73.6055 46.8741C73.6055 32.1646 65.916 20.2402 56.4307 20.2402C46.9453 20.2402 39.2559 32.1646 39.2559 46.8741C39.2559 61.5836 46.9453 73.508 56.4307 73.508Z",
          ),
          ke(y, "fill", "#E9F1F6"),
          ke(
            C,
            "d",
            "M56.4307 73.508C65.916 73.508 73.6055 61.5836 73.6055 46.8741C73.6055 32.1646 65.916 20.2402 56.4307 20.2402C46.9453 20.2402 39.2559 32.1646 39.2559 46.8741C39.2559 61.5836 46.9453 73.508 56.4307 73.508Z",
          ),
          ke(C, "fill", "#0068A4"),
          ke(k, "id", "mask1_21044_15937"),
          ze(k, "mask-type", "alpha"),
          ke(k, "maskUnits", "userSpaceOnUse"),
          ke(k, "x", "39"),
          ke(k, "y", "20"),
          ke(k, "width", "35"),
          ke(k, "height", "54"),
          ke(
            x,
            "d",
            "M44.155 69.2074C42.892 66.9102 44.5464 64.1369 47.1624 64.3072C51.1611 64.5676 56.0052 65.1766 57.4639 66.5993C60.0789 69.1497 55.1073 70.215 52.6214 70.6993C51.2898 70.9538 48.806 70.9827 47.0578 70.966C45.8419 70.9544 44.7408 70.2729 44.155 69.2074Z",
          ),
          ke(x, "fill", "#A5C7DB"),
          ke(E, "mask", "url(#mask1_21044_15937)"),
          ke(
            M,
            "d",
            "M26.6653 22.1459C33.574 20.0798 41.8708 17.594 54.2354 16.5286C54.9456 16.4318 55.6881 16.3672 56.4307 16.3672C68.0204 16.3672 77.4149 29.9908 77.4149 46.8105C77.4149 63.6302 68.0204 77.2861 56.4307 77.2861C54.7842 77.2861 53.2023 76.9955 51.685 76.5113C49.6188 76.1562 47.0362 75.7042 44.0984 75.1877C34.9944 73.5412 22.759 71.1199 14.4299 68.6664C6.90782 67.4073 1.03223 58.1097 1.03223 46.8428C1.03223 35.3822 7.19837 27.2144 14.8173 25.1806",
          ),
          ke(M, "stroke", "#0068A4"),
          ke(M, "stroke-width", "1.61417"),
          ke(M, "stroke-miterlimit", "10"),
          ke(
            T,
            "d",
            "M14.8174 25.1488C15.1079 25.0843 15.3985 24.9874 15.689 24.9551C15.8505 24.9229 16.0119 24.8906 16.1733 24.8583C19.5631 24.2772 22.9205 23.2764 26.6654 22.1465",
          ),
          ke(T, "stroke", "#0068A4"),
          ke(T, "stroke-width", "1.61417"),
          ke(T, "stroke-miterlimit", "10"),
          ke(
            D,
            "d",
            "M73.6055 46.875C73.6055 61.5963 65.922 73.5089 56.4307 73.5089",
          ),
          ke(D, "stroke", "#0068A4"),
          ke(D, "stroke-width", "1.61417"),
          ke(D, "stroke-miterlimit", "10"),
          ke(D, "stroke-linecap", "round"),
          ke(
            L,
            "d",
            "M48.7173 70.6205C42.9709 66.2945 39 57.1906 39 46.6339C39 31.9126 46.6835 20 56.1748 20C58.5638 20 60.8236 20.7425 62.8575 22.0984",
          ),
          ke(L, "stroke", "#0068A4"),
          ke(L, "stroke-width", "1.61417"),
          ke(L, "stroke-miterlimit", "10"),
          ke(L, "stroke-linecap", "round"),
          ke(t, "class", "ac-logo-errorcafeyn svelte-3dxfaw"),
          ke(t, "width", "124"),
          ke(t, "height", "122"),
          ke(t, "viewBox", "0 0 124 122"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, S) {
        (_e(e, t, S),
          ue(t, r),
          ue(r, n),
          ue(t, i),
          ue(i, a),
          ue(i, s),
          ue(i, o),
          ue(i, c),
          ue(i, l),
          ue(i, u),
          ue(i, d),
          ue(i, _),
          ue(i, f),
          ue(i, h),
          ue(i, p),
          ue(t, m),
          ue(t, g),
          ue(t, v),
          ue(t, $),
          ue(t, b),
          ue(t, w),
          ue(t, y),
          ue(t, k),
          ue(k, C),
          ue(t, E),
          ue(E, x),
          ue(t, M),
          ue(t, T),
          ue(t, D),
          ue(t, L));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Yr(e) {
    return [];
  }
  class Or extends ht {
    constructor(e) {
      (super(), ft(this, e, Yr, zr, Z, {}));
    }
  }
  function Hr(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o,
      c,
      l,
      u,
      d,
      _,
      f,
      h,
      p,
      m,
      g,
      v,
      $,
      b = Gt("cgs_article_reader_error_title") + "",
      w = Gt("cgs_article_reader_error_description") + "",
      y = Gt("cgs_article_reader_error_try_again") + "",
      k = Gt("cgs_article_reader_error_close") + "";
    return (
      (i = new Or({})),
      {
        c() {
          ((t = pe("div")),
            (r = pe("div")),
            (n = pe("div")),
            ct(i.$$.fragment),
            (a = ve()),
            (s = pe("p")),
            (o = ge(b)),
            (c = ve()),
            (l = pe("p")),
            (u = ge(w)),
            (d = ve()),
            (_ = pe("button")),
            (f = ge(y)),
            (h = ve()),
            (p = pe("button")),
            (m = ge(k)),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var g = Ce(t);
          r = Te(g, "DIV", { class: !0 });
          var v = Ce(r);
          n = Te(v, "DIV", { class: !0 });
          var $ = Ce(n);
          (lt(i.$$.fragment, $),
            $.forEach(fe),
            (a = Se(v)),
            (s = Te(v, "P", { class: !0 })));
          var C = Ce(s);
          ((o = Le(C, b)),
            C.forEach(fe),
            (c = Se(v)),
            (l = Te(v, "P", { class: !0 })));
          var E = Ce(l);
          ((u = Le(E, w)),
            E.forEach(fe),
            (d = Se(v)),
            (_ = Te(v, "BUTTON", { type: !0, class: !0 })));
          var x = Ce(_);
          ((f = Le(x, y)),
            x.forEach(fe),
            (h = Se(v)),
            (p = Te(v, "BUTTON", { type: !0, class: !0 })));
          var M = Ce(p);
          ((m = Le(M, k)),
            M.forEach(fe),
            v.forEach(fe),
            g.forEach(fe),
            this.h());
        },
        h() {
          (ke(n, "class", "ac-error-logo svelte-1g4s0wk"),
            ke(s, "class", "ac-error-title svelte-1g4s0wk"),
            ke(l, "class", "ac-error-description svelte-1g4s0wk"),
            ke(_, "type", "button"),
            ke(_, "class", "color svelte-1g4s0wk"),
            ke(p, "type", "button"),
            ke(p, "class", "svelte-1g4s0wk"),
            ke(r, "class", "ac-error svelte-1g4s0wk"),
            ke(t, "class", "ac-error-backdrop svelte-1g4s0wk"));
        },
        m(b, w) {
          (_e(b, t, w),
            ue(t, r),
            ue(r, n),
            ut(i, n, null),
            ue(r, a),
            ue(r, s),
            ue(s, o),
            ue(r, c),
            ue(r, l),
            ue(l, u),
            ue(r, d),
            ue(r, _),
            ue(_, f),
            ue(r, h),
            ue(r, p),
            ue(p, m),
            (g = !0),
            v ||
              (($ = [
                be(_, "click", function () {
                  W(e[0]) && e[0].apply(this, arguments);
                }),
                be(p, "click", function () {
                  W(e[1]) && e[1].apply(this, arguments);
                }),
                be(r, "click", ye(e[2])),
              ]),
              (v = !0)));
        },
        p(t, [r]) {
          e = t;
        },
        i(e) {
          g || (st(i.$$.fragment, e), (g = !0));
        },
        o(e) {
          (ot(i.$$.fragment, e), (g = !1));
        },
        d(e) {
          (e && fe(t), dt(i), (v = !1), U($));
        },
      }
    );
  }
  function Vr(e, t, r) {
    let { onTryAgain: n } = t,
      { onClose: i } = t;
    return (
      (e.$$set = (e) => {
        ("onTryAgain" in e && r(0, (n = e.onTryAgain)),
          "onClose" in e && r(1, (i = e.onClose)));
      }),
      [
        n,
        i,
        function (t) {
          Fe.call(this, e, t);
        },
      ]
    );
  }
  class Pr extends ht {
    constructor(e) {
      (super(), ft(this, e, Vr, Hr, Z, { onTryAgain: 0, onClose: 1 }));
    }
  }
  function Br(e) {
    let t, r;
    return {
      c() {
        ((t = pe("div")), (r = pe("div")), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var n = Ce(t);
        ((r = Te(n, "DIV", { class: !0, style: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "class", "ac-progressbar-bar svelte-dogopx"),
          ze(r, "width", (100 * Math.min(e[0], e[1])) / e[1] + "%"),
          ke(t, "class", "ac-progressbar svelte-dogopx"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p(e, [t]) {
        3 & t && ze(r, "width", (100 * Math.min(e[0], e[1])) / e[1] + "%");
      },
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Nr(e, t, r) {
    let { value: n = 0 } = t,
      { total: i = 100 } = t;
    return (
      (e.$$set = (e) => {
        ("value" in e && r(0, (n = e.value)),
          "total" in e && r(1, (i = e.total)));
      }),
      [n, i]
    );
  }
  class qr extends ht {
    constructor(e) {
      (super(), ft(this, e, Nr, Br, Z, { value: 0, total: 1 }));
    }
  }
  var Fr = "__lodash_hash_undefined__",
    Rr = "[object Function]",
    Ur = "[object GeneratorFunction]",
    Wr = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
    Zr = /^\w*$/,
    Gr = /^\./,
    Xr =
      /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
    Jr = /\\(\\)?/g,
    Kr = /^\[object .+?Constructor\]$/,
    Qr = "object" == typeof gt && gt && gt.Object === Object && gt,
    en = "object" == typeof self && self && self.Object === Object && self,
    tn = Qr || en || Function("return this")();
  var rn,
    nn = Array.prototype,
    an = Function.prototype,
    sn = Object.prototype,
    on = tn["__core-js_shared__"],
    cn = (rn = /[^.]+$/.exec((on && on.keys && on.keys.IE_PROTO) || ""))
      ? "Symbol(src)_1." + rn
      : "",
    ln = an.toString,
    un = sn.hasOwnProperty,
    dn = sn.toString,
    _n = RegExp(
      "^" +
        ln
          .call(un)
          .replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
          .replace(
            /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
            "$1.*?",
          ) +
        "$",
    ),
    fn = tn.Symbol,
    hn = nn.splice,
    pn = xn(tn, "Map"),
    mn = xn(Object, "create"),
    gn = fn ? fn.prototype : void 0,
    vn = gn ? gn.toString : void 0;
  function $n(e) {
    var t = -1,
      r = e ? e.length : 0;
    for (this.clear(); ++t < r;) {
      var n = e[t];
      this.set(n[0], n[1]);
    }
  }
  function bn(e) {
    var t = -1,
      r = e ? e.length : 0;
    for (this.clear(); ++t < r;) {
      var n = e[t];
      this.set(n[0], n[1]);
    }
  }
  function wn(e) {
    var t = -1,
      r = e ? e.length : 0;
    for (this.clear(); ++t < r;) {
      var n = e[t];
      this.set(n[0], n[1]);
    }
  }
  function yn(e, t) {
    for (var r = e.length; r--;) if (Ln(e[r][0], t)) return r;
    return -1;
  }
  function kn(e, t) {
    var r;
    t = (function (e, t) {
      if (Sn(e)) return !1;
      var r = typeof e;
      if (
        "number" == r ||
        "symbol" == r ||
        "boolean" == r ||
        null == e ||
        jn(e)
      )
        return !0;
      return Zr.test(e) || !Wr.test(e) || (null != t && e in Object(t));
    })(t, e)
      ? [t]
      : Sn((r = t))
        ? r
        : Mn(r);
    for (var n = 0, i = t.length; null != e && n < i;) e = e[Tn(t[n++])];
    return n && n == i ? e : void 0;
  }
  function Cn(e) {
    if (!In(e) || ((t = e), cn && cn in t)) return !1;
    var t,
      r =
        (function (e) {
          var t = In(e) ? dn.call(e) : "";
          return t == Rr || t == Ur;
        })(e) ||
        (function (e) {
          var t = !1;
          if (null != e && "function" != typeof e.toString)
            try {
              t = !!(e + "");
            } catch (e) {}
          return t;
        })(e)
          ? _n
          : Kr;
    return r.test(
      (function (e) {
        if (null != e) {
          try {
            return ln.call(e);
          } catch (e) {}
          try {
            return e + "";
          } catch (e) {}
        }
        return "";
      })(e),
    );
  }
  function En(e, t) {
    var r,
      n,
      i = e.__data__;
    return (
      "string" == (n = typeof (r = t)) ||
      "number" == n ||
      "symbol" == n ||
      "boolean" == n
        ? "__proto__" !== r
        : null === r
    )
      ? i["string" == typeof t ? "string" : "hash"]
      : i.map;
  }
  function xn(e, t) {
    var r = (function (e, t) {
      return null == e ? void 0 : e[t];
    })(e, t);
    return Cn(r) ? r : void 0;
  }
  (($n.prototype.clear = function () {
    this.__data__ = mn ? mn(null) : {};
  }),
    ($n.prototype.delete = function (e) {
      return this.has(e) && delete this.__data__[e];
    }),
    ($n.prototype.get = function (e) {
      var t = this.__data__;
      if (mn) {
        var r = t[e];
        return r === Fr ? void 0 : r;
      }
      return un.call(t, e) ? t[e] : void 0;
    }),
    ($n.prototype.has = function (e) {
      var t = this.__data__;
      return mn ? void 0 !== t[e] : un.call(t, e);
    }),
    ($n.prototype.set = function (e, t) {
      return ((this.__data__[e] = mn && void 0 === t ? Fr : t), this);
    }),
    (bn.prototype.clear = function () {
      this.__data__ = [];
    }),
    (bn.prototype.delete = function (e) {
      var t = this.__data__,
        r = yn(t, e);
      return !(r < 0) && (r == t.length - 1 ? t.pop() : hn.call(t, r, 1), !0);
    }),
    (bn.prototype.get = function (e) {
      var t = this.__data__,
        r = yn(t, e);
      return r < 0 ? void 0 : t[r][1];
    }),
    (bn.prototype.has = function (e) {
      return yn(this.__data__, e) > -1;
    }),
    (bn.prototype.set = function (e, t) {
      var r = this.__data__,
        n = yn(r, e);
      return (n < 0 ? r.push([e, t]) : (r[n][1] = t), this);
    }),
    (wn.prototype.clear = function () {
      this.__data__ = {
        hash: new $n(),
        map: new (pn || bn)(),
        string: new $n(),
      };
    }),
    (wn.prototype.delete = function (e) {
      return En(this, e).delete(e);
    }),
    (wn.prototype.get = function (e) {
      return En(this, e).get(e);
    }),
    (wn.prototype.has = function (e) {
      return En(this, e).has(e);
    }),
    (wn.prototype.set = function (e, t) {
      return (En(this, e).set(e, t), this);
    }));
  var Mn = Dn(function (e) {
    var t;
    e =
      null == (t = e)
        ? ""
        : (function (e) {
            if ("string" == typeof e) return e;
            if (jn(e)) return vn ? vn.call(e) : "";
            var t = e + "";
            return "0" == t && 1 / e == -1 / 0 ? "-0" : t;
          })(t);
    var r = [];
    return (
      Gr.test(e) && r.push(""),
      e.replace(Xr, function (e, t, n, i) {
        r.push(n ? i.replace(Jr, "$1") : t || e);
      }),
      r
    );
  });
  function Tn(e) {
    if ("string" == typeof e || jn(e)) return e;
    var t = e + "";
    return "0" == t && 1 / e == -1 / 0 ? "-0" : t;
  }
  function Dn(e, t) {
    if ("function" != typeof e || (t && "function" != typeof t))
      throw new TypeError("Expected a function");
    var r = function () {
      var n = arguments,
        i = t ? t.apply(this, n) : n[0],
        a = r.cache;
      if (a.has(i)) return a.get(i);
      var s = e.apply(this, n);
      return ((r.cache = a.set(i, s)), s);
    };
    return ((r.cache = new (Dn.Cache || wn)()), r);
  }
  function Ln(e, t) {
    return e === t || (e != e && t != t);
  }
  Dn.Cache = wn;
  var Sn = Array.isArray;
  function In(e) {
    var t = typeof e;
    return !!e && ("object" == t || "function" == t);
  }
  function jn(e) {
    return (
      "symbol" == typeof e ||
      ((function (e) {
        return !!e && "object" == typeof e;
      })(e) &&
        "[object Symbol]" == dn.call(e))
    );
  }
  var An = function (e, t, r) {
    var n = null == e ? void 0 : kn(e, t);
    return void 0 === n ? r : n;
  };
  async function zn(e = { article: "", prefetch: !1 }) {
    const t = K(kt),
      r = K(Et),
      n = K(At),
      i = r.articleIds.find((t) => t === (e.article || n));
    if (!i) return;
    if ((e.prefetch || (St.set(!1), Lt.set(!1)), t[i])) {
      if (e.prefetch) return;
      return (xt.set(t[i]), void St.set(!0));
    }
    let a;
    try {
      const t = await r.cgsInstance.articles.getArticle(i);
      (t ? (a = t) : e.prefetch || Lt.set(!0), a || r.onArticleError(n));
    } catch (t) {
      e.prefetch || Lt.set(!0);
    }
    if (a) {
      Mt.set(a);
      const r = (function (e) {
        var t, r, n;
        const i = K(Et),
          a = i.adapter;
        let s = {
          template: "default",
          publicationLogo: i.fallbackPublicationLogo,
          publicationTitle: i.fallbackPublicationTitle,
          publicationReleaseDate: $t(i.fallbackPublicationReleaseDate)
            .locale(i.language)
            .format("dddd LL"),
          rubric: "",
          surtitle: "",
          title: "",
          subtitle: "",
          authors: [],
          formattedUrl: "",
          readingTime: 0,
          wordsCount: 0,
          content: { sections: [] },
          notes: [],
        };
        const o = An(e, a.publicationLogo),
          c = An(e, a.publicationTitle),
          l = An(e, a.publicationReleaseDate);
        o && (s.publicationLogo = An(e, a.publicationLogo));
        c && (s.publicationTitle = An(e, a.publicationTitle));
        l &&
          (s.publicationReleaseDate = $t(l)
            .locale(i.language)
            .format("dddd LL"));
        ((s.rubric = An(e, a.rubric) || ""),
          "object" == typeof s.rubric && (s.rubric = s.rubric[0]));
        ((s.surtitle = An(e, a.surtitle)),
          (s.title = An(e, a.title)),
          (s.subtitle = An(e, a.subtitle)),
          (s.authors = An(e, a.authors) || ""),
          "object" != typeof s.authors && (s.authors = [s.authors]));
        ((s.formattedUrl = An(e, a.formattedUrl)),
          (s.hasAudio = An(e, a.hasAudio)),
          (s.mediaTrackId = An(e, a.mediaTrackId)),
          (s.readingTime = An(e, a.readingTime)),
          (s.wordsCount = An(e, a.wordsCount)));
        let u = [];
        a.sections
          ? (u = An(e, a.sections))
          : u.push({ [a.sectionItems]: An(e, a.sectionItems) });
        let d = 0;
        if (
          ((s.content = {
            sections: u.reduce((e, t) => {
              const r = An(t, a.sectionItems),
                n = r.reduce((e, t, n) => {
                  if (d > 0) return ((d -= 1), e);
                  let i = null,
                    a = null;
                  if (n + 1 < r.length) {
                    i = Yn(r[n + 1]);
                  }
                  if (n + 2 < r.length) {
                    a = Yn(r[n + 2]);
                  }
                  if (!(t = Yn(t))) return e;
                  if ("image" === t.type && t.width < 320) {
                    let r = [];
                    if (
                      (i &&
                        "image" === i.type &&
                        i.width < 320 &&
                        (r.push(t, i), (d += 1)),
                      r.length > 0 &&
                        a &&
                        "image" === a.type &&
                        a.width < 320 &&
                        (r.push(a), (d += 1)),
                      r.length > 0)
                    )
                      return (e.push({ type: "imagesGroup", items: r }), e);
                  }
                  return (e.push(t), e);
                }, []);
              return (e.push({ type: "section", items: n }), e);
            }, []),
          }),
          (s.notes = An(e, a.notes)),
          An(e, a.primeImage))
        )
          s.primeImage = An(e, a.primeImage);
        else if (
          "image" ===
          (null ===
            (r =
              null === (t = s.content.sections[0]) || void 0 === t
                ? void 0
                : t.items[0]) || void 0 === r
            ? void 0
            : r.type)
        ) {
          const e =
            null === (n = s.content.sections[0]) || void 0 === n
              ? void 0
              : n.items[0];
          s.primeImage = { height: e.height, width: e.width, url: e.url };
        }
        s.primeImage &&
          s.content.sections.forEach((e, t) => {
            const r = e.items.findIndex(
              (e) => "image" === e.type && e.url === s.primeImage.url,
            );
            -1 !== r &&
              ((s.primeImage.caption = s.content.sections[t].items[r].caption),
              (s.primeImage.credit = s.content.sections[t].items[r].credit),
              s.content.sections[t].items.splice(r, 1));
          });
        An(e, a.isAdvertisement)
          ? ((s.template = "advertisement"),
            (s.title = ""),
            (s.readingTime = 0))
          : i.forceTemplate &&
              ["default", "full-height", "half-width"].includes(i.forceTemplate)
            ? (s.template = i.forceTemplate)
            : s.primeImage &&
              (s.primeImage.width >= s.primeImage.height &&
              s.primeImage.width >= 1100 &&
              s.wordsCount >= 500
                ? (s.template = "full-height")
                : s.primeImage.width < s.primeImage.height &&
                  s.primeImage.width >= 1100 &&
                  s.wordsCount >= 500 &&
                  (s.template = "half-width"));
        i.issueBanner.enabled &&
          ((s.issueBanner = {
            cover: An(e, a.issueBannerCover),
            issueNumber: An(e, a.issueBannerIssueNumber),
            articlePage: An(e, a.issueBannerArticlePage),
            publicationDate: An(e, a.issueBannerPublicationDate),
            link: i.issueBanner.generateLink(e),
          }),
          s.issueBanner.cover || (s.issueBanner = void 0));
        return s;
      })(a);
      if ((kt.set(Object.assign(Object.assign({}, t), { [i]: r })), e.prefetch))
        return;
      (xt.set(r), St.set(!0));
    }
  }
  function Yn(e) {
    var t, r;
    const n = K(Et),
      i = n.adapter;
    let a = An(e, i.itemType) || "text";
    if (
      (["image", "section", "text"].includes(a) || (a = "text"), "image" === a)
    ) {
      let t = e.mid || e.url;
      return (
        n.resources[t] && (t = n.resources[t].url),
        n.imagesEndpoint &&
          !t.match(/https/g) &&
          (t = `${n.imagesEndpoint}/${t}`),
        {
          type: "image",
          height: e.height,
          width: e.width,
          url: t,
          caption: An(e, i.itemCaption),
          credit: An(e, i.itemCredit),
        }
      );
    }
    if ("section" === a)
      return { type: "section", items: e.items.map((e) => Yn(e)) };
    if ("text" === a) {
      if (
        ((e.class = An(e, i.itemClass) || "paragraph"),
        (e.content = An(e, i.itemContent) || ""),
        (e.preferredClasses = An(e, i.itemPreferredClasses) || []),
        ("dropcap" !== e.class && "dropcap-array" !== e.class) ||
          (e.preferredClasses = ["dropcap"]),
        [
          "author",
          "subTheme",
          "subTitle",
          "surTitle",
          "theme",
          "title",
        ].includes(e.class))
      )
        return null;
      switch (
        (e.preferredClasses &&
          e.preferredClasses.length > 0 &&
          e.preferredClasses.some(
            (t) =>
              !![
                "heading",
                "intertitle",
                "question",
                "paragraph",
                "quote",
                "surtitle",
              ].includes(t) && ((e.class = t), !0),
          ),
        e.class)
      ) {
        case "blockquote":
        case "quoteAuthor":
          e.class = "quote";
          break;
        case "introduction":
          e.class = "heading";
          break;
        case "intertitle":
          e.class = "paragraphTitle";
          break;
        case "question":
          e.class = "interviewQuestion";
      }
      if ("dropcap-array" !== e.class && !e.content.match(/<a /gim)) {
        const n =
          null ===
            (r =
              null ===
                (t = e.content.match(
                  /(https?:\/\/(?:www.|(?!www))|www\.)[^\s]+/gim,
                )) || void 0 === t
                ? void 0
                : t.filter((e, t, r) => r.indexOf(e) === t)) || void 0 === r
            ? void 0
            : r.sort((e, t) => t.length - e.length);
        n &&
          (n.forEach((t, r) => {
            e.content = e.content.replaceAll(
              t,
              `<a href="[href${r}]" target="_blank">[text${r}]</a>`,
            );
          }),
          n.forEach((t, r) => {
            ((e.content = e.content.replaceAll(
              `[href${r}]`,
              `${/^www/.test(t) ? "https://" : ""}${t.replace(/\.$/, "")}`,
            )),
              (e.content = e.content.replaceAll(`[text${r}]`, t)));
          }));
      }
      return (
        "dropcap" === e.class &&
          e.dropcap_text &&
          e.dropcap_content &&
          ((e.class = "dropcap-array"),
          (e.content = [e.dropcap_text, e.dropcap_content])),
        {
          type: "text",
          class: e.class,
          content: e.content,
          preferredClasses: e.preferredClasses,
        }
      );
    }
    return null;
  }
  function On() {
    const e = K(Et),
      t = K(At);
    return e.articleIds.findIndex((e) => e === t);
  }
  function Hn() {
    const e = K(Et),
      t = K(At),
      r = On();
    return -1 !== r && r + 1 < e.articleIds.length ? e.articleIds[r + 1] : t;
  }
  function Vn() {
    const e = K(Et),
      t = K(At),
      r = On();
    return -1 !== r && r - 1 >= 0 ? e.articleIds[r - 1] : t;
  }
  function Pn() {
    At.set(Hn());
  }
  function Bn() {
    At.set(Vn());
  }
  /*!
   * screenfull
   * v5.2.0 - 2021-11-03
   * (c) Sindre Sorhus; MIT License
   */ var Nn,
    qn = vt(function (e) {
      !(function () {
        var t =
            "undefined" != typeof window && void 0 !== window.document
              ? window.document
              : {},
          r = e.exports,
          n = (function () {
            for (
              var e,
                r = [
                  [
                    "requestFullscreen",
                    "exitFullscreen",
                    "fullscreenElement",
                    "fullscreenEnabled",
                    "fullscreenchange",
                    "fullscreenerror",
                  ],
                  [
                    "webkitRequestFullscreen",
                    "webkitExitFullscreen",
                    "webkitFullscreenElement",
                    "webkitFullscreenEnabled",
                    "webkitfullscreenchange",
                    "webkitfullscreenerror",
                  ],
                  [
                    "webkitRequestFullScreen",
                    "webkitCancelFullScreen",
                    "webkitCurrentFullScreenElement",
                    "webkitCancelFullScreen",
                    "webkitfullscreenchange",
                    "webkitfullscreenerror",
                  ],
                  [
                    "mozRequestFullScreen",
                    "mozCancelFullScreen",
                    "mozFullScreenElement",
                    "mozFullScreenEnabled",
                    "mozfullscreenchange",
                    "mozfullscreenerror",
                  ],
                  [
                    "msRequestFullscreen",
                    "msExitFullscreen",
                    "msFullscreenElement",
                    "msFullscreenEnabled",
                    "MSFullscreenChange",
                    "MSFullscreenError",
                  ],
                ],
                n = 0,
                i = r.length,
                a = {};
              n < i;
              n++
            )
              if ((e = r[n]) && e[1] in t) {
                for (n = 0; n < e.length; n++) a[r[0][n]] = e[n];
                return a;
              }
            return !1;
          })(),
          i = { change: n.fullscreenchange, error: n.fullscreenerror },
          a = {
            request: function (e, r) {
              return new Promise(
                function (i, a) {
                  var s = function () {
                    (this.off("change", s), i());
                  }.bind(this);
                  this.on("change", s);
                  var o = (e = e || t.documentElement)[n.requestFullscreen](r);
                  o instanceof Promise && o.then(s).catch(a);
                }.bind(this),
              );
            },
            exit: function () {
              return new Promise(
                function (e, r) {
                  if (this.isFullscreen) {
                    var i = function () {
                      (this.off("change", i), e());
                    }.bind(this);
                    this.on("change", i);
                    var a = t[n.exitFullscreen]();
                    a instanceof Promise && a.then(i).catch(r);
                  } else e();
                }.bind(this),
              );
            },
            toggle: function (e, t) {
              return this.isFullscreen ? this.exit() : this.request(e, t);
            },
            onchange: function (e) {
              this.on("change", e);
            },
            onerror: function (e) {
              this.on("error", e);
            },
            on: function (e, r) {
              var n = i[e];
              n && t.addEventListener(n, r, !1);
            },
            off: function (e, r) {
              var n = i[e];
              n && t.removeEventListener(n, r, !1);
            },
            raw: n,
          };
        n
          ? (Object.defineProperties(a, {
              isFullscreen: {
                get: function () {
                  return Boolean(t[n.fullscreenElement]);
                },
              },
              element: {
                enumerable: !0,
                get: function () {
                  return t[n.fullscreenElement];
                },
              },
              isEnabled: {
                enumerable: !0,
                get: function () {
                  return Boolean(t[n.fullscreenEnabled]);
                },
              },
            }),
            r ? (e.exports = a) : (window.screenfull = a))
          : r
            ? (e.exports = { isEnabled: !1 })
            : (window.screenfull = { isEnabled: !1 });
      })();
    });
  function Fn(e) {
    let t, r, n;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), (n = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Ce(t);
        ((r = De(i, "path", { d: !0 })),
          Ce(r).forEach(fe),
          (n = De(i, "path", { d: !0 })),
          Ce(n).forEach(fe),
          i.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          r,
          "d",
          "M5.65332 12.9428H8.95316V12.352L7.3969 12.0493L8.23267 9.84465H10.9994L11.8063 12.1502L10.6823 12.352V12.9428H15.9995V12.352L15.1638 12.179L11.5613 3L10.7688 3.15851L10.1348 3.2882L6.53232 12.107L5.65332 12.352V12.9428ZM9.67365 6.05488L10.7256 9.08093H8.52087L9.67365 6.05488Z",
        ),
          ke(
            n,
            "d",
            "M0 12.7958H1.93366V12.5028L1.0045 12.3186L1.50675 10.9625H3.273L3.76687 12.3688L3.11395 12.5028V12.7958H5.91818V12.5028L5.39082 12.3856L3.33159 7.03662L2.92142 7.12033L2.58659 7.1873L0.544104 12.3521L0 12.5028V12.7958ZM2.4108 8.52663L3.11395 10.5273H1.6658L2.4108 8.52663Z",
          ),
          ke(t, "class", "ac-icon-accessibility svelte-iz9tco"),
          ke(t, "width", "16"),
          ke(t, "height", "16"),
          ke(t, "viewBox", "0 0 16 16"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ue(t, r), ue(t, n));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Rn(e) {
    return [];
  }
  class Un extends ht {
    constructor(e) {
      (super(), ft(this, e, Rn, Fn, Z, {}));
    }
  }
  function Wn(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", { d: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          r,
          "d",
          "M9.05322 1.85345C9.46644 1.44389 9.48229 0.763396 9.08861 0.333512C8.69492 -0.0963722 8.0408 -0.112855 7.62757 0.296697C7.62757 0.296697 1.25083 6.71473 1.23344 6.73337C0.825924 7.17687 0.841165 7.88008 1.26749 8.30403L7.62752 14.7021C8.04008 15.1123 8.69424 15.097 9.08861 14.6678C9.48298 14.2386 9.46823 13.5581 9.05566 13.1478L3.84794 7.81838C3.67531 7.64172 3.67528 7.35955 3.84787 7.18285L9.05322 1.85345Z",
        ),
          ke(t, "class", "ac-icon-arrow-left svelte-oxhrgz"),
          ke(t, "width", "15"),
          ke(t, "height", "15"),
          ke(t, "viewBox", "0 0 15 15"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Zn(e) {
    return [];
  }
  class Gn extends ht {
    constructor(e) {
      (super(), ft(this, e, Zn, Wn, Z, {}));
    }
  }
  function Xn(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", {
          "fill-rule": !0,
          "clip-rule": !0,
          d: !0,
          stroke: !0,
        })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "fill-rule", "evenodd"),
          ke(r, "clip-rule", "evenodd"),
          ke(
            r,
            "d",
            "M6.875 0H5.00042C2.67062 0 0.712997 1.59347 0.157943 3.75L2.83488 3.75C3.26714 3.00275 4.07507 2.5 5.00042 2.5H6.875V0ZM6.875 9.5H5.00042C3.66162 9.5 2.56862 8.44764 2.50349 7.125H0.00195312C0.0682933 9.82866 2.28079 12 5.00042 12H6.875V9.5ZM9.125 12V9.5H11.0004C12.3392 9.5 13.4322 8.44764 13.4974 7.125H15.9989C15.9325 9.82866 13.7201 12 11.0004 12H9.125ZM9.125 2.5V0H11.0004C13.3302 0 15.2878 1.59347 15.8429 3.75L13.166 3.75C12.7337 3.00275 11.9258 2.5 11.0004 2.5H9.125Z",
          ),
          ke(r, "stroke", "none"),
          ke(t, "class", "ac-icon-fullscreen svelte-wxj45r"),
          ke(t, "width", "16"),
          ke(t, "height", "12"),
          ke(t, "viewBox", "0 0 16 12"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Jn(e) {
    return [];
  }
  class Kn extends ht {
    constructor(e) {
      (super(), ft(this, e, Jn, Xn, Z, {}));
    }
  }
  function Qn(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "fill-rule", "evenodd"),
          ke(r, "clip-rule", "evenodd"),
          ke(
            r,
            "d",
            "M8.10016 4.79985C8.98381 4.79985 9.70016 4.08351 9.70016 3.19985C9.70016 2.3162 8.98381 1.59985 8.10016 1.59985C7.2165 1.59985 6.50015 2.3162 6.50015 3.19985C6.50015 4.08351 7.2165 4.79985 8.10016 4.79985ZM8.1 9.59928C8.98366 9.59928 9.7 8.88294 9.7 7.99928C9.7 7.11563 8.98366 6.39928 8.1 6.39928C7.21634 6.39928 6.5 7.11563 6.5 7.99928C6.5 8.88294 7.21634 9.59928 8.1 9.59928ZM9.7 12.6997C9.7 13.5834 8.98366 14.2998 8.1 14.2998C7.21634 14.2998 6.5 13.5834 6.5 12.6997C6.5 11.8161 7.21634 11.0997 8.1 11.0997C8.98366 11.0997 9.7 11.8161 9.7 12.6997Z",
          ),
          ke(t, "class", "ac-icon-verticaldots svelte-1jx2zq8"),
          ke(t, "width", "16"),
          ke(t, "height", "16"),
          ke(t, "viewBox", "0 0 16 16"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function ei(e) {
    return [];
  }
  class ti extends ht {
    constructor(e) {
      (super(), ft(this, e, ei, Qn, Z, {}));
    }
  }
  function ri(e) {
    let t, r, n, i, a, s, o, c;
    return {
      c() {
        ((t = pe("div")),
          (r = pe("button")),
          (n = ve()),
          (i = pe("button")),
          (a = ve()),
          (s = pe("button")),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var o = Ce(t);
        ((r = Te(o, "BUTTON", { class: !0 })),
          Ce(r).forEach(fe),
          (n = Se(o)),
          (i = Te(o, "BUTTON", { class: !0 })),
          Ce(i).forEach(fe),
          (a = Se(o)),
          (s = Te(o, "BUTTON", { class: !0 })),
          Ce(s).forEach(fe),
          o.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "class", "ac-ambientswitch-auto svelte-1dmn558"),
          Ye(r, "ac-ambientswitch-item-selected", "auto" === e[0]),
          ke(i, "class", "ac-ambientswitch-light svelte-1dmn558"),
          Ye(i, "ac-ambientswitch-item-selected", "light" === e[0]),
          ke(s, "class", "ac-ambientswitch-dark svelte-1dmn558"),
          Ye(s, "ac-ambientswitch-item-selected", "dark" === e[0]),
          ke(t, "class", "ac-ambientswitch svelte-1dmn558"));
      },
      m(l, u) {
        (_e(l, t, u),
          ue(t, r),
          ue(t, n),
          ue(t, i),
          ue(t, a),
          ue(t, s),
          o ||
            ((c = [
              be(r, "click", e[2]),
              be(i, "click", e[3]),
              be(s, "click", e[4]),
            ]),
            (o = !0)));
      },
      p(e, [t]) {
        (1 & t && Ye(r, "ac-ambientswitch-item-selected", "auto" === e[0]),
          1 & t && Ye(i, "ac-ambientswitch-item-selected", "light" === e[0]),
          1 & t && Ye(s, "ac-ambientswitch-item-selected", "dark" === e[0]));
      },
      i: q,
      o: q,
      d(e) {
        (e && fe(t), (o = !1), U(c));
      },
    };
  }
  function ni(e, t, r) {
    let n;
    function i(e) {
      !(function (e) {
        const t = K(Et);
        (yt.set(e),
          ur("acAmbient", e),
          "function" == typeof t.ambient.callback && t.ambient.callback(e));
      })(e);
    }
    Q(e, yt, (e) => r(0, (n = e)));
    return [n, i, () => i("auto"), () => i("light"), () => i("dark")];
  }
  class ii extends ht {
    constructor(e) {
      (super(), ft(this, e, ni, ri, Z, {}));
    }
  }
  function ai(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          stroke: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", {
          d: !0,
          "stroke-width": !0,
          "stroke-linecap": !0,
        })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "d", "M3 12L21 12"),
          ke(r, "stroke-width", "4"),
          ke(r, "stroke-linecap", "round"),
          ke(t, "class", "ac-icon-font-size-minus svelte-1r3k75n"),
          ke(t, "width", "24"),
          ke(t, "height", "24"),
          ke(t, "viewBox", "0 0 24 24"),
          ke(t, "stroke", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function si(e) {
    return [];
  }
  class oi extends ht {
    constructor(e) {
      (super(), ft(this, e, si, ai, Z, {}));
    }
  }
  function ci(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", { d: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          r,
          "d",
          "M0.339844 23.04H7.8144V21.7018L4.28928 21.0164L6.1824 16.0224H12.4493L14.2771 21.2448L11.7312 21.7018V23.04H23.7754V21.7018L21.8822 21.3101L13.7222 0.518433L11.927 0.877474L10.4909 1.17123L2.33088 21.1469L0.339844 21.7018V23.04ZM9.4464 7.43811L11.8291 14.2925H6.8352L9.4464 7.43811Z",
        ),
          ke(t, "class", "ac-icon-font-size-letter svelte-19tjjry"),
          ke(t, "width", "24"),
          ke(t, "height", "24"),
          ke(t, "viewBox", "0 0 24 24"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function li(e) {
    return [];
  }
  class ui extends ht {
    constructor(e) {
      (super(), ft(this, e, li, ci, Z, {}));
    }
  }
  function di(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          stroke: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", {
          d: !0,
          "stroke-width": !0,
          "stroke-linecap": !0,
        })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "d", "M12 3V21M21 12L3 12"),
          ke(r, "stroke-width", "4"),
          ke(r, "stroke-linecap", "round"),
          ke(t, "class", "ac-icon-font-size-plus svelte-5l4de7"),
          ke(t, "width", "24"),
          ke(t, "height", "24"),
          ke(t, "viewBox", "0 0 24 24"),
          ke(t, "stroke", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function _i(e) {
    return [];
  }
  class fi extends ht {
    constructor(e) {
      (super(), ft(this, e, _i, di, Z, {}));
    }
  }
  function hi(e) {
    let t, r, n, i, a, s, o, c, l, u, d, _, f;
    return (
      (n = new oi({})),
      (s = new ui({})),
      (l = new fi({})),
      {
        c() {
          ((t = pe("div")),
            (r = pe("button")),
            ct(n.$$.fragment),
            (a = ve()),
            ct(s.$$.fragment),
            (o = ve()),
            (c = pe("button")),
            ct(l.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var i = Ce(t);
          r = Te(i, "BUTTON", {});
          var u = Ce(r);
          (lt(n.$$.fragment, u),
            u.forEach(fe),
            (a = Se(i)),
            lt(s.$$.fragment, i),
            (o = Se(i)),
            (c = Te(i, "BUTTON", {})));
          var d = Ce(c);
          (lt(l.$$.fragment, d), d.forEach(fe), i.forEach(fe), this.h());
        },
        h() {
          ((r.disabled = i = e[0] === e[1].fontSizeMin),
            (c.disabled = u = e[0] === e[1].fontSizeMax),
            ke(t, "class", "ac-fontsizemodifier svelte-8u94yi"));
        },
        m(i, u) {
          (_e(i, t, u),
            ue(t, r),
            ut(n, r, null),
            ue(t, a),
            ut(s, t, null),
            ue(t, o),
            ue(t, c),
            ut(l, c, null),
            (d = !0),
            _ ||
              ((f = [be(r, "click", e[2]), be(c, "click", e[3])]), (_ = !0)));
        },
        p(e, [t]) {
          ((!d || (3 & t && i !== (i = e[0] === e[1].fontSizeMin))) &&
            (r.disabled = i),
            (!d || (3 & t && u !== (u = e[0] === e[1].fontSizeMax))) &&
              (c.disabled = u));
        },
        i(e) {
          d ||
            (st(n.$$.fragment, e),
            st(s.$$.fragment, e),
            st(l.$$.fragment, e),
            (d = !0));
        },
        o(e) {
          (ot(n.$$.fragment, e),
            ot(s.$$.fragment, e),
            ot(l.$$.fragment, e),
            (d = !1));
        },
        d(e) {
          (e && fe(t), dt(n), dt(s), dt(l), (_ = !1), U(f));
        },
      }
    );
  }
  function pi(e, t, r) {
    let n, i;
    return (
      Q(e, Tt, (e) => r(0, (n = e))),
      Q(e, Et, (e) => r(1, (i = e))),
      [
        n,
        i,
        function () {
          Tt.update((e) => sr(e - 2));
        },
        function () {
          Tt.update((e) => sr(e + 2));
        },
      ]
    );
  }
  class mi extends ht {
    constructor(e) {
      (super(), ft(this, e, pi, hi, Z, {}));
    }
  }
  function gi(e) {
    let t, r, n;
    return (
      (r = new ii({})),
      {
        c() {
          ((t = pe("div")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var n = Ce(t);
          (lt(r.$$.fragment, n), n.forEach(fe), this.h());
        },
        h() {
          ke(t, "class", "ac-accessibilitytoolbox-block svelte-117y7of");
        },
        m(e, i) {
          (_e(e, t, i), ut(r, t, null), (n = !0));
        },
        i(e) {
          n || (st(r.$$.fragment, e), (n = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), (n = !1));
        },
        d(e) {
          (e && fe(t), dt(r));
        },
      }
    );
  }
  function vi(e) {
    let t, r, n, i, a, s, o;
    n = new mi({});
    let c = e[0].ambient.enabled && gi();
    return {
      c() {
        ((t = pe("div")),
          (r = pe("div")),
          ct(n.$$.fragment),
          (i = ve()),
          c && c.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var a = Ce(t);
        r = Te(a, "DIV", { class: !0 });
        var s = Ce(r);
        (lt(n.$$.fragment, s),
          s.forEach(fe),
          (i = Se(a)),
          c && c.l(a),
          a.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "class", "ac-accessibilitytoolbox-block svelte-117y7of"),
          ke(t, "class", "ac-accessibilitytoolbox svelte-117y7of"));
      },
      m(l, u) {
        (_e(l, t, u),
          ue(t, r),
          ut(n, r, null),
          ue(t, i),
          c && c.m(t, null),
          (a = !0),
          s || ((o = be(t, "click", ye(e[1]))), (s = !0)));
      },
      p(e, [r]) {
        e[0].ambient.enabled
          ? c
            ? 1 & r && st(c, 1)
            : ((c = gi()), c.c(), st(c, 1), c.m(t, null))
          : c &&
            (it(),
            ot(c, 1, 1, () => {
              c = null;
            }),
            at());
      },
      i(e) {
        a || (st(n.$$.fragment, e), st(c), (a = !0));
      },
      o(e) {
        (ot(n.$$.fragment, e), ot(c), (a = !1));
      },
      d(e) {
        (e && fe(t), dt(n), c && c.d(), (s = !1), o());
      },
    };
  }
  function $i(e, t, r) {
    let n;
    return (
      Q(e, Et, (e) => r(0, (n = e))),
      [
        n,
        function (t) {
          Fe.call(this, e, t);
        },
      ]
    );
  }
  class bi extends ht {
    constructor(e) {
      (super(), ft(this, e, $i, vi, Z, {}));
    }
  }
  function wi(e) {
    let t, r, n;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), (n = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Ce(t);
        ((r = De(i, "path", {
          d: !0,
          "stroke-width": !0,
          "stroke-linecap": !0,
          "stroke-linejoin": !0,
        })),
          Ce(r).forEach(fe),
          (n = De(i, "path", {
            d: !0,
            "stroke-width": !0,
            "stroke-linecap": !0,
            "stroke-linejoin": !0,
          })),
          Ce(n).forEach(fe),
          i.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          r,
          "d",
          "M2 12V8C2 6.4087 2.63214 4.88258 3.75736 3.75736C4.88258 2.63214 6.4087 2 8 2C9.5913 2 11.1174 2.63214 12.2426 3.75736C13.3679 4.88258 14 6.4087 14 8V12",
        ),
          ke(r, "stroke-width", "2"),
          ke(r, "stroke-linecap", "round"),
          ke(r, "stroke-linejoin", "round"),
          ke(
            n,
            "d",
            "M14 12.6673C14 13.0209 13.8595 13.3601 13.6095 13.6101C13.3594 13.8602 13.0203 14.0007 12.6667 14.0007H12C11.6464 14.0007 11.3072 13.8602 11.0572 13.6101C10.8071 13.3601 10.6667 13.0209 10.6667 12.6673V10.6673C10.6667 10.3137 10.8071 9.97456 11.0572 9.72451C11.3072 9.47446 11.6464 9.33398 12 9.33398H14V12.6673ZM2 12.6673C2 13.0209 2.14048 13.3601 2.39052 13.6101C2.64057 13.8602 2.97971 14.0007 3.33333 14.0007H4C4.35362 14.0007 4.69276 13.8602 4.94281 13.6101C5.19286 13.3601 5.33333 13.0209 5.33333 12.6673V10.6673C5.33333 10.3137 5.19286 9.97456 4.94281 9.72451C4.69276 9.47446 4.35362 9.33398 4 9.33398H2V12.6673Z",
          ),
          ke(n, "stroke-width", "2"),
          ke(n, "stroke-linecap", "round"),
          ke(n, "stroke-linejoin", "round"),
          ke(t, "class", "ac-icon-headphones svelte-1hvtw1w"),
          ke(t, "width", "16"),
          ke(t, "height", "16"),
          ke(t, "viewBox", "0 0 16 16"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ue(t, r), ue(t, n));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function yi(e) {
    return [];
  }
  class ki extends ht {
    constructor(e) {
      (super(), ft(this, e, yi, wi, Z, {}));
    }
  }
  function Ci(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o,
      c,
      l,
      u = Gt("cgs_article_reader_audio_listen") + "";
    return (
      (r = new ki({})),
      {
        c() {
          ((t = pe("button")),
            ct(r.$$.fragment),
            (n = ve()),
            (i = pe("span")),
            (a = ge(u)),
            this.h());
        },
        l(e) {
          t = Te(e, "BUTTON", { class: !0 });
          var s = Ce(t);
          (lt(r.$$.fragment, s),
            (n = Se(s)),
            (i = Te(s, "SPAN", { class: !0 })));
          var o = Ce(i);
          ((a = Le(o, u)), o.forEach(fe), s.forEach(fe), this.h());
        },
        h() {
          (ke(i, "class", "svelte-5lap2f"),
            ke(t, "class", "ac-audiobutton svelte-5lap2f"),
            (t.disabled = s =
              void 0 === e[0].audio.callback || !e[1]?.hasAudio));
        },
        m(s, u) {
          (_e(s, t, u),
            ut(r, t, null),
            ue(t, n),
            ue(t, i),
            ue(i, a),
            (o = !0),
            c || ((l = be(t, "click", e[2])), (c = !0)));
        },
        p(e, [r]) {
          (!o ||
            (3 & r &&
              s !== (s = void 0 === e[0].audio.callback || !e[1]?.hasAudio))) &&
            (t.disabled = s);
        },
        i(e) {
          o || (st(r.$$.fragment, e), (o = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), (o = !1));
        },
        d(e) {
          (e && fe(t), dt(r), (c = !1), l());
        },
      }
    );
  }
  function Ei(e, t, r) {
    let n, i, a, s;
    return (
      Q(e, At, (e) => r(3, (n = e))),
      Q(e, kt, (e) => r(4, (i = e))),
      Q(e, Et, (e) => r(0, (a = e))),
      Q(e, xt, (e) => r(1, (s = e))),
      [
        a,
        s,
        function () {
          a.audio.callback(n, i[n]);
        },
      ]
    );
  }
  class xi extends ht {
    constructor(e) {
      (super(), ft(this, e, Ei, Ci, Z, {}));
    }
  }
  function Mi(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "fill-rule", "evenodd"),
          ke(r, "clip-rule", "evenodd"),
          ke(
            r,
            "d",
            "M14.2801 2.84572C14.7195 2.38716 14.7041 1.65919 14.2455 1.21974C13.7869 0.780292 13.059 0.79578 12.6195 1.25433L7.80466 6.27853L2.76298 1.23685C2.31388 0.78775 1.58574 0.78775 1.13663 1.23685C0.68753 1.68596 0.68753 2.4141 1.13663 2.8632L6.21292 7.93948L1.11952 13.2543C0.680072 13.7129 0.695561 14.4409 1.15412 14.8803C1.61267 15.3198 2.34064 15.3043 2.78009 14.8457L7.83963 9.5662L13.1366 14.8632C13.5857 15.3123 14.3139 15.3123 14.763 14.8632C15.2121 14.4141 15.2121 13.6859 14.763 13.2368L9.43138 7.90525L14.2801 2.84572Z",
          ),
          ke(t, "class", "ac-icon-close svelte-17y06gk"),
          ke(t, "width", "16"),
          ke(t, "height", "16"),
          ke(t, "viewBox", "0 0 16 16"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Ti(e) {
    return [];
  }
  class Di extends ht {
    constructor(e) {
      (super(), ft(this, e, Ti, Mi, Z, {}));
    }
  }
  function Li(e) {
    let t, r, n, i, a, s, o;
    return {
      c() {
        ((t = me("svg")),
          (r = me("g")),
          (n = me("rect")),
          (i = me("rect")),
          (a = me("defs")),
          (s = me("clipPath")),
          (o = me("rect")),
          this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var c = Ce(t);
        r = De(c, "g", { "clip-path": !0 });
        var l = Ce(r);
        ((n = De(l, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          transform: !0,
        })),
          Ce(n).forEach(fe),
          (i = De(l, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
          })),
          Ce(i).forEach(fe),
          l.forEach(fe),
          (a = De(c, "defs", {})));
        var u = Ce(a);
        s = De(u, "clipPath", { id: !0 });
        var d = Ce(s);
        ((o = De(d, "rect", {
          width: !0,
          height: !0,
          fill: !0,
          transform: !0,
        })),
          Ce(o).forEach(fe),
          d.forEach(fe),
          u.forEach(fe),
          c.forEach(fe),
          this.h());
      },
      h() {
        (ke(n, "x", "11.5908"),
          ke(n, "y", "12.0195"),
          ke(n, "width", "3"),
          ke(n, "height", "12"),
          ke(n, "rx", "1.5"),
          ke(n, "transform", "rotate(-180 11.5908 12.0195)"),
          ke(i, "x", "4.59082"),
          ke(i, "y", "12.0195"),
          ke(i, "width", "3"),
          ke(i, "height", "12"),
          ke(i, "rx", "1.5"),
          ke(i, "transform", "rotate(-180 4.59082 12.0195)"),
          ke(r, "clip-path", "url(#clip0_41094_8432)"),
          ke(o, "width", "12"),
          ke(o, "height", "12"),
          ke(o, "fill", "white"),
          ke(o, "transform", "translate(0.55957)"),
          ke(s, "id", "clip0_41094_8432"),
          ke(t, "class", "ac-icon-pause svelte-1bx59ly"),
          ke(t, "width", "12"),
          ke(t, "height", "12"),
          ke(t, "viewBox", "0 0 12 12"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, c) {
        (_e(e, t, c),
          ue(t, r),
          ue(r, n),
          ue(r, i),
          ue(t, a),
          ue(a, s),
          ue(s, o));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Si(e) {
    return [];
  }
  class Ii extends ht {
    constructor(e) {
      (super(), ft(this, e, Si, Li, Z, {}));
    }
  }
  function ji(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", { d: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          r,
          "d",
          "M10.1043 5.23216L2.92828 0.456159C2.31628 0.0481585 1.48828 0.492159 1.48828 1.22416V10.7642C1.48828 11.5082 2.31628 11.9402 2.92828 11.5322L10.1043 6.75616C10.6443 6.40816 10.6443 5.59216 10.1043 5.23216Z",
        ),
          ke(t, "class", "ac-icon-play svelte-1qa4h6g"),
          ke(t, "width", "12"),
          ke(t, "height", "12"),
          ke(t, "viewBox", "0 0 12 12"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Ai(e) {
    return [];
  }
  class zi extends ht {
    constructor(e) {
      (super(), ft(this, e, Ai, ji, Z, {}));
    }
  }
  function Yi(e) {
    let t = "";
    (e.items
      ? e.items.forEach((e) => (t += Yi(e)))
      : e.sections
        ? e.sections.forEach((e) => (t += Yi(e)))
        : e.content &&
          (Array.isArray(e.content)
            ? (t += e.content.join(""))
            : (t += e.content)),
      (t = t.replace(/<\/?[^>]+(>|$)/g, "")));
    const r = document.createElement("textarea");
    return (
      (r.innerHTML = t),
      (t = r.value),
      r.remove(),
      "dropcap" !== e.class && t && (t += ". "),
      t
    );
  }
  function Oi() {
    const e = K(zt);
    (e.status === Nn.Playing
      ? (speechSynthesis.pause(), (e.status = Nn.Paused))
      : e.status === Nn.Paused &&
        (speechSynthesis.resume(), (e.status = Nn.Playing)),
      zt.set(e));
  }
  function Hi() {
    const e = K(Et),
      t = K(xt),
      r = K(zt);
    if (!r.isSupported || r.status !== Nn.Inactive) return;
    speechSynthesis.cancel();
    let n = "en-US";
    switch (e.language) {
      case "ca":
        n = "ca-ES";
        break;
      case "de":
        n = "de-DE";
        break;
      case "en":
        n = "en-US";
        break;
      case "es":
        n = "es-ES";
        break;
      case "fr":
        n = "fr-FR";
        break;
      case "it":
        n = "it-IT";
        break;
      case "nl":
        n = "nl-NL";
    }
    const i = speechSynthesis.getVoices(),
      a =
        i.find((e) => e.lang === n && e.default) ||
        i.find((e) => e.lang === n) ||
        i[0],
      s =
        Yi({ content: t.title }) +
        Yi({ content: t.subtitle }) +
        Yi({ content: t.authors }) +
        Yi(t.content);
    ((r.title = t.title),
      (r.utterance = new SpeechSynthesisUtterance(s)),
      (r.utterance.lang = n),
      (r.utterance.voice = a),
      (r.utterance.onend = () => {
        speechSynthesis.pending || speechSynthesis.speaking || Vi();
      }),
      speechSynthesis.speak(r.utterance),
      (r.status = Nn.Playing),
      zt.set(r));
  }
  function Vi() {
    const e = K(Et),
      t = K(zt);
    (speechSynthesis.cancel(),
      (t.status = Nn.Inactive),
      e &&
        "function" == typeof e.textToSpeech.portal &&
        e.textToSpeech.portal(),
      zt.set(t));
  }
  function Pi(e) {
    let t, r, n, i, a, s, o;
    const c = [Ni, Bi],
      l = [];
    function u(e, t) {
      return e[1].status === Nn.Inactive ? 0 : 1;
    }
    return (
      (r = u(e)),
      (n = l[r] = c[r](e)),
      {
        c() {
          ((t = pe("button")), n.c(), this.h());
        },
        l(e) {
          t = Te(e, "BUTTON", { class: !0 });
          var r = Ce(t);
          (n.l(r), r.forEach(fe), this.h());
        },
        h() {
          (ke(t, "class", "ac-texttospeech svelte-1nt6jnq"),
            (t.disabled = i =
              (e[0] && e[1].status === Nn.Inactive) || !e[1].isSupported),
            Ye(t, "ac-texttospeech-playing", e[1].status !== Nn.Inactive));
        },
        m(e, n) {
          (_e(e, t, n),
            l[r].m(t, null),
            (a = !0),
            s || ((o = be(t, "click", Hi)), (s = !0)));
        },
        p(e, s) {
          let o = r;
          ((r = u(e)),
            r === o
              ? l[r].p(e, s)
              : (it(),
                ot(l[o], 1, 1, () => {
                  l[o] = null;
                }),
                at(),
                (n = l[r]),
                n ? n.p(e, s) : ((n = l[r] = c[r](e)), n.c()),
                st(n, 1),
                n.m(t, null)),
            (!a ||
              (3 & s &&
                i !==
                  (i =
                    (e[0] && e[1].status === Nn.Inactive) ||
                    !e[1].isSupported))) &&
              (t.disabled = i),
            (!a || 2 & s) &&
              Ye(t, "ac-texttospeech-playing", e[1].status !== Nn.Inactive));
        },
        i(e) {
          a || (st(n), (a = !0));
        },
        o(e) {
          (ot(n), (a = !1));
        },
        d(e) {
          (e && fe(t), l[r].d(), (s = !1), o());
        },
      }
    );
  }
  function Bi(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o,
      c,
      l,
      u,
      d,
      _,
      f,
      h = e[1].title + "";
    const p = [Fi, qi],
      m = [];
    function g(e, t) {
      return e[1].status === Nn.Playing
        ? 0
        : e[1].status === Nn.Paused
          ? 1
          : -1;
    }
    return (
      ~(n = g(e)) && (i = m[n] = p[n](e)),
      (u = new Di({})),
      {
        c() {
          ((t = pe("div")),
            (r = pe("div")),
            i && i.c(),
            (a = ve()),
            (s = pe("span")),
            (o = ge(h)),
            (c = ve()),
            (l = pe("div")),
            ct(u.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var n = Ce(t);
          r = Te(n, "DIV", { class: !0 });
          var d = Ce(r);
          (i && i.l(d),
            d.forEach(fe),
            (a = Se(n)),
            (s = Te(n, "SPAN", { class: !0 })));
          var _ = Ce(s);
          ((o = Le(_, h)),
            _.forEach(fe),
            (c = Se(n)),
            (l = Te(n, "DIV", { class: !0 })));
          var f = Ce(l);
          (lt(u.$$.fragment, f), f.forEach(fe), n.forEach(fe), this.h());
        },
        h() {
          (ke(r, "class", "svelte-1nt6jnq"),
            ke(s, "class", "svelte-1nt6jnq"),
            ke(l, "class", "svelte-1nt6jnq"),
            ke(t, "class", "ac-texttospeech-active svelte-1nt6jnq"));
        },
        m(e, i) {
          (_e(e, t, i),
            ue(t, r),
            ~n && m[n].m(r, null),
            ue(t, a),
            ue(t, s),
            ue(s, o),
            ue(t, c),
            ue(t, l),
            ut(u, l, null),
            (d = !0),
            _ ||
              ((f = [be(r, "click", ye(Oi)), be(l, "click", ye(Vi))]),
              (_ = !0)));
        },
        p(e, t) {
          let a = n;
          ((n = g(e)),
            n !== a &&
              (i &&
                (it(),
                ot(m[a], 1, 1, () => {
                  m[a] = null;
                }),
                at()),
              ~n
                ? ((i = m[n]),
                  i || ((i = m[n] = p[n](e)), i.c()),
                  st(i, 1),
                  i.m(r, null))
                : (i = null)),
            (!d || 2 & t) && h !== (h = e[1].title + "") && Ae(o, h));
        },
        i(e) {
          d || (st(i), st(u.$$.fragment, e), (d = !0));
        },
        o(e) {
          (ot(i), ot(u.$$.fragment, e), (d = !1));
        },
        d(e) {
          (e && fe(t), ~n && m[n].d(), dt(u), (_ = !1), U(f));
        },
      }
    );
  }
  function Ni(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o = Gt("cgs_article_reader_audio_listen") + "";
    return (
      (r = new ki({})),
      {
        c() {
          ((t = pe("div")),
            ct(r.$$.fragment),
            (n = ve()),
            (i = pe("span")),
            (a = ge(o)),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var s = Ce(t);
          (lt(r.$$.fragment, s),
            (n = Se(s)),
            (i = Te(s, "SPAN", { class: !0 })));
          var c = Ce(i);
          ((a = Le(c, o)), c.forEach(fe), s.forEach(fe), this.h());
        },
        h() {
          (ke(i, "class", "svelte-1nt6jnq"),
            ke(t, "class", "ac-texttospeech-inactive svelte-1nt6jnq"));
        },
        m(e, o) {
          (_e(e, t, o), ut(r, t, null), ue(t, n), ue(t, i), ue(i, a), (s = !0));
        },
        p: q,
        i(e) {
          s || (st(r.$$.fragment, e), (s = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), (s = !1));
        },
        d(e) {
          (e && fe(t), dt(r));
        },
      }
    );
  }
  function qi(e) {
    let t, r;
    return (
      (t = new zi({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Fi(e) {
    let t, r;
    return (
      (t = new Ii({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Ri(e) {
    let t,
      r,
      n = e[1].isSupported && Pi(e);
    return {
      c() {
        (n && n.c(), (t = $e()));
      },
      l(e) {
        (n && n.l(e), (t = $e()));
      },
      m(e, i) {
        (n && n.m(e, i), _e(e, t, i), (r = !0));
      },
      p(e, [r]) {
        e[1].isSupported
          ? n
            ? (n.p(e, r), 2 & r && st(n, 1))
            : ((n = Pi(e)), n.c(), st(n, 1), n.m(t.parentNode, t))
          : n &&
            (it(),
            ot(n, 1, 1, () => {
              n = null;
            }),
            at());
      },
      i(e) {
        r || (st(n), (r = !0));
      },
      o(e) {
        (ot(n), (r = !1));
      },
      d(e) {
        (n && n.d(e), e && fe(t));
      },
    };
  }
  function Ui(e, t, r) {
    let n;
    Q(e, zt, (e) => r(1, (n = e)));
    let { disabled: i = !1 } = t;
    return (
      (e.$$set = (e) => {
        "disabled" in e && r(0, (i = e.disabled));
      }),
      [i, n]
    );
  }
  !(function (e) {
    ((e.Inactive = "inactive"), (e.Paused = "paused"), (e.Playing = "playing"));
  })(Nn || (Nn = {}));
  class Wi extends ht {
    constructor(e) {
      (super(), ft(this, e, Ui, Ri, Z, { disabled: 0 }));
    }
  }
  function Zi(e) {
    let t, r;
    return (
      (t = new Gn({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Gi(e) {
    let t,
      r,
      n,
      i = e[0].publicationReleaseDate + "";
    function a(e, t) {
      return e[0].publicationLogo ? Ji : Xi;
    }
    let s = a(e),
      o = s(e);
    return {
      c() {
        (o.c(), (t = ve()), (r = pe("div")), (n = ge(i)), this.h());
      },
      l(e) {
        (o.l(e), (t = Se(e)), (r = Te(e, "DIV", { class: !0 })));
        var a = Ce(r);
        ((n = Le(a, i)), a.forEach(fe), this.h());
      },
      h() {
        ke(r, "class", "ac-topbar-date hidden md:block svelte-ntnj69");
      },
      m(e, i) {
        (o.m(e, i), _e(e, t, i), _e(e, r, i), ue(r, n));
      },
      p(e, r) {
        (s === (s = a(e)) && o
          ? o.p(e, r)
          : (o.d(1), (o = s(e)), o && (o.c(), o.m(t.parentNode, t))),
          1 & r && i !== (i = e[0].publicationReleaseDate + "") && Ae(n, i));
      },
      d(e) {
        (o.d(e), e && fe(t), e && fe(r));
      },
    };
  }
  function Xi(e) {
    let t,
      r,
      n = e[0].publicationTitle + "";
    return {
      c() {
        ((t = pe("span")), (r = ge(n)), this.h());
      },
      l(e) {
        t = Te(e, "SPAN", { class: !0 });
        var i = Ce(t);
        ((r = Le(i, n)), i.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "svelte-ntnj69");
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p(e, t) {
        1 & t && n !== (n = e[0].publicationTitle + "") && Ae(r, n);
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function Ji(e) {
    let t, r, n;
    return {
      c() {
        ((t = pe("div")), (r = pe("img")), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var n = Ce(t);
        ((r = Te(n, "IMG", { src: !0, alt: !0, class: !0 })),
          n.forEach(fe),
          this.h());
      },
      h() {
        (X(r.src, (n = e[0].publicationLogo)) || ke(r, "src", n),
          ke(r, "alt", "logo"),
          ke(r, "class", "svelte-ntnj69"),
          ke(t, "class", "ac-topbar-logo svelte-ntnj69"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p(e, t) {
        1 & t && !X(r.src, (n = e[0].publicationLogo)) && ke(r, "src", n);
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function Ki(e) {
    let t, r;
    return (
      (t = new Wi({ props: { disabled: e[1] } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (2 & r && (n.disabled = e[1]), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Qi(e) {
    let t, r;
    return (
      (t = new xi({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p: q,
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function ea(e) {
    let t, r;
    return (
      (t = new Un({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function ta(e) {
    let t, r;
    return (
      (t = new bi({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function ra(e) {
    let t, r;
    return (
      (t = new Tr({ props: { disabled: e[1] } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (2 & r && (n.disabled = e[1]), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function na(e) {
    let t,
      r,
      n,
      i = e[3].print.enabled && ia(e),
      a =
        qn.isEnabled &&
        (function (e) {
          let t, r;
          return (
            (t = new yr({
              props: {
                class: "ac-topbarbutton-fullscreen",
                onClick: e[8],
                $$slots: { default: [sa] },
                $$scope: { ctx: e },
              },
            })),
            {
              c() {
                ct(t.$$.fragment);
              },
              l(e) {
                lt(t.$$.fragment, e);
              },
              m(e, n) {
                (ut(t, e, n), (r = !0));
              },
              p(e, r) {
                const n = {};
                (8192 & r && (n.$$scope = { dirty: r, ctx: e }), t.$set(n));
              },
              i(e) {
                r || (st(t.$$.fragment, e), (r = !0));
              },
              o(e) {
                (ot(t.$$.fragment, e), (r = !1));
              },
              d(e) {
                dt(t, e);
              },
            }
          );
        })(e);
    return {
      c() {
        ((t = pe("div")), i && i.c(), (r = ve()), a && a.c(), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var n = Ce(t);
        (i && i.l(n), (r = Se(n)), a && a.l(n), n.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-topbar-group svelte-ntnj69");
      },
      m(e, s) {
        (_e(e, t, s), i && i.m(t, null), ue(t, r), a && a.m(t, null), (n = !0));
      },
      p(e, n) {
        (e[3].print.enabled
          ? i
            ? (i.p(e, n), 8 & n && st(i, 1))
            : ((i = ia(e)), i.c(), st(i, 1), i.m(t, r))
          : i &&
            (it(),
            ot(i, 1, 1, () => {
              i = null;
            }),
            at()),
          qn.isEnabled && a.p(e, n));
      },
      i(e) {
        n || (st(i), st(a), (n = !0));
      },
      o(e) {
        (ot(i), ot(a), (n = !1));
      },
      d(e) {
        (e && fe(t), i && i.d(), a && a.d());
      },
    };
  }
  function ia(e) {
    let t, r;
    return (
      (t = new yr({
        props: {
          class: "ac-topbarbutton-print",
          disabled: e[1],
          onClick: e[9],
          $$slots: { default: [aa] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (2 & r && (n.disabled = e[1]),
            8192 & r && (n.$$scope = { dirty: r, ctx: e }),
            t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function aa(e) {
    let t, r;
    return (
      (t = new Pt({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function sa(e) {
    let t, r;
    return (
      (t = new Kn({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function oa(e) {
    let t, r, n;
    return (
      (r = new yr({
        props: {
          class: "ac-topbarbutton-share",
          disabled: e[1],
          onClick: e[10],
          $$slots: { default: [ca] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ((t = pe("div")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var n = Ce(t);
          (lt(r.$$.fragment, n), n.forEach(fe), this.h());
        },
        h() {
          ke(t, "class", "ac-topbar-group svelte-ntnj69");
        },
        m(e, i) {
          (_e(e, t, i), ut(r, t, null), (n = !0));
        },
        p(e, t) {
          const n = {};
          (2 & t && (n.disabled = e[1]),
            8192 & t && (n.$$scope = { dirty: t, ctx: e }),
            r.$set(n));
        },
        i(e) {
          n || (st(r.$$.fragment, e), (n = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), (n = !1));
        },
        d(e) {
          (e && fe(t), dt(r));
        },
      }
    );
  }
  function ca(e) {
    let t, r;
    return (
      (t = new qt({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function la(e) {
    let t, r;
    return (
      (t = new yr({
        props: {
          class:
            "ac-topbarbutton-dropdown" +
            (e[2] ? " ac-topbarbutton-options-rotate" : ""),
          isActive: e[2],
          disabled: e[1],
          onClick: e[7],
          $$slots: { default: [ua] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (4 & r &&
            (n.class =
              "ac-topbarbutton-dropdown" +
              (e[2] ? " ac-topbarbutton-options-rotate" : "")),
            4 & r && (n.isActive = e[2]),
            2 & r && (n.disabled = e[1]),
            8192 & r && (n.$$scope = { dirty: r, ctx: e }),
            t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function ua(e) {
    let t, r;
    return (
      (t = new ti({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function da(e) {
    let t, r, n, i, a, s, o, c, l, u, d, _, f, h, p, m, g, v, $, b;
    n = new yr({
      props: {
        testid: "article-close-button",
        onClick: e[6],
        $$slots: { default: [Zi] },
        $$scope: { ctx: e },
      },
    });
    let w = e[0] && Gi(e);
    const y = [Qi, Ki],
      k = [];
    function C(e, t) {
      return e[3].audio.enabled ? 0 : e[3].textToSpeech.enabled ? 1 : -1;
    }
    (~(o = C(e)) && (c = k[o] = y[o](e)),
      (_ = new yr({
        props: {
          class: "ac-topbarbutton-accessibilitytoolbox",
          isActive: e[4],
          disabled: e[1],
          onClick: e[5],
          $$slots: { default: [ea] },
          $$scope: { ctx: e },
        },
      })));
    let E = e[4] && ta(),
      x = e[3].bookmark.enabled && ra(e),
      M = (e[3].print.enabled || qn.isEnabled) && na(e),
      T = e[3].share.enabled && oa(e),
      D =
        (e[3].bookmark.enabled || e[3].print.enabled || e[3].share.enabled) &&
        la(e);
    return {
      c() {
        ((t = pe("div")),
          (r = pe("div")),
          ct(n.$$.fragment),
          (i = ve()),
          w && w.c(),
          (a = ve()),
          (s = pe("div")),
          c && c.c(),
          (l = ve()),
          (u = pe("div")),
          (d = pe("div")),
          ct(_.$$.fragment),
          (f = ve()),
          E && E.c(),
          (h = ve()),
          x && x.c(),
          (p = ve()),
          M && M.c(),
          (m = ve()),
          T && T.c(),
          (g = ve()),
          D && D.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var o = Ce(t);
        r = Te(o, "DIV", { class: !0 });
        var v = Ce(r);
        (lt(n.$$.fragment, v),
          (i = Se(v)),
          w && w.l(v),
          v.forEach(fe),
          (a = Se(o)),
          (s = Te(o, "DIV", { class: !0 })));
        var $ = Ce(s);
        (c && c.l($), (l = Se($)), (u = Te($, "DIV", { class: !0 })));
        var b = Ce(u);
        d = Te(b, "DIV", { class: !0 });
        var y = Ce(d);
        (lt(_.$$.fragment, y),
          (f = Se(y)),
          E && E.l(y),
          y.forEach(fe),
          (h = Se(b)),
          x && x.l(b),
          b.forEach(fe),
          (p = Se($)),
          M && M.l($),
          (m = Se($)),
          T && T.l($),
          (g = Se($)),
          D && D.l($),
          $.forEach(fe),
          o.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "class", "ac-topbar-left svelte-ntnj69"),
          ke(d, "class", "ac-topbar-accessibilitytoolbox svelte-ntnj69"),
          ke(u, "class", "ac-topbar-group svelte-ntnj69"),
          ke(s, "class", "ac-topbar-right svelte-ntnj69"),
          ke(t, "class", "ac-topbar svelte-ntnj69"));
      },
      m(c, y) {
        (_e(c, t, y),
          ue(t, r),
          ut(n, r, null),
          ue(r, i),
          w && w.m(r, null),
          ue(t, a),
          ue(t, s),
          ~o && k[o].m(s, null),
          ue(s, l),
          ue(s, u),
          ue(u, d),
          ut(_, d, null),
          ue(d, f),
          E && E.m(d, null),
          ue(u, h),
          x && x.m(u, null),
          ue(s, p),
          M && M.m(s, null),
          ue(s, m),
          T && T.m(s, null),
          ue(s, g),
          D && D.m(s, null),
          (v = !0),
          $ || ((b = be(d, "click", ye(we(e[11])))), ($ = !0)));
      },
      p(e, [t]) {
        const i = {};
        (8192 & t && (i.$$scope = { dirty: t, ctx: e }),
          n.$set(i),
          e[0]
            ? w
              ? w.p(e, t)
              : ((w = Gi(e)), w.c(), w.m(r, null))
            : w && (w.d(1), (w = null)));
        let a = o;
        ((o = C(e)),
          o === a
            ? ~o && k[o].p(e, t)
            : (c &&
                (it(),
                ot(k[a], 1, 1, () => {
                  k[a] = null;
                }),
                at()),
              ~o
                ? ((c = k[o]),
                  c ? c.p(e, t) : ((c = k[o] = y[o](e)), c.c()),
                  st(c, 1),
                  c.m(s, l))
                : (c = null)));
        const f = {};
        (16 & t && (f.isActive = e[4]),
          2 & t && (f.disabled = e[1]),
          8192 & t && (f.$$scope = { dirty: t, ctx: e }),
          _.$set(f),
          e[4]
            ? E
              ? 16 & t && st(E, 1)
              : ((E = ta()), E.c(), st(E, 1), E.m(d, null))
            : E &&
              (it(),
              ot(E, 1, 1, () => {
                E = null;
              }),
              at()),
          e[3].bookmark.enabled
            ? x
              ? (x.p(e, t), 8 & t && st(x, 1))
              : ((x = ra(e)), x.c(), st(x, 1), x.m(u, null))
            : x &&
              (it(),
              ot(x, 1, 1, () => {
                x = null;
              }),
              at()),
          e[3].print.enabled || qn.isEnabled
            ? M
              ? (M.p(e, t), 8 & t && st(M, 1))
              : ((M = na(e)), M.c(), st(M, 1), M.m(s, m))
            : M &&
              (it(),
              ot(M, 1, 1, () => {
                M = null;
              }),
              at()),
          e[3].share.enabled
            ? T
              ? (T.p(e, t), 8 & t && st(T, 1))
              : ((T = oa(e)), T.c(), st(T, 1), T.m(s, g))
            : T &&
              (it(),
              ot(T, 1, 1, () => {
                T = null;
              }),
              at()),
          e[3].bookmark.enabled || e[3].print.enabled || e[3].share.enabled
            ? D
              ? (D.p(e, t), 8 & t && st(D, 1))
              : ((D = la(e)), D.c(), st(D, 1), D.m(s, null))
            : D &&
              (it(),
              ot(D, 1, 1, () => {
                D = null;
              }),
              at()));
      },
      i(e) {
        v ||
          (st(n.$$.fragment, e),
          st(c),
          st(_.$$.fragment, e),
          st(E),
          st(x),
          st(M),
          st(T),
          st(D),
          (v = !0));
      },
      o(e) {
        (ot(n.$$.fragment, e),
          ot(c),
          ot(_.$$.fragment, e),
          ot(E),
          ot(x),
          ot(M),
          ot(T),
          ot(D),
          (v = !1));
      },
      d(e) {
        (e && fe(t),
          dt(n),
          w && w.d(),
          ~o && k[o].d(),
          dt(_),
          E && E.d(),
          x && x.d(),
          M && M.d(),
          T && T.d(),
          D && D.d(),
          ($ = !1),
          b());
      },
    };
  }
  function _a(e, t, r) {
    let n, i, a, s, o;
    (Q(e, xt, (e) => r(0, (n = e))),
      Q(e, It, (e) => r(2, (i = e))),
      Q(e, zt, (e) => r(12, (a = e))),
      Q(e, Et, (e) => r(3, (s = e))),
      Q(e, Dt, (e) => r(4, (o = e))));
    let c = !1;
    return (
      (e.$$.update = () => {
        1 & e.$$.dirty &&
          ("advertisement" === (null == n ? void 0 : n.template)
            ? r(1, (c = !0))
            : r(1, (c = !1)));
      }),
      [
        n,
        c,
        i,
        s,
        o,
        function () {
          ae(Dt, (o = !o), o);
        },
        function () {
          (s.closeButton(),
            a.status !== Nn.Inactive &&
            "function" == typeof s.textToSpeech.portal
              ? s.textToSpeech.portal(a)
              : a.status !== Nn.Inactive && Vi());
        },
        function () {
          ae(It, (i = !i), i);
        },
        function () {
          qn.toggle();
        },
        function () {
          dr();
        },
        function () {
          jt.set(!0);
        },
        function (t) {
          Fe.call(this, e, t);
        },
      ]
    );
  }
  class fa extends ht {
    constructor(e) {
      (super(), ft(this, e, _a, da, Z, {}));
    }
  }
  function ha(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", { d: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          r,
          "d",
          "M5.94678 13.1466C5.53356 13.5561 5.51771 14.2366 5.91139 14.6665C6.30508 15.0964 6.9592 15.1129 7.37243 14.7033C7.37243 14.7033 13.7492 8.28527 13.7666 8.26663C14.1741 7.82313 14.1588 7.11992 13.7325 6.69597L7.37249 0.297939C6.95992 -0.112331 6.30577 -0.0969855 5.91139 0.332213C5.51702 0.761411 5.53177 1.44194 5.94434 1.85221L11.1521 7.18162C11.3247 7.35828 11.3247 7.64045 11.1521 7.81715L5.94678 13.1466Z",
        ),
          ke(t, "class", "ac-icon-arrow-right svelte-13ze9u2"),
          ke(t, "width", "15"),
          ke(t, "height", "15"),
          ke(t, "viewBox", "0 0 15 15"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function pa(e) {
    return [];
  }
  class ma extends ht {
    constructor(e) {
      (super(), ft(this, e, pa, ha, Z, {}));
    }
  }
  function ga(e) {
    let t, r, n, i;
    return {
      c() {
        ((t = me("svg")),
          (r = me("path")),
          (n = me("path")),
          (i = me("path")),
          this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var a = Ce(t);
        ((r = De(a, "path", {
          d: !0,
          stroke: !0,
          "stroke-width": !0,
          "stroke-linecap": !0,
          "stroke-linejoin": !0,
        })),
          Ce(r).forEach(fe),
          (n = De(a, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-linecap": !0,
            "stroke-linejoin": !0,
          })),
          Ce(n).forEach(fe),
          (i = De(a, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-linecap": !0,
            "stroke-linejoin": !0,
          })),
          Ce(i).forEach(fe),
          a.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          r,
          "d",
          "M9 14.25C11.8995 14.25 14.25 11.8995 14.25 9C14.25 6.10051 11.8995 3.75 9 3.75C6.10051 3.75 3.75 6.10051 3.75 9C3.75 11.8995 6.10051 14.25 9 14.25Z",
        ),
          ke(r, "stroke", "currentColor"),
          ke(r, "stroke-width", "1.5"),
          ke(r, "stroke-linecap", "round"),
          ke(r, "stroke-linejoin", "round"),
          ke(n, "d", "M9 6.75V9L10.125 10.125"),
          ke(n, "stroke", "currentColor"),
          ke(n, "stroke-width", "1.5"),
          ke(n, "stroke-linecap", "round"),
          ke(n, "stroke-linejoin", "round"),
          ke(
            i,
            "d",
            "M12.3824 13.0125L12.1199 15.885C12.0861 16.259 11.9132 16.6067 11.6355 16.8594C11.3578 17.1122 10.9954 17.2515 10.6199 17.25H7.37236C6.99686 17.2515 6.63444 17.1122 6.35672 16.8594C6.07899 16.6067 5.90616 16.259 5.87236 15.885L5.60986 13.0125M5.61736 4.98751L5.87986 2.11501C5.91354 1.74232 6.08531 1.39568 6.36145 1.14313C6.63759 0.890578 6.99815 0.750365 7.37236 0.750012H10.6349C11.0104 0.748489 11.3728 0.887861 11.6505 1.14059C11.9282 1.39332 12.1011 1.74103 12.1349 2.11501L12.3974 4.98751",
          ),
          ke(i, "stroke", "currentColor"),
          ke(i, "stroke-width", "1.5"),
          ke(i, "stroke-linecap", "round"),
          ke(i, "stroke-linejoin", "round"),
          ke(t, "class", "ac-icon-time svelte-1r7dseu"),
          ke(t, "width", "18"),
          ke(t, "height", "18"),
          ke(t, "viewBox", "0 0 18 18"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, a) {
        (_e(e, t, a), ue(t, r), ue(t, n), ue(t, i));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function va(e) {
    return [];
  }
  class $a extends ht {
    constructor(e) {
      (super(), ft(this, e, va, ga, Z, {}));
    }
  }
  function ba(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o,
      c,
      l,
      u = "left" === e[0] && wa(),
      d = "right" === e[0] && ya(),
      _ = e[1] && ka(e);
    return {
      c() {
        ((t = pe("button")),
          (r = pe("div")),
          u && u.c(),
          (n = ve()),
          d && d.c(),
          (i = ve()),
          (a = pe("div")),
          _ && _.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "BUTTON", { class: !0, "data-testid": !0 });
        var s = Ce(t);
        r = Te(s, "DIV", { class: !0 });
        var o = Ce(r);
        (u && u.l(o),
          (n = Se(o)),
          d && d.l(o),
          o.forEach(fe),
          (i = Se(s)),
          (a = Te(s, "DIV", { class: !0 })));
        var c = Ce(a);
        (_ && _.l(c), c.forEach(fe), s.forEach(fe), this.h());
      },
      h() {
        (ke(r, "class", "ac-articlebutton-icon svelte-u6003z"),
          ke(a, "class", "ac-articlebutton-extend svelte-u6003z"),
          ke(t, "class", "ac-articlebutton svelte-u6003z"),
          ke(
            t,
            "data-testid",
            (s = ("left" === e[0] ? "previous" : "next") + "-article-button"),
          ),
          Ye(t, "ac-articlebutton-reverse", "right" === e[0]));
      },
      m(s, f) {
        (_e(s, t, f),
          ue(t, r),
          u && u.m(r, null),
          ue(r, n),
          d && d.m(r, null),
          ue(t, i),
          ue(t, a),
          _ && _.m(a, null),
          (o = !0),
          c ||
            ((l = be(
              t,
              "click",
              we(function () {
                W("left" === e[0] ? e[5] : e[4]) &&
                  ("left" === e[0] ? e[5] : e[4]).apply(this, arguments);
              }),
            )),
            (c = !0)));
      },
      p(i, c) {
        ("left" === (e = i)[0]
          ? u
            ? 1 & c && st(u, 1)
            : ((u = wa()), u.c(), st(u, 1), u.m(r, n))
          : u &&
            (it(),
            ot(u, 1, 1, () => {
              u = null;
            }),
            at()),
          "right" === e[0]
            ? d
              ? 1 & c && st(d, 1)
              : ((d = ya()), d.c(), st(d, 1), d.m(r, null))
            : d &&
              (it(),
              ot(d, 1, 1, () => {
                d = null;
              }),
              at()),
          e[1]
            ? _
              ? (_.p(e, c), 2 & c && st(_, 1))
              : ((_ = ka(e)), _.c(), st(_, 1), _.m(a, null))
            : _ &&
              (it(),
              ot(_, 1, 1, () => {
                _ = null;
              }),
              at()),
          (!o ||
            (1 & c &&
              s !==
                (s =
                  ("left" === e[0] ? "previous" : "next") +
                  "-article-button"))) &&
            ke(t, "data-testid", s),
          (!o || 1 & c) && Ye(t, "ac-articlebutton-reverse", "right" === e[0]));
      },
      i(e) {
        o || (st(u), st(d), st(_), (o = !0));
      },
      o(e) {
        (ot(u), ot(d), ot(_), (o = !1));
      },
      d(e) {
        (e && fe(t), u && u.d(), d && d.d(), _ && _.d(), (c = !1), l());
      },
    };
  }
  function wa(e) {
    let t, r;
    return (
      (t = new Gn({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function ya(e) {
    let t, r;
    return (
      (t = new ma({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function ka(e) {
    let t, r, n, i, a, s, o;
    function c(e, t) {
      return e[3].isSearch ? Ea : Ca;
    }
    let l = c(e),
      u = l(e),
      d = e[1].title && xa(e),
      _ = e[1].readingTime && Ma(e),
      f = e[1].primeImage?.url && Ta(e);
    return {
      c() {
        ((t = pe("div")),
          (r = pe("p")),
          u.c(),
          (n = ve()),
          d && d.c(),
          (i = ve()),
          _ && _.c(),
          (a = ve()),
          f && f.c(),
          (s = $e()),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var o = Ce(t);
        r = Te(o, "P", { class: !0 });
        var c = Ce(r);
        (u.l(c),
          c.forEach(fe),
          (n = Se(o)),
          d && d.l(o),
          (i = Se(o)),
          _ && _.l(o),
          o.forEach(fe),
          (a = Se(e)),
          f && f.l(e),
          (s = $e()),
          this.h());
      },
      h() {
        (ke(r, "class", "svelte-u6003z"), ke(t, "class", "svelte-u6003z"));
      },
      m(e, c) {
        (_e(e, t, c),
          ue(t, r),
          u.m(r, null),
          ue(t, n),
          d && d.m(t, null),
          ue(t, i),
          _ && _.m(t, null),
          _e(e, a, c),
          f && f.m(e, c),
          _e(e, s, c),
          (o = !0));
      },
      p(e, n) {
        (l === (l = c(e)) && u
          ? u.p(e, n)
          : (u.d(1), (u = l(e)), u && (u.c(), u.m(r, null))),
          e[1].title
            ? d
              ? d.p(e, n)
              : ((d = xa(e)), d.c(), d.m(t, i))
            : d && (d.d(1), (d = null)),
          e[1].readingTime
            ? _
              ? (_.p(e, n), 2 & n && st(_, 1))
              : ((_ = Ma(e)), _.c(), st(_, 1), _.m(t, null))
            : _ &&
              (it(),
              ot(_, 1, 1, () => {
                _ = null;
              }),
              at()),
          e[1].primeImage?.url
            ? f
              ? f.p(e, n)
              : ((f = Ta(e)), f.c(), f.m(s.parentNode, s))
            : f && (f.d(1), (f = null)));
      },
      i(e) {
        o || (st(_), (o = !0));
      },
      o(e) {
        (ot(_), (o = !1));
      },
      d(e) {
        (e && fe(t),
          u.d(),
          d && d.d(),
          _ && _.d(),
          e && fe(a),
          f && f.d(e),
          e && fe(s));
      },
    };
  }
  function Ca(e) {
    let t,
      r =
        Gt(
          "left" === e[0]
            ? "cgs_article_reader_previous"
            : "cgs_article_reader_next",
        ) + "";
    return {
      c() {
        t = ge(r);
      },
      l(e) {
        t = Le(e, r);
      },
      m(e, r) {
        _e(e, t, r);
      },
      p(e, n) {
        1 & n &&
          r !==
            (r =
              Gt(
                "left" === e[0]
                  ? "cgs_article_reader_previous"
                  : "cgs_article_reader_next",
              ) + "") &&
          Ae(t, r);
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function Ea(e) {
    let t,
      r =
        Gt("cgs_article_reader_results", {
          index: On() + ("left" === e[0] ? 0 : 2),
          total: e[3].articleIds.length,
        }) + "";
    return {
      c() {
        t = ge(r);
      },
      l(e) {
        t = Le(e, r);
      },
      m(e, r) {
        _e(e, t, r);
      },
      p(e, n) {
        9 & n &&
          r !==
            (r =
              Gt("cgs_article_reader_results", {
                index: On() + ("left" === e[0] ? 0 : 2),
                total: e[3].articleIds.length,
              }) + "") &&
          Ae(t, r);
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function xa(e) {
    let t,
      r = e[1].title + "";
    return {
      c() {
        ((t = pe("p")), this.h());
      },
      l(e) {
        ((t = Te(e, "P", { class: !0 })), Ce(t).forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-articlebutton-title svelte-u6003z");
      },
      m(e, n) {
        (_e(e, t, n), (t.innerHTML = r));
      },
      p(e, n) {
        2 & n && r !== (r = e[1].title + "") && (t.innerHTML = r);
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function Ma(e) {
    let t,
      r,
      n,
      i,
      a,
      s =
        Gt("cgs_article_reader_reading_time", { time: e[1].readingTime }) + "";
    return (
      (r = new $a({})),
      {
        c() {
          ((t = pe("p")), ct(r.$$.fragment), (n = ve()), (i = ge(s)), this.h());
        },
        l(e) {
          t = Te(e, "P", { class: !0 });
          var a = Ce(t);
          (lt(r.$$.fragment, a),
            (n = Se(a)),
            (i = Le(a, s)),
            a.forEach(fe),
            this.h());
        },
        h() {
          ke(t, "class", "svelte-u6003z");
        },
        m(e, s) {
          (_e(e, t, s), ut(r, t, null), ue(t, n), ue(t, i), (a = !0));
        },
        p(e, t) {
          (!a || 2 & t) &&
            s !==
              (s =
                Gt("cgs_article_reader_reading_time", {
                  time: e[1].readingTime,
                }) + "") &&
            Ae(i, s);
        },
        i(e) {
          a || (st(r.$$.fragment, e), (a = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), (a = !1));
        },
        d(e) {
          (e && fe(t), dt(r));
        },
      }
    );
  }
  function Ta(e) {
    let t;
    return {
      c() {
        ((t = pe("div")), this.h());
      },
      l(e) {
        ((t = Te(e, "DIV", { class: !0, style: !0 })),
          Ce(t).forEach(fe),
          this.h());
      },
      h() {
        (ke(t, "class", "ac-articlebutton-primeimage svelte-u6003z"),
          ze(t, "background-image", "url(" + e[1].primeImage?.url + ")"));
      },
      m(e, r) {
        _e(e, t, r);
      },
      p(e, r) {
        2 & r && ze(t, "background-image", "url(" + e[1].primeImage?.url + ")");
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function Da(e) {
    let t,
      r,
      n = e[2] && ba(e);
    return {
      c() {
        (n && n.c(), (t = $e()));
      },
      l(e) {
        (n && n.l(e), (t = $e()));
      },
      m(e, i) {
        (n && n.m(e, i), _e(e, t, i), (r = !0));
      },
      p(e, [r]) {
        e[2]
          ? n
            ? (n.p(e, r), 4 & r && st(n, 1))
            : ((n = ba(e)), n.c(), st(n, 1), n.m(t.parentNode, t))
          : n &&
            (it(),
            ot(n, 1, 1, () => {
              n = null;
            }),
            at());
      },
      i(e) {
        r || (st(n), (r = !0));
      },
      o(e) {
        (ot(n), (r = !1));
      },
      d(e) {
        (n && n.d(e), e && fe(t));
      },
    };
  }
  function La(e, t, r) {
    let n, i, a;
    (Q(e, kt, (e) => r(6, (n = e))),
      Q(e, At, (e) => r(7, (i = e))),
      Q(e, Et, (e) => r(3, (a = e))));
    let s,
      { direction: o = "left" } = t;
    let c = !1;
    return (
      qe(
        At.subscribe(async () => {
          (r(1, (s = null)), r(2, (c = !1)));
          const e = "left" === o ? Vn() : Hn();
          e !== i &&
            (r(2, (c = !0)),
            await zn({ article: e, prefetch: !0 }),
            r(1, (s = n[e])));
        }),
      ),
      (e.$$set = (e) => {
        "direction" in e && r(0, (o = e.direction));
      }),
      [
        o,
        s,
        c,
        a,
        function () {
          Pn();
        },
        function () {
          Bn();
        },
      ]
    );
  }
  class Sa extends ht {
    constructor(e) {
      (super(), ft(this, e, La, Da, Z, { direction: 0 }));
    }
  }
  function Ia(e) {
    let t, r;
    return {
      c() {
        ((t = pe("img")), this.h());
      },
      l(e) {
        ((t = Te(e, "IMG", { src: !0, class: !0 })), this.h());
      },
      h() {
        (X(t.src, (r = e[0].primeImage.url)) || ke(t, "src", r),
          ke(t, "class", "svelte-1rvosq2"));
      },
      m(e, r) {
        _e(e, t, r);
      },
      p(e, n) {
        1 & n && !X(t.src, (r = e[0].primeImage.url)) && ke(t, "src", r);
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function ja(e) {
    let t,
      r = e[0].primeImage && Ia(e);
    return {
      c() {
        ((t = pe("div")), r && r.c(), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var n = Ce(t);
        (r && r.l(n), n.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-template-advertisement svelte-1rvosq2");
      },
      m(e, n) {
        (_e(e, t, n), r && r.m(t, null));
      },
      p(e, [n]) {
        e[0].primeImage
          ? r
            ? r.p(e, n)
            : ((r = Ia(e)), r.c(), r.m(t, null))
          : r && (r.d(1), (r = null));
      },
      i: q,
      o: q,
      d(e) {
        (e && fe(t), r && r.d());
      },
    };
  }
  function Aa(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class za extends ht {
    constructor(e) {
      (super(), ft(this, e, Aa, ja, Z, {}));
    }
  }
  function Ya(e) {
    let t, r;
    return {
      c() {
        ((t = new He(!1)), (r = $e()), this.h());
      },
      l(e) {
        ((t = je(e, !1)), (r = $e()), this.h());
      },
      h() {
        t.a = r;
      },
      m(n, i) {
        (t.m(e[0], n, i), _e(n, r, i));
      },
      p(e, r) {
        1 & r && t.p(e[0]);
      },
      d(e) {
        (e && fe(r), e && t.d());
      },
    };
  }
  function Oa(e) {
    let t;
    return {
      c() {
        ((t = pe("strong")), this.h());
      },
      l(e) {
        ((t = Te(e, "STRONG", { class: !0 })), Ce(t).forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-caption-credit");
      },
      m(r, n) {
        (_e(r, t, n), (t.innerHTML = e[1]));
      },
      p(e, r) {
        2 & r && (t.innerHTML = e[1]);
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function Ha(e) {
    let t,
      r,
      n = e[0] && Ya(e),
      i = e[1] && Oa(e);
    return {
      c() {
        ((t = pe("p")), n && n.c(), (r = ve()), i && i.c(), this.h());
      },
      l(e) {
        t = Te(e, "P", { class: !0 });
        var a = Ce(t);
        (n && n.l(a), (r = Se(a)), i && i.l(a), a.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-caption svelte-gj4vvk");
      },
      m(e, a) {
        (_e(e, t, a), n && n.m(t, null), ue(t, r), i && i.m(t, null));
      },
      p(e, [a]) {
        (e[0]
          ? n
            ? n.p(e, a)
            : ((n = Ya(e)), n.c(), n.m(t, r))
          : n && (n.d(1), (n = null)),
          e[1]
            ? i
              ? i.p(e, a)
              : ((i = Oa(e)), i.c(), i.m(t, null))
            : i && (i.d(1), (i = null)));
      },
      i: q,
      o: q,
      d(e) {
        (e && fe(t), n && n.d(), i && i.d());
      },
    };
  }
  function Va(e, t, r) {
    let { caption: n = "" } = t,
      { credit: i = "" } = t;
    return (
      (e.$$set = (e) => {
        ("caption" in e && r(0, (n = e.caption)),
          "credit" in e && r(1, (i = e.credit)));
      }),
      [n, i]
    );
  }
  class Pa extends ht {
    constructor(e) {
      (super(), ft(this, e, Va, Ha, Z, { caption: 0, credit: 1 }));
    }
  }
  function Ba(e) {
    let t, r, n;
    const i = e[1].default,
      a = ee(i, e, e[0], null);
    return {
      c() {
        ((t = pe("div")), (r = pe("div")), a && a.c(), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var n = Ce(t);
        r = Te(n, "DIV", { class: !0 });
        var i = Ce(r);
        (a && a.l(i), i.forEach(fe), n.forEach(fe), this.h());
      },
      h() {
        (ke(r, "class", "ac-article-subwrapper svelte-6qv5fi"),
          ke(t, "class", "ac-article-wrapper svelte-6qv5fi"));
      },
      m(e, i) {
        (_e(e, t, i), ue(t, r), a && a.m(r, null), (n = !0));
      },
      p(e, [t]) {
        a &&
          a.p &&
          (!n || 1 & t) &&
          ne(a, i, e, e[0], n ? re(i, e[0], t, null) : ie(e[0]), null);
      },
      i(e) {
        n || (st(a, e), (n = !0));
      },
      o(e) {
        (ot(a, e), (n = !1));
      },
      d(e) {
        (e && fe(t), a && a.d(e));
      },
    };
  }
  function Na(e, t, r) {
    let { $$slots: n = {}, $$scope: i } = t;
    return (
      (e.$$set = (e) => {
        "$$scope" in e && r(0, (i = e.$$scope));
      }),
      [i, n]
    );
  }
  class qa extends ht {
    constructor(e) {
      (super(), ft(this, e, Na, Ba, Z, {}));
    }
  }
  function Fa(e) {
    let t, r;
    return (
      (t = new Pa({ props: { caption: e[2], credit: e[3] } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (4 & r && (n.caption = e[2]), 8 & r && (n.credit = e[3]), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Ra(e) {
    let t, r;
    return (
      (t = new qa({
        props: { $$slots: { default: [Ua] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (268 & r && (n.$$scope = { dirty: r, ctx: e }), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Ua(e) {
    let t, r;
    return (
      (t = new Pa({ props: { caption: e[2], credit: e[3] } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (4 & r && (n.caption = e[2]), 8 & r && (n.credit = e[3]), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Wa(e) {
    let t, r, n, i, a, s, o, c, l;
    return (
      (n = new Di({})),
      {
        c() {
          ((t = pe("div")),
            (r = pe("button")),
            ct(n.$$.fragment),
            (i = ve()),
            (a = pe("img")),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var s = Ce(t);
          r = Te(s, "BUTTON", { class: !0 });
          var o = Ce(r);
          (lt(n.$$.fragment, o),
            o.forEach(fe),
            (i = Se(s)),
            (a = Te(s, "IMG", { src: !0, alt: !0 })),
            s.forEach(fe),
            this.h());
        },
        h() {
          (ke(r, "class", "ac-article-image-fullscreen-close svelte-mgi62v"),
            X(a.src, (s = e[0])) || ke(a, "src", s),
            ke(a, "alt", ""),
            ke(t, "class", "ac-article-image-fullscreen svelte-mgi62v"));
        },
        m(s, u) {
          (_e(s, t, u),
            ue(t, r),
            ut(n, r, null),
            ue(t, i),
            ue(t, a),
            (o = !0),
            c || ((l = be(r, "click", e[7])), (c = !0)));
        },
        p(e, t) {
          (!o || (1 & t && !X(a.src, (s = e[0])))) && ke(a, "src", s);
        },
        i(e) {
          o || (st(n.$$.fragment, e), (o = !0));
        },
        o(e) {
          (ot(n.$$.fragment, e), (o = !1));
        },
        d(e) {
          (e && fe(t), dt(n), (c = !1), l());
        },
      }
    );
  }
  function Za(e) {
    let t, r, n, i, a, s, o, c, l, u, d;
    const _ = [Ra, Fa],
      f = [];
    function h(e, t) {
      return e[2] && e[4] ? 0 : e[2] ? 1 : -1;
    }
    ~(s = h(e)) && (o = f[s] = _[s](e));
    let p = e[5] && Wa(e);
    return {
      c() {
        ((t = pe("div")),
          (r = pe("div")),
          (n = pe("img")),
          (a = ve()),
          o && o.c(),
          (c = ve()),
          p && p.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Ce(t);
        r = Te(i, "DIV", { class: !0 });
        var s = Ce(r);
        ((n = Te(s, "IMG", { src: !0, alt: !0 })),
          s.forEach(fe),
          (a = Se(i)),
          o && o.l(i),
          (c = Se(i)),
          p && p.l(i),
          i.forEach(fe),
          this.h());
      },
      h() {
        (X(n.src, (i = e[0])) || ke(n, "src", i),
          ke(n, "alt", ""),
          ke(r, "class", "ac-article-img svelte-mgi62v"),
          ke(t, "class", "ac-article-image svelte-mgi62v"),
          Ye(t, "ac-article-image-cropped", e[6].croppedImages),
          Ye(t, "ac-article-image-small", e[1] < 320),
          Ye(t, "ac-article-image-tiny", e[1] < 120));
      },
      m(i, o) {
        (_e(i, t, o),
          ue(t, r),
          ue(r, n),
          ue(t, a),
          ~s && f[s].m(t, null),
          ue(t, c),
          p && p.m(t, null),
          (l = !0),
          u || ((d = be(n, "click", e[7])), (u = !0)));
      },
      p(e, [r]) {
        (!l || (1 & r && !X(n.src, (i = e[0])))) && ke(n, "src", i);
        let a = s;
        ((s = h(e)),
          s === a
            ? ~s && f[s].p(e, r)
            : (o &&
                (it(),
                ot(f[a], 1, 1, () => {
                  f[a] = null;
                }),
                at()),
              ~s
                ? ((o = f[s]),
                  o ? o.p(e, r) : ((o = f[s] = _[s](e)), o.c()),
                  st(o, 1),
                  o.m(t, c))
                : (o = null)),
          e[5]
            ? p
              ? (p.p(e, r), 32 & r && st(p, 1))
              : ((p = Wa(e)), p.c(), st(p, 1), p.m(t, null))
            : p &&
              (it(),
              ot(p, 1, 1, () => {
                p = null;
              }),
              at()),
          (!l || 64 & r) &&
            Ye(t, "ac-article-image-cropped", e[6].croppedImages),
          (!l || 2 & r) && Ye(t, "ac-article-image-small", e[1] < 320),
          (!l || 2 & r) && Ye(t, "ac-article-image-tiny", e[1] < 120));
      },
      i(e) {
        l || (st(o), st(p), (l = !0));
      },
      o(e) {
        (ot(o), ot(p), (l = !1));
      },
      d(e) {
        (e && fe(t), ~s && f[s].d(), p && p.d(), (u = !1), d());
      },
    };
  }
  function Ga(e, t, r) {
    let n;
    Q(e, Et, (e) => r(6, (n = e)));
    let { src: i } = t,
      { width: a } = t,
      { caption: s = "" } = t,
      { credit: o = "" } = t,
      { withWrapper: c = !1 } = t,
      l = !1;
    return (
      (e.$$set = (e) => {
        ("src" in e && r(0, (i = e.src)),
          "width" in e && r(1, (a = e.width)),
          "caption" in e && r(2, (s = e.caption)),
          "credit" in e && r(3, (o = e.credit)),
          "withWrapper" in e && r(4, (c = e.withWrapper)));
      }),
      [
        i,
        a,
        s,
        o,
        c,
        l,
        n,
        function () {
          r(5, (l = !l));
        },
      ]
    );
  }
  class Xa extends ht {
    constructor(e) {
      (super(),
        ft(this, e, Ga, Za, Z, {
          src: 0,
          width: 1,
          caption: 2,
          credit: 3,
          withWrapper: 4,
        }));
    }
  }
  function Ja(e) {
    let t, r;
    const n = e[1].default,
      i = ee(n, e, e[0], null);
    return {
      c() {
        ((t = pe("p")), i && i.c(), this.h());
      },
      l(e) {
        t = Te(e, "P", { class: !0 });
        var r = Ce(t);
        (i && i.l(r), r.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-dropcap svelte-2emwya");
      },
      m(e, n) {
        (_e(e, t, n), i && i.m(t, null), (r = !0));
      },
      p(e, [t]) {
        i &&
          i.p &&
          (!r || 1 & t) &&
          ne(i, n, e, e[0], r ? re(n, e[0], t, null) : ie(e[0]), null);
      },
      i(e) {
        r || (st(i, e), (r = !0));
      },
      o(e) {
        (ot(i, e), (r = !1));
      },
      d(e) {
        (e && fe(t), i && i.d(e));
      },
    };
  }
  function Ka(e, t, r) {
    let { $$slots: n = {}, $$scope: i } = t;
    return (
      (e.$$set = (e) => {
        "$$scope" in e && r(0, (i = e.$$scope));
      }),
      [i, n]
    );
  }
  class Qa extends ht {
    constructor(e) {
      (super(), ft(this, e, Ka, Ja, Z, {}));
    }
  }
  function es(e) {
    let t, r;
    const n = e[1].default,
      i = ee(n, e, e[0], null);
    return {
      c() {
        ((t = pe("p")), i && i.c(), this.h());
      },
      l(e) {
        t = Te(e, "P", { class: !0 });
        var r = Ce(t);
        (i && i.l(r), r.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-heading svelte-haiz0o");
      },
      m(e, n) {
        (_e(e, t, n), i && i.m(t, null), (r = !0));
      },
      p(e, [t]) {
        i &&
          i.p &&
          (!r || 1 & t) &&
          ne(i, n, e, e[0], r ? re(n, e[0], t, null) : ie(e[0]), null);
      },
      i(e) {
        r || (st(i, e), (r = !0));
      },
      o(e) {
        (ot(i, e), (r = !1));
      },
      d(e) {
        (e && fe(t), i && i.d(e));
      },
    };
  }
  function ts(e, t, r) {
    let { $$slots: n = {}, $$scope: i } = t;
    return (
      (e.$$set = (e) => {
        "$$scope" in e && r(0, (i = e.$$scope));
      }),
      [i, n]
    );
  }
  class rs extends ht {
    constructor(e) {
      (super(), ft(this, e, ts, es, Z, {}));
    }
  }
  function ns(e, t, r) {
    const n = e.slice();
    return ((n[1] = t[r]), n);
  }
  function is(e) {
    let t, r;
    return (
      (t = new Xa({
        props: {
          src: e[1].url,
          width: e[1].width,
          caption: e[1].caption,
          credit: e[1].credit,
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (1 & r && (n.src = e[1].url),
            1 & r && (n.width = e[1].width),
            1 & r && (n.caption = e[1].caption),
            1 & r && (n.credit = e[1].credit),
            t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function as(e) {
    let t,
      r,
      n = e[0],
      i = [];
    for (let t = 0; t < n.length; t += 1) i[t] = is(ns(e, n, t));
    const a = (e) =>
      ot(i[e], 1, 1, () => {
        i[e] = null;
      });
    return {
      c() {
        t = pe("div");
        for (let e = 0; e < i.length; e += 1) i[e].c();
        this.h();
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var r = Ce(t);
        for (let e = 0; e < i.length; e += 1) i[e].l(r);
        (r.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-imagesgroup svelte-97aju1");
      },
      m(e, n) {
        _e(e, t, n);
        for (let e = 0; e < i.length; e += 1) i[e] && i[e].m(t, null);
        r = !0;
      },
      p(e, [r]) {
        if (1 & r) {
          let s;
          for (n = e[0], s = 0; s < n.length; s += 1) {
            const a = ns(e, n, s);
            i[s]
              ? (i[s].p(a, r), st(i[s], 1))
              : ((i[s] = is(a)), i[s].c(), st(i[s], 1), i[s].m(t, null));
          }
          for (it(), s = n.length; s < i.length; s += 1) a(s);
          at();
        }
      },
      i(e) {
        if (!r) {
          for (let e = 0; e < n.length; e += 1) st(i[e]);
          r = !0;
        }
      },
      o(e) {
        i = i.filter(Boolean);
        for (let e = 0; e < i.length; e += 1) ot(i[e]);
        r = !1;
      },
      d(e) {
        (e && fe(t), he(i, e));
      },
    };
  }
  function ss(e, t, r) {
    let { images: n } = t;
    return (
      (e.$$set = (e) => {
        "images" in e && r(0, (n = e.images));
      }),
      [n]
    );
  }
  class os extends ht {
    constructor(e) {
      (super(), ft(this, e, ss, as, Z, { images: 0 }));
    }
  }
  function cs(e) {
    let t, r;
    const n = e[1].default,
      i = ee(n, e, e[0], null);
    return {
      c() {
        ((t = pe("p")), i && i.c(), this.h());
      },
      l(e) {
        t = Te(e, "P", { class: !0 });
        var r = Ce(t);
        (i && i.l(r), r.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-interviewquestion svelte-twid1m");
      },
      m(e, n) {
        (_e(e, t, n), i && i.m(t, null), (r = !0));
      },
      p(e, [t]) {
        i &&
          i.p &&
          (!r || 1 & t) &&
          ne(i, n, e, e[0], r ? re(n, e[0], t, null) : ie(e[0]), null);
      },
      i(e) {
        r || (st(i, e), (r = !0));
      },
      o(e) {
        (ot(i, e), (r = !1));
      },
      d(e) {
        (e && fe(t), i && i.d(e));
      },
    };
  }
  function ls(e, t, r) {
    let { $$slots: n = {}, $$scope: i } = t;
    return (
      (e.$$set = (e) => {
        "$$scope" in e && r(0, (i = e.$$scope));
      }),
      [i, n]
    );
  }
  class us extends ht {
    constructor(e) {
      (super(), ft(this, e, ls, cs, Z, {}));
    }
  }
  function ds(e) {
    let t, r;
    const n = e[1].default,
      i = ee(n, e, e[0], null);
    return {
      c() {
        ((t = pe("p")), i && i.c(), this.h());
      },
      l(e) {
        t = Te(e, "P", { class: !0 });
        var r = Ce(t);
        (i && i.l(r), r.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-paragraph svelte-lfb0x");
      },
      m(e, n) {
        (_e(e, t, n), i && i.m(t, null), (r = !0));
      },
      p(e, [t]) {
        i &&
          i.p &&
          (!r || 1 & t) &&
          ne(i, n, e, e[0], r ? re(n, e[0], t, null) : ie(e[0]), null);
      },
      i(e) {
        r || (st(i, e), (r = !0));
      },
      o(e) {
        (ot(i, e), (r = !1));
      },
      d(e) {
        (e && fe(t), i && i.d(e));
      },
    };
  }
  function _s(e, t, r) {
    let { $$slots: n = {}, $$scope: i } = t;
    return (
      (e.$$set = (e) => {
        "$$scope" in e && r(0, (i = e.$$scope));
      }),
      [i, n]
    );
  }
  class fs extends ht {
    constructor(e) {
      (super(), ft(this, e, _s, ds, Z, {}));
    }
  }
  function hs(e) {
    let t, r;
    const n = e[1].default,
      i = ee(n, e, e[0], null);
    return {
      c() {
        ((t = pe("p")), i && i.c(), this.h());
      },
      l(e) {
        t = Te(e, "P", { class: !0 });
        var r = Ce(t);
        (i && i.l(r), r.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-paragraphtitle svelte-rfgoa");
      },
      m(e, n) {
        (_e(e, t, n), i && i.m(t, null), (r = !0));
      },
      p(e, [t]) {
        i &&
          i.p &&
          (!r || 1 & t) &&
          ne(i, n, e, e[0], r ? re(n, e[0], t, null) : ie(e[0]), null);
      },
      i(e) {
        r || (st(i, e), (r = !0));
      },
      o(e) {
        (ot(i, e), (r = !1));
      },
      d(e) {
        (e && fe(t), i && i.d(e));
      },
    };
  }
  function ps(e, t, r) {
    let { $$slots: n = {}, $$scope: i } = t;
    return (
      (e.$$set = (e) => {
        "$$scope" in e && r(0, (i = e.$$scope));
      }),
      [i, n]
    );
  }
  class ms extends ht {
    constructor(e) {
      (super(), ft(this, e, ps, hs, Z, {}));
    }
  }
  function gs(e) {
    let t, r;
    const n = e[1].default,
      i = ee(n, e, e[0], null);
    return {
      c() {
        ((t = pe("p")), i && i.c(), this.h());
      },
      l(e) {
        t = Te(e, "P", { class: !0 });
        var r = Ce(t);
        (i && i.l(r), r.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-quote svelte-1i00e8g");
      },
      m(e, n) {
        (_e(e, t, n), i && i.m(t, null), (r = !0));
      },
      p(e, [t]) {
        i &&
          i.p &&
          (!r || 1 & t) &&
          ne(i, n, e, e[0], r ? re(n, e[0], t, null) : ie(e[0]), null);
      },
      i(e) {
        r || (st(i, e), (r = !0));
      },
      o(e) {
        (ot(i, e), (r = !1));
      },
      d(e) {
        (e && fe(t), i && i.d(e));
      },
    };
  }
  function vs(e, t, r) {
    let { $$slots: n = {}, $$scope: i } = t;
    return (
      (e.$$set = (e) => {
        "$$scope" in e && r(0, (i = e.$$scope));
      }),
      [i, n]
    );
  }
  class $s extends ht {
    constructor(e) {
      (super(), ft(this, e, vs, gs, Z, {}));
    }
  }
  function bs(e, t, r) {
    const n = e.slice();
    return ((n[2] = t[r]), n);
  }
  function ws(e) {
    let t, r, n, i;
    const a = [Ss, Ls, Ds, Ts, Ms, xs, Es],
      s = [];
    function o(e, t) {
      return "dropcap" === e[2].class
        ? 0
        : "dropcap-array" === e[2].class
          ? 1
          : "heading" === e[2].class
            ? 2
            : "paragraphTitle" === e[2].class
              ? 3
              : "interviewQuestion" === e[2].class
                ? 4
                : "quote" === e[2].class
                  ? 5
                  : 6;
    }
    return (
      (t = o(e)),
      (r = s[t] = a[t](e)),
      {
        c() {
          (r.c(), (n = $e()));
        },
        l(e) {
          (r.l(e), (n = $e()));
        },
        m(e, r) {
          (s[t].m(e, r), _e(e, n, r), (i = !0));
        },
        p(e, i) {
          let c = t;
          ((t = o(e)),
            t === c
              ? s[t].p(e, i)
              : (it(),
                ot(s[c], 1, 1, () => {
                  s[c] = null;
                }),
                at(),
                (r = s[t]),
                r ? r.p(e, i) : ((r = s[t] = a[t](e)), r.c()),
                st(r, 1),
                r.m(n.parentNode, n)));
        },
        i(e) {
          i || (st(r), (i = !0));
        },
        o(e) {
          (ot(r), (i = !1));
        },
        d(e) {
          (s[t].d(e), e && fe(n));
        },
      }
    );
  }
  function ys(e) {
    let t, r;
    return (
      (t = new qs({ props: { section: e[2], children: !0 } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (1 & r && (n.section = e[2]), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function ks(e) {
    let t, r;
    return (
      (t = new os({ props: { images: e[2].items } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (1 & r && (n.images = e[2].items), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Cs(e) {
    let t, r;
    return (
      (t = new Xa({
        props: {
          src: e[2].url,
          width: e[2].width,
          caption: e[2].caption,
          credit: e[2].credit,
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (1 & r && (n.src = e[2].url),
            1 & r && (n.width = e[2].width),
            1 & r && (n.caption = e[2].caption),
            1 & r && (n.credit = e[2].credit),
            t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Es(e) {
    let t, r;
    return (
      (t = new fs({
        props: { $$slots: { default: [Is] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (33 & r && (n.$$scope = { dirty: r, ctx: e }), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function xs(e) {
    let t, r;
    return (
      (t = new $s({
        props: { $$slots: { default: [js] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (33 & r && (n.$$scope = { dirty: r, ctx: e }), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Ms(e) {
    let t, r;
    return (
      (t = new us({
        props: { $$slots: { default: [As] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (33 & r && (n.$$scope = { dirty: r, ctx: e }), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Ts(e) {
    let t, r;
    return (
      (t = new ms({
        props: { $$slots: { default: [zs] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (33 & r && (n.$$scope = { dirty: r, ctx: e }), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Ds(e) {
    let t, r;
    return (
      (t = new rs({
        props: { $$slots: { default: [Ys] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (33 & r && (n.$$scope = { dirty: r, ctx: e }), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Ls(e) {
    let t, r, n, i;
    return (
      (t = new Qa({
        props: { $$slots: { default: [Os] }, $$scope: { ctx: e } },
      })),
      (n = new fs({
        props: { $$slots: { default: [Hs] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          (ct(t.$$.fragment), (r = ve()), ct(n.$$.fragment));
        },
        l(e) {
          (lt(t.$$.fragment, e), (r = Se(e)), lt(n.$$.fragment, e));
        },
        m(e, a) {
          (ut(t, e, a), _e(e, r, a), ut(n, e, a), (i = !0));
        },
        p(e, r) {
          const i = {};
          (33 & r && (i.$$scope = { dirty: r, ctx: e }), t.$set(i));
          const a = {};
          (33 & r && (a.$$scope = { dirty: r, ctx: e }), n.$set(a));
        },
        i(e) {
          i || (st(t.$$.fragment, e), st(n.$$.fragment, e), (i = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), ot(n.$$.fragment, e), (i = !1));
        },
        d(e) {
          (dt(t, e), e && fe(r), dt(n, e));
        },
      }
    );
  }
  function Ss(e) {
    let t, r;
    return (
      (t = new Qa({
        props: { $$slots: { default: [Vs] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (33 & r && (n.$$scope = { dirty: r, ctx: e }), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Is(e) {
    let t,
      r,
      n = e[2].content + "";
    return {
      c() {
        ((t = new He(!1)), (r = $e()), this.h());
      },
      l(e) {
        ((t = je(e, !1)), (r = $e()), this.h());
      },
      h() {
        t.a = r;
      },
      m(e, i) {
        (t.m(n, e, i), _e(e, r, i));
      },
      p(e, r) {
        1 & r && n !== (n = e[2].content + "") && t.p(n);
      },
      d(e) {
        (e && fe(r), e && t.d());
      },
    };
  }
  function js(e) {
    let t,
      r,
      n = e[2].content + "";
    return {
      c() {
        ((t = new He(!1)), (r = $e()), this.h());
      },
      l(e) {
        ((t = je(e, !1)), (r = $e()), this.h());
      },
      h() {
        t.a = r;
      },
      m(e, i) {
        (t.m(n, e, i), _e(e, r, i));
      },
      p(e, r) {
        1 & r && n !== (n = e[2].content + "") && t.p(n);
      },
      d(e) {
        (e && fe(r), e && t.d());
      },
    };
  }
  function As(e) {
    let t,
      r,
      n = e[2].content + "";
    return {
      c() {
        ((t = new He(!1)), (r = $e()), this.h());
      },
      l(e) {
        ((t = je(e, !1)), (r = $e()), this.h());
      },
      h() {
        t.a = r;
      },
      m(e, i) {
        (t.m(n, e, i), _e(e, r, i));
      },
      p(e, r) {
        1 & r && n !== (n = e[2].content + "") && t.p(n);
      },
      d(e) {
        (e && fe(r), e && t.d());
      },
    };
  }
  function zs(e) {
    let t,
      r,
      n = e[2].content + "";
    return {
      c() {
        ((t = new He(!1)), (r = $e()), this.h());
      },
      l(e) {
        ((t = je(e, !1)), (r = $e()), this.h());
      },
      h() {
        t.a = r;
      },
      m(e, i) {
        (t.m(n, e, i), _e(e, r, i));
      },
      p(e, r) {
        1 & r && n !== (n = e[2].content + "") && t.p(n);
      },
      d(e) {
        (e && fe(r), e && t.d());
      },
    };
  }
  function Ys(e) {
    let t,
      r,
      n = e[2].content + "";
    return {
      c() {
        ((t = new He(!1)), (r = $e()), this.h());
      },
      l(e) {
        ((t = je(e, !1)), (r = $e()), this.h());
      },
      h() {
        t.a = r;
      },
      m(e, i) {
        (t.m(n, e, i), _e(e, r, i));
      },
      p(e, r) {
        1 & r && n !== (n = e[2].content + "") && t.p(n);
      },
      d(e) {
        (e && fe(r), e && t.d());
      },
    };
  }
  function Os(e) {
    let t,
      r,
      n = e[2].content[0] + "";
    return {
      c() {
        ((t = new He(!1)), (r = $e()), this.h());
      },
      l(e) {
        ((t = je(e, !1)), (r = $e()), this.h());
      },
      h() {
        t.a = r;
      },
      m(e, i) {
        (t.m(n, e, i), _e(e, r, i));
      },
      p(e, r) {
        1 & r && n !== (n = e[2].content[0] + "") && t.p(n);
      },
      d(e) {
        (e && fe(r), e && t.d());
      },
    };
  }
  function Hs(e) {
    let t,
      r,
      n = e[2].content[1] + "";
    return {
      c() {
        ((t = new He(!1)), (r = $e()), this.h());
      },
      l(e) {
        ((t = je(e, !1)), (r = $e()), this.h());
      },
      h() {
        t.a = r;
      },
      m(e, i) {
        (t.m(n, e, i), _e(e, r, i));
      },
      p(e, r) {
        1 & r && n !== (n = e[2].content[1] + "") && t.p(n);
      },
      d(e) {
        (e && fe(r), e && t.d());
      },
    };
  }
  function Vs(e) {
    let t,
      r,
      n = e[2].content + "";
    return {
      c() {
        ((t = new He(!1)), (r = $e()), this.h());
      },
      l(e) {
        ((t = je(e, !1)), (r = $e()), this.h());
      },
      h() {
        t.a = r;
      },
      m(e, i) {
        (t.m(n, e, i), _e(e, r, i));
      },
      p(e, r) {
        1 & r && n !== (n = e[2].content + "") && t.p(n);
      },
      d(e) {
        (e && fe(r), e && t.d());
      },
    };
  }
  function Ps(e) {
    let t, r, n, i;
    const a = [Cs, ks, ys, ws],
      s = [];
    function o(e, t) {
      return "image" === e[2].type
        ? 0
        : "imagesGroup" === e[2].type
          ? 1
          : "section" === e[2].type
            ? 2
            : "text" === e[2].type
              ? 3
              : -1;
    }
    return (
      ~(t = o(e)) && (r = s[t] = a[t](e)),
      {
        c() {
          (r && r.c(), (n = $e()));
        },
        l(e) {
          (r && r.l(e), (n = $e()));
        },
        m(e, r) {
          (~t && s[t].m(e, r), _e(e, n, r), (i = !0));
        },
        p(e, i) {
          let c = t;
          ((t = o(e)),
            t === c
              ? ~t && s[t].p(e, i)
              : (r &&
                  (it(),
                  ot(s[c], 1, 1, () => {
                    s[c] = null;
                  }),
                  at()),
                ~t
                  ? ((r = s[t]),
                    r ? r.p(e, i) : ((r = s[t] = a[t](e)), r.c()),
                    st(r, 1),
                    r.m(n.parentNode, n))
                  : (r = null)));
        },
        i(e) {
          i || (st(r), (i = !0));
        },
        o(e) {
          (ot(r), (i = !1));
        },
        d(e) {
          (~t && s[t].d(e), e && fe(n));
        },
      }
    );
  }
  function Bs(e) {
    let t,
      r,
      n = e[0].items,
      i = [];
    for (let t = 0; t < n.length; t += 1) i[t] = Ps(bs(e, n, t));
    const a = (e) =>
      ot(i[e], 1, 1, () => {
        i[e] = null;
      });
    return {
      c() {
        t = pe("div");
        for (let e = 0; e < i.length; e += 1) i[e].c();
        this.h();
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var r = Ce(t);
        for (let e = 0; e < i.length; e += 1) i[e].l(r);
        (r.forEach(fe), this.h());
      },
      h() {
        (ke(t, "class", "ac-article-section svelte-1e8m8y4"),
          Ye(t, "ac-article-section-children", e[1]));
      },
      m(e, n) {
        _e(e, t, n);
        for (let e = 0; e < i.length; e += 1) i[e] && i[e].m(t, null);
        r = !0;
      },
      p(e, [s]) {
        if (1 & s) {
          let r;
          for (n = e[0].items, r = 0; r < n.length; r += 1) {
            const a = bs(e, n, r);
            i[r]
              ? (i[r].p(a, s), st(i[r], 1))
              : ((i[r] = Ps(a)), i[r].c(), st(i[r], 1), i[r].m(t, null));
          }
          for (it(), r = n.length; r < i.length; r += 1) a(r);
          at();
        }
        (!r || 2 & s) && Ye(t, "ac-article-section-children", e[1]);
      },
      i(e) {
        if (!r) {
          for (let e = 0; e < n.length; e += 1) st(i[e]);
          r = !0;
        }
      },
      o(e) {
        i = i.filter(Boolean);
        for (let e = 0; e < i.length; e += 1) ot(i[e]);
        r = !1;
      },
      d(e) {
        (e && fe(t), he(i, e));
      },
    };
  }
  function Ns(e, t, r) {
    let { section: n } = t,
      { children: i = !1 } = t;
    return (
      (e.$$set = (e) => {
        ("section" in e && r(0, (n = e.section)),
          "children" in e && r(1, (i = e.children)));
      }),
      [n, i]
    );
  }
  class qs extends ht {
    constructor(e) {
      (super(), ft(this, e, Ns, Bs, Z, { section: 0, children: 1 }));
    }
  }
  function Fs(e, t, r) {
    const n = e.slice();
    return ((n[1] = t[r]), n);
  }
  function Rs(e) {
    let t, r;
    return (
      (t = new qs({ props: { section: e[1] } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (1 & r && (n.section = e[1]), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Us(e) {
    let t,
      r,
      n = e[0].content.sections,
      i = [];
    for (let t = 0; t < n.length; t += 1) i[t] = Rs(Fs(e, n, t));
    const a = (e) =>
      ot(i[e], 1, 1, () => {
        i[e] = null;
      });
    return {
      c() {
        t = pe("div");
        for (let e = 0; e < i.length; e += 1) i[e].c();
        this.h();
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var r = Ce(t);
        for (let e = 0; e < i.length; e += 1) i[e].l(r);
        (r.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-content svelte-avatua");
      },
      m(e, n) {
        _e(e, t, n);
        for (let e = 0; e < i.length; e += 1) i[e] && i[e].m(t, null);
        r = !0;
      },
      p(e, [r]) {
        if (1 & r) {
          let s;
          for (n = e[0].content.sections, s = 0; s < n.length; s += 1) {
            const a = Fs(e, n, s);
            i[s]
              ? (i[s].p(a, r), st(i[s], 1))
              : ((i[s] = Rs(a)), i[s].c(), st(i[s], 1), i[s].m(t, null));
          }
          for (it(), s = n.length; s < i.length; s += 1) a(s);
          at();
        }
      },
      i(e) {
        if (!r) {
          for (let e = 0; e < n.length; e += 1) st(i[e]);
          r = !0;
        }
      },
      o(e) {
        i = i.filter(Boolean);
        for (let e = 0; e < i.length; e += 1) ot(i[e]);
        r = !1;
      },
      d(e) {
        (e && fe(t), he(i, e));
      },
    };
  }
  function Ws(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class Zs extends ht {
    constructor(e) {
      (super(), ft(this, e, Ws, Us, Z, {}));
    }
  }
  function Gs(e) {
    let t,
      r,
      n,
      i = e[0].authors.join(", ") + "",
      a = e[0].readingTime && Xs();
    return {
      c() {
        ((t = pe("span")), a && a.c(), (r = ve()), (n = new He(!1)), this.h());
      },
      l(e) {
        t = Te(e, "SPAN", { class: !0 });
        var i = Ce(t);
        (a && a.l(i), (r = Se(i)), (n = je(i, !1)), i.forEach(fe), this.h());
      },
      h() {
        ((n.a = null), ke(t, "class", "ac-article-authors svelte-vy28tu"));
      },
      m(e, s) {
        (_e(e, t, s), a && a.m(t, null), ue(t, r), n.m(i, t));
      },
      p(e, s) {
        (e[0].readingTime
          ? a || ((a = Xs()), a.c(), a.m(t, r))
          : a && (a.d(1), (a = null)),
          1 & s && i !== (i = e[0].authors.join(", ") + "") && n.p(i));
      },
      d(e) {
        (e && fe(t), a && a.d());
      },
    };
  }
  function Xs(e) {
    let t;
    return {
      c() {
        ((t = pe("span")), this.h());
      },
      l(e) {
        ((t = Te(e, "SPAN", { class: !0 })), Ce(t).forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "svelte-vy28tu");
      },
      m(e, r) {
        (_e(e, t, r), (t.innerHTML = "•"));
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function Js(e) {
    let t,
      r = e[0].authors.length > 0 && e[0].authors[0] && Gs(e);
    return {
      c() {
        (r && r.c(), (t = $e()));
      },
      l(e) {
        (r && r.l(e), (t = $e()));
      },
      m(e, n) {
        (r && r.m(e, n), _e(e, t, n));
      },
      p(e, [n]) {
        e[0].authors.length > 0 && e[0].authors[0]
          ? r
            ? r.p(e, n)
            : ((r = Gs(e)), r.c(), r.m(t.parentNode, t))
          : r && (r.d(1), (r = null));
      },
      i: q,
      o: q,
      d(e) {
        (r && r.d(e), e && fe(t));
      },
    };
  }
  function Ks(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class Qs extends ht {
    constructor(e) {
      (super(), ft(this, e, Ks, Js, Z, {}));
    }
  }
  function eo(e) {
    let t,
      r,
      n,
      i,
      a,
      s =
        Gt("cgs_article_reader_reading_time", { time: e[0].readingTime }) + "";
    return (
      (r = new $a({})),
      {
        c() {
          ((t = pe("span")),
            ct(r.$$.fragment),
            (n = ve()),
            (i = ge(s)),
            this.h());
        },
        l(e) {
          t = Te(e, "SPAN", { class: !0 });
          var a = Ce(t);
          (lt(r.$$.fragment, a),
            (n = Se(a)),
            (i = Le(a, s)),
            a.forEach(fe),
            this.h());
        },
        h() {
          ke(t, "class", "ac-article-readingtime svelte-w5rrcp");
        },
        m(e, s) {
          (_e(e, t, s), ut(r, t, null), ue(t, n), ue(t, i), (a = !0));
        },
        p(e, t) {
          (!a || 1 & t) &&
            s !==
              (s =
                Gt("cgs_article_reader_reading_time", {
                  time: e[0].readingTime,
                }) + "") &&
            Ae(i, s);
        },
        i(e) {
          a || (st(r.$$.fragment, e), (a = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), (a = !1));
        },
        d(e) {
          (e && fe(t), dt(r));
        },
      }
    );
  }
  function to(e) {
    let t,
      r,
      n = e[0].readingTime && eo(e);
    return {
      c() {
        (n && n.c(), (t = $e()));
      },
      l(e) {
        (n && n.l(e), (t = $e()));
      },
      m(e, i) {
        (n && n.m(e, i), _e(e, t, i), (r = !0));
      },
      p(e, [r]) {
        e[0].readingTime
          ? n
            ? (n.p(e, r), 1 & r && st(n, 1))
            : ((n = eo(e)), n.c(), st(n, 1), n.m(t.parentNode, t))
          : n &&
            (it(),
            ot(n, 1, 1, () => {
              n = null;
            }),
            at());
      },
      i(e) {
        r || (st(n), (r = !0));
      },
      o(e) {
        (ot(n), (r = !1));
      },
      d(e) {
        (n && n.d(e), e && fe(t));
      },
    };
  }
  function ro(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class no extends ht {
    constructor(e) {
      (super(), ft(this, e, ro, to, Z, {}));
    }
  }
  function io(e) {
    let t,
      r,
      n = e[0].rubric + "";
    return {
      c() {
        ((t = pe("div")), (r = pe("p")), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var n = Ce(t);
        ((r = Te(n, "P", { class: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "class", "svelte-1p4zv57"),
          ke(t, "class", "ac-article-rubric svelte-1p4zv57"));
      },
      m(e, i) {
        (_e(e, t, i), ue(t, r), (r.innerHTML = n));
      },
      p(e, t) {
        1 & t && n !== (n = e[0].rubric + "") && (r.innerHTML = n);
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function ao(e) {
    let t,
      r = e[0].rubric && io(e);
    return {
      c() {
        (r && r.c(), (t = $e()));
      },
      l(e) {
        (r && r.l(e), (t = $e()));
      },
      m(e, n) {
        (r && r.m(e, n), _e(e, t, n));
      },
      p(e, [n]) {
        e[0].rubric
          ? r
            ? r.p(e, n)
            : ((r = io(e)), r.c(), r.m(t.parentNode, t))
          : r && (r.d(1), (r = null));
      },
      i: q,
      o: q,
      d(e) {
        (r && r.d(e), e && fe(t));
      },
    };
  }
  function so(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class oo extends ht {
    constructor(e) {
      (super(), ft(this, e, so, ao, Z, {}));
    }
  }
  function co(e) {
    let t,
      r = e[0].subtitle + "";
    return {
      c() {
        ((t = pe("p")), this.h());
      },
      l(e) {
        ((t = Te(e, "P", { class: !0 })), Ce(t).forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-subtitle svelte-1mdgxbp");
      },
      m(e, n) {
        (_e(e, t, n), (t.innerHTML = r));
      },
      p(e, n) {
        1 & n && r !== (r = e[0].subtitle + "") && (t.innerHTML = r);
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function lo(e) {
    let t,
      r = e[0].subtitle && co(e);
    return {
      c() {
        (r && r.c(), (t = $e()));
      },
      l(e) {
        (r && r.l(e), (t = $e()));
      },
      m(e, n) {
        (r && r.m(e, n), _e(e, t, n));
      },
      p(e, [n]) {
        e[0].subtitle
          ? r
            ? r.p(e, n)
            : ((r = co(e)), r.c(), r.m(t.parentNode, t))
          : r && (r.d(1), (r = null));
      },
      i: q,
      o: q,
      d(e) {
        (r && r.d(e), e && fe(t));
      },
    };
  }
  function uo(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class _o extends ht {
    constructor(e) {
      (super(), ft(this, e, uo, lo, Z, {}));
    }
  }
  function fo(e) {
    let t,
      r = e[0].surtitle + "";
    return {
      c() {
        ((t = pe("p")), this.h());
      },
      l(e) {
        ((t = Te(e, "P", { class: !0 })), Ce(t).forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-surtitle svelte-67iqar");
      },
      m(e, n) {
        (_e(e, t, n), (t.innerHTML = r));
      },
      p(e, n) {
        1 & n && r !== (r = e[0].surtitle + "") && (t.innerHTML = r);
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function ho(e) {
    let t,
      r = e[0].surtitle && fo(e);
    return {
      c() {
        (r && r.c(), (t = $e()));
      },
      l(e) {
        (r && r.l(e), (t = $e()));
      },
      m(e, n) {
        (r && r.m(e, n), _e(e, t, n));
      },
      p(e, [n]) {
        e[0].surtitle
          ? r
            ? r.p(e, n)
            : ((r = fo(e)), r.c(), r.m(t.parentNode, t))
          : r && (r.d(1), (r = null));
      },
      i: q,
      o: q,
      d(e) {
        (r && r.d(e), e && fe(t));
      },
    };
  }
  function po(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class mo extends ht {
    constructor(e) {
      (super(), ft(this, e, po, ho, Z, {}));
    }
  }
  function go(e) {
    let t,
      r,
      n = e[0].title + "";
    return {
      c() {
        ((t = pe("p")), (r = ge(n)), this.h());
      },
      l(e) {
        t = Te(e, "P", { class: !0, "data-testid": !0 });
        var i = Ce(t);
        ((r = Le(i, n)), i.forEach(fe), this.h());
      },
      h() {
        (ke(t, "class", "ac-article-title svelte-a0se59"),
          ke(t, "data-testid", "article-title"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p(e, [t]) {
        1 & t && n !== (n = e[0].title + "") && Ae(r, n);
      },
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function vo(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class $o extends ht {
    constructor(e) {
      (super(), ft(this, e, vo, go, Z, {}));
    }
  }
  function bo(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o,
      c,
      l,
      u,
      d,
      _,
      f,
      h,
      p,
      m,
      g,
      v,
      $,
      b,
      w =
        Gt("cgs_article_reader_issue_banner_from_issue", {
          issueNumber: e[1].issueBanner.issueNumber,
        }) + "",
      y = `p.${e[1].issueBanner.articlePage}`,
      k =
        Gt("cgs_article_reader_issue_banner_published_on", {
          releaseDate: $t(e[1].issueBanner.publicationDate)
            .locale(e[0].language)
            .format("dddd LL"),
        }) + "",
      C = Gt("cgs_article_reader_issue_banner_button") + "",
      E = Gt("cgs_article_reader_issue_banner_button") + "";
    return {
      c() {
        ((t = pe("div")),
          (r = pe("img")),
          (i = ve()),
          (a = pe("div")),
          (s = pe("p")),
          (o = ge(w)),
          (c = ve()),
          (l = pe("p")),
          (u = ge(y)),
          (d = ve()),
          (_ = ge(k)),
          (f = ve()),
          (h = pe("a")),
          (p = ge(C)),
          (g = ve()),
          (v = pe("a")),
          ($ = ge(E)),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var n = Ce(t);
        ((r = Te(n, "IMG", { src: !0, alt: !0, class: !0 })),
          (i = Se(n)),
          (a = Te(n, "DIV", { class: !0 })));
        var m = Ce(a);
        s = Te(m, "P", {});
        var b = Ce(s);
        ((o = Le(b, w)), b.forEach(fe), (c = Se(m)), (l = Te(m, "P", {})));
        var x = Ce(l);
        ((u = Le(x, y)),
          (d = Se(x)),
          (_ = Le(x, k)),
          x.forEach(fe),
          (f = Se(m)),
          (h = Te(m, "A", { href: !0, class: !0 })));
        var M = Ce(h);
        ((p = Le(M, C)),
          M.forEach(fe),
          m.forEach(fe),
          (g = Se(n)),
          (v = Te(n, "A", { href: !0, class: !0 })));
        var T = Ce(v);
        (($ = Le(T, E)), T.forEach(fe), n.forEach(fe), this.h());
      },
      h() {
        (X(r.src, (n = e[1].issueBanner.cover)) || ke(r, "src", n),
          ke(r, "alt", "cover"),
          ke(r, "class", "svelte-18ynz2b"),
          ke(h, "href", (m = e[1].issueBanner.link)),
          ke(h, "class", "svelte-18ynz2b"),
          ke(a, "class", "svelte-18ynz2b"),
          ke(v, "href", (b = e[1].issueBanner.link)),
          ke(v, "class", "svelte-18ynz2b"),
          ke(t, "class", "ac-article-issuebanner svelte-18ynz2b"));
      },
      m(e, n) {
        (_e(e, t, n),
          ue(t, r),
          ue(t, i),
          ue(t, a),
          ue(a, s),
          ue(s, o),
          ue(a, c),
          ue(a, l),
          ue(l, u),
          ue(l, d),
          ue(l, _),
          ue(a, f),
          ue(a, h),
          ue(h, p),
          ue(t, g),
          ue(t, v),
          ue(v, $));
      },
      p(e, t) {
        (2 & t && !X(r.src, (n = e[1].issueBanner.cover)) && ke(r, "src", n),
          2 & t &&
            w !==
              (w =
                Gt("cgs_article_reader_issue_banner_from_issue", {
                  issueNumber: e[1].issueBanner.issueNumber,
                }) + "") &&
            Ae(o, w),
          2 & t && y !== (y = `p.${e[1].issueBanner.articlePage}`) && Ae(u, y),
          3 & t &&
            k !==
              (k =
                Gt("cgs_article_reader_issue_banner_published_on", {
                  releaseDate: $t(e[1].issueBanner.publicationDate)
                    .locale(e[0].language)
                    .format("dddd LL"),
                }) + "") &&
            Ae(_, k),
          2 & t && m !== (m = e[1].issueBanner.link) && ke(h, "href", m),
          2 & t && b !== (b = e[1].issueBanner.link) && ke(v, "href", b));
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function wo(e) {
    let t,
      r = e[0].issueBanner.enabled && e[1].issueBanner && bo(e);
    return {
      c() {
        (r && r.c(), (t = $e()));
      },
      l(e) {
        (r && r.l(e), (t = $e()));
      },
      m(e, n) {
        (r && r.m(e, n), _e(e, t, n));
      },
      p(e, [n]) {
        e[0].issueBanner.enabled && e[1].issueBanner
          ? r
            ? r.p(e, n)
            : ((r = bo(e)), r.c(), r.m(t.parentNode, t))
          : r && (r.d(1), (r = null));
      },
      i: q,
      o: q,
      d(e) {
        (r && r.d(e), e && fe(t));
      },
    };
  }
  function yo(e, t, r) {
    let n, i;
    return (
      Q(e, Et, (e) => r(0, (n = e))),
      Q(e, xt, (e) => r(1, (i = e))),
      [n, i]
    );
  }
  class ko extends ht {
    constructor(e) {
      (super(), ft(this, e, yo, wo, Z, {}));
    }
  }
  function Co(e, t, r) {
    const n = e.slice();
    return ((n[1] = t[r]), n);
  }
  function Eo(e) {
    let t,
      r = e[0].notes,
      n = [];
    for (let t = 0; t < r.length; t += 1) n[t] = xo(Co(e, r, t));
    return {
      c() {
        t = pe("p");
        for (let e = 0; e < n.length; e += 1) n[e].c();
        this.h();
      },
      l(e) {
        t = Te(e, "P", { class: !0 });
        var r = Ce(t);
        for (let e = 0; e < n.length; e += 1) n[e].l(r);
        (r.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "ac-article-notes svelte-1xcweza");
      },
      m(e, r) {
        _e(e, t, r);
        for (let e = 0; e < n.length; e += 1) n[e] && n[e].m(t, null);
      },
      p(e, i) {
        if (1 & i) {
          let a;
          for (r = e[0].notes, a = 0; a < r.length; a += 1) {
            const s = Co(e, r, a);
            n[a] ? n[a].p(s, i) : ((n[a] = xo(s)), n[a].c(), n[a].m(t, null));
          }
          for (; a < n.length; a += 1) n[a].d(1);
          n.length = r.length;
        }
      },
      d(e) {
        (e && fe(t), he(n, e));
      },
    };
  }
  function xo(e) {
    let t,
      r = e[1] + "";
    return {
      c() {
        ((t = pe("p")), this.h());
      },
      l(e) {
        ((t = Te(e, "P", { class: !0 })), Ce(t).forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "svelte-1xcweza");
      },
      m(e, n) {
        (_e(e, t, n), (t.innerHTML = r));
      },
      p(e, n) {
        1 & n && r !== (r = e[1] + "") && (t.innerHTML = r);
      },
      d(e) {
        e && fe(t);
      },
    };
  }
  function Mo(e) {
    let t,
      r = e[0].notes && e[0].notes.length > 0 && Eo(e);
    return {
      c() {
        (r && r.c(), (t = $e()));
      },
      l(e) {
        (r && r.l(e), (t = $e()));
      },
      m(e, n) {
        (r && r.m(e, n), _e(e, t, n));
      },
      p(e, [n]) {
        e[0].notes && e[0].notes.length > 0
          ? r
            ? r.p(e, n)
            : ((r = Eo(e)), r.c(), r.m(t.parentNode, t))
          : r && (r.d(1), (r = null));
      },
      i: q,
      o: q,
      d(e) {
        (r && r.d(e), e && fe(t));
      },
    };
  }
  function To(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class Do extends ht {
    constructor(e) {
      (super(), ft(this, e, To, Mo, Z, {}));
    }
  }
  function Lo(e) {
    let t, r, n, i, a, s, o, c, l, u, d, _, f;
    return (
      (t = new oo({})),
      (n = new mo({})),
      (a = new $o({})),
      (o = new _o({})),
      (u = new no({})),
      (_ = new Qs({})),
      {
        c() {
          (ct(t.$$.fragment),
            (r = ve()),
            ct(n.$$.fragment),
            (i = ve()),
            ct(a.$$.fragment),
            (s = ve()),
            ct(o.$$.fragment),
            (c = ve()),
            (l = pe("div")),
            ct(u.$$.fragment),
            (d = ve()),
            ct(_.$$.fragment),
            this.h());
        },
        l(e) {
          (lt(t.$$.fragment, e),
            (r = Se(e)),
            lt(n.$$.fragment, e),
            (i = Se(e)),
            lt(a.$$.fragment, e),
            (s = Se(e)),
            lt(o.$$.fragment, e),
            (c = Se(e)),
            (l = Te(e, "DIV", { class: !0 })));
          var f = Ce(l);
          (lt(u.$$.fragment, f),
            (d = Se(f)),
            lt(_.$$.fragment, f),
            f.forEach(fe),
            this.h());
        },
        h() {
          ke(l, "class", "py-2");
        },
        m(e, h) {
          (ut(t, e, h),
            _e(e, r, h),
            ut(n, e, h),
            _e(e, i, h),
            ut(a, e, h),
            _e(e, s, h),
            ut(o, e, h),
            _e(e, c, h),
            _e(e, l, h),
            ut(u, l, null),
            ue(l, d),
            ut(_, l, null),
            (f = !0));
        },
        p: q,
        i(e) {
          f ||
            (st(t.$$.fragment, e),
            st(n.$$.fragment, e),
            st(a.$$.fragment, e),
            st(o.$$.fragment, e),
            st(u.$$.fragment, e),
            st(_.$$.fragment, e),
            (f = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e),
            ot(n.$$.fragment, e),
            ot(a.$$.fragment, e),
            ot(o.$$.fragment, e),
            ot(u.$$.fragment, e),
            ot(_.$$.fragment, e),
            (f = !1));
        },
        d(e) {
          (dt(t, e),
            e && fe(r),
            dt(n, e),
            e && fe(i),
            dt(a, e),
            e && fe(s),
            dt(o, e),
            e && fe(c),
            e && fe(l),
            dt(u),
            dt(_));
        },
      }
    );
  }
  function So(e) {
    let t, r;
    return (
      (t = new Xa({
        props: {
          src: e[0].primeImage.url,
          width: e[0].primeImage.width,
          caption: e[0].primeImage.caption,
          credit: e[0].primeImage.credit,
          withWrapper: !0,
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (1 & r && (n.src = e[0].primeImage.url),
            1 & r && (n.width = e[0].primeImage.width),
            1 & r && (n.caption = e[0].primeImage.caption),
            1 & r && (n.credit = e[0].primeImage.credit),
            t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Io(e) {
    let t, r;
    return (
      (t = new Xa({
        props: {
          src: e[0].primeImage.url,
          width: e[0].primeImage.width,
          caption: e[0].primeImage.caption,
          credit: e[0].primeImage.credit,
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (1 & r && (n.src = e[0].primeImage.url),
            1 & r && (n.width = e[0].primeImage.width),
            1 & r && (n.caption = e[0].primeImage.caption),
            1 & r && (n.credit = e[0].primeImage.credit),
            t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function jo(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o,
      c = e[0].primeImage && e[0].primeImage.width < 320 && Io(e);
    return (
      (r = new ko({})),
      (i = new Zs({})),
      (s = new Do({})),
      {
        c() {
          (c && c.c(),
            (t = ve()),
            ct(r.$$.fragment),
            (n = ve()),
            ct(i.$$.fragment),
            (a = ve()),
            ct(s.$$.fragment));
        },
        l(e) {
          (c && c.l(e),
            (t = Se(e)),
            lt(r.$$.fragment, e),
            (n = Se(e)),
            lt(i.$$.fragment, e),
            (a = Se(e)),
            lt(s.$$.fragment, e));
        },
        m(e, l) {
          (c && c.m(e, l),
            _e(e, t, l),
            ut(r, e, l),
            _e(e, n, l),
            ut(i, e, l),
            _e(e, a, l),
            ut(s, e, l),
            (o = !0));
        },
        p(e, r) {
          e[0].primeImage && e[0].primeImage.width < 320
            ? c
              ? (c.p(e, r), 1 & r && st(c, 1))
              : ((c = Io(e)), c.c(), st(c, 1), c.m(t.parentNode, t))
            : c &&
              (it(),
              ot(c, 1, 1, () => {
                c = null;
              }),
              at());
        },
        i(e) {
          o ||
            (st(c),
            st(r.$$.fragment, e),
            st(i.$$.fragment, e),
            st(s.$$.fragment, e),
            (o = !0));
        },
        o(e) {
          (ot(c),
            ot(r.$$.fragment, e),
            ot(i.$$.fragment, e),
            ot(s.$$.fragment, e),
            (o = !1));
        },
        d(e) {
          (c && c.d(e),
            e && fe(t),
            dt(r, e),
            e && fe(n),
            dt(i, e),
            e && fe(a),
            dt(s, e));
        },
      }
    );
  }
  function Ao(e) {
    let t, r, n, i, a, s;
    r = new qa({ props: { $$slots: { default: [Lo] }, $$scope: { ctx: e } } });
    let o = e[0].primeImage && e[0].primeImage.width >= 320 && So(e);
    return (
      (a = new qa({
        props: { $$slots: { default: [jo] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ((t = pe("div")),
            ct(r.$$.fragment),
            (n = ve()),
            o && o.c(),
            (i = ve()),
            ct(a.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var s = Ce(t);
          (lt(r.$$.fragment, s),
            (n = Se(s)),
            o && o.l(s),
            (i = Se(s)),
            lt(a.$$.fragment, s),
            s.forEach(fe),
            this.h());
        },
        h() {
          ke(t, "class", "ac-template-default svelte-q6okoz");
        },
        m(e, c) {
          (_e(e, t, c),
            ut(r, t, null),
            ue(t, n),
            o && o.m(t, null),
            ue(t, i),
            ut(a, t, null),
            (s = !0));
        },
        p(e, [n]) {
          const s = {};
          (2 & n && (s.$$scope = { dirty: n, ctx: e }),
            r.$set(s),
            e[0].primeImage && e[0].primeImage.width >= 320
              ? o
                ? (o.p(e, n), 1 & n && st(o, 1))
                : ((o = So(e)), o.c(), st(o, 1), o.m(t, i))
              : o &&
                (it(),
                ot(o, 1, 1, () => {
                  o = null;
                }),
                at()));
          const c = {};
          (3 & n && (c.$$scope = { dirty: n, ctx: e }), a.$set(c));
        },
        i(e) {
          s || (st(r.$$.fragment, e), st(o), st(a.$$.fragment, e), (s = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), ot(o), ot(a.$$.fragment, e), (s = !1));
        },
        d(e) {
          (e && fe(t), dt(r), o && o.d(), dt(a));
        },
      }
    );
  }
  function zo(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class Yo extends ht {
    constructor(e) {
      (super(), ft(this, e, zo, Ao, Z, {}));
    }
  }
  function Oo(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", {
          d: !0,
          stroke: !0,
          "stroke-width": !0,
          "stroke-linecap": !0,
          "stroke-linejoin": !0,
        })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "d", "M1.58865 1.7135L7.4242 7.01854L13.2597 1.7135"),
          ke(r, "stroke", "currentColor"),
          ke(r, "stroke-width", "1.80371"),
          ke(r, "stroke-linecap", "round"),
          ke(r, "stroke-linejoin", "round"),
          ke(t, "class", "ac-icon-arrow-bottom svelte-dymua4"),
          ke(t, "width", "15"),
          ke(t, "height", "8"),
          ke(t, "viewBox", "0 0 15 8"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Ho(e) {
    return [];
  }
  class Vo extends ht {
    constructor(e) {
      (super(), ft(this, e, Ho, Oo, Z, {}));
    }
  }
  function Po(e) {
    let t, r, n, i, a, s, o, c, l, u, d, _, f, h, p;
    return (
      (t = new oo({})),
      (n = new mo({})),
      (a = new $o({})),
      (o = new _o({})),
      (u = new no({})),
      (_ = new Qs({})),
      (h = new Vo({})),
      {
        c() {
          (ct(t.$$.fragment),
            (r = ve()),
            ct(n.$$.fragment),
            (i = ve()),
            ct(a.$$.fragment),
            (s = ve()),
            ct(o.$$.fragment),
            (c = ve()),
            (l = pe("div")),
            ct(u.$$.fragment),
            (d = ve()),
            ct(_.$$.fragment),
            (f = ve()),
            ct(h.$$.fragment),
            this.h());
        },
        l(e) {
          (lt(t.$$.fragment, e),
            (r = Se(e)),
            lt(n.$$.fragment, e),
            (i = Se(e)),
            lt(a.$$.fragment, e),
            (s = Se(e)),
            lt(o.$$.fragment, e),
            (c = Se(e)),
            (l = Te(e, "DIV", { class: !0 })));
          var p = Ce(l);
          (lt(u.$$.fragment, p),
            (d = Se(p)),
            lt(_.$$.fragment, p),
            p.forEach(fe),
            (f = Se(e)),
            lt(h.$$.fragment, e),
            this.h());
        },
        h() {
          ke(l, "class", "py-2");
        },
        m(e, m) {
          (ut(t, e, m),
            _e(e, r, m),
            ut(n, e, m),
            _e(e, i, m),
            ut(a, e, m),
            _e(e, s, m),
            ut(o, e, m),
            _e(e, c, m),
            _e(e, l, m),
            ut(u, l, null),
            ue(l, d),
            ut(_, l, null),
            _e(e, f, m),
            ut(h, e, m),
            (p = !0));
        },
        p: q,
        i(e) {
          p ||
            (st(t.$$.fragment, e),
            st(n.$$.fragment, e),
            st(a.$$.fragment, e),
            st(o.$$.fragment, e),
            st(u.$$.fragment, e),
            st(_.$$.fragment, e),
            st(h.$$.fragment, e),
            (p = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e),
            ot(n.$$.fragment, e),
            ot(a.$$.fragment, e),
            ot(o.$$.fragment, e),
            ot(u.$$.fragment, e),
            ot(_.$$.fragment, e),
            ot(h.$$.fragment, e),
            (p = !1));
        },
        d(e) {
          (dt(t, e),
            e && fe(r),
            dt(n, e),
            e && fe(i),
            dt(a, e),
            e && fe(s),
            dt(o, e),
            e && fe(c),
            e && fe(l),
            dt(u),
            dt(_),
            e && fe(f),
            dt(h, e));
        },
      }
    );
  }
  function Bo(e) {
    let t, r;
    return (
      (t = new Pa({
        props: {
          caption: e[0].primeImage?.caption,
          credit: e[0].primeImage?.credit,
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (1 & r && (n.caption = e[0].primeImage?.caption),
            1 & r && (n.credit = e[0].primeImage?.credit),
            t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function No(e) {
    let t, r, n, i, a, s;
    return (
      (t = new ko({})),
      (n = new Zs({})),
      (a = new Do({})),
      {
        c() {
          (ct(t.$$.fragment),
            (r = ve()),
            ct(n.$$.fragment),
            (i = ve()),
            ct(a.$$.fragment));
        },
        l(e) {
          (lt(t.$$.fragment, e),
            (r = Se(e)),
            lt(n.$$.fragment, e),
            (i = Se(e)),
            lt(a.$$.fragment, e));
        },
        m(e, o) {
          (ut(t, e, o),
            _e(e, r, o),
            ut(n, e, o),
            _e(e, i, o),
            ut(a, e, o),
            (s = !0));
        },
        i(e) {
          s ||
            (st(t.$$.fragment, e),
            st(n.$$.fragment, e),
            st(a.$$.fragment, e),
            (s = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e),
            ot(n.$$.fragment, e),
            ot(a.$$.fragment, e),
            (s = !1));
        },
        d(e) {
          (dt(t, e), e && fe(r), dt(n, e), e && fe(i), dt(a, e));
        },
      }
    );
  }
  function qo(e) {
    let t, r, n, i, a, s, o;
    n = new qa({ props: { $$slots: { default: [Po] }, $$scope: { ctx: e } } });
    let c = (e[0].primeImage?.caption || e[0].primeImage?.credit) && Bo(e);
    return (
      (s = new qa({
        props: { $$slots: { default: [No] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ((t = pe("div")),
            (r = pe("div")),
            ct(n.$$.fragment),
            (i = ve()),
            c && c.c(),
            (a = ve()),
            ct(s.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var o = Ce(t);
          r = Te(o, "DIV", { class: !0, style: !0 });
          var l = Ce(r);
          (lt(n.$$.fragment, l),
            l.forEach(fe),
            (i = Se(o)),
            c && c.l(o),
            (a = Se(o)),
            lt(s.$$.fragment, o),
            o.forEach(fe),
            this.h());
        },
        h() {
          (ke(r, "class", "ac-template-fullheight-hero svelte-9nxl8w"),
            ze(r, "background-image", "url(" + e[0].primeImage?.url + ")"),
            ke(t, "class", "ac-template-fullheight svelte-9nxl8w"));
        },
        m(e, l) {
          (_e(e, t, l),
            ue(t, r),
            ut(n, r, null),
            ue(t, i),
            c && c.m(t, null),
            ue(t, a),
            ut(s, t, null),
            (o = !0));
        },
        p(e, [i]) {
          const l = {};
          (2 & i && (l.$$scope = { dirty: i, ctx: e }),
            n.$set(l),
            (!o || 1 & i) &&
              ze(r, "background-image", "url(" + e[0].primeImage?.url + ")"),
            e[0].primeImage?.caption || e[0].primeImage?.credit
              ? c
                ? (c.p(e, i), 1 & i && st(c, 1))
                : ((c = Bo(e)), c.c(), st(c, 1), c.m(t, a))
              : c &&
                (it(),
                ot(c, 1, 1, () => {
                  c = null;
                }),
                at()));
          const u = {};
          (2 & i && (u.$$scope = { dirty: i, ctx: e }), s.$set(u));
        },
        i(e) {
          o || (st(n.$$.fragment, e), st(c), st(s.$$.fragment, e), (o = !0));
        },
        o(e) {
          (ot(n.$$.fragment, e), ot(c), ot(s.$$.fragment, e), (o = !1));
        },
        d(e) {
          (e && fe(t), dt(n), c && c.d(), dt(s));
        },
      }
    );
  }
  function Fo(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class Ro extends ht {
    constructor(e) {
      (super(), ft(this, e, Fo, qo, Z, {}));
    }
  }
  function Uo(e) {
    let t, r;
    return (
      (t = new Pa({
        props: {
          caption: e[0].primeImage?.caption,
          credit: e[0].primeImage?.credit,
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (1 & r && (n.caption = e[0].primeImage?.caption),
            1 & r && (n.credit = e[0].primeImage?.credit),
            t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Wo(e) {
    let t, r, n, i, a, s, o, c, l, u, d, _, f;
    return (
      (t = new oo({})),
      (n = new mo({})),
      (a = new $o({})),
      (o = new _o({})),
      (u = new no({})),
      (_ = new Qs({})),
      {
        c() {
          (ct(t.$$.fragment),
            (r = ve()),
            ct(n.$$.fragment),
            (i = ve()),
            ct(a.$$.fragment),
            (s = ve()),
            ct(o.$$.fragment),
            (c = ve()),
            (l = pe("div")),
            ct(u.$$.fragment),
            (d = ve()),
            ct(_.$$.fragment),
            this.h());
        },
        l(e) {
          (lt(t.$$.fragment, e),
            (r = Se(e)),
            lt(n.$$.fragment, e),
            (i = Se(e)),
            lt(a.$$.fragment, e),
            (s = Se(e)),
            lt(o.$$.fragment, e),
            (c = Se(e)),
            (l = Te(e, "DIV", { class: !0 })));
          var f = Ce(l);
          (lt(u.$$.fragment, f),
            (d = Se(f)),
            lt(_.$$.fragment, f),
            f.forEach(fe),
            this.h());
        },
        h() {
          ke(l, "class", "py-2");
        },
        m(e, h) {
          (ut(t, e, h),
            _e(e, r, h),
            ut(n, e, h),
            _e(e, i, h),
            ut(a, e, h),
            _e(e, s, h),
            ut(o, e, h),
            _e(e, c, h),
            _e(e, l, h),
            ut(u, l, null),
            ue(l, d),
            ut(_, l, null),
            (f = !0));
        },
        p: q,
        i(e) {
          f ||
            (st(t.$$.fragment, e),
            st(n.$$.fragment, e),
            st(a.$$.fragment, e),
            st(o.$$.fragment, e),
            st(u.$$.fragment, e),
            st(_.$$.fragment, e),
            (f = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e),
            ot(n.$$.fragment, e),
            ot(a.$$.fragment, e),
            ot(o.$$.fragment, e),
            ot(u.$$.fragment, e),
            ot(_.$$.fragment, e),
            (f = !1));
        },
        d(e) {
          (dt(t, e),
            e && fe(r),
            dt(n, e),
            e && fe(i),
            dt(a, e),
            e && fe(s),
            dt(o, e),
            e && fe(c),
            e && fe(l),
            dt(u),
            dt(_));
        },
      }
    );
  }
  function Zo(e) {
    let t, r;
    return (
      (t = new Xa({
        props: {
          src: e[0].primeImage.url,
          width: e[0].primeImage.width,
          caption: e[0].primeImage.caption,
          credit: e[0].primeImage.credit,
          withWrapper: !0,
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (1 & r && (n.src = e[0].primeImage.url),
            1 & r && (n.width = e[0].primeImage.width),
            1 & r && (n.caption = e[0].primeImage.caption),
            1 & r && (n.credit = e[0].primeImage.credit),
            t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Go(e) {
    let t, r, n, i, a, s;
    return (
      (t = new ko({})),
      (n = new Zs({})),
      (a = new Do({})),
      {
        c() {
          (ct(t.$$.fragment),
            (r = ve()),
            ct(n.$$.fragment),
            (i = ve()),
            ct(a.$$.fragment));
        },
        l(e) {
          (lt(t.$$.fragment, e),
            (r = Se(e)),
            lt(n.$$.fragment, e),
            (i = Se(e)),
            lt(a.$$.fragment, e));
        },
        m(e, o) {
          (ut(t, e, o),
            _e(e, r, o),
            ut(n, e, o),
            _e(e, i, o),
            ut(a, e, o),
            (s = !0));
        },
        i(e) {
          s ||
            (st(t.$$.fragment, e),
            st(n.$$.fragment, e),
            st(a.$$.fragment, e),
            (s = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e),
            ot(n.$$.fragment, e),
            ot(a.$$.fragment, e),
            (s = !1));
        },
        d(e) {
          (dt(t, e), e && fe(r), dt(n, e), e && fe(i), dt(a, e));
        },
      }
    );
  }
  function Xo(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o,
      c,
      l,
      u,
      d = (e[0].primeImage?.caption || e[0].primeImage?.credit) && Uo(e);
    s = new qa({ props: { $$slots: { default: [Wo] }, $$scope: { ctx: e } } });
    let _ = e[0].primeImage && Zo(e);
    return (
      (l = new qa({
        props: { $$slots: { default: [Go] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ((t = pe("div")),
            (r = pe("div")),
            (n = pe("div")),
            d && d.c(),
            (i = ve()),
            (a = pe("div")),
            ct(s.$$.fragment),
            (o = ve()),
            _ && _.c(),
            (c = ve()),
            ct(l.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var u = Ce(t);
          r = Te(u, "DIV", { class: !0 });
          var f = Ce(r);
          n = Te(f, "DIV", { class: !0, style: !0 });
          var h = Ce(n);
          (d && d.l(h),
            h.forEach(fe),
            (i = Se(f)),
            (a = Te(f, "DIV", { class: !0 })));
          var p = Ce(a);
          (lt(s.$$.fragment, p),
            p.forEach(fe),
            f.forEach(fe),
            (o = Se(u)),
            _ && _.l(u),
            (c = Se(u)),
            lt(l.$$.fragment, u),
            u.forEach(fe),
            this.h());
        },
        h() {
          (ke(n, "class", "ac-template-halfwidth-hero-left svelte-1pfhf7a"),
            ze(n, "background-image", "url(" + e[0].primeImage?.url + ")"),
            ke(a, "class", "ac-template-halfwidth-hero-right svelte-1pfhf7a"),
            ke(r, "class", "ac-template-halfwidth-hero svelte-1pfhf7a"),
            ke(t, "class", "ac-template-halfwidth svelte-1pfhf7a"));
        },
        m(e, f) {
          (_e(e, t, f),
            ue(t, r),
            ue(r, n),
            d && d.m(n, null),
            ue(r, i),
            ue(r, a),
            ut(s, a, null),
            ue(t, o),
            _ && _.m(t, null),
            ue(t, c),
            ut(l, t, null),
            (u = !0));
        },
        p(e, [r]) {
          (e[0].primeImage?.caption || e[0].primeImage?.credit
            ? d
              ? (d.p(e, r), 1 & r && st(d, 1))
              : ((d = Uo(e)), d.c(), st(d, 1), d.m(n, null))
            : d &&
              (it(),
              ot(d, 1, 1, () => {
                d = null;
              }),
              at()),
            (!u || 1 & r) &&
              ze(n, "background-image", "url(" + e[0].primeImage?.url + ")"));
          const i = {};
          (2 & r && (i.$$scope = { dirty: r, ctx: e }),
            s.$set(i),
            e[0].primeImage
              ? _
                ? (_.p(e, r), 1 & r && st(_, 1))
                : ((_ = Zo(e)), _.c(), st(_, 1), _.m(t, c))
              : _ &&
                (it(),
                ot(_, 1, 1, () => {
                  _ = null;
                }),
                at()));
          const a = {};
          (2 & r && (a.$$scope = { dirty: r, ctx: e }), l.$set(a));
        },
        i(e) {
          u ||
            (st(d),
            st(s.$$.fragment, e),
            st(_),
            st(l.$$.fragment, e),
            (u = !0));
        },
        o(e) {
          (ot(d), ot(s.$$.fragment, e), ot(_), ot(l.$$.fragment, e), (u = !1));
        },
        d(e) {
          (e && fe(t), d && d.d(), dt(s), _ && _.d(), dt(l));
        },
      }
    );
  }
  function Jo(e, t, r) {
    let n;
    return (Q(e, xt, (e) => r(0, (n = e))), [n]);
  }
  class Ko extends ht {
    constructor(e) {
      (super(), ft(this, e, Jo, Xo, Z, {}));
    }
  }
  function Qo(e) {
    let t, r;
    return (
      (t = new Ar({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function ec(e) {
    let t, r, n, i, a, s, o, c;
    t = new Sa({ props: { direction: "left" } });
    const l = [ac, ic, nc, rc],
      u = [];
    function d(e, t) {
      return "default" === e[4].template
        ? 0
        : "advertisement" === e[4].template
          ? 1
          : "full-height" === e[4].template
            ? 2
            : "half-width" === e[4].template
              ? 3
              : -1;
    }
    return (
      ~(i = d(e)) && (a = u[i] = l[i](e)),
      (o = new Sa({ props: { direction: "right" } })),
      {
        c() {
          (ct(t.$$.fragment),
            (r = ve()),
            (n = pe("div")),
            a && a.c(),
            (s = ve()),
            ct(o.$$.fragment),
            this.h());
        },
        l(e) {
          (lt(t.$$.fragment, e),
            (r = Se(e)),
            (n = Te(e, "DIV", { class: !0 })));
          var i = Ce(n);
          (a && a.l(i),
            i.forEach(fe),
            (s = Se(e)),
            lt(o.$$.fragment, e),
            this.h());
        },
        h() {
          (ke(n, "class", "ac-article-template svelte-1evajnu"),
            Ye(n, "ac-article-template-select", e[3].allowTextSelection));
        },
        m(e, a) {
          (ut(t, e, a),
            _e(e, r, a),
            _e(e, n, a),
            ~i && u[i].m(n, null),
            _e(e, s, a),
            ut(o, e, a),
            (c = !0));
        },
        p(e, t) {
          let r = i;
          ((i = d(e)),
            i !== r &&
              (a &&
                (it(),
                ot(u[r], 1, 1, () => {
                  u[r] = null;
                }),
                at()),
              ~i
                ? ((a = u[i]),
                  a || ((a = u[i] = l[i](e)), a.c()),
                  st(a, 1),
                  a.m(n, null))
                : (a = null)),
            (!c || 8 & t) &&
              Ye(n, "ac-article-template-select", e[3].allowTextSelection));
        },
        i(e) {
          c || (st(t.$$.fragment, e), st(a), st(o.$$.fragment, e), (c = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), ot(a), ot(o.$$.fragment, e), (c = !1));
        },
        d(e) {
          (dt(t, e),
            e && fe(r),
            e && fe(n),
            ~i && u[i].d(),
            e && fe(s),
            dt(o, e));
        },
      }
    );
  }
  function tc(e) {
    let t, r;
    return (
      (t = new Pr({ props: { onTryAgain: e[10], onClose: e[3].closeButton } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        p(e, r) {
          const n = {};
          (8 & r && (n.onClose = e[3].closeButton), t.$set(n));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function rc(e) {
    let t, r;
    return (
      (t = new Ko({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function nc(e) {
    let t, r;
    return (
      (t = new Ro({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function ic(e) {
    let t, r;
    return (
      (t = new za({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function ac(e) {
    let t, r;
    return (
      (t = new Yo({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function sc(e) {
    let t, r, n, i, a, s, o, c, l, u, d, _;
    ((n = new fa({})), (a = new qr({ props: { value: e[1], total: e[2] } })));
    let f = e[5] && Qo();
    const h = [tc, ec],
      p = [];
    function m(e, t) {
      return e[6] ? 0 : e[7] ? 1 : -1;
    }
    return (
      ~(c = m(e)) && (l = p[c] = h[c](e)),
      {
        c() {
          ((t = pe("div")),
            (r = pe("div")),
            ct(n.$$.fragment),
            (i = ve()),
            ct(a.$$.fragment),
            (s = ve()),
            f && f.c(),
            (o = ve()),
            l && l.c(),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var c = Ce(t);
          r = Te(c, "DIV", { class: !0 });
          var u = Ce(r);
          (lt(n.$$.fragment, u),
            (i = Se(u)),
            lt(a.$$.fragment, u),
            u.forEach(fe),
            (s = Se(c)),
            f && f.l(c),
            (o = Se(c)),
            l && l.l(c),
            c.forEach(fe),
            this.h());
        },
        h() {
          (ke(r, "class", "ac-article-header svelte-1evajnu"),
            ke(t, "class", "ac-article svelte-1evajnu"));
        },
        m(l, h) {
          var m;
          (_e(l, t, h),
            ue(t, r),
            ut(n, r, null),
            ue(r, i),
            ut(a, r, null),
            e[11](r),
            ue(t, s),
            f && f.m(t, null),
            ue(t, o),
            ~c && p[c].m(t, null),
            (u = !0),
            d ||
              ((_ = [
                be(t, "swipeleft", e[8]),
                be(t, "swiperight", e[9]),
                ((m = Ot.swipe.call(null, t)),
                m && W(m.destroy) ? m.destroy : q),
              ]),
              (d = !0)));
        },
        p(e, [r]) {
          const n = {};
          (2 & r && (n.value = e[1]),
            4 & r && (n.total = e[2]),
            a.$set(n),
            e[5]
              ? f
                ? 32 & r && st(f, 1)
                : ((f = Qo()), f.c(), st(f, 1), f.m(t, o))
              : f &&
                (it(),
                ot(f, 1, 1, () => {
                  f = null;
                }),
                at()));
          let i = c;
          ((c = m(e)),
            c === i
              ? ~c && p[c].p(e, r)
              : (l &&
                  (it(),
                  ot(p[i], 1, 1, () => {
                    p[i] = null;
                  }),
                  at()),
                ~c
                  ? ((l = p[c]),
                    l ? l.p(e, r) : ((l = p[c] = h[c](e)), l.c()),
                    st(l, 1),
                    l.m(t, null))
                  : (l = null)));
        },
        i(e) {
          u ||
            (st(n.$$.fragment, e),
            st(a.$$.fragment, e),
            st(f),
            st(l),
            (u = !0));
        },
        o(e) {
          (ot(n.$$.fragment, e), ot(a.$$.fragment, e), ot(f), ot(l), (u = !1));
        },
        d(r) {
          (r && fe(t),
            dt(n),
            dt(a),
            e[11](null),
            f && f.d(),
            ~c && p[c].d(),
            (d = !1),
            U(_));
        },
      }
    );
  }
  function oc(e, t, r) {
    let n, i, a, s, o, c, l, u;
    (Q(e, Et, (e) => r(3, (n = e))),
      Q(e, xt, (e) => r(4, (i = e))),
      Q(e, Mt, (e) => r(17, (a = e))),
      Q(e, At, (e) => r(18, (s = e))),
      Q(e, It, (e) => r(5, (o = e))),
      Q(e, Lt, (e) => r(6, (c = e))),
      Q(e, St, (e) => r(7, (l = e))));
    let d = 0,
      _ = 1;
    const f =
      "body" !== n.container.tagName.toLowerCase() ? n.container : window;
    let h = 0,
      p = "down",
      m = "down",
      g = 0,
      v = 0;
    function $() {
      (n.target.scrollHeight > 0 &&
        (r(
          1,
          (d = n.container.scrollTop || document.documentElement.scrollTop),
        ),
        r(
          2,
          (_ =
            n.target.scrollHeight - document.documentElement.clientHeight || 1),
        )),
        (g = n.container.scrollTop || document.documentElement.scrollTop),
        (p = g > v ? "down" : "up"),
        p !== m && (h = 0),
        (h += g - v));
      const e =
        g <
        5 *
          parseInt(
            window
              .getComputedStyle(document.documentElement)
              .getPropertyValue("font-size"),
          );
      (h > 100
        ? r(0, (u.style.transform = "translateY(-5rem)"), u)
        : (e || h < -100) && r(0, (u.style.transform = "translateY(0)"), u),
        (m = p),
        (v = g));
    }
    const b = At.subscribe(() => {
        ((n.container.scrollTop
          ? n.container
          : document.documentElement
        ).scrollTo({ top: 0 }),
          zn(),
          nr(),
          rr(),
          window.addEventListener("pagehide", nr),
          document.addEventListener("visibilitychange", ir));
      }),
      w = xt.subscribe(() => {
        i && (n.onArticleMounted(s, i, a), n._debug && console.log(i));
      });
    return (
      Ne(() => {
        "function" == typeof n.customScrollHandler
          ? n.customScrollHandler()
          : f.addEventListener("scroll", $);
      }),
      qe(() => {
        (w(),
          b(),
          nr(),
          window.removeEventListener("pagehide", nr),
          document.removeEventListener("visibilitychange", ir),
          "function" != typeof n.customScrollHandler &&
            f.removeEventListener("scroll", $));
      }),
      [
        u,
        d,
        _,
        n,
        i,
        o,
        c,
        l,
        function () {
          Pn();
        },
        function () {
          Bn();
        },
        function () {
          zn();
        },
        function (e) {
          Ue[e ? "unshift" : "push"](() => {
            ((u = e), r(0, u));
          });
        },
      ]
    );
  }
  class cc extends ht {
    constructor(e) {
      (super(), ft(this, e, oc, sc, Z, {}));
    }
  }
  var lc = { "text/plain": "Text", "text/html": "Url", default: "Text" };
  var uc = function (e, t) {
    var r,
      n,
      i,
      a,
      s,
      o,
      c = !1;
    (t || (t = {}), (r = t.debug || !1));
    try {
      if (
        ((i = (function () {
          var e = document.getSelection();
          if (!e.rangeCount) return function () {};
          for (
            var t = document.activeElement, r = [], n = 0;
            n < e.rangeCount;
            n++
          )
            r.push(e.getRangeAt(n));
          switch (t.tagName.toUpperCase()) {
            case "INPUT":
            case "TEXTAREA":
              t.blur();
              break;
            default:
              t = null;
          }
          return (
            e.removeAllRanges(),
            function () {
              ("Caret" === e.type && e.removeAllRanges(),
                e.rangeCount ||
                  r.forEach(function (t) {
                    e.addRange(t);
                  }),
                t && t.focus());
            }
          );
        })()),
        (a = document.createRange()),
        (s = document.getSelection()),
        ((o = document.createElement("span")).textContent = e),
        (o.ariaHidden = "true"),
        (o.style.all = "unset"),
        (o.style.position = "fixed"),
        (o.style.top = 0),
        (o.style.clip = "rect(0, 0, 0, 0)"),
        (o.style.whiteSpace = "pre"),
        (o.style.webkitUserSelect = "text"),
        (o.style.MozUserSelect = "text"),
        (o.style.msUserSelect = "text"),
        (o.style.userSelect = "text"),
        o.addEventListener("copy", function (n) {
          if ((n.stopPropagation(), t.format))
            if ((n.preventDefault(), void 0 === n.clipboardData)) {
              (r && console.warn("unable to use e.clipboardData"),
                r && console.warn("trying IE specific stuff"),
                window.clipboardData.clearData());
              var i = lc[t.format] || lc.default;
              window.clipboardData.setData(i, e);
            } else
              (n.clipboardData.clearData(),
                n.clipboardData.setData(t.format, e));
          t.onCopy && (n.preventDefault(), t.onCopy(n.clipboardData));
        }),
        document.body.appendChild(o),
        a.selectNodeContents(o),
        s.addRange(a),
        !document.execCommand("copy"))
      )
        throw new Error("copy command was unsuccessful");
      c = !0;
    } catch (i) {
      (r && console.error("unable to copy using execCommand: ", i),
        r && console.warn("trying IE specific stuff"));
      try {
        (window.clipboardData.setData(t.format || "text", e),
          t.onCopy && t.onCopy(window.clipboardData),
          (c = !0));
      } catch (i) {
        (r && console.error("unable to copy using clipboardData: ", i),
          r && console.error("falling back to prompt"),
          (n = (function (e) {
            var t =
              (/mac os x/i.test(navigator.userAgent) ? "⌘" : "Ctrl") + "+C";
            return e.replace(/#{\s*key\s*}/g, t);
          })("message" in t ? t.message : "Copy to clipboard: #{key}, Enter")),
          window.prompt(n, e));
      }
    } finally {
      (s &&
        ("function" == typeof s.removeRange
          ? s.removeRange(a)
          : s.removeAllRanges()),
        o && document.body.removeChild(o),
        i());
    }
    return c;
  };
  function dc(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", {
          d: !0,
          stroke: !0,
          "stroke-width": !0,
          "stroke-linecap": !0,
          "stroke-linejoin": !0,
        })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "d", "M1.5 9L7 13.5L14.5 2.5"),
          ke(r, "stroke", "currentColor"),
          ke(r, "stroke-width", "2.33422"),
          ke(r, "stroke-linecap", "round"),
          ke(r, "stroke-linejoin", "round"),
          ke(t, "class", "ac-icon-check svelte-1j56clb"),
          ke(t, "width", "16"),
          ke(t, "height", "16"),
          ke(t, "viewBox", "0 0 16 16"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function _c(e) {
    return [];
  }
  class fc extends ht {
    constructor(e) {
      (super(), ft(this, e, _c, dc, Z, {}));
    }
  }
  function hc(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(r, "fill-rule", "evenodd"),
          ke(r, "clip-rule", "evenodd"),
          ke(
            r,
            "d",
            "M3.86108 3.08252C2.19544 3.08252 0.796875 4.33773 0.796875 5.90405V17.1217C0.796875 18.6636 2.19679 19.9175 3.86108 19.9175H21.1672C22.8061 19.9175 24.2033 18.6611 24.2033 17.096V5.90405C24.2033 4.33773 22.8048 3.08252 21.1391 3.08252H3.86108ZM12.4678 11.9184L3.4472 5.89827C3.45098 5.721 3.622 5.54274 3.86099 5.54274H21.1671C21.3381 5.54274 21.466 5.62778 21.5228 5.74097L12.5315 11.9188C12.513 11.9284 12.486 11.9283 12.4678 11.9184ZM14.0736 13.901L21.5529 8.77967V17.1219C21.5529 17.3011 21.3807 17.4834 21.139 17.4834H3.86933C3.61705 17.4609 3.44714 17.2725 3.44714 17.0962V8.92923L10.9002 13.928L10.9052 13.9312C11.3836 14.2322 11.9257 14.3988 12.472 14.3988C13.0457 14.3988 13.5907 14.2324 14.0736 13.901Z",
          ),
          ke(t, "class", "ac-icon-envelope svelte-13540q2"),
          ke(t, "width", "25"),
          ke(t, "height", "23"),
          ke(t, "viewBox", "0 0 25 23"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function pc(e) {
    return [];
  }
  class mc extends ht {
    constructor(e) {
      (super(), ft(this, e, pc, hc, Z, {}));
    }
  }
  function gc(e) {
    let t, r, n;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), (n = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Ce(t);
        ((r = De(i, "path", { d: !0 })),
          Ce(r).forEach(fe),
          (n = De(i, "path", { d: !0, fill: !0 })),
          Ce(n).forEach(fe),
          i.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          r,
          "d",
          "m410.096 200.048c0-71.818-58.23-130.048-130.048-130.048s-130.048 58.23-130.048 130.048c0 64.905 47.55 118.709 109.73 128.476v-90.875h-33.029v-37.601h33.029v-28.658c0-32.59 19.422-50.604 49.122-50.604 14.228 0 29.115 2.542 29.115 2.542v32.005h-16.405c-16.148 0-21.196 10.022-21.196 20.318v24.396h36.064l-5.761 37.601h-30.304v90.875c62.18-9.749 109.73-63.553 109.73-128.476z",
        ),
          ke(
            n,
            "d",
            "m330.67 237.648 5.761-37.601h-36.064v-24.396c0-10.278 5.029-20.318 21.196-20.318h16.405v-32.005s-14.886-2.542-29.115-2.542c-29.7 0-49.122 17.996-49.122 50.604v28.658h-33.029v37.601h33.029v90.875c6.62 1.041 13.405 1.572 20.318 1.572s13.698-.549 20.318-1.572v-90.875h30.304z",
          ),
          ke(n, "fill", "transparent"),
          ke(t, "class", "ac-icon-facebook svelte-gych9y"),
          ke(t, "width", "56"),
          ke(t, "height", "40"),
          ke(t, "viewBox", "0 0 560 400"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ue(t, r), ue(t, n));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function vc(e) {
    return [];
  }
  class $c extends ht {
    constructor(e) {
      (super(), ft(this, e, vc, gc, Z, {}));
    }
  }
  function bc(e) {
    let t, r, n, i;
    return {
      c() {
        ((t = me("svg")),
          (r = me("path")),
          (n = me("path")),
          (i = me("path")),
          this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var a = Ce(t);
        ((r = De(a, "path", { d: !0 })),
          Ce(r).forEach(fe),
          (n = De(a, "path", { d: !0 })),
          Ce(n).forEach(fe),
          (i = De(a, "path", { d: !0 })),
          Ce(i).forEach(fe),
          a.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          r,
          "d",
          "M21.5342 20.4322V20.4313H21.5393V12.6106C21.5393 8.78462 20.7424 5.8374 16.4149 5.8374C14.3345 5.8374 12.9384 7.01736 12.3684 8.136H12.3083V6.19459H8.20508V20.4313H12.4776V13.3818C12.4776 11.5257 12.818 9.73089 15.042 9.73089C17.2333 9.73089 17.2659 11.8491 17.2659 13.5009V20.4322H21.5342Z",
        ),
          ke(n, "d", "M1.02637 6.81104H5.12909V20.4329H1.02637V6.81104Z"),
          ke(
            i,
            "d",
            "M3.07712 0C1.37841 0 0 1.30143 0 2.90528C0 4.50913 1.37841 5.83777 3.07712 5.83777C4.77584 5.83777 6.15424 4.50913 6.15424 2.90528C6.15318 1.30143 4.77477 0 3.07712 0V0Z",
          ),
          ke(t, "class", "ac-icon-linkedin svelte-1pgcowo"),
          ke(t, "width", "22"),
          ke(t, "height", "21"),
          ke(t, "viewBox", "0 0 22 21"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, a) {
        (_e(e, t, a), ue(t, r), ue(t, n), ue(t, i));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function wc(e) {
    return [];
  }
  class yc extends ht {
    constructor(e) {
      (super(), ft(this, e, wc, bc, Z, {}));
    }
  }
  function kc(e) {
    let t, r;
    return {
      c() {
        ((t = me("svg")), (r = me("path")), this.h());
      },
      l(e) {
        t = De(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Ce(t);
        ((r = De(n, "path", { d: !0 })),
          Ce(r).forEach(fe),
          n.forEach(fe),
          this.h());
      },
      h() {
        (ke(
          r,
          "d",
          "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
        ),
          ke(t, "class", "ac-icon-x svelte-1di7qz8"),
          ke(t, "width", "24"),
          ke(t, "height", "24"),
          ke(t, "viewBox", "0 0 24 24"),
          ke(t, "fill", "none"),
          ke(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ue(t, r));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        e && fe(t);
      },
    };
  }
  function Cc(e) {
    return [];
  }
  class Ec extends ht {
    constructor(e) {
      (super(), ft(this, e, Cc, kc, Z, {}));
    }
  }
  function xc(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o,
      c,
      l = Gt("cgs_article_reader_share_share_article_via") + "",
      u = e[2].share.platforms.includes("facebook"),
      d = e[2].share.platforms.includes("x"),
      _ = e[2].share.platforms.includes("linkedin"),
      f = e[2].share.platforms.includes("email"),
      h = u && Mc(e),
      p = d && Tc(e),
      m = _ && Dc(e),
      g = f && Lc(e);
    return {
      c() {
        ((t = pe("div")),
          (r = ge(l)),
          (n = ve()),
          (i = pe("div")),
          h && h.c(),
          (a = ve()),
          p && p.c(),
          (s = ve()),
          m && m.c(),
          (o = ve()),
          g && g.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var c = Ce(t);
        ((r = Le(c, l)),
          c.forEach(fe),
          (n = Se(e)),
          (i = Te(e, "DIV", { class: !0 })));
        var u = Ce(i);
        (h && h.l(u),
          (a = Se(u)),
          p && p.l(u),
          (s = Se(u)),
          m && m.l(u),
          (o = Se(u)),
          g && g.l(u),
          u.forEach(fe),
          this.h());
      },
      h() {
        (ke(t, "class", "ac-share-text svelte-1t156bk"),
          ke(i, "class", "ac-share-socials svelte-1t156bk"));
      },
      m(e, l) {
        (_e(e, t, l),
          ue(t, r),
          _e(e, n, l),
          _e(e, i, l),
          h && h.m(i, null),
          ue(i, a),
          p && p.m(i, null),
          ue(i, s),
          m && m.m(i, null),
          ue(i, o),
          g && g.m(i, null),
          (c = !0));
      },
      p(e, t) {
        (4 & t && (u = e[2].share.platforms.includes("facebook")),
          u
            ? h
              ? (h.p(e, t), 4 & t && st(h, 1))
              : ((h = Mc(e)), h.c(), st(h, 1), h.m(i, a))
            : h &&
              (it(),
              ot(h, 1, 1, () => {
                h = null;
              }),
              at()),
          4 & t && (d = e[2].share.platforms.includes("x")),
          d
            ? p
              ? (p.p(e, t), 4 & t && st(p, 1))
              : ((p = Tc(e)), p.c(), st(p, 1), p.m(i, s))
            : p &&
              (it(),
              ot(p, 1, 1, () => {
                p = null;
              }),
              at()),
          4 & t && (_ = e[2].share.platforms.includes("linkedin")),
          _
            ? m
              ? (m.p(e, t), 4 & t && st(m, 1))
              : ((m = Dc(e)), m.c(), st(m, 1), m.m(i, o))
            : m &&
              (it(),
              ot(m, 1, 1, () => {
                m = null;
              }),
              at()),
          4 & t && (f = e[2].share.platforms.includes("email")),
          f
            ? g
              ? (g.p(e, t), 4 & t && st(g, 1))
              : ((g = Lc(e)), g.c(), st(g, 1), g.m(i, null))
            : g &&
              (it(),
              ot(g, 1, 1, () => {
                g = null;
              }),
              at()));
      },
      i(e) {
        c || (st(h), st(p), st(m), st(g), (c = !0));
      },
      o(e) {
        (ot(h), ot(p), ot(m), ot(g), (c = !1));
      },
      d(e) {
        (e && fe(t),
          e && fe(n),
          e && fe(i),
          h && h.d(),
          p && p.d(),
          m && m.d(),
          g && g.d());
      },
    };
  }
  function Mc(e) {
    let t, r, n, i, a;
    return (
      (r = new $c({})),
      {
        c() {
          ((t = pe("a")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "A", { href: !0, target: !0, class: !0 });
          var n = Ce(t);
          (lt(r.$$.fragment, n), n.forEach(fe), this.h());
        },
        h() {
          (ke(t, "href", e[4]),
            ke(t, "target", "_blank"),
            ke(t, "class", "svelte-1t156bk"));
        },
        m(s, o) {
          (_e(s, t, o),
            ut(r, t, null),
            (n = !0),
            i || ((a = be(t, "click", e[12])), (i = !0)));
        },
        p: q,
        i(e) {
          n || (st(r.$$.fragment, e), (n = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), (n = !1));
        },
        d(e) {
          (e && fe(t), dt(r), (i = !1), a());
        },
      }
    );
  }
  function Tc(e) {
    let t, r, n, i, a;
    return (
      (r = new Ec({})),
      {
        c() {
          ((t = pe("a")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "A", { href: !0, target: !0, class: !0 });
          var n = Ce(t);
          (lt(r.$$.fragment, n), n.forEach(fe), this.h());
        },
        h() {
          (ke(t, "href", e[6]),
            ke(t, "target", "_blank"),
            ke(t, "class", "svelte-1t156bk"));
        },
        m(s, o) {
          (_e(s, t, o),
            ut(r, t, null),
            (n = !0),
            i || ((a = be(t, "click", e[13])), (i = !0)));
        },
        p: q,
        i(e) {
          n || (st(r.$$.fragment, e), (n = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), (n = !1));
        },
        d(e) {
          (e && fe(t), dt(r), (i = !1), a());
        },
      }
    );
  }
  function Dc(e) {
    let t, r, n, i, a;
    return (
      (r = new yc({})),
      {
        c() {
          ((t = pe("a")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "A", { href: !0, target: !0, class: !0 });
          var n = Ce(t);
          (lt(r.$$.fragment, n), n.forEach(fe), this.h());
        },
        h() {
          (ke(t, "href", e[5]),
            ke(t, "target", "_blank"),
            ke(t, "class", "svelte-1t156bk"));
        },
        m(s, o) {
          (_e(s, t, o),
            ut(r, t, null),
            (n = !0),
            i || ((a = be(t, "click", e[14])), (i = !0)));
        },
        p: q,
        i(e) {
          n || (st(r.$$.fragment, e), (n = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), (n = !1));
        },
        d(e) {
          (e && fe(t), dt(r), (i = !1), a());
        },
      }
    );
  }
  function Lc(e) {
    let t, r, n, i, a;
    return (
      (r = new mc({})),
      {
        c() {
          ((t = pe("a")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "A", { href: !0, class: !0 });
          var n = Ce(t);
          (lt(r.$$.fragment, n), n.forEach(fe), this.h());
        },
        h() {
          (ke(t, "href", e[7]), ke(t, "class", "svelte-1t156bk"));
        },
        m(s, o) {
          (_e(s, t, o),
            ut(r, t, null),
            (n = !0),
            i || ((a = be(t, "click", e[15])), (i = !0)));
        },
        p: q,
        i(e) {
          n || (st(r.$$.fragment, e), (n = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), (n = !1));
        },
        d(e) {
          (e && fe(t), dt(r), (i = !1), a());
        },
      }
    );
  }
  function Sc(e) {
    let t,
      r,
      n,
      i,
      a = Gt("cgs_article_reader_share_copy") + "";
    return {
      c() {
        ((t = pe("button")), (r = ge(a)), this.h());
      },
      l(e) {
        t = Te(e, "BUTTON", { class: !0 });
        var n = Ce(t);
        ((r = Le(n, a)), n.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "svelte-1t156bk");
      },
      m(a, s) {
        (_e(a, t, s), ue(t, r), n || ((i = be(t, "click", e[9])), (n = !0)));
      },
      p: q,
      i: q,
      o: q,
      d(e) {
        (e && fe(t), (n = !1), i());
      },
    };
  }
  function Ic(e) {
    let t, r, n;
    return (
      (r = new fc({})),
      {
        c() {
          ((t = pe("div")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var n = Ce(t);
          (lt(r.$$.fragment, n), n.forEach(fe), this.h());
        },
        h() {
          ke(t, "class", "svelte-1t156bk");
        },
        m(e, i) {
          (_e(e, t, i), ut(r, t, null), (n = !0));
        },
        p: q,
        i(e) {
          n || (st(r.$$.fragment, e), (n = !0));
        },
        o(e) {
          (ot(r.$$.fragment, e), (n = !1));
        },
        d(e) {
          (e && fe(t), dt(r));
        },
      }
    );
  }
  function jc(e) {
    let t, r, n, i, a, s;
    return (
      (n = new Di({})),
      {
        c() {
          ((t = pe("div")), (r = pe("button")), ct(n.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0, style: !0 });
          var i = Ce(t);
          r = Te(i, "BUTTON", { class: !0 });
          var a = Ce(r);
          (lt(n.$$.fragment, a), a.forEach(fe), i.forEach(fe), this.h());
        },
        h() {
          (ke(r, "class", "ac-share-close svelte-1t156bk"),
            ke(t, "class", "ac-share-right svelte-1t156bk"),
            ze(t, "background-image", "url(" + e[0] + ")"));
        },
        m(o, c) {
          (_e(o, t, c),
            ue(t, r),
            ut(n, r, null),
            (i = !0),
            a || ((s = be(r, "click", e[8])), (a = !0)));
        },
        p(e, r) {
          (!i || 1 & r) && ze(t, "background-image", "url(" + e[0] + ")");
        },
        i(e) {
          i || (st(n.$$.fragment, e), (i = !0));
        },
        o(e) {
          (ot(n.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && fe(t), dt(n), (a = !1), s());
        },
      }
    );
  }
  function Ac(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o,
      c,
      l,
      u,
      d,
      _,
      f,
      h,
      p,
      m,
      g,
      v,
      $,
      b,
      w,
      y,
      k,
      C,
      E = Gt("cgs_article_reader_share_share_article") + "",
      x = Gt("cgs_article_reader_share_copy_link") + "",
      M = e[3].replace(/^https:\/\//g, "").replace(/^www./g, "") + "";
    l = new Di({});
    let T = e[2].share.platforms.length > 0 && xc(e);
    const D = [Ic, Sc],
      L = [];
    function S(e, t) {
      return e[1] ? 0 : 1;
    }
    (($ = S(e)), (b = L[$] = D[$](e)));
    let I = e[0] && jc(e);
    return {
      c() {
        ((t = pe("div")),
          (r = pe("div")),
          (n = pe("div")),
          (i = pe("div")),
          (a = pe("p")),
          (s = ge(E)),
          (o = ve()),
          (c = pe("button")),
          ct(l.$$.fragment),
          (u = ve()),
          T && T.c(),
          (d = ve()),
          (_ = pe("div")),
          (f = ge(x)),
          (h = ve()),
          (p = pe("div")),
          (m = pe("p")),
          (g = ge(M)),
          (v = ve()),
          b.c(),
          (w = ve()),
          I && I.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var $ = Ce(t);
        r = Te($, "DIV", { class: !0 });
        var y = Ce(r);
        n = Te(y, "DIV", { class: !0 });
        var k = Ce(n);
        i = Te(k, "DIV", { class: !0 });
        var C = Ce(i);
        a = Te(C, "P", { class: !0 });
        var D = Ce(a);
        ((s = Le(D, E)),
          D.forEach(fe),
          (o = Se(C)),
          (c = Te(C, "BUTTON", { class: !0 })));
        var L = Ce(c);
        (lt(l.$$.fragment, L),
          L.forEach(fe),
          C.forEach(fe),
          (u = Se(k)),
          T && T.l(k),
          (d = Se(k)),
          (_ = Te(k, "DIV", { class: !0 })));
        var S = Ce(_);
        ((f = Le(S, x)),
          S.forEach(fe),
          (h = Se(k)),
          (p = Te(k, "DIV", { class: !0 })));
        var j = Ce(p);
        m = Te(j, "P", { class: !0 });
        var A = Ce(m);
        ((g = Le(A, M)),
          A.forEach(fe),
          (v = Se(j)),
          b.l(j),
          j.forEach(fe),
          k.forEach(fe),
          (w = Se(y)),
          I && I.l(y),
          y.forEach(fe),
          $.forEach(fe),
          this.h());
      },
      h() {
        (ke(a, "class", "svelte-1t156bk"),
          ke(c, "class", "ac-share-close svelte-1t156bk"),
          ke(i, "class", "ac-share-title svelte-1t156bk"),
          ke(_, "class", "ac-share-text svelte-1t156bk"),
          ke(m, "class", "svelte-1t156bk"),
          ke(p, "class", "ac-share-link svelte-1t156bk"),
          ke(n, "class", "ac-share-left svelte-1t156bk"),
          ke(r, "class", "ac-share svelte-1t156bk"),
          Ye(r, "ac-share-withcover", e[0]),
          ke(t, "class", "ac-share-backdrop svelte-1t156bk"));
      },
      m(b, E) {
        (_e(b, t, E),
          ue(t, r),
          ue(r, n),
          ue(n, i),
          ue(i, a),
          ue(a, s),
          ue(i, o),
          ue(i, c),
          ut(l, c, null),
          ue(n, u),
          T && T.m(n, null),
          ue(n, d),
          ue(n, _),
          ue(_, f),
          ue(n, h),
          ue(n, p),
          ue(p, m),
          ue(m, g),
          ue(p, v),
          L[$].m(p, null),
          ue(r, w),
          I && I.m(r, null),
          (y = !0),
          k ||
            ((C = [
              be(c, "click", e[8]),
              be(r, "click", ye(e[11])),
              be(t, "click", e[8]),
            ]),
            (k = !0)));
      },
      p(e, [t]) {
        e[2].share.platforms.length > 0
          ? T
            ? (T.p(e, t), 4 & t && st(T, 1))
            : ((T = xc(e)), T.c(), st(T, 1), T.m(n, d))
          : T &&
            (it(),
            ot(T, 1, 1, () => {
              T = null;
            }),
            at());
        let i = $;
        (($ = S(e)),
          $ === i
            ? L[$].p(e, t)
            : (it(),
              ot(L[i], 1, 1, () => {
                L[i] = null;
              }),
              at(),
              (b = L[$]),
              b ? b.p(e, t) : ((b = L[$] = D[$](e)), b.c()),
              st(b, 1),
              b.m(p, null)),
          e[0]
            ? I
              ? (I.p(e, t), 1 & t && st(I, 1))
              : ((I = jc(e)), I.c(), st(I, 1), I.m(r, null))
            : I &&
              (it(),
              ot(I, 1, 1, () => {
                I = null;
              }),
              at()),
          (!y || 1 & t) && Ye(r, "ac-share-withcover", e[0]));
      },
      i(e) {
        y || (st(l.$$.fragment, e), st(T), st(b), st(I), (y = !0));
      },
      o(e) {
        (ot(l.$$.fragment, e), ot(T), ot(b), ot(I), (y = !1));
      },
      d(e) {
        (e && fe(t), dt(l), T && T.d(), L[$].d(), I && I.d(), (k = !1), U(C));
      },
    };
  }
  function zc(e, t, r) {
    let n, i, a;
    (Q(e, jt, (e) => r(16, (n = e))),
      Q(e, Et, (e) => r(2, (i = e))),
      Q(e, xt, (e) => r(17, (a = e))));
    let s = (function () {
      const e = K(Et),
        t = K(xt),
        r = K(At);
      let n = e.share.baseUrl;
      return (t.formattedUrl ? (n += `/${t.formattedUrl}`) : (n += `/${r}`), n);
    })();
    const o = `http://www.facebook.com/sharer.php?u=${s}`,
      c = `https://www.linkedin.com/sharing/share-offsite/?url=${s}`,
      l = `https://twitter.com/intent/tweet?url=${s}`,
      u = `mailto:?subject=${a.title}&body=${Gt("cgs_article_reader_share_email_body", { articleTitle: a.title, articleLink: s })}`;
    let d = "";
    a.primeImage && a.primeImage.width >= 400 && a.primeImage.height >= 400
      ? (d = a.primeImage.url)
      : i.share.imagePlaceholder && (d = i.share.imagePlaceholder);
    let _ = !1;
    function f(e) {
      ((() => {
        const e = K(Et),
          t = K(At);
        er(e.cgsInstance).trackEvent("article_shared", { article_id: t });
      })(),
        (function (e) {
          const { id: t, title: r, publicationId: n } = K(xt);
          _r({
            type: "article.share",
            article: { id: t, title: r, publicationId: n },
            platform: e,
          });
        })(e));
    }
    return [
      d,
      _,
      i,
      s,
      o,
      c,
      l,
      u,
      function () {
        ae(jt, (n = !1), n);
      },
      function () {
        (uc(s),
          r(1, (_ = !0)),
          f("linkCopied"),
          setTimeout(() => {
            r(1, (_ = !1));
          }, 3e3));
      },
      f,
      function (t) {
        Fe.call(this, e, t);
      },
      () => f("facebook"),
      () => f("x"),
      () => f("linkedin"),
      () => f("email"),
    ];
  }
  class Yc extends ht {
    constructor(e) {
      (super(), ft(this, e, zc, Ac, Z, {}));
    }
  }
  function Oc(e) {
    let t,
      r,
      n,
      i,
      a = Gt("cgs_article_reader_bookmark_cancel") + "";
    return {
      c() {
        ((t = pe("button")), (r = ge(a)), this.h());
      },
      l(e) {
        t = Te(e, "BUTTON", { class: !0 });
        var n = Ce(t);
        ((r = Le(n, a)), n.forEach(fe), this.h());
      },
      h() {
        ke(t, "class", "svelte-1frw6q");
      },
      m(a, s) {
        (_e(a, t, s), ue(t, r), n || ((i = be(t, "click", e[1])), (n = !0)));
      },
      p: q,
      d(e) {
        (e && fe(t), (n = !1), i());
      },
    };
  }
  function Hc(e) {
    let t,
      r,
      n,
      i,
      a,
      s,
      o,
      c = e[0].text + "";
    r = new fc({});
    let l = "function" == typeof e[0].onCancel && Oc(e);
    return {
      c() {
        ((t = pe("div")),
          ct(r.$$.fragment),
          (n = ve()),
          (i = pe("p")),
          (a = ge(c)),
          (s = ve()),
          l && l.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var o = Ce(t);
        (lt(r.$$.fragment, o), (n = Se(o)), (i = Te(o, "P", { class: !0 })));
        var u = Ce(i);
        ((a = Le(u, c)),
          u.forEach(fe),
          (s = Se(o)),
          l && l.l(o),
          o.forEach(fe),
          this.h());
      },
      h() {
        (ke(i, "class", "svelte-1frw6q"),
          ke(t, "class", "ac-toastbox svelte-1frw6q"));
      },
      m(e, c) {
        (_e(e, t, c),
          ut(r, t, null),
          ue(t, n),
          ue(t, i),
          ue(i, a),
          ue(t, s),
          l && l.m(t, null),
          (o = !0));
      },
      p(e, [r]) {
        ((!o || 1 & r) && c !== (c = e[0].text + "") && Ae(a, c),
          "function" == typeof e[0].onCancel
            ? l
              ? l.p(e, r)
              : ((l = Oc(e)), l.c(), l.m(t, null))
            : l && (l.d(1), (l = null)));
      },
      i(e) {
        o || (st(r.$$.fragment, e), (o = !0));
      },
      o(e) {
        (ot(r.$$.fragment, e), (o = !1));
      },
      d(e) {
        (e && fe(t), dt(r), l && l.d());
      },
    };
  }
  function Vc(e, t, r) {
    let n, i;
    Q(e, Yt, (e) => r(0, (n = e)));
    return (
      qe(
        Yt.subscribe(() => {
          n.open &&
            (clearTimeout(i),
            (i = setTimeout(() => {
              ae(Yt, (n = { open: !1, text: "", onCancel: () => {} }), n);
            }, 3e3)));
        }),
      ),
      [
        n,
        function () {
          (clearTimeout(i),
            n.onCancel(),
            ae(Yt, (n = { open: !1, text: "", onCancel: () => {} }), n));
        },
      ]
    );
  }
  class Pc extends ht {
    constructor(e) {
      (super(), ft(this, e, Vc, Hc, Z, {}));
    }
  }
  function Bc(e) {
    const t = K(jt);
    ((e.ctrlKey || e.metaKey) &&
      "p" === e.key.toLowerCase() &&
      (e.preventDefault(), t || dr()),
      ["ArrowLeft", "ArrowRight"].includes(e.key) && e.preventDefault(),
      t || ("ArrowLeft" === e.key ? Bn() : "ArrowRight" === e.key && Pn()));
  }
  var Nc = vt(function (e, t) {
      var r = "__lodash_hash_undefined__",
        n = 9007199254740991,
        i = "[object Arguments]",
        a = "[object Function]",
        s = "[object Object]",
        o = /^\[object .+?Constructor\]$/,
        c = /^(?:0|[1-9]\d*)$/,
        l = {};
      ((l["[object Float32Array]"] =
        l["[object Float64Array]"] =
        l["[object Int8Array]"] =
        l["[object Int16Array]"] =
        l["[object Int32Array]"] =
        l["[object Uint8Array]"] =
        l["[object Uint8ClampedArray]"] =
        l["[object Uint16Array]"] =
        l["[object Uint32Array]"] =
          !0),
        (l[i] =
          l["[object Array]"] =
          l["[object ArrayBuffer]"] =
          l["[object Boolean]"] =
          l["[object DataView]"] =
          l["[object Date]"] =
          l["[object Error]"] =
          l[a] =
          l["[object Map]"] =
          l["[object Number]"] =
          l[s] =
          l["[object RegExp]"] =
          l["[object Set]"] =
          l["[object String]"] =
          l["[object WeakMap]"] =
            !1));
      var u = "object" == typeof gt && gt && gt.Object === Object && gt,
        d = "object" == typeof self && self && self.Object === Object && self,
        _ = u || d || Function("return this")(),
        f = t && !t.nodeType && t,
        h = f && e && !e.nodeType && e,
        p = h && h.exports === f,
        m = p && u.process,
        g = (function () {
          try {
            var e = h && h.require && h.require("util").types;
            return e || (m && m.binding && m.binding("util"));
          } catch (e) {}
        })(),
        v = g && g.isTypedArray;
      var $,
        b,
        w = Array.prototype,
        y = Function.prototype,
        k = Object.prototype,
        C = _["__core-js_shared__"],
        E = y.toString,
        x = k.hasOwnProperty,
        M = (function () {
          var e = /[^.]+$/.exec((C && C.keys && C.keys.IE_PROTO) || "");
          return e ? "Symbol(src)_1." + e : "";
        })(),
        T = k.toString,
        D = E.call(Object),
        L = RegExp(
          "^" +
            E.call(x)
              .replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
              .replace(
                /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
                "$1.*?",
              ) +
            "$",
        ),
        S = p ? _.Buffer : void 0,
        I = _.Symbol,
        j = _.Uint8Array,
        A = S ? S.allocUnsafe : void 0,
        z =
          (($ = Object.getPrototypeOf),
          (b = Object),
          function (e) {
            return $(b(e));
          }),
        Y = Object.create,
        O = k.propertyIsEnumerable,
        H = w.splice,
        V = I ? I.toStringTag : void 0,
        P = (function () {
          try {
            var e = _e(Object, "defineProperty");
            return (e({}, "", {}), e);
          } catch (e) {}
        })(),
        B = S ? S.isBuffer : void 0,
        N = Math.max,
        q = Date.now,
        F = _e(_, "Map"),
        R = _e(Object, "create"),
        U = (function () {
          function e() {}
          return function (t) {
            if (!Ce(t)) return {};
            if (Y) return Y(t);
            e.prototype = t;
            var r = new e();
            return ((e.prototype = void 0), r);
          };
        })();
      function W(e) {
        var t = -1,
          r = null == e ? 0 : e.length;
        for (this.clear(); ++t < r;) {
          var n = e[t];
          this.set(n[0], n[1]);
        }
      }
      function Z(e) {
        var t = -1,
          r = null == e ? 0 : e.length;
        for (this.clear(); ++t < r;) {
          var n = e[t];
          this.set(n[0], n[1]);
        }
      }
      function G(e) {
        var t = -1,
          r = null == e ? 0 : e.length;
        for (this.clear(); ++t < r;) {
          var n = e[t];
          this.set(n[0], n[1]);
        }
      }
      function X(e) {
        var t = (this.__data__ = new Z(e));
        this.size = t.size;
      }
      function J(e, t) {
        var r = $e(e),
          n = !r && ve(e),
          i = !r && !n && we(e),
          a = !r && !n && !i && xe(e),
          s = r || n || i || a,
          o = s
            ? (function (e, t) {
                for (var r = -1, n = Array(e); ++r < e;) n[r] = t(r);
                return n;
              })(e.length, String)
            : [],
          c = o.length;
        for (var l in e)
          (!t && !x.call(e, l)) ||
            (s &&
              ("length" == l ||
                (i && ("offset" == l || "parent" == l)) ||
                (a &&
                  ("buffer" == l || "byteLength" == l || "byteOffset" == l)) ||
                fe(l, c))) ||
            o.push(l);
        return o;
      }
      function K(e, t, r) {
        ((void 0 !== r && !ge(e[t], r)) || (void 0 === r && !(t in e))) &&
          te(e, t, r);
      }
      function Q(e, t, r) {
        var n = e[t];
        (x.call(e, t) && ge(n, r) && (void 0 !== r || t in e)) || te(e, t, r);
      }
      function ee(e, t) {
        for (var r = e.length; r--;) if (ge(e[r][0], t)) return r;
        return -1;
      }
      function te(e, t, r) {
        "__proto__" == t && P
          ? P(e, t, {
              configurable: !0,
              enumerable: !0,
              value: r,
              writable: !0,
            })
          : (e[t] = r);
      }
      ((W.prototype.clear = function () {
        ((this.__data__ = R ? R(null) : {}), (this.size = 0));
      }),
        (W.prototype.delete = function (e) {
          var t = this.has(e) && delete this.__data__[e];
          return ((this.size -= t ? 1 : 0), t);
        }),
        (W.prototype.get = function (e) {
          var t = this.__data__;
          if (R) {
            var n = t[e];
            return n === r ? void 0 : n;
          }
          return x.call(t, e) ? t[e] : void 0;
        }),
        (W.prototype.has = function (e) {
          var t = this.__data__;
          return R ? void 0 !== t[e] : x.call(t, e);
        }),
        (W.prototype.set = function (e, t) {
          var n = this.__data__;
          return (
            (this.size += this.has(e) ? 0 : 1),
            (n[e] = R && void 0 === t ? r : t),
            this
          );
        }),
        (Z.prototype.clear = function () {
          ((this.__data__ = []), (this.size = 0));
        }),
        (Z.prototype.delete = function (e) {
          var t = this.__data__,
            r = ee(t, e);
          return (
            !(r < 0) &&
            (r == t.length - 1 ? t.pop() : H.call(t, r, 1), --this.size, !0)
          );
        }),
        (Z.prototype.get = function (e) {
          var t = this.__data__,
            r = ee(t, e);
          return r < 0 ? void 0 : t[r][1];
        }),
        (Z.prototype.has = function (e) {
          return ee(this.__data__, e) > -1;
        }),
        (Z.prototype.set = function (e, t) {
          var r = this.__data__,
            n = ee(r, e);
          return (n < 0 ? (++this.size, r.push([e, t])) : (r[n][1] = t), this);
        }),
        (G.prototype.clear = function () {
          ((this.size = 0),
            (this.__data__ = {
              hash: new W(),
              map: new (F || Z)(),
              string: new W(),
            }));
        }),
        (G.prototype.delete = function (e) {
          var t = de(this, e).delete(e);
          return ((this.size -= t ? 1 : 0), t);
        }),
        (G.prototype.get = function (e) {
          return de(this, e).get(e);
        }),
        (G.prototype.has = function (e) {
          return de(this, e).has(e);
        }),
        (G.prototype.set = function (e, t) {
          var r = de(this, e),
            n = r.size;
          return (r.set(e, t), (this.size += r.size == n ? 0 : 1), this);
        }),
        (X.prototype.clear = function () {
          ((this.__data__ = new Z()), (this.size = 0));
        }),
        (X.prototype.delete = function (e) {
          var t = this.__data__,
            r = t.delete(e);
          return ((this.size = t.size), r);
        }),
        (X.prototype.get = function (e) {
          return this.__data__.get(e);
        }),
        (X.prototype.has = function (e) {
          return this.__data__.has(e);
        }),
        (X.prototype.set = function (e, t) {
          var r = this.__data__;
          if (r instanceof Z) {
            var n = r.__data__;
            if (!F || n.length < 199)
              return (n.push([e, t]), (this.size = ++r.size), this);
            r = this.__data__ = new G(n);
          }
          return (r.set(e, t), (this.size = r.size), this);
        }));
      var re,
        ne = function (e, t, r) {
          for (var n = -1, i = Object(e), a = r(e), s = a.length; s--;) {
            var o = a[re ? s : ++n];
            if (!1 === t(i[o], o, i)) break;
          }
          return e;
        };
      function ie(e) {
        return null == e
          ? void 0 === e
            ? "[object Undefined]"
            : "[object Null]"
          : V && V in Object(e)
            ? (function (e) {
                var t = x.call(e, V),
                  r = e[V];
                try {
                  e[V] = void 0;
                  var n = !0;
                } catch (e) {}
                var i = T.call(e);
                n && (t ? (e[V] = r) : delete e[V]);
                return i;
              })(e)
            : (function (e) {
                return T.call(e);
              })(e);
      }
      function ae(e) {
        return Ee(e) && ie(e) == i;
      }
      function se(e) {
        return (
          !(
            !Ce(e) ||
            (function (e) {
              return !!M && M in e;
            })(e)
          ) &&
          (ye(e) ? L : o).test(
            (function (e) {
              if (null != e) {
                try {
                  return E.call(e);
                } catch (e) {}
                try {
                  return e + "";
                } catch (e) {}
              }
              return "";
            })(e),
          )
        );
      }
      function oe(e) {
        if (!Ce(e))
          return (function (e) {
            var t = [];
            if (null != e) for (var r in Object(e)) t.push(r);
            return t;
          })(e);
        var t = he(e),
          r = [];
        for (var n in e)
          ("constructor" != n || (!t && x.call(e, n))) && r.push(n);
        return r;
      }
      function ce(e, t, r, n, i) {
        e !== t &&
          ne(
            t,
            function (a, o) {
              if ((i || (i = new X()), Ce(a)))
                !(function (e, t, r, n, i, a, o) {
                  var c = pe(e, r),
                    l = pe(t, r),
                    u = o.get(l);
                  if (u) return void K(e, r, u);
                  var d = a ? a(c, l, r + "", e, t, o) : void 0,
                    _ = void 0 === d;
                  if (_) {
                    var f = $e(l),
                      h = !f && we(l),
                      p = !f && !h && xe(l);
                    ((d = l),
                      f || h || p
                        ? $e(c)
                          ? (d = c)
                          : Ee((b = c)) && be(b)
                            ? (d = (function (e, t) {
                                var r = -1,
                                  n = e.length;
                                t || (t = Array(n));
                                for (; ++r < n;) t[r] = e[r];
                                return t;
                              })(c))
                            : h
                              ? ((_ = !1),
                                (d = (function (e, t) {
                                  if (t) return e.slice();
                                  var r = e.length,
                                    n = A ? A(r) : new e.constructor(r);
                                  return (e.copy(n), n);
                                })(l, !0)))
                              : p
                                ? ((_ = !1),
                                  (m = l),
                                  (g = !0
                                    ? ((v = m.buffer),
                                      ($ = new v.constructor(v.byteLength)),
                                      new j($).set(new j(v)),
                                      $)
                                    : m.buffer),
                                  (d = new m.constructor(
                                    g,
                                    m.byteOffset,
                                    m.length,
                                  )))
                                : (d = [])
                        : (function (e) {
                              if (!Ee(e) || ie(e) != s) return !1;
                              var t = z(e);
                              if (null === t) return !0;
                              var r = x.call(t, "constructor") && t.constructor;
                              return (
                                "function" == typeof r &&
                                r instanceof r &&
                                E.call(r) == D
                              );
                            })(l) || ve(l)
                          ? ((d = c),
                            ve(c)
                              ? (d = (function (e) {
                                  return (function (e, t, r, n) {
                                    var i = !r;
                                    r || (r = {});
                                    var a = -1,
                                      s = t.length;
                                    for (; ++a < s;) {
                                      var o = t[a],
                                        c = n ? n(r[o], e[o], o, r, e) : void 0;
                                      (void 0 === c && (c = e[o]),
                                        i ? te(r, o, c) : Q(r, o, c));
                                    }
                                    return r;
                                  })(e, Me(e));
                                })(c))
                              : (Ce(c) && !ye(c)) ||
                                (d = (function (e) {
                                  return "function" != typeof e.constructor ||
                                    he(e)
                                    ? {}
                                    : U(z(e));
                                })(l)))
                          : (_ = !1));
                  }
                  var m, g, v, $;
                  var b;
                  _ && (o.set(l, d), i(d, l, n, a, o), o.delete(l));
                  K(e, r, d);
                })(e, t, o, r, ce, n, i);
              else {
                var c = n ? n(pe(e, o), a, o + "", e, t, i) : void 0;
                (void 0 === c && (c = a), K(e, o, c));
              }
            },
            Me,
          );
      }
      function le(e, t) {
        return me(
          (function (e, t, r) {
            return (
              (t = N(void 0 === t ? e.length - 1 : t, 0)),
              function () {
                for (
                  var n = arguments,
                    i = -1,
                    a = N(n.length - t, 0),
                    s = Array(a);
                  ++i < a;
                )
                  s[i] = n[t + i];
                i = -1;
                for (var o = Array(t + 1); ++i < t;) o[i] = n[i];
                return (
                  (o[t] = r(s)),
                  (function (e, t, r) {
                    switch (r.length) {
                      case 0:
                        return e.call(t);
                      case 1:
                        return e.call(t, r[0]);
                      case 2:
                        return e.call(t, r[0], r[1]);
                      case 3:
                        return e.call(t, r[0], r[1], r[2]);
                    }
                    return e.apply(t, r);
                  })(e, this, o)
                );
              }
            );
          })(e, t, Le),
          e + "",
        );
      }
      var ue = P
        ? function (e, t) {
            return P(e, "toString", {
              configurable: !0,
              enumerable: !1,
              value:
                ((r = t),
                function () {
                  return r;
                }),
              writable: !0,
            });
            var r;
          }
        : Le;
      function de(e, t) {
        var r,
          n,
          i = e.__data__;
        return (
          "string" == (n = typeof (r = t)) ||
          "number" == n ||
          "symbol" == n ||
          "boolean" == n
            ? "__proto__" !== r
            : null === r
        )
          ? i["string" == typeof t ? "string" : "hash"]
          : i.map;
      }
      function _e(e, t) {
        var r = (function (e, t) {
          return null == e ? void 0 : e[t];
        })(e, t);
        return se(r) ? r : void 0;
      }
      function fe(e, t) {
        var r = typeof e;
        return (
          !!(t = null == t ? n : t) &&
          ("number" == r || ("symbol" != r && c.test(e))) &&
          e > -1 &&
          e % 1 == 0 &&
          e < t
        );
      }
      function he(e) {
        var t = e && e.constructor;
        return e === (("function" == typeof t && t.prototype) || k);
      }
      function pe(e, t) {
        if (
          ("constructor" !== t || "function" != typeof e[t]) &&
          "__proto__" != t
        )
          return e[t];
      }
      var me = (function (e) {
        var t = 0,
          r = 0;
        return function () {
          var n = q(),
            i = 16 - (n - r);
          if (((r = n), i > 0)) {
            if (++t >= 800) return arguments[0];
          } else t = 0;
          return e.apply(void 0, arguments);
        };
      })(ue);
      function ge(e, t) {
        return e === t || (e != e && t != t);
      }
      var ve = ae(
          (function () {
            return arguments;
          })(),
        )
          ? ae
          : function (e) {
              return Ee(e) && x.call(e, "callee") && !O.call(e, "callee");
            },
        $e = Array.isArray;
      function be(e) {
        return null != e && ke(e.length) && !ye(e);
      }
      var we =
        B ||
        function () {
          return !1;
        };
      function ye(e) {
        if (!Ce(e)) return !1;
        var t = ie(e);
        return (
          t == a ||
          "[object GeneratorFunction]" == t ||
          "[object AsyncFunction]" == t ||
          "[object Proxy]" == t
        );
      }
      function ke(e) {
        return "number" == typeof e && e > -1 && e % 1 == 0 && e <= n;
      }
      function Ce(e) {
        var t = typeof e;
        return null != e && ("object" == t || "function" == t);
      }
      function Ee(e) {
        return null != e && "object" == typeof e;
      }
      var xe = v
        ? (function (e) {
            return function (t) {
              return e(t);
            };
          })(v)
        : function (e) {
            return Ee(e) && ke(e.length) && !!l[ie(e)];
          };
      function Me(e) {
        return be(e) ? J(e, !0) : oe(e);
      }
      var Te,
        De =
          ((Te = function (e, t, r) {
            ce(e, t, r);
          }),
          le(function (e, t) {
            var r = -1,
              n = t.length,
              i = n > 1 ? t[n - 1] : void 0,
              a = n > 2 ? t[2] : void 0;
            for (
              i = Te.length > 3 && "function" == typeof i ? (n--, i) : void 0,
                a &&
                  (function (e, t, r) {
                    if (!Ce(r)) return !1;
                    var n = typeof t;
                    return (
                      !!("number" == n
                        ? be(r) && fe(t, r.length)
                        : "string" == n && (t in r)) && ge(r[t], e)
                    );
                  })(t[0], t[1], a) &&
                  ((i = n < 3 ? void 0 : i), (n = 1)),
                e = Object(e);
              ++r < n;
            ) {
              var s = t[r];
              s && Te(e, s, r, i);
            }
            return e;
          }));
      function Le(e) {
        return e;
      }
      e.exports = De;
    }),
    qc = vt(function (e, t) {
      var r = "__lodash_hash_undefined__",
        n = 9007199254740991,
        i = "[object Arguments]",
        a = "[object Array]",
        s = "[object Boolean]",
        o = "[object Date]",
        c = "[object Error]",
        l = "[object Function]",
        u = "[object Map]",
        d = "[object Number]",
        _ = "[object Object]",
        f = "[object Promise]",
        h = "[object RegExp]",
        p = "[object Set]",
        m = "[object String]",
        g = "[object Symbol]",
        v = "[object WeakMap]",
        $ = "[object ArrayBuffer]",
        b = "[object DataView]",
        w = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        y = /^\w*$/,
        k = /^\./,
        C =
          /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        E = /\\(\\)?/g,
        x = /^\[object .+?Constructor\]$/,
        M = /^(?:0|[1-9]\d*)$/,
        T = {};
      ((T["[object Float32Array]"] =
        T["[object Float64Array]"] =
        T["[object Int8Array]"] =
        T["[object Int16Array]"] =
        T["[object Int32Array]"] =
        T["[object Uint8Array]"] =
        T["[object Uint8ClampedArray]"] =
        T["[object Uint16Array]"] =
        T["[object Uint32Array]"] =
          !0),
        (T[i] =
          T[a] =
          T[$] =
          T[s] =
          T[b] =
          T[o] =
          T[c] =
          T[l] =
          T[u] =
          T[d] =
          T[_] =
          T[h] =
          T[p] =
          T[m] =
          T[v] =
            !1));
      var D = "object" == typeof gt && gt && gt.Object === Object && gt,
        L = "object" == typeof self && self && self.Object === Object && self,
        S = D || L || Function("return this")(),
        I = t && !t.nodeType && t,
        j = I && e && !e.nodeType && e,
        A = j && j.exports === I && D.process,
        z = (function () {
          try {
            return A && A.binding("util");
          } catch (e) {}
        })(),
        Y = z && z.isTypedArray;
      function O(e, t) {
        for (var r = -1, n = t.length, i = e.length; ++r < n;) e[i + r] = t[r];
        return e;
      }
      function H(e, t) {
        for (var r = -1, n = e ? e.length : 0; ++r < n;)
          if (t(e[r], r, e)) return !0;
        return !1;
      }
      function V(e) {
        var t = !1;
        if (null != e && "function" != typeof e.toString)
          try {
            t = !!(e + "");
          } catch (e) {}
        return t;
      }
      function P(e) {
        var t = -1,
          r = Array(e.size);
        return (
          e.forEach(function (e, n) {
            r[++t] = [n, e];
          }),
          r
        );
      }
      function B(e, t) {
        return function (r) {
          return e(t(r));
        };
      }
      function N(e) {
        var t = -1,
          r = Array(e.size);
        return (
          e.forEach(function (e) {
            r[++t] = e;
          }),
          r
        );
      }
      var q = Array.prototype,
        F = Function.prototype,
        R = Object.prototype,
        U = S["__core-js_shared__"],
        W = (function () {
          var e = /[^.]+$/.exec((U && U.keys && U.keys.IE_PROTO) || "");
          return e ? "Symbol(src)_1." + e : "";
        })(),
        Z = F.toString,
        G = R.hasOwnProperty,
        X = R.toString,
        J = RegExp(
          "^" +
            Z.call(G)
              .replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
              .replace(
                /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
                "$1.*?",
              ) +
            "$",
        ),
        K = S.Symbol,
        Q = S.Uint8Array,
        ee = B(Object.getPrototypeOf, Object),
        te = R.propertyIsEnumerable,
        re = q.splice,
        ne = Object.getOwnPropertySymbols,
        ie = B(Object.keys, Object),
        ae = Ye(S, "DataView"),
        se = Ye(S, "Map"),
        oe = Ye(S, "Promise"),
        ce = Ye(S, "Set"),
        le = Ye(S, "WeakMap"),
        ue = Ye(Object, "create"),
        de = We(ae),
        _e = We(se),
        fe = We(oe),
        he = We(ce),
        pe = We(le),
        me = K ? K.prototype : void 0,
        ge = me ? me.valueOf : void 0,
        ve = me ? me.toString : void 0;
      function $e(e) {
        var t = -1,
          r = e ? e.length : 0;
        for (this.clear(); ++t < r;) {
          var n = e[t];
          this.set(n[0], n[1]);
        }
      }
      function be(e) {
        var t = -1,
          r = e ? e.length : 0;
        for (this.clear(); ++t < r;) {
          var n = e[t];
          this.set(n[0], n[1]);
        }
      }
      function we(e) {
        var t = -1,
          r = e ? e.length : 0;
        for (this.clear(); ++t < r;) {
          var n = e[t];
          this.set(n[0], n[1]);
        }
      }
      function ye(e) {
        var t = -1,
          r = e ? e.length : 0;
        for (this.__data__ = new we(); ++t < r;) this.add(e[t]);
      }
      function ke(e) {
        this.__data__ = new be(e);
      }
      function Ce(e, t) {
        var r =
            Je(e) || Xe(e)
              ? (function (e, t) {
                  for (var r = -1, n = Array(e); ++r < e;) n[r] = t(r);
                  return n;
                })(e.length, String)
              : [],
          n = r.length,
          i = !!n;
        for (var a in e)
          (!t && !G.call(e, a)) ||
            (i && ("length" == a || Pe(a, n))) ||
            r.push(a);
        return r;
      }
      function Ee(e, t) {
        for (var r = e.length; r--;) if (Ge(e[r][0], t)) return r;
        return -1;
      }
      function xe(e, t) {
        for (
          var r = 0, n = (t = Be(t, e) ? [t] : Ie(t)).length;
          null != e && r < n;
        )
          e = e[Ue(t[r++])];
        return r && r == n ? e : void 0;
      }
      function Me(e, t) {
        return null != e && t in Object(e);
      }
      function Te(e, t, r, n, l) {
        return (
          e === t ||
          (null == e || null == t || (!tt(e) && !rt(t))
            ? e != e && t != t
            : (function (e, t, r, n, l, f) {
                var v = Je(e),
                  w = Je(t),
                  y = a,
                  k = a;
                v || (y = (y = Ve(e)) == i ? _ : y);
                w || (k = (k = Ve(t)) == i ? _ : k);
                var C = y == _ && !V(e),
                  E = k == _ && !V(t),
                  x = y == k;
                if (x && !C)
                  return (
                    f || (f = new ke()),
                    v || at(e)
                      ? je(e, t, r, n, l, f)
                      : (function (e, t, r, n, i, a, l) {
                          switch (r) {
                            case b:
                              if (
                                e.byteLength != t.byteLength ||
                                e.byteOffset != t.byteOffset
                              )
                                return !1;
                              ((e = e.buffer), (t = t.buffer));
                            case $:
                              return !(
                                e.byteLength != t.byteLength ||
                                !n(new Q(e), new Q(t))
                              );
                            case s:
                            case o:
                            case d:
                              return Ge(+e, +t);
                            case c:
                              return e.name == t.name && e.message == t.message;
                            case h:
                            case m:
                              return e == t + "";
                            case u:
                              var _ = P;
                            case p:
                              var f = 2 & a;
                              if ((_ || (_ = N), e.size != t.size && !f))
                                return !1;
                              var v = l.get(e);
                              if (v) return v == t;
                              ((a |= 1), l.set(e, t));
                              var w = je(_(e), _(t), n, i, a, l);
                              return (l.delete(e), w);
                            case g:
                              if (ge) return ge.call(e) == ge.call(t);
                          }
                          return !1;
                        })(e, t, y, r, n, l, f)
                  );
                if (!(2 & l)) {
                  var M = C && G.call(e, "__wrapped__"),
                    T = E && G.call(t, "__wrapped__");
                  if (M || T) {
                    var D = M ? e.value() : e,
                      L = T ? t.value() : t;
                    return (f || (f = new ke()), r(D, L, n, l, f));
                  }
                }
                if (!x) return !1;
                return (
                  f || (f = new ke()),
                  (function (e, t, r, n, i, a) {
                    var s = 2 & i,
                      o = st(e),
                      c = o.length,
                      l = st(t),
                      u = l.length;
                    if (c != u && !s) return !1;
                    var d = c;
                    for (; d--;) {
                      var _ = o[d];
                      if (!(s ? _ in t : G.call(t, _))) return !1;
                    }
                    var f = a.get(e);
                    if (f && a.get(t)) return f == t;
                    var h = !0;
                    (a.set(e, t), a.set(t, e));
                    var p = s;
                    for (; ++d < c;) {
                      var m = e[(_ = o[d])],
                        g = t[_];
                      if (n)
                        var v = s ? n(g, m, _, t, e, a) : n(m, g, _, e, t, a);
                      if (!(void 0 === v ? m === g || r(m, g, n, i, a) : v)) {
                        h = !1;
                        break;
                      }
                      p || (p = "constructor" == _);
                    }
                    if (h && !p) {
                      var $ = e.constructor,
                        b = t.constructor;
                      $ == b ||
                        !("constructor" in e) ||
                        !("constructor" in t) ||
                        ("function" == typeof $ &&
                          $ instanceof $ &&
                          "function" == typeof b &&
                          b instanceof b) ||
                        (h = !1);
                    }
                    return (a.delete(e), a.delete(t), h);
                  })(e, t, r, n, l, f)
                );
              })(e, t, Te, r, n, l))
        );
      }
      function De(e) {
        return (
          !(!tt(e) || ((t = e), W && W in t)) &&
          (Qe(e) || V(e) ? J : x).test(We(e))
        );
        var t;
      }
      function Le(e) {
        return "function" == typeof e
          ? e
          : null == e
            ? ct
            : "object" == typeof e
              ? Je(e)
                ? (function (e, t) {
                    if (Be(e) && qe(t)) return Fe(Ue(e), t);
                    return function (r) {
                      var n = (function (e, t, r) {
                        var n = null == e ? void 0 : xe(e, t);
                        return void 0 === n ? r : n;
                      })(r, e);
                      return void 0 === n && n === t
                        ? (function (e, t) {
                            return (
                              null != e &&
                              (function (e, t, r) {
                                t = Be(t, e) ? [t] : Ie(t);
                                var n,
                                  i = -1,
                                  a = t.length;
                                for (; ++i < a;) {
                                  var s = Ue(t[i]);
                                  if (!(n = null != e && r(e, s))) break;
                                  e = e[s];
                                }
                                if (n) return n;
                                a = e ? e.length : 0;
                                return (
                                  !!a && et(a) && Pe(s, a) && (Je(e) || Xe(e))
                                );
                              })(e, t, Me)
                            );
                          })(r, e)
                        : Te(t, n, void 0, 3);
                    };
                  })(e[0], e[1])
                : (function (e) {
                    var t = (function (e) {
                      var t = st(e),
                        r = t.length;
                      for (; r--;) {
                        var n = t[r],
                          i = e[n];
                        t[r] = [n, i, qe(i)];
                      }
                      return t;
                    })(e);
                    if (1 == t.length && t[0][2]) return Fe(t[0][0], t[0][1]);
                    return function (r) {
                      return (
                        r === e ||
                        (function (e, t, r, n) {
                          var i = r.length,
                            a = i,
                            s = !n;
                          if (null == e) return !a;
                          for (e = Object(e); i--;) {
                            var o = r[i];
                            if (s && o[2] ? o[1] !== e[o[0]] : !(o[0] in e))
                              return !1;
                          }
                          for (; ++i < a;) {
                            var c = (o = r[i])[0],
                              l = e[c],
                              u = o[1];
                            if (s && o[2]) {
                              if (void 0 === l && !(c in e)) return !1;
                            } else {
                              var d = new ke();
                              if (n) var _ = n(l, u, c, e, t, d);
                              if (!(void 0 === _ ? Te(u, l, n, 3, d) : _))
                                return !1;
                            }
                          }
                          return !0;
                        })(r, e, t)
                      );
                    };
                  })(e)
              : Be((t = e))
                ? ((r = Ue(t)),
                  function (e) {
                    return null == e ? void 0 : e[r];
                  })
                : (function (e) {
                    return function (t) {
                      return xe(t, e);
                    };
                  })(t);
        var t, r;
      }
      function Se(e) {
        if (!tt(e))
          return (function (e) {
            var t = [];
            if (null != e) for (var r in Object(e)) t.push(r);
            return t;
          })(e);
        var t = Ne(e),
          r = [];
        for (var n in e)
          ("constructor" != n || (!t && G.call(e, n))) && r.push(n);
        return r;
      }
      function Ie(e) {
        return Je(e) ? e : Re(e);
      }
      function je(e, t, r, n, i, a) {
        var s = 2 & i,
          o = e.length,
          c = t.length;
        if (o != c && !(s && c > o)) return !1;
        var l = a.get(e);
        if (l && a.get(t)) return l == t;
        var u = -1,
          d = !0,
          _ = 1 & i ? new ye() : void 0;
        for (a.set(e, t), a.set(t, e); ++u < o;) {
          var f = e[u],
            h = t[u];
          if (n) var p = s ? n(h, f, u, t, e, a) : n(f, h, u, e, t, a);
          if (void 0 !== p) {
            if (p) continue;
            d = !1;
            break;
          }
          if (_) {
            if (
              !H(t, function (e, t) {
                if (!_.has(t) && (f === e || r(f, e, n, i, a))) return _.add(t);
              })
            ) {
              d = !1;
              break;
            }
          } else if (f !== h && !r(f, h, n, i, a)) {
            d = !1;
            break;
          }
        }
        return (a.delete(e), a.delete(t), d);
      }
      function Ae(e) {
        return (function (e, t, r) {
          var n = t(e);
          return Je(e) ? n : O(n, r(e));
        })(e, ot, He);
      }
      function ze(e, t) {
        var r,
          n,
          i = e.__data__;
        return (
          "string" == (n = typeof (r = t)) ||
          "number" == n ||
          "symbol" == n ||
          "boolean" == n
            ? "__proto__" !== r
            : null === r
        )
          ? i["string" == typeof t ? "string" : "hash"]
          : i.map;
      }
      function Ye(e, t) {
        var r = (function (e, t) {
          return null == e ? void 0 : e[t];
        })(e, t);
        return De(r) ? r : void 0;
      }
      (($e.prototype.clear = function () {
        this.__data__ = ue ? ue(null) : {};
      }),
        ($e.prototype.delete = function (e) {
          return this.has(e) && delete this.__data__[e];
        }),
        ($e.prototype.get = function (e) {
          var t = this.__data__;
          if (ue) {
            var n = t[e];
            return n === r ? void 0 : n;
          }
          return G.call(t, e) ? t[e] : void 0;
        }),
        ($e.prototype.has = function (e) {
          var t = this.__data__;
          return ue ? void 0 !== t[e] : G.call(t, e);
        }),
        ($e.prototype.set = function (e, t) {
          return ((this.__data__[e] = ue && void 0 === t ? r : t), this);
        }),
        (be.prototype.clear = function () {
          this.__data__ = [];
        }),
        (be.prototype.delete = function (e) {
          var t = this.__data__,
            r = Ee(t, e);
          return (
            !(r < 0) && (r == t.length - 1 ? t.pop() : re.call(t, r, 1), !0)
          );
        }),
        (be.prototype.get = function (e) {
          var t = this.__data__,
            r = Ee(t, e);
          return r < 0 ? void 0 : t[r][1];
        }),
        (be.prototype.has = function (e) {
          return Ee(this.__data__, e) > -1;
        }),
        (be.prototype.set = function (e, t) {
          var r = this.__data__,
            n = Ee(r, e);
          return (n < 0 ? r.push([e, t]) : (r[n][1] = t), this);
        }),
        (we.prototype.clear = function () {
          this.__data__ = {
            hash: new $e(),
            map: new (se || be)(),
            string: new $e(),
          };
        }),
        (we.prototype.delete = function (e) {
          return ze(this, e).delete(e);
        }),
        (we.prototype.get = function (e) {
          return ze(this, e).get(e);
        }),
        (we.prototype.has = function (e) {
          return ze(this, e).has(e);
        }),
        (we.prototype.set = function (e, t) {
          return (ze(this, e).set(e, t), this);
        }),
        (ye.prototype.add = ye.prototype.push =
          function (e) {
            return (this.__data__.set(e, r), this);
          }),
        (ye.prototype.has = function (e) {
          return this.__data__.has(e);
        }),
        (ke.prototype.clear = function () {
          this.__data__ = new be();
        }),
        (ke.prototype.delete = function (e) {
          return this.__data__.delete(e);
        }),
        (ke.prototype.get = function (e) {
          return this.__data__.get(e);
        }),
        (ke.prototype.has = function (e) {
          return this.__data__.has(e);
        }),
        (ke.prototype.set = function (e, t) {
          var r = this.__data__;
          if (r instanceof be) {
            var n = r.__data__;
            if (!se || n.length < 199) return (n.push([e, t]), this);
            r = this.__data__ = new we(n);
          }
          return (r.set(e, t), this);
        }));
      var Oe = ne ? B(ne, Object) : lt,
        He = ne
          ? function (e) {
              for (var t = []; e;) (O(t, Oe(e)), (e = ee(e)));
              return t;
            }
          : lt,
        Ve = function (e) {
          return X.call(e);
        };
      function Pe(e, t) {
        return (
          !!(t = null == t ? n : t) &&
          ("number" == typeof e || M.test(e)) &&
          e > -1 &&
          e % 1 == 0 &&
          e < t
        );
      }
      function Be(e, t) {
        if (Je(e)) return !1;
        var r = typeof e;
        return (
          !(
            "number" != r &&
            "symbol" != r &&
            "boolean" != r &&
            null != e &&
            !nt(e)
          ) ||
          y.test(e) ||
          !w.test(e) ||
          (null != t && e in Object(t))
        );
      }
      function Ne(e) {
        var t = e && e.constructor;
        return e === (("function" == typeof t && t.prototype) || R);
      }
      function qe(e) {
        return e == e && !tt(e);
      }
      function Fe(e, t) {
        return function (r) {
          return null != r && r[e] === t && (void 0 !== t || e in Object(r));
        };
      }
      ((ae && Ve(new ae(new ArrayBuffer(1))) != b) ||
        (se && Ve(new se()) != u) ||
        (oe && Ve(oe.resolve()) != f) ||
        (ce && Ve(new ce()) != p) ||
        (le && Ve(new le()) != v)) &&
        (Ve = function (e) {
          var t = X.call(e),
            r = t == _ ? e.constructor : void 0,
            n = r ? We(r) : void 0;
          if (n)
            switch (n) {
              case de:
                return b;
              case _e:
                return u;
              case fe:
                return f;
              case he:
                return p;
              case pe:
                return v;
            }
          return t;
        });
      var Re = Ze(function (e) {
        var t;
        e =
          null == (t = e)
            ? ""
            : (function (e) {
                if ("string" == typeof e) return e;
                if (nt(e)) return ve ? ve.call(e) : "";
                var t = e + "";
                return "0" == t && 1 / e == -1 / 0 ? "-0" : t;
              })(t);
        var r = [];
        return (
          k.test(e) && r.push(""),
          e.replace(C, function (e, t, n, i) {
            r.push(n ? i.replace(E, "$1") : t || e);
          }),
          r
        );
      });
      function Ue(e) {
        if ("string" == typeof e || nt(e)) return e;
        var t = e + "";
        return "0" == t && 1 / e == -1 / 0 ? "-0" : t;
      }
      function We(e) {
        if (null != e) {
          try {
            return Z.call(e);
          } catch (e) {}
          try {
            return e + "";
          } catch (e) {}
        }
        return "";
      }
      function Ze(e, t) {
        if ("function" != typeof e || (t && "function" != typeof t))
          throw new TypeError("Expected a function");
        var r = function () {
          var n = arguments,
            i = t ? t.apply(this, n) : n[0],
            a = r.cache;
          if (a.has(i)) return a.get(i);
          var s = e.apply(this, n);
          return ((r.cache = a.set(i, s)), s);
        };
        return ((r.cache = new (Ze.Cache || we)()), r);
      }
      function Ge(e, t) {
        return e === t || (e != e && t != t);
      }
      function Xe(e) {
        return (
          (function (e) {
            return rt(e) && Ke(e);
          })(e) &&
          G.call(e, "callee") &&
          (!te.call(e, "callee") || X.call(e) == i)
        );
      }
      Ze.Cache = we;
      var Je = Array.isArray;
      function Ke(e) {
        return null != e && et(e.length) && !Qe(e);
      }
      function Qe(e) {
        var t = tt(e) ? X.call(e) : "";
        return t == l || "[object GeneratorFunction]" == t;
      }
      function et(e) {
        return "number" == typeof e && e > -1 && e % 1 == 0 && e <= n;
      }
      function tt(e) {
        var t = typeof e;
        return !!e && ("object" == t || "function" == t);
      }
      function rt(e) {
        return !!e && "object" == typeof e;
      }
      function nt(e) {
        return "symbol" == typeof e || (rt(e) && X.call(e) == g);
      }
      var it,
        at = Y
          ? ((it = Y),
            function (e) {
              return it(e);
            })
          : function (e) {
              return rt(e) && et(e.length) && !!T[X.call(e)];
            };
      function st(e) {
        return Ke(e)
          ? Ce(e)
          : (function (e) {
              if (!Ne(e)) return ie(e);
              var t = [];
              for (var r in Object(e))
                G.call(e, r) && "constructor" != r && t.push(r);
              return t;
            })(e);
      }
      function ot(e) {
        return Ke(e) ? Ce(e, !0) : Se(e);
      }
      function ct(e) {
        return e;
      }
      function lt() {
        return [];
      }
      e.exports = function (e, t) {
        return null == e
          ? {}
          : (function (e, t, r) {
              for (var n = -1, i = t.length, a = {}; ++n < i;) {
                var s = t[n],
                  o = e[s];
                r(o, s) && (a[s] = o);
              }
              return a;
            })(e, Ae(e), Le(t));
      };
    }),
    Fc = {
      _debug: !1,
      target: document.body,
      container: document.body,
      language: "fr",
      fallbackPublicationLogo: "",
      fallbackPublicationTitle: "",
      fallbackPublicationReleaseDate: Date.now(),
      articleIds: [],
      forceTemplate: void 0,
      croppedImages: !0,
      startArticle: "",
      adapter: {
        isAdvertisement: "isAdvertisement",
        publicationLogo: "publication.trimedLogoUrl",
        publicationTitle: "publication.title",
        publicationReleaseDate: "releaseDate",
        primeImage: "primeImage",
        rubric: "theme",
        surtitle: "surtitle",
        title: "title",
        subtitle: "subtitle",
        authors: "author",
        formattedUrl: "formattedUrl",
        issueBannerCover: "issue.coverUrl",
        issueBannerIssueNumber: "issue.issueNumber",
        issueBannerArticlePage: "pages",
        issueBannerPublicationDate: "issue.releaseDate",
        hasAudio: "hasAudio",
        mediaTrackId: "mediaTrackId",
        readingTime: "readingTime",
        wordsCount: "wordCounts",
        sections: "",
        sectionItems: "elements",
        itemType: "type",
        itemCaption: "caption",
        itemCredit: "credit",
        itemClass: "type",
        itemContent: "value",
        itemPreferredClasses: "preferredClasses",
        notes: "notes",
      },
      resources: {},
      allowTextSelection: !1,
      imagesEndpoint: "",
      isSearch: !1,
      isFromSmartReader: !1,
      fontSizeMin: 16,
      fontSizeMax: 32,
      ambient: { enabled: !0, default: "auto" },
      audio: { enabled: !1 },
      bookmark: {
        enabled: !1,
        bookmarkedArticles: [],
        set: () => !0,
        unset: () => !0,
      },
      issueBanner: { enabled: !1, generateLink: () => "" },
      print: { enabled: !1 },
      share: {
        enabled: !1,
        default: !1,
        baseUrl: "",
        platforms: ["email"],
        imagePlaceholder: "",
      },
      textToSpeech: { enabled: !1, portal: void 0 },
      closeButton: () => {},
      onArticleError: () => {},
      onArticleMounted: () => {},
    };
  class Rc extends ht {
    constructor(e) {
      (super(), ft(this, e, null, null, Z, {}));
    }
  }
  (vt(function (e, t) {
    e.exports = (function (e) {
      function t(e) {
        return e && "object" == typeof e && "default" in e ? e : { default: e };
      }
      var r = t(e),
        n = {
          name: "ca",
          weekdays:
            "Diumenge_Dilluns_Dimarts_Dimecres_Dijous_Divendres_Dissabte".split(
              "_",
            ),
          weekdaysShort: "Dg._Dl._Dt._Dc._Dj._Dv._Ds.".split("_"),
          weekdaysMin: "Dg_Dl_Dt_Dc_Dj_Dv_Ds".split("_"),
          months:
            "Gener_Febrer_Març_Abril_Maig_Juny_Juliol_Agost_Setembre_Octubre_Novembre_Desembre".split(
              "_",
            ),
          monthsShort:
            "Gen._Febr._Març_Abr._Maig_Juny_Jul._Ag._Set._Oct._Nov._Des.".split(
              "_",
            ),
          weekStart: 1,
          formats: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM [de] YYYY",
            LLL: "D MMMM [de] YYYY [a les] H:mm",
            LLLL: "dddd D MMMM [de] YYYY [a les] H:mm",
            ll: "D MMM YYYY",
            lll: "D MMM YYYY, H:mm",
            llll: "ddd D MMM YYYY, H:mm",
          },
          relativeTime: {
            future: "d'aquí %s",
            past: "fa %s",
            s: "uns segons",
            m: "un minut",
            mm: "%d minuts",
            h: "una hora",
            hh: "%d hores",
            d: "un dia",
            dd: "%d dies",
            M: "un mes",
            MM: "%d mesos",
            y: "un any",
            yy: "%d anys",
          },
          ordinal: function (e) {
            return (
              e +
              (1 === e || 3 === e ? "r" : 2 === e ? "n" : 4 === e ? "t" : "è")
            );
          },
        };
      return (r.default.locale(n, null, !0), n);
    })($t);
  }),
    vt(function (e, t) {
      e.exports = (function (e) {
        function t(e) {
          return e && "object" == typeof e && "default" in e
            ? e
            : { default: e };
        }
        var r = t(e),
          n = {
            s: "ein paar Sekunden",
            m: ["eine Minute", "einer Minute"],
            mm: "%d Minuten",
            h: ["eine Stunde", "einer Stunde"],
            hh: "%d Stunden",
            d: ["ein Tag", "einem Tag"],
            dd: ["%d Tage", "%d Tagen"],
            M: ["ein Monat", "einem Monat"],
            MM: ["%d Monate", "%d Monaten"],
            y: ["ein Jahr", "einem Jahr"],
            yy: ["%d Jahre", "%d Jahren"],
          };
        function i(e, t, r) {
          var i = n[r];
          return (Array.isArray(i) && (i = i[t ? 0 : 1]), i.replace("%d", e));
        }
        var a = {
          name: "de",
          weekdays:
            "Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split(
              "_",
            ),
          weekdaysShort: "So._Mo._Di._Mi._Do._Fr._Sa.".split("_"),
          weekdaysMin: "So_Mo_Di_Mi_Do_Fr_Sa".split("_"),
          months:
            "Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split(
              "_",
            ),
          monthsShort:
            "Jan._Feb._März_Apr._Mai_Juni_Juli_Aug._Sept._Okt._Nov._Dez.".split(
              "_",
            ),
          ordinal: function (e) {
            return e + ".";
          },
          weekStart: 1,
          yearStart: 4,
          formats: {
            LTS: "HH:mm:ss",
            LT: "HH:mm",
            L: "DD.MM.YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY HH:mm",
            LLLL: "dddd, D. MMMM YYYY HH:mm",
          },
          relativeTime: {
            future: "in %s",
            past: "vor %s",
            s: i,
            m: i,
            mm: i,
            h: i,
            hh: i,
            d: i,
            dd: i,
            M: i,
            MM: i,
            y: i,
            yy: i,
          },
        };
        return (r.default.locale(a, null, !0), a);
      })($t);
    }),
    vt(function (e, t) {
      e.exports = (function (e) {
        function t(e) {
          return e && "object" == typeof e && "default" in e
            ? e
            : { default: e };
        }
        var r = t(e),
          n = {
            name: "es",
            monthsShort:
              "ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic".split("_"),
            weekdays:
              "domingo_lunes_martes_miércoles_jueves_viernes_sábado".split("_"),
            weekdaysShort: "dom._lun._mar._mié._jue._vie._sáb.".split("_"),
            weekdaysMin: "do_lu_ma_mi_ju_vi_sá".split("_"),
            months:
              "enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre".split(
                "_",
              ),
            weekStart: 1,
            formats: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D [de] MMMM [de] YYYY",
              LLL: "D [de] MMMM [de] YYYY H:mm",
              LLLL: "dddd, D [de] MMMM [de] YYYY H:mm",
            },
            relativeTime: {
              future: "en %s",
              past: "hace %s",
              s: "unos segundos",
              m: "un minuto",
              mm: "%d minutos",
              h: "una hora",
              hh: "%d horas",
              d: "un día",
              dd: "%d días",
              M: "un mes",
              MM: "%d meses",
              y: "un año",
              yy: "%d años",
            },
            ordinal: function (e) {
              return e + "º";
            },
          };
        return (r.default.locale(n, null, !0), n);
      })($t);
    }),
    vt(function (e, t) {
      e.exports = (function (e) {
        function t(e) {
          return e && "object" == typeof e && "default" in e
            ? e
            : { default: e };
        }
        var r = t(e),
          n = {
            name: "fr",
            weekdays:
              "dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi".split("_"),
            weekdaysShort: "dim._lun._mar._mer._jeu._ven._sam.".split("_"),
            weekdaysMin: "di_lu_ma_me_je_ve_sa".split("_"),
            months:
              "janvier_février_mars_avril_mai_juin_juillet_août_septembre_octobre_novembre_décembre".split(
                "_",
              ),
            monthsShort:
              "janv._févr._mars_avr._mai_juin_juil._août_sept._oct._nov._déc.".split(
                "_",
              ),
            weekStart: 1,
            yearStart: 4,
            formats: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            relativeTime: {
              future: "dans %s",
              past: "il y a %s",
              s: "quelques secondes",
              m: "une minute",
              mm: "%d minutes",
              h: "une heure",
              hh: "%d heures",
              d: "un jour",
              dd: "%d jours",
              M: "un mois",
              MM: "%d mois",
              y: "un an",
              yy: "%d ans",
            },
            ordinal: function (e) {
              return e + (1 === e ? "er" : "");
            },
          };
        return (r.default.locale(n, null, !0), n);
      })($t);
    }),
    vt(function (e, t) {
      e.exports = (function (e) {
        function t(e) {
          return e && "object" == typeof e && "default" in e
            ? e
            : { default: e };
        }
        var r = t(e),
          n = {
            name: "it",
            weekdays:
              "domenica_lunedì_martedì_mercoledì_giovedì_venerdì_sabato".split(
                "_",
              ),
            weekdaysShort: "dom_lun_mar_mer_gio_ven_sab".split("_"),
            weekdaysMin: "do_lu_ma_me_gi_ve_sa".split("_"),
            months:
              "gennaio_febbraio_marzo_aprile_maggio_giugno_luglio_agosto_settembre_ottobre_novembre_dicembre".split(
                "_",
              ),
            weekStart: 1,
            monthsShort:
              "gen_feb_mar_apr_mag_giu_lug_ago_set_ott_nov_dic".split("_"),
            formats: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            relativeTime: {
              future: "tra %s",
              past: "%s fa",
              s: "qualche secondo",
              m: "un minuto",
              mm: "%d minuti",
              h: "un'ora",
              hh: "%d ore",
              d: "un giorno",
              dd: "%d giorni",
              M: "un mese",
              MM: "%d mesi",
              y: "un anno",
              yy: "%d anni",
            },
            ordinal: function (e) {
              return e + "º";
            },
          };
        return (r.default.locale(n, null, !0), n);
      })($t);
    }),
    vt(function (e, t) {
      e.exports = (function (e) {
        function t(e) {
          return e && "object" == typeof e && "default" in e
            ? e
            : { default: e };
        }
        var r = t(e),
          n = {
            name: "nl",
            weekdays:
              "zondag_maandag_dinsdag_woensdag_donderdag_vrijdag_zaterdag".split(
                "_",
              ),
            weekdaysShort: "zo._ma._di._wo._do._vr._za.".split("_"),
            weekdaysMin: "zo_ma_di_wo_do_vr_za".split("_"),
            months:
              "januari_februari_maart_april_mei_juni_juli_augustus_september_oktober_november_december".split(
                "_",
              ),
            monthsShort:
              "jan_feb_mrt_apr_mei_jun_jul_aug_sep_okt_nov_dec".split("_"),
            ordinal: function (e) {
              return (
                "[" + e + (1 === e || 8 === e || e >= 20 ? "ste" : "de") + "]"
              );
            },
            weekStart: 1,
            yearStart: 4,
            formats: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD-MM-YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            relativeTime: {
              future: "over %s",
              past: "%s geleden",
              s: "een paar seconden",
              m: "een minuut",
              mm: "%d minuten",
              h: "een uur",
              hh: "%d uur",
              d: "een dag",
              dd: "%d dagen",
              M: "een maand",
              MM: "%d maanden",
              y: "een jaar",
              yy: "%d jaar",
            },
          };
        return (r.default.locale(n, null, !0), n);
      })($t);
    }));
  const { document: Uc, window: Wc } = se;
  function Zc(e) {
    let t, r;
    return (
      (t = new Yc({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Gc(e) {
    let t, r;
    return (
      (t = new Pc({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          lt(t.$$.fragment, e);
        },
        m(e, n) {
          (ut(t, e, n), (r = !0));
        },
        i(e) {
          r || (st(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (ot(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          dt(t, e);
        },
      }
    );
  }
  function Xc(e) {
    let t, r, n, i, a, s, o, c, l, u, d, _, f;
    ((i = new Rc({})), (o = new cc({})));
    let h = e[2].share.enabled && e[3] && e[4] && Zc(),
      p = e[5].open && Gc();
    return {
      c() {
        ((t = pe("style")),
          (r = ge(
            "body {\n\n    margin: 0px\n}\n\n    #article {\n\n    height: 100vh;\n\n    width: 100%\n}",
          )),
          (n = ve()),
          ct(i.$$.fragment),
          (a = ve()),
          (s = pe("div")),
          ct(o.$$.fragment),
          (c = ve()),
          h && h.c(),
          (l = ve()),
          p && p.c(),
          this.h());
      },
      l(e) {
        const u = (function (e, t) {
          const r = [];
          let n = 0;
          for (const i of t.childNodes)
            if (8 === i.nodeType) {
              const t = i.textContent.trim();
              t === `HEAD_${e}_END`
                ? ((n -= 1), r.push(i))
                : t === `HEAD_${e}_START` && ((n += 1), r.push(i));
            } else n > 0 && r.push(i);
          return r;
        })("svelte-1t2djjj", Uc.head);
        t = Te(u, "STYLE", {});
        var d = Ce(t);
        ((r = Le(
          d,
          "body {\n\n    margin: 0px\n}\n\n    #article {\n\n    height: 100vh;\n\n    width: 100%\n}",
        )),
          d.forEach(fe),
          u.forEach(fe),
          (n = Se(e)),
          lt(i.$$.fragment, e),
          (a = Se(e)),
          (s = Te(e, "DIV", { class: !0 })));
        var _ = Ce(s);
        (lt(o.$$.fragment, _),
          (c = Se(_)),
          h && h.l(_),
          (l = Se(_)),
          p && p.l(_),
          _.forEach(fe),
          this.h());
      },
      h() {
        ke(s, "class", (u = "ac-app ac-app-" + e[1] + " svelte-16wyad9"));
      },
      m(u, m) {
        (ue(Uc.head, t),
          ue(t, r),
          _e(u, n, m),
          ut(i, u, m),
          _e(u, a, m),
          _e(u, s, m),
          ut(o, s, null),
          ue(s, c),
          h && h.m(s, null),
          ue(s, l),
          p && p.m(s, null),
          e[8](s),
          (d = !0),
          _ ||
            ((f = [be(Wc, "click", e[6]), be(Wc, "keydown", Bc)]), (_ = !0)));
      },
      p(e, [t]) {
        (e[2].share.enabled && e[3] && e[4]
          ? h
            ? 28 & t && st(h, 1)
            : ((h = Zc()), h.c(), st(h, 1), h.m(s, l))
          : h &&
            (it(),
            ot(h, 1, 1, () => {
              h = null;
            }),
            at()),
          e[5].open
            ? p
              ? 32 & t && st(p, 1)
              : ((p = Gc()), p.c(), st(p, 1), p.m(s, null))
            : p &&
              (it(),
              ot(p, 1, 1, () => {
                p = null;
              }),
              at()),
          (!d ||
            (2 & t &&
              u !== (u = "ac-app ac-app-" + e[1] + " svelte-16wyad9"))) &&
            ke(s, "class", u));
      },
      i(e) {
        d ||
          (st(i.$$.fragment, e), st(o.$$.fragment, e), st(h), st(p), (d = !0));
      },
      o(e) {
        (ot(i.$$.fragment, e), ot(o.$$.fragment, e), ot(h), ot(p), (d = !1));
      },
      d(r) {
        (fe(t),
          r && fe(n),
          dt(i, r),
          r && fe(a),
          r && fe(s),
          dt(o),
          h && h.d(),
          p && p.d(),
          e[8](null),
          (_ = !1),
          U(f));
      },
    };
  }
  function Jc(e, t, r) {
    let n, i, a, s, o, c;
    var l;
    (Q(e, Tt, (e) => r(12, (n = e))),
      Q(e, Et, (e) => r(2, (i = e))),
      Q(e, yt, (e) => r(13, (a = e))),
      Q(e, xt, (e) => r(3, (s = e))),
      Q(e, jt, (e) => r(4, (o = e))),
      Q(e, Yt, (e) => r(5, (c = e))),
      $t.extend(wt),
      $t.extend(bt));
    let u,
      d,
      _,
      { config: f = {} } = t,
      h = ar();
    (!(function (e) {
      (Et.set(e),
        ["auto", "dark", "light"].includes(e.ambient.default) &&
          yt.set(e.ambient.default),
        "boolean" == typeof e.share.default && jt.set(e.share.default),
        0 === e.articleIds.length && Lt.set(!0));
      let t = e.startArticle;
      if (
        (e.articleIds.length > 0 &&
          !e.articleIds.find((e) => e === t) &&
          (t = e.articleIds[0]),
        e.bookmark.bookmarkedArticles.length > 0)
      ) {
        const t = e.bookmark.bookmarkedArticles.filter((t) =>
          e.articleIds.find((e) => e === t),
        );
        Ct.set(t);
      }
      At.set(t);
    })(
      ((e = {}) => {
        const t = Nc(
          {},
          Fc,
          qc(e, (e, t) => "_" !== t[0]),
          {},
        );
        return (
          ["ca", "de", "en", "es", "fr", "it", "nl"].includes(t.language) ||
            (t.language = "fr"),
          (t.articleIds = t.articleIds.filter((e, t, r) => r.indexOf(e) === t)),
          t
        );
      })(f),
    ),
      i._debug && console.log(i));
    const p =
      null === (l = window.matchMedia) || void 0 === l
        ? void 0
        : l.call(window, "(prefers-color-scheme: dark)");
    function m() {
      (r(1, (h = ar())),
        document.documentElement.setAttribute("cgs-data-theme", h));
    }
    return (
      Ne(() => {
        var e;
        const t = i.ambient.force || cr("acAmbient");
        i.ambient.enabled &&
          t &&
          (["auto", "dark", "light"].includes(t)
            ? ae(yt, (a = t), a)
            : lr("acAmbient"));
        const s = cr("acFontSize");
        if (s) {
          const e = parseInt(s);
          e >= i.fontSizeMin && e <= i.fontSizeMax
            ? ae(Tt, (n = e), n)
            : lr("acAmbient");
        }
        (n || ae(Tt, (n = i.fontSizeMin), n),
          null === (e = null == p ? void 0 : p.addEventListener) ||
            void 0 === e ||
            e.call(p, "change", m),
          (u = yt.subscribe(m)),
          (d = Tt.subscribe(() => {
            (r(0, (_.style.fontSize = `${n}px`), _),
              ur("acFontSize", n.toString()));
          })));
      }),
      qe(() => {
        var e;
        (u(),
          null === (e = null == p ? void 0 : p.removeEventListener) ||
            void 0 === e ||
            e.call(p, "change", m),
          d());
        const t = document.documentElement.getAttribute("cgs-data-theme");
        t
          ? document.documentElement.setAttribute("cgs-data-theme", t)
          : document.documentElement.removeAttribute("cgs-data-theme");
      }),
      (e.$$set = (e) => {
        "config" in e && r(7, (f = e.config));
      }),
      [
        _,
        h,
        i,
        s,
        o,
        c,
        function () {
          Dt.set(!1);
        },
        f,
        function (e) {
          Ue[e ? "unshift" : "push"](() => {
            ((_ = e), r(0, _));
          });
        },
      ]
    );
  }
  class Kc extends ht {
    constructor(e) {
      (super(), ft(this, e, Jc, Xc, Z, { config: 7 }));
    }
  }
  var Qc;
  let el;
  return (
    o(Qc) || (A(Qc), z(Qc), Y(Qc), N(Qc), H(Qc), V(Qc), P(Qc)),
    (e.destroy = function () {
      el &&
        (el.$destroy(),
        yt.set("auto"),
        kt.set({}),
        Ct.set([]),
        Et.set(void 0),
        xt.set(void 0),
        Mt.set(void 0),
        Tt.set(0),
        Dt.set(!1),
        Lt.set(!1),
        St.set(!1),
        jt.set(!1),
        At.set(""),
        Yt.set({ open: !1, text: "", onCancel: () => {} }));
    }),
    (e.init = function (e) {
      el = new Kc({ target: e.target, hydrate: !0, props: { config: e } });
    }),
    (e.updateArticles = function (e) {
      (kt.set({}),
        Et.set(Object.assign(Object.assign({}, K(Et)), { articleIds: e })));
    }),
    Object.defineProperty(e, "__esModule", { value: !0 }),
    e
  );
})({});
