var Reader = (function (e, t) {
  "use strict";
  function r(e) {
    return e && "object" == typeof e && "default" in e ? e : { default: e };
  }
  var i = r(t);
  const n = (e) =>
    void 0 === e || "auto" === e || "instant" === e || "smooth" === e;
  function a(e, t) {
    ((this.scrollLeft = e), (this.scrollTop = t));
  }
  const o = (e, t, r = "cannot convert to dictionary.") =>
      `Failed to execute '${e}' on '${t}': ${r}`,
    l = (e, t, r) =>
      o(
        e,
        t,
        `The provided value '${r}' is not a valid enum value of type ScrollBehavior.`,
      ),
    s = (e, t, r) => {
      var i;
      const n = `__SEAMLESS.BACKUP$${t}`;
      return (
        e[n] ||
          !e[t] ||
          (null === (i = e[t]) || void 0 === i ? void 0 : i.__isPolyfill) ||
          (e[n] = e[t]),
        e[n] || r
      );
    },
    c = (e) => {
      const t = typeof e;
      return null !== e && ("object" === t || "function" === t);
    },
    d = (e) =>
      "scrollBehavior" in window.document.documentElement.style &&
      !0 !== (null == e ? void 0 : e.forcePolyfill),
    u = (e) => {
      Object.defineProperty(e, "__isPolyfill", { value: !0 });
    },
    f = (e, t) => {
      (u(t),
        [
          HTMLElement.prototype,
          SVGElement.prototype,
          Element.prototype,
        ].forEach((r) => {
          (s(r, e), (r[e] = t));
        }));
    },
    h = (e) =>
      e.ownerDocument.scrollingElement || e.ownerDocument.documentElement;
  const p = (e) => 0.5 * (1 - Math.cos(Math.PI * e));
  function g() {
    var e;
    let t;
    return (
      (t = (null === (e = window.performance) || void 0 === e ? void 0 : e.now)
        ? () => window.performance.now()
        : () => window.Date.now()),
      (g = t),
      t()
    );
  }
  const _ = (e) => {
      const t = (g() - e.timeStamp) / (e.duration || 500);
      if (t > 1) return (e.method(e.targetX, e.targetY), void e.callback());
      const r = (e.timingFunc || p)(t),
        i = e.startX + (e.targetX - e.startX) * r,
        n = e.startY + (e.targetY - e.startY) * r;
      (e.method(i, n),
        (e.rafId = window.requestAnimationFrame(() => {
          _(e);
        })));
    },
    m = (e) => (isFinite(e) ? Number(e) : 0),
    v = (e, t, r) => {
      var i, n;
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
        l = e.scrollTop,
        c = m(null !== (i = t.left) && void 0 !== i ? i : o),
        d = m(null !== (n = t.top) && void 0 !== n ? n : l);
      if (c === o && d === l) return;
      const u = s(HTMLElement.prototype, "scroll", a),
        f = s(Object.getPrototypeOf(e), "scroll", u).bind(e);
      if ("smooth" !== t.behavior) return void f(c, d);
      const h = () => {
          (window.removeEventListener("wheel", v),
            window.removeEventListener("touchmove", v));
        },
        p = Object.assign(Object.assign({}, r), {
          timeStamp: g(),
          startX: o,
          startY: l,
          targetX: c,
          targetY: d,
          rafId: 0,
          method: f,
          callback: () => {
            h();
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
          (window.cancelAnimationFrame(p.rafId), h());
        };
      (window.addEventListener("wheel", v, { passive: !0, once: !0 }),
        window.addEventListener("touchmove", v, { passive: !0, once: !0 }),
        _(p));
    },
    y = (e) => (t, r, i) => {
      const [a, s] =
        (d = t).window === d
          ? [h(t.document.documentElement), "Window"]
          : [t, "Element"];
      var d;
      const u = null != r ? r : {};
      if (!c(u)) throw new TypeError(o(e, s));
      if (!n(u.behavior)) throw new TypeError(l(e, s, u.behavior));
      ("scrollBy" === e &&
        ((u.left = m(u.left) + a.scrollLeft), (u.top = m(u.top) + a.scrollTop)),
        v(a, u, i));
    },
    C = y("scroll"),
    w = y("scrollTo"),
    x = y("scrollBy"),
    b = C,
    $ = (e) => {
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
    E = (e, t, r, i) => {
      let n = 0;
      switch ((t || (n ^= 2), e)) {
        case 0:
          ((n = (n >> 1) | ((1 & n) << 1)), ([r, i] = [i, r]));
          break;
        case 1:
        case 3:
          n ^= 1;
          break;
        case 4:
          n ^= 2;
      }
      return [n, r, i];
    },
    k = (e) =>
      !(1 & ~E($(e.writingMode), "rtl" !== e.direction, void 0, void 0)[0]),
    M = (e, t, r, i, n, a, o) =>
      0 !== e
        ? e
        : (n < t && a > r) || (n > t && a < r)
          ? null
          : (n <= t && o <= i) || (a >= r && o >= i)
            ? 2
            : (a > r && o < i) || (n < t && o > i)
              ? 3
              : null,
    L = (e) => "visible" !== e && "clip" !== e,
    D = (e, t) =>
      (e.clientHeight < e.scrollHeight || e.clientWidth < e.scrollWidth) &&
      (L(t.overflowY) || L(t.overflowX) || e === h(e)),
    S = (e) => {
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
    A = (e, t, r) => {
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
    B = (e, t) => {
      var r, i, n;
      const a =
          null === (r = e.ownerDocument.defaultView) || void 0 === r
            ? void 0
            : r.visualViewport,
        [o, l, s, c] =
          e === h(e)
            ? [
                0,
                0,
                null !== (i = null == a ? void 0 : a.width) && void 0 !== i
                  ? i
                  : e.clientWidth,
                null !== (n = null == a ? void 0 : a.height) && void 0 !== n
                  ? n
                  : e.clientHeight,
              ]
            : [t.left, t.top, e.clientWidth, e.clientHeight],
        d = o + e.clientLeft,
        u = l + e.clientTop;
      return [u, d + s, u + c, d];
    },
    V = (e, t) => {
      const r = [];
      let i = e.ownerDocument,
        n = i.defaultView;
      if (!n) return r;
      const a = window.getComputedStyle(e),
        o = "rtl" !== a.direction,
        l = $(
          a.writingMode ||
            a.getPropertyValue("-webkit-writing-mode") ||
            a.getPropertyValue("-ms-writing-mode"),
        ),
        [s, c] = ((e, t, r) => {
          const [i, n, a] = E(t, r, e.block || "start", e.inline || "nearest");
          return [n, a].map((e, t) => {
            switch (e) {
              case "center":
                return 1;
              case "nearest":
                return 0;
              default:
                return ("start" === e) == !((i >> t) & 1) ? 2 : 3;
            }
          });
        })(t, l, o);
      let [d, u, f, h] = ((e, t, r) => {
        const { top: i, right: n, bottom: a, left: o } = t,
          l =
            ((s = e.ownerDocument),
            ["scroll-margin", "scroll-snap-margin"].filter(
              (e) => e in s.documentElement.style,
            )[0]);
        var s;
        if (!l) return [i, n, a, o];
        const c = (e) => {
          const t = r.getPropertyValue(`${l}-${e}`);
          return parseInt(t, 10) || 0;
        };
        return [i - c("top"), n + c("right"), a + c("bottom"), o - c("left")];
      })(e, e.getBoundingClientRect(), a);
      for (let a = S(e); null !== a; a = S(a)) {
        if (i !== a.ownerDocument) {
          if (((i = a.ownerDocument), (n = i.defaultView), !n)) break;
          const { left: e, top: t } = a.getBoundingClientRect();
          ((d += t), (u += e), (f += t), (h += e));
        }
        const e = n.getComputedStyle(a);
        if ("fixed" === e.position) break;
        if (!D(a, e)) continue;
        const o = a.getBoundingClientRect(),
          [l, p, g, _] = B(a, o),
          m = M(s, _, p, a.clientWidth, h, u, u - h),
          v = M(c, l, g, a.clientHeight, d, f, f - d),
          y = null === m ? 0 : A(m, h, u) - A(m, _, p),
          C = null === v ? 0 : A(v, d, f) - A(v, l, g),
          w = k(e)
            ? T(y, -a.scrollWidth + a.clientWidth - a.scrollLeft, -a.scrollLeft)
            : T(y, -a.scrollLeft, a.scrollWidth - a.clientWidth - a.scrollLeft),
          x = T(C, -a.scrollTop, a.scrollHeight - a.clientHeight - a.scrollTop);
        (r.push([
          a,
          {
            left: a.scrollLeft + w,
            top: a.scrollTop + x,
            behavior: t.behavior,
          },
        ]),
          (d = Math.max(d - x, l)),
          (u = Math.min(u - w, p)),
          (f = Math.min(f - x, g)),
          (h = Math.max(h - w, _)));
      }
      return r;
    },
    I = (e, t, r) => {
      const i = t || {};
      if (!n(i.behavior))
        throw new TypeError(l("scrollIntoView", "Element", i.behavior));
      V(e, i).forEach(([e, t]) => {
        b(e, t, r);
      });
    },
    P = (e, t) => (r) => {
      if (d(r)) return;
      const i = { scroll: C, scrollTo: w, scrollBy: x }[e];
      t(e, function () {
        const e = arguments;
        if (1 === arguments.length) return void i(this, e[0], r);
        i(this, { left: e[0], top: e[1] });
      });
    },
    O = P("scroll", f),
    F = P("scrollTo", f),
    j = P("scrollBy", f),
    H = (e, t) => {
      (u(t), s(window, e), (window[e] = t));
    },
    z = P("scroll", H),
    Y = P("scrollTo", H),
    N = P("scrollBy", H);
  function Z(e) {
    I(this, { block: null == e || e ? "start" : "end", inline: "nearest" });
  }
  const q = (e) => {
    if (d(e)) return;
    const t = s(window.HTMLElement.prototype, "scrollIntoView", Z);
    f("scrollIntoView", function () {
      const r = arguments,
        i = r[0];
      1 === r.length && c(i) ? I(this, i, e) : t.apply(this, r);
    });
  };
  function U() {}
  function R(e) {
    return e();
  }
  function G() {
    return Object.create(null);
  }
  function W(e) {
    e.forEach(R);
  }
  function X(e) {
    return "function" == typeof e;
  }
  function J(e, t) {
    return e != e
      ? t == t
      : e !== t || (e && "object" == typeof e) || "function" == typeof e;
  }
  let Q;
  function K(e, t) {
    return (Q || (Q = document.createElement("a")), (Q.href = t), e === Q.href);
  }
  function ee(e, ...t) {
    if (null == e) return U;
    const r = e.subscribe(...t);
    return r.unsubscribe ? () => r.unsubscribe() : r;
  }
  function te(e) {
    let t;
    return (ee(e, (e) => (t = e))(), t);
  }
  function re(e, t, r) {
    e.$$.on_destroy.push(ee(t, r));
  }
  function ie(e, t, r, i) {
    if (e) {
      const n = ne(e, t, r, i);
      return e[0](n);
    }
  }
  function ne(e, t, r, i) {
    return e[1] && i
      ? (function (e, t) {
          for (const r in t) e[r] = t[r];
          return e;
        })(r.ctx.slice(), e[1](i(t)))
      : r.ctx;
  }
  function ae(e, t, r, i) {
    if (e[2] && i) {
      const n = e[2](i(r));
      if (void 0 === t.dirty) return n;
      if ("object" == typeof n) {
        const e = [],
          r = Math.max(t.dirty.length, n.length);
        for (let i = 0; i < r; i += 1) e[i] = t.dirty[i] | n[i];
        return e;
      }
      return t.dirty | n;
    }
    return t.dirty;
  }
  function oe(e, t, r, i, n, a) {
    if (n) {
      const o = ne(t, r, i, a);
      e.p(o, n);
    }
  }
  function le(e) {
    if (e.ctx.length > 32) {
      const t = [],
        r = e.ctx.length / 32;
      for (let e = 0; e < r; e++) t[e] = -1;
      return t;
    }
    return -1;
  }
  function se(e, t, r) {
    return (e.set(r), t);
  }
  function ce(e) {
    return e && X(e.destroy) ? e.destroy : U;
  }
  const de =
    "undefined" != typeof window
      ? window
      : "undefined" != typeof globalThis
        ? globalThis
        : global;
  let ue,
    fe,
    he = !1;
  function pe(e, t, r, i) {
    for (; e < t;) {
      const n = e + ((t - e) >> 1);
      r(n) <= i ? (e = n + 1) : (t = n);
    }
    return e;
  }
  function ge(e, t) {
    if (he) {
      for (
        !(function (e) {
          if (e.hydrate_init) return;
          e.hydrate_init = !0;
          let t = e.childNodes;
          if ("HEAD" === e.nodeName) {
            const e = [];
            for (let r = 0; r < t.length; r++) {
              const i = t[r];
              void 0 !== i.claim_order && e.push(i);
            }
            t = e;
          }
          const r = new Int32Array(t.length + 1),
            i = new Int32Array(t.length);
          r[0] = -1;
          let n = 0;
          for (let e = 0; e < t.length; e++) {
            const a = t[e].claim_order,
              o =
                (n > 0 && t[r[n]].claim_order <= a
                  ? n + 1
                  : pe(1, n, (e) => t[r[e]].claim_order, a)) - 1;
            i[e] = r[o] + 1;
            const l = o + 1;
            ((r[l] = e), (n = Math.max(l, n)));
          }
          const a = [],
            o = [];
          let l = t.length - 1;
          for (let e = r[n] + 1; 0 != e; e = i[e - 1]) {
            for (a.push(t[e - 1]); l >= e; l--) o.push(t[l]);
            l--;
          }
          for (; l >= 0; l--) o.push(t[l]);
          (a.reverse(), o.sort((e, t) => e.claim_order - t.claim_order));
          for (let t = 0, r = 0; t < o.length; t++) {
            for (; r < a.length && o[t].claim_order >= a[r].claim_order;) r++;
            const i = r < a.length ? a[r] : null;
            e.insertBefore(o[t], i);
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
  function _e(e, t, r) {
    he && !r
      ? ge(e, t)
      : (t.parentNode === e && t.nextSibling == r) ||
        e.insertBefore(t, r || null);
  }
  function me(e) {
    e.parentNode && e.parentNode.removeChild(e);
  }
  function ve(e, t) {
    for (let r = 0; r < e.length; r += 1) e[r] && e[r].d(t);
  }
  function ye(e) {
    return document.createElement(e);
  }
  function Ce(e) {
    return document.createElementNS("http://www.w3.org/2000/svg", e);
  }
  function we(e) {
    return document.createTextNode(e);
  }
  function xe() {
    return we(" ");
  }
  function be() {
    return we("");
  }
  function $e(e, t, r, i) {
    return (e.addEventListener(t, r, i), () => e.removeEventListener(t, r, i));
  }
  function Ee(e) {
    return function (t) {
      return (t.preventDefault(), e.call(this, t));
    };
  }
  function ke(e) {
    return function (t) {
      return (t.stopPropagation(), e.call(this, t));
    };
  }
  function Me(e, t, r) {
    null == r
      ? e.removeAttribute(t)
      : e.getAttribute(t) !== r && e.setAttribute(t, r);
  }
  function Le(e) {
    return Array.from(e.childNodes);
  }
  function De(e, t, r, i, n = !1) {
    !(function (e) {
      void 0 === e.claim_info &&
        (e.claim_info = { last_index: 0, total_claimed: 0 });
    })(e);
    const a = (() => {
      for (let i = e.claim_info.last_index; i < e.length; i++) {
        const a = e[i];
        if (t(a)) {
          const t = r(a);
          return (
            void 0 === t ? e.splice(i, 1) : (e[i] = t),
            n || (e.claim_info.last_index = i),
            a
          );
        }
      }
      for (let i = e.claim_info.last_index - 1; i >= 0; i--) {
        const a = e[i];
        if (t(a)) {
          const t = r(a);
          return (
            void 0 === t ? e.splice(i, 1) : (e[i] = t),
            n
              ? void 0 === t && e.claim_info.last_index--
              : (e.claim_info.last_index = i),
            a
          );
        }
      }
      return i();
    })();
    return (
      (a.claim_order = e.claim_info.total_claimed),
      (e.claim_info.total_claimed += 1),
      a
    );
  }
  function Se(e, t, r, i) {
    return De(
      e,
      (e) => e.nodeName === t,
      (e) => {
        const t = [];
        for (let i = 0; i < e.attributes.length; i++) {
          const n = e.attributes[i];
          r[n.name] || t.push(n.name);
        }
        t.forEach((t) => e.removeAttribute(t));
      },
      () => i(t),
    );
  }
  function Te(e, t, r) {
    return Se(e, t, r, ye);
  }
  function Ae(e, t, r) {
    return Se(e, t, r, Ce);
  }
  function Be(e, t) {
    return De(
      e,
      (e) => 3 === e.nodeType,
      (e) => {
        const r = "" + t;
        if (e.data.startsWith(r)) {
          if (e.data.length !== r.length) return e.splitText(r.length);
        } else e.data = r;
      },
      () => we(t),
      !0,
    );
  }
  function Ve(e) {
    return Be(e, " ");
  }
  function Ie(e, t) {
    ((t = "" + t), e.data !== t && (e.data = t));
  }
  function Pe(e, t, r, i) {
    null == r
      ? e.style.removeProperty(t)
      : e.style.setProperty(t, r, i ? "important" : "");
  }
  function Oe() {
    if (void 0 === ue) {
      ue = !1;
      try {
        "undefined" != typeof window && window.parent && window.parent.document;
      } catch (e) {
        ue = !0;
      }
    }
    return ue;
  }
  function Fe(e, t) {
    "static" === getComputedStyle(e).position &&
      (e.style.position = "relative");
    const r = ye("iframe");
    (r.setAttribute(
      "style",
      "display: block; position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; border: 0; opacity: 0; pointer-events: none; z-index: -1;",
    ),
      r.setAttribute("aria-hidden", "true"),
      (r.tabIndex = -1));
    const i = Oe();
    let n;
    return (
      i
        ? ((r.src =
            "data:text/html,<script>onresize=function(){parent.postMessage(0,'*')}<\/script>"),
          (n = $e(window, "message", (e) => {
            e.source === r.contentWindow && t();
          })))
        : ((r.src = "about:blank"),
          (r.onload = () => {
            ((n = $e(r.contentWindow, "resize", t)), t());
          })),
      (function (e, t) {
        e.appendChild(t);
      })(e, r),
      () => {
        ((i || (n && r.contentWindow)) && n(), me(r));
      }
    );
  }
  function je(e, t, r) {
    e.classList[r ? "add" : "remove"](t);
  }
  function He(e, t) {
    return new e(t);
  }
  function ze(e) {
    fe = e;
  }
  function Ye() {
    if (!fe)
      throw new Error("Function called outside component initialization");
    return fe;
  }
  function Ne(e) {
    Ye().$$.on_mount.push(e);
  }
  function Ze(e) {
    Ye().$$.on_destroy.push(e);
  }
  function qe(e, t) {
    const r = e.$$.callbacks[t.type];
    r && r.slice().forEach((e) => e.call(this, t));
  }
  const Ue = [],
    Re = [];
  let Ge = [];
  const We = [],
    Xe = Promise.resolve();
  let Je = !1;
  function Qe(e) {
    Ge.push(e);
  }
  const Ke = new Set();
  let et = 0;
  function tt() {
    if (0 !== et) return;
    const e = fe;
    do {
      try {
        for (; et < Ue.length;) {
          const e = Ue[et];
          (et++, ze(e), rt(e.$$));
        }
      } catch (e) {
        throw ((Ue.length = 0), (et = 0), e);
      }
      for (ze(null), Ue.length = 0, et = 0; Re.length;) Re.pop()();
      for (let e = 0; e < Ge.length; e += 1) {
        const t = Ge[e];
        Ke.has(t) || (Ke.add(t), t());
      }
      Ge.length = 0;
    } while (Ue.length);
    for (; We.length;) We.pop()();
    ((Je = !1), Ke.clear(), ze(e));
  }
  function rt(e) {
    if (null !== e.fragment) {
      (e.update(), W(e.before_update));
      const t = e.dirty;
      ((e.dirty = [-1]),
        e.fragment && e.fragment.p(e.ctx, t),
        e.after_update.forEach(Qe));
    }
  }
  const it = new Set();
  let nt;
  function at() {
    nt = { r: 0, c: [], p: nt };
  }
  function ot() {
    (nt.r || W(nt.c), (nt = nt.p));
  }
  function lt(e, t) {
    e && e.i && (it.delete(e), e.i(t));
  }
  function st(e, t, r, i) {
    if (e && e.o) {
      if (it.has(e)) return;
      (it.add(e),
        nt.c.push(() => {
          (it.delete(e), i && (r && e.d(1), i()));
        }),
        e.o(t));
    } else i && i();
  }
  function ct(e) {
    e && e.c();
  }
  function dt(e, t) {
    e && e.l(t);
  }
  function ut(e, t, r, i) {
    const { fragment: n, after_update: a } = e.$$;
    (n && n.m(t, r),
      i ||
        Qe(() => {
          const t = e.$$.on_mount.map(R).filter(X);
          (e.$$.on_destroy ? e.$$.on_destroy.push(...t) : W(t),
            (e.$$.on_mount = []));
        }),
      a.forEach(Qe));
  }
  function ft(e, t) {
    const r = e.$$;
    null !== r.fragment &&
      (!(function (e) {
        const t = [],
          r = [];
        (Ge.forEach((i) => (-1 === e.indexOf(i) ? t.push(i) : r.push(i))),
          r.forEach((e) => e()),
          (Ge = t));
      })(r.after_update),
      W(r.on_destroy),
      r.fragment && r.fragment.d(t),
      (r.on_destroy = r.fragment = null),
      (r.ctx = []));
  }
  function ht(e, t) {
    (-1 === e.$$.dirty[0] &&
      (Ue.push(e), Je || ((Je = !0), Xe.then(tt)), e.$$.dirty.fill(0)),
      (e.$$.dirty[(t / 31) | 0] |= 1 << (t % 31)));
  }
  function pt(e, t, r, i, n, a, o, l = [-1]) {
    const s = fe;
    ze(e);
    const c = (e.$$ = {
      fragment: null,
      ctx: [],
      props: a,
      update: U,
      not_equal: n,
      bound: G(),
      on_mount: [],
      on_destroy: [],
      on_disconnect: [],
      before_update: [],
      after_update: [],
      context: new Map(t.context || (s ? s.$$.context : [])),
      callbacks: G(),
      dirty: l,
      skip_bound: !1,
      root: t.target || s.$$.root,
    });
    o && o(c.root);
    let d = !1;
    if (
      ((c.ctx = r
        ? r(e, t.props || {}, (t, r, ...i) => {
            const a = i.length ? i[0] : r;
            return (
              c.ctx &&
                n(c.ctx[t], (c.ctx[t] = a)) &&
                (!c.skip_bound && c.bound[t] && c.bound[t](a), d && ht(e, t)),
              r
            );
          })
        : []),
      c.update(),
      (d = !0),
      W(c.before_update),
      (c.fragment = !!i && i(c.ctx)),
      t.target)
    ) {
      if (t.hydrate) {
        he = !0;
        const e = Le(t.target);
        (c.fragment && c.fragment.l(e), e.forEach(me));
      } else c.fragment && c.fragment.c();
      (t.intro && lt(e.$$.fragment),
        ut(e, t.target, t.anchor, t.customElement),
        (he = !1),
        tt());
    }
    ze(s);
  }
  class gt {
    $destroy() {
      (ft(this, 1), (this.$destroy = U));
    }
    $on(e, t) {
      if (!X(t)) return U;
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
  const _t = [];
  function mt(e, t = U) {
    let r;
    const i = new Set();
    function n(t) {
      if (J(e, t) && ((e = t), r)) {
        const t = !_t.length;
        for (const t of i) (t[1](), _t.push(t, e));
        if (t) {
          for (let e = 0; e < _t.length; e += 2) _t[e][0](_t[e + 1]);
          _t.length = 0;
        }
      }
    }
    return {
      set: n,
      update: function (t) {
        n(t(e));
      },
      subscribe: function (a, o = U) {
        const l = [a, o];
        return (
          i.add(l),
          1 === i.size && (r = t(n) || U),
          a(e),
          () => {
            (i.delete(l), 0 === i.size && r && (r(), (r = null)));
          }
        );
      },
    };
  }
  const vt = mt("auto"),
    yt = mt(!0),
    Ct = mt(),
    wt = mt(),
    xt = mt(!1),
    bt = mt(),
    $t = mt(0),
    Et = mt([]),
    kt = mt([]),
    Mt = mt(),
    Lt = mt(),
    Dt = mt(0),
    St = mt(0),
    Tt = mt(1),
    At = mt({
      title: "",
      date: "",
      rubrics: [],
      pages: [],
      articles: {},
      resources: {},
      boxes: {},
      readingDirection: "ltr",
      metadata: { issue_mid: "", title: "", publication_date: "" },
    }),
    Bt = mt([]),
    Vt = mt(!1),
    It = mt(!1),
    Pt = mt(!1),
    Ot = mt(!1),
    Ft = mt(!1),
    jt = mt(!1),
    Ht = mt(!1),
    zt = mt(!1),
    Yt = mt(!1),
    Nt = mt(!1),
    Zt = mt(!1),
    qt = mt(0),
    Ut = mt(),
    Rt = mt(0),
    Gt = mt(),
    Wt = mt(),
    Xt = mt("mobile"),
    Jt = (function (e, t, r) {
      const i = !Array.isArray(e),
        n = i ? [e] : e,
        a = t.length < 2;
      return (
        (o = (e) => {
          let r = !1;
          const o = [];
          let l = 0,
            s = U;
          const c = () => {
              if (l) return;
              s();
              const r = t(i ? o[0] : o, e);
              a ? e(r) : (s = X(r) ? r : U);
            },
            d = n.map((e, t) =>
              ee(
                e,
                (e) => {
                  ((o[t] = e), (l &= ~(1 << t)), r && c());
                },
                () => {
                  l |= 1 << t;
                },
              ),
            );
          return (
            (r = !0),
            c(),
            function () {
              (W(d), s(), (r = !1));
            }
          );
        }),
        { subscribe: mt(r, o).subscribe }
      );
      var o;
    })([Lt, Xt], ([e, t]) =>
      "responsive" === e.pageMode
        ? "mobile" === t
          ? "single"
          : "double"
        : e.pageMode,
    ),
    Qt = mt(),
    Kt = mt(1),
    er = mt(1),
    tr = mt("horizontal"),
    rr = mt(),
    ir = mt(),
    nr = mt({}),
    ar = mt({ open: !1, type: "success", text: "" }),
    or = mt(-1),
    lr = mt(0),
    sr = mt(0);
  var cr;
  !(function (e) {
    ((e.Inactive = "inactive"), (e.Paused = "paused"), (e.Playing = "playing"));
  })(cr || (cr = {}));
  var dr =
    "undefined" != typeof globalThis
      ? globalThis
      : "undefined" != typeof window
        ? window
        : "undefined" != typeof global
          ? global
          : "undefined" != typeof self
            ? self
            : {};
  function ur(e) {
    var t = { exports: {} };
    return (e(t, t.exports), t.exports);
  }
  var fr = ur(function (e, t) {
      e.exports = (function () {
        var e = 1e3,
          t = 6e4,
          r = 36e5,
          i = "millisecond",
          n = "second",
          a = "minute",
          o = "hour",
          l = "day",
          s = "week",
          c = "month",
          d = "quarter",
          u = "year",
          f = "date",
          h = "Invalid Date",
          p =
            /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,
          g =
            /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
          _ = {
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
          m = function (e, t, r) {
            var i = String(e);
            return !i || i.length >= t
              ? e
              : "" + Array(t + 1 - i.length).join(r) + e;
          },
          v = {
            s: m,
            z: function (e) {
              var t = -e.utcOffset(),
                r = Math.abs(t),
                i = Math.floor(r / 60),
                n = r % 60;
              return (t <= 0 ? "+" : "-") + m(i, 2, "0") + ":" + m(n, 2, "0");
            },
            m: function e(t, r) {
              if (t.date() < r.date()) return -e(r, t);
              var i = 12 * (r.year() - t.year()) + (r.month() - t.month()),
                n = t.clone().add(i, c),
                a = r - n < 0,
                o = t.clone().add(i + (a ? -1 : 1), c);
              return +(-(i + (r - n) / (a ? n - o : o - n)) || 0);
            },
            a: function (e) {
              return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
            },
            p: function (e) {
              return (
                { M: c, y: u, w: s, d: l, D: f, h: o, m: a, s: n, ms: i, Q: d }[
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
          y = "en",
          C = {};
        C[y] = _;
        var w = "$isDayjsObject",
          x = function (e) {
            return e instanceof k || !(!e || !e[w]);
          },
          b = function e(t, r, i) {
            var n;
            if (!t) return y;
            if ("string" == typeof t) {
              var a = t.toLowerCase();
              (C[a] && (n = a), r && ((C[a] = r), (n = a)));
              var o = t.split("-");
              if (!n && o.length > 1) return e(o[0]);
            } else {
              var l = t.name;
              ((C[l] = t), (n = l));
            }
            return (!i && n && (y = n), n || (!i && y));
          },
          $ = function (e, t) {
            if (x(e)) return e.clone();
            var r = "object" == typeof t ? t : {};
            return ((r.date = e), (r.args = arguments), new k(r));
          },
          E = v;
        ((E.l = b),
          (E.i = x),
          (E.w = function (e, t) {
            return $(e, {
              locale: t.$L,
              utc: t.$u,
              x: t.$x,
              $offset: t.$offset,
            });
          }));
        var k = (function () {
            function _(e) {
              ((this.$L = b(e.locale, null, !0)),
                this.parse(e),
                (this.$x = this.$x || e.x || {}),
                (this[w] = !0));
            }
            var m = _.prototype;
            return (
              (m.parse = function (e) {
                ((this.$d = (function (e) {
                  var t = e.date,
                    r = e.utc;
                  if (null === t) return new Date(NaN);
                  if (E.u(t)) return new Date();
                  if (t instanceof Date) return new Date(t);
                  if ("string" == typeof t && !/Z$/i.test(t)) {
                    var i = t.match(p);
                    if (i) {
                      var n = i[2] - 1 || 0,
                        a = (i[7] || "0").substring(0, 3);
                      return r
                        ? new Date(
                            Date.UTC(
                              i[1],
                              n,
                              i[3] || 1,
                              i[4] || 0,
                              i[5] || 0,
                              i[6] || 0,
                              a,
                            ),
                          )
                        : new Date(
                            i[1],
                            n,
                            i[3] || 1,
                            i[4] || 0,
                            i[5] || 0,
                            i[6] || 0,
                            a,
                          );
                    }
                  }
                  return new Date(t);
                })(e)),
                  this.init());
              }),
              (m.init = function () {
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
              (m.$utils = function () {
                return E;
              }),
              (m.isValid = function () {
                return !(this.$d.toString() === h);
              }),
              (m.isSame = function (e, t) {
                var r = $(e);
                return this.startOf(t) <= r && r <= this.endOf(t);
              }),
              (m.isAfter = function (e, t) {
                return $(e) < this.startOf(t);
              }),
              (m.isBefore = function (e, t) {
                return this.endOf(t) < $(e);
              }),
              (m.$g = function (e, t, r) {
                return E.u(e) ? this[t] : this.set(r, e);
              }),
              (m.unix = function () {
                return Math.floor(this.valueOf() / 1e3);
              }),
              (m.valueOf = function () {
                return this.$d.getTime();
              }),
              (m.startOf = function (e, t) {
                var r = this,
                  i = !!E.u(t) || t,
                  d = E.p(e),
                  h = function (e, t) {
                    var n = E.w(
                      r.$u ? Date.UTC(r.$y, t, e) : new Date(r.$y, t, e),
                      r,
                    );
                    return i ? n : n.endOf(l);
                  },
                  p = function (e, t) {
                    return E.w(
                      r
                        .toDate()
                        [e].apply(
                          r.toDate("s"),
                          (i ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(t),
                        ),
                      r,
                    );
                  },
                  g = this.$W,
                  _ = this.$M,
                  m = this.$D,
                  v = "set" + (this.$u ? "UTC" : "");
                switch (d) {
                  case u:
                    return i ? h(1, 0) : h(31, 11);
                  case c:
                    return i ? h(1, _) : h(0, _ + 1);
                  case s:
                    var y = this.$locale().weekStart || 0,
                      C = (g < y ? g + 7 : g) - y;
                    return h(i ? m - C : m + (6 - C), _);
                  case l:
                  case f:
                    return p(v + "Hours", 0);
                  case o:
                    return p(v + "Minutes", 1);
                  case a:
                    return p(v + "Seconds", 2);
                  case n:
                    return p(v + "Milliseconds", 3);
                  default:
                    return this.clone();
                }
              }),
              (m.endOf = function (e) {
                return this.startOf(e, !1);
              }),
              (m.$set = function (e, t) {
                var r,
                  s = E.p(e),
                  d = "set" + (this.$u ? "UTC" : ""),
                  h = ((r = {}),
                  (r[l] = d + "Date"),
                  (r[f] = d + "Date"),
                  (r[c] = d + "Month"),
                  (r[u] = d + "FullYear"),
                  (r[o] = d + "Hours"),
                  (r[a] = d + "Minutes"),
                  (r[n] = d + "Seconds"),
                  (r[i] = d + "Milliseconds"),
                  r)[s],
                  p = s === l ? this.$D + (t - this.$W) : t;
                if (s === c || s === u) {
                  var g = this.clone().set(f, 1);
                  (g.$d[h](p),
                    g.init(),
                    (this.$d = g.set(
                      f,
                      Math.min(this.$D, g.daysInMonth()),
                    ).$d));
                } else h && this.$d[h](p);
                return (this.init(), this);
              }),
              (m.set = function (e, t) {
                return this.clone().$set(e, t);
              }),
              (m.get = function (e) {
                return this[E.p(e)]();
              }),
              (m.add = function (i, d) {
                var f,
                  h = this;
                i = Number(i);
                var p = E.p(d),
                  g = function (e) {
                    var t = $(h);
                    return E.w(t.date(t.date() + Math.round(e * i)), h);
                  };
                if (p === c) return this.set(c, this.$M + i);
                if (p === u) return this.set(u, this.$y + i);
                if (p === l) return g(1);
                if (p === s) return g(7);
                var _ =
                    ((f = {}), (f[a] = t), (f[o] = r), (f[n] = e), f)[p] || 1,
                  m = this.$d.getTime() + i * _;
                return E.w(m, this);
              }),
              (m.subtract = function (e, t) {
                return this.add(-1 * e, t);
              }),
              (m.format = function (e) {
                var t = this,
                  r = this.$locale();
                if (!this.isValid()) return r.invalidDate || h;
                var i = e || "YYYY-MM-DDTHH:mm:ssZ",
                  n = E.z(this),
                  a = this.$H,
                  o = this.$m,
                  l = this.$M,
                  s = r.weekdays,
                  c = r.months,
                  d = r.meridiem,
                  u = function (e, r, n, a) {
                    return (e && (e[r] || e(t, i))) || n[r].slice(0, a);
                  },
                  f = function (e) {
                    return E.s(a % 12 || 12, e, "0");
                  },
                  p =
                    d ||
                    function (e, t, r) {
                      var i = e < 12 ? "AM" : "PM";
                      return r ? i.toLowerCase() : i;
                    };
                return i.replace(g, function (e, i) {
                  return (
                    i ||
                    (function (e) {
                      switch (e) {
                        case "YY":
                          return String(t.$y).slice(-2);
                        case "YYYY":
                          return E.s(t.$y, 4, "0");
                        case "M":
                          return l + 1;
                        case "MM":
                          return E.s(l + 1, 2, "0");
                        case "MMM":
                          return u(r.monthsShort, l, c, 3);
                        case "MMMM":
                          return u(c, l);
                        case "D":
                          return t.$D;
                        case "DD":
                          return E.s(t.$D, 2, "0");
                        case "d":
                          return String(t.$W);
                        case "dd":
                          return u(r.weekdaysMin, t.$W, s, 2);
                        case "ddd":
                          return u(r.weekdaysShort, t.$W, s, 3);
                        case "dddd":
                          return s[t.$W];
                        case "H":
                          return String(a);
                        case "HH":
                          return E.s(a, 2, "0");
                        case "h":
                          return f(1);
                        case "hh":
                          return f(2);
                        case "a":
                          return p(a, o, !0);
                        case "A":
                          return p(a, o, !1);
                        case "m":
                          return String(o);
                        case "mm":
                          return E.s(o, 2, "0");
                        case "s":
                          return String(t.$s);
                        case "ss":
                          return E.s(t.$s, 2, "0");
                        case "SSS":
                          return E.s(t.$ms, 3, "0");
                        case "Z":
                          return n;
                      }
                      return null;
                    })(e) ||
                    n.replace(":", "")
                  );
                });
              }),
              (m.utcOffset = function () {
                return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
              }),
              (m.diff = function (i, f, h) {
                var p,
                  g = this,
                  _ = E.p(f),
                  m = $(i),
                  v = (m.utcOffset() - this.utcOffset()) * t,
                  y = this - m,
                  C = function () {
                    return E.m(g, m);
                  };
                switch (_) {
                  case u:
                    p = C() / 12;
                    break;
                  case c:
                    p = C();
                    break;
                  case d:
                    p = C() / 3;
                    break;
                  case s:
                    p = (y - v) / 6048e5;
                    break;
                  case l:
                    p = (y - v) / 864e5;
                    break;
                  case o:
                    p = y / r;
                    break;
                  case a:
                    p = y / t;
                    break;
                  case n:
                    p = y / e;
                    break;
                  default:
                    p = y;
                }
                return h ? p : E.a(p);
              }),
              (m.daysInMonth = function () {
                return this.endOf(c).$D;
              }),
              (m.$locale = function () {
                return C[this.$L];
              }),
              (m.locale = function (e, t) {
                if (!e) return this.$L;
                var r = this.clone(),
                  i = b(e, t, !0);
                return (i && (r.$L = i), r);
              }),
              (m.clone = function () {
                return E.w(this.$d, this);
              }),
              (m.toDate = function () {
                return new Date(this.valueOf());
              }),
              (m.toJSON = function () {
                return this.isValid() ? this.toISOString() : null;
              }),
              (m.toISOString = function () {
                return this.$d.toISOString();
              }),
              (m.toString = function () {
                return this.$d.toUTCString();
              }),
              _
            );
          })(),
          M = k.prototype;
        return (
          ($.prototype = M),
          [
            ["$ms", i],
            ["$s", n],
            ["$m", a],
            ["$H", o],
            ["$W", l],
            ["$M", c],
            ["$y", u],
            ["$D", f],
          ].forEach(function (e) {
            M[e[1]] = function (t) {
              return this.$g(t, e[0], e[1]);
            };
          }),
          ($.extend = function (e, t) {
            return (e.$i || (e(t, k, $), (e.$i = !0)), $);
          }),
          ($.locale = b),
          ($.isDayjs = x),
          ($.unix = function (e) {
            return $(1e3 * e);
          }),
          ($.en = C[y]),
          ($.Ls = C),
          ($.p = {}),
          $
        );
      })();
    }),
    hr = ur(function (e, t) {
      e.exports = function (e, t) {
        var r = t.prototype,
          i = r.format;
        r.format = function (e) {
          var t = this,
            r = this.$locale();
          if (!this.isValid()) return i.bind(this)(e);
          var n = this.$utils(),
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
                    return n.s(t.week(), "w" === e ? 1 : 2, "0");
                  case "W":
                  case "WW":
                    return n.s(t.isoWeek(), "W" === e ? 1 : 2, "0");
                  case "k":
                  case "kk":
                    return n.s(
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
          return i.bind(this)(a);
        };
      };
    }),
    pr = ur(function (e, t) {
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
        function (e, t, i) {
          var n = t.prototype,
            a = n.format;
          ((i.en.formats = r),
            (n.format = function (e) {
              void 0 === e && (e = "YYYY-MM-DDTHH:mm:ssZ");
              var t = this.$locale().formats,
                i = (function (e, t) {
                  return e.replace(
                    /(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,
                    function (e, i, n) {
                      var a = n && n.toUpperCase();
                      return (
                        i ||
                        t[n] ||
                        r[n] ||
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
              return a.call(this, i);
            }));
        });
    }),
    gr = ur(function (e) {
      !(function () {
        var t =
            "undefined" != typeof window && void 0 !== window.document
              ? window.document
              : {},
          r = e.exports,
          i = (function () {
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
                i = 0,
                n = r.length,
                a = {};
              i < n;
              i++
            )
              if ((e = r[i]) && e[1] in t) {
                for (i = 0; i < e.length; i++) a[r[0][i]] = e[i];
                return a;
              }
            return !1;
          })(),
          n = { change: i.fullscreenchange, error: i.fullscreenerror },
          a = {
            request: function (e, r) {
              return new Promise(
                function (n, a) {
                  var o = function () {
                    (this.off("change", o), n());
                  }.bind(this);
                  this.on("change", o);
                  var l = (e = e || t.documentElement)[i.requestFullscreen](r);
                  l instanceof Promise && l.then(o).catch(a);
                }.bind(this),
              );
            },
            exit: function () {
              return new Promise(
                function (e, r) {
                  if (this.isFullscreen) {
                    var n = function () {
                      (this.off("change", n), e());
                    }.bind(this);
                    this.on("change", n);
                    var a = t[i.exitFullscreen]();
                    a instanceof Promise && a.then(n).catch(r);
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
              var i = n[e];
              i && t.addEventListener(i, r, !1);
            },
            off: function (e, r) {
              var i = n[e];
              i && t.removeEventListener(i, r, !1);
            },
            raw: i,
          };
        i
          ? (Object.defineProperties(a, {
              isFullscreen: {
                get: function () {
                  return Boolean(t[i.fullscreenElement]);
                },
              },
              element: {
                enumerable: !0,
                get: function () {
                  return t[i.fullscreenElement];
                },
              },
              isEnabled: {
                enumerable: !0,
                get: function () {
                  return Boolean(t[i.fullscreenEnabled]);
                },
              },
            }),
            r ? (e.exports = a) : (window.screenfull = a))
          : r
            ? (e.exports = { isEnabled: !1 })
            : (window.screenfull = { isEnabled: !1 });
      })();
    });
  function _r(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "fill-rule", "evenodd"),
          Me(r, "clip-rule", "evenodd"),
          Me(
            r,
            "d",
            "M14.2801 2.84572C14.7195 2.38716 14.7041 1.65919 14.2455 1.21974C13.7869 0.780292 13.059 0.79578 12.6195 1.25433L7.80466 6.27853L2.76298 1.23685C2.31388 0.78775 1.58574 0.78775 1.13663 1.23685C0.68753 1.68596 0.68753 2.4141 1.13663 2.8632L6.21292 7.93948L1.11952 13.2543C0.680072 13.7129 0.695561 14.4409 1.15412 14.8803C1.61267 15.3198 2.34064 15.3043 2.78009 14.8457L7.83963 9.5662L13.1366 14.8632C13.5857 15.3123 14.3139 15.3123 14.763 14.8632C15.2121 14.4141 15.2121 13.6859 14.763 13.2368L9.43138 7.90525L14.2801 2.84572Z",
          ),
          Me(t, "class", "or-icon-close svelte-1g3bi19"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function mr(e) {
    return [];
  }
  class vr extends gt {
    constructor(e) {
      (super(), pt(this, e, mr, _r, J, {}));
    }
  }
  function yr(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "fill-rule", "evenodd"),
          Me(r, "clip-rule", "evenodd"),
          Me(
            r,
            "d",
            "M13.9381 0C14.0336 8.43624e-05 14.1251 0.0382204 14.1925 0.106024L19.8163 5.75181C19.8838 5.81953 19.9218 5.9114 19.9219 6.00723V13.9928C19.9218 14.0886 19.8838 14.1805 19.8163 14.2482L14.1925 19.894C14.1251 19.9618 14.0336 19.9999 13.9381 20H5.98376C5.88831 19.9999 5.79679 19.9618 5.72934 19.894L0.10561 14.2482C0.0380711 14.1805 8.40329e-05 14.0886 0 13.9928V6.00723C8.40329e-05 5.9114 0.0380711 5.81953 0.10561 5.75181L5.72934 0.106024C5.79679 0.0382204 5.88831 8.43624e-05 5.98376 0H13.9381ZM13.8013 19.2771L19.2018 13.8554V6.15663L13.8013 0.722892H6.13258L0.720068 6.15663V13.8554L6.13258 19.2771H13.8013ZM12.956 4.66247V5.21669C13.121 5.13805 13.3015 5.0977 13.4841 5.09861C13.8145 5.09861 14.1313 5.23037 14.3649 5.46491C14.5985 5.69944 14.7298 6.01754 14.7298 6.34922V13.1854C14.7298 13.7002 14.6288 14.21 14.4325 14.6857C14.2363 15.1613 13.9486 15.5935 13.586 15.9576C13.2234 16.3216 12.7929 16.6104 12.3191 16.8074C11.8453 17.0044 11.3375 17.1058 10.8246 17.1058C9.00045 17.1058 7.08027 15.783 6.61942 14.2239C6.43147 13.5886 5.67049 12.1862 5.15924 11.2441L5.14568 11.2191L5.11361 11.1601C4.83256 10.6437 4.62916 10.2699 4.55283 10.0842C4.2168 9.28175 4.19519 8.63837 4.49042 8.17331C4.6195 7.99278 4.78714 7.84348 4.98107 7.73634C5.17501 7.6292 5.39034 7.56691 5.61133 7.55404C6.06257 7.55404 6.53542 8.05765 6.91945 8.61187V4.96608C6.91992 4.78972 6.95564 4.61525 7.02449 4.453C7.09334 4.29075 7.19393 4.14402 7.32029 4.02151C7.4377 3.90615 7.57707 3.81576 7.73007 3.75573C7.88308 3.69569 8.04657 3.66725 8.21077 3.67211C8.38848 3.67843 8.56278 3.72279 8.72202 3.80223C8.77674 3.54669 8.90629 3.31341 9.09406 3.13235C9.21138 3.01688 9.35074 2.92642 9.50376 2.86637C9.65679 2.80633 9.82032 2.77796 9.98454 2.78295C10.2986 2.79478 10.5967 2.92465 10.8198 3.14681C10.9398 3.26907 11.0345 3.41404 11.0982 3.57331C11.2846 3.46657 11.4957 3.41089 11.7103 3.41187C11.8741 3.41123 12.0363 3.44314 12.1878 3.50577C12.3392 3.56839 12.4768 3.66048 12.5926 3.77674C12.7084 3.89299 12.8001 4.03111 12.8625 4.18313C12.9249 4.33515 12.9567 4.49806 12.956 4.66247ZM14.0097 13.1854V6.34922H14.0121C14.017 6.27676 14.007 6.20406 13.9827 6.13565C13.9584 6.06723 13.9204 6.00455 13.871 5.95149C13.8216 5.89844 13.7619 5.85614 13.6955 5.82722C13.6292 5.7983 13.5576 5.78337 13.4853 5.78337C13.4129 5.78337 13.3414 5.7983 13.275 5.82722C13.2086 5.85614 13.1489 5.89844 13.0995 5.95149C13.0501 6.00455 13.0121 6.06723 12.9878 6.13565C12.9636 6.20406 12.9535 6.27676 12.9584 6.34922V9.88898C12.9584 9.98484 12.9205 10.0768 12.853 10.1446C12.7854 10.2123 12.6939 10.2504 12.5984 10.2504C12.5029 10.2504 12.4113 10.2123 12.3438 10.1446C12.2763 10.0768 12.2384 9.98484 12.2384 9.88898V4.66247C12.2391 4.59304 12.2259 4.52417 12.1995 4.45999C12.1731 4.39581 12.1341 4.33764 12.0847 4.28897C12.0112 4.21503 11.9175 4.16466 11.8154 4.14424C11.7134 4.12382 11.6076 4.13428 11.5115 4.17427C11.4153 4.21427 11.3332 4.28202 11.2754 4.36893C11.2177 4.45583 11.1869 4.558 11.1871 4.66247V9.68898C11.1871 9.78484 11.1491 9.87677 11.0816 9.94456C11.0141 10.0123 10.9225 10.0504 10.827 10.0504C10.7315 10.0504 10.64 10.0123 10.5724 9.94456C10.5049 9.87677 10.467 9.78484 10.467 9.68898V4.03355C10.4683 3.89651 10.416 3.76443 10.3212 3.66574C10.2265 3.56704 10.097 3.50963 9.96054 3.50584C9.89244 3.50276 9.82447 3.51428 9.76115 3.53962C9.69783 3.56497 9.64061 3.60356 9.5933 3.65283C9.53639 3.7077 9.4911 3.77355 9.46017 3.84643C9.42923 3.91931 9.41329 3.99771 9.41329 4.07693V9.54681C9.41329 9.64267 9.37535 9.7346 9.30783 9.80239C9.24031 9.87017 9.14874 9.90825 9.05325 9.90825C8.95777 9.90825 8.86619 9.87017 8.79867 9.80239C8.73115 9.7346 8.69322 9.64267 8.69322 9.54681V4.92271C8.69331 4.8528 8.67957 4.78357 8.65278 4.71904C8.626 4.65451 8.58671 4.59597 8.5372 4.54681C8.44246 4.45395 8.31668 4.39984 8.18437 4.395C8.11707 4.39261 8.05002 4.40446 7.98758 4.42978C7.92513 4.45511 7.8687 4.49334 7.82194 4.54199C7.76469 4.59674 7.71904 4.66251 7.68769 4.73538C7.65635 4.80825 7.63997 4.88671 7.63952 4.96608V9.9444C7.6393 10.0257 7.61181 10.1045 7.56148 10.1681C7.51116 10.2318 7.44094 10.2765 7.36215 10.2952C7.28337 10.3139 7.20062 10.3053 7.12727 10.271C7.05391 10.2366 6.99423 10.1784 6.95786 10.1058C6.49701 9.18536 5.86095 8.31307 5.62093 8.27693C5.51834 8.28675 5.41882 8.31745 5.32844 8.36717C5.23807 8.41688 5.15873 8.48456 5.09528 8.56608C4.93926 8.81669 4.97527 9.24319 5.21529 9.80464C5.2825 9.96367 5.51292 10.3926 5.77694 10.8745L5.77745 10.8755C6.33666 11.8995 7.09953 13.2964 7.30829 14.0191C7.68032 15.2793 9.32208 16.383 10.8246 16.383C11.6692 16.3823 12.4789 16.0452 13.0761 15.4457C13.6733 14.8462 14.0091 14.0332 14.0097 13.1854Z",
          ),
          Me(t, "class", "or-icon-handblock svelte-1tp6b0f"),
          Me(t, "width", "20"),
          Me(t, "height", "20"),
          Me(t, "viewBox", "0 0 20 20"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Cr(e) {
    return [];
  }
  class wr extends gt {
    constructor(e) {
      (super(), pt(this, e, Cr, yr, J, {}));
    }
  }
  var xr = {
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
    br = {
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
    $r = {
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
    Er = {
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
  const kr = {
    ca: xr,
    de: br,
    en: $r,
    es: Er,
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
  function Mr(e, t = {}) {
    const { language: r } = te(Lt),
      i = (function (e, t = {}) {
        return Object.assign(Object.assign({}, kr[e]), t[e]);
      })(r);
    return (function (e, t, r = {}) {
      let i;
      const n = e[t];
      return n
        ? ((i =
            "object" == typeof n
              ? 1 === Number(r.count)
                ? n.one
                : n.other
              : n),
          "string" != typeof i
            ? (console.warn(`Missing plural form for translation key: ${t}.`),
              t)
            : Object.entries(r).reduce(
                (e, [t, r]) => e.replaceAll(`{${t}}`, `${r}`),
                i,
              ))
        : (console.warn(`Missing translation key: ${t}.`), t);
    })(i, e, t);
  }
  var Lr,
    Dr = { exports: {} };
  Lr ||
    ((Lr = 1),
    (Dr.exports = (function () {
      var e = 1e3,
        t = 6e4,
        r = 36e5,
        i = "millisecond",
        n = "second",
        a = "minute",
        o = "hour",
        l = "day",
        s = "week",
        c = "month",
        d = "quarter",
        u = "year",
        f = "date",
        h = "Invalid Date",
        p =
          /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,
        g =
          /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
        _ = {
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
        m = function (e, t, r) {
          var i = String(e);
          return !i || i.length >= t
            ? e
            : "" + Array(t + 1 - i.length).join(r) + e;
        },
        v = {
          s: m,
          z: function (e) {
            var t = -e.utcOffset(),
              r = Math.abs(t),
              i = Math.floor(r / 60),
              n = r % 60;
            return (t <= 0 ? "+" : "-") + m(i, 2, "0") + ":" + m(n, 2, "0");
          },
          m: function e(t, r) {
            if (t.date() < r.date()) return -e(r, t);
            var i = 12 * (r.year() - t.year()) + (r.month() - t.month()),
              n = t.clone().add(i, c),
              a = r - n < 0,
              o = t.clone().add(i + (a ? -1 : 1), c);
            return +(-(i + (r - n) / (a ? n - o : o - n)) || 0);
          },
          a: function (e) {
            return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
          },
          p: function (e) {
            return (
              { M: c, y: u, w: s, d: l, D: f, h: o, m: a, s: n, ms: i, Q: d }[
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
        y = "en",
        C = {};
      C[y] = _;
      var w = "$isDayjsObject",
        x = function (e) {
          return e instanceof k || !(!e || !e[w]);
        },
        b = function e(t, r, i) {
          var n;
          if (!t) return y;
          if ("string" == typeof t) {
            var a = t.toLowerCase();
            (C[a] && (n = a), r && ((C[a] = r), (n = a)));
            var o = t.split("-");
            if (!n && o.length > 1) return e(o[0]);
          } else {
            var l = t.name;
            ((C[l] = t), (n = l));
          }
          return (!i && n && (y = n), n || (!i && y));
        },
        $ = function (e, t) {
          if (x(e)) return e.clone();
          var r = "object" == typeof t ? t : {};
          return ((r.date = e), (r.args = arguments), new k(r));
        },
        E = v;
      ((E.l = b),
        (E.i = x),
        (E.w = function (e, t) {
          return $(e, { locale: t.$L, utc: t.$u, x: t.$x, $offset: t.$offset });
        }));
      var k = (function () {
          function _(e) {
            ((this.$L = b(e.locale, null, !0)),
              this.parse(e),
              (this.$x = this.$x || e.x || {}),
              (this[w] = !0));
          }
          var m = _.prototype;
          return (
            (m.parse = function (e) {
              ((this.$d = (function (e) {
                var t = e.date,
                  r = e.utc;
                if (null === t) return new Date(NaN);
                if (E.u(t)) return new Date();
                if (t instanceof Date) return new Date(t);
                if ("string" == typeof t && !/Z$/i.test(t)) {
                  var i = t.match(p);
                  if (i) {
                    var n = i[2] - 1 || 0,
                      a = (i[7] || "0").substring(0, 3);
                    return r
                      ? new Date(
                          Date.UTC(
                            i[1],
                            n,
                            i[3] || 1,
                            i[4] || 0,
                            i[5] || 0,
                            i[6] || 0,
                            a,
                          ),
                        )
                      : new Date(
                          i[1],
                          n,
                          i[3] || 1,
                          i[4] || 0,
                          i[5] || 0,
                          i[6] || 0,
                          a,
                        );
                  }
                }
                return new Date(t);
              })(e)),
                this.init());
            }),
            (m.init = function () {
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
            (m.$utils = function () {
              return E;
            }),
            (m.isValid = function () {
              return this.$d.toString() !== h;
            }),
            (m.isSame = function (e, t) {
              var r = $(e);
              return this.startOf(t) <= r && r <= this.endOf(t);
            }),
            (m.isAfter = function (e, t) {
              return $(e) < this.startOf(t);
            }),
            (m.isBefore = function (e, t) {
              return this.endOf(t) < $(e);
            }),
            (m.$g = function (e, t, r) {
              return E.u(e) ? this[t] : this.set(r, e);
            }),
            (m.unix = function () {
              return Math.floor(this.valueOf() / 1e3);
            }),
            (m.valueOf = function () {
              return this.$d.getTime();
            }),
            (m.startOf = function (e, t) {
              var r = this,
                i = !!E.u(t) || t,
                d = E.p(e),
                h = function (e, t) {
                  var n = E.w(
                    r.$u ? Date.UTC(r.$y, t, e) : new Date(r.$y, t, e),
                    r,
                  );
                  return i ? n : n.endOf(l);
                },
                p = function (e, t) {
                  return E.w(
                    r
                      .toDate()
                      [e].apply(
                        r.toDate("s"),
                        (i ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(t),
                      ),
                    r,
                  );
                },
                g = this.$W,
                _ = this.$M,
                m = this.$D,
                v = "set" + (this.$u ? "UTC" : "");
              switch (d) {
                case u:
                  return i ? h(1, 0) : h(31, 11);
                case c:
                  return i ? h(1, _) : h(0, _ + 1);
                case s:
                  var y = this.$locale().weekStart || 0,
                    C = (g < y ? g + 7 : g) - y;
                  return h(i ? m - C : m + (6 - C), _);
                case l:
                case f:
                  return p(v + "Hours", 0);
                case o:
                  return p(v + "Minutes", 1);
                case a:
                  return p(v + "Seconds", 2);
                case n:
                  return p(v + "Milliseconds", 3);
                default:
                  return this.clone();
              }
            }),
            (m.endOf = function (e) {
              return this.startOf(e, !1);
            }),
            (m.$set = function (e, t) {
              var r,
                s = E.p(e),
                d = "set" + (this.$u ? "UTC" : ""),
                h = ((r = {}),
                (r[l] = d + "Date"),
                (r[f] = d + "Date"),
                (r[c] = d + "Month"),
                (r[u] = d + "FullYear"),
                (r[o] = d + "Hours"),
                (r[a] = d + "Minutes"),
                (r[n] = d + "Seconds"),
                (r[i] = d + "Milliseconds"),
                r)[s],
                p = s === l ? this.$D + (t - this.$W) : t;
              if (s === c || s === u) {
                var g = this.clone().set(f, 1);
                (g.$d[h](p),
                  g.init(),
                  (this.$d = g.set(f, Math.min(this.$D, g.daysInMonth())).$d));
              } else h && this.$d[h](p);
              return (this.init(), this);
            }),
            (m.set = function (e, t) {
              return this.clone().$set(e, t);
            }),
            (m.get = function (e) {
              return this[E.p(e)]();
            }),
            (m.add = function (i, d) {
              var f,
                h = this;
              i = Number(i);
              var p = E.p(d),
                g = function (e) {
                  var t = $(h);
                  return E.w(t.date(t.date() + Math.round(e * i)), h);
                };
              if (p === c) return this.set(c, this.$M + i);
              if (p === u) return this.set(u, this.$y + i);
              if (p === l) return g(1);
              if (p === s) return g(7);
              var _ = ((f = {}), (f[a] = t), (f[o] = r), (f[n] = e), f)[p] || 1,
                m = this.$d.getTime() + i * _;
              return E.w(m, this);
            }),
            (m.subtract = function (e, t) {
              return this.add(-1 * e, t);
            }),
            (m.format = function (e) {
              var t = this,
                r = this.$locale();
              if (!this.isValid()) return r.invalidDate || h;
              var i = e || "YYYY-MM-DDTHH:mm:ssZ",
                n = E.z(this),
                a = this.$H,
                o = this.$m,
                l = this.$M,
                s = r.weekdays,
                c = r.months,
                d = r.meridiem,
                u = function (e, r, n, a) {
                  return (e && (e[r] || e(t, i))) || n[r].slice(0, a);
                },
                f = function (e) {
                  return E.s(a % 12 || 12, e, "0");
                },
                p =
                  d ||
                  function (e, t, r) {
                    var i = e < 12 ? "AM" : "PM";
                    return r ? i.toLowerCase() : i;
                  };
              return i.replace(g, function (e, i) {
                return (
                  i ||
                  (function (e) {
                    switch (e) {
                      case "YY":
                        return String(t.$y).slice(-2);
                      case "YYYY":
                        return E.s(t.$y, 4, "0");
                      case "M":
                        return l + 1;
                      case "MM":
                        return E.s(l + 1, 2, "0");
                      case "MMM":
                        return u(r.monthsShort, l, c, 3);
                      case "MMMM":
                        return u(c, l);
                      case "D":
                        return t.$D;
                      case "DD":
                        return E.s(t.$D, 2, "0");
                      case "d":
                        return String(t.$W);
                      case "dd":
                        return u(r.weekdaysMin, t.$W, s, 2);
                      case "ddd":
                        return u(r.weekdaysShort, t.$W, s, 3);
                      case "dddd":
                        return s[t.$W];
                      case "H":
                        return String(a);
                      case "HH":
                        return E.s(a, 2, "0");
                      case "h":
                        return f(1);
                      case "hh":
                        return f(2);
                      case "a":
                        return p(a, o, !0);
                      case "A":
                        return p(a, o, !1);
                      case "m":
                        return String(o);
                      case "mm":
                        return E.s(o, 2, "0");
                      case "s":
                        return String(t.$s);
                      case "ss":
                        return E.s(t.$s, 2, "0");
                      case "SSS":
                        return E.s(t.$ms, 3, "0");
                      case "Z":
                        return n;
                    }
                    return null;
                  })(e) ||
                  n.replace(":", "")
                );
              });
            }),
            (m.utcOffset = function () {
              return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
            }),
            (m.diff = function (i, f, h) {
              var p,
                g = this,
                _ = E.p(f),
                m = $(i),
                v = (m.utcOffset() - this.utcOffset()) * t,
                y = this - m,
                C = function () {
                  return E.m(g, m);
                };
              switch (_) {
                case u:
                  p = C() / 12;
                  break;
                case c:
                  p = C();
                  break;
                case d:
                  p = C() / 3;
                  break;
                case s:
                  p = (y - v) / 6048e5;
                  break;
                case l:
                  p = (y - v) / 864e5;
                  break;
                case o:
                  p = y / r;
                  break;
                case a:
                  p = y / t;
                  break;
                case n:
                  p = y / e;
                  break;
                default:
                  p = y;
              }
              return h ? p : E.a(p);
            }),
            (m.daysInMonth = function () {
              return this.endOf(c).$D;
            }),
            (m.$locale = function () {
              return C[this.$L];
            }),
            (m.locale = function (e, t) {
              if (!e) return this.$L;
              var r = this.clone(),
                i = b(e, t, !0);
              return (i && (r.$L = i), r);
            }),
            (m.clone = function () {
              return E.w(this.$d, this);
            }),
            (m.toDate = function () {
              return new Date(this.valueOf());
            }),
            (m.toJSON = function () {
              return this.isValid() ? this.toISOString() : null;
            }),
            (m.toISOString = function () {
              return this.$d.toISOString();
            }),
            (m.toString = function () {
              return this.$d.toUTCString();
            }),
            _
          );
        })(),
        M = k.prototype;
      return (
        ($.prototype = M),
        [
          ["$ms", i],
          ["$s", n],
          ["$m", a],
          ["$H", o],
          ["$W", l],
          ["$M", c],
          ["$y", u],
          ["$D", f],
        ].forEach(function (e) {
          M[e[1]] = function (t) {
            return this.$g(t, e[0], e[1]);
          };
        }),
        ($.extend = function (e, t) {
          return (e.$i || (e(t, k, $), (e.$i = !0)), $);
        }),
        ($.locale = b),
        ($.isDayjs = x),
        ($.unix = function (e) {
          return $(1e3 * e);
        }),
        ($.en = C[y]),
        ($.Ls = C),
        ($.p = {}),
        $
      );
    })()));
  const Sr = Symbol.for("cgs.tracking"),
    Tr = [];
  for (let e = 0; e < 256; ++e) Tr.push((e + 256).toString(16).slice(1));
  const Ar = (e) => e[Sr];
  function Br(e, t, r, i) {
    var n,
      a = !1,
      o = 0;
    function l() {
      n && clearTimeout(n);
    }
    function s() {
      for (var s = arguments.length, c = new Array(s), d = 0; d < s; d++)
        c[d] = arguments[d];
      var u = this,
        f = Date.now() - o;
      function h() {
        ((o = Date.now()), r.apply(u, c));
      }
      a ||
        (i && !n && h(),
        l(),
        void 0 === i && f > e
          ? h()
          : !0 !== t &&
            (n = setTimeout(
              i
                ? function () {
                    n = void 0;
                  }
                : h,
              void 0 === i ? e - f : e,
            )));
    }
    return (
      "boolean" != typeof t && ((i = r), (r = t), (t = void 0)),
      (s.cancel = function () {
        (l(), (a = !0));
      }),
      s
    );
  }
  /*! VelocityJS.org (1.5.2). (C) 2014 Julian Shapiro. MIT @license: en.wikipedia.org/wiki/MIT_License */
  var Vr = ur(function (e) {
    /*! VelocityJS.org jQuery Shim (1.0.1). (C) 2014 The jQuery Foundation. MIT @license: en.wikipedia.org/wiki/MIT_License. */
    (!(function (e) {
      if (!e.jQuery) {
        var t = function (e, r) {
          return new t.fn.init(e, r);
        };
        ((t.isWindow = function (e) {
          return e && e === e.window;
        }),
          (t.type = function (e) {
            return e
              ? "object" == typeof e || "function" == typeof e
                ? i[a.call(e)] || "object"
                : typeof e
              : e + "";
          }),
          (t.isArray =
            Array.isArray ||
            function (e) {
              return "array" === t.type(e);
            }),
          (t.isPlainObject = function (e) {
            var r;
            if (!e || "object" !== t.type(e) || e.nodeType || t.isWindow(e))
              return !1;
            try {
              if (
                e.constructor &&
                !n.call(e, "constructor") &&
                !n.call(e.constructor.prototype, "isPrototypeOf")
              )
                return !1;
            } catch (e) {
              return !1;
            }
            for (r in e);
            return void 0 === r || n.call(e, r);
          }),
          (t.each = function (e, t, r) {
            var i = 0,
              n = e.length,
              a = s(e);
            if (r) {
              if (a) for (; i < n && !1 !== t.apply(e[i], r); i++);
              else
                for (i in e)
                  if (e.hasOwnProperty(i) && !1 === t.apply(e[i], r)) break;
            } else if (a) for (; i < n && !1 !== t.call(e[i], i, e[i]); i++);
            else
              for (i in e)
                if (e.hasOwnProperty(i) && !1 === t.call(e[i], i, e[i])) break;
            return e;
          }),
          (t.data = function (e, i, n) {
            if (void 0 === n) {
              var a = e[t.expando],
                o = a && r[a];
              if (void 0 === i) return o;
              if (o && i in o) return o[i];
            } else if (void 0 !== i) {
              var l = e[t.expando] || (e[t.expando] = ++t.uuid);
              return ((r[l] = r[l] || {}), (r[l][i] = n), n);
            }
          }),
          (t.removeData = function (e, i) {
            var n = e[t.expando],
              a = n && r[n];
            a &&
              (i
                ? t.each(i, function (e, t) {
                    delete a[t];
                  })
                : delete r[n]);
          }),
          (t.extend = function () {
            var e,
              r,
              i,
              n,
              a,
              o,
              l = arguments[0] || {},
              s = 1,
              c = arguments.length,
              d = !1;
            for (
              "boolean" == typeof l && ((d = l), (l = arguments[s] || {}), s++),
                "object" != typeof l && "function" !== t.type(l) && (l = {}),
                s === c && ((l = this), s--);
              s < c;
              s++
            )
              if ((a = arguments[s]))
                for (n in a)
                  a.hasOwnProperty(n) &&
                    ((e = l[n]),
                    l !== (i = a[n]) &&
                      (d && i && (t.isPlainObject(i) || (r = t.isArray(i)))
                        ? (r
                            ? ((r = !1), (o = e && t.isArray(e) ? e : []))
                            : (o = e && t.isPlainObject(e) ? e : {}),
                          (l[n] = t.extend(d, o, i)))
                        : void 0 !== i && (l[n] = i)));
            return l;
          }),
          (t.queue = function (e, r, i) {
            if (e) {
              r = (r || "fx") + "queue";
              var n,
                a,
                o,
                l = t.data(e, r);
              return i
                ? (!l || t.isArray(i)
                    ? (l = t.data(
                        e,
                        r,
                        ((o = a || []),
                        (n = i) &&
                          (s(Object(n))
                            ? (function (e, t) {
                                for (
                                  var r = +t.length, i = 0, n = e.length;
                                  i < r;
                                )
                                  e[n++] = t[i++];
                                if (r != r)
                                  for (; void 0 !== t[i];) e[n++] = t[i++];
                                e.length = n;
                              })(o, "string" == typeof n ? [n] : n)
                            : [].push.call(o, n)),
                        o),
                      ))
                    : l.push(i),
                  l)
                : l || [];
            }
          }),
          (t.dequeue = function (e, r) {
            t.each(e.nodeType ? [e] : e, function (e, i) {
              r = r || "fx";
              var n = t.queue(i, r),
                a = n.shift();
              ("inprogress" === a && (a = n.shift()),
                a &&
                  ("fx" === r && n.unshift("inprogress"),
                  a.call(i, function () {
                    t.dequeue(i, r);
                  })));
            });
          }),
          (t.fn = t.prototype =
            {
              init: function (e) {
                if (e.nodeType) return ((this[0] = e), this);
                throw new Error("Not a DOM node.");
              },
              offset: function () {
                var t = this[0].getBoundingClientRect
                  ? this[0].getBoundingClientRect()
                  : { top: 0, left: 0 };
                return {
                  top:
                    t.top +
                    (e.pageYOffset || document.scrollTop || 0) -
                    (document.clientTop || 0),
                  left:
                    t.left +
                    (e.pageXOffset || document.scrollLeft || 0) -
                    (document.clientLeft || 0),
                };
              },
              position: function () {
                var e = this[0],
                  r = (function (e) {
                    for (
                      var t = e.offsetParent;
                      t &&
                      "html" !== t.nodeName.toLowerCase() &&
                      t.style &&
                      "static" === t.style.position.toLowerCase();
                    )
                      t = t.offsetParent;
                    return t || document;
                  })(e),
                  i = this.offset(),
                  n = /^(?:body|html)$/i.test(r.nodeName)
                    ? { top: 0, left: 0 }
                    : t(r).offset();
                return (
                  (i.top -= parseFloat(e.style.marginTop) || 0),
                  (i.left -= parseFloat(e.style.marginLeft) || 0),
                  r.style &&
                    ((n.top += parseFloat(r.style.borderTopWidth) || 0),
                    (n.left += parseFloat(r.style.borderLeftWidth) || 0)),
                  { top: i.top - n.top, left: i.left - n.left }
                );
              },
            }));
        var r = {};
        ((t.expando = "velocity" + new Date().getTime()), (t.uuid = 0));
        for (
          var i = {},
            n = i.hasOwnProperty,
            a = i.toString,
            o =
              "Boolean Number String Function Array Date RegExp Object Error".split(
                " ",
              ),
            l = 0;
          l < o.length;
          l++
        )
          i["[object " + o[l] + "]"] = o[l].toLowerCase();
        ((t.fn.init.prototype = t.fn), (e.Velocity = { Utilities: t }));
      }
      function s(e) {
        var r = e.length,
          i = t.type(e);
        return (
          "function" !== i &&
          !t.isWindow(e) &&
          (!(1 !== e.nodeType || !r) ||
            "array" === i ||
            0 === r ||
            ("number" == typeof r && r > 0 && r - 1 in e))
        );
      }
    })(window),
      (e.exports = (function (e, t, r, i) {
        var n,
          a = (function () {
            if (r.documentMode) return r.documentMode;
            for (var e = 7; e > 4; e--) {
              var t = r.createElement("div");
              if (
                ((t.innerHTML =
                  "\x3c!--[if IE " + e + "]><span></span><![endif]--\x3e"),
                t.getElementsByTagName("span").length)
              )
                return ((t = null), e);
            }
            return i;
          })(),
          o =
            ((n = 0),
            t.webkitRequestAnimationFrame ||
              t.mozRequestAnimationFrame ||
              function (e) {
                var t,
                  r = new Date().getTime();
                return (
                  (t = Math.max(0, 16 - (r - n))),
                  (n = r + t),
                  setTimeout(function () {
                    e(r + t);
                  }, t)
                );
              }),
          l = (function () {
            var e = t.performance || {};
            if ("function" != typeof e.now) {
              var r =
                e.timing && e.timing.navigationStart
                  ? e.timing.navigationStart
                  : new Date().getTime();
              e.now = function () {
                return new Date().getTime() - r;
              };
            }
            return e;
          })();
        function s(e) {
          for (var t = -1, r = e ? e.length : 0, i = []; ++t < r;) {
            var n = e[t];
            n && i.push(n);
          }
          return i;
        }
        var c = (function () {
            var e = Array.prototype.slice;
            try {
              return (e.call(r.documentElement), e);
            } catch (t) {
              return function (t, r) {
                var i = this.length;
                if (
                  ("number" != typeof t && (t = 0),
                  "number" != typeof r && (r = i),
                  this.slice)
                )
                  return e.call(this, t, r);
                var n,
                  a = [],
                  o = t >= 0 ? t : Math.max(0, i + t),
                  l = (r < 0 ? i + r : Math.min(r, i)) - o;
                if (l > 0)
                  if (((a = new Array(l)), this.charAt))
                    for (n = 0; n < l; n++) a[n] = this.charAt(o + n);
                  else for (n = 0; n < l; n++) a[n] = this[o + n];
                return a;
              };
            }
          })(),
          d = function () {
            return Array.prototype.includes
              ? function (e, t) {
                  return e.includes(t);
                }
              : Array.prototype.indexOf
                ? function (e, t) {
                    return e.indexOf(t) >= 0;
                  }
                : function (e, t) {
                    for (var r = 0; r < e.length; r++)
                      if (e[r] === t) return !0;
                    return !1;
                  };
          };
        function u(e) {
          return (
            h.isWrapped(e) ? (e = c.call(e)) : h.isNode(e) && (e = [e]),
            e
          );
        }
        var f,
          h = {
            isNumber: function (e) {
              return "number" == typeof e;
            },
            isString: function (e) {
              return "string" == typeof e;
            },
            isArray:
              Array.isArray ||
              function (e) {
                return "[object Array]" === Object.prototype.toString.call(e);
              },
            isFunction: function (e) {
              return "[object Function]" === Object.prototype.toString.call(e);
            },
            isNode: function (e) {
              return e && e.nodeType;
            },
            isWrapped: function (e) {
              return (
                e &&
                e !== t &&
                h.isNumber(e.length) &&
                !h.isString(e) &&
                !h.isFunction(e) &&
                !h.isNode(e) &&
                (0 === e.length || h.isNode(e[0]))
              );
            },
            isSVG: function (e) {
              return t.SVGElement && e instanceof t.SVGElement;
            },
            isEmptyObject: function (e) {
              for (var t in e) if (e.hasOwnProperty(t)) return !1;
              return !0;
            },
          },
          p = !1;
        if (
          (e.fn && e.fn.jquery
            ? ((f = e), (p = !0))
            : (f = t.Velocity.Utilities),
          a <= 8 && !p)
        )
          throw new Error(
            "Velocity: IE8 and below require jQuery to be loaded before Velocity.",
          );
        if (!(a <= 7)) {
          var g = 400,
            _ = "swing",
            m = {
              State: {
                isMobile:
                  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                    t.navigator.userAgent,
                  ),
                isAndroid: /Android/i.test(t.navigator.userAgent),
                isGingerbread: /Android 2\.3\.[3-7]/i.test(
                  t.navigator.userAgent,
                ),
                isChrome: t.chrome,
                isFirefox: /Firefox/i.test(t.navigator.userAgent),
                prefixElement: r.createElement("div"),
                prefixMatches: {},
                scrollAnchor: null,
                scrollPropertyLeft: null,
                scrollPropertyTop: null,
                isTicking: !1,
                calls: [],
                delayedElements: { count: 0 },
              },
              CSS: {},
              Utilities: f,
              Redirects: {},
              Easings: {},
              Promise: t.Promise,
              defaults: {
                queue: "",
                duration: g,
                easing: _,
                begin: i,
                complete: i,
                progress: i,
                display: i,
                visibility: i,
                loop: !1,
                delay: !1,
                mobileHA: !0,
                _cacheValues: !0,
                promiseRejectEmpty: !0,
              },
              init: function (e) {
                f.data(e, "velocity", {
                  isSVG: h.isSVG(e),
                  isAnimating: !1,
                  computedStyle: null,
                  tweensContainer: null,
                  rootPropertyValueCache: {},
                  transformCache: {},
                });
              },
              hook: null,
              mock: !1,
              version: { major: 1, minor: 5, patch: 2 },
              debug: !1,
              timestamp: !0,
              pauseAll: function (e) {
                var t = new Date().getTime();
                (f.each(m.State.calls, function (t, r) {
                  if (r) {
                    if (e !== i && (r[2].queue !== e || !1 === r[2].queue))
                      return !0;
                    r[5] = { resume: !1 };
                  }
                }),
                  f.each(m.State.delayedElements, function (e, r) {
                    r && $(r, t);
                  }));
              },
              resumeAll: function (e) {
                (new Date().getTime(),
                  f.each(m.State.calls, function (t, r) {
                    if (r) {
                      if (e !== i && (r[2].queue !== e || !1 === r[2].queue))
                        return !0;
                      r[5] && (r[5].resume = !0);
                    }
                  }),
                  f.each(m.State.delayedElements, function (e, t) {
                    t && E(t);
                  }));
              },
            };
          t.pageYOffset !== i
            ? ((m.State.scrollAnchor = t),
              (m.State.scrollPropertyLeft = "pageXOffset"),
              (m.State.scrollPropertyTop = "pageYOffset"))
            : ((m.State.scrollAnchor =
                r.documentElement || r.body.parentNode || r.body),
              (m.State.scrollPropertyLeft = "scrollLeft"),
              (m.State.scrollPropertyTop = "scrollTop"));
          var v = (function () {
            function e(e) {
              return -e.tension * e.x - e.friction * e.v;
            }
            function t(t, r, i) {
              var n = {
                x: t.x + i.dx * r,
                v: t.v + i.dv * r,
                tension: t.tension,
                friction: t.friction,
              };
              return { dx: n.v, dv: e(n) };
            }
            function r(r, i) {
              var n = { dx: r.v, dv: e(r) },
                a = t(r, 0.5 * i, n),
                o = t(r, 0.5 * i, a),
                l = t(r, i, o),
                s = (1 / 6) * (n.dx + 2 * (a.dx + o.dx) + l.dx),
                c = (1 / 6) * (n.dv + 2 * (a.dv + o.dv) + l.dv);
              return ((r.x = r.x + s * i), (r.v = r.v + c * i), r);
            }
            return function e(t, i, n) {
              var a,
                o,
                l,
                s = { x: -1, v: 0, tension: null, friction: null },
                c = [0],
                d = 0,
                u = 1e-4,
                f = 0.016;
              for (
                t = parseFloat(t) || 500,
                  i = parseFloat(i) || 20,
                  n = n || null,
                  s.tension = t,
                  s.friction = i,
                  o = (a = null !== n) ? ((d = e(t, i)) / n) * f : f;
                (l = r(l || s, o)),
                  c.push(1 + l.x),
                  (d += 16),
                  Math.abs(l.x) > u && Math.abs(l.v) > u;
              );
              return a
                ? function (e) {
                    return c[(e * (c.length - 1)) | 0];
                  }
                : d;
            };
          })();
          ((m.Easings = {
            linear: function (e) {
              return e;
            },
            swing: function (e) {
              return 0.5 - Math.cos(e * Math.PI) / 2;
            },
            spring: function (e) {
              return 1 - Math.cos(4.5 * e * Math.PI) * Math.exp(6 * -e);
            },
          }),
            f.each(
              [
                ["ease", [0.25, 0.1, 0.25, 1]],
                ["ease-in", [0.42, 0, 1, 1]],
                ["ease-out", [0, 0, 0.58, 1]],
                ["ease-in-out", [0.42, 0, 0.58, 1]],
                ["easeInSine", [0.47, 0, 0.745, 0.715]],
                ["easeOutSine", [0.39, 0.575, 0.565, 1]],
                ["easeInOutSine", [0.445, 0.05, 0.55, 0.95]],
                ["easeInQuad", [0.55, 0.085, 0.68, 0.53]],
                ["easeOutQuad", [0.25, 0.46, 0.45, 0.94]],
                ["easeInOutQuad", [0.455, 0.03, 0.515, 0.955]],
                ["easeInCubic", [0.55, 0.055, 0.675, 0.19]],
                ["easeOutCubic", [0.215, 0.61, 0.355, 1]],
                ["easeInOutCubic", [0.645, 0.045, 0.355, 1]],
                ["easeInQuart", [0.895, 0.03, 0.685, 0.22]],
                ["easeOutQuart", [0.165, 0.84, 0.44, 1]],
                ["easeInOutQuart", [0.77, 0, 0.175, 1]],
                ["easeInQuint", [0.755, 0.05, 0.855, 0.06]],
                ["easeOutQuint", [0.23, 1, 0.32, 1]],
                ["easeInOutQuint", [0.86, 0, 0.07, 1]],
                ["easeInExpo", [0.95, 0.05, 0.795, 0.035]],
                ["easeOutExpo", [0.19, 1, 0.22, 1]],
                ["easeInOutExpo", [1, 0, 0, 1]],
                ["easeInCirc", [0.6, 0.04, 0.98, 0.335]],
                ["easeOutCirc", [0.075, 0.82, 0.165, 1]],
                ["easeInOutCirc", [0.785, 0.135, 0.15, 0.86]],
              ],
              function (e, t) {
                m.Easings[t[0]] = M.apply(null, t[1]);
              },
            ));
          var y = (m.CSS = {
            RegEx: {
              isHex: /^#([A-f\d]{3}){1,2}$/i,
              valueUnwrap: /^[A-z]+\((.*)\)$/i,
              wrappedValueAlreadyExtracted:
                /[0-9.]+ [0-9.]+ [0-9.]+( [0-9.]+)?/,
              valueSplit: /([A-z]+\(.+\))|(([A-z0-9#-.]+?)(?=\s|$))/gi,
            },
            Lists: {
              colors: [
                "fill",
                "stroke",
                "stopColor",
                "color",
                "backgroundColor",
                "borderColor",
                "borderTopColor",
                "borderRightColor",
                "borderBottomColor",
                "borderLeftColor",
                "outlineColor",
              ],
              transformsBase: [
                "translateX",
                "translateY",
                "scale",
                "scaleX",
                "scaleY",
                "skewX",
                "skewY",
                "rotateZ",
              ],
              transforms3D: [
                "transformPerspective",
                "translateZ",
                "scaleZ",
                "rotateX",
                "rotateY",
              ],
              units: [
                "%",
                "em",
                "ex",
                "ch",
                "rem",
                "vw",
                "vh",
                "vmin",
                "vmax",
                "cm",
                "mm",
                "Q",
                "in",
                "pc",
                "pt",
                "px",
                "deg",
                "grad",
                "rad",
                "turn",
                "s",
                "ms",
              ],
              colorNames: {
                aliceblue: "240,248,255",
                antiquewhite: "250,235,215",
                aquamarine: "127,255,212",
                aqua: "0,255,255",
                azure: "240,255,255",
                beige: "245,245,220",
                bisque: "255,228,196",
                black: "0,0,0",
                blanchedalmond: "255,235,205",
                blueviolet: "138,43,226",
                blue: "0,0,255",
                brown: "165,42,42",
                burlywood: "222,184,135",
                cadetblue: "95,158,160",
                chartreuse: "127,255,0",
                chocolate: "210,105,30",
                coral: "255,127,80",
                cornflowerblue: "100,149,237",
                cornsilk: "255,248,220",
                crimson: "220,20,60",
                cyan: "0,255,255",
                darkblue: "0,0,139",
                darkcyan: "0,139,139",
                darkgoldenrod: "184,134,11",
                darkgray: "169,169,169",
                darkgrey: "169,169,169",
                darkgreen: "0,100,0",
                darkkhaki: "189,183,107",
                darkmagenta: "139,0,139",
                darkolivegreen: "85,107,47",
                darkorange: "255,140,0",
                darkorchid: "153,50,204",
                darkred: "139,0,0",
                darksalmon: "233,150,122",
                darkseagreen: "143,188,143",
                darkslateblue: "72,61,139",
                darkslategray: "47,79,79",
                darkturquoise: "0,206,209",
                darkviolet: "148,0,211",
                deeppink: "255,20,147",
                deepskyblue: "0,191,255",
                dimgray: "105,105,105",
                dimgrey: "105,105,105",
                dodgerblue: "30,144,255",
                firebrick: "178,34,34",
                floralwhite: "255,250,240",
                forestgreen: "34,139,34",
                fuchsia: "255,0,255",
                gainsboro: "220,220,220",
                ghostwhite: "248,248,255",
                gold: "255,215,0",
                goldenrod: "218,165,32",
                gray: "128,128,128",
                grey: "128,128,128",
                greenyellow: "173,255,47",
                green: "0,128,0",
                honeydew: "240,255,240",
                hotpink: "255,105,180",
                indianred: "205,92,92",
                indigo: "75,0,130",
                ivory: "255,255,240",
                khaki: "240,230,140",
                lavenderblush: "255,240,245",
                lavender: "230,230,250",
                lawngreen: "124,252,0",
                lemonchiffon: "255,250,205",
                lightblue: "173,216,230",
                lightcoral: "240,128,128",
                lightcyan: "224,255,255",
                lightgoldenrodyellow: "250,250,210",
                lightgray: "211,211,211",
                lightgrey: "211,211,211",
                lightgreen: "144,238,144",
                lightpink: "255,182,193",
                lightsalmon: "255,160,122",
                lightseagreen: "32,178,170",
                lightskyblue: "135,206,250",
                lightslategray: "119,136,153",
                lightsteelblue: "176,196,222",
                lightyellow: "255,255,224",
                limegreen: "50,205,50",
                lime: "0,255,0",
                linen: "250,240,230",
                magenta: "255,0,255",
                maroon: "128,0,0",
                mediumaquamarine: "102,205,170",
                mediumblue: "0,0,205",
                mediumorchid: "186,85,211",
                mediumpurple: "147,112,219",
                mediumseagreen: "60,179,113",
                mediumslateblue: "123,104,238",
                mediumspringgreen: "0,250,154",
                mediumturquoise: "72,209,204",
                mediumvioletred: "199,21,133",
                midnightblue: "25,25,112",
                mintcream: "245,255,250",
                mistyrose: "255,228,225",
                moccasin: "255,228,181",
                navajowhite: "255,222,173",
                navy: "0,0,128",
                oldlace: "253,245,230",
                olivedrab: "107,142,35",
                olive: "128,128,0",
                orangered: "255,69,0",
                orange: "255,165,0",
                orchid: "218,112,214",
                palegoldenrod: "238,232,170",
                palegreen: "152,251,152",
                paleturquoise: "175,238,238",
                palevioletred: "219,112,147",
                papayawhip: "255,239,213",
                peachpuff: "255,218,185",
                peru: "205,133,63",
                pink: "255,192,203",
                plum: "221,160,221",
                powderblue: "176,224,230",
                purple: "128,0,128",
                red: "255,0,0",
                rosybrown: "188,143,143",
                royalblue: "65,105,225",
                saddlebrown: "139,69,19",
                salmon: "250,128,114",
                sandybrown: "244,164,96",
                seagreen: "46,139,87",
                seashell: "255,245,238",
                sienna: "160,82,45",
                silver: "192,192,192",
                skyblue: "135,206,235",
                slateblue: "106,90,205",
                slategray: "112,128,144",
                snow: "255,250,250",
                springgreen: "0,255,127",
                steelblue: "70,130,180",
                tan: "210,180,140",
                teal: "0,128,128",
                thistle: "216,191,216",
                tomato: "255,99,71",
                turquoise: "64,224,208",
                violet: "238,130,238",
                wheat: "245,222,179",
                whitesmoke: "245,245,245",
                white: "255,255,255",
                yellowgreen: "154,205,50",
                yellow: "255,255,0",
              },
            },
            Hooks: {
              templates: {
                textShadow: ["Color X Y Blur", "black 0px 0px 0px"],
                boxShadow: ["Color X Y Blur Spread", "black 0px 0px 0px 0px"],
                clip: ["Top Right Bottom Left", "0px 0px 0px 0px"],
                backgroundPosition: ["X Y", "0% 0%"],
                transformOrigin: ["X Y Z", "50% 50% 0px"],
                perspectiveOrigin: ["X Y", "50% 50%"],
              },
              registered: {},
              register: function () {
                for (var e = 0; e < y.Lists.colors.length; e++) {
                  var t =
                    "color" === y.Lists.colors[e] ? "0 0 0 1" : "255 255 255 1";
                  y.Hooks.templates[y.Lists.colors[e]] = [
                    "Red Green Blue Alpha",
                    t,
                  ];
                }
                var r, i, n;
                if (a)
                  for (r in y.Hooks.templates)
                    if (y.Hooks.templates.hasOwnProperty(r)) {
                      n = (i = y.Hooks.templates[r])[0].split(" ");
                      var o = i[1].match(y.RegEx.valueSplit);
                      "Color" === n[0] &&
                        (n.push(n.shift()),
                        o.push(o.shift()),
                        (y.Hooks.templates[r] = [n.join(" "), o.join(" ")]));
                    }
                for (r in y.Hooks.templates)
                  if (y.Hooks.templates.hasOwnProperty(r))
                    for (var l in (n = (i = y.Hooks.templates[r])[0].split(
                      " ",
                    )))
                      if (n.hasOwnProperty(l)) {
                        var s = r + n[l],
                          c = l;
                        y.Hooks.registered[s] = [r, c];
                      }
              },
              getRoot: function (e) {
                var t = y.Hooks.registered[e];
                return t ? t[0] : e;
              },
              getUnit: function (e, t) {
                var r = (e.substr(t || 0, 5).match(/^[a-z%]+/) || [])[0] || "";
                return r && d(y.Lists.units) ? r : "";
              },
              fixColors: function (e) {
                return e.replace(
                  /(rgba?\(\s*)?(\b[a-z]+\b)/g,
                  function (e, t, r) {
                    return y.Lists.colorNames.hasOwnProperty(r)
                      ? (t || "rgba(") +
                          y.Lists.colorNames[r] +
                          (t ? "" : ",1)")
                      : t + r;
                  },
                );
              },
              cleanRootPropertyValue: function (e, t) {
                return (
                  y.RegEx.valueUnwrap.test(t) &&
                    (t = t.match(y.RegEx.valueUnwrap)[1]),
                  y.Values.isCSSNullValue(t) && (t = y.Hooks.templates[e][1]),
                  t
                );
              },
              extractValue: function (e, t) {
                var r = y.Hooks.registered[e];
                if (r) {
                  var i = r[0],
                    n = r[1];
                  return (t = y.Hooks.cleanRootPropertyValue(i, t))
                    .toString()
                    .match(y.RegEx.valueSplit)[n];
                }
                return t;
              },
              injectValue: function (e, t, r) {
                var i = y.Hooks.registered[e];
                if (i) {
                  var n,
                    a = i[0],
                    o = i[1];
                  return (
                    ((n = (r = y.Hooks.cleanRootPropertyValue(a, r))
                      .toString()
                      .match(y.RegEx.valueSplit))[o] = t),
                    n.join(" ")
                  );
                }
                return r;
              },
            },
            Normalizations: {
              registered: {
                clip: function (e, t, r) {
                  switch (e) {
                    case "name":
                      return "clip";
                    case "extract":
                      var i;
                      return (i = y.RegEx.wrappedValueAlreadyExtracted.test(r)
                        ? r
                        : (i = r.toString().match(y.RegEx.valueUnwrap))
                          ? i[1].replace(/,(\s+)?/g, " ")
                          : r);
                    case "inject":
                      return "rect(" + r + ")";
                  }
                },
                blur: function (e, t, r) {
                  switch (e) {
                    case "name":
                      return m.State.isFirefox ? "filter" : "-webkit-filter";
                    case "extract":
                      var i = parseFloat(r);
                      if (!i && 0 !== i) {
                        var n = r.toString().match(/blur\(([0-9]+[A-z]+)\)/i);
                        i = n ? n[1] : 0;
                      }
                      return i;
                    case "inject":
                      return parseFloat(r) ? "blur(" + r + ")" : "none";
                  }
                },
                opacity: function (e, t, r) {
                  if (a <= 8)
                    switch (e) {
                      case "name":
                        return "filter";
                      case "extract":
                        var i = r.toString().match(/alpha\(opacity=(.*)\)/i);
                        return (r = i ? i[1] / 100 : 1);
                      case "inject":
                        return (
                          (t.style.zoom = 1),
                          parseFloat(r) >= 1
                            ? ""
                            : "alpha(opacity=" +
                              parseInt(100 * parseFloat(r), 10) +
                              ")"
                        );
                    }
                  else
                    switch (e) {
                      case "name":
                        return "opacity";
                      case "extract":
                      case "inject":
                        return r;
                    }
                },
              },
              register: function () {
                (a && !(a > 9)) ||
                  m.State.isGingerbread ||
                  (y.Lists.transformsBase = y.Lists.transformsBase.concat(
                    y.Lists.transforms3D,
                  ));
                for (var e = 0; e < y.Lists.transformsBase.length; e++)
                  (function () {
                    var t = y.Lists.transformsBase[e];
                    y.Normalizations.registered[t] = function (e, r, n) {
                      switch (e) {
                        case "name":
                          return "transform";
                        case "extract":
                          return b(r) === i || b(r).transformCache[t] === i
                            ? /^scale/i.test(t)
                              ? 1
                              : 0
                            : b(r).transformCache[t].replace(/[()]/g, "");
                        case "inject":
                          var a = !1;
                          switch (t.substr(0, t.length - 1)) {
                            case "translate":
                              a = !/(%|px|em|rem|vw|vh|\d)$/i.test(n);
                              break;
                            case "scal":
                            case "scale":
                              (m.State.isAndroid &&
                                b(r).transformCache[t] === i &&
                                n < 1 &&
                                (n = 1),
                                (a = !/(\d)$/i.test(n)));
                              break;
                            case "skew":
                            case "rotate":
                              a = !/(deg|\d)$/i.test(n);
                          }
                          return (
                            a || (b(r).transformCache[t] = "(" + n + ")"),
                            b(r).transformCache[t]
                          );
                      }
                    };
                  })();
                for (var t = 0; t < y.Lists.colors.length; t++)
                  (function () {
                    var e = y.Lists.colors[t];
                    y.Normalizations.registered[e] = function (t, r, n) {
                      switch (t) {
                        case "name":
                          return e;
                        case "extract":
                          var o;
                          if (y.RegEx.wrappedValueAlreadyExtracted.test(n))
                            o = n;
                          else {
                            var l,
                              s = {
                                black: "rgb(0, 0, 0)",
                                blue: "rgb(0, 0, 255)",
                                gray: "rgb(128, 128, 128)",
                                green: "rgb(0, 128, 0)",
                                red: "rgb(255, 0, 0)",
                                white: "rgb(255, 255, 255)",
                              };
                            (/^[A-z]+$/i.test(n)
                              ? (l = s[n] !== i ? s[n] : s.black)
                              : y.RegEx.isHex.test(n)
                                ? (l =
                                    "rgb(" +
                                    y.Values.hexToRgb(n).join(" ") +
                                    ")")
                                : /^rgba?\(/i.test(n) || (l = s.black),
                              (o = (l || n)
                                .toString()
                                .match(y.RegEx.valueUnwrap)[1]
                                .replace(/,(\s+)?/g, " ")));
                          }
                          return (
                            (!a || a > 8) &&
                              3 === o.split(" ").length &&
                              (o += " 1"),
                            o
                          );
                        case "inject":
                          return /^rgb/.test(n)
                            ? n
                            : (a <= 8
                                ? 4 === n.split(" ").length &&
                                  (n = n.split(/\s+/).slice(0, 3).join(" "))
                                : 3 === n.split(" ").length && (n += " 1"),
                              (a <= 8 ? "rgb" : "rgba") +
                                "(" +
                                n
                                  .replace(/\s+/g, ",")
                                  .replace(/\.(\d)+(?=,)/g, "") +
                                ")");
                      }
                    };
                  })();
                function r(e, t, r) {
                  if (
                    ("border-box" ===
                      y
                        .getPropertyValue(t, "boxSizing")
                        .toString()
                        .toLowerCase()) ===
                    (r || !1)
                  ) {
                    var i,
                      n,
                      a = 0,
                      o = "width" === e ? ["Left", "Right"] : ["Top", "Bottom"],
                      l = [
                        "padding" + o[0],
                        "padding" + o[1],
                        "border" + o[0] + "Width",
                        "border" + o[1] + "Width",
                      ];
                    for (i = 0; i < l.length; i++)
                      ((n = parseFloat(y.getPropertyValue(t, l[i]))),
                        isNaN(n) || (a += n));
                    return r ? -a : a;
                  }
                  return 0;
                }
                function n(e, t) {
                  return function (i, n, a) {
                    switch (i) {
                      case "name":
                        return e;
                      case "extract":
                        return parseFloat(a) + r(e, n, t);
                      case "inject":
                        return parseFloat(a) - r(e, n, t) + "px";
                    }
                  };
                }
                ((y.Normalizations.registered.innerWidth = n("width", !0)),
                  (y.Normalizations.registered.innerHeight = n("height", !0)),
                  (y.Normalizations.registered.outerWidth = n("width")),
                  (y.Normalizations.registered.outerHeight = n("height")));
              },
            },
            Names: {
              camelCase: function (e) {
                return e.replace(/-(\w)/g, function (e, t) {
                  return t.toUpperCase();
                });
              },
              SVGAttribute: function (e) {
                var t = "width|height|x|y|cx|cy|r|rx|ry|x1|x2|y1|y2";
                return (
                  (a || (m.State.isAndroid && !m.State.isChrome)) &&
                    (t += "|transform"),
                  new RegExp("^(" + t + ")$", "i").test(e)
                );
              },
              prefixCheck: function (e) {
                if (m.State.prefixMatches[e])
                  return [m.State.prefixMatches[e], !0];
                for (
                  var t = ["", "Webkit", "Moz", "ms", "O"], r = 0, i = t.length;
                  r < i;
                  r++
                ) {
                  var n;
                  if (
                    ((n =
                      0 === r
                        ? e
                        : t[r] +
                          e.replace(/^\w/, function (e) {
                            return e.toUpperCase();
                          })),
                    h.isString(m.State.prefixElement.style[n]))
                  )
                    return ((m.State.prefixMatches[e] = n), [n, !0]);
                }
                return [e, !1];
              },
            },
            Values: {
              hexToRgb: function (e) {
                var t,
                  r = /^#?([a-f\d])([a-f\d])([a-f\d])$/i,
                  i = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i;
                return (
                  (e = e.replace(r, function (e, t, r, i) {
                    return t + t + r + r + i + i;
                  })),
                  (t = i.exec(e))
                    ? [
                        parseInt(t[1], 16),
                        parseInt(t[2], 16),
                        parseInt(t[3], 16),
                      ]
                    : [0, 0, 0]
                );
              },
              isCSSNullValue: function (e) {
                return (
                  !e ||
                  /^(none|auto|transparent|(rgba\(0, ?0, ?0, ?0\)))$/i.test(e)
                );
              },
              getUnitType: function (e) {
                return /^(rotate|skew)/i.test(e)
                  ? "deg"
                  : /(^(scale|scaleX|scaleY|scaleZ|alpha|flexGrow|flexHeight|zIndex|fontWeight)$)|((opacity|red|green|blue|alpha)$)/i.test(
                        e,
                      )
                    ? ""
                    : "px";
              },
              getDisplayType: function (e) {
                var t = e && e.tagName.toString().toLowerCase();
                return /^(b|big|i|small|tt|abbr|acronym|cite|code|dfn|em|kbd|strong|samp|var|a|bdo|br|img|map|object|q|script|span|sub|sup|button|input|label|select|textarea)$/i.test(
                  t,
                )
                  ? "inline"
                  : /^(li)$/i.test(t)
                    ? "list-item"
                    : /^(tr)$/i.test(t)
                      ? "table-row"
                      : /^(table)$/i.test(t)
                        ? "table"
                        : /^(tbody)$/i.test(t)
                          ? "table-row-group"
                          : "block";
              },
              addClass: function (e, t) {
                if (e)
                  if (e.classList) e.classList.add(t);
                  else if (h.isString(e.className))
                    e.className += (e.className.length ? " " : "") + t;
                  else {
                    var r =
                      e.getAttribute(a <= 7 ? "className" : "class") || "";
                    e.setAttribute("class", r + (r ? " " : "") + t);
                  }
              },
              removeClass: function (e, t) {
                if (e)
                  if (e.classList) e.classList.remove(t);
                  else if (h.isString(e.className))
                    e.className = e.className
                      .toString()
                      .replace(
                        new RegExp(
                          "(^|\\s)" + t.split(" ").join("|") + "(\\s|$)",
                          "gi",
                        ),
                        " ",
                      );
                  else {
                    var r =
                      e.getAttribute(a <= 7 ? "className" : "class") || "";
                    e.setAttribute(
                      "class",
                      r.replace(
                        new RegExp(
                          "(^|s)" + t.split(" ").join("|") + "(s|$)",
                          "gi",
                        ),
                        " ",
                      ),
                    );
                  }
              },
            },
            getPropertyValue: function (e, r, n, o) {
              function l(e, r) {
                var n = 0;
                if (a <= 8) n = f.css(e, r);
                else {
                  var s = !1;
                  /^(width|height)$/.test(r) &&
                    0 === y.getPropertyValue(e, "display") &&
                    ((s = !0),
                    y.setPropertyValue(
                      e,
                      "display",
                      y.Values.getDisplayType(e),
                    ));
                  var c,
                    d = function () {
                      s && y.setPropertyValue(e, "display", "none");
                    };
                  if (!o) {
                    if (
                      "height" === r &&
                      "border-box" !==
                        y
                          .getPropertyValue(e, "boxSizing")
                          .toString()
                          .toLowerCase()
                    ) {
                      var u =
                        e.offsetHeight -
                        (parseFloat(y.getPropertyValue(e, "borderTopWidth")) ||
                          0) -
                        (parseFloat(
                          y.getPropertyValue(e, "borderBottomWidth"),
                        ) || 0) -
                        (parseFloat(y.getPropertyValue(e, "paddingTop")) || 0) -
                        (parseFloat(y.getPropertyValue(e, "paddingBottom")) ||
                          0);
                      return (d(), u);
                    }
                    if (
                      "width" === r &&
                      "border-box" !==
                        y
                          .getPropertyValue(e, "boxSizing")
                          .toString()
                          .toLowerCase()
                    ) {
                      var h =
                        e.offsetWidth -
                        (parseFloat(y.getPropertyValue(e, "borderLeftWidth")) ||
                          0) -
                        (parseFloat(
                          y.getPropertyValue(e, "borderRightWidth"),
                        ) || 0) -
                        (parseFloat(y.getPropertyValue(e, "paddingLeft")) ||
                          0) -
                        (parseFloat(y.getPropertyValue(e, "paddingRight")) ||
                          0);
                      return (d(), h);
                    }
                  }
                  ((c =
                    b(e) === i
                      ? t.getComputedStyle(e, null)
                      : b(e).computedStyle
                        ? b(e).computedStyle
                        : (b(e).computedStyle = t.getComputedStyle(e, null))),
                    "borderColor" === r && (r = "borderTopColor"),
                    ("" !==
                      (n =
                        9 === a && "filter" === r
                          ? c.getPropertyValue(r)
                          : c[r]) &&
                      null !== n) ||
                      (n = e.style[r]),
                    d());
                }
                if ("auto" === n && /^(top|right|bottom|left)$/i.test(r)) {
                  var p = l(e, "position");
                  ("fixed" === p ||
                    ("absolute" === p && /top|left/i.test(r))) &&
                    (n = f(e).position()[r] + "px");
                }
                return n;
              }
              var s;
              if (y.Hooks.registered[r]) {
                var c = r,
                  d = y.Hooks.getRoot(c);
                (n === i &&
                  (n = y.getPropertyValue(e, y.Names.prefixCheck(d)[0])),
                  y.Normalizations.registered[d] &&
                    (n = y.Normalizations.registered[d]("extract", e, n)),
                  (s = y.Hooks.extractValue(c, n)));
              } else if (y.Normalizations.registered[r]) {
                var u, h;
                ("transform" !==
                  (u = y.Normalizations.registered[r]("name", e)) &&
                  ((h = l(e, y.Names.prefixCheck(u)[0])),
                  y.Values.isCSSNullValue(h) &&
                    y.Hooks.templates[r] &&
                    (h = y.Hooks.templates[r][1])),
                  (s = y.Normalizations.registered[r]("extract", e, h)));
              }
              if (!/^[\d-]/.test(s)) {
                var p = b(e);
                if (p && p.isSVG && y.Names.SVGAttribute(r))
                  if (/^(height|width)$/i.test(r))
                    try {
                      s = e.getBBox()[r];
                    } catch (e) {
                      s = 0;
                    }
                  else s = e.getAttribute(r);
                else s = l(e, y.Names.prefixCheck(r)[0]);
              }
              return (
                y.Values.isCSSNullValue(s) && (s = 0),
                m.debug >= 2 && console.log("Get " + r + ": " + s),
                s
              );
            },
            setPropertyValue: function (e, r, i, n, o) {
              var l = r;
              if ("scroll" === r)
                o.container
                  ? (o.container["scroll" + o.direction] = i)
                  : "Left" === o.direction
                    ? t.scrollTo(i, o.alternateValue)
                    : t.scrollTo(o.alternateValue, i);
              else if (
                y.Normalizations.registered[r] &&
                "transform" === y.Normalizations.registered[r]("name", e)
              )
                (y.Normalizations.registered[r]("inject", e, i),
                  (l = "transform"),
                  (i = b(e).transformCache[r]));
              else {
                if (y.Hooks.registered[r]) {
                  var s = r,
                    c = y.Hooks.getRoot(r);
                  ((n = n || y.getPropertyValue(e, c)),
                    (i = y.Hooks.injectValue(s, i, n)),
                    (r = c));
                }
                if (
                  (y.Normalizations.registered[r] &&
                    ((i = y.Normalizations.registered[r]("inject", e, i)),
                    (r = y.Normalizations.registered[r]("name", e))),
                  (l = y.Names.prefixCheck(r)[0]),
                  a <= 8)
                )
                  try {
                    e.style[l] = i;
                  } catch (e) {
                    m.debug &&
                      console.log(
                        "Browser does not support [" + i + "] for [" + l + "]",
                      );
                  }
                else {
                  var d = b(e);
                  d && d.isSVG && y.Names.SVGAttribute(r)
                    ? e.setAttribute(r, i)
                    : (e.style[l] = i);
                }
                m.debug >= 2 && console.log("Set " + r + " (" + l + "): " + i);
              }
              return [l, i];
            },
            flushTransformCache: function (e) {
              var t = "",
                r = b(e);
              if (
                (a || (m.State.isAndroid && !m.State.isChrome)) &&
                r &&
                r.isSVG
              ) {
                var i = function (t) {
                    return parseFloat(y.getPropertyValue(e, t));
                  },
                  n = {
                    translate: [i("translateX"), i("translateY")],
                    skewX: [i("skewX")],
                    skewY: [i("skewY")],
                    scale:
                      1 !== i("scale")
                        ? [i("scale"), i("scale")]
                        : [i("scaleX"), i("scaleY")],
                    rotate: [i("rotateZ"), 0, 0],
                  };
                f.each(b(e).transformCache, function (e) {
                  (/^translate/i.test(e)
                    ? (e = "translate")
                    : /^scale/i.test(e)
                      ? (e = "scale")
                      : /^rotate/i.test(e) && (e = "rotate"),
                    n[e] &&
                      ((t += e + "(" + n[e].join(" ") + ") "), delete n[e]));
                });
              } else {
                var o, l;
                (f.each(b(e).transformCache, function (r) {
                  if (
                    ((o = b(e).transformCache[r]), "transformPerspective" === r)
                  )
                    return ((l = o), !0);
                  (9 === a && "rotateZ" === r && (r = "rotate"),
                    (t += r + o + " "));
                }),
                  l && (t = "perspective" + l + " " + t));
              }
              y.setPropertyValue(e, "transform", t);
            },
          });
          (y.Hooks.register(),
            y.Normalizations.register(),
            (m.hook = function (e, t, r) {
              var n;
              return (
                (e = u(e)),
                f.each(e, function (e, a) {
                  if ((b(a) === i && m.init(a), r === i))
                    n === i && (n = y.getPropertyValue(a, t));
                  else {
                    var o = y.setPropertyValue(a, t, r);
                    ("transform" === o[0] && m.CSS.flushTransformCache(a),
                      (n = o));
                  }
                }),
                n
              );
            }));
          var C = function () {
            var e;
            function n() {
              return a ? v.promise || null : o;
            }
            var a,
              o,
              l,
              s,
              c,
              p,
              _ =
                arguments[0] &&
                (arguments[0].p ||
                  (f.isPlainObject(arguments[0].properties) &&
                    !arguments[0].properties.names) ||
                  h.isString(arguments[0].properties));
            h.isWrapped(this)
              ? ((a = !1), (l = 0), (s = this), (o = this))
              : ((a = !0),
                (l = 1),
                (s = _
                  ? arguments[0].elements || arguments[0].e
                  : arguments[0]));
            var v = { promise: null, resolver: null, rejecter: null };
            if (
              (a &&
                m.Promise &&
                (v.promise = new m.Promise(function (e, t) {
                  ((v.resolver = e), (v.rejecter = t));
                })),
              _
                ? ((c = arguments[0].properties || arguments[0].p),
                  (p = arguments[0].options || arguments[0].o))
                : ((c = arguments[l]), (p = arguments[l + 1])),
              (s = u(s)))
            ) {
              var w,
                x = s.length,
                k = 0;
              if (
                !/^(stop|finish|finishAll|pause|resume)$/i.test(c) &&
                !f.isPlainObject(p)
              ) {
                p = {};
                for (var M = l + 1; M < arguments.length; M++)
                  h.isArray(arguments[M]) ||
                  (!/^(fast|normal|slow)$/i.test(arguments[M]) &&
                    !/^\d/.test(arguments[M]))
                    ? h.isString(arguments[M]) || h.isArray(arguments[M])
                      ? (p.easing = arguments[M])
                      : h.isFunction(arguments[M]) &&
                        (p.complete = arguments[M])
                    : (p.duration = arguments[M]);
              }
              switch (c) {
                case "scroll":
                  w = "scroll";
                  break;
                case "reverse":
                  w = "reverse";
                  break;
                case "pause":
                  var T = new Date().getTime();
                  return (
                    f.each(s, function (e, t) {
                      $(t, T);
                    }),
                    f.each(m.State.calls, function (e, t) {
                      var r = !1;
                      t &&
                        f.each(t[1], function (e, n) {
                          var a = p === i ? "" : p;
                          return (
                            (!0 !== a &&
                              t[2].queue !== a &&
                              (p !== i || !1 !== t[2].queue)) ||
                            (f.each(s, function (e, i) {
                              if (i === n)
                                return ((t[5] = { resume: !1 }), (r = !0), !1);
                            }),
                            !r && void 0)
                          );
                        });
                    }),
                    n()
                  );
                case "resume":
                  return (
                    f.each(s, function (e, t) {
                      E(t);
                    }),
                    f.each(m.State.calls, function (e, t) {
                      var r = !1;
                      t &&
                        f.each(t[1], function (e, n) {
                          var a = p === i ? "" : p;
                          return (
                            (!0 !== a &&
                              t[2].queue !== a &&
                              (p !== i || !1 !== t[2].queue)) ||
                            !t[5] ||
                            (f.each(s, function (e, i) {
                              if (i === n)
                                return ((t[5].resume = !0), (r = !0), !1);
                            }),
                            !r && void 0)
                          );
                        });
                    }),
                    n()
                  );
                case "finish":
                case "finishAll":
                case "stop":
                  f.each(s, function (e, t) {
                    (b(t) &&
                      b(t).delayTimer &&
                      (clearTimeout(b(t).delayTimer.setTimeout),
                      b(t).delayTimer.next && b(t).delayTimer.next(),
                      delete b(t).delayTimer),
                      "finishAll" !== c ||
                        (!0 !== p && !h.isString(p)) ||
                        (f.each(
                          f.queue(t, h.isString(p) ? p : ""),
                          function (e, t) {
                            h.isFunction(t) && t();
                          },
                        ),
                        f.queue(t, h.isString(p) ? p : "", [])));
                  });
                  var A = [];
                  return (
                    f.each(m.State.calls, function (e, t) {
                      t &&
                        f.each(t[1], function (r, n) {
                          var a = p === i ? "" : p;
                          if (
                            !0 !== a &&
                            t[2].queue !== a &&
                            (p !== i || !1 !== t[2].queue)
                          )
                            return !0;
                          f.each(s, function (r, i) {
                            if (i === n)
                              if (
                                ((!0 === p || h.isString(p)) &&
                                  (f.each(
                                    f.queue(i, h.isString(p) ? p : ""),
                                    function (e, t) {
                                      h.isFunction(t) && t(null, !0);
                                    },
                                  ),
                                  f.queue(i, h.isString(p) ? p : "", [])),
                                "stop" === c)
                              ) {
                                var o = b(i);
                                (o &&
                                  o.tweensContainer &&
                                  (!0 === a || "" === a) &&
                                  f.each(o.tweensContainer, function (e, t) {
                                    t.endValue = t.currentValue;
                                  }),
                                  A.push(e));
                              } else
                                ("finish" !== c && "finishAll" !== c) ||
                                  (t[2].duration = 1);
                          });
                        });
                    }),
                    "stop" === c &&
                      (f.each(A, function (e, t) {
                        S(t, !0);
                      }),
                      v.promise && v.resolver(s)),
                    n()
                  );
                default:
                  if (!f.isPlainObject(c) || h.isEmptyObject(c)) {
                    if (h.isString(c) && m.Redirects[c]) {
                      var B = (e = f.extend({}, p)).duration,
                        V = e.delay || 0;
                      return (
                        !0 === e.backwards &&
                          (s = f.extend(!0, [], s).reverse()),
                        f.each(s, function (t, r) {
                          (parseFloat(e.stagger)
                            ? (e.delay = V + parseFloat(e.stagger) * t)
                            : h.isFunction(e.stagger) &&
                              (e.delay = V + e.stagger.call(r, t, x)),
                            e.drag &&
                              ((e.duration =
                                parseFloat(B) ||
                                (/^(callout|transition)/.test(c) ? 1e3 : g)),
                              (e.duration = Math.max(
                                e.duration *
                                  (e.backwards ? 1 - t / x : (t + 1) / x),
                                0.75 * e.duration,
                                200,
                              ))),
                            m.Redirects[c].call(
                              r,
                              r,
                              e || {},
                              t,
                              x,
                              s,
                              v.promise ? v : i,
                            ));
                        }),
                        n()
                      );
                    }
                    var I =
                      "Velocity: First argument (" +
                      c +
                      ") was not a property map, a known action, or a registered redirect. Aborting.";
                    return (
                      v.promise
                        ? v.rejecter(new Error(I))
                        : t.console && console.log(I),
                      n()
                    );
                  }
                  w = "start";
              }
              var P = {
                  lastParent: null,
                  lastPosition: null,
                  lastFontSize: null,
                  lastPercentToPxWidth: null,
                  lastPercentToPxHeight: null,
                  lastEmToPx: null,
                  remToPx: null,
                  vwToPx: null,
                  vhToPx: null,
                },
                O = [];
              (f.each(s, function (e, t) {
                h.isNode(t) && z(t, e);
              }),
                ((e = f.extend({}, m.defaults, p)).loop = parseInt(
                  e.loop,
                  10,
                )));
              var F = 2 * e.loop - 1;
              if (e.loop)
                for (var j = 0; j < F; j++) {
                  var H = { delay: e.delay, progress: e.progress };
                  (j === F - 1 &&
                    ((H.display = e.display),
                    (H.visibility = e.visibility),
                    (H.complete = e.complete)),
                    C(s, "reverse", H));
                }
              return n();
            }
            function z(e, n) {
              var a,
                o,
                l = f.extend({}, m.defaults, p),
                u = {};
              switch (
                (b(e) === i && m.init(e),
                parseFloat(l.delay) &&
                  !1 !== l.queue &&
                  f.queue(e, l.queue, function (t, r) {
                    if (!0 === r) return !0;
                    m.velocityQueueEntryFlag = !0;
                    var i = m.State.delayedElements.count++;
                    m.State.delayedElements[i] = e;
                    var n,
                      a =
                        ((n = i),
                        function () {
                          ((m.State.delayedElements[n] = !1), t());
                        });
                    ((b(e).delayBegin = new Date().getTime()),
                      (b(e).delay = parseFloat(l.delay)),
                      (b(e).delayTimer = {
                        setTimeout: setTimeout(t, parseFloat(l.delay)),
                        next: a,
                      }));
                  }),
                l.duration.toString().toLowerCase())
              ) {
                case "fast":
                  l.duration = 200;
                  break;
                case "normal":
                  l.duration = g;
                  break;
                case "slow":
                  l.duration = 600;
                  break;
                default:
                  l.duration = parseFloat(l.duration) || 1;
              }
              function _(o) {
                var g, _;
                if (l.begin && 0 === k)
                  try {
                    l.begin.call(s, s);
                  } catch (e) {
                    setTimeout(function () {
                      throw e;
                    }, 1);
                  }
                if ("scroll" === w) {
                  var C,
                    $,
                    E,
                    M = /^x$/i.test(l.axis) ? "Left" : "Top",
                    S = parseFloat(l.offset) || 0;
                  (l.container
                    ? h.isWrapped(l.container) || h.isNode(l.container)
                      ? ((l.container = l.container[0] || l.container),
                        (E =
                          (C = l.container["scroll" + M]) +
                          f(e).position()[M.toLowerCase()] +
                          S))
                      : (l.container = null)
                    : ((C =
                        m.State.scrollAnchor[m.State["scrollProperty" + M]]),
                      ($ =
                        m.State.scrollAnchor[
                          m.State[
                            "scrollProperty" + ("Left" === M ? "Top" : "Left")
                          ]
                        ]),
                      (E = f(e).offset()[M.toLowerCase()] + S)),
                    (u = {
                      scroll: {
                        rootPropertyValue: !1,
                        startValue: C,
                        currentValue: C,
                        endValue: E,
                        unitType: "",
                        easing: l.easing,
                        scrollData: {
                          container: l.container,
                          direction: M,
                          alternateValue: $,
                        },
                      },
                      element: e,
                    }),
                    m.debug &&
                      console.log("tweensContainer (scroll): ", u.scroll, e));
                } else if ("reverse" === w) {
                  if (!(g = b(e))) return;
                  if (!g.tweensContainer) return void f.dequeue(e, l.queue);
                  for (var T in ("none" === g.opts.display &&
                    (g.opts.display = "auto"),
                  "hidden" === g.opts.visibility &&
                    (g.opts.visibility = "visible"),
                  (g.opts.loop = !1),
                  (g.opts.begin = null),
                  (g.opts.complete = null),
                  p.easing || delete l.easing,
                  p.duration || delete l.duration,
                  (l = f.extend({}, g.opts, l)),
                  (_ = f.extend(!0, {}, g ? g.tweensContainer : null))))
                    if (_.hasOwnProperty(T) && "element" !== T) {
                      var A = _[T].startValue;
                      ((_[T].startValue = _[T].currentValue = _[T].endValue),
                        (_[T].endValue = A),
                        h.isEmptyObject(p) || (_[T].easing = l.easing),
                        m.debug &&
                          console.log(
                            "reverse tweensContainer (" +
                              T +
                              "): " +
                              JSON.stringify(_[T]),
                            e,
                          ));
                    }
                  u = _;
                } else if ("start" === w) {
                  (g = b(e)) &&
                    g.tweensContainer &&
                    !0 === g.isAnimating &&
                    (_ = g.tweensContainer);
                  var B = function (t, r) {
                      var i, a, o;
                      return (
                        h.isFunction(t) && (t = t.call(e, n, x)),
                        h.isArray(t)
                          ? ((i = t[0]),
                            (!h.isArray(t[1]) && /^[\d-]/.test(t[1])) ||
                            h.isFunction(t[1]) ||
                            y.RegEx.isHex.test(t[1])
                              ? (o = t[1])
                              : (h.isString(t[1]) &&
                                    !y.RegEx.isHex.test(t[1]) &&
                                    m.Easings[t[1]]) ||
                                  h.isArray(t[1])
                                ? ((a = r ? t[1] : L(t[1], l.duration)),
                                  (o = t[2]))
                                : (o = t[1] || t[2]))
                          : (i = t),
                        r || (a = a || l.easing),
                        h.isFunction(i) && (i = i.call(e, n, x)),
                        h.isFunction(o) && (o = o.call(e, n, x)),
                        [i || 0, a, o]
                      );
                    },
                    V = function (n, o) {
                      var s,
                        c = y.Hooks.getRoot(n),
                        d = !1,
                        p = o[0],
                        v = o[1],
                        C = o[2];
                      if (
                        (g && g.isSVG) ||
                        "tween" === c ||
                        !1 !== y.Names.prefixCheck(c)[1] ||
                        y.Normalizations.registered[c] !== i
                      ) {
                        (((l.display !== i &&
                          null !== l.display &&
                          "none" !== l.display) ||
                          (l.visibility !== i && "hidden" !== l.visibility)) &&
                          /opacity|filter/.test(n) &&
                          !C &&
                          0 !== p &&
                          (C = 0),
                          l._cacheValues && _ && _[n]
                            ? (C === i && (C = _[n].endValue + _[n].unitType),
                              (d = g.rootPropertyValueCache[c]))
                            : y.Hooks.registered[n]
                              ? C === i
                                ? ((d = y.getPropertyValue(e, c)),
                                  (C = y.getPropertyValue(e, n, d)))
                                : (d = y.Hooks.templates[c][1])
                              : C === i && (C = y.getPropertyValue(e, n)));
                        var w,
                          x,
                          b,
                          $ = !1,
                          E = function (e, t) {
                            var r, i;
                            return (
                              (i = (t || "0")
                                .toString()
                                .toLowerCase()
                                .replace(/[%A-z]+$/, function (e) {
                                  return ((r = e), "");
                                })),
                              r || (r = y.Values.getUnitType(e)),
                              [i, r]
                            );
                          };
                        if (C !== p && h.isString(C) && h.isString(p)) {
                          s = "";
                          var k = 0,
                            M = 0,
                            L = [],
                            D = [],
                            S = 0,
                            T = 0,
                            A = 0;
                          for (
                            C = y.Hooks.fixColors(C), p = y.Hooks.fixColors(p);
                            k < C.length && M < p.length;
                          ) {
                            var B = C[k],
                              V = p[M];
                            if (/[\d\.-]/.test(B) && /[\d\.-]/.test(V)) {
                              for (
                                var I = B, O = V, F = ".", j = ".";
                                ++k < C.length;
                              ) {
                                if ((B = C[k]) === F) F = "..";
                                else if (!/\d/.test(B)) break;
                                I += B;
                              }
                              for (; ++M < p.length;) {
                                if ((V = p[M]) === j) j = "..";
                                else if (!/\d/.test(V)) break;
                                O += V;
                              }
                              var H = y.Hooks.getUnit(C, k),
                                z = y.Hooks.getUnit(p, M);
                              if (((k += H.length), (M += z.length), H === z))
                                I === O
                                  ? (s += I + H)
                                  : ((s +=
                                      "{" +
                                      L.length +
                                      (T ? "!" : "") +
                                      "}" +
                                      H),
                                    L.push(parseFloat(I)),
                                    D.push(parseFloat(O)));
                              else {
                                var Y = parseFloat(I),
                                  N = parseFloat(O);
                                ((s +=
                                  (S < 5 ? "calc" : "") +
                                  "(" +
                                  (Y
                                    ? "{" + L.length + (T ? "!" : "") + "}"
                                    : "0") +
                                  H +
                                  " + " +
                                  (N
                                    ? "{" +
                                      (L.length + (Y ? 1 : 0)) +
                                      (T ? "!" : "") +
                                      "}"
                                    : "0") +
                                  z +
                                  ")"),
                                  Y && (L.push(Y), D.push(0)),
                                  N && (L.push(0), D.push(N)));
                              }
                            } else {
                              if (B !== V) {
                                S = 0;
                                break;
                              }
                              ((s += B),
                                k++,
                                M++,
                                (0 === S && "c" === B) ||
                                (1 === S && "a" === B) ||
                                (2 === S && "l" === B) ||
                                (3 === S && "c" === B) ||
                                (S >= 4 && "(" === B)
                                  ? S++
                                  : ((S && S < 5) ||
                                      (S >= 4 && ")" === B && --S < 5)) &&
                                    (S = 0),
                                (0 === T && "r" === B) ||
                                (1 === T && "g" === B) ||
                                (2 === T && "b" === B) ||
                                (3 === T && "a" === B) ||
                                (T >= 3 && "(" === B)
                                  ? (3 === T && "a" === B && (A = 1), T++)
                                  : A && "," === B
                                    ? ++A > 3 && (T = A = 0)
                                    : ((A && T < (A ? 5 : 4)) ||
                                        (T >= (A ? 4 : 3) &&
                                          ")" === B &&
                                          --T < (A ? 5 : 4))) &&
                                      (T = A = 0));
                            }
                          }
                          ((k === C.length && M === p.length) ||
                            (m.debug &&
                              console.error(
                                'Trying to pattern match mis-matched strings ["' +
                                  p +
                                  '", "' +
                                  C +
                                  '"]',
                              ),
                            (s = i)),
                            s &&
                              (L.length
                                ? (m.debug &&
                                    console.log(
                                      'Pattern found "' + s + '" -> ',
                                      L,
                                      D,
                                      "[" + C + "," + p + "]",
                                    ),
                                  (C = L),
                                  (p = D),
                                  (x = b = ""))
                                : (s = i)));
                        }
                        s ||
                          ((C = (w = E(n, C))[0]),
                          (b = w[1]),
                          (p = (w = E(n, p))[0].replace(
                            /^([+-\/*])=/,
                            function (e, t) {
                              return (($ = t), "");
                            },
                          )),
                          (x = w[1]),
                          (C = parseFloat(C) || 0),
                          (p = parseFloat(p) || 0),
                          "%" === x &&
                            (/^(fontSize|lineHeight)$/.test(n)
                              ? ((p /= 100), (x = "em"))
                              : /^scale/.test(n)
                                ? ((p /= 100), (x = ""))
                                : /(Red|Green|Blue)$/i.test(n) &&
                                  ((p = (p / 100) * 255), (x = ""))));
                        var Z = function () {
                          var i = {
                              myParent: e.parentNode || r.body,
                              position: y.getPropertyValue(e, "position"),
                              fontSize: y.getPropertyValue(e, "fontSize"),
                            },
                            n =
                              i.position === P.lastPosition &&
                              i.myParent === P.lastParent,
                            a = i.fontSize === P.lastFontSize;
                          ((P.lastParent = i.myParent),
                            (P.lastPosition = i.position),
                            (P.lastFontSize = i.fontSize));
                          var o = 100,
                            l = {};
                          if (a && n)
                            ((l.emToPx = P.lastEmToPx),
                              (l.percentToPxWidth = P.lastPercentToPxWidth),
                              (l.percentToPxHeight = P.lastPercentToPxHeight));
                          else {
                            var s =
                              g && g.isSVG
                                ? r.createElementNS(
                                    "http://www.w3.org/2000/svg",
                                    "rect",
                                  )
                                : r.createElement("div");
                            (m.init(s),
                              i.myParent.appendChild(s),
                              f.each(
                                ["overflow", "overflowX", "overflowY"],
                                function (e, t) {
                                  m.CSS.setPropertyValue(s, t, "hidden");
                                },
                              ),
                              m.CSS.setPropertyValue(s, "position", i.position),
                              m.CSS.setPropertyValue(s, "fontSize", i.fontSize),
                              m.CSS.setPropertyValue(
                                s,
                                "boxSizing",
                                "content-box",
                              ),
                              f.each(
                                [
                                  "minWidth",
                                  "maxWidth",
                                  "width",
                                  "minHeight",
                                  "maxHeight",
                                  "height",
                                ],
                                function (e, t) {
                                  m.CSS.setPropertyValue(s, t, o + "%");
                                },
                              ),
                              m.CSS.setPropertyValue(
                                s,
                                "paddingLeft",
                                o + "em",
                              ),
                              (l.percentToPxWidth = P.lastPercentToPxWidth =
                                (parseFloat(
                                  y.getPropertyValue(s, "width", null, !0),
                                ) || 1) / o),
                              (l.percentToPxHeight = P.lastPercentToPxHeight =
                                (parseFloat(
                                  y.getPropertyValue(s, "height", null, !0),
                                ) || 1) / o),
                              (l.emToPx = P.lastEmToPx =
                                (parseFloat(
                                  y.getPropertyValue(s, "paddingLeft"),
                                ) || 1) / o),
                              i.myParent.removeChild(s));
                          }
                          return (
                            null === P.remToPx &&
                              (P.remToPx =
                                parseFloat(
                                  y.getPropertyValue(r.body, "fontSize"),
                                ) || 16),
                            null === P.vwToPx &&
                              ((P.vwToPx = parseFloat(t.innerWidth) / 100),
                              (P.vhToPx = parseFloat(t.innerHeight) / 100)),
                            (l.remToPx = P.remToPx),
                            (l.vwToPx = P.vwToPx),
                            (l.vhToPx = P.vhToPx),
                            m.debug >= 1 &&
                              console.log(
                                "Unit ratios: " + JSON.stringify(l),
                                e,
                              ),
                            l
                          );
                        };
                        if (/[\/*]/.test($)) x = b;
                        else if (b !== x && 0 !== C)
                          if (0 === p) x = b;
                          else {
                            a = a || Z();
                            var q =
                              /margin|padding|left|right|width|text|word|letter/i.test(
                                n,
                              ) ||
                              /X$/.test(n) ||
                              "x" === n
                                ? "x"
                                : "y";
                            switch (b) {
                              case "%":
                                C *=
                                  "x" === q
                                    ? a.percentToPxWidth
                                    : a.percentToPxHeight;
                                break;
                              case "px":
                                break;
                              default:
                                C *= a[b + "ToPx"];
                            }
                            switch (x) {
                              case "%":
                                C *=
                                  1 /
                                  ("x" === q
                                    ? a.percentToPxWidth
                                    : a.percentToPxHeight);
                                break;
                              case "px":
                                break;
                              default:
                                C *= 1 / a[x + "ToPx"];
                            }
                          }
                        switch ($) {
                          case "+":
                            p = C + p;
                            break;
                          case "-":
                            p = C - p;
                            break;
                          case "*":
                            p *= C;
                            break;
                          case "/":
                            p = C / p;
                        }
                        ((u[n] = {
                          rootPropertyValue: d,
                          startValue: C,
                          currentValue: C,
                          endValue: p,
                          unitType: x,
                          easing: v,
                        }),
                          s && (u[n].pattern = s),
                          m.debug &&
                            console.log(
                              "tweensContainer (" +
                                n +
                                "): " +
                                JSON.stringify(u[n]),
                              e,
                            ));
                      } else
                        m.debug &&
                          console.log(
                            "Skipping [" +
                              c +
                              "] due to a lack of browser support.",
                          );
                    };
                  for (var I in c)
                    if (c.hasOwnProperty(I)) {
                      var F = y.Names.camelCase(I),
                        j = B(c[I]);
                      if (d(y.Lists.colors)) {
                        var H = j[0],
                          z = j[1],
                          Y = j[2];
                        if (y.RegEx.isHex.test(H)) {
                          for (
                            var N = ["Red", "Green", "Blue"],
                              Z = y.Values.hexToRgb(H),
                              q = Y ? y.Values.hexToRgb(Y) : i,
                              U = 0;
                            U < N.length;
                            U++
                          ) {
                            var R = [Z[U]];
                            (z && R.push(z),
                              q !== i && R.push(q[U]),
                              V(F + N[U], R));
                          }
                          continue;
                        }
                      }
                      V(F, j);
                    }
                  u.element = e;
                }
                u.element &&
                  (y.Values.addClass(e, "velocity-animating"),
                  O.push(u),
                  (g = b(e)) &&
                    ("" === l.queue && ((g.tweensContainer = u), (g.opts = l)),
                    (g.isAnimating = !0)),
                  k === x - 1
                    ? (m.State.calls.push([O, s, l, null, v.resolver, null, 0]),
                      !1 === m.State.isTicking &&
                        ((m.State.isTicking = !0), D()))
                    : k++);
              }
              if (
                (!1 !== m.mock &&
                  (!0 === m.mock
                    ? (l.duration = l.delay = 1)
                    : ((l.duration *= parseFloat(m.mock) || 1),
                      (l.delay *= parseFloat(m.mock) || 1))),
                (l.easing = L(l.easing, l.duration)),
                l.begin && !h.isFunction(l.begin) && (l.begin = null),
                l.progress && !h.isFunction(l.progress) && (l.progress = null),
                l.complete && !h.isFunction(l.complete) && (l.complete = null),
                l.display !== i &&
                  null !== l.display &&
                  ((l.display = l.display.toString().toLowerCase()),
                  "auto" === l.display &&
                    (l.display = m.CSS.Values.getDisplayType(e))),
                l.visibility !== i &&
                  null !== l.visibility &&
                  (l.visibility = l.visibility.toString().toLowerCase()),
                (l.mobileHA =
                  l.mobileHA && m.State.isMobile && !m.State.isGingerbread),
                !1 === l.queue)
              )
                if (l.delay) {
                  var C = m.State.delayedElements.count++;
                  m.State.delayedElements[C] = e;
                  var $ =
                    ((o = C),
                    function () {
                      ((m.State.delayedElements[o] = !1), _());
                    });
                  ((b(e).delayBegin = new Date().getTime()),
                    (b(e).delay = parseFloat(l.delay)),
                    (b(e).delayTimer = {
                      setTimeout: setTimeout(_, parseFloat(l.delay)),
                      next: $,
                    }));
                } else _();
              else
                f.queue(e, l.queue, function (e, t) {
                  if (!0 === t) return (v.promise && v.resolver(s), !0);
                  ((m.velocityQueueEntryFlag = !0), _());
                });
              ("" !== l.queue && "fx" !== l.queue) ||
                "inprogress" === f.queue(e)[0] ||
                f.dequeue(e);
            }
            v.promise &&
              (c && p && !1 === p.promiseRejectEmpty
                ? v.resolver()
                : v.rejecter());
          };
          (m = f.extend(C, m)).animate = C;
          var w = t.requestAnimationFrame || o;
          if (!m.State.isMobile && r.hidden !== i) {
            var x = function () {
              r.hidden
                ? ((w = function (e) {
                    return setTimeout(function () {
                      e(!0);
                    }, 16);
                  }),
                  D())
                : (w = t.requestAnimationFrame || o);
            };
            (x(), r.addEventListener("visibilitychange", x));
          }
          return (
            (e.Velocity = m),
            e !== t &&
              ((e.fn.velocity = C), (e.fn.velocity.defaults = m.defaults)),
            f.each(["Down", "Up"], function (e, t) {
              m.Redirects["slide" + t] = function (e, r, n, a, o, l) {
                var s = f.extend({}, r),
                  c = s.begin,
                  d = s.complete,
                  u = {},
                  h = {
                    height: "",
                    marginTop: "",
                    marginBottom: "",
                    paddingTop: "",
                    paddingBottom: "",
                  };
                (s.display === i &&
                  (s.display =
                    "Down" === t
                      ? "inline" === m.CSS.Values.getDisplayType(e)
                        ? "inline-block"
                        : "block"
                      : "none"),
                  (s.begin = function () {
                    for (var r in (0 === n && c && c.call(o, o), h))
                      if (h.hasOwnProperty(r)) {
                        u[r] = e.style[r];
                        var i = y.getPropertyValue(e, r);
                        h[r] = "Down" === t ? [i, 0] : [0, i];
                      }
                    ((u.overflow = e.style.overflow),
                      (e.style.overflow = "hidden"));
                  }),
                  (s.complete = function () {
                    for (var t in u) u.hasOwnProperty(t) && (e.style[t] = u[t]);
                    n === a - 1 && (d && d.call(o, o), l && l.resolver(o));
                  }),
                  m(e, h, s));
              };
            }),
            f.each(["In", "Out"], function (e, t) {
              m.Redirects["fade" + t] = function (e, r, n, a, o, l) {
                var s = f.extend({}, r),
                  c = s.complete,
                  d = { opacity: "In" === t ? 1 : 0 };
                (0 !== n && (s.begin = null),
                  (s.complete =
                    n !== a - 1
                      ? null
                      : function () {
                          (c && c.call(o, o), l && l.resolver(o));
                        }),
                  s.display === i && (s.display = "In" === t ? "auto" : "none"),
                  m(this, d, s));
              };
            }),
            m
          );
        }
        function b(e) {
          var t = f.data(e, "velocity");
          return null === t ? i : t;
        }
        function $(e, t) {
          var r = b(e);
          r &&
            r.delayTimer &&
            !r.delayPaused &&
            ((r.delayRemaining = r.delay - t + r.delayBegin),
            (r.delayPaused = !0),
            clearTimeout(r.delayTimer.setTimeout));
        }
        function E(e, t) {
          var r = b(e);
          r &&
            r.delayTimer &&
            r.delayPaused &&
            ((r.delayPaused = !1),
            (r.delayTimer.setTimeout = setTimeout(
              r.delayTimer.next,
              r.delayRemaining,
            )));
        }
        function k(e) {
          return function (t) {
            return Math.round(t * e) * (1 / e);
          };
        }
        function M(e, r, i, n) {
          var a = 4,
            o = 0.001,
            l = 1e-7,
            s = 10,
            c = 11,
            d = 1 / (c - 1),
            u = "Float32Array" in t;
          if (4 !== arguments.length) return !1;
          for (var f = 0; f < 4; ++f)
            if (
              "number" != typeof arguments[f] ||
              isNaN(arguments[f]) ||
              !isFinite(arguments[f])
            )
              return !1;
          ((e = Math.min(e, 1)),
            (i = Math.min(i, 1)),
            (e = Math.max(e, 0)),
            (i = Math.max(i, 0)));
          var h = u ? new Float32Array(c) : new Array(c);
          function p(e, t) {
            return 1 - 3 * t + 3 * e;
          }
          function g(e, t) {
            return 3 * t - 6 * e;
          }
          function _(e) {
            return 3 * e;
          }
          function m(e, t, r) {
            return ((p(t, r) * e + g(t, r)) * e + _(t)) * e;
          }
          function v(e, t, r) {
            return 3 * p(t, r) * e * e + 2 * g(t, r) * e + _(t);
          }
          function y(t, r) {
            for (var n = 0; n < a; ++n) {
              var o = v(r, e, i);
              if (0 === o) return r;
              r -= (m(r, e, i) - t) / o;
            }
            return r;
          }
          function C() {
            for (var t = 0; t < c; ++t) h[t] = m(t * d, e, i);
          }
          function w(t, r, n) {
            var a,
              o,
              c = 0;
            do {
              (a = m((o = r + (n - r) / 2), e, i) - t) > 0 ? (n = o) : (r = o);
            } while (Math.abs(a) > l && ++c < s);
            return o;
          }
          function x(t) {
            for (var r = 0, n = 1, a = c - 1; n !== a && h[n] <= t; ++n) r += d;
            --n;
            var l = r + ((t - h[n]) / (h[n + 1] - h[n])) * d,
              s = v(l, e, i);
            return s >= o ? y(t, l) : 0 === s ? l : w(t, r, r + d);
          }
          var b = !1;
          function $() {
            ((b = !0), (e === r && i === n) || C());
          }
          var E = function (t) {
            return (
              b || $(),
              e === r && i === n ? t : 0 === t ? 0 : 1 === t ? 1 : m(x(t), r, n)
            );
          };
          E.getControlPoints = function () {
            return [
              { x: e, y: r },
              { x: i, y: n },
            ];
          };
          var k = "generateBezier(" + [e, r, i, n] + ")";
          return (
            (E.toString = function () {
              return k;
            }),
            E
          );
        }
        function L(e, t) {
          var r = e;
          return (
            h.isString(e)
              ? m.Easings[e] || (r = !1)
              : (r =
                  h.isArray(e) && 1 === e.length
                    ? k.apply(null, e)
                    : h.isArray(e) && 2 === e.length
                      ? v.apply(null, e.concat([t]))
                      : !(!h.isArray(e) || 4 !== e.length) && M.apply(null, e)),
            !1 === r &&
              (r = m.Easings[m.defaults.easing] ? m.defaults.easing : _),
            r
          );
        }
        function D(e) {
          if (e) {
            var t = m.timestamp && !0 !== e ? e : l.now(),
              r = m.State.calls.length;
            r > 1e4 &&
              ((m.State.calls = s(m.State.calls)), (r = m.State.calls.length));
            for (var n = 0; n < r; n++)
              if (m.State.calls[n]) {
                var o = m.State.calls[n],
                  c = o[0],
                  d = o[2],
                  u = o[3],
                  p = !u,
                  g = null,
                  _ = o[5],
                  v = o[6];
                if ((u || (u = m.State.calls[n][3] = t - 16), _)) {
                  if (!0 !== _.resume) continue;
                  ((u = o[3] = Math.round(t - v - 16)), (o[5] = null));
                }
                v = o[6] = t - u;
                for (
                  var C = Math.min(v / d.duration, 1), x = 0, $ = c.length;
                  x < $;
                  x++
                ) {
                  var E = c[x],
                    k = E.element;
                  if (b(k)) {
                    var M = !1;
                    if (
                      d.display !== i &&
                      null !== d.display &&
                      "none" !== d.display
                    ) {
                      if ("flex" === d.display) {
                        var L = [
                          "-webkit-box",
                          "-moz-box",
                          "-ms-flexbox",
                          "-webkit-flex",
                        ];
                        f.each(L, function (e, t) {
                          y.setPropertyValue(k, "display", t);
                        });
                      }
                      y.setPropertyValue(k, "display", d.display);
                    }
                    for (var T in (d.visibility !== i &&
                      "hidden" !== d.visibility &&
                      y.setPropertyValue(k, "visibility", d.visibility),
                    E))
                      if (E.hasOwnProperty(T) && "element" !== T) {
                        var A,
                          B = E[T],
                          V = h.isString(B.easing)
                            ? m.Easings[B.easing]
                            : B.easing;
                        if (h.isString(B.pattern)) {
                          var I =
                            1 === C
                              ? function (e, t, r) {
                                  var i = B.endValue[t];
                                  return r ? Math.round(i) : i;
                                }
                              : function (e, t, r) {
                                  var i = B.startValue[t],
                                    n = B.endValue[t] - i,
                                    a = i + n * V(C, d, n);
                                  return r ? Math.round(a) : a;
                                };
                          A = B.pattern.replace(/{(\d+)(!)?}/g, I);
                        } else if (1 === C) A = B.endValue;
                        else {
                          var P = B.endValue - B.startValue;
                          A = B.startValue + P * V(C, d, P);
                        }
                        if (!p && A === B.currentValue) continue;
                        if (((B.currentValue = A), "tween" === T)) g = A;
                        else {
                          var O;
                          if (y.Hooks.registered[T]) {
                            O = y.Hooks.getRoot(T);
                            var F = b(k).rootPropertyValueCache[O];
                            F && (B.rootPropertyValue = F);
                          }
                          var j = y.setPropertyValue(
                            k,
                            T,
                            B.currentValue +
                              (a < 9 && 0 === parseFloat(A) ? "" : B.unitType),
                            B.rootPropertyValue,
                            B.scrollData,
                          );
                          (y.Hooks.registered[T] &&
                            (y.Normalizations.registered[O]
                              ? (b(k).rootPropertyValueCache[O] =
                                  y.Normalizations.registered[O](
                                    "extract",
                                    null,
                                    j[1],
                                  ))
                              : (b(k).rootPropertyValueCache[O] = j[1])),
                            "transform" === j[0] && (M = !0));
                        }
                      }
                    (d.mobileHA &&
                      b(k).transformCache.translate3d === i &&
                      ((b(k).transformCache.translate3d = "(0px, 0px, 0px)"),
                      (M = !0)),
                      M && y.flushTransformCache(k));
                  }
                }
                (d.display !== i &&
                  "none" !== d.display &&
                  (m.State.calls[n][2].display = !1),
                  d.visibility !== i &&
                    "hidden" !== d.visibility &&
                    (m.State.calls[n][2].visibility = !1),
                  d.progress &&
                    d.progress.call(
                      o[1],
                      o[1],
                      C,
                      Math.max(0, u + d.duration - t),
                      u,
                      g,
                    ),
                  1 === C && S(n));
              }
          }
          m.State.isTicking && w(D);
        }
        function S(e, t) {
          if (!m.State.calls[e]) return !1;
          for (
            var r = m.State.calls[e][0],
              n = m.State.calls[e][1],
              a = m.State.calls[e][2],
              o = m.State.calls[e][4],
              l = !1,
              s = 0,
              c = r.length;
            s < c;
            s++
          ) {
            var d = r[s].element;
            t ||
              a.loop ||
              ("none" === a.display &&
                y.setPropertyValue(d, "display", a.display),
              "hidden" === a.visibility &&
                y.setPropertyValue(d, "visibility", a.visibility));
            var u = b(d);
            if (
              !0 !== a.loop &&
              (f.queue(d)[1] === i ||
                !/\.velocityQueueEntryFlag/i.test(f.queue(d)[1])) &&
              u
            ) {
              ((u.isAnimating = !1), (u.rootPropertyValueCache = {}));
              var h = !1;
              (f.each(y.Lists.transforms3D, function (e, t) {
                var r = /^scale/.test(t) ? 1 : 0,
                  n = u.transformCache[t];
                u.transformCache[t] !== i &&
                  new RegExp("^\\(" + r + "[^.]").test(n) &&
                  ((h = !0), delete u.transformCache[t]);
              }),
                a.mobileHA && ((h = !0), delete u.transformCache.translate3d),
                h && y.flushTransformCache(d),
                y.Values.removeClass(d, "velocity-animating"));
            }
            if (!t && a.complete && !a.loop && s === c - 1)
              try {
                a.complete.call(n, n);
              } catch (e) {
                setTimeout(function () {
                  throw e;
                }, 1);
              }
            (o && !0 !== a.loop && o(n),
              u &&
                !0 === a.loop &&
                !t &&
                (f.each(u.tweensContainer, function (e, t) {
                  if (
                    /^rotate/.test(e) &&
                    (parseFloat(t.startValue) - parseFloat(t.endValue)) % 360 ==
                      0
                  ) {
                    var r = t.startValue;
                    ((t.startValue = t.endValue), (t.endValue = r));
                  }
                  /^backgroundPosition/.test(e) &&
                    100 === parseFloat(t.endValue) &&
                    "%" === t.unitType &&
                    ((t.endValue = 0), (t.startValue = 100));
                }),
                m(d, "reverse", { loop: !0, delay: a.delay })),
              !1 !== a.queue && f.dequeue(d, a.queue));
          }
          m.State.calls[e] = !1;
          for (var p = 0, g = m.State.calls.length; p < g; p++)
            if (!1 !== m.State.calls[p]) {
              l = !0;
              break;
            }
          !1 === l &&
            ((m.State.isTicking = !1),
            delete m.State.calls,
            (m.State.calls = []));
        }
        jQuery.fn.velocity = jQuery.fn.animate;
      })(
        window.jQuery || window.Zepto || window,
        window,
        window ? window.document : void 0,
      )));
  });
  function Ir(e, t) {
    const r = te(Dt);
    return e >= r - t * (mi() ? 2 : 1) && e <= r + t * (mi() ? 2 : 1);
  }
  function Pr(e, t) {
    const r = te(Tt),
      i = te(Gt),
      n = te(tr),
      a = r > 1 ? r - 1 : 1,
      o = i.getBoundingClientRect(),
      l = xi(i, "first"),
      s = -l.scrollWidth * r + o.width;
    let c = 0;
    return (
      (c = "horizontal" === n ? -o.height * a : -l.scrollHeight * r + o.height),
      [(e = Math.min(Math.max(s, e), 0)), (t = Math.min(Math.max(c, t), 0))]
    );
  }
  function Or() {
    const e = te(Tt),
      t = te(Gt),
      r = te(Wt),
      i = te(tr),
      n = te(lr),
      a = te(sr);
    let o;
    const l = wi(r);
    if ("horizontal" === i) {
      const i = Zr() ? xi(r, "last") : xi(r, "first"),
        a = Zr() ? xi(r, "first") : xi(r, "last"),
        s = Math.abs(n) + t.clientWidth / 2,
        c = (a.offsetLeft + a.clientWidth - t.clientWidth / 2) * e;
      ((o = i),
        Zr() && l.reverse(),
        n >= 0
          ? (o = l[0])
          : l.some((t) => (t.offsetLeft * e > s && s < c) || ((o = t), !1)));
    } else
      ((o = xi(r, "first")),
        l.some((t) => -a < t.offsetTop * e || ((o = t), !1)));
    return Array.from(r.children).indexOf(o);
  }
  const Fr = Br(100, !0, () => {
    const e = te(Dt);
    yt.set(!1);
    const t = Or();
    (e !== t && qr(t), yt.set(!0));
  });
  function jr(e) {
    if (1 === te(At).pages.length) return 0;
    const t = Hr();
    return (e = Math.max(0, Math.min(e, t)));
  }
  function Hr() {
    return te(At).pages.length - 1;
  }
  function zr(e) {
    if (mi() && e > 0) {
      const t = [e];
      return (e <= Hr() && t.push(e + 1), t);
    }
    return [e + 1];
  }
  function Yr(e) {
    const t = te(Dt);
    let r = void 0 !== e ? e : t;
    return ((r += mi() ? 2 : 1), (r = jr(r)), r);
  }
  function Nr(e) {
    const t = te(Dt);
    let r = void 0 !== e ? e : t;
    return ((r -= mi() ? 2 : 1), (r = jr(r)), r);
  }
  function Zr() {
    return "rtl" === te(At).readingDirection;
  }
  function qr(e) {
    let t = jr(e);
    (mi() && t % 2 != 0 && (t += 1), Dt.set(t));
  }
  function Ur() {
    qr(Yr());
  }
  function Rr() {
    qr(Nr());
  }
  function Gr(e) {
    const t = te(Lt),
      r = t.zoomMin,
      i = t.zoomMax;
    return Math.min(Math.max(r, e), i);
  }
  function Wr() {
    const e = te(Lt);
    return te(Tt) > e.zoomMin;
  }
  function Xr(e, t, r = !1) {
    const i = te(Tt),
      n = te(lr),
      a = te(sr);
    r && ri();
    const [o, l] = Pr(n - e, a - t);
    ei(o, l, i, i, r ? { duration: 100 } : void 0);
  }
  function Jr() {
    const e = te(Lt);
    Tt.update((t) => Gr(t + e.zoomMax / 5));
  }
  function Qr(e) {
    Tt.set(Gr(e));
  }
  function Kr() {
    const e = te(Lt);
    Tt.set(e.zoomMin);
  }
  function ei(e = 0, t = 0, r = 1, i = 1, n) {
    const a = te(Wt);
    (n
      ? Vr(a, { translateX: e, translateY: t, scaleX: r, scaleY: i }, n)
      : (Vr.CSS.setPropertyValue(a, "translateX", `${e}px`),
        Vr.CSS.setPropertyValue(a, "translateY", `${t}px`),
        Vr.CSS.setPropertyValue(a, "scaleX", r),
        Vr.CSS.setPropertyValue(a, "scaleY", i),
        Vr.CSS.flushTransformCache(a)),
      lr.set(e),
      sr.set(t),
      Kt.set(r),
      er.set(i));
  }
  function ti(e = !1) {
    const t = te(Dt),
      r = te(Gt),
      i = te(Wt),
      n = te(tr),
      a = Hr();
    if (r) {
      let o =
        "horizontal" === n
          ? -r.getBoundingClientRect().width * (t / (mi() ? 2 : 1))
          : 0;
      if (Zr() && "horizontal" === n) {
        o =
          -(((a - 1) / (mi() ? 2 : 1) + 1) * r.getBoundingClientRect().width) -
          o;
      }
      const l = "vertical" === n ? -xi(i, t).offsetTop : 0;
      (Kr(), ri(), ei(o, l, 1, 1, e ? { duration: 300 } : void 0));
    }
  }
  function ri() {
    const e = te(Wt);
    (Vr(e, "stop"),
      lr.set(parseFloat(Vr.CSS.getPropertyValue(e, "translateX"))),
      sr.set(parseFloat(Vr.CSS.getPropertyValue(e, "translateY"))),
      Kt.set(parseFloat(Vr.CSS.getPropertyValue(e, "scaleX"))),
      er.set(parseFloat(Vr.CSS.getPropertyValue(e, "scaleY"))));
  }
  function ii(e, t, r = !1) {
    const i = te(Tt),
      n = te(Gt),
      a = te(tr),
      o = te(lr),
      l = te(sr),
      s = n.getBoundingClientRect();
    if (("horizontal" === a && i > 1) || "vertical" === a) {
      const a = t.x - s.x,
        c = t.y - s.y,
        d = (n.clientWidth / (n.clientWidth * e)) * i,
        u = a - (a - o) * d,
        f = c - (c - l) * d,
        [h, p] = Pr(u, f);
      ei(h, p, i, i, r ? { duration: 200 } : void 0);
    } else ti(r);
    Fr();
  }
  let ni,
    ai,
    oi = !1;
  const li = () => {
      const e = te(Lt),
        t = te(nr);
      ((oi = !0),
        Ar(e.cgsInstance).trackEvent("issue_opened", {
          issue_id: e.issueId,
          is_extract: t.preview,
        }));
    },
    si = () => {
      "hidden" === document.visibilityState ? ci() : oi || li();
    },
    ci = () => {
      const e = te(Lt),
        t = te(nr);
      oi &&
        ((oi = !1),
        Ar(e.cgsInstance).trackEvent("issue_closed", {
          issue_id: e.issueId,
          is_extract: t.preview,
        }));
    };
  function di(e) {
    return e ? e.replace("-", " ").toLowerCase() : "-";
  }
  function ui() {
    return parseInt(
      window
        .getComputedStyle(document.documentElement)
        .getPropertyValue("font-size"),
    );
  }
  function fi(e, t = "") {
    const r = te(Lt),
      i = te(nr);
    if (t.match(/^http/g) || t.match(/^https/g)) return t;
    let { endpoint: n } = r;
    if ("object" == typeof n)
      if (n[e]) n = n[e];
      else {
        if (!n.fallback)
          return (
            console.error(
              `Endpoint "${e}" not found on config, please add the missing key or add a "fallback" key`,
            ),
            ""
          );
        n = n.fallback;
      }
    return ((n += `${i.ticket}/`), t && (n += t), n);
  }
  function hi() {
    const e = te(vt);
    return "auto" === e
      ? window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : e;
  }
  function pi(e) {
    (vt.set(e), Ei("orAmbient", e));
  }
  function gi(e, t) {
    return (
      e.match(/https:\/\/assets.cafeyn.co\//g) &&
        (e = e.replace(
          "https://assets.cafeyn.co/",
          `https://assets.cafeyn.co/${t}/smart/`,
        )),
      e
    );
  }
  function _i() {
    const e = te(Ut);
    if (!e) return "";
    if ("html5" === e.type) e.url += "/index.html";
    else {
      if ("video-dailymotion" === e.type) {
        let t;
        const r = e.uri.match(
          /^.+dailymotion.com(\/embed)?\/((video|hub)\/([^_]+))?[^#]*(#video=([^_&]+))?/,
        );
        return (
          r && (r[5] ? (t = r[6]) : r[3] && (t = r[4])),
          `https://www.dailymotion.com/embed/video/${t}?autoplay=1`
        );
      }
      if ("video-youtube" === e.type) {
        const t = e.uri.match(
          /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/,
        );
        return t && 11 === t[2].length
          ? `https://www.youtube.com/embed/${t[2]}?autoplay=1&rel=0`
          : e.uri;
      }
    }
    return fi("resources", e.url);
  }
  function mi() {
    const e = te(Jt),
      t = te(tr);
    return "double" === e && "horizontal" === t;
  }
  async function vi(e, t) {
    const r = te(Et),
      i = te(Lt);
    if (t || "function" != typeof i.bookmarkArticle.set) {
      if (t && "function" == typeof i.bookmarkArticle.unset) {
        if (await i.bookmarkArticle.unset(e)) {
          ((e) => {
            const t = te(Lt);
            Ar(t.cgsInstance).trackEvent("article_unsaved", { article_id: e });
          })(e);
          const t = r.filter((t) => t !== e);
          Et.set(t);
        }
      }
    } else {
      (await i.bookmarkArticle.set(e)) &&
        (((e) => {
          const t = te(Lt);
          Ar(t.cgsInstance).trackEvent("article_saved", { article_id: e });
        })(e),
        Et.set([...r, e]),
        ar.set({
          open: !0,
          text: Mr("cgs_pdf_reader_bookmark_article_confirmation"),
          type: "success",
          onCancel: () => vi(e, !t),
        }));
    }
  }
  async function yi(e, t) {
    const r = te(kt),
      i = te(Lt);
    if (t || "function" != typeof i.bookmarkPage.set) {
      if (t && "function" == typeof i.bookmarkPage.unset) {
        if (await i.bookmarkPage.unset(e)) {
          ((e) => {
            const t = te(Lt);
            Ar(t.cgsInstance).trackEvent("issue_page_bookmarked_removed", {
              issue_id: t.issueId,
              page_number: e,
            });
          })(e);
          const t = r.filter((t) => t !== e);
          kt.set(t);
        }
      }
    } else {
      (await i.bookmarkPage.set(e)) &&
        (((e) => {
          const t = te(Lt);
          Ar(t.cgsInstance).trackEvent("issue_page_bookmarked_added", {
            issue_id: t.issueId,
            page_number: e,
          });
        })(e),
        kt.set([...r, e]),
        ar.set({
          open: !0,
          text: Mr("cgs_pdf_reader_bookmark_page_confirmation"),
          type: "success",
          ctaText: Mr("cgs_pdf_reader_bookmark_page_view_library"),
          onCancel: () => yi(e, !t),
          onCtaClick: i.bookmarkPage.libraryCta,
        }));
    }
  }
  function Ci() {
    return Boolean(
      navigator.userAgent &&
      navigator.userAgent.match(/Safari/g) &&
      !navigator.userAgent.match(/Chrome/g),
    );
  }
  function wi(e) {
    return [...e.childNodes];
  }
  function xi(e, t) {
    return (
      "first" === t ? (t = 0) : "last" === t && (t = e.childNodes.length - 1),
      e.childNodes[t]
    );
  }
  function bi(e) {
    try {
      return window.localStorage.getItem(e);
    } catch (e) {
      return null;
    }
  }
  function $i(e) {
    try {
      window.localStorage.removeItem(e);
    } catch (e) {
      console.error("Content blocked");
    }
  }
  function Ei(e, t) {
    try {
      window.localStorage.setItem(e, t);
    } catch (e) {
      console.error("Content blocked");
    }
  }
  function ki(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v = Mr("cgs_pdf_reader_ad_block_title") + "",
      y = Mr("cgs_pdf_reader_ad_block_description") + "";
    return (
      (i = new wr({})),
      (p = new vr({})),
      {
        c() {
          ((t = ye("div")),
            (r = ye("div")),
            ct(i.$$.fragment),
            (n = xe()),
            (a = ye("div")),
            (o = ye("div")),
            (l = ye("p")),
            (s = we(v)),
            (c = xe()),
            (d = ye("p")),
            (u = we(y)),
            (f = xe()),
            (h = ye("div")),
            ct(p.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var g = Le(t);
          r = Te(g, "DIV", { class: !0 });
          var _ = Le(r);
          (dt(i.$$.fragment, _),
            _.forEach(me),
            (n = Ve(g)),
            (a = Te(g, "DIV", { class: !0 })));
          var m = Le(a);
          o = Te(m, "DIV", { class: !0 });
          var C = Le(o);
          l = Te(C, "P", { class: !0 });
          var w = Le(l);
          ((s = Be(w, v)),
            w.forEach(me),
            (c = Ve(C)),
            (d = Te(C, "P", { class: !0 })));
          var x = Le(d);
          ((u = Be(x, y)),
            x.forEach(me),
            C.forEach(me),
            (f = Ve(m)),
            (h = Te(m, "DIV", { class: !0 })));
          var b = Le(h);
          (dt(p.$$.fragment, b),
            b.forEach(me),
            m.forEach(me),
            g.forEach(me),
            this.h());
        },
        h() {
          (Me(r, "class", "or-adblock-icon svelte-2eo35t"),
            Me(l, "class", "svelte-2eo35t"),
            Me(d, "class", "svelte-2eo35t"),
            Me(o, "class", "or-adblock-text"),
            Me(h, "class", "or-adblock-close svelte-2eo35t"),
            Me(a, "class", "or-adblock-content svelte-2eo35t"),
            Me(t, "class", "or-adblock svelte-2eo35t"));
        },
        m(v, y) {
          (_e(v, t, y),
            ge(t, r),
            ut(i, r, null),
            ge(t, n),
            ge(t, a),
            ge(a, o),
            ge(o, l),
            ge(l, s),
            ge(o, c),
            ge(o, d),
            ge(d, u),
            ge(a, f),
            ge(a, h),
            ut(p, h, null),
            (g = !0),
            _ || ((m = $e(h, "click", e[0])), (_ = !0)));
        },
        p: U,
        i(e) {
          g || (lt(i.$$.fragment, e), lt(p.$$.fragment, e), (g = !0));
        },
        o(e) {
          (st(i.$$.fragment, e), st(p.$$.fragment, e), (g = !1));
        },
        d(e) {
          (e && me(t), ft(i), ft(p), (_ = !1), m());
        },
      }
    );
  }
  function Mi(e, t, r) {
    let i;
    return (
      re(e, Vt, (e) => r(1, (i = e))),
      [
        function () {
          (se(Vt, (i = !1), i), Ei("orTutorialSeen", "true"));
        },
      ]
    );
  }
  class Li extends gt {
    constructor(e) {
      (super(), pt(this, e, Mi, ki, J, {}));
    }
  }
  function Di(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w,
      x,
      b,
      $,
      E,
      k,
      M,
      L,
      D,
      S,
      T,
      A,
      B,
      V,
      I,
      P,
      O,
      F,
      j,
      H,
      z,
      Y,
      N,
      Z,
      q,
      R,
      G,
      W,
      X,
      J,
      Q,
      K,
      ee,
      te,
      re,
      ie,
      ne,
      ae,
      oe,
      le,
      se,
      ce,
      de,
      ue;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("mask")),
          (i = Ce("path")),
          (n = Ce("g")),
          (a = Ce("path")),
          (o = Ce("path")),
          (l = Ce("path")),
          (s = Ce("path")),
          (c = Ce("path")),
          (d = Ce("path")),
          (u = Ce("path")),
          (f = Ce("path")),
          (h = Ce("path")),
          (p = Ce("path")),
          (g = Ce("path")),
          (_ = Ce("path")),
          (m = Ce("path")),
          (v = Ce("path")),
          (y = Ce("path")),
          (C = Ce("path")),
          (w = Ce("path")),
          (x = Ce("path")),
          (b = Ce("path")),
          ($ = Ce("path")),
          (E = Ce("path")),
          (k = Ce("path")),
          (M = Ce("path")),
          (L = Ce("path")),
          (D = Ce("path")),
          (S = Ce("path")),
          (T = Ce("path")),
          (A = Ce("path")),
          (B = Ce("path")),
          (V = Ce("path")),
          (I = Ce("path")),
          (P = Ce("path")),
          (O = Ce("path")),
          (F = Ce("path")),
          (j = Ce("path")),
          (H = Ce("path")),
          (z = Ce("path")),
          (Y = Ce("path")),
          (N = Ce("path")),
          (Z = Ce("path")),
          (q = Ce("path")),
          (R = Ce("path")),
          (G = Ce("path")),
          (W = Ce("path")),
          (X = Ce("path")),
          (J = Ce("path")),
          (Q = Ce("path")),
          (K = Ce("path")),
          (ee = Ce("path")),
          (te = Ce("path")),
          (re = Ce("path")),
          (ie = Ce("path")),
          (ne = Ce("path")),
          (ae = Ce("path")),
          (oe = Ce("path")),
          (le = Ce("path")),
          (se = Ce("path")),
          (ce = Ce("path")),
          (de = Ce("path")),
          (ue = Ce("path")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var U = Le(t);
        r = Ae(U, "mask", {
          id: !0,
          style: !0,
          maskUnits: !0,
          x: !0,
          y: !0,
          width: !0,
          height: !0,
        });
        var fe = Le(r);
        ((i = Ae(fe, "path", { d: !0, fill: !0 })),
          Le(i).forEach(me),
          fe.forEach(me),
          (n = Ae(U, "g", { mask: !0 })));
        var he = Le(n);
        ((a = Ae(he, "path", { d: !0, fill: !0 })),
          Le(a).forEach(me),
          (o = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(o).forEach(me),
          (l = Ae(he, "path", { d: !0, fill: !0 })),
          Le(l).forEach(me),
          (s = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(s).forEach(me),
          (c = Ae(he, "path", { d: !0, fill: !0 })),
          Le(c).forEach(me),
          (d = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(d).forEach(me),
          (u = Ae(he, "path", { d: !0, fill: !0 })),
          Le(u).forEach(me),
          (f = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(f).forEach(me),
          (h = Ae(he, "path", { d: !0, fill: !0 })),
          Le(h).forEach(me),
          (p = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(p).forEach(me),
          (g = Ae(he, "path", { d: !0, fill: !0 })),
          Le(g).forEach(me),
          (_ = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(_).forEach(me),
          (m = Ae(he, "path", { d: !0, fill: !0 })),
          Le(m).forEach(me),
          (v = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(v).forEach(me),
          (y = Ae(he, "path", { d: !0, fill: !0 })),
          Le(y).forEach(me),
          (C = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(C).forEach(me),
          (w = Ae(he, "path", { d: !0, fill: !0 })),
          Le(w).forEach(me),
          (x = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(x).forEach(me),
          (b = Ae(he, "path", { d: !0, fill: !0 })),
          Le(b).forEach(me),
          ($ = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le($).forEach(me),
          (E = Ae(he, "path", { d: !0, fill: !0 })),
          Le(E).forEach(me),
          (k = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(k).forEach(me),
          (M = Ae(he, "path", { d: !0, fill: !0 })),
          Le(M).forEach(me),
          (L = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(L).forEach(me),
          (D = Ae(he, "path", { d: !0, fill: !0 })),
          Le(D).forEach(me),
          (S = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(S).forEach(me),
          (T = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(T).forEach(me),
          (A = Ae(he, "path", { d: !0, fill: !0 })),
          Le(A).forEach(me),
          (B = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(B).forEach(me),
          (V = Ae(he, "path", { d: !0, fill: !0 })),
          Le(V).forEach(me),
          (I = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(I).forEach(me),
          (P = Ae(he, "path", { d: !0, fill: !0 })),
          Le(P).forEach(me),
          (O = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(O).forEach(me),
          (F = Ae(he, "path", { d: !0, fill: !0 })),
          Le(F).forEach(me),
          (j = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(j).forEach(me),
          (H = Ae(he, "path", { d: !0, fill: !0 })),
          Le(H).forEach(me),
          (z = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(z).forEach(me),
          (Y = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(Y).forEach(me),
          (N = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(N).forEach(me),
          (Z = Ae(he, "path", { d: !0, fill: !0 })),
          Le(Z).forEach(me),
          (q = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(q).forEach(me),
          (R = Ae(he, "path", { d: !0, fill: !0 })),
          Le(R).forEach(me),
          (G = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(G).forEach(me),
          (W = Ae(he, "path", { d: !0, fill: !0 })),
          Le(W).forEach(me),
          (X = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(X).forEach(me),
          (J = Ae(he, "path", { d: !0, fill: !0 })),
          Le(J).forEach(me),
          (Q = Ae(he, "path", { d: !0, fill: !0 })),
          Le(Q).forEach(me),
          (K = Ae(he, "path", { d: !0, fill: !0 })),
          Le(K).forEach(me),
          (ee = Ae(he, "path", { d: !0, fill: !0 })),
          Le(ee).forEach(me),
          (te = Ae(he, "path", { d: !0, fill: !0 })),
          Le(te).forEach(me),
          (re = Ae(he, "path", { d: !0, fill: !0 })),
          Le(re).forEach(me),
          (ie = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(ie).forEach(me),
          (ne = Ae(he, "path", { d: !0, fill: !0 })),
          Le(ne).forEach(me),
          (ae = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(ae).forEach(me),
          (oe = Ae(he, "path", { d: !0, fill: !0 })),
          Le(oe).forEach(me),
          (le = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(le).forEach(me),
          (se = Ae(he, "path", { d: !0, fill: !0 })),
          Le(se).forEach(me),
          (ce = Ae(he, "path", { d: !0, fill: !0 })),
          Le(ce).forEach(me),
          (de = Ae(he, "path", { d: !0, fill: !0 })),
          Le(de).forEach(me),
          (ue = Ae(he, "path", { d: !0, fill: !0 })),
          Le(ue).forEach(me),
          he.forEach(me),
          U.forEach(me),
          this.h());
      },
      h() {
        (Me(
          i,
          "d",
          "M62 124C96.2417 124 124 96.2417 124 62C124 27.7583 96.2417 0 62 0C27.7583 0 0 27.7583 0 62C0 96.2417 27.7583 124 62 124Z",
        ),
          Me(i, "fill", "#F9F9F9"),
          Me(r, "id", "mask0_40266_61918"),
          Pe(r, "mask-type", "alpha"),
          Me(r, "maskUnits", "userSpaceOnUse"),
          Me(r, "x", "0"),
          Me(r, "y", "0"),
          Me(r, "width", "124"),
          Me(r, "height", "124"),
          Me(
            a,
            "d",
            "M62 124C96.2417 124 124 96.2417 124 62C124 27.7583 96.2417 0 62 0C27.7583 0 0 27.7583 0 62C0 96.2417 27.7583 124 62 124Z",
          ),
          Me(a, "fill", "#F9F9F9"),
          Me(o, "fill-rule", "evenodd"),
          Me(o, "clip-rule", "evenodd"),
          Me(
            o,
            "d",
            "M49.5331 61.3245C49.5331 61.3245 47.7879 64.2542 47.6045 68.4338L51.7694 74.3228C51.7694 74.3228 53.2553 74.8055 56.4612 74.0151L55.8836 65.2132L49.5331 61.3245Z",
          ),
          Me(o, "fill", "white"),
          Me(
            l,
            "d",
            "M52.0974 73.8437C52.5126 73.9217 53.752 74.065 55.8871 73.5929L55.3602 65.5351L49.7452 62.0974C49.2793 63.0564 48.3224 65.3475 48.158 68.2772L52.0974 73.8437ZM53.1618 75.0156C52.1501 75.0156 51.64 74.8576 51.6021 74.8449C51.4904 74.8091 51.3955 74.7374 51.326 74.6405L47.159 68.7536C47.0894 68.6545 47.0557 68.5344 47.0599 68.4142C47.2475 64.1461 48.9906 61.1721 49.0644 61.0477C49.1402 60.9234 49.2604 60.8327 49.4016 60.7969C49.5449 60.7632 49.6946 60.7864 49.8189 60.8622L56.1695 64.7531C56.3213 64.8437 56.4182 65.0039 56.4288 65.181L57.0063 73.9828C57.0231 74.2463 56.8482 74.4845 56.5932 74.5477C55.1135 74.9124 53.9754 75.0156 53.1618 75.0156Z",
          ),
          Me(l, "fill", "#211A47"),
          Me(s, "fill-rule", "evenodd"),
          Me(s, "clip-rule", "evenodd"),
          Me(
            s,
            "d",
            "M75.1485 75.8596C75.1485 75.8596 73.7132 78.5154 74.6532 84.2695L87.4914 90.6875L97.8783 79.1013C97.8783 79.1013 89.8162 71.2606 81.2062 71.8486L75.1485 75.8596Z",
          ),
          Me(s, "fill", "white"),
          Me(
            c,
            "d",
            "M75.1487 83.904L87.363 90.0122L97.1134 79.1363C95.4377 77.6462 88.5476 71.9764 81.3855 72.3811L75.5766 76.2256C75.3448 76.7673 74.4384 79.2586 75.1487 83.904ZM87.4895 91.2305C87.4073 91.2305 87.3251 91.2115 87.2471 91.1715L74.4089 84.7534C74.253 84.6754 74.1434 84.5279 74.116 84.3551C73.1569 78.4851 74.6071 75.7113 74.6703 75.5975C74.7125 75.5174 74.7736 75.452 74.8473 75.4014L80.905 71.3904C80.9829 71.3377 81.0757 71.3082 81.1684 71.3019C85.7633 70.99 90.1663 73.0239 93.056 74.786C96.1649 76.6829 98.1757 78.6263 98.26 78.7085C98.4686 78.9108 98.4813 79.2438 98.2853 79.463L87.8963 91.0492C87.7909 91.1672 87.6412 91.2305 87.4895 91.2305Z",
          ),
          Me(c, "fill", "#211A47"),
          Me(d, "fill-rule", "evenodd"),
          Me(d, "clip-rule", "evenodd"),
          Me(
            d,
            "d",
            "M54.9639 67.7267C54.9639 67.7267 55.4992 76.3093 55.103 80.2276L57.0231 82.5903C57.0231 82.5903 61.6538 84.3609 67.7514 83.5557L72.3147 82.3163L72.7784 81.0032C72.7784 81.0032 72.1187 74.1236 72.1861 71.9653L54.9639 67.7267Z",
          ),
          Me(d, "fill", "white"),
          Me(
            u,
            "d",
            "M57.3478 82.1328C58.136 82.4005 62.341 83.7157 67.6419 83.0223L71.8932 81.8693L72.222 80.9398C72.1377 80.044 71.6445 74.7431 71.634 72.3951L55.5499 68.4368C55.6679 70.5677 55.963 76.716 55.6637 80.0609L57.3478 82.1328ZM64.5035 84.3164C60.0604 84.3164 56.9852 83.1635 56.8272 83.1045C56.7386 83.0686 56.6585 83.0138 56.5995 82.938L54.6773 80.5752C54.5866 80.4635 54.5445 80.3202 54.5592 80.1768C54.9471 76.3471 54.4243 67.8508 54.418 67.7644C54.4075 67.5916 54.4791 67.423 54.6119 67.3134C54.7468 67.2016 54.9239 67.1595 55.0925 67.2017L72.3147 71.4403C72.5635 71.5014 72.7384 71.7291 72.73 71.9862C72.6625 74.0855 73.3117 80.8871 73.318 80.9546C73.3264 81.0347 73.318 81.1148 73.2906 81.1885L72.8269 82.5017C72.7658 82.6703 72.6288 82.7988 72.456 82.8473L67.8906 84.0846C67.8674 84.0909 67.8442 84.0951 67.8211 84.0993C66.6534 84.2532 65.5405 84.3164 64.5035 84.3164Z",
          ),
          Me(u, "fill", "#211A47"),
          Me(f, "fill-rule", "evenodd"),
          Me(f, "clip-rule", "evenodd"),
          Me(
            f,
            "d",
            "M79.4059 64.106C79.4059 64.106 80.6115 66.7259 80.6474 70.4903L80.4914 71.0868L74.731 74.8491C74.731 74.8491 73.5169 75.0957 71.6221 73.5297L73.245 68.937L79.4059 64.106Z",
          ),
          Me(f, "fill", "white"),
          Me(
            h,
            "d",
            "M72.2643 73.3467C73.4446 74.234 74.2624 74.3205 74.5343 74.3205C74.5385 74.3205 74.5427 74.3205 74.547 74.3205L80.0144 70.7479L80.0987 70.4254C80.0629 67.9298 79.5001 65.9591 79.1608 64.9916L73.7039 69.2703L72.2643 73.3467ZM74.5217 75.4102C73.9842 75.4102 72.8186 75.2289 71.2716 73.9516C71.0966 73.8062 71.0292 73.5659 71.105 73.3509L72.728 68.7582C72.7617 68.6612 72.825 68.5748 72.9051 68.5115L79.0659 63.6806C79.1966 63.5774 79.3695 63.5394 79.5296 63.5795C79.6919 63.6174 79.8268 63.7291 79.8985 63.8809C79.9491 63.9926 81.1526 66.6504 81.1905 70.4865C81.1905 70.535 81.1842 70.5835 81.1716 70.6319L81.0156 71.2284C80.9798 71.3591 80.8997 71.4708 80.7858 71.5446L75.0275 75.3069C74.9685 75.3448 74.9053 75.3722 74.8378 75.3849C74.802 75.3933 74.6924 75.4102 74.5217 75.4102Z",
          ),
          Me(h, "fill", "#211A47"),
          Me(p, "fill-rule", "evenodd"),
          Me(p, "clip-rule", "evenodd"),
          Me(
            p,
            "d",
            "M46.0845 69.406C46.0845 69.406 34.2201 66.8493 27.1592 76.5006L29.2711 80.1891L31.421 80.0479L30.1669 81.4643L35.3941 90.3589C35.3941 90.3589 48.7254 91.339 50.6582 75.7018L50.5929 74.707L46.7505 69.3639L46.0845 69.406Z",
          ),
          Me(p, "fill", "white"),
          Me(
            g,
            "d",
            "M35.7116 89.8262C36.5716 89.8325 39.28 89.7482 42.1086 88.3845C46.636 86.1988 49.3276 81.9285 50.1116 75.6854L50.0589 74.8992L46.4842 69.9271L46.1196 69.9503C46.069 69.9524 46.0184 69.9503 45.9699 69.9397C45.8561 69.9166 34.5966 67.6276 27.8098 76.5412L29.576 79.6227L31.3845 79.5046C31.6016 79.4899 31.8123 79.61 31.9114 79.8102C32.0084 80.0084 31.9746 80.2444 31.8292 80.4109L30.8365 81.5302L35.7116 89.8262ZM35.876 90.918C35.5683 90.918 35.3849 90.9053 35.3533 90.9032C35.1742 90.8906 35.014 90.7894 34.9233 90.6355L29.6962 81.7409C29.576 81.5365 29.6013 81.2793 29.7573 81.1023L30.1325 80.6807L29.3062 80.7334C29.0976 80.7482 28.9016 80.6428 28.7983 80.4615L26.6842 76.773C26.5788 76.5854 26.5915 76.3536 26.718 76.1786C33.5997 66.7739 45.0489 68.6583 46.1196 68.8585L46.714 68.8206C46.9016 68.8037 47.0828 68.8922 47.1924 69.0461L51.0348 74.3892C51.0938 74.4714 51.1297 74.5683 51.136 74.6716L51.2013 75.6665C51.2034 75.7002 51.2034 75.7339 51.1992 75.7697C50.6322 80.3625 48.6678 86.4538 42.5365 89.3878C39.672 90.7578 36.9805 90.918 35.876 90.918Z",
          ),
          Me(g, "fill", "#211A47"),
          Me(_, "fill-rule", "evenodd"),
          Me(_, "clip-rule", "evenodd"),
          Me(
            _,
            "d",
            "M80.4757 50.0701C81.4853 50.5064 82.4211 51.0144 83.2473 51.6298C84.1431 52.298 84.6447 53.375 84.5604 54.4921C84.356 57.3418 83.9576 60.0628 83.2304 62.5731C82.9965 63.3909 82.4401 64.0844 81.7087 64.5059C80.737 65.0645 79.9002 65.2816 79.1878 65.1973L78.5576 55.5839L80.4757 50.0701Z",
          ),
          Me(_, "fill", "white"),
          Me(
            m,
            "d",
            "M79.1107 55.6555L79.7009 64.6576C80.211 64.6112 80.7927 64.4004 81.4377 64.0316C82.0531 63.6754 82.5168 63.0894 82.7086 62.4213C83.3662 60.1428 83.7941 57.5356 84.0175 54.4498C84.0871 53.5203 83.6782 52.6288 82.9215 52.0639C82.3061 51.6065 81.6063 51.1934 80.7948 50.8119L79.1107 55.6555ZM79.4859 65.7578C79.3637 65.7578 79.2435 65.7515 79.1255 65.7367C78.8641 65.7072 78.6618 65.4943 78.6449 65.2309L78.0147 55.6154C78.0105 55.5438 78.0189 55.47 78.0442 55.4004L79.9602 49.8887C80.0107 49.7454 80.1182 49.6295 80.2573 49.5684C80.3943 49.5093 80.5524 49.5072 80.6915 49.5684C81.8149 50.051 82.7571 50.5801 83.5749 51.1892C84.6309 51.9796 85.2042 53.2295 85.1051 54.5299C84.8775 57.6915 84.437 60.3726 83.7562 62.7227C83.4885 63.6606 82.8414 64.4826 81.9815 64.9759C81.0793 65.4965 80.2405 65.7578 79.4859 65.7578Z",
          ),
          Me(m, "fill", "#211A47"),
          Me(v, "fill-rule", "evenodd"),
          Me(v, "clip-rule", "evenodd"),
          Me(
            v,
            "d",
            "M46.8359 51.5117C46.8359 51.5117 47.3102 33.9817 62.7387 32.2323L62.8757 34.3C62.8757 34.3 52.7207 37.2972 50.2505 51.2862L46.8359 51.5117Z",
          ),
          Me(v, "fill", "white"),
          Me(
            y,
            "d",
            "M62.232 32.847C56.3451 33.6837 52.0664 37.0013 49.5118 42.7174C47.9584 46.1931 47.5327 49.5865 47.4189 50.925L49.788 50.7711C51.1474 43.6428 54.5156 39.4294 57.1292 37.1362C59.3865 35.157 61.4458 34.2444 62.3036 33.9219L62.232 32.847ZM46.835 52.0547C46.6938 52.0547 46.5589 52.002 46.4577 51.9029C46.346 51.7955 46.287 51.6479 46.2912 51.4961C46.2954 51.3128 46.4346 46.9519 48.5022 42.3064C51.2634 36.0992 56.1659 32.4275 62.6767 31.6898C62.8264 31.6751 62.9739 31.7193 63.0877 31.8142C63.2036 31.909 63.2732 32.0481 63.2837 32.1957L63.4186 34.2634C63.4355 34.5184 63.2732 34.7502 63.0287 34.824C62.9317 34.8514 53.1645 37.916 50.7849 51.3802C50.7406 51.6289 50.5341 51.8144 50.2833 51.8292L46.8709 52.0547C46.8582 52.0547 46.8477 52.0547 46.835 52.0547Z",
          ),
          Me(y, "fill", "#211A47"),
          Me(C, "fill-rule", "evenodd"),
          Me(C, "clip-rule", "evenodd"),
          Me(
            C,
            "d",
            "M51.6395 75.3175C52.0842 74.9191 52.158 74.251 51.8123 73.7683C50.8638 72.4531 49.0364 69.9385 48.0732 68.6044C47.913 68.3725 47.6559 68.2207 47.3776 68.1828C47.1015 68.1428 46.8043 68.2207 46.5809 68.3978C46.1088 68.7709 46.0224 69.4538 46.3807 69.9406C47.3713 71.2854 49.2535 73.8463 50.2442 75.1699C50.4022 75.387 50.6467 75.5261 50.9102 75.5535C51.1737 75.5809 51.4435 75.4966 51.6395 75.3175Z",
          ),
          Me(C, "fill", "white"),
          Me(
            w,
            "d",
            "M47.2374 68.7161C47.1235 68.7161 47.0055 68.754 46.917 68.8236C46.6767 69.0133 46.6345 69.3632 46.82 69.6161L47.5936 70.6657C48.6032 72.0357 49.9121 73.8126 50.6814 74.8411C50.7509 74.936 50.8563 74.9971 50.9659 75.0098C51.0797 75.0203 51.1936 74.9845 51.2736 74.9107C51.2758 74.9107 51.2779 74.9086 51.2779 74.9086C51.516 74.6957 51.5561 74.3416 51.3706 74.0824C50.8458 73.3552 50.0469 72.2549 49.2776 71.1927C48.6601 70.3411 48.0615 69.5149 47.6315 68.9226C47.5556 68.8109 47.4334 68.7393 47.3027 68.7203C47.2795 68.7161 47.2584 68.7161 47.2374 68.7161ZM51.0123 76.1016C50.9596 76.1016 50.9048 76.0994 50.8521 76.0931C50.4348 76.0489 50.0533 75.8297 49.8046 75.4903C49.0373 74.4639 47.7263 72.6849 46.7167 71.3107L45.9432 70.2632C45.4057 69.5339 45.5385 68.5243 46.2425 67.9678C46.5861 67.698 47.0287 67.58 47.4544 67.6411C47.8907 67.7023 48.2807 67.9404 48.5231 68.2945C48.9446 68.8763 49.5432 69.7025 50.1608 70.554C50.9301 71.6163 51.7289 72.7166 52.2559 73.4458C52.7659 74.1603 52.6584 75.1362 52.005 75.7201C51.7331 75.9667 51.3769 76.1016 51.0123 76.1016Z",
          ),
          Me(w, "fill", "#211A47"),
          Me(x, "fill-rule", "evenodd"),
          Me(x, "clip-rule", "evenodd"),
          Me(
            x,
            "d",
            "M74.3309 75.8388C74.0506 75.3119 74.2108 74.6585 74.7019 74.3234C76.0466 73.4171 78.6265 71.6845 79.9902 70.7655C80.2199 70.6032 80.515 70.5484 80.789 70.6075C81.063 70.6665 81.3138 70.8414 81.4635 71.0838C81.7796 71.5981 81.6237 72.2683 81.1199 72.6014C79.7267 73.5224 77.0773 75.2782 75.6925 76.1803C75.4691 76.3299 75.193 76.3763 74.9358 76.311C74.6787 76.2477 74.4553 76.0749 74.3309 75.8388Z",
          ),
          Me(x, "fill", "white"),
          Me(
            b,
            "d",
            "M80.5719 71.1305C80.475 71.1305 80.3801 71.1579 80.3064 71.2106C79.6909 71.6258 78.8436 72.1949 77.9731 72.7787C76.8834 73.5122 75.7537 74.271 75.0075 74.7769C74.7462 74.9539 74.6619 75.3017 74.8115 75.582C74.8136 75.582 74.8136 75.5841 74.8136 75.5862C74.8642 75.6811 74.9591 75.757 75.0665 75.7823C75.1762 75.8097 75.2963 75.7907 75.389 75.7275C76.4682 75.0256 78.2998 73.8136 79.7183 72.8757L80.8185 72.1485C81.082 71.9736 81.16 71.6321 80.9998 71.3687C80.9303 71.257 80.8059 71.1684 80.6752 71.141C80.6415 71.1347 80.6057 71.1305 80.5719 71.1305ZM75.1677 76.8867C75.0455 76.8867 74.9232 76.8699 74.801 76.8403C74.3942 76.7392 74.0464 76.4652 73.8483 76.0921C73.4373 75.3207 73.6712 74.368 74.3942 73.8748C75.1445 73.3668 76.2743 72.608 77.3661 71.8745C78.2366 71.2886 79.0818 70.7216 79.6867 70.3148C80.026 70.0724 80.4729 69.9839 80.9028 70.0745C81.3244 70.1652 81.6975 70.4286 81.9272 70.7954C82.3993 71.5668 82.1759 72.5574 81.4192 73.057L80.319 73.7862C78.8984 74.7242 77.0647 75.9382 75.9897 76.638C75.7473 76.8003 75.4586 76.8867 75.1677 76.8867Z",
          ),
          Me(b, "fill", "#211A47"),
          Me($, "fill-rule", "evenodd"),
          Me($, "clip-rule", "evenodd"),
          Me(
            $,
            "d",
            "M80.8216 51.4214C80.8216 51.4214 80.986 61.9242 78.6506 67.0249C76.5345 71.6703 71.0965 74.3345 66.4258 73.9425C61.7677 73.5504 56.5448 70.3298 54.0914 66.8289L53.0586 51.0652L58.8085 39.5528L78.2923 46.7717L80.8216 51.4214Z",
          ),
          Me($, "fill", "white"),
          Me(
            E,
            "d",
            "M54.6257 66.6402C57.1528 70.1454 62.2156 73.0414 66.4732 73.3997C71.2409 73.8002 76.2594 70.9632 78.1563 66.8004C80.2725 62.1739 80.2873 52.7903 80.2788 51.5636L77.9119 47.2133L59.0793 40.2346L53.614 51.1779L54.6257 66.6402ZM67.3627 74.5273C67.036 74.5273 66.7072 74.5147 66.3805 74.4873C61.7835 74.0995 56.3098 70.9421 53.6456 67.144C53.5887 67.0618 53.5549 66.9648 53.5486 66.8658L52.5158 51.102C52.5095 51.0051 52.5285 50.9081 52.5727 50.8217L58.3205 39.3114C58.4449 39.0627 58.7379 38.9468 58.9992 39.0437L78.483 46.2627C78.6074 46.3091 78.7086 46.3976 78.7718 46.5135L81.3011 51.1632C81.3432 51.2412 81.3664 51.3276 81.3685 51.414C81.3749 51.8482 81.5076 62.0981 79.147 67.2536C77.2015 71.528 72.2568 74.5273 67.3627 74.5273Z",
          ),
          Me(E, "fill", "#211A47"),
          Me(k, "fill-rule", "evenodd"),
          Me(k, "clip-rule", "evenodd"),
          Me(
            k,
            "d",
            "M65.1747 55.2288C65.1747 55.2288 61.874 52.5794 58.959 55.4375L65.1747 55.2288Z",
          ),
          Me(k, "fill", "white"),
          Me(
            M,
            "d",
            "M58.9617 55.9805C58.8183 55.9805 58.6792 55.9257 58.5717 55.8182C58.361 55.6032 58.3652 55.2575 58.5781 55.0467C61.1558 52.5196 64.2436 53.7821 65.5167 54.8022C65.7507 54.9919 65.7886 55.3334 65.601 55.5695C65.4113 55.8034 65.0699 55.8414 64.8338 55.6538C64.7116 55.5547 61.8661 53.35 59.3411 55.8245C59.2357 55.9299 59.0987 55.9805 58.9617 55.9805Z",
          ),
          Me(M, "fill", "#211A47"),
          Me(L, "fill-rule", "evenodd"),
          Me(L, "clip-rule", "evenodd"),
          Me(
            L,
            "d",
            "M77.7233 55.3656C77.7233 55.3656 74.4248 52.7182 71.5098 55.5742L77.7233 55.3656Z",
          ),
          Me(L, "fill", "white"),
          Me(
            D,
            "d",
            "M71.5111 56.1211C71.3699 56.1211 71.2287 56.0663 71.1233 55.9567C70.9125 55.7417 70.9147 55.396 71.1296 55.1874C73.7074 52.6602 76.7952 53.9206 78.0662 54.9429C78.3022 55.1305 78.3402 55.474 78.1505 55.708C77.9629 55.944 77.6193 55.9799 77.3854 55.7923C77.261 55.6953 74.4177 53.4906 71.8926 55.9651C71.7872 56.0684 71.6502 56.1211 71.5111 56.1211Z",
          ),
          Me(D, "fill", "#211A47"),
          Me(S, "fill-rule", "evenodd"),
          Me(S, "clip-rule", "evenodd"),
          Me(
            S,
            "d",
            "M75.2521 57.6671C75.8802 57.7493 76.3186 58.3268 76.2343 58.9528C76.15 59.5788 75.5746 60.0193 74.9486 59.935C74.3226 59.8507 73.8821 59.2753 73.9664 58.6493C74.0507 58.0212 74.6261 57.5828 75.2521 57.6671Z",
          ),
          Me(S, "fill", "#211A47"),
          Me(T, "fill-rule", "evenodd"),
          Me(T, "clip-rule", "evenodd"),
          Me(
            T,
            "d",
            "M63.0409 57.3582C62.4929 57.3941 62.0777 57.8683 62.1135 58.4163C62.1493 58.9622 62.6236 59.3774 63.1695 59.3416C63.7175 59.3058 64.1327 58.8336 64.0969 58.2856C64.061 57.7376 63.5889 57.3224 63.0409 57.3582Z",
          ),
          Me(T, "fill", "#211A47"),
          Me(
            A,
            "d",
            "M70.1361 64.2695C69.8852 64.2695 69.6618 64.0988 69.6049 63.8459L68.9094 60.7602C68.8419 60.4672 69.0274 60.1742 69.3204 60.1089C69.6155 60.0435 69.9063 60.2269 69.9717 60.5199L70.6672 63.6056C70.7347 63.8986 70.5492 64.1894 70.2562 64.2569C70.2162 64.2653 70.1761 64.2695 70.1361 64.2695Z",
          ),
          Me(A, "fill", "#211A47"),
          Me(B, "fill-rule", "evenodd"),
          Me(B, "clip-rule", "evenodd"),
          Me(
            B,
            "d",
            "M70.3558 67.1135C69.8142 68.806 67.9889 69.7461 66.2837 69.2002C64.5828 68.6543 63.6448 66.829 64.1886 65.1344L70.3558 67.1135Z",
          ),
          Me(B, "fill", "white"),
          Me(
            V,
            "d",
            "M64.5924 65.8404C64.4617 67.0819 65.2142 68.2896 66.4493 68.6859C67.6865 69.0842 69.0018 68.5383 69.6172 67.4528L64.5924 65.8404ZM67.2713 69.9062C66.8898 69.9062 66.4999 69.8472 66.1184 69.725C64.1308 69.0863 63.0327 66.9554 63.6671 64.972C63.7598 64.6854 64.0654 64.5294 64.3542 64.6201L70.5214 66.5971C70.6584 66.6414 70.7744 66.7383 70.8397 66.8669C70.905 66.9955 70.9177 67.1451 70.8734 67.2842C70.3612 68.884 68.8711 69.9062 67.2713 69.9062Z",
          ),
          Me(V, "fill", "#211A47"),
          Me(I, "fill-rule", "evenodd"),
          Me(I, "clip-rule", "evenodd"),
          Me(
            I,
            "d",
            "M83.0293 51.348C76.2972 52.4356 69.582 52.5979 62.8562 51.5925L60.3607 43.482L59.7283 51.797C58.0527 52.1658 56.3707 52.2565 54.6866 52.1279C54.8616 58.7883 54.5349 64.789 53.7909 70.208C53.7845 70.2965 53.7087 70.3661 53.618 70.3703C53.5274 70.3787 53.4452 70.3218 53.4136 70.2354C52.9225 68.5408 51.8475 64.8986 51.8475 64.8986C51.8475 64.8986 43.8403 44.3314 57.785 34.3007C59.6208 32.9707 61.8213 32.2141 64.0934 32.1319C70.3724 31.9169 83.708 33.5483 83.0293 51.348Z",
          ),
          Me(I, "fill", "white"),
          Me(
            P,
            "d",
            "M65.0423 32.6645C64.7135 32.6645 64.4015 32.6708 64.1128 32.6813C61.9376 32.7593 59.8594 33.4739 58.1036 34.7448C52.4844 38.7874 49.8013 45.0347 50.1301 53.3139C50.3767 59.5507 52.3348 64.6556 52.3559 64.7041C52.3601 64.7188 52.3664 64.7336 52.3706 64.7483C52.3706 64.7483 52.9587 66.7422 53.4645 68.4664C54.0652 63.3973 54.2929 57.9151 54.1432 52.1462C54.139 51.9902 54.2001 51.8427 54.3118 51.7352C54.4235 51.6298 54.5753 51.5729 54.7292 51.5877C56.2762 51.7057 57.7833 51.6256 59.2165 51.3495L59.8193 43.4434C59.8383 43.1821 60.0406 42.9734 60.302 42.9439C60.5634 42.9144 60.8057 43.0746 60.8837 43.3254L63.276 51.105C69.4917 52.0008 75.7896 51.927 82.4985 50.8837C82.6481 44.9083 81.1706 40.3219 78.0996 37.2404C74.2341 33.36 68.5854 32.6645 65.0423 32.6645ZM53.6015 70.9219C53.2938 70.9219 53.0093 70.7237 52.9018 70.4244C52.8975 70.4118 52.8933 70.4012 52.8891 70.3886C52.4212 68.772 51.42 65.3785 51.3315 65.0792C51.1692 64.6556 49.2954 59.6539 49.0425 53.3877C48.6947 44.8261 51.6076 38.075 57.4671 33.8617C59.3957 32.4642 61.6826 31.6781 64.0727 31.5917C67.6622 31.4694 74.3542 31.9373 78.8732 36.4711C82.2392 39.8519 83.8221 44.864 83.5734 51.3706C83.565 51.6319 83.3732 51.8469 83.116 51.8891C76.0067 53.0378 69.3526 53.1179 62.7765 52.1336C62.5678 52.1041 62.3971 51.9565 62.336 51.7563L60.6877 46.3963L60.2725 51.8406C60.2535 52.0809 60.0807 52.2811 59.8467 52.3317C58.3776 52.6563 56.8327 52.7828 55.2456 52.7111C55.3826 58.9563 55.0748 64.8622 54.3329 70.2748C54.295 70.6205 54.0083 70.8945 53.6563 70.9198C53.6374 70.9198 53.6184 70.9219 53.6015 70.9219Z",
          ),
          Me(P, "fill", "#211A47"),
          Me(O, "fill-rule", "evenodd"),
          Me(O, "clip-rule", "evenodd"),
          Me(
            O,
            "d",
            "M51.8638 51.7339C51.7415 50.973 51.0713 50.4292 50.2935 50.484C49.071 50.5662 47.8212 50.9246 46.527 51.677C45.9558 52.0058 45.5743 52.5812 45.4858 53.2325C45.1064 56.2487 45.0052 59.1068 45.1528 61.8089C45.1886 62.3864 45.4563 62.9238 45.8989 63.2927C47.3364 64.4857 48.7802 65.1159 50.2345 65.2613C51.0207 65.3435 51.7226 64.7997 51.8448 64.0241C52.4645 59.9983 52.4982 55.903 51.8638 51.7339Z",
          ),
          Me(O, "fill", "white"),
          Me(
            F,
            "d",
            "M50.3993 51.0265C50.3782 51.0265 50.355 51.0286 50.3318 51.0286C49.1093 51.1108 47.9543 51.4797 46.7993 52.1499C46.3735 52.3944 46.0911 52.8159 46.0257 53.3049C45.659 56.2157 45.5473 59.0696 45.6948 61.7801C45.7222 62.2038 45.9246 62.6042 46.2471 62.874C47.577 63.9785 48.8986 64.5813 50.2876 64.7204C50.7829 64.7689 51.2276 64.4274 51.3056 63.9384C51.9253 59.8958 51.9316 55.8174 51.3225 51.819C51.2487 51.3574 50.8588 51.0265 50.3993 51.0265ZM50.3887 65.8164C50.3192 65.8164 50.2475 65.8122 50.178 65.8059C48.5887 65.6478 47.0311 64.9438 45.5494 63.7129C44.9972 63.2513 44.6536 62.5705 44.6051 61.8455C44.4534 59.0633 44.5672 56.144 44.9445 53.1637C45.0541 52.3438 45.5431 51.6124 46.2534 51.2056C47.556 50.449 48.8648 50.0358 50.2559 49.941C51.3119 49.863 52.233 50.5986 52.4016 51.6483C52.4016 51.6483 52.4016 51.6504 52.4016 51.6525C53.0276 55.7625 53.0213 59.9527 52.3826 64.107C52.2267 65.1019 51.3709 65.8164 50.3887 65.8164Z",
          ),
          Me(F, "fill", "#211A47"),
          Me(j, "fill-rule", "evenodd"),
          Me(j, "clip-rule", "evenodd"),
          Me(
            j,
            "d",
            "M53.9352 77.693C54.0384 77.204 54.4979 76.8647 54.9869 76.9237C57.9609 77.2799 67.9052 78.3738 73.0396 77.5307C73.3495 77.4717 73.6614 77.5898 73.8532 77.8406C74.2094 78.3148 74.652 79.3497 74.6963 81.5544L88.9783 85.2261L92.4096 159.675C92.4096 159.675 79.7738 164.854 57.042 164.158L50.9316 81.0085L53.6253 80.4162C53.6548 79.5879 53.7286 78.7132 53.9352 77.693Z",
          ),
          Me(j, "fill", "#4A4A4A"),
          Me(
            H,
            "d",
            "M63.9518 84.707C61.2139 84.707 58.6277 84.2665 56.0942 83.3855C55.8096 83.2864 55.66 82.9766 55.7591 82.692C55.8581 82.4075 56.1701 82.2557 56.4525 82.3548C61.4267 84.0852 66.4221 84.0578 72.6504 82.2684C72.9413 82.1841 73.2427 82.3506 73.3249 82.6415C73.4092 82.9302 73.2406 83.2337 72.9518 83.3159C69.727 84.2433 66.7593 84.707 63.9518 84.707Z",
          ),
          Me(H, "fill", "#71777C"),
          Me(z, "fill-rule", "evenodd"),
          Me(z, "clip-rule", "evenodd"),
          Me(
            z,
            "d",
            "M101.765 138.292L104.739 161.555C104.933 163.096 103.987 164.531 102.505 164.974C99.2655 165.922 92.976 167.358 83.7863 167.594C82.9875 139.196 81.2992 110.755 78.5781 82.5638C78.5781 82.5638 86.9395 84.5767 90.7566 85.5083C91.1254 85.5968 91.4669 85.7148 91.8062 85.8771C93.7601 87.5949 94.8709 89.2074 95.8615 92.0338C96.5866 94.0762 96.1439 97.1113 96.3505 99.1073C97.046 105.662 101.765 138.292 101.765 138.292Z",
          ),
          Me(z, "fill", "#1E2123"),
          Me(Y, "fill-rule", "evenodd"),
          Me(Y, "clip-rule", "evenodd"),
          Me(
            Y,
            "d",
            "M41.0509 83.3364C38.3573 85.5116 37.1137 86.0596 36.8334 88.7237C35.4865 100.976 35.9439 112.651 34.6582 115.701V169.328C34.6582 170.556 35.6046 171.564 36.8334 171.652C41.9531 172.006 54.8271 172.613 61.146 170.232C60.2439 141.847 58.6294 112.815 53.4212 80.4214C53.4212 80.4214 43.5507 82.0338 41.2575 83.2184L41.0509 83.3364Z",
          ),
          Me(Y, "fill", "#1E2123"),
          Me(N, "fill-rule", "evenodd"),
          Me(N, "clip-rule", "evenodd"),
          Me(
            N,
            "d",
            "M42.44 31.4888C42.44 38.0881 37.0906 43.4375 30.4934 43.4375C23.8941 43.4375 18.5449 38.0881 18.5449 31.4888C18.5449 24.8895 23.8941 19.5401 30.4934 19.5401C37.0906 19.5401 42.44 24.8895 42.44 31.4888Z",
          ),
          Me(N, "fill", "white"),
          Me(
            Z,
            "d",
            "M30.4938 20.089C24.2056 20.089 19.0903 25.2045 19.0903 31.4918C19.0903 37.7792 24.2056 42.8947 30.4938 42.8947C36.7811 42.8947 41.8966 37.7792 41.8966 31.4918C41.8966 25.2045 36.7811 20.089 30.4938 20.089ZM30.4938 43.9844C23.6044 43.9844 18 38.3799 18 31.4918C18 24.6038 23.6044 18.9994 30.4938 18.9994C37.3818 18.9994 42.9863 24.6038 42.9863 31.4918C42.9863 38.3799 37.3818 43.9844 30.4938 43.9844Z",
          ),
          Me(Z, "fill", "#211A47"),
          Me(q, "fill-rule", "evenodd"),
          Me(q, "clip-rule", "evenodd"),
          Me(
            q,
            "d",
            "M35.3152 30.535C35.6693 30.7183 35.9075 31.0872 35.9075 31.4961C35.9075 31.9029 35.6693 32.2717 35.3152 32.4572C33.2475 33.4963 30.0225 35.1024 28.1135 36.0635C27.7845 36.2216 27.3895 36.209 27.0603 36.0108C26.7446 35.8148 26.5605 35.4713 26.5605 35.0898C26.5605 33.1022 26.5605 29.89 26.5605 27.9024C26.5605 27.5209 26.7446 27.1773 27.0603 26.9792C27.3895 26.7832 27.7845 26.7684 28.1135 26.9265C30.0225 27.8876 33.2475 29.4938 35.3152 30.535Z",
          ),
          Me(q, "fill", "white"),
          Me(
            R,
            "d",
            "M27.6385 27.3569C27.5369 27.3569 27.4326 27.3864 27.3392 27.4412C27.1929 27.5339 27.104 27.7004 27.104 27.8964V35.0838C27.104 35.2777 27.193 35.4463 27.3481 35.5432C27.5049 35.6381 27.706 35.6487 27.8758 35.5665C28.8315 35.0859 30.1328 34.4346 31.4501 33.7749C32.7401 33.1299 34.0469 32.4786 35.0691 31.9643C35.244 31.8737 35.36 31.6861 35.36 31.4901C35.36 31.2941 35.244 31.1086 35.0649 31.0138C34.0321 30.4953 32.7106 29.8334 31.4101 29.1821C30.1058 28.5309 28.8218 27.8901 27.8668 27.4074C27.7964 27.3737 27.7182 27.3569 27.6385 27.3569ZM27.6328 36.7109C27.3365 36.7109 27.0416 36.6309 26.7786 36.4728C26.2965 36.1714 26.0137 35.6529 26.0137 35.0838V27.8964C26.0137 27.3252 26.2965 26.8088 26.7697 26.5116C27.2604 26.2165 27.8474 26.1892 28.3482 26.4295C29.3112 26.9142 30.5944 27.5571 31.897 28.2084C33.2017 28.8596 34.5253 29.5215 35.5581 30.0421C35.5602 30.0421 35.5623 30.0442 35.5644 30.0442C36.1103 30.3288 36.4518 30.881 36.4518 31.4901C36.4518 32.0971 36.1103 32.6494 35.5644 32.9339C34.5358 33.4524 33.2291 34.1058 31.9391 34.7508C30.6218 35.4084 29.3211 36.0597 28.357 36.5444C28.1258 36.6561 27.8786 36.7109 27.6328 36.7109Z",
          ),
          Me(R, "fill", "#211A47"),
          Me(G, "fill-rule", "evenodd"),
          Me(G, "clip-rule", "evenodd"),
          Me(
            G,
            "d",
            "M29.7285 62.397C29.7285 62.397 30.4388 60.6223 31.754 58.1499C32.7468 56.2572 38.6948 49.6706 41.4917 46.6228C41.8037 46.2834 42.2758 46.1043 42.7501 46.178C43.2243 46.2539 43.6227 46.549 43.8145 46.979C44.1116 47.6008 44.392 48.2499 44.6006 48.6947C44.7629 49.0656 44.7629 49.4787 44.5711 49.8349C43.5932 51.6834 40.5306 57.4839 40.5306 57.4839V58.5357C40.5306 58.5357 42.6025 56.9085 44.3477 55.901C44.6449 55.724 45.0285 55.7535 45.2962 55.96C45.5765 56.1834 45.6946 56.5375 45.606 56.8642C45.5913 56.8916 45.5913 56.8916 45.5913 56.8916C45.5913 56.8916 41.8037 61.8069 41.3147 62.9303C40.8257 64.0558 36.9053 66.5703 36.9053 66.5703L29.7285 62.397Z",
          ),
          Me(G, "fill", "white"),
          Me(
            W,
            "d",
            "M30.4169 62.1682L36.8897 65.9326C38.4452 64.9104 40.5424 63.3465 40.8164 62.7141C41.2949 61.6118 44.4691 57.4617 45.0909 56.6502C45.093 56.5554 45.0445 56.4563 44.9581 56.3909C44.8675 56.3193 44.7283 56.3109 44.6293 56.3699C42.9305 57.35 40.8881 58.9497 40.8691 58.9645C40.7047 59.0952 40.4813 59.1184 40.2937 59.0277C40.1061 58.935 39.986 58.7453 39.986 58.5366V57.4849C39.986 57.3963 40.007 57.3099 40.0492 57.2319L44.0897 49.5809C44.1993 49.3785 44.2035 49.1446 44.1024 48.9149C44.0244 48.7483 43.9295 48.5376 43.8262 48.3078C43.6724 47.9664 43.5017 47.5849 43.3246 47.2139C43.2045 46.9441 42.96 46.765 42.667 46.7186C42.3867 46.6743 42.0895 46.7797 41.8956 46.9926C39.3157 49.8043 33.2138 56.5448 32.2401 58.4038C31.3274 60.1174 30.7056 61.5001 30.4169 62.1682ZM36.9066 67.1172C36.8117 67.1172 36.7169 67.0919 36.6326 67.0434L29.4558 62.8701C29.2218 62.7352 29.1227 62.4486 29.2218 62.1956C29.2513 62.1219 29.9595 60.364 31.2747 57.8959C32.2696 55.9947 37.8529 49.7874 41.0925 46.2549C41.5351 45.7701 42.1864 45.5383 42.8356 45.6415C43.4953 45.7448 44.0476 46.16 44.3131 46.7565C44.4902 47.1233 44.6651 47.5132 44.8211 47.861C44.9223 48.0844 45.015 48.2909 45.0951 48.4659C45.3354 49.0118 45.3185 49.602 45.0508 50.0952L41.2337 57.3226C42.0031 56.7598 43.0843 56.0031 44.0771 55.4298C44.5555 55.1432 45.1836 55.1811 45.6326 55.531C46.0836 55.8893 46.2796 56.4668 46.1342 57.0064C46.1237 57.0422 46.111 57.076 46.0942 57.1097L46.0794 57.1392C46.0647 57.1708 46.0457 57.1982 46.0246 57.2256C44.9813 58.5788 42.1949 62.2778 41.8155 63.1483C41.2885 64.3645 37.8782 66.5966 37.1995 67.0308C37.111 67.0877 37.0078 67.1172 36.9066 67.1172Z",
          ),
          Me(W, "fill", "#211A47"),
          Me(X, "fill-rule", "evenodd"),
          Me(X, "clip-rule", "evenodd"),
          Me(
            X,
            "d",
            "M34.6813 115.728C36.2389 111.998 40.6356 100.114 41.0803 83.3495C38.6333 84.7617 32.8223 90.7561 32.8223 90.7561C32.8223 90.7561 37.7691 76.9231 37.7817 74.828C37.8091 72.7477 37.0757 70.5367 37.0757 70.5367C37.0757 70.5367 37.533 68.3509 37.7164 67.5121C37.7691 67.3034 37.7312 67.08 37.6131 66.8987C37.0504 66.0219 34.9827 63.324 29.8904 61.427C29.471 61.2711 29.0136 61.4018 28.7522 61.7537C28.1768 62.4872 27.26 63.6655 27.26 63.6655C27.26 63.6655 24.5368 64.4769 23.4639 66.532C22.4038 68.587 12.274 90.3641 9.56558 96.9086C6.8561 103.451 5.07654 113.347 11.3319 117.221C17.5876 121.095 34.6813 115.61 34.6813 115.61V115.728Z",
          ),
          Me(X, "fill", "#1E2123"),
          Me(
            J,
            "d",
            "M39.3604 54.5977C39.255 54.5977 39.1517 54.5682 39.059 54.507C38.8081 54.3405 38.7386 54.0012 38.9051 53.7503L42.3786 48.5084C42.543 48.2576 42.8824 48.1881 43.1332 48.3546C43.384 48.5211 43.4536 48.8604 43.2871 49.1112L39.8156 54.3532C39.7103 54.5112 39.5353 54.5977 39.3604 54.5977Z",
          ),
          Me(J, "fill", "#211A47"),
          Me(
            Q,
            "d",
            "M40.2632 55.8828C40.1304 55.8828 39.9955 55.8343 39.8901 55.7332C38.8531 54.751 37.3819 53.9964 37.3671 53.988C37.0995 53.851 36.9941 53.5243 37.129 53.2545C37.266 52.9868 37.5948 52.8793 37.8625 53.0163C37.9278 53.05 39.4854 53.8489 40.6383 54.9407C40.8575 55.1493 40.866 55.4929 40.6594 55.7121C40.5519 55.8259 40.4086 55.8828 40.2632 55.8828Z",
          ),
          Me(Q, "fill", "#211A47"),
          Me(
            K,
            "d",
            "M35.7947 62.0547C35.7462 62.0547 35.6956 62.0484 35.6471 62.0336C35.3563 61.9514 35.1876 61.65 35.2698 61.3612C36.1319 58.3198 35.5417 56.0203 35.5354 55.9971C35.4574 55.7062 35.6303 55.4069 35.9211 55.3289C36.2099 55.253 36.5092 55.4238 36.5872 55.7146C36.6167 55.8179 37.268 58.3092 36.3195 61.6584C36.2521 61.8966 36.0328 62.0547 35.7947 62.0547Z",
          ),
          Me(K, "fill", "#211A47"),
          Me(
            ee,
            "d",
            "M35.4183 114.516C35.3151 114.516 35.2118 114.486 35.119 114.425C34.8682 114.258 34.7965 113.921 34.9631 113.67C34.9883 113.63 37.5598 109.704 38.7211 106.348C38.8202 106.064 39.13 105.912 39.4146 106.011C39.6991 106.11 39.8488 106.42 39.7518 106.704C38.5441 110.191 35.9832 114.105 35.8736 114.269C35.7682 114.429 35.5954 114.516 35.4183 114.516Z",
          ),
          Me(ee, "fill", "#4C545A"),
          Me(
            te,
            "d",
            "M23.8644 111.246C23.7148 111.246 23.5672 111.187 23.4597 111.067C23.2574 110.844 23.2742 110.5 23.4976 110.298C27.1314 107.005 31.4965 92.7213 31.5407 92.5779C31.6271 92.2892 31.9328 92.1269 32.2194 92.2154C32.5082 92.3018 32.6705 92.6074 32.5841 92.8941C32.4007 93.4948 28.0862 107.612 24.229 111.105C24.1258 111.2 23.993 111.246 23.8644 111.246Z",
          ),
          Me(te, "fill", "#4C545A"),
          Me(
            re,
            "d",
            "M35.1599 70.1406C35.0313 70.1406 34.9028 70.0964 34.7974 70.0036C32.4978 67.9591 28.4573 65.8851 28.4173 65.864C28.1475 65.727 28.0421 65.3982 28.1791 65.1306C28.3161 64.8629 28.6428 64.7554 28.9126 64.8924C29.0833 64.9788 33.1154 67.0507 35.5224 69.1879C35.748 69.3882 35.769 69.7317 35.5688 69.9572C35.4613 70.0795 35.3117 70.1406 35.1599 70.1406Z",
          ),
          Me(re, "fill", "#211A47"),
          Me(ie, "fill-rule", "evenodd"),
          Me(ie, "clip-rule", "evenodd"),
          Me(
            ie,
            "d",
            "M120.076 93.1768L119.88 94.7998L126.606 97.7695L129.786 90.873L126.606 89.6948L120.076 93.1768Z",
          ),
          Me(ie, "fill", "white"),
          Me(
            ne,
            "d",
            "M120.47 94.4656L126.336 97.056L129.046 91.1817L126.648 90.2923L120.584 93.5255L120.47 94.4656ZM126.606 98.3164C126.532 98.3164 126.458 98.3016 126.386 98.27L119.658 95.3002C119.439 95.2033 119.309 94.9735 119.338 94.7354L119.534 93.1124C119.557 92.9354 119.663 92.7815 119.819 92.6972L126.351 89.2152C126.488 89.1415 126.65 89.1309 126.795 89.1857L129.976 90.364C130.119 90.4166 130.233 90.5262 130.29 90.6654C130.349 90.8066 130.345 90.9647 130.281 91.1017L127.101 98.0002C127.01 98.1984 126.812 98.3164 126.606 98.3164Z",
          ),
          Me(ne, "fill", "#211A47"),
          Me(ae, "fill-rule", "evenodd"),
          Me(ae, "clip-rule", "evenodd"),
          Me(
            ae,
            "d",
            "M126.375 73.7944C126.523 73.512 126.82 73.3055 127.145 73.2759C127.471 73.2317 127.796 73.3645 128.017 73.6005C129.706 75.4659 133.048 79.1797 133.582 80.1998C134.307 81.5783 133.655 90.9303 130.578 93.6239C127.501 96.3303 127.041 97.8984 127.041 97.8984L125.532 96.1532L127.796 93.6809L128.047 92.8525C128.047 92.8525 123.121 89.1682 122.246 86.3417C121.359 83.5005 123.652 79.5211 124.318 79.2535C124.984 78.9879 129.853 81.4434 129.853 81.4434C129.853 81.4434 127.381 77.0193 126.39 75.2425C126.139 74.7998 126.125 74.2518 126.375 73.7944Z",
          ),
          Me(ae, "fill", "white"),
          Me(
            oe,
            "d",
            "M127.038 98.4375C126.882 98.4375 126.733 98.3722 126.627 98.252L125.118 96.5047C124.922 96.2771 124.948 95.9335 125.175 95.7354C125.403 95.5394 125.746 95.5626 125.944 95.7923L126.914 96.9136C127.367 96.1506 128.307 94.8902 130.217 93.2082C133.088 90.6979 133.737 81.66 133.1 80.4501C132.573 79.4426 128.841 75.3178 127.612 73.9626C127.511 73.853 127.355 73.7918 127.218 73.8108C127.057 73.8256 126.922 73.9183 126.857 74.0426C126.695 74.3377 126.699 74.6813 126.863 74.97L130.329 81.1731C130.447 81.3839 130.413 81.6431 130.246 81.8159C130.08 81.9909 129.821 82.0352 129.608 81.9256C127.572 80.8991 125.087 79.8073 124.494 79.7736C123.967 80.1909 121.988 83.6834 122.766 86.1747C123.578 88.8031 128.326 92.3757 128.373 92.4115C128.615 92.5928 128.663 92.9342 128.484 93.1745C128.303 93.4169 127.962 93.4654 127.719 93.2841C127.513 93.1302 122.64 89.4607 121.725 86.4972C120.751 83.382 123.156 79.1265 124.115 78.7429C124.311 78.6649 124.861 78.4436 128.524 80.1804L125.913 75.5054C125.563 74.8857 125.557 74.1459 125.896 73.5263C126.13 73.0815 126.592 72.7738 127.095 72.7274C127.563 72.6621 128.063 72.8476 128.415 73.2228C130.773 75.83 133.543 78.9431 134.066 79.9443C134.862 81.4576 134.211 91.1637 130.938 94.0281C128.065 96.5553 127.567 98.0391 127.563 98.0539C127.502 98.2415 127.344 98.3869 127.152 98.4248C127.114 98.4333 127.076 98.4375 127.038 98.4375Z",
          ),
          Me(oe, "fill", "#211A47"),
          Me(le, "fill-rule", "evenodd"),
          Me(le, "clip-rule", "evenodd"),
          Me(
            le,
            "d",
            "M91.8203 85.8876C92.6065 86.2691 93.2999 86.8319 93.8227 87.5506C96.8198 91.6333 104.777 102.627 107.736 108.23C107.736 108.23 115.692 96.5168 117.368 95.7686L119.265 94.1077L128.596 96.1354V100.14C128.596 100.14 129.435 102.627 128.596 105.506C127.759 108.385 118.258 124.118 114.188 129.929C110.118 135.74 105.183 137.101 101.531 136.264L101.794 138.305C101.794 138.305 97.0686 105.664 96.3751 99.1199C95.8651 94.3564 93.2346 88.6508 91.8203 85.8876Z",
          ),
          Me(le, "fill", "#1E2123"),
          Me(
            se,
            "d",
            "M103.492 116.57C103.448 116.57 103.402 116.564 103.357 116.553C103.064 116.478 102.889 116.18 102.963 115.89C103.619 113.32 106.504 109.197 106.626 109.023C106.801 108.778 107.141 108.717 107.387 108.892C107.634 109.065 107.693 109.404 107.52 109.653C107.491 109.693 104.626 113.782 104.021 116.159C103.958 116.406 103.737 116.57 103.492 116.57Z",
          ),
          Me(se, "fill", "#4C545A"),
          Me(
            ce,
            "d",
            "M126.805 99.8984C126.795 99.8984 126.784 99.8984 126.776 99.8984C126.605 99.89 122.562 99.6455 119.028 97.5905C118.768 97.4387 118.68 97.1057 118.83 96.8444C118.981 96.5851 119.314 96.4966 119.576 96.6483C122.887 98.5727 126.795 98.8067 126.835 98.8088C127.136 98.8256 127.366 99.0828 127.349 99.3842C127.332 99.675 127.092 99.8984 126.805 99.8984Z",
          ),
          Me(ce, "fill", "#4C545A"),
          Me(
            de,
            "d",
            "M128.255 88.3555C128.154 88.3555 128.051 88.326 127.958 88.2648L124.215 85.8051C123.964 85.6386 123.892 85.3014 124.059 85.0506C124.223 84.7976 124.563 84.7281 124.813 84.8946L128.557 87.3543C128.807 87.5208 128.877 87.858 128.713 88.1089C128.607 88.269 128.434 88.3555 128.255 88.3555Z",
          ),
          Me(de, "fill", "#211A47"),
          Me(
            ue,
            "d",
            "M101.121 133.887C100.853 133.887 100.619 133.689 100.581 133.417L95.4659 96.6221C95.4259 96.3228 95.6324 96.0467 95.9317 96.0066C96.2331 95.9645 96.505 96.1731 96.5472 96.4703L101.661 133.265C101.703 133.564 101.494 133.84 101.197 133.882C101.172 133.885 101.146 133.887 101.121 133.887Z",
          ),
          Me(ue, "fill", "#4C545A"),
          Me(n, "mask", "url(#mask0_40266_61918)"),
          Me(t, "class", "or-icon-audiogirl svelte-16uqbsx"),
          Me(t, "width", "124"),
          Me(t, "height", "124"),
          Me(t, "viewBox", "0 0 124 124"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, U) {
        (_e(e, t, U),
          ge(t, r),
          ge(r, i),
          ge(t, n),
          ge(n, a),
          ge(n, o),
          ge(n, l),
          ge(n, s),
          ge(n, c),
          ge(n, d),
          ge(n, u),
          ge(n, f),
          ge(n, h),
          ge(n, p),
          ge(n, g),
          ge(n, _),
          ge(n, m),
          ge(n, v),
          ge(n, y),
          ge(n, C),
          ge(n, w),
          ge(n, x),
          ge(n, b),
          ge(n, $),
          ge(n, E),
          ge(n, k),
          ge(n, M),
          ge(n, L),
          ge(n, D),
          ge(n, S),
          ge(n, T),
          ge(n, A),
          ge(n, B),
          ge(n, V),
          ge(n, I),
          ge(n, P),
          ge(n, O),
          ge(n, F),
          ge(n, j),
          ge(n, H),
          ge(n, z),
          ge(n, Y),
          ge(n, N),
          ge(n, Z),
          ge(n, q),
          ge(n, R),
          ge(n, G),
          ge(n, W),
          ge(n, X),
          ge(n, J),
          ge(n, Q),
          ge(n, K),
          ge(n, ee),
          ge(n, te),
          ge(n, re),
          ge(n, ie),
          ge(n, ne),
          ge(n, ae),
          ge(n, oe),
          ge(n, le),
          ge(n, se),
          ge(n, ce),
          ge(n, de),
          ge(n, ue));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Si(e) {
    return [];
  }
  class Ti extends gt {
    constructor(e) {
      (super(), pt(this, e, Si, Di, J, {}));
    }
  }
  function Ai(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C = Mr("cgs_pdf_reader_audio_dialog_title") + "",
      w = Mr("cgs_pdf_reader_audio_dialog_description") + "",
      x = Mr("cgs_pdf_reader_audio_dialog_leave") + "",
      b = Mr("cgs_pdf_reader_audio_dialog_stay") + "";
    return (
      (n = new Ti({})),
      {
        c() {
          ((t = ye("div")),
            (r = ye("div")),
            (i = ye("div")),
            ct(n.$$.fragment),
            (a = xe()),
            (o = ye("p")),
            (l = we(C)),
            (s = xe()),
            (c = ye("p")),
            (d = we(w)),
            (u = xe()),
            (f = ye("button")),
            (h = we(x)),
            (p = xe()),
            (g = ye("button")),
            (_ = we(b)),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var m = Le(t);
          r = Te(m, "DIV", { class: !0 });
          var v = Le(r);
          i = Te(v, "DIV", { class: !0 });
          var y = Le(i);
          (dt(n.$$.fragment, y),
            y.forEach(me),
            (a = Ve(v)),
            (o = Te(v, "P", { class: !0 })));
          var $ = Le(o);
          ((l = Be($, C)),
            $.forEach(me),
            (s = Ve(v)),
            (c = Te(v, "P", { class: !0 })));
          var E = Le(c);
          ((d = Be(E, w)),
            E.forEach(me),
            (u = Ve(v)),
            (f = Te(v, "BUTTON", { type: !0, class: !0 })));
          var k = Le(f);
          ((h = Be(k, x)),
            k.forEach(me),
            (p = Ve(v)),
            (g = Te(v, "BUTTON", { type: !0, class: !0 })));
          var M = Le(g);
          ((_ = Be(M, b)),
            M.forEach(me),
            v.forEach(me),
            m.forEach(me),
            this.h());
        },
        h() {
          (Me(i, "class", "or-audiodialog-logo svelte-4apkb3"),
            Me(o, "class", "or-audiodialog-title svelte-4apkb3"),
            Me(c, "class", "or-audiodialog-description svelte-4apkb3"),
            Me(f, "type", "button"),
            Me(f, "class", "or-audiodialog-color svelte-4apkb3"),
            Me(g, "type", "button"),
            Me(g, "class", "svelte-4apkb3"),
            Me(r, "class", "or-audiodialog svelte-4apkb3"),
            Me(t, "class", "or-audiodialog-backdrop svelte-4apkb3"));
        },
        m(C, w) {
          (_e(C, t, w),
            ge(t, r),
            ge(r, i),
            ut(n, i, null),
            ge(r, a),
            ge(r, o),
            ge(o, l),
            ge(r, s),
            ge(r, c),
            ge(c, d),
            ge(r, u),
            ge(r, f),
            ge(f, h),
            ge(r, p),
            ge(r, g),
            ge(g, _),
            (m = !0),
            v ||
              ((y = [
                $e(f, "click", e[0]),
                $e(g, "click", e[1]),
                $e(r, "click", ke(e[2])),
              ]),
              (v = !0)));
        },
        p: U,
        i(e) {
          m || (lt(n.$$.fragment, e), (m = !0));
        },
        o(e) {
          (st(n.$$.fragment, e), (m = !1));
        },
        d(e) {
          (e && me(t), ft(n), (v = !1), W(y));
        },
      }
    );
  }
  function Bi(e, t, r) {
    let i, n;
    return (
      re(e, xt, (e) => r(3, (i = e))),
      re(e, Lt, (e) => r(4, (n = e))),
      [
        function () {
          (Ei("audioDialogSeen", "true"),
            speechSynthesis.cancel(),
            n.closeButton());
        },
        function () {
          se(xt, (i = !1), i);
        },
        function (t) {
          qe.call(this, e, t);
        },
      ]
    );
  }
  class Vi extends gt {
    constructor(e) {
      (super(), pt(this, e, Bi, Ai, J, {}));
    }
  }
  function Ii(e) {
    let t, r, i, n, a;
    const o = e[5].default,
      l = ie(o, e, e[4], null);
    return {
      c() {
        ((t = ye("button")), l && l.c(), this.h());
      },
      l(e) {
        t = Te(e, "BUTTON", { class: !0, "data-testid": !0 });
        var r = Le(t);
        (l && l.l(r), r.forEach(me), this.h());
      },
      h() {
        (Me(
          t,
          "class",
          (r = "or-topbarbutton" + (e[0] && ` ${e[0]}`) + " svelte-k773zw"),
        ),
          Me(t, "data-testid", e[2]),
          je(t, "active", e[1]));
      },
      m(r, o) {
        (_e(r, t, o),
          l && l.m(t, null),
          (i = !0),
          n ||
            ((a = $e(t, "click", function () {
              X(e[3]) && e[3].apply(this, arguments);
            })),
            (n = !0)));
      },
      p(n, [a]) {
        ((e = n),
          l &&
            l.p &&
            (!i || 16 & a) &&
            oe(l, o, e, e[4], i ? ae(o, e[4], a, null) : le(e[4]), null),
          (!i ||
            (1 & a &&
              r !==
                (r =
                  "or-topbarbutton" +
                  (e[0] && ` ${e[0]}`) +
                  " svelte-k773zw"))) &&
            Me(t, "class", r),
          (!i || 4 & a) && Me(t, "data-testid", e[2]),
          (!i || 3 & a) && je(t, "active", e[1]));
      },
      i(e) {
        i || (lt(l, e), (i = !0));
      },
      o(e) {
        (st(l, e), (i = !1));
      },
      d(e) {
        (e && me(t), l && l.d(e), (n = !1), a());
      },
    };
  }
  function Pi(e, t, r) {
    let { $$slots: i = {}, $$scope: n } = t,
      { class: a = "" } = t,
      { isActive: o = !1 } = t,
      { testid: l = "" } = t,
      { onClick: s } = t;
    return (
      (e.$$set = (e) => {
        ("class" in e && r(0, (a = e.class)),
          "isActive" in e && r(1, (o = e.isActive)),
          "testid" in e && r(2, (l = e.testid)),
          "onClick" in e && r(3, (s = e.onClick)),
          "$$scope" in e && r(4, (n = e.$$scope)));
      }),
      [a, o, l, s, n, i]
    );
  }
  class Oi extends gt {
    constructor(e) {
      (super(),
        pt(this, e, Pi, Ii, J, {
          class: 0,
          isActive: 1,
          testid: 2,
          onClick: 3,
        }));
    }
  }
  function Fi(e) {
    let t, r;
    return (
      (t = new vr({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function ji(e) {
    let t,
      r,
      i =
        e[1] &&
        (function (e) {
          let t,
            r,
            i,
            n,
            a,
            o,
            l,
            s,
            c,
            d,
            u = Mr("cgs_pdf_reader_back_cover_ad_message", { time: e[0] }) + "";
          return (
            (r = new Oi({
              props: {
                class: "or-backcoverad-close",
                onClick: e[2],
                $$slots: { default: [Fi] },
                $$scope: { ctx: e },
              },
            })),
            {
              c() {
                ((t = ye("div")),
                  ct(r.$$.fragment),
                  (i = xe()),
                  (n = ye("div")),
                  (a = ye("img")),
                  (l = xe()),
                  (s = ye("div")),
                  (c = we(u)),
                  this.h());
              },
              l(e) {
                t = Te(e, "DIV", { class: !0 });
                var o = Le(t);
                (dt(r.$$.fragment, o),
                  (i = Ve(o)),
                  (n = Te(o, "DIV", { class: !0 })));
                var d = Le(n);
                ((a = Te(d, "IMG", {
                  src: !0,
                  alt: !0,
                  fetchpriority: !0,
                  width: !0,
                })),
                  d.forEach(me),
                  (l = Ve(o)),
                  (s = Te(o, "DIV", { class: !0 })));
                var f = Le(s);
                ((c = Be(f, u)), f.forEach(me), o.forEach(me), this.h());
              },
              h() {
                (K(a.src, (o = e[1].ld.img)) || Me(a, "src", o),
                  Me(a, "alt", ""),
                  Me(a, "fetchpriority", "high"),
                  Me(a, "width", e[1].ld.width),
                  Me(n, "class", "or-backcoverad svelte-11ow6wa"),
                  Me(s, "class", "or-backcoverad-message svelte-11ow6wa"),
                  Me(t, "class", "or-backcoverad-backdrop svelte-11ow6wa"));
              },
              m(e, o) {
                (_e(e, t, o),
                  ut(r, t, null),
                  ge(t, i),
                  ge(t, n),
                  ge(n, a),
                  ge(t, l),
                  ge(t, s),
                  ge(s, c),
                  (d = !0));
              },
              p(e, t) {
                const i = {};
                (1024 & t && (i.$$scope = { dirty: t, ctx: e }),
                  r.$set(i),
                  (!d || 1 & t) &&
                    u !==
                      (u =
                        Mr("cgs_pdf_reader_back_cover_ad_message", {
                          time: e[0],
                        }) + "") &&
                    Ie(c, u));
              },
              i(e) {
                d || (lt(r.$$.fragment, e), (d = !0));
              },
              o(e) {
                (st(r.$$.fragment, e), (d = !1));
              },
              d(e) {
                (e && me(t), ft(r));
              },
            }
          );
        })(e);
    return {
      c() {
        (i && i.c(), (t = be()));
      },
      l(e) {
        (i && i.l(e), (t = be()));
      },
      m(e, n) {
        (i && i.m(e, n), _e(e, t, n), (r = !0));
      },
      p(e, [t]) {
        e[1] && i.p(e, t);
      },
      i(e) {
        r || (lt(i), (r = !0));
      },
      o(e) {
        (st(i), (r = !1));
      },
      d(e) {
        (i && i.d(e), e && me(t));
      },
    };
  }
  function Hi(e, t, r) {
    let i, n, a, o, l, s, c, d;
    (re(e, $t, (e) => r(5, (i = e))),
      re(e, Nt, (e) => r(6, (n = e))),
      re(e, At, (e) => r(7, (a = e))),
      re(e, Lt, (e) => r(8, (o = e))),
      re(e, bt, (e) => r(9, (l = e))));
    const u = a.pages.find((e) => e.number === l);
    function f() {
      if ((se(bt, (l = void 0), l), o._backCoverSaveSeen)) {
        let e = [];
        const t = bi("orBackCoverAdSeen");
        if (t)
          try {
            e = JSON.parse(t);
          } catch (e) {}
        (e.push(a.metadata.issue_mid),
          Ei("orBackCoverAdSeen", JSON.stringify(e)));
      }
    }
    return (
      (e.$$.update = () => {
        121 & e.$$.dirty &&
          n &&
          !d &&
          (r(0, (s = i / 1e3)),
          r(
            4,
            (d = setTimeout(() => {
              (clearInterval(c), f());
            }, i)),
          ),
          r(
            3,
            (c = setInterval(() => {
              r(0, (s -= 1));
            }, 1e3)),
          ));
      }),
      [s, u, f, c, d, i, n]
    );
  }
  class zi extends gt {
    constructor(e) {
      (super(), pt(this, e, Hi, ji, J, {}));
    }
  }
  function Yi(e) {
    let t, r;
    return (
      (t = new vr({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Ni(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w,
      x,
      b,
      $,
      E,
      k,
      M,
      L,
      D,
      S,
      T,
      A,
      B,
      V,
      I,
      P,
      O,
      F,
      j,
      H,
      z,
      Y,
      N,
      Z,
      q,
      U,
      R,
      G,
      X,
      J,
      Q,
      K,
      ee,
      te,
      re,
      ie;
    return (
      (l = new Oi({
        props: {
          onClick: e[5],
          $$slots: { default: [Yi] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ((t = ye("div")),
            (r = ye("div")),
            (i = ye("div")),
            (n = ye("p")),
            (a = we("Debug")),
            (o = xe()),
            ct(l.$$.fragment),
            (s = xe()),
            (c = ye("div")),
            (d = ye("div")),
            (u = we("Ambient")),
            (f = xe()),
            (h = ye("div")),
            (p = ye("select")),
            (g = ye("option")),
            (_ = we("Auto")),
            (v = ye("option")),
            (y = we("Light")),
            (w = ye("option")),
            (x = we("Dark")),
            ($ = xe()),
            (E = ye("div")),
            (k = we("Scroll Mode")),
            (M = xe()),
            (L = ye("div")),
            (D = ye("select")),
            (S = ye("option")),
            (T = we("Horizontal\n          ")),
            (B = ye("option")),
            (V = we("Vertical")),
            (P = xe()),
            (O = ye("div")),
            (F = we("Template")),
            (j = xe()),
            (H = ye("div")),
            (z = ye("select")),
            (Y = ye("option")),
            (N = we("Auto\n          ")),
            (q = ye("option")),
            (U = we("Default\n          ")),
            (G = ye("option")),
            (X = we("Full-height\n          ")),
            (Q = ye("option")),
            (K = we("Half-width")),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var m = Le(t);
          r = Te(m, "DIV", { class: !0 });
          var C = Le(r);
          i = Te(C, "DIV", { class: !0 });
          var b = Le(i);
          n = Te(b, "P", {});
          var A = Le(n);
          ((a = Be(A, "Debug")),
            A.forEach(me),
            (o = Ve(b)),
            dt(l.$$.fragment, b),
            b.forEach(me),
            (s = Ve(C)),
            (c = Te(C, "DIV", { class: !0 })));
          var I = Le(c);
          d = Te(I, "DIV", {});
          var Z = Le(d);
          ((u = Be(Z, "Ambient")),
            Z.forEach(me),
            (f = Ve(I)),
            (h = Te(I, "DIV", {})));
          var R = Le(h);
          p = Te(R, "SELECT", { class: !0 });
          var W = Le(p);
          g = Te(W, "OPTION", {});
          var J = Le(g);
          ((_ = Be(J, "Auto")), J.forEach(me), (v = Te(W, "OPTION", {})));
          var ee = Le(v);
          ((y = Be(ee, "Light")), ee.forEach(me), (w = Te(W, "OPTION", {})));
          var te = Le(w);
          ((x = Be(te, "Dark")),
            te.forEach(me),
            W.forEach(me),
            R.forEach(me),
            ($ = Ve(I)),
            (E = Te(I, "DIV", {})));
          var re = Le(E);
          ((k = Be(re, "Scroll Mode")),
            re.forEach(me),
            (M = Ve(I)),
            (L = Te(I, "DIV", {})));
          var ie = Le(L);
          D = Te(ie, "SELECT", { class: !0 });
          var ne = Le(D);
          S = Te(ne, "OPTION", {});
          var ae = Le(S);
          ((T = Be(ae, "Horizontal\n          ")),
            ae.forEach(me),
            (B = Te(ne, "OPTION", {})));
          var oe = Le(B);
          ((V = Be(oe, "Vertical")),
            oe.forEach(me),
            ne.forEach(me),
            ie.forEach(me),
            (P = Ve(I)),
            (O = Te(I, "DIV", {})));
          var le = Le(O);
          ((F = Be(le, "Template")),
            le.forEach(me),
            (j = Ve(I)),
            (H = Te(I, "DIV", {})));
          var se = Le(H);
          z = Te(se, "SELECT", { class: !0 });
          var ce = Le(z);
          Y = Te(ce, "OPTION", {});
          var de = Le(Y);
          ((N = Be(de, "Auto\n          ")),
            de.forEach(me),
            (q = Te(ce, "OPTION", {})));
          var ue = Le(q);
          ((U = Be(ue, "Default\n          ")),
            ue.forEach(me),
            (G = Te(ce, "OPTION", {})));
          var fe = Le(G);
          ((X = Be(fe, "Full-height\n          ")),
            fe.forEach(me),
            (Q = Te(ce, "OPTION", {})));
          var he = Le(Q);
          ((K = Be(he, "Half-width")),
            he.forEach(me),
            ce.forEach(me),
            se.forEach(me),
            I.forEach(me),
            C.forEach(me),
            m.forEach(me),
            this.h());
        },
        h() {
          (Me(i, "class", "or-debugwindow-title svelte-1q4coct"),
            (g.__value = "auto"),
            (g.value = g.__value),
            (g.selected = m = "auto" === e[2]),
            (v.__value = "light"),
            (v.value = v.__value),
            (v.selected = C = "light" === e[2]),
            (w.__value = "dark"),
            (w.value = w.__value),
            (w.selected = b = "dark" === e[2]),
            Me(p, "class", "svelte-1q4coct"),
            (S.__value = "horizontal"),
            (S.value = S.__value),
            (S.selected = A = "horizontal" === e[0]),
            (B.__value = "vertical"),
            (B.value = B.__value),
            (B.selected = I = "vertical" === e[0]),
            Me(D, "class", "svelte-1q4coct"),
            (Y.__value = "auto"),
            (Y.value = Y.__value),
            (Y.selected = Z = void 0 === e[1]),
            (q.__value = "default"),
            (q.value = q.__value),
            (q.selected = R = "default" === e[1]),
            (G.__value = "full-height"),
            (G.value = G.__value),
            (G.selected = J = "full-height" === e[1]),
            (Q.__value = "half-width"),
            (Q.value = Q.__value),
            (Q.selected = ee = "half-width" === e[1]),
            Me(z, "class", "svelte-1q4coct"),
            Me(c, "class", "or-debugwindow-content svelte-1q4coct"),
            Me(r, "class", "or-debugwindow svelte-1q4coct"),
            Me(t, "class", "or-debugwindow-backdrop svelte-1q4coct"));
        },
        m(m, C) {
          (_e(m, t, C),
            ge(t, r),
            ge(r, i),
            ge(i, n),
            ge(n, a),
            ge(i, o),
            ut(l, i, null),
            ge(r, s),
            ge(r, c),
            ge(c, d),
            ge(d, u),
            ge(c, f),
            ge(c, h),
            ge(h, p),
            ge(p, g),
            ge(g, _),
            ge(p, v),
            ge(v, y),
            ge(p, w),
            ge(w, x),
            ge(c, $),
            ge(c, E),
            ge(E, k),
            ge(c, M),
            ge(c, L),
            ge(L, D),
            ge(D, S),
            ge(S, T),
            ge(D, B),
            ge(B, V),
            ge(c, P),
            ge(c, O),
            ge(O, F),
            ge(c, j),
            ge(c, H),
            ge(H, z),
            ge(z, Y),
            ge(Y, N),
            ge(z, q),
            ge(q, U),
            ge(z, G),
            ge(G, X),
            ge(z, Q),
            ge(Q, K),
            (te = !0),
            re ||
              ((ie = [
                $e(p, "change", e[3]),
                $e(D, "change", e[6]),
                $e(z, "change", e[4]),
                $e(r, "click", ke(e[7])),
                $e(t, "click", e[5]),
              ]),
              (re = !0)));
        },
        p(e, [t]) {
          const r = {};
          (512 & t && (r.$$scope = { dirty: t, ctx: e }),
            l.$set(r),
            (!te || (4 & t && m !== (m = "auto" === e[2]))) && (g.selected = m),
            (!te || (4 & t && C !== (C = "light" === e[2]))) &&
              (v.selected = C),
            (!te || (4 & t && b !== (b = "dark" === e[2]))) && (w.selected = b),
            (!te || (1 & t && A !== (A = "horizontal" === e[0]))) &&
              (S.selected = A),
            (!te || (1 & t && I !== (I = "vertical" === e[0]))) &&
              (B.selected = I),
            (!te || (2 & t && Z !== (Z = void 0 === e[1]))) && (Y.selected = Z),
            (!te || (2 & t && R !== (R = "default" === e[1]))) &&
              (q.selected = R),
            (!te || (2 & t && J !== (J = "full-height" === e[1]))) &&
              (G.selected = J),
            (!te || (2 & t && ee !== (ee = "half-width" === e[1]))) &&
              (Q.selected = ee));
        },
        i(e) {
          te || (lt(l.$$.fragment, e), (te = !0));
        },
        o(e) {
          (st(l.$$.fragment, e), (te = !1));
        },
        d(e) {
          (e && me(t), ft(l), (re = !1), W(ie));
        },
      }
    );
  }
  function Zi(e, t, r) {
    let i, n, a, o;
    return (
      re(e, tr, (e) => r(0, (i = e))),
      re(e, Pt, (e) => r(8, (n = e))),
      re(e, wt, (e) => r(1, (a = e))),
      re(e, vt, (e) => r(2, (o = e))),
      [
        i,
        a,
        o,
        function (e) {
          se(vt, (o = e.target.value), o);
        },
        function (e) {
          se(wt, (a = e.target.value), a);
        },
        function () {
          se(Pt, (n = !1), n);
        },
        function (e) {
          se(tr, (i = e.target.value), i);
        },
        function (t) {
          qe.call(this, e, t);
        },
      ]
    );
  }
  class qi extends gt {
    constructor(e) {
      (super(), pt(this, e, Zi, Ni, J, {}));
    }
  }
  function Ui(e) {
    let t, r, i, n, a;
    return {
      c() {
        ((t = ye("div")), (r = ye("audio")), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Le(t);
        ((r = Te(i, "AUDIO", { controlslist: !0, preload: !0, src: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        ((r.autoplay = !0),
          (r.controls = !0),
          Me(r, "controlslist", "nodownload"),
          Me(r, "preload", "auto"),
          K(r.src, (i = e[0])) || Me(r, "src", i),
          Me(t, "class", "or-mediamodal-audio"));
      },
      m(i, o) {
        (_e(i, t, o),
          ge(t, r),
          n || ((a = $e(t, "click", ke(e[1]))), (n = !0)));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        (e && me(t), (n = !1), a());
      },
    };
  }
  function Ri(e) {
    return [
      _i(),
      function (t) {
        qe.call(this, e, t);
      },
    ];
  }
  class Gi extends gt {
    constructor(e) {
      (super(), pt(this, e, Ri, Ui, J, {}));
    }
  }
  function Wi(e) {
    let t, r, i, n, a;
    return {
      c() {
        ((t = ye("div")), (r = ye("iframe")), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Le(t);
        ((r = Te(i, "IFRAME", { title: !0, src: !0, class: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "title", "Media"),
          K(r.src, (i = e[0])) || Me(r, "src", i),
          Me(r, "class", "svelte-11f72z0"),
          Me(t, "class", "or-mediamodal-html5 svelte-11f72z0"));
      },
      m(i, o) {
        (_e(i, t, o),
          ge(t, r),
          n || ((a = $e(t, "click", ke(e[1]))), (n = !0)));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        (e && me(t), (n = !1), a());
      },
    };
  }
  function Xi(e) {
    return [
      _i(),
      function (t) {
        qe.call(this, e, t);
      },
    ];
  }
  class Ji extends gt {
    constructor(e) {
      (super(), pt(this, e, Xi, Wi, J, {}));
    }
  }
  var Qi = ur(function (e, t) {
    (window,
      (e.exports = (function (e) {
        var t = {};
        function r(i) {
          if (t[i]) return t[i].exports;
          var n = (t[i] = { i: i, l: !1, exports: {} });
          return (e[i].call(n.exports, n, n.exports, r), (n.l = !0), n.exports);
        }
        return (
          (r.m = e),
          (r.c = t),
          (r.d = function (e, t, i) {
            r.o(e, t) ||
              Object.defineProperty(e, t, { enumerable: !0, get: i });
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
            var i = Object.create(null);
            if (
              (r.r(i),
              Object.defineProperty(i, "default", { enumerable: !0, value: e }),
              2 & t && "string" != typeof e)
            )
              for (var n in e)
                r.d(
                  i,
                  n,
                  function (t) {
                    return e[t];
                  }.bind(null, n),
                );
            return i;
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
          var i;
          /*! Hammer.JS - v2.0.7 - 2016-04-22
           * http://hammerjs.github.io/
           *
           * Copyright (c) 2016 Jorik Tangelder;
           * Licensed under the MIT license */ !(function (n, a) {
            var o,
              l = ["", "webkit", "Moz", "MS", "ms", "o"],
              s = a.createElement("div"),
              c = Math.round,
              d = Math.abs,
              u = Date.now;
            function f(e, t, r) {
              return setTimeout(y(e, r), t);
            }
            function h(e, t, r) {
              return !!Array.isArray(e) && (p(e, r[t], r), !0);
            }
            function p(e, t, r) {
              var i;
              if (e)
                if (e.forEach) e.forEach(t, r);
                else if (void 0 !== e.length)
                  for (i = 0; i < e.length;) (t.call(r, e[i], i, e), i++);
                else for (i in e) e.hasOwnProperty(i) && t.call(r, e[i], i, e);
            }
            function g(e, t, r) {
              var i = "DEPRECATED METHOD: " + t + "\n" + r + " AT \n";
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
                  a = n.console && (n.console.warn || n.console.log);
                return (a && a.call(n.console, i, r), e.apply(this, arguments));
              };
            }
            o =
              "function" != typeof Object.assign
                ? function (e) {
                    if (null == e)
                      throw new TypeError(
                        "Cannot convert undefined or null to object",
                      );
                    for (var t = Object(e), r = 1; r < arguments.length; r++) {
                      var i = arguments[r];
                      if (null != i)
                        for (var n in i) i.hasOwnProperty(n) && (t[n] = i[n]);
                    }
                    return t;
                  }
                : Object.assign;
            var _ = g(
                function (e, t, r) {
                  for (var i = Object.keys(t), n = 0; n < i.length;)
                    ((!r || (r && void 0 === e[i[n]])) && (e[i[n]] = t[i[n]]),
                      n++);
                  return e;
                },
                "extend",
                "Use `assign`.",
              ),
              m = g(
                function (e, t) {
                  return _(e, t, !0);
                },
                "merge",
                "Use `assign`.",
              );
            function v(e, t, r) {
              var i,
                n = t.prototype;
              (((i = e.prototype = Object.create(n)).constructor = e),
                (i._super = n),
                r && o(i, r));
            }
            function y(e, t) {
              return function () {
                return e.apply(t, arguments);
              };
            }
            function C(e, t) {
              return "function" == typeof e
                ? e.apply((t && t[0]) || void 0, t)
                : e;
            }
            function w(e, t) {
              return void 0 === e ? t : e;
            }
            function x(e, t, r) {
              p(k(t), function (t) {
                e.addEventListener(t, r, !1);
              });
            }
            function b(e, t, r) {
              p(k(t), function (t) {
                e.removeEventListener(t, r, !1);
              });
            }
            function $(e, t) {
              for (; e;) {
                if (e == t) return !0;
                e = e.parentNode;
              }
              return !1;
            }
            function E(e, t) {
              return e.indexOf(t) > -1;
            }
            function k(e) {
              return e.trim().split(/\s+/g);
            }
            function M(e, t, r) {
              if (e.indexOf && !r) return e.indexOf(t);
              for (var i = 0; i < e.length;) {
                if ((r && e[i][r] == t) || (!r && e[i] === t)) return i;
                i++;
              }
              return -1;
            }
            function L(e) {
              return Array.prototype.slice.call(e, 0);
            }
            function D(e, t, r) {
              for (var i = [], n = [], a = 0; a < e.length;) {
                var o = t ? e[a][t] : e[a];
                (M(n, o) < 0 && i.push(e[a]), (n[a] = o), a++);
              }
              return (
                r &&
                  (i = t
                    ? i.sort(function (e, r) {
                        return e[t] > r[t];
                      })
                    : i.sort()),
                i
              );
            }
            function S(e, t) {
              for (
                var r, i, n = t[0].toUpperCase() + t.slice(1), a = 0;
                a < l.length;
              ) {
                if ((i = (r = l[a]) ? r + n : t) in e) return i;
                a++;
              }
            }
            var T = 1;
            function A(e) {
              var t = e.ownerDocument || e;
              return t.defaultView || t.parentWindow || n;
            }
            var B = "ontouchstart" in n,
              V = void 0 !== S(n, "PointerEvent"),
              I =
                B &&
                /mobile|tablet|ip(ad|hone|od)|android/i.test(
                  navigator.userAgent,
                ),
              P = ["x", "y"],
              O = ["clientX", "clientY"];
            function F(e, t) {
              var r = this;
              ((this.manager = e),
                (this.callback = t),
                (this.element = e.element),
                (this.target = e.options.inputTarget),
                (this.domHandler = function (t) {
                  C(e.options.enable, [e]) && r.handler(t);
                }),
                this.init());
            }
            function j(e, t, r) {
              var i = r.pointers.length,
                n = r.changedPointers.length,
                a = 1 & t && i - n == 0,
                o = 12 & t && i - n == 0;
              ((r.isFirst = !!a),
                (r.isFinal = !!o),
                a && (e.session = {}),
                (r.eventType = t),
                (function (e, t) {
                  var r = e.session,
                    i = t.pointers,
                    n = i.length;
                  (r.firstInput || (r.firstInput = H(t)),
                    n > 1 && !r.firstMultiple
                      ? (r.firstMultiple = H(t))
                      : 1 === n && (r.firstMultiple = !1));
                  var a = r.firstInput,
                    o = r.firstMultiple,
                    l = o ? o.center : a.center,
                    s = (t.center = z(i));
                  ((t.timeStamp = u()),
                    (t.deltaTime = t.timeStamp - a.timeStamp),
                    (t.angle = q(l, s)),
                    (t.distance = Z(l, s)),
                    (function (e, t) {
                      var r = t.center,
                        i = e.offsetDelta || {},
                        n = e.prevDelta || {},
                        a = e.prevInput || {};
                      ((1 !== t.eventType && 4 !== a.eventType) ||
                        ((n = e.prevDelta =
                          { x: a.deltaX || 0, y: a.deltaY || 0 }),
                        (i = e.offsetDelta = { x: r.x, y: r.y })),
                        (t.deltaX = n.x + (r.x - i.x)),
                        (t.deltaY = n.y + (r.y - i.y)));
                    })(r, t),
                    (t.offsetDirection = N(t.deltaX, t.deltaY)));
                  var c,
                    f,
                    h = Y(t.deltaTime, t.deltaX, t.deltaY);
                  ((t.overallVelocityX = h.x),
                    (t.overallVelocityY = h.y),
                    (t.overallVelocity = d(h.x) > d(h.y) ? h.x : h.y),
                    (t.scale = o
                      ? ((c = o.pointers),
                        Z((f = i)[0], f[1], O) / Z(c[0], c[1], O))
                      : 1),
                    (t.rotation = o
                      ? (function (e, t) {
                          return q(t[1], t[0], O) + q(e[1], e[0], O);
                        })(o.pointers, i)
                      : 0),
                    (t.maxPointers = r.prevInput
                      ? t.pointers.length > r.prevInput.maxPointers
                        ? t.pointers.length
                        : r.prevInput.maxPointers
                      : t.pointers.length),
                    (function (e, t) {
                      var r,
                        i,
                        n,
                        a,
                        o = e.lastInterval || t,
                        l = t.timeStamp - o.timeStamp;
                      if (
                        8 != t.eventType &&
                        (l > 25 || void 0 === o.velocity)
                      ) {
                        var s = t.deltaX - o.deltaX,
                          c = t.deltaY - o.deltaY,
                          u = Y(l, s, c);
                        ((i = u.x),
                          (n = u.y),
                          (r = d(u.x) > d(u.y) ? u.x : u.y),
                          (a = N(s, c)),
                          (e.lastInterval = t));
                      } else
                        ((r = o.velocity),
                          (i = o.velocityX),
                          (n = o.velocityY),
                          (a = o.direction));
                      ((t.velocity = r),
                        (t.velocityX = i),
                        (t.velocityY = n),
                        (t.direction = a));
                    })(r, t));
                  var p = e.element;
                  ($(t.srcEvent.target, p) && (p = t.srcEvent.target),
                    (t.target = p));
                })(e, r),
                e.emit("hammer.input", r),
                e.recognize(r),
                (e.session.prevInput = r));
            }
            function H(e) {
              for (var t = [], r = 0; r < e.pointers.length;)
                ((t[r] = {
                  clientX: c(e.pointers[r].clientX),
                  clientY: c(e.pointers[r].clientY),
                }),
                  r++);
              return {
                timeStamp: u(),
                pointers: t,
                center: z(t),
                deltaX: e.deltaX,
                deltaY: e.deltaY,
              };
            }
            function z(e) {
              var t = e.length;
              if (1 === t) return { x: c(e[0].clientX), y: c(e[0].clientY) };
              for (var r = 0, i = 0, n = 0; n < t;)
                ((r += e[n].clientX), (i += e[n].clientY), n++);
              return { x: c(r / t), y: c(i / t) };
            }
            function Y(e, t, r) {
              return { x: t / e || 0, y: r / e || 0 };
            }
            function N(e, t) {
              return e === t
                ? 1
                : d(e) >= d(t)
                  ? e < 0
                    ? 2
                    : 4
                  : t < 0
                    ? 8
                    : 16;
            }
            function Z(e, t, r) {
              r || (r = P);
              var i = t[r[0]] - e[r[0]],
                n = t[r[1]] - e[r[1]];
              return Math.sqrt(i * i + n * n);
            }
            function q(e, t, r) {
              r || (r = P);
              var i = t[r[0]] - e[r[0]],
                n = t[r[1]] - e[r[1]];
              return (180 * Math.atan2(n, i)) / Math.PI;
            }
            F.prototype = {
              handler: function () {},
              init: function () {
                (this.evEl && x(this.element, this.evEl, this.domHandler),
                  this.evTarget &&
                    x(this.target, this.evTarget, this.domHandler),
                  this.evWin &&
                    x(A(this.element), this.evWin, this.domHandler));
              },
              destroy: function () {
                (this.evEl && b(this.element, this.evEl, this.domHandler),
                  this.evTarget &&
                    b(this.target, this.evTarget, this.domHandler),
                  this.evWin &&
                    b(A(this.element), this.evWin, this.domHandler));
              },
            };
            var U = { mousedown: 1, mousemove: 2, mouseup: 4 };
            function R() {
              ((this.evEl = "mousedown"),
                (this.evWin = "mousemove mouseup"),
                (this.pressed = !1),
                F.apply(this, arguments));
            }
            v(R, F, {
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
            var G = {
                pointerdown: 1,
                pointermove: 2,
                pointerup: 4,
                pointercancel: 8,
                pointerout: 8,
              },
              W = { 2: "touch", 3: "pen", 4: "mouse", 5: "kinect" },
              X = "pointerdown",
              J = "pointermove pointerup pointercancel";
            function Q() {
              ((this.evEl = X),
                (this.evWin = J),
                F.apply(this, arguments),
                (this.store = this.manager.session.pointerEvents = []));
            }
            (n.MSPointerEvent &&
              !n.PointerEvent &&
              ((X = "MSPointerDown"),
              (J = "MSPointerMove MSPointerUp MSPointerCancel")),
              v(Q, F, {
                handler: function (e) {
                  var t = this.store,
                    r = !1,
                    i = e.type.toLowerCase().replace("ms", ""),
                    n = G[i],
                    a = W[e.pointerType] || e.pointerType,
                    o = "touch" == a,
                    l = M(t, e.pointerId, "pointerId");
                  (1 & n && (0 === e.button || o)
                    ? l < 0 && (t.push(e), (l = t.length - 1))
                    : 12 & n && (r = !0),
                    l < 0 ||
                      ((t[l] = e),
                      this.callback(this.manager, n, {
                        pointers: t,
                        changedPointers: [e],
                        pointerType: a,
                        srcEvent: e,
                      }),
                      r && t.splice(l, 1)));
                },
              }));
            var K = {
              touchstart: 1,
              touchmove: 2,
              touchend: 4,
              touchcancel: 8,
            };
            function ee() {
              ((this.evTarget = "touchstart"),
                (this.evWin = "touchstart touchmove touchend touchcancel"),
                (this.started = !1),
                F.apply(this, arguments));
            }
            function te(e, t) {
              var r = L(e.touches),
                i = L(e.changedTouches);
              return (12 & t && (r = D(r.concat(i), "identifier", !0)), [r, i]);
            }
            v(ee, F, {
              handler: function (e) {
                var t = K[e.type];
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
            function ie() {
              ((this.evTarget = "touchstart touchmove touchend touchcancel"),
                (this.targetIds = {}),
                F.apply(this, arguments));
            }
            function ne(e, t) {
              var r = L(e.touches),
                i = this.targetIds;
              if (3 & t && 1 === r.length)
                return ((i[r[0].identifier] = !0), [r, r]);
              var n,
                a,
                o = L(e.changedTouches),
                l = [],
                s = this.target;
              if (
                ((a = r.filter(function (e) {
                  return $(e.target, s);
                })),
                1 === t)
              )
                for (n = 0; n < a.length;) ((i[a[n].identifier] = !0), n++);
              for (n = 0; n < o.length;)
                (i[o[n].identifier] && l.push(o[n]),
                  12 & t && delete i[o[n].identifier],
                  n++);
              return l.length ? [D(a.concat(l), "identifier", !0), l] : void 0;
            }
            function ae() {
              F.apply(this, arguments);
              var e = y(this.handler, this);
              ((this.touch = new ie(this.manager, e)),
                (this.mouse = new R(this.manager, e)),
                (this.primaryTouch = null),
                (this.lastTouches = []));
            }
            function oe(e, t) {
              1 & e
                ? ((this.primaryTouch = t.changedPointers[0].identifier),
                  le.call(this, t))
                : 12 & e && le.call(this, t);
            }
            function le(e) {
              var t = e.changedPointers[0];
              if (t.identifier === this.primaryTouch) {
                var r = { x: t.clientX, y: t.clientY };
                this.lastTouches.push(r);
                var i = this.lastTouches;
                setTimeout(function () {
                  var e = i.indexOf(r);
                  e > -1 && i.splice(e, 1);
                }, 2500);
              }
            }
            function se(e) {
              for (
                var t = e.srcEvent.clientX, r = e.srcEvent.clientY, i = 0;
                i < this.lastTouches.length;
                i++
              ) {
                var n = this.lastTouches[i],
                  a = Math.abs(t - n.x),
                  o = Math.abs(r - n.y);
                if (a <= 25 && o <= 25) return !0;
              }
              return !1;
            }
            (v(ie, F, {
              handler: function (e) {
                var t = re[e.type],
                  r = ne.call(this, e, t);
                r &&
                  this.callback(this.manager, t, {
                    pointers: r[0],
                    changedPointers: r[1],
                    pointerType: "touch",
                    srcEvent: e,
                  });
              },
            }),
              v(ae, F, {
                handler: function (e, t, r) {
                  var i = "touch" == r.pointerType,
                    n = "mouse" == r.pointerType;
                  if (!(
                    n &&
                    r.sourceCapabilities &&
                    r.sourceCapabilities.firesTouchEvents
                  )) {
                    if (i) oe.call(this, t, r);
                    else if (n && se.call(this, r)) return;
                    this.callback(e, t, r);
                  }
                },
                destroy: function () {
                  (this.touch.destroy(), this.mouse.destroy());
                },
              }));
            var ce = S(s.style, "touchAction"),
              de = void 0 !== ce,
              ue = (function () {
                if (!de) return !1;
                var e = {},
                  t = n.CSS && n.CSS.supports;
                return (
                  [
                    "auto",
                    "manipulation",
                    "pan-y",
                    "pan-x",
                    "pan-x pan-y",
                    "none",
                  ].forEach(function (r) {
                    e[r] = !t || n.CSS.supports("touch-action", r);
                  }),
                  e
                );
              })();
            function fe(e, t) {
              ((this.manager = e), this.set(t));
            }
            function he(e) {
              ((this.options = o({}, this.defaults, e || {})),
                (this.id = T++),
                (this.manager = null),
                (this.options.enable = w(this.options.enable, !0)),
                (this.state = 1),
                (this.simultaneous = {}),
                (this.requireFail = []));
            }
            function pe(e) {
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
            function ge(e) {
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
            function _e(e, t) {
              var r = t.manager;
              return r ? r.get(e) : e;
            }
            function me() {
              he.apply(this, arguments);
            }
            function ve() {
              (me.apply(this, arguments), (this.pX = null), (this.pY = null));
            }
            function ye() {
              me.apply(this, arguments);
            }
            function Ce() {
              (he.apply(this, arguments),
                (this._timer = null),
                (this._input = null));
            }
            function we() {
              me.apply(this, arguments);
            }
            function xe() {
              me.apply(this, arguments);
            }
            function be() {
              (he.apply(this, arguments),
                (this.pTime = !1),
                (this.pCenter = !1),
                (this._timer = null),
                (this._input = null),
                (this.count = 0));
            }
            function $e(e, t) {
              return (
                ((t = t || {}).recognizers = w(
                  t.recognizers,
                  $e.defaults.preset,
                )),
                new Ee(e, t)
              );
            }
            function Ee(e, t) {
              var r;
              ((this.options = o({}, $e.defaults, t || {})),
                (this.options.inputTarget = this.options.inputTarget || e),
                (this.handlers = {}),
                (this.session = {}),
                (this.recognizers = []),
                (this.oldCssProps = {}),
                (this.element = e),
                (this.input = new (
                  (r = this).options.inputClass || (V ? Q : I ? ie : B ? ae : R)
                )(r, j)),
                (this.touchAction = new fe(this, this.options.touchAction)),
                ke(this, !0),
                p(
                  this.options.recognizers,
                  function (e) {
                    var t = this.add(new e[0](e[1]));
                    (e[2] && t.recognizeWith(e[2]),
                      e[3] && t.requireFailure(e[3]));
                  },
                  this,
                ));
            }
            function ke(e, t) {
              var r,
                i = e.element;
              i.style &&
                (p(e.options.cssProps, function (n, a) {
                  ((r = S(i.style, a)),
                    t
                      ? ((e.oldCssProps[r] = i.style[r]), (i.style[r] = n))
                      : (i.style[r] = e.oldCssProps[r] || ""));
                }),
                t || (e.oldCssProps = {}));
            }
            ((fe.prototype = {
              set: function (e) {
                ("compute" == e && (e = this.compute()),
                  de &&
                    this.manager.element.style &&
                    ue[e] &&
                    (this.manager.element.style[ce] = e),
                  (this.actions = e.toLowerCase().trim()));
              },
              update: function () {
                this.set(this.manager.options.touchAction);
              },
              compute: function () {
                var e = [];
                return (
                  p(this.manager.recognizers, function (t) {
                    C(t.options.enable, [t]) &&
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
                  var i = this.actions,
                    n = E(i, "none") && !ue.none,
                    a = E(i, "pan-y") && !ue["pan-y"],
                    o = E(i, "pan-x") && !ue["pan-x"];
                  if (n) {
                    var l = 1 === e.pointers.length,
                      s = e.distance < 2,
                      c = e.deltaTime < 250;
                    if (l && s && c) return;
                  }
                  if (!o || !a)
                    return n || (a && 6 & r) || (o && 24 & r)
                      ? this.preventSrc(t)
                      : void 0;
                }
              },
              preventSrc: function (e) {
                ((this.manager.session.prevented = !0), e.preventDefault());
              },
            }),
              (he.prototype = {
                defaults: {},
                set: function (e) {
                  return (
                    o(this.options, e),
                    this.manager && this.manager.touchAction.update(),
                    this
                  );
                },
                recognizeWith: function (e) {
                  if (h(e, "recognizeWith", this)) return this;
                  var t = this.simultaneous;
                  return (
                    t[(e = _e(e, this)).id] ||
                      ((t[e.id] = e), e.recognizeWith(this)),
                    this
                  );
                },
                dropRecognizeWith: function (e) {
                  return (
                    h(e, "dropRecognizeWith", this) ||
                      ((e = _e(e, this)), delete this.simultaneous[e.id]),
                    this
                  );
                },
                requireFailure: function (e) {
                  if (h(e, "requireFailure", this)) return this;
                  var t = this.requireFail;
                  return (
                    -1 === M(t, (e = _e(e, this))) &&
                      (t.push(e), e.requireFailure(this)),
                    this
                  );
                },
                dropRequireFailure: function (e) {
                  if (h(e, "dropRequireFailure", this)) return this;
                  e = _e(e, this);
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
                  function i(r) {
                    t.manager.emit(r, e);
                  }
                  (r < 8 && i(t.options.event + pe(r)),
                    i(t.options.event),
                    e.additionalEvent && i(e.additionalEvent),
                    r >= 8 && i(t.options.event + pe(r)));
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
                  var t = o({}, e);
                  if (!C(this.options.enable, [this, t]))
                    return (this.reset(), void (this.state = 32));
                  (56 & this.state && (this.state = 1),
                    (this.state = this.process(t)),
                    30 & this.state && this.tryEmit(t));
                },
                process: function (e) {},
                getTouchAction: function () {},
                reset: function () {},
              }),
              v(me, he, {
                defaults: { pointers: 1 },
                attrTest: function (e) {
                  var t = this.options.pointers;
                  return 0 === t || e.pointers.length === t;
                },
                process: function (e) {
                  var t = this.state,
                    r = e.eventType,
                    i = 6 & t,
                    n = this.attrTest(e);
                  return i && (8 & r || !n)
                    ? 16 | t
                    : i || n
                      ? 4 & r
                        ? 8 | t
                        : 2 & t
                          ? 4 | t
                          : 2
                      : 32;
                },
              }),
              v(ve, me, {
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
                    i = e.distance,
                    n = e.direction,
                    a = e.deltaX,
                    o = e.deltaY;
                  return (
                    n & t.direction ||
                      (6 & t.direction
                        ? ((n = 0 === a ? 1 : a < 0 ? 2 : 4),
                          (r = a != this.pX),
                          (i = Math.abs(e.deltaX)))
                        : ((n = 0 === o ? 1 : o < 0 ? 8 : 16),
                          (r = o != this.pY),
                          (i = Math.abs(e.deltaY)))),
                    (e.direction = n),
                    r && i > t.threshold && n & t.direction
                  );
                },
                attrTest: function (e) {
                  return (
                    me.prototype.attrTest.call(this, e) &&
                    (2 & this.state ||
                      (!(2 & this.state) && this.directionTest(e)))
                  );
                },
                emit: function (e) {
                  ((this.pX = e.deltaX), (this.pY = e.deltaY));
                  var t = ge(e.direction);
                  (t && (e.additionalEvent = this.options.event + t),
                    this._super.emit.call(this, e));
                },
              }),
              v(ye, me, {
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
              v(Ce, he, {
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
                    i = e.distance < t.threshold,
                    n = e.deltaTime > t.time;
                  if (((this._input = e), !i || !r || (12 & e.eventType && !n)))
                    this.reset();
                  else if (1 & e.eventType)
                    (this.reset(),
                      (this._timer = f(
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
                      : ((this._input.timeStamp = u()),
                        this.manager.emit(this.options.event, this._input)));
                },
              }),
              v(we, me, {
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
              v(xe, me, {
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
                      d(t) > this.options.velocity &&
                      4 & e.eventType
                  );
                },
                emit: function (e) {
                  var t = ge(e.offsetDirection);
                  (t && this.manager.emit(this.options.event + t, e),
                    this.manager.emit(this.options.event, e));
                },
              }),
              v(be, he, {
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
                    i = e.distance < t.threshold,
                    n = e.deltaTime < t.time;
                  if ((this.reset(), 1 & e.eventType && 0 === this.count))
                    return this.failTimeout();
                  if (i && n && r) {
                    if (4 != e.eventType) return this.failTimeout();
                    var a =
                        !this.pTime || e.timeStamp - this.pTime < t.interval,
                      o =
                        !this.pCenter ||
                        Z(this.pCenter, e.center) < t.posThreshold;
                    if (
                      ((this.pTime = e.timeStamp),
                      (this.pCenter = e.center),
                      o && a ? (this.count += 1) : (this.count = 1),
                      (this._input = e),
                      0 === this.count % t.taps)
                    )
                      return this.hasRequireFailures()
                        ? ((this._timer = f(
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
                    (this._timer = f(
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
              ($e.VERSION = "2.0.7"),
              ($e.defaults = {
                domEvents: !1,
                touchAction: "compute",
                enable: !0,
                inputTarget: null,
                inputClass: null,
                preset: [
                  [we, { enable: !1 }],
                  [ye, { enable: !1 }, ["rotate"]],
                  [xe, { direction: 6 }],
                  [ve, { direction: 6 }, ["swipe"]],
                  [be],
                  [be, { event: "doubletap", taps: 2 }, ["tap"]],
                  [Ce],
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
                    o(this.options, e),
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
                    var i = this.recognizers,
                      n = t.curRecognizer;
                    (!n || (n && 8 & n.state)) && (n = t.curRecognizer = null);
                    for (var a = 0; a < i.length;)
                      ((r = i[a]),
                        2 === t.stopped ||
                        (n && r != n && !r.canRecognizeWith(n))
                          ? r.reset()
                          : r.recognize(e),
                        !n && 14 & r.state && (n = t.curRecognizer = r),
                        a++);
                  }
                },
                get: function (e) {
                  if (e instanceof he) return e;
                  for (var t = this.recognizers, r = 0; r < t.length; r++)
                    if (t[r].options.event == e) return t[r];
                  return null;
                },
                add: function (e) {
                  if (h(e, "add", this)) return this;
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
                  if (h(e, "remove", this)) return this;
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
                      p(k(e), function (e) {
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
                      p(k(e), function (e) {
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
                    for (var i = 0; i < r.length;) (r[i](t), i++);
                  }
                },
                destroy: function () {
                  (this.element && ke(this, !1),
                    (this.handlers = {}),
                    (this.session = {}),
                    this.input.destroy(),
                    (this.element = null));
                },
              }),
              o($e, {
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
                Input: F,
                TouchAction: fe,
                TouchInput: ie,
                MouseInput: R,
                PointerEventInput: Q,
                TouchMouseInput: ae,
                SingleTouchInput: ee,
                Recognizer: he,
                AttrRecognizer: me,
                Tap: be,
                Pan: ve,
                Swipe: xe,
                Pinch: ye,
                Rotate: we,
                Press: Ce,
                on: x,
                off: b,
                each: p,
                merge: m,
                extend: _,
                assign: o,
                inherit: v,
                bindFn: y,
                prefixed: S,
              }),
              ((void 0 !== n
                ? n
                : "undefined" != typeof self
                  ? self
                  : {}
              ).Hammer = $e),
              void 0 ===
                (i = function () {
                  return $e;
                }.call(t, r, t, e)) || (e.exports = i));
          })(window, document);
        },
        function (e, t, r) {
          r.r(t);
          var i = r(0),
            n = r.n(i),
            a = ["swipe", "swipeleft", "swiperight", "swipeup", "swipedown"],
            o = function (e, t) {
              var r = new n.a(e);
              r.get("swipe").set(t);
              for (
                var i = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  o = 0,
                  l = a;
                o < l.length;
                o++
              )
                i(l[o]);
              return {
                update: function (e) {
                  r.get("swipe").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = a; e < t.length; e++) {
                    var i = t[e];
                    r.off(i);
                  }
                },
              };
            },
            l = [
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
            s = function (e, t) {
              var r = new n.a(e);
              r.get("pan").set(t);
              for (
                var i = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  a = 0,
                  o = l;
                a < o.length;
                a++
              )
                i(o[a]);
              return {
                update: function (e) {
                  r.get("pan").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = l; e < t.length; e++) {
                    var i = t[e];
                    r.off(i);
                  }
                },
              };
            },
            c = [
              "pinch",
              "pinchstart",
              "pinchmove",
              "pinchend",
              "pinchcancel",
              "pinchin",
              "pinchout",
            ],
            d = function (e, t) {
              var r = new n.a(e);
              r.get("pinch").set(t);
              for (
                var i = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  a = 0,
                  o = c;
                a < o.length;
                a++
              )
                i(o[a]);
              return {
                update: function (e) {
                  r.get("pinch").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = c; e < t.length; e++) {
                    var i = t[e];
                    r.off(i);
                  }
                },
              };
            },
            u = ["press", "pressup"],
            f = function (e, t) {
              var r = new n.a(e);
              r.get("press").set(t);
              for (
                var i = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  a = 0,
                  o = u;
                a < o.length;
                a++
              )
                i(o[a]);
              return {
                update: function (e) {
                  r.get("press").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = u; e < t.length; e++) {
                    var i = t[e];
                    r.off(i);
                  }
                },
              };
            },
            h = [
              "rotate",
              "rotatestart",
              "rotatemove",
              "rotateend",
              "rotatecancel",
            ],
            p = function (e, t) {
              var r = new n.a(e);
              r.get("rotate").set(t);
              for (
                var i = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  a = 0,
                  o = h;
                a < o.length;
                a++
              )
                i(o[a]);
              return {
                update: function (e) {
                  r.get("rotate").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = h; e < t.length; e++) {
                    var i = t[e];
                    r.off(i);
                  }
                },
              };
            },
            g = ["tap"],
            _ = function (e, t) {
              var r = new n.a(e);
              r.get("tap").set(t);
              for (
                var i = function (t) {
                    r.on(t, function (r) {
                      return e.dispatchEvent(new CustomEvent(t, { detail: r }));
                    });
                  },
                  a = 0,
                  o = g;
                a < o.length;
                a++
              )
                i(o[a]);
              return {
                update: function (e) {
                  r.get("tap").set(e);
                },
                destroy: function () {
                  for (var e = 0, t = g; e < t.length; e++) {
                    var i = t[e];
                    r.off(i);
                  }
                },
              };
            };
          (r.d(t, "Hammer", function () {
            return n.a;
          }),
            r.d(t, "swipe", function () {
              return o;
            }),
            r.d(t, "pan", function () {
              return s;
            }),
            r.d(t, "pinch", function () {
              return d;
            }),
            r.d(t, "press", function () {
              return f;
            }),
            r.d(t, "rotate", function () {
              return p;
            }),
            r.d(t, "tap", function () {
              return _;
            }),
            (t.default = {
              Hammer: n.a,
              swipe: o,
              pan: s,
              pinch: d,
              press: f,
              rotate: p,
              tap: _,
            }));
        },
      ])));
  });
  function Ki(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M9.05322 1.85345C9.46644 1.44389 9.48229 0.763396 9.08861 0.333512C8.69492 -0.0963722 8.0408 -0.112855 7.62757 0.296697C7.62757 0.296697 1.25083 6.71473 1.23344 6.73337C0.825924 7.17687 0.841165 7.88008 1.26749 8.30403L7.62752 14.7021C8.04008 15.1123 8.69424 15.097 9.08861 14.6678C9.48298 14.2386 9.46823 13.5581 9.05566 13.1478L3.84794 7.81838C3.67531 7.64172 3.67528 7.35955 3.84787 7.18285L9.05322 1.85345Z",
        ),
          Me(t, "class", "or-icon-arrowleft svelte-tnskst"),
          Me(t, "width", "15"),
          Me(t, "height", "15"),
          Me(t, "viewBox", "0 0 15 15"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function en(e) {
    return [];
  }
  class tn extends gt {
    constructor(e) {
      (super(), pt(this, e, en, Ki, J, {}));
    }
  }
  function rn(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M5.94678 13.1466C5.53356 13.5561 5.51771 14.2366 5.91139 14.6665C6.30508 15.0964 6.9592 15.1129 7.37243 14.7033C7.37243 14.7033 13.7492 8.28527 13.7666 8.26663C14.1741 7.82313 14.1588 7.11992 13.7325 6.69597L7.37249 0.297939C6.95992 -0.112331 6.30577 -0.0969855 5.91139 0.332213C5.51702 0.761411 5.53177 1.44194 5.94434 1.85221L11.1521 7.18162C11.3247 7.35828 11.3247 7.64045 11.1521 7.81715L5.94678 13.1466Z",
        ),
          Me(t, "class", "or-icon-arrowright svelte-dylw66"),
          Me(t, "width", "15"),
          Me(t, "height", "15"),
          Me(t, "viewBox", "0 0 15 15"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function nn(e) {
    return [];
  }
  class an extends gt {
    constructor(e) {
      (super(), pt(this, e, nn, rn, J, {}));
    }
  }
  function on(e, t, r) {
    const i = e.slice();
    return ((i[13] = t[r]), i);
  }
  function ln(e) {
    let t, r, i, n;
    return {
      c() {
        ((t = ye("div")), (r = ye("img")), (n = xe()), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Le(t);
        ((r = Te(i, "IMG", { src: !0, alt: !0, class: !0 })),
          (n = Ve(i)),
          i.forEach(me),
          this.h());
      },
      h() {
        (K(r.src, (i = fi("resources", e[13].url))) || Me(r, "src", i),
          Me(r, "alt", e[13].mid),
          Me(r, "class", "svelte-1v71lo5"),
          Me(t, "class", "svelte-1v71lo5"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r), ge(t, n));
      },
      p: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function sn(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m = e[3].title + "",
      v = (e[3].resources[e[2]]?.caption || "") + "",
      y =
        e[3].resources.length > 1 &&
        (function (e) {
          let t, r, i, n, a;
          return (
            (r = new tn({})),
            {
              c() {
                ((t = ye("button")), ct(r.$$.fragment), this.h());
              },
              l(e) {
                t = Te(e, "BUTTON", { class: !0 });
                var i = Le(t);
                (dt(r.$$.fragment, i), i.forEach(me), this.h());
              },
              h() {
                Me(
                  t,
                  "class",
                  "or-mediamodal-slideshow-arrow or-mediamodal-slideshow-arrow-left svelte-1v71lo5",
                );
              },
              m(o, l) {
                (_e(o, t, l),
                  ut(r, t, null),
                  (i = !0),
                  n || ((a = $e(t, "click", e[5])), (n = !0)));
              },
              p: U,
              i(e) {
                i || (lt(r.$$.fragment, e), (i = !0));
              },
              o(e) {
                (st(r.$$.fragment, e), (i = !1));
              },
              d(e) {
                (e && me(t), ft(r), (n = !1), a());
              },
            }
          );
        })(e),
      C = e[3].resources,
      w = [];
    for (let t = 0; t < C.length; t += 1) w[t] = ln(on(e, C, t));
    let x =
        e[3].resources.length > 1 &&
        (function (e) {
          let t, r, i, n, a;
          return (
            (r = new an({})),
            {
              c() {
                ((t = ye("button")), ct(r.$$.fragment), this.h());
              },
              l(e) {
                t = Te(e, "BUTTON", { class: !0 });
                var i = Le(t);
                (dt(r.$$.fragment, i), i.forEach(me), this.h());
              },
              h() {
                Me(
                  t,
                  "class",
                  "or-mediamodal-slideshow-arrow or-mediamodal-slideshow-arrow-right svelte-1v71lo5",
                );
              },
              m(o, l) {
                (_e(o, t, l),
                  ut(r, t, null),
                  (i = !0),
                  n || ((a = $e(t, "click", e[4])), (n = !0)));
              },
              p: U,
              i(e) {
                i || (lt(r.$$.fragment, e), (i = !0));
              },
              o(e) {
                (st(r.$$.fragment, e), (i = !1));
              },
              d(e) {
                (e && me(t), ft(r), (n = !1), a());
              },
            }
          );
        })(e),
      b =
        e[3].resources.length > 1 &&
        (function (e) {
          let t,
            r,
            i,
            n,
            a,
            o,
            l = e[2] + 1 + "",
            s = e[3].resources.length + "";
          return {
            c() {
              ((t = ye("div")),
                (r = we(l)),
                (i = xe()),
                (n = ye("span")),
                (a = we("/ ")),
                (o = we(s)),
                this.h());
            },
            l(e) {
              t = Te(e, "DIV", { class: !0 });
              var c = Le(t);
              ((r = Be(c, l)), (i = Ve(c)), (n = Te(c, "SPAN", { class: !0 })));
              var d = Le(n);
              ((a = Be(d, "/ ")),
                (o = Be(d, s)),
                d.forEach(me),
                c.forEach(me),
                this.h());
            },
            h() {
              (Me(n, "class", "svelte-1v71lo5"),
                Me(t, "class", "or-mediamodal-slideshow-total svelte-1v71lo5"));
            },
            m(e, l) {
              (_e(e, t, l), ge(t, r), ge(t, i), ge(t, n), ge(n, a), ge(n, o));
            },
            p(e, t) {
              4 & t && l !== (l = e[2] + 1 + "") && Ie(r, l);
            },
            d(e) {
              e && me(t);
            },
          };
        })(e);
    return {
      c() {
        ((t = ye("div")),
          (r = ye("p")),
          (i = we(m)),
          (n = xe()),
          y && y.c(),
          (a = xe()),
          (o = ye("div")));
        for (let e = 0; e < w.length; e += 1) w[e].c();
        ((s = xe()),
          x && x.c(),
          (c = xe()),
          (d = ye("div")),
          (u = ye("div")),
          (f = we(v)),
          (h = xe()),
          b && b.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var l = Le(t);
        r = Te(l, "P", { class: !0 });
        var p = Le(r);
        ((i = Be(p, m)),
          p.forEach(me),
          (n = Ve(l)),
          y && y.l(l),
          (a = Ve(l)),
          (o = Te(l, "DIV", { class: !0 })));
        var g = Le(o);
        for (let e = 0; e < w.length; e += 1) w[e].l(g);
        (g.forEach(me),
          (s = Ve(l)),
          x && x.l(l),
          (c = Ve(l)),
          (d = Te(l, "DIV", { class: !0 })));
        var _ = Le(d);
        u = Te(_, "DIV", { class: !0 });
        var C = Le(u);
        ((f = Be(C, v)),
          C.forEach(me),
          (h = Ve(_)),
          b && b.l(_),
          _.forEach(me),
          l.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "class", "or-mediamodal-slideshow-title svelte-1v71lo5"),
          Me(o, "class", "or-mediamodal-slideshow-container svelte-1v71lo5"),
          Qe(() => e[8].call(o)),
          Me(u, "class", "or-mediamodal-slideshow-caption svelte-1v71lo5"),
          Me(d, "class", "or-mediamodal-slideshow-toolbar svelte-1v71lo5"),
          Me(t, "class", "or-mediamodal-slideshow svelte-1v71lo5"));
      },
      m(m, v) {
        (_e(m, t, v),
          ge(t, r),
          ge(r, i),
          ge(t, n),
          y && y.m(t, null),
          ge(t, a),
          ge(t, o));
        for (let e = 0; e < w.length; e += 1) w[e] && w[e].m(o, null);
        ((l = Fe(o, e[8].bind(o))),
          e[9](o),
          ge(t, s),
          x && x.m(t, null),
          ge(t, c),
          ge(t, d),
          ge(d, u),
          ge(u, f),
          ge(d, h),
          b && b.m(d, null),
          (p = !0),
          g ||
            ((_ = [
              $e(o, "swipeleft", e[4]),
              $e(o, "swiperight", e[5]),
              ce(Qi.swipe.call(null, o)),
              $e(t, "click", ke(e[7])),
            ]),
            (g = !0)));
      },
      p(e, [t]) {
        if ((e[3].resources.length > 1 && y.p(e, t), 8 & t)) {
          let r;
          for (C = e[3].resources, r = 0; r < C.length; r += 1) {
            const i = on(e, C, r);
            w[r] ? w[r].p(i, t) : ((w[r] = ln(i)), w[r].c(), w[r].m(o, null));
          }
          for (; r < w.length; r += 1) w[r].d(1);
          w.length = C.length;
        }
        (e[3].resources.length > 1 && x.p(e, t),
          (!p || 4 & t) &&
            v !== (v = (e[3].resources[e[2]]?.caption || "") + "") &&
            Ie(f, v),
          e[3].resources.length > 1 && b.p(e, t));
      },
      i(e) {
        p || (lt(y), lt(x), (p = !0));
      },
      o(e) {
        (st(y), st(x), (p = !1));
      },
      d(r) {
        (r && me(t),
          y && y.d(),
          ve(w, r),
          l(),
          e[9](null),
          x && x.d(),
          b && b.d(),
          (g = !1),
          W(_));
      },
    };
  }
  function cn(e, t, r) {
    let i, n, a;
    (re(e, Rt, (e) => r(2, (i = e))), re(e, Ut, (e) => r(10, (n = e))));
    let o,
      l = 0;
    const s = n;
    function c(e = !1) {
      if (null == o ? void 0 : o.childNodes) {
        const t = xi(o, i).offsetLeft;
        o.scrollTo({
          left: t,
          behavior:
            e &&
            !Boolean(
              navigator.userAgent &&
              (navigator.userAgent.match(/(OS 15_).*?(Safari)/g) ||
                navigator.userAgent.match(/(OS 16_).*?(Safari)/g) ||
                navigator.userAgent.match(/(Version\/15).*?(Safari)/g) ||
                navigator.userAgent.match(/(Version\/16).*?(Safari)/g)),
            )
              ? "smooth"
              : "auto",
        });
      }
    }
    return (
      Ze(
        Rt.subscribe(() => {
          c(!0);
        }),
      ),
      (e.$$.update = () => {
        65 & e.$$.dirty && (a !== l && c(), r(6, (l = a)));
      }),
      [
        a,
        o,
        i,
        s,
        function () {
          se(Rt, (i = i + 1 <= s.resources.length - 1 ? i + 1 : 0), i);
        },
        function () {
          se(Rt, (i = i - 1 >= 0 ? i - 1 : s.resources.length - 1), i);
        },
        l,
        function (t) {
          qe.call(this, e, t);
        },
        function () {
          ((a = this.clientWidth), r(0, a));
        },
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((o = e), r(1, o));
          });
        },
      ]
    );
  }
  class dn extends gt {
    constructor(e) {
      (super(), pt(this, e, cn, sn, J, {}));
    }
  }
  function un(e) {
    let t;
    function r(e, t) {
      return "video" === e[0].type
        ? hn
        : "html5" === e[0].type ||
            "video-dailymotion" === e[0].type ||
            "video-youtube" === e[0].type
          ? fn
          : void 0;
    }
    let i = r(e),
      n = i && i(e);
    return {
      c() {
        (n && n.c(), (t = be()));
      },
      l(e) {
        (n && n.l(e), (t = be()));
      },
      m(e, r) {
        (n && n.m(e, r), _e(e, t, r));
      },
      p(e, a) {
        i === (i = r(e)) && n
          ? n.p(e, a)
          : (n && n.d(1), (n = i && i(e)), n && (n.c(), n.m(t.parentNode, t)));
      },
      d(e) {
        (n && n.d(e), e && me(t));
      },
    };
  }
  function fn(e) {
    let t, r;
    return {
      c() {
        ((t = ye("iframe")), this.h());
      },
      l(e) {
        ((t = Te(e, "IFRAME", { title: !0, src: !0, class: !0 })),
          Le(t).forEach(me),
          this.h());
      },
      h() {
        (Me(t, "title", "Media"),
          K(t.src, (r = e[1])) || Me(t, "src", r),
          (t.allowFullscreen = !0),
          Me(t, "class", "svelte-11ocyqm"));
      },
      m(e, r) {
        _e(e, t, r);
      },
      p: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function hn(e) {
    let t, r;
    return {
      c() {
        ((t = ye("video")), this.h());
      },
      l(e) {
        ((t = Te(e, "VIDEO", {
          controlslist: !0,
          preload: !0,
          src: !0,
          class: !0,
        })),
          Le(t).forEach(me),
          this.h());
      },
      h() {
        ((t.autoplay = !0),
          (t.controls = !0),
          Me(t, "controlslist", "nodownload"),
          Me(t, "preload", "auto"),
          K(t.src, (r = e[1])) || Me(t, "src", r),
          Me(t, "class", "svelte-11ocyqm"));
      },
      m(e, r) {
        _e(e, t, r);
      },
      p: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function pn(e) {
    let t,
      r,
      i,
      n = e[0] && un(e);
    return {
      c() {
        ((t = ye("div")), n && n.c(), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var r = Le(t);
        (n && n.l(r), r.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "or-mediamodal-video svelte-11ocyqm");
      },
      m(a, o) {
        (_e(a, t, o),
          n && n.m(t, null),
          r || ((i = $e(t, "click", ke(e[2]))), (r = !0)));
      },
      p(e, [r]) {
        e[0]
          ? n
            ? n.p(e, r)
            : ((n = un(e)), n.c(), n.m(t, null))
          : n && (n.d(1), (n = null));
      },
      i: U,
      o: U,
      d(e) {
        (e && me(t), n && n.d(), (r = !1), i());
      },
    };
  }
  function gn(e, t, r) {
    let i;
    re(e, Ut, (e) => r(0, (i = e)));
    const n = _i();
    return [
      i,
      n,
      function (t) {
        qe.call(this, e, t);
      },
    ];
  }
  class _n extends gt {
    constructor(e) {
      (super(), pt(this, e, gn, pn, J, {}));
    }
  }
  function mn(e) {
    let t, r, i, n, a;
    const o = [wn, Cn, yn, vn],
      l = [];
    function s(e, r) {
      return (
        1 & r && (t = null),
        "audio" === e[0].type
          ? 0
          : "html5" === e[0].type
            ? 1
            : "slideshow" === e[0].type
              ? 2
              : (null == t && (t = !!e[0].type.match(/video/g)), t ? 3 : -1)
      );
    }
    return (
      ~(r = s(e, -1)) && (i = l[r] = o[r](e)),
      {
        c() {
          (i && i.c(), (n = be()));
        },
        l(e) {
          (i && i.l(e), (n = be()));
        },
        m(e, t) {
          (~r && l[r].m(e, t), _e(e, n, t), (a = !0));
        },
        p(e, t) {
          let a = r;
          ((r = s(e, t)),
            r !== a &&
              (i &&
                (at(),
                st(l[a], 1, 1, () => {
                  l[a] = null;
                }),
                ot()),
              ~r
                ? ((i = l[r]),
                  i || ((i = l[r] = o[r](e)), i.c()),
                  lt(i, 1),
                  i.m(n.parentNode, n))
                : (i = null)));
        },
        i(e) {
          a || (lt(i), (a = !0));
        },
        o(e) {
          (st(i), (a = !1));
        },
        d(e) {
          (~r && l[r].d(e), e && me(n));
        },
      }
    );
  }
  function vn(e) {
    let t, r;
    return (
      (t = new _n({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function yn(e) {
    let t, r;
    return (
      (t = new dn({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Cn(e) {
    let t, r;
    return (
      (t = new Ji({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function wn(e) {
    let t, r;
    return (
      (t = new Gi({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function xn(e) {
    let t, r, i, n, a, o, l;
    i = new vr({});
    let s = e[0] && mn(e);
    return {
      c() {
        ((t = ye("div")),
          (r = ye("button")),
          ct(i.$$.fragment),
          (n = xe()),
          s && s.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var a = Le(t);
        r = Te(a, "BUTTON", { class: !0 });
        var o = Le(r);
        (dt(i.$$.fragment, o),
          o.forEach(me),
          (n = Ve(a)),
          s && s.l(a),
          a.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "class", "or-mediamodal-close svelte-1vimufd"),
          Me(t, "class", "or-mediamodal-backdrop svelte-1vimufd"));
      },
      m(c, d) {
        (_e(c, t, d),
          ge(t, r),
          ut(i, r, null),
          ge(t, n),
          s && s.m(t, null),
          (a = !0),
          o || ((l = [$e(r, "click", e[1]), $e(t, "click", e[1])]), (o = !0)));
      },
      p(e, [r]) {
        e[0]
          ? s
            ? (s.p(e, r), 1 & r && lt(s, 1))
            : ((s = mn(e)), s.c(), lt(s, 1), s.m(t, null))
          : s &&
            (at(),
            st(s, 1, 1, () => {
              s = null;
            }),
            ot());
      },
      i(e) {
        a || (lt(i.$$.fragment, e), lt(s), (a = !0));
      },
      o(e) {
        (st(i.$$.fragment, e), st(s), (a = !1));
      },
      d(e) {
        (e && me(t), ft(i), s && s.d(), (o = !1), W(l));
      },
    };
  }
  function bn(e, t, r) {
    let i, n;
    return (
      re(e, Rt, (e) => r(2, (i = e))),
      re(e, Ut, (e) => r(0, (n = e))),
      [
        n,
        function () {
          (se(Ut, (n = void 0), n), se(Rt, (i = 0), i));
        },
      ]
    );
  }
  class $n extends gt {
    constructor(e) {
      (super(), pt(this, e, bn, xn, J, {}));
    }
  }
  function En(e, t, r) {
    const i = e.slice();
    return ((i[13] = t[r]), i);
  }
  function kn(e, t, r) {
    const i = e.slice();
    return ((i[13] = t[r]), i);
  }
  function Mn(e) {
    let t,
      r = e[4] && Ln(e);
    return {
      c() {
        ((t = ye("div")), r && r.c(), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Le(t);
        (r && r.l(i), i.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "or-tiles svelte-ogopjm");
      },
      m(i, n) {
        (_e(i, t, n), r && r.m(t, null), e[10](t));
      },
      p(e, i) {
        e[4]
          ? r
            ? r.p(e, i)
            : ((r = Ln(e)), r.c(), r.m(t, null))
          : r && (r.d(1), (r = null));
      },
      d(i) {
        (i && me(t), r && r.d(), e[10](null));
      },
    };
  }
  function Ln(e) {
    let t;
    function r(e, t) {
      return "div" === e[1] ? Sn : "img" === e[1] ? Dn : void 0;
    }
    let i = r(e),
      n = i && i(e);
    return {
      c() {
        (n && n.c(), (t = be()));
      },
      l(e) {
        (n && n.l(e), (t = be()));
      },
      m(e, r) {
        (n && n.m(e, r), _e(e, t, r));
      },
      p(e, a) {
        i === (i = r(e)) && n
          ? n.p(e, a)
          : (n && n.d(1), (n = i && i(e)), n && (n.c(), n.m(t.parentNode, t)));
      },
      d(e) {
        (n && n.d(e), e && me(t));
      },
    };
  }
  function Dn(e) {
    let t,
      r = e[5],
      i = [];
    for (let t = 0; t < r.length; t += 1) i[t] = Tn(En(e, r, t));
    return {
      c() {
        for (let e = 0; e < i.length; e += 1) i[e].c();
        t = be();
      },
      l(e) {
        for (let t = 0; t < i.length; t += 1) i[t].l(e);
        t = be();
      },
      m(e, r) {
        for (let t = 0; t < i.length; t += 1) i[t] && i[t].m(e, r);
        _e(e, t, r);
      },
      p(e, n) {
        if (32 & n) {
          let a;
          for (r = e[5], a = 0; a < r.length; a += 1) {
            const o = En(e, r, a);
            i[a]
              ? i[a].p(o, n)
              : ((i[a] = Tn(o)), i[a].c(), i[a].m(t.parentNode, t));
          }
          for (; a < i.length; a += 1) i[a].d(1);
          i.length = r.length;
        }
      },
      d(e) {
        (ve(i, e), e && me(t));
      },
    };
  }
  function Sn(e) {
    let t,
      r = e[5],
      i = [];
    for (let t = 0; t < r.length; t += 1) i[t] = An(kn(e, r, t));
    return {
      c() {
        for (let e = 0; e < i.length; e += 1) i[e].c();
        t = be();
      },
      l(e) {
        for (let t = 0; t < i.length; t += 1) i[t].l(e);
        t = be();
      },
      m(e, r) {
        for (let t = 0; t < i.length; t += 1) i[t] && i[t].m(e, r);
        _e(e, t, r);
      },
      p(e, n) {
        if (40 & n) {
          let a;
          for (r = e[5], a = 0; a < r.length; a += 1) {
            const o = kn(e, r, a);
            i[a]
              ? i[a].p(o, n)
              : ((i[a] = An(o)), i[a].c(), i[a].m(t.parentNode, t));
          }
          for (; a < i.length; a += 1) i[a].d(1);
          i.length = r.length;
        }
      },
      d(e) {
        (ve(i, e), e && me(t));
      },
    };
  }
  function Tn(e) {
    let t, r, i;
    return {
      c() {
        ((t = ye("img")), this.h());
      },
      l(e) {
        ((t = Te(e, "IMG", { src: !0, class: !0, alt: !0, style: !0 })),
          this.h());
      },
      h() {
        (K(t.src, (r = e[13].src)) || Me(t, "src", r),
          Me(t, "class", "or-tile svelte-ogopjm"),
          Me(t, "alt", ""),
          Me(t, "style", (i = e[13].transform)));
      },
      m(e, r) {
        _e(e, t, r);
      },
      p(e, n) {
        (32 & n && !K(t.src, (r = e[13].src)) && Me(t, "src", r),
          32 & n && i !== (i = e[13].transform) && Me(t, "style", i));
      },
      d(e) {
        e && me(t);
      },
    };
  }
  function An(e) {
    let t, r;
    return {
      c() {
        ((t = ye("div")), this.h());
      },
      l(e) {
        ((t = Te(e, "DIV", { class: !0, style: !0 })),
          Le(t).forEach(me),
          this.h());
      },
      h() {
        (Me(t, "class", "or-tile svelte-ogopjm"),
          Me(
            t,
            "style",
            (r = e[3]
              ? `background-image: url(${e[13].src}); ${e[13].transform}`
              : ""),
          ));
      },
      m(e, r) {
        _e(e, t, r);
      },
      p(e, i) {
        40 & i &&
          r !==
            (r = e[3]
              ? `background-image: url(${e[13].src}); ${e[13].transform}`
              : "") &&
          Me(t, "style", r);
      },
      d(e) {
        e && me(t);
      },
    };
  }
  function Bn(e) {
    let t,
      r = e[0].hd && Mn(e);
    return {
      c() {
        (r && r.c(), (t = be()));
      },
      l(e) {
        (r && r.l(e), (t = be()));
      },
      m(e, i) {
        (r && r.m(e, i), _e(e, t, i));
      },
      p(e, [i]) {
        e[0].hd
          ? r
            ? r.p(e, i)
            : ((r = Mn(e)), r.c(), r.m(t.parentNode, t))
          : r && (r.d(1), (r = null));
      },
      i: U,
      o: U,
      d(e) {
        (r && r.d(e), e && me(t));
      },
    };
  }
  function Vn(e, t, r) {
    let i, n;
    (re(e, Dt, (e) => r(8, (i = e))), re(e, At, (e) => r(9, (n = e))));
    let a,
      { page: o } = t,
      { pageWidth: l } = t,
      { pageHeight: s } = t,
      { tilesType: c } = t,
      d = Ir(o.number - 1, 2),
      u = Ir(o.number - 1, 3),
      f = [];
    function h() {
      if ((r(5, (f = [])), o.hd))
        for (let e = 0; e < o.hd.tile_col_count; e += 1)
          for (let t = 0; t < o.hd.tile_row_count; t += 1) {
            const r = `tile0${e}x0${t}.jpeg`;
            let i = `${o.hd.path}/${r}`;
            1 === o.hd.tile_col_count &&
              1 === o.hd.tile_row_count &&
              (i = o.hd.path);
            let n = "";
            (o.hd.transformations &&
              o.hd.transformations[r] &&
              ((n += `transform: rotate(${90 * o.hd.transformations[r][0]}deg)`),
              o.hd.transformations[r][1] && (n += " scale(1, -1)")),
              (o.hd.transformations && !o.hd.transformations[r]) ||
                f.push({ column: e, row: t, src: i, transform: n }));
          }
    }
    function p() {
      f.forEach((e, t) => {
        if (o.hd && (null == a ? void 0 : a.childNodes.length) > 0) {
          let r =
              o.hd.tile_width * (e.column + 1) > o.hd.width
                ? o.hd.width - o.hd.tile_width * e.column
                : o.hd.tile_width,
            i =
              o.hd.tile_height * (e.row + 1) > o.hd.height
                ? o.hd.height - o.hd.tile_height * e.row
                : o.hd.tile_height;
          ((r = Math.round((r / o.hd.width) * l)),
            (i = Math.round((i / o.hd.height) * s)));
          const n = xi(a, t);
          ((n.style.top =
            e.row * Math.round((o.hd.tile_height / o.hd.height) * s) + "px"),
            (n.style.left =
              e.column * Math.round((o.hd.tile_width / o.hd.width) * l) + "px"),
            (n.style.width = `${r}px`),
            (n.style.height = `${i}px`));
        }
      });
    }
    return (
      h(),
      (e.$$set = (e) => {
        ("page" in e && r(0, (o = e.page)),
          "pageWidth" in e && r(6, (l = e.pageWidth)),
          "pageHeight" in e && r(7, (s = e.pageHeight)),
          "tilesType" in e && r(1, (c = e.tilesType)));
      }),
      (e.$$.update = () => {
        973 & e.$$.dirty &&
          (h(),
          (l || s || a || i) &&
            (r(3, (d = Ir(o.number - 1, 2))),
            r(4, (u = Ir(o.number - 1, 3))),
            o.hd && d && setTimeout(p, 1)));
      }),
      [
        o,
        c,
        a,
        d,
        u,
        f,
        l,
        s,
        i,
        n,
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((a = e), r(2, a));
          });
        },
      ]
    );
  }
  class In extends gt {
    constructor(e) {
      (super(),
        pt(this, e, Vn, Bn, J, {
          page: 0,
          pageWidth: 6,
          pageHeight: 7,
          tilesType: 1,
        }));
    }
  }
  function Pn(e) {
    let t,
      r,
      i = e[1].watermark.text + "";
    return {
      c() {
        ((t = ye("div")), (r = we(i)), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var n = Le(t);
        ((r = Be(n, i)), n.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "or-wk svelte-wv9ut9");
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p(e, t) {
        2 & t && i !== (i = e[1].watermark.text + "") && Ie(r, i);
      },
      d(e) {
        e && me(t);
      },
    };
  }
  function On(e) {
    let t,
      r = e[0] && Pn(e);
    return {
      c() {
        (r && r.c(), (t = be()));
      },
      l(e) {
        (r && r.l(e), (t = be()));
      },
      m(e, i) {
        (r && r.m(e, i), _e(e, t, i));
      },
      p(e, [i]) {
        e[0]
          ? r
            ? r.p(e, i)
            : ((r = Pn(e)), r.c(), r.m(t.parentNode, t))
          : r && (r.d(1), (r = null));
      },
      i: U,
      o: U,
      d(e) {
        (r && r.d(e), e && me(t));
      },
    };
  }
  function Fn(e, t, r) {
    let i, n;
    (re(e, At, (e) => r(3, (i = e))), re(e, Lt, (e) => r(1, (n = e))));
    let { page: a } = t,
      o = !1;
    const l = Math.floor(i.pages.length / 10) + 1,
      s = Math.floor(i.pages.length / l);
    return (
      n.watermark.enabled &&
        i.pages.length > 10 &&
        (o = (a - Math.floor(s / 2)) % s === 0),
      (e.$$set = (e) => {
        "page" in e && r(2, (a = e.page));
      }),
      [o, n, a]
    );
  }
  class jn extends gt {
    constructor(e) {
      (super(), pt(this, e, Fn, On, J, { page: 2 }));
    }
  }
  function Hn(e, t, r) {
    const i = e.slice();
    return ((i[9] = t[r]), (i[11] = r), i);
  }
  function zn(e) {
    let t, r, i, n, a, o, l, s, c, d, u;
    return (
      (l = new In({
        props: {
          page: e[9],
          pageWidth: e[0],
          pageHeight: e[1],
          tilesType: "img",
        },
      })),
      (c = new jn({ props: { page: e[9].number } })),
      {
        c() {
          ((t = ye("div")),
            (r = ye("div")),
            (i = ye("img")),
            (o = xe()),
            ct(l.$$.fragment),
            (s = xe()),
            ct(c.$$.fragment),
            (d = xe()),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0, style: !0 });
          var n = Le(t);
          r = Te(n, "DIV", { class: !0 });
          var a = Le(r);
          ((i = Te(a, "IMG", { src: !0, alt: !0, style: !0 })),
            (o = Ve(a)),
            dt(l.$$.fragment, a),
            (s = Ve(a)),
            dt(c.$$.fragment, a),
            a.forEach(me),
            (d = Ve(n)),
            n.forEach(me),
            this.h());
        },
        h() {
          (K(i.src, (n = e[9].ld.img)) || Me(i, "src", n),
            Me(i, "alt", ""),
            Me(i, "style", (a = `width: ${e[0]}px; height: ${e[1]}px`)),
            Me(r, "class", "or-printareapages-page-content"),
            Me(t, "class", "or-printareapages-page"),
            Me(t, "style", e[11] > 0 ? "page-break-before: always;" : ""));
        },
        m(e, n) {
          (_e(e, t, n),
            ge(t, r),
            ge(r, i),
            ge(r, o),
            ut(l, r, null),
            ge(r, s),
            ut(c, r, null),
            ge(t, d),
            (u = !0));
        },
        p(e, t) {
          (!u ||
            (3 & t && a !== (a = `width: ${e[0]}px; height: ${e[1]}px`))) &&
            Me(i, "style", a);
          const r = {};
          (1 & t && (r.pageWidth = e[0]),
            2 & t && (r.pageHeight = e[1]),
            l.$set(r));
        },
        i(e) {
          u || (lt(l.$$.fragment, e), lt(c.$$.fragment, e), (u = !0));
        },
        o(e) {
          (st(l.$$.fragment, e), st(c.$$.fragment, e), (u = !1));
        },
        d(e) {
          (e && me(t), ft(l), ft(c));
        },
      }
    );
  }
  function Yn(e) {
    let t,
      r,
      i = e[2],
      n = [];
    for (let t = 0; t < i.length; t += 1) n[t] = zn(Hn(e, i, t));
    const a = (e) =>
      st(n[e], 1, 1, () => {
        n[e] = null;
      });
    return {
      c() {
        t = ye("div");
        for (let e = 0; e < n.length; e += 1) n[e].c();
        this.h();
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var r = Le(t);
        for (let e = 0; e < n.length; e += 1) n[e].l(r);
        (r.forEach(me), this.h());
      },
      h() {
        (Me(t, "class", "or-printareapages"),
          je(t, "or-printareapages-safari", Ci));
      },
      m(e, i) {
        _e(e, t, i);
        for (let e = 0; e < n.length; e += 1) n[e] && n[e].m(t, null);
        r = !0;
      },
      p(e, [r]) {
        if (7 & r) {
          let o;
          for (i = e[2], o = 0; o < i.length; o += 1) {
            const a = Hn(e, i, o);
            n[o]
              ? (n[o].p(a, r), lt(n[o], 1))
              : ((n[o] = zn(a)), n[o].c(), lt(n[o], 1), n[o].m(t, null));
          }
          for (at(), o = i.length; o < n.length; o += 1) a(o);
          ot();
        }
      },
      i(e) {
        if (!r) {
          for (let e = 0; e < i.length; e += 1) lt(n[e]);
          r = !0;
        }
      },
      o(e) {
        n = n.filter(Boolean);
        for (let e = 0; e < n.length; e += 1) st(n[e]);
        r = !1;
      },
      d(e) {
        (e && me(t), ve(n, e));
      },
    };
  }
  const Nn = 3.77952380952381;
  function Zn(e, t, r) {
    let i, n;
    (re(e, Dt, (e) => r(3, (i = e))), re(e, At, (e) => r(4, (n = e))));
    const a = [],
      o = (Ci() ? 280 : 297) * Nn;
    n.pages.forEach((e) => {
      (e.number - 1 === i || (mi() && e.number === i)) && a.push(e);
    });
    const l = a[0].ld.width / a[0].ld.height,
      s = a[0].ld.height / a[0].ld.width;
    let c = 0,
      d = 0;
    return (
      793.7 - l > o - s
        ? ((c = Math.min(793.7, a[0].ld.width)), (d = c * s))
        : ((d = Math.min(o, a[0].ld.height)), (c = d * l)),
      [c, d, a]
    );
  }
  class qn extends gt {
    constructor(e) {
      (super(), pt(this, e, Zn, Yn, J, {}));
    }
  }
  async function Un() {
    const e = await (async function () {
      const e = te(Lt),
        t = te(Dt);
      if (!e.print.page) return !1;
      if ("function" == typeof e.print.pageCheck) {
        const r = { currentPage: t, isDoublePage: mi() },
          i = await e.print.pageCheck(r);
        return (
          i.enabled || ar.set({ open: !0, type: "error", text: i.message }),
          i.enabled
        );
      }
      return !0;
    })();
    Ht.set(e);
  }
  function Rn() {
    Ht.set(!1);
  }
  function Gn(e) {
    let t, r, i;
    return (
      (r = new qn({})),
      {
        c() {
          ((t = ye("div")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          Me(t, "class", "or-print-area svelte-103mlq6");
        },
        m(n, a) {
          (_e(n, t, a), ut(r, t, null), e[1](t), (i = !0));
        },
        p: U,
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(i) {
          (i && me(t), ft(r), e[1](null));
        },
      }
    );
  }
  function Wn(e, t, r) {
    let i;
    return (
      Ne(() => {
        const e = window.innerWidth / 2,
          t = window.innerHeight / 1.5,
          r = [
            `width=${e}`,
            `height=${t}`,
            "top=" +
              (window.top
                ? window.top.outerHeight / 2 + window.top.screenY - t / 2
                : 0),
            "left=" +
              (window.top
                ? window.top.outerWidth / 2 + window.top.screenX - e / 2
                : 0),
          ],
          n = window.open("about:blank", "_blank", r.join(", "));
        if (n) {
          (setTimeout(() => {
            n.document.write(
              `\n          <html>\n            <head>\n              <style>\n                .or-printareapages .or-printareapages-page {\n                  position: relative;\n                  width: 210mm;\n                  height: 297mm;\n                }\n\n                .or-printareapages.or-printareapages-safari .or-printareapages-page {\n                  height: 280mm;\n                }\n\n                .or-printareapages .or-printareapages-page .or-printareapages-page-content {\n                  height: 100%;\n                }\n\n                .or-printareapages .or-printareapages-page .or-printareapages-page-content .or-tiles {\n                  position: absolute;\n                  top: 0;\n                  left: 0;\n                  width: 100%;\n                  height: 100%;\n                }\n\n                .or-printareapages .or-printareapages-page .or-printareapages-page-content .or-tiles .or-tile {\n                  position: absolute;\n                  transform-origin: center;\n                  background-size: 100% 100%;\n                }\n\n                .or-printareapages .or-printareapages-page .or-printareapages-page-content .or-wk {\n                  position: absolute;\n                  top: 0;\n                  color: #f3f4f6;\n                  font-size: 12px;\n                }</style>\n            </head>\n            <body>${i.outerHTML}</body>\n          </html>\n        `,
            );
            const e = n.document.getElementsByTagName("img").length;
            let t = 0;
            [...n.document.getElementsByTagName("img")].forEach((r) => {
              ["error", "load"].forEach((i) =>
                r.addEventListener(i, () => {
                  ((t += 1),
                    t === e &&
                      ((n.onfocus = () => {
                        (n.close(), Rn());
                      }),
                      n.print()));
                }),
              );
            });
          }, 1),
            n.focus());
          const e = setInterval(() => {
            n.closed && (clearInterval(e), Rn());
          }, 500);
        }
      }),
      [
        i,
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((i = e), r(0, i));
          });
        },
      ]
    );
  }
  class Xn extends gt {
    constructor(e) {
      (super(), pt(this, e, Wn, Gn, J, {}));
    }
  }
  function Jn(e) {
    const t = te(Lt);
    t.cgsInstance.triggers.send(e, t.onTrigger);
  }
  function Qn() {
    const e = te(nr);
    return {
      id: String(e.issueId),
      title: e.publicationTitle,
      publicationId: String(e.publicationId),
    };
  }
  function Kn(e) {
    const t = te(At).articles[e];
    return t && { id: e, title: t.title, publicationId: t.publicationId };
  }
  let ea = [];
  function ta(e) {
    const t = Kn(e);
    t && Jn({ type: "article.close", article: t });
  }
  function ra(e, t) {
    const r = Kn(e);
    r &&
      Jn({ type: t ? "article.unfavorite" : "article.favorite", article: r });
  }
  function ia(e) {
    Jn({ type: "issue.share", issue: Qn(), platform: e });
  }
  function na(e) {
    let t, r;
    return {
      c() {
        ((t = ye("div")), (r = ye("div")), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Le(t);
        ((r = Te(i, "DIV", { class: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "class", "or-article svelte-svvx8p"),
          Me(t, "class", "or-article-container svelte-svvx8p"));
      },
      m(i, n) {
        (_e(i, t, n), ge(t, r), e[5](r), e[6](t));
      },
      p: U,
      i: U,
      o: U,
      d(r) {
        (r && me(t), e[5](null), e[6](null));
      },
    };
  }
  function aa(e, t, r) {
    let n, a, o, l, s, c, d, u, f, h;
    (re(e, nr, (e) => r(3, (n = e))),
      re(e, Lt, (e) => r(4, (a = e))),
      re(e, Ct, (e) => r(7, (o = e))),
      re(e, Et, (e) => r(8, (l = e))),
      re(e, vt, (e) => r(9, (s = e))),
      re(e, Bt, (e) => r(10, (c = e))),
      re(e, At, (e) => r(11, (d = e))),
      re(e, ir, (e) => r(12, (u = e))));
    let p = "";
    function g() {
      const e = o;
      (se(Ct, (o = void 0), o), ta(e));
    }
    function _() {
      if ("function" == typeof a.bookmarkArticle.set) {
        if (a.bookmarkArticle.set(o)) return (Et.set([...l, o]), !0);
      }
      return !1;
    }
    function m() {
      if ("function" == typeof a.bookmarkArticle.unset) {
        if (a.bookmarkArticle.unset(o)) {
          const e = l.filter((e) => e !== o);
          return (Et.set(e), !0);
        }
      }
      return !1;
    }
    function v() {
      const e = c.length > 0 ? c : d.articles;
      return Object.values(e).reduce((e, t) => (e.push(t.id), e), []);
    }
    function y(e) {
      se(ir, (u = e), u);
    }
    return (
      Ne(() => {
        if (o) {
          const e = v();
          i.default.init({
            target: h,
            container: f,
            cgsInstance: a.cgsInstance,
            language: a.language,
            isFromSmartReader: !0,
            fallbackPublicationLogo: `${!a.logo || a.logo.match(/^http/g) || a.logo.match(/^https/g) ? "" : `${window.location.origin}/`}${a.logo}`,
            fallbackPublicationTitle: d.title,
            fallbackPublicationReleaseDate: d.date,
            articleIds: e,
            forceTemplate: a.articles.forceTemplate,
            allowTextSelection: a.articles.allowTextSelection,
            croppedImages: a.articles.croppedImages,
            startArticle: o,
            resources: d.resources,
            isSearch: c.length > 0,
            ambient: {
              enabled: a.ambientArticle.enabled,
              default: a.ambientArticle.default,
              force: a.ambient.enabled ? s : void 0,
              callback: (e) =>
                (function (e) {
                  a.ambient.enabled && pi(e);
                })(e),
            },
            bookmark: {
              enabled: a.bookmarkArticle.enabled,
              bookmarkedArticles: l,
              set: _,
              unset: m,
            },
            print: { enabled: a.print.article },
            share: {
              enabled: a.shareArticle.enabled,
              default: a.shareArticle.default,
              baseUrl: a.shareArticle.baseUrl,
              platforms: a.share.platforms,
              imagePlaceholder: a.shareArticle.imagePlaceholder,
            },
            textToSpeech: { enabled: a.textToSpeech.enabled, portal: y },
            imagesEndpoint: fi("images"),
            closeButton: g,
            onArticleMounted: (e) => {
              se(Ct, (o = e), o);
            },
            onTrigger: a.onTrigger,
          });
        }
        r(2, (p = n.ticket));
      }),
      Ze(() => {
        i.default.destroy();
      }),
      (e.$$.update = () => {
        if (28 & e.$$.dirty && a.renewTicket.enabled && p && n.ticket !== p) {
          const e = v();
          (i.default.updateArticles(e), r(2, (p = n.ticket)));
        }
      }),
      [
        f,
        h,
        p,
        n,
        a,
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((h = e), r(1, h));
          });
        },
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((f = e), r(0, f));
          });
        },
      ]
    );
  }
  class oa extends gt {
    constructor(e) {
      (super(), pt(this, e, aa, na, J, {}));
    }
  }
  function la(e) {
    let t, r, i, n;
    const a = e[4].default,
      o = ie(a, e, e[3], null);
    return {
      c() {
        ((t = ye("button")), o && o.c(), this.h());
      },
      l(e) {
        t = Te(e, "BUTTON", { class: !0, "data-testid": !0 });
        var r = Le(t);
        (o && o.l(r), r.forEach(me), this.h());
      },
      h() {
        (Me(t, "class", "or-bottombartag svelte-izott6"),
          Me(t, "data-testid", e[1]),
          je(t, "or-bottombartag-selected", e[0]));
      },
      m(a, l) {
        (_e(a, t, l),
          o && o.m(t, null),
          (r = !0),
          i ||
            ((n = $e(
              t,
              "click",
              Ee(function () {
                X(e[2]) && e[2].apply(this, arguments);
              }),
            )),
            (i = !0)));
      },
      p(i, [n]) {
        ((e = i),
          o &&
            o.p &&
            (!r || 8 & n) &&
            oe(o, a, e, e[3], r ? ae(a, e[3], n, null) : le(e[3]), null),
          (!r || 2 & n) && Me(t, "data-testid", e[1]),
          (!r || 1 & n) && je(t, "or-bottombartag-selected", e[0]));
      },
      i(e) {
        r || (lt(o, e), (r = !0));
      },
      o(e) {
        (st(o, e), (r = !1));
      },
      d(e) {
        (e && me(t), o && o.d(e), (i = !1), n());
      },
    };
  }
  function sa(e, t, r) {
    let { $$slots: i = {}, $$scope: n } = t,
      { selected: a = !1 } = t,
      { testid: o = "" } = t,
      { onClick: l } = t;
    return (
      (e.$$set = (e) => {
        ("selected" in e && r(0, (a = e.selected)),
          "testid" in e && r(1, (o = e.testid)),
          "onClick" in e && r(2, (l = e.onClick)),
          "$$scope" in e && r(3, (n = e.$$scope)));
      }),
      [a, o, l, n, i]
    );
  }
  class ca extends gt {
    constructor(e) {
      (super(), pt(this, e, sa, la, J, { selected: 0, testid: 1, onClick: 2 }));
    }
  }
  function da(e, t, r) {
    const i = e.slice();
    return ((i[17] = t[r]), (i[19] = r), i);
  }
  function ua(e) {
    let t, r;
    return (
      (t = new ca({
        props: {
          selected: !e[4],
          onClick: e[10],
          $$slots: { default: [fa] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (16 & r && (i.selected = !e[4]),
            1048576 & r && (i.$$scope = { dirty: r, ctx: e }),
            t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function fa(e) {
    let t,
      r = Mr("cgs_pdf_reader_bottom_bar_all") + "";
    return {
      c() {
        t = we(r);
      },
      l(e) {
        t = Be(e, r);
      },
      m(e, r) {
        _e(e, t, r);
      },
      p: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function ha(e) {
    let t,
      r,
      i = e[17].label + "";
    return {
      c() {
        ((t = we(i)), (r = xe()));
      },
      l(e) {
        ((t = Be(e, i)), (r = Ve(e)));
      },
      m(e, i) {
        (_e(e, t, i), _e(e, r, i));
      },
      p(e, r) {
        64 & r && i !== (i = e[17].label + "") && Ie(t, i);
      },
      d(e) {
        (e && me(t), e && me(r));
      },
    };
  }
  function pa(e) {
    let t, r;
    function i() {
      return e[11](e[17]);
    }
    return (
      (t = new ca({
        props: {
          selected: e[5] && e[4] === e[17].label,
          testid: `section-tab-${e[19] + 1}`,
          onClick: i,
          $$slots: { default: [ha] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(r, n) {
          e = r;
          const a = {};
          (112 & n && (a.selected = e[5] && e[4] === e[17].label),
            64 & n && (a.onClick = i),
            1048640 & n && (a.$$scope = { dirty: n, ctx: e }),
            t.$set(a));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function ga(e) {
    let t, r, i, n, a, o, l, s, c, d, u, f, h;
    i = new tn({});
    let p = e[5] && ua(e),
      g = e[6].rubrics,
      _ = [];
    for (let t = 0; t < g.length; t += 1) _[t] = pa(da(e, g, t));
    const m = (e) =>
      st(_[e], 1, 1, () => {
        _[e] = null;
      });
    return (
      (d = new an({})),
      {
        c() {
          ((t = ye("div")),
            (r = ye("div")),
            ct(i.$$.fragment),
            (n = xe()),
            (a = ye("div")),
            p && p.c(),
            (o = xe()));
          for (let e = 0; e < _.length; e += 1) _[e].c();
          ((s = xe()), (c = ye("div")), ct(d.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var l = Le(t);
          r = Te(l, "DIV", { class: !0 });
          var u = Le(r);
          (dt(i.$$.fragment, u),
            u.forEach(me),
            (n = Ve(l)),
            (a = Te(l, "DIV", { class: !0 })));
          var f = Le(a);
          (p && p.l(f), (o = Ve(f)));
          for (let e = 0; e < _.length; e += 1) _[e].l(f);
          (f.forEach(me), (s = Ve(l)), (c = Te(l, "DIV", { class: !0 })));
          var h = Le(c);
          (dt(d.$$.fragment, h), h.forEach(me), l.forEach(me), this.h());
        },
        h() {
          (Me(
            r,
            "class",
            "or-bottombar-arrow or-bottombar-arrow-left svelte-1d0jy2o",
          ),
            je(r, "or-bottombar-arrow-show", e[2]),
            Me(a, "class", "or-bottombar svelte-1d0jy2o"),
            Qe(() => e[12].call(a)),
            je(a, "or-bottombar-padding", e[6].rubrics.length > 0 || e[5]),
            Me(
              c,
              "class",
              "or-bottombar-arrow or-bottombar-arrow-right svelte-1d0jy2o",
            ),
            je(c, "or-bottombar-arrow-show", e[3]),
            Me(t, "class", "or-bottombar-container svelte-1d0jy2o"));
        },
        m(g, m) {
          (_e(g, t, m),
            ge(t, r),
            ut(i, r, null),
            ge(t, n),
            ge(t, a),
            p && p.m(a, null),
            ge(a, o));
          for (let e = 0; e < _.length; e += 1) _[e] && _[e].m(a, null);
          ((l = Fe(a, e[12].bind(a))),
            e[13](a),
            ge(t, s),
            ge(t, c),
            ut(d, c, null),
            (u = !0),
            f ||
              ((h = [$e(r, "click", e[9]), $e(c, "click", e[14])]), (f = !0)));
        },
        p(e, [t]) {
          if (
            ((!u || 4 & t) && je(r, "or-bottombar-arrow-show", e[2]),
            e[5]
              ? p
                ? (p.p(e, t), 32 & t && lt(p, 1))
                : ((p = ua(e)), p.c(), lt(p, 1), p.m(a, o))
              : p &&
                (at(),
                st(p, 1, 1, () => {
                  p = null;
                }),
                ot()),
            368 & t)
          ) {
            let r;
            for (g = e[6].rubrics, r = 0; r < g.length; r += 1) {
              const i = da(e, g, r);
              _[r]
                ? (_[r].p(i, t), lt(_[r], 1))
                : ((_[r] = pa(i)), _[r].c(), lt(_[r], 1), _[r].m(a, null));
            }
            for (at(), r = g.length; r < _.length; r += 1) m(r);
            ot();
          }
          ((!u || 96 & t) &&
            je(a, "or-bottombar-padding", e[6].rubrics.length > 0 || e[5]),
            (!u || 8 & t) && je(c, "or-bottombar-arrow-show", e[3]));
        },
        i(e) {
          if (!u) {
            (lt(i.$$.fragment, e), lt(p));
            for (let e = 0; e < g.length; e += 1) lt(_[e]);
            (lt(d.$$.fragment, e), (u = !0));
          }
        },
        o(e) {
          (st(i.$$.fragment, e), st(p), (_ = _.filter(Boolean)));
          for (let e = 0; e < _.length; e += 1) st(_[e]);
          (st(d.$$.fragment, e), (u = !1));
        },
        d(r) {
          (r && me(t),
            ft(i),
            p && p.d(),
            ve(_, r),
            l(),
            e[13](null),
            ft(d),
            (f = !1),
            W(h));
        },
      }
    );
  }
  function _a(e, t, r) {
    let i, n, a, o, l;
    (re(e, Qt, (e) => r(4, (i = e))),
      re(e, Zt, (e) => r(5, (n = e))),
      re(e, At, (e) => r(6, (a = e))));
    let s = !1,
      c = !1;
    function d(e) {
      const t =
        l.scrollLeft + 0.8 * ("left" === e ? -l.clientWidth : l.clientWidth);
      l.scrollTo({ left: t, behavior: "smooth" });
    }
    function u(e = null) {
      n ? se(Qt, (i = e ? e.label : void 0), i) : e && qr(e.page - 1);
    }
    function f() {
      if (l) {
        const e = (function (e, t) {
            let r = e.length;
            for (; r--;) if (t(e[r], r, e)) return r;
            return -1;
          })(wi(l), (e) => "BUTTON" === e.tagName),
          t = xi(l, e);
        (l.scrollLeft > 0 ? r(2, (s = !0)) : r(2, (s = !1)),
          t && t.offsetLeft + t.clientWidth > l.scrollLeft + o
            ? r(3, (c = !0))
            : r(3, (c = !1)));
      }
    }
    (Ne(() => {
      l.addEventListener("scroll", f);
    }),
      Ze(() => {
        l.removeEventListener("scroll", f);
      }));
    return (
      (e.$$.update = () => {
        1 & e.$$.dirty && f();
      }),
      [
        o,
        l,
        s,
        c,
        i,
        n,
        a,
        d,
        u,
        () => d("left"),
        () => u(),
        (e) => u(e),
        function () {
          ((o = this.clientWidth), r(0, o));
        },
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((l = e), r(1, l));
          });
        },
        () => d("right"),
      ]
    );
  }
  class ma extends gt {
    constructor(e) {
      (super(), pt(this, e, _a, ga, J, {}));
    }
  }
  function va(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M14.023 11.6568C14.4598 12.0975 15.1857 12.1144 15.6443 11.6945C16.1028 11.2746 16.1204 10.5768 15.6835 10.1361C15.6835 10.1361 8.83762 3.33422 8.81774 3.31567C8.34467 2.88098 7.59458 2.89724 7.14237 3.35198L0.317801 10.136C-0.119822 10.5761 -0.103453 11.2738 0.354359 11.6945C0.812172 12.1152 1.53806 12.0994 1.97569 11.6594L7.68158 6.08377C7.85824 5.91114 8.1404 5.91111 8.3171 6.0837L14.023 11.6568Z",
        ),
          Me(t, "class", "or-icon-arrowup svelte-184i6zl"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function ya(e) {
    return [];
  }
  class Ca extends gt {
    constructor(e) {
      (super(), pt(this, e, ya, va, J, {}));
    }
  }
  function wa(e) {
    let t, r, i, n, a;
    return (
      (r = new Ca({})),
      {
        c() {
          ((t = ye("button")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "BUTTON", { class: !0, "data-testid": !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          (Me(t, "class", "or-flatplan-button svelte-160w6rh"),
            Me(t, "data-testid", "show-actual-page"));
        },
        m(o, l) {
          (_e(o, t, l),
            ut(r, t, null),
            (i = !0),
            n || ((a = $e(t, "click", e[0])), (n = !0)));
        },
        p: U,
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r), (n = !1), a());
        },
      }
    );
  }
  function xa(e, t, r) {
    let i;
    return (
      re(e, Ft, (e) => r(1, (i = e))),
      [
        function () {
          (se(Ft, (i = !i), i), Ei("orFlatplanSeen", "true"));
        },
      ]
    );
  }
  class ba extends gt {
    constructor(e) {
      (super(), pt(this, e, xa, wa, J, {}));
    }
  }
  function $a(e, t, r) {
    const i = e.slice();
    return ((i[6] = t[r]), (i[8] = r), i);
  }
  function Ea(e) {
    let t, r, i, n, a, o, l;
    function s() {
      return e[3](e[8]);
    }
    return {
      c() {
        ((t = ye("img")), this.h());
      },
      l(e) {
        ((t = Te(e, "IMG", {
          src: !0,
          width: !0,
          height: !0,
          alt: !0,
          class: !0,
        })),
          this.h());
      },
      h() {
        (K(
          t.src,
          (r =
            e[6] ||
            "data:image/svg+xml;charset=utf8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%3E%3C/svg%3E"),
        ) || Me(t, "src", r),
          Me(t, "width", (i = e[0].width)),
          Me(t, "height", (n = e[0].height)),
          Me(t, "alt", (a = e[0].label)),
          Me(t, "class", "svelte-1mc991t"));
      },
      m(e, r) {
        (_e(e, t, r), o || ((l = $e(t, "click", Ee(s))), (o = !0)));
      },
      p(o, l) {
        ((e = o),
          1 & l &&
            !K(
              t.src,
              (r =
                e[6] ||
                "data:image/svg+xml;charset=utf8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%3E%3C/svg%3E"),
            ) &&
            Me(t, "src", r),
          1 & l && i !== (i = e[0].width) && Me(t, "width", i),
          1 & l && n !== (n = e[0].height) && Me(t, "height", n),
          1 & l && a !== (a = e[0].label) && Me(t, "alt", a));
      },
      d(e) {
        (e && me(t), (o = !1), l());
      },
    };
  }
  function ka(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l = e[0].label + "",
      s = e[0].thumbnails,
      c = [];
    for (let t = 0; t < s.length; t += 1) c[t] = Ea($a(e, s, t));
    return {
      c() {
        ((t = ye("div")), (r = ye("div")));
        for (let e = 0; e < c.length; e += 1) c[e].c();
        ((i = xe()), (n = ye("div")), (a = we(l)), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0, "data-testid": !0 });
        var o = Le(t);
        r = Te(o, "DIV", { class: !0 });
        var s = Le(r);
        for (let e = 0; e < c.length; e += 1) c[e].l(s);
        (s.forEach(me), (i = Ve(o)), (n = Te(o, "DIV", { class: !0 })));
        var d = Le(n);
        ((a = Be(d, l)), d.forEach(me), o.forEach(me), this.h());
      },
      h() {
        (Me(r, "class", "or-flatplan-page-images svelte-1mc991t"),
          Me(n, "class", "or-flatplan-page-label svelte-1mc991t"),
          Me(t, "class", "or-flatplan-page svelte-1mc991t"),
          Me(t, "data-testid", (o = e[1] ? "current-reading-page" : "")),
          je(t, "or-flatplan-page-selected", e[1]));
      },
      m(e, o) {
        (_e(e, t, o), ge(t, r));
        for (let e = 0; e < c.length; e += 1) c[e] && c[e].m(r, null);
        (ge(t, i), ge(t, n), ge(n, a));
      },
      p(e, [i]) {
        if (5 & i) {
          let t;
          for (s = e[0].thumbnails, t = 0; t < s.length; t += 1) {
            const n = $a(e, s, t);
            c[t] ? c[t].p(n, i) : ((c[t] = Ea(n)), c[t].c(), c[t].m(r, null));
          }
          for (; t < c.length; t += 1) c[t].d(1);
          c.length = s.length;
        }
        (1 & i && l !== (l = e[0].label + "") && Ie(a, l),
          2 & i &&
            o !== (o = e[1] ? "current-reading-page" : "") &&
            Me(t, "data-testid", o),
          2 & i && je(t, "or-flatplan-page-selected", e[1]));
      },
      i: U,
      o: U,
      d(e) {
        (e && me(t), ve(c, e));
      },
    };
  }
  function Ma(e, t, r) {
    let i;
    re(e, Zt, (e) => r(4, (i = e)));
    let n,
      { page: a } = t;
    function o(e) {
      (i && se(Zt, (i = !1), i), qr(a.pages[e] - 1));
    }
    const l = Dt.subscribe(() => {
      r(
        1,
        (n = (function (e) {
          const t = te(Dt);
          return t > 0 && t % 2 == 0 ? e === t - 1 : e === t;
        })(a.pages[0] - 1)),
      );
    });
    Ze(l);
    return (
      (e.$$set = (e) => {
        "page" in e && r(0, (a = e.page));
      }),
      [
        a,
        n,
        o,
        (e) => {
          o(e);
        },
      ]
    );
  }
  class La extends gt {
    constructor(e) {
      (super(), pt(this, e, Ma, ka, J, { page: 0 }));
    }
  }
  function Da(e, t, r) {
    const i = e.slice();
    return ((i[13] = t[r]), i);
  }
  function Sa(e) {
    let t, r;
    return (
      (t = new La({ props: { page: e[13] } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p: U,
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Ta(e) {
    let t,
      r,
      i,
      n,
      a,
      o = e[2],
      l = [];
    for (let t = 0; t < o.length; t += 1) l[t] = Sa(Da(e, o, t));
    const s = (e) =>
      st(l[e], 1, 1, () => {
        l[e] = null;
      });
    return {
      c() {
        t = ye("div");
        for (let e = 0; e < l.length; e += 1) l[e].c();
        this.h();
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var r = Le(t);
        for (let e = 0; e < l.length; e += 1) l[e].l(r);
        (r.forEach(me), this.h());
      },
      h() {
        (Me(t, "class", "or-flatplan-pages svelte-6caimt"),
          Qe(() => e[5].call(t)));
      },
      m(o, s) {
        _e(o, t, s);
        for (let e = 0; e < l.length; e += 1) l[e] && l[e].m(t, null);
        ((r = Fe(t, e[5].bind(t))),
          e[6](t),
          (i = !0),
          n || ((a = $e(t, "wheel", e[7])), (n = !0)));
      },
      p(e, [r]) {
        if (4 & r) {
          let i;
          for (o = e[2], i = 0; i < o.length; i += 1) {
            const n = Da(e, o, i);
            l[i]
              ? (l[i].p(n, r), lt(l[i], 1))
              : ((l[i] = Sa(n)), l[i].c(), lt(l[i], 1), l[i].m(t, null));
          }
          for (at(), i = o.length; i < l.length; i += 1) s(i);
          ot();
        }
      },
      i(e) {
        if (!i) {
          for (let e = 0; e < o.length; e += 1) lt(l[e]);
          i = !0;
        }
      },
      o(e) {
        l = l.filter(Boolean);
        for (let e = 0; e < l.length; e += 1) st(l[e]);
        i = !1;
      },
      d(i) {
        (i && me(t), ve(l, i), r(), e[6](null), (n = !1), a());
      },
    };
  }
  function Aa(e, t, r) {
    let i, n, a;
    (re(e, Dt, (e) => r(9, (i = e))), re(e, At, (e) => r(10, (n = e))));
    let o,
      l = 0;
    const s = n.pages,
      c = [];
    for (let e = 0; e < s.length; e += 1)
      1 === s[e].number
        ? c.push({
            label: "1",
            thumbnails: [s[e].thumbnail],
            width: s[e].ld.width,
            height: s[e].ld.height,
            pages: [1],
          })
        : s[e].number === s.length
          ? c.push({
              label: `${s[e].number}`,
              thumbnails: [s[e].thumbnail],
              width: s[e].ld.width,
              height: s[e].ld.height,
              pages: [s[e].number],
            })
          : s[e].number % 2 == 0 &&
            c.push({
              label: `${s[e].number} - ${s[e + 1].number}`,
              thumbnails: [s[e].thumbnail, s[e + 1].thumbnail],
              width: s[e].ld.width,
              height: s[e].ld.height,
              pages: [s[e].number, s[e + 1].number],
            });
    function d(e) {
      (function (e) {
        let t = !1;
        return (
          e.wheelDeltaY
            ? e.wheelDeltaY === -3 * e.deltaY && (t = !0)
            : 0 === e.deltaMode && (t = !0),
          t
        );
      })(e) || (e.preventDefault(), r(1, (o.scrollLeft += e.deltaY), o));
    }
    function u(e = !1) {
      if (o) {
        const t = xi(o, Math.ceil(i / 2)),
          r = t.offsetLeft - o.clientWidth / 2 + t.clientWidth / 2 - 6;
        o.scrollTo({ left: r, behavior: e ? "smooth" : "auto" });
      }
    }
    let f;
    (Ne(() => {
      f = Dt.subscribe(() => {
        u(!0);
      });
    }),
      Ze(() => {
        f && f();
      }));
    return (
      (e.$$.update = () => {
        17 & e.$$.dirty && (a !== l && u(), r(4, (l = a)));
      }),
      [
        a,
        o,
        c,
        d,
        l,
        function () {
          ((a = this.clientWidth), r(0, a));
        },
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((o = e), r(1, o));
          });
        },
        (e) => d(e),
      ]
    );
  }
  class Ba extends gt {
    constructor(e) {
      (super(), pt(this, e, Aa, Ta, J, {}));
    }
  }
  function Va(e) {
    let t, r, i, n, a, o, l;
    return (
      (r = new ba({})),
      (n = new Ba({})),
      {
        c() {
          ((t = ye("div")),
            ct(r.$$.fragment),
            (i = xe()),
            ct(n.$$.fragment),
            (a = xe()),
            (o = ye("div")),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var l = Le(t);
          (dt(r.$$.fragment, l),
            (i = Ve(l)),
            dt(n.$$.fragment, l),
            (a = Ve(l)),
            (o = Te(l, "DIV", { class: !0 })),
            Le(o).forEach(me),
            l.forEach(me),
            this.h());
        },
        h() {
          (Me(o, "class", "or-flatplan-background svelte-1dik9cd"),
            Me(t, "class", "or-flatplan svelte-1dik9cd"),
            je(t, "or-flatplan-close", !e[0]));
        },
        m(e, s) {
          (_e(e, t, s),
            ut(r, t, null),
            ge(t, i),
            ut(n, t, null),
            ge(t, a),
            ge(t, o),
            (l = !0));
        },
        p(e, [r]) {
          (!l || 1 & r) && je(t, "or-flatplan-close", !e[0]);
        },
        i(e) {
          l || (lt(r.$$.fragment, e), lt(n.$$.fragment, e), (l = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), st(n.$$.fragment, e), (l = !1));
        },
        d(e) {
          (e && me(t), ft(r), ft(n));
        },
      }
    );
  }
  function Ia(e, t, r) {
    let i;
    return (re(e, Ft, (e) => r(0, (i = e))), [i]);
  }
  class Pa extends gt {
    constructor(e) {
      (super(), pt(this, e, Ia, Va, J, {}));
    }
  }
  function Oa(e) {
    let t, r, i, n, a;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("rect")),
          (i = Ce("rect")),
          (n = Ce("rect")),
          (a = Ce("rect")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var o = Le(t);
        ((r = Ae(o, "rect", { x: !0, y: !0, width: !0, height: !0, rx: !0 })),
          Le(r).forEach(me),
          (i = Ae(o, "rect", { x: !0, y: !0, width: !0, height: !0, rx: !0 })),
          Le(i).forEach(me),
          (n = Ae(o, "rect", { x: !0, y: !0, width: !0, height: !0, rx: !0 })),
          Le(n).forEach(me),
          (a = Ae(o, "rect", { x: !0, y: !0, width: !0, height: !0, rx: !0 })),
          Le(a).forEach(me),
          o.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "x", "17.5"),
          Me(r, "y", "17.5"),
          Me(r, "width", "6"),
          Me(r, "height", "6"),
          Me(r, "rx", "1.33"),
          Me(i, "x", "26.5"),
          Me(i, "y", "31"),
          Me(i, "width", "12"),
          Me(i, "height", "7.5"),
          Me(i, "rx", "1.33"),
          Me(n, "x", "26.5"),
          Me(n, "y", "17.5"),
          Me(n, "width", "12"),
          Me(n, "height", "10.5"),
          Me(n, "rx", "1.33"),
          Me(a, "x", "17.5"),
          Me(a, "y", "26.5"),
          Me(a, "width", "6"),
          Me(a, "height", "12"),
          Me(a, "rx", "1.33"),
          Me(t, "class", "or-icon-summary svelte-s8wfmp"),
          Me(t, "width", "56"),
          Me(t, "height", "56"),
          Me(t, "viewBox", "0 0 56 56"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, o) {
        (_e(e, t, o), ge(t, r), ge(t, i), ge(t, n), ge(t, a));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Fa(e) {
    return [];
  }
  class ja extends gt {
    constructor(e) {
      (super(), pt(this, e, Fa, Oa, J, {}));
    }
  }
  function Ha(e) {
    let t, r, i, n;
    const a = e[3].default,
      o = ie(a, e, e[2], null);
    return {
      c() {
        ((t = ye("button")), o && o.c(), this.h());
      },
      l(e) {
        t = Te(e, "BUTTON", { class: !0, "data-testid": !0 });
        var r = Le(t);
        (o && o.l(r), r.forEach(me), this.h());
      },
      h() {
        (Me(t, "class", "or-floatingbutton svelte-74dbdz"),
          Me(t, "data-testid", e[0]));
      },
      m(a, l) {
        (_e(a, t, l),
          o && o.m(t, null),
          (r = !0),
          i ||
            ((n = $e(
              t,
              "click",
              Ee(function () {
                X(e[1]) && e[1].apply(this, arguments);
              }),
            )),
            (i = !0)));
      },
      p(i, [n]) {
        ((e = i),
          o &&
            o.p &&
            (!r || 4 & n) &&
            oe(o, a, e, e[2], r ? ae(a, e[2], n, null) : le(e[2]), null),
          (!r || 1 & n) && Me(t, "data-testid", e[0]));
      },
      i(e) {
        r || (lt(o, e), (r = !0));
      },
      o(e) {
        (st(o, e), (r = !1));
      },
      d(e) {
        (e && me(t), o && o.d(e), (i = !1), n());
      },
    };
  }
  function za(e, t, r) {
    let { $$slots: i = {}, $$scope: n } = t,
      { testid: a = "" } = t,
      { onClick: o } = t;
    return (
      (e.$$set = (e) => {
        ("testid" in e && r(0, (a = e.testid)),
          "onClick" in e && r(1, (o = e.onClick)),
          "$$scope" in e && r(2, (n = e.$$scope)));
      }),
      [a, o, n, i]
    );
  }
  class Ya extends gt {
    constructor(e) {
      (super(), pt(this, e, za, Ha, J, { testid: 0, onClick: 1 }));
    }
  }
  function Na(e) {
    let t, r;
    return (
      (t = new Ya({
        props: {
          testid: "smart-reader-button",
          onClick: e[4],
          $$slots: { default: [Za] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (64 & r && (i.$$scope = { dirty: r, ctx: e }), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Za(e) {
    let t, r;
    return (
      (t = new ja({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function qa(e) {
    let t,
      r,
      i = e[3] && e[2].summary.enabled && !e[0] && Na(e);
    return {
      c() {
        ((t = ye("div")), i && i.c(), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var r = Le(t);
        (i && i.l(r), r.forEach(me), this.h());
      },
      h() {
        (Me(t, "class", "or-floatingbuttons svelte-stlb38"),
          je(t, "or-floatingbuttons-up", e[1]));
      },
      m(e, n) {
        (_e(e, t, n), i && i.m(t, null), (r = !0));
      },
      p(e, [n]) {
        (e[3] && e[2].summary.enabled && !e[0]
          ? i
            ? (i.p(e, n), 5 & n && lt(i, 1))
            : ((i = Na(e)), i.c(), lt(i, 1), i.m(t, null))
          : i &&
            (at(),
            st(i, 1, 1, () => {
              i = null;
            }),
            ot()),
          (!r || 2 & n) && je(t, "or-floatingbuttons-up", e[1]));
      },
      i(e) {
        r || (lt(i), (r = !0));
      },
      o(e) {
        (st(i), (r = !1));
      },
      d(e) {
        (e && me(t), i && i.d());
      },
    };
  }
  function Ua(e, t, r) {
    let i, n, a, o;
    (re(e, Zt, (e) => r(0, (i = e))),
      re(e, Ot, (e) => r(5, (n = e))),
      re(e, Ft, (e) => r(1, (a = e))),
      re(e, Lt, (e) => r(2, (o = e))));
    const l = (function () {
      const e = te(At);
      return Object.entries(e.articles).length > 0;
    })();
    return [
      i,
      a,
      o,
      l,
      function () {
        (se(Ot, (n = !1), n), se(Zt, (i = !0), i));
      },
    ];
  }
  class Ra extends gt {
    constructor(e) {
      (super(), pt(this, e, Ua, qa, J, {}));
    }
  }
  function Ga(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M15 2.6875H9C6.93 2.6875 5.25 4.3675 5.25 6.4375V19.5675C5.25 20.2175 5.6 20.8075 6.17 21.1075C6.74 21.4175 7.43 21.3775 7.97 21.0175L11.86 18.4275C11.94 18.3675 12.05 18.3675 12.14 18.4275L16.03 21.0175C16.32 21.2175 16.66 21.3075 17 21.3075C17.28 21.3075 17.57 21.2375 17.83 21.0975C18.4 20.7975 18.75 20.1975 18.75 19.5575V6.4375C18.75 4.3675 17.07 2.6875 15 2.6875ZM17.25 19.5675C17.25 19.6975 17.17 19.7575 17.12 19.7875C17.07 19.8175 16.97 19.8475 16.86 19.7775L12.97 17.1875C12.38 16.7875 11.62 16.7875 11.03 17.1875L7.14 19.7775C7.03 19.8475 6.93 19.8175 6.88 19.7875C6.83 19.7575 6.75 19.6975 6.75 19.5675V6.4375C6.75 5.1975 7.76 4.1875 9 4.1875H15C16.24 4.1875 17.25 5.1975 17.25 6.4375V19.5675Z",
        ),
          Me(t, "class", "or-icon-bookmarkpageempty svelte-a050u9"),
          Me(t, "width", "24"),
          Me(t, "height", "24"),
          Me(t, "viewBox", "0 0 24 24"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Wa(e) {
    return [];
  }
  class Xa extends gt {
    constructor(e) {
      (super(), pt(this, e, Wa, Ga, J, {}));
    }
  }
  function Ja(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M15 2.68555H9C6.93 2.68555 5.25 4.36555 5.25 6.43555V19.5655C5.25 20.2155 5.6 20.8055 6.17 21.1055C6.74 21.4155 7.43 21.3755 7.97 21.0155L11.86 18.4255C11.94 18.3655 12.05 18.3655 12.14 18.4255L16.03 21.0155C16.32 21.2155 16.66 21.3055 17 21.3055C17.28 21.3055 17.57 21.2355 17.83 21.0955C18.4 20.7955 18.75 20.1955 18.75 19.5555V6.43555C18.75 4.36555 17.07 2.68555 15 2.68555Z",
        ),
          Me(t, "class", "or-icon-bookmarkpagefull svelte-ddxwx"),
          Me(t, "width", "24"),
          Me(t, "height", "24"),
          Me(t, "viewBox", "0 0 24 24"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Qa(e) {
    return [];
  }
  class Ka extends gt {
    constructor(e) {
      (super(), pt(this, e, Qa, Ja, J, {}));
    }
  }
  function eo(e) {
    let t, r;
    return (
      (t = new Xa({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function to(e) {
    let t, r;
    return (
      (t = new Ka({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function ro(e) {
    let t, r, i, n, a, o;
    const l = [to, eo],
      s = [];
    function c(e, t) {
      return e[0] ? 0 : 1;
    }
    return (
      (r = c(e)),
      (i = s[r] = l[r](e)),
      {
        c() {
          ((t = ye("button")), i.c(), this.h());
        },
        l(e) {
          t = Te(e, "BUTTON", { class: !0 });
          var r = Le(t);
          (i.l(r), r.forEach(me), this.h());
        },
        h() {
          (Me(t, "class", "or-bookmarkbutton svelte-1ble5tk"),
            je(t, "or-bookmarkbutton-active", e[0]));
        },
        m(i, l) {
          (_e(i, t, l),
            s[r].m(t, null),
            (n = !0),
            a ||
              ((o = $e(
                t,
                "click",
                Ee(function () {
                  X(e[1]) && e[1].apply(this, arguments);
                }),
              )),
              (a = !0)));
        },
        p(a, [o]) {
          let d = r;
          ((r = c((e = a))),
            r !== d &&
              (at(),
              st(s[d], 1, 1, () => {
                s[d] = null;
              }),
              ot(),
              (i = s[r]),
              i || ((i = s[r] = l[r](e)), i.c()),
              lt(i, 1),
              i.m(t, null)),
            (!n || 1 & o) && je(t, "or-bookmarkbutton-active", e[0]));
        },
        i(e) {
          n || (lt(i), (n = !0));
        },
        o(e) {
          (st(i), (n = !1));
        },
        d(e) {
          (e && me(t), s[r].d(), (a = !1), o());
        },
      }
    );
  }
  function io(e, t, r) {
    let { isBookmarked: i } = t,
      { onClick: n } = t;
    return (
      (e.$$set = (e) => {
        ("isBookmarked" in e && r(0, (i = e.isBookmarked)),
          "onClick" in e && r(1, (n = e.onClick)));
      }),
      [i, n]
    );
  }
  class no extends gt {
    constructor(e) {
      (super(), pt(this, e, io, ro, J, { isBookmarked: 0, onClick: 1 }));
    }
  }
  function ao(e) {
    let t, r, i;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), (i = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Le(t);
        ((r = Ae(n, "path", { d: !0 })),
          Le(r).forEach(me),
          (i = Ae(n, "path", { d: !0 })),
          Le(i).forEach(me),
          n.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M12.0699 0.485352H8.43212C8.07844 0.485352 7.78794 0.775849 7.78794 1.12953C7.78794 1.4832 8.07844 1.7737 8.43212 1.7737L10.5037 1.77379L4.47852 7.81156C4.22591 8.06416 4.22591 8.46841 4.47852 8.72101C4.60486 8.84736 4.76901 8.91044 4.93324 8.91044C5.09747 8.91044 5.26163 8.84727 5.38797 8.72101L11.4257 2.69587V4.76741C11.4257 5.12109 11.7162 5.41158 12.0699 5.41158C12.4236 5.41158 12.7141 5.12109 12.7141 4.76741L12.7142 1.12959C12.7142 0.775915 12.4237 0.485417 12.07 0.485417L12.0699 0.485352Z",
        ),
          Me(
            i,
            "d",
            "M10.4031 6.45969C10.0494 6.45969 9.75889 6.75018 9.75889 7.10386V9.69328C9.75889 10.527 9.07684 11.1964 8.25574 11.1964H3.519C2.68531 11.1964 2.01585 10.5144 2.01585 9.69328V4.95654C2.01585 4.12285 2.69789 3.45339 3.519 3.45339H6.10842C6.46209 3.45339 6.75259 3.16289 6.75259 2.80921C6.75259 2.45554 6.46209 2.16504 6.10842 2.16504H3.519C1.97798 2.16504 0.714844 3.41556 0.714844 4.96919V9.70593C0.714844 11.247 1.96537 12.5101 3.519 12.5101H8.25574C9.79676 12.5101 11.0599 11.2596 11.0599 9.70593V7.10388C11.0472 6.75021 10.7567 6.45964 10.403 6.45964L10.4031 6.45969Z",
          ),
          Me(t, "class", "or-icon-link svelte-hutd3v"),
          Me(t, "width", "13"),
          Me(t, "height", "13"),
          Me(t, "viewBox", "0 0 13 13"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ge(t, r), ge(t, i));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function oo(e) {
    return [];
  }
  class lo extends gt {
    constructor(e) {
      (super(), pt(this, e, oo, ao, J, {}));
    }
  }
  function so(e) {
    let t, r;
    const i = e[1].default,
      n = ie(i, e, e[0], null);
    return {
      c() {
        ((t = ye("span")), n && n.c(), this.h());
      },
      l(e) {
        t = Te(e, "SPAN", { class: !0 });
        var r = Le(t);
        (n && n.l(r), r.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "or-boxicon svelte-mdxli3");
      },
      m(e, i) {
        (_e(e, t, i), n && n.m(t, null), (r = !0));
      },
      p(e, [t]) {
        n &&
          n.p &&
          (!r || 1 & t) &&
          oe(n, i, e, e[0], r ? ae(i, e[0], t, null) : le(e[0]), null);
      },
      i(e) {
        r || (lt(n, e), (r = !0));
      },
      o(e) {
        (st(n, e), (r = !1));
      },
      d(e) {
        (e && me(t), n && n.d(e));
      },
    };
  }
  function co(e, t, r) {
    let { $$slots: i = {}, $$scope: n } = t;
    return (
      (e.$$set = (e) => {
        "$$scope" in e && r(0, (n = e.$$scope));
      }),
      [n, i]
    );
  }
  class uo extends gt {
    constructor(e) {
      (super(), pt(this, e, co, so, J, {}));
    }
  }
  function fo(e) {
    let t, r, i;
    var n = e[6];
    return (
      n && (t = He(n, {})),
      {
        c() {
          (t && ct(t.$$.fragment), (r = be()));
        },
        l(e) {
          (t && dt(t.$$.fragment, e), (r = be()));
        },
        m(e, n) {
          (t && ut(t, e, n), _e(e, r, n), (i = !0));
        },
        p(e, i) {
          if (64 & i && n !== (n = e[6])) {
            if (t) {
              at();
              const e = t;
              (st(e.$$.fragment, 1, 0, () => {
                ft(e, 1);
              }),
                ot());
            }
            n
              ? ((t = He(n, {})),
                ct(t.$$.fragment),
                lt(t.$$.fragment, 1),
                ut(t, r.parentNode, r))
              : (t = null);
          }
        },
        i(e) {
          i || (t && lt(t.$$.fragment, e), (i = !0));
        },
        o(e) {
          (t && st(t.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(r), t && ft(t, e));
        },
      }
    );
  }
  function ho(e) {
    let t, r, i, n, a, o;
    return (
      (r = new uo({
        props: { $$slots: { default: [fo] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ((t = ye("div")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0, style: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          (Me(
            t,
            "class",
            (i = "or-box or-box-" + e[0].type + " svelte-7a783e"),
          ),
            Pe(t, "top", e[2] + "px"),
            Pe(t, "left", e[3] + "px"),
            Pe(t, "width", e[4] + "px"),
            Pe(t, "height", e[5] + "px"),
            je(t, "or-box-hover", e[0].target === e[7]),
            je(t, "or-box-highlight", e[1]));
        },
        m(i, l) {
          (_e(i, t, l),
            ut(r, t, null),
            (n = !0),
            a ||
              ((o = [
                $e(t, "blur", e[9]),
                $e(t, "focus", e[9]),
                $e(t, "mouseleave", e[8]),
                $e(t, "mouseover", e[9]),
                $e(t, "tap", e[14]),
                ce(Qi.tap.call(null, t)),
              ]),
              (a = !0)));
        },
        p(e, [a]) {
          const o = {};
          (2097216 & a && (o.$$scope = { dirty: a, ctx: e }),
            r.$set(o),
            (!n ||
              (1 & a &&
                i !== (i = "or-box or-box-" + e[0].type + " svelte-7a783e"))) &&
              Me(t, "class", i),
            (!n || 4 & a) && Pe(t, "top", e[2] + "px"),
            (!n || 8 & a) && Pe(t, "left", e[3] + "px"),
            (!n || 16 & a) && Pe(t, "width", e[4] + "px"),
            (!n || 32 & a) && Pe(t, "height", e[5] + "px"),
            (!n || 129 & a) && je(t, "or-box-hover", e[0].target === e[7]),
            (!n || 3 & a) && je(t, "or-box-highlight", e[1]));
        },
        i(e) {
          n || (lt(r.$$.fragment, e), (n = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (n = !1));
        },
        d(e) {
          (e && me(t), ft(r), (a = !1), W(o));
        },
      }
    );
  }
  function po(e, t, r) {
    let i, n, a;
    (re(e, Lt, (e) => r(13, (i = e))),
      re(e, Ct, (e) => r(17, (n = e))),
      re(e, Mt, (e) => r(7, (a = e))));
    let { box: o } = t,
      { pageWidth: l } = t,
      { pageHeight: s } = t,
      { highlight: c } = t,
      d = 0,
      u = 0,
      f = 0,
      h = 0,
      p = null,
      g = null,
      _ = !1;
    function m(e) {
      g
        ? ((_ = !0),
          (function (e) {
            !(function (e, t) {
              const r = te(Tt),
                i = te(Gt),
                n = te(tr),
                a = te(lr),
                o = te(sr),
                l = r,
                s = i.getBoundingClientRect(),
                c = e.getBoundingClientRect(),
                d = Gr((s.width / c.width) * l),
                u = s.width / 2,
                f = s.height / 2;
              if (Math.round(d) !== Math.round(l)) {
                Qr(d);
                const e = c.x + c.width / 2 - s.x,
                  r = t.y - s.y,
                  n = (i.clientWidth / (i.clientWidth * l)) * d;
                ei(
                  e - ((e - a) * n - (u - e)),
                  r - ((r - o) * n - (f - r)),
                  d,
                  d,
                  { duration: 200 },
                );
              } else
                (Kr(), "horizontal" === n ? ti(!0) : ii(l, { x: u, y: f }, !0));
              Fr();
            })(e.target, e.center);
          })(e))
        : (g = setTimeout(() => {
            (_ ||
              (function () {
                switch (o.type) {
                  case "article":
                    se(Ct, (n = o.target), n);
                    break;
                  case "link":
                    window.open(o.target, "_blank").focus();
                }
                (((e) => {
                  const t = te(Lt);
                  Ar(t.cgsInstance).trackEvent("content_link_clicked", {
                    issue_id: t.issueId,
                    url: "link" === e.type ? e.target : null,
                    article_id: "article" === e.type ? e.target : null,
                    page_numbers: [e.page],
                  });
                })(o),
                  Jn({ type: "box.click", box: o }));
              })(),
              (g = null),
              (_ = !1));
          }, 300));
    }
    return (
      (e.$$set = (e) => {
        ("box" in e && r(0, (o = e.box)),
          "pageWidth" in e && r(11, (l = e.pageWidth)),
          "pageHeight" in e && r(12, (s = e.pageHeight)),
          "highlight" in e && r(1, (c = e.highlight)));
      }),
      (e.$$.update = () => {
        14337 & e.$$.dirty &&
          ((s || l) &&
            (r(2, (d = Math.round(s * o.top))),
            r(3, (u = Math.round(l * o.left))),
            r(4, (f = Math.round(l * o.width))),
            r(5, (h = Math.round(s * o.height)))),
          "standard" === i.articles.enrichmentsIconSet &&
            "link" === o.type &&
            r(6, (p = lo)));
      }),
      [
        o,
        c,
        d,
        u,
        f,
        h,
        p,
        a,
        function () {
          se(Mt, (a = void 0), a);
        },
        function () {
          se(Mt, (a = o.target), a);
        },
        m,
        l,
        s,
        i,
        ({ detail: e }) => m(e),
      ]
    );
  }
  class go extends gt {
    constructor(e) {
      (super(),
        pt(this, e, po, ho, J, {
          box: 0,
          pageWidth: 11,
          pageHeight: 12,
          highlight: 1,
        }));
    }
  }
  function _o(e, t, r) {
    const i = e.slice();
    return ((i[8] = t[r]), i);
  }
  function mo(e) {
    let t,
      r,
      i = e[4].boxes[e[0]],
      n = [];
    for (let t = 0; t < i.length; t += 1) n[t] = vo(_o(e, i, t));
    const a = (e) =>
      st(n[e], 1, 1, () => {
        n[e] = null;
      });
    return {
      c() {
        t = ye("div");
        for (let e = 0; e < n.length; e += 1) n[e].c();
        this.h();
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var r = Le(t);
        for (let e = 0; e < n.length; e += 1) n[e].l(r);
        (r.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "or-boxes svelte-1wv13e1");
      },
      m(e, i) {
        _e(e, t, i);
        for (let e = 0; e < n.length; e += 1) n[e] && n[e].m(t, null);
        r = !0;
      },
      p(e, r) {
        if (31 & r) {
          let o;
          for (i = e[4].boxes[e[0]], o = 0; o < i.length; o += 1) {
            const a = _o(e, i, o);
            n[o]
              ? (n[o].p(a, r), lt(n[o], 1))
              : ((n[o] = vo(a)), n[o].c(), lt(n[o], 1), n[o].m(t, null));
          }
          for (at(), o = i.length; o < n.length; o += 1) a(o);
          ot();
        }
      },
      i(e) {
        if (!r) {
          for (let e = 0; e < i.length; e += 1) lt(n[e]);
          r = !0;
        }
      },
      o(e) {
        n = n.filter(Boolean);
        for (let e = 0; e < n.length; e += 1) st(n[e]);
        r = !1;
      },
      d(e) {
        (e && me(t), ve(n, e));
      },
    };
  }
  function vo(e) {
    let t, r;
    return (
      (t = new go({
        props: {
          box: e[8],
          pageWidth: e[1],
          pageHeight: e[2],
          highlight: e[3],
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (17 & r && (i.box = e[8]),
            2 & r && (i.pageWidth = e[1]),
            4 & r && (i.pageHeight = e[2]),
            8 & r && (i.highlight = e[3]),
            t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function yo(e) {
    let t,
      r,
      i = e[4].boxes[e[0]] && mo(e);
    return {
      c() {
        (i && i.c(), (t = be()));
      },
      l(e) {
        (i && i.l(e), (t = be()));
      },
      m(e, n) {
        (i && i.m(e, n), _e(e, t, n), (r = !0));
      },
      p(e, [r]) {
        e[4].boxes[e[0]]
          ? i
            ? (i.p(e, r), 17 & r && lt(i, 1))
            : ((i = mo(e)), i.c(), lt(i, 1), i.m(t.parentNode, t))
          : i &&
            (at(),
            st(i, 1, 1, () => {
              i = null;
            }),
            ot());
      },
      i(e) {
        r || (lt(i), (r = !0));
      },
      o(e) {
        (st(i), (r = !1));
      },
      d(e) {
        (i && i.d(e), e && me(t));
      },
    };
  }
  function Co(e, t, r) {
    let i, n, a;
    (re(e, Dt, (e) => r(5, (i = e))),
      re(e, tr, (e) => r(6, (n = e))),
      re(e, At, (e) => r(4, (a = e))));
    let { page: o } = t,
      { pageWidth: l } = t,
      { pageHeight: s } = t,
      c = !1;
    return (
      Ze(
        Dt.subscribe(() => {
          r(3, (c = "horizontal" === n && (o - 1 === i || (mi() && o === i))));
        }),
      ),
      (e.$$set = (e) => {
        ("page" in e && r(0, (o = e.page)),
          "pageWidth" in e && r(1, (l = e.pageWidth)),
          "pageHeight" in e && r(2, (s = e.pageHeight)));
      }),
      [o, l, s, c, a]
    );
  }
  class wo extends gt {
    constructor(e) {
      (super(),
        pt(this, e, Co, yo, J, { page: 0, pageWidth: 1, pageHeight: 2 }));
    }
  }
  function xo(e) {
    let t, r, i, n, a;
    t = new wo({
      props: { page: e[0].number, pageWidth: e[2], pageHeight: e[3] },
    });
    let o = e[6].bookmarkPage.enabled && 1 === e[7] && bo(e);
    return (
      (n = new jn({ props: { page: e[0].number } })),
      {
        c() {
          (ct(t.$$.fragment),
            (r = xe()),
            o && o.c(),
            (i = xe()),
            ct(n.$$.fragment));
        },
        l(e) {
          (dt(t.$$.fragment, e),
            (r = Ve(e)),
            o && o.l(e),
            (i = Ve(e)),
            dt(n.$$.fragment, e));
        },
        m(e, l) {
          (ut(t, e, l),
            _e(e, r, l),
            o && o.m(e, l),
            _e(e, i, l),
            ut(n, e, l),
            (a = !0));
        },
        p(e, r) {
          const a = {};
          (1 & r && (a.page = e[0].number),
            4 & r && (a.pageWidth = e[2]),
            8 & r && (a.pageHeight = e[3]),
            t.$set(a),
            e[6].bookmarkPage.enabled && 1 === e[7]
              ? o
                ? (o.p(e, r), 192 & r && lt(o, 1))
                : ((o = bo(e)), o.c(), lt(o, 1), o.m(i.parentNode, i))
              : o &&
                (at(),
                st(o, 1, 1, () => {
                  o = null;
                }),
                ot()));
          const l = {};
          (1 & r && (l.page = e[0].number), n.$set(l));
        },
        i(e) {
          a || (lt(t.$$.fragment, e), lt(o), lt(n.$$.fragment, e), (a = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), st(o), st(n.$$.fragment, e), (a = !1));
        },
        d(e) {
          (ft(t, e), e && me(r), o && o.d(e), e && me(i), ft(n, e));
        },
      }
    );
  }
  function bo(e) {
    let t, r, i, n, a;
    return (
      (r = new no({ props: { isBookmarked: e[5], onClick: e[16] } })),
      {
        c() {
          ((t = ye("div")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          Me(t, "class", "or-page-bookmarkbutton svelte-w4unnf");
        },
        m(o, l) {
          (_e(o, t, l),
            ut(r, t, null),
            (i = !0),
            n || ((a = $e(t, "click", ke(Ee(e[15])))), (n = !0)));
        },
        p(e, t) {
          const i = {};
          (32 & t && (i.isBookmarked = e[5]),
            33 & t && (i.onClick = e[16]),
            r.$set(i));
        },
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r), (n = !1), a());
        },
      }
    );
  }
  function $o(e) {
    let t, r, i, n, a;
    i = new In({
      props: {
        page: e[0],
        pageWidth: e[2],
        pageHeight: e[3],
        tilesType: "div",
      },
    });
    let o = e[4] && xo(e);
    return {
      c() {
        ((t = ye("div")),
          (r = ye("div")),
          ct(i.$$.fragment),
          (n = xe()),
          o && o.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var a = Le(t);
        r = Te(a, "DIV", { class: !0, style: !0 });
        var l = Le(r);
        (dt(i.$$.fragment, l),
          (n = Ve(l)),
          o && o.l(l),
          l.forEach(me),
          a.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "class", "or-page-content svelte-w4unnf"),
          Pe(r, "background-image", "url(" + e[0].ld.img + ")"),
          je(
            r,
            "or-page-content-mobile",
            Boolean(
              navigator.userAgent &&
              (navigator.userAgent.match(/Android/g) ||
                navigator.userAgent.match(/iPad/g) ||
                navigator.userAgent.match(/iPhone/g)),
            ),
          ),
          Me(t, "class", "or-page svelte-w4unnf"));
      },
      m(l, s) {
        (_e(l, t, s),
          ge(t, r),
          ut(i, r, null),
          ge(r, n),
          o && o.m(r, null),
          e[17](r),
          (a = !0));
      },
      p(e, [t]) {
        const n = {};
        (1 & t && (n.page = e[0]),
          4 & t && (n.pageWidth = e[2]),
          8 & t && (n.pageHeight = e[3]),
          i.$set(n),
          e[4]
            ? o
              ? (o.p(e, t), 16 & t && lt(o, 1))
              : ((o = xo(e)), o.c(), lt(o, 1), o.m(r, null))
            : o &&
              (at(),
              st(o, 1, 1, () => {
                o = null;
              }),
              ot()),
          (!a || 1 & t) &&
            Pe(r, "background-image", "url(" + e[0].ld.img + ")"));
      },
      i(e) {
        a || (lt(i.$$.fragment, e), lt(o), (a = !0));
      },
      o(e) {
        (st(i.$$.fragment, e), st(o), (a = !1));
      },
      d(r) {
        (r && me(t), ft(i), o && o.d(), e[17](null));
      },
    };
  }
  function Eo(e, t, r) {
    let i, n, a, o, l;
    (re(e, kt, (e) => r(12, (i = e))),
      re(e, tr, (e) => r(13, (n = e))),
      re(e, Xt, (e) => r(14, (a = e))),
      re(e, Lt, (e) => r(6, (o = e))),
      re(e, Tt, (e) => r(7, (l = e))));
    let s,
      { page: c } = t,
      { clientWidth: d } = t,
      { clientHeight: u } = t,
      f = 0,
      h = 0,
      p = a,
      g = n,
      _ = Ir(c.number - 1, 2),
      m = !1;
    Ze(
      Dt.subscribe(() => {
        r(4, (_ = Ir(c.number - 1, 1)));
      }),
    );
    return (
      (e.$$set = (e) => {
        ("page" in e && r(0, (c = e.page)),
          "clientWidth" in e && r(8, (d = e.clientWidth)),
          "clientHeight" in e && r(9, (u = e.clientHeight)));
      }),
      (e.$$.update = () => {
        (28418 & e.$$.dirty &&
          (s &&
            (u || d || a !== p || n !== g) &&
            (function () {
              const e = d / (mi() ? 2 : 1),
                t = e / u,
                i = c.ld.width / c.ld.height,
                a = c.ld.height / c.ld.width;
              ("horizontal" === n
                ? t > i
                  ? (r(2, (f = u * i)), r(3, (h = u)))
                  : (r(2, (f = e)), r(3, (h = e * a)))
                : (r(2, (f = Math.min(e, 800))), r(3, (h = f * a))),
                r(1, (s.style.width = `${f}px`), s),
                r(1, (s.style.height = `${h}px`), s));
            })(),
          r(10, (p = a)),
          r(11, (g = n))),
          4097 & e.$$.dirty && r(5, (m = i.includes(c.number))));
      }),
      [
        c,
        s,
        f,
        h,
        _,
        m,
        o,
        l,
        d,
        u,
        p,
        g,
        i,
        n,
        a,
        function (t) {
          qe.call(this, e, t);
        },
        () => {
          (!(function (e, t) {
            Jn({ type: t ? "page.unbookmark" : "page.bookmark", page: e });
          })(c.number, m),
            yi(c.number, m));
        },
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((s = e), r(1, s));
          });
        },
      ]
    );
  }
  class ko extends gt {
    constructor(e) {
      (super(),
        pt(this, e, Eo, $o, J, { page: 0, clientWidth: 8, clientHeight: 9 }));
    }
  }
  function Mo(e, t, r) {
    const i = e.slice();
    return ((i[35] = t[r]), i);
  }
  function Lo(e) {
    let t, r;
    return (
      (t = new ko({
        props: { page: e[35], clientWidth: e[1], clientHeight: e[0] },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (8 & r[0] && (i.page = e[35]),
            2 & r[0] && (i.clientWidth = e[1]),
            1 & r[0] && (i.clientHeight = e[0]),
            t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Do(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l = e[3].pages,
      s = [];
    for (let t = 0; t < l.length; t += 1) s[t] = Lo(Mo(e, l, t));
    const c = (e) =>
      st(s[e], 1, 1, () => {
        s[e] = null;
      });
    return {
      c() {
        ((t = ye("div")), (r = ye("div")));
        for (let e = 0; e < s.length; e += 1) s[e].c();
        this.h();
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Le(t);
        r = Te(i, "DIV", { class: !0 });
        var n = Le(r);
        for (let e = 0; e < s.length; e += 1) s[e].l(n);
        (n.forEach(me), i.forEach(me), this.h());
      },
      h() {
        (Me(r, "class", "or-pages svelte-7zlv28"),
          je(r, "or-pages-even", e[3].pages.length % 2 == 0),
          Me(t, "class", "or-pages-control svelte-7zlv28"),
          Qe(() => e[15].call(t)));
      },
      m(l, c) {
        (_e(l, t, c), ge(t, r));
        for (let e = 0; e < s.length; e += 1) s[e] && s[e].m(r, null);
        (e[14](r),
          (i = Fe(t, e[15].bind(t))),
          e[16](t),
          (n = !0),
          a ||
            ((o = [
              $e(t, "panstart", e[17]),
              $e(t, "panmove", e[18]),
              $e(t, "pancancel", e[19]),
              $e(t, "panend", e[20]),
              $e(t, "pinchstart", e[21]),
              $e(t, "pinchmove", e[22]),
              $e(t, "pinchcancel", e[11]()),
              $e(t, "pinchend", e[11]()),
              $e(t, "tap", e[23]),
              $e(t, "wheel", e[24]),
              ce(Qi.pan.call(null, t, { threshold: 2, pointers: 1 })),
              ce(Qi.pinch.call(null, t, { enable: !0 })),
              ce(Qi.tap.call(null, t, { taps: 2 })),
            ]),
            (a = !0)));
      },
      p(e, t) {
        if (11 & t[0]) {
          let i;
          for (l = e[3].pages, i = 0; i < l.length; i += 1) {
            const n = Mo(e, l, i);
            s[i]
              ? (s[i].p(n, t), lt(s[i], 1))
              : ((s[i] = Lo(n)), s[i].c(), lt(s[i], 1), s[i].m(r, null));
          }
          for (at(), i = l.length; i < s.length; i += 1) c(i);
          ot();
        }
        (!n || 8 & t[0]) && je(r, "or-pages-even", e[3].pages.length % 2 == 0);
      },
      i(e) {
        if (!n) {
          for (let e = 0; e < l.length; e += 1) lt(s[e]);
          n = !0;
        }
      },
      o(e) {
        s = s.filter(Boolean);
        for (let e = 0; e < s.length; e += 1) st(s[e]);
        n = !1;
      },
      d(r) {
        (r && me(t), ve(s, r), e[14](null), i(), e[16](null), (a = !1), W(o));
      },
    };
  }
  function So(e, t, r) {
    let i, n, a, o, l, s, c, d, u, f, h, p, g;
    (re(e, tr, (e) => r(13, (i = e))),
      re(e, Dt, (e) => r(28, (n = e))),
      re(e, yt, (e) => r(29, (a = e))),
      re(e, Tt, (e) => r(30, (o = e))),
      re(e, er, (e) => r(31, (l = e))),
      re(e, Kt, (e) => r(32, (s = e))),
      re(e, sr, (e) => r(33, (c = e))),
      re(e, lr, (e) => r(34, (d = e))),
      re(e, Gt, (e) => r(2, (u = e))),
      re(e, At, (e) => r(3, (f = e))),
      re(e, Wt, (e) => r(4, (h = e))));
    let _,
      m = null,
      v = null;
    function y(e) {
      if ((e.preventDefault(), "horizontal" === i)) {
        const t = o;
        (Qr(e.deltaY > 0 ? 0.9 * o : 1.1 * o),
          ii(t, { x: e.clientX, y: e.clientY }));
      } else if ("vertical" === i) {
        se(yt, (a = !1), a);
        const [t, r] = Pr(d - (Wr() ? e.deltaX : 0), c - e.deltaY);
        (ei(t, r, s, l), Fr(), se(yt, (a = !0), a));
      }
    }
    function C(e) {
      m = e;
    }
    function w(e) {
      m &&
        (("horizontal" === i || Wr()) && ei(d + e.deltaX - m.deltaX, c, s, l),
        ("vertical" === i || Wr()) && ei(d, c + e.deltaY - m.deltaY, s, l),
        ("horizontal" !== i || Wr()) && Fr(),
        (m = e));
    }
    function x(e) {
      if ("horizontal" !== i || Wr()) {
        const [e, t] = Pr(d, c);
        ei(e, t, s, l, { duration: 200 });
      } else {
        if ((!Zr() && e.velocityX >= 0.75) || (Zr() && e.velocityX <= -0.75))
          Rr();
        else if (
          (!Zr() && e.velocityX <= -0.75) ||
          (Zr() && e.velocityX >= 0.75)
        )
          Ur();
        else {
          const e = Or();
          n !== e && qr(e);
        }
        ti(!0);
      }
      m = null;
    }
    function b(e) {
      v = e;
    }
    function $(e) {
      if (v) {
        const t = o;
        (Qr(Math.min(Math.max(0.975, e.scale), 1.025) * o),
          ii(t, { x: e.center.x, y: e.center.y }),
          (v = e));
      }
    }
    function E(e) {
      if (!e.target.classList.contains("or-box")) {
        const t = o;
        (!(function () {
          const e = te(Lt);
          te(Tt) < e.zoomMax ? Jr() : Kr();
        })(),
          ii(t, e.center, !0));
      }
    }
    (Ne(() => {
      ((_ = Dt.subscribe(() => {
        a && ti(!0);
      })),
        n > 0 &&
          "vertical" === i &&
          setTimeout(() => {
            ti();
          }, 100));
    }),
      Ze(() => {
        _ && _();
      }));
    return (
      (e.$$.update = () => {
        8193 & e.$$.dirty[0] &&
          (g || i) &&
          (Kr(),
          setTimeout(() => {
            ti();
          }, 1));
      }),
      [
        g,
        p,
        u,
        f,
        h,
        y,
        C,
        w,
        x,
        b,
        $,
        function () {
          v = null;
        },
        E,
        i,
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((h = e), Wt.set(h));
          });
        },
        function () {
          ((p = this.clientWidth), (g = this.clientHeight), r(1, p), r(0, g));
        },
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((u = e), Gt.set(u));
          });
        },
        ({ detail: e }) => C(e),
        ({ detail: e }) => w(e),
        ({ detail: e }) => x(e),
        ({ detail: e }) => x(e),
        ({ detail: e }) => b(e),
        ({ detail: e }) => $(e),
        ({ detail: e }) => E(e),
        (e) => y(e),
      ]
    );
  }
  class To extends gt {
    constructor(e) {
      (super(), pt(this, e, So, Do, J, {}, null, [-1, -1]));
    }
  }
  function Ao(e) {
    let t, r;
    return (
      (t = new tn({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Bo(e) {
    let t, r;
    return (
      (t = new an({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Vo(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d = "left" === e[0] && Ao(),
      u = "right" === e[0] && Bo();
    return {
      c() {
        ((t = ye("button")),
          d && d.c(),
          (r = xe()),
          u && u.c(),
          (i = xe()),
          (n = ye("span")),
          (a = we("P ")),
          (o = we(e[1])),
          this.h());
      },
      l(l) {
        t = Te(l, "BUTTON", { class: !0, "data-testid": !0 });
        var s = Le(t);
        (d && d.l(s),
          (r = Ve(s)),
          u && u.l(s),
          (i = Ve(s)),
          (n = Te(s, "SPAN", { class: !0 })));
        var c = Le(n);
        ((a = Be(c, "P ")),
          (o = Be(c, e[1])),
          c.forEach(me),
          s.forEach(me),
          this.h());
      },
      h() {
        (Me(n, "class", "svelte-1wzuept"),
          Me(t, "class", "or-navigationbutton svelte-1wzuept"),
          Me(t, "data-testid", e[2]));
      },
      m(f, h) {
        (_e(f, t, h),
          d && d.m(t, null),
          ge(t, r),
          u && u.m(t, null),
          ge(t, i),
          ge(t, n),
          ge(n, a),
          ge(n, o),
          (l = !0),
          s ||
            ((c = $e(
              t,
              "click",
              Ee(function () {
                X(e[3]) && e[3].apply(this, arguments);
              }),
            )),
            (s = !0)));
      },
      p(n, [a]) {
        ("left" === (e = n)[0]
          ? d
            ? 1 & a && lt(d, 1)
            : ((d = Ao()), d.c(), lt(d, 1), d.m(t, r))
          : d &&
            (at(),
            st(d, 1, 1, () => {
              d = null;
            }),
            ot()),
          "right" === e[0]
            ? u
              ? 1 & a && lt(u, 1)
              : ((u = Bo()), u.c(), lt(u, 1), u.m(t, i))
            : u &&
              (at(),
              st(u, 1, 1, () => {
                u = null;
              }),
              ot()),
          (!l || 2 & a) && Ie(o, e[1]),
          (!l || 4 & a) && Me(t, "data-testid", e[2]));
      },
      i(e) {
        l || (lt(d), lt(u), (l = !0));
      },
      o(e) {
        (st(d), st(u), (l = !1));
      },
      d(e) {
        (e && me(t), d && d.d(), u && u.d(), (s = !1), c());
      },
    };
  }
  function Io(e, t, r) {
    let { direction: i = "left" } = t,
      { page: n } = t,
      { testid: a = "" } = t,
      { onClick: o } = t;
    return (
      (e.$$set = (e) => {
        ("direction" in e && r(0, (i = e.direction)),
          "page" in e && r(1, (n = e.page)),
          "testid" in e && r(2, (a = e.testid)),
          "onClick" in e && r(3, (o = e.onClick)));
      }),
      [i, n, a, o]
    );
  }
  class Po extends gt {
    constructor(e) {
      (super(),
        pt(this, e, Io, Vo, J, {
          direction: 0,
          page: 1,
          testid: 2,
          onClick: 3,
        }));
    }
  }
  function Oo(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w,
      x,
      b,
      $,
      E,
      k,
      M,
      L,
      D,
      S,
      T,
      A,
      B,
      V,
      I,
      P,
      O,
      F,
      j,
      H,
      z,
      Y,
      N,
      Z,
      q,
      R,
      G,
      W,
      X,
      J,
      Q,
      K,
      ee,
      te,
      re,
      ie,
      ne,
      ae,
      oe,
      le,
      se;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("g")),
          (i = Ce("rect")),
          (n = Ce("rect")),
          (a = Ce("rect")),
          (o = Ce("rect")),
          (l = Ce("rect")),
          (s = Ce("rect")),
          (c = Ce("rect")),
          (d = Ce("rect")),
          (u = Ce("rect")),
          (f = Ce("rect")),
          (h = Ce("rect")),
          (p = Ce("rect")),
          (g = Ce("rect")),
          (_ = Ce("rect")),
          (m = Ce("rect")),
          (v = Ce("rect")),
          (y = Ce("rect")),
          (C = Ce("rect")),
          (w = Ce("g")),
          (x = Ce("rect")),
          (b = Ce("rect")),
          ($ = Ce("g")),
          (E = Ce("path")),
          (k = Ce("ellipse")),
          (M = Ce("rect")),
          (L = Ce("rect")),
          (D = Ce("rect")),
          (S = Ce("rect")),
          (T = Ce("rect")),
          (A = Ce("rect")),
          (B = Ce("path")),
          (V = Ce("path")),
          (I = Ce("path")),
          (P = Ce("path")),
          (O = Ce("path")),
          (F = Ce("path")),
          (j = Ce("path")),
          (H = Ce("path")),
          (z = Ce("defs")),
          (Y = Ce("filter")),
          (N = Ce("feFlood")),
          (Z = Ce("feColorMatrix")),
          (q = Ce("feOffset")),
          (R = Ce("feGaussianBlur")),
          (G = Ce("feComposite")),
          (W = Ce("feColorMatrix")),
          (X = Ce("feBlend")),
          (J = Ce("feBlend")),
          (Q = Ce("filter")),
          (K = Ce("feFlood")),
          (ee = Ce("feColorMatrix")),
          (te = Ce("feOffset")),
          (re = Ce("feGaussianBlur")),
          (ie = Ce("feComposite")),
          (ne = Ce("feColorMatrix")),
          (ae = Ce("feBlend")),
          (oe = Ce("feBlend")),
          (le = Ce("clipPath")),
          (se = Ce("rect")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var U = Le(t);
        r = Ae(U, "g", { "clip-path": !0 });
        var ce = Le(r);
        ((i = Ae(ce, "rect", {
          width: !0,
          height: !0,
          transform: !0,
          fill: !0,
        })),
          Le(i).forEach(me),
          (n = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(n).forEach(me),
          (a = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(a).forEach(me),
          (o = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(o).forEach(me),
          (l = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(l).forEach(me),
          (s = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(s).forEach(me),
          (c = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(c).forEach(me),
          (d = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(d).forEach(me),
          (u = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(u).forEach(me),
          (f = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(f).forEach(me),
          (h = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(h).forEach(me),
          (p = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(p).forEach(me),
          (g = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(g).forEach(me),
          (_ = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(_).forEach(me),
          (m = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(m).forEach(me),
          (v = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(v).forEach(me),
          (y = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(y).forEach(me),
          (C = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            fill: !0,
            "fill-opacity": !0,
          })),
          Le(C).forEach(me),
          (w = Ae(ce, "g", { filter: !0 })));
        var de = Le(w);
        ((x = Ae(de, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(x).forEach(me),
          de.forEach(me),
          (b = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(b).forEach(me),
          ($ = Ae(ce, "g", { filter: !0 })));
        var ue = Le($);
        ((E = Ae(ue, "path", {
          "fill-rule": !0,
          "clip-rule": !0,
          d: !0,
          fill: !0,
        })),
          Le(E).forEach(me),
          (k = Ae(ue, "ellipse", { rx: !0, ry: !0, transform: !0, fill: !0 })),
          Le(k).forEach(me),
          (M = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(M).forEach(me),
          (L = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(L).forEach(me),
          (D = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(D).forEach(me),
          (S = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(S).forEach(me),
          (T = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(T).forEach(me),
          (A = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(A).forEach(me),
          (B = Ae(ue, "path", { d: !0, fill: !0 })),
          Le(B).forEach(me),
          (V = Ae(ue, "path", { d: !0, fill: !0 })),
          Le(V).forEach(me),
          (I = Ae(ue, "path", { d: !0, fill: !0 })),
          Le(I).forEach(me),
          (P = Ae(ue, "path", { d: !0, fill: !0 })),
          Le(P).forEach(me),
          (O = Ae(ue, "path", { d: !0, fill: !0 })),
          Le(O).forEach(me),
          (F = Ae(ue, "path", { d: !0, fill: !0 })),
          Le(F).forEach(me),
          (j = Ae(ue, "path", { d: !0, fill: !0 })),
          Le(j).forEach(me),
          (H = Ae(ue, "path", { d: !0, fill: !0 })),
          Le(H).forEach(me),
          ue.forEach(me),
          ce.forEach(me),
          (z = Ae(U, "defs", {})));
        var fe = Le(z);
        Y = Ae(fe, "filter", {
          id: !0,
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          filterUnits: !0,
          "color-interpolation-filters": !0,
        });
        var he = Le(Y);
        ((N = Ae(he, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(N).forEach(me),
          (Z = Ae(he, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(Z).forEach(me),
          (q = Ae(he, "feOffset", { dx: !0, dy: !0 })),
          Le(q).forEach(me),
          (R = Ae(he, "feGaussianBlur", { stdDeviation: !0 })),
          Le(R).forEach(me),
          (G = Ae(he, "feComposite", { in2: !0, operator: !0 })),
          Le(G).forEach(me),
          (W = Ae(he, "feColorMatrix", { type: !0, values: !0 })),
          Le(W).forEach(me),
          (X = Ae(he, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(X).forEach(me),
          (J = Ae(he, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(J).forEach(me),
          he.forEach(me),
          (Q = Ae(fe, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var pe = Le(Q);
        ((K = Ae(pe, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(K).forEach(me),
          (ee = Ae(pe, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(ee).forEach(me),
          (te = Ae(pe, "feOffset", { dy: !0 })),
          Le(te).forEach(me),
          (re = Ae(pe, "feGaussianBlur", { stdDeviation: !0 })),
          Le(re).forEach(me),
          (ie = Ae(pe, "feComposite", { in2: !0, operator: !0 })),
          Le(ie).forEach(me),
          (ne = Ae(pe, "feColorMatrix", { type: !0, values: !0 })),
          Le(ne).forEach(me),
          (ae = Ae(pe, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(ae).forEach(me),
          (oe = Ae(pe, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(oe).forEach(me),
          pe.forEach(me),
          (le = Ae(fe, "clipPath", { id: !0 })));
        var ge = Le(le);
        ((se = Ae(ge, "rect", {
          width: !0,
          height: !0,
          fill: !0,
          transform: !0,
        })),
          Le(se).forEach(me),
          ge.forEach(me),
          fe.forEach(me),
          U.forEach(me),
          this.h());
      },
      h() {
        (Me(i, "width", "84"),
          Me(i, "height", "80"),
          Me(i, "transform", "translate(0 -12)"),
          Me(i, "fill", "currentColor"),
          Me(n, "x", "30"),
          Me(n, "y", "5.34766"),
          Me(n, "width", "43.8405"),
          Me(n, "height", "1.56573"),
          Me(n, "rx", "0.782866"),
          Me(n, "transform", "rotate(-15 30 5.34766)"),
          Me(n, "fill", "white"),
          Me(n, "fill-opacity", "0.1"),
          Me(a, "x", "30.709"),
          Me(a, "y", "7.99414"),
          Me(a, "width", "43.8405"),
          Me(a, "height", "23.486"),
          Me(a, "rx", "1.1743"),
          Me(a, "transform", "rotate(-15 30.709 7.99414)"),
          Me(a, "fill", "white"),
          Me(a, "fill-opacity", "0.1"),
          Me(o, "x", "37.0918"),
          Me(o, "y", "31.8145"),
          Me(o, "width", "43.8405"),
          Me(o, "height", "1.56573"),
          Me(o, "rx", "0.782866"),
          Me(o, "transform", "rotate(-15 37.0918 31.8145)"),
          Me(o, "fill", "white"),
          Me(o, "fill-opacity", "0.1"),
          Me(l, "x", "37.8008"),
          Me(l, "y", "34.4609"),
          Me(l, "width", "43.8405"),
          Me(l, "height", "1.56573"),
          Me(l, "rx", "0.782866"),
          Me(l, "transform", "rotate(-15 37.8008 34.4609)"),
          Me(l, "fill", "white"),
          Me(l, "fill-opacity", "0.1"),
          Me(s, "x", "38.5098"),
          Me(s, "y", "37.1074"),
          Me(s, "width", "43.8405"),
          Me(s, "height", "1.56573"),
          Me(s, "rx", "0.782866"),
          Me(s, "transform", "rotate(-15 38.5098 37.1074)"),
          Me(s, "fill", "white"),
          Me(s, "fill-opacity", "0.1"),
          Me(c, "x", "39.2188"),
          Me(c, "y", "39.7539"),
          Me(c, "width", "43.8405"),
          Me(c, "height", "1.56573"),
          Me(c, "rx", "0.782866"),
          Me(c, "transform", "rotate(-15 39.2188 39.7539)"),
          Me(c, "fill", "white"),
          Me(c, "fill-opacity", "0.1"),
          Me(d, "x", "39.9277"),
          Me(d, "y", "42.4014"),
          Me(d, "width", "43.8405"),
          Me(d, "height", "1.56573"),
          Me(d, "rx", "0.782866"),
          Me(d, "transform", "rotate(-15 39.9277 42.4014)"),
          Me(d, "fill", "white"),
          Me(d, "fill-opacity", "0.1"),
          Me(u, "x", "40.6367"),
          Me(u, "y", "45.0479"),
          Me(u, "width", "43.8405"),
          Me(u, "height", "1.56573"),
          Me(u, "rx", "0.782866"),
          Me(u, "transform", "rotate(-15 40.6367 45.0479)"),
          Me(u, "fill", "white"),
          Me(u, "fill-opacity", "0.1"),
          Me(f, "x", "41.3477"),
          Me(f, "y", "47.6943"),
          Me(f, "width", "43.8405"),
          Me(f, "height", "1.56573"),
          Me(f, "rx", "0.782866"),
          Me(f, "transform", "rotate(-15 41.3477 47.6943)"),
          Me(f, "fill", "white"),
          Me(f, "fill-opacity", "0.1"),
          Me(h, "x", "42.0566"),
          Me(h, "y", "50.3408"),
          Me(h, "width", "23.486"),
          Me(h, "height", "1.56573"),
          Me(h, "rx", "0.782866"),
          Me(h, "transform", "rotate(-15 42.0566 50.3408)"),
          Me(h, "fill", "white"),
          Me(h, "fill-opacity", "0.1"),
          Me(p, "x", "42.7656"),
          Me(p, "y", "52.9873"),
          Me(p, "width", "23.486"),
          Me(p, "height", "1.56573"),
          Me(p, "rx", "0.782866"),
          Me(p, "transform", "rotate(-15 42.7656 52.9873)"),
          Me(p, "fill", "white"),
          Me(p, "fill-opacity", "0.1"),
          Me(g, "x", "43.4746"),
          Me(g, "y", "55.6348"),
          Me(g, "width", "23.486"),
          Me(g, "height", "1.56573"),
          Me(g, "rx", "0.782866"),
          Me(g, "transform", "rotate(-15 43.4746 55.6348)"),
          Me(g, "fill", "white"),
          Me(g, "fill-opacity", "0.1"),
          Me(_, "x", "44.1836"),
          Me(_, "y", "58.2812"),
          Me(_, "width", "23.486"),
          Me(_, "height", "1.56573"),
          Me(_, "rx", "0.782866"),
          Me(_, "transform", "rotate(-15 44.1836 58.2812)"),
          Me(_, "fill", "white"),
          Me(_, "fill-opacity", "0.1"),
          Me(m, "x", "44.8926"),
          Me(m, "y", "60.9277"),
          Me(m, "width", "23.486"),
          Me(m, "height", "1.56573"),
          Me(m, "rx", "0.782866"),
          Me(m, "transform", "rotate(-15 44.8926 60.9277)"),
          Me(m, "fill", "white"),
          Me(m, "fill-opacity", "0.1"),
          Me(v, "x", "45.6016"),
          Me(v, "y", "63.5742"),
          Me(v, "width", "23.486"),
          Me(v, "height", "1.56573"),
          Me(v, "rx", "0.782866"),
          Me(v, "transform", "rotate(-15 45.6016 63.5742)"),
          Me(v, "fill", "white"),
          Me(v, "fill-opacity", "0.1"),
          Me(y, "x", "46.3105"),
          Me(y, "y", "66.2207"),
          Me(y, "width", "23.486"),
          Me(y, "height", "1.56573"),
          Me(y, "rx", "0.782866"),
          Me(y, "transform", "rotate(-15 46.3105 66.2207)"),
          Me(y, "fill", "white"),
          Me(y, "fill-opacity", "0.1"),
          Me(C, "x", "65.9785"),
          Me(C, "y", "44.3359"),
          Me(C, "width", "19.1802"),
          Me(C, "height", "17.6145"),
          Me(C, "rx", "1.1743"),
          Me(C, "transform", "rotate(-15 65.9785 44.3359)"),
          Me(C, "fill", "white"),
          Me(C, "fill-opacity", "0.1"),
          Me(x, "x", "9"),
          Me(x, "y", "18"),
          Me(x, "width", "65.6301"),
          Me(x, "height", "55.001"),
          Me(x, "rx", "3.17438"),
          Me(x, "fill", "white"),
          Me(w, "filter", "url(#filter0_d_30518_43871)"),
          Me(b, "x", "11.3809"),
          Me(b, "y", "20.8535"),
          Me(b, "width", "60.8743"),
          Me(b, "height", "43.7534"),
          Me(b, "rx", "0.793596"),
          Me(b, "fill", "#E5EBF1"),
          Me(E, "fill-rule", "evenodd"),
          Me(E, "clip-rule", "evenodd"),
          Me(
            E,
            "d",
            "M48.9712 44.0241C48.9712 44.0241 47.416 45.1119 45.6059 45.327C42.4849 45.6977 39.5422 43.8196 38.8394 39.0263C38.5097 36.7776 39.203 35.0094 40.6387 34.8388C41.138 34.7795 41.6634 34.8977 42.0276 35.2157C41.2318 35.8521 40.8539 36.7399 40.9841 37.6276C41.2097 39.1662 42.9524 40.2235 44.8249 40.001C46.5103 39.8008 47.7447 38.6909 47.8659 37.3519C47.8621 37.1816 47.8519 36.8234 47.8415 36.7527L47.7982 36.4568C47.2621 34.5337 44.7097 33.1511 41.4014 33.5441C36.8448 34.0854 33.1139 37.6594 33.8428 42.6302C34.4762 46.9502 37.9131 50.0339 42.9067 49.4407C45.341 49.1515 47.9313 47.7601 49.4949 44.5639L48.9712 44.0241ZM44.7079 38.9C45.7955 38.7708 46.5682 37.9222 46.4336 37.0046C46.2991 36.087 45.3083 35.4479 44.2206 35.5771C43.133 35.7063 42.3603 36.5549 42.4949 37.4725C42.6294 38.3901 43.6202 39.0292 44.7079 38.9Z",
          ),
          Me(E, "fill", "#1D73A5"),
          Me(k, "rx", "0.847456"),
          Me(k, "ry", "0.807213"),
          Me(
            k,
            "transform",
            "matrix(0.993303 -0.116452 0.146978 0.989267 44.4624 37.2379)",
          ),
          Me(k, "fill", "#1D73A5"),
          Me(M, "x", "18"),
          Me(M, "y", "25.001"),
          Me(M, "width", "48.8727"),
          Me(M, "height", "1.74545"),
          Me(M, "rx", "0.872727"),
          Me(M, "fill", "#C8D7DE"),
          Me(L, "x", "18"),
          Me(L, "y", "28.0557"),
          Me(L, "width", "48.8727"),
          Me(L, "height", "26.1818"),
          Me(L, "rx", "1.30909"),
          Me(L, "fill", "#C8D7DE"),
          Me(D, "x", "18"),
          Me(D, "y", "55.5469"),
          Me(D, "width", "48.8727"),
          Me(D, "height", "1.74545"),
          Me(D, "rx", "0.872727"),
          Me(D, "fill", "#C8D7DE"),
          Me(S, "x", "18"),
          Me(S, "y", "58.6006"),
          Me(S, "width", "48.8727"),
          Me(S, "height", "1.74545"),
          Me(S, "rx", "0.872727"),
          Me(S, "fill", "#C8D7DE"),
          Me(T, "x", "18"),
          Me(T, "y", "61.6553"),
          Me(T, "width", "48.8727"),
          Me(T, "height", "1.74545"),
          Me(T, "rx", "0.872727"),
          Me(T, "fill", "#C8D7DE"),
          Me(A, "x", "19.918"),
          Me(A, "y", "32.9512"),
          Me(A, "width", "46.1639"),
          Me(A, "height", "16.7869"),
          Me(A, "rx", "8.39344"),
          Me(A, "fill", "white"),
          Me(
            B,
            "d",
            "M35.5485 40.3247L35.1367 40.3247L35.1367 39.5864L36.9153 39.5864L36.9153 42.5067L37.2901 42.5067L37.2901 43.245L35.1367 43.245L35.1367 42.5067L35.5485 42.5067L35.5485 40.3247ZM35.5485 38.1973L36.9153 38.1973L36.9153 39.2302L35.5485 39.2302L35.5485 38.1973Z",
          ),
          Me(B, "fill", "#15202B"),
          Me(
            V,
            "d",
            "M42.5638 41.4653L42.1523 41.4653L42.1523 40.727L43.9309 40.727L43.9309 43.6464L44.3057 43.6464L44.3057 44.3847L42.1523 44.3847L42.1523 43.6464L42.5638 43.6464L42.5638 41.4653ZM42.5638 39.3379L43.9309 39.3379L43.9309 40.3713L42.5638 40.3713L42.5638 39.3379Z",
          ),
          Me(V, "fill", "#15202B"),
          Me(
            I,
            "d",
            "M49.9137 41.4657L49.502 41.4657L49.502 40.7275L51.1925 40.7275L51.1925 41.4657L51.207 41.4657C51.3174 41.0026 51.6701 40.6201 52.2213 40.6201C52.4124 40.6201 52.53 40.6401 52.574 40.6738L52.574 41.8213C52.4653 41.7694 52.3439 41.744 52.2213 41.7476C51.6994 41.7476 51.2797 42.1568 51.2797 42.8347L51.2797 43.6468L51.7943 43.6468L51.7943 44.3851L49.502 44.3851L49.502 43.6468L49.9137 43.6468L49.9137 41.4657Z",
          ),
          Me(I, "fill", "#15202B"),
          Me(
            P,
            "d",
            "M53.1754 41.4653L52.7637 41.4653L52.7637 40.727L54.5422 40.727L54.5422 43.6464L54.9171 43.6464L54.9171 44.3847L52.7637 44.3847L52.7637 43.6464L53.1754 43.6464L53.1754 41.4653ZM53.1754 39.3379L54.5422 39.3379L54.5422 40.3713L53.1754 40.3713L53.1754 39.3379Z",
          ),
          Me(P, "fill", "#15202B"),
          Me(
            O,
            "d",
            "M57.719 40.7272L58.6746 40.7272L58.6746 41.8949L57.6312 41.8949C57.6312 41.5124 57.4475 41.3045 57.0065 41.3045C56.6464 41.3045 56.4466 41.4385 56.4466 41.653C56.4466 41.7806 56.5484 41.8947 56.7922 41.9551L57.6447 42.1766C58.431 42.3781 58.7389 42.6597 58.7389 43.3243C58.7389 44.0893 58.1282 44.492 57.3205 44.492C56.5855 44.492 56.3649 44.2236 56.2473 44.0086L56.2346 44.0086L56.2346 44.3846L55.235 44.3846L55.235 43.1365L56.3227 43.1365C56.3227 43.3512 56.3667 43.5258 56.4624 43.6331C56.5642 43.7472 56.727 43.8076 56.9767 43.8076C57.3223 43.8076 57.506 43.6399 57.506 43.4451C57.506 43.2708 57.4251 43.2172 57.021 43.0966L56.3153 42.8818C55.6246 42.6727 55.2129 42.4255 55.2129 41.7409C55.2129 41.0026 55.9404 40.6201 56.6461 40.6201C57.1016 40.6201 57.3884 40.7207 57.719 41.0228L57.719 40.7272Z",
          ),
          Me(O, "fill", "#15202B"),
          Me(
            F,
            "d",
            "M45.0108 40.1504L44.5996 40.1504L44.5996 39.4121L46.3782 39.4121L46.3782 41.2309L46.3929 41.2309C46.5105 40.8886 46.9734 40.6202 47.6055 40.6202C49.1194 40.6202 49.1194 42.137 49.1194 42.5597C49.1194 43.5194 48.7298 44.4926 47.5541 44.4926C46.9512 44.4926 46.5471 44.3113 46.3046 43.8013L46.2899 43.8013L46.2899 44.3852L44.5996 44.3852L44.5996 43.647L45.0108 43.647L45.0108 40.1504ZM47.0467 43.7153C47.6198 43.7153 47.7083 43.2119 47.7083 42.5608C47.7083 41.8563 47.62 41.3989 47.0467 41.3989C46.4293 41.3989 46.3341 42.117 46.3341 42.5608C46.3341 42.9758 46.4443 43.7153 47.0467 43.7153Z",
          ),
          Me(F, "fill", "#15202B"),
          Me(
            j,
            "d",
            "M33.0302 40.8887C33.0302 40.5869 32.9567 40.2987 32.553 40.2987C32.1932 40.2987 31.9801 40.5541 31.9801 41.0229L31.9801 42.5057L32.318 42.5057L32.318 43.2433L30.2543 43.2433L30.2543 42.5057L30.6141 42.5057L30.6141 40.8896C30.6141 40.5878 30.5409 40.2996 30.1368 40.2996C29.7771 40.2996 29.5642 40.555 29.5642 41.0238L29.5642 42.5057L29.924 42.5057L29.924 43.2433L27.7881 43.2433L27.7881 42.5057L28.1983 42.5057L28.1983 40.3254L27.7871 40.3254L27.7871 39.5877L29.4834 39.5877L29.4834 40.1982L29.4981 40.1982C29.6891 39.6616 30.1882 39.4805 30.7611 39.4805C31.2971 39.4805 31.7965 39.6952 31.87 40.1176L31.8847 40.1176C32.0976 39.5877 32.6043 39.4805 33.1698 39.4805C33.7206 39.4805 34.3962 39.6683 34.3962 40.4789L34.3962 42.5057L34.7776 42.5057L34.7776 43.2433L32.6704 43.2433L32.6704 42.5057L33.0302 42.5057L33.0302 40.8887Z",
          ),
          Me(j, "fill", "#15202B"),
          Me(
            H,
            "d",
            "M40.6087 42.5797L41.7862 42.5797L41.7862 44.3932L37.5547 44.3932L37.5547 43.6136L38.0404 43.6136L38.0404 40.364L37.5547 40.364L37.5547 39.585L40.1745 39.585L40.1745 40.364L39.4534 40.364L39.4534 43.6136L40.6087 43.6136L40.6087 42.5797Z",
          ),
          Me(H, "fill", "#15202B"),
          Me($, "filter", "url(#filter1_d_30518_43871)"),
          Me(r, "clip-path", "url(#clip0_30518_43871)"),
          Me(N, "flood-opacity", "0"),
          Me(N, "result", "BackgroundImageFix"),
          Me(Z, "in", "SourceAlpha"),
          Me(Z, "type", "matrix"),
          Me(Z, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(Z, "result", "hardAlpha"),
          Me(q, "dx", "0.529064"),
          Me(q, "dy", "1.05813"),
          Me(R, "stdDeviation", "7.14236"),
          Me(G, "in2", "hardAlpha"),
          Me(G, "operator", "out"),
          Me(W, "type", "matrix"),
          Me(W, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.45 0"),
          Me(X, "mode", "normal"),
          Me(X, "in2", "BackgroundImageFix"),
          Me(X, "result", "effect1_dropShadow_30518_43871"),
          Me(J, "mode", "normal"),
          Me(J, "in", "SourceGraphic"),
          Me(J, "in2", "effect1_dropShadow_30518_43871"),
          Me(J, "result", "shape"),
          Me(Y, "id", "filter0_d_30518_43871"),
          Me(Y, "x", "-4.75567"),
          Me(Y, "y", "4.7734"),
          Me(Y, "width", "94.2003"),
          Me(Y, "height", "83.5704"),
          Me(Y, "filterUnits", "userSpaceOnUse"),
          Me(Y, "color-interpolation-filters", "sRGB"),
          Me(K, "flood-opacity", "0"),
          Me(K, "result", "BackgroundImageFix"),
          Me(ee, "in", "SourceAlpha"),
          Me(ee, "type", "matrix"),
          Me(ee, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(ee, "result", "hardAlpha"),
          Me(te, "dy", "-5.5385"),
          Me(re, "stdDeviation", "23.2617"),
          Me(ie, "in2", "hardAlpha"),
          Me(ie, "operator", "out"),
          Me(ne, "type", "matrix"),
          Me(ne, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"),
          Me(ae, "mode", "normal"),
          Me(ae, "in2", "BackgroundImageFix"),
          Me(ae, "result", "effect1_dropShadow_30518_43871"),
          Me(oe, "mode", "normal"),
          Me(oe, "in", "SourceGraphic"),
          Me(oe, "in2", "effect1_dropShadow_30518_43871"),
          Me(oe, "result", "shape"),
          Me(Q, "id", "filter1_d_30518_43871"),
          Me(Q, "x", "-28.5234"),
          Me(Q, "y", "-27.0609"),
          Me(Q, "width", "141.92"),
          Me(Q, "height", "165.047"),
          Me(Q, "filterUnits", "userSpaceOnUse"),
          Me(Q, "color-interpolation-filters", "sRGB"),
          Me(se, "width", "84"),
          Me(se, "height", "80"),
          Me(se, "fill", "white"),
          Me(se, "transform", "translate(0 -12)"),
          Me(le, "id", "clip0_30518_43871"),
          Me(t, "class", "or-icon-tutorial-notification svelte-1ewppyz"),
          Me(t, "width", "84"),
          Me(t, "height", "64"),
          Me(t, "viewBox", "0 0 84 64"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, U) {
        (_e(e, t, U),
          ge(t, r),
          ge(r, i),
          ge(r, n),
          ge(r, a),
          ge(r, o),
          ge(r, l),
          ge(r, s),
          ge(r, c),
          ge(r, d),
          ge(r, u),
          ge(r, f),
          ge(r, h),
          ge(r, p),
          ge(r, g),
          ge(r, _),
          ge(r, m),
          ge(r, v),
          ge(r, y),
          ge(r, C),
          ge(r, w),
          ge(w, x),
          ge(r, b),
          ge(r, $),
          ge($, E),
          ge($, k),
          ge($, M),
          ge($, L),
          ge($, D),
          ge($, S),
          ge($, T),
          ge($, A),
          ge($, B),
          ge($, V),
          ge($, I),
          ge($, P),
          ge($, O),
          ge($, F),
          ge($, j),
          ge($, H),
          ge(t, z),
          ge(z, Y),
          ge(Y, N),
          ge(Y, Z),
          ge(Y, q),
          ge(Y, R),
          ge(Y, G),
          ge(Y, W),
          ge(Y, X),
          ge(Y, J),
          ge(z, Q),
          ge(Q, K),
          ge(Q, ee),
          ge(Q, te),
          ge(Q, re),
          ge(Q, ie),
          ge(Q, ne),
          ge(Q, ae),
          ge(Q, oe),
          ge(z, le),
          ge(le, se));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Fo(e) {
    return [];
  }
  class jo extends gt {
    constructor(e) {
      (super(), pt(this, e, Fo, Oo, J, {}));
    }
  }
  function Ho(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v = Mr("cgs_pdf_reader_tutorial_notification_title") + "",
      y = Mr("cgs_pdf_reader_tutorial_notification_description") + "";
    return (
      (i = new jo({})),
      (p = new vr({})),
      {
        c() {
          ((t = ye("div")),
            (r = ye("div")),
            ct(i.$$.fragment),
            (n = xe()),
            (a = ye("div")),
            (o = ye("div")),
            (l = ye("p")),
            (s = we(v)),
            (c = xe()),
            (d = ye("p")),
            (u = we(y)),
            (f = xe()),
            (h = ye("div")),
            ct(p.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var g = Le(t);
          r = Te(g, "DIV", { class: !0 });
          var _ = Le(r);
          (dt(i.$$.fragment, _),
            _.forEach(me),
            (n = Ve(g)),
            (a = Te(g, "DIV", { class: !0 })));
          var m = Le(a);
          o = Te(m, "DIV", { class: !0 });
          var C = Le(o);
          l = Te(C, "P", { class: !0 });
          var w = Le(l);
          ((s = Be(w, v)),
            w.forEach(me),
            (c = Ve(C)),
            (d = Te(C, "P", { class: !0 })));
          var x = Le(d);
          ((u = Be(x, y)),
            x.forEach(me),
            C.forEach(me),
            (f = Ve(m)),
            (h = Te(m, "DIV", { class: !0 })));
          var b = Le(h);
          (dt(p.$$.fragment, b),
            b.forEach(me),
            m.forEach(me),
            g.forEach(me),
            this.h());
        },
        h() {
          (Me(r, "class", "or-tutorialnotification-icon svelte-1swdeg7"),
            Me(l, "class", "svelte-1swdeg7"),
            Me(d, "class", "svelte-1swdeg7"),
            Me(o, "class", "or-tutorialnotification-text"),
            Me(h, "class", "or-tutorialnotification-close svelte-1swdeg7"),
            Me(a, "class", "or-tutorialnotification-content svelte-1swdeg7"),
            Me(t, "class", "or-tutorialnotification svelte-1swdeg7"));
        },
        m(v, y) {
          (_e(v, t, y),
            ge(t, r),
            ut(i, r, null),
            ge(t, n),
            ge(t, a),
            ge(a, o),
            ge(o, l),
            ge(l, s),
            ge(o, c),
            ge(o, d),
            ge(d, u),
            ge(a, f),
            ge(a, h),
            ut(p, h, null),
            (g = !0),
            _ ||
              ((m = [$e(h, "click", e[0]), $e(t, "click", e[1])]), (_ = !0)));
        },
        p: U,
        i(e) {
          g || (lt(i.$$.fragment, e), lt(p.$$.fragment, e), (g = !0));
        },
        o(e) {
          (st(i.$$.fragment, e), st(p.$$.fragment, e), (g = !1));
        },
        d(e) {
          (e && me(t), ft(i), ft(p), (_ = !1), W(m));
        },
      }
    );
  }
  function zo(e, t, r) {
    let i;
    return (
      re(e, or, (e) => r(2, (i = e))),
      [
        function () {
          (se(or, (i = -1), i), Ei("orTutorialSeen", "true"));
        },
        function () {
          se(or, (i = 1), i);
        },
      ]
    );
  }
  class Yo extends gt {
    constructor(e) {
      (super(), pt(this, e, zo, Ho, J, {}));
    }
  }
  function No(e) {
    let t, r, i;
    return (
      (r = new Po({
        props: {
          direction: "left",
          page: Zr() ? e[2] : e[3],
          testid: "previous-page-button",
          onClick: Zr() ? Ur : Rr,
        },
      })),
      {
        c() {
          ((t = ye("div")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          Me(
            t,
            "class",
            "or-pager-navigationbutton or-pager-navigationbutton-left svelte-1hxmled",
          );
        },
        m(e, n) {
          (_e(e, t, n), ut(r, t, null), (i = !0));
        },
        p(e, t) {
          const i = {};
          (12 & t && (i.page = Zr() ? e[2] : e[3]), r.$set(i));
        },
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r));
        },
      }
    );
  }
  function Zo(e) {
    let t, r, i;
    return (
      (r = new Po({
        props: {
          direction: "right",
          page: Zr() ? e[3] : e[2],
          testid: "next-page-button",
          onClick: Zr() ? Rr : Ur,
        },
      })),
      {
        c() {
          ((t = ye("div")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          Me(
            t,
            "class",
            "or-pager-navigationbutton or-pager-navigationbutton-right svelte-1hxmled",
          );
        },
        m(e, n) {
          (_e(e, t, n), ut(r, t, null), (i = !0));
        },
        p(e, t) {
          const i = {};
          (12 & t && (i.page = Zr() ? e[3] : e[2]), r.$set(i));
        },
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r));
        },
      }
    );
  }
  function qo(e) {
    let t, r;
    return (
      (t = new Yo({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Uo(e) {
    let t, r;
    return (
      (t = new Pa({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Ro(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d =
        "horizontal" === e[4] && ((!Zr() && e[0] > 0) || (Zr() && e[0] < e[1])),
      u =
        "horizontal" === e[4] && ((!Zr() && e[0] < e[1]) || (Zr() && e[0] > 0)),
      f = d && No(e);
    i = new To({});
    let h = u && Zo(e);
    o = new Ra({});
    let p = e[5].tutorial.enabled && 0 === e[6] && qo(),
      g = e[5].flatplan.enabled && Uo();
    return {
      c() {
        ((t = ye("div")),
          f && f.c(),
          (r = xe()),
          ct(i.$$.fragment),
          (n = xe()),
          h && h.c(),
          (a = xe()),
          ct(o.$$.fragment),
          (l = xe()),
          p && p.c(),
          (s = xe()),
          g && g.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var c = Le(t);
        (f && f.l(c),
          (r = Ve(c)),
          dt(i.$$.fragment, c),
          (n = Ve(c)),
          h && h.l(c),
          (a = Ve(c)),
          dt(o.$$.fragment, c),
          (l = Ve(c)),
          p && p.l(c),
          (s = Ve(c)),
          g && g.l(c),
          c.forEach(me),
          this.h());
      },
      h() {
        Me(t, "class", "or-pager svelte-1hxmled");
      },
      m(e, d) {
        (_e(e, t, d),
          f && f.m(t, null),
          ge(t, r),
          ut(i, t, null),
          ge(t, n),
          h && h.m(t, null),
          ge(t, a),
          ut(o, t, null),
          ge(t, l),
          p && p.m(t, null),
          ge(t, s),
          g && g.m(t, null),
          (c = !0));
      },
      p(e, [i]) {
        (19 & i &&
          (d =
            "horizontal" === e[4] &&
            ((!Zr() && e[0] > 0) || (Zr() && e[0] < e[1]))),
          d
            ? f
              ? (f.p(e, i), 19 & i && lt(f, 1))
              : ((f = No(e)), f.c(), lt(f, 1), f.m(t, r))
            : f &&
              (at(),
              st(f, 1, 1, () => {
                f = null;
              }),
              ot()),
          19 & i &&
            (u =
              "horizontal" === e[4] &&
              ((!Zr() && e[0] < e[1]) || (Zr() && e[0] > 0))),
          u
            ? h
              ? (h.p(e, i), 19 & i && lt(h, 1))
              : ((h = Zo(e)), h.c(), lt(h, 1), h.m(t, a))
            : h &&
              (at(),
              st(h, 1, 1, () => {
                h = null;
              }),
              ot()),
          e[5].tutorial.enabled && 0 === e[6]
            ? p
              ? 96 & i && lt(p, 1)
              : ((p = qo()), p.c(), lt(p, 1), p.m(t, s))
            : p &&
              (at(),
              st(p, 1, 1, () => {
                p = null;
              }),
              ot()),
          e[5].flatplan.enabled
            ? g
              ? 32 & i && lt(g, 1)
              : ((g = Uo()), g.c(), lt(g, 1), g.m(t, null))
            : g &&
              (at(),
              st(g, 1, 1, () => {
                g = null;
              }),
              ot()));
      },
      i(e) {
        c ||
          (lt(f),
          lt(i.$$.fragment, e),
          lt(h),
          lt(o.$$.fragment, e),
          lt(p),
          lt(g),
          (c = !0));
      },
      o(e) {
        (st(f),
          st(i.$$.fragment, e),
          st(h),
          st(o.$$.fragment, e),
          st(p),
          st(g),
          (c = !1));
      },
      d(e) {
        (e && me(t),
          f && f.d(),
          ft(i),
          h && h.d(),
          ft(o),
          p && p.d(),
          g && g.d());
      },
    };
  }
  function Go(e, t, r) {
    let i, n, a, o, l, s, c, d, u;
    return (
      re(e, Xt, (e) => r(7, (i = e))),
      re(e, Jt, (e) => r(8, (n = e))),
      re(e, Dt, (e) => r(0, (a = e))),
      re(e, tr, (e) => r(4, (o = e))),
      re(e, Lt, (e) => r(5, (l = e))),
      re(e, or, (e) => r(6, (s = e))),
      (e.$$.update = () => {
        385 & e.$$.dirty &&
          (r(1, (c = Hr())),
          r(2, (d = Yr() + (mi() ? 0 : 1))),
          r(3, (u = Nr() + 1)));
      }),
      [a, c, d, u, o, l, s, i, n]
    );
  }
  class Wo extends gt {
    constructor(e) {
      (super(), pt(this, e, Go, Ro, J, {}));
    }
  }
  function Xo(e) {
    let t, r, i, n, a, o;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("g")),
          (i = Ce("path")),
          (n = Ce("defs")),
          (a = Ce("clipPath")),
          (o = Ce("rect")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var l = Le(t);
        r = Ae(l, "g", { "clip-path": !0 });
        var s = Le(r);
        ((i = Ae(s, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Le(i).forEach(me),
          s.forEach(me),
          (n = Ae(l, "defs", {})));
        var c = Le(n);
        a = Ae(c, "clipPath", { id: !0 });
        var d = Le(a);
        ((o = Ae(d, "rect", { width: !0, height: !0, fill: !0 })),
          Le(o).forEach(me),
          d.forEach(me),
          c.forEach(me),
          l.forEach(me),
          this.h());
      },
      h() {
        (Me(i, "fill-rule", "evenodd"),
          Me(i, "clip-rule", "evenodd"),
          Me(
            i,
            "d",
            "M11.4317 7.39204C11.4317 9.6923 9.56697 11.557 7.26671 11.557C4.96645 11.557 3.10172 9.6923 3.10172 7.39204C3.10172 5.09178 4.96645 3.22706 7.26671 3.22706C9.56697 3.22706 11.4317 5.09178 11.4317 7.39204ZM10.7782 12.7434C9.77005 13.4063 8.56341 13.7919 7.26671 13.7919C3.73216 13.7919 0.866852 10.9266 0.866852 7.39204C0.866852 3.8575 3.73216 0.992188 7.26671 0.992188C10.8013 0.992188 13.6666 3.8575 13.6666 7.39204C13.6666 8.82269 13.1971 10.1437 12.4039 11.2094L14.7005 13.5396C15.1337 13.9791 15.1286 14.6866 14.6891 15.1198C14.2495 15.553 13.542 15.5479 13.1088 15.1084L10.7939 12.7597C10.7886 12.7543 10.7833 12.7489 10.7782 12.7434Z",
          ),
          Me(r, "clip-path", "url(#clip0_36445_59369)"),
          Me(o, "width", "16"),
          Me(o, "height", "16"),
          Me(o, "fill", "none"),
          Me(a, "id", "clip0_36445_59369"),
          Me(t, "class", "or-icon-search svelte-1s2e1dn"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, l) {
        (_e(e, t, l), ge(t, r), ge(r, i), ge(t, n), ge(n, a), ge(a, o));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Jo(e) {
    return [];
  }
  class Qo extends gt {
    constructor(e) {
      (super(), pt(this, e, Jo, Xo, J, {}));
    }
  }
  function Ko(e) {
    let t, r;
    const i = e[1].default,
      n = ie(i, e, e[0], null);
    return {
      c() {
        ((t = ye("div")), n && n.c(), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var r = Le(t);
        (n && n.l(r), r.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "or-articletag svelte-1ps1ha8");
      },
      m(e, i) {
        (_e(e, t, i), n && n.m(t, null), (r = !0));
      },
      p(e, [t]) {
        n &&
          n.p &&
          (!r || 1 & t) &&
          oe(n, i, e, e[0], r ? ae(i, e[0], t, null) : le(e[0]), null);
      },
      i(e) {
        r || (lt(n, e), (r = !0));
      },
      o(e) {
        (st(n, e), (r = !1));
      },
      d(e) {
        (e && me(t), n && n.d(e));
      },
    };
  }
  function el(e, t, r) {
    let { $$slots: i = {}, $$scope: n } = t;
    return (
      (e.$$set = (e) => {
        "$$scope" in e && r(0, (n = e.$$scope));
      }),
      [n, i]
    );
  }
  class tl extends gt {
    constructor(e) {
      (super(), pt(this, e, el, Ko, J, {}));
    }
  }
  function rl(e) {
    let t, r, i;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), (i = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Le(t);
        ((r = Ae(n, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Le(r).forEach(me),
          (i = Ae(n, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Le(i).forEach(me),
          n.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "fill-rule", "evenodd"),
          Me(r, "clip-rule", "evenodd"),
          Me(
            r,
            "d",
            "M2.89995 2.50029C2.89995 2.22415 3.12381 2.00029 3.39995 2.00029H12.6C12.8761 2.00029 13.1 2.22285 13.1 2.49899V13.5147C13.1 13.6743 12.9222 13.7689 12.7893 13.6806L8.55313 10.8676C8.21793 10.645 7.78197 10.645 7.44677 10.8676L3.21059 13.6806C3.07765 13.7689 2.89995 13.6735 2.89995 13.514V2.50029ZM3.39995 0.300293H12.6C13.8092 0.300293 14.8 1.2782 14.8 2.49899V13.5147C14.8 15.0425 13.1019 15.9288 11.8489 15.0968L7.99995 12.541L4.15099 15.0968C2.88812 15.9354 1.19995 15.0299 1.19995 13.514V2.50029C1.19995 1.28527 2.18493 0.300293 3.39995 0.300293Z",
          ),
          Me(i, "fill-rule", "evenodd"),
          Me(i, "clip-rule", "evenodd"),
          Me(
            i,
            "d",
            "M3.4 2.2001C3.23431 2.2001 3.1 2.33441 3.1 2.5001L3.1 13.5138L7.33619 10.7008C7.73843 10.4337 8.26157 10.4337 8.66382 10.7008L12.9 13.5138V2.4988C12.9 2.33379 12.7664 2.2001 12.6 2.2001H3.4ZM3.4 0.100098H12.6C13.9189 0.100098 15 1.16671 15 2.4988V13.5145C15 15.2043 13.1223 16.1822 11.7383 15.2632L8 12.7808L4.26168 15.2632C2.86587 16.1901 1 15.1893 1 13.5138V2.5001C1 1.17461 2.07452 0.100098 3.4 0.100098ZM8 12.5408L11.849 15.0966C13.102 15.9286 14.8 15.0423 14.8 13.5145V2.4988C14.8 1.27801 13.8093 0.300098 12.6 0.300098H3.4C2.18497 0.300098 1.2 1.28507 1.2 2.5001V13.5138C1.2 15.0297 2.88817 15.9352 4.15104 15.0966L8 12.5408ZM3.4 2.0001C3.12386 2.0001 2.9 2.22395 2.9 2.5001V13.5138C2.9 13.6733 3.0777 13.7687 3.21064 13.6804L7.44682 10.8674C7.78202 10.6448 8.21798 10.6448 8.55318 10.8674L12.7894 13.6804C12.9223 13.7687 13.1 13.6741 13.1 13.5145V2.4988C13.1 2.22265 12.8761 2.0001 12.6 2.0001H3.4Z",
          ),
          Me(t, "class", "or-icon-bookmarkarticleempty svelte-1f3hbyo"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ge(t, r), ge(t, i));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function il(e) {
    return [];
  }
  class nl extends gt {
    constructor(e) {
      (super(), pt(this, e, il, rl, J, {}));
    }
  }
  function al(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "fill-rule", "evenodd"),
          Me(r, "clip-rule", "evenodd"),
          Me(
            r,
            "d",
            "M1.53632 15.1126C1.99541 15.8542 3.16363 15.2683 3.89658 14.7844L7.42735 12.4533C7.73051 12.2532 8.12383 12.2532 8.42698 12.4533L11.9578 14.7844C12.2267 14.962 12.9799 15.4224 13.6808 15.4224C14.4989 15.4224 14.4919 14.5368 14.4854 13.725C14.4848 13.6536 14.4842 13.5827 14.4842 13.5131V2.52351C14.4842 1.38654 13.522 0.464844 12.3352 0.464844H3.51918C2.33229 0.464844 1.37012 1.38654 1.37012 2.52351V13.5131C1.37012 13.826 1.37012 14.8441 1.53632 15.1126Z",
          ),
          Me(t, "class", "or-icon-bookmarkarticlefull svelte-18uaby8"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function ol(e) {
    return [];
  }
  class ll extends gt {
    constructor(e) {
      (super(), pt(this, e, ol, al, J, {}));
    }
  }
  function sl(e) {
    let t, r;
    return (
      (t = new nl({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function cl(e) {
    let t, r;
    return (
      (t = new ll({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function dl(e) {
    let t, r, i, n, a, o;
    const l = [cl, sl],
      s = [];
    function c(e, t) {
      return e[0] ? 0 : 1;
    }
    return (
      (r = c(e)),
      (i = s[r] = l[r](e)),
      {
        c() {
          ((t = ye("button")), i.c(), this.h());
        },
        l(e) {
          t = Te(e, "BUTTON", { class: !0, "data-testid": !0 });
          var r = Le(t);
          (i.l(r), r.forEach(me), this.h());
        },
        h() {
          (Me(t, "class", "or-bookmarkbutton svelte-1bzgwf6"),
            Me(t, "data-testid", "smart-reader-article-save-button"));
        },
        m(i, l) {
          (_e(i, t, l),
            s[r].m(t, null),
            (n = !0),
            a ||
              ((o = $e(
                t,
                "click",
                Ee(function () {
                  X(e[1]) && e[1].apply(this, arguments);
                }),
              )),
              (a = !0)));
        },
        p(n, [a]) {
          let o = r;
          ((r = c((e = n))),
            r !== o &&
              (at(),
              st(s[o], 1, 1, () => {
                s[o] = null;
              }),
              ot(),
              (i = s[r]),
              i || ((i = s[r] = l[r](e)), i.c()),
              lt(i, 1),
              i.m(t, null)));
        },
        i(e) {
          n || (lt(i), (n = !0));
        },
        o(e) {
          (st(i), (n = !1));
        },
        d(e) {
          (e && me(t), s[r].d(), (a = !1), o());
        },
      }
    );
  }
  function ul(e, t, r) {
    let { isBookmarked: i } = t,
      { onClick: n } = t;
    return (
      (e.$$set = (e) => {
        ("isBookmarked" in e && r(0, (i = e.isBookmarked)),
          "onClick" in e && r(1, (n = e.onClick)));
      }),
      [i, n]
    );
  }
  class fl extends gt {
    constructor(e) {
      (super(), pt(this, e, ul, dl, J, { isBookmarked: 0, onClick: 1 }));
    }
  }
  function hl(e) {
    let t, r;
    return (
      (t = new tl({
        props: { $$slots: { default: [pl] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (1025 & r && (i.$$scope = { dirty: r, ctx: e }), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function pl(e) {
    let t,
      r = e[0].theme + "";
    return {
      c() {
        t = we(r);
      },
      l(e) {
        t = Be(e, r);
      },
      m(e, r) {
        _e(e, t, r);
      },
      p(e, i) {
        1 & i && r !== (r = e[0].theme + "") && Ie(t, r);
      },
      d(e) {
        e && me(t);
      },
    };
  }
  function gl(e) {
    let t;
    return {
      c() {
        ((t = ye("div")), this.h());
      },
      l(e) {
        ((t = Te(e, "DIV", { class: !0, style: !0 })),
          Le(t).forEach(me),
          this.h());
      },
      h() {
        (Me(t, "class", "or-articlecard-right svelte-xj6pi9"),
          Pe(
            t,
            "background-image",
            "url(" + gi(e[0].primeImage.url, "120x120") + ")",
          ));
      },
      m(e, r) {
        _e(e, t, r);
      },
      p(e, r) {
        1 & r &&
          Pe(
            t,
            "background-image",
            "url(" + gi(e[0].primeImage.url, "120x120") + ")",
          );
      },
      d(e) {
        e && me(t);
      },
    };
  }
  function _l(e) {
    let t,
      r,
      i,
      n,
      a,
      o =
        Mr("cgs_pdf_reader_article_card_reading_time", {
          time: e[0].readingTime,
        }) + "";
    return {
      c() {
        ((t = ye("div")),
          (r = we(o)),
          (i = xe()),
          (n = ye("span")),
          (a = we("•")),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var l = Le(t);
        ((r = Be(l, o)),
          l.forEach(me),
          (i = Ve(e)),
          (n = Te(e, "SPAN", { class: !0 })));
        var s = Le(n);
        ((a = Be(s, "•")), s.forEach(me), this.h());
      },
      h() {
        (Me(t, "class", "svelte-xj6pi9"),
          Me(n, "class", "or-articlecard-dot svelte-xj6pi9"));
      },
      m(e, o) {
        (_e(e, t, o), ge(t, r), _e(e, i, o), _e(e, n, o), ge(n, a));
      },
      p(e, t) {
        1 & t &&
          o !==
            (o =
              Mr("cgs_pdf_reader_article_card_reading_time", {
                time: e[0].readingTime,
              }) + "") &&
          Ie(r, o);
      },
      d(e) {
        (e && me(t), e && me(i), e && me(n));
      },
    };
  }
  function ml(e) {
    let t, r;
    return (
      (t = new fl({ props: { isBookmarked: e[2], onClick: e[4] } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (4 & r && (i.isBookmarked = e[2]), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function vl(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w = e[0].title + "",
      x = e[0].preview + "",
      b = `p. ${e[0].pages[0]}`,
      $ = e[0].theme && hl(e),
      E = e[0].primeImage && gl(e),
      k = e[0].readingTime && e[0].readingTime > 0 && _l(e),
      M = e[3].bookmarkArticle.enabled && ml(e);
    return {
      c() {
        ((t = ye("div")),
          (r = ye("div")),
          (i = ye("div")),
          $ && $.c(),
          (n = xe()),
          (a = ye("div")),
          (o = ye("p")),
          (l = xe()),
          (s = ye("p")),
          (c = xe()),
          E && E.c(),
          (d = xe()),
          (u = ye("div")),
          (f = ye("div")),
          k && k.c(),
          (h = xe()),
          (p = ye("div")),
          (g = we(b)),
          (_ = xe()),
          (m = ye("div")),
          M && M.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var v = Le(t);
        r = Te(v, "DIV", { class: !0 });
        var y = Le(r);
        i = Te(y, "DIV", { class: !0 });
        var C = Le(i);
        ($ && $.l(C), (n = Ve(C)), (a = Te(C, "DIV", { class: !0 })));
        var w = Le(a);
        ((o = Te(w, "P", { class: !0, "data-testid": !0 })),
          Le(o).forEach(me),
          (l = Ve(w)),
          (s = Te(w, "P", { class: !0 })),
          Le(s).forEach(me),
          w.forEach(me),
          C.forEach(me),
          (c = Ve(y)),
          E && E.l(y),
          y.forEach(me),
          (d = Ve(v)),
          (u = Te(v, "DIV", { class: !0 })));
        var x = Le(u);
        f = Te(x, "DIV", { class: !0 });
        var L = Le(f);
        (k && k.l(L), (h = Ve(L)), (p = Te(L, "DIV", { class: !0 })));
        var D = Le(p);
        ((g = Be(D, b)),
          D.forEach(me),
          L.forEach(me),
          (_ = Ve(x)),
          (m = Te(x, "DIV", { class: !0 })));
        var S = Le(m);
        (M && M.l(S), S.forEach(me), x.forEach(me), v.forEach(me), this.h());
      },
      h() {
        (Me(o, "class", "or-articlecard-title svelte-xj6pi9"),
          Me(o, "data-testid", "smart-reader-article-title"),
          Me(s, "class", "or-articlecard-subtitle svelte-xj6pi9"),
          Me(a, "class", "or-articlecard-body svelte-xj6pi9"),
          Me(i, "class", "or-articlecard-left svelte-xj6pi9"),
          Me(r, "class", "or-articlecard-top svelte-xj6pi9"),
          Me(p, "class", "svelte-xj6pi9"),
          Me(f, "class", "svelte-xj6pi9"),
          Me(m, "class", "svelte-xj6pi9"),
          Me(u, "class", "or-articlecard-bottom svelte-xj6pi9"),
          Me(t, "class", "or-articlecard svelte-xj6pi9"),
          je(t, "or-articlecard-clamp", e[1]));
      },
      m(b, L) {
        (_e(b, t, L),
          ge(t, r),
          ge(r, i),
          $ && $.m(i, null),
          ge(i, n),
          ge(i, a),
          ge(a, o),
          (o.innerHTML = w),
          ge(a, l),
          ge(a, s),
          (s.innerHTML = x),
          ge(r, c),
          E && E.m(r, null),
          ge(t, d),
          ge(t, u),
          ge(u, f),
          k && k.m(f, null),
          ge(f, h),
          ge(f, p),
          ge(p, g),
          ge(u, _),
          ge(u, m),
          M && M.m(m, null),
          (v = !0),
          y ||
            ((C = [$e(m, "click", ke(Ee(e[8]))), $e(t, "click", e[5])]),
            (y = !0)));
      },
      p(e, [a]) {
        (e[0].theme
          ? $
            ? ($.p(e, a), 1 & a && lt($, 1))
            : (($ = hl(e)), $.c(), lt($, 1), $.m(i, n))
          : $ &&
            (at(),
            st($, 1, 1, () => {
              $ = null;
            }),
            ot()),
          (!v || 1 & a) && w !== (w = e[0].title + "") && (o.innerHTML = w),
          (!v || 1 & a) && x !== (x = e[0].preview + "") && (s.innerHTML = x),
          e[0].primeImage
            ? E
              ? E.p(e, a)
              : ((E = gl(e)), E.c(), E.m(r, null))
            : E && (E.d(1), (E = null)),
          e[0].readingTime && e[0].readingTime > 0
            ? k
              ? k.p(e, a)
              : ((k = _l(e)), k.c(), k.m(f, h))
            : k && (k.d(1), (k = null)),
          (!v || 1 & a) && b !== (b = `p. ${e[0].pages[0]}`) && Ie(g, b),
          e[3].bookmarkArticle.enabled
            ? M
              ? (M.p(e, a), 8 & a && lt(M, 1))
              : ((M = ml(e)), M.c(), lt(M, 1), M.m(m, null))
            : M &&
              (at(),
              st(M, 1, 1, () => {
                M = null;
              }),
              ot()),
          (!v || 2 & a) && je(t, "or-articlecard-clamp", e[1]));
      },
      i(e) {
        v || (lt($), lt(M), (v = !0));
      },
      o(e) {
        (st($), st(M), (v = !1));
      },
      d(e) {
        (e && me(t),
          $ && $.d(),
          E && E.d(),
          k && k.d(),
          M && M.d(),
          (y = !1),
          W(C));
      },
    };
  }
  function yl(e, t, r) {
    let i, n, a;
    (re(e, Et, (e) => r(7, (i = e))),
      re(e, Ct, (e) => r(9, (n = e))),
      re(e, Lt, (e) => r(3, (a = e))));
    let { article: o } = t,
      { clamp: l = !1 } = t,
      { preventClick: s = !1 } = t,
      c = !1;
    return (
      (e.$$set = (e) => {
        ("article" in e && r(0, (o = e.article)),
          "clamp" in e && r(1, (l = e.clamp)),
          "preventClick" in e && r(6, (s = e.preventClick)));
      }),
      (e.$$.update = () => {
        129 & e.$$.dirty && r(2, (c = i.includes(o.id)));
      }),
      [
        o,
        l,
        c,
        a,
        function () {
          s || (ra(o.id, c), vi(o.id, c));
        },
        function () {
          s || se(Ct, (n = o.id), n);
        },
        s,
        i,
        function (t) {
          qe.call(this, e, t);
        },
      ]
    );
  }
  class Cl extends gt {
    constructor(e) {
      (super(),
        pt(this, e, yl, vl, J, { article: 0, clamp: 1, preventClick: 6 }));
    }
  }
  function wl(e) {
    let t,
      r,
      i,
      n,
      a,
      o = Mr("cgs_pdf_reader_search_no_result_title", { search: e[0] }) + "",
      l = Mr("cgs_pdf_reader_search_no_result_description") + "";
    return {
      c() {
        ((t = ye("p")),
          (r = we(o)),
          (i = xe()),
          (n = ye("p")),
          (a = we(l)),
          this.h());
      },
      l(e) {
        t = Te(e, "P", { class: !0 });
        var s = Le(t);
        ((r = Be(s, o)),
          s.forEach(me),
          (i = Ve(e)),
          (n = Te(e, "P", { class: !0 })));
        var c = Le(n);
        ((a = Be(c, l)), c.forEach(me), this.h());
      },
      h() {
        (Me(t, "class", "or-searcherror-title svelte-lyqho0"),
          Me(n, "class", "or-searcherror-description svelte-lyqho0"));
      },
      m(e, o) {
        (_e(e, t, o), ge(t, r), _e(e, i, o), _e(e, n, o), ge(n, a));
      },
      p(e, t) {
        1 & t &&
          o !==
            (o =
              Mr("cgs_pdf_reader_search_no_result_title", { search: e[0] }) +
              "") &&
          Ie(r, o);
      },
      d(e) {
        (e && me(t), e && me(i), e && me(n));
      },
    };
  }
  function xl(e) {
    let t,
      r,
      i = Mr("cgs_pdf_reader_search_minimum_characters") + "";
    return {
      c() {
        ((t = ye("p")), (r = we(i)), this.h());
      },
      l(e) {
        t = Te(e, "P", { class: !0 });
        var n = Le(t);
        ((r = Be(n, i)), n.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "or-searcherror-title svelte-lyqho0");
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function bl(e) {
    let t, r, i, n, a, o;
    r = new Qo({});
    let l = "no-result" === e[1] && wl(e),
      s = "minimum-characters" === e[1] && xl();
    return {
      c() {
        ((t = ye("div")),
          ct(r.$$.fragment),
          (i = xe()),
          (n = ye("div")),
          l && l.c(),
          (a = xe()),
          s && s.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var o = Le(t);
        (dt(r.$$.fragment, o), (i = Ve(o)), (n = Te(o, "DIV", { class: !0 })));
        var c = Le(n);
        (l && l.l(c),
          (a = Ve(c)),
          s && s.l(c),
          c.forEach(me),
          o.forEach(me),
          this.h());
      },
      h() {
        (Me(n, "class", "svelte-lyqho0"),
          Me(t, "class", "or-searcherror svelte-lyqho0"));
      },
      m(e, c) {
        (_e(e, t, c),
          ut(r, t, null),
          ge(t, i),
          ge(t, n),
          l && l.m(n, null),
          ge(n, a),
          s && s.m(n, null),
          (o = !0));
      },
      p(e, [t]) {
        ("no-result" === e[1]
          ? l
            ? l.p(e, t)
            : ((l = wl(e)), l.c(), l.m(n, a))
          : l && (l.d(1), (l = null)),
          "minimum-characters" === e[1]
            ? s
              ? s.p(e, t)
              : ((s = xl()), s.c(), s.m(n, null))
            : s && (s.d(1), (s = null)));
      },
      i(e) {
        o || (lt(r.$$.fragment, e), (o = !0));
      },
      o(e) {
        (st(r.$$.fragment, e), (o = !1));
      },
      d(e) {
        (e && me(t), ft(r), l && l.d(), s && s.d());
      },
    };
  }
  function $l(e, t, r) {
    let { search: i = "" } = t,
      { type: n = "minimum-characters" } = t;
    return (
      (e.$$set = (e) => {
        ("search" in e && r(0, (i = e.search)),
          "type" in e && r(1, (n = e.type)));
      }),
      [i, n]
    );
  }
  class El extends gt {
    constructor(e) {
      (super(), pt(this, e, $l, bl, J, { search: 0, type: 1 }));
    }
  }
  function kl(e, t, r) {
    const i = e.slice();
    return ((i[10] = t[r]), i);
  }
  function Ml(e) {
    let t, r;
    return (
      (t = new Oi({
        props: {
          onClick: e[4],
          $$slots: { default: [Dl] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (8192 & r && (i.$$scope = { dirty: r, ctx: e }), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Ll(e) {
    let t, r;
    return (
      (t = new Qo({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p: U,
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Dl(e) {
    let t, r;
    return (
      (t = new vr({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Sl(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l = e[1].length + "",
      s = Mr("cgs_pdf_reader_search_results", { count: e[1].length }) + "";
    return {
      c() {
        ((t = ye("div")),
          (r = ye("span")),
          (i = we(l)),
          (n = xe()),
          (a = ye("span")),
          (o = we(s)),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var c = Le(t);
        r = Te(c, "SPAN", { class: !0 });
        var d = Le(r);
        ((i = Be(d, l)), d.forEach(me), (n = Ve(c)), (a = Te(c, "SPAN", {})));
        var u = Le(a);
        ((o = Be(u, s)), u.forEach(me), c.forEach(me), this.h());
      },
      h() {
        (Me(r, "class", "or-search-results-number svelte-1pan6tu"),
          Me(t, "class", "svelte-1pan6tu"));
      },
      m(e, l) {
        (_e(e, t, l), ge(t, r), ge(r, i), ge(t, n), ge(t, a), ge(a, o));
      },
      p(e, t) {
        (2 & t && l !== (l = e[1].length + "") && Ie(i, l),
          2 & t &&
            s !==
              (s =
                Mr("cgs_pdf_reader_search_results", { count: e[1].length }) +
                "") &&
            Ie(o, s));
      },
      d(e) {
        e && me(t);
      },
    };
  }
  function Tl(e) {
    let t,
      r,
      i = e[1],
      n = [];
    for (let t = 0; t < i.length; t += 1) n[t] = Il(kl(e, i, t));
    const a = (e) =>
      st(n[e], 1, 1, () => {
        n[e] = null;
      });
    return {
      c() {
        for (let e = 0; e < n.length; e += 1) n[e].c();
        t = be();
      },
      l(e) {
        for (let t = 0; t < n.length; t += 1) n[t].l(e);
        t = be();
      },
      m(e, i) {
        for (let t = 0; t < n.length; t += 1) n[t] && n[t].m(e, i);
        (_e(e, t, i), (r = !0));
      },
      p(e, r) {
        if (2 & r) {
          let o;
          for (i = e[1], o = 0; o < i.length; o += 1) {
            const a = kl(e, i, o);
            n[o]
              ? (n[o].p(a, r), lt(n[o], 1))
              : ((n[o] = Il(a)),
                n[o].c(),
                lt(n[o], 1),
                n[o].m(t.parentNode, t));
          }
          for (at(), o = i.length; o < n.length; o += 1) a(o);
          ot();
        }
      },
      i(e) {
        if (!r) {
          for (let e = 0; e < i.length; e += 1) lt(n[e]);
          r = !0;
        }
      },
      o(e) {
        n = n.filter(Boolean);
        for (let e = 0; e < n.length; e += 1) st(n[e]);
        r = !1;
      },
      d(e) {
        (ve(n, e), e && me(t));
      },
    };
  }
  function Al(e) {
    let t, r, i;
    return (
      (r = new El({ props: { type: "no-result", search: e[0] } })),
      {
        c() {
          ((t = ye("div")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          Me(t, "class", "or-search-error svelte-1pan6tu");
        },
        m(e, n) {
          (_e(e, t, n), ut(r, t, null), (i = !0));
        },
        p(e, t) {
          const i = {};
          (1 & t && (i.search = e[0]), r.$set(i));
        },
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r));
        },
      }
    );
  }
  function Bl(e) {
    let t, r;
    return {
      c() {
        ((t = ye("p")), (r = we("Loading...")));
      },
      l(e) {
        t = Te(e, "P", {});
        var i = Le(t);
        ((r = Be(i, "Loading...")), i.forEach(me));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Vl(e) {
    let t, r, i;
    return (
      (r = new El({ props: { type: "minimum-characters", search: e[0] } })),
      {
        c() {
          ((t = ye("div")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          Me(t, "class", "or-search-error svelte-1pan6tu");
        },
        m(e, n) {
          (_e(e, t, n), ut(r, t, null), (i = !0));
        },
        p(e, t) {
          const i = {};
          (1 & t && (i.search = e[0]), r.$set(i));
        },
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r));
        },
      }
    );
  }
  function Il(e) {
    let t, r;
    return (
      (t = new Cl({ props: { article: e[10] } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (2 & r && (i.article = e[10]), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Pl(e) {
    let t, r, i, n, a, o, l, s, c, d, u, f, h, p, g, _, m, v, y;
    const C = [Ll, Ml],
      w = [];
    function x(e, t) {
      return "" === e[0] ? 0 : 1;
    }
    ((s = x(e)), (c = w[s] = C[s](e)));
    let b = e[1].length > 0 && Sl(e);
    const $ = [Vl, Bl, Al, Tl],
      E = [];
    function k(e, t) {
      return e[0].length > 0 && e[0].length < 3
        ? 0
        : e[3] && 0 === e[1].length
          ? 1
          : "" !== e[0] && 0 === e[1].length
            ? 2
            : 3;
    }
    return (
      (g = k(e)),
      (_ = E[g] = $[g](e)),
      {
        c() {
          ((t = ye("div")),
            (r = ye("div")),
            (i = ye("div")),
            (n = xe()),
            (a = ye("div")),
            (o = ye("input")),
            (l = xe()),
            c.c(),
            (d = xe()),
            (u = ye("div")),
            b && b.c(),
            (f = xe()),
            (h = ye("div")),
            (p = ye("div")),
            _.c(),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var s = Le(t);
          r = Te(s, "DIV", { class: !0 });
          var g = Le(r);
          ((i = Te(g, "DIV", { class: !0 })),
            Le(i).forEach(me),
            (n = Ve(g)),
            (a = Te(g, "DIV", { class: !0 })));
          var m = Le(a);
          ((o = Te(m, "INPUT", { type: !0, placeholder: !0, class: !0 })),
            (l = Ve(m)),
            c.l(m),
            m.forEach(me),
            (d = Ve(g)),
            (u = Te(g, "DIV", { class: !0 })));
          var v = Le(u);
          (b && b.l(v),
            v.forEach(me),
            g.forEach(me),
            (f = Ve(s)),
            (h = Te(s, "DIV", { class: !0 })));
          var y = Le(h);
          p = Te(y, "DIV", { class: !0 });
          var C = Le(p);
          (_.l(C), C.forEach(me), y.forEach(me), s.forEach(me), this.h());
        },
        h() {
          (Me(i, "class", "or-search-side svelte-1pan6tu"),
            Me(o, "type", "text"),
            (o.value = ""),
            Me(o, "placeholder", Mr("cgs_pdf_reader_search_placeholder")),
            Me(o, "class", "svelte-1pan6tu"),
            Me(a, "class", "or-search-input svelte-1pan6tu"),
            Me(u, "class", "or-search-side svelte-1pan6tu"),
            Me(r, "class", "or-search-top svelte-1pan6tu"),
            Me(p, "class", "or-search-results-wrapper svelte-1pan6tu"),
            Me(h, "class", "or-search-results svelte-1pan6tu"),
            Me(t, "class", "or-search svelte-1pan6tu"));
        },
        m(c, _) {
          (_e(c, t, _),
            ge(t, r),
            ge(r, i),
            ge(r, n),
            ge(r, a),
            ge(a, o),
            e[6](o),
            ge(a, l),
            w[s].m(a, null),
            ge(r, d),
            ge(r, u),
            b && b.m(u, null),
            ge(t, f),
            ge(t, h),
            ge(h, p),
            E[g].m(p, null),
            (m = !0),
            v || ((y = $e(o, "keyup", e[5])), (v = !0)));
        },
        p(e, [t]) {
          let r = s;
          ((s = x(e)),
            s === r
              ? w[s].p(e, t)
              : (at(),
                st(w[r], 1, 1, () => {
                  w[r] = null;
                }),
                ot(),
                (c = w[s]),
                c ? c.p(e, t) : ((c = w[s] = C[s](e)), c.c()),
                lt(c, 1),
                c.m(a, null)),
            e[1].length > 0
              ? b
                ? b.p(e, t)
                : ((b = Sl(e)), b.c(), b.m(u, null))
              : b && (b.d(1), (b = null)));
          let i = g;
          ((g = k(e)),
            g === i
              ? E[g].p(e, t)
              : (at(),
                st(E[i], 1, 1, () => {
                  E[i] = null;
                }),
                ot(),
                (_ = E[g]),
                _ ? _.p(e, t) : ((_ = E[g] = $[g](e)), _.c()),
                lt(_, 1),
                _.m(p, null)));
        },
        i(e) {
          m || (lt(c), lt(_), (m = !0));
        },
        o(e) {
          (st(c), st(_), (m = !1));
        },
        d(r) {
          (r && me(t),
            e[6](null),
            w[s].d(),
            b && b.d(),
            E[g].d(),
            (v = !1),
            y());
        },
      }
    );
  }
  function Ol(e, t, r) {
    let i, n, a, o;
    (re(e, Bt, (e) => r(7, (i = e))),
      re(e, At, (e) => r(8, (n = e))),
      re(e, Lt, (e) => r(9, (a = e))));
    let l = "",
      s = !1,
      c = [];
    const d =
      ((u = 500),
      (f = async (e) => {
        if ((r(0, (l = e.target.value)), "" === l || l.length < 3))
          r(1, (c = []));
        else {
          if ((r(3, (s = !0)), "function" == typeof a.search.onSearch)) {
            const e = await a.search.onSearch(l);
            r(
              1,
              (c = e.reduce((e, t) => {
                const r = n.articles[t.mid];
                return (
                  r &&
                    e.push(
                      Object.assign(Object.assign({}, r), {
                        abstract: t.highlights[0],
                      }),
                    ),
                  e
                );
              }, [])),
            );
          }
          r(3, (s = !1));
        }
      }),
      void 0 === h ? Br(u, f, !1) : Br(u, h, !1 !== f));
    var u, f, h;
    return (
      Ne(() => {
        o.focus();
      }),
      Ze(() => {
        se(Bt, (i = []), i);
      }),
      (e.$$.update = () => {
        3 & e.$$.dirty && null !== l && se(Bt, (i = c), i);
      }),
      [
        l,
        c,
        o,
        s,
        function () {
          (r(2, (o.value = ""), o),
            r(0, (l = "")),
            r(3, (s = !1)),
            r(1, (c = [])),
            o.focus());
        },
        d,
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((o = e), r(2, o));
          });
        },
      ]
    );
  }
  class Fl extends gt {
    constructor(e) {
      (super(), pt(this, e, Ol, Pl, J, {}));
    }
  }
  function jl(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", {
          "fill-rule": !0,
          "clip-rule": !0,
          d: !0,
          stroke: !0,
        })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "fill-rule", "evenodd"),
          Me(r, "clip-rule", "evenodd"),
          Me(
            r,
            "d",
            "M6.875 0H5.00042C2.67062 0 0.712997 1.59347 0.157943 3.75L2.83488 3.75C3.26714 3.00275 4.07507 2.5 5.00042 2.5H6.875V0ZM6.875 9.5H5.00042C3.66162 9.5 2.56862 8.44764 2.50349 7.125H0.00195312C0.0682933 9.82866 2.28079 12 5.00042 12H6.875V9.5ZM9.125 12V9.5H11.0004C12.3392 9.5 13.4322 8.44764 13.4974 7.125H15.9989C15.9325 9.82866 13.7201 12 11.0004 12H9.125ZM9.125 2.5V0H11.0004C13.3302 0 15.2878 1.59347 15.8429 3.75L13.166 3.75C12.7337 3.00275 11.9258 2.5 11.0004 2.5H9.125Z",
          ),
          Me(r, "stroke", "none"),
          Me(t, "class", "or-icon-fullscreen svelte-os7sl2"),
          Me(t, "width", "16"),
          Me(t, "height", "12"),
          Me(t, "viewBox", "0 0 16 12"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Hl(e) {
    return [];
  }
  class zl extends gt {
    constructor(e) {
      (super(), pt(this, e, Hl, jl, J, {}));
    }
  }
  function Yl(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", {
          d: !0,
          "stroke-width": !0,
          "stroke-linecap": !0,
        })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "d", "M2 8L14 8"),
          Me(r, "stroke-width", "2.3"),
          Me(r, "stroke-linecap", "round"),
          Me(t, "class", "or-icon-minus svelte-17c2kva"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Nl(e) {
    return [];
  }
  class Zl extends gt {
    constructor(e) {
      (super(), pt(this, e, Nl, Yl, J, {}));
    }
  }
  function ql(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", {
          d: !0,
          "stroke-width": !0,
          "stroke-linecap": !0,
        })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "d", "M8 2V14M14 8L2 8"),
          Me(r, "stroke-width", "2.3"),
          Me(r, "stroke-linecap", "round"),
          Me(t, "class", "or-icon-plus svelte-yp0h5m"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Ul(e) {
    return [];
  }
  class Rl extends gt {
    constructor(e) {
      (super(), pt(this, e, Ul, ql, J, {}));
    }
  }
  function Gl(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "fill-rule", "evenodd"),
          Me(r, "clip-rule", "evenodd"),
          Me(
            r,
            "d",
            "M8.10016 4.79985C8.98381 4.79985 9.70016 4.08351 9.70016 3.19985C9.70016 2.3162 8.98381 1.59985 8.10016 1.59985C7.2165 1.59985 6.50015 2.3162 6.50015 3.19985C6.50015 4.08351 7.2165 4.79985 8.10016 4.79985ZM8.1 9.59928C8.98366 9.59928 9.7 8.88294 9.7 7.99928C9.7 7.11563 8.98366 6.39928 8.1 6.39928C7.21634 6.39928 6.5 7.11563 6.5 7.99928C6.5 8.88294 7.21634 9.59928 8.1 9.59928ZM9.7 12.6997C9.7 13.5834 8.98366 14.2998 8.1 14.2998C7.21634 14.2998 6.5 13.5834 6.5 12.6997C6.5 11.8161 7.21634 11.0997 8.1 11.0997C8.98366 11.0997 9.7 11.8161 9.7 12.6997Z",
          ),
          Me(t, "class", "or-icon-verticaldots svelte-1cs9u4x"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Wl(e) {
    return [];
  }
  class Xl extends gt {
    constructor(e) {
      (super(), pt(this, e, Wl, Gl, J, {}));
    }
  }
  function Jl(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "fill-rule", "evenodd"),
          Me(r, "clip-rule", "evenodd"),
          Me(
            r,
            "d",
            "M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14ZM16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM4.93898 11C4.93898 10.414 5.41401 9.93901 5.99999 9.93901H9.99999C10.586 9.93901 11.061 10.414 11.061 11C11.061 11.586 10.586 12.061 9.99999 12.061H5.99999C5.41401 12.061 4.93898 11.586 4.93898 11ZM6.71427 4.21223C6.71427 4.09503 6.80928 4.00002 6.92647 4.00002H9.0735C9.19069 4.00002 9.2857 4.09503 9.2857 4.21223V6.85717H10.3378C10.5443 6.85717 10.6291 7.12205 10.4612 7.24204L8.12332 8.91193C8.04954 8.96463 7.95043 8.96463 7.87665 8.91193L5.53881 7.24204C5.37083 7.12206 5.45571 6.85717 5.66215 6.85717H6.71427V4.21223Z",
          ),
          Me(t, "class", "or-icon-download svelte-bcv7qj"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Ql(e) {
    return [];
  }
  class Kl extends gt {
    constructor(e) {
      (super(), pt(this, e, Ql, Jl, J, {}));
    }
  }
  function es(e) {
    let t, r, i, n, a, o, l, s;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("g")),
          (i = Ce("path")),
          (n = Ce("path")),
          (a = Ce("path")),
          (o = Ce("defs")),
          (l = Ce("clipPath")),
          (s = Ce("rect")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var c = Le(t);
        r = Ae(c, "g", { "clip-path": !0 });
        var d = Le(r);
        ((i = Ae(d, "path", { d: !0 })),
          Le(i).forEach(me),
          (n = Ae(d, "path", { d: !0 })),
          Le(n).forEach(me),
          (a = Ae(d, "path", { d: !0 })),
          Le(a).forEach(me),
          d.forEach(me),
          (o = Ae(c, "defs", {})));
        var u = Le(o);
        l = Ae(u, "clipPath", { id: !0 });
        var f = Le(l);
        ((s = Ae(f, "rect", { width: !0, height: !0 })),
          Le(s).forEach(me),
          f.forEach(me),
          u.forEach(me),
          c.forEach(me),
          this.h());
      },
      h() {
        (Me(
          i,
          "d",
          "M8.3 14.6001C8.10397 14.5986 7.91271 14.5394 7.75 14.4301L3.5 11.6001H1C0.734784 11.6001 0.48043 11.4947 0.292893 11.3072C0.105357 11.1197 0 10.8653 0 10.6001V5.40008C0 5.13487 0.105357 4.88051 0.292893 4.69298C0.48043 4.50544 0.734784 4.40008 1 4.40008H3.5L7.75 1.57008C7.89758 1.47459 8.06773 1.41969 8.24329 1.41092C8.41885 1.40214 8.59363 1.43979 8.75 1.52008C8.90968 1.60511 9.0433 1.73186 9.13664 1.88683C9.22997 2.04179 9.27952 2.21918 9.28 2.40008V13.6001C9.27952 13.781 9.22997 13.9584 9.13664 14.1133C9.0433 14.2683 8.90968 14.3951 8.75 14.4801C8.61154 14.5549 8.45735 14.5961 8.3 14.6001ZM2 9.60008H3.8C3.99603 9.60161 4.18729 9.66073 4.35 9.77008L7.35 11.7701V4.27008L4.4 6.27008C4.23729 6.37944 4.04603 6.43855 3.85 6.44008H2V9.60008Z",
        ),
          Me(
            n,
            "d",
            "M11.3999 10.2999H11.1599C10.9028 10.2361 10.6814 10.0728 10.5446 9.84592C10.4077 9.61905 10.3665 9.34714 10.4299 9.08989L10.4799 8.87989C10.5476 8.66926 10.5879 8.4508 10.5999 8.22989C10.5923 7.9635 10.5417 7.70009 10.4499 7.44989C10.4079 7.32513 10.3908 7.19332 10.3998 7.06198C10.4087 6.93064 10.4434 6.80234 10.5019 6.68441C10.5604 6.56648 10.6415 6.46123 10.7407 6.37466C10.8399 6.2881 10.9552 6.22191 11.0799 6.17989C11.2047 6.13787 11.3365 6.12083 11.4678 6.12974C11.5992 6.13866 11.7275 6.17336 11.8454 6.23186C11.9633 6.29036 12.0686 6.37152 12.1551 6.4707C12.2417 6.56988 12.3079 6.68513 12.3499 6.80989C12.507 7.25687 12.5914 7.72617 12.5999 8.19989C12.5926 8.59291 12.532 8.98313 12.4199 9.35989L12.3699 9.53989C12.3163 9.75669 12.1917 9.94931 12.0159 10.0871C11.8401 10.2248 11.6232 10.2997 11.3999 10.2999Z",
          ),
          Me(
            a,
            "d",
            "M11.7003 14.8001C11.5194 14.7996 11.3421 14.7501 11.1871 14.6567C11.0321 14.5634 10.9054 14.4298 10.8203 14.2701C10.6963 14.0366 10.6698 13.7635 10.7467 13.5105C10.8235 13.2575 10.9974 13.0452 11.2303 12.9201C12.0772 12.4336 12.7798 11.731 13.2664 10.8843C13.7531 10.0375 14.0063 9.07674 14.0003 8.1001C14.0269 7.1233 13.7845 6.158 13.2995 5.30969C12.8145 4.46139 12.1056 3.76274 11.2503 3.2901C11.1234 3.23724 11.0087 3.15876 10.9135 3.05957C10.8182 2.96039 10.7445 2.84262 10.6968 2.71364C10.6491 2.58465 10.6286 2.44722 10.6364 2.30993C10.6442 2.17264 10.6803 2.03844 10.7424 1.91572C10.8044 1.793 10.8911 1.6844 10.997 1.5967C11.1029 1.509 11.2258 1.44409 11.3579 1.40602C11.4901 1.36796 11.6286 1.35755 11.765 1.37546C11.9013 1.39337 12.0325 1.4392 12.1503 1.5101C13.3361 2.14817 14.3229 3.10095 15.0022 4.26362C15.6814 5.4263 16.0268 6.75381 16.0003 8.1001C16.0137 9.44014 15.6649 10.7589 14.9908 11.9171C14.3166 13.0753 13.3422 14.0299 12.1703 14.6801C12.0259 14.7581 11.8645 14.7993 11.7003 14.8001Z",
          ),
          Me(r, "clip-path", "url(#clip0_7212:13014)"),
          Me(s, "width", "16"),
          Me(s, "height", "16"),
          Me(l, "id", "clip0_7212:13014"),
          Me(t, "class", "or-icon-listen svelte-1ssir10"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, c) {
        (_e(e, t, c),
          ge(t, r),
          ge(r, i),
          ge(r, n),
          ge(r, a),
          ge(t, o),
          ge(o, l),
          ge(l, s));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function ts(e) {
    return [];
  }
  class rs extends gt {
    constructor(e) {
      (super(), pt(this, e, ts, es, J, {}));
    }
  }
  function is(e) {
    let t, r, i, n;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("path")),
          (i = Ce("path")),
          (n = Ce("path")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var a = Le(t);
        ((r = Ae(a, "path", {
          d: !0,
          "stroke-width": !0,
          "stroke-linejoin": !0,
        })),
          Le(r).forEach(me),
          (i = Ae(a, "path", {
            d: !0,
            "stroke-width": !0,
            "stroke-linejoin": !0,
          })),
          Le(i).forEach(me),
          (n = Ae(a, "path", {
            d: !0,
            "stroke-width": !0,
            "stroke-linejoin": !0,
          })),
          Le(n).forEach(me),
          a.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M12.6667 14H13.5417C13.9281 13.9988 14.2983 13.8404 14.5716 13.5593C14.8448 13.2783 14.9988 12.8975 15 12.5V6.5C14.9988 6.10254 14.8448 5.7217 14.5716 5.44065C14.2983 5.1596 13.9281 5.00119 13.5417 5H2.45833C2.07191 5.00119 1.70165 5.1596 1.42841 5.44065C1.15517 5.7217 1.00115 6.10254 1 6.5V12.5C1.00115 12.8975 1.15517 13.2783 1.42841 13.5593C1.70165 13.8404 2.07191 13.9988 2.45833 14H3.33333",
        ),
          Me(r, "stroke-width", "1.84173"),
          Me(r, "stroke-linejoin", "round"),
          Me(
            i,
            "d",
            "M11.24 9H4.76C4.34026 9 4 9.36644 4 9.81846V15.1815C4 15.6336 4.34026 16 4.76 16H11.24C11.6597 16 12 15.6336 12 15.1815V9.81846C12 9.36644 11.6597 9 11.24 9Z",
          ),
          Me(i, "stroke-width", "1.84173"),
          Me(i, "stroke-linejoin", "round"),
          Me(
            n,
            "d",
            "M12.6318 4.36848V3.42111C12.6307 3.00273 12.4778 2.60185 12.2066 2.30601C11.9354 2.01017 11.568 1.84341 11.1844 1.84216H4.81602C4.43251 1.84341 4.06503 2.01017 3.79384 2.30601C3.52266 2.60185 3.3698 3.00273 3.36865 3.42111V4.36848",
          ),
          Me(n, "stroke-width", "1.84173"),
          Me(n, "stroke-linejoin", "round"),
          Me(t, "class", "or-icon-print svelte-ugx0cr"),
          Me(t, "width", "16"),
          Me(t, "height", "17"),
          Me(t, "viewBox", "0 0 16 17"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, a) {
        (_e(e, t, a), ge(t, r), ge(t, i), ge(t, n));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function ns(e) {
    return [];
  }
  class as extends gt {
    constructor(e) {
      (super(), pt(this, e, ns, is, J, {}));
    }
  }
  function os(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "fill-rule", "evenodd"),
          Me(r, "clip-rule", "evenodd"),
          Me(
            r,
            "d",
            "M9.81045 0.663936C9.43502 0.39262 8.92792 0.39262 8.55248 0.663936L6.03659 2.48209C5.55591 2.82947 5.44784 3.50075 5.79521 3.98144C6.14259 4.46212 6.81387 4.57019 7.29456 4.22281L8.10762 3.63524V9.716C8.10762 10.3091 8.5884 10.7898 9.18147 10.7898C9.77454 10.7898 10.2553 10.3091 10.2553 9.716V3.63524L11.0684 4.22281C11.5491 4.57019 12.2203 4.46212 12.5677 3.98144C12.9151 3.50075 12.807 2.82947 12.3263 2.48209L9.81045 0.663936ZM3.23678 6.99969C3.23678 6.37838 2.73311 5.87471 2.1118 5.87471C1.49049 5.87471 0.986816 6.37838 0.986816 6.99969V12.9543C0.986816 14.7052 2.40626 16.1247 4.15723 16.1247H13.8425C15.5934 16.1247 17.0129 14.7052 17.0129 12.9543V6.99969C17.0129 6.37838 16.5092 5.87471 15.8879 5.87471C15.2666 5.87471 14.7629 6.37838 14.7629 6.99969V12.9543C14.7629 13.4626 14.3508 13.8747 13.8425 13.8747H4.15723C3.64888 13.8747 3.23678 13.4626 3.23678 12.9543V6.99969Z",
          ),
          Me(t, "class", "or-icon-share svelte-10ari9g"),
          Me(t, "width", "18"),
          Me(t, "height", "17"),
          Me(t, "viewBox", "0 0 18 17"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function ls(e) {
    return [];
  }
  class ss extends gt {
    constructor(e) {
      (super(), pt(this, e, ls, os, J, {}));
    }
  }
  function cs(e) {
    let t, r, i, n, a, o, l;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("g")),
          (i = Ce("path")),
          (n = Ce("path")),
          (a = Ce("defs")),
          (o = Ce("clipPath")),
          (l = Ce("rect")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var s = Le(t);
        r = Ae(s, "g", { "clip-path": !0 });
        var c = Le(r);
        ((i = Ae(c, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Le(i).forEach(me),
          (n = Ae(c, "path", { d: !0 })),
          Le(n).forEach(me),
          c.forEach(me),
          (a = Ae(s, "defs", {})));
        var d = Le(a);
        o = Ae(d, "clipPath", { id: !0 });
        var u = Le(o);
        ((l = Ae(u, "rect", { width: !0, height: !0 })),
          Le(l).forEach(me),
          u.forEach(me),
          d.forEach(me),
          s.forEach(me),
          this.h());
      },
      h() {
        (Me(i, "fill-rule", "evenodd"),
          Me(i, "clip-rule", "evenodd"),
          Me(
            i,
            "d",
            "M8 14.2C11.4242 14.2 14.2 11.4242 14.2 8C14.2 4.57583 11.4242 1.8 8 1.8C4.57583 1.8 1.8 4.57583 1.8 8C1.8 11.4242 4.57583 14.2 8 14.2ZM16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8Z",
          ),
          Me(
            n,
            "d",
            "M7.57 11.5C7.41667 11.5 7.28333 11.4433 7.17 11.33C7.05667 11.2167 7 11.0833 7 10.93V6.87C7 6.71667 7.05667 6.58333 7.17 6.47C7.28333 6.35667 7.41667 6.3 7.57 6.3H8.13C8.28333 6.3 8.41667 6.35667 8.53 6.47C8.64333 6.58333 8.7 6.71667 8.7 6.87V10.93C8.7 11.0833 8.64333 11.2167 8.53 11.33C8.41667 11.4433 8.28333 11.5 8.13 11.5H7.57ZM7.57 5.3C7.41667 5.3 7.28333 5.24333 7.17 5.13C7.05667 5.01667 7 4.88333 7 4.73V4.57C7 4.41667 7.05667 4.28333 7.17 4.17C7.28333 4.05667 7.41667 4 7.57 4H8.13C8.28333 4 8.41667 4.05667 8.53 4.17C8.64333 4.28333 8.7 4.41667 8.7 4.57V4.73C8.7 4.88333 8.64333 5.01667 8.53 5.13C8.41667 5.24333 8.28333 5.3 8.13 5.3H7.57Z",
          ),
          Me(r, "clip-path", "url(#clip0_30199_41582)"),
          Me(l, "width", "16"),
          Me(l, "height", "16"),
          Me(o, "id", "clip0_30199_41582"),
          Me(t, "class", "or-icon-tutorial svelte-d57ak5"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, s) {
        (_e(e, t, s),
          ge(t, r),
          ge(r, i),
          ge(r, n),
          ge(t, a),
          ge(a, o),
          ge(o, l));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function ds(e) {
    return [];
  }
  class us extends gt {
    constructor(e) {
      (super(), pt(this, e, ds, cs, J, {}));
    }
  }
  function fs(e) {
    let t, r, i, n, a, o, l, s;
    return {
      c() {
        ((t = ye("div")),
          (r = ye("button")),
          (i = xe()),
          (n = ye("button")),
          (a = xe()),
          (o = ye("button")),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var l = Le(t);
        ((r = Te(l, "BUTTON", { class: !0 })),
          Le(r).forEach(me),
          (i = Ve(l)),
          (n = Te(l, "BUTTON", { class: !0 })),
          Le(n).forEach(me),
          (a = Ve(l)),
          (o = Te(l, "BUTTON", { class: !0 })),
          Le(o).forEach(me),
          l.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "class", "or-ambientswitch-auto svelte-1hd7oi1"),
          je(r, "or-ambientswitch-item-selected", "auto" === e[0]),
          Me(n, "class", "or-ambientswitch-light svelte-1hd7oi1"),
          je(n, "or-ambientswitch-item-selected", "light" === e[0]),
          Me(o, "class", "or-ambientswitch-dark svelte-1hd7oi1"),
          je(o, "or-ambientswitch-item-selected", "dark" === e[0]),
          Me(t, "class", "or-ambientswitch svelte-1hd7oi1"));
      },
      m(c, d) {
        (_e(c, t, d),
          ge(t, r),
          ge(t, i),
          ge(t, n),
          ge(t, a),
          ge(t, o),
          l ||
            ((s = [
              $e(r, "click", e[2]),
              $e(n, "click", e[3]),
              $e(o, "click", e[4]),
            ]),
            (l = !0)));
      },
      p(e, [t]) {
        (1 & t && je(r, "or-ambientswitch-item-selected", "auto" === e[0]),
          1 & t && je(n, "or-ambientswitch-item-selected", "light" === e[0]),
          1 & t && je(o, "or-ambientswitch-item-selected", "dark" === e[0]));
      },
      i: U,
      o: U,
      d(e) {
        (e && me(t), (l = !1), W(s));
      },
    };
  }
  function hs(e, t, r) {
    let i;
    function n(e) {
      pi(e);
    }
    re(e, vt, (e) => r(0, (i = e)));
    return [i, n, () => n("auto"), () => n("light"), () => n("dark")];
  }
  class ps extends gt {
    constructor(e) {
      (super(), pt(this, e, hs, fs, J, {}));
    }
  }
  function gs(e) {
    let t, r, i, n;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("path")),
          (i = Ce("path")),
          (n = Ce("rect")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var a = Le(t);
        ((r = Ae(a, "path", {
          d: !0,
          "stroke-width": !0,
          "stroke-linecap": !0,
        })),
          Le(r).forEach(me),
          (i = Ae(a, "path", {
            d: !0,
            "stroke-width": !0,
            "stroke-linecap": !0,
          })),
          Le(i).forEach(me),
          (n = Ae(a, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
            "stroke-width": !0,
            "stroke-linecap": !0,
          })),
          Le(n).forEach(me),
          a.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M15 3L14.6667 3C14.2985 3 14 3.29848 14 3.66667L14 12.3333C14 12.7015 14.2985 13 14.6667 13L15 13",
        ),
          Me(r, "stroke-width", "1.8"),
          Me(r, "stroke-linecap", "square"),
          Me(
            i,
            "d",
            "M1 13L1.33333 13C1.70152 13 2 12.7015 2 12.3333L2 3.66667C2 3.29848 1.70152 3 1.33333 3L1 3",
          ),
          Me(i, "stroke-width", "1.8"),
          Me(i, "stroke-linecap", "square"),
          Me(n, "x", "11"),
          Me(n, "y", "3"),
          Me(n, "width", "10"),
          Me(n, "height", "6"),
          Me(n, "rx", "0.666667"),
          Me(n, "transform", "rotate(90 11 3)"),
          Me(n, "stroke-width", "1.8"),
          Me(n, "stroke-linecap", "round"),
          Me(t, "class", "or-icon-scrollhorizontal svelte-zqfme3"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, a) {
        (_e(e, t, a), ge(t, r), ge(t, i), ge(t, n));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function _s(e) {
    return [];
  }
  class ms extends gt {
    constructor(e) {
      (super(), pt(this, e, _s, gs, J, {}));
    }
  }
  function vs(e) {
    let t, r, i, n;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("path")),
          (i = Ce("path")),
          (n = Ce("rect")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var a = Le(t);
        ((r = Ae(a, "path", {
          d: !0,
          "stroke-width": !0,
          "stroke-linecap": !0,
        })),
          Le(r).forEach(me),
          (i = Ae(a, "path", {
            d: !0,
            "stroke-width": !0,
            "stroke-linecap": !0,
          })),
          Le(i).forEach(me),
          (n = Ae(a, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            "stroke-width": !0,
            "stroke-linecap": !0,
          })),
          Le(n).forEach(me),
          a.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M3 1L3 1.33333C3 1.70152 3.29848 2 3.66667 2L12.3333 2C12.7015 2 13 1.70152 13 1.33333L13 1",
        ),
          Me(r, "stroke-width", "1.8"),
          Me(r, "stroke-linecap", "square"),
          Me(
            i,
            "d",
            "M13 15L13 14.6667C13 14.2985 12.7015 14 12.3333 14L3.66667 14C3.29848 14 3 14.2985 3 14.6667L3 15",
          ),
          Me(i, "stroke-width", "1.8"),
          Me(i, "stroke-linecap", "square"),
          Me(n, "x", "3"),
          Me(n, "y", "5"),
          Me(n, "width", "10"),
          Me(n, "height", "6"),
          Me(n, "rx", "0.666667"),
          Me(n, "stroke-width", "1.8"),
          Me(n, "stroke-linecap", "round"),
          Me(t, "class", "or-icon-scrollvertical svelte-1ulv3xx"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, a) {
        (_e(e, t, a), ge(t, r), ge(t, i), ge(t, n));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function ys(e) {
    return [];
  }
  class Cs extends gt {
    constructor(e) {
      (super(), pt(this, e, ys, vs, J, {}));
    }
  }
  function ws(e) {
    let t, r, i, n, a, o, l, s, c;
    return (
      (i = new ms({})),
      (o = new Cs({})),
      {
        c() {
          ((t = ye("div")),
            (r = ye("button")),
            ct(i.$$.fragment),
            (n = xe()),
            (a = ye("button")),
            ct(o.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var l = Le(t);
          r = Te(l, "BUTTON", { class: !0, "data-testid": !0 });
          var s = Le(r);
          (dt(i.$$.fragment, s),
            s.forEach(me),
            (n = Ve(l)),
            (a = Te(l, "BUTTON", { class: !0, "data-testid": !0 })));
          var c = Le(a);
          (dt(o.$$.fragment, c), c.forEach(me), l.forEach(me), this.h());
        },
        h() {
          (Me(r, "class", "or-scrollmodeswitch-item svelte-7849uy"),
            Me(r, "data-testid", "page-display-horizonatal-button"),
            je(r, "or-scrollmodeswitch-item-selected", "horizontal" === e[0]),
            Me(a, "class", "or-scrollmodeswitch-item svelte-7849uy"),
            Me(a, "data-testid", "page-display-vertical-button"),
            je(a, "or-scrollmodeswitch-item-selected", "vertical" === e[0]),
            Me(t, "class", "or-scrollmodeswitch svelte-7849uy"));
        },
        m(d, u) {
          (_e(d, t, u),
            ge(t, r),
            ut(i, r, null),
            ge(t, n),
            ge(t, a),
            ut(o, a, null),
            (l = !0),
            s ||
              ((c = [$e(r, "click", e[2]), $e(a, "click", e[3])]), (s = !0)));
        },
        p(e, [t]) {
          ((!l || 1 & t) &&
            je(r, "or-scrollmodeswitch-item-selected", "horizontal" === e[0]),
            (!l || 1 & t) &&
              je(a, "or-scrollmodeswitch-item-selected", "vertical" === e[0]));
        },
        i(e) {
          l || (lt(i.$$.fragment, e), lt(o.$$.fragment, e), (l = !0));
        },
        o(e) {
          (st(i.$$.fragment, e), st(o.$$.fragment, e), (l = !1));
        },
        d(e) {
          (e && me(t), ft(i), ft(o), (s = !1), W(c));
        },
      }
    );
  }
  function xs(e, t, r) {
    let i;
    function n(e) {
      (se(tr, (i = e), i), Ei("orScrollMode", e));
    }
    re(e, tr, (e) => r(0, (i = e)));
    return [i, n, () => n("horizontal"), () => n("vertical")];
  }
  class bs extends gt {
    constructor(e) {
      (super(), pt(this, e, xs, ws, J, {}));
    }
  }
  function $s(e, t, r) {
    const i = e.slice();
    return ((i[11] = t[r]), i);
  }
  function Es(e) {
    let t,
      r,
      i,
      n,
      a,
      o = e[11].text + "",
      l =
        e[11].component &&
        (function (e) {
          let t, r, i;
          var n = e[11].component;
          function a(e) {
            return {};
          }
          n && (r = He(n, a()));
          return {
            c() {
              ((t = ye("div")), r && ct(r.$$.fragment));
            },
            l(e) {
              t = Te(e, "DIV", {});
              var i = Le(t);
              (r && dt(r.$$.fragment, i), i.forEach(me));
            },
            m(e, n) {
              (_e(e, t, n), r && ut(r, t, null), (i = !0));
            },
            p(e, i) {
              if (n !== (n = e[11].component)) {
                if (r) {
                  at();
                  const e = r;
                  (st(e.$$.fragment, 1, 0, () => {
                    ft(e, 1);
                  }),
                    ot());
                }
                n
                  ? ((r = He(n, a())),
                    ct(r.$$.fragment),
                    lt(r.$$.fragment, 1),
                    ut(r, t, null))
                  : (r = null);
              }
            },
            i(e) {
              i || (r && lt(r.$$.fragment, e), (i = !0));
            },
            o(e) {
              (r && st(r.$$.fragment, e), (i = !1));
            },
            d(e) {
              (e && me(t), r && ft(r));
            },
          };
        })(e);
    return {
      c() {
        ((t = ye("div")), (r = we(o)), (i = xe()), l && l.c(), (n = be()));
      },
      l(e) {
        t = Te(e, "DIV", {});
        var a = Le(t);
        ((r = Be(a, o)), a.forEach(me), (i = Ve(e)), l && l.l(e), (n = be()));
      },
      m(e, o) {
        (_e(e, t, o),
          ge(t, r),
          _e(e, i, o),
          l && l.m(e, o),
          _e(e, n, o),
          (a = !0));
      },
      p(e, t) {
        e[11].component && l.p(e, t);
      },
      i(e) {
        a || (lt(l), (a = !0));
      },
      o(e) {
        (st(l), (a = !1));
      },
      d(e) {
        (e && me(t), e && me(i), l && l.d(e), e && me(n));
      },
    };
  }
  function ks(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l = !e[11].divider && Es(e);
    return {
      c() {
        ((t = ye("li")), (r = ye("button")), l && l.c(), (i = xe()), this.h());
      },
      l(e) {
        t = Te(e, "LI", {});
        var n = Le(t);
        r = Te(n, "BUTTON", { class: !0, "data-testid": !0 });
        var a = Le(r);
        (l && l.l(a), a.forEach(me), (i = Ve(n)), n.forEach(me), this.h());
      },
      h() {
        (Me(r, "class", "or-dropdown-item svelte-15j268k"),
          Me(r, "data-testid", e[11].testid),
          je(r, "or-dropdown-divider", e[11].divider));
      },
      m(s, c) {
        (_e(s, t, c),
          ge(t, r),
          l && l.m(r, null),
          ge(t, i),
          (n = !0),
          a || ((o = $e(r, "click", e[11].onClick)), (a = !0)));
      },
      p(t, r) {
        (e = t)[11].divider || l.p(e, r);
      },
      i(e) {
        n || (lt(l), (n = !0));
      },
      o(e) {
        (st(l), (n = !1));
      },
      d(e) {
        (e && me(t), l && l.d(), (a = !1), o());
      },
    };
  }
  function Ms(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l = e[1],
      s = [];
    for (let t = 0; t < l.length; t += 1) s[t] = ks($s(e, l, t));
    const c = (e) =>
      st(s[e], 1, 1, () => {
        s[e] = null;
      });
    return {
      c() {
        ((t = ye("div")), (r = ye("nav")), (i = ye("ul")));
        for (let e = 0; e < s.length; e += 1) s[e].c();
        this.h();
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var n = Le(t);
        r = Te(n, "NAV", { class: !0 });
        var a = Le(r);
        i = Te(a, "UL", {});
        var o = Le(i);
        for (let e = 0; e < s.length; e += 1) s[e].l(o);
        (o.forEach(me), a.forEach(me), n.forEach(me), this.h());
      },
      h() {
        (Me(r, "class", "or-dropdown svelte-15j268k"),
          Me(t, "class", "or-dropdown-backdrop svelte-15j268k"));
      },
      m(l, c) {
        (_e(l, t, c), ge(t, r), ge(r, i));
        for (let e = 0; e < s.length; e += 1) s[e] && s[e].m(i, null);
        ((n = !0),
          a ||
            ((o = [
              $e(window, "wheel", e[0]),
              $e(r, "click", ke(e[2])),
              $e(t, "click", e[0]),
            ]),
            (a = !0)));
      },
      p(e, [t]) {
        if (2 & t) {
          let r;
          for (l = e[1], r = 0; r < l.length; r += 1) {
            const n = $s(e, l, r);
            s[r]
              ? (s[r].p(n, t), lt(s[r], 1))
              : ((s[r] = ks(n)), s[r].c(), lt(s[r], 1), s[r].m(i, null));
          }
          for (at(), r = l.length; r < s.length; r += 1) c(r);
          ot();
        }
      },
      i(e) {
        if (!n) {
          for (let e = 0; e < l.length; e += 1) lt(s[e]);
          n = !0;
        }
      },
      o(e) {
        s = s.filter(Boolean);
        for (let e = 0; e < s.length; e += 1) st(s[e]);
        n = !1;
      },
      d(e) {
        (e && me(t), ve(s, e), (a = !1), W(o));
      },
    };
  }
  function Ls(e, t, r) {
    let i, n, a, o;
    (re(e, Lt, (e) => r(3, (i = e))),
      re(e, Ot, (e) => r(4, (n = e))),
      re(e, or, (e) => r(5, (a = e))),
      re(e, Yt, (e) => r(6, (o = e))));
    const l = [];
    if (
      (i.downloadButton &&
        l.push({
          text: Mr("cgs_pdf_reader_dropdown_download"),
          component: Kl,
          onClick: function () {
            (i.downloadButton(), se(Ot, (n = !1), n));
          },
        }),
      i.print.page)
    ) {
      const e = "printPage";
      l.push({
        key: e,
        text: Mr("cgs_pdf_reader_dropdown_print_some_pages"),
        testid: "print-pages-button",
        component: as,
        onClick: function () {
          (Un(), se(Ot, (n = !1), n));
        },
      });
    }
    return (
      i.share.enabled &&
        "" !== i.share.link &&
        l.push({
          text: Mr("cgs_pdf_reader_dropdown_share_this_edition"),
          testid: "share-edition-icon-button",
          component: ss,
          onClick: function () {
            (se(Yt, (o = !0), o), se(Ot, (n = !1), n));
          },
        }),
      i.listen &&
        l.push({
          text: Mr("cgs_pdf_reader_dropdown_listen"),
          component: rs,
          onClick: () => {},
        }),
      i.tutorial.enabled &&
        l.push({
          text: Mr("cgs_pdf_reader_dropdown_tutorial"),
          testid: "guide-button",
          component: us,
          onClick: function () {
            (se(or, (a = 1), a), se(Ot, (n = !1), n));
          },
        }),
      (i.ambient.enabled || i.scrollMode.enabled) &&
        (l.length > 0 && l.push({ divider: !0 }),
        i.ambient.enabled &&
          l.push({ text: Mr("cgs_pdf_reader_dropdown_theme"), component: ps }),
        i.scrollMode.enabled &&
          l.push({
            text: Mr("cgs_pdf_reader_dropdown_display"),
            component: bs,
          })),
      [
        function () {
          se(Ot, (n = !1), n);
        },
        l,
        function (t) {
          qe.call(this, e, t);
        },
      ]
    );
  }
  class Ds extends gt {
    constructor(e) {
      (super(), pt(this, e, Ls, Ms, J, {}));
    }
  }
  function Ss(e) {
    let t, r, i, n, a, o, l;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("g")),
          (i = Ce("rect")),
          (n = Ce("rect")),
          (a = Ce("defs")),
          (o = Ce("clipPath")),
          (l = Ce("rect")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var s = Le(t);
        r = Ae(s, "g", { "clip-path": !0 });
        var c = Le(r);
        ((i = Ae(c, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          transform: !0,
        })),
          Le(i).forEach(me),
          (n = Ae(c, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            transform: !0,
          })),
          Le(n).forEach(me),
          c.forEach(me),
          (a = Ae(s, "defs", {})));
        var d = Le(a);
        o = Ae(d, "clipPath", { id: !0 });
        var u = Le(o);
        ((l = Ae(u, "rect", {
          width: !0,
          height: !0,
          fill: !0,
          transform: !0,
        })),
          Le(l).forEach(me),
          u.forEach(me),
          d.forEach(me),
          s.forEach(me),
          this.h());
      },
      h() {
        (Me(i, "x", "11.5908"),
          Me(i, "y", "12.0195"),
          Me(i, "width", "3"),
          Me(i, "height", "12"),
          Me(i, "rx", "1.5"),
          Me(i, "transform", "rotate(-180 11.5908 12.0195)"),
          Me(n, "x", "4.59082"),
          Me(n, "y", "12.0195"),
          Me(n, "width", "3"),
          Me(n, "height", "12"),
          Me(n, "rx", "1.5"),
          Me(n, "transform", "rotate(-180 4.59082 12.0195)"),
          Me(r, "clip-path", "url(#clip0_41094_8432)"),
          Me(l, "width", "12"),
          Me(l, "height", "12"),
          Me(l, "fill", "white"),
          Me(l, "transform", "translate(0.55957)"),
          Me(o, "id", "clip0_41094_8432"),
          Me(t, "class", "or-icon-pause svelte-14uoeab"),
          Me(t, "width", "12"),
          Me(t, "height", "12"),
          Me(t, "viewBox", "0 0 12 12"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, s) {
        (_e(e, t, s),
          ge(t, r),
          ge(r, i),
          ge(r, n),
          ge(t, a),
          ge(a, o),
          ge(o, l));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Ts(e) {
    return [];
  }
  class As extends gt {
    constructor(e) {
      (super(), pt(this, e, Ts, Ss, J, {}));
    }
  }
  function Bs(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M10.1043 5.23216L2.92828 0.456159C2.31628 0.0481585 1.48828 0.492159 1.48828 1.22416V10.7642C1.48828 11.5082 2.31628 11.9402 2.92828 11.5322L10.1043 6.75616C10.6443 6.40816 10.6443 5.59216 10.1043 5.23216Z",
        ),
          Me(t, "class", "or-icon-play svelte-1jf7mbd"),
          Me(t, "width", "12"),
          Me(t, "height", "12"),
          Me(t, "viewBox", "0 0 12 12"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Vs(e) {
    return [];
  }
  class Is extends gt {
    constructor(e) {
      (super(), pt(this, e, Vs, Bs, J, {}));
    }
  }
  function Ps(e) {
    let t, r;
    return (
      (t = new Is({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Os(e) {
    let t, r;
    return (
      (t = new As({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Fs(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g = e[0].title + "";
    const _ = [Os, Ps],
      m = [];
    function v(e, t) {
      return e[0].status === cr.Playing
        ? 0
        : e[0].status === cr.Paused
          ? 1
          : -1;
    }
    return (
      ~(n = v(e)) && (a = m[n] = _[n](e)),
      (u = new vr({})),
      {
        c() {
          ((t = ye("button")),
            (r = ye("div")),
            (i = ye("div")),
            a && a.c(),
            (o = xe()),
            (l = ye("span")),
            (s = we(g)),
            (c = xe()),
            (d = ye("div")),
            ct(u.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "BUTTON", { class: !0 });
          var n = Le(t);
          r = Te(n, "DIV", { class: !0 });
          var f = Le(r);
          i = Te(f, "DIV", { class: !0 });
          var h = Le(i);
          (a && a.l(h),
            h.forEach(me),
            (o = Ve(f)),
            (l = Te(f, "SPAN", { class: !0 })));
          var p = Le(l);
          ((s = Be(p, g)),
            p.forEach(me),
            (c = Ve(f)),
            (d = Te(f, "DIV", { class: !0 })));
          var _ = Le(d);
          (dt(u.$$.fragment, _),
            _.forEach(me),
            f.forEach(me),
            n.forEach(me),
            this.h());
        },
        h() {
          (Me(i, "class", "svelte-1x0u74c"),
            Me(l, "class", "svelte-1x0u74c"),
            Me(d, "class", "svelte-1x0u74c"),
            Me(r, "class", "or-texttospeech-active svelte-1x0u74c"),
            Me(t, "class", "or-texttospeech svelte-1x0u74c"),
            je(t, "or-texttospeech-playing", e[0].status !== cr.Inactive));
        },
        m(a, g) {
          (_e(a, t, g),
            ge(t, r),
            ge(r, i),
            ~n && m[n].m(i, null),
            ge(r, o),
            ge(r, l),
            ge(l, s),
            ge(r, c),
            ge(r, d),
            ut(u, d, null),
            (f = !0),
            h ||
              ((p = [$e(i, "click", e[1]), $e(d, "click", e[2])]), (h = !0)));
        },
        p(e, [r]) {
          let o = n;
          ((n = v(e)),
            n !== o &&
              (a &&
                (at(),
                st(m[o], 1, 1, () => {
                  m[o] = null;
                }),
                ot()),
              ~n
                ? ((a = m[n]),
                  a || ((a = m[n] = _[n](e)), a.c()),
                  lt(a, 1),
                  a.m(i, null))
                : (a = null)),
            (!f || 1 & r) && g !== (g = e[0].title + "") && Ie(s, g),
            (!f || 1 & r) &&
              je(t, "or-texttospeech-playing", e[0].status !== cr.Inactive));
        },
        i(e) {
          f || (lt(a), lt(u.$$.fragment, e), (f = !0));
        },
        o(e) {
          (st(a), st(u.$$.fragment, e), (f = !1));
        },
        d(e) {
          (e && me(t), ~n && m[n].d(), ft(u), (h = !1), W(p));
        },
      }
    );
  }
  function js(e, t, r) {
    let i;
    function n() {
      (speechSynthesis.cancel(),
        se(ir, (i.status = cr.Inactive), i),
        se(ir, (i = void 0), i));
    }
    return (
      re(e, ir, (e) => r(0, (i = e))),
      Ne(() => {
        se(
          ir,
          (i.utterance.onend = () => {
            n();
          }),
          i,
        );
      }),
      [
        i,
        function () {
          i.status === cr.Playing
            ? (speechSynthesis.pause(), se(ir, (i.status = cr.Paused), i))
            : i.status === cr.Paused &&
              (speechSynthesis.resume(), se(ir, (i.status = cr.Playing), i));
        },
        n,
      ]
    );
  }
  class Hs extends gt {
    constructor(e) {
      (super(), pt(this, e, js, Fs, J, {}));
    }
  }
  function zs(e) {
    let t, r;
    return (
      (t = new Oi({
        props: {
          testid: "reader-close-button",
          onClick: e[6],
          $$slots: { default: [Zs] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (524288 & r && (i.$$scope = { dirty: r, ctx: e }), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Ys(e) {
    let t, r;
    return (
      (t = new Oi({
        props: {
          onClick: e[12],
          $$slots: { default: [qs] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (524288 & r && (i.$$scope = { dirty: r, ctx: e }), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Ns(e) {
    let t, r;
    return (
      (t = new Oi({
        props: {
          onClick: e[10],
          $$slots: { default: [Us] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (524288 & r && (i.$$scope = { dirty: r, ctx: e }), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Zs(e) {
    let t, r;
    return (
      (t = new vr({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function qs(e) {
    let t, r;
    return (
      (t = new tn({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Us(e) {
    let t, r;
    return (
      (t = new tn({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Rs(e) {
    let t,
      r,
      i = e[5].title + "";
    return {
      c() {
        ((t = ye("span")), (r = we(i)), this.h());
      },
      l(e) {
        t = Te(e, "SPAN", { class: !0 });
        var n = Le(t);
        ((r = Be(n, i)), n.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "svelte-6fpiqh");
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p(e, t) {
        32 & t && i !== (i = e[5].title + "") && Ie(r, i);
      },
      d(e) {
        e && me(t);
      },
    };
  }
  function Gs(e) {
    let t, r, i;
    return {
      c() {
        ((t = ye("div")), (r = ye("img")), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Le(t);
        ((r = Te(i, "IMG", { src: !0, alt: !0, "data-testid": !0, class: !0 })),
          i.forEach(me),
          this.h());
      },
      h() {
        (K(r.src, (i = e[3].logo)) || Me(r, "src", i),
          Me(r, "alt", "logo"),
          Me(r, "data-testid", "edition-logo-img"),
          Me(r, "class", "svelte-6fpiqh"),
          Me(t, "class", "or-topbar-logo svelte-6fpiqh"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p(e, t) {
        8 & t && !K(r.src, (i = e[3].logo)) && Me(r, "src", i);
      },
      d(e) {
        e && me(t);
      },
    };
  }
  function Ws(e) {
    let t, r, i;
    return {
      c() {
        ((t = ye("div")), this.h());
      },
      l(e) {
        ((t = Te(e, "DIV", { class: !0 })), Le(t).forEach(me), this.h());
      },
      h() {
        Me(t, "class", "or-topbar-debug svelte-6fpiqh");
      },
      m(n, a) {
        (_e(n, t, a), r || ((i = $e(t, "click", e[7])), (r = !0)));
      },
      p: U,
      d(e) {
        (e && me(t), (r = !1), i());
      },
    };
  }
  function Xs(e) {
    let t, r;
    return (
      (t = new Hs({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Js(e) {
    let t, r, i, n, a, o, l, s, c;
    ((r = new Oi({
      props: {
        onClick: e[14],
        testid: "zoom-out-button",
        $$slots: { default: [Qs] },
        $$scope: { ctx: e },
      },
    })),
      (n = new Oi({
        props: {
          onClick: e[13],
          testid: "zoom-in-button",
          $$slots: { default: [Ks] },
          $$scope: { ctx: e },
        },
      })));
    let d =
        gr.isEnabled &&
        (function (e) {
          let t, r;
          return (
            (t = new Oi({
              props: {
                class: "or-topbarbutton-fullscreen",
                testid: "full-screen-button",
                onClick: e[9],
                $$slots: { default: [ec] },
                $$scope: { ctx: e },
              },
            })),
            {
              c() {
                ct(t.$$.fragment);
              },
              l(e) {
                dt(t.$$.fragment, e);
              },
              m(e, i) {
                (ut(t, e, i), (r = !0));
              },
              p(e, r) {
                const i = {};
                (524288 & r && (i.$$scope = { dirty: r, ctx: e }), t.$set(i));
              },
              i(e) {
                r || (lt(t.$$.fragment, e), (r = !0));
              },
              o(e) {
                (st(t.$$.fragment, e), (r = !1));
              },
              d(e) {
                ft(t, e);
              },
            }
          );
        })(e),
      u = e[3].search.enabled && tc(e);
    return (
      (s = new Oi({
        props: {
          class: e[2] ? "or-topbarbutton-options-rotate" : "",
          isActive: e[2],
          testid: "more-options-button",
          onClick: e[8],
          $$slots: { default: [ic] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ((t = ye("div")),
            ct(r.$$.fragment),
            (i = xe()),
            ct(n.$$.fragment),
            (a = xe()),
            d && d.c(),
            (o = xe()),
            u && u.c(),
            (l = xe()),
            ct(s.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var c = Le(t);
          (dt(r.$$.fragment, c),
            (i = Ve(c)),
            dt(n.$$.fragment, c),
            (a = Ve(c)),
            d && d.l(c),
            (o = Ve(c)),
            u && u.l(c),
            (l = Ve(c)),
            dt(s.$$.fragment, c),
            c.forEach(me),
            this.h());
        },
        h() {
          Me(t, "class", "or-topbar-right svelte-6fpiqh");
        },
        m(e, f) {
          (_e(e, t, f),
            ut(r, t, null),
            ge(t, i),
            ut(n, t, null),
            ge(t, a),
            d && d.m(t, null),
            ge(t, o),
            u && u.m(t, null),
            ge(t, l),
            ut(s, t, null),
            (c = !0));
        },
        p(e, i) {
          const a = {};
          (524288 & i && (a.$$scope = { dirty: i, ctx: e }), r.$set(a));
          const o = {};
          (524288 & i && (o.$$scope = { dirty: i, ctx: e }),
            n.$set(o),
            gr.isEnabled && d.p(e, i),
            e[3].search.enabled
              ? u
                ? (u.p(e, i), 8 & i && lt(u, 1))
                : ((u = tc(e)), u.c(), lt(u, 1), u.m(t, l))
              : u &&
                (at(),
                st(u, 1, 1, () => {
                  u = null;
                }),
                ot()));
          const c = {};
          (4 & i && (c.class = e[2] ? "or-topbarbutton-options-rotate" : ""),
            4 & i && (c.isActive = e[2]),
            524288 & i && (c.$$scope = { dirty: i, ctx: e }),
            s.$set(c));
        },
        i(e) {
          c ||
            (lt(r.$$.fragment, e),
            lt(n.$$.fragment, e),
            lt(d),
            lt(u),
            lt(s.$$.fragment, e),
            (c = !0));
        },
        o(e) {
          (st(r.$$.fragment, e),
            st(n.$$.fragment, e),
            st(d),
            st(u),
            st(s.$$.fragment, e),
            (c = !1));
        },
        d(e) {
          (e && me(t), ft(r), ft(n), d && d.d(), u && u.d(), ft(s));
        },
      }
    );
  }
  function Qs(e) {
    let t, r;
    return (
      (t = new Zl({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Ks(e) {
    let t, r;
    return (
      (t = new Rl({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function ec(e) {
    let t, r;
    return (
      (t = new zl({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function tc(e) {
    let t, r;
    return (
      (t = new Oi({
        props: {
          class: "or-topbarbutton-search",
          onClick: e[11],
          $$slots: { default: [rc] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (524288 & r && (i.$$scope = { dirty: r, ctx: e }), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function rc(e) {
    let t, r;
    return (
      (t = new Qo({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function ic(e) {
    let t, r;
    return (
      (t = new Xl({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function nc(e) {
    let t, r;
    return (
      (t = new Ds({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function ac(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p = fr(e[5].date).locale(e[3].language).format(e[3].titleDateFormat) + "";
    const g = [Ns, Ys, zs],
      _ = [];
    function m(e, t) {
      return e[1] ? 0 : e[0] ? 1 : 2;
    }
    function v(e, t) {
      return e[3].logo ? Gs : Rs;
    }
    ((i = m(e)), (n = _[i] = g[i](e)));
    let y = v(e),
      C = y(e),
      w = e[3]._debug && Ws(e),
      x = e[4] && Xs(),
      b = !e[1] && !e[0] && Js(e),
      $ = e[2] && nc();
    return {
      c() {
        ((t = ye("div")),
          (r = ye("div")),
          n.c(),
          (a = xe()),
          C.c(),
          (o = xe()),
          (l = ye("div")),
          (s = we(p)),
          (c = xe()),
          w && w.c(),
          (d = xe()),
          x && x.c(),
          (u = xe()),
          b && b.c(),
          (f = xe()),
          $ && $.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Le(t);
        r = Te(i, "DIV", { class: !0 });
        var h = Le(r);
        (n.l(h),
          (a = Ve(h)),
          C.l(h),
          (o = Ve(h)),
          (l = Te(h, "DIV", { class: !0, "data-testid": !0 })));
        var g = Le(l);
        ((s = Be(g, p)),
          g.forEach(me),
          (c = Ve(h)),
          w && w.l(h),
          h.forEach(me),
          (d = Ve(i)),
          x && x.l(i),
          (u = Ve(i)),
          b && b.l(i),
          (f = Ve(i)),
          $ && $.l(i),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(l, "class", "or-topbar-date hidden md:block svelte-6fpiqh"),
          Me(l, "data-testid", "edition-date-text"),
          Me(r, "class", "or-topbar-left svelte-6fpiqh"),
          Me(t, "class", "or-topbar svelte-6fpiqh"));
      },
      m(e, n) {
        (_e(e, t, n),
          ge(t, r),
          _[i].m(r, null),
          ge(r, a),
          C.m(r, null),
          ge(r, o),
          ge(r, l),
          ge(l, s),
          ge(r, c),
          w && w.m(r, null),
          ge(t, d),
          x && x.m(t, null),
          ge(t, u),
          b && b.m(t, null),
          ge(t, f),
          $ && $.m(t, null),
          (h = !0));
      },
      p(e, [l]) {
        let c = i;
        ((i = m(e)),
          i === c
            ? _[i].p(e, l)
            : (at(),
              st(_[c], 1, 1, () => {
                _[c] = null;
              }),
              ot(),
              (n = _[i]),
              n ? n.p(e, l) : ((n = _[i] = g[i](e)), n.c()),
              lt(n, 1),
              n.m(r, a)),
          y === (y = v(e)) && C
            ? C.p(e, l)
            : (C.d(1), (C = y(e)), C && (C.c(), C.m(r, o))),
          (!h || 40 & l) &&
            p !==
              (p =
                fr(e[5].date)
                  .locale(e[3].language)
                  .format(e[3].titleDateFormat) + "") &&
            Ie(s, p),
          e[3]._debug
            ? w
              ? w.p(e, l)
              : ((w = Ws(e)), w.c(), w.m(r, null))
            : w && (w.d(1), (w = null)),
          e[4]
            ? x
              ? 16 & l && lt(x, 1)
              : ((x = Xs()), x.c(), lt(x, 1), x.m(t, u))
            : x &&
              (at(),
              st(x, 1, 1, () => {
                x = null;
              }),
              ot()),
          e[1] || e[0]
            ? b &&
              (at(),
              st(b, 1, 1, () => {
                b = null;
              }),
              ot())
            : b
              ? (b.p(e, l), 3 & l && lt(b, 1))
              : ((b = Js(e)), b.c(), lt(b, 1), b.m(t, f)),
          e[2]
            ? $
              ? 4 & l && lt($, 1)
              : (($ = nc()), $.c(), lt($, 1), $.m(t, null))
            : $ &&
              (at(),
              st($, 1, 1, () => {
                $ = null;
              }),
              ot()));
      },
      i(e) {
        h || (lt(n), lt(x), lt(b), lt($), (h = !0));
      },
      o(e) {
        (st(n), st(x), st(b), st($), (h = !1));
      },
      d(e) {
        (e && me(t),
          _[i].d(),
          C.d(),
          w && w.d(),
          x && x.d(),
          b && b.d(),
          $ && $.d());
      },
    };
  }
  function oc(e, t, r) {
    let i, n, a, o, l, s, c, d, u, f;
    return (
      re(e, Gt, (e) => r(15, (i = e))),
      re(e, Tt, (e) => r(16, (n = e))),
      re(e, Zt, (e) => r(0, (a = e))),
      re(e, zt, (e) => r(1, (o = e))),
      re(e, Ot, (e) => r(2, (l = e))),
      re(e, Pt, (e) => r(17, (s = e))),
      re(e, Lt, (e) => r(3, (c = e))),
      re(e, ir, (e) => r(4, (d = e))),
      re(e, xt, (e) => r(18, (u = e))),
      re(e, At, (e) => r(5, (f = e))),
      [
        a,
        o,
        l,
        c,
        d,
        f,
        function () {
          d
            ? bi("audioDialogSeen") || d.status !== cr.Playing
              ? (d.status !== cr.Inactive && speechSynthesis.cancel(),
                c.closeButton())
              : se(xt, (u = !0), u)
            : c.closeButton();
        },
        function () {
          se(Pt, (s = !0), s);
        },
        function () {
          se(Ot, (l = !l), l);
        },
        function () {
          gr.toggle();
        },
        function () {
          se(zt, (o = !1), o);
        },
        function () {
          se(zt, (o = !0), o);
        },
        function () {
          se(Zt, (a = !1), a);
        },
        function () {
          const e = n,
            t = { x: i.clientWidth / 2, y: i.clientHeight / 2 };
          (Jr(), ii(e, t, !0));
        },
        function () {
          const e = n,
            t = { x: i.clientWidth / 2, y: i.clientHeight / 2 };
          (!(function () {
            const e = te(Lt);
            Tt.update((t) => Gr(t - e.zoomMax / 5));
          })(),
            ii(e, t, !0));
        },
      ]
    );
  }
  class lc extends gt {
    constructor(e) {
      (super(), pt(this, e, oc, ac, J, {}));
    }
  }
  function sc(e) {
    let t, r;
    return (
      (t = new tl({
        props: { $$slots: { default: [cc] }, $$scope: { ctx: e } },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (1025 & r && (i.$$scope = { dirty: r, ctx: e }), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function cc(e) {
    let t,
      r = e[0].theme + "";
    return {
      c() {
        t = we(r);
      },
      l(e) {
        t = Be(e, r);
      },
      m(e, r) {
        _e(e, t, r);
      },
      p(e, i) {
        1 & i && r !== (r = e[0].theme + "") && Ie(t, r);
      },
      d(e) {
        e && me(t);
      },
    };
  }
  function dc(e) {
    let t,
      r,
      i,
      n,
      a,
      o =
        Mr("cgs_pdf_reader_article_card_reading_time", {
          time: e[0].readingTime,
        }) + "";
    return {
      c() {
        ((t = ye("div")),
          (r = we(o)),
          (i = xe()),
          (n = ye("span")),
          (a = we("•")),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var l = Le(t);
        ((r = Be(l, o)),
          l.forEach(me),
          (i = Ve(e)),
          (n = Te(e, "SPAN", { class: !0 })));
        var s = Le(n);
        ((a = Be(s, "•")), s.forEach(me), this.h());
      },
      h() {
        (Me(t, "class", "svelte-5prul7"),
          Me(n, "class", "or-articlecardbig-dot svelte-5prul7"));
      },
      m(e, o) {
        (_e(e, t, o), ge(t, r), _e(e, i, o), _e(e, n, o), ge(n, a));
      },
      p(e, t) {
        1 & t &&
          o !==
            (o =
              Mr("cgs_pdf_reader_article_card_reading_time", {
                time: e[0].readingTime,
              }) + "") &&
          Ie(r, o);
      },
      d(e) {
        (e && me(t), e && me(i), e && me(n));
      },
    };
  }
  function uc(e) {
    let t, r;
    return (
      (t = new fl({ props: { isBookmarked: e[2], onClick: e[4] } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (4 & r && (i.isBookmarked = e[2]), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function fc(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m = e[0].title + "",
      v = `p. ${e[0].pages[0]}`,
      y = e[0].theme && sc(e),
      C = e[0].readingTime && e[0].readingTime > 0 && dc(e),
      w = e[1].bookmarkArticle.enabled && uc(e);
    return {
      c() {
        ((t = ye("div")),
          (r = ye("div")),
          y && y.c(),
          (i = xe()),
          (n = ye("div")),
          (a = ye("p")),
          (o = xe()),
          (l = ye("div")),
          (s = ye("div")),
          C && C.c(),
          (c = xe()),
          (d = ye("div")),
          (u = we(v)),
          (f = xe()),
          (h = ye("div")),
          w && w.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0, style: !0 });
        var p = Le(t);
        r = Te(p, "DIV", { class: !0 });
        var g = Le(r);
        (y && y.l(g),
          g.forEach(me),
          (i = Ve(p)),
          (n = Te(p, "DIV", { class: !0 })));
        var _ = Le(n);
        ((a = Te(_, "P", { class: !0, "data-testid": !0 })),
          Le(a).forEach(me),
          (o = Ve(_)),
          (l = Te(_, "DIV", { class: !0 })));
        var m = Le(l);
        s = Te(m, "DIV", { class: !0 });
        var x = Le(s);
        (C && C.l(x), (c = Ve(x)), (d = Te(x, "DIV", { class: !0 })));
        var b = Le(d);
        ((u = Be(b, v)),
          b.forEach(me),
          x.forEach(me),
          (f = Ve(m)),
          (h = Te(m, "DIV", { class: !0 })));
        var $ = Le(h);
        (w && w.l($),
          $.forEach(me),
          m.forEach(me),
          _.forEach(me),
          p.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "class", "or-articlecardbig-top svelte-5prul7"),
          Me(a, "class", "or-articlecardbig-title svelte-5prul7"),
          Me(a, "data-testid", "smart-reader-article-title"),
          Me(d, "class", "svelte-5prul7"),
          Me(s, "class", "svelte-5prul7"),
          Me(h, "class", "svelte-5prul7"),
          Me(l, "class", "or-articlecardbig-actions svelte-5prul7"),
          Me(n, "class", "or-articlecardbig-bottom svelte-5prul7"),
          Me(t, "class", "or-articlecardbig svelte-5prul7"),
          Me(t, "style", e[3]));
      },
      m(v, x) {
        (_e(v, t, x),
          ge(t, r),
          y && y.m(r, null),
          ge(t, i),
          ge(t, n),
          ge(n, a),
          (a.innerHTML = m),
          ge(n, o),
          ge(n, l),
          ge(l, s),
          C && C.m(s, null),
          ge(s, c),
          ge(s, d),
          ge(d, u),
          ge(l, f),
          ge(l, h),
          w && w.m(h, null),
          (p = !0),
          g ||
            ((_ = [$e(h, "click", ke(Ee(e[8]))), $e(t, "click", e[5])]),
            (g = !0)));
      },
      p(e, [i]) {
        (e[0].theme
          ? y
            ? (y.p(e, i), 1 & i && lt(y, 1))
            : ((y = sc(e)), y.c(), lt(y, 1), y.m(r, null))
          : y &&
            (at(),
            st(y, 1, 1, () => {
              y = null;
            }),
            ot()),
          (!p || 1 & i) && m !== (m = e[0].title + "") && (a.innerHTML = m),
          e[0].readingTime && e[0].readingTime > 0
            ? C
              ? C.p(e, i)
              : ((C = dc(e)), C.c(), C.m(s, c))
            : C && (C.d(1), (C = null)),
          (!p || 1 & i) && v !== (v = `p. ${e[0].pages[0]}`) && Ie(u, v),
          e[1].bookmarkArticle.enabled
            ? w
              ? (w.p(e, i), 2 & i && lt(w, 1))
              : ((w = uc(e)), w.c(), lt(w, 1), w.m(h, null))
            : w &&
              (at(),
              st(w, 1, 1, () => {
                w = null;
              }),
              ot()),
          (!p || 8 & i) && Me(t, "style", e[3]));
      },
      i(e) {
        p || (lt(y), lt(w), (p = !0));
      },
      o(e) {
        (st(y), st(w), (p = !1));
      },
      d(e) {
        (e && me(t), y && y.d(), C && C.d(), w && w.d(), (g = !1), W(_));
      },
    };
  }
  function hc(e, t, r) {
    let i, n, a;
    (re(e, Et, (e) => r(7, (i = e))),
      re(e, Lt, (e) => r(1, (n = e))),
      re(e, Ct, (e) => r(9, (a = e))));
    let { article: o } = t,
      { preventClick: l } = t,
      s = !1,
      c = "";
    return (
      (e.$$set = (e) => {
        ("article" in e && r(0, (o = e.article)),
          "preventClick" in e && r(6, (l = e.preventClick)));
      }),
      (e.$$.update = () => {
        if (131 & e.$$.dirty) {
          const e = o.primeImage
            ? gi(o.primeImage.url, "800x510")
            : n.summary.imagesPlaceholder;
          (r(
            3,
            (c = e
              ? `background-image: linear-gradient(to bottom, rgba(21, 32, 43, 0.16), rgba(21, 32, 43, 0.88)), url(${e});`
              : "background-image: linear-gradient(to bottom, var(--cgs-pdfreader-articleCardBig-gradientTop), var(--cgs-pdfreader-articleCardBig-gradientBottom));"),
          ),
            r(2, (s = i.includes(o.id))));
        }
      }),
      [
        o,
        n,
        s,
        c,
        function () {
          l || (ra(o.id, s), vi(o.id, s));
        },
        function () {
          l || se(Ct, (a = o.id), a);
        },
        l,
        i,
        function (t) {
          qe.call(this, e, t);
        },
      ]
    );
  }
  class pc extends gt {
    constructor(e) {
      (super(), pt(this, e, hc, fc, J, { article: 0, preventClick: 6 }));
    }
  }
  function gc(e) {
    let t, r, i, n;
    const a = e[5].default,
      o = ie(a, e, e[4], null);
    return {
      c() {
        ((t = ye("button")), o && o.c(), this.h());
      },
      l(e) {
        t = Te(e, "BUTTON", { class: !0, "data-testid": !0 });
        var r = Le(t);
        (o && o.l(r), r.forEach(me), this.h());
      },
      h() {
        (Me(t, "class", "or-summarypaginationbutton svelte-11ngu"),
          Me(t, "data-testid", e[2]),
          (t.disabled = e[1]),
          je(t, "or-summarypaginationbutton-transparent", e[0]));
      },
      m(a, l) {
        (_e(a, t, l),
          o && o.m(t, null),
          (r = !0),
          i ||
            ((n = $e(t, "click", function () {
              X(e[3]) && e[3].apply(this, arguments);
            })),
            (i = !0)));
      },
      p(i, [n]) {
        ((e = i),
          o &&
            o.p &&
            (!r || 16 & n) &&
            oe(o, a, e, e[4], r ? ae(a, e[4], n, null) : le(e[4]), null),
          (!r || 4 & n) && Me(t, "data-testid", e[2]),
          (!r || 2 & n) && (t.disabled = e[1]),
          (!r || 1 & n) &&
            je(t, "or-summarypaginationbutton-transparent", e[0]));
      },
      i(e) {
        r || (lt(o, e), (r = !0));
      },
      o(e) {
        (st(o, e), (r = !1));
      },
      d(e) {
        (e && me(t), o && o.d(e), (i = !1), n());
      },
    };
  }
  function _c(e, t, r) {
    let { $$slots: i = {}, $$scope: n } = t,
      { transparent: a = !1 } = t,
      { disabled: o = !1 } = t,
      { testid: l = "" } = t,
      { onClick: s } = t;
    return (
      (e.$$set = (e) => {
        ("transparent" in e && r(0, (a = e.transparent)),
          "disabled" in e && r(1, (o = e.disabled)),
          "testid" in e && r(2, (l = e.testid)),
          "onClick" in e && r(3, (s = e.onClick)),
          "$$scope" in e && r(4, (n = e.$$scope)));
      }),
      [a, o, l, s, n, i]
    );
  }
  class mc extends gt {
    constructor(e) {
      (super(),
        pt(this, e, _c, gc, J, {
          transparent: 0,
          disabled: 1,
          testid: 2,
          onClick: 3,
        }));
    }
  }
  function vc() {
    const e = te(At),
      t = te(Qt),
      r = te(rr),
      i = ui();
    let n = 3;
    r / i < 30 ? (n = 1) : r / i < 40 && (n = 2);
    const a = JSON.parse(JSON.stringify(Object.values(e.articles))).filter(
        (e) =>
          !e.isAdvertisement &&
          (void 0 === t ||
            (t && ((!e.theme && "-" === t) || di(e.theme || "") === t))),
      ),
      o = [];
    for (; a.length > 0;) {
      let e = [],
        t = [];
      if (
        a.slice(0, n + 1).some((e) => e.primeImage && e.primeImage.width > 600)
      ) {
        const r = a.slice(0, n + 1);
        let i = 0;
        (r.forEach((e, t) => {
          e.primeImage &&
            e.primeImage.width >= 600 &&
            (!r[i].primeImage ||
              (r[i].primeImage && r[i].primeImage.width < 600) ||
              (e.wordCount || 0) >= (r[i].wordCount || 0)) &&
            (i = t);
        }),
          (e = a.splice(i, 1)),
          (e[0].bigTile = !0),
          (t = a.splice(0, n)));
      } else ((e = a.splice(0, n)), (t = a.splice(0, n)));
      o.push([e, t]);
    }
    return o;
  }
  function yc() {
    const e = vc();
    return Math.ceil(e.length);
  }
  function Cc(e, t) {
    const r = e.slice(Math.max(e.length - t, 1));
    let i = 0;
    for (let e = 0; e < r.length; e += 1) i += r[e];
    return Math.ceil(i / t);
  }
  function wc(e) {
    const t = yc();
    ((e = Math.min(Math.max(0, e), t - 1)), St.set(e));
  }
  function xc() {
    wc(te(St) + 1);
  }
  function bc() {
    wc(te(St) - 1);
  }
  function $c(e, t, r) {
    return "desktop" !== r || ("desktop" === r && t === e);
  }
  function Ec(e) {
    let t, r;
    return (
      (t = new tn({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function kc(e) {
    let t, r;
    return (
      (t = new an({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Mc(e) {
    let t, r, i, n, a, o, l, s;
    return (
      (r = new mc({
        props: {
          disabled: 0 === e[1],
          testid: "smart-reader-previous-article-button",
          onClick: e[3],
          $$slots: { default: [Ec] },
          $$scope: { ctx: e },
        },
      })),
      (l = new mc({
        props: {
          disabled: e[1] === e[0] - 1,
          testid: "smart-reader-next-article-button",
          onClick: e[2],
          $$slots: { default: [kc] },
          $$scope: { ctx: e },
        },
      })),
      {
        c() {
          ((t = ye("div")),
            ct(r.$$.fragment),
            (i = xe()),
            (n = ye("div")),
            (a = ye("div")),
            (o = xe()),
            ct(l.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var s = Le(t);
          (dt(r.$$.fragment, s),
            (i = Ve(s)),
            (n = Te(s, "DIV", { class: !0 })));
          var c = Le(n);
          ((a = Te(c, "DIV", { class: !0, style: !0 })),
            Le(a).forEach(me),
            c.forEach(me),
            (o = Ve(s)),
            dt(l.$$.fragment, s),
            s.forEach(me),
            this.h());
        },
        h() {
          (Me(a, "class", "or-summarypagination-progressbar-bar svelte-7vxbig"),
            Pe(a, "width", (e[1] / (e[0] - 1)) * 100 + "%"),
            Me(n, "class", "or-summarypagination-progressbar svelte-7vxbig"),
            Me(t, "class", "or-summarypagination svelte-7vxbig"));
        },
        m(e, c) {
          (_e(e, t, c),
            ut(r, t, null),
            ge(t, i),
            ge(t, n),
            ge(n, a),
            ge(t, o),
            ut(l, t, null),
            (s = !0));
        },
        p(e, [t]) {
          const i = {};
          (2 & t && (i.disabled = 0 === e[1]),
            128 & t && (i.$$scope = { dirty: t, ctx: e }),
            r.$set(i),
            (!s || 3 & t) && Pe(a, "width", (e[1] / (e[0] - 1)) * 100 + "%"));
          const n = {};
          (3 & t && (n.disabled = e[1] === e[0] - 1),
            128 & t && (n.$$scope = { dirty: t, ctx: e }),
            l.$set(n));
        },
        i(e) {
          s || (lt(r.$$.fragment, e), lt(l.$$.fragment, e), (s = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), st(l.$$.fragment, e), (s = !1));
        },
        d(e) {
          (e && me(t), ft(r), ft(l));
        },
      }
    );
  }
  function Lc(e, t, r) {
    let i;
    re(e, St, (e) => r(1, (i = e)));
    let n = 0;
    function a() {
      (se(St, (i = 0), i), r(0, (n = yc())));
    }
    const o = Qt.subscribe(a),
      l = rr.subscribe(a);
    return (
      Ze(() => {
        (o(), l());
      }),
      [
        n,
        i,
        function () {
          xc();
        },
        function () {
          bc();
        },
      ]
    );
  }
  class Dc extends gt {
    constructor(e) {
      (super(), pt(this, e, Lc, Mc, J, {}));
    }
  }
  function Sc(e, t, r) {
    const i = e.slice();
    return ((i[26] = t[r]), (i[28] = r), i);
  }
  function Tc(e, t, r) {
    const i = e.slice();
    return ((i[29] = t[r]), i);
  }
  function Ac(e, t, r) {
    const i = e.slice();
    return ((i[32] = t[r]), i);
  }
  function Bc(e) {
    let t, r;
    return (
      (t = new Cl({
        props: {
          article: e[32],
          clamp: !0,
          preventClick: !$c(e[6], e[28], e[7]),
        },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (16 & r[0] && (i.article = e[32]),
            192 & r[0] && (i.preventClick = !$c(e[6], e[28], e[7])),
            t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Vc(e) {
    let t, r;
    return (
      (t = new pc({
        props: { article: e[32], preventClick: !$c(e[6], e[28], e[7]) },
      })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (16 & r[0] && (i.article = e[32]),
            192 & r[0] && (i.preventClick = !$c(e[6], e[28], e[7])),
            t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Ic(e) {
    let t, r, i, n;
    const a = [Vc, Bc],
      o = [];
    function l(e, t) {
      return e[32].bigTile ? 0 : 1;
    }
    return (
      (t = l(e)),
      (r = o[t] = a[t](e)),
      {
        c() {
          (r.c(), (i = be()));
        },
        l(e) {
          (r.l(e), (i = be()));
        },
        m(e, r) {
          (o[t].m(e, r), _e(e, i, r), (n = !0));
        },
        p(e, n) {
          let s = t;
          ((t = l(e)),
            t === s
              ? o[t].p(e, n)
              : (at(),
                st(o[s], 1, 1, () => {
                  o[s] = null;
                }),
                ot(),
                (r = o[t]),
                r ? r.p(e, n) : ((r = o[t] = a[t](e)), r.c()),
                lt(r, 1),
                r.m(i.parentNode, i)));
        },
        i(e) {
          n || (lt(r), (n = !0));
        },
        o(e) {
          (st(r), (n = !1));
        },
        d(e) {
          (o[t].d(e), e && me(i));
        },
      }
    );
  }
  function Pc(e) {
    let t,
      r,
      i = e[29],
      n = [];
    for (let t = 0; t < i.length; t += 1) n[t] = Ic(Ac(e, i, t));
    const a = (e) =>
      st(n[e], 1, 1, () => {
        n[e] = null;
      });
    return {
      c() {
        t = ye("div");
        for (let e = 0; e < n.length; e += 1) n[e].c();
        this.h();
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var r = Le(t);
        for (let e = 0; e < n.length; e += 1) n[e].l(r);
        (r.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "svelte-uwbqna");
      },
      m(e, i) {
        _e(e, t, i);
        for (let e = 0; e < n.length; e += 1) n[e] && n[e].m(t, null);
        r = !0;
      },
      p(e, r) {
        if (208 & r[0]) {
          let o;
          for (i = e[29], o = 0; o < i.length; o += 1) {
            const a = Ac(e, i, o);
            n[o]
              ? (n[o].p(a, r), lt(n[o], 1))
              : ((n[o] = Ic(a)), n[o].c(), lt(n[o], 1), n[o].m(t, null));
          }
          for (at(), o = i.length; o < n.length; o += 1) a(o);
          ot();
        }
      },
      i(e) {
        if (!r) {
          for (let e = 0; e < i.length; e += 1) lt(n[e]);
          r = !0;
        }
      },
      o(e) {
        n = n.filter(Boolean);
        for (let e = 0; e < n.length; e += 1) st(n[e]);
        r = !1;
      },
      d(e) {
        (e && me(t), ve(n, e));
      },
    };
  }
  function Oc(e) {
    let t,
      r,
      i,
      n,
      a,
      o = e[26],
      l = [];
    for (let t = 0; t < o.length; t += 1) l[t] = Pc(Tc(e, o, t));
    const s = (e) =>
      st(l[e], 1, 1, () => {
        l[e] = null;
      });
    function c() {
      return e[14](e[28]);
    }
    return {
      c() {
        t = ye("div");
        for (let e = 0; e < l.length; e += 1) l[e].c();
        ((r = xe()), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Le(t);
        for (let e = 0; e < l.length; e += 1) l[e].l(i);
        ((r = Ve(i)), i.forEach(me), this.h());
      },
      h() {
        (Me(t, "class", "or-summary-page svelte-uwbqna"),
          je(t, "or-summary-page-disabled", !$c(e[6], e[28], e[7])));
      },
      m(e, o) {
        _e(e, t, o);
        for (let e = 0; e < l.length; e += 1) l[e] && l[e].m(t, null);
        (ge(t, r), (i = !0), n || ((a = $e(t, "click", c)), (n = !0)));
      },
      p(n, a) {
        if (((e = n), 208 & a[0])) {
          let i;
          for (o = e[26], i = 0; i < o.length; i += 1) {
            const n = Tc(e, o, i);
            l[i]
              ? (l[i].p(n, a), lt(l[i], 1))
              : ((l[i] = Pc(n)), l[i].c(), lt(l[i], 1), l[i].m(t, r));
          }
          for (at(), i = o.length; i < l.length; i += 1) s(i);
          ot();
        }
        (!i || 192 & a[0]) &&
          je(t, "or-summary-page-disabled", !$c(e[6], e[28], e[7]));
      },
      i(e) {
        if (!i) {
          for (let e = 0; e < o.length; e += 1) lt(l[e]);
          i = !0;
        }
      },
      o(e) {
        l = l.filter(Boolean);
        for (let e = 0; e < l.length; e += 1) st(l[e]);
        i = !1;
      },
      d(e) {
        (e && me(t), ve(l, e), (n = !1), a());
      },
    };
  }
  function Fc(e) {
    let t, r;
    return (
      (t = new Dc({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function jc(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d = e[4],
      u = [];
    for (let t = 0; t < d.length; t += 1) u[t] = Oc(Sc(e, d, t));
    const f = (e) =>
      st(u[e], 1, 1, () => {
        u[e] = null;
      });
    let h = e[5] > 1 && "desktop" === e[7] && Fc();
    return {
      c() {
        ((t = ye("div")), (r = ye("div")), (i = ye("div")));
        for (let e = 0; e < u.length; e += 1) u[e].c();
        ((n = xe()), (a = ye("div")), h && h.c(), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var o = Le(t);
        r = Te(o, "DIV", { class: !0 });
        var l = Le(r);
        i = Te(l, "DIV", { class: !0, style: !0 });
        var s = Le(i);
        for (let e = 0; e < u.length; e += 1) u[e].l(s);
        (s.forEach(me),
          (n = Ve(l)),
          (a = Te(l, "DIV", { class: !0, style: !0 })));
        var c = Le(a);
        (h && h.l(c), c.forEach(me), l.forEach(me), o.forEach(me), this.h());
      },
      h() {
        (Me(i, "class", "or-summary-pages svelte-uwbqna"),
          Me(i, "style", e[1]),
          Me(a, "class", "or-summary-footer svelte-uwbqna"),
          Me(a, "style", e[2]),
          Me(r, "class", "or-summary-container svelte-uwbqna"),
          Me(t, "class", "or-summary svelte-uwbqna"),
          Qe(() => e[16].call(t)),
          je(t, "or-summary-responsive", "desktop" !== e[7]),
          je(t, "or-summary-2-lines", e[8] / e[9] >= 30 && e[8] / e[9] < 40),
          je(t, "or-summary-3-lines", e[8] / e[9] >= 40));
      },
      m(d, f) {
        (_e(d, t, f), ge(t, r), ge(r, i));
        for (let e = 0; e < u.length; e += 1) u[e] && u[e].m(i, null);
        (e[15](i),
          ge(r, n),
          ge(r, a),
          h && h.m(a, null),
          (o = Fe(t, e[16].bind(t))),
          (l = !0),
          s || ((c = $e(t, "wheel", e[11])), (s = !0)));
      },
      p(e, r) {
        if (1232 & r[0]) {
          let t;
          for (d = e[4], t = 0; t < d.length; t += 1) {
            const n = Sc(e, d, t);
            u[t]
              ? (u[t].p(n, r), lt(u[t], 1))
              : ((u[t] = Oc(n)), u[t].c(), lt(u[t], 1), u[t].m(i, null));
          }
          for (at(), t = d.length; t < u.length; t += 1) f(t);
          ot();
        }
        ((!l || 2 & r[0]) && Me(i, "style", e[1]),
          e[5] > 1 && "desktop" === e[7]
            ? h
              ? 160 & r[0] && lt(h, 1)
              : ((h = Fc()), h.c(), lt(h, 1), h.m(a, null))
            : h &&
              (at(),
              st(h, 1, 1, () => {
                h = null;
              }),
              ot()),
          (!l || 4 & r[0]) && Me(a, "style", e[2]),
          (!l || 128 & r[0]) &&
            je(t, "or-summary-responsive", "desktop" !== e[7]),
          (!l || 768 & r[0]) &&
            je(t, "or-summary-2-lines", e[8] / e[9] >= 30 && e[8] / e[9] < 40),
          (!l || 768 & r[0]) && je(t, "or-summary-3-lines", e[8] / e[9] >= 40));
      },
      i(e) {
        if (!l) {
          for (let e = 0; e < d.length; e += 1) lt(u[e]);
          (lt(h), (l = !0));
        }
      },
      o(e) {
        u = u.filter(Boolean);
        for (let e = 0; e < u.length; e += 1) st(u[e]);
        (st(h), (l = !1));
      },
      d(r) {
        (r && me(t), ve(u, r), e[15](null), h && h.d(), o(), (s = !1), c());
      },
    };
  }
  const Hc = 106;
  function zc(e, t, r) {
    let i, n, a, o;
    (re(e, Qt, (e) => r(20, (i = e))),
      re(e, St, (e) => r(6, (n = e))),
      re(e, Xt, (e) => r(7, (a = e))),
      re(e, rr, (e) => r(8, (o = e))));
    const l = ui();
    let s,
      c,
      d,
      u,
      f = 0,
      h = "",
      p = "",
      g = [],
      _ = 0,
      m = !0,
      v = [];
    function y(e) {
      wc(e);
    }
    function C() {
      (r(4, (g = vc())), null == d || d.scrollTo({ top: 0 }), r(5, (_ = yc())));
    }
    function w(e = !1) {
      if (null == d ? void 0 : d.childNodes) {
        const e = (function (e, t) {
            return e > t ? (e - (t - 14)) / 2 : 7;
          })(c, Hc),
          t = xi(d, n).offsetLeft - e * l;
        d.scrollTo({ left: t, behavior: "auto" });
      }
    }
    const x = St.subscribe(() => {
        w(!0);
      }),
      b = Qt.subscribe(C),
      $ = rr.subscribe(C);
    Ze(() => {
      (se(Qt, (i = void 0), i), x(), b(), $());
    });
    return (
      (e.$$.update = () => {
        12289 & e.$$.dirty[0] &&
          (s !== f &&
            (r(12, (c = s / l)),
            c > Hc
              ? (r(1, (h = `padding: 0 ${(c - 92) / 2}rem;`)),
                r(2, (p = `margin-left: ${(c - Hc) / 2}rem;`)))
              : (r(1, (h = "")), r(2, (p = ""))),
            w()),
          r(13, (f = s)));
      }),
      [
        s,
        h,
        p,
        d,
        g,
        _,
        n,
        a,
        o,
        l,
        y,
        function (e) {
          var t = new Date().getTime();
          const r = -e.deltaX || -e.deltaY,
            i = Math.max(-1, Math.min(1, r)),
            n = i < 0 ? "down" : i > 0 ? "up" : "none";
          (v.length > 149 && v.shift(), v.push(Math.abs(r)));
          let a = t - u;
          ((u = t), a > 200 && (v = []));
          var o = Cc(v, 10),
            l = Cc(v, 70);
          m &&
            o >= l &&
            ("up" === n ? bc() : "down" === n && xc(),
            "none" !== n &&
              ((m = !1),
              setTimeout(() => {
                m = !0;
              }, 800)));
        },
        c,
        f,
        (e) => !$c(n, e, a) && y(e),
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((d = e), r(3, d));
          });
        },
        function () {
          ((o = this.clientHeight), rr.set(o), (s = this.clientWidth), r(0, s));
        },
      ]
    );
  }
  class Yc extends gt {
    constructor(e) {
      (super(), pt(this, e, zc, jc, J, {}, null, [-1, -1]));
    }
  }
  function Nc(e) {
    let t, r;
    return {
      c() {
        ((t = ye("div")), (r = ye("div")), this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var i = Le(t);
        ((r = Te(i, "DIV", { class: !0, style: !0, "data-testid": !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "class", "or-progressbar-bar svelte-1iq2hfa"),
          Pe(r, "width", (100 * Math.min(e[0], e[1])) / e[1] + "%"),
          Me(r, "data-testid", "reader-progress-bar"),
          Me(t, "class", "or-progressbar svelte-1iq2hfa"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p(e, [t]) {
        3 & t && Pe(r, "width", (100 * Math.min(e[0], e[1])) / e[1] + "%");
      },
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Zc(e, t, r) {
    let { value: i = 0 } = t,
      { total: n = 100 } = t;
    return (
      (e.$$set = (e) => {
        ("value" in e && r(0, (i = e.value)),
          "total" in e && r(1, (n = e.total)));
      }),
      [i, n]
    );
  }
  class qc extends gt {
    constructor(e) {
      (super(), pt(this, e, Zc, Nc, J, { value: 0, total: 1 }));
    }
  }
  function Uc(e) {
    let t, r;
    return (
      (t = new oa({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Rc(e) {
    let t, r;
    return (
      (t = new Fl({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Gc(e) {
    let t, r;
    return (
      (t = new Yc({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Wc(e) {
    let t, r, i, n, a, o, l, s, c, d, u, f, h, p;
    ((r = new lc({})), (n = new qc({ props: { value: e[3], total: e[8] } })));
    let g = e[4] && Uc(),
      _ = e[6] && Rc(),
      m = e[7] && Gc();
    return (
      (c = new Wo({})),
      (u = new ma({})),
      {
        c() {
          ((t = ye("div")),
            ct(r.$$.fragment),
            (i = xe()),
            ct(n.$$.fragment),
            (a = xe()),
            g && g.c(),
            (o = xe()),
            _ && _.c(),
            (l = xe()),
            m && m.c(),
            (s = xe()),
            ct(c.$$.fragment),
            (d = xe()),
            ct(u.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var f = Le(t);
          (dt(r.$$.fragment, f),
            (i = Ve(f)),
            dt(n.$$.fragment, f),
            (a = Ve(f)),
            g && g.l(f),
            (o = Ve(f)),
            _ && _.l(f),
            (l = Ve(f)),
            m && m.l(f),
            (s = Ve(f)),
            dt(c.$$.fragment, f),
            (d = Ve(f)),
            dt(u.$$.fragment, f),
            f.forEach(me),
            this.h());
        },
        h() {
          (Me(
            t,
            "class",
            (f =
              "or-reader or-reader-" +
              (e[1] ? "double" : "single") +
              "-page or-reader-reading-" +
              e[5].readingDirection +
              " or-reader-scroll-mode-" +
              e[2] +
              " svelte-14evc7t"),
          ),
            Qe(() => e[11].call(t)));
        },
        m(f, v) {
          (_e(f, t, v),
            ut(r, t, null),
            ge(t, i),
            ut(n, t, null),
            ge(t, a),
            g && g.m(t, null),
            ge(t, o),
            _ && _.m(t, null),
            ge(t, l),
            m && m.m(t, null),
            ge(t, s),
            ut(c, t, null),
            ge(t, d),
            ut(u, t, null),
            (h = Fe(t, e[11].bind(t))),
            (p = !0));
        },
        p(e, [r]) {
          const i = {};
          (8 & r && (i.value = e[3]),
            n.$set(i),
            e[4]
              ? g
                ? 16 & r && lt(g, 1)
                : ((g = Uc()), g.c(), lt(g, 1), g.m(t, o))
              : g &&
                (at(),
                st(g, 1, 1, () => {
                  g = null;
                }),
                ot()),
            e[6]
              ? _
                ? 64 & r && lt(_, 1)
                : ((_ = Rc()), _.c(), lt(_, 1), _.m(t, l))
              : _ &&
                (at(),
                st(_, 1, 1, () => {
                  _ = null;
                }),
                ot()),
            e[7]
              ? m
                ? 128 & r && lt(m, 1)
                : ((m = Gc()), m.c(), lt(m, 1), m.m(t, s))
              : m &&
                (at(),
                st(m, 1, 1, () => {
                  m = null;
                }),
                ot()),
            (!p ||
              (38 & r &&
                f !==
                  (f =
                    "or-reader or-reader-" +
                    (e[1] ? "double" : "single") +
                    "-page or-reader-reading-" +
                    e[5].readingDirection +
                    " or-reader-scroll-mode-" +
                    e[2] +
                    " svelte-14evc7t"))) &&
              Me(t, "class", f));
        },
        i(e) {
          p ||
            (lt(r.$$.fragment, e),
            lt(n.$$.fragment, e),
            lt(g),
            lt(_),
            lt(m),
            lt(c.$$.fragment, e),
            lt(u.$$.fragment, e),
            (p = !0));
        },
        o(e) {
          (st(r.$$.fragment, e),
            st(n.$$.fragment, e),
            st(g),
            st(_),
            st(m),
            st(c.$$.fragment, e),
            st(u.$$.fragment, e),
            (p = !1));
        },
        d(e) {
          (e && me(t),
            ft(r),
            ft(n),
            g && g.d(),
            _ && _.d(),
            m && m.d(),
            ft(c),
            ft(u),
            h());
        },
      }
    );
  }
  function Xc(e, t, r) {
    let i, n, a, o, l, s, c;
    (re(e, tr, (e) => r(2, (i = e))),
      re(e, Dt, (e) => r(3, (n = e))),
      re(e, Xt, (e) => r(12, (a = e))),
      re(e, Ct, (e) => r(4, (o = e))),
      re(e, At, (e) => r(5, (l = e))),
      re(e, zt, (e) => r(6, (s = e))),
      re(e, Zt, (e) => r(7, (c = e))));
    const d = Hr();
    let u,
      f,
      h = i,
      p = 0;
    const g = Ct.subscribe(() => {
      o && l.articles[o] && qr(l.articles[o].pages[0] - 1);
    });
    return (
      (() => {
        const e = te(Lt);
        ni = Dt.subscribe((t) => {
          setTimeout(() => {
            Ar(e.cgsInstance).trackEvent("issue_page_displayed", {
              issue_id: e.issueId,
              page_numbers: zr(t),
            });
          }, 1);
        });
      })(),
      (function () {
        const e = te(Lt);
        let t, r;
        (ea.push(
          Dt.subscribe((e) => {
            setTimeout(() => {
              for (const t of zr(e))
                Jn({
                  type: "page.view",
                  page: t,
                  totalPages: Hr() + 1,
                  isDoublePage: mi(),
                });
            }, 1);
          }),
        ),
          ea.push(
            Tt.subscribe((r) => {
              const i = e.zoomMin;
              if (void 0 !== t && t !== r)
                if ((null === t && (t = i), t === i && r > i))
                  for (const e of zr(te(Dt)))
                    Jn({ type: "page.zoom", page: e, isDoublePage: mi() });
                else Jn({ type: "zoom.change", zoom: r });
              t = r;
            }),
          ),
          ea.push(
            Ct.subscribe((e) => {
              if (!e) return void (r = void 0);
              const t = Kn(e);
              t &&
                (void 0 !== r && r != e && ta(r),
                (r = e),
                Jn({ type: "article.view", article: t }));
            }),
          ));
        let i = te(Zt);
        ea.push(
          Zt.subscribe((e) => {
            e !== i &&
              ((i = e), Jn({ type: e ? "summary.open" : "summary.close" }));
          }),
        );
      })(),
      Ze(() => {
        (g(), ni && ni(), ai && ai(), ea.forEach((e) => e()), (ea = []));
      }),
      (e.$$.update = () => {
        1551 & e.$$.dirty &&
          (se(
            Xt,
            (a =
              void 0 === u || u < 768
                ? "mobile"
                : u < 1024
                  ? "tablet"
                  : "desktop"),
            a,
          ),
          (i === h && u === p) ||
            (r(1, (f = mi())),
            !f && n > d
              ? se(Dt, (n -= 1), n)
              : f && n % 2 != 0 && se(Dt, (n += 1), n),
            ti()),
          r(9, (h = i)),
          r(10, (p = u)));
      }),
      [
        u,
        f,
        i,
        n,
        o,
        l,
        s,
        c,
        d,
        h,
        p,
        function () {
          ((u = this.clientWidth), r(0, u));
        },
      ]
    );
  }
  class Jc extends gt {
    constructor(e) {
      (super(), pt(this, e, Xc, Wc, J, {}));
    }
  }
  var Qc = { "text/plain": "Text", "text/html": "Url", default: "Text" };
  var Kc = function (e, t) {
    var r,
      i,
      n,
      a,
      o,
      l,
      s = !1;
    (t || (t = {}), (r = t.debug || !1));
    try {
      if (
        ((n = (function () {
          var e = document.getSelection();
          if (!e.rangeCount) return function () {};
          for (
            var t = document.activeElement, r = [], i = 0;
            i < e.rangeCount;
            i++
          )
            r.push(e.getRangeAt(i));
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
        (o = document.getSelection()),
        ((l = document.createElement("span")).textContent = e),
        (l.ariaHidden = "true"),
        (l.style.all = "unset"),
        (l.style.position = "fixed"),
        (l.style.top = 0),
        (l.style.clip = "rect(0, 0, 0, 0)"),
        (l.style.whiteSpace = "pre"),
        (l.style.webkitUserSelect = "text"),
        (l.style.MozUserSelect = "text"),
        (l.style.msUserSelect = "text"),
        (l.style.userSelect = "text"),
        l.addEventListener("copy", function (i) {
          if ((i.stopPropagation(), t.format))
            if ((i.preventDefault(), void 0 === i.clipboardData)) {
              (r && console.warn("unable to use e.clipboardData"),
                r && console.warn("trying IE specific stuff"),
                window.clipboardData.clearData());
              var n = Qc[t.format] || Qc.default;
              window.clipboardData.setData(n, e);
            } else
              (i.clipboardData.clearData(),
                i.clipboardData.setData(t.format, e));
          t.onCopy && (i.preventDefault(), t.onCopy(i.clipboardData));
        }),
        document.body.appendChild(l),
        a.selectNodeContents(l),
        o.addRange(a),
        !document.execCommand("copy"))
      )
        throw new Error("copy command was unsuccessful");
      s = !0;
    } catch (n) {
      (r && console.error("unable to copy using execCommand: ", n),
        r && console.warn("trying IE specific stuff"));
      try {
        (window.clipboardData.setData(t.format || "text", e),
          t.onCopy && t.onCopy(window.clipboardData),
          (s = !0));
      } catch (n) {
        (r && console.error("unable to copy using clipboardData: ", n),
          r && console.error("falling back to prompt"),
          (i = (function (e) {
            var t =
              (/mac os x/i.test(navigator.userAgent) ? "⌘" : "Ctrl") + "+C";
            return e.replace(/#{\s*key\s*}/g, t);
          })("message" in t ? t.message : "Copy to clipboard: #{key}, Enter")),
          window.prompt(i, e));
      }
    } finally {
      (o &&
        ("function" == typeof o.removeRange
          ? o.removeRange(a)
          : o.removeAllRanges()),
        l && document.body.removeChild(l),
        n());
    }
    return s;
  };
  function ed(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", {
          d: !0,
          stroke: !0,
          "stroke-width": !0,
          "stroke-linecap": !0,
          "stroke-linejoin": !0,
        })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "d", "M1.5 9L7 13.5L14.5 2.5"),
          Me(r, "stroke", "currentColor"),
          Me(r, "stroke-width", "2.33422"),
          Me(r, "stroke-linecap", "round"),
          Me(r, "stroke-linejoin", "round"),
          Me(t, "class", "or-icon-check svelte-1q5dkjq"),
          Me(t, "width", "16"),
          Me(t, "height", "16"),
          Me(t, "viewBox", "0 0 16 16"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function td(e) {
    return [];
  }
  class rd extends gt {
    constructor(e) {
      (super(), pt(this, e, td, ed, J, {}));
    }
  }
  function id(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { "fill-rule": !0, "clip-rule": !0, d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "fill-rule", "evenodd"),
          Me(r, "clip-rule", "evenodd"),
          Me(
            r,
            "d",
            "M3.86108 3.08252C2.19544 3.08252 0.796875 4.33773 0.796875 5.90405V17.1217C0.796875 18.6636 2.19679 19.9175 3.86108 19.9175H21.1672C22.8061 19.9175 24.2033 18.6611 24.2033 17.096V5.90405C24.2033 4.33773 22.8048 3.08252 21.1391 3.08252H3.86108ZM12.4678 11.9184L3.4472 5.89827C3.45098 5.721 3.622 5.54274 3.86099 5.54274H21.1671C21.3381 5.54274 21.466 5.62778 21.5228 5.74097L12.5315 11.9188C12.513 11.9284 12.486 11.9283 12.4678 11.9184ZM14.0736 13.901L21.5529 8.77967V17.1219C21.5529 17.3011 21.3807 17.4834 21.139 17.4834H3.86933C3.61705 17.4609 3.44714 17.2725 3.44714 17.0962V8.92923L10.9002 13.928L10.9052 13.9312C11.3836 14.2322 11.9257 14.3988 12.472 14.3988C13.0457 14.3988 13.5907 14.2324 14.0736 13.901Z",
          ),
          Me(t, "class", "or-icon-envelope svelte-1bcqb3j"),
          Me(t, "width", "25"),
          Me(t, "height", "23"),
          Me(t, "viewBox", "0 0 25 23"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function nd(e) {
    return [];
  }
  class ad extends gt {
    constructor(e) {
      (super(), pt(this, e, nd, id, J, {}));
    }
  }
  function od(e) {
    let t, r, i;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), (i = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var n = Le(t);
        ((r = Ae(n, "path", { d: !0 })),
          Le(r).forEach(me),
          (i = Ae(n, "path", { d: !0, fill: !0 })),
          Le(i).forEach(me),
          n.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "m410.096 200.048c0-71.818-58.23-130.048-130.048-130.048s-130.048 58.23-130.048 130.048c0 64.905 47.55 118.709 109.73 128.476v-90.875h-33.029v-37.601h33.029v-28.658c0-32.59 19.422-50.604 49.122-50.604 14.228 0 29.115 2.542 29.115 2.542v32.005h-16.405c-16.148 0-21.196 10.022-21.196 20.318v24.396h36.064l-5.761 37.601h-30.304v90.875c62.18-9.749 109.73-63.553 109.73-128.476z",
        ),
          Me(
            i,
            "d",
            "m330.67 237.648 5.761-37.601h-36.064v-24.396c0-10.278 5.029-20.318 21.196-20.318h16.405v-32.005s-14.886-2.542-29.115-2.542c-29.7 0-49.122 17.996-49.122 50.604v28.658h-33.029v37.601h33.029v90.875c6.62 1.041 13.405 1.572 20.318 1.572s13.698-.549 20.318-1.572v-90.875h30.304z",
          ),
          Me(i, "fill", "transparent"),
          Me(t, "class", "or-icon-facebook svelte-p1bikj"),
          Me(t, "width", "56"),
          Me(t, "height", "40"),
          Me(t, "viewBox", "0 0 560 400"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, n) {
        (_e(e, t, n), ge(t, r), ge(t, i));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function ld(e) {
    return [];
  }
  class sd extends gt {
    constructor(e) {
      (super(), pt(this, e, ld, od, J, {}));
    }
  }
  function cd(e) {
    let t, r, i, n;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("path")),
          (i = Ce("path")),
          (n = Ce("path")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var a = Le(t);
        ((r = Ae(a, "path", { d: !0 })),
          Le(r).forEach(me),
          (i = Ae(a, "path", { d: !0 })),
          Le(i).forEach(me),
          (n = Ae(a, "path", { d: !0 })),
          Le(n).forEach(me),
          a.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M21.5342 20.4322V20.4313H21.5393V12.6106C21.5393 8.78462 20.7424 5.8374 16.4149 5.8374C14.3345 5.8374 12.9384 7.01736 12.3684 8.136H12.3083V6.19459H8.20508V20.4313H12.4776V13.3818C12.4776 11.5257 12.818 9.73089 15.042 9.73089C17.2333 9.73089 17.2659 11.8491 17.2659 13.5009V20.4322H21.5342Z",
        ),
          Me(i, "d", "M1.02637 6.81104H5.12909V20.4329H1.02637V6.81104Z"),
          Me(
            n,
            "d",
            "M3.07712 0C1.37841 0 0 1.30143 0 2.90528C0 4.50913 1.37841 5.83777 3.07712 5.83777C4.77584 5.83777 6.15424 4.50913 6.15424 2.90528C6.15318 1.30143 4.77477 0 3.07712 0V0Z",
          ),
          Me(t, "class", "or-icon-linkedin svelte-1ij60nt"),
          Me(t, "width", "22"),
          Me(t, "height", "21"),
          Me(t, "viewBox", "0 0 22 21"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, a) {
        (_e(e, t, a), ge(t, r), ge(t, i), ge(t, n));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function dd(e) {
    return [];
  }
  class ud extends gt {
    constructor(e) {
      (super(), pt(this, e, dd, cd, J, {}));
    }
  }
  function fd(e) {
    let t, r;
    return {
      c() {
        ((t = Ce("svg")), (r = Ce("path")), this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var i = Le(t);
        ((r = Ae(i, "path", { d: !0 })),
          Le(r).forEach(me),
          i.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
        ),
          Me(t, "class", "or-icon-x svelte-1lngfn1"),
          Me(t, "width", "24"),
          Me(t, "height", "24"),
          Me(t, "viewBox", "0 0 24 24"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, i) {
        (_e(e, t, i), ge(t, r));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function hd(e) {
    return [];
  }
  class pd extends gt {
    constructor(e) {
      (super(), pt(this, e, hd, fd, J, {}));
    }
  }
  function gd(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c = Mr("cgs_pdf_reader_share_share_edition_via") + "",
      d = e[1].share.platforms.includes("facebook"),
      u =
        e[1].share.platforms.includes("twitter") ||
        e[1].share.platforms.includes("x"),
      f = e[1].share.platforms.includes("linkedin"),
      h = e[1].share.platforms.includes("email"),
      p = d && _d(e),
      g = u && md(e),
      _ = f && vd(e),
      m = h && yd(e);
    return {
      c() {
        ((t = ye("div")),
          (r = we(c)),
          (i = xe()),
          (n = ye("div")),
          p && p.c(),
          (a = xe()),
          g && g.c(),
          (o = xe()),
          _ && _.c(),
          (l = xe()),
          m && m.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var s = Le(t);
        ((r = Be(s, c)),
          s.forEach(me),
          (i = Ve(e)),
          (n = Te(e, "DIV", { class: !0 })));
        var d = Le(n);
        (p && p.l(d),
          (a = Ve(d)),
          g && g.l(d),
          (o = Ve(d)),
          _ && _.l(d),
          (l = Ve(d)),
          m && m.l(d),
          d.forEach(me),
          this.h());
      },
      h() {
        (Me(t, "class", "or-share-text svelte-zckdxd"),
          Me(n, "class", "or-share-socials svelte-zckdxd"));
      },
      m(e, c) {
        (_e(e, t, c),
          ge(t, r),
          _e(e, i, c),
          _e(e, n, c),
          p && p.m(n, null),
          ge(n, a),
          g && g.m(n, null),
          ge(n, o),
          _ && _.m(n, null),
          ge(n, l),
          m && m.m(n, null),
          (s = !0));
      },
      p(e, t) {
        (2 & t && (d = e[1].share.platforms.includes("facebook")),
          d
            ? p
              ? (p.p(e, t), 2 & t && lt(p, 1))
              : ((p = _d(e)), p.c(), lt(p, 1), p.m(n, a))
            : p &&
              (at(),
              st(p, 1, 1, () => {
                p = null;
              }),
              ot()),
          2 & t &&
            (u =
              e[1].share.platforms.includes("twitter") ||
              e[1].share.platforms.includes("x")),
          u
            ? g
              ? (g.p(e, t), 2 & t && lt(g, 1))
              : ((g = md(e)), g.c(), lt(g, 1), g.m(n, o))
            : g &&
              (at(),
              st(g, 1, 1, () => {
                g = null;
              }),
              ot()),
          2 & t && (f = e[1].share.platforms.includes("linkedin")),
          f
            ? _
              ? (_.p(e, t), 2 & t && lt(_, 1))
              : ((_ = vd(e)), _.c(), lt(_, 1), _.m(n, l))
            : _ &&
              (at(),
              st(_, 1, 1, () => {
                _ = null;
              }),
              ot()),
          2 & t && (h = e[1].share.platforms.includes("email")),
          h
            ? m
              ? (m.p(e, t), 2 & t && lt(m, 1))
              : ((m = yd(e)), m.c(), lt(m, 1), m.m(n, null))
            : m &&
              (at(),
              st(m, 1, 1, () => {
                m = null;
              }),
              ot()));
      },
      i(e) {
        s || (lt(p), lt(g), lt(_), lt(m), (s = !0));
      },
      o(e) {
        (st(p), st(g), st(_), st(m), (s = !1));
      },
      d(e) {
        (e && me(t),
          e && me(i),
          e && me(n),
          p && p.d(),
          g && g.d(),
          _ && _.d(),
          m && m.d());
      },
    };
  }
  function _d(e) {
    let t, r, i, n, a;
    return (
      (r = new sd({})),
      {
        c() {
          ((t = ye("a")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "A", { href: !0, target: !0, class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          (Me(t, "href", e[4]),
            Me(t, "target", "_blank"),
            Me(t, "class", "svelte-zckdxd"));
        },
        m(o, l) {
          (_e(o, t, l),
            ut(r, t, null),
            (i = !0),
            n || ((a = $e(t, "click", e[12])), (n = !0)));
        },
        p: U,
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r), (n = !1), a());
        },
      }
    );
  }
  function md(e) {
    let t, r, i, n, a;
    return (
      (r = new pd({})),
      {
        c() {
          ((t = ye("a")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "A", { href: !0, target: !0, class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          (Me(t, "href", e[6]),
            Me(t, "target", "_blank"),
            Me(t, "class", "svelte-zckdxd"));
        },
        m(o, l) {
          (_e(o, t, l),
            ut(r, t, null),
            (i = !0),
            n || ((a = $e(t, "click", e[13])), (n = !0)));
        },
        p: U,
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r), (n = !1), a());
        },
      }
    );
  }
  function vd(e) {
    let t, r, i, n, a;
    return (
      (r = new ud({})),
      {
        c() {
          ((t = ye("a")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "A", { href: !0, target: !0, class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          (Me(t, "href", e[5]),
            Me(t, "target", "_blank"),
            Me(t, "class", "svelte-zckdxd"));
        },
        m(o, l) {
          (_e(o, t, l),
            ut(r, t, null),
            (i = !0),
            n || ((a = $e(t, "click", e[14])), (n = !0)));
        },
        p: U,
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r), (n = !1), a());
        },
      }
    );
  }
  function yd(e) {
    let t, r, i, n, a;
    return (
      (r = new ad({})),
      {
        c() {
          ((t = ye("a")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "A", { href: !0, class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          (Me(t, "href", e[7]), Me(t, "class", "svelte-zckdxd"));
        },
        m(o, l) {
          (_e(o, t, l),
            ut(r, t, null),
            (i = !0),
            n || ((a = $e(t, "click", e[15])), (n = !0)));
        },
        p: U,
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r), (n = !1), a());
        },
      }
    );
  }
  function Cd(e) {
    let t,
      r,
      i,
      n,
      a = Mr("cgs_pdf_reader_share_copy") + "";
    return {
      c() {
        ((t = ye("button")), (r = we(a)), this.h());
      },
      l(e) {
        t = Te(e, "BUTTON", { class: !0 });
        var i = Le(t);
        ((r = Be(i, a)), i.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "svelte-zckdxd");
      },
      m(a, o) {
        (_e(a, t, o), ge(t, r), i || ((n = $e(t, "click", e[9])), (i = !0)));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        (e && me(t), (i = !1), n());
      },
    };
  }
  function wd(e) {
    let t, r, i;
    return (
      (r = new rd({})),
      {
        c() {
          ((t = ye("div")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          Me(t, "class", "svelte-zckdxd");
        },
        m(e, n) {
          (_e(e, t, n), ut(r, t, null), (i = !0));
        },
        p: U,
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r));
        },
      }
    );
  }
  function xd(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w,
      x,
      b,
      $,
      E,
      k,
      M,
      L = Mr("cgs_pdf_reader_share_share_edition") + "",
      D = Mr("cgs_pdf_reader_share_copy_link") + "",
      S =
        e[1].share.link.replace(/^https:\/\//g, "").replace(/^www./g, "") + "";
    c = new vr({});
    let T = e[1].share.platforms.length > 0 && gd(e);
    const A = [wd, Cd],
      B = [];
    function V(e, t) {
      return e[0] ? 0 : 1;
    }
    return (
      (y = V(e)),
      (C = B[y] = A[y](e)),
      ($ = new vr({})),
      {
        c() {
          ((t = ye("div")),
            (r = ye("div")),
            (i = ye("div")),
            (n = ye("div")),
            (a = ye("p")),
            (o = we(L)),
            (l = xe()),
            (s = ye("button")),
            ct(c.$$.fragment),
            (d = xe()),
            T && T.c(),
            (u = xe()),
            (f = ye("div")),
            (h = we(D)),
            (p = xe()),
            (g = ye("div")),
            (_ = ye("p")),
            (m = we(S)),
            (v = xe()),
            C.c(),
            (w = xe()),
            (x = ye("div")),
            (b = ye("button")),
            ct($.$$.fragment),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var y = Le(t);
          r = Te(y, "DIV", { class: !0 });
          var E = Le(r);
          i = Te(E, "DIV", { class: !0 });
          var k = Le(i);
          n = Te(k, "DIV", { class: !0 });
          var M = Le(n);
          a = Te(M, "P", { class: !0 });
          var A = Le(a);
          ((o = Be(A, L)),
            A.forEach(me),
            (l = Ve(M)),
            (s = Te(M, "BUTTON", { class: !0 })));
          var B = Le(s);
          (dt(c.$$.fragment, B),
            B.forEach(me),
            M.forEach(me),
            (d = Ve(k)),
            T && T.l(k),
            (u = Ve(k)),
            (f = Te(k, "DIV", { class: !0 })));
          var V = Le(f);
          ((h = Be(V, D)),
            V.forEach(me),
            (p = Ve(k)),
            (g = Te(k, "DIV", { class: !0 })));
          var I = Le(g);
          _ = Te(I, "P", { class: !0 });
          var P = Le(_);
          ((m = Be(P, S)),
            P.forEach(me),
            (v = Ve(I)),
            C.l(I),
            I.forEach(me),
            k.forEach(me),
            (w = Ve(E)),
            (x = Te(E, "DIV", { class: !0, style: !0 })));
          var O = Le(x);
          b = Te(O, "BUTTON", { class: !0 });
          var F = Le(b);
          (dt($.$$.fragment, F),
            F.forEach(me),
            O.forEach(me),
            E.forEach(me),
            y.forEach(me),
            this.h());
        },
        h() {
          (Me(a, "class", "svelte-zckdxd"),
            Me(s, "class", "or-share-close svelte-zckdxd"),
            Me(n, "class", "or-share-title svelte-zckdxd"),
            Me(f, "class", "or-share-text svelte-zckdxd"),
            Me(_, "class", "svelte-zckdxd"),
            Me(g, "class", "or-share-link svelte-zckdxd"),
            Me(i, "class", "or-share-left svelte-zckdxd"),
            Me(b, "class", "or-share-close svelte-zckdxd"),
            Me(x, "class", "or-share-right svelte-zckdxd"),
            Pe(x, "width", e[3] + "rem"),
            Pe(x, "background-image", "url(" + e[2].img + ")"),
            Me(r, "class", "or-share svelte-zckdxd"),
            Me(t, "class", "or-share-backdrop svelte-zckdxd"));
        },
        m(C, L) {
          (_e(C, t, L),
            ge(t, r),
            ge(r, i),
            ge(i, n),
            ge(n, a),
            ge(a, o),
            ge(n, l),
            ge(n, s),
            ut(c, s, null),
            ge(i, d),
            T && T.m(i, null),
            ge(i, u),
            ge(i, f),
            ge(f, h),
            ge(i, p),
            ge(i, g),
            ge(g, _),
            ge(_, m),
            ge(g, v),
            B[y].m(g, null),
            ge(r, w),
            ge(r, x),
            ge(x, b),
            ut($, b, null),
            (E = !0),
            k ||
              ((M = [
                $e(s, "click", e[8]),
                $e(b, "click", e[8]),
                $e(r, "click", ke(e[11])),
                $e(t, "click", e[8]),
              ]),
              (k = !0)));
        },
        p(e, [t]) {
          (e[1].share.platforms.length > 0
            ? T
              ? (T.p(e, t), 2 & t && lt(T, 1))
              : ((T = gd(e)), T.c(), lt(T, 1), T.m(i, u))
            : T &&
              (at(),
              st(T, 1, 1, () => {
                T = null;
              }),
              ot()),
            (!E || 2 & t) &&
              S !==
                (S =
                  e[1].share.link
                    .replace(/^https:\/\//g, "")
                    .replace(/^www./g, "") + "") &&
              Ie(m, S));
          let r = y;
          ((y = V(e)),
            y === r
              ? B[y].p(e, t)
              : (at(),
                st(B[r], 1, 1, () => {
                  B[r] = null;
                }),
                ot(),
                (C = B[y]),
                C ? C.p(e, t) : ((C = B[y] = A[y](e)), C.c()),
                lt(C, 1),
                C.m(g, null)));
        },
        i(e) {
          E ||
            (lt(c.$$.fragment, e),
            lt(T),
            lt(C),
            lt($.$$.fragment, e),
            (E = !0));
        },
        o(e) {
          (st(c.$$.fragment, e), st(T), st(C), st($.$$.fragment, e), (E = !1));
        },
        d(e) {
          (e && me(t), ft(c), T && T.d(), B[y].d(), ft($), (k = !1), W(M));
        },
      }
    );
  }
  function bd(e, t, r) {
    let i, n, a;
    (re(e, Lt, (e) => r(1, (i = e))),
      re(e, Yt, (e) => r(16, (n = e))),
      re(e, At, (e) => r(17, (a = e))));
    const o = a.pages[0].ld,
      l = ((o.width / o.height) * 384) / 16,
      s = `http://www.facebook.com/sharer.php?u=${i.share.link}`,
      c = `https://www.linkedin.com/sharing/share-offsite/?url=${i.share.link}`,
      d = `https://twitter.com/intent/tweet?url=${i.share.link}`,
      u = `mailto:?subject=${a.title}&body=${Mr("cgs_pdf_reader_share_email_body", { editionTitle: a.title, editionLink: i.share.link })}`;
    let f = !1;
    function h(e) {
      ((() => {
        const e = te(Lt);
        Ar(e.cgsInstance).trackEvent("issue_shared", { issue_id: e.issueId });
      })(),
        ia(e));
    }
    return [
      f,
      i,
      o,
      l,
      s,
      c,
      d,
      u,
      function () {
        se(Yt, (n = !1), n);
      },
      function () {
        (Kc(i.share.link),
          ia("linkCopied"),
          r(0, (f = !0)),
          setTimeout(() => {
            r(0, (f = !1));
          }, 3e3));
      },
      h,
      function (t) {
        qe.call(this, e, t);
      },
      () => h("facebook"),
      () => h("x"),
      () => h("linkedin"),
      () => h("email"),
    ];
  }
  class $d extends gt {
    constructor(e) {
      (super(), pt(this, e, bd, xd, J, {}));
    }
  }
  function Ed(e) {
    let t, r, i, n, a, o, l, s, c;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("path")),
          (i = Ce("path")),
          (n = Ce("path")),
          (a = Ce("path")),
          (o = Ce("path")),
          (l = Ce("path")),
          (s = Ce("path")),
          (c = Ce("path")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var d = Le(t);
        ((r = Ae(d, "path", { d: !0, fill: !0 })),
          Le(r).forEach(me),
          (i = Ae(d, "path", { d: !0, fill: !0 })),
          Le(i).forEach(me),
          (n = Ae(d, "path", { d: !0, fill: !0 })),
          Le(n).forEach(me),
          (a = Ae(d, "path", { d: !0, fill: !0 })),
          Le(a).forEach(me),
          (o = Ae(d, "path", { d: !0, fill: !0 })),
          Le(o).forEach(me),
          (l = Ae(d, "path", { d: !0, fill: !0 })),
          Le(l).forEach(me),
          (s = Ae(d, "path", { d: !0, fill: !0 })),
          Le(s).forEach(me),
          (c = Ae(d, "path", { d: !0, fill: !0 })),
          Le(c).forEach(me),
          d.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M72.4194 0H7.58057C3.39394 0 0 3.39394 0 7.58057V72.4194C0 76.6061 3.39394 80 7.58057 80H72.4194C76.6061 80 80 76.6061 80 72.4194V7.58057C80 3.39394 76.6061 0 72.4194 0Z",
        ),
          Me(r, "fill", "#DED0B9"),
          Me(
            i,
            "d",
            "M37.8752 19.4685C40.1536 17.7141 42.7389 16.8346 45.6359 16.8346C46.8939 16.8346 48.1312 16.9824 49.3523 17.2686L50.7165 24.3183C50.8389 27.0883 51.5175 29.0296 52.7478 30.1376C53.9782 31.2456 55.4278 31.7996 57.0898 31.7996C59.8598 31.7996 61.6765 30.3846 62.5398 27.5499C62.0458 24.84 60.954 22.4554 59.2597 20.3918C57.5653 18.3304 55.4094 16.6961 52.794 15.4958C50.1764 14.2955 47.2979 13.6953 44.1562 13.6953C39.3526 13.6953 34.9183 14.7271 30.8533 16.7908C26.7883 18.8544 23.5405 21.8876 21.1075 25.8903C18.6745 29.8952 17.458 34.8212 17.458 40.6705C17.458 46.1528 18.5499 50.7857 20.7382 54.5736C22.9241 58.3616 25.895 61.2401 29.6529 63.2114C33.4086 65.1804 37.5982 66.1684 42.2172 66.1684C47.1432 66.1684 51.2082 65.2289 54.4099 63.3499C57.6115 61.4709 60.3215 58.5924 62.5398 54.7121L60.8778 53.5118C59.1535 55.6678 57.166 57.3321 54.92 58.5001C52.6717 59.6704 50.1925 60.2544 47.4848 60.2544C42.3719 60.2544 38.2769 58.4078 35.1999 54.7121C32.1206 51.0165 30.5809 45.7835 30.5809 39.0085C30.5809 34.3295 31.2272 30.3407 32.5199 27.0467C33.8126 23.7527 35.5992 21.2274 37.8775 19.4731L37.8752 19.4685Z",
          ),
          Me(i, "fill", "#30211A"),
          Me(
            n,
            "d",
            "M5.81222 95.7948C6.3639 95.347 6.98482 95.1208 7.67961 95.1208C7.89659 95.1208 8.10664 95.137 8.31208 95.1693L8.57753 96.9882C8.60984 97.8538 8.81066 98.4562 9.17999 98.7956C9.54931 99.1349 9.97865 99.3034 10.468 99.3034C11.2713 99.3034 11.7999 98.8856 12.0515 98.05C11.9568 97.3414 11.6891 96.7043 11.2482 96.1364C10.8073 95.5686 10.2349 95.1208 9.53546 94.7907C8.83375 94.4606 8.05124 94.2944 7.18564 94.2944C5.87916 94.2944 4.68117 94.5622 3.59398 95.0977C2.50678 95.6332 1.63656 96.425 0.983323 97.4729C0.325466 98.5209 0 99.8158 0 101.36C0 102.793 0.297767 104.003 0.897917 104.986C1.49576 105.972 2.29673 106.72 3.29621 107.23C4.29569 107.742 5.39443 107.999 6.59242 107.999C7.93121 107.999 9.02533 107.747 9.87709 107.242C10.7265 106.738 11.4444 105.942 12.0261 104.855L11.5783 104.548C11.1836 105.099 10.7127 105.533 10.161 105.847C9.60933 106.164 8.9884 106.321 8.29361 106.321C7.00098 106.321 5.96918 105.84 5.19822 104.88C4.42726 103.92 4.03947 102.572 4.03947 100.841C4.03947 99.6288 4.19643 98.5971 4.51267 97.7453C4.82659 96.8935 5.26055 96.2449 5.81222 95.7971V95.7948Z",
          ),
          Me(n, "fill", "#FFFDF9"),
          Me(
            a,
            "d",
            "M25.8706 106.533C25.7137 106.66 25.5475 106.722 25.3744 106.722C25.1528 106.722 24.9843 106.632 24.8665 106.45C24.7488 106.27 24.6888 105.958 24.6888 105.517V99.1627C24.6888 97.4454 24.3195 96.2058 23.5785 95.4418C22.8376 94.6777 21.6257 94.2969 19.9407 94.2969C18.1125 94.2969 16.6953 94.6246 15.6889 95.2779C14.6801 95.9311 14.1215 96.8106 14.0107 97.9116C14.2323 98.7311 14.7817 99.1396 15.6635 99.1396C16.1205 99.1396 16.5221 98.9711 16.8684 98.6318C17.2146 98.2925 17.4039 97.7154 17.4362 96.896L17.5909 95.2109C17.9371 95.1532 18.2718 95.1232 18.5927 95.1232C19.1905 95.1232 19.6637 95.2179 20.0099 95.4072C20.3562 95.5964 20.6009 95.9242 20.7417 96.3882C20.8825 96.8521 20.954 97.4938 20.954 98.3133V99.7559C20.894 99.7721 20.8386 99.7859 20.7763 99.7998C19.9638 100.005 19.2598 100.195 18.6619 100.368C17.3854 100.714 16.379 101.092 15.6381 101.501C14.8971 101.912 14.3731 102.378 14.0661 102.907C13.7591 103.435 13.6045 104.061 13.6045 104.786C13.6045 105.778 13.9277 106.561 14.574 107.135C15.2203 107.71 16.0466 107.999 17.0554 107.999C17.7178 107.999 18.2787 107.909 18.745 107.726C19.209 107.546 19.6337 107.286 20.0215 106.946C20.3469 106.66 20.6955 106.316 21.0602 105.924C21.2149 106.475 21.4688 106.932 21.8289 107.29C22.2859 107.747 22.9461 107.976 23.814 107.976C24.5849 107.976 25.2128 107.83 25.6929 107.539C26.173 107.249 26.5631 106.78 26.8632 106.134L26.4385 105.827C26.2169 106.173 26.0299 106.411 25.8706 106.535V106.533ZM20.5201 105.647C20.1669 105.937 19.8576 106.136 19.5991 106.238C19.3382 106.339 19.1074 106.392 18.902 106.392C18.3665 106.392 17.9371 106.219 17.614 105.873C17.2908 105.527 17.1292 104.998 17.1292 104.289C17.1292 103.424 17.3462 102.711 17.7778 102.152C18.2118 101.593 18.8143 101.148 19.5852 100.818C19.9245 100.7 20.3862 100.559 20.9563 100.4V105.254C20.8017 105.402 20.6539 105.538 20.5201 105.649V105.647Z",
          ),
          Me(a, "fill", "#FFFDF9"),
          Me(
            o,
            "d",
            "M33.078 92.7825C33.0942 92.0415 33.168 91.386 33.3019 90.8089C33.4358 90.2342 33.6366 89.7263 33.9044 89.2855C34.0567 89.0708 34.2714 88.8746 34.5438 88.6992L34.92 89.4055C35.2339 90.068 35.5733 90.5273 35.9357 90.7881C36.2981 91.049 36.7066 91.1782 37.1637 91.1782C37.7153 91.1782 38.1354 91.0282 38.4286 90.7304C38.7194 90.4304 38.8741 90.0449 38.8902 89.5717C38.7333 88.9254 38.3617 88.473 37.78 88.2121C37.196 87.9513 36.552 87.822 35.8433 87.822C35.1347 87.822 34.3776 87.9444 33.6689 88.189C32.9603 88.4337 32.2817 88.8538 31.6377 89.454C31.0698 89.9433 30.5782 90.6081 30.1604 91.4506C29.768 92.2424 29.4979 93.3295 29.3502 94.7007L27.4551 94.913V95.6701H29.2971V101.979C29.2971 102.909 29.2925 103.846 29.2855 104.79C29.2809 105.439 29.2671 106.083 29.2509 106.724L27.6213 106.87V107.602H35.3471V106.87L33.1981 106.671C33.1796 106.046 33.1611 105.423 33.1519 104.792C33.1357 103.848 33.1288 102.911 33.1288 101.981V95.6724H36.1526V94.703H33.1034C33.078 94.0082 33.0688 93.3688 33.0826 92.7894L33.078 92.7825Z",
          ),
          Me(o, "fill", "#FFFDF9"),
          Me(
            l,
            "d",
            "M49.2375 99.6821C49.2375 98.6734 49.0274 97.7639 48.6119 96.9537C48.1941 96.1435 47.5732 95.4972 46.7445 95.0171C45.9182 94.5369 44.8887 94.2969 43.6607 94.2969C42.5112 94.2969 41.4286 94.5577 40.413 95.0771C39.3973 95.5964 38.5733 96.3651 37.9431 97.3807C37.313 98.3964 36.999 99.6359 36.999 101.102C36.999 102.567 37.2899 103.814 37.8739 104.846C38.4555 105.877 39.2588 106.662 40.2837 107.195C41.3063 107.731 42.4812 107.999 43.8038 107.999C45.0318 107.999 46.0982 107.724 47.0054 107.172C47.9102 106.621 48.6073 105.834 49.0967 104.809L48.6466 104.502C48.2518 105.053 47.781 105.494 47.2293 105.824C46.6776 106.154 45.9851 106.321 45.1495 106.321C44.3624 106.321 43.6561 106.131 43.0352 105.753C42.4119 105.374 41.9249 104.772 41.5717 103.945C41.2532 103.2 41.0777 102.258 41.0454 101.122H49.0713C49.1821 100.698 49.2375 100.218 49.2375 99.6821ZM45.3503 99.8113C45.1541 100.118 44.7802 100.273 44.2285 100.273H41.0431C41.0662 99.1373 41.1747 98.2071 41.3686 97.4846C41.5902 96.6652 41.8879 96.0673 42.2665 95.6888C42.6451 95.3102 43.0536 95.1209 43.4945 95.1209C44.1408 95.1209 44.6602 95.3818 45.0526 95.9011C45.445 96.4205 45.6435 97.2076 45.6435 98.2648C45.6435 98.9896 45.5442 99.5043 45.348 99.8113H45.3503Z",
          ),
          Me(l, "fill", "#FFFDF9"),
          Me(
            s,
            "d",
            "M61.8552 94.696H59.2099V95.4047L61.5482 95.6494L59.9647 100.554L58.4574 104.712L55.1751 95.6263L57.0609 95.4047V94.696H49.8545V95.4047L51.0571 95.5339L56.7331 109.058C56.3015 110.055 55.8745 110.859 55.4544 111.47C55.2004 111.84 54.9119 112.163 54.5888 112.442L54.2033 111.943C53.9032 111.565 53.5777 111.251 53.2223 110.999C52.8668 110.748 52.4536 110.621 51.9827 110.621C51.5118 110.621 51.0963 110.743 50.6947 110.988C50.2931 111.232 50.0438 111.623 49.9514 112.158C49.9838 112.726 50.2631 113.174 50.7893 113.504C51.3179 113.834 51.9112 114 52.5736 114C53.2361 114 53.8778 113.834 54.4526 113.504C55.0273 113.174 55.5836 112.611 56.1191 111.814C56.6547 111.018 57.1832 109.935 57.7026 108.566L62.5107 95.617L64.0804 95.407V94.6983H61.8598L61.8552 94.696Z",
          ),
          Me(s, "fill", "#FFFDF9"),
          Me(
            c,
            "d",
            "M78.576 106.736C78.5691 106.508 78.5622 106.263 78.5575 105.991C78.5414 105.328 78.5298 104.636 78.5229 103.911C78.516 103.186 78.5114 102.54 78.5114 101.974V98.8557C78.5114 97.3115 78.1605 96.1666 77.4611 95.4187C76.7594 94.6708 75.8499 94.2969 74.7327 94.2969C73.8671 94.2969 73.0477 94.5069 72.2744 94.9224C71.6627 95.2525 71.0118 95.8226 70.3216 96.6236L70.1716 94.5346L69.8646 94.3223L64.7148 95.8111V96.3789L66.4391 96.5682C66.4714 97.136 66.4945 97.66 66.5107 98.1401C66.5268 98.6203 66.5338 99.2458 66.5338 100.019V101.981C66.5338 102.533 66.5291 103.17 66.5222 103.895C66.513 104.619 66.5061 105.317 66.4991 105.986C66.4968 106.254 66.4899 106.496 66.483 106.722L64.9272 106.872V107.604H71.7781V106.872L70.407 106.743C70.4024 106.51 70.3978 106.263 70.3955 105.986C70.3886 105.317 70.3793 104.619 70.3724 103.895C70.3632 103.17 70.3609 102.533 70.3609 101.981V97.4107C70.6979 97.106 71.0372 96.8521 71.3765 96.6536C72.039 96.2681 72.5976 96.0742 73.0546 96.0742C73.6063 96.0742 74.0149 96.2589 74.2826 96.6282C74.5504 96.9976 74.6843 97.6416 74.6843 98.5533V101.979C74.6843 102.547 74.6796 103.193 74.6727 103.915C74.6658 104.64 74.6566 105.333 74.6496 105.995C74.6473 106.261 74.6427 106.498 74.6381 106.722L73.1493 106.868V107.599H80.0002V106.868L78.5783 106.738L78.576 106.736Z",
          ),
          Me(c, "fill", "#FFFDF9"),
          Me(t, "class", "or-logo-cafeyn svelte-nuc2yp"),
          Me(t, "width", "80"),
          Me(t, "height", "114"),
          Me(t, "viewBox", "0 0 80 114"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, d) {
        (_e(e, t, d),
          ge(t, r),
          ge(t, i),
          ge(t, n),
          ge(t, a),
          ge(t, o),
          ge(t, l),
          ge(t, s),
          ge(t, c));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function kd(e) {
    return [];
  }
  class Md extends gt {
    constructor(e) {
      (super(), pt(this, e, kd, Ed, J, {}));
    }
  }
  function Ld(e) {
    let t, r, i, n, a, o, l, s, c, d, u, f, h, p, g, _;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("path")),
          (i = Ce("path")),
          (n = Ce("path")),
          (a = Ce("path")),
          (o = Ce("path")),
          (l = Ce("path")),
          (s = Ce("path")),
          (c = Ce("path")),
          (d = Ce("mask")),
          (u = Ce("path")),
          (f = Ce("g")),
          (h = Ce("path")),
          (p = Ce("path")),
          (g = Ce("path")),
          (_ = Ce("ellipse")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var m = Le(t);
        ((r = Ae(m, "path", { d: !0, fill: !0 })),
          Le(r).forEach(me),
          (i = Ae(m, "path", { d: !0, fill: !0 })),
          Le(i).forEach(me),
          (n = Ae(m, "path", { d: !0, fill: !0 })),
          Le(n).forEach(me),
          (a = Ae(m, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
            "stroke-linecap": !0,
          })),
          Le(a).forEach(me),
          (o = Ae(m, "path", { d: !0, fill: !0 })),
          Le(o).forEach(me),
          (l = Ae(m, "path", { d: !0, fill: !0 })),
          Le(l).forEach(me),
          (s = Ae(m, "path", { d: !0, fill: !0 })),
          Le(s).forEach(me),
          (c = Ae(m, "path", { d: !0, fill: !0 })),
          Le(c).forEach(me),
          (d = Ae(m, "mask", {
            id: !0,
            style: !0,
            maskUnits: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
          })));
        var v = Le(d);
        ((u = Ae(v, "path", { d: !0, fill: !0 })),
          Le(u).forEach(me),
          v.forEach(me),
          (f = Ae(m, "g", { mask: !0 })));
        var y = Le(f);
        ((h = Ae(y, "path", { d: !0, fill: !0 })),
          Le(h).forEach(me),
          y.forEach(me),
          (p = Ae(m, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
          })),
          Le(p).forEach(me),
          (g = Ae(m, "path", {
            d: !0,
            stroke: !0,
            "stroke-width": !0,
            "stroke-miterlimit": !0,
          })),
          Le(g).forEach(me),
          (_ = Ae(m, "ellipse", {
            cx: !0,
            cy: !0,
            rx: !0,
            ry: !0,
            stroke: !0,
            "stroke-width": !0,
          })),
          Le(_).forEach(me),
          m.forEach(me),
          this.h());
      },
      h() {
        (Me(
          r,
          "d",
          "M38.7306 115.284C20.5516 110.688 -6.00378 79.9777 2.59073 63.7672C11.1852 47.5568 62.745 38.3816 81.0597 41.8097C99.3744 45.2378 146.523 70.9231 138.072 95.0059C129.62 119.089 66.0285 122.186 38.7306 115.284Z",
        ),
          Me(r, "fill", "#DED0B9"),
          Me(
            i,
            "d",
            "M81.5479 69.8473C81.5479 69.8473 105.212 70.2262 111.186 72.6742C116.373 74.8016 112.439 77.2204 109.146 78.7359C105.882 80.2513 108.272 80.9216 116.548 83.9816C124.825 87.0707 125.174 95.8426 106.844 100.593C95.0701 103.624 73.1839 104.352 63.7126 100.797C55.1738 97.6203 60.5943 94.9683 63.0714 93.4529C65.1406 92.1706 63.9457 90.3638 60.128 88.4695C56.9806 86.8958 55.1446 84.6227 59.3995 82.6118C63.6543 80.6301 71.9017 81.2421 69.308 78.5902C66.7143 75.9382 59.3995 73.3445 59.3995 73.3445L59.72 69.2354L81.5479 69.8473Z",
          ),
          Me(i, "fill", "#746A60"),
          Me(
            n,
            "d",
            "M50.3368 70.2552C49.6373 73.2569 47.9762 78.9106 45.1785 79.0855C41.3899 79.2894 32.2683 70.0804 31.8311 68.6815C31.5689 67.8364 32.414 66.1461 33.1134 64.9512L28.6837 63.5815C28.6837 63.5815 25.9735 67.1661 26.1775 69.5558C26.3815 71.9455 40.9237 86.4585 46.5773 86.2545C52.2019 86.0505 57.0979 72.3826 57.0979 72.3826L50.3368 70.2552Z",
          ),
          Me(n, "fill", "#FFFDF9"),
          Me(
            a,
            "d",
            "M33.1439 64.9512L28.7143 63.5815C28.7143 63.5815 26.004 67.1661 26.208 69.5558C26.412 71.9455 40.9542 86.4585 46.6079 86.2545C52.2324 86.0505 57.1284 72.3826 57.1284 72.3826L50.3673 70.2844C49.6678 73.2861 48.0067 78.9397 45.209 79.1146C43.4313 79.2312 36.1114 73.3518 32.5354 68.8818",
          ),
          Me(a, "stroke", "#211712"),
          Me(a, "stroke-width", "2.5"),
          Me(a, "stroke-miterlimit", "10"),
          Me(a, "stroke-linecap", "round"),
          Me(
            o,
            "d",
            "M70.5049 21.5C69.8347 21.5 69.1935 21.5583 68.5232 21.6457C51.2416 23.132 42.8194 27.6782 34.164 29.1645C26.7326 30.4468 20.4961 38.053 20.4961 49.0107C20.4961 59.1815 25.7709 67.5746 32.5612 68.7111C42.4988 71.6254 58.5564 74.4814 66.1918 75.7928C67.5615 76.2591 69.0187 76.4922 70.4758 76.4922C80.938 76.4922 89.4185 64.194 89.4185 49.0107C89.4185 33.8274 80.9672 21.5 70.5049 21.5Z",
          ),
          Me(o, "fill", "#FFFDF9"),
          Me(
            l,
            "d",
            "M89.4477 49.0104C89.4477 64.1938 80.9672 76.5211 70.5049 76.5211C69.0187 76.5211 67.5907 76.2588 66.221 75.8217C64.3558 75.5011 62.0244 75.0931 59.3724 74.6268C51.1542 73.1406 40.1091 70.9549 32.5903 68.74C25.8001 67.6034 20.4961 59.2104 20.4961 49.0396C20.4961 38.2859 26.4995 30.7671 33.756 29.2808C33.9017 29.2517 34.0474 29.2225 34.1932 29.1934C42.8485 27.7071 51.2999 23.1609 68.5524 21.6746C69.1935 21.5871 69.8638 21.5289 70.5341 21.5289C80.9672 21.4997 89.4477 33.8271 89.4477 49.0104Z",
          ),
          Me(l, "fill", "#FFFDF9"),
          Me(
            s,
            "d",
            "M32.5598 68.7116C25.7695 67.5751 20.4656 59.182 20.4656 49.0112C20.4656 38.2575 26.469 30.7387 33.7255 29.2524C20.4947 55.2769 42.6432 71.247 59.3419 74.5985C51.1237 73.083 40.0786 70.8973 32.5598 68.7116Z",
          ),
          Me(s, "fill", "#DED0B9"),
          Me(
            c,
            "d",
            "M70.5034 73.0825C79.066 73.0825 86.0073 62.3182 86.0073 49.0398C86.0073 35.7614 79.066 24.9971 70.5034 24.9971C61.9409 24.9971 54.9995 35.7614 54.9995 49.0398C54.9995 62.3182 61.9409 73.0825 70.5034 73.0825Z",
          ),
          Me(c, "fill", "#FFFDF9"),
          Me(
            u,
            "d",
            "M69.3372 73.5049C77.8997 73.5049 84.8411 62.7406 84.8411 49.4622C84.8411 36.1837 77.8997 25.4194 69.3372 25.4194C60.7746 25.4194 53.8333 36.1837 53.8333 49.4622C53.8333 62.7406 60.7746 73.5049 69.3372 73.5049Z",
          ),
          Me(u, "fill", "#0068A4"),
          Me(d, "id", "mask0_1695_9449"),
          Pe(d, "mask-type", "alpha"),
          Me(d, "maskUnits", "userSpaceOnUse"),
          Me(d, "x", "53"),
          Me(d, "y", "25"),
          Me(d, "width", "32"),
          Me(d, "height", "49"),
          Me(
            h,
            "d",
            "M56.897 64.6027C56.897 64.6027 69.0786 64.5444 71.4392 66.8467C73.7997 69.1489 69.3118 70.1106 67.0678 70.5478C65.0861 70.9266 60.2775 70.7518 60.2775 70.7518L56.897 64.6027Z",
          ),
          Me(h, "fill", "#746A60"),
          Me(f, "mask", "url(#mask0_1695_9449)"),
          Me(
            p,
            "d",
            "M43.6354 26.7165C49.8719 24.8514 57.3616 22.6074 68.5232 21.6457C69.1644 21.5583 69.8347 21.5 70.5049 21.5C80.9672 21.5 89.4477 33.7982 89.4477 48.9816C89.4477 64.1649 80.9672 76.4922 70.5049 76.4922C69.0187 76.4922 67.5907 76.23 66.221 75.7928C64.3558 75.4723 62.0244 75.0643 59.3724 74.598C51.1542 73.1117 40.1091 70.926 32.5903 68.7111C25.8001 67.5746 20.4961 59.1815 20.4961 49.0107C20.4961 38.665 26.0623 31.2919 32.94 29.456",
          ),
          Me(p, "stroke", "#211712"),
          Me(p, "stroke-width", "2.5"),
          Me(p, "stroke-miterlimit", "10"),
          Me(
            g,
            "d",
            "M32.939 29.4271C33.2012 29.3688 33.4635 29.2814 33.7258 29.2522C33.8715 29.2231 34.0172 29.1939 34.163 29.1648C37.2229 28.6402 40.2538 27.7368 43.6343 26.7168",
          ),
          Me(g, "stroke", "#211712"),
          Me(g, "stroke-width", "2.5"),
          Me(g, "stroke-miterlimit", "10"),
          Me(_, "cx", "68.9446"),
          Me(_, "cy", "49.0245"),
          Me(_, "rx", "16.092"),
          Me(_, "ry", "24.5851"),
          Me(_, "stroke", "#211712"),
          Me(_, "stroke-width", "2.5"),
          Me(t, "class", "or-logo-error svelte-opyj4v"),
          Me(t, "width", "140"),
          Me(t, "height", "140"),
          Me(t, "viewBox", "0 0 140 140"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, m) {
        (_e(e, t, m),
          ge(t, r),
          ge(t, i),
          ge(t, n),
          ge(t, a),
          ge(t, o),
          ge(t, l),
          ge(t, s),
          ge(t, c),
          ge(t, d),
          ge(d, u),
          ge(t, f),
          ge(f, h),
          ge(t, p),
          ge(t, g),
          ge(t, _));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Dd(e) {
    return [];
  }
  class Sd extends gt {
    constructor(e) {
      (super(), pt(this, e, Dd, Ld, J, {}));
    }
  }
  function Td(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w,
      x = Mr("cgs_pdf_reader_error_title") + "",
      b = Mr("cgs_pdf_reader_error_description") + "",
      $ = Mr("cgs_pdf_reader_error_try_again") + "",
      E = Mr("cgs_pdf_reader_error_close") + "",
      k = Mr("cgs_pdf_reader_error_code", { code: e[2] }) + "";
    return (
      (n = new Sd({})),
      {
        c() {
          ((t = ye("div")),
            (r = ye("div")),
            (i = ye("div")),
            ct(n.$$.fragment),
            (a = xe()),
            (o = ye("p")),
            (l = we(x)),
            (s = xe()),
            (c = ye("p")),
            (d = we(b)),
            (u = xe()),
            (f = ye("button")),
            (h = we($)),
            (p = xe()),
            (g = ye("button")),
            (_ = we(E)),
            (m = xe()),
            (v = ye("div")),
            this.h());
        },
        l(e) {
          t = Te(e, "DIV", { class: !0 });
          var y = Le(t);
          r = Te(y, "DIV", { class: !0 });
          var C = Le(r);
          i = Te(C, "DIV", { class: !0 });
          var w = Le(i);
          (dt(n.$$.fragment, w),
            w.forEach(me),
            (a = Ve(C)),
            (o = Te(C, "P", { class: !0 })));
          var k = Le(o);
          ((l = Be(k, x)),
            k.forEach(me),
            (s = Ve(C)),
            (c = Te(C, "P", { class: !0 })));
          var M = Le(c);
          ((d = Be(M, b)),
            M.forEach(me),
            (u = Ve(C)),
            (f = Te(C, "BUTTON", { type: !0, class: !0 })));
          var L = Le(f);
          ((h = Be(L, $)),
            L.forEach(me),
            (p = Ve(C)),
            (g = Te(C, "BUTTON", { type: !0, class: !0 })));
          var D = Le(g);
          ((_ = Be(D, E)),
            D.forEach(me),
            (m = Ve(C)),
            (v = Te(C, "DIV", { class: !0 })),
            Le(v).forEach(me),
            C.forEach(me),
            y.forEach(me),
            this.h());
        },
        h() {
          (Me(i, "class", "or-error-logo svelte-1b92dac"),
            Me(o, "class", "or-error-title svelte-1b92dac"),
            Me(c, "class", "or-error-description svelte-1b92dac"),
            Me(f, "type", "button"),
            Me(f, "class", "or-error-color svelte-1b92dac"),
            Me(g, "type", "button"),
            Me(g, "class", "svelte-1b92dac"),
            Me(v, "class", "or-error-code svelte-1b92dac"),
            Me(r, "class", "or-error svelte-1b92dac"),
            Me(t, "class", "or-error-backdrop svelte-1b92dac"));
        },
        m(x, b) {
          (_e(x, t, b),
            ge(t, r),
            ge(r, i),
            ut(n, i, null),
            ge(r, a),
            ge(r, o),
            ge(o, l),
            ge(r, s),
            ge(r, c),
            ge(c, d),
            ge(r, u),
            ge(r, f),
            ge(f, h),
            ge(r, p),
            ge(r, g),
            ge(g, _),
            ge(r, m),
            ge(r, v),
            (v.innerHTML = k),
            (y = !0),
            C ||
              ((w = [
                $e(f, "click", function () {
                  X(e[0]) && e[0].apply(this, arguments);
                }),
                $e(g, "click", function () {
                  X(e[1]) && e[1].apply(this, arguments);
                }),
                $e(r, "click", ke(e[3])),
              ]),
              (C = !0)));
        },
        p(t, [r]) {
          ((e = t),
            (!y || 4 & r) &&
              k !==
                (k = Mr("cgs_pdf_reader_error_code", { code: e[2] }) + "") &&
              (v.innerHTML = k));
        },
        i(e) {
          y || (lt(n.$$.fragment, e), (y = !0));
        },
        o(e) {
          (st(n.$$.fragment, e), (y = !1));
        },
        d(e) {
          (e && me(t), ft(n), (C = !1), W(w));
        },
      }
    );
  }
  function Ad(e, t, r) {
    let i;
    re(e, qt, (e) => r(2, (i = e)));
    let { onTryAgain: n } = t,
      { onClose: a } = t;
    return (
      (e.$$set = (e) => {
        ("onTryAgain" in e && r(0, (n = e.onTryAgain)),
          "onClose" in e && r(1, (a = e.onClose)));
      }),
      [
        n,
        a,
        i,
        function (t) {
          qe.call(this, e, t);
        },
      ]
    );
  }
  class Bd extends gt {
    constructor(e) {
      (super(), pt(this, e, Ad, Td, J, { onTryAgain: 0, onClose: 1 }));
    }
  }
  async function Vd() {
    const e = te(Lt);
    qt.set(0);
    const t = await e.cgsInstance.reader.getTicket(e.issueId);
    if (!t) return void qt.set(9e3);
    nr.set(t);
    const r = [e.cgsInstance.reader.getTiles(t.ticket)];
    (t.hasArticles && r.push(e.cgsInstance.reader.getArticles(t.ticket)),
      t.hasEnrichment && r.push(e.cgsInstance.reader.getEnrichments(t.ticket)));
    const i = await Promise.all(r);
    let n = 0;
    const a = i[n++],
      o = t.hasArticles ? i[n++] : [],
      l = t.hasEnrichment ? i[n++] : [];
    if (!a)
      return (console.error("Unable to retrieve pages"), void qt.set(9001));
    const s = (function (e, t, r) {
      const i = te(Lt),
        n = te(nr),
        a = {
          title: "",
          date: "",
          rubrics: [],
          pages: [],
          articles: {},
          resources: {},
          boxes: {},
          readingDirection: "ltr",
          metadata: { issue_mid: "", title: "", publication_date: "" },
        };
      ((a.title = n.publicationTitle),
        (a.date = n.paperReleaseDate),
        i.articles.enabled &&
          (a.articles = Object.entries(t).reduce((e, [t, r]) => {
            const i = JSON.parse(JSON.stringify(r));
            return ((e[t] = i), e);
          }, {})));
      ((a.rubrics = Object.entries(a.articles)
        .sort(([, e], [, t]) => {
          var r, i;
          return (
            ((null === (r = e.pages) || void 0 === r ? void 0 : r[0]) || 0) -
            ((null === (i = t.pages) || void 0 === i ? void 0 : i[0]) || 0)
          );
        })
        .reduce((e, [t, r]) => {
          var i;
          const n = di(r.theme || "");
          return (
            e.find((e) => n === e.label) ||
              e.push({
                label: n,
                page:
                  (null === (i = null == r ? void 0 : r.pages) || void 0 === i
                    ? void 0
                    : i[0]) || 0,
              }),
            e
          );
        }, [])),
        (a.pages = e.pages.map((t) =>
          Object.assign(
            Object.assign(
              {
                thumbnail: Id(e, t.tn),
                ld: { img: Id(e, t.ld), width: t.width, height: t.height },
              },
              t.hd && {
                hd: {
                  path: Id(e, t.hd.path),
                  width: t.hd.width,
                  height: t.hd.height,
                  tile_col_count: t.hd.tile_col_count,
                  tile_row_count: t.hd.tile_row_count,
                  tile_width: t.hd.tile_width,
                  tile_height: t.hd.tile_height,
                  transformations: t.hd.transformations,
                },
              },
            ),
            { number: t.number },
          ),
        )),
        i.articles.enabled &&
          i.articles.boxes &&
          (a.boxes = r.reduce(
            (e, t) => (e[t.page] || (e[t.page] = []), e[t.page].push(t), e),
            {},
          )));
      return (
        (a.metadata = {
          issue_mid: n.issueId,
          title: n.publicationTitle,
          publication_date: n.paperReleaseDate,
        }),
        At.set(a),
        a
      );
    })(a, o, l);
    let c = [];
    if (e._backCoverSaveSeen) {
      const e = bi("orBackCoverAdSeen");
      if (e)
        try {
          c = JSON.parse(e);
        } catch (e) {
          $i("orBackCoverAdSeen");
        }
    }
    if (
      (null !== t.adPageNumber &&
        a.pages.find((e) => e.number === t.adPageNumber) &&
        !c.includes(`${t.issueId}`) &&
        bt.set(t.adPageNumber),
      $t.set(e._backCoverAdDelay),
      Dt.set(Math.min(Math.max(1, e.startPage), s.pages.length) - 1),
      e.startArticle && s.articles[e.startArticle] && Ct.set(e.startArticle),
      e.bookmarkArticle.bookmarkedArticles.length > 0)
    ) {
      const t = e.bookmarkArticle.bookmarkedArticles.filter(
        (e) => s.articles[e],
      );
      Et.set(t);
    }
    if (e.bookmarkPage.bookmarkedPages.length > 0) {
      const t = e.bookmarkPage.bookmarkedPages.filter(
        (e) => e >= 1 && e <= s.pages.length,
      );
      kt.set(t);
    }
    (e.flatplan.enabled &&
      e.flatplan.default &&
      !bi("orFlatplanSeen") &&
      setTimeout(() => Ft.set(!0), e._splashScreenDelay + 1e3),
      e.tutorial.enabled && !bi("orTutorialSeen") && or.set(0),
      e.tutorial.enabled &&
        0 === Object.keys(s.articles).length &&
        (e.tutorial.enabled = !1));
    try {
      window.localStorage;
    } catch (e) {
      Vt.set(!0);
    }
    jt.set(!0);
  }
  function Id(e, t) {
    const r = te(nr);
    return `${e.host}/${r.ticket}/${t}`;
  }
  function Pd(e) {
    let t, r;
    return (
      (t = new Bd({ props: { onTryAgain: e[4], onClose: e[0].closeButton } })),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        p(e, r) {
          const i = {};
          (1 & r && (i.onClose = e[0].closeButton), t.$set(i));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Od(e) {
    let t, r, i, n, a;
    i = new Md({});
    let o = 0 !== e[3] && Pd(e);
    return {
      c() {
        ((t = ye("div")),
          (r = ye("div")),
          ct(i.$$.fragment),
          (n = xe()),
          o && o.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var a = Le(t);
        r = Te(a, "DIV", { class: !0 });
        var l = Le(r);
        (dt(i.$$.fragment, l),
          l.forEach(me),
          (n = Ve(a)),
          o && o.l(a),
          a.forEach(me),
          this.h());
      },
      h() {
        (Me(r, "class", "or-splashscreen-logo svelte-eolnnj"),
          Me(t, "class", "or-splashscreen svelte-eolnnj"),
          je(t, "or-splashscreen-hidden", e[1] && e[2]));
      },
      m(e, l) {
        (_e(e, t, l),
          ge(t, r),
          ut(i, r, null),
          ge(t, n),
          o && o.m(t, null),
          (a = !0));
      },
      p(e, [r]) {
        (0 !== e[3]
          ? o
            ? (o.p(e, r), 8 & r && lt(o, 1))
            : ((o = Pd(e)), o.c(), lt(o, 1), o.m(t, null))
          : o &&
            (at(),
            st(o, 1, 1, () => {
              o = null;
            }),
            ot()),
          (!a || 6 & r) && je(t, "or-splashscreen-hidden", e[1] && e[2]));
      },
      i(e) {
        a || (lt(i.$$.fragment, e), lt(o), (a = !0));
      },
      o(e) {
        (st(i.$$.fragment, e), st(o), (a = !1));
      },
      d(e) {
        (e && me(t), ft(i), o && o.d());
      },
    };
  }
  function Fd(e, t, r) {
    let i, n, a, o;
    return (
      re(e, Lt, (e) => r(0, (i = e))),
      re(e, Nt, (e) => r(1, (n = e))),
      re(e, jt, (e) => r(2, (a = e))),
      re(e, qt, (e) => r(3, (o = e))),
      Ne(() => {
        setTimeout(() => {
          se(Nt, (n = !0), n);
        }, i._splashScreenDelay);
      }),
      [
        i,
        n,
        a,
        o,
        function () {
          Vd();
        },
      ]
    );
  }
  class jd extends gt {
    constructor(e) {
      (super(), pt(this, e, Fd, Od, J, {}));
    }
  }
  function Hd(e) {
    let t, r;
    return (
      (t = new rd({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function zd(e) {
    let t, r;
    return (
      (t = new vr({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Yd(e) {
    let t,
      r,
      i,
      n,
      a = Mr("cgs_pdf_reader_toast_box_cancel") + "";
    return {
      c() {
        ((t = ye("button")), (r = we(a)), this.h());
      },
      l(e) {
        t = Te(e, "BUTTON", { class: !0 });
        var i = Le(t);
        ((r = Be(i, a)), i.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "svelte-1bvntyi");
      },
      m(a, o) {
        (_e(a, t, o), ge(t, r), i || ((n = $e(t, "click", e[1])), (i = !0)));
      },
      p: U,
      d(e) {
        (e && me(t), (i = !1), n());
      },
    };
  }
  function Nd(e) {
    let t,
      r,
      i,
      n,
      a = e[0].ctaText + "";
    return {
      c() {
        ((t = ye("button")), (r = we(a)), this.h());
      },
      l(e) {
        t = Te(e, "BUTTON", { class: !0 });
        var i = Le(t);
        ((r = Be(i, a)), i.forEach(me), this.h());
      },
      h() {
        Me(t, "class", "svelte-1bvntyi");
      },
      m(a, o) {
        (_e(a, t, o),
          ge(t, r),
          i ||
            ((n = $e(t, "click", function () {
              X(e[0].onCtaClick) && e[0].onCtaClick.apply(this, arguments);
            })),
            (i = !0)));
      },
      p(t, i) {
        ((e = t), 1 & i && a !== (a = e[0].ctaText + "") && Ie(r, a));
      },
      d(e) {
        (e && me(t), (i = !1), n());
      },
    };
  }
  function Zd(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d = e[0].text + "";
    const u = [zd, Hd],
      f = [];
    function h(e, t) {
      return "error" === e[0].type ? 0 : "success" === e[0].type ? 1 : -1;
    }
    ~(r = h(e)) && (i = f[r] = u[r](e));
    let p = "function" == typeof e[0].onCancel && Yd(e),
      g = "function" == typeof e[0].onCtaClick && Nd(e);
    return {
      c() {
        ((t = ye("div")),
          i && i.c(),
          (n = xe()),
          (a = ye("p")),
          (o = we(d)),
          (l = xe()),
          p && p.c(),
          (s = xe()),
          g && g.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var r = Le(t);
        (i && i.l(r), (n = Ve(r)), (a = Te(r, "P", { class: !0 })));
        var c = Le(a);
        ((o = Be(c, d)),
          c.forEach(me),
          (l = Ve(r)),
          p && p.l(r),
          (s = Ve(r)),
          g && g.l(r),
          r.forEach(me),
          this.h());
      },
      h() {
        (Me(a, "class", "svelte-1bvntyi"),
          Me(t, "class", "or-toastbox svelte-1bvntyi"));
      },
      m(e, i) {
        (_e(e, t, i),
          ~r && f[r].m(t, null),
          ge(t, n),
          ge(t, a),
          ge(a, o),
          ge(t, l),
          p && p.m(t, null),
          ge(t, s),
          g && g.m(t, null),
          (c = !0));
      },
      p(e, [a]) {
        let l = r;
        ((r = h(e)),
          r !== l &&
            (i &&
              (at(),
              st(f[l], 1, 1, () => {
                f[l] = null;
              }),
              ot()),
            ~r
              ? ((i = f[r]),
                i || ((i = f[r] = u[r](e)), i.c()),
                lt(i, 1),
                i.m(t, n))
              : (i = null)),
          (!c || 1 & a) && d !== (d = e[0].text + "") && Ie(o, d),
          "function" == typeof e[0].onCancel
            ? p
              ? p.p(e, a)
              : ((p = Yd(e)), p.c(), p.m(t, s))
            : p && (p.d(1), (p = null)),
          "function" == typeof e[0].onCtaClick
            ? g
              ? g.p(e, a)
              : ((g = Nd(e)), g.c(), g.m(t, null))
            : g && (g.d(1), (g = null)));
      },
      i(e) {
        c || (lt(i), (c = !0));
      },
      o(e) {
        (st(i), (c = !1));
      },
      d(e) {
        (e && me(t), ~r && f[r].d(), p && p.d(), g && g.d());
      },
    };
  }
  function qd(e, t, r) {
    let i, n;
    re(e, ar, (e) => r(0, (i = e)));
    return (
      Ze(
        ar.subscribe(() => {
          i.open &&
            (clearTimeout(n),
            (n = setTimeout(() => {
              se(ar, (i = { open: !1, type: "success", text: "" }), i);
            }, 3e3)));
        }),
      ),
      [
        i,
        function () {
          (clearTimeout(n),
            i.onCancel(),
            se(ar, (i = { open: !1, type: "success", text: "" }), i));
        },
      ]
    );
  }
  class Ud extends gt {
    constructor(e) {
      (super(), pt(this, e, qd, Zd, J, {}));
    }
  }
  function Rd(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w,
      x,
      b,
      $,
      E,
      k,
      M,
      L,
      D,
      S,
      T,
      A,
      B,
      V,
      I,
      P,
      O,
      F,
      j,
      H,
      z,
      Y,
      N,
      Z,
      q,
      R,
      G,
      W,
      X,
      J,
      Q,
      K,
      ee,
      te,
      re,
      ie,
      ne,
      ae,
      oe,
      le,
      se,
      ce,
      de,
      ue,
      fe,
      he,
      pe,
      ve,
      ye,
      we,
      xe,
      be,
      $e,
      Ee,
      ke;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("g")),
          (i = Ce("g")),
          (n = Ce("rect")),
          (a = Ce("rect")),
          (o = Ce("rect")),
          (l = Ce("g")),
          (s = Ce("rect")),
          (c = Ce("rect")),
          (d = Ce("rect")),
          (u = Ce("rect")),
          (f = Ce("rect")),
          (h = Ce("rect")),
          (p = Ce("rect")),
          (g = Ce("rect")),
          (_ = Ce("rect")),
          (m = Ce("rect")),
          (v = Ce("rect")),
          (y = Ce("rect")),
          (C = Ce("rect")),
          (w = Ce("rect")),
          (x = Ce("rect")),
          (b = Ce("g")),
          ($ = Ce("circle")),
          (E = Ce("path")),
          (k = Ce("path")),
          (M = Ce("defs")),
          (L = Ce("filter")),
          (D = Ce("feFlood")),
          (S = Ce("feColorMatrix")),
          (T = Ce("feOffset")),
          (A = Ce("feGaussianBlur")),
          (B = Ce("feComposite")),
          (V = Ce("feColorMatrix")),
          (I = Ce("feBlend")),
          (P = Ce("feBlend")),
          (O = Ce("filter")),
          (F = Ce("feFlood")),
          (j = Ce("feBlend")),
          (H = Ce("feColorMatrix")),
          (z = Ce("feOffset")),
          (Y = Ce("feGaussianBlur")),
          (N = Ce("feComposite")),
          (Z = Ce("feColorMatrix")),
          (q = Ce("feBlend")),
          (R = Ce("feColorMatrix")),
          (G = Ce("feOffset")),
          (W = Ce("feGaussianBlur")),
          (X = Ce("feComposite")),
          (J = Ce("feColorMatrix")),
          (Q = Ce("feBlend")),
          (K = Ce("filter")),
          (ee = Ce("feFlood")),
          (te = Ce("feColorMatrix")),
          (re = Ce("feOffset")),
          (ie = Ce("feGaussianBlur")),
          (ne = Ce("feComposite")),
          (ae = Ce("feColorMatrix")),
          (oe = Ce("feBlend")),
          (le = Ce("feBlend")),
          (se = Ce("filter")),
          (ce = Ce("feFlood")),
          (de = Ce("feColorMatrix")),
          (ue = Ce("feOffset")),
          (fe = Ce("feGaussianBlur")),
          (he = Ce("feComposite")),
          (pe = Ce("feColorMatrix")),
          (ve = Ce("feBlend")),
          (ye = Ce("feBlend")),
          (we = Ce("clipPath")),
          (xe = Ce("rect")),
          (be = Ce("clipPath")),
          ($e = Ce("rect")),
          (Ee = Ce("clipPath")),
          (ke = Ce("rect")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var U = Le(t);
        r = Ae(U, "g", { filter: !0 });
        var ge = Le(r);
        i = Ae(ge, "g", { filter: !0 });
        var _e = Le(i);
        ((n = Ae(_e, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(n).forEach(me),
          _e.forEach(me),
          (a = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(a).forEach(me),
          (o = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(o).forEach(me),
          (l = Ae(ge, "g", { "clip-path": !0 })));
        var Ce = Le(l);
        ((s = Ae(Ce, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(s).forEach(me),
          (c = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(c).forEach(me),
          (d = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(d).forEach(me),
          (u = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(u).forEach(me),
          (f = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(f).forEach(me),
          (h = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(h).forEach(me),
          (p = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(p).forEach(me),
          (g = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(g).forEach(me),
          (_ = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(_).forEach(me),
          (m = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(m).forEach(me),
          (v = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(v).forEach(me),
          (y = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(y).forEach(me),
          (C = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(C).forEach(me),
          (w = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(w).forEach(me),
          (x = Ae(Ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(x).forEach(me),
          Ce.forEach(me),
          (b = Ae(ge, "g", { filter: !0 })));
        var Me = Le(b);
        (($ = Ae(Me, "circle", { cx: !0, cy: !0, r: !0, fill: !0 })),
          Le($).forEach(me),
          (E = Ae(Me, "path", { d: !0, fill: !0 })),
          Le(E).forEach(me),
          (k = Ae(Me, "path", { d: !0, fill: !0 })),
          Le(k).forEach(me),
          Me.forEach(me),
          ge.forEach(me),
          (M = Ae(U, "defs", {})));
        var De = Le(M);
        L = Ae(De, "filter", {
          id: !0,
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          filterUnits: !0,
          "color-interpolation-filters": !0,
        });
        var Se = Le(L);
        ((D = Ae(Se, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(D).forEach(me),
          (S = Ae(Se, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(S).forEach(me),
          (T = Ae(Se, "feOffset", { dx: !0, dy: !0 })),
          Le(T).forEach(me),
          (A = Ae(Se, "feGaussianBlur", { stdDeviation: !0 })),
          Le(A).forEach(me),
          (B = Ae(Se, "feComposite", { in2: !0, operator: !0 })),
          Le(B).forEach(me),
          (V = Ae(Se, "feColorMatrix", { type: !0, values: !0 })),
          Le(V).forEach(me),
          (I = Ae(Se, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(I).forEach(me),
          (P = Ae(Se, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(P).forEach(me),
          Se.forEach(me),
          (O = Ae(De, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Te = Le(O);
        ((F = Ae(Te, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(F).forEach(me),
          (j = Ae(Te, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(j).forEach(me),
          (H = Ae(Te, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(H).forEach(me),
          (z = Ae(Te, "feOffset", { dy: !0 })),
          Le(z).forEach(me),
          (Y = Ae(Te, "feGaussianBlur", { stdDeviation: !0 })),
          Le(Y).forEach(me),
          (N = Ae(Te, "feComposite", {
            in2: !0,
            operator: !0,
            k2: !0,
            k3: !0,
          })),
          Le(N).forEach(me),
          (Z = Ae(Te, "feColorMatrix", { type: !0, values: !0 })),
          Le(Z).forEach(me),
          (q = Ae(Te, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(q).forEach(me),
          (R = Ae(Te, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(R).forEach(me),
          (G = Ae(Te, "feOffset", { dy: !0 })),
          Le(G).forEach(me),
          (W = Ae(Te, "feGaussianBlur", { stdDeviation: !0 })),
          Le(W).forEach(me),
          (X = Ae(Te, "feComposite", {
            in2: !0,
            operator: !0,
            k2: !0,
            k3: !0,
          })),
          Le(X).forEach(me),
          (J = Ae(Te, "feColorMatrix", { type: !0, values: !0 })),
          Le(J).forEach(me),
          (Q = Ae(Te, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(Q).forEach(me),
          Te.forEach(me),
          (K = Ae(De, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Be = Le(K);
        ((ee = Ae(Be, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(ee).forEach(me),
          (te = Ae(Be, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(te).forEach(me),
          (re = Ae(Be, "feOffset", { dy: !0 })),
          Le(re).forEach(me),
          (ie = Ae(Be, "feGaussianBlur", { stdDeviation: !0 })),
          Le(ie).forEach(me),
          (ne = Ae(Be, "feComposite", { in2: !0, operator: !0 })),
          Le(ne).forEach(me),
          (ae = Ae(Be, "feColorMatrix", { type: !0, values: !0 })),
          Le(ae).forEach(me),
          (oe = Ae(Be, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(oe).forEach(me),
          (le = Ae(Be, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(le).forEach(me),
          Be.forEach(me),
          (se = Ae(De, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Ve = Le(se);
        ((ce = Ae(Ve, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(ce).forEach(me),
          (de = Ae(Ve, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(de).forEach(me),
          (ue = Ae(Ve, "feOffset", { dy: !0 })),
          Le(ue).forEach(me),
          (fe = Ae(Ve, "feGaussianBlur", { stdDeviation: !0 })),
          Le(fe).forEach(me),
          (he = Ae(Ve, "feComposite", { in2: !0, operator: !0 })),
          Le(he).forEach(me),
          (pe = Ae(Ve, "feColorMatrix", { type: !0, values: !0 })),
          Le(pe).forEach(me),
          (ve = Ae(Ve, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(ve).forEach(me),
          (ye = Ae(Ve, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(ye).forEach(me),
          Ve.forEach(me),
          (we = Ae(De, "clipPath", { id: !0 })));
        var Ie = Le(we);
        ((xe = Ae(Ie, "rect", {
          width: !0,
          height: !0,
          fill: !0,
          transform: !0,
        })),
          Le(xe).forEach(me),
          Ie.forEach(me),
          (be = Ae(De, "clipPath", { id: !0 })));
        var Pe = Le(be);
        (($e = Ae(Pe, "rect", {
          width: !0,
          height: !0,
          fill: !0,
          transform: !0,
        })),
          Le($e).forEach(me),
          Pe.forEach(me),
          (Ee = Ae(De, "clipPath", { id: !0 })));
        var Oe = Le(Ee);
        ((ke = Ae(Oe, "rect", {
          width: !0,
          height: !0,
          fill: !0,
          transform: !0,
        })),
          Le(ke).forEach(me),
          Oe.forEach(me),
          De.forEach(me),
          U.forEach(me),
          this.h());
      },
      h() {
        (Me(n, "x", "160.9"),
          Me(n, "y", "242.666"),
          Me(n, "width", "67.3765"),
          Me(n, "height", "67.3765"),
          Me(n, "rx", "10.9259"),
          Me(n, "fill", "white"),
          Me(i, "filter", "url(#filter1_ii_30160_43311)"),
          Me(a, "x", "48"),
          Me(a, "y", "46"),
          Me(a, "width", "295"),
          Me(a, "height", "207.593"),
          Me(a, "rx", "10.9259"),
          Me(a, "fill", "white"),
          Me(o, "x", "58.0156"),
          Me(o, "y", "55.9189"),
          Me(o, "width", "273.148"),
          Me(o, "height", "187.686"),
          Me(o, "rx", "2.73148"),
          Me(o, "fill", "#E5EBF1"),
          Me(s, "x", "132"),
          Me(s, "y", "94"),
          Me(s, "width", "112"),
          Me(s, "height", "4"),
          Me(s, "rx", "2"),
          Me(s, "fill", "#C8D7DE"),
          Me(c, "x", "132"),
          Me(c, "y", "101"),
          Me(c, "width", "112"),
          Me(c, "height", "60"),
          Me(c, "rx", "3"),
          Me(c, "fill", "#C8D7DE"),
          Me(d, "x", "132"),
          Me(d, "y", "164"),
          Me(d, "width", "112"),
          Me(d, "height", "4"),
          Me(d, "rx", "2"),
          Me(d, "fill", "#C8D7DE"),
          Me(u, "x", "132"),
          Me(u, "y", "171"),
          Me(u, "width", "112"),
          Me(u, "height", "4"),
          Me(u, "rx", "2"),
          Me(u, "fill", "#C8D7DE"),
          Me(f, "x", "132"),
          Me(f, "y", "178"),
          Me(f, "width", "112"),
          Me(f, "height", "4"),
          Me(f, "rx", "2"),
          Me(f, "fill", "#C8D7DE"),
          Me(h, "x", "132"),
          Me(h, "y", "185"),
          Me(h, "width", "112"),
          Me(h, "height", "4"),
          Me(h, "rx", "2"),
          Me(h, "fill", "#C8D7DE"),
          Me(p, "x", "132"),
          Me(p, "y", "192"),
          Me(p, "width", "112"),
          Me(p, "height", "4"),
          Me(p, "rx", "2"),
          Me(p, "fill", "#C8D7DE"),
          Me(g, "x", "132"),
          Me(g, "y", "199"),
          Me(g, "width", "112"),
          Me(g, "height", "4"),
          Me(g, "rx", "2"),
          Me(g, "fill", "#C8D7DE"),
          Me(_, "x", "132"),
          Me(_, "y", "206"),
          Me(_, "width", "112"),
          Me(_, "height", "4"),
          Me(_, "rx", "2"),
          Me(_, "fill", "#C8D7DE"),
          Me(m, "x", "132"),
          Me(m, "y", "213"),
          Me(m, "width", "60"),
          Me(m, "height", "4"),
          Me(m, "rx", "2"),
          Me(m, "fill", "#C8D7DE"),
          Me(v, "x", "132"),
          Me(v, "y", "220"),
          Me(v, "width", "60"),
          Me(v, "height", "4"),
          Me(v, "rx", "2"),
          Me(v, "fill", "#C8D7DE"),
          Me(y, "x", "132"),
          Me(y, "y", "227"),
          Me(y, "width", "60"),
          Me(y, "height", "4"),
          Me(y, "rx", "2"),
          Me(y, "fill", "#C8D7DE"),
          Me(C, "x", "132"),
          Me(C, "y", "234"),
          Me(C, "width", "60"),
          Me(C, "height", "4"),
          Me(C, "rx", "2"),
          Me(C, "fill", "#C8D7DE"),
          Me(w, "x", "132"),
          Me(w, "y", "241"),
          Me(w, "width", "60"),
          Me(w, "height", "4"),
          Me(w, "rx", "2"),
          Me(w, "fill", "#C8D7DE"),
          Me(x, "x", "195"),
          Me(x, "y", "214"),
          Me(x, "width", "49"),
          Me(x, "height", "45"),
          Me(x, "rx", "3"),
          Me(x, "fill", "#C8D7DE"),
          Me(l, "clip-path", "url(#clip0_30160_43311)"),
          Me($, "cx", "291"),
          Me($, "cy", "87"),
          Me($, "r", "23"),
          Me($, "fill", "white"),
          Me(
            E,
            "d",
            "M287.332 93H292.828V92.016L290.236 91.512L291.628 87.84H296.236L297.58 91.68L295.708 92.016V93H304.564V92.016L303.172 91.728L297.172 76.44L295.852 76.704L294.796 76.92L288.796 91.608L287.332 92.016V93ZM294.028 81.528L295.78 86.568H292.108L294.028 81.528Z",
          ),
          Me(E, "fill", "#8CA4B0"),
          Me(
            k,
            "d",
            "M277.839 93.0527H281.073V92.5627L279.519 92.2547L280.359 89.9867H283.313L284.139 92.3387L283.047 92.5627V93.0527H287.737V92.5627L286.855 92.3667L283.411 83.4207L282.725 83.5607L282.165 83.6727L278.749 92.3107L277.839 92.5627V93.0527ZM281.871 85.9127L283.047 89.2587H280.625L281.871 85.9127Z",
          ),
          Me(k, "fill", "#8CA4B0"),
          Me(b, "filter", "url(#filter2_d_30160_43311)"),
          Me(r, "filter", "url(#filter0_d_30160_43311)"),
          Me(D, "flood-opacity", "0"),
          Me(D, "result", "BackgroundImageFix"),
          Me(S, "in", "SourceAlpha"),
          Me(S, "type", "matrix"),
          Me(S, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(S, "result", "hardAlpha"),
          Me(T, "dx", "1.82099"),
          Me(T, "dy", "3.64198"),
          Me(A, "stdDeviation", "24.5833"),
          Me(B, "in2", "hardAlpha"),
          Me(B, "operator", "out"),
          Me(V, "type", "matrix"),
          Me(V, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.45 0"),
          Me(I, "mode", "normal"),
          Me(I, "in2", "BackgroundImageFix"),
          Me(I, "result", "effect1_dropShadow_30160_43311"),
          Me(P, "mode", "normal"),
          Me(P, "in", "SourceGraphic"),
          Me(P, "in2", "effect1_dropShadow_30160_43311"),
          Me(P, "result", "shape"),
          Me(L, "id", "filter0_d_30160_43311"),
          Me(L, "x", "0.654323"),
          Me(L, "y", "0.475311"),
          Me(L, "width", "393.333"),
          Me(L, "height", "362.376"),
          Me(L, "filterUnits", "userSpaceOnUse"),
          Me(L, "color-interpolation-filters", "sRGB"),
          Me(F, "flood-opacity", "0"),
          Me(F, "result", "BackgroundImageFix"),
          Me(j, "mode", "normal"),
          Me(j, "in", "SourceGraphic"),
          Me(j, "in2", "BackgroundImageFix"),
          Me(j, "result", "shape"),
          Me(H, "in", "SourceAlpha"),
          Me(H, "type", "matrix"),
          Me(H, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(H, "result", "hardAlpha"),
          Me(z, "dy", "15.4784"),
          Me(Y, "stdDeviation", "10.9259"),
          Me(N, "in2", "hardAlpha"),
          Me(N, "operator", "arithmetic"),
          Me(N, "k2", "-1"),
          Me(N, "k3", "1"),
          Me(Z, "type", "matrix"),
          Me(Z, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"),
          Me(q, "mode", "normal"),
          Me(q, "in2", "shape"),
          Me(q, "result", "effect1_innerShadow_30160_43311"),
          Me(R, "in", "SourceAlpha"),
          Me(R, "type", "matrix"),
          Me(R, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(R, "result", "hardAlpha"),
          Me(G, "dy", "-33.6883"),
          Me(W, "stdDeviation", "10.9259"),
          Me(X, "in2", "hardAlpha"),
          Me(X, "operator", "arithmetic"),
          Me(X, "k2", "-1"),
          Me(X, "k3", "1"),
          Me(J, "type", "matrix"),
          Me(J, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.02 0"),
          Me(Q, "mode", "normal"),
          Me(Q, "in2", "effect1_innerShadow_30160_43311"),
          Me(Q, "result", "effect2_innerShadow_30160_43311"),
          Me(O, "id", "filter1_ii_30160_43311"),
          Me(O, "x", "160.9"),
          Me(O, "y", "220.814"),
          Me(O, "width", "67.377"),
          Me(O, "height", "104.707"),
          Me(O, "filterUnits", "userSpaceOnUse"),
          Me(O, "color-interpolation-filters", "sRGB"),
          Me(ee, "flood-opacity", "0"),
          Me(ee, "result", "BackgroundImageFix"),
          Me(te, "in", "SourceAlpha"),
          Me(te, "type", "matrix"),
          Me(te, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(te, "result", "hardAlpha"),
          Me(re, "dy", "4"),
          Me(ie, "stdDeviation", "2"),
          Me(ne, "in2", "hardAlpha"),
          Me(ne, "operator", "out"),
          Me(ae, "type", "matrix"),
          Me(ae, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(oe, "mode", "normal"),
          Me(oe, "in2", "BackgroundImageFix"),
          Me(oe, "result", "effect1_dropShadow_30160_43311"),
          Me(le, "mode", "normal"),
          Me(le, "in", "SourceGraphic"),
          Me(le, "in2", "effect1_dropShadow_30160_43311"),
          Me(le, "result", "shape"),
          Me(K, "id", "filter2_d_30160_43311"),
          Me(K, "x", "264"),
          Me(K, "y", "64"),
          Me(K, "width", "54"),
          Me(K, "height", "54"),
          Me(K, "filterUnits", "userSpaceOnUse"),
          Me(K, "color-interpolation-filters", "sRGB"),
          Me(ce, "flood-opacity", "0"),
          Me(ce, "result", "BackgroundImageFix"),
          Me(de, "in", "SourceAlpha"),
          Me(de, "type", "matrix"),
          Me(de, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(de, "result", "hardAlpha"),
          Me(ue, "dy", "2.7185"),
          Me(fe, "stdDeviation", "1.35925"),
          Me(he, "in2", "hardAlpha"),
          Me(he, "operator", "out"),
          Me(pe, "type", "matrix"),
          Me(pe, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(ve, "mode", "normal"),
          Me(ve, "in2", "BackgroundImageFix"),
          Me(ve, "result", "effect1_dropShadow_30160_43311"),
          Me(ye, "mode", "normal"),
          Me(ye, "in", "SourceGraphic"),
          Me(ye, "in2", "effect1_dropShadow_30160_43311"),
          Me(ye, "result", "shape"),
          Me(se, "id", "filter3_d_30160_43311"),
          Me(se, "x", "226.282"),
          Me(se, "y", "84.7373"),
          Me(se, "width", "36.6987"),
          Me(se, "height", "36.6997"),
          Me(se, "filterUnits", "userSpaceOnUse"),
          Me(se, "color-interpolation-filters", "sRGB"),
          Me(xe, "width", "112"),
          Me(xe, "height", "149"),
          Me(xe, "fill", "white"),
          Me(xe, "transform", "translate(132 94)"),
          Me(we, "id", "clip0_30160_43311"),
          Me($e, "width", "12.9129"),
          Me($e, "height", "12.9129"),
          Me($e, "fill", "white"),
          Me($e, "transform", "translate(237.836 94.0732)"),
          Me(be, "id", "clip1_30160_43311"),
          Me(ke, "width", "12.9129"),
          Me(ke, "height", "12.9129"),
          Me(ke, "fill", "white"),
          Me(ke, "transform", "translate(237.836 93.3936)"),
          Me(Ee, "id", "clip2_30160_43311"),
          Me(t, "class", "or-icon-tutorial-slide-articles svelte-x517q7"),
          Me(t, "width", "394"),
          Me(t, "height", "280"),
          Me(t, "viewBox", "0 0 394 280"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, U) {
        (_e(e, t, U),
          ge(t, r),
          ge(r, i),
          ge(i, n),
          ge(r, a),
          ge(r, o),
          ge(r, l),
          ge(l, s),
          ge(l, c),
          ge(l, d),
          ge(l, u),
          ge(l, f),
          ge(l, h),
          ge(l, p),
          ge(l, g),
          ge(l, _),
          ge(l, m),
          ge(l, v),
          ge(l, y),
          ge(l, C),
          ge(l, w),
          ge(l, x),
          ge(r, b),
          ge(b, $),
          ge(b, E),
          ge(b, k),
          ge(t, M),
          ge(M, L),
          ge(L, D),
          ge(L, S),
          ge(L, T),
          ge(L, A),
          ge(L, B),
          ge(L, V),
          ge(L, I),
          ge(L, P),
          ge(M, O),
          ge(O, F),
          ge(O, j),
          ge(O, H),
          ge(O, z),
          ge(O, Y),
          ge(O, N),
          ge(O, Z),
          ge(O, q),
          ge(O, R),
          ge(O, G),
          ge(O, W),
          ge(O, X),
          ge(O, J),
          ge(O, Q),
          ge(M, K),
          ge(K, ee),
          ge(K, te),
          ge(K, re),
          ge(K, ie),
          ge(K, ne),
          ge(K, ae),
          ge(K, oe),
          ge(K, le),
          ge(M, se),
          ge(se, ce),
          ge(se, de),
          ge(se, ue),
          ge(se, fe),
          ge(se, he),
          ge(se, pe),
          ge(se, ve),
          ge(se, ye),
          ge(M, we),
          ge(we, xe),
          ge(M, be),
          ge(be, $e),
          ge(M, Ee),
          ge(Ee, ke));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Gd(e) {
    return [];
  }
  class Wd extends gt {
    constructor(e) {
      (super(), pt(this, e, Gd, Rd, J, {}));
    }
  }
  function Xd(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w,
      x,
      b,
      $,
      E,
      k,
      M,
      L,
      D,
      S,
      T,
      A,
      B,
      V,
      I,
      P,
      O,
      F,
      j,
      H,
      z,
      Y,
      N,
      Z,
      q,
      R,
      G,
      W,
      X,
      J,
      Q,
      K,
      ee,
      te,
      re,
      ie,
      ne,
      ae,
      oe,
      le,
      se,
      ce,
      de,
      ue,
      fe,
      he,
      pe,
      ve,
      ye,
      we,
      xe,
      be,
      $e,
      Ee,
      ke,
      De,
      Se,
      Te,
      Be,
      Ve,
      Ie,
      Pe,
      Oe,
      Fe,
      je,
      He,
      ze,
      Ye,
      Ne,
      Ze,
      qe,
      Ue,
      Re,
      Ge,
      We,
      Xe,
      Je,
      Qe,
      Ke,
      et,
      tt,
      rt,
      it,
      nt,
      at,
      ot,
      lt,
      st,
      ct,
      dt,
      ut,
      ft,
      ht,
      pt,
      gt,
      _t,
      mt,
      vt,
      yt,
      Ct,
      wt,
      xt,
      bt,
      $t,
      Et,
      kt,
      Mt,
      Lt,
      Dt,
      St,
      Tt,
      At,
      Bt;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("g")),
          (i = Ce("g")),
          (n = Ce("rect")),
          (a = Ce("rect")),
          (o = Ce("rect")),
          (l = Ce("rect")),
          (s = Ce("rect")),
          (c = Ce("rect")),
          (d = Ce("rect")),
          (u = Ce("rect")),
          (f = Ce("path")),
          (h = Ce("g")),
          (p = Ce("rect")),
          (g = Ce("g")),
          (_ = Ce("rect")),
          (m = Ce("g")),
          (v = Ce("rect")),
          (y = Ce("g")),
          (C = Ce("rect")),
          (w = Ce("g")),
          (x = Ce("rect")),
          (b = Ce("g")),
          ($ = Ce("rect")),
          (E = Ce("g")),
          (k = Ce("rect")),
          (M = Ce("g")),
          (L = Ce("path")),
          (D = Ce("rect")),
          (S = Ce("rect")),
          (T = Ce("rect")),
          (A = Ce("rect")),
          (B = Ce("rect")),
          (V = Ce("rect")),
          (I = Ce("rect")),
          (P = Ce("rect")),
          (O = Ce("defs")),
          (F = Ce("filter")),
          (j = Ce("feFlood")),
          (H = Ce("feColorMatrix")),
          (z = Ce("feOffset")),
          (Y = Ce("feGaussianBlur")),
          (N = Ce("feComposite")),
          (Z = Ce("feColorMatrix")),
          (q = Ce("feBlend")),
          (R = Ce("feBlend")),
          (G = Ce("filter")),
          (W = Ce("feFlood")),
          (X = Ce("feBlend")),
          (J = Ce("feColorMatrix")),
          (Q = Ce("feOffset")),
          (K = Ce("feGaussianBlur")),
          (ee = Ce("feComposite")),
          (te = Ce("feColorMatrix")),
          (re = Ce("feBlend")),
          (ie = Ce("feColorMatrix")),
          (ne = Ce("feOffset")),
          (ae = Ce("feGaussianBlur")),
          (oe = Ce("feComposite")),
          (le = Ce("feColorMatrix")),
          (se = Ce("feBlend")),
          (ce = Ce("filter")),
          (de = Ce("feFlood")),
          (ue = Ce("feColorMatrix")),
          (fe = Ce("feOffset")),
          (he = Ce("feGaussianBlur")),
          (pe = Ce("feComposite")),
          (ve = Ce("feColorMatrix")),
          (ye = Ce("feBlend")),
          (we = Ce("feBlend")),
          (xe = Ce("filter")),
          (be = Ce("feFlood")),
          ($e = Ce("feColorMatrix")),
          (Ee = Ce("feOffset")),
          (ke = Ce("feGaussianBlur")),
          (De = Ce("feComposite")),
          (Se = Ce("feColorMatrix")),
          (Te = Ce("feBlend")),
          (Be = Ce("feBlend")),
          (Ve = Ce("filter")),
          (Ie = Ce("feFlood")),
          (Pe = Ce("feColorMatrix")),
          (Oe = Ce("feOffset")),
          (Fe = Ce("feGaussianBlur")),
          (je = Ce("feComposite")),
          (He = Ce("feColorMatrix")),
          (ze = Ce("feBlend")),
          (Ye = Ce("feBlend")),
          (Ne = Ce("filter")),
          (Ze = Ce("feFlood")),
          (qe = Ce("feColorMatrix")),
          (Ue = Ce("feOffset")),
          (Re = Ce("feGaussianBlur")),
          (Ge = Ce("feComposite")),
          (We = Ce("feColorMatrix")),
          (Xe = Ce("feBlend")),
          (Je = Ce("feBlend")),
          (Qe = Ce("filter")),
          (Ke = Ce("feFlood")),
          (et = Ce("feColorMatrix")),
          (tt = Ce("feOffset")),
          (rt = Ce("feGaussianBlur")),
          (it = Ce("feComposite")),
          (nt = Ce("feColorMatrix")),
          (at = Ce("feBlend")),
          (ot = Ce("feBlend")),
          (lt = Ce("filter")),
          (st = Ce("feFlood")),
          (ct = Ce("feColorMatrix")),
          (dt = Ce("feOffset")),
          (ut = Ce("feGaussianBlur")),
          (ft = Ce("feComposite")),
          (ht = Ce("feColorMatrix")),
          (pt = Ce("feBlend")),
          (gt = Ce("feBlend")),
          (_t = Ce("filter")),
          (mt = Ce("feFlood")),
          (vt = Ce("feColorMatrix")),
          (yt = Ce("feOffset")),
          (Ct = Ce("feGaussianBlur")),
          (wt = Ce("feComposite")),
          (xt = Ce("feColorMatrix")),
          (bt = Ce("feBlend")),
          ($t = Ce("feBlend")),
          (Et = Ce("filter")),
          (kt = Ce("feFlood")),
          (Mt = Ce("feColorMatrix")),
          (Lt = Ce("feOffset")),
          (Dt = Ce("feGaussianBlur")),
          (St = Ce("feComposite")),
          (Tt = Ce("feColorMatrix")),
          (At = Ce("feBlend")),
          (Bt = Ce("feBlend")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var U = Le(t);
        r = Ae(U, "g", { filter: !0 });
        var ge = Le(r);
        i = Ae(ge, "g", { filter: !0 });
        var _e = Le(i);
        ((n = Ae(_e, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(n).forEach(me),
          _e.forEach(me),
          (a = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(a).forEach(me),
          (o = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(o).forEach(me),
          (l = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(l).forEach(me),
          (s = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(s).forEach(me),
          (c = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(c).forEach(me),
          (d = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(d).forEach(me),
          (u = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(u).forEach(me),
          (f = Ae(ge, "path", { d: !0, fill: !0 })),
          Le(f).forEach(me),
          (h = Ae(ge, "g", { filter: !0 })));
        var Ce = Le(h);
        ((p = Ae(Ce, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(p).forEach(me),
          Ce.forEach(me),
          (g = Ae(ge, "g", { filter: !0 })));
        var Me = Le(g);
        ((_ = Ae(Me, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(_).forEach(me),
          Me.forEach(me),
          (m = Ae(ge, "g", { filter: !0 })));
        var Vt = Le(m);
        ((v = Ae(Vt, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(v).forEach(me),
          Vt.forEach(me),
          (y = Ae(ge, "g", { filter: !0 })));
        var It = Le(y);
        ((C = Ae(It, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(C).forEach(me),
          It.forEach(me),
          (w = Ae(ge, "g", { filter: !0 })));
        var Pt = Le(w);
        ((x = Ae(Pt, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(x).forEach(me),
          Pt.forEach(me),
          (b = Ae(ge, "g", { filter: !0 })));
        var Ot = Le(b);
        (($ = Ae(Ot, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le($).forEach(me),
          Ot.forEach(me),
          (E = Ae(ge, "g", { filter: !0 })));
        var Ft = Le(E);
        ((k = Ae(Ft, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(k).forEach(me),
          Ft.forEach(me),
          (M = Ae(ge, "g", { filter: !0 })));
        var jt = Le(M);
        ((L = Ae(jt, "path", { d: !0, fill: !0 })),
          Le(L).forEach(me),
          jt.forEach(me),
          (D = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(D).forEach(me),
          (S = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(S).forEach(me),
          (T = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(T).forEach(me),
          (A = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(A).forEach(me),
          (B = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(B).forEach(me),
          (V = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(V).forEach(me),
          (I = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(I).forEach(me),
          (P = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(P).forEach(me),
          ge.forEach(me),
          (O = Ae(U, "defs", {})));
        var Ht = Le(O);
        F = Ae(Ht, "filter", {
          id: !0,
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          filterUnits: !0,
          "color-interpolation-filters": !0,
        });
        var zt = Le(F);
        ((j = Ae(zt, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(j).forEach(me),
          (H = Ae(zt, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(H).forEach(me),
          (z = Ae(zt, "feOffset", { dx: !0, dy: !0 })),
          Le(z).forEach(me),
          (Y = Ae(zt, "feGaussianBlur", { stdDeviation: !0 })),
          Le(Y).forEach(me),
          (N = Ae(zt, "feComposite", { in2: !0, operator: !0 })),
          Le(N).forEach(me),
          (Z = Ae(zt, "feColorMatrix", { type: !0, values: !0 })),
          Le(Z).forEach(me),
          (q = Ae(zt, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(q).forEach(me),
          (R = Ae(zt, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(R).forEach(me),
          zt.forEach(me),
          (G = Ae(Ht, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Yt = Le(G);
        ((W = Ae(Yt, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(W).forEach(me),
          (X = Ae(Yt, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(X).forEach(me),
          (J = Ae(Yt, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(J).forEach(me),
          (Q = Ae(Yt, "feOffset", { dy: !0 })),
          Le(Q).forEach(me),
          (K = Ae(Yt, "feGaussianBlur", { stdDeviation: !0 })),
          Le(K).forEach(me),
          (ee = Ae(Yt, "feComposite", {
            in2: !0,
            operator: !0,
            k2: !0,
            k3: !0,
          })),
          Le(ee).forEach(me),
          (te = Ae(Yt, "feColorMatrix", { type: !0, values: !0 })),
          Le(te).forEach(me),
          (re = Ae(Yt, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(re).forEach(me),
          (ie = Ae(Yt, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(ie).forEach(me),
          (ne = Ae(Yt, "feOffset", { dy: !0 })),
          Le(ne).forEach(me),
          (ae = Ae(Yt, "feGaussianBlur", { stdDeviation: !0 })),
          Le(ae).forEach(me),
          (oe = Ae(Yt, "feComposite", {
            in2: !0,
            operator: !0,
            k2: !0,
            k3: !0,
          })),
          Le(oe).forEach(me),
          (le = Ae(Yt, "feColorMatrix", { type: !0, values: !0 })),
          Le(le).forEach(me),
          (se = Ae(Yt, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(se).forEach(me),
          Yt.forEach(me),
          (ce = Ae(Ht, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Nt = Le(ce);
        ((de = Ae(Nt, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(de).forEach(me),
          (ue = Ae(Nt, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(ue).forEach(me),
          (fe = Ae(Nt, "feOffset", { dy: !0 })),
          Le(fe).forEach(me),
          (he = Ae(Nt, "feGaussianBlur", { stdDeviation: !0 })),
          Le(he).forEach(me),
          (pe = Ae(Nt, "feComposite", { in2: !0, operator: !0 })),
          Le(pe).forEach(me),
          (ve = Ae(Nt, "feColorMatrix", { type: !0, values: !0 })),
          Le(ve).forEach(me),
          (ye = Ae(Nt, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(ye).forEach(me),
          (we = Ae(Nt, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(we).forEach(me),
          Nt.forEach(me),
          (xe = Ae(Ht, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Zt = Le(xe);
        ((be = Ae(Zt, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(be).forEach(me),
          ($e = Ae(Zt, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le($e).forEach(me),
          (Ee = Ae(Zt, "feOffset", { dy: !0 })),
          Le(Ee).forEach(me),
          (ke = Ae(Zt, "feGaussianBlur", { stdDeviation: !0 })),
          Le(ke).forEach(me),
          (De = Ae(Zt, "feComposite", { in2: !0, operator: !0 })),
          Le(De).forEach(me),
          (Se = Ae(Zt, "feColorMatrix", { type: !0, values: !0 })),
          Le(Se).forEach(me),
          (Te = Ae(Zt, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(Te).forEach(me),
          (Be = Ae(Zt, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(Be).forEach(me),
          Zt.forEach(me),
          (Ve = Ae(Ht, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var qt = Le(Ve);
        ((Ie = Ae(qt, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(Ie).forEach(me),
          (Pe = Ae(qt, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(Pe).forEach(me),
          (Oe = Ae(qt, "feOffset", { dy: !0 })),
          Le(Oe).forEach(me),
          (Fe = Ae(qt, "feGaussianBlur", { stdDeviation: !0 })),
          Le(Fe).forEach(me),
          (je = Ae(qt, "feComposite", { in2: !0, operator: !0 })),
          Le(je).forEach(me),
          (He = Ae(qt, "feColorMatrix", { type: !0, values: !0 })),
          Le(He).forEach(me),
          (ze = Ae(qt, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(ze).forEach(me),
          (Ye = Ae(qt, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(Ye).forEach(me),
          qt.forEach(me),
          (Ne = Ae(Ht, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Ut = Le(Ne);
        ((Ze = Ae(Ut, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(Ze).forEach(me),
          (qe = Ae(Ut, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(qe).forEach(me),
          (Ue = Ae(Ut, "feOffset", { dy: !0 })),
          Le(Ue).forEach(me),
          (Re = Ae(Ut, "feGaussianBlur", { stdDeviation: !0 })),
          Le(Re).forEach(me),
          (Ge = Ae(Ut, "feComposite", { in2: !0, operator: !0 })),
          Le(Ge).forEach(me),
          (We = Ae(Ut, "feColorMatrix", { type: !0, values: !0 })),
          Le(We).forEach(me),
          (Xe = Ae(Ut, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(Xe).forEach(me),
          (Je = Ae(Ut, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(Je).forEach(me),
          Ut.forEach(me),
          (Qe = Ae(Ht, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Rt = Le(Qe);
        ((Ke = Ae(Rt, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(Ke).forEach(me),
          (et = Ae(Rt, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(et).forEach(me),
          (tt = Ae(Rt, "feOffset", { dy: !0 })),
          Le(tt).forEach(me),
          (rt = Ae(Rt, "feGaussianBlur", { stdDeviation: !0 })),
          Le(rt).forEach(me),
          (it = Ae(Rt, "feComposite", { in2: !0, operator: !0 })),
          Le(it).forEach(me),
          (nt = Ae(Rt, "feColorMatrix", { type: !0, values: !0 })),
          Le(nt).forEach(me),
          (at = Ae(Rt, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(at).forEach(me),
          (ot = Ae(Rt, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(ot).forEach(me),
          Rt.forEach(me),
          (lt = Ae(Ht, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Gt = Le(lt);
        ((st = Ae(Gt, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(st).forEach(me),
          (ct = Ae(Gt, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(ct).forEach(me),
          (dt = Ae(Gt, "feOffset", { dy: !0 })),
          Le(dt).forEach(me),
          (ut = Ae(Gt, "feGaussianBlur", { stdDeviation: !0 })),
          Le(ut).forEach(me),
          (ft = Ae(Gt, "feComposite", { in2: !0, operator: !0 })),
          Le(ft).forEach(me),
          (ht = Ae(Gt, "feColorMatrix", { type: !0, values: !0 })),
          Le(ht).forEach(me),
          (pt = Ae(Gt, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(pt).forEach(me),
          (gt = Ae(Gt, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(gt).forEach(me),
          Gt.forEach(me),
          (_t = Ae(Ht, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Wt = Le(_t);
        ((mt = Ae(Wt, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(mt).forEach(me),
          (vt = Ae(Wt, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(vt).forEach(me),
          (yt = Ae(Wt, "feOffset", { dy: !0 })),
          Le(yt).forEach(me),
          (Ct = Ae(Wt, "feGaussianBlur", { stdDeviation: !0 })),
          Le(Ct).forEach(me),
          (wt = Ae(Wt, "feComposite", { in2: !0, operator: !0 })),
          Le(wt).forEach(me),
          (xt = Ae(Wt, "feColorMatrix", { type: !0, values: !0 })),
          Le(xt).forEach(me),
          (bt = Ae(Wt, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(bt).forEach(me),
          ($t = Ae(Wt, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le($t).forEach(me),
          Wt.forEach(me),
          (Et = Ae(Ht, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Xt = Le(Et);
        ((kt = Ae(Xt, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(kt).forEach(me),
          (Mt = Ae(Xt, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(Mt).forEach(me),
          (Lt = Ae(Xt, "feOffset", { dy: !0 })),
          Le(Lt).forEach(me),
          (Dt = Ae(Xt, "feGaussianBlur", { stdDeviation: !0 })),
          Le(Dt).forEach(me),
          (St = Ae(Xt, "feComposite", { in2: !0, operator: !0 })),
          Le(St).forEach(me),
          (Tt = Ae(Xt, "feColorMatrix", { type: !0, values: !0 })),
          Le(Tt).forEach(me),
          (At = Ae(Xt, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(At).forEach(me),
          (Bt = Ae(Xt, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(Bt).forEach(me),
          Xt.forEach(me),
          Ht.forEach(me),
          U.forEach(me),
          this.h());
      },
      h() {
        (Me(n, "x", "160.9"),
          Me(n, "y", "242.666"),
          Me(n, "width", "67.3765"),
          Me(n, "height", "67.3765"),
          Me(n, "rx", "10.9259"),
          Me(n, "fill", "white"),
          Me(i, "filter", "url(#filter1_ii_30160_42560)"),
          Me(a, "x", "48"),
          Me(a, "y", "46"),
          Me(a, "width", "295"),
          Me(a, "height", "207.593"),
          Me(a, "rx", "10.9259"),
          Me(a, "fill", "white"),
          Me(o, "x", "58.0156"),
          Me(o, "y", "55.9189"),
          Me(o, "width", "273.148"),
          Me(o, "height", "187.686"),
          Me(o, "rx", "2.73148"),
          Me(o, "fill", "#E5EBF1"),
          Me(l, "x", "65.3008"),
          Me(l, "y", "202.405"),
          Me(l, "width", "42.7932"),
          Me(l, "height", "24.4144"),
          Me(l, "rx", "2.73148"),
          Me(l, "fill", "#C8D7DE"),
          Me(s, "x", "111.736"),
          Me(s, "y", "202.405"),
          Me(s, "width", "42.7932"),
          Me(s, "height", "24.4144"),
          Me(s, "rx", "2.73148"),
          Me(s, "fill", "#C8D7DE"),
          Me(c, "x", "158.172"),
          Me(c, "y", "202.405"),
          Me(c, "width", "42.7932"),
          Me(c, "height", "24.4144"),
          Me(c, "rx", "2.73148"),
          Me(c, "fill", "#C8D7DE"),
          Me(d, "x", "204.605"),
          Me(d, "y", "202.405"),
          Me(d, "width", "42.7932"),
          Me(d, "height", "24.4144"),
          Me(d, "rx", "2.73148"),
          Me(d, "fill", "#C8D7DE"),
          Me(u, "x", "252.863"),
          Me(u, "y", "202.405"),
          Me(u, "width", "42.7932"),
          Me(u, "height", "24.4144"),
          Me(u, "rx", "2.73148"),
          Me(u, "fill", "#C8D7DE"),
          Me(
            f,
            "d",
            "M299.297 205.137C299.297 203.628 300.52 202.405 302.028 202.405H331.164V226.82H302.028C300.52 226.82 299.297 225.597 299.297 224.088V205.137Z",
          ),
          Me(f, "fill", "#C8D7DE"),
          Me(p, "x", "65.2988"),
          Me(p, "y", "231.741"),
          Me(p, "width", "30.9568"),
          Me(p, "height", "8.19444"),
          Me(p, "rx", "2.73148"),
          Me(p, "fill", "white"),
          Me(h, "filter", "url(#filter2_d_30160_42560)"),
          Me(_, "x", "99.8984"),
          Me(_, "y", "231.741"),
          Me(_, "width", "24.5833"),
          Me(_, "height", "8.19444"),
          Me(_, "rx", "2.73148"),
          Me(_, "fill", "white"),
          Me(g, "filter", "url(#filter3_d_30160_42560)"),
          Me(v, "x", "128.123"),
          Me(v, "y", "231.741"),
          Me(v, "width", "34.5988"),
          Me(v, "height", "8.19444"),
          Me(v, "rx", "2.73148"),
          Me(v, "fill", "white"),
          Me(m, "filter", "url(#filter4_d_30160_42560)"),
          Me(C, "x", "166.363"),
          Me(C, "y", "231.741"),
          Me(C, "width", "32.7778"),
          Me(C, "height", "8.19444"),
          Me(C, "rx", "2.73148"),
          Me(C, "fill", "white"),
          Me(y, "filter", "url(#filter5_d_30160_42560)"),
          Me(x, "x", "202.783"),
          Me(x, "y", "231.741"),
          Me(x, "width", "33.6883"),
          Me(x, "height", "8.19444"),
          Me(x, "rx", "2.73148"),
          Me(x, "fill", "white"),
          Me(w, "filter", "url(#filter6_d_30160_42560)"),
          Me($, "x", "240.113"),
          Me($, "y", "231.741"),
          Me($, "width", "33.6883"),
          Me($, "height", "8.19444"),
          Me($, "rx", "2.73148"),
          Me($, "fill", "white"),
          Me(b, "filter", "url(#filter7_d_30160_42560)"),
          Me(k, "x", "277.445"),
          Me(k, "y", "231.741"),
          Me(k, "width", "19.1204"),
          Me(k, "height", "8.19444"),
          Me(k, "rx", "2.73148"),
          Me(k, "fill", "white"),
          Me(E, "filter", "url(#filter8_d_30160_42560)"),
          Me(
            L,
            "d",
            "M300.207 234.473C300.207 232.964 301.43 231.741 302.939 231.741H331.164V239.936H302.939C301.43 239.936 300.207 238.713 300.207 237.204V234.473Z",
          ),
          Me(L, "fill", "white"),
          Me(M, "filter", "url(#filter9_d_30160_42560)"),
          Me(D, "x", "68.0312"),
          Me(D, "y", "234.473"),
          Me(D, "width", "25.4938"),
          Me(D, "height", "2.73148"),
          Me(D, "rx", "1.36574"),
          Me(D, "fill", "#C4CFD9"),
          Me(S, "x", "102.629"),
          Me(S, "y", "234.473"),
          Me(S, "width", "19.1204"),
          Me(S, "height", "2.73148"),
          Me(S, "rx", "1.36574"),
          Me(S, "fill", "#C4CFD9"),
          Me(T, "x", "130.855"),
          Me(T, "y", "234.473"),
          Me(T, "width", "29.1358"),
          Me(T, "height", "2.73148"),
          Me(T, "rx", "1.36574"),
          Me(T, "fill", "#C4CFD9"),
          Me(A, "x", "169.096"),
          Me(A, "y", "234.473"),
          Me(A, "width", "27.3148"),
          Me(A, "height", "2.73148"),
          Me(A, "rx", "1.36574"),
          Me(A, "fill", "#C4CFD9"),
          Me(B, "x", "205.516"),
          Me(B, "y", "234.473"),
          Me(B, "width", "27.3148"),
          Me(B, "height", "2.73148"),
          Me(B, "rx", "1.36574"),
          Me(B, "fill", "#C4CFD9"),
          Me(V, "x", "242.846"),
          Me(V, "y", "234.473"),
          Me(V, "width", "27.3148"),
          Me(V, "height", "2.73148"),
          Me(V, "rx", "1.36574"),
          Me(V, "fill", "#C4CFD9"),
          Me(I, "x", "280.176"),
          Me(I, "y", "234.473"),
          Me(I, "width", "13.6574"),
          Me(I, "height", "2.73148"),
          Me(I, "rx", "1.36574"),
          Me(I, "fill", "#C4CFD9"),
          Me(P, "x", "302.938"),
          Me(P, "y", "234.473"),
          Me(P, "width", "26.4043"),
          Me(P, "height", "2.73148"),
          Me(P, "rx", "1.36574"),
          Me(P, "fill", "#C4CFD9"),
          Me(r, "filter", "url(#filter0_d_30160_42560)"),
          Me(j, "flood-opacity", "0"),
          Me(j, "result", "BackgroundImageFix"),
          Me(H, "in", "SourceAlpha"),
          Me(H, "type", "matrix"),
          Me(H, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(H, "result", "hardAlpha"),
          Me(z, "dx", "1.82099"),
          Me(z, "dy", "3.64198"),
          Me(Y, "stdDeviation", "24.5833"),
          Me(N, "in2", "hardAlpha"),
          Me(N, "operator", "out"),
          Me(Z, "type", "matrix"),
          Me(Z, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.45 0"),
          Me(q, "mode", "normal"),
          Me(q, "in2", "BackgroundImageFix"),
          Me(q, "result", "effect1_dropShadow_30160_42560"),
          Me(R, "mode", "normal"),
          Me(R, "in", "SourceGraphic"),
          Me(R, "in2", "effect1_dropShadow_30160_42560"),
          Me(R, "result", "shape"),
          Me(F, "id", "filter0_d_30160_42560"),
          Me(F, "x", "0.654323"),
          Me(F, "y", "0.475311"),
          Me(F, "width", "393.333"),
          Me(F, "height", "362.376"),
          Me(F, "filterUnits", "userSpaceOnUse"),
          Me(F, "color-interpolation-filters", "sRGB"),
          Me(W, "flood-opacity", "0"),
          Me(W, "result", "BackgroundImageFix"),
          Me(X, "mode", "normal"),
          Me(X, "in", "SourceGraphic"),
          Me(X, "in2", "BackgroundImageFix"),
          Me(X, "result", "shape"),
          Me(J, "in", "SourceAlpha"),
          Me(J, "type", "matrix"),
          Me(J, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(J, "result", "hardAlpha"),
          Me(Q, "dy", "15.4784"),
          Me(K, "stdDeviation", "10.9259"),
          Me(ee, "in2", "hardAlpha"),
          Me(ee, "operator", "arithmetic"),
          Me(ee, "k2", "-1"),
          Me(ee, "k3", "1"),
          Me(te, "type", "matrix"),
          Me(te, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"),
          Me(re, "mode", "normal"),
          Me(re, "in2", "shape"),
          Me(re, "result", "effect1_innerShadow_30160_42560"),
          Me(ie, "in", "SourceAlpha"),
          Me(ie, "type", "matrix"),
          Me(ie, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(ie, "result", "hardAlpha"),
          Me(ne, "dy", "-33.6883"),
          Me(ae, "stdDeviation", "10.9259"),
          Me(oe, "in2", "hardAlpha"),
          Me(oe, "operator", "arithmetic"),
          Me(oe, "k2", "-1"),
          Me(oe, "k3", "1"),
          Me(le, "type", "matrix"),
          Me(le, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.02 0"),
          Me(se, "mode", "normal"),
          Me(se, "in2", "effect1_innerShadow_30160_42560"),
          Me(se, "result", "effect2_innerShadow_30160_42560"),
          Me(G, "id", "filter1_ii_30160_42560"),
          Me(G, "x", "160.9"),
          Me(G, "y", "220.814"),
          Me(G, "width", "67.377"),
          Me(G, "height", "104.707"),
          Me(G, "filterUnits", "userSpaceOnUse"),
          Me(G, "color-interpolation-filters", "sRGB"),
          Me(de, "flood-opacity", "0"),
          Me(de, "result", "BackgroundImageFix"),
          Me(ue, "in", "SourceAlpha"),
          Me(ue, "type", "matrix"),
          Me(ue, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(ue, "result", "hardAlpha"),
          Me(fe, "dy", "2"),
          Me(he, "stdDeviation", "2"),
          Me(pe, "in2", "hardAlpha"),
          Me(pe, "operator", "out"),
          Me(ve, "type", "matrix"),
          Me(ve, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(ye, "mode", "normal"),
          Me(ye, "in2", "BackgroundImageFix"),
          Me(ye, "result", "effect1_dropShadow_30160_42560"),
          Me(we, "mode", "normal"),
          Me(we, "in", "SourceGraphic"),
          Me(we, "in2", "effect1_dropShadow_30160_42560"),
          Me(we, "result", "shape"),
          Me(ce, "id", "filter2_d_30160_42560"),
          Me(ce, "x", "61.2988"),
          Me(ce, "y", "229.741"),
          Me(ce, "width", "38.957"),
          Me(ce, "height", "16.1943"),
          Me(ce, "filterUnits", "userSpaceOnUse"),
          Me(ce, "color-interpolation-filters", "sRGB"),
          Me(be, "flood-opacity", "0"),
          Me(be, "result", "BackgroundImageFix"),
          Me($e, "in", "SourceAlpha"),
          Me($e, "type", "matrix"),
          Me($e, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me($e, "result", "hardAlpha"),
          Me(Ee, "dy", "2"),
          Me(ke, "stdDeviation", "2"),
          Me(De, "in2", "hardAlpha"),
          Me(De, "operator", "out"),
          Me(Se, "type", "matrix"),
          Me(Se, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(Te, "mode", "normal"),
          Me(Te, "in2", "BackgroundImageFix"),
          Me(Te, "result", "effect1_dropShadow_30160_42560"),
          Me(Be, "mode", "normal"),
          Me(Be, "in", "SourceGraphic"),
          Me(Be, "in2", "effect1_dropShadow_30160_42560"),
          Me(Be, "result", "shape"),
          Me(xe, "id", "filter3_d_30160_42560"),
          Me(xe, "x", "95.8984"),
          Me(xe, "y", "229.741"),
          Me(xe, "width", "32.584"),
          Me(xe, "height", "16.1943"),
          Me(xe, "filterUnits", "userSpaceOnUse"),
          Me(xe, "color-interpolation-filters", "sRGB"),
          Me(Ie, "flood-opacity", "0"),
          Me(Ie, "result", "BackgroundImageFix"),
          Me(Pe, "in", "SourceAlpha"),
          Me(Pe, "type", "matrix"),
          Me(Pe, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(Pe, "result", "hardAlpha"),
          Me(Oe, "dy", "2"),
          Me(Fe, "stdDeviation", "2"),
          Me(je, "in2", "hardAlpha"),
          Me(je, "operator", "out"),
          Me(He, "type", "matrix"),
          Me(He, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(ze, "mode", "normal"),
          Me(ze, "in2", "BackgroundImageFix"),
          Me(ze, "result", "effect1_dropShadow_30160_42560"),
          Me(Ye, "mode", "normal"),
          Me(Ye, "in", "SourceGraphic"),
          Me(Ye, "in2", "effect1_dropShadow_30160_42560"),
          Me(Ye, "result", "shape"),
          Me(Ve, "id", "filter4_d_30160_42560"),
          Me(Ve, "x", "124.123"),
          Me(Ve, "y", "229.741"),
          Me(Ve, "width", "42.5996"),
          Me(Ve, "height", "16.1943"),
          Me(Ve, "filterUnits", "userSpaceOnUse"),
          Me(Ve, "color-interpolation-filters", "sRGB"),
          Me(Ze, "flood-opacity", "0"),
          Me(Ze, "result", "BackgroundImageFix"),
          Me(qe, "in", "SourceAlpha"),
          Me(qe, "type", "matrix"),
          Me(qe, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(qe, "result", "hardAlpha"),
          Me(Ue, "dy", "2"),
          Me(Re, "stdDeviation", "2"),
          Me(Ge, "in2", "hardAlpha"),
          Me(Ge, "operator", "out"),
          Me(We, "type", "matrix"),
          Me(We, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(Xe, "mode", "normal"),
          Me(Xe, "in2", "BackgroundImageFix"),
          Me(Xe, "result", "effect1_dropShadow_30160_42560"),
          Me(Je, "mode", "normal"),
          Me(Je, "in", "SourceGraphic"),
          Me(Je, "in2", "effect1_dropShadow_30160_42560"),
          Me(Je, "result", "shape"),
          Me(Ne, "id", "filter5_d_30160_42560"),
          Me(Ne, "x", "162.363"),
          Me(Ne, "y", "229.741"),
          Me(Ne, "width", "40.7773"),
          Me(Ne, "height", "16.1943"),
          Me(Ne, "filterUnits", "userSpaceOnUse"),
          Me(Ne, "color-interpolation-filters", "sRGB"),
          Me(Ke, "flood-opacity", "0"),
          Me(Ke, "result", "BackgroundImageFix"),
          Me(et, "in", "SourceAlpha"),
          Me(et, "type", "matrix"),
          Me(et, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(et, "result", "hardAlpha"),
          Me(tt, "dy", "2"),
          Me(rt, "stdDeviation", "2"),
          Me(it, "in2", "hardAlpha"),
          Me(it, "operator", "out"),
          Me(nt, "type", "matrix"),
          Me(nt, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(at, "mode", "normal"),
          Me(at, "in2", "BackgroundImageFix"),
          Me(at, "result", "effect1_dropShadow_30160_42560"),
          Me(ot, "mode", "normal"),
          Me(ot, "in", "SourceGraphic"),
          Me(ot, "in2", "effect1_dropShadow_30160_42560"),
          Me(ot, "result", "shape"),
          Me(Qe, "id", "filter6_d_30160_42560"),
          Me(Qe, "x", "198.783"),
          Me(Qe, "y", "229.741"),
          Me(Qe, "width", "41.6875"),
          Me(Qe, "height", "16.1943"),
          Me(Qe, "filterUnits", "userSpaceOnUse"),
          Me(Qe, "color-interpolation-filters", "sRGB"),
          Me(st, "flood-opacity", "0"),
          Me(st, "result", "BackgroundImageFix"),
          Me(ct, "in", "SourceAlpha"),
          Me(ct, "type", "matrix"),
          Me(ct, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(ct, "result", "hardAlpha"),
          Me(dt, "dy", "2"),
          Me(ut, "stdDeviation", "2"),
          Me(ft, "in2", "hardAlpha"),
          Me(ft, "operator", "out"),
          Me(ht, "type", "matrix"),
          Me(ht, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(pt, "mode", "normal"),
          Me(pt, "in2", "BackgroundImageFix"),
          Me(pt, "result", "effect1_dropShadow_30160_42560"),
          Me(gt, "mode", "normal"),
          Me(gt, "in", "SourceGraphic"),
          Me(gt, "in2", "effect1_dropShadow_30160_42560"),
          Me(gt, "result", "shape"),
          Me(lt, "id", "filter7_d_30160_42560"),
          Me(lt, "x", "236.113"),
          Me(lt, "y", "229.741"),
          Me(lt, "width", "41.6875"),
          Me(lt, "height", "16.1943"),
          Me(lt, "filterUnits", "userSpaceOnUse"),
          Me(lt, "color-interpolation-filters", "sRGB"),
          Me(mt, "flood-opacity", "0"),
          Me(mt, "result", "BackgroundImageFix"),
          Me(vt, "in", "SourceAlpha"),
          Me(vt, "type", "matrix"),
          Me(vt, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(vt, "result", "hardAlpha"),
          Me(yt, "dy", "2"),
          Me(Ct, "stdDeviation", "2"),
          Me(wt, "in2", "hardAlpha"),
          Me(wt, "operator", "out"),
          Me(xt, "type", "matrix"),
          Me(xt, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(bt, "mode", "normal"),
          Me(bt, "in2", "BackgroundImageFix"),
          Me(bt, "result", "effect1_dropShadow_30160_42560"),
          Me($t, "mode", "normal"),
          Me($t, "in", "SourceGraphic"),
          Me($t, "in2", "effect1_dropShadow_30160_42560"),
          Me($t, "result", "shape"),
          Me(_t, "id", "filter8_d_30160_42560"),
          Me(_t, "x", "273.445"),
          Me(_t, "y", "229.741"),
          Me(_t, "width", "27.1211"),
          Me(_t, "height", "16.1943"),
          Me(_t, "filterUnits", "userSpaceOnUse"),
          Me(_t, "color-interpolation-filters", "sRGB"),
          Me(kt, "flood-opacity", "0"),
          Me(kt, "result", "BackgroundImageFix"),
          Me(Mt, "in", "SourceAlpha"),
          Me(Mt, "type", "matrix"),
          Me(Mt, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(Mt, "result", "hardAlpha"),
          Me(Lt, "dy", "2"),
          Me(Dt, "stdDeviation", "2"),
          Me(St, "in2", "hardAlpha"),
          Me(St, "operator", "out"),
          Me(Tt, "type", "matrix"),
          Me(Tt, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(At, "mode", "normal"),
          Me(At, "in2", "BackgroundImageFix"),
          Me(At, "result", "effect1_dropShadow_30160_42560"),
          Me(Bt, "mode", "normal"),
          Me(Bt, "in", "SourceGraphic"),
          Me(Bt, "in2", "effect1_dropShadow_30160_42560"),
          Me(Bt, "result", "shape"),
          Me(Et, "id", "filter9_d_30160_42560"),
          Me(Et, "x", "296.207"),
          Me(Et, "y", "229.741"),
          Me(Et, "width", "38.957"),
          Me(Et, "height", "16.1943"),
          Me(Et, "filterUnits", "userSpaceOnUse"),
          Me(Et, "color-interpolation-filters", "sRGB"),
          Me(t, "class", "or-icon-tutorial-slide-navigate svelte-1wlllu7"),
          Me(t, "width", "394"),
          Me(t, "height", "280"),
          Me(t, "viewBox", "0 0 394 280"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, U) {
        (_e(e, t, U),
          ge(t, r),
          ge(r, i),
          ge(i, n),
          ge(r, a),
          ge(r, o),
          ge(r, l),
          ge(r, s),
          ge(r, c),
          ge(r, d),
          ge(r, u),
          ge(r, f),
          ge(r, h),
          ge(h, p),
          ge(r, g),
          ge(g, _),
          ge(r, m),
          ge(m, v),
          ge(r, y),
          ge(y, C),
          ge(r, w),
          ge(w, x),
          ge(r, b),
          ge(b, $),
          ge(r, E),
          ge(E, k),
          ge(r, M),
          ge(M, L),
          ge(r, D),
          ge(r, S),
          ge(r, T),
          ge(r, A),
          ge(r, B),
          ge(r, V),
          ge(r, I),
          ge(r, P),
          ge(t, O),
          ge(O, F),
          ge(F, j),
          ge(F, H),
          ge(F, z),
          ge(F, Y),
          ge(F, N),
          ge(F, Z),
          ge(F, q),
          ge(F, R),
          ge(O, G),
          ge(G, W),
          ge(G, X),
          ge(G, J),
          ge(G, Q),
          ge(G, K),
          ge(G, ee),
          ge(G, te),
          ge(G, re),
          ge(G, ie),
          ge(G, ne),
          ge(G, ae),
          ge(G, oe),
          ge(G, le),
          ge(G, se),
          ge(O, ce),
          ge(ce, de),
          ge(ce, ue),
          ge(ce, fe),
          ge(ce, he),
          ge(ce, pe),
          ge(ce, ve),
          ge(ce, ye),
          ge(ce, we),
          ge(O, xe),
          ge(xe, be),
          ge(xe, $e),
          ge(xe, Ee),
          ge(xe, ke),
          ge(xe, De),
          ge(xe, Se),
          ge(xe, Te),
          ge(xe, Be),
          ge(O, Ve),
          ge(Ve, Ie),
          ge(Ve, Pe),
          ge(Ve, Oe),
          ge(Ve, Fe),
          ge(Ve, je),
          ge(Ve, He),
          ge(Ve, ze),
          ge(Ve, Ye),
          ge(O, Ne),
          ge(Ne, Ze),
          ge(Ne, qe),
          ge(Ne, Ue),
          ge(Ne, Re),
          ge(Ne, Ge),
          ge(Ne, We),
          ge(Ne, Xe),
          ge(Ne, Je),
          ge(O, Qe),
          ge(Qe, Ke),
          ge(Qe, et),
          ge(Qe, tt),
          ge(Qe, rt),
          ge(Qe, it),
          ge(Qe, nt),
          ge(Qe, at),
          ge(Qe, ot),
          ge(O, lt),
          ge(lt, st),
          ge(lt, ct),
          ge(lt, dt),
          ge(lt, ut),
          ge(lt, ft),
          ge(lt, ht),
          ge(lt, pt),
          ge(lt, gt),
          ge(O, _t),
          ge(_t, mt),
          ge(_t, vt),
          ge(_t, yt),
          ge(_t, Ct),
          ge(_t, wt),
          ge(_t, xt),
          ge(_t, bt),
          ge(_t, $t),
          ge(O, Et),
          ge(Et, kt),
          ge(Et, Mt),
          ge(Et, Lt),
          ge(Et, Dt),
          ge(Et, St),
          ge(Et, Tt),
          ge(Et, At),
          ge(Et, Bt));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function Jd(e) {
    return [];
  }
  class Qd extends gt {
    constructor(e) {
      (super(), pt(this, e, Jd, Xd, J, {}));
    }
  }
  function Kd(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w,
      x,
      b,
      $,
      E,
      k,
      M,
      L,
      D,
      S,
      T,
      A,
      B,
      V,
      I,
      P,
      O,
      F,
      j,
      H,
      z,
      Y,
      N,
      Z,
      q,
      R,
      G,
      W,
      X,
      J,
      Q,
      K,
      ee,
      te,
      re,
      ie,
      ne,
      ae,
      oe,
      le,
      se,
      ce;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("g")),
          (i = Ce("g")),
          (n = Ce("rect")),
          (a = Ce("rect")),
          (o = Ce("rect")),
          (l = Ce("g")),
          (s = Ce("rect")),
          (c = Ce("rect")),
          (d = Ce("rect")),
          (u = Ce("rect")),
          (f = Ce("rect")),
          (h = Ce("rect")),
          (p = Ce("rect")),
          (g = Ce("rect")),
          (_ = Ce("rect")),
          (m = Ce("rect")),
          (v = Ce("rect")),
          (y = Ce("rect")),
          (C = Ce("rect")),
          (w = Ce("rect")),
          (x = Ce("rect")),
          (b = Ce("g")),
          ($ = Ce("circle")),
          (E = Ce("path")),
          (k = Ce("path")),
          (M = Ce("defs")),
          (L = Ce("filter")),
          (D = Ce("feFlood")),
          (S = Ce("feColorMatrix")),
          (T = Ce("feOffset")),
          (A = Ce("feGaussianBlur")),
          (B = Ce("feComposite")),
          (V = Ce("feColorMatrix")),
          (I = Ce("feBlend")),
          (P = Ce("feBlend")),
          (O = Ce("filter")),
          (F = Ce("feFlood")),
          (j = Ce("feBlend")),
          (H = Ce("feColorMatrix")),
          (z = Ce("feOffset")),
          (Y = Ce("feGaussianBlur")),
          (N = Ce("feComposite")),
          (Z = Ce("feColorMatrix")),
          (q = Ce("feBlend")),
          (R = Ce("feColorMatrix")),
          (G = Ce("feOffset")),
          (W = Ce("feGaussianBlur")),
          (X = Ce("feComposite")),
          (J = Ce("feColorMatrix")),
          (Q = Ce("feBlend")),
          (K = Ce("filter")),
          (ee = Ce("feFlood")),
          (te = Ce("feColorMatrix")),
          (re = Ce("feOffset")),
          (ie = Ce("feGaussianBlur")),
          (ne = Ce("feComposite")),
          (ae = Ce("feColorMatrix")),
          (oe = Ce("feBlend")),
          (le = Ce("feBlend")),
          (se = Ce("clipPath")),
          (ce = Ce("rect")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var U = Le(t);
        r = Ae(U, "g", { filter: !0 });
        var de = Le(r);
        i = Ae(de, "g", { filter: !0 });
        var ue = Le(i);
        ((n = Ae(ue, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(n).forEach(me),
          ue.forEach(me),
          (a = Ae(de, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(a).forEach(me),
          (o = Ae(de, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(o).forEach(me),
          (l = Ae(de, "g", { "clip-path": !0 })));
        var fe = Le(l);
        ((s = Ae(fe, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(s).forEach(me),
          (c = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(c).forEach(me),
          (d = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(d).forEach(me),
          (u = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(u).forEach(me),
          (f = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(f).forEach(me),
          (h = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(h).forEach(me),
          (p = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(p).forEach(me),
          (g = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(g).forEach(me),
          (_ = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(_).forEach(me),
          (m = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(m).forEach(me),
          (v = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(v).forEach(me),
          (y = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(y).forEach(me),
          (C = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(C).forEach(me),
          (w = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(w).forEach(me),
          (x = Ae(fe, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(x).forEach(me),
          fe.forEach(me),
          (b = Ae(de, "g", { filter: !0 })));
        var he = Le(b);
        (($ = Ae(he, "circle", { cx: !0, cy: !0, r: !0, fill: !0 })),
          Le($).forEach(me),
          (E = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(E).forEach(me),
          (k = Ae(he, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(k).forEach(me),
          he.forEach(me),
          de.forEach(me),
          (M = Ae(U, "defs", {})));
        var pe = Le(M);
        L = Ae(pe, "filter", {
          id: !0,
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          filterUnits: !0,
          "color-interpolation-filters": !0,
        });
        var ge = Le(L);
        ((D = Ae(ge, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(D).forEach(me),
          (S = Ae(ge, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(S).forEach(me),
          (T = Ae(ge, "feOffset", { dx: !0, dy: !0 })),
          Le(T).forEach(me),
          (A = Ae(ge, "feGaussianBlur", { stdDeviation: !0 })),
          Le(A).forEach(me),
          (B = Ae(ge, "feComposite", { in2: !0, operator: !0 })),
          Le(B).forEach(me),
          (V = Ae(ge, "feColorMatrix", { type: !0, values: !0 })),
          Le(V).forEach(me),
          (I = Ae(ge, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(I).forEach(me),
          (P = Ae(ge, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(P).forEach(me),
          ge.forEach(me),
          (O = Ae(pe, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var _e = Le(O);
        ((F = Ae(_e, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(F).forEach(me),
          (j = Ae(_e, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(j).forEach(me),
          (H = Ae(_e, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(H).forEach(me),
          (z = Ae(_e, "feOffset", { dy: !0 })),
          Le(z).forEach(me),
          (Y = Ae(_e, "feGaussianBlur", { stdDeviation: !0 })),
          Le(Y).forEach(me),
          (N = Ae(_e, "feComposite", {
            in2: !0,
            operator: !0,
            k2: !0,
            k3: !0,
          })),
          Le(N).forEach(me),
          (Z = Ae(_e, "feColorMatrix", { type: !0, values: !0 })),
          Le(Z).forEach(me),
          (q = Ae(_e, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(q).forEach(me),
          (R = Ae(_e, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(R).forEach(me),
          (G = Ae(_e, "feOffset", { dy: !0 })),
          Le(G).forEach(me),
          (W = Ae(_e, "feGaussianBlur", { stdDeviation: !0 })),
          Le(W).forEach(me),
          (X = Ae(_e, "feComposite", {
            in2: !0,
            operator: !0,
            k2: !0,
            k3: !0,
          })),
          Le(X).forEach(me),
          (J = Ae(_e, "feColorMatrix", { type: !0, values: !0 })),
          Le(J).forEach(me),
          (Q = Ae(_e, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(Q).forEach(me),
          _e.forEach(me),
          (K = Ae(pe, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var ve = Le(K);
        ((ee = Ae(ve, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(ee).forEach(me),
          (te = Ae(ve, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(te).forEach(me),
          (re = Ae(ve, "feOffset", { dy: !0 })),
          Le(re).forEach(me),
          (ie = Ae(ve, "feGaussianBlur", { stdDeviation: !0 })),
          Le(ie).forEach(me),
          (ne = Ae(ve, "feComposite", { in2: !0, operator: !0 })),
          Le(ne).forEach(me),
          (ae = Ae(ve, "feColorMatrix", { type: !0, values: !0 })),
          Le(ae).forEach(me),
          (oe = Ae(ve, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(oe).forEach(me),
          (le = Ae(ve, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(le).forEach(me),
          ve.forEach(me),
          (se = Ae(pe, "clipPath", { id: !0 })));
        var ye = Le(se);
        ((ce = Ae(ye, "rect", {
          width: !0,
          height: !0,
          fill: !0,
          transform: !0,
        })),
          Le(ce).forEach(me),
          ye.forEach(me),
          pe.forEach(me),
          U.forEach(me),
          this.h());
      },
      h() {
        (Me(n, "x", "160.9"),
          Me(n, "y", "242.666"),
          Me(n, "width", "67.3765"),
          Me(n, "height", "67.3765"),
          Me(n, "rx", "10.9259"),
          Me(n, "fill", "white"),
          Me(i, "filter", "url(#filter1_ii_30160_43516)"),
          Me(a, "x", "48"),
          Me(a, "y", "46"),
          Me(a, "width", "295"),
          Me(a, "height", "207.593"),
          Me(a, "rx", "10.9259"),
          Me(a, "fill", "white"),
          Me(o, "x", "58.0156"),
          Me(o, "y", "55.9189"),
          Me(o, "width", "273.148"),
          Me(o, "height", "187.686"),
          Me(o, "rx", "2.73148"),
          Me(o, "fill", "#E5EBF1"),
          Me(s, "x", "132"),
          Me(s, "y", "94"),
          Me(s, "width", "112"),
          Me(s, "height", "4"),
          Me(s, "rx", "2"),
          Me(s, "fill", "#C8D7DE"),
          Me(c, "x", "132"),
          Me(c, "y", "101"),
          Me(c, "width", "112"),
          Me(c, "height", "60"),
          Me(c, "rx", "3"),
          Me(c, "fill", "#C8D7DE"),
          Me(d, "x", "132"),
          Me(d, "y", "164"),
          Me(d, "width", "112"),
          Me(d, "height", "4"),
          Me(d, "rx", "2"),
          Me(d, "fill", "#C8D7DE"),
          Me(u, "x", "132"),
          Me(u, "y", "171"),
          Me(u, "width", "112"),
          Me(u, "height", "4"),
          Me(u, "rx", "2"),
          Me(u, "fill", "#C8D7DE"),
          Me(f, "x", "132"),
          Me(f, "y", "178"),
          Me(f, "width", "112"),
          Me(f, "height", "4"),
          Me(f, "rx", "2"),
          Me(f, "fill", "#C8D7DE"),
          Me(h, "x", "132"),
          Me(h, "y", "185"),
          Me(h, "width", "112"),
          Me(h, "height", "4"),
          Me(h, "rx", "2"),
          Me(h, "fill", "#C8D7DE"),
          Me(p, "x", "132"),
          Me(p, "y", "192"),
          Me(p, "width", "112"),
          Me(p, "height", "4"),
          Me(p, "rx", "2"),
          Me(p, "fill", "#C8D7DE"),
          Me(g, "x", "132"),
          Me(g, "y", "199"),
          Me(g, "width", "112"),
          Me(g, "height", "4"),
          Me(g, "rx", "2"),
          Me(g, "fill", "#C8D7DE"),
          Me(_, "x", "132"),
          Me(_, "y", "206"),
          Me(_, "width", "112"),
          Me(_, "height", "4"),
          Me(_, "rx", "2"),
          Me(_, "fill", "#C8D7DE"),
          Me(m, "x", "132"),
          Me(m, "y", "213"),
          Me(m, "width", "60"),
          Me(m, "height", "4"),
          Me(m, "rx", "2"),
          Me(m, "fill", "#C8D7DE"),
          Me(v, "x", "132"),
          Me(v, "y", "220"),
          Me(v, "width", "60"),
          Me(v, "height", "4"),
          Me(v, "rx", "2"),
          Me(v, "fill", "#C8D7DE"),
          Me(y, "x", "132"),
          Me(y, "y", "227"),
          Me(y, "width", "60"),
          Me(y, "height", "4"),
          Me(y, "rx", "2"),
          Me(y, "fill", "#C8D7DE"),
          Me(C, "x", "132"),
          Me(C, "y", "234"),
          Me(C, "width", "60"),
          Me(C, "height", "4"),
          Me(C, "rx", "2"),
          Me(C, "fill", "#C8D7DE"),
          Me(w, "x", "132"),
          Me(w, "y", "241"),
          Me(w, "width", "60"),
          Me(w, "height", "4"),
          Me(w, "rx", "2"),
          Me(w, "fill", "#C8D7DE"),
          Me(x, "x", "195"),
          Me(x, "y", "214"),
          Me(x, "width", "49"),
          Me(x, "height", "45"),
          Me(x, "rx", "3"),
          Me(x, "fill", "#C8D7DE"),
          Me(l, "clip-path", "url(#clip0_30160_43516)"),
          Me($, "cx", "248"),
          Me($, "cy", "90"),
          Me($, "r", "23"),
          Me($, "fill", "white"),
          Me(E, "fill-rule", "evenodd"),
          Me(E, "clip-rule", "evenodd"),
          Me(
            E,
            "d",
            "M242.262 83.8129C242.262 83.5022 242.514 83.2504 242.825 83.2504H253.175C253.485 83.2504 253.737 83.5008 253.737 83.8114V96.2041C253.737 96.3837 253.537 96.49 253.388 96.3907L248.622 93.2261C248.245 92.9757 247.754 92.9757 247.377 93.2261L242.612 96.3907C242.462 96.49 242.262 96.3828 242.262 96.2033V83.8129ZM242.825 81.3379H253.175C254.535 81.3379 255.65 82.438 255.65 83.8114V96.2041C255.65 97.9229 253.739 98.92 252.33 97.9839L248 95.1086L243.67 97.9839C242.249 98.9274 240.35 97.9087 240.35 96.2033V83.8129C240.35 82.446 241.458 81.3379 242.825 81.3379Z",
          ),
          Me(E, "fill", "#8CA4B0"),
          Me(k, "fill-rule", "evenodd"),
          Me(k, "clip-rule", "evenodd"),
          Me(
            k,
            "d",
            "M242.825 83.4748C242.639 83.4748 242.488 83.6259 242.488 83.8123L242.488 96.2027L247.253 93.0381C247.706 92.7376 248.294 92.7376 248.747 93.0381L253.513 96.2027V83.8108C253.513 83.6252 253.362 83.4748 253.175 83.4748H242.825ZM242.825 81.1123H253.175C254.659 81.1123 255.875 82.3122 255.875 83.8108V96.2036C255.875 98.1045 253.763 99.2046 252.206 98.1708L248 95.3781L243.794 98.1708C242.224 99.2135 240.125 98.0877 240.125 96.2027V83.8123C240.125 82.3211 241.334 81.1123 242.825 81.1123ZM248 95.1081L252.33 97.9834C253.74 98.9194 255.65 97.9223 255.65 96.2036V83.8108C255.65 82.4375 254.535 81.3373 253.175 81.3373H242.825C241.458 81.3373 240.35 82.4454 240.35 83.8123V96.2027C240.35 97.9081 242.249 98.9268 243.67 97.9834L248 95.1081ZM242.825 83.2498C242.514 83.2498 242.263 83.5016 242.263 83.8123V96.2027C242.263 96.3822 242.462 96.4894 242.612 96.3901L247.378 93.2255C247.755 92.9751 248.245 92.9751 248.622 93.2255L253.388 96.3901C253.538 96.4894 253.738 96.3831 253.738 96.2036V83.8108C253.738 83.5002 253.486 83.2498 253.175 83.2498H242.825Z",
          ),
          Me(k, "fill", "#8CA4B0"),
          Me(b, "filter", "url(#filter3_d_30160_43516)"),
          Me(r, "filter", "url(#filter0_d_30160_43516)"),
          Me(D, "flood-opacity", "0"),
          Me(D, "result", "BackgroundImageFix"),
          Me(S, "in", "SourceAlpha"),
          Me(S, "type", "matrix"),
          Me(S, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(S, "result", "hardAlpha"),
          Me(T, "dx", "1.82099"),
          Me(T, "dy", "3.64198"),
          Me(A, "stdDeviation", "24.5833"),
          Me(B, "in2", "hardAlpha"),
          Me(B, "operator", "out"),
          Me(V, "type", "matrix"),
          Me(V, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.45 0"),
          Me(I, "mode", "normal"),
          Me(I, "in2", "BackgroundImageFix"),
          Me(I, "result", "effect1_dropShadow_30160_43516"),
          Me(P, "mode", "normal"),
          Me(P, "in", "SourceGraphic"),
          Me(P, "in2", "effect1_dropShadow_30160_43516"),
          Me(P, "result", "shape"),
          Me(L, "id", "filter0_d_30160_43516"),
          Me(L, "x", "0.654323"),
          Me(L, "y", "0.475311"),
          Me(L, "width", "393.333"),
          Me(L, "height", "362.376"),
          Me(L, "filterUnits", "userSpaceOnUse"),
          Me(L, "color-interpolation-filters", "sRGB"),
          Me(F, "flood-opacity", "0"),
          Me(F, "result", "BackgroundImageFix"),
          Me(j, "mode", "normal"),
          Me(j, "in", "SourceGraphic"),
          Me(j, "in2", "BackgroundImageFix"),
          Me(j, "result", "shape"),
          Me(H, "in", "SourceAlpha"),
          Me(H, "type", "matrix"),
          Me(H, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(H, "result", "hardAlpha"),
          Me(z, "dy", "15.4784"),
          Me(Y, "stdDeviation", "10.9259"),
          Me(N, "in2", "hardAlpha"),
          Me(N, "operator", "arithmetic"),
          Me(N, "k2", "-1"),
          Me(N, "k3", "1"),
          Me(Z, "type", "matrix"),
          Me(Z, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"),
          Me(q, "mode", "normal"),
          Me(q, "in2", "shape"),
          Me(q, "result", "effect1_innerShadow_30160_43516"),
          Me(R, "in", "SourceAlpha"),
          Me(R, "type", "matrix"),
          Me(R, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(R, "result", "hardAlpha"),
          Me(G, "dy", "-33.6883"),
          Me(W, "stdDeviation", "10.9259"),
          Me(X, "in2", "hardAlpha"),
          Me(X, "operator", "arithmetic"),
          Me(X, "k2", "-1"),
          Me(X, "k3", "1"),
          Me(J, "type", "matrix"),
          Me(J, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.02 0"),
          Me(Q, "mode", "normal"),
          Me(Q, "in2", "effect1_innerShadow_30160_43516"),
          Me(Q, "result", "effect2_innerShadow_30160_43516"),
          Me(O, "id", "filter1_ii_30160_43516"),
          Me(O, "x", "160.9"),
          Me(O, "y", "220.814"),
          Me(O, "width", "67.377"),
          Me(O, "height", "104.707"),
          Me(O, "filterUnits", "userSpaceOnUse"),
          Me(O, "color-interpolation-filters", "sRGB"),
          Me(ee, "flood-opacity", "0"),
          Me(ee, "result", "BackgroundImageFix"),
          Me(te, "in", "SourceAlpha"),
          Me(te, "type", "matrix"),
          Me(te, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(te, "result", "hardAlpha"),
          Me(re, "dy", "4"),
          Me(ie, "stdDeviation", "2"),
          Me(ne, "in2", "hardAlpha"),
          Me(ne, "operator", "out"),
          Me(ae, "type", "matrix"),
          Me(ae, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(oe, "mode", "normal"),
          Me(oe, "in2", "BackgroundImageFix"),
          Me(oe, "result", "effect1_dropShadow_30160_43516"),
          Me(le, "mode", "normal"),
          Me(le, "in", "SourceGraphic"),
          Me(le, "in2", "effect1_dropShadow_30160_43516"),
          Me(le, "result", "shape"),
          Me(K, "id", "filter3_d_30160_43516"),
          Me(K, "x", "221"),
          Me(K, "y", "67"),
          Me(K, "width", "54"),
          Me(K, "height", "54"),
          Me(K, "filterUnits", "userSpaceOnUse"),
          Me(K, "color-interpolation-filters", "sRGB"),
          Me(ce, "width", "112"),
          Me(ce, "height", "149"),
          Me(ce, "fill", "white"),
          Me(ce, "transform", "translate(132 94)"),
          Me(se, "id", "clip0_30160_43516"),
          Me(t, "class", "or-icon-tutorial-slide-save svelte-eimwih"),
          Me(t, "width", "394"),
          Me(t, "height", "280"),
          Me(t, "viewBox", "0 0 394 280"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, U) {
        (_e(e, t, U),
          ge(t, r),
          ge(r, i),
          ge(i, n),
          ge(r, a),
          ge(r, o),
          ge(r, l),
          ge(l, s),
          ge(l, c),
          ge(l, d),
          ge(l, u),
          ge(l, f),
          ge(l, h),
          ge(l, p),
          ge(l, g),
          ge(l, _),
          ge(l, m),
          ge(l, v),
          ge(l, y),
          ge(l, C),
          ge(l, w),
          ge(l, x),
          ge(r, b),
          ge(b, $),
          ge(b, E),
          ge(b, k),
          ge(t, M),
          ge(M, L),
          ge(L, D),
          ge(L, S),
          ge(L, T),
          ge(L, A),
          ge(L, B),
          ge(L, V),
          ge(L, I),
          ge(L, P),
          ge(M, O),
          ge(O, F),
          ge(O, j),
          ge(O, H),
          ge(O, z),
          ge(O, Y),
          ge(O, N),
          ge(O, Z),
          ge(O, q),
          ge(O, R),
          ge(O, G),
          ge(O, W),
          ge(O, X),
          ge(O, J),
          ge(O, Q),
          ge(M, K),
          ge(K, ee),
          ge(K, te),
          ge(K, re),
          ge(K, ie),
          ge(K, ne),
          ge(K, ae),
          ge(K, oe),
          ge(K, le),
          ge(M, se),
          ge(se, ce));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function eu(e) {
    return [];
  }
  class tu extends gt {
    constructor(e) {
      (super(), pt(this, e, eu, Kd, J, {}));
    }
  }
  function ru(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w,
      x,
      b,
      $,
      E,
      k,
      M,
      L,
      D,
      S,
      T,
      A,
      B,
      V,
      I,
      P,
      O,
      F,
      j,
      H,
      z,
      Y,
      N,
      Z,
      q,
      R,
      G,
      W,
      X,
      J,
      Q,
      K,
      ee,
      te,
      re,
      ie,
      ne,
      ae,
      oe,
      le,
      se;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("g")),
          (i = Ce("g")),
          (n = Ce("rect")),
          (a = Ce("rect")),
          (o = Ce("rect")),
          (l = Ce("g")),
          (s = Ce("rect")),
          (c = Ce("rect")),
          (d = Ce("rect")),
          (u = Ce("rect")),
          (f = Ce("rect")),
          (h = Ce("rect")),
          (p = Ce("rect")),
          (g = Ce("rect")),
          (_ = Ce("rect")),
          (m = Ce("rect")),
          (v = Ce("rect")),
          (y = Ce("rect")),
          (C = Ce("rect")),
          (w = Ce("rect")),
          (x = Ce("rect")),
          (b = Ce("g")),
          ($ = Ce("circle")),
          (E = Ce("path")),
          (k = Ce("defs")),
          (M = Ce("filter")),
          (L = Ce("feFlood")),
          (D = Ce("feColorMatrix")),
          (S = Ce("feOffset")),
          (T = Ce("feGaussianBlur")),
          (A = Ce("feComposite")),
          (B = Ce("feColorMatrix")),
          (V = Ce("feBlend")),
          (I = Ce("feBlend")),
          (P = Ce("filter")),
          (O = Ce("feFlood")),
          (F = Ce("feBlend")),
          (j = Ce("feColorMatrix")),
          (H = Ce("feOffset")),
          (z = Ce("feGaussianBlur")),
          (Y = Ce("feComposite")),
          (N = Ce("feColorMatrix")),
          (Z = Ce("feBlend")),
          (q = Ce("feColorMatrix")),
          (R = Ce("feOffset")),
          (G = Ce("feGaussianBlur")),
          (W = Ce("feComposite")),
          (X = Ce("feColorMatrix")),
          (J = Ce("feBlend")),
          (Q = Ce("filter")),
          (K = Ce("feFlood")),
          (ee = Ce("feColorMatrix")),
          (te = Ce("feOffset")),
          (re = Ce("feGaussianBlur")),
          (ie = Ce("feComposite")),
          (ne = Ce("feColorMatrix")),
          (ae = Ce("feBlend")),
          (oe = Ce("feBlend")),
          (le = Ce("clipPath")),
          (se = Ce("rect")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var U = Le(t);
        r = Ae(U, "g", { filter: !0 });
        var ce = Le(r);
        i = Ae(ce, "g", { filter: !0 });
        var de = Le(i);
        ((n = Ae(de, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(n).forEach(me),
          de.forEach(me),
          (a = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(a).forEach(me),
          (o = Ae(ce, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(o).forEach(me),
          (l = Ae(ce, "g", { "clip-path": !0 })));
        var ue = Le(l);
        ((s = Ae(ue, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(s).forEach(me),
          (c = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(c).forEach(me),
          (d = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(d).forEach(me),
          (u = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(u).forEach(me),
          (f = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(f).forEach(me),
          (h = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(h).forEach(me),
          (p = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(p).forEach(me),
          (g = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(g).forEach(me),
          (_ = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(_).forEach(me),
          (m = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(m).forEach(me),
          (v = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(v).forEach(me),
          (y = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(y).forEach(me),
          (C = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(C).forEach(me),
          (w = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(w).forEach(me),
          (x = Ae(ue, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(x).forEach(me),
          ue.forEach(me),
          (b = Ae(ce, "g", { filter: !0 })));
        var fe = Le(b);
        (($ = Ae(fe, "circle", { cx: !0, cy: !0, r: !0, fill: !0 })),
          Le($).forEach(me),
          (E = Ae(fe, "path", {
            "fill-rule": !0,
            "clip-rule": !0,
            d: !0,
            fill: !0,
          })),
          Le(E).forEach(me),
          fe.forEach(me),
          ce.forEach(me),
          (k = Ae(U, "defs", {})));
        var he = Le(k);
        M = Ae(he, "filter", {
          id: !0,
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          filterUnits: !0,
          "color-interpolation-filters": !0,
        });
        var pe = Le(M);
        ((L = Ae(pe, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(L).forEach(me),
          (D = Ae(pe, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(D).forEach(me),
          (S = Ae(pe, "feOffset", { dx: !0, dy: !0 })),
          Le(S).forEach(me),
          (T = Ae(pe, "feGaussianBlur", { stdDeviation: !0 })),
          Le(T).forEach(me),
          (A = Ae(pe, "feComposite", { in2: !0, operator: !0 })),
          Le(A).forEach(me),
          (B = Ae(pe, "feColorMatrix", { type: !0, values: !0 })),
          Le(B).forEach(me),
          (V = Ae(pe, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(V).forEach(me),
          (I = Ae(pe, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(I).forEach(me),
          pe.forEach(me),
          (P = Ae(he, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var ge = Le(P);
        ((O = Ae(ge, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(O).forEach(me),
          (F = Ae(ge, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(F).forEach(me),
          (j = Ae(ge, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(j).forEach(me),
          (H = Ae(ge, "feOffset", { dy: !0 })),
          Le(H).forEach(me),
          (z = Ae(ge, "feGaussianBlur", { stdDeviation: !0 })),
          Le(z).forEach(me),
          (Y = Ae(ge, "feComposite", {
            in2: !0,
            operator: !0,
            k2: !0,
            k3: !0,
          })),
          Le(Y).forEach(me),
          (N = Ae(ge, "feColorMatrix", { type: !0, values: !0 })),
          Le(N).forEach(me),
          (Z = Ae(ge, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(Z).forEach(me),
          (q = Ae(ge, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(q).forEach(me),
          (R = Ae(ge, "feOffset", { dy: !0 })),
          Le(R).forEach(me),
          (G = Ae(ge, "feGaussianBlur", { stdDeviation: !0 })),
          Le(G).forEach(me),
          (W = Ae(ge, "feComposite", {
            in2: !0,
            operator: !0,
            k2: !0,
            k3: !0,
          })),
          Le(W).forEach(me),
          (X = Ae(ge, "feColorMatrix", { type: !0, values: !0 })),
          Le(X).forEach(me),
          (J = Ae(ge, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(J).forEach(me),
          ge.forEach(me),
          (Q = Ae(he, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var _e = Le(Q);
        ((K = Ae(_e, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(K).forEach(me),
          (ee = Ae(_e, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(ee).forEach(me),
          (te = Ae(_e, "feOffset", { dy: !0 })),
          Le(te).forEach(me),
          (re = Ae(_e, "feGaussianBlur", { stdDeviation: !0 })),
          Le(re).forEach(me),
          (ie = Ae(_e, "feComposite", { in2: !0, operator: !0 })),
          Le(ie).forEach(me),
          (ne = Ae(_e, "feColorMatrix", { type: !0, values: !0 })),
          Le(ne).forEach(me),
          (ae = Ae(_e, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(ae).forEach(me),
          (oe = Ae(_e, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(oe).forEach(me),
          _e.forEach(me),
          (le = Ae(he, "clipPath", { id: !0 })));
        var ve = Le(le);
        ((se = Ae(ve, "rect", {
          width: !0,
          height: !0,
          fill: !0,
          transform: !0,
        })),
          Le(se).forEach(me),
          ve.forEach(me),
          he.forEach(me),
          U.forEach(me),
          this.h());
      },
      h() {
        (Me(n, "x", "160.9"),
          Me(n, "y", "242.666"),
          Me(n, "width", "67.3765"),
          Me(n, "height", "67.3765"),
          Me(n, "rx", "10.9259"),
          Me(n, "fill", "white"),
          Me(i, "filter", "url(#filter1_ii_30160_43516)"),
          Me(a, "x", "48"),
          Me(a, "y", "46"),
          Me(a, "width", "295"),
          Me(a, "height", "207.593"),
          Me(a, "rx", "10.9259"),
          Me(a, "fill", "white"),
          Me(o, "x", "58.0156"),
          Me(o, "y", "55.9189"),
          Me(o, "width", "273.148"),
          Me(o, "height", "187.686"),
          Me(o, "rx", "2.73148"),
          Me(o, "fill", "#E5EBF1"),
          Me(s, "x", "132"),
          Me(s, "y", "94"),
          Me(s, "width", "112"),
          Me(s, "height", "4"),
          Me(s, "rx", "2"),
          Me(s, "fill", "#C8D7DE"),
          Me(c, "x", "132"),
          Me(c, "y", "101"),
          Me(c, "width", "112"),
          Me(c, "height", "60"),
          Me(c, "rx", "3"),
          Me(c, "fill", "#C8D7DE"),
          Me(d, "x", "132"),
          Me(d, "y", "164"),
          Me(d, "width", "112"),
          Me(d, "height", "4"),
          Me(d, "rx", "2"),
          Me(d, "fill", "#C8D7DE"),
          Me(u, "x", "132"),
          Me(u, "y", "171"),
          Me(u, "width", "112"),
          Me(u, "height", "4"),
          Me(u, "rx", "2"),
          Me(u, "fill", "#C8D7DE"),
          Me(f, "x", "132"),
          Me(f, "y", "178"),
          Me(f, "width", "112"),
          Me(f, "height", "4"),
          Me(f, "rx", "2"),
          Me(f, "fill", "#C8D7DE"),
          Me(h, "x", "132"),
          Me(h, "y", "185"),
          Me(h, "width", "112"),
          Me(h, "height", "4"),
          Me(h, "rx", "2"),
          Me(h, "fill", "#C8D7DE"),
          Me(p, "x", "132"),
          Me(p, "y", "192"),
          Me(p, "width", "112"),
          Me(p, "height", "4"),
          Me(p, "rx", "2"),
          Me(p, "fill", "#C8D7DE"),
          Me(g, "x", "132"),
          Me(g, "y", "199"),
          Me(g, "width", "112"),
          Me(g, "height", "4"),
          Me(g, "rx", "2"),
          Me(g, "fill", "#C8D7DE"),
          Me(_, "x", "132"),
          Me(_, "y", "206"),
          Me(_, "width", "112"),
          Me(_, "height", "4"),
          Me(_, "rx", "2"),
          Me(_, "fill", "#C8D7DE"),
          Me(m, "x", "132"),
          Me(m, "y", "213"),
          Me(m, "width", "60"),
          Me(m, "height", "4"),
          Me(m, "rx", "2"),
          Me(m, "fill", "#C8D7DE"),
          Me(v, "x", "132"),
          Me(v, "y", "220"),
          Me(v, "width", "60"),
          Me(v, "height", "4"),
          Me(v, "rx", "2"),
          Me(v, "fill", "#C8D7DE"),
          Me(y, "x", "132"),
          Me(y, "y", "227"),
          Me(y, "width", "60"),
          Me(y, "height", "4"),
          Me(y, "rx", "2"),
          Me(y, "fill", "#C8D7DE"),
          Me(C, "x", "132"),
          Me(C, "y", "234"),
          Me(C, "width", "60"),
          Me(C, "height", "4"),
          Me(C, "rx", "2"),
          Me(C, "fill", "#C8D7DE"),
          Me(w, "x", "132"),
          Me(w, "y", "241"),
          Me(w, "width", "60"),
          Me(w, "height", "4"),
          Me(w, "rx", "2"),
          Me(w, "fill", "#C8D7DE"),
          Me(x, "x", "195"),
          Me(x, "y", "214"),
          Me(x, "width", "49"),
          Me(x, "height", "45"),
          Me(x, "rx", "3"),
          Me(x, "fill", "#C8D7DE"),
          Me(l, "clip-path", "url(#clip0_30160_43516)"),
          Me($, "cx", "298"),
          Me($, "cy", "90"),
          Me($, "r", "23"),
          Me($, "fill", "white"),
          Me(E, "fill-rule", "evenodd"),
          Me(E, "clip-rule", "evenodd"),
          Me(
            E,
            "d",
            "M298.913 80.7475C298.491 80.4422 297.921 80.4422 297.498 80.7475L294.668 82.7929C294.127 83.1837 294.006 83.9389 294.396 84.4797C294.787 85.0204 295.542 85.142 296.083 84.7512L296.998 84.0902V90.931C296.998 91.5983 297.539 92.1391 298.206 92.1391C298.873 92.1391 299.414 91.5983 299.414 90.931V84.0902L300.329 84.7512C300.869 85.142 301.625 85.0204 302.015 84.4797C302.406 83.9389 302.285 83.1837 301.744 82.7929L298.913 80.7475ZM291.516 87.8746C291.516 87.1756 290.949 86.609 290.25 86.609C289.551 86.609 288.984 87.1756 288.984 87.8746V94.5735C288.984 96.5433 290.581 98.1402 292.551 98.1402H303.447C305.417 98.1402 307.014 96.5433 307.014 94.5735V87.8746C307.014 87.1756 306.447 86.609 305.748 86.609C305.049 86.609 304.482 87.1756 304.482 87.8746V94.5735C304.482 95.1454 304.019 95.609 303.447 95.609H292.551C291.979 95.609 291.516 95.1454 291.516 94.5735V87.8746Z",
          ),
          Me(E, "fill", "#8CA4B0"),
          Me(b, "filter", "url(#filter2_d_30160_43516)"),
          Me(r, "filter", "url(#filter0_d_30160_43516)"),
          Me(L, "flood-opacity", "0"),
          Me(L, "result", "BackgroundImageFix"),
          Me(D, "in", "SourceAlpha"),
          Me(D, "type", "matrix"),
          Me(D, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(D, "result", "hardAlpha"),
          Me(S, "dx", "1.82099"),
          Me(S, "dy", "3.64198"),
          Me(T, "stdDeviation", "24.5833"),
          Me(A, "in2", "hardAlpha"),
          Me(A, "operator", "out"),
          Me(B, "type", "matrix"),
          Me(B, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.45 0"),
          Me(V, "mode", "normal"),
          Me(V, "in2", "BackgroundImageFix"),
          Me(V, "result", "effect1_dropShadow_30160_43516"),
          Me(I, "mode", "normal"),
          Me(I, "in", "SourceGraphic"),
          Me(I, "in2", "effect1_dropShadow_30160_43516"),
          Me(I, "result", "shape"),
          Me(M, "id", "filter0_d_30160_43516"),
          Me(M, "x", "0.654323"),
          Me(M, "y", "0.475311"),
          Me(M, "width", "393.333"),
          Me(M, "height", "362.376"),
          Me(M, "filterUnits", "userSpaceOnUse"),
          Me(M, "color-interpolation-filters", "sRGB"),
          Me(O, "flood-opacity", "0"),
          Me(O, "result", "BackgroundImageFix"),
          Me(F, "mode", "normal"),
          Me(F, "in", "SourceGraphic"),
          Me(F, "in2", "BackgroundImageFix"),
          Me(F, "result", "shape"),
          Me(j, "in", "SourceAlpha"),
          Me(j, "type", "matrix"),
          Me(j, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(j, "result", "hardAlpha"),
          Me(H, "dy", "15.4784"),
          Me(z, "stdDeviation", "10.9259"),
          Me(Y, "in2", "hardAlpha"),
          Me(Y, "operator", "arithmetic"),
          Me(Y, "k2", "-1"),
          Me(Y, "k3", "1"),
          Me(N, "type", "matrix"),
          Me(N, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"),
          Me(Z, "mode", "normal"),
          Me(Z, "in2", "shape"),
          Me(Z, "result", "effect1_innerShadow_30160_43516"),
          Me(q, "in", "SourceAlpha"),
          Me(q, "type", "matrix"),
          Me(q, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(q, "result", "hardAlpha"),
          Me(R, "dy", "-33.6883"),
          Me(G, "stdDeviation", "10.9259"),
          Me(W, "in2", "hardAlpha"),
          Me(W, "operator", "arithmetic"),
          Me(W, "k2", "-1"),
          Me(W, "k3", "1"),
          Me(X, "type", "matrix"),
          Me(X, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.02 0"),
          Me(J, "mode", "normal"),
          Me(J, "in2", "effect1_innerShadow_30160_43516"),
          Me(J, "result", "effect2_innerShadow_30160_43516"),
          Me(P, "id", "filter1_ii_30160_43516"),
          Me(P, "x", "160.9"),
          Me(P, "y", "220.814"),
          Me(P, "width", "67.377"),
          Me(P, "height", "104.707"),
          Me(P, "filterUnits", "userSpaceOnUse"),
          Me(P, "color-interpolation-filters", "sRGB"),
          Me(K, "flood-opacity", "0"),
          Me(K, "result", "BackgroundImageFix"),
          Me(ee, "in", "SourceAlpha"),
          Me(ee, "type", "matrix"),
          Me(ee, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(ee, "result", "hardAlpha"),
          Me(te, "dy", "4"),
          Me(re, "stdDeviation", "2"),
          Me(ie, "in2", "hardAlpha"),
          Me(ie, "operator", "out"),
          Me(ne, "type", "matrix"),
          Me(ne, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(ae, "mode", "normal"),
          Me(ae, "in2", "BackgroundImageFix"),
          Me(ae, "result", "effect1_dropShadow_30160_43516"),
          Me(oe, "mode", "normal"),
          Me(oe, "in", "SourceGraphic"),
          Me(oe, "in2", "effect1_dropShadow_30160_43516"),
          Me(oe, "result", "shape"),
          Me(Q, "id", "filter2_d_30160_43516"),
          Me(Q, "x", "271"),
          Me(Q, "y", "67"),
          Me(Q, "width", "54"),
          Me(Q, "height", "54"),
          Me(Q, "filterUnits", "userSpaceOnUse"),
          Me(Q, "color-interpolation-filters", "sRGB"),
          Me(se, "width", "112"),
          Me(se, "height", "149"),
          Me(se, "fill", "white"),
          Me(se, "transform", "translate(132 94)"),
          Me(le, "id", "clip0_30160_43516"),
          Me(t, "class", "or-icon-tutorial-slide-share svelte-gd6tcb"),
          Me(t, "width", "394"),
          Me(t, "height", "280"),
          Me(t, "viewBox", "0 0 394 280"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, U) {
        (_e(e, t, U),
          ge(t, r),
          ge(r, i),
          ge(i, n),
          ge(r, a),
          ge(r, o),
          ge(r, l),
          ge(l, s),
          ge(l, c),
          ge(l, d),
          ge(l, u),
          ge(l, f),
          ge(l, h),
          ge(l, p),
          ge(l, g),
          ge(l, _),
          ge(l, m),
          ge(l, v),
          ge(l, y),
          ge(l, C),
          ge(l, w),
          ge(l, x),
          ge(r, b),
          ge(b, $),
          ge(b, E),
          ge(t, k),
          ge(k, M),
          ge(M, L),
          ge(M, D),
          ge(M, S),
          ge(M, T),
          ge(M, A),
          ge(M, B),
          ge(M, V),
          ge(M, I),
          ge(k, P),
          ge(P, O),
          ge(P, F),
          ge(P, j),
          ge(P, H),
          ge(P, z),
          ge(P, Y),
          ge(P, N),
          ge(P, Z),
          ge(P, q),
          ge(P, R),
          ge(P, G),
          ge(P, W),
          ge(P, X),
          ge(P, J),
          ge(k, Q),
          ge(Q, K),
          ge(Q, ee),
          ge(Q, te),
          ge(Q, re),
          ge(Q, ie),
          ge(Q, ne),
          ge(Q, ae),
          ge(Q, oe),
          ge(k, le),
          ge(le, se));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function iu(e) {
    return [];
  }
  class nu extends gt {
    constructor(e) {
      (super(), pt(this, e, iu, ru, J, {}));
    }
  }
  function au(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w,
      x,
      b,
      $,
      E,
      k,
      M,
      L,
      D,
      S,
      T,
      A,
      B,
      V,
      I,
      P,
      O,
      F,
      j,
      H,
      z,
      Y,
      N,
      Z,
      q,
      R,
      G,
      W,
      X,
      J,
      Q,
      K,
      ee,
      te,
      re,
      ie,
      ne,
      ae,
      oe,
      le,
      se,
      ce,
      de,
      ue,
      fe,
      he,
      pe,
      ve,
      ye,
      we,
      xe,
      be,
      $e,
      Ee,
      ke,
      De,
      Se,
      Te,
      Be,
      Ve,
      Ie,
      Pe,
      Oe,
      Fe,
      je;
    return {
      c() {
        ((t = Ce("svg")),
          (r = Ce("g")),
          (i = Ce("g")),
          (n = Ce("rect")),
          (a = Ce("rect")),
          (o = Ce("rect")),
          (l = Ce("rect")),
          (s = Ce("rect")),
          (c = Ce("rect")),
          (d = Ce("rect")),
          (u = Ce("rect")),
          (f = Ce("rect")),
          (h = Ce("rect")),
          (p = Ce("rect")),
          (g = Ce("rect")),
          (_ = Ce("rect")),
          (m = Ce("rect")),
          (v = Ce("rect")),
          (y = Ce("rect")),
          (C = Ce("rect")),
          (w = Ce("rect")),
          (x = Ce("rect")),
          (b = Ce("rect")),
          ($ = Ce("g")),
          (E = Ce("ellipse")),
          (k = Ce("path")),
          (M = Ce("g")),
          (L = Ce("ellipse")),
          (D = Ce("path")),
          (S = Ce("g")),
          (T = Ce("circle")),
          (A = Ce("rect")),
          (B = Ce("rect")),
          (V = Ce("rect")),
          (I = Ce("rect")),
          (P = Ce("defs")),
          (O = Ce("filter")),
          (F = Ce("feFlood")),
          (j = Ce("feColorMatrix")),
          (H = Ce("feOffset")),
          (z = Ce("feGaussianBlur")),
          (Y = Ce("feComposite")),
          (N = Ce("feColorMatrix")),
          (Z = Ce("feBlend")),
          (q = Ce("feBlend")),
          (R = Ce("filter")),
          (G = Ce("feFlood")),
          (W = Ce("feBlend")),
          (X = Ce("feColorMatrix")),
          (J = Ce("feOffset")),
          (Q = Ce("feGaussianBlur")),
          (K = Ce("feComposite")),
          (ee = Ce("feColorMatrix")),
          (te = Ce("feBlend")),
          (re = Ce("feColorMatrix")),
          (ie = Ce("feOffset")),
          (ne = Ce("feGaussianBlur")),
          (ae = Ce("feComposite")),
          (oe = Ce("feColorMatrix")),
          (le = Ce("feBlend")),
          (se = Ce("filter")),
          (ce = Ce("feFlood")),
          (de = Ce("feColorMatrix")),
          (ue = Ce("feOffset")),
          (fe = Ce("feGaussianBlur")),
          (he = Ce("feColorMatrix")),
          (pe = Ce("feBlend")),
          (ve = Ce("feBlend")),
          (ye = Ce("filter")),
          (we = Ce("feFlood")),
          (xe = Ce("feColorMatrix")),
          (be = Ce("feOffset")),
          ($e = Ce("feGaussianBlur")),
          (Ee = Ce("feColorMatrix")),
          (ke = Ce("feBlend")),
          (De = Ce("feBlend")),
          (Se = Ce("filter")),
          (Te = Ce("feFlood")),
          (Be = Ce("feColorMatrix")),
          (Ve = Ce("feOffset")),
          (Ie = Ce("feGaussianBlur")),
          (Pe = Ce("feComposite")),
          (Oe = Ce("feColorMatrix")),
          (Fe = Ce("feBlend")),
          (je = Ce("feBlend")),
          this.h());
      },
      l(e) {
        t = Ae(e, "svg", {
          class: !0,
          width: !0,
          height: !0,
          viewBox: !0,
          fill: !0,
          xmlns: !0,
        });
        var U = Le(t);
        r = Ae(U, "g", { filter: !0 });
        var ge = Le(r);
        i = Ae(ge, "g", { filter: !0 });
        var _e = Le(i);
        ((n = Ae(_e, "rect", {
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          rx: !0,
          fill: !0,
        })),
          Le(n).forEach(me),
          _e.forEach(me),
          (a = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(a).forEach(me),
          (o = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(o).forEach(me),
          (l = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(l).forEach(me),
          (s = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(s).forEach(me),
          (c = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(c).forEach(me),
          (d = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(d).forEach(me),
          (u = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(u).forEach(me),
          (f = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(f).forEach(me),
          (h = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(h).forEach(me),
          (p = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(p).forEach(me),
          (g = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(g).forEach(me),
          (_ = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(_).forEach(me),
          (m = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(m).forEach(me),
          (v = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(v).forEach(me),
          (y = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(y).forEach(me),
          (C = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(C).forEach(me),
          (w = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(w).forEach(me),
          (x = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(x).forEach(me),
          (b = Ae(ge, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(b).forEach(me),
          ($ = Ae(ge, "g", { filter: !0 })));
        var Ce = Le($);
        ((E = Ae(Ce, "ellipse", { rx: !0, ry: !0, transform: !0, fill: !0 })),
          Le(E).forEach(me),
          (k = Ae(Ce, "path", { d: !0, fill: !0 })),
          Le(k).forEach(me),
          Ce.forEach(me),
          (M = Ae(ge, "g", { filter: !0 })));
        var Me = Le(M);
        ((L = Ae(Me, "ellipse", { rx: !0, ry: !0, transform: !0, fill: !0 })),
          Le(L).forEach(me),
          (D = Ae(Me, "path", { d: !0, fill: !0 })),
          Le(D).forEach(me),
          Me.forEach(me),
          (S = Ae(ge, "g", { filter: !0 })));
        var He = Le(S);
        ((T = Ae(He, "circle", { cx: !0, cy: !0, r: !0, fill: !0 })),
          Le(T).forEach(me),
          (A = Ae(He, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(A).forEach(me),
          (B = Ae(He, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(B).forEach(me),
          (V = Ae(He, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(V).forEach(me),
          (I = Ae(He, "rect", {
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            rx: !0,
            fill: !0,
          })),
          Le(I).forEach(me),
          He.forEach(me),
          ge.forEach(me),
          (P = Ae(U, "defs", {})));
        var ze = Le(P);
        O = Ae(ze, "filter", {
          id: !0,
          x: !0,
          y: !0,
          width: !0,
          height: !0,
          filterUnits: !0,
          "color-interpolation-filters": !0,
        });
        var Ye = Le(O);
        ((F = Ae(Ye, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(F).forEach(me),
          (j = Ae(Ye, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(j).forEach(me),
          (H = Ae(Ye, "feOffset", { dx: !0, dy: !0 })),
          Le(H).forEach(me),
          (z = Ae(Ye, "feGaussianBlur", { stdDeviation: !0 })),
          Le(z).forEach(me),
          (Y = Ae(Ye, "feComposite", { in2: !0, operator: !0 })),
          Le(Y).forEach(me),
          (N = Ae(Ye, "feColorMatrix", { type: !0, values: !0 })),
          Le(N).forEach(me),
          (Z = Ae(Ye, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(Z).forEach(me),
          (q = Ae(Ye, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(q).forEach(me),
          Ye.forEach(me),
          (R = Ae(ze, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Ne = Le(R);
        ((G = Ae(Ne, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(G).forEach(me),
          (W = Ae(Ne, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(W).forEach(me),
          (X = Ae(Ne, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(X).forEach(me),
          (J = Ae(Ne, "feOffset", { dy: !0 })),
          Le(J).forEach(me),
          (Q = Ae(Ne, "feGaussianBlur", { stdDeviation: !0 })),
          Le(Q).forEach(me),
          (K = Ae(Ne, "feComposite", {
            in2: !0,
            operator: !0,
            k2: !0,
            k3: !0,
          })),
          Le(K).forEach(me),
          (ee = Ae(Ne, "feColorMatrix", { type: !0, values: !0 })),
          Le(ee).forEach(me),
          (te = Ae(Ne, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(te).forEach(me),
          (re = Ae(Ne, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(re).forEach(me),
          (ie = Ae(Ne, "feOffset", { dy: !0 })),
          Le(ie).forEach(me),
          (ne = Ae(Ne, "feGaussianBlur", { stdDeviation: !0 })),
          Le(ne).forEach(me),
          (ae = Ae(Ne, "feComposite", {
            in2: !0,
            operator: !0,
            k2: !0,
            k3: !0,
          })),
          Le(ae).forEach(me),
          (oe = Ae(Ne, "feColorMatrix", { type: !0, values: !0 })),
          Le(oe).forEach(me),
          (le = Ae(Ne, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(le).forEach(me),
          Ne.forEach(me),
          (se = Ae(ze, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Ze = Le(se);
        ((ce = Ae(Ze, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(ce).forEach(me),
          (de = Ae(Ze, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(de).forEach(me),
          (ue = Ae(Ze, "feOffset", { dy: !0 })),
          Le(ue).forEach(me),
          (fe = Ae(Ze, "feGaussianBlur", { stdDeviation: !0 })),
          Le(fe).forEach(me),
          (he = Ae(Ze, "feColorMatrix", { type: !0, values: !0 })),
          Le(he).forEach(me),
          (pe = Ae(Ze, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(pe).forEach(me),
          (ve = Ae(Ze, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(ve).forEach(me),
          Ze.forEach(me),
          (ye = Ae(ze, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var qe = Le(ye);
        ((we = Ae(qe, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(we).forEach(me),
          (xe = Ae(qe, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(xe).forEach(me),
          (be = Ae(qe, "feOffset", { dy: !0 })),
          Le(be).forEach(me),
          ($e = Ae(qe, "feGaussianBlur", { stdDeviation: !0 })),
          Le($e).forEach(me),
          (Ee = Ae(qe, "feColorMatrix", { type: !0, values: !0 })),
          Le(Ee).forEach(me),
          (ke = Ae(qe, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(ke).forEach(me),
          (De = Ae(qe, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(De).forEach(me),
          qe.forEach(me),
          (Se = Ae(ze, "filter", {
            id: !0,
            x: !0,
            y: !0,
            width: !0,
            height: !0,
            filterUnits: !0,
            "color-interpolation-filters": !0,
          })));
        var Ue = Le(Se);
        ((Te = Ae(Ue, "feFlood", { "flood-opacity": !0, result: !0 })),
          Le(Te).forEach(me),
          (Be = Ae(Ue, "feColorMatrix", {
            in: !0,
            type: !0,
            values: !0,
            result: !0,
          })),
          Le(Be).forEach(me),
          (Ve = Ae(Ue, "feOffset", { dy: !0 })),
          Le(Ve).forEach(me),
          (Ie = Ae(Ue, "feGaussianBlur", { stdDeviation: !0 })),
          Le(Ie).forEach(me),
          (Pe = Ae(Ue, "feComposite", { in2: !0, operator: !0 })),
          Le(Pe).forEach(me),
          (Oe = Ae(Ue, "feColorMatrix", { type: !0, values: !0 })),
          Le(Oe).forEach(me),
          (Fe = Ae(Ue, "feBlend", { mode: !0, in2: !0, result: !0 })),
          Le(Fe).forEach(me),
          (je = Ae(Ue, "feBlend", { mode: !0, in: !0, in2: !0, result: !0 })),
          Le(je).forEach(me),
          Ue.forEach(me),
          ze.forEach(me),
          U.forEach(me),
          this.h());
      },
      h() {
        (Me(n, "x", "160.9"),
          Me(n, "y", "242.666"),
          Me(n, "width", "67.3765"),
          Me(n, "height", "67.3765"),
          Me(n, "rx", "10.9259"),
          Me(n, "fill", "white"),
          Me(i, "filter", "url(#filter1_ii_30160_43106)"),
          Me(a, "x", "48"),
          Me(a, "y", "46"),
          Me(a, "width", "295"),
          Me(a, "height", "207.593"),
          Me(a, "rx", "10.9259"),
          Me(a, "fill", "white"),
          Me(o, "x", "58.0156"),
          Me(o, "y", "55.9189"),
          Me(o, "width", "273.148"),
          Me(o, "height", "187.686"),
          Me(o, "rx", "2.73148"),
          Me(o, "fill", "#E5EBF1"),
          Me(l, "x", "110"),
          Me(l, "y", "105"),
          Me(l, "width", "82"),
          Me(l, "height", "82"),
          Me(l, "rx", "2.73148"),
          Me(l, "fill", "#C8D7DE"),
          Me(s, "x", "116.188"),
          Me(s, "y", "158"),
          Me(s, "width", "13.4344"),
          Me(s, "height", "4.29153"),
          Me(s, "rx", "2.14576"),
          Me(s, "fill", "#ADC1CA"),
          Me(c, "x", "116"),
          Me(c, "y", "165.277"),
          Me(c, "width", "63.9998"),
          Me(c, "height", "3.73177"),
          Me(c, "rx", "0.515942"),
          Me(c, "fill", "#ADC1CA"),
          Me(d, "x", "116"),
          Me(d, "y", "169.568"),
          Me(d, "width", "63.9998"),
          Me(d, "height", "3.73177"),
          Me(d, "rx", "0.515942"),
          Me(d, "fill", "#ADC1CA"),
          Me(u, "x", "116"),
          Me(u, "y", "173.859"),
          Me(u, "width", "63.9998"),
          Me(u, "height", "3.73177"),
          Me(u, "rx", "0.515942"),
          Me(u, "fill", "#ADC1CA"),
          Me(f, "x", "205.188"),
          Me(f, "y", "106"),
          Me(f, "width", "13.4344"),
          Me(f, "height", "4.29153"),
          Me(f, "rx", "2.14576"),
          Me(f, "fill", "#C8D7DE"),
          Me(h, "x", "205"),
          Me(h, "y", "113.277"),
          Me(h, "width", "63.9998"),
          Me(h, "height", "3.73177"),
          Me(h, "rx", "0.515942"),
          Me(h, "fill", "#C8D7DE"),
          Me(p, "x", "205"),
          Me(p, "y", "117.568"),
          Me(p, "width", "63.9998"),
          Me(p, "height", "3.73177"),
          Me(p, "rx", "0.515942"),
          Me(p, "fill", "#C8D7DE"),
          Me(g, "x", "205"),
          Me(g, "y", "121.86"),
          Me(g, "width", "63.9998"),
          Me(g, "height", "3.73177"),
          Me(g, "rx", "0.515942"),
          Me(g, "fill", "#C8D7DE"),
          Me(_, "x", "205.188"),
          Me(_, "y", "135"),
          Me(_, "width", "13.4344"),
          Me(_, "height", "4.29153"),
          Me(_, "rx", "2.14576"),
          Me(_, "fill", "#C8D7DE"),
          Me(m, "x", "205"),
          Me(m, "y", "142.277"),
          Me(m, "width", "63.9998"),
          Me(m, "height", "3.73177"),
          Me(m, "rx", "0.515942"),
          Me(m, "fill", "#C8D7DE"),
          Me(v, "x", "205"),
          Me(v, "y", "146.568"),
          Me(v, "width", "63.9998"),
          Me(v, "height", "3.73177"),
          Me(v, "rx", "0.515942"),
          Me(v, "fill", "#C8D7DE"),
          Me(y, "x", "205"),
          Me(y, "y", "150.859"),
          Me(y, "width", "63.9998"),
          Me(y, "height", "3.73177"),
          Me(y, "rx", "0.515942"),
          Me(y, "fill", "#C8D7DE"),
          Me(C, "x", "205.188"),
          Me(C, "y", "164"),
          Me(C, "width", "13.4344"),
          Me(C, "height", "4.29153"),
          Me(C, "rx", "2.14576"),
          Me(C, "fill", "#C8D7DE"),
          Me(w, "x", "205"),
          Me(w, "y", "171.277"),
          Me(w, "width", "63.9998"),
          Me(w, "height", "3.73177"),
          Me(w, "rx", "0.515942"),
          Me(w, "fill", "#C8D7DE"),
          Me(x, "x", "205"),
          Me(x, "y", "175.568"),
          Me(x, "width", "63.9998"),
          Me(x, "height", "3.73177"),
          Me(x, "rx", "0.515942"),
          Me(x, "fill", "#C8D7DE"),
          Me(b, "x", "205"),
          Me(b, "y", "179.859"),
          Me(b, "width", "63.9998"),
          Me(b, "height", "3.73177"),
          Me(b, "rx", "0.515942"),
          Me(b, "fill", "#C8D7DE"),
          Me(E, "rx", "15.5"),
          Me(E, "ry", "15.5"),
          Me(
            E,
            "transform",
            "matrix(-1 -8.74228e-08 -8.74228e-08 1 83.5 146.5)",
          ),
          Me(E, "fill", "white"),
          Me(
            k,
            "d",
            "M85.587 151.23C85.9543 151.594 85.9684 152.199 85.6185 152.581C85.2685 152.964 84.6871 152.978 84.3198 152.614C84.3198 152.614 78.6516 146.909 78.6361 146.893C78.2739 146.498 78.2874 145.873 78.6664 145.497L84.3197 139.809C84.6865 139.445 85.2679 139.458 85.6185 139.84C85.969 140.221 85.9559 140.826 85.5892 141.191L80.9946 145.893C80.822 146.07 80.8219 146.352 80.9945 146.528L85.587 151.23Z",
          ),
          Me(k, "fill", "#8CA4B0"),
          Me($, "filter", "url(#filter2_d_30160_43106)"),
          Me(L, "rx", "15.5"),
          Me(L, "ry", "15.5"),
          Me(L, "transform", "matrix(1 0 0 -1 301.5 146.5)"),
          Me(L, "fill", "white"),
          Me(
            D,
            "d",
            "M299.413 141.77C299.046 141.406 299.032 140.801 299.382 140.419C299.731 140.036 300.313 140.022 300.68 140.386C300.68 140.386 306.348 146.091 306.364 146.107C306.726 146.502 306.713 147.127 306.334 147.503L300.68 153.191C300.314 153.555 299.732 153.542 299.382 153.16C299.031 152.779 299.044 152.174 299.411 151.809L304.005 147.107C304.178 146.93 304.178 146.648 304.005 146.472L299.413 141.77Z",
          ),
          Me(D, "fill", "#8CA4B0"),
          Me(M, "filter", "url(#filter3_d_30160_43106)"),
          Me(T, "cx", "301"),
          Me(T, "cy", "211"),
          Me(T, "r", "23"),
          Me(T, "fill", "white"),
          Me(A, "x", "290.5"),
          Me(A, "y", "200.5"),
          Me(A, "width", "6"),
          Me(A, "height", "6"),
          Me(A, "rx", "1.33"),
          Me(A, "fill", "#8CA4B0"),
          Me(B, "x", "299.5"),
          Me(B, "y", "214"),
          Me(B, "width", "12"),
          Me(B, "height", "7.5"),
          Me(B, "rx", "1.33"),
          Me(B, "fill", "#8CA4B0"),
          Me(V, "x", "299.5"),
          Me(V, "y", "200.5"),
          Me(V, "width", "12"),
          Me(V, "height", "10.5"),
          Me(V, "rx", "1.33"),
          Me(V, "fill", "#8CA4B0"),
          Me(I, "x", "290.5"),
          Me(I, "y", "209.5"),
          Me(I, "width", "6"),
          Me(I, "height", "12"),
          Me(I, "rx", "1.33"),
          Me(I, "fill", "#8CA4B0"),
          Me(S, "filter", "url(#filter4_d_30160_43106)"),
          Me(r, "filter", "url(#filter0_d_30160_43106)"),
          Me(F, "flood-opacity", "0"),
          Me(F, "result", "BackgroundImageFix"),
          Me(j, "in", "SourceAlpha"),
          Me(j, "type", "matrix"),
          Me(j, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(j, "result", "hardAlpha"),
          Me(H, "dx", "1.82099"),
          Me(H, "dy", "3.64198"),
          Me(z, "stdDeviation", "24.5833"),
          Me(Y, "in2", "hardAlpha"),
          Me(Y, "operator", "out"),
          Me(N, "type", "matrix"),
          Me(N, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.45 0"),
          Me(Z, "mode", "normal"),
          Me(Z, "in2", "BackgroundImageFix"),
          Me(Z, "result", "effect1_dropShadow_30160_43106"),
          Me(q, "mode", "normal"),
          Me(q, "in", "SourceGraphic"),
          Me(q, "in2", "effect1_dropShadow_30160_43106"),
          Me(q, "result", "shape"),
          Me(O, "id", "filter0_d_30160_43106"),
          Me(O, "x", "0.654323"),
          Me(O, "y", "0.475311"),
          Me(O, "width", "393.333"),
          Me(O, "height", "362.376"),
          Me(O, "filterUnits", "userSpaceOnUse"),
          Me(O, "color-interpolation-filters", "sRGB"),
          Me(G, "flood-opacity", "0"),
          Me(G, "result", "BackgroundImageFix"),
          Me(W, "mode", "normal"),
          Me(W, "in", "SourceGraphic"),
          Me(W, "in2", "BackgroundImageFix"),
          Me(W, "result", "shape"),
          Me(X, "in", "SourceAlpha"),
          Me(X, "type", "matrix"),
          Me(X, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(X, "result", "hardAlpha"),
          Me(J, "dy", "15.4784"),
          Me(Q, "stdDeviation", "10.9259"),
          Me(K, "in2", "hardAlpha"),
          Me(K, "operator", "arithmetic"),
          Me(K, "k2", "-1"),
          Me(K, "k3", "1"),
          Me(ee, "type", "matrix"),
          Me(ee, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"),
          Me(te, "mode", "normal"),
          Me(te, "in2", "shape"),
          Me(te, "result", "effect1_innerShadow_30160_43106"),
          Me(re, "in", "SourceAlpha"),
          Me(re, "type", "matrix"),
          Me(re, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(re, "result", "hardAlpha"),
          Me(ie, "dy", "-33.6883"),
          Me(ne, "stdDeviation", "10.9259"),
          Me(ae, "in2", "hardAlpha"),
          Me(ae, "operator", "arithmetic"),
          Me(ae, "k2", "-1"),
          Me(ae, "k3", "1"),
          Me(oe, "type", "matrix"),
          Me(oe, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.02 0"),
          Me(le, "mode", "normal"),
          Me(le, "in2", "effect1_innerShadow_30160_43106"),
          Me(le, "result", "effect2_innerShadow_30160_43106"),
          Me(R, "id", "filter1_ii_30160_43106"),
          Me(R, "x", "160.9"),
          Me(R, "y", "220.814"),
          Me(R, "width", "67.377"),
          Me(R, "height", "104.707"),
          Me(R, "filterUnits", "userSpaceOnUse"),
          Me(R, "color-interpolation-filters", "sRGB"),
          Me(ce, "flood-opacity", "0"),
          Me(ce, "result", "BackgroundImageFix"),
          Me(de, "in", "SourceAlpha"),
          Me(de, "type", "matrix"),
          Me(de, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(de, "result", "hardAlpha"),
          Me(ue, "dy", "3"),
          Me(fe, "stdDeviation", "4"),
          Me(he, "type", "matrix"),
          Me(he, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.09 0"),
          Me(pe, "mode", "normal"),
          Me(pe, "in2", "BackgroundImageFix"),
          Me(pe, "result", "effect1_dropShadow_30160_43106"),
          Me(ve, "mode", "normal"),
          Me(ve, "in", "SourceGraphic"),
          Me(ve, "in2", "effect1_dropShadow_30160_43106"),
          Me(ve, "result", "shape"),
          Me(se, "id", "filter2_d_30160_43106"),
          Me(se, "x", "60"),
          Me(se, "y", "126"),
          Me(se, "width", "47"),
          Me(se, "height", "47"),
          Me(se, "filterUnits", "userSpaceOnUse"),
          Me(se, "color-interpolation-filters", "sRGB"),
          Me(we, "flood-opacity", "0"),
          Me(we, "result", "BackgroundImageFix"),
          Me(xe, "in", "SourceAlpha"),
          Me(xe, "type", "matrix"),
          Me(xe, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(xe, "result", "hardAlpha"),
          Me(be, "dy", "3"),
          Me($e, "stdDeviation", "4"),
          Me(Ee, "type", "matrix"),
          Me(Ee, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.09 0"),
          Me(ke, "mode", "normal"),
          Me(ke, "in2", "BackgroundImageFix"),
          Me(ke, "result", "effect1_dropShadow_30160_43106"),
          Me(De, "mode", "normal"),
          Me(De, "in", "SourceGraphic"),
          Me(De, "in2", "effect1_dropShadow_30160_43106"),
          Me(De, "result", "shape"),
          Me(ye, "id", "filter3_d_30160_43106"),
          Me(ye, "x", "278"),
          Me(ye, "y", "126"),
          Me(ye, "width", "47"),
          Me(ye, "height", "47"),
          Me(ye, "filterUnits", "userSpaceOnUse"),
          Me(ye, "color-interpolation-filters", "sRGB"),
          Me(Te, "flood-opacity", "0"),
          Me(Te, "result", "BackgroundImageFix"),
          Me(Be, "in", "SourceAlpha"),
          Me(Be, "type", "matrix"),
          Me(Be, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"),
          Me(Be, "result", "hardAlpha"),
          Me(Ve, "dy", "4"),
          Me(Ie, "stdDeviation", "2"),
          Me(Pe, "in2", "hardAlpha"),
          Me(Pe, "operator", "out"),
          Me(Oe, "type", "matrix"),
          Me(Oe, "values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"),
          Me(Fe, "mode", "normal"),
          Me(Fe, "in2", "BackgroundImageFix"),
          Me(Fe, "result", "effect1_dropShadow_30160_43106"),
          Me(je, "mode", "normal"),
          Me(je, "in", "SourceGraphic"),
          Me(je, "in2", "effect1_dropShadow_30160_43106"),
          Me(je, "result", "shape"),
          Me(Se, "id", "filter4_d_30160_43106"),
          Me(Se, "x", "274"),
          Me(Se, "y", "188"),
          Me(Se, "width", "54"),
          Me(Se, "height", "54"),
          Me(Se, "filterUnits", "userSpaceOnUse"),
          Me(Se, "color-interpolation-filters", "sRGB"),
          Me(t, "class", "or-icon-tutorial-slide-summary svelte-1cqlklg"),
          Me(t, "width", "394"),
          Me(t, "height", "280"),
          Me(t, "viewBox", "0 0 394 280"),
          Me(t, "fill", "none"),
          Me(t, "xmlns", "http://www.w3.org/2000/svg"));
      },
      m(e, U) {
        (_e(e, t, U),
          ge(t, r),
          ge(r, i),
          ge(i, n),
          ge(r, a),
          ge(r, o),
          ge(r, l),
          ge(r, s),
          ge(r, c),
          ge(r, d),
          ge(r, u),
          ge(r, f),
          ge(r, h),
          ge(r, p),
          ge(r, g),
          ge(r, _),
          ge(r, m),
          ge(r, v),
          ge(r, y),
          ge(r, C),
          ge(r, w),
          ge(r, x),
          ge(r, b),
          ge(r, $),
          ge($, E),
          ge($, k),
          ge(r, M),
          ge(M, L),
          ge(M, D),
          ge(r, S),
          ge(S, T),
          ge(S, A),
          ge(S, B),
          ge(S, V),
          ge(S, I),
          ge(t, P),
          ge(P, O),
          ge(O, F),
          ge(O, j),
          ge(O, H),
          ge(O, z),
          ge(O, Y),
          ge(O, N),
          ge(O, Z),
          ge(O, q),
          ge(P, R),
          ge(R, G),
          ge(R, W),
          ge(R, X),
          ge(R, J),
          ge(R, Q),
          ge(R, K),
          ge(R, ee),
          ge(R, te),
          ge(R, re),
          ge(R, ie),
          ge(R, ne),
          ge(R, ae),
          ge(R, oe),
          ge(R, le),
          ge(P, se),
          ge(se, ce),
          ge(se, de),
          ge(se, ue),
          ge(se, fe),
          ge(se, he),
          ge(se, pe),
          ge(se, ve),
          ge(P, ye),
          ge(ye, we),
          ge(ye, xe),
          ge(ye, be),
          ge(ye, $e),
          ge(ye, Ee),
          ge(ye, ke),
          ge(ye, De),
          ge(P, Se),
          ge(Se, Te),
          ge(Se, Be),
          ge(Se, Ve),
          ge(Se, Ie),
          ge(Se, Pe),
          ge(Se, Oe),
          ge(Se, Fe),
          ge(Se, je));
      },
      p: U,
      i: U,
      o: U,
      d(e) {
        e && me(t);
      },
    };
  }
  function ou(e) {
    return [];
  }
  class lu extends gt {
    constructor(e) {
      (super(), pt(this, e, ou, au, J, {}));
    }
  }
  const su = ["navigate", "summary", "articles", "save", "share"];
  function cu() {
    const e = te(Lt);
    let t = 3;
    return (
      e.bookmarkArticle.enabled && (t += 1),
      e.shareArticle.enabled && (t += 1),
      t
    );
  }
  function du() {
    const e = te(or);
    or.set(Math.min(e + 1, cu()));
  }
  function uu() {
    const e = te(or);
    or.set(Math.max(1, e - 1));
  }
  function fu(e, t, r) {
    const i = e.slice();
    return ((i[7] = t[r]), i);
  }
  function hu(e) {
    let t, r;
    return (
      (t = new vr({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function pu(e) {
    let t, r, i, n, a;
    return (
      (r = new tn({})),
      {
        c() {
          ((t = ye("button")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "BUTTON", { class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          Me(
            t,
            "class",
            "or-tutorial-arrow or-tutorial-arrow-left svelte-pba5y6",
          );
        },
        m(o, l) {
          (_e(o, t, l),
            ut(r, t, null),
            (i = !0),
            n || ((a = $e(t, "click", e[6])), (n = !0)));
        },
        p: U,
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r), (n = !1), a());
        },
      }
    );
  }
  function gu(e) {
    let t;
    return {
      c() {
        ((t = ye("div")), this.h());
      },
      l(e) {
        ((t = Te(e, "DIV", { class: !0 })), Le(t).forEach(me), this.h());
      },
      h() {
        (Me(t, "class", "svelte-pba5y6"),
          je(t, "or-tutorial-active", e[7] + 1 === e[1]));
      },
      m(e, r) {
        _e(e, t, r);
      },
      p(e, r) {
        10 & r && je(t, "or-tutorial-active", e[7] + 1 === e[1]);
      },
      d(e) {
        e && me(t);
      },
    };
  }
  function _u(e) {
    let t, r, i, n, a;
    return (
      (r = new an({})),
      {
        c() {
          ((t = ye("button")), ct(r.$$.fragment), this.h());
        },
        l(e) {
          t = Te(e, "BUTTON", { class: !0 });
          var i = Le(t);
          (dt(r.$$.fragment, i), i.forEach(me), this.h());
        },
        h() {
          Me(
            t,
            "class",
            "or-tutorial-arrow or-tutorial-arrow-right svelte-pba5y6",
          );
        },
        m(o, l) {
          (_e(o, t, l),
            ut(r, t, null),
            (i = !0),
            n || ((a = $e(t, "click", e[5])), (n = !0)));
        },
        p: U,
        i(e) {
          i || (lt(r.$$.fragment, e), (i = !0));
        },
        o(e) {
          (st(r.$$.fragment, e), (i = !1));
        },
        d(e) {
          (e && me(t), ft(r), (n = !1), a());
        },
      }
    );
  }
  function mu(e) {
    let t,
      r,
      i,
      n,
      a,
      o,
      l,
      s,
      c,
      d,
      u,
      f,
      h,
      p,
      g,
      _,
      m,
      v,
      y,
      C,
      w,
      x,
      b = Mr(`cgs_pdf_reader_tutorial_${e[0]}_title`) + "",
      $ = Mr(`cgs_pdf_reader_tutorial_${e[0]}_description`) + "",
      E =
        Mr(
          e[1] === e[3]
            ? "cgs_pdf_reader_tutorial_start_to_read"
            : "cgs_pdf_reader_tutorial_skip",
        ) + "";
    r = new Oi({
      props: {
        class: "or-tutorial-close",
        onClick: e[4],
        $$slots: { default: [hu] },
        $$scope: { ctx: e },
      },
    });
    let k = e[1] > 1 && pu(e);
    var M = e[2];
    M && (l = He(M, {}));
    let L = [...Array(e[3]).keys()],
      D = [];
    for (let t = 0; t < L.length; t += 1) D[t] = gu(fu(e, L, t));
    let S = e[1] < e[3] && _u(e);
    return {
      c() {
        ((t = ye("div")),
          ct(r.$$.fragment),
          (i = xe()),
          k && k.c(),
          (n = xe()),
          (a = ye("div")),
          (o = ye("div")),
          l && ct(l.$$.fragment),
          (s = xe()),
          (c = ye("div")),
          (d = ye("div")),
          (u = xe()),
          (f = ye("div")),
          (h = xe()),
          (p = ye("div")),
          (g = ye("div")));
        for (let e = 0; e < D.length; e += 1) D[e].c();
        ((_ = xe()),
          (m = ye("button")),
          (v = we(E)),
          (y = xe()),
          S && S.c(),
          this.h());
      },
      l(e) {
        t = Te(e, "DIV", { class: !0 });
        var C = Le(t);
        (dt(r.$$.fragment, C),
          (i = Ve(C)),
          k && k.l(C),
          (n = Ve(C)),
          (a = Te(C, "DIV", { class: !0 })));
        var w = Le(a);
        o = Te(w, "DIV", { class: !0 });
        var x = Le(o);
        (l && dt(l.$$.fragment, x),
          x.forEach(me),
          (s = Ve(w)),
          (c = Te(w, "DIV", { class: !0 })));
        var b = Le(c);
        ((d = Te(b, "DIV", { class: !0 })),
          Le(d).forEach(me),
          (u = Ve(b)),
          (f = Te(b, "DIV", { class: !0 })),
          Le(f).forEach(me),
          b.forEach(me),
          (h = Ve(w)),
          (p = Te(w, "DIV", { class: !0 })));
        var $ = Le(p);
        g = Te($, "DIV", { class: !0 });
        var M = Le(g);
        for (let e = 0; e < D.length; e += 1) D[e].l(M);
        (M.forEach(me),
          (_ = Ve($)),
          (m = Te($, "BUTTON", { type: !0, class: !0 })));
        var L = Le(m);
        ((v = Be(L, E)),
          L.forEach(me),
          $.forEach(me),
          w.forEach(me),
          (y = Ve(C)),
          S && S.l(C),
          C.forEach(me),
          this.h());
      },
      h() {
        (Me(o, "class", "or-tutorial-header svelte-pba5y6"),
          Me(d, "class", "or-tutorial-title svelte-pba5y6"),
          Me(f, "class", "or-tutorial-description svelte-pba5y6"),
          Me(c, "class", "or-tutorial-content svelte-pba5y6"),
          Me(g, "class", "or-tutorial-steps svelte-pba5y6"),
          Me(m, "type", "button"),
          Me(m, "class", "svelte-pba5y6"),
          Me(p, "class", "or-tutorial-actions svelte-pba5y6"),
          Me(a, "class", "or-tutorial svelte-pba5y6"),
          Me(t, "class", "or-tutorial-backdrop svelte-pba5y6"));
      },
      m(E, M) {
        (_e(E, t, M),
          ut(r, t, null),
          ge(t, i),
          k && k.m(t, null),
          ge(t, n),
          ge(t, a),
          ge(a, o),
          l && ut(l, o, null),
          ge(a, s),
          ge(a, c),
          ge(c, d),
          (d.innerHTML = b),
          ge(c, u),
          ge(c, f),
          (f.innerHTML = $),
          ge(a, h),
          ge(a, p),
          ge(p, g));
        for (let e = 0; e < D.length; e += 1) D[e] && D[e].m(g, null);
        (ge(p, _),
          ge(p, m),
          ge(m, v),
          ge(t, y),
          S && S.m(t, null),
          (C = !0),
          w ||
            ((x = [
              $e(m, "click", e[4]),
              $e(a, "swipeleft", e[5]),
              $e(a, "swiperight", e[6]),
              ce(Qi.swipe.call(null, a)),
            ]),
            (w = !0)));
      },
      p(e, [i]) {
        const a = {};
        if (
          (1024 & i && (a.$$scope = { dirty: i, ctx: e }),
          r.$set(a),
          e[1] > 1
            ? k
              ? (k.p(e, i), 2 & i && lt(k, 1))
              : ((k = pu(e)), k.c(), lt(k, 1), k.m(t, n))
            : k &&
              (at(),
              st(k, 1, 1, () => {
                k = null;
              }),
              ot()),
          4 & i && M !== (M = e[2]))
        ) {
          if (l) {
            at();
            const e = l;
            (st(e.$$.fragment, 1, 0, () => {
              ft(e, 1);
            }),
              ot());
          }
          M
            ? ((l = He(M, {})),
              ct(l.$$.fragment),
              lt(l.$$.fragment, 1),
              ut(l, o, null))
            : (l = null);
        }
        if (
          ((!C || 1 & i) &&
            b !== (b = Mr(`cgs_pdf_reader_tutorial_${e[0]}_title`) + "") &&
            (d.innerHTML = b),
          (!C || 1 & i) &&
            $ !==
              ($ = Mr(`cgs_pdf_reader_tutorial_${e[0]}_description`) + "") &&
            (f.innerHTML = $),
          10 & i)
        ) {
          let t;
          for (L = [...Array(e[3]).keys()], t = 0; t < L.length; t += 1) {
            const r = fu(e, L, t);
            D[t] ? D[t].p(r, i) : ((D[t] = gu(r)), D[t].c(), D[t].m(g, null));
          }
          for (; t < D.length; t += 1) D[t].d(1);
          D.length = L.length;
        }
        ((!C || 2 & i) &&
          E !==
            (E =
              Mr(
                e[1] === e[3]
                  ? "cgs_pdf_reader_tutorial_start_to_read"
                  : "cgs_pdf_reader_tutorial_skip",
              ) + "") &&
          Ie(v, E),
          e[1] < e[3]
            ? S
              ? (S.p(e, i), 2 & i && lt(S, 1))
              : ((S = _u(e)), S.c(), lt(S, 1), S.m(t, null))
            : S &&
              (at(),
              st(S, 1, 1, () => {
                S = null;
              }),
              ot()));
      },
      i(e) {
        C ||
          (lt(r.$$.fragment, e),
          lt(k),
          l && lt(l.$$.fragment, e),
          lt(S),
          (C = !0));
      },
      o(e) {
        (st(r.$$.fragment, e),
          st(k),
          l && st(l.$$.fragment, e),
          st(S),
          (C = !1));
      },
      d(e) {
        (e && me(t),
          ft(r),
          k && k.d(),
          l && ft(l),
          ve(D, e),
          S && S.d(),
          (w = !1),
          W(x));
      },
    };
  }
  function vu(e, t, r) {
    let i;
    re(e, or, (e) => r(1, (i = e)));
    let n = "",
      a = null;
    const o = cu();
    return (
      (e.$$.update = () => {
        if (3 & e.$$.dirty)
          switch (
            (r(
              0,
              (n = (function () {
                const e = te(Lt);
                let t = te(or) - 1;
                return (
                  3 !== t || e.bookmarkArticle.enabled || (t += 1),
                  su[t]
                );
              })()),
            ),
            n)
          ) {
            case "navigate":
              r(2, (a = Qd));
              break;
            case "summary":
              r(2, (a = lu));
              break;
            case "articles":
              r(2, (a = Wd));
              break;
            case "save":
              r(2, (a = tu));
              break;
            case "share":
              r(2, (a = nu));
          }
      }),
      [
        n,
        i,
        a,
        o,
        function () {
          (se(or, (i = -1), i), Ei("orTutorialSeen", "true"));
        },
        function () {
          du();
        },
        function () {
          uu();
        },
      ]
    );
  }
  class yu extends gt {
    constructor(e) {
      (super(), pt(this, e, vu, mu, J, {}));
    }
  }
  function Cu(e) {
    const t = te(Ct),
      r = te(bt),
      i = te(Tt),
      n = te(Ut),
      a = te(zt),
      o = te(Yt),
      l = te(Zt),
      s = te(tr),
      c = te(or);
    if (
      ((e.ctrlKey || e.metaKey) &&
        "p" === e.key.toLowerCase() &&
        !t &&
        (e.preventDefault(), a || o || l || n || Un()),
      ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(e.key) &&
        e.preventDefault(),
      c > 0)
    )
      "ArrowLeft" === e.key ? uu() : "ArrowRight" === e.key && du();
    else if (l && !t)
      "ArrowLeft" === e.key ? bc() : "ArrowRight" === e.key && xc();
    else if (!(t || r || a || n))
      if (
        Wr() &&
        ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(e.key)
      ) {
        let t = 0,
          r = 0;
        const n = 5 * i;
        ("ArrowLeft" === e.key && (t = -n),
          "ArrowUp" === e.key && (r = -n),
          "ArrowRight" === e.key && (t = n),
          "ArrowDown" === e.key && (r = n),
          Xr(t, r, !0),
          Fr());
      } else if ("horizontal" === s)
        (!Zr() && "ArrowLeft" === e.key) || (Zr() && "ArrowRight" === e.key)
          ? Rr()
          : ((!Zr() && "ArrowRight" === e.key) ||
              (Zr() && "ArrowLeft" === e.key)) &&
            Ur();
      else {
        let t = 0;
        ("ArrowUp" === e.key && (t = -50),
          "ArrowDown" === e.key && (t = 50),
          Xr(0, t, !0),
          Fr());
      }
  }
  var wu = ur(function (e, t) {
      var r = "__lodash_hash_undefined__",
        i = 9007199254740991,
        n = "[object Arguments]",
        a = "[object Function]",
        o = "[object Object]",
        l = /^\[object .+?Constructor\]$/,
        s = /^(?:0|[1-9]\d*)$/,
        c = {};
      ((c["[object Float32Array]"] =
        c["[object Float64Array]"] =
        c["[object Int8Array]"] =
        c["[object Int16Array]"] =
        c["[object Int32Array]"] =
        c["[object Uint8Array]"] =
        c["[object Uint8ClampedArray]"] =
        c["[object Uint16Array]"] =
        c["[object Uint32Array]"] =
          !0),
        (c[n] =
          c["[object Array]"] =
          c["[object ArrayBuffer]"] =
          c["[object Boolean]"] =
          c["[object DataView]"] =
          c["[object Date]"] =
          c["[object Error]"] =
          c[a] =
          c["[object Map]"] =
          c["[object Number]"] =
          c[o] =
          c["[object RegExp]"] =
          c["[object Set]"] =
          c["[object String]"] =
          c["[object WeakMap]"] =
            !1));
      var d = "object" == typeof dr && dr && dr.Object === Object && dr,
        u = "object" == typeof self && self && self.Object === Object && self,
        f = d || u || Function("return this")(),
        h = t && !t.nodeType && t,
        p = h && e && !e.nodeType && e,
        g = p && p.exports === h,
        _ = g && d.process,
        m = (function () {
          try {
            var e = p && p.require && p.require("util").types;
            return e || (_ && _.binding && _.binding("util"));
          } catch (e) {}
        })(),
        v = m && m.isTypedArray;
      var y,
        C,
        w,
        x = Array.prototype,
        b = Function.prototype,
        $ = Object.prototype,
        E = f["__core-js_shared__"],
        k = b.toString,
        M = $.hasOwnProperty,
        L = (y = /[^.]+$/.exec((E && E.keys && E.keys.IE_PROTO) || ""))
          ? "Symbol(src)_1." + y
          : "",
        D = $.toString,
        S = k.call(Object),
        T = RegExp(
          "^" +
            k
              .call(M)
              .replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
              .replace(
                /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
                "$1.*?",
              ) +
            "$",
        ),
        A = g ? f.Buffer : void 0,
        B = f.Symbol,
        V = f.Uint8Array,
        I = A ? A.allocUnsafe : void 0,
        P =
          ((C = Object.getPrototypeOf),
          (w = Object),
          function (e) {
            return C(w(e));
          }),
        O = Object.create,
        F = $.propertyIsEnumerable,
        j = x.splice,
        H = B ? B.toStringTag : void 0,
        z = (function () {
          try {
            var e = he(Object, "defineProperty");
            return (e({}, "", {}), e);
          } catch (e) {}
        })(),
        Y = A ? A.isBuffer : void 0,
        N = Math.max,
        Z = Date.now,
        q = he(f, "Map"),
        U = he(Object, "create"),
        R = (function () {
          function e() {}
          return function (t) {
            if (!Ee(t)) return {};
            if (O) return O(t);
            e.prototype = t;
            var r = new e();
            return ((e.prototype = void 0), r);
          };
        })();
      function G(e) {
        var t = -1,
          r = null == e ? 0 : e.length;
        for (this.clear(); ++t < r;) {
          var i = e[t];
          this.set(i[0], i[1]);
        }
      }
      function W(e) {
        var t = -1,
          r = null == e ? 0 : e.length;
        for (this.clear(); ++t < r;) {
          var i = e[t];
          this.set(i[0], i[1]);
        }
      }
      function X(e) {
        var t = -1,
          r = null == e ? 0 : e.length;
        for (this.clear(); ++t < r;) {
          var i = e[t];
          this.set(i[0], i[1]);
        }
      }
      function J(e) {
        var t = (this.__data__ = new W(e));
        this.size = t.size;
      }
      function Q(e, t) {
        var r = Ce(e),
          i = !r && ye(e),
          n = !r && !i && xe(e),
          a = !r && !i && !n && Me(e),
          o = r || i || n || a,
          l = o
            ? (function (e, t) {
                for (var r = -1, i = Array(e); ++r < e;) i[r] = t(r);
                return i;
              })(e.length, String)
            : [],
          s = l.length;
        for (var c in e)
          (!t && !M.call(e, c)) ||
            (o &&
              ("length" == c ||
                (n && ("offset" == c || "parent" == c)) ||
                (a &&
                  ("buffer" == c || "byteLength" == c || "byteOffset" == c)) ||
                pe(c, s))) ||
            l.push(c);
        return l;
      }
      function K(e, t, r) {
        ((void 0 !== r && !ve(e[t], r)) || (void 0 === r && !(t in e))) &&
          re(e, t, r);
      }
      function ee(e, t, r) {
        var i = e[t];
        (M.call(e, t) && ve(i, r) && (void 0 !== r || t in e)) || re(e, t, r);
      }
      function te(e, t) {
        for (var r = e.length; r--;) if (ve(e[r][0], t)) return r;
        return -1;
      }
      function re(e, t, r) {
        "__proto__" == t && z
          ? z(e, t, {
              configurable: !0,
              enumerable: !0,
              value: r,
              writable: !0,
            })
          : (e[t] = r);
      }
      ((G.prototype.clear = function () {
        ((this.__data__ = U ? U(null) : {}), (this.size = 0));
      }),
        (G.prototype.delete = function (e) {
          var t = this.has(e) && delete this.__data__[e];
          return ((this.size -= t ? 1 : 0), t);
        }),
        (G.prototype.get = function (e) {
          var t = this.__data__;
          if (U) {
            var i = t[e];
            return i === r ? void 0 : i;
          }
          return M.call(t, e) ? t[e] : void 0;
        }),
        (G.prototype.has = function (e) {
          var t = this.__data__;
          return U ? void 0 !== t[e] : M.call(t, e);
        }),
        (G.prototype.set = function (e, t) {
          var i = this.__data__;
          return (
            (this.size += this.has(e) ? 0 : 1),
            (i[e] = U && void 0 === t ? r : t),
            this
          );
        }),
        (W.prototype.clear = function () {
          ((this.__data__ = []), (this.size = 0));
        }),
        (W.prototype.delete = function (e) {
          var t = this.__data__,
            r = te(t, e);
          return (
            !(r < 0) &&
            (r == t.length - 1 ? t.pop() : j.call(t, r, 1), --this.size, !0)
          );
        }),
        (W.prototype.get = function (e) {
          var t = this.__data__,
            r = te(t, e);
          return r < 0 ? void 0 : t[r][1];
        }),
        (W.prototype.has = function (e) {
          return te(this.__data__, e) > -1;
        }),
        (W.prototype.set = function (e, t) {
          var r = this.__data__,
            i = te(r, e);
          return (i < 0 ? (++this.size, r.push([e, t])) : (r[i][1] = t), this);
        }),
        (X.prototype.clear = function () {
          ((this.size = 0),
            (this.__data__ = {
              hash: new G(),
              map: new (q || W)(),
              string: new G(),
            }));
        }),
        (X.prototype.delete = function (e) {
          var t = fe(this, e).delete(e);
          return ((this.size -= t ? 1 : 0), t);
        }),
        (X.prototype.get = function (e) {
          return fe(this, e).get(e);
        }),
        (X.prototype.has = function (e) {
          return fe(this, e).has(e);
        }),
        (X.prototype.set = function (e, t) {
          var r = fe(this, e),
            i = r.size;
          return (r.set(e, t), (this.size += r.size == i ? 0 : 1), this);
        }),
        (J.prototype.clear = function () {
          ((this.__data__ = new W()), (this.size = 0));
        }),
        (J.prototype.delete = function (e) {
          var t = this.__data__,
            r = t.delete(e);
          return ((this.size = t.size), r);
        }),
        (J.prototype.get = function (e) {
          return this.__data__.get(e);
        }),
        (J.prototype.has = function (e) {
          return this.__data__.has(e);
        }),
        (J.prototype.set = function (e, t) {
          var r = this.__data__;
          if (r instanceof W) {
            var i = r.__data__;
            if (!q || i.length < 199)
              return (i.push([e, t]), (this.size = ++r.size), this);
            r = this.__data__ = new X(i);
          }
          return (r.set(e, t), (this.size = r.size), this);
        }));
      var ie,
        ne = function (e, t, r) {
          for (var i = -1, n = Object(e), a = r(e), o = a.length; o--;) {
            var l = a[ie ? o : ++i];
            if (!1 === t(n[l], l, n)) break;
          }
          return e;
        };
      function ae(e) {
        return null == e
          ? void 0 === e
            ? "[object Undefined]"
            : "[object Null]"
          : H && H in Object(e)
            ? (function (e) {
                var t = M.call(e, H),
                  r = e[H];
                try {
                  e[H] = void 0;
                  var i = !0;
                } catch (e) {}
                var n = D.call(e);
                i && (t ? (e[H] = r) : delete e[H]);
                return n;
              })(e)
            : (function (e) {
                return D.call(e);
              })(e);
      }
      function oe(e) {
        return ke(e) && ae(e) == n;
      }
      function le(e) {
        return (
          !(
            !Ee(e) ||
            (function (e) {
              return !!L && L in e;
            })(e)
          ) &&
          (be(e) ? T : l).test(
            (function (e) {
              if (null != e) {
                try {
                  return k.call(e);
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
      function se(e) {
        if (!Ee(e))
          return (function (e) {
            var t = [];
            if (null != e) for (var r in Object(e)) t.push(r);
            return t;
          })(e);
        var t = ge(e),
          r = [];
        for (var i in e)
          ("constructor" != i || (!t && M.call(e, i))) && r.push(i);
        return r;
      }
      function ce(e, t, r, i, n) {
        e !== t &&
          ne(
            t,
            function (a, l) {
              if ((n || (n = new J()), Ee(a)))
                !(function (e, t, r, i, n, a, l) {
                  var s = _e(e, r),
                    c = _e(t, r),
                    d = l.get(c);
                  if (d) return void K(e, r, d);
                  var u = a ? a(s, c, r + "", e, t, l) : void 0,
                    f = void 0 === u;
                  if (f) {
                    var h = Ce(c),
                      p = !h && xe(c),
                      g = !h && !p && Me(c);
                    ((u = c),
                      h || p || g
                        ? Ce(s)
                          ? (u = s)
                          : ke((C = s)) && we(C)
                            ? (u = (function (e, t) {
                                var r = -1,
                                  i = e.length;
                                t || (t = Array(i));
                                for (; ++r < i;) t[r] = e[r];
                                return t;
                              })(s))
                            : p
                              ? ((f = !1),
                                (u = (function (e, t) {
                                  if (t) return e.slice();
                                  var r = e.length,
                                    i = I ? I(r) : new e.constructor(r);
                                  return (e.copy(i), i);
                                })(c, !0)))
                              : g
                                ? ((f = !1),
                                  (_ = c),
                                  (m = !0
                                    ? ((v = _.buffer),
                                      (y = new v.constructor(v.byteLength)),
                                      new V(y).set(new V(v)),
                                      y)
                                    : _.buffer),
                                  (u = new _.constructor(
                                    m,
                                    _.byteOffset,
                                    _.length,
                                  )))
                                : (u = [])
                        : (function (e) {
                              if (!ke(e) || ae(e) != o) return !1;
                              var t = P(e);
                              if (null === t) return !0;
                              var r = M.call(t, "constructor") && t.constructor;
                              return (
                                "function" == typeof r &&
                                r instanceof r &&
                                k.call(r) == S
                              );
                            })(c) || ye(c)
                          ? ((u = s),
                            ye(s)
                              ? (u = (function (e) {
                                  return (function (e, t, r, i) {
                                    var n = !r;
                                    r || (r = {});
                                    var a = -1,
                                      o = t.length;
                                    for (; ++a < o;) {
                                      var l = t[a],
                                        s = i ? i(r[l], e[l], l, r, e) : void 0;
                                      (void 0 === s && (s = e[l]),
                                        n ? re(r, l, s) : ee(r, l, s));
                                    }
                                    return r;
                                  })(e, Le(e));
                                })(s))
                              : (Ee(s) && !be(s)) ||
                                (u = (function (e) {
                                  return "function" != typeof e.constructor ||
                                    ge(e)
                                    ? {}
                                    : R(P(e));
                                })(c)))
                          : (f = !1));
                  }
                  var _, m, v, y;
                  var C;
                  f && (l.set(c, u), n(u, c, i, a, l), l.delete(c));
                  K(e, r, u);
                })(e, t, l, r, ce, i, n);
              else {
                var s = i ? i(_e(e, l), a, l + "", e, t, n) : void 0;
                (void 0 === s && (s = a), K(e, l, s));
              }
            },
            Le,
          );
      }
      function de(e, t) {
        return me(
          (function (e, t, r) {
            return (
              (t = N(void 0 === t ? e.length - 1 : t, 0)),
              function () {
                for (
                  var i = arguments,
                    n = -1,
                    a = N(i.length - t, 0),
                    o = Array(a);
                  ++n < a;
                )
                  o[n] = i[t + n];
                n = -1;
                for (var l = Array(t + 1); ++n < t;) l[n] = i[n];
                return (
                  (l[t] = r(o)),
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
                  })(e, this, l)
                );
              }
            );
          })(e, t, Te),
          e + "",
        );
      }
      var ue = z
        ? function (e, t) {
            return z(e, "toString", {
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
        : Te;
      function fe(e, t) {
        var r,
          i,
          n = e.__data__;
        return (
          "string" == (i = typeof (r = t)) ||
          "number" == i ||
          "symbol" == i ||
          "boolean" == i
            ? "__proto__" !== r
            : null === r
        )
          ? n["string" == typeof t ? "string" : "hash"]
          : n.map;
      }
      function he(e, t) {
        var r = (function (e, t) {
          return null == e ? void 0 : e[t];
        })(e, t);
        return le(r) ? r : void 0;
      }
      function pe(e, t) {
        var r = typeof e;
        return (
          !!(t = null == t ? i : t) &&
          ("number" == r || ("symbol" != r && s.test(e))) &&
          e > -1 &&
          e % 1 == 0 &&
          e < t
        );
      }
      function ge(e) {
        var t = e && e.constructor;
        return e === (("function" == typeof t && t.prototype) || $);
      }
      function _e(e, t) {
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
          var i = Z(),
            n = 16 - (i - r);
          if (((r = i), n > 0)) {
            if (++t >= 800) return arguments[0];
          } else t = 0;
          return e.apply(void 0, arguments);
        };
      })(ue);
      function ve(e, t) {
        return e === t || (e != e && t != t);
      }
      var ye = oe(
          (function () {
            return arguments;
          })(),
        )
          ? oe
          : function (e) {
              return ke(e) && M.call(e, "callee") && !F.call(e, "callee");
            },
        Ce = Array.isArray;
      function we(e) {
        return null != e && $e(e.length) && !be(e);
      }
      var xe =
        Y ||
        function () {
          return !1;
        };
      function be(e) {
        if (!Ee(e)) return !1;
        var t = ae(e);
        return (
          t == a ||
          "[object GeneratorFunction]" == t ||
          "[object AsyncFunction]" == t ||
          "[object Proxy]" == t
        );
      }
      function $e(e) {
        return "number" == typeof e && e > -1 && e % 1 == 0 && e <= i;
      }
      function Ee(e) {
        var t = typeof e;
        return null != e && ("object" == t || "function" == t);
      }
      function ke(e) {
        return null != e && "object" == typeof e;
      }
      var Me = v
        ? (function (e) {
            return function (t) {
              return e(t);
            };
          })(v)
        : function (e) {
            return ke(e) && $e(e.length) && !!c[ae(e)];
          };
      function Le(e) {
        return we(e) ? Q(e, !0) : se(e);
      }
      var De,
        Se =
          ((De = function (e, t, r) {
            ce(e, t, r);
          }),
          de(function (e, t) {
            var r = -1,
              i = t.length,
              n = i > 1 ? t[i - 1] : void 0,
              a = i > 2 ? t[2] : void 0;
            for (
              n = De.length > 3 && "function" == typeof n ? (i--, n) : void 0,
                a &&
                  (function (e, t, r) {
                    if (!Ee(r)) return !1;
                    var i = typeof t;
                    return (
                      !!("number" == i
                        ? we(r) && pe(t, r.length)
                        : "string" == i && (t in r)) && ve(r[t], e)
                    );
                  })(t[0], t[1], a) &&
                  ((n = i < 3 ? void 0 : n), (i = 1)),
                e = Object(e);
              ++r < i;
            ) {
              var o = t[r];
              o && De(e, o, r, n);
            }
            return e;
          }));
      function Te(e) {
        return e;
      }
      e.exports = Se;
    }),
    xu = ur(function (e, t) {
      var r = "__lodash_hash_undefined__",
        i = 9007199254740991,
        n = "[object Arguments]",
        a = "[object Array]",
        o = "[object Boolean]",
        l = "[object Date]",
        s = "[object Error]",
        c = "[object Function]",
        d = "[object Map]",
        u = "[object Number]",
        f = "[object Object]",
        h = "[object Promise]",
        p = "[object RegExp]",
        g = "[object Set]",
        _ = "[object String]",
        m = "[object Symbol]",
        v = "[object WeakMap]",
        y = "[object ArrayBuffer]",
        C = "[object DataView]",
        w = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        x = /^\w*$/,
        b = /^\./,
        $ =
          /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        E = /\\(\\)?/g,
        k = /^\[object .+?Constructor\]$/,
        M = /^(?:0|[1-9]\d*)$/,
        L = {};
      ((L["[object Float32Array]"] =
        L["[object Float64Array]"] =
        L["[object Int8Array]"] =
        L["[object Int16Array]"] =
        L["[object Int32Array]"] =
        L["[object Uint8Array]"] =
        L["[object Uint8ClampedArray]"] =
        L["[object Uint16Array]"] =
        L["[object Uint32Array]"] =
          !0),
        (L[n] =
          L[a] =
          L[y] =
          L[o] =
          L[C] =
          L[l] =
          L[s] =
          L[c] =
          L[d] =
          L[u] =
          L[f] =
          L[p] =
          L[g] =
          L[_] =
          L[v] =
            !1));
      var D = "object" == typeof dr && dr && dr.Object === Object && dr,
        S = "object" == typeof self && self && self.Object === Object && self,
        T = D || S || Function("return this")(),
        A = t && !t.nodeType && t,
        B = A && e && !e.nodeType && e,
        V = B && B.exports === A && D.process,
        I = (function () {
          try {
            return V && V.binding("util");
          } catch (e) {}
        })(),
        P = I && I.isTypedArray;
      function O(e, t) {
        for (var r = -1, i = t.length, n = e.length; ++r < i;) e[n + r] = t[r];
        return e;
      }
      function F(e, t) {
        for (var r = -1, i = e ? e.length : 0; ++r < i;)
          if (t(e[r], r, e)) return !0;
        return !1;
      }
      function j(e) {
        var t = !1;
        if (null != e && "function" != typeof e.toString)
          try {
            t = !!(e + "");
          } catch (e) {}
        return t;
      }
      function H(e) {
        var t = -1,
          r = Array(e.size);
        return (
          e.forEach(function (e, i) {
            r[++t] = [i, e];
          }),
          r
        );
      }
      function z(e, t) {
        return function (r) {
          return e(t(r));
        };
      }
      function Y(e) {
        var t = -1,
          r = Array(e.size);
        return (
          e.forEach(function (e) {
            r[++t] = e;
          }),
          r
        );
      }
      var N,
        Z = Array.prototype,
        q = Function.prototype,
        U = Object.prototype,
        R = T["__core-js_shared__"],
        G = (N = /[^.]+$/.exec((R && R.keys && R.keys.IE_PROTO) || ""))
          ? "Symbol(src)_1." + N
          : "",
        W = q.toString,
        X = U.hasOwnProperty,
        J = U.toString,
        Q = RegExp(
          "^" +
            W.call(X)
              .replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
              .replace(
                /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
                "$1.*?",
              ) +
            "$",
        ),
        K = T.Symbol,
        ee = T.Uint8Array,
        te = z(Object.getPrototypeOf, Object),
        re = U.propertyIsEnumerable,
        ie = Z.splice,
        ne = Object.getOwnPropertySymbols,
        ae = z(Object.keys, Object),
        oe = Oe(T, "DataView"),
        le = Oe(T, "Map"),
        se = Oe(T, "Promise"),
        ce = Oe(T, "Set"),
        de = Oe(T, "WeakMap"),
        ue = Oe(Object, "create"),
        fe = Ge(oe),
        he = Ge(le),
        pe = Ge(se),
        ge = Ge(ce),
        _e = Ge(de),
        me = K ? K.prototype : void 0,
        ve = me ? me.valueOf : void 0,
        ye = me ? me.toString : void 0;
      function Ce(e) {
        var t = -1,
          r = e ? e.length : 0;
        for (this.clear(); ++t < r;) {
          var i = e[t];
          this.set(i[0], i[1]);
        }
      }
      function we(e) {
        var t = -1,
          r = e ? e.length : 0;
        for (this.clear(); ++t < r;) {
          var i = e[t];
          this.set(i[0], i[1]);
        }
      }
      function xe(e) {
        var t = -1,
          r = e ? e.length : 0;
        for (this.clear(); ++t < r;) {
          var i = e[t];
          this.set(i[0], i[1]);
        }
      }
      function be(e) {
        var t = -1,
          r = e ? e.length : 0;
        for (this.__data__ = new xe(); ++t < r;) this.add(e[t]);
      }
      function $e(e) {
        this.__data__ = new we(e);
      }
      function Ee(e, t) {
        var r =
            Qe(e) || Je(e)
              ? (function (e, t) {
                  for (var r = -1, i = Array(e); ++r < e;) i[r] = t(r);
                  return i;
                })(e.length, String)
              : [],
          i = r.length,
          n = !!i;
        for (var a in e)
          (!t && !X.call(e, a)) ||
            (n && ("length" == a || ze(a, i))) ||
            r.push(a);
        return r;
      }
      function ke(e, t) {
        for (var r = e.length; r--;) if (Xe(e[r][0], t)) return r;
        return -1;
      }
      function Me(e, t) {
        for (
          var r = 0, i = (t = Ye(t, e) ? [t] : Be(t)).length;
          null != e && r < i;
        )
          e = e[Re(t[r++])];
        return r && r == i ? e : void 0;
      }
      function Le(e, t) {
        return null != e && t in Object(e);
      }
      function De(e, t, r, i, c) {
        return (
          e === t ||
          (null == e || null == t || (!rt(e) && !it(t))
            ? e != e && t != t
            : (function (e, t, r, i, c, h) {
                var v = Qe(e),
                  w = Qe(t),
                  x = a,
                  b = a;
                v || (x = (x = He(e)) == n ? f : x);
                w || (b = (b = He(t)) == n ? f : b);
                var $ = x == f && !j(e),
                  E = b == f && !j(t),
                  k = x == b;
                if (k && !$)
                  return (
                    h || (h = new $e()),
                    v || ot(e)
                      ? Ve(e, t, r, i, c, h)
                      : (function (e, t, r, i, n, a, c) {
                          switch (r) {
                            case C:
                              if (
                                e.byteLength != t.byteLength ||
                                e.byteOffset != t.byteOffset
                              )
                                return !1;
                              ((e = e.buffer), (t = t.buffer));
                            case y:
                              return !(
                                e.byteLength != t.byteLength ||
                                !i(new ee(e), new ee(t))
                              );
                            case o:
                            case l:
                            case u:
                              return Xe(+e, +t);
                            case s:
                              return e.name == t.name && e.message == t.message;
                            case p:
                            case _:
                              return e == t + "";
                            case d:
                              var f = H;
                            case g:
                              var h = 2 & a;
                              if ((f || (f = Y), e.size != t.size && !h))
                                return !1;
                              var v = c.get(e);
                              if (v) return v == t;
                              ((a |= 1), c.set(e, t));
                              var w = Ve(f(e), f(t), i, n, a, c);
                              return (c.delete(e), w);
                            case m:
                              if (ve) return ve.call(e) == ve.call(t);
                          }
                          return !1;
                        })(e, t, x, r, i, c, h)
                  );
                if (!(2 & c)) {
                  var M = $ && X.call(e, "__wrapped__"),
                    L = E && X.call(t, "__wrapped__");
                  if (M || L) {
                    var D = M ? e.value() : e,
                      S = L ? t.value() : t;
                    return (h || (h = new $e()), r(D, S, i, c, h));
                  }
                }
                if (!k) return !1;
                return (
                  h || (h = new $e()),
                  (function (e, t, r, i, n, a) {
                    var o = 2 & n,
                      l = lt(e),
                      s = l.length,
                      c = lt(t),
                      d = c.length;
                    if (s != d && !o) return !1;
                    var u = s;
                    for (; u--;) {
                      var f = l[u];
                      if (!(o ? f in t : X.call(t, f))) return !1;
                    }
                    var h = a.get(e);
                    if (h && a.get(t)) return h == t;
                    var p = !0;
                    (a.set(e, t), a.set(t, e));
                    var g = o;
                    for (; ++u < s;) {
                      var _ = e[(f = l[u])],
                        m = t[f];
                      if (i)
                        var v = o ? i(m, _, f, t, e, a) : i(_, m, f, e, t, a);
                      if (!(void 0 === v ? _ === m || r(_, m, i, n, a) : v)) {
                        p = !1;
                        break;
                      }
                      g || (g = "constructor" == f);
                    }
                    if (p && !g) {
                      var y = e.constructor,
                        C = t.constructor;
                      y == C ||
                        !("constructor" in e) ||
                        !("constructor" in t) ||
                        ("function" == typeof y &&
                          y instanceof y &&
                          "function" == typeof C &&
                          C instanceof C) ||
                        (p = !1);
                    }
                    return (a.delete(e), a.delete(t), p);
                  })(e, t, r, i, c, h)
                );
              })(e, t, De, r, i, c))
        );
      }
      function Se(e) {
        return (
          !(!rt(e) || ((t = e), G && G in t)) &&
          (et(e) || j(e) ? Q : k).test(Ge(e))
        );
        var t;
      }
      function Te(e) {
        return "function" == typeof e
          ? e
          : null == e
            ? ct
            : "object" == typeof e
              ? Qe(e)
                ? (function (e, t) {
                    if (Ye(e) && Ze(t)) return qe(Re(e), t);
                    return function (r) {
                      var i = (function (e, t, r) {
                        var i = null == e ? void 0 : Me(e, t);
                        return void 0 === i ? r : i;
                      })(r, e);
                      return void 0 === i && i === t
                        ? (function (e, t) {
                            return (
                              null != e &&
                              (function (e, t, r) {
                                t = Ye(t, e) ? [t] : Be(t);
                                var i,
                                  n = -1,
                                  a = t.length;
                                for (; ++n < a;) {
                                  var o = Re(t[n]);
                                  if (!(i = null != e && r(e, o))) break;
                                  e = e[o];
                                }
                                if (i) return i;
                                a = e ? e.length : 0;
                                return (
                                  !!a && tt(a) && ze(o, a) && (Qe(e) || Je(e))
                                );
                              })(e, t, Le)
                            );
                          })(r, e)
                        : De(t, i, void 0, 3);
                    };
                  })(e[0], e[1])
                : (function (e) {
                    var t = (function (e) {
                      var t = lt(e),
                        r = t.length;
                      for (; r--;) {
                        var i = t[r],
                          n = e[i];
                        t[r] = [i, n, Ze(n)];
                      }
                      return t;
                    })(e);
                    if (1 == t.length && t[0][2]) return qe(t[0][0], t[0][1]);
                    return function (r) {
                      return (
                        r === e ||
                        (function (e, t, r, i) {
                          var n = r.length,
                            a = n,
                            o = !i;
                          if (null == e) return !a;
                          for (e = Object(e); n--;) {
                            var l = r[n];
                            if (o && l[2] ? l[1] !== e[l[0]] : !(l[0] in e))
                              return !1;
                          }
                          for (; ++n < a;) {
                            var s = (l = r[n])[0],
                              c = e[s],
                              d = l[1];
                            if (o && l[2]) {
                              if (void 0 === c && !(s in e)) return !1;
                            } else {
                              var u = new $e();
                              if (i) var f = i(c, d, s, e, t, u);
                              if (!(void 0 === f ? De(d, c, i, 3, u) : f))
                                return !1;
                            }
                          }
                          return !0;
                        })(r, e, t)
                      );
                    };
                  })(e)
              : Ye((t = e))
                ? ((r = Re(t)),
                  function (e) {
                    return null == e ? void 0 : e[r];
                  })
                : (function (e) {
                    return function (t) {
                      return Me(t, e);
                    };
                  })(t);
        var t, r;
      }
      function Ae(e) {
        if (!rt(e))
          return (function (e) {
            var t = [];
            if (null != e) for (var r in Object(e)) t.push(r);
            return t;
          })(e);
        var t = Ne(e),
          r = [];
        for (var i in e)
          ("constructor" != i || (!t && X.call(e, i))) && r.push(i);
        return r;
      }
      function Be(e) {
        return Qe(e) ? e : Ue(e);
      }
      function Ve(e, t, r, i, n, a) {
        var o = 2 & n,
          l = e.length,
          s = t.length;
        if (l != s && !(o && s > l)) return !1;
        var c = a.get(e);
        if (c && a.get(t)) return c == t;
        var d = -1,
          u = !0,
          f = 1 & n ? new be() : void 0;
        for (a.set(e, t), a.set(t, e); ++d < l;) {
          var h = e[d],
            p = t[d];
          if (i) var g = o ? i(p, h, d, t, e, a) : i(h, p, d, e, t, a);
          if (void 0 !== g) {
            if (g) continue;
            u = !1;
            break;
          }
          if (f) {
            if (
              !F(t, function (e, t) {
                if (!f.has(t) && (h === e || r(h, e, i, n, a))) return f.add(t);
              })
            ) {
              u = !1;
              break;
            }
          } else if (h !== p && !r(h, p, i, n, a)) {
            u = !1;
            break;
          }
        }
        return (a.delete(e), a.delete(t), u);
      }
      function Ie(e) {
        return (function (e, t, r) {
          var i = t(e);
          return Qe(e) ? i : O(i, r(e));
        })(e, st, je);
      }
      function Pe(e, t) {
        var r,
          i,
          n = e.__data__;
        return (
          "string" == (i = typeof (r = t)) ||
          "number" == i ||
          "symbol" == i ||
          "boolean" == i
            ? "__proto__" !== r
            : null === r
        )
          ? n["string" == typeof t ? "string" : "hash"]
          : n.map;
      }
      function Oe(e, t) {
        var r = (function (e, t) {
          return null == e ? void 0 : e[t];
        })(e, t);
        return Se(r) ? r : void 0;
      }
      ((Ce.prototype.clear = function () {
        this.__data__ = ue ? ue(null) : {};
      }),
        (Ce.prototype.delete = function (e) {
          return this.has(e) && delete this.__data__[e];
        }),
        (Ce.prototype.get = function (e) {
          var t = this.__data__;
          if (ue) {
            var i = t[e];
            return i === r ? void 0 : i;
          }
          return X.call(t, e) ? t[e] : void 0;
        }),
        (Ce.prototype.has = function (e) {
          var t = this.__data__;
          return ue ? void 0 !== t[e] : X.call(t, e);
        }),
        (Ce.prototype.set = function (e, t) {
          return ((this.__data__[e] = ue && void 0 === t ? r : t), this);
        }),
        (we.prototype.clear = function () {
          this.__data__ = [];
        }),
        (we.prototype.delete = function (e) {
          var t = this.__data__,
            r = ke(t, e);
          return (
            !(r < 0) && (r == t.length - 1 ? t.pop() : ie.call(t, r, 1), !0)
          );
        }),
        (we.prototype.get = function (e) {
          var t = this.__data__,
            r = ke(t, e);
          return r < 0 ? void 0 : t[r][1];
        }),
        (we.prototype.has = function (e) {
          return ke(this.__data__, e) > -1;
        }),
        (we.prototype.set = function (e, t) {
          var r = this.__data__,
            i = ke(r, e);
          return (i < 0 ? r.push([e, t]) : (r[i][1] = t), this);
        }),
        (xe.prototype.clear = function () {
          this.__data__ = {
            hash: new Ce(),
            map: new (le || we)(),
            string: new Ce(),
          };
        }),
        (xe.prototype.delete = function (e) {
          return Pe(this, e).delete(e);
        }),
        (xe.prototype.get = function (e) {
          return Pe(this, e).get(e);
        }),
        (xe.prototype.has = function (e) {
          return Pe(this, e).has(e);
        }),
        (xe.prototype.set = function (e, t) {
          return (Pe(this, e).set(e, t), this);
        }),
        (be.prototype.add = be.prototype.push =
          function (e) {
            return (this.__data__.set(e, r), this);
          }),
        (be.prototype.has = function (e) {
          return this.__data__.has(e);
        }),
        ($e.prototype.clear = function () {
          this.__data__ = new we();
        }),
        ($e.prototype.delete = function (e) {
          return this.__data__.delete(e);
        }),
        ($e.prototype.get = function (e) {
          return this.__data__.get(e);
        }),
        ($e.prototype.has = function (e) {
          return this.__data__.has(e);
        }),
        ($e.prototype.set = function (e, t) {
          var r = this.__data__;
          if (r instanceof we) {
            var i = r.__data__;
            if (!le || i.length < 199) return (i.push([e, t]), this);
            r = this.__data__ = new xe(i);
          }
          return (r.set(e, t), this);
        }));
      var Fe = ne ? z(ne, Object) : dt,
        je = ne
          ? function (e) {
              for (var t = []; e;) (O(t, Fe(e)), (e = te(e)));
              return t;
            }
          : dt,
        He = function (e) {
          return J.call(e);
        };
      function ze(e, t) {
        return (
          !!(t = null == t ? i : t) &&
          ("number" == typeof e || M.test(e)) &&
          e > -1 &&
          e % 1 == 0 &&
          e < t
        );
      }
      function Ye(e, t) {
        if (Qe(e)) return !1;
        var r = typeof e;
        return (
          !(
            "number" != r &&
            "symbol" != r &&
            "boolean" != r &&
            null != e &&
            !nt(e)
          ) ||
          x.test(e) ||
          !w.test(e) ||
          (null != t && e in Object(t))
        );
      }
      function Ne(e) {
        var t = e && e.constructor;
        return e === (("function" == typeof t && t.prototype) || U);
      }
      function Ze(e) {
        return e == e && !rt(e);
      }
      function qe(e, t) {
        return function (r) {
          return null != r && r[e] === t && (void 0 !== t || e in Object(r));
        };
      }
      ((oe && He(new oe(new ArrayBuffer(1))) != C) ||
        (le && He(new le()) != d) ||
        (se && He(se.resolve()) != h) ||
        (ce && He(new ce()) != g) ||
        (de && He(new de()) != v)) &&
        (He = function (e) {
          var t = J.call(e),
            r = t == f ? e.constructor : void 0,
            i = r ? Ge(r) : void 0;
          if (i)
            switch (i) {
              case fe:
                return C;
              case he:
                return d;
              case pe:
                return h;
              case ge:
                return g;
              case _e:
                return v;
            }
          return t;
        });
      var Ue = We(function (e) {
        var t;
        e =
          null == (t = e)
            ? ""
            : (function (e) {
                if ("string" == typeof e) return e;
                if (nt(e)) return ye ? ye.call(e) : "";
                var t = e + "";
                return "0" == t && 1 / e == -1 / 0 ? "-0" : t;
              })(t);
        var r = [];
        return (
          b.test(e) && r.push(""),
          e.replace($, function (e, t, i, n) {
            r.push(i ? n.replace(E, "$1") : t || e);
          }),
          r
        );
      });
      function Re(e) {
        if ("string" == typeof e || nt(e)) return e;
        var t = e + "";
        return "0" == t && 1 / e == -1 / 0 ? "-0" : t;
      }
      function Ge(e) {
        if (null != e) {
          try {
            return W.call(e);
          } catch (e) {}
          try {
            return e + "";
          } catch (e) {}
        }
        return "";
      }
      function We(e, t) {
        if ("function" != typeof e || (t && "function" != typeof t))
          throw new TypeError("Expected a function");
        var r = function () {
          var i = arguments,
            n = t ? t.apply(this, i) : i[0],
            a = r.cache;
          if (a.has(n)) return a.get(n);
          var o = e.apply(this, i);
          return ((r.cache = a.set(n, o)), o);
        };
        return ((r.cache = new (We.Cache || xe)()), r);
      }
      function Xe(e, t) {
        return e === t || (e != e && t != t);
      }
      function Je(e) {
        return (
          (function (e) {
            return it(e) && Ke(e);
          })(e) &&
          X.call(e, "callee") &&
          (!re.call(e, "callee") || J.call(e) == n)
        );
      }
      We.Cache = xe;
      var Qe = Array.isArray;
      function Ke(e) {
        return null != e && tt(e.length) && !et(e);
      }
      function et(e) {
        var t = rt(e) ? J.call(e) : "";
        return t == c || "[object GeneratorFunction]" == t;
      }
      function tt(e) {
        return "number" == typeof e && e > -1 && e % 1 == 0 && e <= i;
      }
      function rt(e) {
        var t = typeof e;
        return !!e && ("object" == t || "function" == t);
      }
      function it(e) {
        return !!e && "object" == typeof e;
      }
      function nt(e) {
        return "symbol" == typeof e || (it(e) && J.call(e) == m);
      }
      var at,
        ot = P
          ? ((at = P),
            function (e) {
              return at(e);
            })
          : function (e) {
              return it(e) && tt(e.length) && !!L[J.call(e)];
            };
      function lt(e) {
        return Ke(e)
          ? Ee(e)
          : (function (e) {
              if (!Ne(e)) return ae(e);
              var t = [];
              for (var r in Object(e))
                X.call(e, r) && "constructor" != r && t.push(r);
              return t;
            })(e);
      }
      function st(e) {
        return Ke(e) ? Ee(e, !0) : Ae(e);
      }
      function ct(e) {
        return e;
      }
      function dt() {
        return [];
      }
      e.exports = function (e, t) {
        return null == e
          ? {}
          : (function (e, t, r) {
              for (var i = -1, n = t.length, a = {}; ++i < n;) {
                var o = t[i],
                  l = e[o];
                r(l, o) && (a[o] = l);
              }
              return a;
            })(e, Ie(e), Te(t));
      };
    }),
    bu = {
      _backCoverAdDelay: 5e3,
      _backCoverSaveSeen: !1,
      _debug: !1,
      _splashScreenDelay: 2e3,
      target: document.body,
      issueId: "",
      endpoint: "",
      language: "fr",
      logo: "",
      titleDateFormat: "dddd LL",
      startPage: 1,
      zoomMin: 1,
      zoomMax: 5,
      ambient: { enabled: !0, default: "auto" },
      ambientArticle: { enabled: !0, default: "auto" },
      articles: {
        enabled: !0,
        boxes: !0,
        allowTextSelection: !1,
        enrichmentsIconSet: "standard",
        forceTemplate: void 0,
        croppedImages: !0,
      },
      bookmarkArticle: {
        enabled: !1,
        bookmarkedArticles: [],
        set: !1,
        unset: !1,
      },
      bookmarkPage: {
        enabled: !1,
        bookmarkedPages: [],
        libraryCta: () => {},
        set: !1,
        unset: !1,
      },
      flatplan: { enabled: !0, default: !1 },
      fonts: [],
      pageMode: "responsive",
      print: { page: !1, article: !1 },
      renewTicket: { enabled: !1, lifetime: 600, headers: {}, url: "" },
      scrollMode: { enabled: !0, default: "horizontal" },
      search: { enabled: !1, default: !1 },
      share: { enabled: !1, default: !1, link: "", platforms: ["email"] },
      shareArticle: {
        enabled: !1,
        default: !1,
        baseUrl: void 0,
        imagePlaceholder: void 0,
      },
      summary: { enabled: !0, default: !1 },
      textToSpeech: { enabled: !1 },
      tutorial: { enabled: !0 },
      watermark: { enabled: !1, text: "" },
      listen: !1,
      closeButton: () => {
        history.go(-1);
      },
    };
  class $u extends gt {
    constructor(e) {
      (super(), pt(this, e, null, null, J, {}));
    }
  }
  (ur(function (e, t) {
    e.exports = (function (e) {
      function t(e) {
        return e && "object" == typeof e && "default" in e ? e : { default: e };
      }
      var r = t(e),
        i = {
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
      return (r.default.locale(i, null, !0), i);
    })(fr);
  }),
    ur(function (e, t) {
      e.exports = (function (e) {
        function t(e) {
          return e && "object" == typeof e && "default" in e
            ? e
            : { default: e };
        }
        var r = t(e),
          i = {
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
        function n(e, t, r) {
          var n = i[r];
          return (Array.isArray(n) && (n = n[t ? 0 : 1]), n.replace("%d", e));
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
            s: n,
            m: n,
            mm: n,
            h: n,
            hh: n,
            d: n,
            dd: n,
            M: n,
            MM: n,
            y: n,
            yy: n,
          },
        };
        return (r.default.locale(a, null, !0), a);
      })(fr);
    }),
    ur(function (e, t) {
      e.exports = (function (e) {
        function t(e) {
          return e && "object" == typeof e && "default" in e
            ? e
            : { default: e };
        }
        var r = t(e),
          i = {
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
        return (r.default.locale(i, null, !0), i);
      })(fr);
    }),
    ur(function (e, t) {
      e.exports = (function (e) {
        function t(e) {
          return e && "object" == typeof e && "default" in e
            ? e
            : { default: e };
        }
        var r = t(e),
          i = {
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
        return (r.default.locale(i, null, !0), i);
      })(fr);
    }),
    ur(function (e, t) {
      e.exports = (function (e) {
        function t(e) {
          return e && "object" == typeof e && "default" in e
            ? e
            : { default: e };
        }
        var r = t(e),
          i = {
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
        return (r.default.locale(i, null, !0), i);
      })(fr);
    }),
    ur(function (e, t) {
      e.exports = (function (e) {
        function t(e) {
          return e && "object" == typeof e && "default" in e
            ? e
            : { default: e };
        }
        var r = t(e),
          i = {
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
        return (r.default.locale(i, null, !0), i);
      })(fr);
    }));
  const { document: Eu, window: ku } = de;
  function Mu(e) {
    let t, r;
    return (
      (t = new zi({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Lu(e) {
    let t, r, i, n, a;
    t = new Jc({});
    let o = e[5] && Du(),
      l = e[2].share.enabled && "" !== e[2].share.link && e[6] && Su();
    return {
      c() {
        (ct(t.$$.fragment),
          (r = xe()),
          o && o.c(),
          (i = xe()),
          l && l.c(),
          (n = be()));
      },
      l(e) {
        (dt(t.$$.fragment, e),
          (r = Ve(e)),
          o && o.l(e),
          (i = Ve(e)),
          l && l.l(e),
          (n = be()));
      },
      m(e, s) {
        (ut(t, e, s),
          _e(e, r, s),
          o && o.m(e, s),
          _e(e, i, s),
          l && l.m(e, s),
          _e(e, n, s),
          (a = !0));
      },
      p(e, t) {
        (e[5]
          ? o
            ? 32 & t && lt(o, 1)
            : ((o = Du()), o.c(), lt(o, 1), o.m(i.parentNode, i))
          : o &&
            (at(),
            st(o, 1, 1, () => {
              o = null;
            }),
            ot()),
          e[2].share.enabled && "" !== e[2].share.link && e[6]
            ? l
              ? 68 & t && lt(l, 1)
              : ((l = Su()), l.c(), lt(l, 1), l.m(n.parentNode, n))
            : l &&
              (at(),
              st(l, 1, 1, () => {
                l = null;
              }),
              ot()));
      },
      i(e) {
        a || (lt(t.$$.fragment, e), lt(o), lt(l), (a = !0));
      },
      o(e) {
        (st(t.$$.fragment, e), st(o), st(l), (a = !1));
      },
      d(e) {
        (ft(t, e),
          e && me(r),
          o && o.d(e),
          e && me(i),
          l && l.d(e),
          e && me(n));
      },
    };
  }
  function Du(e) {
    let t, r;
    return (
      (t = new Xn({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Su(e) {
    let t, r;
    return (
      (t = new $d({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Tu(e) {
    let t, r;
    return (
      (t = new qi({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Au(e) {
    let t, r;
    return (
      (t = new $n({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Bu(e) {
    let t, r;
    return (
      (t = new Vi({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Vu(e) {
    let t, r;
    return (
      (t = new yu({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Iu(e) {
    let t, r;
    return (
      (t = new Ud({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Pu(e) {
    let t, r;
    return (
      (t = new Li({})),
      {
        c() {
          ct(t.$$.fragment);
        },
        l(e) {
          dt(t.$$.fragment, e);
        },
        m(e, i) {
          (ut(t, e, i), (r = !0));
        },
        i(e) {
          r || (lt(t.$$.fragment, e), (r = !0));
        },
        o(e) {
          (st(t.$$.fragment, e), (r = !1));
        },
        d(e) {
          ft(t, e);
        },
      }
    );
  }
  function Ou(e) {
    let t, r, i, n, a, o, l, s, c, d, u, f, h, p, g, _, m, v, y;
    ((n = new $u({})), (l = new jd({})));
    let C = e[3] && Mu(),
      w = e[4] && Lu(e),
      x = e[2]._debug && e[7] && Tu(),
      b = e[8] && Au(),
      $ = e[9] && Bu(),
      E = e[10] > 0 && Vu(),
      k = e[11].open && Iu(),
      M = e[12] && Pu();
    return {
      c() {
        ((t = ye("style")),
          (r = we(
            "body {\n\n      margin: 0px;\n}\n\n    #reader {\n\n      position: fixed;\n\n      height: 100%;\n\n      width: 100%;\n\n      overflow: hidden;\n\n      overscroll-behavior: contain;\n}\n\n    @media print {\n      #reader {\n        position: initial;\n        height: initial;\n        overflow: initial;\n      }\n    }",
          )),
          (i = xe()),
          ct(n.$$.fragment),
          (a = xe()),
          (o = ye("div")),
          ct(l.$$.fragment),
          (s = xe()),
          C && C.c(),
          (c = xe()),
          w && w.c(),
          (d = xe()),
          x && x.c(),
          (u = xe()),
          b && b.c(),
          (f = xe()),
          $ && $.c(),
          (h = xe()),
          E && E.c(),
          (p = xe()),
          k && k.c(),
          (g = xe()),
          M && M.c(),
          this.h());
      },
      l(e) {
        const _ = (function (e, t) {
          const r = [];
          let i = 0;
          for (const n of t.childNodes)
            if (8 === n.nodeType) {
              const t = n.textContent.trim();
              t === `HEAD_${e}_END`
                ? ((i -= 1), r.push(n))
                : t === `HEAD_${e}_START` && ((i += 1), r.push(n));
            } else i > 0 && r.push(n);
          return r;
        })("svelte-1hsfz7j", Eu.head);
        t = Te(_, "STYLE", {});
        var m = Le(t);
        ((r = Be(
          m,
          "body {\n\n      margin: 0px;\n}\n\n    #reader {\n\n      position: fixed;\n\n      height: 100%;\n\n      width: 100%;\n\n      overflow: hidden;\n\n      overscroll-behavior: contain;\n}\n\n    @media print {\n      #reader {\n        position: initial;\n        height: initial;\n        overflow: initial;\n      }\n    }",
        )),
          m.forEach(me),
          _.forEach(me),
          (i = Ve(e)),
          dt(n.$$.fragment, e),
          (a = Ve(e)),
          (o = Te(e, "DIV", { class: !0 })));
        var v = Le(o);
        (dt(l.$$.fragment, v),
          (s = Ve(v)),
          C && C.l(v),
          (c = Ve(v)),
          w && w.l(v),
          (d = Ve(v)),
          x && x.l(v),
          (u = Ve(v)),
          b && b.l(v),
          (f = Ve(v)),
          $ && $.l(v),
          (h = Ve(v)),
          E && E.l(v),
          (p = Ve(v)),
          k && k.l(v),
          (g = Ve(v)),
          M && M.l(v),
          v.forEach(me),
          this.h());
      },
      h() {
        Me(o, "class", (_ = "or-app or-app-" + e[1] + " svelte-19dl6jq"));
      },
      m(_, L) {
        (ge(Eu.head, t),
          ge(t, r),
          _e(_, i, L),
          ut(n, _, L),
          _e(_, a, L),
          _e(_, o, L),
          ut(l, o, null),
          ge(o, s),
          C && C.m(o, null),
          ge(o, c),
          w && w.m(o, null),
          ge(o, d),
          x && x.m(o, null),
          ge(o, u),
          b && b.m(o, null),
          ge(o, f),
          $ && $.m(o, null),
          ge(o, h),
          E && E.m(o, null),
          ge(o, p),
          k && k.m(o, null),
          ge(o, g),
          M && M.m(o, null),
          e[14](o),
          (m = !0),
          v || ((y = $e(ku, "keydown", Cu)), (v = !0)));
      },
      p(e, [t]) {
        (e[3]
          ? C
            ? 8 & t && lt(C, 1)
            : ((C = Mu()), C.c(), lt(C, 1), C.m(o, c))
          : C &&
            (at(),
            st(C, 1, 1, () => {
              C = null;
            }),
            ot()),
          e[4]
            ? w
              ? (w.p(e, t), 16 & t && lt(w, 1))
              : ((w = Lu(e)), w.c(), lt(w, 1), w.m(o, d))
            : w &&
              (at(),
              st(w, 1, 1, () => {
                w = null;
              }),
              ot()),
          e[2]._debug && e[7]
            ? x
              ? 132 & t && lt(x, 1)
              : ((x = Tu()), x.c(), lt(x, 1), x.m(o, u))
            : x &&
              (at(),
              st(x, 1, 1, () => {
                x = null;
              }),
              ot()),
          e[8]
            ? b
              ? 256 & t && lt(b, 1)
              : ((b = Au()), b.c(), lt(b, 1), b.m(o, f))
            : b &&
              (at(),
              st(b, 1, 1, () => {
                b = null;
              }),
              ot()),
          e[9]
            ? $
              ? 512 & t && lt($, 1)
              : (($ = Bu()), $.c(), lt($, 1), $.m(o, h))
            : $ &&
              (at(),
              st($, 1, 1, () => {
                $ = null;
              }),
              ot()),
          e[10] > 0
            ? E
              ? 1024 & t && lt(E, 1)
              : ((E = Vu()), E.c(), lt(E, 1), E.m(o, p))
            : E &&
              (at(),
              st(E, 1, 1, () => {
                E = null;
              }),
              ot()),
          e[11].open
            ? k
              ? 2048 & t && lt(k, 1)
              : ((k = Iu()), k.c(), lt(k, 1), k.m(o, g))
            : k &&
              (at(),
              st(k, 1, 1, () => {
                k = null;
              }),
              ot()),
          e[12]
            ? M
              ? 4096 & t && lt(M, 1)
              : ((M = Pu()), M.c(), lt(M, 1), M.m(o, null))
            : M &&
              (at(),
              st(M, 1, 1, () => {
                M = null;
              }),
              ot()),
          (!m ||
            (2 & t &&
              _ !== (_ = "or-app or-app-" + e[1] + " svelte-19dl6jq"))) &&
            Me(o, "class", _));
      },
      i(e) {
        m ||
          (lt(n.$$.fragment, e),
          lt(l.$$.fragment, e),
          lt(C),
          lt(w),
          lt(x),
          lt(b),
          lt($),
          lt(E),
          lt(k),
          lt(M),
          (m = !0));
      },
      o(e) {
        (st(n.$$.fragment, e),
          st(l.$$.fragment, e),
          st(C),
          st(w),
          st(x),
          st(b),
          st($),
          st(E),
          st(k),
          st(M),
          (m = !1));
      },
      d(r) {
        (me(t),
          r && me(i),
          ft(n, r),
          r && me(a),
          r && me(o),
          ft(l),
          C && C.d(),
          w && w.d(),
          x && x.d(),
          b && b.d(),
          $ && $.d(),
          E && E.d(),
          k && k.d(),
          M && M.d(),
          e[14](null),
          (v = !1),
          y());
      },
    };
  }
  function Fu(e, t, r) {
    let i, n, a, o, l, s, c, d, u, f, h, p;
    var g;
    (re(e, Lt, (e) => r(2, (i = e))),
      re(e, vt, (e) => r(16, (n = e))),
      re(e, bt, (e) => r(3, (a = e))),
      re(e, jt, (e) => r(4, (o = e))),
      re(e, Ht, (e) => r(5, (l = e))),
      re(e, Yt, (e) => r(6, (s = e))),
      re(e, Pt, (e) => r(7, (c = e))),
      re(e, Ut, (e) => r(8, (d = e))),
      re(e, xt, (e) => r(9, (u = e))),
      re(e, or, (e) => r(10, (f = e))),
      re(e, ar, (e) => r(11, (h = e))),
      re(e, Vt, (e) => r(12, (p = e))),
      fr.extend(pr),
      fr.extend(hr));
    let _,
      { config: m = {} } = t,
      v = hi();
    (!(function (e) {
      (Lt.set(e),
        ["auto", "dark", "light"].includes(e.ambient.default) &&
          vt.set(e.ambient.default));
      const t = bi("orScrollMode");
      (t && ["horizontal", "vertical"].includes(t)
        ? tr.set(t)
        : ["horizontal", "vertical"].includes(e.scrollMode.default) &&
          (tr.set(e.scrollMode.default), $i("orScrollMode")),
        "boolean" == typeof e.search.default &&
          zt.set(e.search.enabled && e.search.default),
        "boolean" == typeof e.share.default && Yt.set(e.share.default),
        "boolean" == typeof e.summary.default &&
          Zt.set(e.summary.enabled && e.summary.default));
    })(
      ((e = {}) => {
        const t = wu(
          {},
          bu,
          {},
          xu(e, (e, t) => "_" !== t[0]),
          {},
        );
        return (
          ["ca", "de", "en", "es", "fr", "it", "nl"].includes(t.language) ||
            (t.language = "fr"),
          t
        );
      })(m),
    ),
      i._debug && console.log(i));
    const y = document.documentElement.getAttribute("cgs-data-theme"),
      C =
        null === (g = window.matchMedia) || void 0 === g
          ? void 0
          : g.call(window, "(prefers-color-scheme: dark)");
    function w() {
      (r(1, (v = hi())),
        document.documentElement.setAttribute("cgs-data-theme", v));
    }
    Ne(() => {
      var e;
      !(function () {
        const e = te(Lt);
        0 !== e.fonts.length &&
          e.fonts.forEach(async (e) => {
            const t = new FontFace(e.family, e.source, e.descriptors);
            (t.load(), document.fonts.add(t));
          });
      })();
      const t = bi("orAmbient");
      (i.ambient.enabled &&
        t &&
        (["auto", "dark", "light"].includes(t)
          ? se(vt, (n = t), n)
          : $i("orAmbient")),
        null === (e = null == C ? void 0 : C.addEventListener) ||
          void 0 === e ||
          e.call(C, "change", w),
        gr.isEnabled &&
          gr.on("change", () => {
            gr.isFullscreen
              ? i.target.classList.add("fullscreen")
              : i.target.classList.remove("fullscreen");
          }),
        i.cgsInstance ? Vd() : console.error("CGS instance not initialized."));
    });
    const x = vt.subscribe(w);
    ai = jt.subscribe((e) => {
      e &&
        (li(),
        window.addEventListener("pagehide", ci),
        document.addEventListener("visibilitychange", si));
    });
    const b = jt.subscribe((e) => {
      e && Jn({ type: "issue.view", issue: Qn() });
    });
    return (
      Ze(() => {
        var e;
        (ci(),
          window.removeEventListener("pagehide", ci),
          document.removeEventListener("visibilitychange", si),
          b(),
          x(),
          null === (e = null == C ? void 0 : C.removeEventListener) ||
            void 0 === e ||
            e.call(C, "change", w),
          y
            ? document.documentElement.setAttribute("cgs-data-theme", y)
            : document.documentElement.removeAttribute("cgs-data-theme"));
      }),
      (e.$$set = (e) => {
        "config" in e && r(13, (m = e.config));
      }),
      [
        _,
        v,
        i,
        a,
        o,
        l,
        s,
        c,
        d,
        u,
        f,
        h,
        p,
        m,
        function (e) {
          Re[e ? "unshift" : "push"](() => {
            ((_ = e), r(0, _));
          });
        },
      ]
    );
  }
  class ju extends gt {
    constructor(e) {
      (super(), pt(this, e, Fu, Ou, J, { config: 13 }));
    }
  }
  var Hu;
  let zu;
  return (
    d(Hu) || (O(Hu), F(Hu), j(Hu), q(Hu), z(Hu), Y(Hu), N(Hu)),
    (e.destroy = function () {
      zu &&
        (zu.$destroy(),
        vt.set("auto"),
        yt.set(!0),
        Ct.set(void 0),
        wt.set(void 0),
        xt.set(!1),
        bt.set(void 0),
        $t.set(0),
        Et.set([]),
        kt.set([]),
        Mt.set(void 0),
        Lt.set({}),
        Dt.set(0),
        St.set(0),
        Tt.set(1),
        At.set({}),
        Bt.set([]),
        Vt.set(!1),
        It.set(!1),
        Pt.set(!1),
        Ot.set(!1),
        Ft.set(!1),
        jt.set(!1),
        Ht.set(!1),
        zt.set(!1),
        Yt.set(!1),
        Nt.set(!1),
        Zt.set(!1),
        qt.set(0),
        Ut.set(void 0),
        Rt.set(0),
        Gt.set(void 0),
        Wt.set(void 0),
        Xt.set("mobile"),
        Qt.set(void 0),
        Kt.set(1),
        er.set(1),
        tr.set("horizontal"),
        rr.set(void 0),
        ir.set(void 0),
        nr.set({}),
        ar.set({ open: !1, type: "success", text: "" }),
        or.set(-1),
        lr.set(0),
        sr.set(0));
    }),
    (e.init = function (e) {
      zu = new ju({ target: e.target, hydrate: !0, props: { config: e } });
    }),
    Object.defineProperty(e, "__esModule", { value: !0 }),
    e
  );
})({}, Article);
