(function () {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload")) return;
    for (const l of document.querySelectorAll('link[rel="modulepreload"]'))
        n(l);
    new MutationObserver((l) => {
        for (const o of l)
            if (o.type === "childList")
                for (const s of o.addedNodes)
                    s.tagName === "LINK" && s.rel === "modulepreload" && n(s);
    }).observe(document, { childList: !0, subtree: !0 });
    function r(l) {
        const o = {};
        return (
            l.integrity && (o.integrity = l.integrity),
            l.referrerPolicy && (o.referrerPolicy = l.referrerPolicy),
            l.crossOrigin === "use-credentials"
                ? (o.credentials = "include")
                : l.crossOrigin === "anonymous"
                ? (o.credentials = "omit")
                : (o.credentials = "same-origin"),
            o
        );
    }
    function n(l) {
        if (l.ep) return;
        l.ep = !0;
        const o = r(l);
        fetch(l.href, o);
    }
})();
/**
 * @vue/shared v3.5.13
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ /*! #__NO_SIDE_EFFECTS__ */ function o7(e) {
    const t = Object.create(null);
    for (const r of e.split(",")) t[r] = 1;
    return (r) => r in t;
}
const K = {},
    M5 = [],
    F0 = () => {},
    $t = () => !1,
    _1 = (e) =>
        e.charCodeAt(0) === 111 &&
        e.charCodeAt(1) === 110 &&
        (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97),
    i7 = (e) => e.startsWith("onUpdate:"),
    d0 = Object.assign,
    c7 = (e, t) => {
        const r = e.indexOf(t);
        r > -1 && e.splice(r, 1);
    },
    It = Object.prototype.hasOwnProperty,
    j = (e, t) => It.call(e, t),
    S = Array.isArray,
    b5 = (e) => Z1(e) === "[object Map]",
    se = (e) => Z1(e) === "[object Set]",
    P = (e) => typeof e == "function",
    r0 = (e) => typeof e == "string",
    r5 = (e) => typeof e == "symbol",
    X = (e) => e !== null && typeof e == "object",
    de = (e) => (X(e) || P(e)) && P(e.then) && P(e.catch),
    ue = Object.prototype.toString,
    Z1 = (e) => ue.call(e),
    Vt = (e) => Z1(e).slice(8, -1),
    he = (e) => Z1(e) === "[object Object]",
    s7 = (e) =>
        r0(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e,
    P5 = o7(
        ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
    ),
    M1 = (e) => {
        const t = Object.create(null);
        return (r) => t[r] || (t[r] = e(r));
    },
    Bt = /-(\w)/g,
    B0 = M1((e) => e.replace(Bt, (t, r) => (r ? r.toUpperCase() : ""))),
    St = /\B([A-Z])/g,
    g5 = M1((e) => e.replace(St, "-$1").toLowerCase()),
    b1 = M1((e) => e.charAt(0).toUpperCase() + e.slice(1)),
    T1 = M1((e) => (e ? `on${b1(e)}` : "")),
    Q0 = (e, t) => !Object.is(e, t),
    P1 = (e, ...t) => {
        for (let r = 0; r < e.length; r++) e[r](...t);
    },
    fe = (e, t, r, n = !1) => {
        Object.defineProperty(e, t, {
            configurable: !0,
            enumerable: !1,
            writable: n,
            value: r,
        });
    },
    Lt = (e) => {
        const t = parseFloat(e);
        return isNaN(t) ? e : t;
    },
    Tt = (e) => {
        const t = r0(e) ? Number(e) : NaN;
        return isNaN(t) ? e : t;
    };
let y7;
const C1 = () =>
    y7 ||
    (y7 =
        typeof globalThis < "u"
            ? globalThis
            : typeof self < "u"
            ? self
            : typeof window < "u"
            ? window
            : typeof global < "u"
            ? global
            : {});
function H5(e) {
    if (S(e)) {
        const t = {};
        for (let r = 0; r < e.length; r++) {
            const n = e[r],
                l = r0(n) ? Dt(n) : H5(n);
            if (l) for (const o in l) t[o] = l[o];
        }
        return t;
    } else if (r0(e) || X(e)) return e;
}
const Pt = /;(?![^(]*\))/g,
    Et = /:([^]+)/,
    kt = /\/\*[^]*?\*\//g;
function Dt(e) {
    const t = {};
    return (
        e
            .replace(kt, "")
            .split(Pt)
            .forEach((r) => {
                if (r) {
                    const n = r.split(Et);
                    n.length > 1 && (t[n[0].trim()] = n[1].trim());
                }
            }),
        t
    );
}
function y0(e) {
    let t = "";
    if (r0(e)) t = e;
    else if (S(e))
        for (let r = 0; r < e.length; r++) {
            const n = y0(e[r]);
            n && (t += n + " ");
        }
    else if (X(e)) for (const r in e) e[r] && (t += r + " ");
    return t.trim();
}
const Ot =
        "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",
    Rt = o7(Ot);
function ve(e) {
    return !!e || e === "";
}
const pe = (e) => !!(e && e.__v_isRef === !0),
    n0 = (e) =>
        r0(e)
            ? e
            : e == null
            ? ""
            : S(e) || (X(e) && (e.toString === ue || !P(e.toString)))
            ? pe(e)
                ? n0(e.value)
                : JSON.stringify(e, we, 2)
            : String(e),
    we = (e, t) =>
        pe(t)
            ? we(e, t.value)
            : b5(t)
            ? {
                  [`Map(${t.size})`]: [...t.entries()].reduce(
                      (r, [n, l], o) => ((r[E1(n, o) + " =>"] = l), r),
                      {}
                  ),
              }
            : se(t)
            ? { [`Set(${t.size})`]: [...t.values()].map((r) => E1(r)) }
            : r5(t)
            ? E1(t)
            : X(t) && !S(t) && !he(t)
            ? String(t)
            : t,
    E1 = (e, t = "") => {
        var r;
        return r5(e) ? `Symbol(${(r = e.description) != null ? r : t})` : e;
    };
/**
 * @vue/reactivity v3.5.13
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ let A0;
class Ft {
    constructor(t = !1) {
        (this.detached = t),
            (this._active = !0),
            (this.effects = []),
            (this.cleanups = []),
            (this._isPaused = !1),
            (this.parent = A0),
            !t &&
                A0 &&
                (this.index = (A0.scopes || (A0.scopes = [])).push(this) - 1);
    }
    get active() {
        return this._active;
    }
    pause() {
        if (this._active) {
            this._isPaused = !0;
            let t, r;
            if (this.scopes)
                for (t = 0, r = this.scopes.length; t < r; t++)
                    this.scopes[t].pause();
            for (t = 0, r = this.effects.length; t < r; t++)
                this.effects[t].pause();
        }
    }
    resume() {
        if (this._active && this._isPaused) {
            this._isPaused = !1;
            let t, r;
            if (this.scopes)
                for (t = 0, r = this.scopes.length; t < r; t++)
                    this.scopes[t].resume();
            for (t = 0, r = this.effects.length; t < r; t++)
                this.effects[t].resume();
        }
    }
    run(t) {
        if (this._active) {
            const r = A0;
            try {
                return (A0 = this), t();
            } finally {
                A0 = r;
            }
        }
    }
    on() {
        A0 = this;
    }
    off() {
        A0 = this.parent;
    }
    stop(t) {
        if (this._active) {
            this._active = !1;
            let r, n;
            for (r = 0, n = this.effects.length; r < n; r++)
                this.effects[r].stop();
            for (
                this.effects.length = 0, r = 0, n = this.cleanups.length;
                r < n;
                r++
            )
                this.cleanups[r]();
            if (((this.cleanups.length = 0), this.scopes)) {
                for (r = 0, n = this.scopes.length; r < n; r++)
                    this.scopes[r].stop(!0);
                this.scopes.length = 0;
            }
            if (!this.detached && this.parent && !t) {
                const l = this.parent.scopes.pop();
                l &&
                    l !== this &&
                    ((this.parent.scopes[this.index] = l),
                    (l.index = this.index));
            }
            this.parent = void 0;
        }
    }
}
function jt() {
    return A0;
}
let Y;
const k1 = new WeakSet();
class ge {
    constructor(t) {
        (this.fn = t),
            (this.deps = void 0),
            (this.depsTail = void 0),
            (this.flags = 5),
            (this.next = void 0),
            (this.cleanup = void 0),
            (this.scheduler = void 0),
            A0 && A0.active && A0.effects.push(this);
    }
    pause() {
        this.flags |= 64;
    }
    resume() {
        this.flags & 64 &&
            ((this.flags &= -65),
            k1.has(this) && (k1.delete(this), this.trigger()));
    }
    notify() {
        (this.flags & 2 && !(this.flags & 32)) || this.flags & 8 || xe(this);
    }
    run() {
        if (!(this.flags & 1)) return this.fn();
        (this.flags |= 2), H7(this), _e(this);
        const t = Y,
            r = S0;
        (Y = this), (S0 = !0);
        try {
            return this.fn();
        } finally {
            Ze(this), (Y = t), (S0 = r), (this.flags &= -3);
        }
    }
    stop() {
        if (this.flags & 1) {
            for (let t = this.deps; t; t = t.nextDep) h7(t);
            (this.deps = this.depsTail = void 0),
                H7(this),
                this.onStop && this.onStop(),
                (this.flags &= -2);
        }
    }
    trigger() {
        this.flags & 64
            ? k1.add(this)
            : this.scheduler
            ? this.scheduler()
            : this.runIfDirty();
    }
    runIfDirty() {
        K1(this) && this.run();
    }
    get dirty() {
        return K1(this);
    }
}
let me = 0,
    E5,
    k5;
function xe(e, t = !1) {
    if (((e.flags |= 8), t)) {
        (e.next = k5), (k5 = e);
        return;
    }
    (e.next = E5), (E5 = e);
}
function d7() {
    me++;
}
function u7() {
    if (--me > 0) return;
    if (k5) {
        let t = k5;
        for (k5 = void 0; t; ) {
            const r = t.next;
            (t.next = void 0), (t.flags &= -9), (t = r);
        }
    }
    let e;
    for (; E5; ) {
        let t = E5;
        for (E5 = void 0; t; ) {
            const r = t.next;
            if (((t.next = void 0), (t.flags &= -9), t.flags & 1))
                try {
                    t.trigger();
                } catch (n) {
                    e || (e = n);
                }
            t = r;
        }
    }
    if (e) throw e;
}
function _e(e) {
    for (let t = e.deps; t; t = t.nextDep)
        (t.version = -1),
            (t.prevActiveLink = t.dep.activeLink),
            (t.dep.activeLink = t);
}
function Ze(e) {
    let t,
        r = e.depsTail,
        n = r;
    for (; n; ) {
        const l = n.prevDep;
        n.version === -1 ? (n === r && (r = l), h7(n), Nt(n)) : (t = n),
            (n.dep.activeLink = n.prevActiveLink),
            (n.prevActiveLink = void 0),
            (n = l);
    }
    (e.deps = t), (e.depsTail = r);
}
function K1(e) {
    for (let t = e.deps; t; t = t.nextDep)
        if (
            t.dep.version !== t.version ||
            (t.dep.computed &&
                (Me(t.dep.computed) || t.dep.version !== t.version))
        )
            return !0;
    return !!e._dirty;
}
function Me(e) {
    if (
        (e.flags & 4 && !(e.flags & 16)) ||
        ((e.flags &= -17), e.globalVersion === j5)
    )
        return;
    e.globalVersion = j5;
    const t = e.dep;
    if (((e.flags |= 2), t.version > 0 && !e.isSSR && e.deps && !K1(e))) {
        e.flags &= -3;
        return;
    }
    const r = Y,
        n = S0;
    (Y = e), (S0 = !0);
    try {
        _e(e);
        const l = e.fn(e._value);
        (t.version === 0 || Q0(l, e._value)) && ((e._value = l), t.version++);
    } catch (l) {
        throw (t.version++, l);
    } finally {
        (Y = r), (S0 = n), Ze(e), (e.flags &= -3);
    }
}
function h7(e, t = !1) {
    const { dep: r, prevSub: n, nextSub: l } = e;
    if (
        (n && ((n.nextSub = l), (e.prevSub = void 0)),
        l && ((l.prevSub = n), (e.nextSub = void 0)),
        r.subs === e && ((r.subs = n), !n && r.computed))
    ) {
        r.computed.flags &= -5;
        for (let o = r.computed.deps; o; o = o.nextDep) h7(o, !0);
    }
    !t && !--r.sc && r.map && r.map.delete(r.key);
}
function Nt(e) {
    const { prevDep: t, nextDep: r } = e;
    t && ((t.nextDep = r), (e.prevDep = void 0)),
        r && ((r.prevDep = t), (e.nextDep = void 0));
}
let S0 = !0;
const be = [];
function n5() {
    be.push(S0), (S0 = !1);
}
function a5() {
    const e = be.pop();
    S0 = e === void 0 ? !0 : e;
}
function H7(e) {
    const { cleanup: t } = e;
    if (((e.cleanup = void 0), t)) {
        const r = Y;
        Y = void 0;
        try {
            t();
        } finally {
            Y = r;
        }
    }
}
let j5 = 0;
class Ut {
    constructor(t, r) {
        (this.sub = t),
            (this.dep = r),
            (this.version = r.version),
            (this.nextDep =
                this.prevDep =
                this.nextSub =
                this.prevSub =
                this.prevActiveLink =
                    void 0);
    }
}
class f7 {
    constructor(t) {
        (this.computed = t),
            (this.version = 0),
            (this.activeLink = void 0),
            (this.subs = void 0),
            (this.map = void 0),
            (this.key = void 0),
            (this.sc = 0);
    }
    track(t) {
        if (!Y || !S0 || Y === this.computed) return;
        let r = this.activeLink;
        if (r === void 0 || r.sub !== Y)
            (r = this.activeLink = new Ut(Y, this)),
                Y.deps
                    ? ((r.prevDep = Y.depsTail),
                      (Y.depsTail.nextDep = r),
                      (Y.depsTail = r))
                    : (Y.deps = Y.depsTail = r),
                Ce(r);
        else if (r.version === -1 && ((r.version = this.version), r.nextDep)) {
            const n = r.nextDep;
            (n.prevDep = r.prevDep),
                r.prevDep && (r.prevDep.nextDep = n),
                (r.prevDep = Y.depsTail),
                (r.nextDep = void 0),
                (Y.depsTail.nextDep = r),
                (Y.depsTail = r),
                Y.deps === r && (Y.deps = n);
        }
        return r;
    }
    trigger(t) {
        this.version++, j5++, this.notify(t);
    }
    notify(t) {
        d7();
        try {
            for (let r = this.subs; r; r = r.prevSub)
                r.sub.notify() && r.sub.dep.notify();
        } finally {
            u7();
        }
    }
}
function Ce(e) {
    if ((e.dep.sc++, e.sub.flags & 4)) {
        const t = e.dep.computed;
        if (t && !e.dep.subs) {
            t.flags |= 20;
            for (let n = t.deps; n; n = n.nextDep) Ce(n);
        }
        const r = e.dep.subs;
        r !== e && ((e.prevSub = r), r && (r.nextSub = e)), (e.dep.subs = e);
    }
}
const q1 = new WeakMap(),
    v5 = Symbol(""),
    G1 = Symbol(""),
    N5 = Symbol("");
function h0(e, t, r) {
    if (S0 && Y) {
        let n = q1.get(e);
        n || q1.set(e, (n = new Map()));
        let l = n.get(r);
        l || (n.set(r, (l = new f7())), (l.map = n), (l.key = r)), l.track();
    }
}
function W0(e, t, r, n, l, o) {
    const s = q1.get(e);
    if (!s) {
        j5++;
        return;
    }
    const d = (u) => {
        u && u.trigger();
    };
    if ((d7(), t === "clear")) s.forEach(d);
    else {
        const u = S(e),
            p = u && s7(r);
        if (u && r === "length") {
            const v = Number(n);
            s.forEach((w, M) => {
                (M === "length" || M === N5 || (!r5(M) && M >= v)) && d(w);
            });
        } else
            switch (
                ((r !== void 0 || s.has(void 0)) && d(s.get(r)),
                p && d(s.get(N5)),
                t)
            ) {
                case "add":
                    u
                        ? p && d(s.get("length"))
                        : (d(s.get(v5)), b5(e) && d(s.get(G1)));
                    break;
                case "delete":
                    u || (d(s.get(v5)), b5(e) && d(s.get(G1)));
                    break;
                case "set":
                    b5(e) && d(s.get(v5));
                    break;
            }
    }
    u7();
}
function _5(e) {
    const t = R(e);
    return t === e ? t : (h0(t, "iterate", N5), I0(e) ? t : t.map(f0));
}
function A1(e) {
    return h0((e = R(e)), "iterate", N5), e;
}
const zt = {
    __proto__: null,
    [Symbol.iterator]() {
        return D1(this, Symbol.iterator, f0);
    },
    concat(...e) {
        return _5(this).concat(...e.map((t) => (S(t) ? _5(t) : t)));
    },
    entries() {
        return D1(this, "entries", (e) => ((e[1] = f0(e[1])), e));
    },
    every(e, t) {
        return N0(this, "every", e, t, void 0, arguments);
    },
    filter(e, t) {
        return N0(this, "filter", e, t, (r) => r.map(f0), arguments);
    },
    find(e, t) {
        return N0(this, "find", e, t, f0, arguments);
    },
    findIndex(e, t) {
        return N0(this, "findIndex", e, t, void 0, arguments);
    },
    findLast(e, t) {
        return N0(this, "findLast", e, t, f0, arguments);
    },
    findLastIndex(e, t) {
        return N0(this, "findLastIndex", e, t, void 0, arguments);
    },
    forEach(e, t) {
        return N0(this, "forEach", e, t, void 0, arguments);
    },
    includes(...e) {
        return O1(this, "includes", e);
    },
    indexOf(...e) {
        return O1(this, "indexOf", e);
    },
    join(e) {
        return _5(this).join(e);
    },
    lastIndexOf(...e) {
        return O1(this, "lastIndexOf", e);
    },
    map(e, t) {
        return N0(this, "map", e, t, void 0, arguments);
    },
    pop() {
        return B5(this, "pop");
    },
    push(...e) {
        return B5(this, "push", e);
    },
    reduce(e, ...t) {
        return $7(this, "reduce", e, t);
    },
    reduceRight(e, ...t) {
        return $7(this, "reduceRight", e, t);
    },
    shift() {
        return B5(this, "shift");
    },
    some(e, t) {
        return N0(this, "some", e, t, void 0, arguments);
    },
    splice(...e) {
        return B5(this, "splice", e);
    },
    toReversed() {
        return _5(this).toReversed();
    },
    toSorted(e) {
        return _5(this).toSorted(e);
    },
    toSpliced(...e) {
        return _5(this).toSpliced(...e);
    },
    unshift(...e) {
        return B5(this, "unshift", e);
    },
    values() {
        return D1(this, "values", f0);
    },
};
function D1(e, t, r) {
    const n = A1(e),
        l = n[t]();
    return (
        n !== e &&
            !I0(e) &&
            ((l._next = l.next),
            (l.next = () => {
                const o = l._next();
                return o.value && (o.value = r(o.value)), o;
            })),
        l
    );
}
const Wt = Array.prototype;
function N0(e, t, r, n, l, o) {
    const s = A1(e),
        d = s !== e && !I0(e),
        u = s[t];
    if (u !== Wt[t]) {
        const w = u.apply(e, o);
        return d ? f0(w) : w;
    }
    let p = r;
    s !== e &&
        (d
            ? (p = function (w, M) {
                  return r.call(this, f0(w), M, e);
              })
            : r.length > 2 &&
              (p = function (w, M) {
                  return r.call(this, w, M, e);
              }));
    const v = u.call(s, p, n);
    return d && l ? l(v) : v;
}
function $7(e, t, r, n) {
    const l = A1(e);
    let o = r;
    return (
        l !== e &&
            (I0(e)
                ? r.length > 3 &&
                  (o = function (s, d, u) {
                      return r.call(this, s, d, u, e);
                  })
                : (o = function (s, d, u) {
                      return r.call(this, s, f0(d), u, e);
                  })),
        l[t](o, ...n)
    );
}
function O1(e, t, r) {
    const n = R(e);
    h0(n, "iterate", N5);
    const l = n[t](...r);
    return (l === -1 || l === !1) && g7(r[0])
        ? ((r[0] = R(r[0])), n[t](...r))
        : l;
}
function B5(e, t, r = []) {
    n5(), d7();
    const n = R(e)[t].apply(e, r);
    return u7(), a5(), n;
}
const Kt = o7("__proto__,__v_isRef,__isVue"),
    Ae = new Set(
        Object.getOwnPropertyNames(Symbol)
            .filter((e) => e !== "arguments" && e !== "caller")
            .map((e) => Symbol[e])
            .filter(r5)
    );
function qt(e) {
    r5(e) || (e = String(e));
    const t = R(this);
    return h0(t, "has", e), t.hasOwnProperty(e);
}
class ye {
    constructor(t = !1, r = !1) {
        (this._isReadonly = t), (this._isShallow = r);
    }
    get(t, r, n) {
        if (r === "__v_skip") return t.__v_skip;
        const l = this._isReadonly,
            o = this._isShallow;
        if (r === "__v_isReactive") return !l;
        if (r === "__v_isReadonly") return l;
        if (r === "__v_isShallow") return o;
        if (r === "__v_raw")
            return n === (l ? (o ? a2 : Ve) : o ? Ie : $e).get(t) ||
                Object.getPrototypeOf(t) === Object.getPrototypeOf(n)
                ? t
                : void 0;
        const s = S(t);
        if (!l) {
            let u;
            if (s && (u = zt[r])) return u;
            if (r === "hasOwnProperty") return qt;
        }
        const d = Reflect.get(t, r, v0(t) ? t : n);
        return (r5(r) ? Ae.has(r) : Kt(r)) || (l || h0(t, "get", r), o)
            ? d
            : v0(d)
            ? s && s7(r)
                ? d
                : d.value
            : X(d)
            ? l
                ? Be(d)
                : p7(d)
            : d;
    }
}
class He extends ye {
    constructor(t = !1) {
        super(!1, t);
    }
    set(t, r, n, l) {
        let o = t[r];
        if (!this._isShallow) {
            const u = w5(o);
            if (
                (!I0(n) && !w5(n) && ((o = R(o)), (n = R(n))),
                !S(t) && v0(o) && !v0(n))
            )
                return u ? !1 : ((o.value = n), !0);
        }
        const s = S(t) && s7(r) ? Number(r) < t.length : j(t, r),
            d = Reflect.set(t, r, n, v0(t) ? t : l);
        return (
            t === R(l) &&
                (s ? Q0(n, o) && W0(t, "set", r, n) : W0(t, "add", r, n)),
            d
        );
    }
    deleteProperty(t, r) {
        const n = j(t, r);
        t[r];
        const l = Reflect.deleteProperty(t, r);
        return l && n && W0(t, "delete", r, void 0), l;
    }
    has(t, r) {
        const n = Reflect.has(t, r);
        return (!r5(r) || !Ae.has(r)) && h0(t, "has", r), n;
    }
    ownKeys(t) {
        return h0(t, "iterate", S(t) ? "length" : v5), Reflect.ownKeys(t);
    }
}
class Gt extends ye {
    constructor(t = !1) {
        super(!0, t);
    }
    set(t, r) {
        return !0;
    }
    deleteProperty(t, r) {
        return !0;
    }
}
const Jt = new He(),
    Yt = new Gt(),
    Xt = new He(!0);
const J1 = (e) => e,
    t1 = (e) => Reflect.getPrototypeOf(e);
function Qt(e, t, r) {
    return function (...n) {
        const l = this.__v_raw,
            o = R(l),
            s = b5(o),
            d = e === "entries" || (e === Symbol.iterator && s),
            u = e === "keys" && s,
            p = l[e](...n),
            v = r ? J1 : t ? Y1 : f0;
        return (
            !t && h0(o, "iterate", u ? G1 : v5),
            {
                next() {
                    const { value: w, done: M } = p.next();
                    return M
                        ? { value: w, done: M }
                        : { value: d ? [v(w[0]), v(w[1])] : v(w), done: M };
                },
                [Symbol.iterator]() {
                    return this;
                },
            }
        );
    };
}
function r1(e) {
    return function (...t) {
        return e === "delete" ? !1 : e === "clear" ? void 0 : this;
    };
}
function e2(e, t) {
    const r = {
        get(l) {
            const o = this.__v_raw,
                s = R(o),
                d = R(l);
            e || (Q0(l, d) && h0(s, "get", l), h0(s, "get", d));
            const { has: u } = t1(s),
                p = t ? J1 : e ? Y1 : f0;
            if (u.call(s, l)) return p(o.get(l));
            if (u.call(s, d)) return p(o.get(d));
            o !== s && o.get(l);
        },
        get size() {
            const l = this.__v_raw;
            return !e && h0(R(l), "iterate", v5), Reflect.get(l, "size", l);
        },
        has(l) {
            const o = this.__v_raw,
                s = R(o),
                d = R(l);
            return (
                e || (Q0(l, d) && h0(s, "has", l), h0(s, "has", d)),
                l === d ? o.has(l) : o.has(l) || o.has(d)
            );
        },
        forEach(l, o) {
            const s = this,
                d = s.__v_raw,
                u = R(d),
                p = t ? J1 : e ? Y1 : f0;
            return (
                !e && h0(u, "iterate", v5),
                d.forEach((v, w) => l.call(o, p(v), p(w), s))
            );
        },
    };
    return (
        d0(
            r,
            e
                ? {
                      add: r1("add"),
                      set: r1("set"),
                      delete: r1("delete"),
                      clear: r1("clear"),
                  }
                : {
                      add(l) {
                          !t && !I0(l) && !w5(l) && (l = R(l));
                          const o = R(this);
                          return (
                              t1(o).has.call(o, l) ||
                                  (o.add(l), W0(o, "add", l, l)),
                              this
                          );
                      },
                      set(l, o) {
                          !t && !I0(o) && !w5(o) && (o = R(o));
                          const s = R(this),
                              { has: d, get: u } = t1(s);
                          let p = d.call(s, l);
                          p || ((l = R(l)), (p = d.call(s, l)));
                          const v = u.call(s, l);
                          return (
                              s.set(l, o),
                              p
                                  ? Q0(o, v) && W0(s, "set", l, o)
                                  : W0(s, "add", l, o),
                              this
                          );
                      },
                      delete(l) {
                          const o = R(this),
                              { has: s, get: d } = t1(o);
                          let u = s.call(o, l);
                          u || ((l = R(l)), (u = s.call(o, l))),
                              d && d.call(o, l);
                          const p = o.delete(l);
                          return u && W0(o, "delete", l, void 0), p;
                      },
                      clear() {
                          const l = R(this),
                              o = l.size !== 0,
                              s = l.clear();
                          return o && W0(l, "clear", void 0, void 0), s;
                      },
                  }
        ),
        ["keys", "values", "entries", Symbol.iterator].forEach((l) => {
            r[l] = Qt(l, e, t);
        }),
        r
    );
}
function v7(e, t) {
    const r = e2(e, t);
    return (n, l, o) =>
        l === "__v_isReactive"
            ? !e
            : l === "__v_isReadonly"
            ? e
            : l === "__v_raw"
            ? n
            : Reflect.get(j(r, l) && l in n ? r : n, l, o);
}
const t2 = { get: v7(!1, !1) },
    r2 = { get: v7(!1, !0) },
    n2 = { get: v7(!0, !1) };
const $e = new WeakMap(),
    Ie = new WeakMap(),
    Ve = new WeakMap(),
    a2 = new WeakMap();
function l2(e) {
    switch (e) {
        case "Object":
        case "Array":
            return 1;
        case "Map":
        case "Set":
        case "WeakMap":
        case "WeakSet":
            return 2;
        default:
            return 0;
    }
}
function o2(e) {
    return e.__v_skip || !Object.isExtensible(e) ? 0 : l2(Vt(e));
}
function p7(e) {
    return w5(e) ? e : w7(e, !1, Jt, t2, $e);
}
function i2(e) {
    return w7(e, !1, Xt, r2, Ie);
}
function Be(e) {
    return w7(e, !0, Yt, n2, Ve);
}
function w7(e, t, r, n, l) {
    if (!X(e) || (e.__v_raw && !(t && e.__v_isReactive))) return e;
    const o = l.get(e);
    if (o) return o;
    const s = o2(e);
    if (s === 0) return e;
    const d = new Proxy(e, s === 2 ? n : r);
    return l.set(e, d), d;
}
function C5(e) {
    return w5(e) ? C5(e.__v_raw) : !!(e && e.__v_isReactive);
}
function w5(e) {
    return !!(e && e.__v_isReadonly);
}
function I0(e) {
    return !!(e && e.__v_isShallow);
}
function g7(e) {
    return e ? !!e.__v_raw : !1;
}
function R(e) {
    const t = e && e.__v_raw;
    return t ? R(t) : e;
}
function c2(e) {
    return (
        !j(e, "__v_skip") && Object.isExtensible(e) && fe(e, "__v_skip", !0), e
    );
}
const f0 = (e) => (X(e) ? p7(e) : e),
    Y1 = (e) => (X(e) ? Be(e) : e);
function v0(e) {
    return e ? e.__v_isRef === !0 : !1;
}
function V0(e) {
    return s2(e, !1);
}
function s2(e, t) {
    return v0(e) ? e : new d2(e, t);
}
class d2 {
    constructor(t, r) {
        (this.dep = new f7()),
            (this.__v_isRef = !0),
            (this.__v_isShallow = !1),
            (this._rawValue = r ? t : R(t)),
            (this._value = r ? t : f0(t)),
            (this.__v_isShallow = r);
    }
    get value() {
        return this.dep.track(), this._value;
    }
    set value(t) {
        const r = this._rawValue,
            n = this.__v_isShallow || I0(t) || w5(t);
        (t = n ? t : R(t)),
            Q0(t, r) &&
                ((this._rawValue = t),
                (this._value = n ? t : f0(t)),
                this.dep.trigger());
    }
}
function f5(e) {
    return v0(e) ? e.value : e;
}
const u2 = {
    get: (e, t, r) => (t === "__v_raw" ? e : f5(Reflect.get(e, t, r))),
    set: (e, t, r, n) => {
        const l = e[t];
        return v0(l) && !v0(r) ? ((l.value = r), !0) : Reflect.set(e, t, r, n);
    },
};
function Se(e) {
    return C5(e) ? e : new Proxy(e, u2);
}
class h2 {
    constructor(t, r, n) {
        (this.fn = t),
            (this.setter = r),
            (this._value = void 0),
            (this.dep = new f7(this)),
            (this.__v_isRef = !0),
            (this.deps = void 0),
            (this.depsTail = void 0),
            (this.flags = 16),
            (this.globalVersion = j5 - 1),
            (this.next = void 0),
            (this.effect = this),
            (this.__v_isReadonly = !r),
            (this.isSSR = n);
    }
    notify() {
        if (((this.flags |= 16), !(this.flags & 8) && Y !== this))
            return xe(this, !0), !0;
    }
    get value() {
        const t = this.dep.track();
        return Me(this), t && (t.version = this.dep.version), this._value;
    }
    set value(t) {
        this.setter && this.setter(t);
    }
}
function f2(e, t, r = !1) {
    let n, l;
    return P(e) ? (n = e) : ((n = e.get), (l = e.set)), new h2(n, l, r);
}
const n1 = {},
    h1 = new WeakMap();
let u5;
function v2(e, t = !1, r = u5) {
    if (r) {
        let n = h1.get(r);
        n || h1.set(r, (n = [])), n.push(e);
    }
}
function p2(e, t, r = K) {
    const {
            immediate: n,
            deep: l,
            once: o,
            scheduler: s,
            augmentJob: d,
            call: u,
        } = r,
        p = (V) => (l ? V : I0(V) || l === !1 || l === 0 ? K0(V, 1) : K0(V));
    let v,
        w,
        M,
        y,
        T = !1,
        E = !1;
    if (
        (v0(e)
            ? ((w = () => e.value), (T = I0(e)))
            : C5(e)
            ? ((w = () => p(e)), (T = !0))
            : S(e)
            ? ((E = !0),
              (T = e.some((V) => C5(V) || I0(V))),
              (w = () =>
                  e.map((V) => {
                      if (v0(V)) return V.value;
                      if (C5(V)) return p(V);
                      if (P(V)) return u ? u(V, 2) : V();
                  })))
            : P(e)
            ? t
                ? (w = u ? () => u(e, 2) : e)
                : (w = () => {
                      if (M) {
                          n5();
                          try {
                              M();
                          } finally {
                              a5();
                          }
                      }
                      const V = u5;
                      u5 = v;
                      try {
                          return u ? u(e, 3, [y]) : e(y);
                      } finally {
                          u5 = V;
                      }
                  })
            : (w = F0),
        t && l)
    ) {
        const V = w,
            q = l === !0 ? 1 / 0 : l;
        w = () => K0(V(), q);
    }
    const a0 = jt(),
        O = () => {
            v.stop(), a0 && a0.active && c7(a0.effects, v);
        };
    if (o && t) {
        const V = t;
        t = (...q) => {
            V(...q), O();
        };
    }
    let z = E ? new Array(e.length).fill(n1) : n1;
    const W = (V) => {
        if (!(!(v.flags & 1) || (!v.dirty && !V)))
            if (t) {
                const q = v.run();
                if (
                    l ||
                    T ||
                    (E ? q.some((i0, p0) => Q0(i0, z[p0])) : Q0(q, z))
                ) {
                    M && M();
                    const i0 = u5;
                    u5 = v;
                    try {
                        const p0 = [
                            q,
                            z === n1 ? void 0 : E && z[0] === n1 ? [] : z,
                            y,
                        ];
                        u ? u(t, 3, p0) : t(...p0), (z = q);
                    } finally {
                        u5 = i0;
                    }
                }
            } else v.run();
    };
    return (
        d && d(W),
        (v = new ge(w)),
        (v.scheduler = s ? () => s(W, !1) : W),
        (y = (V) => v2(V, !1, v)),
        (M = v.onStop =
            () => {
                const V = h1.get(v);
                if (V) {
                    if (u) u(V, 4);
                    else for (const q of V) q();
                    h1.delete(v);
                }
            }),
        t ? (n ? W(!0) : (z = v.run())) : s ? s(W.bind(null, !0), !0) : v.run(),
        (O.pause = v.pause.bind(v)),
        (O.resume = v.resume.bind(v)),
        (O.stop = O),
        O
    );
}
function K0(e, t = 1 / 0, r) {
    if (t <= 0 || !X(e) || e.__v_skip || ((r = r || new Set()), r.has(e)))
        return e;
    if ((r.add(e), t--, v0(e))) K0(e.value, t, r);
    else if (S(e)) for (let n = 0; n < e.length; n++) K0(e[n], t, r);
    else if (se(e) || b5(e))
        e.forEach((n) => {
            K0(n, t, r);
        });
    else if (he(e)) {
        for (const n in e) K0(e[n], t, r);
        for (const n of Object.getOwnPropertySymbols(e))
            Object.prototype.propertyIsEnumerable.call(e, n) && K0(e[n], t, r);
    }
    return e;
}
/**
 * @vue/runtime-core v3.5.13
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ function G5(e, t, r, n) {
    try {
        return n ? e(...n) : e();
    } catch (l) {
        y1(l, t, r);
    }
}
function L0(e, t, r, n) {
    if (P(e)) {
        const l = G5(e, t, r, n);
        return (
            l &&
                de(l) &&
                l.catch((o) => {
                    y1(o, t, r);
                }),
            l
        );
    }
    if (S(e)) {
        const l = [];
        for (let o = 0; o < e.length; o++) l.push(L0(e[o], t, r, n));
        return l;
    }
}
function y1(e, t, r, n = !0) {
    const l = t ? t.vnode : null,
        { errorHandler: o, throwUnhandledErrorInProduction: s } =
            (t && t.appContext.config) || K;
    if (t) {
        let d = t.parent;
        const u = t.proxy,
            p = `https://vuejs.org/error-reference/#runtime-${r}`;
        for (; d; ) {
            const v = d.ec;
            if (v) {
                for (let w = 0; w < v.length; w++)
                    if (v[w](e, u, p) === !1) return;
            }
            d = d.parent;
        }
        if (o) {
            n5(), G5(o, null, 10, [e, u, p]), a5();
            return;
        }
    }
    w2(e, r, l, n, s);
}
function w2(e, t, r, n = !0, l = !1) {
    if (l) throw e;
    console.error(e);
}
const g0 = [];
let O0 = -1;
const A5 = [];
let J0 = null,
    Z5 = 0;
const Le = Promise.resolve();
let f1 = null;
function g2(e) {
    const t = f1 || Le;
    return e ? t.then(this ? e.bind(this) : e) : t;
}
function m2(e) {
    let t = O0 + 1,
        r = g0.length;
    for (; t < r; ) {
        const n = (t + r) >>> 1,
            l = g0[n],
            o = U5(l);
        o < e || (o === e && l.flags & 2) ? (t = n + 1) : (r = n);
    }
    return t;
}
function m7(e) {
    if (!(e.flags & 1)) {
        const t = U5(e),
            r = g0[g0.length - 1];
        !r || (!(e.flags & 2) && t >= U5(r))
            ? g0.push(e)
            : g0.splice(m2(t), 0, e),
            (e.flags |= 1),
            Te();
    }
}
function Te() {
    f1 || (f1 = Le.then(Ee));
}
function x2(e) {
    S(e)
        ? A5.push(...e)
        : J0 && e.id === -1
        ? J0.splice(Z5 + 1, 0, e)
        : e.flags & 1 || (A5.push(e), (e.flags |= 1)),
        Te();
}
function I7(e, t, r = O0 + 1) {
    for (; r < g0.length; r++) {
        const n = g0[r];
        if (n && n.flags & 2) {
            if (e && n.id !== e.uid) continue;
            g0.splice(r, 1),
                r--,
                n.flags & 4 && (n.flags &= -2),
                n(),
                n.flags & 4 || (n.flags &= -2);
        }
    }
}
function Pe(e) {
    if (A5.length) {
        const t = [...new Set(A5)].sort((r, n) => U5(r) - U5(n));
        if (((A5.length = 0), J0)) {
            J0.push(...t);
            return;
        }
        for (J0 = t, Z5 = 0; Z5 < J0.length; Z5++) {
            const r = J0[Z5];
            r.flags & 4 && (r.flags &= -2), r.flags & 8 || r(), (r.flags &= -2);
        }
        (J0 = null), (Z5 = 0);
    }
}
const U5 = (e) => (e.id == null ? (e.flags & 2 ? -1 : 1 / 0) : e.id);
function Ee(e) {
    try {
        for (O0 = 0; O0 < g0.length; O0++) {
            const t = g0[O0];
            t &&
                !(t.flags & 8) &&
                (t.flags & 4 && (t.flags &= -2),
                G5(t, t.i, t.i ? 15 : 14),
                t.flags & 4 || (t.flags &= -2));
        }
    } finally {
        for (; O0 < g0.length; O0++) {
            const t = g0[O0];
            t && (t.flags &= -2);
        }
        (O0 = -1),
            (g0.length = 0),
            Pe(),
            (f1 = null),
            (g0.length || A5.length) && Ee();
    }
}
let Z0 = null,
    ke = null;
function v1(e) {
    const t = Z0;
    return (Z0 = e), (ke = (e && e.type.__scopeId) || null), t;
}
function De(e, t = Z0, r) {
    if (!t || e._n) return e;
    const n = (...l) => {
        n._d && R7(-1);
        const o = v1(t);
        let s;
        try {
            s = e(...l);
        } finally {
            v1(o), n._d && R7(1);
        }
        return s;
    };
    return (n._n = !0), (n._c = !0), (n._d = !0), n;
}
function _2(e, t) {
    if (Z0 === null) return e;
    const r = B1(Z0),
        n = e.dirs || (e.dirs = []);
    for (let l = 0; l < t.length; l++) {
        let [o, s, d, u = K] = t[l];
        o &&
            (P(o) && (o = { mounted: o, updated: o }),
            o.deep && K0(s),
            n.push({
                dir: o,
                instance: r,
                value: s,
                oldValue: void 0,
                arg: d,
                modifiers: u,
            }));
    }
    return e;
}
function i5(e, t, r, n) {
    const l = e.dirs,
        o = t && t.dirs;
    for (let s = 0; s < l.length; s++) {
        const d = l[s];
        o && (d.oldValue = o[s].value);
        let u = d.dir[n];
        u && (n5(), L0(u, r, 8, [e.el, d, e, t]), a5());
    }
}
const Z2 = Symbol("_vte"),
    Oe = (e) => e.__isTeleport,
    Y0 = Symbol("_leaveCb"),
    a1 = Symbol("_enterCb");
function M2() {
    const e = {
        isMounted: !1,
        isLeaving: !1,
        isUnmounting: !1,
        leavingVNodes: new Map(),
    };
    return (
        m5(() => {
            e.isMounted = !0;
        }),
        Ke(() => {
            e.isUnmounting = !0;
        }),
        e
    );
}
const $0 = [Function, Array],
    Re = {
        mode: String,
        appear: Boolean,
        persisted: Boolean,
        onBeforeEnter: $0,
        onEnter: $0,
        onAfterEnter: $0,
        onEnterCancelled: $0,
        onBeforeLeave: $0,
        onLeave: $0,
        onAfterLeave: $0,
        onLeaveCancelled: $0,
        onBeforeAppear: $0,
        onAppear: $0,
        onAfterAppear: $0,
        onAppearCancelled: $0,
    },
    Fe = (e) => {
        const t = e.subTree;
        return t.component ? Fe(t.component) : t;
    },
    b2 = {
        name: "BaseTransition",
        props: Re,
        setup(e, { slots: t }) {
            const r = xr(),
                n = M2();
            return () => {
                const l = t.default && Ue(t.default(), !0);
                if (!l || !l.length) return;
                const o = je(l),
                    s = R(e),
                    { mode: d } = s;
                if (n.isLeaving) return R1(o);
                const u = V7(o);
                if (!u) return R1(o);
                let p = X1(u, s, n, r, (w) => (p = w));
                u.type !== _0 && z5(u, p);
                let v = r.subTree && V7(r.subTree);
                if (v && v.type !== _0 && !h5(u, v) && Fe(r).type !== _0) {
                    let w = X1(v, s, n, r);
                    if ((z5(v, w), d === "out-in" && u.type !== _0))
                        return (
                            (n.isLeaving = !0),
                            (w.afterLeave = () => {
                                (n.isLeaving = !1),
                                    r.job.flags & 8 || r.update(),
                                    delete w.afterLeave,
                                    (v = void 0);
                            }),
                            R1(o)
                        );
                    d === "in-out" && u.type !== _0
                        ? (w.delayLeave = (M, y, T) => {
                              const E = Ne(n, v);
                              (E[String(v.key)] = v),
                                  (M[Y0] = () => {
                                      y(),
                                          (M[Y0] = void 0),
                                          delete p.delayedLeave,
                                          (v = void 0);
                                  }),
                                  (p.delayedLeave = () => {
                                      T(), delete p.delayedLeave, (v = void 0);
                                  });
                          })
                        : (v = void 0);
                } else v && (v = void 0);
                return o;
            };
        },
    };
function je(e) {
    let t = e[0];
    if (e.length > 1) {
        for (const r of e)
            if (r.type !== _0) {
                t = r;
                break;
            }
    }
    return t;
}
const C2 = b2;
function Ne(e, t) {
    const { leavingVNodes: r } = e;
    let n = r.get(t.type);
    return n || ((n = Object.create(null)), r.set(t.type, n)), n;
}
function X1(e, t, r, n, l) {
    const {
            appear: o,
            mode: s,
            persisted: d = !1,
            onBeforeEnter: u,
            onEnter: p,
            onAfterEnter: v,
            onEnterCancelled: w,
            onBeforeLeave: M,
            onLeave: y,
            onAfterLeave: T,
            onLeaveCancelled: E,
            onBeforeAppear: a0,
            onAppear: O,
            onAfterAppear: z,
            onAppearCancelled: W,
        } = t,
        V = String(e.key),
        q = Ne(r, e),
        i0 = (k, U) => {
            k && L0(k, n, 9, U);
        },
        p0 = (k, U) => {
            const e0 = U[1];
            i0(k, U),
                S(k)
                    ? k.every(($) => $.length <= 1) && e0()
                    : k.length <= 1 && e0();
        },
        m0 = {
            mode: s,
            persisted: d,
            beforeEnter(k) {
                let U = u;
                if (!r.isMounted)
                    if (o) U = a0 || u;
                    else return;
                k[Y0] && k[Y0](!0);
                const e0 = q[V];
                e0 && h5(e, e0) && e0.el[Y0] && e0.el[Y0](), i0(U, [k]);
            },
            enter(k) {
                let U = p,
                    e0 = v,
                    $ = w;
                if (!r.isMounted)
                    if (o) (U = O || p), (e0 = z || v), ($ = W || w);
                    else return;
                let Q = !1;
                const u0 = (k[a1] = (j0) => {
                    Q ||
                        ((Q = !0),
                        j0 ? i0($, [k]) : i0(e0, [k]),
                        m0.delayedLeave && m0.delayedLeave(),
                        (k[a1] = void 0));
                });
                U ? p0(U, [k, u0]) : u0();
            },
            leave(k, U) {
                const e0 = String(e.key);
                if ((k[a1] && k[a1](!0), r.isUnmounting)) return U();
                i0(M, [k]);
                let $ = !1;
                const Q = (k[Y0] = (u0) => {
                    $ ||
                        (($ = !0),
                        U(),
                        u0 ? i0(E, [k]) : i0(T, [k]),
                        (k[Y0] = void 0),
                        q[e0] === e && delete q[e0]);
                });
                (q[e0] = e), y ? p0(y, [k, Q]) : Q();
            },
            clone(k) {
                const U = X1(k, t, r, n, l);
                return l && l(U), U;
            },
        };
    return m0;
}
function R1(e) {
    if (H1(e)) return (e = t5(e)), (e.children = null), e;
}
function V7(e) {
    if (!H1(e)) return Oe(e.type) && e.children ? je(e.children) : e;
    const { shapeFlag: t, children: r } = e;
    if (r) {
        if (t & 16) return r[0];
        if (t & 32 && P(r.default)) return r.default();
    }
}
function z5(e, t) {
    e.shapeFlag & 6 && e.component
        ? ((e.transition = t), z5(e.component.subTree, t))
        : e.shapeFlag & 128
        ? ((e.ssContent.transition = t.clone(e.ssContent)),
          (e.ssFallback.transition = t.clone(e.ssFallback)))
        : (e.transition = t);
}
function Ue(e, t = !1, r) {
    let n = [],
        l = 0;
    for (let o = 0; o < e.length; o++) {
        let s = e[o];
        const d =
            r == null ? s.key : String(r) + String(s.key != null ? s.key : o);
        s.type === o0
            ? (s.patchFlag & 128 && l++, (n = n.concat(Ue(s.children, t, d))))
            : (t || s.type !== _0) && n.push(d != null ? t5(s, { key: d }) : s);
    }
    if (l > 1) for (let o = 0; o < n.length; o++) n[o].patchFlag = -2;
    return n;
}
function ze(e) {
    e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function p1(e, t, r, n, l = !1) {
    if (S(e)) {
        e.forEach((T, E) => p1(T, t && (S(t) ? t[E] : t), r, n, l));
        return;
    }
    if (D5(n) && !l) {
        n.shapeFlag & 512 &&
            n.type.__asyncResolved &&
            n.component.subTree.component &&
            p1(e, t, r, n.component.subTree);
        return;
    }
    const o = n.shapeFlag & 4 ? B1(n.component) : n.el,
        s = l ? null : o,
        { i: d, r: u } = e,
        p = t && t.r,
        v = d.refs === K ? (d.refs = {}) : d.refs,
        w = d.setupState,
        M = R(w),
        y = w === K ? () => !1 : (T) => j(M, T);
    if (
        (p != null &&
            p !== u &&
            (r0(p)
                ? ((v[p] = null), y(p) && (w[p] = null))
                : v0(p) && (p.value = null)),
        P(u))
    )
        G5(u, d, 12, [s, v]);
    else {
        const T = r0(u),
            E = v0(u);
        if (T || E) {
            const a0 = () => {
                if (e.f) {
                    const O = T ? (y(u) ? w[u] : v[u]) : u.value;
                    l
                        ? S(O) && c7(O, o)
                        : S(O)
                        ? O.includes(o) || O.push(o)
                        : T
                        ? ((v[u] = [o]), y(u) && (w[u] = v[u]))
                        : ((u.value = [o]), e.k && (v[e.k] = u.value));
                } else
                    T
                        ? ((v[u] = s), y(u) && (w[u] = s))
                        : E && ((u.value = s), e.k && (v[e.k] = s));
            };
            s ? ((a0.id = -1), C0(a0, r)) : a0();
        }
    }
}
C1().requestIdleCallback;
C1().cancelIdleCallback;
const D5 = (e) => !!e.type.__asyncLoader,
    H1 = (e) => e.type.__isKeepAlive;
function A2(e, t) {
    We(e, "a", t);
}
function y2(e, t) {
    We(e, "da", t);
}
function We(e, t, r = s0) {
    const n =
        e.__wdc ||
        (e.__wdc = () => {
            let l = r;
            for (; l; ) {
                if (l.isDeactivated) return;
                l = l.parent;
            }
            return e();
        });
    if (($1(t, n, r), r)) {
        let l = r.parent;
        for (; l && l.parent; )
            H1(l.parent.vnode) && H2(n, t, r, l), (l = l.parent);
    }
}
function H2(e, t, r, n) {
    const l = $1(t, e, n, !0);
    x5(() => {
        c7(n[t], l);
    }, r);
}
function $1(e, t, r = s0, n = !1) {
    if (r) {
        const l = r[e] || (r[e] = []),
            o =
                t.__weh ||
                (t.__weh = (...s) => {
                    n5();
                    const d = J5(r),
                        u = L0(t, r, e, s);
                    return d(), a5(), u;
                });
        return n ? l.unshift(o) : l.push(o), o;
    }
}
const q0 =
        (e) =>
        (t, r = s0) => {
            (!K5 || e === "sp") && $1(e, (...n) => t(...n), r);
        },
    $2 = q0("bm"),
    m5 = q0("m"),
    I2 = q0("bu"),
    V2 = q0("u"),
    Ke = q0("bum"),
    x5 = q0("um"),
    B2 = q0("sp"),
    S2 = q0("rtg"),
    L2 = q0("rtc");
function T2(e, t = s0) {
    $1("ec", e, t);
}
const qe = "components";
function P2(e, t) {
    return Je(qe, e, !0, t) || e;
}
const Ge = Symbol.for("v-ndc");
function E2(e) {
    return r0(e) ? Je(qe, e, !1) || e : e || Ge;
}
function Je(e, t, r = !0, n = !1) {
    const l = Z0 || s0;
    if (l) {
        const o = l.type;
        {
            const d = Cr(o, !1);
            if (d && (d === t || d === B0(t) || d === b1(B0(t)))) return o;
        }
        const s = B7(l[e] || o[e], t) || B7(l.appContext[e], t);
        return !s && n ? o : s;
    }
}
function B7(e, t) {
    return e && (e[t] || e[B0(t)] || e[b1(B0(t))]);
}
function e5(e, t, r, n) {
    let l;
    const o = r,
        s = S(e);
    if (s || r0(e)) {
        const d = s && C5(e);
        let u = !1;
        d && ((u = !I0(e)), (e = A1(e))), (l = new Array(e.length));
        for (let p = 0, v = e.length; p < v; p++)
            l[p] = t(u ? f0(e[p]) : e[p], p, void 0, o);
    } else if (typeof e == "number") {
        l = new Array(e);
        for (let d = 0; d < e; d++) l[d] = t(d + 1, d, void 0, o);
    } else if (X(e))
        if (e[Symbol.iterator]) l = Array.from(e, (d, u) => t(d, u, void 0, o));
        else {
            const d = Object.keys(e);
            l = new Array(d.length);
            for (let u = 0, p = d.length; u < p; u++) {
                const v = d[u];
                l[u] = t(e[v], v, u, o);
            }
        }
    else l = [];
    return l;
}
const Q1 = (e) => (e ? (gt(e) ? B1(e) : Q1(e.parent)) : null),
    O5 = d0(Object.create(null), {
        $: (e) => e,
        $el: (e) => e.vnode.el,
        $data: (e) => e.data,
        $props: (e) => e.props,
        $attrs: (e) => e.attrs,
        $slots: (e) => e.slots,
        $refs: (e) => e.refs,
        $parent: (e) => Q1(e.parent),
        $root: (e) => Q1(e.root),
        $host: (e) => e.ce,
        $emit: (e) => e.emit,
        $options: (e) => Xe(e),
        $forceUpdate: (e) =>
            e.f ||
            (e.f = () => {
                m7(e.update);
            }),
        $nextTick: (e) => e.n || (e.n = g2.bind(e.proxy)),
        $watch: (e) => ar.bind(e),
    }),
    F1 = (e, t) => e !== K && !e.__isScriptSetup && j(e, t),
    k2 = {
        get({ _: e }, t) {
            if (t === "__v_skip") return !0;
            const {
                ctx: r,
                setupState: n,
                data: l,
                props: o,
                accessCache: s,
                type: d,
                appContext: u,
            } = e;
            let p;
            if (t[0] !== "$") {
                const y = s[t];
                if (y !== void 0)
                    switch (y) {
                        case 1:
                            return n[t];
                        case 2:
                            return l[t];
                        case 4:
                            return r[t];
                        case 3:
                            return o[t];
                    }
                else {
                    if (F1(n, t)) return (s[t] = 1), n[t];
                    if (l !== K && j(l, t)) return (s[t] = 2), l[t];
                    if ((p = e.propsOptions[0]) && j(p, t))
                        return (s[t] = 3), o[t];
                    if (r !== K && j(r, t)) return (s[t] = 4), r[t];
                    e7 && (s[t] = 0);
                }
            }
            const v = O5[t];
            let w, M;
            if (v) return t === "$attrs" && h0(e.attrs, "get", ""), v(e);
            if ((w = d.__cssModules) && (w = w[t])) return w;
            if (r !== K && j(r, t)) return (s[t] = 4), r[t];
            if (((M = u.config.globalProperties), j(M, t))) return M[t];
        },
        set({ _: e }, t, r) {
            const { data: n, setupState: l, ctx: o } = e;
            return F1(l, t)
                ? ((l[t] = r), !0)
                : n !== K && j(n, t)
                ? ((n[t] = r), !0)
                : j(e.props, t) || (t[0] === "$" && t.slice(1) in e)
                ? !1
                : ((o[t] = r), !0);
        },
        has(
            {
                _: {
                    data: e,
                    setupState: t,
                    accessCache: r,
                    ctx: n,
                    appContext: l,
                    propsOptions: o,
                },
            },
            s
        ) {
            let d;
            return (
                !!r[s] ||
                (e !== K && j(e, s)) ||
                F1(t, s) ||
                ((d = o[0]) && j(d, s)) ||
                j(n, s) ||
                j(O5, s) ||
                j(l.config.globalProperties, s)
            );
        },
        defineProperty(e, t, r) {
            return (
                r.get != null
                    ? (e._.accessCache[t] = 0)
                    : j(r, "value") && this.set(e, t, r.value, null),
                Reflect.defineProperty(e, t, r)
            );
        },
    };
function S7(e) {
    return S(e) ? e.reduce((t, r) => ((t[r] = null), t), {}) : e;
}
let e7 = !0;
function D2(e) {
    const t = Xe(e),
        r = e.proxy,
        n = e.ctx;
    (e7 = !1), t.beforeCreate && L7(t.beforeCreate, e, "bc");
    const {
        data: l,
        computed: o,
        methods: s,
        watch: d,
        provide: u,
        inject: p,
        created: v,
        beforeMount: w,
        mounted: M,
        beforeUpdate: y,
        updated: T,
        activated: E,
        deactivated: a0,
        beforeDestroy: O,
        beforeUnmount: z,
        destroyed: W,
        unmounted: V,
        render: q,
        renderTracked: i0,
        renderTriggered: p0,
        errorCaptured: m0,
        serverPrefetch: k,
        expose: U,
        inheritAttrs: e0,
        components: $,
        directives: Q,
        filters: u0,
    } = t;
    if ((p && O2(p, n, null), s))
        for (const t0 in s) {
            const G = s[t0];
            P(G) && (n[t0] = G.bind(r));
        }
    if (l) {
        const t0 = l.call(r, r);
        X(t0) && (e.data = p7(t0));
    }
    if (((e7 = !0), o))
        for (const t0 in o) {
            const G = o[t0],
                l5 = P(G) ? G.bind(r, r) : P(G.get) ? G.get.bind(r, r) : F0,
                Q5 = !P(G) && P(G.set) ? G.set.bind(r) : F0,
                o5 = S1({ get: l5, set: Q5 });
            Object.defineProperty(n, t0, {
                enumerable: !0,
                configurable: !0,
                get: () => o5.value,
                set: (T0) => (o5.value = T0),
            });
        }
    if (d) for (const t0 in d) Ye(d[t0], n, r, t0);
    if (u) {
        const t0 = P(u) ? u.call(r) : u;
        Reflect.ownKeys(t0).forEach((G) => {
            z2(G, t0[G]);
        });
    }
    v && L7(v, e, "c");
    function c0(t0, G) {
        S(G) ? G.forEach((l5) => t0(l5.bind(r))) : G && t0(G.bind(r));
    }
    if (
        (c0($2, w),
        c0(m5, M),
        c0(I2, y),
        c0(V2, T),
        c0(A2, E),
        c0(y2, a0),
        c0(T2, m0),
        c0(L2, i0),
        c0(S2, p0),
        c0(Ke, z),
        c0(x5, V),
        c0(B2, k),
        S(U))
    )
        if (U.length) {
            const t0 = e.exposed || (e.exposed = {});
            U.forEach((G) => {
                Object.defineProperty(t0, G, {
                    get: () => r[G],
                    set: (l5) => (r[G] = l5),
                });
            });
        } else e.exposed || (e.exposed = {});
    q && e.render === F0 && (e.render = q),
        e0 != null && (e.inheritAttrs = e0),
        $ && (e.components = $),
        Q && (e.directives = Q),
        k && ze(e);
}
function O2(e, t, r = F0) {
    S(e) && (e = t7(e));
    for (const n in e) {
        const l = e[n];
        let o;
        X(l)
            ? "default" in l
                ? (o = c1(l.from || n, l.default, !0))
                : (o = c1(l.from || n))
            : (o = c1(l)),
            v0(o)
                ? Object.defineProperty(t, n, {
                      enumerable: !0,
                      configurable: !0,
                      get: () => o.value,
                      set: (s) => (o.value = s),
                  })
                : (t[n] = o);
    }
}
function L7(e, t, r) {
    L0(S(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy), t, r);
}
function Ye(e, t, r, n) {
    let l = n.includes(".") ? ht(r, n) : () => r[n];
    if (r0(e)) {
        const o = t[e];
        P(o) && N1(l, o);
    } else if (P(e)) N1(l, e.bind(r));
    else if (X(e))
        if (S(e)) e.forEach((o) => Ye(o, t, r, n));
        else {
            const o = P(e.handler) ? e.handler.bind(r) : t[e.handler];
            P(o) && N1(l, o, e);
        }
}
function Xe(e) {
    const t = e.type,
        { mixins: r, extends: n } = t,
        {
            mixins: l,
            optionsCache: o,
            config: { optionMergeStrategies: s },
        } = e.appContext,
        d = o.get(t);
    let u;
    return (
        d
            ? (u = d)
            : !l.length && !r && !n
            ? (u = t)
            : ((u = {}),
              l.length && l.forEach((p) => w1(u, p, s, !0)),
              w1(u, t, s)),
        X(t) && o.set(t, u),
        u
    );
}
function w1(e, t, r, n = !1) {
    const { mixins: l, extends: o } = t;
    o && w1(e, o, r, !0), l && l.forEach((s) => w1(e, s, r, !0));
    for (const s in t)
        if (!(n && s === "expose")) {
            const d = R2[s] || (r && r[s]);
            e[s] = d ? d(e[s], t[s]) : t[s];
        }
    return e;
}
const R2 = {
    data: T7,
    props: P7,
    emits: P7,
    methods: T5,
    computed: T5,
    beforeCreate: w0,
    created: w0,
    beforeMount: w0,
    mounted: w0,
    beforeUpdate: w0,
    updated: w0,
    beforeDestroy: w0,
    beforeUnmount: w0,
    destroyed: w0,
    unmounted: w0,
    activated: w0,
    deactivated: w0,
    errorCaptured: w0,
    serverPrefetch: w0,
    components: T5,
    directives: T5,
    watch: j2,
    provide: T7,
    inject: F2,
};
function T7(e, t) {
    return t
        ? e
            ? function () {
                  return d0(
                      P(e) ? e.call(this, this) : e,
                      P(t) ? t.call(this, this) : t
                  );
              }
            : t
        : e;
}
function F2(e, t) {
    return T5(t7(e), t7(t));
}
function t7(e) {
    if (S(e)) {
        const t = {};
        for (let r = 0; r < e.length; r++) t[e[r]] = e[r];
        return t;
    }
    return e;
}
function w0(e, t) {
    return e ? [...new Set([].concat(e, t))] : t;
}
function T5(e, t) {
    return e ? d0(Object.create(null), e, t) : t;
}
function P7(e, t) {
    return e
        ? S(e) && S(t)
            ? [...new Set([...e, ...t])]
            : d0(Object.create(null), S7(e), S7(t ?? {}))
        : t;
}
function j2(e, t) {
    if (!e) return t;
    if (!t) return e;
    const r = d0(Object.create(null), e);
    for (const n in t) r[n] = w0(e[n], t[n]);
    return r;
}
function Qe() {
    return {
        app: null,
        config: {
            isNativeTag: $t,
            performance: !1,
            globalProperties: {},
            optionMergeStrategies: {},
            errorHandler: void 0,
            warnHandler: void 0,
            compilerOptions: {},
        },
        mixins: [],
        components: {},
        directives: {},
        provides: Object.create(null),
        optionsCache: new WeakMap(),
        propsCache: new WeakMap(),
        emitsCache: new WeakMap(),
    };
}
let N2 = 0;
function U2(e, t) {
    return function (n, l = null) {
        P(n) || (n = d0({}, n)), l != null && !X(l) && (l = null);
        const o = Qe(),
            s = new WeakSet(),
            d = [];
        let u = !1;
        const p = (o.app = {
            _uid: N2++,
            _component: n,
            _props: l,
            _container: null,
            _context: o,
            _instance: null,
            version: Hr,
            get config() {
                return o.config;
            },
            set config(v) {},
            use(v, ...w) {
                return (
                    s.has(v) ||
                        (v && P(v.install)
                            ? (s.add(v), v.install(p, ...w))
                            : P(v) && (s.add(v), v(p, ...w))),
                    p
                );
            },
            mixin(v) {
                return o.mixins.includes(v) || o.mixins.push(v), p;
            },
            component(v, w) {
                return w ? ((o.components[v] = w), p) : o.components[v];
            },
            directive(v, w) {
                return w ? ((o.directives[v] = w), p) : o.directives[v];
            },
            mount(v, w, M) {
                if (!u) {
                    const y = p._ceVNode || F(n, l);
                    return (
                        (y.appContext = o),
                        M === !0 ? (M = "svg") : M === !1 && (M = void 0),
                        e(y, v, M),
                        (u = !0),
                        (p._container = v),
                        (v.__vue_app__ = p),
                        B1(y.component)
                    );
                }
            },
            onUnmount(v) {
                d.push(v);
            },
            unmount() {
                u &&
                    (L0(d, p._instance, 16),
                    e(null, p._container),
                    delete p._container.__vue_app__);
            },
            provide(v, w) {
                return (o.provides[v] = w), p;
            },
            runWithContext(v) {
                const w = y5;
                y5 = p;
                try {
                    return v();
                } finally {
                    y5 = w;
                }
            },
        });
        return p;
    };
}
let y5 = null;
function z2(e, t) {
    if (s0) {
        let r = s0.provides;
        const n = s0.parent && s0.parent.provides;
        n === r && (r = s0.provides = Object.create(n)), (r[e] = t);
    }
}
function c1(e, t, r = !1) {
    const n = s0 || Z0;
    if (n || y5) {
        const l = y5
            ? y5._context.provides
            : n
            ? n.parent == null
                ? n.vnode.appContext && n.vnode.appContext.provides
                : n.parent.provides
            : void 0;
        if (l && e in l) return l[e];
        if (arguments.length > 1) return r && P(t) ? t.call(n && n.proxy) : t;
    }
}
const et = {},
    tt = () => Object.create(et),
    rt = (e) => Object.getPrototypeOf(e) === et;
function W2(e, t, r, n = !1) {
    const l = {},
        o = tt();
    (e.propsDefaults = Object.create(null)), nt(e, t, l, o);
    for (const s in e.propsOptions[0]) s in l || (l[s] = void 0);
    r
        ? (e.props = n ? l : i2(l))
        : e.type.props
        ? (e.props = l)
        : (e.props = o),
        (e.attrs = o);
}
function K2(e, t, r, n) {
    const {
            props: l,
            attrs: o,
            vnode: { patchFlag: s },
        } = e,
        d = R(l),
        [u] = e.propsOptions;
    let p = !1;
    if ((n || s > 0) && !(s & 16)) {
        if (s & 8) {
            const v = e.vnode.dynamicProps;
            for (let w = 0; w < v.length; w++) {
                let M = v[w];
                if (I1(e.emitsOptions, M)) continue;
                const y = t[M];
                if (u)
                    if (j(o, M)) y !== o[M] && ((o[M] = y), (p = !0));
                    else {
                        const T = B0(M);
                        l[T] = r7(u, d, T, y, e, !1);
                    }
                else y !== o[M] && ((o[M] = y), (p = !0));
            }
        }
    } else {
        nt(e, t, l, o) && (p = !0);
        let v;
        for (const w in d)
            (!t || (!j(t, w) && ((v = g5(w)) === w || !j(t, v)))) &&
                (u
                    ? r &&
                      (r[w] !== void 0 || r[v] !== void 0) &&
                      (l[w] = r7(u, d, w, void 0, e, !0))
                    : delete l[w]);
        if (o !== d)
            for (const w in o) (!t || !j(t, w)) && (delete o[w], (p = !0));
    }
    p && W0(e.attrs, "set", "");
}
function nt(e, t, r, n) {
    const [l, o] = e.propsOptions;
    let s = !1,
        d;
    if (t)
        for (let u in t) {
            if (P5(u)) continue;
            const p = t[u];
            let v;
            l && j(l, (v = B0(u)))
                ? !o || !o.includes(v)
                    ? (r[v] = p)
                    : ((d || (d = {}))[v] = p)
                : I1(e.emitsOptions, u) ||
                  ((!(u in n) || p !== n[u]) && ((n[u] = p), (s = !0)));
        }
    if (o) {
        const u = R(r),
            p = d || K;
        for (let v = 0; v < o.length; v++) {
            const w = o[v];
            r[w] = r7(l, u, w, p[w], e, !j(p, w));
        }
    }
    return s;
}
function r7(e, t, r, n, l, o) {
    const s = e[r];
    if (s != null) {
        const d = j(s, "default");
        if (d && n === void 0) {
            const u = s.default;
            if (s.type !== Function && !s.skipFactory && P(u)) {
                const { propsDefaults: p } = l;
                if (r in p) n = p[r];
                else {
                    const v = J5(l);
                    (n = p[r] = u.call(null, t)), v();
                }
            } else n = u;
            l.ce && l.ce._setProp(r, n);
        }
        s[0] &&
            (o && !d
                ? (n = !1)
                : s[1] && (n === "" || n === g5(r)) && (n = !0));
    }
    return n;
}
const q2 = new WeakMap();
function at(e, t, r = !1) {
    const n = r ? q2 : t.propsCache,
        l = n.get(e);
    if (l) return l;
    const o = e.props,
        s = {},
        d = [];
    let u = !1;
    if (!P(e)) {
        const v = (w) => {
            u = !0;
            const [M, y] = at(w, t, !0);
            d0(s, M), y && d.push(...y);
        };
        !r && t.mixins.length && t.mixins.forEach(v),
            e.extends && v(e.extends),
            e.mixins && e.mixins.forEach(v);
    }
    if (!o && !u) return X(e) && n.set(e, M5), M5;
    if (S(o))
        for (let v = 0; v < o.length; v++) {
            const w = B0(o[v]);
            E7(w) && (s[w] = K);
        }
    else if (o)
        for (const v in o) {
            const w = B0(v);
            if (E7(w)) {
                const M = o[v],
                    y = (s[w] = S(M) || P(M) ? { type: M } : d0({}, M)),
                    T = y.type;
                let E = !1,
                    a0 = !0;
                if (S(T))
                    for (let O = 0; O < T.length; ++O) {
                        const z = T[O],
                            W = P(z) && z.name;
                        if (W === "Boolean") {
                            E = !0;
                            break;
                        } else W === "String" && (a0 = !1);
                    }
                else E = P(T) && T.name === "Boolean";
                (y[0] = E), (y[1] = a0), (E || j(y, "default")) && d.push(w);
            }
        }
    const p = [s, d];
    return X(e) && n.set(e, p), p;
}
function E7(e) {
    return e[0] !== "$" && !P5(e);
}
const lt = (e) => e[0] === "_" || e === "$stable",
    x7 = (e) => (S(e) ? e.map(R0) : [R0(e)]),
    G2 = (e, t, r) => {
        if (t._n) return t;
        const n = De((...l) => x7(t(...l)), r);
        return (n._c = !1), n;
    },
    ot = (e, t, r) => {
        const n = e._ctx;
        for (const l in e) {
            if (lt(l)) continue;
            const o = e[l];
            if (P(o)) t[l] = G2(l, o, n);
            else if (o != null) {
                const s = x7(o);
                t[l] = () => s;
            }
        }
    },
    it = (e, t) => {
        const r = x7(t);
        e.slots.default = () => r;
    },
    ct = (e, t, r) => {
        for (const n in t) (r || n !== "_") && (e[n] = t[n]);
    },
    J2 = (e, t, r) => {
        const n = (e.slots = tt());
        if (e.vnode.shapeFlag & 32) {
            const l = t._;
            l ? (ct(n, t, r), r && fe(n, "_", l, !0)) : ot(t, n);
        } else t && it(e, t);
    },
    Y2 = (e, t, r) => {
        const { vnode: n, slots: l } = e;
        let o = !0,
            s = K;
        if (n.shapeFlag & 32) {
            const d = t._;
            d
                ? r && d === 1
                    ? (o = !1)
                    : ct(l, t, r)
                : ((o = !t.$stable), ot(t, l)),
                (s = t);
        } else t && (it(e, t), (s = { default: 1 }));
        if (o) for (const d in l) !lt(d) && s[d] == null && delete l[d];
    },
    C0 = ur;
function X2(e) {
    return Q2(e);
}
function Q2(e, t) {
    const r = C1();
    r.__VUE__ = !0;
    const {
            insert: n,
            remove: l,
            patchProp: o,
            createElement: s,
            createText: d,
            createComment: u,
            setText: p,
            setElementText: v,
            parentNode: w,
            nextSibling: M,
            setScopeId: y = F0,
            insertStaticContent: T,
        } = e,
        E = (
            h,
            f,
            g,
            _ = null,
            m = null,
            x = null,
            A = void 0,
            C = null,
            b = !!f.dynamicChildren
        ) => {
            if (h === f) return;
            h && !h5(h, f) && ((_ = e1(h)), T0(h, m, x, !0), (h = null)),
                f.patchFlag === -2 && ((b = !1), (f.dynamicChildren = null));
            const { type: Z, ref: B, shapeFlag: H } = f;
            switch (Z) {
                case V1:
                    a0(h, f, g, _);
                    break;
                case _0:
                    O(h, f, g, _);
                    break;
                case s1:
                    h == null && z(f, g, _, A);
                    break;
                case o0:
                    $(h, f, g, _, m, x, A, C, b);
                    break;
                default:
                    H & 1
                        ? q(h, f, g, _, m, x, A, C, b)
                        : H & 6
                        ? Q(h, f, g, _, m, x, A, C, b)
                        : (H & 64 || H & 128) &&
                          Z.process(h, f, g, _, m, x, A, C, b, I5);
            }
            B != null && m && p1(B, h && h.ref, x, f || h, !f);
        },
        a0 = (h, f, g, _) => {
            if (h == null) n((f.el = d(f.children)), g, _);
            else {
                const m = (f.el = h.el);
                f.children !== h.children && p(m, f.children);
            }
        },
        O = (h, f, g, _) => {
            h == null ? n((f.el = u(f.children || "")), g, _) : (f.el = h.el);
        },
        z = (h, f, g, _) => {
            [h.el, h.anchor] = T(h.children, f, g, _, h.el, h.anchor);
        },
        W = ({ el: h, anchor: f }, g, _) => {
            let m;
            for (; h && h !== f; ) (m = M(h)), n(h, g, _), (h = m);
            n(f, g, _);
        },
        V = ({ el: h, anchor: f }) => {
            let g;
            for (; h && h !== f; ) (g = M(h)), l(h), (h = g);
            l(f);
        },
        q = (h, f, g, _, m, x, A, C, b) => {
            f.type === "svg"
                ? (A = "svg")
                : f.type === "math" && (A = "mathml"),
                h == null ? i0(f, g, _, m, x, A, C, b) : k(h, f, m, x, A, C, b);
        },
        i0 = (h, f, g, _, m, x, A, C) => {
            let b, Z;
            const { props: B, shapeFlag: H, transition: I, dirs: L } = h;
            if (
                ((b = h.el = s(h.type, x, B && B.is, B)),
                H & 8
                    ? v(b, h.children)
                    : H & 16 && m0(h.children, b, null, _, m, j1(h, x), A, C),
                L && i5(h, null, _, "created"),
                p0(b, h, h.scopeId, A, _),
                B)
            ) {
                for (const J in B)
                    J !== "value" && !P5(J) && o(b, J, null, B[J], x, _);
                "value" in B && o(b, "value", null, B.value, x),
                    (Z = B.onVnodeBeforeMount) && D0(Z, _, h);
            }
            L && i5(h, null, _, "beforeMount");
            const D = er(m, I);
            D && I.beforeEnter(b),
                n(b, f, g),
                ((Z = B && B.onVnodeMounted) || D || L) &&
                    C0(() => {
                        Z && D0(Z, _, h),
                            D && I.enter(b),
                            L && i5(h, null, _, "mounted");
                    }, m);
        },
        p0 = (h, f, g, _, m) => {
            if ((g && y(h, g), _))
                for (let x = 0; x < _.length; x++) y(h, _[x]);
            if (m) {
                let x = m.subTree;
                if (
                    f === x ||
                    (vt(x.type) && (x.ssContent === f || x.ssFallback === f))
                ) {
                    const A = m.vnode;
                    p0(h, A, A.scopeId, A.slotScopeIds, m.parent);
                }
            }
        },
        m0 = (h, f, g, _, m, x, A, C, b = 0) => {
            for (let Z = b; Z < h.length; Z++) {
                const B = (h[Z] = C ? X0(h[Z]) : R0(h[Z]));
                E(null, B, f, g, _, m, x, A, C);
            }
        },
        k = (h, f, g, _, m, x, A) => {
            const C = (f.el = h.el);
            let { patchFlag: b, dynamicChildren: Z, dirs: B } = f;
            b |= h.patchFlag & 16;
            const H = h.props || K,
                I = f.props || K;
            let L;
            if (
                (g && c5(g, !1),
                (L = I.onVnodeBeforeUpdate) && D0(L, g, f, h),
                B && i5(f, h, g, "beforeUpdate"),
                g && c5(g, !0),
                ((H.innerHTML && I.innerHTML == null) ||
                    (H.textContent && I.textContent == null)) &&
                    v(C, ""),
                Z
                    ? U(h.dynamicChildren, Z, C, g, _, j1(f, m), x)
                    : A || G(h, f, C, null, g, _, j1(f, m), x, !1),
                b > 0)
            ) {
                if (b & 16) e0(C, H, I, g, m);
                else if (
                    (b & 2 &&
                        H.class !== I.class &&
                        o(C, "class", null, I.class, m),
                    b & 4 && o(C, "style", H.style, I.style, m),
                    b & 8)
                ) {
                    const D = f.dynamicProps;
                    for (let J = 0; J < D.length; J++) {
                        const N = D[J],
                            M0 = H[N],
                            x0 = I[N];
                        (x0 !== M0 || N === "value") && o(C, N, M0, x0, m, g);
                    }
                }
                b & 1 && h.children !== f.children && v(C, f.children);
            } else !A && Z == null && e0(C, H, I, g, m);
            ((L = I.onVnodeUpdated) || B) &&
                C0(() => {
                    L && D0(L, g, f, h), B && i5(f, h, g, "updated");
                }, _);
        },
        U = (h, f, g, _, m, x, A) => {
            for (let C = 0; C < f.length; C++) {
                const b = h[C],
                    Z = f[C],
                    B =
                        b.el && (b.type === o0 || !h5(b, Z) || b.shapeFlag & 70)
                            ? w(b.el)
                            : g;
                E(b, Z, B, null, _, m, x, A, !0);
            }
        },
        e0 = (h, f, g, _, m) => {
            if (f !== g) {
                if (f !== K)
                    for (const x in f)
                        !P5(x) && !(x in g) && o(h, x, f[x], null, m, _);
                for (const x in g) {
                    if (P5(x)) continue;
                    const A = g[x],
                        C = f[x];
                    A !== C && x !== "value" && o(h, x, C, A, m, _);
                }
                "value" in g && o(h, "value", f.value, g.value, m);
            }
        },
        $ = (h, f, g, _, m, x, A, C, b) => {
            const Z = (f.el = h ? h.el : d("")),
                B = (f.anchor = h ? h.anchor : d(""));
            let { patchFlag: H, dynamicChildren: I, slotScopeIds: L } = f;
            L && (C = C ? C.concat(L) : L),
                h == null
                    ? (n(Z, g, _),
                      n(B, g, _),
                      m0(f.children || [], g, B, m, x, A, C, b))
                    : H > 0 && H & 64 && I && h.dynamicChildren
                    ? (U(h.dynamicChildren, I, g, m, x, A, C),
                      (f.key != null || (m && f === m.subTree)) && st(h, f, !0))
                    : G(h, f, g, B, m, x, A, C, b);
        },
        Q = (h, f, g, _, m, x, A, C, b) => {
            (f.slotScopeIds = C),
                h == null
                    ? f.shapeFlag & 512
                        ? m.ctx.activate(f, g, _, A, b)
                        : u0(f, g, _, m, x, A, b)
                    : j0(h, f, b);
        },
        u0 = (h, f, g, _, m, x, A) => {
            const C = (h.component = mr(h, _, m));
            if ((H1(h) && (C.ctx.renderer = I5), _r(C, !1, A), C.asyncDep)) {
                if ((m && m.registerDep(C, c0, A), !h.el)) {
                    const b = (C.subTree = F(_0));
                    O(null, b, f, g);
                }
            } else c0(C, h, f, g, m, x, A);
        },
        j0 = (h, f, g) => {
            const _ = (f.component = h.component);
            if (sr(h, f, g))
                if (_.asyncDep && !_.asyncResolved) {
                    t0(_, f, g);
                    return;
                } else (_.next = f), _.update();
            else (f.el = h.el), (_.vnode = f);
        },
        c0 = (h, f, g, _, m, x, A) => {
            const C = () => {
                if (h.isMounted) {
                    let { next: H, bu: I, u: L, parent: D, vnode: J } = h;
                    {
                        const E0 = dt(h);
                        if (E0) {
                            H && ((H.el = J.el), t0(h, H, A)),
                                E0.asyncDep.then(() => {
                                    h.isUnmounted || C();
                                });
                            return;
                        }
                    }
                    let N = H,
                        M0;
                    c5(h, !1),
                        H ? ((H.el = J.el), t0(h, H, A)) : (H = J),
                        I && P1(I),
                        (M0 = H.props && H.props.onVnodeBeforeUpdate) &&
                            D0(M0, D, H, J),
                        c5(h, !0);
                    const x0 = D7(h),
                        P0 = h.subTree;
                    (h.subTree = x0),
                        E(P0, x0, w(P0.el), e1(P0), h, m, x),
                        (H.el = x0.el),
                        N === null && dr(h, x0.el),
                        L && C0(L, m),
                        (M0 = H.props && H.props.onVnodeUpdated) &&
                            C0(() => D0(M0, D, H, J), m);
                } else {
                    let H;
                    const { el: I, props: L } = f,
                        { bm: D, m: J, parent: N, root: M0, type: x0 } = h,
                        P0 = D5(f);
                    c5(h, !1),
                        D && P1(D),
                        !P0 && (H = L && L.onVnodeBeforeMount) && D0(H, N, f),
                        c5(h, !0);
                    {
                        M0.ce && M0.ce._injectChildStyle(x0);
                        const E0 = (h.subTree = D7(h));
                        E(null, E0, g, _, h, m, x), (f.el = E0.el);
                    }
                    if ((J && C0(J, m), !P0 && (H = L && L.onVnodeMounted))) {
                        const E0 = f;
                        C0(() => D0(H, N, E0), m);
                    }
                    (f.shapeFlag & 256 ||
                        (N && D5(N.vnode) && N.vnode.shapeFlag & 256)) &&
                        h.a &&
                        C0(h.a, m),
                        (h.isMounted = !0),
                        (f = g = _ = null);
                }
            };
            h.scope.on();
            const b = (h.effect = new ge(C));
            h.scope.off();
            const Z = (h.update = b.run.bind(b)),
                B = (h.job = b.runIfDirty.bind(b));
            (B.i = h),
                (B.id = h.uid),
                (b.scheduler = () => m7(B)),
                c5(h, !0),
                Z();
        },
        t0 = (h, f, g) => {
            f.component = h;
            const _ = h.vnode.props;
            (h.vnode = f),
                (h.next = null),
                K2(h, f.props, _, g),
                Y2(h, f.children, g),
                n5(),
                I7(h),
                a5();
        },
        G = (h, f, g, _, m, x, A, C, b = !1) => {
            const Z = h && h.children,
                B = h ? h.shapeFlag : 0,
                H = f.children,
                { patchFlag: I, shapeFlag: L } = f;
            if (I > 0) {
                if (I & 128) {
                    Q5(Z, H, g, _, m, x, A, C, b);
                    return;
                } else if (I & 256) {
                    l5(Z, H, g, _, m, x, A, C, b);
                    return;
                }
            }
            L & 8
                ? (B & 16 && $5(Z, m, x), H !== Z && v(g, H))
                : B & 16
                ? L & 16
                    ? Q5(Z, H, g, _, m, x, A, C, b)
                    : $5(Z, m, x, !0)
                : (B & 8 && v(g, ""), L & 16 && m0(H, g, _, m, x, A, C, b));
        },
        l5 = (h, f, g, _, m, x, A, C, b) => {
            (h = h || M5), (f = f || M5);
            const Z = h.length,
                B = f.length,
                H = Math.min(Z, B);
            let I;
            for (I = 0; I < H; I++) {
                const L = (f[I] = b ? X0(f[I]) : R0(f[I]));
                E(h[I], L, g, null, m, x, A, C, b);
            }
            Z > B ? $5(h, m, x, !0, !1, H) : m0(f, g, _, m, x, A, C, b, H);
        },
        Q5 = (h, f, g, _, m, x, A, C, b) => {
            let Z = 0;
            const B = f.length;
            let H = h.length - 1,
                I = B - 1;
            for (; Z <= H && Z <= I; ) {
                const L = h[Z],
                    D = (f[Z] = b ? X0(f[Z]) : R0(f[Z]));
                if (h5(L, D)) E(L, D, g, null, m, x, A, C, b);
                else break;
                Z++;
            }
            for (; Z <= H && Z <= I; ) {
                const L = h[H],
                    D = (f[I] = b ? X0(f[I]) : R0(f[I]));
                if (h5(L, D)) E(L, D, g, null, m, x, A, C, b);
                else break;
                H--, I--;
            }
            if (Z > H) {
                if (Z <= I) {
                    const L = I + 1,
                        D = L < B ? f[L].el : _;
                    for (; Z <= I; )
                        E(
                            null,
                            (f[Z] = b ? X0(f[Z]) : R0(f[Z])),
                            g,
                            D,
                            m,
                            x,
                            A,
                            C,
                            b
                        ),
                            Z++;
                }
            } else if (Z > I) for (; Z <= H; ) T0(h[Z], m, x, !0), Z++;
            else {
                const L = Z,
                    D = Z,
                    J = new Map();
                for (Z = D; Z <= I; Z++) {
                    const b0 = (f[Z] = b ? X0(f[Z]) : R0(f[Z]));
                    b0.key != null && J.set(b0.key, Z);
                }
                let N,
                    M0 = 0;
                const x0 = I - D + 1;
                let P0 = !1,
                    E0 = 0;
                const V5 = new Array(x0);
                for (Z = 0; Z < x0; Z++) V5[Z] = 0;
                for (Z = L; Z <= H; Z++) {
                    const b0 = h[Z];
                    if (M0 >= x0) {
                        T0(b0, m, x, !0);
                        continue;
                    }
                    let k0;
                    if (b0.key != null) k0 = J.get(b0.key);
                    else
                        for (N = D; N <= I; N++)
                            if (V5[N - D] === 0 && h5(b0, f[N])) {
                                k0 = N;
                                break;
                            }
                    k0 === void 0
                        ? T0(b0, m, x, !0)
                        : ((V5[k0 - D] = Z + 1),
                          k0 >= E0 ? (E0 = k0) : (P0 = !0),
                          E(b0, f[k0], g, null, m, x, A, C, b),
                          M0++);
                }
                const C7 = P0 ? tr(V5) : M5;
                for (N = C7.length - 1, Z = x0 - 1; Z >= 0; Z--) {
                    const b0 = D + Z,
                        k0 = f[b0],
                        A7 = b0 + 1 < B ? f[b0 + 1].el : _;
                    V5[Z] === 0
                        ? E(null, k0, g, A7, m, x, A, C, b)
                        : P0 && (N < 0 || Z !== C7[N] ? o5(k0, g, A7, 2) : N--);
                }
            }
        },
        o5 = (h, f, g, _, m = null) => {
            const {
                el: x,
                type: A,
                transition: C,
                children: b,
                shapeFlag: Z,
            } = h;
            if (Z & 6) {
                o5(h.component.subTree, f, g, _);
                return;
            }
            if (Z & 128) {
                h.suspense.move(f, g, _);
                return;
            }
            if (Z & 64) {
                A.move(h, f, g, I5);
                return;
            }
            if (A === o0) {
                n(x, f, g);
                for (let H = 0; H < b.length; H++) o5(b[H], f, g, _);
                n(h.anchor, f, g);
                return;
            }
            if (A === s1) {
                W(h, f, g);
                return;
            }
            if (_ !== 2 && Z & 1 && C)
                if (_ === 0)
                    C.beforeEnter(x), n(x, f, g), C0(() => C.enter(x), m);
                else {
                    const { leave: H, delayLeave: I, afterLeave: L } = C,
                        D = () => n(x, f, g),
                        J = () => {
                            H(x, () => {
                                D(), L && L();
                            });
                        };
                    I ? I(x, D, J) : J();
                }
            else n(x, f, g);
        },
        T0 = (h, f, g, _ = !1, m = !1) => {
            const {
                type: x,
                props: A,
                ref: C,
                children: b,
                dynamicChildren: Z,
                shapeFlag: B,
                patchFlag: H,
                dirs: I,
                cacheIndex: L,
            } = h;
            if (
                (H === -2 && (m = !1),
                C != null && p1(C, null, g, h, !0),
                L != null && (f.renderCache[L] = void 0),
                B & 256)
            ) {
                f.ctx.deactivate(h);
                return;
            }
            const D = B & 1 && I,
                J = !D5(h);
            let N;
            if ((J && (N = A && A.onVnodeBeforeUnmount) && D0(N, f, h), B & 6))
                Ht(h.component, g, _);
            else {
                if (B & 128) {
                    h.suspense.unmount(g, _);
                    return;
                }
                D && i5(h, null, f, "beforeUnmount"),
                    B & 64
                        ? h.type.remove(h, f, g, I5, _)
                        : Z && !Z.hasOnce && (x !== o0 || (H > 0 && H & 64))
                        ? $5(Z, f, g, !1, !0)
                        : ((x === o0 && H & 384) || (!m && B & 16)) &&
                          $5(b, f, g),
                    _ && M7(h);
            }
            ((J && (N = A && A.onVnodeUnmounted)) || D) &&
                C0(() => {
                    N && D0(N, f, h), D && i5(h, null, f, "unmounted");
                }, g);
        },
        M7 = (h) => {
            const { type: f, el: g, anchor: _, transition: m } = h;
            if (f === o0) {
                yt(g, _);
                return;
            }
            if (f === s1) {
                V(h);
                return;
            }
            const x = () => {
                l(g), m && !m.persisted && m.afterLeave && m.afterLeave();
            };
            if (h.shapeFlag & 1 && m && !m.persisted) {
                const { leave: A, delayLeave: C } = m,
                    b = () => A(g, x);
                C ? C(h.el, x, b) : b();
            } else x();
        },
        yt = (h, f) => {
            let g;
            for (; h !== f; ) (g = M(h)), l(h), (h = g);
            l(f);
        },
        Ht = (h, f, g) => {
            const {
                bum: _,
                scope: m,
                job: x,
                subTree: A,
                um: C,
                m: b,
                a: Z,
            } = h;
            k7(b),
                k7(Z),
                _ && P1(_),
                m.stop(),
                x && ((x.flags |= 8), T0(A, h, f, g)),
                C && C0(C, f),
                C0(() => {
                    h.isUnmounted = !0;
                }, f),
                f &&
                    f.pendingBranch &&
                    !f.isUnmounted &&
                    h.asyncDep &&
                    !h.asyncResolved &&
                    h.suspenseId === f.pendingId &&
                    (f.deps--, f.deps === 0 && f.resolve());
        },
        $5 = (h, f, g, _ = !1, m = !1, x = 0) => {
            for (let A = x; A < h.length; A++) T0(h[A], f, g, _, m);
        },
        e1 = (h) => {
            if (h.shapeFlag & 6) return e1(h.component.subTree);
            if (h.shapeFlag & 128) return h.suspense.next();
            const f = M(h.anchor || h.el),
                g = f && f[Z2];
            return g ? M(g) : f;
        };
    let L1 = !1;
    const b7 = (h, f, g) => {
            h == null
                ? f._vnode && T0(f._vnode, null, null, !0)
                : E(f._vnode || null, h, f, null, null, null, g),
                (f._vnode = h),
                L1 || ((L1 = !0), I7(), Pe(), (L1 = !1));
        },
        I5 = {
            p: E,
            um: T0,
            m: o5,
            r: M7,
            mt: u0,
            mc: m0,
            pc: G,
            pbc: U,
            n: e1,
            o: e,
        };
    return { render: b7, hydrate: void 0, createApp: U2(b7) };
}
function j1({ type: e, props: t }, r) {
    return (r === "svg" && e === "foreignObject") ||
        (r === "mathml" &&
            e === "annotation-xml" &&
            t &&
            t.encoding &&
            t.encoding.includes("html"))
        ? void 0
        : r;
}
function c5({ effect: e, job: t }, r) {
    r ? ((e.flags |= 32), (t.flags |= 4)) : ((e.flags &= -33), (t.flags &= -5));
}
function er(e, t) {
    return (!e || (e && !e.pendingBranch)) && t && !t.persisted;
}
function st(e, t, r = !1) {
    const n = e.children,
        l = t.children;
    if (S(n) && S(l))
        for (let o = 0; o < n.length; o++) {
            const s = n[o];
            let d = l[o];
            d.shapeFlag & 1 &&
                !d.dynamicChildren &&
                ((d.patchFlag <= 0 || d.patchFlag === 32) &&
                    ((d = l[o] = X0(l[o])), (d.el = s.el)),
                !r && d.patchFlag !== -2 && st(s, d)),
                d.type === V1 && (d.el = s.el);
        }
}
function tr(e) {
    const t = e.slice(),
        r = [0];
    let n, l, o, s, d;
    const u = e.length;
    for (n = 0; n < u; n++) {
        const p = e[n];
        if (p !== 0) {
            if (((l = r[r.length - 1]), e[l] < p)) {
                (t[n] = l), r.push(n);
                continue;
            }
            for (o = 0, s = r.length - 1; o < s; )
                (d = (o + s) >> 1), e[r[d]] < p ? (o = d + 1) : (s = d);
            p < e[r[o]] && (o > 0 && (t[n] = r[o - 1]), (r[o] = n));
        }
    }
    for (o = r.length, s = r[o - 1]; o-- > 0; ) (r[o] = s), (s = t[s]);
    return r;
}
function dt(e) {
    const t = e.subTree.component;
    if (t) return t.asyncDep && !t.asyncResolved ? t : dt(t);
}
function k7(e) {
    if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
const rr = Symbol.for("v-scx"),
    nr = () => c1(rr);
function N1(e, t, r) {
    return ut(e, t, r);
}
function ut(e, t, r = K) {
    const { immediate: n, deep: l, flush: o, once: s } = r,
        d = d0({}, r),
        u = (t && n) || (!t && o !== "post");
    let p;
    if (K5) {
        if (o === "sync") {
            const y = nr();
            p = y.__watcherHandles || (y.__watcherHandles = []);
        } else if (!u) {
            const y = () => {};
            return (y.stop = F0), (y.resume = F0), (y.pause = F0), y;
        }
    }
    const v = s0;
    d.call = (y, T, E) => L0(y, v, T, E);
    let w = !1;
    o === "post"
        ? (d.scheduler = (y) => {
              C0(y, v && v.suspense);
          })
        : o !== "sync" &&
          ((w = !0),
          (d.scheduler = (y, T) => {
              T ? y() : m7(y);
          })),
        (d.augmentJob = (y) => {
            t && (y.flags |= 4),
                w && ((y.flags |= 2), v && ((y.id = v.uid), (y.i = v)));
        });
    const M = p2(e, t, d);
    return K5 && (p ? p.push(M) : u && M()), M;
}
function ar(e, t, r) {
    const n = this.proxy,
        l = r0(e) ? (e.includes(".") ? ht(n, e) : () => n[e]) : e.bind(n, n);
    let o;
    P(t) ? (o = t) : ((o = t.handler), (r = t));
    const s = J5(this),
        d = ut(l, o.bind(n), r);
    return s(), d;
}
function ht(e, t) {
    const r = t.split(".");
    return () => {
        let n = e;
        for (let l = 0; l < r.length && n; l++) n = n[r[l]];
        return n;
    };
}
const lr = (e, t) =>
    t === "modelValue" || t === "model-value"
        ? e.modelModifiers
        : e[`${t}Modifiers`] ||
          e[`${B0(t)}Modifiers`] ||
          e[`${g5(t)}Modifiers`];
function or(e, t, ...r) {
    if (e.isUnmounted) return;
    const n = e.vnode.props || K;
    let l = r;
    const o = t.startsWith("update:"),
        s = o && lr(n, t.slice(7));
    s &&
        (s.trim && (l = r.map((v) => (r0(v) ? v.trim() : v))),
        s.number && (l = r.map(Lt)));
    let d,
        u = n[(d = T1(t))] || n[(d = T1(B0(t)))];
    !u && o && (u = n[(d = T1(g5(t)))]), u && L0(u, e, 6, l);
    const p = n[d + "Once"];
    if (p) {
        if (!e.emitted) e.emitted = {};
        else if (e.emitted[d]) return;
        (e.emitted[d] = !0), L0(p, e, 6, l);
    }
}
function ft(e, t, r = !1) {
    const n = t.emitsCache,
        l = n.get(e);
    if (l !== void 0) return l;
    const o = e.emits;
    let s = {},
        d = !1;
    if (!P(e)) {
        const u = (p) => {
            const v = ft(p, t, !0);
            v && ((d = !0), d0(s, v));
        };
        !r && t.mixins.length && t.mixins.forEach(u),
            e.extends && u(e.extends),
            e.mixins && e.mixins.forEach(u);
    }
    return !o && !d
        ? (X(e) && n.set(e, null), null)
        : (S(o) ? o.forEach((u) => (s[u] = null)) : d0(s, o),
          X(e) && n.set(e, s),
          s);
}
function I1(e, t) {
    return !e || !_1(t)
        ? !1
        : ((t = t.slice(2).replace(/Once$/, "")),
          j(e, t[0].toLowerCase() + t.slice(1)) || j(e, g5(t)) || j(e, t));
}
function D7(e) {
    const {
            type: t,
            vnode: r,
            proxy: n,
            withProxy: l,
            propsOptions: [o],
            slots: s,
            attrs: d,
            emit: u,
            render: p,
            renderCache: v,
            props: w,
            data: M,
            setupState: y,
            ctx: T,
            inheritAttrs: E,
        } = e,
        a0 = v1(e);
    let O, z;
    try {
        if (r.shapeFlag & 4) {
            const V = l || n,
                q = V;
            (O = R0(p.call(q, V, v, w, y, M, T))), (z = d);
        } else {
            const V = t;
            (O = R0(
                V.length > 1
                    ? V(w, { attrs: d, slots: s, emit: u })
                    : V(w, null)
            )),
                (z = t.props ? d : ir(d));
        }
    } catch (V) {
        (R5.length = 0), y1(V, e, 1), (O = F(_0));
    }
    let W = O;
    if (z && E !== !1) {
        const V = Object.keys(z),
            { shapeFlag: q } = W;
        V.length &&
            q & 7 &&
            (o && V.some(i7) && (z = cr(z, o)), (W = t5(W, z, !1, !0)));
    }
    return (
        r.dirs &&
            ((W = t5(W, null, !1, !0)),
            (W.dirs = W.dirs ? W.dirs.concat(r.dirs) : r.dirs)),
        r.transition && z5(W, r.transition),
        (O = W),
        v1(a0),
        O
    );
}
const ir = (e) => {
        let t;
        for (const r in e)
            (r === "class" || r === "style" || _1(r)) &&
                ((t || (t = {}))[r] = e[r]);
        return t;
    },
    cr = (e, t) => {
        const r = {};
        for (const n in e) (!i7(n) || !(n.slice(9) in t)) && (r[n] = e[n]);
        return r;
    };
function sr(e, t, r) {
    const { props: n, children: l, component: o } = e,
        { props: s, children: d, patchFlag: u } = t,
        p = o.emitsOptions;
    if (t.dirs || t.transition) return !0;
    if (r && u >= 0) {
        if (u & 1024) return !0;
        if (u & 16) return n ? O7(n, s, p) : !!s;
        if (u & 8) {
            const v = t.dynamicProps;
            for (let w = 0; w < v.length; w++) {
                const M = v[w];
                if (s[M] !== n[M] && !I1(p, M)) return !0;
            }
        }
    } else
        return (l || d) && (!d || !d.$stable)
            ? !0
            : n === s
            ? !1
            : n
            ? s
                ? O7(n, s, p)
                : !0
            : !!s;
    return !1;
}
function O7(e, t, r) {
    const n = Object.keys(t);
    if (n.length !== Object.keys(e).length) return !0;
    for (let l = 0; l < n.length; l++) {
        const o = n[l];
        if (t[o] !== e[o] && !I1(r, o)) return !0;
    }
    return !1;
}
function dr({ vnode: e, parent: t }, r) {
    for (; t; ) {
        const n = t.subTree;
        if (
            (n.suspense && n.suspense.activeBranch === e && (n.el = e.el),
            n === e)
        )
            ((e = t.vnode).el = r), (t = t.parent);
        else break;
    }
}
const vt = (e) => e.__isSuspense;
function ur(e, t) {
    t && t.pendingBranch
        ? S(e)
            ? t.effects.push(...e)
            : t.effects.push(e)
        : x2(e);
}
const o0 = Symbol.for("v-fgt"),
    V1 = Symbol.for("v-txt"),
    _0 = Symbol.for("v-cmt"),
    s1 = Symbol.for("v-stc"),
    R5 = [];
let H0 = null;
function i(e = !1) {
    R5.push((H0 = e ? null : []));
}
function hr() {
    R5.pop(), (H0 = R5[R5.length - 1] || null);
}
let W5 = 1;
function R7(e, t = !1) {
    (W5 += e), e < 0 && H0 && t && (H0.hasOnce = !0);
}
function pt(e) {
    return (
        (e.dynamicChildren = W5 > 0 ? H0 || M5 : null),
        hr(),
        W5 > 0 && H0 && H0.push(e),
        e
    );
}
function c(e, t, r, n, l, o) {
    return pt(a(e, t, r, n, l, o, !0));
}
function _7(e, t, r, n, l) {
    return pt(F(e, t, r, n, l, !0));
}
function g1(e) {
    return e ? e.__v_isVNode === !0 : !1;
}
function h5(e, t) {
    return e.type === t.type && e.key === t.key;
}
const wt = ({ key: e }) => e ?? null,
    d1 = ({ ref: e, ref_key: t, ref_for: r }) => (
        typeof e == "number" && (e = "" + e),
        e != null
            ? r0(e) || v0(e) || P(e)
                ? { i: Z0, r: e, k: t, f: !!r }
                : e
            : null
    );
function a(
    e,
    t = null,
    r = null,
    n = 0,
    l = null,
    o = e === o0 ? 0 : 1,
    s = !1,
    d = !1
) {
    const u = {
        __v_isVNode: !0,
        __v_skip: !0,
        type: e,
        props: t,
        key: t && wt(t),
        ref: t && d1(t),
        scopeId: ke,
        slotScopeIds: null,
        children: r,
        component: null,
        suspense: null,
        ssContent: null,
        ssFallback: null,
        dirs: null,
        transition: null,
        el: null,
        anchor: null,
        target: null,
        targetStart: null,
        targetAnchor: null,
        staticCount: 0,
        shapeFlag: o,
        patchFlag: n,
        dynamicProps: l,
        dynamicChildren: null,
        appContext: null,
        ctx: Z0,
    };
    return (
        d
            ? (Z7(u, r), o & 128 && e.normalize(u))
            : r && (u.shapeFlag |= r0(r) ? 8 : 16),
        W5 > 0 &&
            !s &&
            H0 &&
            (u.patchFlag > 0 || o & 6) &&
            u.patchFlag !== 32 &&
            H0.push(u),
        u
    );
}
const F = fr;
function fr(e, t = null, r = null, n = 0, l = null, o = !1) {
    if (((!e || e === Ge) && (e = _0), g1(e))) {
        const d = t5(e, t, !0);
        return (
            r && Z7(d, r),
            W5 > 0 &&
                !o &&
                H0 &&
                (d.shapeFlag & 6 ? (H0[H0.indexOf(e)] = d) : H0.push(d)),
            (d.patchFlag = -2),
            d
        );
    }
    if ((Ar(e) && (e = e.__vccOpts), t)) {
        t = vr(t);
        let { class: d, style: u } = t;
        d && !r0(d) && (t.class = y0(d)),
            X(u) && (g7(u) && !S(u) && (u = d0({}, u)), (t.style = H5(u)));
    }
    const s = r0(e) ? 1 : vt(e) ? 128 : Oe(e) ? 64 : X(e) ? 4 : P(e) ? 2 : 0;
    return a(e, t, r, n, l, s, o, !0);
}
function vr(e) {
    return e ? (g7(e) || rt(e) ? d0({}, e) : e) : null;
}
function t5(e, t, r = !1, n = !1) {
    const { props: l, ref: o, patchFlag: s, children: d, transition: u } = e,
        p = t ? pr(l || {}, t) : l,
        v = {
            __v_isVNode: !0,
            __v_skip: !0,
            type: e.type,
            props: p,
            key: p && wt(p),
            ref:
                t && t.ref
                    ? r && o
                        ? S(o)
                            ? o.concat(d1(t))
                            : [o, d1(t)]
                        : d1(t)
                    : o,
            scopeId: e.scopeId,
            slotScopeIds: e.slotScopeIds,
            children: d,
            target: e.target,
            targetStart: e.targetStart,
            targetAnchor: e.targetAnchor,
            staticCount: e.staticCount,
            shapeFlag: e.shapeFlag,
            patchFlag: t && e.type !== o0 ? (s === -1 ? 16 : s | 16) : s,
            dynamicProps: e.dynamicProps,
            dynamicChildren: e.dynamicChildren,
            appContext: e.appContext,
            dirs: e.dirs,
            transition: u,
            component: e.component,
            suspense: e.suspense,
            ssContent: e.ssContent && t5(e.ssContent),
            ssFallback: e.ssFallback && t5(e.ssFallback),
            el: e.el,
            anchor: e.anchor,
            ctx: e.ctx,
            ce: e.ce,
        };
    return u && n && z5(v, u.clone(v)), v;
}
function l0(e = " ", t = 0) {
    return F(V1, null, e, t);
}
function p5(e, t) {
    const r = F(s1, null, e);
    return (r.staticCount = t), r;
}
function F5(e = "", t = !1) {
    return t ? (i(), _7(_0, null, e)) : F(_0, null, e);
}
function R0(e) {
    return e == null || typeof e == "boolean"
        ? F(_0)
        : S(e)
        ? F(o0, null, e.slice())
        : g1(e)
        ? X0(e)
        : F(V1, null, String(e));
}
function X0(e) {
    return (e.el === null && e.patchFlag !== -1) || e.memo ? e : t5(e);
}
function Z7(e, t) {
    let r = 0;
    const { shapeFlag: n } = e;
    if (t == null) t = null;
    else if (S(t)) r = 16;
    else if (typeof t == "object")
        if (n & 65) {
            const l = t.default;
            l && (l._c && (l._d = !1), Z7(e, l()), l._c && (l._d = !0));
            return;
        } else {
            r = 32;
            const l = t._;
            !l && !rt(t)
                ? (t._ctx = Z0)
                : l === 3 &&
                  Z0 &&
                  (Z0.slots._ === 1
                      ? (t._ = 1)
                      : ((t._ = 2), (e.patchFlag |= 1024)));
        }
    else
        P(t)
            ? ((t = { default: t, _ctx: Z0 }), (r = 32))
            : ((t = String(t)), n & 64 ? ((r = 16), (t = [l0(t)])) : (r = 8));
    (e.children = t), (e.shapeFlag |= r);
}
function pr(...e) {
    const t = {};
    for (let r = 0; r < e.length; r++) {
        const n = e[r];
        for (const l in n)
            if (l === "class")
                t.class !== n.class && (t.class = y0([t.class, n.class]));
            else if (l === "style") t.style = H5([t.style, n.style]);
            else if (_1(l)) {
                const o = t[l],
                    s = n[l];
                s &&
                    o !== s &&
                    !(S(o) && o.includes(s)) &&
                    (t[l] = o ? [].concat(o, s) : s);
            } else l !== "" && (t[l] = n[l]);
    }
    return t;
}
function D0(e, t, r, n = null) {
    L0(e, t, 7, [r, n]);
}
const wr = Qe();
let gr = 0;
function mr(e, t, r) {
    const n = e.type,
        l = (t ? t.appContext : e.appContext) || wr,
        o = {
            uid: gr++,
            vnode: e,
            type: n,
            parent: t,
            appContext: l,
            root: null,
            next: null,
            subTree: null,
            effect: null,
            update: null,
            job: null,
            scope: new Ft(!0),
            render: null,
            proxy: null,
            exposed: null,
            exposeProxy: null,
            withProxy: null,
            provides: t ? t.provides : Object.create(l.provides),
            ids: t ? t.ids : ["", 0, 0],
            accessCache: null,
            renderCache: [],
            components: null,
            directives: null,
            propsOptions: at(n, l),
            emitsOptions: ft(n, l),
            emit: null,
            emitted: null,
            propsDefaults: K,
            inheritAttrs: n.inheritAttrs,
            ctx: K,
            data: K,
            props: K,
            attrs: K,
            slots: K,
            refs: K,
            setupState: K,
            setupContext: null,
            suspense: r,
            suspenseId: r ? r.pendingId : 0,
            asyncDep: null,
            asyncResolved: !1,
            isMounted: !1,
            isUnmounted: !1,
            isDeactivated: !1,
            bc: null,
            c: null,
            bm: null,
            m: null,
            bu: null,
            u: null,
            um: null,
            bum: null,
            da: null,
            a: null,
            rtg: null,
            rtc: null,
            ec: null,
            sp: null,
        };
    return (
        (o.ctx = { _: o }),
        (o.root = t ? t.root : o),
        (o.emit = or.bind(null, o)),
        e.ce && e.ce(o),
        o
    );
}
let s0 = null;
const xr = () => s0 || Z0;
let m1, n7;
{
    const e = C1(),
        t = (r, n) => {
            let l;
            return (
                (l = e[r]) || (l = e[r] = []),
                l.push(n),
                (o) => {
                    l.length > 1 ? l.forEach((s) => s(o)) : l[0](o);
                }
            );
        };
    (m1 = t("__VUE_INSTANCE_SETTERS__", (r) => (s0 = r))),
        (n7 = t("__VUE_SSR_SETTERS__", (r) => (K5 = r)));
}
const J5 = (e) => {
        const t = s0;
        return (
            m1(e),
            e.scope.on(),
            () => {
                e.scope.off(), m1(t);
            }
        );
    },
    F7 = () => {
        s0 && s0.scope.off(), m1(null);
    };
function gt(e) {
    return e.vnode.shapeFlag & 4;
}
let K5 = !1;
function _r(e, t = !1, r = !1) {
    t && n7(t);
    const { props: n, children: l } = e.vnode,
        o = gt(e);
    W2(e, n, o, t), J2(e, l, r);
    const s = o ? Zr(e, t) : void 0;
    return t && n7(!1), s;
}
function Zr(e, t) {
    const r = e.type;
    (e.accessCache = Object.create(null)), (e.proxy = new Proxy(e.ctx, k2));
    const { setup: n } = r;
    if (n) {
        n5();
        const l = (e.setupContext = n.length > 1 ? br(e) : null),
            o = J5(e),
            s = G5(n, e, 0, [e.props, l]),
            d = de(s);
        if ((a5(), o(), (d || e.sp) && !D5(e) && ze(e), d)) {
            if ((s.then(F7, F7), t))
                return s
                    .then((u) => {
                        j7(e, u);
                    })
                    .catch((u) => {
                        y1(u, e, 0);
                    });
            e.asyncDep = s;
        } else j7(e, s);
    } else mt(e);
}
function j7(e, t, r) {
    P(t)
        ? e.type.__ssrInlineRender
            ? (e.ssrRender = t)
            : (e.render = t)
        : X(t) && (e.setupState = Se(t)),
        mt(e);
}
function mt(e, t, r) {
    const n = e.type;
    e.render || (e.render = n.render || F0);
    {
        const l = J5(e);
        n5();
        try {
            D2(e);
        } finally {
            a5(), l();
        }
    }
}
const Mr = {
    get(e, t) {
        return h0(e, "get", ""), e[t];
    },
};
function br(e) {
    const t = (r) => {
        e.exposed = r || {};
    };
    return {
        attrs: new Proxy(e.attrs, Mr),
        slots: e.slots,
        emit: e.emit,
        expose: t,
    };
}
function B1(e) {
    return e.exposed
        ? e.exposeProxy ||
              (e.exposeProxy = new Proxy(Se(c2(e.exposed)), {
                  get(t, r) {
                      if (r in t) return t[r];
                      if (r in O5) return O5[r](e);
                  },
                  has(t, r) {
                      return r in t || r in O5;
                  },
              }))
        : e.proxy;
}
function Cr(e, t = !0) {
    return P(e) ? e.displayName || e.name : e.name || (t && e.__name);
}
function Ar(e) {
    return P(e) && "__vccOpts" in e;
}
const S1 = (e, t) => f2(e, t, K5);
function yr(e, t, r) {
    const n = arguments.length;
    return n === 2
        ? X(t) && !S(t)
            ? g1(t)
                ? F(e, null, [t])
                : F(e, t)
            : F(e, null, t)
        : (n > 3
              ? (r = Array.prototype.slice.call(arguments, 2))
              : n === 3 && g1(r) && (r = [r]),
          F(e, t, r));
}
const Hr = "3.5.13";
/**
 * @vue/runtime-dom v3.5.13
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ let a7;
const N7 = typeof window < "u" && window.trustedTypes;
if (N7)
    try {
        a7 = N7.createPolicy("vue", { createHTML: (e) => e });
    } catch {}
const xt = a7 ? (e) => a7.createHTML(e) : (e) => e,
    $r = "http://www.w3.org/2000/svg",
    Ir = "http://www.w3.org/1998/Math/MathML",
    z0 = typeof document < "u" ? document : null,
    U7 = z0 && z0.createElement("template"),
    Vr = {
        insert: (e, t, r) => {
            t.insertBefore(e, r || null);
        },
        remove: (e) => {
            const t = e.parentNode;
            t && t.removeChild(e);
        },
        createElement: (e, t, r, n) => {
            const l =
                t === "svg"
                    ? z0.createElementNS($r, e)
                    : t === "mathml"
                    ? z0.createElementNS(Ir, e)
                    : r
                    ? z0.createElement(e, { is: r })
                    : z0.createElement(e);
            return (
                e === "select" &&
                    n &&
                    n.multiple != null &&
                    l.setAttribute("multiple", n.multiple),
                l
            );
        },
        createText: (e) => z0.createTextNode(e),
        createComment: (e) => z0.createComment(e),
        setText: (e, t) => {
            e.nodeValue = t;
        },
        setElementText: (e, t) => {
            e.textContent = t;
        },
        parentNode: (e) => e.parentNode,
        nextSibling: (e) => e.nextSibling,
        querySelector: (e) => z0.querySelector(e),
        setScopeId(e, t) {
            e.setAttribute(t, "");
        },
        insertStaticContent(e, t, r, n, l, o) {
            const s = r ? r.previousSibling : t.lastChild;
            if (l && (l === o || l.nextSibling))
                for (
                    ;
                    t.insertBefore(l.cloneNode(!0), r),
                        !(l === o || !(l = l.nextSibling));

                );
            else {
                U7.innerHTML = xt(
                    n === "svg"
                        ? `<svg>${e}</svg>`
                        : n === "mathml"
                        ? `<math>${e}</math>`
                        : e
                );
                const d = U7.content;
                if (n === "svg" || n === "mathml") {
                    const u = d.firstChild;
                    for (; u.firstChild; ) d.appendChild(u.firstChild);
                    d.removeChild(u);
                }
                t.insertBefore(d, r);
            }
            return [
                s ? s.nextSibling : t.firstChild,
                r ? r.previousSibling : t.lastChild,
            ];
        },
    },
    G0 = "transition",
    S5 = "animation",
    q5 = Symbol("_vtc"),
    _t = {
        name: String,
        type: String,
        css: { type: Boolean, default: !0 },
        duration: [String, Number, Object],
        enterFromClass: String,
        enterActiveClass: String,
        enterToClass: String,
        appearFromClass: String,
        appearActiveClass: String,
        appearToClass: String,
        leaveFromClass: String,
        leaveActiveClass: String,
        leaveToClass: String,
    },
    Br = d0({}, Re, _t),
    Sr = (e) => ((e.displayName = "Transition"), (e.props = Br), e),
    Lr = Sr((e, { slots: t }) => yr(C2, Tr(e), t)),
    s5 = (e, t = []) => {
        S(e) ? e.forEach((r) => r(...t)) : e && e(...t);
    },
    z7 = (e) => (e ? (S(e) ? e.some((t) => t.length > 1) : e.length > 1) : !1);
function Tr(e) {
    const t = {};
    for (const $ in e) $ in _t || (t[$] = e[$]);
    if (e.css === !1) return t;
    const {
            name: r = "v",
            type: n,
            duration: l,
            enterFromClass: o = `${r}-enter-from`,
            enterActiveClass: s = `${r}-enter-active`,
            enterToClass: d = `${r}-enter-to`,
            appearFromClass: u = o,
            appearActiveClass: p = s,
            appearToClass: v = d,
            leaveFromClass: w = `${r}-leave-from`,
            leaveActiveClass: M = `${r}-leave-active`,
            leaveToClass: y = `${r}-leave-to`,
        } = e,
        T = Pr(l),
        E = T && T[0],
        a0 = T && T[1],
        {
            onBeforeEnter: O,
            onEnter: z,
            onEnterCancelled: W,
            onLeave: V,
            onLeaveCancelled: q,
            onBeforeAppear: i0 = O,
            onAppear: p0 = z,
            onAppearCancelled: m0 = W,
        } = t,
        k = ($, Q, u0, j0) => {
            ($._enterCancelled = j0),
                d5($, Q ? v : d),
                d5($, Q ? p : s),
                u0 && u0();
        },
        U = ($, Q) => {
            ($._isLeaving = !1), d5($, w), d5($, y), d5($, M), Q && Q();
        },
        e0 = ($) => (Q, u0) => {
            const j0 = $ ? p0 : z,
                c0 = () => k(Q, $, u0);
            s5(j0, [Q, c0]),
                W7(() => {
                    d5(Q, $ ? u : o),
                        U0(Q, $ ? v : d),
                        z7(j0) || K7(Q, n, E, c0);
                });
        };
    return d0(t, {
        onBeforeEnter($) {
            s5(O, [$]), U0($, o), U0($, s);
        },
        onBeforeAppear($) {
            s5(i0, [$]), U0($, u), U0($, p);
        },
        onEnter: e0(!1),
        onAppear: e0(!0),
        onLeave($, Q) {
            $._isLeaving = !0;
            const u0 = () => U($, Q);
            U0($, w),
                $._enterCancelled ? (U0($, M), J7()) : (J7(), U0($, M)),
                W7(() => {
                    $._isLeaving &&
                        (d5($, w), U0($, y), z7(V) || K7($, n, a0, u0));
                }),
                s5(V, [$, u0]);
        },
        onEnterCancelled($) {
            k($, !1, void 0, !0), s5(W, [$]);
        },
        onAppearCancelled($) {
            k($, !0, void 0, !0), s5(m0, [$]);
        },
        onLeaveCancelled($) {
            U($), s5(q, [$]);
        },
    });
}
function Pr(e) {
    if (e == null) return null;
    if (X(e)) return [U1(e.enter), U1(e.leave)];
    {
        const t = U1(e);
        return [t, t];
    }
}
function U1(e) {
    return Tt(e);
}
function U0(e, t) {
    t.split(/\s+/).forEach((r) => r && e.classList.add(r)),
        (e[q5] || (e[q5] = new Set())).add(t);
}
function d5(e, t) {
    t.split(/\s+/).forEach((n) => n && e.classList.remove(n));
    const r = e[q5];
    r && (r.delete(t), r.size || (e[q5] = void 0));
}
function W7(e) {
    requestAnimationFrame(() => {
        requestAnimationFrame(e);
    });
}
let Er = 0;
function K7(e, t, r, n) {
    const l = (e._endId = ++Er),
        o = () => {
            l === e._endId && n();
        };
    if (r != null) return setTimeout(o, r);
    const { type: s, timeout: d, propCount: u } = kr(e, t);
    if (!s) return n();
    const p = s + "end";
    let v = 0;
    const w = () => {
            e.removeEventListener(p, M), o();
        },
        M = (y) => {
            y.target === e && ++v >= u && w();
        };
    setTimeout(() => {
        v < u && w();
    }, d + 1),
        e.addEventListener(p, M);
}
function kr(e, t) {
    const r = window.getComputedStyle(e),
        n = (T) => (r[T] || "").split(", "),
        l = n(`${G0}Delay`),
        o = n(`${G0}Duration`),
        s = q7(l, o),
        d = n(`${S5}Delay`),
        u = n(`${S5}Duration`),
        p = q7(d, u);
    let v = null,
        w = 0,
        M = 0;
    t === G0
        ? s > 0 && ((v = G0), (w = s), (M = o.length))
        : t === S5
        ? p > 0 && ((v = S5), (w = p), (M = u.length))
        : ((w = Math.max(s, p)),
          (v = w > 0 ? (s > p ? G0 : S5) : null),
          (M = v ? (v === G0 ? o.length : u.length) : 0));
    const y =
        v === G0 &&
        /\b(transform|all)(,|$)/.test(n(`${G0}Property`).toString());
    return { type: v, timeout: w, propCount: M, hasTransform: y };
}
function q7(e, t) {
    for (; e.length < t.length; ) e = e.concat(e);
    return Math.max(...t.map((r, n) => G7(r) + G7(e[n])));
}
function G7(e) {
    return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function J7() {
    return document.body.offsetHeight;
}
function Dr(e, t, r) {
    const n = e[q5];
    n && (t = (t ? [t, ...n] : [...n]).join(" ")),
        t == null
            ? e.removeAttribute("class")
            : r
            ? e.setAttribute("class", t)
            : (e.className = t);
}
const x1 = Symbol("_vod"),
    Zt = Symbol("_vsh"),
    Or = {
        beforeMount(e, { value: t }, { transition: r }) {
            (e[x1] = e.style.display === "none" ? "" : e.style.display),
                r && t ? r.beforeEnter(e) : L5(e, t);
        },
        mounted(e, { value: t }, { transition: r }) {
            r && t && r.enter(e);
        },
        updated(e, { value: t, oldValue: r }, { transition: n }) {
            !t != !r &&
                (n
                    ? t
                        ? (n.beforeEnter(e), L5(e, !0), n.enter(e))
                        : n.leave(e, () => {
                              L5(e, !1);
                          })
                    : L5(e, t));
        },
        beforeUnmount(e, { value: t }) {
            L5(e, t);
        },
    };
function L5(e, t) {
    (e.style.display = t ? e[x1] : "none"), (e[Zt] = !t);
}
const Rr = Symbol(""),
    Fr = /(^|;)\s*display\s*:/;
function jr(e, t, r) {
    const n = e.style,
        l = r0(r);
    let o = !1;
    if (r && !l) {
        if (t)
            if (r0(t))
                for (const s of t.split(";")) {
                    const d = s.slice(0, s.indexOf(":")).trim();
                    r[d] == null && u1(n, d, "");
                }
            else for (const s in t) r[s] == null && u1(n, s, "");
        for (const s in r) s === "display" && (o = !0), u1(n, s, r[s]);
    } else if (l) {
        if (t !== r) {
            const s = n[Rr];
            s && (r += ";" + s), (n.cssText = r), (o = Fr.test(r));
        }
    } else t && e.removeAttribute("style");
    x1 in e && ((e[x1] = o ? n.display : ""), e[Zt] && (n.display = "none"));
}
const Y7 = /\s*!important$/;
function u1(e, t, r) {
    if (S(r)) r.forEach((n) => u1(e, t, n));
    else if ((r == null && (r = ""), t.startsWith("--"))) e.setProperty(t, r);
    else {
        const n = Nr(e, t);
        Y7.test(r)
            ? e.setProperty(g5(n), r.replace(Y7, ""), "important")
            : (e[n] = r);
    }
}
const X7 = ["Webkit", "Moz", "ms"],
    z1 = {};
function Nr(e, t) {
    const r = z1[t];
    if (r) return r;
    let n = B0(t);
    if (n !== "filter" && n in e) return (z1[t] = n);
    n = b1(n);
    for (let l = 0; l < X7.length; l++) {
        const o = X7[l] + n;
        if (o in e) return (z1[t] = o);
    }
    return t;
}
const Q7 = "http://www.w3.org/1999/xlink";
function ee(e, t, r, n, l, o = Rt(t)) {
    n && t.startsWith("xlink:")
        ? r == null
            ? e.removeAttributeNS(Q7, t.slice(6, t.length))
            : e.setAttributeNS(Q7, t, r)
        : r == null || (o && !ve(r))
        ? e.removeAttribute(t)
        : e.setAttribute(t, o ? "" : r5(r) ? String(r) : r);
}
function te(e, t, r, n, l) {
    if (t === "innerHTML" || t === "textContent") {
        r != null && (e[t] = t === "innerHTML" ? xt(r) : r);
        return;
    }
    const o = e.tagName;
    if (t === "value" && o !== "PROGRESS" && !o.includes("-")) {
        const d = o === "OPTION" ? e.getAttribute("value") || "" : e.value,
            u = r == null ? (e.type === "checkbox" ? "on" : "") : String(r);
        (d !== u || !("_value" in e)) && (e.value = u),
            r == null && e.removeAttribute(t),
            (e._value = r);
        return;
    }
    let s = !1;
    if (r === "" || r == null) {
        const d = typeof e[t];
        d === "boolean"
            ? (r = ve(r))
            : r == null && d === "string"
            ? ((r = ""), (s = !0))
            : d === "number" && ((r = 0), (s = !0));
    }
    try {
        e[t] = r;
    } catch {}
    s && e.removeAttribute(l || t);
}
function Ur(e, t, r, n) {
    e.addEventListener(t, r, n);
}
function zr(e, t, r, n) {
    e.removeEventListener(t, r, n);
}
const re = Symbol("_vei");
function Wr(e, t, r, n, l = null) {
    const o = e[re] || (e[re] = {}),
        s = o[t];
    if (n && s) s.value = n;
    else {
        const [d, u] = Kr(t);
        if (n) {
            const p = (o[t] = Jr(n, l));
            Ur(e, d, p, u);
        } else s && (zr(e, d, s, u), (o[t] = void 0));
    }
}
const ne = /(?:Once|Passive|Capture)$/;
function Kr(e) {
    let t;
    if (ne.test(e)) {
        t = {};
        let n;
        for (; (n = e.match(ne)); )
            (e = e.slice(0, e.length - n[0].length)),
                (t[n[0].toLowerCase()] = !0);
    }
    return [e[2] === ":" ? e.slice(3) : g5(e.slice(2)), t];
}
let W1 = 0;
const qr = Promise.resolve(),
    Gr = () => W1 || (qr.then(() => (W1 = 0)), (W1 = Date.now()));
function Jr(e, t) {
    const r = (n) => {
        if (!n._vts) n._vts = Date.now();
        else if (n._vts <= r.attached) return;
        L0(Yr(n, r.value), t, 5, [n]);
    };
    return (r.value = e), (r.attached = Gr()), r;
}
function Yr(e, t) {
    if (S(t)) {
        const r = e.stopImmediatePropagation;
        return (
            (e.stopImmediatePropagation = () => {
                r.call(e), (e._stopped = !0);
            }),
            t.map((n) => (l) => !l._stopped && n && n(l))
        );
    } else return t;
}
const ae = (e) =>
        e.charCodeAt(0) === 111 &&
        e.charCodeAt(1) === 110 &&
        e.charCodeAt(2) > 96 &&
        e.charCodeAt(2) < 123,
    Xr = (e, t, r, n, l, o) => {
        const s = l === "svg";
        t === "class"
            ? Dr(e, n, s)
            : t === "style"
            ? jr(e, r, n)
            : _1(t)
            ? i7(t) || Wr(e, t, r, n, o)
            : (
                  t[0] === "."
                      ? ((t = t.slice(1)), !0)
                      : t[0] === "^"
                      ? ((t = t.slice(1)), !1)
                      : Qr(e, t, n, s)
              )
            ? (te(e, t, n),
              !e.tagName.includes("-") &&
                  (t === "value" || t === "checked" || t === "selected") &&
                  ee(e, t, n, s, o, t !== "value"))
            : e._isVueCE && (/[A-Z]/.test(t) || !r0(n))
            ? te(e, B0(t), n, o, t)
            : (t === "true-value"
                  ? (e._trueValue = n)
                  : t === "false-value" && (e._falseValue = n),
              ee(e, t, n, s));
    };
function Qr(e, t, r, n) {
    if (n)
        return !!(
            t === "innerHTML" ||
            t === "textContent" ||
            (t in e && ae(t) && P(r))
        );
    if (
        t === "spellcheck" ||
        t === "draggable" ||
        t === "translate" ||
        t === "form" ||
        (t === "list" && e.tagName === "INPUT") ||
        (t === "type" && e.tagName === "TEXTAREA")
    )
        return !1;
    if (t === "width" || t === "height") {
        const l = e.tagName;
        if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
            return !1;
    }
    return ae(t) && r0(r) ? !1 : t in e;
}
const en = ["ctrl", "shift", "alt", "meta"],
    tn = {
        stop: (e) => e.stopPropagation(),
        prevent: (e) => e.preventDefault(),
        self: (e) => e.target !== e.currentTarget,
        ctrl: (e) => !e.ctrlKey,
        shift: (e) => !e.shiftKey,
        alt: (e) => !e.altKey,
        meta: (e) => !e.metaKey,
        left: (e) => "button" in e && e.button !== 0,
        middle: (e) => "button" in e && e.button !== 1,
        right: (e) => "button" in e && e.button !== 2,
        exact: (e, t) => en.some((r) => e[`${r}Key`] && !t.includes(r)),
    },
    l7 = (e, t) => {
        const r = e._withMods || (e._withMods = {}),
            n = t.join(".");
        return (
            r[n] ||
            (r[n] = (l, ...o) => {
                for (let s = 0; s < t.length; s++) {
                    const d = tn[t[s]];
                    if (d && d(l, t)) return;
                }
                return e(l, ...o);
            })
        );
    },
    rn = d0({ patchProp: Xr }, Vr);
let le;
function nn() {
    return le || (le = X2(rn));
}
const an = (...e) => {
    const t = nn().createApp(...e),
        { mount: r } = t;
    return (
        (t.mount = (n) => {
            const l = on(n);
            if (!l) return;
            const o = t._component;
            !P(o) && !o.render && !o.template && (o.template = l.innerHTML),
                l.nodeType === 1 && (l.textContent = "");
            const s = r(l, !1, ln(l));
            return (
                l instanceof Element &&
                    (l.removeAttribute("v-cloak"),
                    l.setAttribute("data-v-app", "")),
                s
            );
        }),
        t
    );
};
function ln(e) {
    if (e instanceof SVGElement) return "svg";
    if (typeof MathMLElement == "function" && e instanceof MathMLElement)
        return "mathml";
}
function on(e) {
    return r0(e) ? document.querySelector(e) : e;
}
const Y5 = "/img/mps-logo-halloween.png";
function cn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002c-.114.06-.227.119-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.173v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z",
                }),
                a("path", {
                    d: "M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.711 47.87 47.87 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.87 47.87 0 0 0-8.104-4.342.75.75 0 0 1-.461-.71c.035-1.442.121-2.87.255-4.286.921.304 1.83.634 2.726.99v1.27a1.5 1.5 0 0 0-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.66a6.727 6.727 0 0 0 .551-1.607 1.5 1.5 0 0 0 .14-2.67v-.645a48.549 48.549 0 0 1 3.44 1.667 2.25 2.25 0 0 0 2.12 0Z",
                }),
                a("path", {
                    d: "M4.462 19.462c.42-.419.753-.89 1-1.395.453.214.902.435 1.347.662a6.742 6.742 0 0 1-1.286 1.794.75.75 0 0 1-1.06-1.06Z",
                }),
            ]
        )
    );
}
function sn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M18.75 12.75h1.5a.75.75 0 0 0 0-1.5h-1.5a.75.75 0 0 0 0 1.5ZM12 6a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5A.75.75 0 0 1 12 6ZM12 18a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5A.75.75 0 0 1 12 18ZM3.75 6.75h1.5a.75.75 0 1 0 0-1.5h-1.5a.75.75 0 0 0 0 1.5ZM5.25 18.75h-1.5a.75.75 0 0 1 0-1.5h1.5a.75.75 0 0 1 0 1.5ZM3 12a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5A.75.75 0 0 1 3 12ZM9 3.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5ZM12.75 12a2.25 2.25 0 1 1 4.5 0 2.25 2.25 0 0 1-4.5 0ZM9 15.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z",
                }),
            ]
        )
    );
}
function dn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M6 12a.75.75 0 0 1-.75-.75v-7.5a.75.75 0 1 1 1.5 0v7.5A.75.75 0 0 1 6 12ZM18 12a.75.75 0 0 1-.75-.75v-7.5a.75.75 0 0 1 1.5 0v7.5A.75.75 0 0 1 18 12ZM6.75 20.25v-1.5a.75.75 0 0 0-1.5 0v1.5a.75.75 0 0 0 1.5 0ZM18.75 18.75v1.5a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 1.5 0ZM12.75 5.25v-1.5a.75.75 0 0 0-1.5 0v1.5a.75.75 0 0 0 1.5 0ZM12 21a.75.75 0 0 1-.75-.75v-7.5a.75.75 0 0 1 1.5 0v7.5A.75.75 0 0 1 12 21ZM3.75 15a2.25 2.25 0 1 0 4.5 0 2.25 2.25 0 0 0-4.5 0ZM12 11.25a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5ZM15.75 15a2.25 2.25 0 1 0 4.5 0 2.25 2.25 0 0 0-4.5 0Z",
                }),
            ]
        )
    );
}
function un(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M3.375 3C2.339 3 1.5 3.84 1.5 4.875v.75c0 1.036.84 1.875 1.875 1.875h17.25c1.035 0 1.875-.84 1.875-1.875v-.75C22.5 3.839 21.66 3 20.625 3H3.375Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "m3.087 9 .54 9.176A3 3 0 0 0 6.62 21h10.757a3 3 0 0 0 2.995-2.824L20.913 9H3.087ZM12 10.5a.75.75 0 0 1 .75.75v4.94l1.72-1.72a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 1 1 1.06-1.06l1.72 1.72v-4.94a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function hn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M3.375 3C2.339 3 1.5 3.84 1.5 4.875v.75c0 1.036.84 1.875 1.875 1.875h17.25c1.035 0 1.875-.84 1.875-1.875v-.75C22.5 3.839 21.66 3 20.625 3H3.375Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "m3.087 9 .54 9.176A3 3 0 0 0 6.62 21h10.757a3 3 0 0 0 2.995-2.824L20.913 9H3.087Zm6.133 2.845a.75.75 0 0 1 1.06 0l1.72 1.72 1.72-1.72a.75.75 0 1 1 1.06 1.06l-1.72 1.72 1.72 1.72a.75.75 0 1 1-1.06 1.06L12 15.685l-1.72 1.72a.75.75 0 1 1-1.06-1.06l1.72-1.72-1.72-1.72a.75.75 0 0 1 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function fn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M3.375 3C2.339 3 1.5 3.84 1.5 4.875v.75c0 1.036.84 1.875 1.875 1.875h17.25c1.035 0 1.875-.84 1.875-1.875v-.75C22.5 3.839 21.66 3 20.625 3H3.375Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "m3.087 9 .54 9.176A3 3 0 0 0 6.62 21h10.757a3 3 0 0 0 2.995-2.824L20.913 9H3.087Zm6.163 3.75A.75.75 0 0 1 10 12h4a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function vn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-.53 14.03a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V8.25a.75.75 0 0 0-1.5 0v5.69l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function pn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M20.03 3.97a.75.75 0 0 1 0 1.06L6.31 18.75h9.44a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75V8.25a.75.75 0 0 1 1.5 0v9.44L18.97 3.97a.75.75 0 0 1 1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function wn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M9.75 6.75h-3a3 3 0 0 0-3 3v7.5a3 3 0 0 0 3 3h7.5a3 3 0 0 0 3-3v-7.5a3 3 0 0 0-3-3h-3V1.5a.75.75 0 0 0-1.5 0v5.25Zm0 0h1.5v5.69l1.72-1.72a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 1 1 1.06-1.06l1.72 1.72V6.75Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M7.151 21.75a2.999 2.999 0 0 0 2.599 1.5h7.5a3 3 0 0 0 3-3v-7.5c0-1.11-.603-2.08-1.5-2.599v7.099a4.5 4.5 0 0 1-4.5 4.5H7.151Z",
                }),
            ]
        )
    );
}
function gn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M12 1.5a.75.75 0 0 1 .75.75V7.5h-1.5V2.25A.75.75 0 0 1 12 1.5ZM11.25 7.5v5.69l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V7.5h3.75a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h3.75Z",
                }),
            ]
        )
    );
}
function mn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.97 3.97a.75.75 0 0 1 1.06 0l13.72 13.72V8.25a.75.75 0 0 1 1.5 0V19.5a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1 0-1.5h9.44L3.97 5.03a.75.75 0 0 1 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function xn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25a.75.75 0 0 1 .75.75v11.69l3.22-3.22a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 1 1 1.06-1.06l3.22 3.22V3a.75.75 0 0 1 .75-.75Zm-9 13.5a.75.75 0 0 1 .75.75v2.25a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5V16.5a.75.75 0 0 1 1.5 0v2.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V16.5a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function _n(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25a.75.75 0 0 1 .75.75v16.19l6.22-6.22a.75.75 0 1 1 1.06 1.06l-7.5 7.5a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 1 1 1.06-1.06l6.22 6.22V3a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Zn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-4.28 9.22a.75.75 0 0 0 0 1.06l3 3a.75.75 0 1 0 1.06-1.06l-1.72-1.72h5.69a.75.75 0 0 0 0-1.5h-5.69l1.72-1.72a.75.75 0 0 0-1.06-1.06l-3 3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Mn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.5 3.75A1.5 1.5 0 0 0 6 5.25v13.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5V15a.75.75 0 0 1 1.5 0v3.75a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V5.25a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3V9A.75.75 0 0 1 15 9V5.25a1.5 1.5 0 0 0-1.5-1.5h-6Zm5.03 4.72a.75.75 0 0 1 0 1.06l-1.72 1.72h10.94a.75.75 0 0 1 0 1.5H10.81l1.72 1.72a.75.75 0 1 1-1.06 1.06l-3-3a.75.75 0 0 1 0-1.06l3-3a.75.75 0 0 1 1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function bn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.5 3.75A1.5 1.5 0 0 0 6 5.25v13.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5V15a.75.75 0 0 1 1.5 0v3.75a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V5.25a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3V9A.75.75 0 0 1 15 9V5.25a1.5 1.5 0 0 0-1.5-1.5h-6Zm5.03 4.72a.75.75 0 0 1 0 1.06l-1.72 1.72h10.94a.75.75 0 0 1 0 1.5H10.81l1.72 1.72a.75.75 0 1 1-1.06 1.06l-3-3a.75.75 0 0 1 0-1.06l3-3a.75.75 0 0 1 1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Cn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M16.5 3.75a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5V15a.75.75 0 0 0-1.5 0v3.75a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V5.25a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3V9A.75.75 0 1 0 9 9V5.25a1.5 1.5 0 0 1 1.5-1.5h6ZM5.78 8.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 0 0 0 1.06l3 3a.75.75 0 0 0 1.06-1.06l-1.72-1.72H15a.75.75 0 0 0 0-1.5H4.06l1.72-1.72a.75.75 0 0 0 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function An(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.03 3.97a.75.75 0 0 1 0 1.06l-6.22 6.22H21a.75.75 0 0 1 0 1.5H4.81l6.22 6.22a.75.75 0 1 1-1.06 1.06l-7.5-7.5a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 0 1 1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function yn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25a.75.75 0 0 1 .75.75v16.19l2.47-2.47a.75.75 0 1 1 1.06 1.06l-3.75 3.75a.75.75 0 0 1-1.06 0l-3.75-3.75a.75.75 0 1 1 1.06-1.06l2.47 2.47V3a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Hn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.28 7.72a.75.75 0 0 1 0 1.06l-2.47 2.47H21a.75.75 0 0 1 0 1.5H4.81l2.47 2.47a.75.75 0 1 1-1.06 1.06l-3.75-3.75a.75.75 0 0 1 0-1.06l3.75-3.75a.75.75 0 0 1 1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function $n(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M16.72 7.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H3a.75.75 0 0 1 0-1.5h16.19l-2.47-2.47a.75.75 0 0 1 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function In(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.47 2.47a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1-1.06 1.06l-2.47-2.47V21a.75.75 0 0 1-1.5 0V4.81L8.78 7.28a.75.75 0 0 1-1.06-1.06l3.75-3.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Vn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 5.25c1.213 0 2.415.046 3.605.135a3.256 3.256 0 0 1 3.01 3.01c.044.583.077 1.17.1 1.759L17.03 8.47a.75.75 0 1 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 0 0-1.06-1.06l-1.752 1.751c-.023-.65-.06-1.296-.108-1.939a4.756 4.756 0 0 0-4.392-4.392 49.422 49.422 0 0 0-7.436 0A4.756 4.756 0 0 0 3.89 8.282c-.017.224-.033.447-.046.672a.75.75 0 1 0 1.497.092c.013-.217.028-.434.044-.651a3.256 3.256 0 0 1 3.01-3.01c1.19-.09 2.392-.135 3.605-.135Zm-6.97 6.22a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 1 0 1.06 1.06l1.752-1.751c.023.65.06 1.296.108 1.939a4.756 4.756 0 0 0 4.392 4.392 49.413 49.413 0 0 0 7.436 0 4.756 4.756 0 0 0 4.392-4.392c.017-.223.032-.447.046-.672a.75.75 0 0 0-1.497-.092c-.013.217-.028.434-.044.651a3.256 3.256 0 0 1-3.01 3.01 47.953 47.953 0 0 1-7.21 0 3.256 3.256 0 0 1-3.01-3.01 47.759 47.759 0 0 1-.1-1.759L6.97 15.53a.75.75 0 0 0 1.06-1.06l-3-3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Bn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.755 10.059a7.5 7.5 0 0 1 12.548-3.364l1.903 1.903h-3.183a.75.75 0 1 0 0 1.5h4.992a.75.75 0 0 0 .75-.75V4.356a.75.75 0 0 0-1.5 0v3.18l-1.9-1.9A9 9 0 0 0 3.306 9.67a.75.75 0 1 0 1.45.388Zm15.408 3.352a.75.75 0 0 0-.919.53 7.5 7.5 0 0 1-12.548 3.364l-1.902-1.903h3.183a.75.75 0 0 0 0-1.5H2.984a.75.75 0 0 0-.75.75v4.992a.75.75 0 0 0 1.5 0v-3.18l1.9 1.9a9 9 0 0 0 15.059-4.035.75.75 0 0 0-.53-.918Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Sn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm4.28 10.28a.75.75 0 0 0 0-1.06l-3-3a.75.75 0 1 0-1.06 1.06l1.72 1.72H8.25a.75.75 0 0 0 0 1.5h5.69l-1.72 1.72a.75.75 0 1 0 1.06 1.06l3-3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ln(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M16.5 3.75a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5V15a.75.75 0 0 0-1.5 0v3.75a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V5.25a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3V9A.75.75 0 1 0 9 9V5.25a1.5 1.5 0 0 1 1.5-1.5h6Zm-5.03 4.72a.75.75 0 0 0 0 1.06l1.72 1.72H2.25a.75.75 0 0 0 0 1.5h10.94l-1.72 1.72a.75.75 0 1 0 1.06 1.06l3-3a.75.75 0 0 0 0-1.06l-3-3a.75.75 0 0 0-1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Tn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.5 3.75A1.5 1.5 0 0 0 6 5.25v13.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5V15a.75.75 0 0 1 1.5 0v3.75a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V5.25a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3V9A.75.75 0 0 1 15 9V5.25a1.5 1.5 0 0 0-1.5-1.5h-6Zm10.72 4.72a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1 0 1.06l-3 3a.75.75 0 1 1-1.06-1.06l1.72-1.72H9a.75.75 0 0 1 0-1.5h10.94l-1.72-1.72a.75.75 0 0 1 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Pn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.5 3.75A1.5 1.5 0 0 0 6 5.25v13.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5V15a.75.75 0 0 1 1.5 0v3.75a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V5.25a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3V9A.75.75 0 0 1 15 9V5.25a1.5 1.5 0 0 0-1.5-1.5h-6Zm10.72 4.72a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1 0 1.06l-3 3a.75.75 0 1 1-1.06-1.06l1.72-1.72H9a.75.75 0 0 1 0-1.5h10.94l-1.72-1.72a.75.75 0 0 1 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function En(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12.97 3.97a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 1 1-1.06-1.06l6.22-6.22H3a.75.75 0 0 1 0-1.5h16.19l-6.22-6.22a.75.75 0 0 1 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function kn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 3.75a.75.75 0 0 1 .75.75v13.19l5.47-5.47a.75.75 0 1 1 1.06 1.06l-6.75 6.75a.75.75 0 0 1-1.06 0l-6.75-6.75a.75.75 0 1 1 1.06-1.06l5.47 5.47V4.5a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Dn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M20.25 12a.75.75 0 0 1-.75.75H6.31l5.47 5.47a.75.75 0 1 1-1.06 1.06l-6.75-6.75a.75.75 0 0 1 0-1.06l6.75-6.75a.75.75 0 1 1 1.06 1.06l-5.47 5.47H19.5a.75.75 0 0 1 .75.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function On(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.75 12a.75.75 0 0 1 .75-.75h13.19l-5.47-5.47a.75.75 0 0 1 1.06-1.06l6.75 6.75a.75.75 0 0 1 0 1.06l-6.75 6.75a.75.75 0 1 1-1.06-1.06l5.47-5.47H4.5a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Rn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 20.25a.75.75 0 0 1-.75-.75V6.31l-5.47 5.47a.75.75 0 0 1-1.06-1.06l6.75-6.75a.75.75 0 0 1 1.06 0l6.75 6.75a.75.75 0 1 1-1.06 1.06l-5.47-5.47V19.5a.75.75 0 0 1-.75.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Fn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M15.75 2.25H21a.75.75 0 0 1 .75.75v5.25a.75.75 0 0 1-1.5 0V4.81L8.03 17.03a.75.75 0 0 1-1.06-1.06L19.19 3.75h-3.44a.75.75 0 0 1 0-1.5Zm-10.5 4.5a1.5 1.5 0 0 0-1.5 1.5v10.5a1.5 1.5 0 0 0 1.5 1.5h10.5a1.5 1.5 0 0 0 1.5-1.5V10.5a.75.75 0 0 1 1.5 0v8.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V8.25a3 3 0 0 1 3-3h8.25a.75.75 0 0 1 0 1.5H5.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function jn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.72 5.47a.75.75 0 0 1 1.06 0L9 11.69l3.756-3.756a.75.75 0 0 1 .985-.066 12.698 12.698 0 0 1 4.575 6.832l.308 1.149 2.277-3.943a.75.75 0 1 1 1.299.75l-3.182 5.51a.75.75 0 0 1-1.025.275l-5.511-3.181a.75.75 0 0 1 .75-1.3l3.943 2.277-.308-1.149a11.194 11.194 0 0 0-3.528-5.617l-3.809 3.81a.75.75 0 0 1-1.06 0L1.72 6.53a.75.75 0 0 1 0-1.061Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Nn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M15.22 6.268a.75.75 0 0 1 .968-.431l5.942 2.28a.75.75 0 0 1 .431.97l-2.28 5.94a.75.75 0 1 1-1.4-.537l1.63-4.251-1.086.484a11.2 11.2 0 0 0-5.45 5.173.75.75 0 0 1-1.199.19L9 12.312l-6.22 6.22a.75.75 0 0 1-1.06-1.061l6.75-6.75a.75.75 0 0 1 1.06 0l3.606 3.606a12.695 12.695 0 0 1 5.68-4.974l1.086-.483-4.251-1.632a.75.75 0 0 1-.432-.97Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Un(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M20.239 3.749a.75.75 0 0 0-.75.75V15H5.549l2.47-2.47a.75.75 0 0 0-1.06-1.06l-3.75 3.75a.75.75 0 0 0 0 1.06l3.75 3.75a.75.75 0 1 0 1.06-1.06L5.55 16.5h14.69a.75.75 0 0 0 .75-.75V4.5a.75.75 0 0 0-.75-.751Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function zn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.74 3.749a.75.75 0 0 1 .75.75V15h13.938l-2.47-2.47a.75.75 0 0 1 1.061-1.06l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 0 1-1.06-1.06l2.47-2.47H3.738a.75.75 0 0 1-.75-.75V4.5a.75.75 0 0 1 .75-.751Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Wn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M20.24 3.75a.75.75 0 0 1-.75.75H8.989v13.939l2.47-2.47a.75.75 0 1 1 1.06 1.061l-3.75 3.75a.75.75 0 0 1-1.06 0l-3.751-3.75a.75.75 0 1 1 1.06-1.06l2.47 2.469V3.75a.75.75 0 0 1 .75-.75H19.49a.75.75 0 0 1 .75.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Kn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M20.24 20.249a.75.75 0 0 0-.75-.75H8.989V5.56l2.47 2.47a.75.75 0 0 0 1.06-1.061l-3.75-3.75a.75.75 0 0 0-1.06 0l-3.75 3.75a.75.75 0 1 0 1.06 1.06l2.47-2.469V20.25c0 .414.335.75.75.75h11.25a.75.75 0 0 0 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function qn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.738 3.75c0 .414.336.75.75.75H14.99v13.939l-2.47-2.47a.75.75 0 0 0-1.06 1.061l3.75 3.75a.75.75 0 0 0 1.06 0l3.751-3.75a.75.75 0 0 0-1.06-1.06l-2.47 2.469V3.75a.75.75 0 0 0-.75-.75H4.487a.75.75 0 0 0-.75.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Gn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.738 20.249a.75.75 0 0 1 .75-.75H14.99V5.56l-2.47 2.47a.75.75 0 0 1-1.06-1.061l3.75-3.75a.75.75 0 0 1 1.06 0l3.751 3.75a.75.75 0 0 1-1.06 1.06L16.49 5.56V20.25a.75.75 0 0 1-.75.75H4.487a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Jn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M20.239 20.25a.75.75 0 0 1-.75-.75V8.999H5.549l2.47 2.47a.75.75 0 0 1-1.06 1.06l-3.75-3.75a.75.75 0 0 1 0-1.06l3.75-3.75a.75.75 0 1 1 1.06 1.06l-2.47 2.47h14.69a.75.75 0 0 1 .75.75V19.5a.75.75 0 0 1-.75.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Yn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.74 20.25a.75.75 0 0 0 .75-.75V8.999h13.938l-2.47 2.47a.75.75 0 0 0 1.061 1.06l3.75-3.75a.75.75 0 0 0 0-1.06l-3.75-3.75a.75.75 0 0 0-1.06 1.06l2.47 2.47H3.738a.75.75 0 0 0-.75.75V19.5c0 .414.336.75.75.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Xn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm.53 5.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 1 0 1.06 1.06l1.72-1.72v5.69a.75.75 0 0 0 1.5 0v-5.69l1.72 1.72a.75.75 0 1 0 1.06-1.06l-3-3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Qn(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.25 6.31v9.44a.75.75 0 0 1-1.5 0V4.5a.75.75 0 0 1 .75-.75h11.25a.75.75 0 0 1 0 1.5H6.31l13.72 13.72a.75.75 0 1 1-1.06 1.06L5.25 6.31Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ea(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M9.97.97a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1-1.06 1.06l-1.72-1.72v3.44h-1.5V3.31L8.03 5.03a.75.75 0 0 1-1.06-1.06l3-3ZM9.75 6.75v6a.75.75 0 0 0 1.5 0v-6h3a3 3 0 0 1 3 3v7.5a3 3 0 0 1-3 3h-7.5a3 3 0 0 1-3-3v-7.5a3 3 0 0 1 3-3h3Z",
                }),
                a("path", {
                    d: "M7.151 21.75a2.999 2.999 0 0 0 2.599 1.5h7.5a3 3 0 0 0 3-3v-7.5c0-1.11-.603-2.08-1.5-2.599v7.099a4.5 4.5 0 0 1-4.5 4.5H7.151Z",
                }),
            ]
        )
    );
}
function ta(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M11.47 1.72a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1-1.06 1.06l-1.72-1.72V7.5h-1.5V4.06L9.53 5.78a.75.75 0 0 1-1.06-1.06l3-3ZM11.25 7.5V15a.75.75 0 0 0 1.5 0V7.5h3.75a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h3.75Z",
                }),
            ]
        )
    );
}
function ra(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M8.25 3.75H19.5a.75.75 0 0 1 .75.75v11.25a.75.75 0 0 1-1.5 0V6.31L5.03 20.03a.75.75 0 0 1-1.06-1.06L17.69 5.25H8.25a.75.75 0 0 1 0-1.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function na(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.47 2.47a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1-1.06 1.06l-3.22-3.22V16.5a.75.75 0 0 1-1.5 0V4.81L8.03 8.03a.75.75 0 0 1-1.06-1.06l4.5-4.5ZM3 15.75a.75.75 0 0 1 .75.75v2.25a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5V16.5a.75.75 0 0 1 1.5 0v2.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V16.5a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function aa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.47 2.47a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06l-6.22-6.22V21a.75.75 0 0 1-1.5 0V4.81l-6.22 6.22a.75.75 0 1 1-1.06-1.06l7.5-7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function la(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M15 3.75A5.25 5.25 0 0 0 9.75 9v10.19l4.72-4.72a.75.75 0 1 1 1.06 1.06l-6 6a.75.75 0 0 1-1.06 0l-6-6a.75.75 0 1 1 1.06-1.06l4.72 4.72V9a6.75 6.75 0 0 1 13.5 0v3a.75.75 0 0 1-1.5 0V9c0-2.9-2.35-5.25-5.25-5.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function oa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M9.53 2.47a.75.75 0 0 1 0 1.06L4.81 8.25H15a6.75 6.75 0 0 1 0 13.5h-3a.75.75 0 0 1 0-1.5h3a5.25 5.25 0 1 0 0-10.5H4.81l4.72 4.72a.75.75 0 1 1-1.06 1.06l-6-6a.75.75 0 0 1 0-1.06l6-6a.75.75 0 0 1 1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ia(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M14.47 2.47a.75.75 0 0 1 1.06 0l6 6a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 1 1-1.06-1.06l4.72-4.72H9a5.25 5.25 0 1 0 0 10.5h3a.75.75 0 0 1 0 1.5H9a6.75 6.75 0 0 1 0-13.5h10.19l-4.72-4.72a.75.75 0 0 1 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ca(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M21.53 9.53a.75.75 0 0 1-1.06 0l-4.72-4.72V15a6.75 6.75 0 0 1-13.5 0v-3a.75.75 0 0 1 1.5 0v3a5.25 5.25 0 1 0 10.5 0V4.81L9.53 9.53a.75.75 0 0 1-1.06-1.06l6-6a.75.75 0 0 1 1.06 0l6 6a.75.75 0 0 1 0 1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function sa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.22 3.22a.75.75 0 0 1 1.06 0l3.97 3.97V4.5a.75.75 0 0 1 1.5 0V9a.75.75 0 0 1-.75.75H4.5a.75.75 0 0 1 0-1.5h2.69L3.22 4.28a.75.75 0 0 1 0-1.06Zm17.56 0a.75.75 0 0 1 0 1.06l-3.97 3.97h2.69a.75.75 0 0 1 0 1.5H15a.75.75 0 0 1-.75-.75V4.5a.75.75 0 0 1 1.5 0v2.69l3.97-3.97a.75.75 0 0 1 1.06 0ZM3.75 15a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-2.69l-3.97 3.97a.75.75 0 0 1-1.06-1.06l3.97-3.97H4.5a.75.75 0 0 1-.75-.75Zm10.5 0a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-2.69l3.97 3.97a.75.75 0 1 1-1.06 1.06l-3.97-3.97v2.69a.75.75 0 0 1-1.5 0V15Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function da(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M15 3.75a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0V5.56l-3.97 3.97a.75.75 0 1 1-1.06-1.06l3.97-3.97h-2.69a.75.75 0 0 1-.75-.75Zm-12 0A.75.75 0 0 1 3.75 3h4.5a.75.75 0 0 1 0 1.5H5.56l3.97 3.97a.75.75 0 0 1-1.06 1.06L4.5 5.56v2.69a.75.75 0 0 1-1.5 0v-4.5Zm11.47 11.78a.75.75 0 1 1 1.06-1.06l3.97 3.97v-2.69a.75.75 0 0 1 1.5 0v4.5a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1 0-1.5h2.69l-3.97-3.97Zm-4.94-1.06a.75.75 0 0 1 0 1.06L5.56 19.5h2.69a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 1.5 0v2.69l3.97-3.97a.75.75 0 0 1 1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ua(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M15.97 2.47a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 1 1-1.06-1.06l3.22-3.22H7.5a.75.75 0 0 1 0-1.5h11.69l-3.22-3.22a.75.75 0 0 1 0-1.06Zm-7.94 9a.75.75 0 0 1 0 1.06l-3.22 3.22H16.5a.75.75 0 0 1 0 1.5H4.81l3.22 3.22a.75.75 0 1 1-1.06 1.06l-4.5-4.5a.75.75 0 0 1 0-1.06l4.5-4.5a.75.75 0 0 1 1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ha(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M6.97 2.47a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1-1.06 1.06L8.25 4.81V16.5a.75.75 0 0 1-1.5 0V4.81L3.53 8.03a.75.75 0 0 1-1.06-1.06l4.5-4.5Zm9.53 4.28a.75.75 0 0 1 .75.75v11.69l3.22-3.22a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 1 1 1.06-1.06l3.22 3.22V7.5a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function fa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M17.834 6.166a8.25 8.25 0 1 0 0 11.668.75.75 0 0 1 1.06 1.06c-3.807 3.808-9.98 3.808-13.788 0-3.808-3.807-3.808-9.98 0-13.788 3.807-3.808 9.98-3.808 13.788 0A9.722 9.722 0 0 1 21.75 12c0 .975-.296 1.887-.809 2.571-.514.685-1.28 1.179-2.191 1.179-.904 0-1.666-.487-2.18-1.164a5.25 5.25 0 1 1-.82-6.26V8.25a.75.75 0 0 1 1.5 0V12c0 .682.208 1.27.509 1.671.3.401.659.579.991.579.332 0 .69-.178.991-.579.3-.4.509-.99.509-1.671a8.222 8.222 0 0 0-2.416-5.834ZM15.75 12a3.75 3.75 0 1 0-7.5 0 3.75 3.75 0 0 0 7.5 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function va(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.515 10.674a1.875 1.875 0 0 0 0 2.652L8.89 19.7c.352.351.829.549 1.326.549H19.5a3 3 0 0 0 3-3V6.75a3 3 0 0 0-3-3h-9.284c-.497 0-.974.198-1.326.55l-6.375 6.374ZM12.53 9.22a.75.75 0 1 0-1.06 1.06L13.19 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06l1.72-1.72 1.72 1.72a.75.75 0 1 0 1.06-1.06L15.31 12l1.72-1.72a.75.75 0 1 0-1.06-1.06l-1.72 1.72-1.72-1.72Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function pa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M9.195 18.44c1.25.714 2.805-.189 2.805-1.629v-2.34l6.945 3.968c1.25.715 2.805-.188 2.805-1.628V8.69c0-1.44-1.555-2.343-2.805-1.628L12 11.029v-2.34c0-1.44-1.555-2.343-2.805-1.628l-7.108 4.061c-1.26.72-1.26 2.536 0 3.256l7.108 4.061Z",
                }),
            ]
        )
    );
}
function wa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M12 7.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.5 4.875C1.5 3.839 2.34 3 3.375 3h17.25c1.035 0 1.875.84 1.875 1.875v9.75c0 1.036-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 0 1 1.5 14.625v-9.75ZM8.25 9.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM18.75 9a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V9.75a.75.75 0 0 0-.75-.75h-.008ZM4.5 9.75A.75.75 0 0 1 5.25 9h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H5.25a.75.75 0 0 1-.75-.75V9.75Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M2.25 18a.75.75 0 0 0 0 1.5c5.4 0 10.63.722 15.6 2.075 1.19.324 2.4-.558 2.4-1.82V18.75a.75.75 0 0 0-.75-.75H2.25Z",
                }),
            ]
        )
    );
}
function ga(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 9a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 9Zm0 6.75a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ma(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75H12a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function xa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm8.25 5.25a.75.75 0 0 1 .75-.75h8.25a.75.75 0 0 1 0 1.5H12a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function _a(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75H12a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Mt(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Za(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 5.25Zm0 4.5A.75.75 0 0 1 3.75 9h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 9.75Zm0 4.5a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Zm0 4.5a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ma(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 4.5A.75.75 0 0 1 3 3.75h14.25a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1-.75-.75Zm0 4.5A.75.75 0 0 1 3 8.25h9.75a.75.75 0 0 1 0 1.5H3A.75.75 0 0 1 2.25 9Zm15-.75A.75.75 0 0 1 18 9v10.19l2.47-2.47a.75.75 0 1 1 1.06 1.06l-3.75 3.75a.75.75 0 0 1-1.06 0l-3.75-3.75a.75.75 0 1 1 1.06-1.06l2.47 2.47V9a.75.75 0 0 1 .75-.75Zm-15 5.25a.75.75 0 0 1 .75-.75h9.75a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ba(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 4.5A.75.75 0 0 1 3 3.75h14.25a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1-.75-.75Zm14.47 3.97a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 1 1-1.06 1.06L18 10.81V21a.75.75 0 0 1-1.5 0V10.81l-2.47 2.47a.75.75 0 1 1-1.06-1.06l3.75-3.75ZM2.25 9A.75.75 0 0 1 3 8.25h9.75a.75.75 0 0 1 0 1.5H3A.75.75 0 0 1 2.25 9Zm0 4.5a.75.75 0 0 1 .75-.75h5.25a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ca(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M.75 9.75a3 3 0 0 1 3-3h15a3 3 0 0 1 3 3v.038c.856.173 1.5.93 1.5 1.837v2.25c0 .907-.644 1.664-1.5 1.838v.037a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3v-6Zm19.5 0a1.5 1.5 0 0 0-1.5-1.5h-15a1.5 1.5 0 0 0-1.5 1.5v6a1.5 1.5 0 0 0 1.5 1.5h15a1.5 1.5 0 0 0 1.5-1.5v-6Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Aa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.75 6.75a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-.037c.856-.174 1.5-.93 1.5-1.838v-2.25c0-.907-.644-1.664-1.5-1.837V9.75a3 3 0 0 0-3-3h-15Zm15 1.5a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5h-15a1.5 1.5 0 0 1-1.5-1.5v-6a1.5 1.5 0 0 1 1.5-1.5h15ZM4.5 9.75a.75.75 0 0 0-.75.75V15c0 .414.336.75.75.75H18a.75.75 0 0 0 .75-.75v-4.5a.75.75 0 0 0-.75-.75H4.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ya(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M4.5 9.75a.75.75 0 0 0-.75.75V15c0 .414.336.75.75.75h6.75A.75.75 0 0 0 12 15v-4.5a.75.75 0 0 0-.75-.75H4.5Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.75 6.75a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-.037c.856-.174 1.5-.93 1.5-1.838v-2.25c0-.907-.644-1.664-1.5-1.837V9.75a3 3 0 0 0-3-3h-15Zm15 1.5a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5h-15a1.5 1.5 0 0 1-1.5-1.5v-6a1.5 1.5 0 0 1 1.5-1.5h15Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ha(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.5 3.798v5.02a3 3 0 0 1-.879 2.121l-2.377 2.377a9.845 9.845 0 0 1 5.091 1.013 8.315 8.315 0 0 0 5.713.636l.285-.071-3.954-3.955a3 3 0 0 1-.879-2.121v-5.02a23.614 23.614 0 0 0-3 0Zm4.5.138a.75.75 0 0 0 .093-1.495A24.837 24.837 0 0 0 12 2.25a25.048 25.048 0 0 0-3.093.191A.75.75 0 0 0 9 3.936v4.882a1.5 1.5 0 0 1-.44 1.06l-6.293 6.294c-1.62 1.621-.903 4.475 1.471 4.88 2.686.46 5.447.698 8.262.698 2.816 0 5.576-.239 8.262-.697 2.373-.406 3.092-3.26 1.47-4.881L15.44 9.879A1.5 1.5 0 0 1 15 8.818V3.936Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function $a(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M5.85 3.5a.75.75 0 0 0-1.117-1 9.719 9.719 0 0 0-2.348 4.876.75.75 0 0 0 1.479.248A8.219 8.219 0 0 1 5.85 3.5ZM19.267 2.5a.75.75 0 1 0-1.118 1 8.22 8.22 0 0 1 1.987 4.124.75.75 0 0 0 1.48-.248A9.72 9.72 0 0 0 19.266 2.5Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25A6.75 6.75 0 0 0 5.25 9v.75a8.217 8.217 0 0 1-2.119 5.52.75.75 0 0 0 .298 1.206c1.544.57 3.16.99 4.831 1.243a3.75 3.75 0 1 0 7.48 0 24.583 24.583 0 0 0 4.83-1.244.75.75 0 0 0 .298-1.205 8.217 8.217 0 0 1-2.118-5.52V9A6.75 6.75 0 0 0 12 2.25ZM9.75 18c0-.034 0-.067.002-.1a25.05 25.05 0 0 0 4.496 0l.002.1a2.25 2.25 0 1 1-4.5 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ia(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M3.53 2.47a.75.75 0 0 0-1.06 1.06l18 18a.75.75 0 1 0 1.06-1.06l-18-18ZM20.57 16.476c-.223.082-.448.161-.674.238L7.319 4.137A6.75 6.75 0 0 1 18.75 9v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.25 9c0-.184.007-.366.022-.546l10.384 10.384a3.751 3.751 0 0 1-7.396-1.119 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Va(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25A6.75 6.75 0 0 0 5.25 9v.75a8.217 8.217 0 0 1-2.119 5.52.75.75 0 0 0 .298 1.206c1.544.57 3.16.99 4.831 1.243a3.75 3.75 0 1 0 7.48 0 24.583 24.583 0 0 0 4.83-1.244.75.75 0 0 0 .298-1.205 8.217 8.217 0 0 1-2.118-5.52V9A6.75 6.75 0 0 0 12 2.25ZM9.75 18c0-.034 0-.067.002-.1a25.05 25.05 0 0 0 4.496 0l.002.1a2.25 2.25 0 1 1-4.5 0Zm.75-10.5a.75.75 0 0 0 0 1.5h1.599l-2.223 3.334A.75.75 0 0 0 10.5 13.5h3a.75.75 0 0 0 0-1.5h-1.599l2.223-3.334A.75.75 0 0 0 13.5 7.5h-3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ba(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.25 9a6.75 6.75 0 0 1 13.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 1 1-7.48 0 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Sa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.246 3.744a.75.75 0 0 1 .75-.75h7.125a4.875 4.875 0 0 1 3.346 8.422 5.25 5.25 0 0 1-2.97 9.58h-7.5a.75.75 0 0 1-.75-.75V3.744Zm7.125 6.75a2.625 2.625 0 0 0 0-5.25H8.246v5.25h4.125Zm-4.125 2.251v6h4.5a3 3 0 0 0 0-6h-4.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function La(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "m20.798 11.012-3.188 3.416L9.462 6.28l4.24-4.542a.75.75 0 0 1 1.272.71L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262ZM3.202 12.988 6.39 9.572l8.148 8.148-4.24 4.542a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262ZM3.53 2.47a.75.75 0 0 0-1.06 1.06l18 18a.75.75 0 1 0 1.06-1.06l-18-18Z",
                }),
            ]
        )
    );
}
function Ta(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Pa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M11.25 4.533A9.707 9.707 0 0 0 6 3a9.735 9.735 0 0 0-3.25.555.75.75 0 0 0-.5.707v14.25a.75.75 0 0 0 1 .707A8.237 8.237 0 0 1 6 18.75c1.995 0 3.823.707 5.25 1.886V4.533ZM12.75 20.636A8.214 8.214 0 0 1 18 18.75c.966 0 1.89.166 2.75.47a.75.75 0 0 0 1-.708V4.262a.75.75 0 0 0-.5-.707A9.735 9.735 0 0 0 18 3a9.707 9.707 0 0 0-5.25 1.533v16.103Z",
                }),
            ]
        )
    );
}
function Ea(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M3.53 2.47a.75.75 0 0 0-1.06 1.06l18 18a.75.75 0 1 0 1.06-1.06l-18-18ZM20.25 5.507v11.561L5.853 2.671c.15-.043.306-.075.467-.094a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93ZM3.75 21V6.932l14.063 14.063L12 18.088l-7.165 3.583A.75.75 0 0 1 3.75 21Z",
                }),
            ]
        )
    );
}
function ka(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M6 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H6Zm1.5 1.5a.75.75 0 0 0-.75.75V16.5a.75.75 0 0 0 1.085.67L12 15.089l4.165 2.083a.75.75 0 0 0 1.085-.671V5.25a.75.75 0 0 0-.75-.75h-9Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Da(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Oa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.5 5.25a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v.205c.933.085 1.857.197 2.774.334 1.454.218 2.476 1.483 2.476 2.917v3.033c0 1.211-.734 2.352-1.936 2.752A24.726 24.726 0 0 1 12 15.75c-2.73 0-5.357-.442-7.814-1.259-1.202-.4-1.936-1.541-1.936-2.752V8.706c0-1.434 1.022-2.7 2.476-2.917A48.814 48.814 0 0 1 7.5 5.455V5.25Zm7.5 0v.09a49.488 49.488 0 0 0-6 0v-.09a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5Zm-3 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M3 18.4v-2.796a4.3 4.3 0 0 0 .713.31A26.226 26.226 0 0 0 12 17.25c2.892 0 5.68-.468 8.287-1.335.252-.084.49-.189.713-.311V18.4c0 1.452-1.047 2.728-2.523 2.923-2.12.282-4.282.427-6.477.427a49.19 49.19 0 0 1-6.477-.427C4.047 21.128 3 19.852 3 18.4Z",
                }),
            ]
        )
    );
}
function Ra(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M8.478 1.6a.75.75 0 0 1 .273 1.026 3.72 3.72 0 0 0-.425 1.121c.058.058.118.114.18.168A4.491 4.491 0 0 1 12 2.25c1.413 0 2.673.651 3.497 1.668.06-.054.12-.11.178-.167a3.717 3.717 0 0 0-.426-1.125.75.75 0 1 1 1.298-.752 5.22 5.22 0 0 1 .671 2.046.75.75 0 0 1-.187.582c-.241.27-.505.52-.787.749a4.494 4.494 0 0 1 .216 2.1c-.106.792-.753 1.295-1.417 1.403-.182.03-.364.057-.547.081.152.227.273.476.359.742a23.122 23.122 0 0 0 3.832-.803 23.241 23.241 0 0 0-.345-2.634.75.75 0 0 1 1.474-.28c.21 1.115.348 2.256.404 3.418a.75.75 0 0 1-.516.75c-1.527.499-3.119.854-4.76 1.049-.074.38-.22.735-.423 1.05 2.066.209 4.058.672 5.943 1.358a.75.75 0 0 1 .492.75 24.665 24.665 0 0 1-1.189 6.25.75.75 0 0 1-1.425-.47 23.14 23.14 0 0 0 1.077-5.306c-.5-.169-1.009-.32-1.524-.455.068.234.104.484.104.746 0 3.956-2.521 7.5-6 7.5-3.478 0-6-3.544-6-7.5 0-.262.037-.511.104-.746-.514.135-1.022.286-1.522.455.154 1.838.52 3.616 1.077 5.307a.75.75 0 1 1-1.425.468 24.662 24.662 0 0 1-1.19-6.25.75.75 0 0 1 .493-.749 24.586 24.586 0 0 1 4.964-1.24h.01c.321-.046.644-.085.969-.118a2.983 2.983 0 0 1-.424-1.05 24.614 24.614 0 0 1-4.76-1.05.75.75 0 0 1-.516-.75c.057-1.16.194-2.302.405-3.417a.75.75 0 0 1 1.474.28c-.164.862-.28 1.74-.345 2.634 1.237.371 2.517.642 3.832.803.085-.266.207-.515.359-.742a18.698 18.698 0 0 1-.547-.08c-.664-.11-1.311-.612-1.417-1.404a4.535 4.535 0 0 1 .217-2.103 6.788 6.788 0 0 1-.788-.751.75.75 0 0 1-.187-.583 5.22 5.22 0 0 1 .67-2.04.75.75 0 0 1 1.026-.273Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Fa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M11.584 2.376a.75.75 0 0 1 .832 0l9 6a.75.75 0 1 1-.832 1.248L12 3.901 3.416 9.624a.75.75 0 0 1-.832-1.248l9-6Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M20.25 10.332v9.918H21a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5h.75v-9.918a.75.75 0 0 1 .634-.74A49.109 49.109 0 0 1 12 9c2.59 0 5.134.202 7.616.592a.75.75 0 0 1 .634.74Zm-7.5 2.418a.75.75 0 0 0-1.5 0v6.75a.75.75 0 0 0 1.5 0v-6.75Zm3-.75a.75.75 0 0 1 .75.75v6.75a.75.75 0 0 1-1.5 0v-6.75a.75.75 0 0 1 .75-.75ZM9 12.75a.75.75 0 0 0-1.5 0v6.75a.75.75 0 0 0 1.5 0v-6.75Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M12 7.875a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Z",
                }),
            ]
        )
    );
}
function ja(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 2.25a.75.75 0 0 0 0 1.5v16.5h-.75a.75.75 0 0 0 0 1.5H15v-18a.75.75 0 0 0 0-1.5H3ZM6.75 19.5v-2.25a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-.75.75h-3a.75.75 0 0 1-.75-.75ZM6 6.75A.75.75 0 0 1 6.75 6h.75a.75.75 0 0 1 0 1.5h-.75A.75.75 0 0 1 6 6.75ZM6.75 9a.75.75 0 0 0 0 1.5h.75a.75.75 0 0 0 0-1.5h-.75ZM6 12.75a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 0 1.5h-.75a.75.75 0 0 1-.75-.75ZM10.5 6a.75.75 0 0 0 0 1.5h.75a.75.75 0 0 0 0-1.5h-.75Zm-.75 3.75A.75.75 0 0 1 10.5 9h.75a.75.75 0 0 1 0 1.5h-.75a.75.75 0 0 1-.75-.75ZM10.5 12a.75.75 0 0 0 0 1.5h.75a.75.75 0 0 0 0-1.5h-.75ZM16.5 6.75v15h5.25a.75.75 0 0 0 0-1.5H21v-12a.75.75 0 0 0 0-1.5h-4.5Zm1.5 4.5a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Zm.75 2.25a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75v-.008a.75.75 0 0 0-.75-.75h-.008ZM18 17.25a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Na(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.5 2.25a.75.75 0 0 0 0 1.5v16.5h-.75a.75.75 0 0 0 0 1.5h16.5a.75.75 0 0 0 0-1.5h-.75V3.75a.75.75 0 0 0 0-1.5h-15ZM9 6a.75.75 0 0 0 0 1.5h1.5a.75.75 0 0 0 0-1.5H9Zm-.75 3.75A.75.75 0 0 1 9 9h1.5a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75ZM9 12a.75.75 0 0 0 0 1.5h1.5a.75.75 0 0 0 0-1.5H9Zm3.75-5.25A.75.75 0 0 1 13.5 6H15a.75.75 0 0 1 0 1.5h-1.5a.75.75 0 0 1-.75-.75ZM13.5 9a.75.75 0 0 0 0 1.5H15A.75.75 0 0 0 15 9h-1.5Zm-.75 3.75a.75.75 0 0 1 .75-.75H15a.75.75 0 0 1 0 1.5h-1.5a.75.75 0 0 1-.75-.75ZM9 19.5v-2.25a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-.75.75h-4.5A.75.75 0 0 1 9 19.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ua(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M5.223 2.25c-.497 0-.974.198-1.325.55l-1.3 1.298A3.75 3.75 0 0 0 7.5 9.75c.627.47 1.406.75 2.25.75.844 0 1.624-.28 2.25-.75.626.47 1.406.75 2.25.75.844 0 1.623-.28 2.25-.75a3.75 3.75 0 0 0 4.902-5.652l-1.3-1.299a1.875 1.875 0 0 0-1.325-.549H5.223Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 20.25v-8.755c1.42.674 3.08.673 4.5 0A5.234 5.234 0 0 0 9.75 12c.804 0 1.568-.182 2.25-.506a5.234 5.234 0 0 0 2.25.506c.804 0 1.567-.182 2.25-.506 1.42.674 3.08.675 4.5.001v8.755h.75a.75.75 0 0 1 0 1.5H2.25a.75.75 0 0 1 0-1.5H3Zm3-6a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75h-3a.75.75 0 0 1-.75-.75v-3Zm8.25-.75a.75.75 0 0 0-.75.75v5.25c0 .414.336.75.75.75h3a.75.75 0 0 0 .75-.75v-5.25a.75.75 0 0 0-.75-.75h-3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function za(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "m15 1.784-.796.795a1.125 1.125 0 1 0 1.591 0L15 1.784ZM12 1.784l-.796.795a1.125 1.125 0 1 0 1.591 0L12 1.784ZM9 1.784l-.796.795a1.125 1.125 0 1 0 1.591 0L9 1.784ZM9.75 7.547c.498-.021.998-.035 1.5-.042V6.75a.75.75 0 0 1 1.5 0v.755c.502.007 1.002.021 1.5.042V6.75a.75.75 0 0 1 1.5 0v.88l.307.022c1.55.117 2.693 1.427 2.693 2.946v1.018a62.182 62.182 0 0 0-13.5 0v-1.018c0-1.519 1.143-2.829 2.693-2.946l.307-.022v-.88a.75.75 0 0 1 1.5 0v.797ZM12 12.75c-2.472 0-4.9.184-7.274.54-1.454.217-2.476 1.482-2.476 2.916v.384a4.104 4.104 0 0 1 2.585.364 2.605 2.605 0 0 0 2.33 0 4.104 4.104 0 0 1 3.67 0 2.605 2.605 0 0 0 2.33 0 4.104 4.104 0 0 1 3.67 0 2.605 2.605 0 0 0 2.33 0 4.104 4.104 0 0 1 2.585-.364v-.384c0-1.434-1.022-2.7-2.476-2.917A49.138 49.138 0 0 0 12 12.75ZM21.75 18.131a2.604 2.604 0 0 0-1.915.165 4.104 4.104 0 0 1-3.67 0 2.605 2.605 0 0 0-2.33 0 4.104 4.104 0 0 1-3.67 0 2.605 2.605 0 0 0-2.33 0 4.104 4.104 0 0 1-3.67 0 2.604 2.604 0 0 0-1.915-.165v2.494c0 1.035.84 1.875 1.875 1.875h15.75c1.035 0 1.875-.84 1.875-1.875v-2.494Z",
                }),
            ]
        )
    );
}
function Wa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M6.32 1.827a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V19.5a3 3 0 0 1-3 3H6.75a3 3 0 0 1-3-3V4.757c0-1.47 1.073-2.756 2.57-2.93ZM7.5 11.25a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H8.25Zm-.75 3a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V18a.75.75 0 0 0-.75-.75H8.25Zm1.748-6a.75.75 0 0 1 .75-.75h.007a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.007a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.335.75.75.75h.007a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75h-.007Zm-.75 3a.75.75 0 0 1 .75-.75h.007a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.007a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.335.75.75.75h.007a.75.75 0 0 0 .75-.75V18a.75.75 0 0 0-.75-.75h-.007Zm1.754-6a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75h-.008Zm-.75 3a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V18a.75.75 0 0 0-.75-.75h-.008Zm1.748-6a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75h-.008Zm-8.25-6A.75.75 0 0 1 8.25 6h7.5a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75v-.75Zm9 9a.75.75 0 0 0-1.5 0V18a.75.75 0 0 0 1.5 0v-2.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ka(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M12 11.993a.75.75 0 0 0-.75.75v.006c0 .414.336.75.75.75h.006a.75.75 0 0 0 .75-.75v-.006a.75.75 0 0 0-.75-.75H12ZM12 16.494a.75.75 0 0 0-.75.75v.005c0 .414.335.75.75.75h.005a.75.75 0 0 0 .75-.75v-.005a.75.75 0 0 0-.75-.75H12ZM8.999 17.244a.75.75 0 0 1 .75-.75h.006a.75.75 0 0 1 .75.75v.006a.75.75 0 0 1-.75.75h-.006a.75.75 0 0 1-.75-.75v-.006ZM7.499 16.494a.75.75 0 0 0-.75.75v.005c0 .414.336.75.75.75h.005a.75.75 0 0 0 .75-.75v-.005a.75.75 0 0 0-.75-.75H7.5ZM13.499 14.997a.75.75 0 0 1 .75-.75h.006a.75.75 0 0 1 .75.75v.005a.75.75 0 0 1-.75.75h-.006a.75.75 0 0 1-.75-.75v-.005ZM14.25 16.494a.75.75 0 0 0-.75.75v.006c0 .414.335.75.75.75h.005a.75.75 0 0 0 .75-.75v-.006a.75.75 0 0 0-.75-.75h-.005ZM15.75 14.995a.75.75 0 0 1 .75-.75h.005a.75.75 0 0 1 .75.75v.006a.75.75 0 0 1-.75.75H16.5a.75.75 0 0 1-.75-.75v-.006ZM13.498 12.743a.75.75 0 0 1 .75-.75h2.25a.75.75 0 1 1 0 1.5h-2.25a.75.75 0 0 1-.75-.75ZM6.748 14.993a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M18 2.993a.75.75 0 0 0-1.5 0v1.5h-9V2.994a.75.75 0 1 0-1.5 0v1.497h-.752a3 3 0 0 0-3 3v11.252a3 3 0 0 0 3 3h13.5a3 3 0 0 0 3-3V7.492a3 3 0 0 0-3-3H18V2.993ZM3.748 18.743v-7.5a1.5 1.5 0 0 1 1.5-1.5h13.5a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-13.5a1.5 1.5 0 0 1-1.5-1.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function qa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M12.75 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM7.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM8.25 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM9.75 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM10.5 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM12.75 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM14.25 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ga(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ja(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M12 9a3.75 3.75 0 1 0 0 7.5A3.75 3.75 0 0 0 12 9Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M9.344 3.071a49.52 49.52 0 0 1 5.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 0 0 1.11-.71l.822-1.315a2.942 2.942 0 0 1 2.332-1.39ZM6.75 12.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Zm12-1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ya(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Zm4.5 7.5a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0v-2.25a.75.75 0 0 1 .75-.75Zm3.75-1.5a.75.75 0 0 0-1.5 0v4.5a.75.75 0 0 0 1.5 0V12Zm2.25-3a.75.75 0 0 1 .75.75v6.75a.75.75 0 0 1-1.5 0V9.75A.75.75 0 0 1 13.5 9Zm3.75-1.5a.75.75 0 0 0-1.5 0v9a.75.75 0 0 0 1.5 0v-9Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Xa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75ZM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 0 1-1.875-1.875V8.625ZM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 0 1 3 19.875v-6.75Z",
                }),
            ]
        )
    );
}
function Qa(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 13.5a8.25 8.25 0 0 1 8.25-8.25.75.75 0 0 1 .75.75v6.75H18a.75.75 0 0 1 .75.75 8.25 8.25 0 0 1-16.5 0Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12.75 3a.75.75 0 0 1 .75-.75 8.25 8.25 0 0 1 8.25 8.25.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75V3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function el(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97a48.901 48.901 0 0 1-3.476.383.39.39 0 0 0-.297.17l-2.755 4.133a.75.75 0 0 1-1.248 0l-2.755-4.133a.39.39 0 0 0-.297-.17 48.9 48.9 0 0 1-3.476-.384c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97ZM6.75 8.25a.75.75 0 0 1 .75-.75h9a.75.75 0 0 1 0 1.5h-9a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5H12a.75.75 0 0 0 0-1.5H7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function tl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97a48.901 48.901 0 0 1-3.476.383.39.39 0 0 0-.297.17l-2.755 4.133a.75.75 0 0 1-1.248 0l-2.755-4.133a.39.39 0 0 0-.297-.17 48.9 48.9 0 0 1-3.476-.384c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function rl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-2.429 0-4.817.178-7.152.521C2.87 3.061 1.5 4.795 1.5 6.741v6.018c0 1.946 1.37 3.68 3.348 3.97.877.129 1.761.234 2.652.316V21a.75.75 0 0 0 1.28.53l4.184-4.183a.39.39 0 0 1 .266-.112c2.006-.05 3.982-.22 5.922-.506 1.978-.29 3.348-2.023 3.348-3.97V6.741c0-1.947-1.37-3.68-3.348-3.97A49.145 49.145 0 0 0 12 2.25ZM8.25 8.625a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Zm2.625 1.125a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm4.875-1.125a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function nl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M4.913 2.658c2.075-.27 4.19-.408 6.337-.408 2.147 0 4.262.139 6.337.408 1.922.25 3.291 1.861 3.405 3.727a4.403 4.403 0 0 0-1.032-.211 50.89 50.89 0 0 0-8.42 0c-2.358.196-4.04 2.19-4.04 4.434v4.286a4.47 4.47 0 0 0 2.433 3.984L7.28 21.53A.75.75 0 0 1 6 21v-4.03a48.527 48.527 0 0 1-1.087-.128C2.905 16.58 1.5 14.833 1.5 12.862V6.638c0-1.97 1.405-3.718 3.413-3.979Z",
                }),
                a("path", {
                    d: "M15.75 7.5c-1.376 0-2.739.057-4.086.169C10.124 7.797 9 9.103 9 10.609v4.285c0 1.507 1.128 2.814 2.67 2.94 1.243.102 2.5.157 3.768.165l2.782 2.781a.75.75 0 0 0 1.28-.53v-2.39l.33-.026c1.542-.125 2.67-1.433 2.67-2.94v-4.286c0-1.505-1.125-2.811-2.664-2.94A49.392 49.392 0 0 0 15.75 7.5Z",
                }),
            ]
        )
    );
}
function al(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97-1.94.284-3.916.455-5.922.505a.39.39 0 0 0-.266.112L8.78 21.53A.75.75 0 0 1 7.5 21v-3.955a48.842 48.842 0 0 1-2.652-.316c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ll(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.804 21.644A6.707 6.707 0 0 0 6 21.75a6.721 6.721 0 0 0 3.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 0 1-.814 1.686.75.75 0 0 0 .44 1.223ZM8.25 10.875a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25ZM10.875 12a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm4.875-1.125a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ol(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.337 21.718a6.707 6.707 0 0 1-.533-.074.75.75 0 0 1-.44-1.223 3.73 3.73 0 0 0 .814-1.686c.023-.115-.022-.317-.254-.543C3.274 16.587 2.25 14.41 2.25 12c0-5.03 4.428-9 9.75-9s9.75 3.97 9.75 9c0 5.03-4.428 9-9.75 9-.833 0-1.643-.097-2.417-.279a6.721 6.721 0 0 1-4.246.997Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function il(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function cl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function sl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function bt(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.47 13.28a.75.75 0 0 0 1.06 0l7.5-7.5a.75.75 0 0 0-1.06-1.06L12 11.69 5.03 4.72a.75.75 0 0 0-1.06 1.06l7.5 7.5Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.47 19.28a.75.75 0 0 0 1.06 0l7.5-7.5a.75.75 0 1 0-1.06-1.06L12 17.69l-6.97-6.97a.75.75 0 0 0-1.06 1.06l7.5 7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function dl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.72 11.47a.75.75 0 0 0 0 1.06l7.5 7.5a.75.75 0 1 0 1.06-1.06L12.31 12l6.97-6.97a.75.75 0 0 0-1.06-1.06l-7.5 7.5Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.72 11.47a.75.75 0 0 0 0 1.06l7.5 7.5a.75.75 0 1 0 1.06-1.06L6.31 12l6.97-6.97a.75.75 0 0 0-1.06-1.06l-7.5 7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ul(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M13.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L11.69 12 4.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M19.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 1 1-1.06-1.06L17.69 12l-6.97-6.97a.75.75 0 0 1 1.06-1.06l7.5 7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function hl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.47 10.72a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 12.31l-6.97 6.97a.75.75 0 0 1-1.06-1.06l7.5-7.5Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.47 4.72a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 6.31l-6.97 6.97a.75.75 0 0 1-1.06-1.06l7.5-7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function fl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12.53 16.28a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 0 1 1.06-1.06L12 14.69l6.97-6.97a.75.75 0 1 1 1.06 1.06l-7.5 7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function vl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function pl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function wl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.47 4.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1-1.06 1.06L12 6.31 8.78 9.53a.75.75 0 0 1-1.06-1.06l3.75-3.75Zm-3.75 9.75a.75.75 0 0 1 1.06 0L12 17.69l3.22-3.22a.75.75 0 1 1 1.06 1.06l-3.75 3.75a.75.75 0 0 1-1.06 0l-3.75-3.75a.75.75 0 0 1 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function gl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.47 7.72a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 0 1-1.06-1.06l7.5-7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ml(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M21 6.375c0 2.692-4.03 4.875-9 4.875S3 9.067 3 6.375 7.03 1.5 12 1.5s9 2.183 9 4.875Z",
                }),
                a("path", {
                    d: "M12 12.75c2.685 0 5.19-.586 7.078-1.609a8.283 8.283 0 0 0 1.897-1.384c.016.121.025.244.025.368C21 12.817 16.97 15 12 15s-9-2.183-9-4.875c0-.124.009-.247.025-.368a8.285 8.285 0 0 0 1.897 1.384C6.809 12.164 9.315 12.75 12 12.75Z",
                }),
                a("path", {
                    d: "M12 16.5c2.685 0 5.19-.586 7.078-1.609a8.282 8.282 0 0 0 1.897-1.384c.016.121.025.244.025.368 0 2.692-4.03 4.875-9 4.875s-9-2.183-9-4.875c0-.124.009-.247.025-.368a8.284 8.284 0 0 0 1.897 1.384C6.809 15.914 9.315 16.5 12 16.5Z",
                }),
                a("path", {
                    d: "M12 20.25c2.685 0 5.19-.586 7.078-1.609a8.282 8.282 0 0 0 1.897-1.384c.016.121.025.244.025.368 0 2.692-4.03 4.875-9 4.875s-9-2.183-9-4.875c0-.124.009-.247.025-.368a8.284 8.284 0 0 0 1.897 1.384C6.809 19.664 9.315 20.25 12 20.25Z",
                }),
            ]
        )
    );
}
function xl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.502 6h7.128A3.375 3.375 0 0 1 18 9.375v9.375a3 3 0 0 0 3-3V6.108c0-1.505-1.125-2.811-2.664-2.94a48.972 48.972 0 0 0-.673-.05A3 3 0 0 0 15 1.5h-1.5a3 3 0 0 0-2.663 1.618c-.225.015-.45.032-.673.05C8.662 3.295 7.554 4.542 7.502 6ZM13.5 3A1.5 1.5 0 0 0 12 4.5h4.5A1.5 1.5 0 0 0 15 3h-1.5Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 9.375C3 8.339 3.84 7.5 4.875 7.5h9.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 0 1 3 20.625V9.375Zm9.586 4.594a.75.75 0 0 0-1.172-.938l-2.476 3.096-.908-.907a.75.75 0 0 0-1.06 1.06l1.5 1.5a.75.75 0 0 0 1.116-.062l3-3.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function _l(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.502 6h7.128A3.375 3.375 0 0 1 18 9.375v9.375a3 3 0 0 0 3-3V6.108c0-1.505-1.125-2.811-2.664-2.94a48.972 48.972 0 0 0-.673-.05A3 3 0 0 0 15 1.5h-1.5a3 3 0 0 0-2.663 1.618c-.225.015-.45.032-.673.05C8.662 3.295 7.554 4.542 7.502 6ZM13.5 3A1.5 1.5 0 0 0 12 4.5h4.5A1.5 1.5 0 0 0 15 3h-1.5Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 9.375C3 8.339 3.84 7.5 4.875 7.5h9.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 0 1 3 20.625V9.375ZM6 12a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V12Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75ZM6 15a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V15Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75ZM6 18a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V18Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Zl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M17.663 3.118c.225.015.45.032.673.05C19.876 3.298 21 4.604 21 6.109v9.642a3 3 0 0 1-3 3V16.5c0-5.922-4.576-10.775-10.384-11.217.324-1.132 1.3-2.01 2.548-2.114.224-.019.448-.036.673-.051A3 3 0 0 1 13.5 1.5H15a3 3 0 0 1 2.663 1.618ZM12 4.5A1.5 1.5 0 0 1 13.5 3H15a1.5 1.5 0 0 1 1.5 1.5H12Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M3 8.625c0-1.036.84-1.875 1.875-1.875h.375A3.75 3.75 0 0 1 9 10.5v1.875c0 1.036.84 1.875 1.875 1.875h1.875A3.75 3.75 0 0 1 16.5 18v2.625c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 0 1 3 20.625v-12Z",
                }),
                a("path", {
                    d: "M10.5 10.5a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963 5.23 5.23 0 0 0-3.434-1.279h-1.875a.375.375 0 0 1-.375-.375V10.5Z",
                }),
            ]
        )
    );
}
function Ml(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.5 3A1.501 1.501 0 0 0 9 4.5h6A1.5 1.5 0 0 0 13.5 3h-3Zm-2.693.178A3 3 0 0 1 10.5 1.5h3a3 3 0 0 1 2.694 1.678c.497.042.992.092 1.486.15 1.497.173 2.57 1.46 2.57 2.929V19.5a3 3 0 0 1-3 3H6.75a3 3 0 0 1-3-3V6.257c0-1.47 1.073-2.756 2.57-2.93.493-.057.989-.107 1.487-.15Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function bl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Cl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.5 3.75a6 6 0 0 0-5.98 6.496A5.25 5.25 0 0 0 6.75 20.25H18a4.5 4.5 0 0 0 2.206-8.423 3.75 3.75 0 0 0-4.133-4.303A6.001 6.001 0 0 0 10.5 3.75Zm2.25 6a.75.75 0 0 0-1.5 0v4.94l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V9.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Al(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.5 3.75a6 6 0 0 0-5.98 6.496A5.25 5.25 0 0 0 6.75 20.25H18a4.5 4.5 0 0 0 2.206-8.423 3.75 3.75 0 0 0-4.133-4.303A6.001 6.001 0 0 0 10.5 3.75Zm2.03 5.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 1 0 1.06 1.06l1.72-1.72v4.94a.75.75 0 0 0 1.5 0v-4.94l1.72 1.72a.75.75 0 1 0 1.06-1.06l-3-3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function yl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.5 9.75a6 6 0 0 1 11.573-2.226 3.75 3.75 0 0 1 4.133 4.303A4.5 4.5 0 0 1 18 20.25H6.75a5.25 5.25 0 0 1-2.23-10.004 6.072 6.072 0 0 1-.02-.496Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Hl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Zm14.25 6a.75.75 0 0 1-.22.53l-2.25 2.25a.75.75 0 1 1-1.06-1.06L15.44 12l-1.72-1.72a.75.75 0 1 1 1.06-1.06l2.25 2.25c.141.14.22.331.22.53Zm-10.28-.53a.75.75 0 0 0 0 1.06l2.25 2.25a.75.75 0 1 0 1.06-1.06L8.56 12l1.72-1.72a.75.75 0 1 0-1.06-1.06l-2.25 2.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function $l(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M14.447 3.026a.75.75 0 0 1 .527.921l-4.5 16.5a.75.75 0 0 1-1.448-.394l4.5-16.5a.75.75 0 0 1 .921-.527ZM16.72 6.22a.75.75 0 0 1 1.06 0l5.25 5.25a.75.75 0 0 1 0 1.06l-5.25 5.25a.75.75 0 1 1-1.06-1.06L21.44 12l-4.72-4.72a.75.75 0 0 1 0-1.06Zm-9.44 0a.75.75 0 0 1 0 1.06L2.56 12l4.72 4.72a.75.75 0 0 1-1.06 1.06L.97 12.53a.75.75 0 0 1 0-1.06l5.25-5.25a.75.75 0 0 1 1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Il(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Vl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.828 2.25c-.916 0-1.699.663-1.85 1.567l-.091.549a.798.798 0 0 1-.517.608 7.45 7.45 0 0 0-.478.198.798.798 0 0 1-.796-.064l-.453-.324a1.875 1.875 0 0 0-2.416.2l-.243.243a1.875 1.875 0 0 0-.2 2.416l.324.453a.798.798 0 0 1 .064.796 7.448 7.448 0 0 0-.198.478.798.798 0 0 1-.608.517l-.55.092a1.875 1.875 0 0 0-1.566 1.849v.344c0 .916.663 1.699 1.567 1.85l.549.091c.281.047.508.25.608.517.06.162.127.321.198.478a.798.798 0 0 1-.064.796l-.324.453a1.875 1.875 0 0 0 .2 2.416l.243.243c.648.648 1.67.733 2.416.2l.453-.324a.798.798 0 0 1 .796-.064c.157.071.316.137.478.198.267.1.47.327.517.608l.092.55c.15.903.932 1.566 1.849 1.566h.344c.916 0 1.699-.663 1.85-1.567l.091-.549a.798.798 0 0 1 .517-.608 7.52 7.52 0 0 0 .478-.198.798.798 0 0 1 .796.064l.453.324a1.875 1.875 0 0 0 2.416-.2l.243-.243c.648-.648.733-1.67.2-2.416l-.324-.453a.798.798 0 0 1-.064-.796c.071-.157.137-.316.198-.478.1-.267.327-.47.608-.517l.55-.091a1.875 1.875 0 0 0 1.566-1.85v-.344c0-.916-.663-1.699-1.567-1.85l-.549-.091a.798.798 0 0 1-.608-.517 7.507 7.507 0 0 0-.198-.478.798.798 0 0 1 .064-.796l.324-.453a1.875 1.875 0 0 0-.2-2.416l-.243-.243a1.875 1.875 0 0 0-2.416-.2l-.453.324a.798.798 0 0 1-.796.064 7.462 7.462 0 0 0-.478-.198.798.798 0 0 1-.517-.608l-.091-.55a1.875 1.875 0 0 0-1.85-1.566h-.344ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Bl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M17.004 10.407c.138.435-.216.842-.672.842h-3.465a.75.75 0 0 1-.65-.375l-1.732-3c-.229-.396-.053-.907.393-1.004a5.252 5.252 0 0 1 6.126 3.537ZM8.12 8.464c.307-.338.838-.235 1.066.16l1.732 3a.75.75 0 0 1 0 .75l-1.732 3c-.229.397-.76.5-1.067.161A5.23 5.23 0 0 1 6.75 12a5.23 5.23 0 0 1 1.37-3.536ZM10.878 17.13c-.447-.098-.623-.608-.394-1.004l1.733-3.002a.75.75 0 0 1 .65-.375h3.465c.457 0 .81.407.672.842a5.252 5.252 0 0 1-6.126 3.539Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M21 12.75a.75.75 0 1 0 0-1.5h-.783a8.22 8.22 0 0 0-.237-1.357l.734-.267a.75.75 0 1 0-.513-1.41l-.735.268a8.24 8.24 0 0 0-.689-1.192l.6-.503a.75.75 0 1 0-.964-1.149l-.6.504a8.3 8.3 0 0 0-1.054-.885l.391-.678a.75.75 0 1 0-1.299-.75l-.39.676a8.188 8.188 0 0 0-1.295-.47l.136-.77a.75.75 0 0 0-1.477-.26l-.136.77a8.36 8.36 0 0 0-1.377 0l-.136-.77a.75.75 0 1 0-1.477.26l.136.77c-.448.121-.88.28-1.294.47l-.39-.676a.75.75 0 0 0-1.3.75l.392.678a8.29 8.29 0 0 0-1.054.885l-.6-.504a.75.75 0 1 0-.965 1.149l.6.503a8.243 8.243 0 0 0-.689 1.192L3.8 8.216a.75.75 0 1 0-.513 1.41l.735.267a8.222 8.222 0 0 0-.238 1.356h-.783a.75.75 0 0 0 0 1.5h.783c.042.464.122.917.238 1.356l-.735.268a.75.75 0 0 0 .513 1.41l.735-.268c.197.417.428.816.69 1.191l-.6.504a.75.75 0 0 0 .963 1.15l.601-.505c.326.323.679.62 1.054.885l-.392.68a.75.75 0 0 0 1.3.75l.39-.679c.414.192.847.35 1.294.471l-.136.77a.75.75 0 0 0 1.477.261l.137-.772a8.332 8.332 0 0 0 1.376 0l.136.772a.75.75 0 1 0 1.477-.26l-.136-.771a8.19 8.19 0 0 0 1.294-.47l.391.677a.75.75 0 0 0 1.3-.75l-.393-.679a8.29 8.29 0 0 0 1.054-.885l.601.504a.75.75 0 0 0 .964-1.15l-.6-.503c.261-.375.492-.774.69-1.191l.735.267a.75.75 0 1 0 .512-1.41l-.734-.267c.115-.439.195-.892.237-1.356h.784Zm-2.657-3.06a6.744 6.744 0 0 0-1.19-2.053 6.784 6.784 0 0 0-1.82-1.51A6.705 6.705 0 0 0 12 5.25a6.8 6.8 0 0 0-1.225.11 6.7 6.7 0 0 0-2.15.793 6.784 6.784 0 0 0-2.952 3.489.76.76 0 0 1-.036.098A6.74 6.74 0 0 0 5.251 12a6.74 6.74 0 0 0 3.366 5.842l.009.005a6.704 6.704 0 0 0 2.18.798l.022.003a6.792 6.792 0 0 0 2.368-.004 6.704 6.704 0 0 0 2.205-.811 6.785 6.785 0 0 0 1.762-1.484l.009-.01.009-.01a6.743 6.743 0 0 0 1.18-2.066c.253-.707.39-1.469.39-2.263a6.74 6.74 0 0 0-.408-2.309Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Sl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 6a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V6Zm3.97.97a.75.75 0 0 1 1.06 0l2.25 2.25a.75.75 0 0 1 0 1.06l-2.25 2.25a.75.75 0 0 1-1.06-1.06l1.72-1.72-1.72-1.72a.75.75 0 0 1 0-1.06Zm4.28 4.28a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ll(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 5.25a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3V15a3 3 0 0 1-3 3h-3v.257c0 .597.237 1.17.659 1.591l.621.622a.75.75 0 0 1-.53 1.28h-9a.75.75 0 0 1-.53-1.28l.621-.622a2.25 2.25 0 0 0 .659-1.59V18h-3a3 3 0 0 1-3-3V5.25Zm1.5 0v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Tl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", { d: "M16.5 7.5h-9v9h9v-9Z" }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M8.25 2.25A.75.75 0 0 1 9 3v.75h2.25V3a.75.75 0 0 1 1.5 0v.75H15V3a.75.75 0 0 1 1.5 0v.75h.75a3 3 0 0 1 3 3v.75H21A.75.75 0 0 1 21 9h-.75v2.25H21a.75.75 0 0 1 0 1.5h-.75V15H21a.75.75 0 0 1 0 1.5h-.75v.75a3 3 0 0 1-3 3h-.75V21a.75.75 0 0 1-1.5 0v-.75h-2.25V21a.75.75 0 0 1-1.5 0v-.75H9V21a.75.75 0 0 1-1.5 0v-.75h-.75a3 3 0 0 1-3-3v-.75H3A.75.75 0 0 1 3 15h.75v-2.25H3a.75.75 0 0 1 0-1.5h.75V9H3a.75.75 0 0 1 0-1.5h.75v-.75a3 3 0 0 1 3-3h.75V3a.75.75 0 0 1 .75-.75ZM6 6.75A.75.75 0 0 1 6.75 6h10.5a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V6.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Pl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M4.5 3.75a3 3 0 0 0-3 3v.75h21v-.75a3 3 0 0 0-3-3h-15Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M22.5 9.75h-21v7.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-7.5Zm-18 3.75a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function El(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.622 1.602a.75.75 0 0 1 .756 0l2.25 1.313a.75.75 0 0 1-.756 1.295L12 3.118 10.128 4.21a.75.75 0 1 1-.756-1.295l2.25-1.313ZM5.898 5.81a.75.75 0 0 1-.27 1.025l-1.14.665 1.14.665a.75.75 0 1 1-.756 1.295L3.75 8.806v.944a.75.75 0 0 1-1.5 0V7.5a.75.75 0 0 1 .372-.648l2.25-1.312a.75.75 0 0 1 1.026.27Zm12.204 0a.75.75 0 0 1 1.026-.27l2.25 1.312a.75.75 0 0 1 .372.648v2.25a.75.75 0 0 1-1.5 0v-.944l-1.122.654a.75.75 0 1 1-.756-1.295l1.14-.665-1.14-.665a.75.75 0 0 1-.27-1.025Zm-9 5.25a.75.75 0 0 1 1.026-.27L12 11.882l1.872-1.092a.75.75 0 1 1 .756 1.295l-1.878 1.096V15a.75.75 0 0 1-1.5 0v-1.82l-1.878-1.095a.75.75 0 0 1-.27-1.025ZM3 13.5a.75.75 0 0 1 .75.75v1.82l1.878 1.095a.75.75 0 1 1-.756 1.295l-2.25-1.312a.75.75 0 0 1-.372-.648v-2.25A.75.75 0 0 1 3 13.5Zm18 0a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-.372.648l-2.25 1.312a.75.75 0 1 1-.756-1.295l1.878-1.096V14.25a.75.75 0 0 1 .75-.75Zm-9 5.25a.75.75 0 0 1 .75.75v.944l1.122-.654a.75.75 0 1 1 .756 1.295l-2.25 1.313a.75.75 0 0 1-.756 0l-2.25-1.313a.75.75 0 1 1 .756-1.295l1.122.654V19.5a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function kl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M12.378 1.602a.75.75 0 0 0-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03ZM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 0 0 .372-.648V7.93ZM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 0 0 .372.648l8.628 5.033Z",
                }),
            ]
        )
    );
}
function Dl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 21.75c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25 2.25 6.615 2.25 12s4.365 9.75 9.75 9.75ZM10.5 7.963a1.5 1.5 0 0 0-2.17-1.341l-.415.207a.75.75 0 0 0 .67 1.342L9 7.963V9.75h-.75a.75.75 0 1 0 0 1.5H9v4.688c0 .563.26 1.198.867 1.525A4.501 4.501 0 0 0 16.41 14.4c.199-.977-.636-1.649-1.415-1.649h-.745a.75.75 0 1 0 0 1.5h.656a3.002 3.002 0 0 1-4.327 1.893.113.113 0 0 1-.045-.051.336.336 0 0 1-.034-.154V11.25h5.25a.75.75 0 0 0 0-1.5H10.5V7.963Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ol(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M10.464 8.746c.227-.18.497-.311.786-.394v2.795a2.252 2.252 0 0 1-.786-.393c-.394-.313-.546-.681-.546-1.004 0-.323.152-.691.546-1.004ZM12.75 15.662v-2.824c.347.085.664.228.921.421.427.32.579.686.579.991 0 .305-.152.671-.579.991a2.534 2.534 0 0 1-.921.42Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v.816a3.836 3.836 0 0 0-1.72.756c-.712.566-1.112 1.35-1.112 2.178 0 .829.4 1.612 1.113 2.178.502.4 1.102.647 1.719.756v2.978a2.536 2.536 0 0 1-.921-.421l-.879-.66a.75.75 0 0 0-.9 1.2l.879.66c.533.4 1.169.645 1.821.75V18a.75.75 0 0 0 1.5 0v-.81a4.124 4.124 0 0 0 1.821-.749c.745-.559 1.179-1.344 1.179-2.191 0-.847-.434-1.632-1.179-2.191a4.122 4.122 0 0 0-1.821-.75V8.354c.29.082.559.213.786.393l.415.33a.75.75 0 0 0 .933-1.175l-.415-.33a3.836 3.836 0 0 0-1.719-.755V6Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Rl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.902 7.098a3.75 3.75 0 0 1 3.903-.884.75.75 0 1 0 .498-1.415A5.25 5.25 0 0 0 8.005 9.75H7.5a.75.75 0 0 0 0 1.5h.054a5.281 5.281 0 0 0 0 1.5H7.5a.75.75 0 0 0 0 1.5h.505a5.25 5.25 0 0 0 6.494 2.701.75.75 0 1 0-.498-1.415 3.75 3.75 0 0 1-4.252-1.286h3.001a.75.75 0 0 0 0-1.5H9.075a3.77 3.77 0 0 1 0-1.5h3.675a.75.75 0 0 0 0-1.5h-3c.105-.14.221-.274.348-.402Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Fl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM9.763 9.51a2.25 2.25 0 0 1 3.828-1.351.75.75 0 0 0 1.06-1.06 3.75 3.75 0 0 0-6.38 2.252c-.033.307 0 .595.032.822l.154 1.077H8.25a.75.75 0 0 0 0 1.5h.421l.138.964a3.75 3.75 0 0 1-.358 2.208l-.122.242a.75.75 0 0 0 .908 1.047l1.539-.512a1.5 1.5 0 0 1 .948 0l.655.218a3 3 0 0 0 2.29-.163l.666-.333a.75.75 0 1 0-.67-1.342l-.667.333a1.5 1.5 0 0 1-1.145.082l-.654-.218a3 3 0 0 0-1.898 0l-.06.02a5.25 5.25 0 0 0 .053-1.794l-.108-.752H12a.75.75 0 0 0 0-1.5H9.972l-.184-1.29a1.863 1.863 0 0 1-.025-.45Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function jl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM9 7.5A.75.75 0 0 0 9 9h1.5c.98 0 1.813.626 2.122 1.5H9A.75.75 0 0 0 9 12h3.622a2.251 2.251 0 0 1-2.122 1.5H9a.75.75 0 0 0-.53 1.28l3 3a.75.75 0 1 0 1.06-1.06L10.8 14.988A3.752 3.752 0 0 0 14.175 12H15a.75.75 0 0 0 0-1.5h-.825A3.733 3.733 0 0 0 13.5 9H15a.75.75 0 0 0 0-1.5H9Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Nl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM9.624 7.084a.75.75 0 0 0-1.248.832l2.223 3.334H9a.75.75 0 0 0 0 1.5h2.25v1.5H9a.75.75 0 0 0 0 1.5h2.25v1.5a.75.75 0 0 0 1.5 0v-1.5H15a.75.75 0 0 0 0-1.5h-2.25v-1.5H15a.75.75 0 0 0 0-1.5h-1.599l2.223-3.334a.75.75 0 1 0-1.248-.832L12 10.648 9.624 7.084Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ul(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 1.5a.75.75 0 0 1 .75.75V4.5a.75.75 0 0 1-1.5 0V2.25A.75.75 0 0 1 12 1.5ZM5.636 4.136a.75.75 0 0 1 1.06 0l1.592 1.591a.75.75 0 0 1-1.061 1.06l-1.591-1.59a.75.75 0 0 1 0-1.061Zm12.728 0a.75.75 0 0 1 0 1.06l-1.591 1.592a.75.75 0 0 1-1.06-1.061l1.59-1.591a.75.75 0 0 1 1.061 0Zm-6.816 4.496a.75.75 0 0 1 .82.311l5.228 7.917a.75.75 0 0 1-.777 1.148l-2.097-.43 1.045 3.9a.75.75 0 0 1-1.45.388l-1.044-3.899-1.601 1.42a.75.75 0 0 1-1.247-.606l.569-9.47a.75.75 0 0 1 .554-.68ZM3 10.5a.75.75 0 0 1 .75-.75H6a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 10.5Zm14.25 0a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H18a.75.75 0 0 1-.75-.75Zm-8.962 3.712a.75.75 0 0 1 0 1.061l-1.591 1.591a.75.75 0 1 1-1.061-1.06l1.591-1.592a.75.75 0 0 1 1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function zl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M17.303 5.197A7.5 7.5 0 0 0 6.697 15.803a.75.75 0 0 1-1.061 1.061A9 9 0 1 1 21 10.5a.75.75 0 0 1-1.5 0c0-1.92-.732-3.839-2.197-5.303Zm-2.121 2.121a4.5 4.5 0 0 0-6.364 6.364.75.75 0 1 1-1.06 1.06A6 6 0 1 1 18 10.5a.75.75 0 0 1-1.5 0c0-1.153-.44-2.303-1.318-3.182Zm-3.634 1.314a.75.75 0 0 1 .82.311l5.228 7.917a.75.75 0 0 1-.777 1.148l-2.097-.43 1.045 3.9a.75.75 0 0 1-1.45.388l-1.044-3.899-1.601 1.42a.75.75 0 0 1-1.247-.606l.569-9.47a.75.75 0 0 1 .554-.68Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Wl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M10.5 18.75a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M8.625.75A3.375 3.375 0 0 0 5.25 4.125v15.75a3.375 3.375 0 0 0 3.375 3.375h6.75a3.375 3.375 0 0 0 3.375-3.375V4.125A3.375 3.375 0 0 0 15.375.75h-6.75ZM7.5 4.125C7.5 3.504 8.004 3 8.625 3H9.75v.375c0 .621.504 1.125 1.125 1.125h2.25c.621 0 1.125-.504 1.125-1.125V3h1.125c.621 0 1.125.504 1.125 1.125v15.75c0 .621-.504 1.125-1.125 1.125h-6.75A1.125 1.125 0 0 1 7.5 19.875V4.125Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Kl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M10.5 18a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.125 1.5A3.375 3.375 0 0 0 3.75 4.875v14.25A3.375 3.375 0 0 0 7.125 22.5h9.75a3.375 3.375 0 0 0 3.375-3.375V4.875A3.375 3.375 0 0 0 16.875 1.5h-9.75ZM6 4.875c0-.621.504-1.125 1.125-1.125h9.75c.621 0 1.125.504 1.125 1.125v14.25c0 .621-.504 1.125-1.125 1.125h-9.75A1.125 1.125 0 0 1 6 19.125V4.875Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ql(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.874 5.248a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm-7.125 6.75a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Zm7.125 6.753a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Gl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.625 1.5H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375c0-1.036.84-1.875 1.875-1.875Zm5.845 17.03a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V12a.75.75 0 0 0-1.5 0v4.19l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M14.25 5.25a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Z",
                }),
            ]
        )
    );
}
function Jl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.625 1.5H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375c0-1.036.84-1.875 1.875-1.875Zm6.905 9.97a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 1 0 1.06 1.06l1.72-1.72V18a.75.75 0 0 0 1.5 0v-4.19l1.72 1.72a.75.75 0 1 0 1.06-1.06l-3-3Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M14.25 5.25a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Z",
                }),
            ]
        )
    );
}
function Yl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.625 1.5H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375c0-1.036.84-1.875 1.875-1.875ZM9.75 17.25a.75.75 0 0 0-1.5 0V18a.75.75 0 0 0 1.5 0v-.75Zm2.25-3a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3a.75.75 0 0 1 .75-.75Zm3.75-1.5a.75.75 0 0 0-1.5 0V18a.75.75 0 0 0 1.5 0v-5.25Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M14.25 5.25a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Z",
                }),
            ]
        )
    );
}
function Xl(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M9 1.5H5.625c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5Zm6.61 10.936a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 14.47a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z",
                }),
            ]
        )
    );
}
function Ql(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.75 3.375c0-1.036.84-1.875 1.875-1.875H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375Zm10.5 1.875a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Zm-3.75 5.56c0-1.336-1.616-2.005-2.56-1.06l-.22.22a.75.75 0 0 0 1.06 1.06l.22-.22v1.94h-.75a.75.75 0 0 0 0 1.5H9v3c0 .671.307 1.453 1.068 1.815a4.5 4.5 0 0 0 5.993-2.123c.233-.487.14-1-.136-1.37A1.459 1.459 0 0 0 14.757 15h-.507a.75.75 0 0 0 0 1.5h.349a2.999 2.999 0 0 1-3.887 1.21c-.091-.043-.212-.186-.212-.46v-3h5.25a.75.75 0 1 0 0-1.5H10.5v-1.94Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function e3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.75 3.375c0-1.036.84-1.875 1.875-1.875H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375Zm10.5 1.875a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25ZM12 10.5a.75.75 0 0 1 .75.75v.028a9.727 9.727 0 0 1 1.687.28.75.75 0 1 1-.374 1.452 8.207 8.207 0 0 0-1.313-.226v1.68l.969.332c.67.23 1.281.85 1.281 1.704 0 .158-.007.314-.02.468-.083.931-.83 1.582-1.669 1.695a9.776 9.776 0 0 1-.561.059v.028a.75.75 0 0 1-1.5 0v-.029a9.724 9.724 0 0 1-1.687-.278.75.75 0 0 1 .374-1.453c.425.11.864.186 1.313.226v-1.68l-.968-.332C9.612 14.974 9 14.354 9 13.5c0-.158.007-.314.02-.468.083-.931.831-1.582 1.67-1.694.185-.025.372-.045.56-.06v-.028a.75.75 0 0 1 .75-.75Zm-1.11 2.324c.119-.016.239-.03.36-.04v1.166l-.482-.165c-.208-.072-.268-.211-.268-.285 0-.113.005-.225.015-.336.013-.146.14-.309.374-.34Zm1.86 4.392V16.05l.482.165c.208.072.268.211.268.285 0 .113-.005.225-.015.336-.012.146-.14.309-.374.34-.12.016-.24.03-.361.04Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function t3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.75 3.375c0-1.036.84-1.875 1.875-1.875H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375Zm7.464 9.442c.459-.573 1.019-.817 1.536-.817.517 0 1.077.244 1.536.817a.75.75 0 1 0 1.171-.937c-.713-.892-1.689-1.38-2.707-1.38-1.018 0-1.994.488-2.707 1.38a4.61 4.61 0 0 0-.705 1.245H8.25a.75.75 0 0 0 0 1.5h.763c-.017.25-.017.5 0 .75H8.25a.75.75 0 0 0 0 1.5h1.088c.17.449.406.87.705 1.245.713.892 1.689 1.38 2.707 1.38 1.018 0 1.994-.488 2.707-1.38a.75.75 0 0 0-1.171-.937c-.459.573-1.019.817-1.536.817-.517 0-1.077-.244-1.536-.817-.078-.098-.15-.2-.215-.308h1.751a.75.75 0 0 0 0-1.5h-2.232a3.965 3.965 0 0 1 0-.75h2.232a.75.75 0 0 0 0-1.5H11c.065-.107.136-.21.214-.308Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M14.25 5.25a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Z",
                }),
            ]
        )
    );
}
function r3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.75 3.375c0-1.036.84-1.875 1.875-1.875H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375Zm10.5 1.875a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Zm-3.674 9.583a2.249 2.249 0 0 1 3.765-2.174.75.75 0 0 0 1.06-1.06A3.75 3.75 0 0 0 9.076 15H8.25a.75.75 0 0 0 0 1.5h1.156a3.75 3.75 0 0 1-.206 1.559l-.156.439a.75.75 0 0 0 1.042.923l.439-.22a2.113 2.113 0 0 1 1.613-.115 3.613 3.613 0 0 0 2.758-.196l.44-.22a.75.75 0 1 0-.671-1.341l-.44.22a2.113 2.113 0 0 1-1.613.114 3.612 3.612 0 0 0-1.745-.134c.048-.341.062-.686.042-1.029H12a.75.75 0 0 0 0-1.5h-1.379l-.045-.167Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function n3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.75 3.375c0-1.036.84-1.875 1.875-1.875H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375Zm10.5 1.875a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Zm-4.5 5.25a.75.75 0 0 0 0 1.5h.375c.769 0 1.43.463 1.719 1.125H9.75a.75.75 0 0 0 0 1.5h2.094a1.875 1.875 0 0 1-1.719 1.125H9.75a.75.75 0 0 0-.53 1.28l2.25 2.25a.75.75 0 0 0 1.06-1.06l-1.193-1.194a3.382 3.382 0 0 0 2.08-2.401h.833a.75.75 0 0 0 0-1.5h-.834A3.357 3.357 0 0 0 12.932 12h1.318a.75.75 0 0 0 0-1.5H10.5c-.04 0-.08.003-.12.01a3.425 3.425 0 0 0-.255-.01H9.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function a3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.75 3.375c0-1.036.84-1.875 1.875-1.875H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375Zm10.5 1.875a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Zm-3.9 5.55a.75.75 0 0 0-1.2.9l1.912 2.55H9.75a.75.75 0 0 0 0 1.5h1.5v.75h-1.5a.75.75 0 0 0 0 1.5h1.5v.75a.75.75 0 1 0 1.5 0V18h1.5a.75.75 0 1 0 0-1.5h-1.5v-.75h1.5a.75.75 0 1 0 0-1.5h-1.313l1.913-2.55a.75.75 0 1 0-1.2-.9L12 13l-1.65-2.2Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function l3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M7.5 3.375c0-1.036.84-1.875 1.875-1.875h.375a3.75 3.75 0 0 1 3.75 3.75v1.875C13.5 8.161 14.34 9 15.375 9h1.875A3.75 3.75 0 0 1 21 12.75v3.375C21 17.16 20.16 18 19.125 18h-9.75A1.875 1.875 0 0 1 7.5 16.125V3.375Z",
                }),
                a("path", {
                    d: "M15 5.25a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 17.25 7.5h-1.875A.375.375 0 0 1 15 7.125V5.25ZM4.875 6H6v10.125A3.375 3.375 0 0 0 9.375 19.5H16.5v1.125c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 0 1 3 20.625V7.875C3 6.839 3.84 6 4.875 6Z",
                }),
            ]
        )
    );
}
function o3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M11.625 16.5a1.875 1.875 0 1 0 0-3.75 1.875 1.875 0 0 0 0 3.75Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.625 1.5H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375c0-1.036.84-1.875 1.875-1.875Zm6 16.5c.66 0 1.277-.19 1.797-.518l1.048 1.048a.75.75 0 0 0 1.06-1.06l-1.047-1.048A3.375 3.375 0 1 0 11.625 18Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M14.25 5.25a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Z",
                }),
            ]
        )
    );
}
function i3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.625 1.5H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375c0-1.036.84-1.875 1.875-1.875ZM9.75 14.25a.75.75 0 0 0 0 1.5H15a.75.75 0 0 0 0-1.5H9.75Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M14.25 5.25a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Z",
                }),
            ]
        )
    );
}
function c3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.625 1.5H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375c0-1.036.84-1.875 1.875-1.875ZM12.75 12a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V18a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V12Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M14.25 5.25a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Z",
                }),
            ]
        )
    );
}
function s3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5H5.625ZM7.5 15a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5A.75.75 0 0 1 7.5 15Zm.75 2.25a.75.75 0 0 0 0 1.5H12a.75.75 0 0 0 0-1.5H8.25Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z",
                }),
            ]
        )
    );
}
function d3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5H5.625Z",
                }),
                a("path", {
                    d: "M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z",
                }),
            ]
        )
    );
}
function u3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm0 8.625a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25ZM15.375 12a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0ZM7.5 10.875a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function h3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.5 12a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm6 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm6 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function f3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function v3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M19.5 22.5a3 3 0 0 0 3-3v-8.174l-6.879 4.022 3.485 1.876a.75.75 0 1 1-.712 1.321l-5.683-3.06a1.5 1.5 0 0 0-1.422 0l-5.683 3.06a.75.75 0 0 1-.712-1.32l3.485-1.877L1.5 11.326V19.5a3 3 0 0 0 3 3h15Z",
                }),
                a("path", {
                    d: "M1.5 9.589v-.745a3 3 0 0 1 1.578-2.642l7.5-4.038a3 3 0 0 1 2.844 0l7.5 4.038A3 3 0 0 1 22.5 8.844v.745l-8.426 4.926-.652-.351a3 3 0 0 0-2.844 0l-.652.351L1.5 9.589Z",
                }),
            ]
        )
    );
}
function p3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z",
                }),
                a("path", {
                    d: "M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z",
                }),
            ]
        )
    );
}
function w3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.748 8.248a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75ZM3.748 15.75a.75.75 0 0 1 .75-.751h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function g3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function m3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function x3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M16.098 2.598a3.75 3.75 0 1 1 3.622 6.275l-1.72.46V12a.75.75 0 0 1-.22.53l-.75.75a.75.75 0 0 1-1.06 0l-.97-.97-7.94 7.94a2.56 2.56 0 0 1-1.81.75 1.06 1.06 0 0 0-.75.31l-.97.97a.75.75 0 0 1-1.06 0l-.75-.75a.75.75 0 0 1 0-1.06l.97-.97a1.06 1.06 0 0 0 .31-.75c0-.68.27-1.33.75-1.81L11.69 9l-.97-.97a.75.75 0 0 1 0-1.06l.75-.75A.75.75 0 0 1 12 6h2.666l.461-1.72c.165-.617.49-1.2.971-1.682Zm-3.348 7.463L4.81 18a1.06 1.06 0 0 0-.31.75c0 .318-.06.63-.172.922a2.56 2.56 0 0 1 .922-.172c.281 0 .551-.112.75-.31l7.94-7.94-1.19-1.19Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function _3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M3.53 2.47a.75.75 0 0 0-1.06 1.06l18 18a.75.75 0 1 0 1.06-1.06l-18-18ZM22.676 12.553a11.249 11.249 0 0 1-2.631 4.31l-3.099-3.099a5.25 5.25 0 0 0-6.71-6.71L7.759 4.577a11.217 11.217 0 0 1 4.242-.827c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113Z",
                }),
                a("path", {
                    d: "M15.75 12c0 .18-.013.357-.037.53l-4.244-4.243A3.75 3.75 0 0 1 15.75 12ZM12.53 15.713l-4.243-4.244a3.75 3.75 0 0 0 4.244 4.243Z",
                }),
                a("path", {
                    d: "M6.75 12c0-.619.107-1.213.304-1.764l-3.1-3.1a11.25 11.25 0 0 0-2.63 4.31c-.12.362-.12.752 0 1.114 1.489 4.467 5.704 7.69 10.675 7.69 1.5 0 2.933-.294 4.242-.827l-2.477-2.477A5.25 5.25 0 0 1 6.75 12Z",
                }),
            ]
        )
    );
}
function Z3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", { d: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function M3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-2.625 6c-.54 0-.828.419-.936.634a1.96 1.96 0 0 0-.189.866c0 .298.059.605.189.866.108.215.395.634.936.634.54 0 .828-.419.936-.634.13-.26.189-.568.189-.866 0-.298-.059-.605-.189-.866-.108-.215-.395-.634-.936-.634Zm4.314.634c.108-.215.395-.634.936-.634.54 0 .828.419.936.634.13.26.189.568.189.866 0 .298-.059.605-.189.866-.108.215-.395.634-.936.634-.54 0-.828-.419-.936-.634a1.96 1.96 0 0 1-.189-.866c0-.298.059-.605.189-.866Zm-4.34 7.964a.75.75 0 0 1-1.061-1.06 5.236 5.236 0 0 1 3.73-1.538 5.236 5.236 0 0 1 3.695 1.538.75.75 0 1 1-1.061 1.06 3.736 3.736 0 0 0-2.639-1.098 3.736 3.736 0 0 0-2.664 1.098Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function b3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-2.625 6c-.54 0-.828.419-.936.634a1.96 1.96 0 0 0-.189.866c0 .298.059.605.189.866.108.215.395.634.936.634.54 0 .828-.419.936-.634.13-.26.189-.568.189-.866 0-.298-.059-.605-.189-.866-.108-.215-.395-.634-.936-.634Zm4.314.634c.108-.215.395-.634.936-.634.54 0 .828.419.936.634.13.26.189.568.189.866 0 .298-.059.605-.189.866-.108.215-.395.634-.936.634-.54 0-.828-.419-.936-.634a1.96 1.96 0 0 1-.189-.866c0-.298.059-.605.189-.866Zm2.023 6.828a.75.75 0 1 0-1.06-1.06 3.75 3.75 0 0 1-5.304 0 .75.75 0 0 0-1.06 1.06 5.25 5.25 0 0 0 7.424 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function C3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.5 5.625c0-1.036.84-1.875 1.875-1.875h17.25c1.035 0 1.875.84 1.875 1.875v12.75c0 1.035-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 0 1 1.5 18.375V5.625Zm1.5 0v1.5c0 .207.168.375.375.375h1.5a.375.375 0 0 0 .375-.375v-1.5a.375.375 0 0 0-.375-.375h-1.5A.375.375 0 0 0 3 5.625Zm16.125-.375a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h1.5A.375.375 0 0 0 21 7.125v-1.5a.375.375 0 0 0-.375-.375h-1.5ZM21 9.375A.375.375 0 0 0 20.625 9h-1.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h1.5a.375.375 0 0 0 .375-.375v-1.5Zm0 3.75a.375.375 0 0 0-.375-.375h-1.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h1.5a.375.375 0 0 0 .375-.375v-1.5Zm0 3.75a.375.375 0 0 0-.375-.375h-1.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h1.5a.375.375 0 0 0 .375-.375v-1.5ZM4.875 18.75a.375.375 0 0 0 .375-.375v-1.5a.375.375 0 0 0-.375-.375h-1.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h1.5ZM3.375 15h1.5a.375.375 0 0 0 .375-.375v-1.5a.375.375 0 0 0-.375-.375h-1.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375Zm0-3.75h1.5a.375.375 0 0 0 .375-.375v-1.5A.375.375 0 0 0 4.875 9h-1.5A.375.375 0 0 0 3 9.375v1.5c0 .207.168.375.375.375Zm4.125 0a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 0-1.5h-9Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function A3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 3.75a6.715 6.715 0 0 0-3.722 1.118.75.75 0 1 1-.828-1.25 8.25 8.25 0 0 1 12.8 6.883c0 3.014-.574 5.897-1.62 8.543a.75.75 0 0 1-1.395-.551A21.69 21.69 0 0 0 18.75 10.5 6.75 6.75 0 0 0 12 3.75ZM6.157 5.739a.75.75 0 0 1 .21 1.04A6.715 6.715 0 0 0 5.25 10.5c0 1.613-.463 3.12-1.265 4.393a.75.75 0 0 1-1.27-.8A6.715 6.715 0 0 0 3.75 10.5c0-1.68.503-3.246 1.367-4.55a.75.75 0 0 1 1.04-.211ZM12 7.5a3 3 0 0 0-3 3c0 3.1-1.176 5.927-3.105 8.056a.75.75 0 1 1-1.112-1.008A10.459 10.459 0 0 0 7.5 10.5a4.5 4.5 0 1 1 9 0c0 .547-.022 1.09-.067 1.626a.75.75 0 0 1-1.495-.123c.041-.495.062-.996.062-1.503a3 3 0 0 0-3-3Zm0 2.25a.75.75 0 0 1 .75.75c0 3.908-1.424 7.485-3.781 10.238a.75.75 0 0 1-1.14-.975A14.19 14.19 0 0 0 11.25 10.5a.75.75 0 0 1 .75-.75Zm3.239 5.183a.75.75 0 0 1 .515.927 19.417 19.417 0 0 1-2.585 5.544.75.75 0 0 1-1.243-.84 17.915 17.915 0 0 0 2.386-5.116.75.75 0 0 1 .927-.515Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function y3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.176 7.547 7.547 0 0 1-1.705-1.715.75.75 0 0 0-1.152-.082A9 9 0 1 0 15.68 4.534a7.46 7.46 0 0 1-2.717-2.248ZM15.75 14.25a3.75 3.75 0 1 1-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 0 1 1.925-3.546 3.75 3.75 0 0 1 3.255 3.718Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function H3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 2.25a.75.75 0 0 1 .75.75v.54l1.838-.46a9.75 9.75 0 0 1 6.725.738l.108.054A8.25 8.25 0 0 0 18 4.524l3.11-.732a.75.75 0 0 1 .917.81 47.784 47.784 0 0 0 .005 10.337.75.75 0 0 1-.574.812l-3.114.733a9.75 9.75 0 0 1-6.594-.77l-.108-.054a8.25 8.25 0 0 0-5.69-.625l-2.202.55V21a.75.75 0 0 1-1.5 0V3A.75.75 0 0 1 3 2.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function $3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M19.5 21a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-5.379a.75.75 0 0 1-.53-.22L11.47 3.66A2.25 2.25 0 0 0 9.879 3H4.5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h15Zm-6.75-10.5a.75.75 0 0 0-1.5 0v4.19l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V10.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function I3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M19.5 21a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-5.379a.75.75 0 0 1-.53-.22L11.47 3.66A2.25 2.25 0 0 0 9.879 3H4.5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h15ZM9 12.75a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5H9Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function V3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M19.906 9c.382 0 .749.057 1.094.162V9a3 3 0 0 0-3-3h-3.879a.75.75 0 0 1-.53-.22L11.47 3.66A2.25 2.25 0 0 0 9.879 3H6a3 3 0 0 0-3 3v3.162A3.756 3.756 0 0 1 4.094 9h15.812ZM4.094 10.5a2.25 2.25 0 0 0-2.227 2.568l.857 6A2.25 2.25 0 0 0 4.951 21H19.05a2.25 2.25 0 0 0 2.227-1.932l.857-6a2.25 2.25 0 0 0-2.227-2.568H4.094Z",
                }),
            ]
        )
    );
}
function B3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M19.5 21a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-5.379a.75.75 0 0 1-.53-.22L11.47 3.66A2.25 2.25 0 0 0 9.879 3H4.5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h15Zm-6.75-10.5a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25v2.25a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V10.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function S3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M19.5 21a3 3 0 0 0 3-3v-4.5a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3V18a3 3 0 0 0 3 3h15ZM1.5 10.146V6a3 3 0 0 1 3-3h5.379a2.25 2.25 0 0 1 1.59.659l2.122 2.121c.14.141.331.22.53.22H19.5a3 3 0 0 1 3 3v1.146A4.483 4.483 0 0 0 19.5 9h-15a4.483 4.483 0 0 0-3 1.146Z",
                }),
            ]
        )
    );
}
function L3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M5.055 7.06C3.805 6.347 2.25 7.25 2.25 8.69v8.122c0 1.44 1.555 2.343 2.805 1.628L12 14.471v2.34c0 1.44 1.555 2.343 2.805 1.628l7.108-4.061c1.26-.72 1.26-2.536 0-3.256l-7.108-4.061C13.555 6.346 12 7.249 12 8.689v2.34L5.055 7.061Z",
                }),
            ]
        )
    );
}
function T3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.792 2.938A49.069 49.069 0 0 1 12 2.25c2.797 0 5.54.236 8.209.688a1.857 1.857 0 0 1 1.541 1.836v1.044a3 3 0 0 1-.879 2.121l-6.182 6.182a1.5 1.5 0 0 0-.439 1.061v2.927a3 3 0 0 1-1.658 2.684l-1.757.878A.75.75 0 0 1 9.75 21v-5.818a1.5 1.5 0 0 0-.44-1.06L3.13 7.938a3 3 0 0 1-.879-2.121V4.774c0-.897.64-1.683 1.542-1.836Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function P3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.5 3.75a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V6.75a3 3 0 0 0-3-3h-15Zm9 4.5a.75.75 0 0 0-1.5 0v7.5a.75.75 0 0 0 1.5 0v-7.5Zm1.5 0a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 0 1.5H16.5v2.25H18a.75.75 0 0 1 0 1.5h-1.5v3a.75.75 0 0 1-1.5 0v-7.5ZM6.636 9.78c.404-.575.867-.78 1.25-.78s.846.205 1.25.78a.75.75 0 0 0 1.228-.863C9.738 8.027 8.853 7.5 7.886 7.5c-.966 0-1.852.527-2.478 1.417-.62.882-.908 2-.908 3.083 0 1.083.288 2.201.909 3.083.625.89 1.51 1.417 2.477 1.417.967 0 1.852-.527 2.478-1.417a.75.75 0 0 0 .136-.431V12a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0 0 1.5H9v1.648c-.37.44-.774.602-1.114.602-.383 0-.846-.205-1.25-.78C6.226 13.638 6 12.837 6 12c0-.837.226-1.638.636-2.22Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function E3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M11.25 3v4.046a3 3 0 0 0-4.277 4.204H1.5v-6A2.25 2.25 0 0 1 3.75 3h7.5ZM12.75 3v4.011a3 3 0 0 1 4.239 4.239H22.5v-6A2.25 2.25 0 0 0 20.25 3h-7.5ZM22.5 12.75h-8.983a4.125 4.125 0 0 0 4.108 3.75.75.75 0 0 1 0 1.5 5.623 5.623 0 0 1-4.875-2.817V21h7.5a2.25 2.25 0 0 0 2.25-2.25v-6ZM11.25 21v-5.817A5.623 5.623 0 0 1 6.375 18a.75.75 0 0 1 0-1.5 4.126 4.126 0 0 0 4.108-3.75H1.5v6A2.25 2.25 0 0 0 3.75 21h7.5Z",
                }),
                a("path", {
                    d: "M11.085 10.354c.03.297.038.575.036.805a7.484 7.484 0 0 1-.805-.036c-.833-.084-1.677-.325-2.195-.843a1.5 1.5 0 0 1 2.122-2.12c.517.517.759 1.36.842 2.194ZM12.877 10.354c-.03.297-.038.575-.036.805.23.002.508-.006.805-.036.833-.084 1.677-.325 2.195-.843A1.5 1.5 0 0 0 13.72 8.16c-.518.518-.76 1.362-.843 2.194Z",
                }),
            ]
        )
    );
}
function k3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M9.375 3a1.875 1.875 0 0 0 0 3.75h1.875v4.5H3.375A1.875 1.875 0 0 1 1.5 9.375v-.75c0-1.036.84-1.875 1.875-1.875h3.193A3.375 3.375 0 0 1 12 2.753a3.375 3.375 0 0 1 5.432 3.997h3.943c1.035 0 1.875.84 1.875 1.875v.75c0 1.036-.84 1.875-1.875 1.875H12.75v-4.5h1.875a1.875 1.875 0 1 0-1.875-1.875V6.75h-1.5V4.875C11.25 3.839 10.41 3 9.375 3ZM11.25 12.75H3v6.75a2.25 2.25 0 0 0 2.25 2.25h6v-9ZM12.75 12.75v9h6.75a2.25 2.25 0 0 0 2.25-2.25v-6.75h-9Z",
                }),
            ]
        )
    );
}
function D3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M21.721 12.752a9.711 9.711 0 0 0-.945-5.003 12.754 12.754 0 0 1-4.339 2.708 18.991 18.991 0 0 1-.214 4.772 17.165 17.165 0 0 0 5.498-2.477ZM14.634 15.55a17.324 17.324 0 0 0 .332-4.647c-.952.227-1.945.347-2.966.347-1.021 0-2.014-.12-2.966-.347a17.515 17.515 0 0 0 .332 4.647 17.385 17.385 0 0 0 5.268 0ZM9.772 17.119a18.963 18.963 0 0 0 4.456 0A17.182 17.182 0 0 1 12 21.724a17.18 17.18 0 0 1-2.228-4.605ZM7.777 15.23a18.87 18.87 0 0 1-.214-4.774 12.753 12.753 0 0 1-4.34-2.708 9.711 9.711 0 0 0-.944 5.004 17.165 17.165 0 0 0 5.498 2.477ZM21.356 14.752a9.765 9.765 0 0 1-7.478 6.817 18.64 18.64 0 0 0 1.988-4.718 18.627 18.627 0 0 0 5.49-2.098ZM2.644 14.752c1.682.971 3.53 1.688 5.49 2.099a18.64 18.64 0 0 0 1.988 4.718 9.765 9.765 0 0 1-7.478-6.816ZM13.878 2.43a9.755 9.755 0 0 1 6.116 3.986 11.267 11.267 0 0 1-3.746 2.504 18.63 18.63 0 0 0-2.37-6.49ZM12 2.276a17.152 17.152 0 0 1 2.805 7.121c-.897.23-1.837.353-2.805.353-.968 0-1.908-.122-2.805-.353A17.151 17.151 0 0 1 12 2.276ZM10.122 2.43a18.629 18.629 0 0 0-2.37 6.49 11.266 11.266 0 0 1-3.746-2.504 9.754 9.754 0 0 1 6.116-3.985Z",
                }),
            ]
        )
    );
}
function O3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM6.262 6.072a8.25 8.25 0 1 0 10.562-.766 4.5 4.5 0 0 1-1.318 1.357L14.25 7.5l.165.33a.809.809 0 0 1-1.086 1.085l-.604-.302a1.125 1.125 0 0 0-1.298.21l-.132.131c-.439.44-.439 1.152 0 1.591l.296.296c.256.257.622.374.98.314l1.17-.195c.323-.054.654.036.905.245l1.33 1.108c.32.267.46.694.358 1.1a8.7 8.7 0 0 1-2.288 4.04l-.723.724a1.125 1.125 0 0 1-1.298.21l-.153-.076a1.125 1.125 0 0 1-.622-1.006v-1.089c0-.298-.119-.585-.33-.796l-1.347-1.347a1.125 1.125 0 0 1-.21-1.298L9.75 12l-1.64-1.64a6 6 0 0 1-1.676-3.257l-.172-1.03Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function R3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M15.75 8.25a.75.75 0 0 1 .75.75c0 1.12-.492 2.126-1.27 2.812a.75.75 0 1 1-.992-1.124A2.243 2.243 0 0 0 15 9a.75.75 0 0 1 .75-.75Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM4.575 15.6a8.25 8.25 0 0 0 9.348 4.425 1.966 1.966 0 0 0-1.84-1.275.983.983 0 0 1-.97-.822l-.073-.437c-.094-.565.25-1.11.8-1.267l.99-.282c.427-.123.783-.418.982-.816l.036-.073a1.453 1.453 0 0 1 2.328-.377L16.5 15h.628a2.25 2.25 0 0 1 1.983 1.186 8.25 8.25 0 0 0-6.345-12.4c.044.262.18.503.389.676l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 0 1-1.652.928l-.679-.906a1.125 1.125 0 0 0-1.906.172L4.575 15.6Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function F3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM8.547 4.505a8.25 8.25 0 1 0 11.672 8.214l-.46-.46a2.252 2.252 0 0 1-.422-.586l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.211.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.654-.261a2.25 2.25 0 0 1-1.384-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.279-2.132Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function j3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.243 3.743a.75.75 0 0 1 .75.75v6.75h9v-6.75a.75.75 0 1 1 1.5 0v15.002a.75.75 0 1 1-1.5 0v-6.751h-9v6.75a.75.75 0 1 1-1.5 0v-15a.75.75 0 0 1 .75-.75Zm17.605 4.964a.75.75 0 0 1 .396.661v9.376h1.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5h1.5V10.77l-1.084.722a.75.75 0 1 1-.832-1.248l2.25-1.5a.75.75 0 0 1 .77-.037Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function N3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.246 3.743a.75.75 0 0 1 .75.75v6.75h9v-6.75a.75.75 0 0 1 1.5 0v15.002a.75.75 0 1 1-1.5 0v-6.751h-9v6.75a.75.75 0 1 1-1.5 0v-15a.75.75 0 0 1 .75-.75ZM18.75 10.5c-.727 0-1.441.054-2.138.16a.75.75 0 1 1-.223-1.484 15.867 15.867 0 0 1 3.635-.125c1.149.092 2.153.923 2.348 2.115.084.516.128 1.045.128 1.584 0 1.065-.676 1.927-1.531 2.354l-2.89 1.445a1.5 1.5 0 0 0-.829 1.342v.86h4.5a.75.75 0 1 1 0 1.5H16.5a.75.75 0 0 1-.75-.75v-1.61a3 3 0 0 1 1.659-2.684l2.89-1.445c.447-.223.701-.62.701-1.012a8.32 8.32 0 0 0-.108-1.342c-.075-.457-.47-.82-.987-.862a14.45 14.45 0 0 0-1.155-.046Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function U3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12.749 3.743a.75.75 0 0 1 .75.75v15.002a.75.75 0 1 1-1.5 0v-6.75H2.997v6.75a.75.75 0 0 1-1.5 0V4.494a.75.75 0 1 1 1.5 0v6.75H12v-6.75a.75.75 0 0 1 .75-.75ZM18.75 10.5c-.727 0-1.441.055-2.139.16a.75.75 0 1 1-.223-1.483 15.87 15.87 0 0 1 3.82-.11c.95.088 1.926.705 2.168 1.794a5.265 5.265 0 0 1-.579 3.765 5.265 5.265 0 0 1 .578 3.765c-.24 1.088-1.216 1.706-2.167 1.793a15.942 15.942 0 0 1-3.82-.109.75.75 0 0 1 .223-1.483 14.366 14.366 0 0 0 3.46.099c.467-.043.773-.322.84-.624a3.768 3.768 0 0 0-.413-2.691H18a.75.75 0 0 1 0-1.5h2.498a3.768 3.768 0 0 0 .413-2.69c-.067-.303-.373-.582-.84-.625-.435-.04-.876-.06-1.321-.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function z3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M10.5 1.875a1.125 1.125 0 0 1 2.25 0v8.219c.517.162 1.02.382 1.5.659V3.375a1.125 1.125 0 0 1 2.25 0v10.937a4.505 4.505 0 0 0-3.25 2.373 8.963 8.963 0 0 1 4-.935A.75.75 0 0 0 18 15v-2.266a3.368 3.368 0 0 1 .988-2.37 1.125 1.125 0 0 1 1.591 1.59 1.118 1.118 0 0 0-.329.79v3.006h-.005a6 6 0 0 1-1.752 4.007l-1.736 1.736a6 6 0 0 1-4.242 1.757H10.5a7.5 7.5 0 0 1-7.5-7.5V6.375a1.125 1.125 0 0 1 2.25 0v5.519c.46-.452.965-.832 1.5-1.141V3.375a1.125 1.125 0 0 1 2.25 0v6.526c.495-.1.997-.151 1.5-.151V1.875Z",
                }),
            ]
        )
    );
}
function W3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M15.73 5.5h1.035A7.465 7.465 0 0 1 18 9.625a7.465 7.465 0 0 1-1.235 4.125h-.148c-.806 0-1.534.446-2.031 1.08a9.04 9.04 0 0 1-2.861 2.4c-.723.384-1.35.956-1.653 1.715a4.499 4.499 0 0 0-.322 1.672v.633A.75.75 0 0 1 9 22a2.25 2.25 0 0 1-2.25-2.25c0-1.152.26-2.243.723-3.218.266-.558-.107-1.282-.725-1.282H3.622c-1.026 0-1.945-.694-2.054-1.715A12.137 12.137 0 0 1 1.5 12.25c0-2.848.992-5.464 2.649-7.521C4.537 4.247 5.136 4 5.754 4H9.77a4.5 4.5 0 0 1 1.423.23l3.114 1.04a4.5 4.5 0 0 0 1.423.23ZM21.669 14.023c.536-1.362.831-2.845.831-4.398 0-1.22-.182-2.398-.52-3.507-.26-.85-1.084-1.368-1.973-1.368H19.1c-.445 0-.72.498-.523.898.591 1.2.924 2.55.924 3.977a8.958 8.958 0 0 1-1.302 4.666c-.245.403.028.959.5.959h1.053c.832 0 1.612-.453 1.918-1.227Z",
                }),
            ]
        )
    );
}
function K3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M7.493 18.5c-.425 0-.82-.236-.975-.632A7.48 7.48 0 0 1 6 15.125c0-1.75.599-3.358 1.602-4.634.151-.192.373-.309.6-.397.473-.183.89-.514 1.212-.924a9.042 9.042 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75A.75.75 0 0 1 15 2a2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23h-.777ZM2.331 10.727a11.969 11.969 0 0 0-.831 4.398 12 12 0 0 0 .52 3.507C2.28 19.482 3.105 20 3.994 20H4.9c.445 0 .72-.498.523-.898a8.963 8.963 0 0 1-.924-3.977c0-1.708.476-3.305 1.302-4.666.245-.403-.028-.959-.5-.959H4.25c-.832 0-1.612.453-1.918 1.227Z",
                }),
            ]
        )
    );
}
function q3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.097 1.515a.75.75 0 0 1 .589.882L10.666 7.5h4.47l1.079-5.397a.75.75 0 1 1 1.47.294L16.665 7.5h3.585a.75.75 0 0 1 0 1.5h-3.885l-1.2 6h3.585a.75.75 0 0 1 0 1.5h-3.885l-1.08 5.397a.75.75 0 1 1-1.47-.294l1.02-5.103h-4.47l-1.08 5.397a.75.75 0 1 1-1.47-.294l1.02-5.103H3.75a.75.75 0 0 1 0-1.5h3.885l1.2-6H5.25a.75.75 0 0 1 0-1.5h3.885l1.08-5.397a.75.75 0 0 1 .882-.588ZM10.365 9l-1.2 6h4.47l1.2-6h-4.47Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function G3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z",
                }),
            ]
        )
    );
}
function J3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M19.006 3.705a.75.75 0 1 0-.512-1.41L6 6.838V3a.75.75 0 0 0-.75-.75h-1.5A.75.75 0 0 0 3 3v4.93l-1.006.365a.75.75 0 0 0 .512 1.41l16.5-6Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.019 11.114 18 5.667v3.421l4.006 1.457a.75.75 0 1 1-.512 1.41l-.494-.18v8.475h.75a.75.75 0 0 1 0 1.5H2.25a.75.75 0 0 1 0-1.5H3v-9.129l.019-.007ZM18 20.25v-9.566l1.5.546v9.02H18Zm-9-6a.75.75 0 0 0-.75.75v4.5c0 .414.336.75.75.75h3a.75.75 0 0 0 .75-.75V15a.75.75 0 0 0-.75-.75H9Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Y3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z",
                }),
                a("path", {
                    d: "m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z",
                }),
            ]
        )
    );
}
function X3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.5 3.75a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V6.75a3 3 0 0 0-3-3h-15Zm4.125 3a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Zm-3.873 8.703a4.126 4.126 0 0 1 7.746 0 .75.75 0 0 1-.351.92 7.47 7.47 0 0 1-3.522.877 7.47 7.47 0 0 1-3.522-.877.75.75 0 0 1-.351-.92ZM15 8.25a.75.75 0 0 0 0 1.5h3.75a.75.75 0 0 0 0-1.5H15ZM14.25 12a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H15a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5h3.75a.75.75 0 0 0 0-1.5H15Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Q3(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.478 5.559A1.5 1.5 0 0 1 6.912 4.5H9A.75.75 0 0 0 9 3H6.912a3 3 0 0 0-2.868 2.118l-2.411 7.838a3 3 0 0 0-.133.882V18a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-4.162c0-.299-.045-.596-.133-.882l-2.412-7.838A3 3 0 0 0 17.088 3H15a.75.75 0 0 0 0 1.5h2.088a1.5 1.5 0 0 1 1.434 1.059l2.213 7.191H17.89a3 3 0 0 0-2.684 1.658l-.256.513a1.5 1.5 0 0 1-1.342.829h-3.218a1.5 1.5 0 0 1-1.342-.83l-.256-.512a3 3 0 0 0-2.684-1.658H3.265l2.213-7.191Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25a.75.75 0 0 1 .75.75v6.44l1.72-1.72a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 0 1 1.06-1.06l1.72 1.72V3a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function eo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.5 9.832v1.793c0 1.036.84 1.875 1.875 1.875h17.25c1.035 0 1.875-.84 1.875-1.875V9.832a3 3 0 0 0-.722-1.952l-3.285-3.832A3 3 0 0 0 16.215 3h-8.43a3 3 0 0 0-2.278 1.048L2.222 7.88A3 3 0 0 0 1.5 9.832ZM7.785 4.5a1.5 1.5 0 0 0-1.139.524L3.881 8.25h3.165a3 3 0 0 1 2.496 1.336l.164.246a1.5 1.5 0 0 0 1.248.668h2.092a1.5 1.5 0 0 0 1.248-.668l.164-.246a3 3 0 0 1 2.496-1.336h3.165l-2.765-3.226a1.5 1.5 0 0 0-1.139-.524h-8.43Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M2.813 15c-.725 0-1.313.588-1.313 1.313V18a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-1.688c0-.724-.588-1.312-1.313-1.312h-4.233a3 3 0 0 0-2.496 1.336l-.164.246a1.5 1.5 0 0 1-1.248.668h-2.092a1.5 1.5 0 0 1-1.248-.668l-.164-.246A3 3 0 0 0 7.046 15H2.812Z",
                }),
            ]
        )
    );
}
function to(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M6.912 3a3 3 0 0 0-2.868 2.118l-2.411 7.838a3 3 0 0 0-.133.882V18a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-4.162c0-.299-.045-.596-.133-.882l-2.412-7.838A3 3 0 0 0 17.088 3H6.912Zm13.823 9.75-2.213-7.191A1.5 1.5 0 0 0 17.088 4.5H6.912a1.5 1.5 0 0 0-1.434 1.059L3.265 12.75H6.11a3 3 0 0 1 2.684 1.658l.256.513a1.5 1.5 0 0 0 1.342.829h3.218a1.5 1.5 0 0 0 1.342-.83l.256-.512a3 3 0 0 1 2.684-1.658h2.844Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ct(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ro(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.497 3.744a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-3.275l-5.357 15.002h2.632a.75.75 0 1 1 0 1.5h-7.5a.75.75 0 1 1 0-1.5h3.275l5.357-15.002h-2.632a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function no(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M15.75 1.5a6.75 6.75 0 0 0-6.651 7.906c.067.39-.032.717-.221.906l-6.5 6.499a3 3 0 0 0-.878 2.121v2.818c0 .414.336.75.75.75H6a.75.75 0 0 0 .75-.75v-1.5h1.5A.75.75 0 0 0 9 19.5V18h1.5a.75.75 0 0 0 .53-.22l2.658-2.658c.19-.189.517-.288.906-.22A6.75 6.75 0 1 0 15.75 1.5Zm0 3a.75.75 0 0 0 0 1.5A2.25 2.25 0 0 1 18 8.25a.75.75 0 0 0 1.5 0 3.75 3.75 0 0 0-3.75-3.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ao(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M9 2.25a.75.75 0 0 1 .75.75v1.506a49.384 49.384 0 0 1 5.343.371.75.75 0 1 1-.186 1.489c-.66-.083-1.323-.151-1.99-.206a18.67 18.67 0 0 1-2.97 6.323c.318.384.65.753 1 1.107a.75.75 0 0 1-1.07 1.052A18.902 18.902 0 0 1 9 13.687a18.823 18.823 0 0 1-5.656 4.482.75.75 0 0 1-.688-1.333 17.323 17.323 0 0 0 5.396-4.353A18.72 18.72 0 0 1 5.89 8.598a.75.75 0 0 1 1.388-.568A17.21 17.21 0 0 0 9 11.224a17.168 17.168 0 0 0 2.391-5.165 48.04 48.04 0 0 0-8.298.307.75.75 0 0 1-.186-1.489 49.159 49.159 0 0 1 5.343-.371V3A.75.75 0 0 1 9 2.25ZM15.75 9a.75.75 0 0 1 .68.433l5.25 11.25a.75.75 0 1 1-1.36.634l-1.198-2.567h-6.744l-1.198 2.567a.75.75 0 0 1-1.36-.634l5.25-11.25A.75.75 0 0 1 15.75 9Zm-2.672 8.25h5.344l-2.672-5.726-2.672 5.726Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function lo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M19.449 8.448 16.388 11a4.52 4.52 0 0 1 0 2.002l3.061 2.55a8.275 8.275 0 0 0 0-7.103ZM15.552 19.45 13 16.388a4.52 4.52 0 0 1-2.002 0l-2.55 3.061a8.275 8.275 0 0 0 7.103 0ZM4.55 15.552 7.612 13a4.52 4.52 0 0 1 0-2.002L4.551 8.45a8.275 8.275 0 0 0 0 7.103ZM8.448 4.55 11 7.612a4.52 4.52 0 0 1 2.002 0l2.55-3.061a8.275 8.275 0 0 0-7.103 0Zm8.657-.86a9.776 9.776 0 0 1 1.79 1.415 9.776 9.776 0 0 1 1.414 1.788 9.764 9.764 0 0 1 0 10.211 9.777 9.777 0 0 1-1.415 1.79 9.777 9.777 0 0 1-1.788 1.414 9.764 9.764 0 0 1-10.212 0 9.776 9.776 0 0 1-1.788-1.415 9.776 9.776 0 0 1-1.415-1.788 9.764 9.764 0 0 1 0-10.212 9.774 9.774 0 0 1 1.415-1.788A9.774 9.774 0 0 1 6.894 3.69a9.764 9.764 0 0 1 10.211 0ZM14.121 9.88a2.985 2.985 0 0 0-1.11-.704 3.015 3.015 0 0 0-2.022 0 2.985 2.985 0 0 0-1.11.704c-.326.325-.56.705-.704 1.11a3.015 3.015 0 0 0 0 2.022c.144.405.378.785.704 1.11.325.326.705.56 1.11.704.652.233 1.37.233 2.022 0a2.985 2.985 0 0 0 1.11-.704c.326-.325.56-.705.704-1.11a3.016 3.016 0 0 0 0-2.022 2.985 2.985 0 0 0-.704-1.11Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function oo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M12 .75a8.25 8.25 0 0 0-4.135 15.39c.686.398 1.115 1.008 1.134 1.623a.75.75 0 0 0 .577.706c.352.083.71.148 1.074.195.323.041.6-.218.6-.544v-4.661a6.714 6.714 0 0 1-.937-.171.75.75 0 1 1 .374-1.453 5.261 5.261 0 0 0 2.626 0 .75.75 0 1 1 .374 1.452 6.712 6.712 0 0 1-.937.172v4.66c0 .327.277.586.6.545.364-.047.722-.112 1.074-.195a.75.75 0 0 0 .577-.706c.02-.615.448-1.225 1.134-1.623A8.25 8.25 0 0 0 12 .75Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M9.013 19.9a.75.75 0 0 1 .877-.597 11.319 11.319 0 0 0 4.22 0 .75.75 0 1 1 .28 1.473 12.819 12.819 0 0 1-4.78 0 .75.75 0 0 1-.597-.876ZM9.754 22.344a.75.75 0 0 1 .824-.668 13.682 13.682 0 0 0 2.844 0 .75.75 0 1 1 .156 1.492 15.156 15.156 0 0 1-3.156 0 .75.75 0 0 1-.668-.824Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function io(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M19.892 4.09a3.75 3.75 0 0 0-5.303 0l-4.5 4.5c-.074.074-.144.15-.21.229l4.965 4.966a3.75 3.75 0 0 0-1.986-4.428.75.75 0 0 1 .646-1.353 5.253 5.253 0 0 1 2.502 6.944l5.515 5.515a.75.75 0 0 1-1.061 1.06l-18-18.001A.75.75 0 0 1 3.521 2.46l5.294 5.295a5.31 5.31 0 0 1 .213-.227l4.5-4.5a5.25 5.25 0 1 1 7.425 7.425l-1.757 1.757a.75.75 0 1 1-1.06-1.06l1.756-1.757a3.75 3.75 0 0 0 0-5.304ZM5.846 11.773a.75.75 0 0 1 0 1.06l-1.757 1.758a3.75 3.75 0 0 0 5.303 5.304l3.129-3.13a.75.75 0 1 1 1.06 1.061l-3.128 3.13a5.25 5.25 0 1 1-7.425-7.426l1.757-1.757a.75.75 0 0 1 1.061 0Zm2.401.26a.75.75 0 0 1 .957.458c.18.512.474.992.885 1.403.31.311.661.555 1.035.733a.75.75 0 0 1-.647 1.354 5.244 5.244 0 0 1-1.449-1.026 5.232 5.232 0 0 1-1.24-1.965.75.75 0 0 1 .46-.957Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function co(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M19.902 4.098a3.75 3.75 0 0 0-5.304 0l-4.5 4.5a3.75 3.75 0 0 0 1.035 6.037.75.75 0 0 1-.646 1.353 5.25 5.25 0 0 1-1.449-8.45l4.5-4.5a5.25 5.25 0 1 1 7.424 7.424l-1.757 1.757a.75.75 0 1 1-1.06-1.06l1.757-1.757a3.75 3.75 0 0 0 0-5.304Zm-7.389 4.267a.75.75 0 0 1 1-.353 5.25 5.25 0 0 1 1.449 8.45l-4.5 4.5a5.25 5.25 0 1 1-7.424-7.424l1.757-1.757a.75.75 0 1 1 1.06 1.06l-1.757 1.757a3.75 3.75 0 1 0 5.304 5.304l4.5-4.5a3.75 3.75 0 0 0-1.035-6.037.75.75 0 0 1-.354-1Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function so(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.625 6.75a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm4.875 0A.75.75 0 0 1 8.25 6h12a.75.75 0 0 1 0 1.5h-12a.75.75 0 0 1-.75-.75ZM2.625 12a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0ZM7.5 12a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 0 1.5h-12A.75.75 0 0 1 7.5 12Zm-4.875 5.25a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm4.875 0a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 0 1.5h-12a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function uo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ho(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M18 1.5c2.9 0 5.25 2.35 5.25 5.25v3.75a.75.75 0 0 1-1.5 0V6.75a3.75 3.75 0 1 0-7.5 0v3a3 3 0 0 1 3 3v6.75a3 3 0 0 1-3 3H3.75a3 3 0 0 1-3-3v-6.75a3 3 0 0 1 3-3h9v-3c0-2.9 2.35-5.25 5.25-5.25Z",
                }),
            ]
        )
    );
}
function fo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M8.25 10.875a2.625 2.625 0 1 1 5.25 0 2.625 2.625 0 0 1-5.25 0Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.125 4.5a4.125 4.125 0 1 0 2.338 7.524l2.007 2.006a.75.75 0 1 0 1.06-1.06l-2.006-2.007a4.125 4.125 0 0 0-3.399-6.463Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function vo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Zm4.5 0a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function po(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Zm8.25-3.75a.75.75 0 0 1 .75.75v2.25h2.25a.75.75 0 0 1 0 1.5h-2.25v2.25a.75.75 0 0 1-1.5 0v-2.25H7.5a.75.75 0 0 1 0-1.5h2.25V7.5a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function wo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function go(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function mo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M8.161 2.58a1.875 1.875 0 0 1 1.678 0l4.993 2.498c.106.052.23.052.336 0l3.869-1.935A1.875 1.875 0 0 1 21.75 4.82v12.485c0 .71-.401 1.36-1.037 1.677l-4.875 2.437a1.875 1.875 0 0 1-1.676 0l-4.994-2.497a.375.375 0 0 0-.336 0l-3.868 1.935A1.875 1.875 0 0 1 2.25 19.18V6.695c0-.71.401-1.36 1.036-1.677l4.875-2.437ZM9 6a.75.75 0 0 1 .75.75V15a.75.75 0 0 1-1.5 0V6.75A.75.75 0 0 1 9 6Zm6.75 3a.75.75 0 0 0-1.5 0v8.25a.75.75 0 0 0 1.5 0V9Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function xo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M16.881 4.345A23.112 23.112 0 0 1 8.25 6H7.5a5.25 5.25 0 0 0-.88 10.427 21.593 21.593 0 0 0 1.378 3.94c.464 1.004 1.674 1.32 2.582.796l.657-.379c.88-.508 1.165-1.593.772-2.468a17.116 17.116 0 0 1-.628-1.607c1.918.258 3.76.75 5.5 1.446A21.727 21.727 0 0 0 18 11.25c0-2.414-.393-4.735-1.119-6.905ZM18.26 3.74a23.22 23.22 0 0 1 1.24 7.51 23.22 23.22 0 0 1-1.41 7.992.75.75 0 1 0 1.409.516 24.555 24.555 0 0 0 1.415-6.43 2.992 2.992 0 0 0 .836-2.078c0-.807-.319-1.54-.836-2.078a24.65 24.65 0 0 0-1.415-6.43.75.75 0 1 0-1.409.516c.059.16.116.321.17.483Z",
                }),
            ]
        )
    );
}
function _o(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M8.25 4.5a3.75 3.75 0 1 1 7.5 0v8.25a3.75 3.75 0 1 1-7.5 0V4.5Z",
                }),
                a("path", {
                    d: "M6 10.5a.75.75 0 0 1 .75.75v1.5a5.25 5.25 0 1 0 10.5 0v-1.5a.75.75 0 0 1 1.5 0v1.5a6.751 6.751 0 0 1-6 6.709v2.291h3a.75.75 0 0 1 0 1.5h-7.5a.75.75 0 0 1 0-1.5h3v-2.291a6.751 6.751 0 0 1-6-6.709v-1.5A.75.75 0 0 1 6 10.5Z",
                }),
            ]
        )
    );
}
function Zo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3 10.5a.75.75 0 0 0 0-1.5H9a.75.75 0 0 0 0 1.5h6Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Mo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.25 12a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function bo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.25 12a.75.75 0 0 1 .75-.75h14a.75.75 0 0 1 0 1.5H5a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Co(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ao(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M19.952 1.651a.75.75 0 0 1 .298.599V16.303a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.403-4.909l2.311-.66a1.5 1.5 0 0 0 1.088-1.442V6.994l-9 2.572v9.737a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.402-4.909l2.31-.66a1.5 1.5 0 0 0 1.088-1.442V5.25a.75.75 0 0 1 .544-.721l10.5-3a.75.75 0 0 1 .658.122Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function yo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.125 3C3.089 3 2.25 3.84 2.25 4.875V18a3 3 0 0 0 3 3h15a3 3 0 0 1-3-3V4.875C17.25 3.839 16.41 3 15.375 3H4.125ZM12 9.75a.75.75 0 0 0 0 1.5h1.5a.75.75 0 0 0 0-1.5H12Zm-.75-2.25a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5H12a.75.75 0 0 1-.75-.75ZM6 12.75a.75.75 0 0 0 0 1.5h7.5a.75.75 0 0 0 0-1.5H6Zm-.75 3.75a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1-.75-.75ZM6 6.75a.75.75 0 0 0-.75.75v3c0 .414.336.75.75.75h3a.75.75 0 0 0 .75-.75v-3A.75.75 0 0 0 9 6.75H6Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M18.75 6.75h1.875c.621 0 1.125.504 1.125 1.125V18a1.5 1.5 0 0 1-3 0V6.75Z",
                }),
            ]
        )
    );
}
function Ho(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "m6.72 5.66 11.62 11.62A8.25 8.25 0 0 0 6.72 5.66Zm10.56 12.68L5.66 6.72a8.25 8.25 0 0 0 11.62 11.62ZM5.105 5.106c3.807-3.808 9.98-3.808 13.788 0 3.808 3.807 3.808 9.98 0 13.788-3.807 3.808-9.98 3.808-13.788 0-3.808-3.807-3.808-9.98 0-13.788Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function $o(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.491 5.992a.75.75 0 0 1 .75-.75h12a.75.75 0 1 1 0 1.5h-12a.75.75 0 0 1-.75-.75ZM7.49 11.995a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 0 1.5h-12a.75.75 0 0 1-.75-.75ZM7.491 17.994a.75.75 0 0 1 .75-.75h12a.75.75 0 1 1 0 1.5h-12a.75.75 0 0 1-.75-.75ZM2.24 3.745a.75.75 0 0 1 .75-.75h1.125a.75.75 0 0 1 .75.75v3h.375a.75.75 0 0 1 0 1.5H2.99a.75.75 0 0 1 0-1.5h.375v-2.25H2.99a.75.75 0 0 1-.75-.75ZM2.79 10.602a.75.75 0 0 1 0-1.06 1.875 1.875 0 1 1 2.652 2.651l-.55.55h.35a.75.75 0 0 1 0 1.5h-2.16a.75.75 0 0 1-.53-1.281l1.83-1.83a.375.375 0 0 0-.53-.53.75.75 0 0 1-1.062 0ZM2.24 15.745a.75.75 0 0 1 .75-.75h1.125a1.875 1.875 0 0 1 1.501 2.999 1.875 1.875 0 0 1-1.501 3H2.99a.75.75 0 0 1 0-1.501h1.125a.375.375 0 0 0 .036-.748H3.74a.75.75 0 0 1-.75-.75v-.002a.75.75 0 0 1 .75-.75h.411a.375.375 0 0 0-.036-.748H2.99a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Io(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M20.599 1.5c-.376 0-.743.111-1.055.32l-5.08 3.385a18.747 18.747 0 0 0-3.471 2.987 10.04 10.04 0 0 1 4.815 4.815 18.748 18.748 0 0 0 2.987-3.472l3.386-5.079A1.902 1.902 0 0 0 20.599 1.5Zm-8.3 14.025a18.76 18.76 0 0 0 1.896-1.207 8.026 8.026 0 0 0-4.513-4.513A18.75 18.75 0 0 0 8.475 11.7l-.278.5a5.26 5.26 0 0 1 3.601 3.602l.502-.278ZM6.75 13.5A3.75 3.75 0 0 0 3 17.25a1.5 1.5 0 0 1-1.601 1.497.75.75 0 0 0-.7 1.123 5.25 5.25 0 0 0 9.8-2.62 3.75 3.75 0 0 0-3.75-3.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Vo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z",
                }),
            ]
        )
    );
}
function Bo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M18.97 3.659a2.25 2.25 0 0 0-3.182 0l-10.94 10.94a3.75 3.75 0 1 0 5.304 5.303l7.693-7.693a.75.75 0 0 1 1.06 1.06l-7.693 7.693a5.25 5.25 0 1 1-7.424-7.424l10.939-10.94a3.75 3.75 0 1 1 5.303 5.304L9.097 18.835l-.008.008-.007.007-.002.002-.003.002A2.25 2.25 0 0 1 5.91 15.66l7.81-7.81a.75.75 0 0 1 1.061 1.06l-7.81 7.81a.75.75 0 0 0 1.054 1.068L18.97 6.84a2.25 2.25 0 0 0 0-3.182Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function So(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12ZM9 8.25a.75.75 0 0 0-.75.75v6c0 .414.336.75.75.75h.75a.75.75 0 0 0 .75-.75V9a.75.75 0 0 0-.75-.75H9Zm5.25 0a.75.75 0 0 0-.75.75v6c0 .414.336.75.75.75H15a.75.75 0 0 0 .75-.75V9a.75.75 0 0 0-.75-.75h-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Lo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function To(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z",
                }),
                a("path", {
                    d: "M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z",
                }),
            ]
        )
    );
}
function Po(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32L19.513 8.2Z",
                }),
            ]
        )
    );
}
function Eo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.99 2.243a4.49 4.49 0 0 0-3.398 1.55 4.49 4.49 0 0 0-3.497 1.306 4.491 4.491 0 0 0-1.307 3.498 4.491 4.491 0 0 0-1.548 3.397c0 1.357.6 2.573 1.548 3.397a4.491 4.491 0 0 0 1.307 3.498 4.49 4.49 0 0 0 3.498 1.307 4.49 4.49 0 0 0 3.397 1.549 4.49 4.49 0 0 0 3.397-1.549 4.49 4.49 0 0 0 3.497-1.307 4.491 4.491 0 0 0 1.306-3.497 4.491 4.491 0 0 0 1.55-3.398c0-1.357-.601-2.573-1.549-3.397a4.491 4.491 0 0 0-1.307-3.498 4.49 4.49 0 0 0-3.498-1.307 4.49 4.49 0 0 0-3.396-1.549Zm3.53 7.28a.75.75 0 0 0-1.06-1.06l-6 6a.75.75 0 1 0 1.06 1.06l6-6Zm-5.78-.905a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Zm4.5 4.5a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ko(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M19.5 9.75a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 1.5 0v2.69l4.72-4.72a.75.75 0 1 1 1.06 1.06L16.06 9h2.69a.75.75 0 0 1 .75.75Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Do(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M15 3.75a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0V5.56l-4.72 4.72a.75.75 0 1 1-1.06-1.06l4.72-4.72h-2.69a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Oo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M15.22 3.22a.75.75 0 0 1 1.06 0L18 4.94l1.72-1.72a.75.75 0 1 1 1.06 1.06L19.06 6l1.72 1.72a.75.75 0 0 1-1.06 1.06L18 7.06l-1.72 1.72a.75.75 0 1 1-1.06-1.06L16.94 6l-1.72-1.72a.75.75 0 0 1 0-1.06ZM1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ro(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Fo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function jo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm14.024-.983a1.125 1.125 0 0 1 0 1.966l-5.603 3.113A1.125 1.125 0 0 1 9 15.113V8.887c0-.857.921-1.4 1.671-.983l5.603 3.113Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function No(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M15 6.75a.75.75 0 0 0-.75.75V18a.75.75 0 0 0 .75.75h.75a.75.75 0 0 0 .75-.75V7.5a.75.75 0 0 0-.75-.75H15ZM20.25 6.75a.75.75 0 0 0-.75.75V18c0 .414.336.75.75.75H21a.75.75 0 0 0 .75-.75V7.5a.75.75 0 0 0-.75-.75h-.75ZM5.055 7.06C3.805 6.347 2.25 7.25 2.25 8.69v8.122c0 1.44 1.555 2.343 2.805 1.628l7.108-4.061c1.26-.72 1.26-2.536 0-3.256L5.055 7.061Z",
                }),
            ]
        )
    );
}
function Uo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function zo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Wo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 5.25a.75.75 0 0 1 .75.75v5.25H18a.75.75 0 0 1 0 1.5h-5.25V18a.75.75 0 0 1-1.5 0v-5.25H6a.75.75 0 0 1 0-1.5h5.25V6a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ko(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function qo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM6.166 5.106a.75.75 0 0 1 0 1.06 8.25 8.25 0 1 0 11.668 0 .75.75 0 1 1 1.06-1.06c3.808 3.807 3.808 9.98 0 13.788-3.807 3.808-9.98 3.808-13.788 0-3.808-3.807-3.808-9.98 0-13.788a.75.75 0 0 1 1.06 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Go(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 2.25a.75.75 0 0 0 0 1.5H3v10.5a3 3 0 0 0 3 3h1.21l-1.172 3.513a.75.75 0 0 0 1.424.474l.329-.987h8.418l.33.987a.75.75 0 0 0 1.422-.474l-1.17-3.513H18a3 3 0 0 0 3-3V3.75h.75a.75.75 0 0 0 0-1.5H2.25Zm6.04 16.5.5-1.5h6.42l.5 1.5H8.29Zm7.46-12a.75.75 0 0 0-1.5 0v6a.75.75 0 0 0 1.5 0v-6Zm-3 2.25a.75.75 0 0 0-1.5 0v3.75a.75.75 0 0 0 1.5 0V9Zm-3 2.25a.75.75 0 0 0-1.5 0v1.5a.75.75 0 0 0 1.5 0v-1.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Jo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 2.25a.75.75 0 0 0 0 1.5H3v10.5a3 3 0 0 0 3 3h1.21l-1.172 3.513a.75.75 0 0 0 1.424.474l.329-.987h8.418l.33.987a.75.75 0 0 0 1.422-.474l-1.17-3.513H18a3 3 0 0 0 3-3V3.75h.75a.75.75 0 0 0 0-1.5H2.25Zm6.54 15h6.42l.5 1.5H8.29l.5-1.5Zm8.085-8.995a.75.75 0 1 0-.75-1.299 12.81 12.81 0 0 0-3.558 3.05L11.03 8.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 1 0 1.06 1.06l2.47-2.47 1.617 1.618a.75.75 0 0 0 1.146-.102 11.312 11.312 0 0 1 3.612-3.321Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Yo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.875 1.5C6.839 1.5 6 2.34 6 3.375v2.99c-.426.053-.851.11-1.274.174-1.454.218-2.476 1.483-2.476 2.917v6.294a3 3 0 0 0 3 3h.27l-.155 1.705A1.875 1.875 0 0 0 7.232 22.5h9.536a1.875 1.875 0 0 0 1.867-2.045l-.155-1.705h.27a3 3 0 0 0 3-3V9.456c0-1.434-1.022-2.7-2.476-2.917A48.716 48.716 0 0 0 18 6.366V3.375c0-1.036-.84-1.875-1.875-1.875h-8.25ZM16.5 6.205v-2.83A.375.375 0 0 0 16.125 3h-8.25a.375.375 0 0 0-.375.375v2.83a49.353 49.353 0 0 1 9 0Zm-.217 8.265c.178.018.317.16.333.337l.526 5.784a.375.375 0 0 1-.374.409H7.232a.375.375 0 0 1-.374-.409l.526-5.784a.373.373 0 0 1 .333-.337 41.741 41.741 0 0 1 8.566 0Zm.967-3.97a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H18a.75.75 0 0 1-.75-.75V10.5ZM15 9.75a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V10.5a.75.75 0 0 0-.75-.75H15Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Xo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M11.25 5.337c0-.355-.186-.676-.401-.959a1.647 1.647 0 0 1-.349-1.003c0-1.036 1.007-1.875 2.25-1.875S15 2.34 15 3.375c0 .369-.128.713-.349 1.003-.215.283-.401.604-.401.959 0 .332.278.598.61.578 1.91-.114 3.79-.342 5.632-.676a.75.75 0 0 1 .878.645 49.17 49.17 0 0 1 .376 5.452.657.657 0 0 1-.66.664c-.354 0-.675-.186-.958-.401a1.647 1.647 0 0 0-1.003-.349c-1.035 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401.31 0 .557.262.534.571a48.774 48.774 0 0 1-.595 4.845.75.75 0 0 1-.61.61c-1.82.317-3.673.533-5.555.642a.58.58 0 0 1-.611-.581c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.035-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959a.641.641 0 0 1-.658.643 49.118 49.118 0 0 1-4.708-.36.75.75 0 0 1-.645-.878c.293-1.614.504-3.257.629-4.924A.53.53 0 0 0 5.337 15c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.036 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.369 0 .713.128 1.003.349.283.215.604.401.959.401a.656.656 0 0 0 .659-.663 47.703 47.703 0 0 0-.31-4.82.75.75 0 0 1 .83-.832c1.343.155 2.703.254 4.077.294a.64.64 0 0 0 .657-.642Z",
                }),
            ]
        )
    );
}
function Qo(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 4.875C3 3.839 3.84 3 4.875 3h4.5c1.036 0 1.875.84 1.875 1.875v4.5c0 1.036-.84 1.875-1.875 1.875h-4.5A1.875 1.875 0 0 1 3 9.375v-4.5ZM4.875 4.5a.375.375 0 0 0-.375.375v4.5c0 .207.168.375.375.375h4.5a.375.375 0 0 0 .375-.375v-4.5a.375.375 0 0 0-.375-.375h-4.5Zm7.875.375c0-1.036.84-1.875 1.875-1.875h4.5C20.16 3 21 3.84 21 4.875v4.5c0 1.036-.84 1.875-1.875 1.875h-4.5a1.875 1.875 0 0 1-1.875-1.875v-4.5Zm1.875-.375a.375.375 0 0 0-.375.375v4.5c0 .207.168.375.375.375h4.5a.375.375 0 0 0 .375-.375v-4.5a.375.375 0 0 0-.375-.375h-4.5ZM6 6.75A.75.75 0 0 1 6.75 6h.75a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-.75A.75.75 0 0 1 6 7.5v-.75Zm9.75 0A.75.75 0 0 1 16.5 6h.75a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-.75a.75.75 0 0 1-.75-.75v-.75ZM3 14.625c0-1.036.84-1.875 1.875-1.875h4.5c1.036 0 1.875.84 1.875 1.875v4.5c0 1.035-.84 1.875-1.875 1.875h-4.5A1.875 1.875 0 0 1 3 19.125v-4.5Zm1.875-.375a.375.375 0 0 0-.375.375v4.5c0 .207.168.375.375.375h4.5a.375.375 0 0 0 .375-.375v-4.5a.375.375 0 0 0-.375-.375h-4.5Zm7.875-.75a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-.75a.75.75 0 0 1-.75-.75v-.75Zm6 0a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-.75a.75.75 0 0 1-.75-.75v-.75ZM6 16.5a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-.75a.75.75 0 0 1-.75-.75v-.75Zm9.75 0a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-.75a.75.75 0 0 1-.75-.75v-.75Zm-3 3a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-.75a.75.75 0 0 1-.75-.75v-.75Zm6 0a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-.75a.75.75 0 0 1-.75-.75v-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ei(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm11.378-3.917c-.89-.777-2.366-.777-3.255 0a.75.75 0 0 1-.988-1.129c1.454-1.272 3.776-1.272 5.23 0 1.513 1.324 1.513 3.518 0 4.842a3.75 3.75 0 0 1-.837.552c-.676.328-1.028.774-1.028 1.152v.75a.75.75 0 0 1-1.5 0v-.75c0-1.279 1.06-2.107 1.875-2.502.182-.088.351-.199.503-.331.83-.727.83-1.857 0-2.584ZM12 18a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ti(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M5.625 3.75a2.625 2.625 0 1 0 0 5.25h12.75a2.625 2.625 0 0 0 0-5.25H5.625ZM3.75 11.25a.75.75 0 0 0 0 1.5h16.5a.75.75 0 0 0 0-1.5H3.75ZM3 15.75a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75ZM3.75 18.75a.75.75 0 0 0 0 1.5h16.5a.75.75 0 0 0 0-1.5H3.75Z",
                }),
            ]
        )
    );
}
function ri(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M20.432 4.103a.75.75 0 0 0-.364-1.456L4.128 6.632l-.2.033C2.498 6.904 1.5 8.158 1.5 9.574v9.176a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V9.574c0-1.416-.997-2.67-2.429-2.909a49.017 49.017 0 0 0-7.255-.658l7.616-1.904Zm-9.585 8.56a.75.75 0 0 1 0 1.06l-.005.006a.75.75 0 0 1-1.06 0l-.006-.006a.75.75 0 0 1 0-1.06l.005-.005a.75.75 0 0 1 1.06 0l.006.005ZM9.781 15.85a.75.75 0 0 0 1.061 0l.005-.005a.75.75 0 0 0 0-1.061l-.005-.005a.75.75 0 0 0-1.06 0l-.006.005a.75.75 0 0 0 0 1.06l.005.006Zm-1.055-1.066a.75.75 0 0 1 0 1.06l-.005.006a.75.75 0 0 1-1.061 0l-.005-.005a.75.75 0 0 1 0-1.06l.005-.006a.75.75 0 0 1 1.06 0l.006.005ZM7.66 13.73a.75.75 0 0 0 1.061 0l.005-.006a.75.75 0 0 0 0-1.06l-.005-.006a.75.75 0 0 0-1.06 0l-.006.006a.75.75 0 0 0 0 1.06l.005.006ZM9.255 9.75a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75V10.5a.75.75 0 0 1 .75-.75h.008Zm3.624 3.28a.75.75 0 0 0 .275-1.025L13.15 12a.75.75 0 0 0-1.025-.275l-.006.004a.75.75 0 0 0-.275 1.024l.004.007a.75.75 0 0 0 1.025.274l.006-.003Zm-1.38 5.126a.75.75 0 0 1-1.024-.275l-.004-.006a.75.75 0 0 1 .275-1.025l.006-.004a.75.75 0 0 1 1.025.275l.004.007a.75.75 0 0 1-.275 1.024l-.006.004Zm.282-6.776a.75.75 0 0 0-.274-1.025l-.007-.003a.75.75 0 0 0-1.024.274l-.004.007a.75.75 0 0 0 .274 1.024l.007.004a.75.75 0 0 0 1.024-.275l.004-.006Zm1.369 5.129a.75.75 0 0 1-1.025.274l-.006-.004a.75.75 0 0 1-.275-1.024l.004-.007a.75.75 0 0 1 1.025-.274l.006.004a.75.75 0 0 1 .275 1.024l-.004.007Zm-.145-1.502a.75.75 0 0 0 .75-.75v-.007a.75.75 0 0 0-.75-.75h-.008a.75.75 0 0 0-.75.75v.007c0 .415.336.75.75.75h.008Zm-3.75 2.243a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75V18a.75.75 0 0 1 .75-.75h.008Zm-2.871-.47a.75.75 0 0 0 .274-1.025l-.003-.006a.75.75 0 0 0-1.025-.275l-.006.004a.75.75 0 0 0-.275 1.024l.004.007a.75.75 0 0 0 1.024.274l.007-.003Zm1.366-5.12a.75.75 0 0 1-1.025-.274l-.004-.006a.75.75 0 0 1 .275-1.025l.006-.004a.75.75 0 0 1 1.025.275l.004.006a.75.75 0 0 1-.275 1.025l-.006.004Zm.281 6.215a.75.75 0 0 0-.275-1.024l-.006-.004a.75.75 0 0 0-1.025.274l-.003.007a.75.75 0 0 0 .274 1.024l.007.004a.75.75 0 0 0 1.024-.274l.004-.007Zm-1.376-5.116a.75.75 0 0 1-1.025.274l-.006-.003a.75.75 0 0 1-.275-1.025l.004-.007a.75.75 0 0 1 1.025-.274l.006.004a.75.75 0 0 1 .275 1.024l-.004.007Zm-1.15 2.248a.75.75 0 0 0 .75-.75v-.007a.75.75 0 0 0-.75-.75h-.008a.75.75 0 0 0-.75.75v.007c0 .415.336.75.75.75h.008ZM17.25 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm1.5 6a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ni(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 1.5c-1.921 0-3.816.111-5.68.327-1.497.174-2.57 1.46-2.57 2.93V21.75a.75.75 0 0 0 1.029.696l3.471-1.388 3.472 1.388a.75.75 0 0 0 .556 0l3.472-1.388 3.471 1.388a.75.75 0 0 0 1.029-.696V4.757c0-1.47-1.073-2.756-2.57-2.93A49.255 49.255 0 0 0 12 1.5Zm3.53 7.28a.75.75 0 0 0-1.06-1.06l-6 6a.75.75 0 1 0 1.06 1.06l6-6ZM8.625 9a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm5.625 3.375a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ai(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 1.5c-1.921 0-3.816.111-5.68.327-1.497.174-2.57 1.46-2.57 2.93V21.75a.75.75 0 0 0 1.029.696l3.471-1.388 3.472 1.388a.75.75 0 0 0 .556 0l3.472-1.388 3.471 1.388a.75.75 0 0 0 1.029-.696V4.757c0-1.47-1.073-2.756-2.57-2.93A49.255 49.255 0 0 0 12 1.5Zm-.97 6.53a.75.75 0 1 0-1.06-1.06L7.72 9.22a.75.75 0 0 0 0 1.06l2.25 2.25a.75.75 0 1 0 1.06-1.06l-.97-.97h3.065a1.875 1.875 0 0 1 0 3.75H12a.75.75 0 0 0 0 1.5h1.125a3.375 3.375 0 1 0 0-6.75h-3.064l.97-.97Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function li(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.5 7.125c0-1.036.84-1.875 1.875-1.875h6c1.036 0 1.875.84 1.875 1.875v3.75c0 1.036-.84 1.875-1.875 1.875h-6A1.875 1.875 0 0 1 1.5 10.875v-3.75Zm12 1.5c0-1.036.84-1.875 1.875-1.875h5.25c1.035 0 1.875.84 1.875 1.875v8.25c0 1.035-.84 1.875-1.875 1.875h-5.25a1.875 1.875 0 0 1-1.875-1.875v-8.25ZM3 16.125c0-1.036.84-1.875 1.875-1.875h5.25c1.036 0 1.875.84 1.875 1.875v2.25c0 1.035-.84 1.875-1.875 1.875h-5.25A1.875 1.875 0 0 1 3 18.375v-2.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function oi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M5.566 4.657A4.505 4.505 0 0 1 6.75 4.5h10.5c.41 0 .806.055 1.183.157A3 3 0 0 0 15.75 3h-7.5a3 3 0 0 0-2.684 1.657ZM2.25 12a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3v-6ZM5.25 7.5c-.41 0-.806.055-1.184.157A3 3 0 0 1 6.75 6h10.5a3 3 0 0 1 2.683 1.657A4.505 4.505 0 0 0 18.75 7.5H5.25Z",
                }),
            ]
        )
    );
}
function ii(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z",
                }),
            ]
        )
    );
}
function ci(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.75 4.5a.75.75 0 0 1 .75-.75h.75c8.284 0 15 6.716 15 15v.75a.75.75 0 0 1-.75.75h-.75a.75.75 0 0 1-.75-.75v-.75C18 11.708 12.292 6 5.25 6H4.5a.75.75 0 0 1-.75-.75V4.5Zm0 6.75a.75.75 0 0 1 .75-.75h.75a8.25 8.25 0 0 1 8.25 8.25v.75a.75.75 0 0 1-.75.75H12a.75.75 0 0 1-.75-.75v-.75a6 6 0 0 0-6-6H4.5a.75.75 0 0 1-.75-.75v-.75Zm0 7.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function si(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25a.75.75 0 0 1 .75.75v.756a49.106 49.106 0 0 1 9.152 1 .75.75 0 0 1-.152 1.485h-1.918l2.474 10.124a.75.75 0 0 1-.375.84A6.723 6.723 0 0 1 18.75 18a6.723 6.723 0 0 1-3.181-.795.75.75 0 0 1-.375-.84l2.474-10.124H12.75v13.28c1.293.076 2.534.343 3.697.776a.75.75 0 0 1-.262 1.453h-8.37a.75.75 0 0 1-.262-1.453c1.162-.433 2.404-.7 3.697-.775V6.24H6.332l2.474 10.124a.75.75 0 0 1-.375.84A6.723 6.723 0 0 1 5.25 18a6.723 6.723 0 0 1-3.181-.795.75.75 0 0 1-.375-.84L4.168 6.241H2.25a.75.75 0 0 1-.152-1.485 49.105 49.105 0 0 1 9.152-1V3a.75.75 0 0 1 .75-.75Zm4.878 13.543 1.872-7.662 1.872 7.662h-3.744Zm-9.756 0L5.25 8.131l-1.872 7.662h3.744Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function di(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M8.128 9.155a3.751 3.751 0 1 1 .713-1.321l1.136.656a.75.75 0 0 1 .222 1.104l-.006.007a.75.75 0 0 1-1.032.157 1.421 1.421 0 0 0-.113-.072l-.92-.531Zm-4.827-3.53a2.25 2.25 0 0 1 3.994 2.063.756.756 0 0 0-.122.23 2.25 2.25 0 0 1-3.872-2.293ZM13.348 8.272a5.073 5.073 0 0 0-3.428 3.57 5.08 5.08 0 0 0-.165 1.202 1.415 1.415 0 0 1-.707 1.201l-.96.554a3.751 3.751 0 1 0 .734 1.309l13.729-7.926a.75.75 0 0 0-.181-1.374l-.803-.215a5.25 5.25 0 0 0-2.894.05l-5.325 1.629Zm-9.223 7.03a2.25 2.25 0 1 0 2.25 3.897 2.25 2.25 0 0 0-2.25-3.897ZM12 12.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M16.372 12.615a.75.75 0 0 1 .75 0l5.43 3.135a.75.75 0 0 1-.182 1.374l-.802.215a5.25 5.25 0 0 1-2.894-.051l-5.147-1.574a.75.75 0 0 1-.156-1.367l3-1.732Z",
                }),
            ]
        )
    );
}
function ui(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M5.507 4.048A3 3 0 0 1 7.785 3h8.43a3 3 0 0 1 2.278 1.048l1.722 2.008A4.533 4.533 0 0 0 19.5 6h-15c-.243 0-.482.02-.715.056l1.722-2.008Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.5 10.5a3 3 0 0 1 3-3h15a3 3 0 1 1 0 6h-15a3 3 0 0 1-3-3Zm15 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm2.25.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM4.5 15a3 3 0 1 0 0 6h15a3 3 0 1 0 0-6h-15Zm11.25 3.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM19.5 18a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function hi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M4.08 5.227A3 3 0 0 1 6.979 3H17.02a3 3 0 0 1 2.9 2.227l2.113 7.926A5.228 5.228 0 0 0 18.75 12H5.25a5.228 5.228 0 0 0-3.284 1.153L4.08 5.227Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.25 13.5a3.75 3.75 0 1 0 0 7.5h13.5a3.75 3.75 0 1 0 0-7.5H5.25Zm10.5 4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm3.75-.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function fi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M15.75 4.5a3 3 0 1 1 .825 2.066l-8.421 4.679a3.002 3.002 0 0 1 0 1.51l8.421 4.679a3 3 0 1 1-.729 1.31l-8.421-4.678a3 3 0 1 1 0-4.132l8.421-4.679a3 3 0 0 1-.096-.755Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function vi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08Zm3.094 8.016a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function pi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M11.484 2.17a.75.75 0 0 1 1.032 0 11.209 11.209 0 0 0 7.877 3.08.75.75 0 0 1 .722.515 12.74 12.74 0 0 1 .635 3.985c0 5.942-4.064 10.933-9.563 12.348a.749.749 0 0 1-.374 0C6.314 20.683 2.25 15.692 2.25 9.75c0-1.39.223-2.73.635-3.985a.75.75 0 0 1 .722-.516l.143.001c2.996 0 5.718-1.17 7.734-3.08ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75ZM12 15a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75v-.008a.75.75 0 0 0-.75-.75H12Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function wi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 0 0 4.25 22.5h15.5a1.875 1.875 0 0 0 1.865-2.071l-1.263-12a1.875 1.875 0 0 0-1.865-1.679H16.5V6a4.5 4.5 0 1 0-9 0ZM12 3a3 3 0 0 0-3 3v.75h6V6a3 3 0 0 0-3-3Zm-3 8.25a3 3 0 1 0 6 0v-.75a.75.75 0 0 1 1.5 0v.75a4.5 4.5 0 1 1-9 0v-.75a.75.75 0 0 1 1.5 0v.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function gi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z",
                }),
            ]
        )
    );
}
function mi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.47 2.47a.75.75 0 0 1 1.06 0l8.407 8.407a1.125 1.125 0 0 1 1.186 1.186l1.462 1.461a3.001 3.001 0 0 0-.464-3.645.75.75 0 1 1 1.061-1.061 4.501 4.501 0 0 1 .486 5.79l1.072 1.072a6.001 6.001 0 0 0-.497-7.923.75.75 0 0 1 1.06-1.06 7.501 7.501 0 0 1 .505 10.05l1.064 1.065a9 9 0 0 0-.508-12.176.75.75 0 0 1 1.06-1.06c3.923 3.922 4.093 10.175.512 14.3l1.594 1.594a.75.75 0 1 1-1.06 1.06l-2.106-2.105-2.121-2.122h-.001l-4.705-4.706a.747.747 0 0 1-.127-.126L2.47 3.53a.75.75 0 0 1 0-1.061Zm1.189 4.422a.75.75 0 0 1 .326 1.01 9.004 9.004 0 0 0 1.651 10.462.75.75 0 1 1-1.06 1.06C1.27 16.12.63 11.165 2.648 7.219a.75.75 0 0 1 1.01-.326ZM5.84 9.134a.75.75 0 0 1 .472.95 6 6 0 0 0 1.444 6.159.75.75 0 0 1-1.06 1.06A7.5 7.5 0 0 1 4.89 9.606a.75.75 0 0 1 .95-.472Zm2.341 2.653a.75.75 0 0 1 .848.638c.088.62.37 1.218.849 1.696a.75.75 0 0 1-1.061 1.061 4.483 4.483 0 0 1-1.273-2.546.75.75 0 0 1 .637-.848Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function xi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.636 4.575a.75.75 0 0 1 0 1.061 9 9 0 0 0 0 12.728.75.75 0 1 1-1.06 1.06c-4.101-4.1-4.101-10.748 0-14.849a.75.75 0 0 1 1.06 0Zm12.728 0a.75.75 0 0 1 1.06 0c4.101 4.1 4.101 10.75 0 14.85a.75.75 0 1 1-1.06-1.061 9 9 0 0 0 0-12.728.75.75 0 0 1 0-1.06ZM7.757 6.697a.75.75 0 0 1 0 1.06 6 6 0 0 0 0 8.486.75.75 0 0 1-1.06 1.06 7.5 7.5 0 0 1 0-10.606.75.75 0 0 1 1.06 0Zm8.486 0a.75.75 0 0 1 1.06 0 7.5 7.5 0 0 1 0 10.606.75.75 0 0 1-1.06-1.06 6 6 0 0 0 0-8.486.75.75 0 0 1 0-1.06ZM9.879 8.818a.75.75 0 0 1 0 1.06 3 3 0 0 0 0 4.243.75.75 0 1 1-1.061 1.061 4.5 4.5 0 0 1 0-6.364.75.75 0 0 1 1.06 0Zm4.242 0a.75.75 0 0 1 1.061 0 4.5 4.5 0 0 1 0 6.364.75.75 0 0 1-1.06-1.06 3 3 0 0 0 0-4.243.75.75 0 0 1 0-1.061ZM10.875 12a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function _i(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M15.256 3.042a.75.75 0 0 1 .449.962l-6 16.5a.75.75 0 1 1-1.41-.513l6-16.5a.75.75 0 0 1 .961-.449Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Zi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5ZM18 1.5a.75.75 0 0 1 .728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a2.625 2.625 0 0 0-1.91-1.91l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a2.625 2.625 0 0 0 1.91-1.91l.258-1.036A.75.75 0 0 1 18 1.5ZM16.5 15a.75.75 0 0 1 .712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 0 1 0 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 0 1-1.422 0l-.395-1.183a1.5 1.5 0 0 0-.948-.948l-1.183-.395a.75.75 0 0 1 0-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0 1 16.5 15Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Mi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06ZM18.584 5.106a.75.75 0 0 1 1.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 0 1-1.06-1.06 8.25 8.25 0 0 0 0-11.668.75.75 0 0 1 0-1.06Z",
                }),
                a("path", {
                    d: "M15.932 7.757a.75.75 0 0 1 1.061 0 6 6 0 0 1 0 8.486.75.75 0 0 1-1.06-1.061 4.5 4.5 0 0 0 0-6.364.75.75 0 0 1 0-1.06Z",
                }),
            ]
        )
    );
}
function bi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06ZM17.78 9.22a.75.75 0 1 0-1.06 1.06L18.44 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06l1.72-1.72 1.72 1.72a.75.75 0 1 0 1.06-1.06L20.56 12l1.72-1.72a.75.75 0 1 0-1.06-1.06l-1.72 1.72-1.72-1.72Z",
                }),
            ]
        )
    );
}
function Ci(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M16.5 6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7.5a3 3 0 0 0 3 3v-6A4.5 4.5 0 0 1 10.5 6h6Z",
                }),
                a("path", {
                    d: "M18 7.5a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3h-7.5a3 3 0 0 1-3-3v-7.5a3 3 0 0 1 3-3H18Z",
                }),
            ]
        )
    );
}
function Ai(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M11.644 1.59a.75.75 0 0 1 .712 0l9.75 5.25a.75.75 0 0 1 0 1.32l-9.75 5.25a.75.75 0 0 1-.712 0l-9.75-5.25a.75.75 0 0 1 0-1.32l9.75-5.25Z",
                }),
                a("path", {
                    d: "m3.265 10.602 7.668 4.129a2.25 2.25 0 0 0 2.134 0l7.668-4.13 1.37.739a.75.75 0 0 1 0 1.32l-9.75 5.25a.75.75 0 0 1-.71 0l-9.75-5.25a.75.75 0 0 1 0-1.32l1.37-.738Z",
                }),
                a("path", {
                    d: "m10.933 19.231-7.668-4.13-1.37.739a.75.75 0 0 0 0 1.32l9.75 5.25c.221.12.489.12.71 0l9.75-5.25a.75.75 0 0 0 0-1.32l-1.37-.738-7.668 4.13a2.25 2.25 0 0 1-2.134-.001Z",
                }),
            ]
        )
    );
}
function yi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3 6a3 3 0 0 1 3-3h2.25a3 3 0 0 1 3 3v2.25a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Zm9.75 0a3 3 0 0 1 3-3H18a3 3 0 0 1 3 3v2.25a3 3 0 0 1-3 3h-2.25a3 3 0 0 1-3-3V6ZM3 15.75a3 3 0 0 1 3-3h2.25a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-2.25Zm9.75 0a3 3 0 0 1 3-3H18a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3h-2.25a3 3 0 0 1-3-3v-2.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Hi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M6 3a3 3 0 0 0-3 3v2.25a3 3 0 0 0 3 3h2.25a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H6ZM15.75 3a3 3 0 0 0-3 3v2.25a3 3 0 0 0 3 3H18a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3h-2.25ZM6 12.75a3 3 0 0 0-3 3V18a3 3 0 0 0 3 3h2.25a3 3 0 0 0 3-3v-2.25a3 3 0 0 0-3-3H6ZM17.625 13.5a.75.75 0 0 0-1.5 0v2.625H13.5a.75.75 0 0 0 0 1.5h2.625v2.625a.75.75 0 0 0 1.5 0v-2.625h2.625a.75.75 0 0 0 0-1.5h-2.625V13.5Z",
                }),
            ]
        )
    );
}
function $i(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ii(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm6-2.438c0-.724.588-1.312 1.313-1.312h4.874c.725 0 1.313.588 1.313 1.313v4.874c0 .725-.588 1.313-1.313 1.313H9.564a1.312 1.312 0 0 1-1.313-1.313V9.564Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Vi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M4.5 7.5a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Bi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M9.657 4.728c-1.086.385-1.766 1.057-1.979 1.85-.214.8.046 1.733.81 2.616.746.862 1.93 1.612 3.388 2.003.07.019.14.037.21.053h8.163a.75.75 0 0 1 0 1.5h-8.24a.66.66 0 0 1-.02 0H3.75a.75.75 0 0 1 0-1.5h4.78a7.108 7.108 0 0 1-1.175-1.074C6.372 9.042 5.849 7.61 6.229 6.19c.377-1.408 1.528-2.38 2.927-2.876 1.402-.497 3.127-.55 4.855-.086A8.937 8.937 0 0 1 16.94 4.6a.75.75 0 0 1-.881 1.215 7.437 7.437 0 0 0-2.436-1.14c-1.473-.394-2.885-.331-3.966.052Zm6.533 9.632a.75.75 0 0 1 1.03.25c.592.974.846 2.094.55 3.2-.378 1.408-1.529 2.38-2.927 2.876-1.402.497-3.127.55-4.855.087-1.712-.46-3.168-1.354-4.134-2.47a.75.75 0 0 1 1.134-.982c.746.862 1.93 1.612 3.388 2.003 1.473.394 2.884.331 3.966-.052 1.085-.384 1.766-1.056 1.978-1.85.169-.628.046-1.33-.381-2.032a.75.75 0 0 1 .25-1.03Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Si(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 1 0-1.061 1.06l1.59 1.591ZM12 18a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25A.75.75 0 0 1 12 18ZM7.758 17.303a.75.75 0 0 0-1.061-1.06l-1.591 1.59a.75.75 0 0 0 1.06 1.061l1.591-1.59ZM6 12a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h2.25A.75.75 0 0 1 6 12ZM6.697 7.757a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591Z",
                }),
            ]
        )
    );
}
function Li(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 4.125c0-1.036.84-1.875 1.875-1.875h5.25c1.036 0 1.875.84 1.875 1.875V17.25a4.5 4.5 0 1 1-9 0V4.125Zm4.5 14.25a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M10.719 21.75h9.156c1.036 0 1.875-.84 1.875-1.875v-5.25c0-1.036-.84-1.875-1.875-1.875h-.14l-8.742 8.743c-.09.089-.18.175-.274.257ZM12.738 17.625l6.474-6.474a1.875 1.875 0 0 0 0-2.651L15.5 4.787a1.875 1.875 0 0 0-2.651 0l-.1.099V17.25c0 .126-.003.251-.01.375Z",
                }),
            ]
        )
    );
}
function Ti(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.5 5.625c0-1.036.84-1.875 1.875-1.875h17.25c1.035 0 1.875.84 1.875 1.875v12.75c0 1.035-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 0 1 1.5 18.375V5.625ZM21 9.375A.375.375 0 0 0 20.625 9h-7.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h7.5a.375.375 0 0 0 .375-.375v-1.5Zm0 3.75a.375.375 0 0 0-.375-.375h-7.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h7.5a.375.375 0 0 0 .375-.375v-1.5Zm0 3.75a.375.375 0 0 0-.375-.375h-7.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h7.5a.375.375 0 0 0 .375-.375v-1.5ZM10.875 18.75a.375.375 0 0 0 .375-.375v-1.5a.375.375 0 0 0-.375-.375h-7.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h7.5ZM3.375 15h7.5a.375.375 0 0 0 .375-.375v-1.5a.375.375 0 0 0-.375-.375h-7.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375Zm0-3.75h7.5a.375.375 0 0 0 .375-.375v-1.5A.375.375 0 0 0 10.875 9h-7.5A.375.375 0 0 0 3 9.375v1.5c0 .207.168.375.375.375Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Pi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.25 2.25a3 3 0 0 0-3 3v4.318a3 3 0 0 0 .879 2.121l9.58 9.581c.92.92 2.39 1.186 3.548.428a18.849 18.849 0 0 0 5.441-5.44c.758-1.16.492-2.629-.428-3.548l-9.58-9.581a3 3 0 0 0-2.122-.879H5.25ZM6.375 7.5a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ei(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.5 6.375c0-1.036.84-1.875 1.875-1.875h17.25c1.035 0 1.875.84 1.875 1.875v3.026a.75.75 0 0 1-.375.65 2.249 2.249 0 0 0 0 3.898.75.75 0 0 1 .375.65v3.026c0 1.035-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 0 1 1.5 17.625v-3.026a.75.75 0 0 1 .374-.65 2.249 2.249 0 0 0 0-3.898.75.75 0 0 1-.374-.65V6.375Zm15-1.125a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-1.5 0V6a.75.75 0 0 1 .75-.75Zm.75 4.5a.75.75 0 0 0-1.5 0v.75a.75.75 0 0 0 1.5 0v-.75Zm-.75 3a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-1.5 0v-.75a.75.75 0 0 1 .75-.75Zm.75 4.5a.75.75 0 0 0-1.5 0V18a.75.75 0 0 0 1.5 0v-.75ZM6 12a.75.75 0 0 1 .75-.75H12a.75.75 0 0 1 0 1.5H6.75A.75.75 0 0 1 6 12Zm.75 2.25a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ki(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Di(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 0 0-.584.859 6.753 6.753 0 0 0 6.138 5.6 6.73 6.73 0 0 0 2.743 1.346A6.707 6.707 0 0 1 9.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 0 0-2.25 2.25c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 0 1-1.112-3.173 6.73 6.73 0 0 0 2.743-1.347 6.753 6.753 0 0 0 6.139-5.6.75.75 0 0 0-.585-.858 47.077 47.077 0 0 0-3.07-.543V2.62a.75.75 0 0 0-.658-.744 49.22 49.22 0 0 0-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 0 0-.657.744Zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 0 1 3.16 5.337a45.6 45.6 0 0 1 2.006-.343v.256Zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 0 1-2.863 3.207 6.72 6.72 0 0 0 .857-3.294Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Oi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h12V6.375c0-1.036-.84-1.875-1.875-1.875h-8.25ZM13.5 15h-12v2.625c0 1.035.84 1.875 1.875 1.875h.375a3 3 0 1 1 6 0h3a.75.75 0 0 0 .75-.75V15Z",
                }),
                a("path", {
                    d: "M8.25 19.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0ZM15.75 6.75a.75.75 0 0 0-.75.75v11.25c0 .087.015.17.042.248a3 3 0 0 1 5.958.464c.853-.175 1.522-.935 1.464-1.883a18.659 18.659 0 0 0-3.732-10.104 1.837 1.837 0 0 0-1.47-.725H15.75Z",
                }),
                a("path", {
                    d: "M19.5 19.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z",
                }),
            ]
        )
    );
}
function Ri(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", { d: "M19.5 6h-15v9h15V6Z" }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M3.375 3C2.339 3 1.5 3.84 1.5 4.875v11.25C1.5 17.16 2.34 18 3.375 18H9.75v1.5H6A.75.75 0 0 0 6 21h12a.75.75 0 0 0 0-1.5h-3.75V18h6.375c1.035 0 1.875-.84 1.875-1.875V4.875C22.5 3.839 21.66 3 20.625 3H3.375Zm0 13.5h17.25a.375.375 0 0 0 .375-.375V4.875a.375.375 0 0 0-.375-.375H3.375A.375.375 0 0 0 3 4.875v11.25c0 .207.168.375.375.375Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Fi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.995 2.994a.75.75 0 0 1 .75.75v7.5a5.25 5.25 0 1 0 10.5 0v-7.5a.75.75 0 0 1 1.5 0v7.5a6.75 6.75 0 1 1-13.5 0v-7.5a.75.75 0 0 1 .75-.75Zm-3 17.252a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5h-16.5a.75.75 0 0 1-.75-.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ji(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ni(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "M5.082 14.254a8.287 8.287 0 0 0-1.308 5.135 9.687 9.687 0 0 1-1.764-.44l-.115-.04a.563.563 0 0 1-.373-.487l-.01-.121a3.75 3.75 0 0 1 3.57-4.047ZM20.226 19.389a8.287 8.287 0 0 0-1.308-5.135 3.75 3.75 0 0 1 3.57 4.047l-.01.121a.563.563 0 0 1-.373.486l-.115.04c-.567.2-1.156.349-1.764.441Z",
                }),
            ]
        )
    );
}
function Ui(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M10.375 2.25a4.125 4.125 0 1 0 0 8.25 4.125 4.125 0 0 0 0-8.25ZM10.375 12a7.125 7.125 0 0 0-7.124 7.247.75.75 0 0 0 .363.63 13.067 13.067 0 0 0 6.761 1.873c2.472 0 4.786-.684 6.76-1.873a.75.75 0 0 0 .364-.63l.001-.12v-.002A7.125 7.125 0 0 0 10.375 12ZM16 9.75a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5h-6Z",
                }),
            ]
        )
    );
}
function zi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M5.25 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM2.25 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM18.75 7.5a.75.75 0 0 0-1.5 0v2.25H15a.75.75 0 0 0 0 1.5h2.25v2.25a.75.75 0 0 0 1.5 0v-2.25H21a.75.75 0 0 0 0-1.5h-2.25V7.5Z",
                }),
            ]
        )
    );
}
function Wi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Ki(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1-.233.96 10.088 10.088 0 0 0 5.06-1.01.75.75 0 0 0 .42-.643 4.875 4.875 0 0 0-6.957-4.611 8.586 8.586 0 0 1 1.71 5.157v.003Z",
                }),
            ]
        )
    );
}
function qi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M19.253 2.292a.75.75 0 0 1 .955.461A28.123 28.123 0 0 1 21.75 12c0 3.266-.547 6.388-1.542 9.247a.75.75 0 1 1-1.416-.494c.94-2.7 1.458-5.654 1.458-8.753s-.519-6.054-1.458-8.754a.75.75 0 0 1 .461-.954Zm-14.227.013a.75.75 0 0 1 .414.976A23.183 23.183 0 0 0 3.75 12c0 3.085.6 6.027 1.69 8.718a.75.75 0 0 1-1.39.563c-1.161-2.867-1.8-6-1.8-9.281 0-3.28.639-6.414 1.8-9.281a.75.75 0 0 1 .976-.414Zm4.275 5.052a1.5 1.5 0 0 1 2.21.803l.716 2.148L13.6 8.246a2.438 2.438 0 0 1 2.978-.892l.213.09a.75.75 0 1 1-.584 1.381l-.214-.09a.937.937 0 0 0-1.145.343l-2.021 3.033 1.084 3.255 1.445-.89a.75.75 0 1 1 .786 1.278l-1.444.889a1.5 1.5 0 0 1-2.21-.803l-.716-2.148-1.374 2.062a2.437 2.437 0 0 1-2.978.892l-.213-.09a.75.75 0 0 1 .584-1.381l.214.09a.938.938 0 0 0 1.145-.344l2.021-3.032-1.084-3.255-1.445.89a.75.75 0 1 1-.786-1.278l1.444-.89Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function Gi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M.97 3.97a.75.75 0 0 1 1.06 0l15 15a.75.75 0 1 1-1.06 1.06l-15-15a.75.75 0 0 1 0-1.06ZM17.25 16.06l2.69 2.69c.944.945 2.56.276 2.56-1.06V6.31c0-1.336-1.616-2.005-2.56-1.06l-2.69 2.69v8.12ZM15.75 7.5v8.068L4.682 4.5h8.068a3 3 0 0 1 3 3ZM1.5 16.5V7.682l11.773 11.773c-.17.03-.345.045-.523.045H4.5a3 3 0 0 1-3-3Z",
                }),
            ]
        )
    );
}
function Ji(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M4.5 4.5a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h8.25a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3H4.5ZM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06Z",
                }),
            ]
        )
    );
}
function Yi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M15 3.75H9v16.5h6V3.75ZM16.5 20.25h3.375c1.035 0 1.875-.84 1.875-1.875V5.625c0-1.036-.84-1.875-1.875-1.875H16.5v16.5ZM4.125 3.75H7.5v16.5H4.125a1.875 1.875 0 0 1-1.875-1.875V5.625c0-1.036.84-1.875 1.875-1.875Z",
                }),
            ]
        )
    );
}
function Xi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M6 3a3 3 0 0 0-3 3v1.5a.75.75 0 0 0 1.5 0V6A1.5 1.5 0 0 1 6 4.5h1.5a.75.75 0 0 0 0-1.5H6ZM16.5 3a.75.75 0 0 0 0 1.5H18A1.5 1.5 0 0 1 19.5 6v1.5a.75.75 0 0 0 1.5 0V6a3 3 0 0 0-3-3h-1.5ZM12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5ZM4.5 16.5a.75.75 0 0 0-1.5 0V18a3 3 0 0 0 3 3h1.5a.75.75 0 0 0 0-1.5H6A1.5 1.5 0 0 1 4.5 18v-1.5ZM21 16.5a.75.75 0 0 0-1.5 0V18a1.5 1.5 0 0 1-1.5 1.5h-1.5a.75.75 0 0 0 0 1.5H18a3 3 0 0 0 3-3v-1.5Z",
                }),
            ]
        )
    );
}
function Qi(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    d: "M2.273 5.625A4.483 4.483 0 0 1 5.25 4.5h13.5c1.141 0 2.183.425 2.977 1.125A3 3 0 0 0 18.75 3H5.25a3 3 0 0 0-2.977 2.625ZM2.273 8.625A4.483 4.483 0 0 1 5.25 7.5h13.5c1.141 0 2.183.425 2.977 1.125A3 3 0 0 0 18.75 6H5.25a3 3 0 0 0-2.977 2.625ZM5.25 9a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h13.5a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3H15a.75.75 0 0 0-.75.75 2.25 2.25 0 0 1-4.5 0A.75.75 0 0 0 9 9H5.25Z",
                }),
            ]
        )
    );
}
function ec(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M1.371 8.143c5.858-5.857 15.356-5.857 21.213 0a.75.75 0 0 1 0 1.061l-.53.53a.75.75 0 0 1-1.06 0c-4.98-4.979-13.053-4.979-18.032 0a.75.75 0 0 1-1.06 0l-.53-.53a.75.75 0 0 1 0-1.06Zm3.182 3.182c4.1-4.1 10.749-4.1 14.85 0a.75.75 0 0 1 0 1.061l-.53.53a.75.75 0 0 1-1.062 0 8.25 8.25 0 0 0-11.667 0 .75.75 0 0 1-1.06 0l-.53-.53a.75.75 0 0 1 0-1.06Zm3.204 3.182a6 6 0 0 1 8.486 0 .75.75 0 0 1 0 1.061l-.53.53a.75.75 0 0 1-1.061 0 3.75 3.75 0 0 0-5.304 0 .75.75 0 0 1-1.06 0l-.53-.53a.75.75 0 0 1 0-1.06Zm3.182 3.182a1.5 1.5 0 0 1 2.122 0 .75.75 0 0 1 0 1.061l-.53.53a.75.75 0 0 1-1.061 0l-.53-.53a.75.75 0 0 1 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function tc(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M2.25 6a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V6Zm18 3H3.75v9a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5V9Zm-15-3.75A.75.75 0 0 0 4.5 6v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V6a.75.75 0 0 0-.75-.75H5.25Zm1.5.75a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V6Zm3-.75A.75.75 0 0 0 9 6v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V6a.75.75 0 0 0-.75-.75H9.75Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function rc(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 6.75a5.25 5.25 0 0 1 6.775-5.025.75.75 0 0 1 .313 1.248l-3.32 3.319c.063.475.276.934.641 1.299.365.365.824.578 1.3.64l3.318-3.319a.75.75 0 0 1 1.248.313 5.25 5.25 0 0 1-5.472 6.756c-1.018-.086-1.87.1-2.309.634L7.344 21.3A3.298 3.298 0 1 1 2.7 16.657l8.684-7.151c.533-.44.72-1.291.634-2.309A5.342 5.342 0 0 1 12 6.75ZM4.117 19.125a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Z",
                    "clip-rule": "evenodd",
                }),
                a("path", {
                    d: "m10.076 8.64-2.201-2.2V4.874a.75.75 0 0 0-.364-.643l-3.75-2.25a.75.75 0 0 0-.916.113l-.75.75a.75.75 0 0 0-.113.916l2.25 3.75a.75.75 0 0 0 .643.364h1.564l2.062 2.062 1.575-1.297Z",
                }),
                a("path", {
                    "fill-rule": "evenodd",
                    d: "m12.556 17.329 4.183 4.182a3.375 3.375 0 0 0 4.773-4.773l-3.306-3.305a6.803 6.803 0 0 1-1.53.043c-.394-.034-.682-.006-.867.042a.589.589 0 0 0-.167.063l-3.086 3.748Zm3.414-1.36a.75.75 0 0 1 1.06 0l1.875 1.876a.75.75 0 1 1-1.06 1.06L15.97 17.03a.75.75 0 0 1 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function nc(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 6.75a5.25 5.25 0 0 1 6.775-5.025.75.75 0 0 1 .313 1.248l-3.32 3.319c.063.475.276.934.641 1.299.365.365.824.578 1.3.64l3.318-3.319a.75.75 0 0 1 1.248.313 5.25 5.25 0 0 1-5.472 6.756c-1.018-.086-1.87.1-2.309.634L7.344 21.3A3.298 3.298 0 1 1 2.7 16.657l8.684-7.151c.533-.44.72-1.291.634-2.309A5.342 5.342 0 0 1 12 6.75ZM4.117 19.125a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function ac(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
function lc(e, t) {
    return (
        i(),
        c(
            "svg",
            {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
            },
            [
                a("path", {
                    "fill-rule": "evenodd",
                    d: "M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z",
                    "clip-rule": "evenodd",
                }),
            ]
        )
    );
}
const oc = Object.freeze(
        Object.defineProperty(
            {
                __proto__: null,
                AcademicCapIcon: cn,
                AdjustmentsHorizontalIcon: sn,
                AdjustmentsVerticalIcon: dn,
                ArchiveBoxArrowDownIcon: un,
                ArchiveBoxIcon: fn,
                ArchiveBoxXMarkIcon: hn,
                ArrowDownCircleIcon: vn,
                ArrowDownIcon: _n,
                ArrowDownLeftIcon: pn,
                ArrowDownOnSquareIcon: gn,
                ArrowDownOnSquareStackIcon: wn,
                ArrowDownRightIcon: mn,
                ArrowDownTrayIcon: xn,
                ArrowLeftCircleIcon: Zn,
                ArrowLeftEndOnRectangleIcon: Mn,
                ArrowLeftIcon: An,
                ArrowLeftOnRectangleIcon: bn,
                ArrowLeftStartOnRectangleIcon: Cn,
                ArrowLongDownIcon: yn,
                ArrowLongLeftIcon: Hn,
                ArrowLongRightIcon: $n,
                ArrowLongUpIcon: In,
                ArrowPathIcon: Bn,
                ArrowPathRoundedSquareIcon: Vn,
                ArrowRightCircleIcon: Sn,
                ArrowRightEndOnRectangleIcon: Ln,
                ArrowRightIcon: En,
                ArrowRightOnRectangleIcon: Tn,
                ArrowRightStartOnRectangleIcon: Pn,
                ArrowSmallDownIcon: kn,
                ArrowSmallLeftIcon: Dn,
                ArrowSmallRightIcon: On,
                ArrowSmallUpIcon: Rn,
                ArrowTopRightOnSquareIcon: Fn,
                ArrowTrendingDownIcon: jn,
                ArrowTrendingUpIcon: Nn,
                ArrowTurnDownLeftIcon: Un,
                ArrowTurnDownRightIcon: zn,
                ArrowTurnLeftDownIcon: Wn,
                ArrowTurnLeftUpIcon: Kn,
                ArrowTurnRightDownIcon: qn,
                ArrowTurnRightUpIcon: Gn,
                ArrowTurnUpLeftIcon: Jn,
                ArrowTurnUpRightIcon: Yn,
                ArrowUpCircleIcon: Xn,
                ArrowUpIcon: aa,
                ArrowUpLeftIcon: Qn,
                ArrowUpOnSquareIcon: ta,
                ArrowUpOnSquareStackIcon: ea,
                ArrowUpRightIcon: ra,
                ArrowUpTrayIcon: na,
                ArrowUturnDownIcon: la,
                ArrowUturnLeftIcon: oa,
                ArrowUturnRightIcon: ia,
                ArrowUturnUpIcon: ca,
                ArrowsPointingInIcon: sa,
                ArrowsPointingOutIcon: da,
                ArrowsRightLeftIcon: ua,
                ArrowsUpDownIcon: ha,
                AtSymbolIcon: fa,
                BackspaceIcon: va,
                BackwardIcon: pa,
                BanknotesIcon: wa,
                Bars2Icon: ga,
                Bars3BottomLeftIcon: ma,
                Bars3BottomRightIcon: xa,
                Bars3CenterLeftIcon: _a,
                Bars3Icon: Mt,
                Bars4Icon: Za,
                BarsArrowDownIcon: Ma,
                BarsArrowUpIcon: ba,
                Battery0Icon: Ca,
                Battery100Icon: Aa,
                Battery50Icon: ya,
                BeakerIcon: Ha,
                BellAlertIcon: $a,
                BellIcon: Ba,
                BellSlashIcon: Ia,
                BellSnoozeIcon: Va,
                BoldIcon: Sa,
                BoltIcon: Ta,
                BoltSlashIcon: La,
                BookOpenIcon: Pa,
                BookmarkIcon: Da,
                BookmarkSlashIcon: Ea,
                BookmarkSquareIcon: ka,
                BriefcaseIcon: Oa,
                BugAntIcon: Ra,
                BuildingLibraryIcon: Fa,
                BuildingOffice2Icon: ja,
                BuildingOfficeIcon: Na,
                BuildingStorefrontIcon: Ua,
                CakeIcon: za,
                CalculatorIcon: Wa,
                CalendarDateRangeIcon: Ka,
                CalendarDaysIcon: qa,
                CalendarIcon: Ga,
                CameraIcon: Ja,
                ChartBarIcon: Xa,
                ChartBarSquareIcon: Ya,
                ChartPieIcon: Qa,
                ChatBubbleBottomCenterIcon: tl,
                ChatBubbleBottomCenterTextIcon: el,
                ChatBubbleLeftEllipsisIcon: rl,
                ChatBubbleLeftIcon: al,
                ChatBubbleLeftRightIcon: nl,
                ChatBubbleOvalLeftEllipsisIcon: ll,
                ChatBubbleOvalLeftIcon: ol,
                CheckBadgeIcon: il,
                CheckCircleIcon: cl,
                CheckIcon: sl,
                ChevronDoubleDownIcon: bt,
                ChevronDoubleLeftIcon: dl,
                ChevronDoubleRightIcon: ul,
                ChevronDoubleUpIcon: hl,
                ChevronDownIcon: fl,
                ChevronLeftIcon: vl,
                ChevronRightIcon: pl,
                ChevronUpDownIcon: wl,
                ChevronUpIcon: gl,
                CircleStackIcon: ml,
                ClipboardDocumentCheckIcon: xl,
                ClipboardDocumentIcon: Zl,
                ClipboardDocumentListIcon: _l,
                ClipboardIcon: Ml,
                ClockIcon: bl,
                CloudArrowDownIcon: Cl,
                CloudArrowUpIcon: Al,
                CloudIcon: yl,
                CodeBracketIcon: $l,
                CodeBracketSquareIcon: Hl,
                Cog6ToothIcon: Il,
                Cog8ToothIcon: Vl,
                CogIcon: Bl,
                CommandLineIcon: Sl,
                ComputerDesktopIcon: Ll,
                CpuChipIcon: Tl,
                CreditCardIcon: Pl,
                CubeIcon: kl,
                CubeTransparentIcon: El,
                CurrencyBangladeshiIcon: Dl,
                CurrencyDollarIcon: Ol,
                CurrencyEuroIcon: Rl,
                CurrencyPoundIcon: Fl,
                CurrencyRupeeIcon: jl,
                CurrencyYenIcon: Nl,
                CursorArrowRaysIcon: Ul,
                CursorArrowRippleIcon: zl,
                DevicePhoneMobileIcon: Wl,
                DeviceTabletIcon: Kl,
                DivideIcon: ql,
                DocumentArrowDownIcon: Gl,
                DocumentArrowUpIcon: Jl,
                DocumentChartBarIcon: Yl,
                DocumentCheckIcon: Xl,
                DocumentCurrencyBangladeshiIcon: Ql,
                DocumentCurrencyDollarIcon: e3,
                DocumentCurrencyEuroIcon: t3,
                DocumentCurrencyPoundIcon: r3,
                DocumentCurrencyRupeeIcon: n3,
                DocumentCurrencyYenIcon: a3,
                DocumentDuplicateIcon: l3,
                DocumentIcon: d3,
                DocumentMagnifyingGlassIcon: o3,
                DocumentMinusIcon: i3,
                DocumentPlusIcon: c3,
                DocumentTextIcon: s3,
                EllipsisHorizontalCircleIcon: u3,
                EllipsisHorizontalIcon: h3,
                EllipsisVerticalIcon: f3,
                EnvelopeIcon: p3,
                EnvelopeOpenIcon: v3,
                EqualsIcon: w3,
                ExclamationCircleIcon: g3,
                ExclamationTriangleIcon: m3,
                EyeDropperIcon: x3,
                EyeIcon: Z3,
                EyeSlashIcon: _3,
                FaceFrownIcon: M3,
                FaceSmileIcon: b3,
                FilmIcon: C3,
                FingerPrintIcon: A3,
                FireIcon: y3,
                FlagIcon: H3,
                FolderArrowDownIcon: $3,
                FolderIcon: S3,
                FolderMinusIcon: I3,
                FolderOpenIcon: V3,
                FolderPlusIcon: B3,
                ForwardIcon: L3,
                FunnelIcon: T3,
                GifIcon: P3,
                GiftIcon: k3,
                GiftTopIcon: E3,
                GlobeAltIcon: D3,
                GlobeAmericasIcon: O3,
                GlobeAsiaAustraliaIcon: R3,
                GlobeEuropeAfricaIcon: F3,
                H1Icon: j3,
                H2Icon: N3,
                H3Icon: U3,
                HandRaisedIcon: z3,
                HandThumbDownIcon: W3,
                HandThumbUpIcon: K3,
                HashtagIcon: q3,
                HeartIcon: G3,
                HomeIcon: Y3,
                HomeModernIcon: J3,
                IdentificationIcon: X3,
                InboxArrowDownIcon: Q3,
                InboxIcon: to,
                InboxStackIcon: eo,
                InformationCircleIcon: Ct,
                ItalicIcon: ro,
                KeyIcon: no,
                LanguageIcon: ao,
                LifebuoyIcon: lo,
                LightBulbIcon: oo,
                LinkIcon: co,
                LinkSlashIcon: io,
                ListBulletIcon: so,
                LockClosedIcon: uo,
                LockOpenIcon: ho,
                MagnifyingGlassCircleIcon: fo,
                MagnifyingGlassIcon: wo,
                MagnifyingGlassMinusIcon: vo,
                MagnifyingGlassPlusIcon: po,
                MapIcon: mo,
                MapPinIcon: go,
                MegaphoneIcon: xo,
                MicrophoneIcon: _o,
                MinusCircleIcon: Zo,
                MinusIcon: bo,
                MinusSmallIcon: Mo,
                MoonIcon: Co,
                MusicalNoteIcon: Ao,
                NewspaperIcon: yo,
                NoSymbolIcon: Ho,
                NumberedListIcon: $o,
                PaintBrushIcon: Io,
                PaperAirplaneIcon: Vo,
                PaperClipIcon: Bo,
                PauseCircleIcon: So,
                PauseIcon: Lo,
                PencilIcon: Po,
                PencilSquareIcon: To,
                PercentBadgeIcon: Eo,
                PhoneArrowDownLeftIcon: ko,
                PhoneArrowUpRightIcon: Do,
                PhoneIcon: Ro,
                PhoneXMarkIcon: Oo,
                PhotoIcon: Fo,
                PlayCircleIcon: jo,
                PlayIcon: Uo,
                PlayPauseIcon: No,
                PlusCircleIcon: zo,
                PlusIcon: Ko,
                PlusSmallIcon: Wo,
                PowerIcon: qo,
                PresentationChartBarIcon: Go,
                PresentationChartLineIcon: Jo,
                PrinterIcon: Yo,
                PuzzlePieceIcon: Xo,
                QrCodeIcon: Qo,
                QuestionMarkCircleIcon: ei,
                QueueListIcon: ti,
                RadioIcon: ri,
                ReceiptPercentIcon: ni,
                ReceiptRefundIcon: ai,
                RectangleGroupIcon: li,
                RectangleStackIcon: oi,
                RocketLaunchIcon: ii,
                RssIcon: ci,
                ScaleIcon: si,
                ScissorsIcon: di,
                ServerIcon: hi,
                ServerStackIcon: ui,
                ShareIcon: fi,
                ShieldCheckIcon: vi,
                ShieldExclamationIcon: pi,
                ShoppingBagIcon: wi,
                ShoppingCartIcon: gi,
                SignalIcon: xi,
                SignalSlashIcon: mi,
                SlashIcon: _i,
                SparklesIcon: Zi,
                SpeakerWaveIcon: Mi,
                SpeakerXMarkIcon: bi,
                Square2StackIcon: Ci,
                Square3Stack3DIcon: Ai,
                Squares2X2Icon: yi,
                SquaresPlusIcon: Hi,
                StarIcon: $i,
                StopCircleIcon: Ii,
                StopIcon: Vi,
                StrikethroughIcon: Bi,
                SunIcon: Si,
                SwatchIcon: Li,
                TableCellsIcon: Ti,
                TagIcon: Pi,
                TicketIcon: Ei,
                TrashIcon: ki,
                TrophyIcon: Di,
                TruckIcon: Oi,
                TvIcon: Ri,
                UnderlineIcon: Fi,
                UserCircleIcon: ji,
                UserGroupIcon: Ni,
                UserIcon: Wi,
                UserMinusIcon: Ui,
                UserPlusIcon: zi,
                UsersIcon: Ki,
                VariableIcon: qi,
                VideoCameraIcon: Ji,
                VideoCameraSlashIcon: Gi,
                ViewColumnsIcon: Yi,
                ViewfinderCircleIcon: Xi,
                WalletIcon: Qi,
                WifiIcon: ec,
                WindowIcon: tc,
                WrenchIcon: nc,
                WrenchScrewdriverIcon: rc,
                XCircleIcon: ac,
                XMarkIcon: lc,
            },
            Symbol.toStringTag,
            { value: "Module" }
        )
    ),
    ic = {
        key: 0,
        src: Y5,
        alt: "Fartopia Growtopia Private Server Logo",
        class: "w-auto h-12",
        loading: "lazy",
    },
    cc = {
        class: "flex gap-7 px-4 bg-black/40 backdrop-blur-md border-b border-black/25 rounded-2xl xl:flex md:hidden",
        role: "navigation",
        "aria-label": "Main navigation",
    },
    sc = ["href", "aria-current", "onClick"],
    dc = { key: 1, class: "px-[2.2rem] bg-transparent", "aria-hidden": "true" },
    uc = {
        class: "z-[1004] xl:hidden fixed top-0 left-0 w-full flex h-auto justify-center items-center bg-black/20 backdrop-blur-md border border-black/25 shadow-lg text-slate-100 py-3 px-6 scrolled",
        role: "navigation",
        "aria-label": "Mobile navigation",
    },
    hc = {
        class: "w-full h-auto flex flex-row justify-between items-center gap-7",
    },
    fc = ["aria-expanded"],
    vc = {
        key: 0,
        id: "mobile-menu",
        class: "z-[1004] fixed top-16 left-0 w-full bg-black/20 backdrop-blur-md border-b border-black/25 text-slate-100 flex flex-col items-center py-4 scrolled",
        role: "menu",
    },
    pc = ["href", "aria-current", "onClick"],
    wc = {
        __name: "NavigationBar",
        props: {
            isScrolled: { type: Boolean, required: !0 },
            activeSection: { type: String, required: !0 },
            links: { type: Array, required: !0 },
        },
        emits: ["scrollToSection"],
        setup(e, { emit: t }) {
            const r = t,
                n = V0(!1),
                l = () => {
                    n.value = !n.value;
                },
                o = (s) => {
                    r("scrollToSection", s), (n.value = !1);
                };
            return (
                x5(() => {
                    n.value = !1;
                }),
                (s, d) => (
                    i(),
                    c(
                        o0,
                        null,
                        [
                            a(
                                "nav",
                                {
                                    class: y0([
                                        "z-[1004] hidden md:flex fixed top-0 left-0 w-full h-auto justify-center items-center text-slate-100 py-3 px-10 md:px-16 transition-all",
                                        { scrolled: e.isScrolled },
                                    ]),
                                },
                                [
                                    a(
                                        "div",
                                        {
                                            class: y0([
                                                "w-full h-auto flex flex-row justify-center items-center gap-7",
                                                {
                                                    "justify-between":
                                                        e.isScrolled,
                                                },
                                            ]),
                                        },
                                        [
                                            e.isScrolled
                                                ? (i(), c("img", ic))
                                                : F5("", !0),
                                            a("nav", cc, [
                                                (i(!0),
                                                c(
                                                    o0,
                                                    null,
                                                    e5(
                                                        e.links,
                                                        (u, p) => (
                                                            i(),
                                                            c(
                                                                "a",
                                                                {
                                                                    key: p,
                                                                    href: u.href,
                                                                    class: y0([
                                                                        "relative flex items-center justify-center text-slate-100 transition duration-300 py-3",
                                                                        {
                                                                            active:
                                                                                e.activeSection ===
                                                                                u.href.replace(
                                                                                    "#",
                                                                                    ""
                                                                                ),
                                                                        },
                                                                    ]),
                                                                    "aria-current":
                                                                        e.activeSection ===
                                                                        u.href.replace(
                                                                            "#",
                                                                            ""
                                                                        )
                                                                            ? "page"
                                                                            : void 0,
                                                                    onClick: l7(
                                                                        (v) =>
                                                                            s.$emit(
                                                                                "scrollToSection",
                                                                                u.href
                                                                            ),
                                                                        [
                                                                            "prevent",
                                                                        ]
                                                                    ),
                                                                },
                                                                n0(u.text),
                                                                11,
                                                                sc
                                                            )
                                                        )
                                                    ),
                                                    128
                                                )),
                                            ]),
                                            e.isScrolled
                                                ? (i(), c("div", dc))
                                                : F5("", !0),
                                        ],
                                        2
                                    ),
                                ],
                                2
                            ),
                            a("nav", uc, [
                                a("div", hc, [
                                    d[0] ||
                                        (d[0] = a(
                                            "img",
                                            {
                                                src: Y5,
                                                alt: "Fartopia Growtopia Private Server Logo",
                                                class: "w-auto h-10",
                                                loading: "lazy",
                                            },
                                            null,
                                            -1
                                        )),
                                    a(
                                        "button",
                                        {
                                            class: "h-10 w-auto cursor-pointer text-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-400",
                                            onClick: l,
                                            "aria-expanded": n.value,
                                            "aria-controls": "mobile-menu",
                                            "aria-label":
                                                "Toggle navigation menu",
                                        },
                                        [F(Mt, { class: "h-10 w-auto" })],
                                        8,
                                        fc
                                    ),
                                ]),
                            ]),
                            n.value
                                ? (i(),
                                  c("div", vc, [
                                      (i(!0),
                                      c(
                                          o0,
                                          null,
                                          e5(
                                              e.links,
                                              (u, p) => (
                                                  i(),
                                                  c(
                                                      "a",
                                                      {
                                                          key: p,
                                                          href: u.href,
                                                          class: y0([
                                                              "relative flex items-center justify-center transition duration-300 py-3 w-full text-center focus:outline-none focus:ring-2 focus:ring-orange-400",
                                                              {
                                                                  active:
                                                                      e.activeSection ===
                                                                      u.href.replace(
                                                                          "#",
                                                                          ""
                                                                      ),
                                                              },
                                                          ]),
                                                          "aria-current":
                                                              e.activeSection ===
                                                              u.href.replace(
                                                                  "#",
                                                                  ""
                                                              )
                                                                  ? "page"
                                                                  : void 0,
                                                          role: "menuitem",
                                                          onClick: l7(
                                                              (v) => o(u.href),
                                                              ["prevent"]
                                                          ),
                                                      },
                                                      n0(u.text),
                                                      11,
                                                      pc
                                                  )
                                              )
                                          ),
                                          128
                                      )),
                                  ]))
                                : F5("", !0),
                        ],
                        64
                    )
                )
            );
        },
    },
    gc = {
        id: "home",
        class: "text-slate-100 flex flex-col items-center justify-center w-full xl:w-[100%] md:w-[90%] h-dvh",
        "aria-labelledby": "hero-title",
    },
    mc = {
        class: "flex flex-col items-center justify-center text-center w-full h-auto pt-40 pb-20 px-[4%] md:px-[20%]",
    },
    xc = {
        class: "z-[1001] bg-black/20 backdrop-blur-md border border-black/10 shadow-lg p-7 mt-4 rounded-2xl",
    },
    _c = {
        class: "flex flex-row gap-3 w-full items-center justify-center pb-4",
    },
    Zc = {
        class: "bounce flex w-full h-auto flex-col mt-20 justify-center items-center",
    },
    Mc = {
        __name: "HeroSection",
        emits: ["scrollToSection"],
        setup(e) {
            return (t, r) => (
                i(),
                c("section", gc, [
                    r[6] ||
                        (r[6] = a(
                            "div",
                            {
                                class: "absolute top-0 left-0 w-full h-[80%] -z-10 bg-cover bg-center",
                                style: {
                                    "background-image":
                                        "linear-gradient(to bottom, rgba(255,255,255,0) 60%, rgba(26, 26, 26, 1) 90%), url('/img/herobackground-halloween.png')",
                                },
                            },
                            null,
                            -1
                        )),
                    r[7] ||
                        (r[7] = a(
                            "div",
                            {
                                class: "absolute bottom-0 left-0 w-full h-[21%] -z-10 bg-cover bg-[#1a1a1a]",
                            },
                            null,
                            -1
                        )),
                    a("header", mc, [
                        r[5] ||
                            (r[5] = a(
                                "img",
                                {
                                    class: "w-[350px] h-auto pb-3",
                                    src: Y5,
                                    alt: "Fartopia Logo - Growtopia Private Server",
                                    loading: "eager",
                                },
                                null,
                                -1
                            )),
                        a("div", xc, [
                            r[3] ||
                                (r[3] = a(
                                    "p",
                                    {
                                        class: "md:text-lg font-normal text-slate-100 pb-7 max-w-4xl",
                                    },
                                    [
                                        l0(" Join a stable "),
                                        a(
                                            "strong",
                                            {
                                                class: "text-orange-500 drop-shadow-[0_1.2px_1px_rgba(77,0,0,0.8)]",
                                            },
                                            "Growtopia Private Server"
                                        ),
                                        l0(
                                            " packed with custom items, fun daily events, and a balanced economy. Build, compete, and connect in a safe, inclusive community with strong moderation and zero tolerance for disruptions. "
                                        ),
                                    ],
                                    -1
                                )),
                            a("div", _c, [
                                a(
                                    "button",
                                    {
                                        class: "button w-[40%] md:w-[25%] bg-gradient-to-t from-orange-600 to-amber-500 cursor-pointer h-12 rounded-xl flex items-center flex-row justify-center gap-1 transition-all hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-300",
                                        onClick:
                                            r[0] ||
                                            (r[0] = (n) =>
                                                t.$emit(
                                                    "scrollToSection",
                                                    "#tutorial"
                                                )),
                                        "aria-label": "Go to tutorial section",
                                    },
                                    [
                                        F(Ct, {
                                            class: "w-6 h-6 text-slate-100",
                                            "aria-hidden": "true",
                                        }),
                                        r[2] ||
                                            (r[2] = a(
                                                "span",
                                                { class: "text-slate-100" },
                                                "Play Now",
                                                -1
                                            )),
                                    ]
                                ),
                                a(
                                    "button",
                                    {
                                        class: "button w-[40%] md:w-[25%] bg-transparent border-2 border-orange-500 text-orange-500 h-12 cursor-pointer rounded-xl flex items-center justify-center transition-all hover:bg-orange-400 hover:text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-400",
                                        onClick:
                                            r[1] ||
                                            (r[1] = (n) =>
                                                t.$emit(
                                                    "scrollToSection",
                                                    "#community"
                                                )),
                                        "aria-label":
                                            "Join Fartopia Discord server",
                                    },
                                    " Join Discord "
                                ),
                            ]),
                        ]),
                        a("div", Zc, [
                            r[4] ||
                                (r[4] = a(
                                    "div",
                                    {
                                        class: "flex items-center text-slate-100 flex-row justify-center w-[80%] h-auto gap-2 pb-3 text-center",
                                    },
                                    [
                                        a(
                                            "p",
                                            { class: "text-sm" },
                                            " Scroll Down "
                                        ),
                                    ],
                                    -1
                                )),
                            F(bt, {
                                class: "w-8 h-auto pt-1 text-orange-500",
                                "aria-hidden": "true",
                            }),
                        ]),
                    ]),
                ])
            );
        },
    },
    At = "/img/mps-logo-cube-halloween.png",
    bc = "/img/fartopia_windows.png",
    Cc = "/img/fartopia_powertunnel.png",
    Ac = "/img/fartopia_hostsgo.png",
    yc = "/img/fartopia_virtualhost.png",
    Hc = "/img/fartopia_apple.png",
    $c = "/img/fartopia_surge5.png",
    Ic = [{ id: 1, host_ip: "15.235.166.218" }],
    Vc = {
        id: "tutorial",
        class: "w-full bg-[#1a1a1a] max-w-[120rem] h-auto flex justify-center items-center flex-col pb-12 px-4 sm:px-6 md:px-10 lg:px-14",
        "aria-labelledby": "tutorial-title",
    },
    Bc = {
        class: "tutorial grid gap-6 w-full max-w-6xl mx-auto grid-cols-1 sm:grid-cols-2",
    },
    Sc = {
        class: "z-[1001] flex rounded-2xl h-auto border border-gray-600/20 shadow-lg bg-black/30 items-center justify-center",
    },
    Lc = { class: "wrapper w-full h-full" },
    Tc = { class: "content w-full h-auto p-5" },
    Pc = { class: "list-decimal ml-6 md:ml-8 text-slate-100/90" },
    Ec = {
        class: "z-[1001] flex rounded-2xl h-auto border border-gray-600/20 shadow-lg bg-black/30 items-center justify-center",
    },
    kc = { class: "wrapper w-full h-full" },
    Dc = { class: "content w-full h-auto p-5" },
    Oc = { class: "list-decimal ml-6 md:ml-8 text-slate-100/90" },
    Rc = {
        __name: "TutorialSection",
        setup(e) {
            const t = Ic[0].host_ip,
                r = V0(!1),
                n = V0(null);
            return (
                x5(() => {
                    (n.value = null), (r.value = !1);
                }),
                (l, o) => (
                    i(),
                    c("section", Vc, [
                        o[18] ||
                            (o[18] = a(
                                "header",
                                {
                                    class: "flex w-full h-auto items-center flex-col justify-center text-center pb-16",
                                },
                                [
                                    a(
                                        "h2",
                                        {
                                            id: "tutorial-title",
                                            class: "shimmer-text text-2xl md:text-4xl sm:text-4xl font-extrabold pt-5 pb-2 text-center",
                                        },
                                        [
                                            a(
                                                "span",
                                                {
                                                    class: "underline underline-offset-4 decoration-orange-400",
                                                },
                                                "How"
                                            ),
                                            l0(" to Play "),
                                        ]
                                    ),
                                    a(
                                        "p",
                                        {
                                            class: "text-base sm:text-lg font-normal text-slate-100 text-center",
                                        },
                                        " Please select the application you want to use! "
                                    ),
                                ],
                                -1
                            )),
                        a("div", Bc, [
                            o[15] ||
                                (o[15] = p5(
                                    '<div class="z-[1001] flex rounded-2xl h-auto border border-gray-600/20 shadow-lg bg-black/30 items-center justify-center"><div class="wrapper w-full h-full"><div class="header w-full h-12 text-lg p-5 shimmer-text font-medium"><img src="' +
                                        At +
                                        '" alt="Fartopia Growtopia Private Server Icon Cube" class="w-8 h-8 rounded-lg inline-block mr-2"> Fartopia APK x64 </div><div class="content w-full h-auto p-5"><ol class="list-decimal ml-6 md:ml-8 text-slate-100/90"><li> Uninstall Real Growtopia if you have it </li><li> Restart your device (optional but recommended) </li><li> Install<a href="https://www.mediafire.com/file/zyt4kswigd23cq4/Fartopia_x64.apk/file" target="_blank" class="underline text-orange-400"><strong>Fartopia APK</strong></a></li><li> Open Fartopia APK use your Fartopia account to login </li></ol></div></div></div>',
                                    1
                                )),
                            a("div", Sc, [
                                a("div", Lc, [
                                    o[7] ||
                                        (o[7] = a(
                                            "div",
                                            {
                                                class: "header w-full h-12 text-lg p-5 shimmer-text font-medium",
                                            },
                                            [
                                                a("img", {
                                                    src: bc,
                                                    alt: "Windows",
                                                    class: "w-6 h-6 inline-block mr-2",
                                                }),
                                                l0(" Windows "),
                                            ],
                                            -1
                                        )),
                                    a("div", Tc, [
                                        a("ol", Pc, [
                                            o[4] ||
                                                (o[4] = a(
                                                    "li",
                                                    null,
                                                    [
                                                        l0(
                                                            " Press Win+R → paste "
                                                        ),
                                                        a(
                                                            "code",
                                                            null,
                                                            "C:\\Windows\\System32\\drivers\\etc"
                                                        ),
                                                    ],
                                                    -1
                                                )),
                                            o[5] ||
                                                (o[5] = a(
                                                    "li",
                                                    null,
                                                    [
                                                        l0(" Open "),
                                                        a(
                                                            "strong",
                                                            null,
                                                            "hosts"
                                                        ),
                                                        l0(
                                                            " with Notepad (Admin) "
                                                        ),
                                                    ],
                                                    -1
                                                )),
                                            a("li", null, [
                                                o[0] || (o[0] = l0(" Add:")),
                                                o[1] ||
                                                    (o[1] = a(
                                                        "br",
                                                        null,
                                                        null,
                                                        -1
                                                    )),
                                                a(
                                                    "code",
                                                    null,
                                                    n0(f5(t)) +
                                                        " www.growtopia1.com",
                                                    1
                                                ),
                                                o[2] ||
                                                    (o[2] = a(
                                                        "br",
                                                        null,
                                                        null,
                                                        -1
                                                    )),
                                                a(
                                                    "code",
                                                    null,
                                                    n0(f5(t)) +
                                                        " www.growtopia2.com",
                                                    1
                                                ),
                                                o[3] ||
                                                    (o[3] = a(
                                                        "br",
                                                        null,
                                                        null,
                                                        -1
                                                    )),
                                            ]),
                                            o[6] ||
                                                (o[6] = a(
                                                    "li",
                                                    null,
                                                    " Save → launch Growtopia ",
                                                    -1
                                                )),
                                        ]),
                                    ]),
                                ]),
                            ]),
                            o[16] ||
                                (o[16] = p5(
                                    '<div class="z-[1001] flex rounded-2xl h-auto border border-gray-600/20 shadow-lg bg-black/30 items-center justify-center"><div class="wrapper w-full h-full"><div class="header w-full h-12 text-lg p-5 shimmer-text font-medium"><img src="' +
                                        Cc +
                                        '" alt="PowerTunnel" class="w-6 h-6 inline-block mr-2"> PowerTunnel (Android) </div><div class="content w-full h-auto p-5"><ol class="list-decimal ml-6 md:ml-8 text-slate-100/90"><li> Install<a href="https://android.izzysoft.de/repo/apk/io.github.krlvm.powertunnel.android" target="_blank" class="underline text-orange-400"><strong>PowerTunnel APK</strong></a></li><li> Open → Plugin → Hosts → Open the Setting </li><li> Enter: <code>https://gtpshost.com/d/FarTopia-GH</code></li><li> Back, Click &quot;CONNECT&quot; button, open Growtopia </li></ol></div></div></div><div class="z-[1001] flex rounded-2xl h-auto border border-gray-600/20 shadow-lg bg-black/30 items-center justify-center"><div class="wrapper w-full h-full"><div class="header w-full h-12 text-lg p-5 shimmer-text font-medium"><img src="' +
                                        Ac +
                                        '" alt="Hosts Go" class="w-6 h-6 inline-block mr-2"> Hosts Go (Android) </div><div class="content w-full h-auto p-5"><ol class="list-decimal ml-6 md:ml-8 text-slate-100/90"><li> Install<a href="https://www.mediafire.com/file/ctly08te3i8rlwq/%28No_root%29_Hosts_Go_2.1.9_Apkpure.apk/file" target="_blank" class="underline text-orange-400"><strong>Hosts Go (No Root)</strong></a></li><li> Open → Hosts Editor → enable → Download Hosts File </li><li> Enter: <code>https://gtpshost.com/d/FarTopia-GH</code></li><li> Apply, start protection, open Growtopia </li></ol></div></div></div><div class="z-[1001] flex rounded-2xl h-auto border border-gray-600/20 shadow-lg bg-black/30 items-center justify-center"><div class="wrapper w-full h-full"><div class="header w-full h-12 text-lg p-5 shimmer-text font-medium"><img src="' +
                                        yc +
                                        '" alt="Virtual Host" class="w-6 h-6 inline-block mr-2"> Virtual Host (Android) </div><div class="content w-full h-auto p-5"><ol class="list-decimal ml-6 md:ml-8 text-slate-100/90"><li> Install<a href="https://www.apkshub.com/app/com.github.xfalcon.vhosts" target="_blank" class="underline text-orange-400"><strong>Virtual Host APK</strong></a></li><li> Download Hosts File<a href="https://www.mediafire.com/file/40pll3jkk77na0v/Fartopia-HOST_%25282%2529.txt/file" target="_blank" class="underline text-orange-400"><strong>here</strong></a></li><li> Open → SELECT HOSTS FILE </li><li> Select the downloaded host file <code>(FarTopia-GH - GTPSHOST.txt)</code></li><li> open Growtopia </li></ol></div></div></div>',
                                    3
                                )),
                            a("div", Ec, [
                                a("div", kc, [
                                    o[14] ||
                                        (o[14] = a(
                                            "div",
                                            {
                                                class: "header w-full h-12 text-lg p-5 shimmer-text font-medium",
                                            },
                                            [
                                                a("img", {
                                                    src: Hc,
                                                    alt: "mac",
                                                    class: "w-5 h-auto mb-2 inline-block mr-2",
                                                }),
                                                l0(" Mac "),
                                            ],
                                            -1
                                        )),
                                    a("div", Dc, [
                                        a("ol", Oc, [
                                            o[12] ||
                                                (o[12] = a(
                                                    "li",
                                                    null,
                                                    [
                                                        l0(
                                                            " Finder → Go → Go to Folder → "
                                                        ),
                                                        a(
                                                            "code",
                                                            null,
                                                            "/private/etc/hosts"
                                                        ),
                                                    ],
                                                    -1
                                                )),
                                            a("li", null, [
                                                o[8] ||
                                                    (o[8] = l0(
                                                        " Copy to Desktop, edit, then add:"
                                                    )),
                                                o[9] ||
                                                    (o[9] = a(
                                                        "br",
                                                        null,
                                                        null,
                                                        -1
                                                    )),
                                                a(
                                                    "code",
                                                    null,
                                                    n0(f5(t)) +
                                                        " www.growtopia1.com",
                                                    1
                                                ),
                                                o[10] ||
                                                    (o[10] = a(
                                                        "br",
                                                        null,
                                                        null,
                                                        -1
                                                    )),
                                                a(
                                                    "code",
                                                    null,
                                                    n0(f5(t)) +
                                                        " www.growtopia2.com",
                                                    1
                                                ),
                                                o[11] ||
                                                    (o[11] = a(
                                                        "br",
                                                        null,
                                                        null,
                                                        -1
                                                    )),
                                            ]),
                                            o[13] ||
                                                (o[13] = a(
                                                    "li",
                                                    null,
                                                    " Save and move back → start Growtopia ",
                                                    -1
                                                )),
                                        ]),
                                    ]),
                                ]),
                            ]),
                            o[17] ||
                                (o[17] = p5(
                                    '<div class="z-[1001] flex rounded-2xl h-auto border border-gray-600/20 shadow-lg bg-black/30 items-center justify-center"><div class="wrapper w-full h-full"><div class="header w-full h-12 text-lg p-5 shimmer-text font-medium"><img src="' +
                                        $c +
                                        '" alt="Surge5" class="w-6 h-6 inline-block mr-2"> Surge5 (iPhone) </div><div class="content w-full h-auto p-5"><ol class="list-decimal ml-6 md:ml-8 text-slate-100/90"><li> Install<a href="https://apps.apple.com/us/app/surge-5/id1442620678" target="_blank" class="underline text-orange-400"><strong>Surge5</strong></a></li><li> Import Profile: <code>https://gtpshost.com/ios/FarTopia-GH</code></li><li> Allow VPN Configuration → Connect → Open Growtopia </li></ol></div></div></div>',
                                    1
                                )),
                        ]),
                    ])
                )
            );
        },
    },
    oe = [
        {
            id: 1,
            icons: "ShieldCheckIcon",
            feature_title: "Safe Environment",
            feature_desc:
                "Strong moderation with zero-tolerance policy for disruptions, ensuring a safe gaming experience for all players.",
        },
        {
            id: 2,
            icons: "UserGroupIcon",
            feature_title: "Active Community",
            feature_desc:
                "Join over 22,000 members in our thriving community where creativity and collaboration come to life.",
        },
        {
            id: 3,
            icons: "WrenchScrewdriverIcon",
            feature_title: "Cool Features",
            feature_desc:
                "Unique gameplay mechanics including surgery, cooking, fishing, ship building, and challenging parkour worlds.",
        },
        {
            id: 4,
            icons: "ClockIcon",
            feature_title: "24/7 Uptime",
            feature_desc:
                "Reliable server hosting with minimal downtime, so you can play whenever you want without interruption.",
        },
        {
            id: 5,
            icons: "ChatBubbleLeftRightIcon",
            feature_title: "Discord Integration",
            feature_desc:
                "Seamless integration with our Discord server for community events, support, and staying connected.",
        },
        {
            id: 6,
            icons: "StarIcon",
            feature_title: "Regular Events",
            feature_desc:
                "Participate in exciting server-wide events with exclusive rewards and prizes for the community.",
        },
        {
            id: 7,
            icons: "HeartIcon",
            feature_title: "Player Support",
            feature_desc:
                "Dedicated support team ready to help with any issues or questions through our Discord community.",
        },
    ],
    Fc = {
        id: "feature",
        class: "w-full max-w-[120rem] min-h-[35rem] bg-[#1a1a1a] flex justify-center items-center flex-col lg:px-14 md:px-10 sm:px-6 px-4",
        "aria-labelledby": "features-title",
    },
    jc = {
        class: "relative w-full h-full overflow-hidden mt-12 flex items-center",
        role: "region",
        "aria-label": "Server features carousel",
    },
    Nc = ["aria-labelledby"],
    Uc = { class: "flex flex-row w-full items-center gap-4" },
    zc = ["id"],
    Wc = { class: "text-sm md:text-lg text-slate-100 leading-relaxed" },
    Kc = {
        __name: "FeaturesSection",
        setup(e) {
            const t = S1(() => [...oe, ...oe]),
                r = V0(null);
            let n = !1;
            const l = () => {
                    r.value &&
                        !n &&
                        ((r.value.style.animationPlayState = "paused"),
                        (n = !0));
                },
                o = () => {
                    r.value &&
                        n &&
                        ((r.value.style.animationPlayState = "running"),
                        (n = !1));
                };
            return (
                m5(() => {
                    r.value &&
                        (r.value.addEventListener("mouseenter", l),
                        r.value.addEventListener("mouseleave", o),
                        r.value.addEventListener("focusin", l),
                        r.value.addEventListener("focusout", o));
                }),
                x5(() => {
                    r.value &&
                        (r.value.removeEventListener("mouseenter", l),
                        r.value.removeEventListener("mouseleave", o),
                        r.value.removeEventListener("focusin", l),
                        r.value.removeEventListener("focusout", o));
                }),
                (s, d) => (
                    i(),
                    c("section", Fc, [
                        d[0] ||
                            (d[0] = a(
                                "header",
                                {
                                    class: "flex w-full h-auto items-center flex-col justify-center text-center pb-4",
                                },
                                [
                                    a(
                                        "h2",
                                        {
                                            id: "features-title",
                                            class: "shimmer-text text-2xl md:text-4xl font-extrabold pt-5 pb-2",
                                        },
                                        [
                                            a(
                                                "span",
                                                {
                                                    class: "underline underline-offset-4 decoration-orange-400",
                                                },
                                                "Why"
                                            ),
                                            l0(" Choose Fartopia? "),
                                        ]
                                    ),
                                    a(
                                        "p",
                                        {
                                            class: "md:text-lg font-normal text-slate-100",
                                        },
                                        " Check out the awesome features that make our server the best choice! "
                                    ),
                                ],
                                -1
                            )),
                        a("div", jc, [
                            a(
                                "div",
                                {
                                    class: "flex z-[1001] items-center gap-6 w-max animate-scrollFeature",
                                    ref_key: "featuresCarousel",
                                    ref: r,
                                },
                                [
                                    (i(!0),
                                    c(
                                        o0,
                                        null,
                                        e5(
                                            t.value,
                                            (u) => (
                                                i(),
                                                c(
                                                    "article",
                                                    {
                                                        key: `${
                                                            u.id
                                                        }-${Math.random()}`,
                                                        class: "flex-col border border-gray-600/20 shadow-lg bg-black/30 backdrop-blur-sm w-[26rem] h-44 md:w-[28rem] md:h-56 rounded-3xl flex items-start justify-start gap-4 py-6 px-7",
                                                        "aria-labelledby": `feature-${u.id}-title`,
                                                    },
                                                    [
                                                        a("header", Uc, [
                                                            (i(),
                                                            _7(
                                                                E2(oc[u.icons]),
                                                                {
                                                                    class: "w-8 md:w-10 h-auto text-orange-500 flex-shrink-0",
                                                                    "aria-hidden":
                                                                        "true",
                                                                }
                                                            )),
                                                            a(
                                                                "h3",
                                                                {
                                                                    id: `feature-${u.id}-title`,
                                                                    class: "text-lg md:text-xl font-bold bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent",
                                                                },
                                                                n0(
                                                                    u.feature_title
                                                                ),
                                                                9,
                                                                zc
                                                            ),
                                                        ]),
                                                        a(
                                                            "p",
                                                            Wc,
                                                            n0(u.feature_desc),
                                                            1
                                                        ),
                                                    ],
                                                    8,
                                                    Nc
                                                )
                                            )
                                        ),
                                        128
                                    )),
                                ],
                                512
                            ),
                        ]),
                    ])
                )
            );
        },
    },
    X5 = (e, t) => {
        const r = e.__vccOpts || e;
        for (const [n, l] of t) r[n] = l;
        return r;
    },
    qc = {},
    Gc = {
        id: "about",
        class: "w-full max-w-[120rem] min-h-[50rem] bg-[#1a1a1a] flex justify-start items-center flex-col lg:px-14 md:px-10 sm:px-6 px-4",
        "aria-labelledby": "about-title",
    };
function Jc(e, t) {
    return (
        i(),
        c(
            "section",
            Gc,
            t[0] ||
                (t[0] = [
                    p5(
                        '<header class="flex w-full h-auto items-center flex-col justify-center text-center pb-4"><h2 id="about-title" class="shimmer-text text-2xl md:text-4xl font-extrabold pt-5 pb-2"><span class="underline underline-offset-4 decoration-orange-400">Server</span> About </h2><p class="md:text-lg font-normal text-slate-100"> Discover the story behind Fartopia and what makes our community special! </p></header><div class="z-[1001] flex w-full h-full justify-between items-center flex-col md:flex-row pt-16"><figure class="flex flex-col mb-3 w-[100%] md:w-[27%] h-full bg-[#1b1b1c] border border-zinc-600 rounded-2xl overflow-hidden"><img src="' +
                            At +
                            '" alt="Fartopia animated logo showing server activity" class="w-full h-full object-cover" loading="lazy"></figure><article class="z-[1001] flex flex-col w-[100%] md:w-[70%] h-full bg-gradient-to-b shadow-sm from-gray-700/20 via-black/50 to-gray-700/20 border backdrop-blur-sm border-zinc-600 rounded-2xl px-8 py-3"><header class="flex flex-row w-full h-auto justify-between items-center mb-2"><div class="flex flex-col"><h3 class="text-sm md:text-lg font-medium shimmer-text"> Fartopia  | The Growtopia Private Server </h3><p class="text-[0.70rem] md:text-xs text-slate-300"><code>Fartopia  | The Growtopia Private Server</code></p></div><img src="' +
                            Y5 +
                            // '" alt="Fartopia official logo" class="h-9 w-auto rounded-xl flex-shrink-0" loading="lazy"></header><div class="text-sm border-t pt-3 border-zinc-700 text-slate-300 leading-relaxed"><p class="font-medium text-orange-500 mb-2">Welcome to Fartopia Private Server</p><p class="mb-4"> Founded on October 10, 2023, by Fery, Fartopia has grown into a thriving community with over 19,000 members. More than just a game, it&#39;s a space where creativity and exploration come to life. </p><p class="mb-4"> Fartopia is a safe, welcoming, and inclusive server with strong moderation and a zero-tolerance policy for disruptive behavior. Players can enjoy the game without worry, focusing on building, learning, and connecting with others. </p><p class="mb-4"> What started as a simple tree-growing server has expanded into something much bigger. Players can take on different roles, from becoming a surgeon and saving lives to mastering the art of cooking, fishing for rare catches, building ships for exploration, or creating challenging parkour worlds filled with puzzles and obstacles. </p><p class="mb-4"> With so many possibilities, Fartopia offers a unique experience where every player can find their own path. Whether you&#39;re here to create, compete, or simply explore, the choice is yours. </p><p class="mb-4"> The server continues to grow thanks to its dedicated community. Players come together to share knowledge, discuss updates, suggest new features, and support one another, both in-game and on Discord. </p></div></article></div>',
                            2
                    ),
                ])
        )
    );
}
const Yc = X5(qc, [["render", Jc]]),
    ie = [
        {
            id: "discord",
            name: "Discord",
            icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"/></svg>',
            color: "#ffffff",
            link: "https://discord.gg/Fartopia",
            description:
                "Connect with other players, get support, and stay updated with all the latest news and events!",
            actionText: "Join Discord",
            buttonClass: "bg-gradient-to-r from-blue-300 to-blue-500",
            iconClass: "text-slate-100",
            textClass: "text-slate-100",
        },
        {
            id: "whatsapp",
            name: "WhatsApp",
            icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/></svg>',
            color: "#ffffff",
            link: "https://chat.whatsapp.com/Gjq5lkWYkJoBNavXTWlOP3?mode=ems_copy_c",
            description:
                "Connect with other players, get support, and stay updated with all the latest news and events!",
            actionText: "Join WhatsApp",
            buttonClass: "bg-gradient-to-r from-green-300 to-green-500",
            iconClass: "text-slate-100",
            textClass: "text-black",
        },
        {
            id: "tiktok",
            name: "TikTok",
            icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z"/></svg>',
            color: "#ffffff",
            link: "https://www.tiktok.com/@superviens_",
            description:
                "Follow us for entertaining content, server highlights, and behind-the-scenes moments from our gaming community!",
            actionText: "Follow TikTok",
            buttonClass: "bg-gradient-to-r from-gray-400 to-gray-600",
            iconClass: "text-slate-100",
            textClass: "text-slate-100",
        },
    ],
    Xc = {
        id: "community",
        class: "relative w-full max-w-[120rem] min-h-[45rem] lg:px-14 md:px-10 sm:px-6 px-4",
        "aria-labelledby": "community-title",
    },
    Qc = { class: "flex justify-center items-center w-full h-auto mt-10" },
    es = {
        class: "z-[1002] w-full md:w-auto h-12 rounded-2xl bg-black/40 backdrop-blur-sm flex flex-wrap justify-between items-center md:gap-1.5 border-b border-white/20 p-1.5",
        role: "tablist",
        "aria-label": "Social media platforms",
    },
    ts = ["onClick", "aria-pressed", "aria-controls"],
    rs = ["id", "aria-labelledby"],
    ns = { class: "font-bold text-2xl text-slate-100 md:text-3xl" },
    as = {
        class: "font-normal md:font-medium text-sm text-slate-400 leading-relaxed",
    },
    ls = ["href", "aria-label"],
    os = {
        key: 0,
        class: "hidden xl:block w-[30%] h-64 xl:h-full",
        "aria-label": "Discord server widget",
    },
    is = {
        __name: "CommunitySection",
        setup(e) {
            const t = V0("discord"),
                r = (n) => {
                    t.value = n;
                };
            return (
                m5(() => {}),
                (n, l) => {
                    const o = P2("component");
                    return (
                        i(),
                        c("section", Xc, [
                            l[3] ||
                                (l[3] = p5(
                                    `<div class="absolute inset-0 -z-10 bg-cover bg-center" style="background-image:linear-gradient(
          to bottom, 
          #1a1a1a 0%,
          rgba(255,255,255,0) 30%,
          #1a1a1a 100%
        ),
        url(&#39;/img/herobackground-halloween.png&#39;);"></div><header class="mt-20 md:mt-10 flex w-full h-auto items-center text-center flex-col justify-center"><h2 id="community-title" class="shimmer-text text-2xl md:text-4xl font-extrabold pt-5 pb-2"><span class="underline underline-offset-4 decoration-orange-400">Server</span> Community </h2><p class="md:text-lg font-normal text-slate-100"> Join our community to connect, explore, and shape the future of Fartopia! </p></header>`,
                                    2
                                )),
                            a("div", Qc, [
                                a("nav", es, [
                                    (i(!0),
                                    c(
                                        o0,
                                        null,
                                        e5(
                                            f5(ie),
                                            (s) => (
                                                i(),
                                                c(
                                                    "button",
                                                    {
                                                        key: s.id,
                                                        class: y0([
                                                            "flex flex-row items-center cursor-pointer justify-center w-auto h-[100%] rounded-xl gap-2 px-2 text-[10px] md:text-sm transition-all hover:bg-gradient-to-br hover:from-orange-500/40 hover:via-orange-500/40 to-orange-500 focus:outline-none focus:ring-2 text-slate-100 focus:ring-orange-200",
                                                            {
                                                                "bg-gradient-to-br from-orange-500 to-orange-300 text-white":
                                                                    t.value ===
                                                                    s.id,
                                                            },
                                                        ]),
                                                        onClick: (d) => r(s.id),
                                                        "aria-pressed":
                                                            t.value === s.id,
                                                        "aria-controls": `${s.id}-content`,
                                                        role: "tab",
                                                    },
                                                    [
                                                        F(
                                                            o,
                                                            {
                                                                innerHTML:
                                                                    s.icon,
                                                                class: "w-4 h-4",
                                                                style: H5({
                                                                    color: s.color,
                                                                }),
                                                                "aria-hidden":
                                                                    "true",
                                                            },
                                                            null,
                                                            8,
                                                            [
                                                                "innerHTML",
                                                                "style",
                                                            ]
                                                        ),
                                                        a(
                                                            "span",
                                                            null,
                                                            n0(s.name),
                                                            1
                                                        ),
                                                    ],
                                                    10,
                                                    ts
                                                )
                                            )
                                        ),
                                        128
                                    )),
                                ]),
                            ]),
                            (i(!0),
                            c(
                                o0,
                                null,
                                e5(f5(ie), (s) =>
                                    _2(
                                        (i(),
                                        c(
                                            "div",
                                            {
                                                key: `content-${s.id}`,
                                                id: `${s.id}-content`,
                                                class: "z-[1002] flex flex-col md:flex-row w-full justify-between h-auto md:min-h-[20rem] bg-black/30 shadow-sm border border-black/25 backdrop-blur-md rounded-2xl mt-4 p-6",
                                                role: "tabpanel",
                                                "aria-labelledby": `${s.id}-tab`,
                                            },
                                            [
                                                a(
                                                    "div",
                                                    {
                                                        class: y0([
                                                            "flex flex-col justify-center items-start w-full gap-5",
                                                            s.id === "discord"
                                                                ? "md:w-[70%]"
                                                                : "md:w-full",
                                                        ]),
                                                    },
                                                    [
                                                        a("h3", ns, [
                                                            l[0] ||
                                                                (l[0] =
                                                                    l0(
                                                                        " Join Our "
                                                                    )),
                                                            a(
                                                                "span",
                                                                {
                                                                    class: y0([
                                                                        "underline underline-offset-4",
                                                                        `decoration-[${s.color}] text-[${s.color}]`,
                                                                    ]),
                                                                },
                                                                n0(s.name),
                                                                3
                                                            ),
                                                            l0(
                                                                " " +
                                                                    n0(
                                                                        s.id ===
                                                                            "tiktok"
                                                                            ? ""
                                                                            : "Community"
                                                                    ),
                                                                1
                                                            ),
                                                        ]),
                                                        a(
                                                            "p",
                                                            as,
                                                            n0(s.description),
                                                            1
                                                        ),
                                                        a(
                                                            "a",
                                                            {
                                                                href: s.link,
                                                                class: y0([
                                                                    "flex flex-row items-center justify-center px-4 py-3 rounded-lg gap-2 text-slate-100 transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2",
                                                                    s.buttonClass,
                                                                ]),
                                                                style: H5({
                                                                    backgroundColor:
                                                                        s.color,
                                                                    "--tw-ring-color":
                                                                        s.color,
                                                                }),
                                                                target: "_blank",
                                                                rel: "noopener noreferrer",
                                                                "aria-label": `Join ${s.name} community`,
                                                            },
                                                            [
                                                                F(
                                                                    o,
                                                                    {
                                                                        innerHTML:
                                                                            s.icon,
                                                                        class: y0(
                                                                            [
                                                                                "w-4 h-4",
                                                                                s.iconClass,
                                                                            ]
                                                                        ),
                                                                        "aria-hidden":
                                                                            "true",
                                                                    },
                                                                    null,
                                                                    8,
                                                                    [
                                                                        "innerHTML",
                                                                        "class",
                                                                    ]
                                                                ),
                                                                a(
                                                                    "span",
                                                                    {
                                                                        class: y0(
                                                                            [
                                                                                "text-sm",
                                                                                s.textClass,
                                                                            ]
                                                                        ),
                                                                    },
                                                                    n0(
                                                                        s.actionText
                                                                    ),
                                                                    3
                                                                ),
                                                            ],
                                                            14,
                                                            ls
                                                        ),
                                                        l[1] ||
                                                            (l[1] = a(
                                                                "p",
                                                                {
                                                                    class: "font-normal text-sm md:font-medium text-slate-400 leading-relaxed",
                                                                },
                                                                " Our community is growing every day! Join now to participate in upcoming events, get exclusive in-game items, and connect with other players from around the world. ",
                                                                -1
                                                            )),
                                                    ],
                                                    2
                                                ),
                                                s.id === "discord"
                                                    ? (i(),
                                                      c(
                                                          "aside",
                                                          os,
                                                          l[2] ||
                                                              (l[2] = [
                                                                  a(
                                                                      "iframe",
                                                                      {
                                                                          src: "https://discord.com/widget?id=1234897717092683880&theme=dark",
                                                                          width: "350",
                                                                          height: "270",
                                                                          allowtransparency:
                                                                              "true",
                                                                          frameborder:
                                                                              "0",
                                                                          sandbox:
                                                                              "allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts",
                                                                      },
                                                                      null,
                                                                      -1
                                                                  ),
                                                              ])
                                                      ))
                                                    : F5("", !0),
                                            ],
                                            8,
                                            rs
                                        )),
                                        [[Or, t.value === s.id]]
                                    )
                                ),
                                128
                            )),
                        ])
                    );
                }
            );
        },
    },
    ce = [
        {
            id: 1,
            team_name: "Fery",
            team_role: "Server Owner",
            team_say:
                "Fartopia is the best place to play, chill, and grind without limits. Every day feels like a new experience",
        },
        {
            id: 2,
            team_name: "Tron",
            team_role: "Server Coder",
            team_say:
                "I love creating challenging worlds here. The tools available are amazing and the support from other players is fantastic.",
        },
        {
            id: 3,
            team_name: "HTA",
            team_role: "Server Staff",
            team_say:
                "Fartopia is not just a server, it's a family. The teamwork and dedication here make the game truly alive.",
        },
        {
            id: 4,
            team_name: "sneevilz",
            team_role: "Server staff",
            team_say:
                "Every login feels different on Fartopia. It's the perfect mix of chill vibes, grinding, and endless fun.",
        },
        {
            id: 5,
            team_name: "Angga",
            team_role: "Server Staff",
            team_say:
                "Fartopia gives me the chance to enjoy the game freely—whether it's grinding, trading, or just hanging out with friends.",
        },
        {
            id: 6,
            team_name: "Ilham",
            team_role: "Server Staff",
            team_say:
                "What makes Fartopia special is the atmosphere. The community feels close, and there's always something new to do.",
        },
        {
            id: 7,
            team_name: "Farhat",
            team_role: "Server Staff",
            team_say:
                "Fartopia combines fun and grind perfectly. It's the reason I always come back every day.",
        },
        {
            id: 8,
            team_name: "Berus",
            team_role: "Server Staff",
            team_say:
                "Fartopia is where I find my happiness, feeling free to do whatever I want. People say MPS can't do anything, but we've prove it. The community and the features are constantly evolving.",
        },
        {
            id: 9,
            team_name: "Through",
            team_role: "Server Staff",
            team_say:
                "For me, Fartopia is the best private server I've ever joined. Every update makes the game feel fresh and exciting.",
        },
        {
            id: 10,
            team_name: "Vilo",
            team_role: "Server Staff",
            team_say:
                "Fartopia makes the grind feel rewarding and the fun never ends. It's more than just a server, it's an experience.",
        },
        {
            id: 12,
            team_name: "Kane",
            team_role: "Server Helper",
            team_say:
                "Being part of Fartopia means being part of a growing community that always pushes the game forward.",
        },
    ],
    // cs = {
    //     id: "teams",
    //     class: "w-full bg-[#1a1a1a] max-w-[120rem] min-h-[40rem] py-16 lg:px-14 md:px-10 sm:px-6 px-4",
    //     "aria-labelledby": "teams-title",
    // },
    // ss = {
    //     class: "z-[1001] relative w-full h-auto mt-7 overflow-hidden flex items-center",
    //     role: "region",
    //     "aria-label": "Server Teams",
    // },
    // ds = { class: "flex flex-col w-full justify-start items-start gap-1" },
    // us = { class: "text-lg md:text-xl font-bold shimmer-text not-italic" },
    // hs = { class: "text-xs font-medium text-orange-500" },
    // fs = { class: "text-sm md:text-lg text-slate-100 leading-relaxed" },
    // vs = {
    //     class: "z-[1001] relative w-full h-auto mt-7 overflow-hidden flex items-center",
    //     role: "region",
    //     "aria-label": "More Server Teams",
    // },
    ps = { class: "flex flex-col w-full justify-start items-start gap-1" },
    ws = { class: "text-lg md:text-xl font-bold shimmer-text not-italic" },
    gs = { class: "text-xs font-medium text-orange-500" },
    ms = { class: "text-sm md:text-lg text-slate-100 leading-relaxed" },
    xs = {
        __name: "TeamSection",
        setup(e) {
            const t = S1(() => [...ce, ...ce]),
                r = V0(null),
                n = V0(null),
                l = (o) => {
                    if (!o) return;
                    const s = () => {
                            o.style.animationPlayState = "paused";
                        },
                        d = () => {
                            o.style.animationPlayState = "running";
                        };
                    return (
                        o.addEventListener("mouseenter", s),
                        o.addEventListener("mouseleave", d),
                        o.addEventListener("focusin", s),
                        o.addEventListener("focusout", d),
                        { pauseAnimation: s, resumeAnimation: d }
                    );
                };
            return (
                m5(() => {
                    l(r.value), l(n.value);
                }),
                (o, s) => (
                    i(),
                    c("section", cs, [
                        s[0] ||
                            (s[0] = a(
                                "header",
                                {
                                    class: "flex w-full h-auto items-center flex-col justify-center text-center pb-4",
                                },
                                [
                                    a(
                                        "h2",
                                        {
                                            id: "teams-title",
                                            class: "shimmer-text text-2xl md:text-4xl font-extrabold pt-5 pb-2",
                                        },
                                        [
                                            a(
                                                "span",
                                                {
                                                    class: "underline underline-offset-4 decoration-orange-400",
                                                },
                                                "Server"
                                            ),
                                            l0(" Team "),
                                        ]
                                    ),
                                    a(
                                        "p",
                                        {
                                            class: "md:text-lg font-normal text-slate-100",
                                        },
                                        " The Architects of Seamless Server Operations "
                                    ),
                                ],
                                -1
                            )),
                        a("div", ss, [
                            a(
                                "div",
                                {
                                    class: "flex items-center gap-6 w-max animate-scroll",
                                    ref_key: "teams1",
                                    ref: r,
                                },
                                [
                                    (i(!0),
                                    c(
                                        o0,
                                        null,
                                        e5(
                                            t.value,
                                            (d) => (
                                                i(),
                                                c(
                                                    "blockquote",
                                                    {
                                                        key: `row1-${
                                                            d.id
                                                        }-${Math.random()}`,
                                                        class: "flex flex-col border border-gray-600/20 shadow-lg bg-black/30 backdrop-blur-sm w-[24rem] h-48 md:w-[28rem] md:h-56 rounded-3xl items-start justify-start gap-4 py-6 px-7",
                                                    },
                                                    [
                                                        a("header", ds, [
                                                            a(
                                                                "cite",
                                                                us,
                                                                n0(d.team_name),
                                                                1
                                                            ),
                                                            a(
                                                                "p",
                                                                hs,
                                                                n0(d.team_role),
                                                                1
                                                            ),
                                                        ]),
                                                        a(
                                                            "q",
                                                            fs,
                                                            n0(d.team_say),
                                                            1
                                                        ),
                                                    ]
                                                )
                                            )
                                        ),
                                        128
                                    )),
                                ],
                                512
                            ),
                        ]),
                        a("div", vs, [
                            a(
                                "div",
                                {
                                    class: "flex items-center gap-6 w-max animate-scrollKebalik",
                                    ref_key: "teams2",
                                    ref: n,
                                },
                                [
                                    (i(!0),
                                    c(
                                        o0,
                                        null,
                                        e5(
                                            t.value,
                                            (d) => (
                                                i(),
                                                c(
                                                    "blockquote",
                                                    {
                                                        key: `row2-${
                                                            d.id
                                                        }-${Math.random()}`,
                                                        class: "flex-col border border-gray-600/20 shadow-lg bg-black/30 backdrop-blur-sm w-[24rem] h-48 md:w-[28rem] md:h-56 rounded-3xl flex items-start justify-start gap-4 py-6 px-7",
                                                    },
                                                    [
                                                        a("header", ps, [
                                                            a(
                                                                "cite",
                                                                ws,
                                                                n0(d.team_name),
                                                                1
                                                            ),
                                                            a(
                                                                "p",
                                                                gs,
                                                                n0(d.team_role),
                                                                1
                                                            ),
                                                        ]),
                                                        a(
                                                            "q",
                                                            ms,
                                                            n0(d.team_say),
                                                            1
                                                        ),
                                                    ]
                                                )
                                            )
                                        ),
                                        128
                                    )),
                                ],
                                512
                            ),
                        ]),
                    ])
                )
            );
        },
    },
    l1 = "/img/footer-icon3.png",
    o1 = "/img/footer-icon2.png",
    i1 = "/img/footer-icon1.png",
    _s = { class: "bg-[#1a1a1a] w-full", role: "contentinfo" },
    Zs = {
        class: "justify-center xl:justify-between items-end flex h-auto flex-row w-full px-4 md:px-9",
    },
    Ms = {
        class: "max-w-[30rem] py-6 h-auto flex flex-col justify-center items-center text-center",
    },
    bs = { class: "text-slate-100 text-sm md:text-md mb-2" },
    Cs = {
        __name: "AppFooter",
        setup(e) {
            const t = S1(() => new Date().getFullYear());
            return (r, n) => (
                i(),
                c("footer", _s, [
                    a("div", Zs, [
                        n[4] ||
                            (n[4] = p5(
                                '<div class="footer-img w-auto flex-row items-end gap-6 hidden xl:flex"><img src="' +
                                    l1 +
                                    '" alt="Fartopia footer decoration" class="w-10 h-auto object-cover"><img src="' +
                                    o1 +
                                    '" alt="Fartopia footer decoration" class="w-10 h-auto object-cover"><img src="' +
                                    o1 +
                                    '" alt="Fartopia footer decoration" class="w-10 h-auto object-cover"><img src="' +
                                    i1 +
                                    '" alt="Fartopia footer decoration" class="w-10 h-auto object-cover"><img src="' +
                                    i1 +
                                    '" alt="Fartopia footer decoration" class="w-10 h-auto object-cover"><img src="' +
                                    l1 +
                                    '" alt="Fartopia footer decoration" class="w-10 scale-x-[-1] h-auto object-cover"></div>',
                                1
                            )),
                        a("div", Ms, [
                            n[2] ||
                                (n[2] = a(
                                    "img",
                                    {
                                        class: "w-[65px] h-auto pb-3",
                                        src: Y5,
                                        alt: "Fartopia Logo",
                                        loading: "lazy",
                                    },
                                    null,
                                    -1
                                )),
                            a("p", bs, [
                                l0(" © 2024 - " + n0(t.value) + " ", 1),
                                n[0] ||
                                    (n[0] = a(
                                        "strong",
                                        { class: "shimmer-text" },
                                        "Fartopia Private Server",
                                        -1
                                    )),
                                n[1] || (n[1] = l0(". All rights reserved. ")),
                            ]),
                            n[3] ||
                                (n[3] = a(
                                    "p",
                                    { class: "text-sm shimmer-text" },
                                    [
                                        a(
                                            "span",
                                            { class: "font-medium" },
                                            "Fartopia"
                                        ),
                                        l0(
                                            " is not affiliated with Growtopia or Ubisoft Entertainment. "
                                        ),
                                    ],
                                    -1
                                )),
                        ]),
                        n[5] ||
                            (n[5] = p5(
                                '<div class="footer-img w-auto flex-row items-end gap-6 hidden xl:flex"><img src="' +
                                    l1 +
                                    '" alt="Fartopia footer decoration" class="w-10 h-auto object-cover"><img src="' +
                                    o1 +
                                    '" alt="Fartopia footer decoration" class="w-10 h-auto object-cover"><img src="' +
                                    o1 +
                                    '" alt="Fartopia footer decoration" class="w-10 h-auto object-cover"><img src="' +
                                    i1 +
                                    '" alt="Fartopia footer decoration" class="w-10 h-auto object-cover"><img src="' +
                                    i1 +
                                    '" alt="Fartopia footer decoration" class="w-10 h-auto object-cover"><img src="' +
                                    l1 +
                                    '" alt="Fartopia footer decoration" class="w-10 scale-x-[-1] h-auto object-cover"></div>',
                                1
                            )),
                    ]),
                ])
            );
        },
    },
    As = "/img/gwhatsapp.png",
    ys = {},
    Hs = {
        class: "z-[1008] bounce fixed bottom-8 right-2 md:right-5 flex items-end flex-col gap-2",
        "aria-label": "WhatsApp contact",
    };
function $s(e, t) {
    return (
        i(),
        c(
            "aside",
            Hs,
            t[0] ||
                (t[0] = [
                    a(
                        "a",
                        {
                            href: "https://chat.whatsapp.com/Gjq5lkWYkJoBNavXTWlOP3?mode=ems_copy_c",
                            class: "cursor-pointer flex hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-green-500 rounded-full",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            "aria-label": "Contact us on WhatsApp",
                        },
                        [
                            a("img", {
                                src: As,
                                alt: "WhatsApp contact button",
                                class: "w-10 md:w-16 h-auto drop-shadow-lg",
                                loading: "lazy",
                            }),
                        ],
                        -1
                    ),
                ])
        )
    );
}
const Is = X5(ys, [["render", $s]]),
    Vs = "/img/discord.png",
    Bs = {},
    Ss = {
        class: "z-[1008] bounce fixed bottom-[6rem] md:bottom-[8rem] right-2 md:right-5 flex items-end flex-col gap-2",
        "aria-label": "Discord server",
    };
function Ls(e, t) {
    return (
        i(),
        c(
            "aside",
            Ss,
            t[0] ||
                (t[0] = [
                    a(
                        "a",
                        {
                            href: "https://discord.gg/Fartopia",
                            class: "cursor-pointer flex hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            "aria-label": "Contact us on Discord",
                        },
                        [
                            a("img", {
                                src: Vs,
                                alt: "Discord server button",
                                class: "w-10 md:w-16 h-auto drop-shadow-lg",
                                loading: "lazy",
                            }),
                        ],
                        -1
                    ),
                ])
        )
    );
}
const Ts = X5(Bs, [["render", Ls]]),
    Ps = { class: "ghost-container hidden md:block" },
    Es = ["src"],
    ks = 12,
    Ds = {
        __name: "SnowComponent",
        setup(e) {
            const t = V0([]),
                r = ["/img/ghost.png", "/img/bat.png"],
                n = (d) => ({
                    id: d,
                    x: Math.random() * 100,
                    y: Math.random() * 100,
                    dx: (Math.random() - 0.05) * 0.02,
                    dy: (Math.random() - 0.05) * 0.02,
                    size: Math.random() * 25 + 35,
                    opacity: Math.random() * 0.4 + 0.4,
                    image: r[Math.floor(Math.random() * r.length)],
                }),
                l = () => {
                    t.value = [];
                    for (let d = 0; d < ks; d++) t.value.push(n(d));
                };
            let o;
            const s = () => {
                t.value.forEach((d) => {
                    (d.x += d.dx),
                        (d.y += d.dy),
                        (d.rotation += 0.06),
                        (d.x < 0 || d.x > 100) && (d.dx *= -1),
                        (d.y < 0 || d.y > 100) && (d.dy *= -1),
                        Math.random() < 0.01 &&
                            ((d.dx += (Math.random() - 0.5) * 0.02),
                            (d.dy += (Math.random() - 0.5) * 0.02));
                }),
                    (o = requestAnimationFrame(s));
            };
            return (
                m5(() => {
                    l(), (o = requestAnimationFrame(s));
                }),
                x5(() => {
                    cancelAnimationFrame(o);
                }),
                (d, u) => (
                    i(),
                    c("div", Ps, [
                        (i(!0),
                        c(
                            o0,
                            null,
                            e5(
                                t.value,
                                (p) => (
                                    i(),
                                    c(
                                        "img",
                                        {
                                            key: p.id,
                                            src: p.image,
                                            class: "ghost",
                                            style: H5({
                                                left: p.x + "%",
                                                top: p.y + "%",
                                                width: p.size + "px",
                                                height: p.size + "px",
                                                opacity: p.opacity,
                                                transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`,
                                            }),
                                        },
                                        null,
                                        12,
                                        Es
                                    )
                                )
                            ),
                            128
                        )),
                    ])
                )
            );
        },
    },
    Os = X5(Ds, [["__scopeId", "data-v-30376632"]]),
    Rs = "/assets/mps-logo-halloween-DcvwMfDq.png",
    Fs = {
        key: 0,
        class: "fixed inset-0 z-[9999] backdrop-blur-md bg-black/40 flex items-center justify-center",
    },
    js = {
        class: "modal w-[80%] h-auto md:w-[70%] xl:w-[50%] md:h-[25rem] bg-[#1a1919]/60 backdrop-blur-3xl rounded-3xl md:rounded-[5rem] border-2 border-gray-700/20",
    },
    Ns = {
        class: "text-center flex h-full w-full justify-start items-center flex-col py-7 px-2 md:py-10 md:px-8",
    },
    Us = {
        __name: "WelcomeScreen",
        setup(e) {
            const t = V0(!0),
                r = new Audio("/audio/bgm.mp3");
            function n() {
                (r.loop = !0),
                    (r.volume = 0.6),
                    r.play().catch((l) => {
                        console.warn("Autoplay blocked:", l);
                    }),
                    (t.value = !1);
            }
            return (l, o) => (
                i(),
                _7(
                    Lr,
                    { name: "fade" },
                    {
                        default: De(() => [
                            t.value
                                ? (i(),
                                  c("div", Fs, [
                                      a("div", js, [
                                          a("div", Ns, [
                                              o[0] ||
                                                  (o[0] = a(
                                                      "img",
                                                      {
                                                          src: Rs,
                                                          alt: "",
                                                          class: "h-14 w-auto",
                                                      },
                                                      null,
                                                      -1
                                                  )),
                                              o[1] ||
                                                  (o[1] = a(
                                                      "h1",
                                                      {
                                                          class: "md:flex hidden shimmer-text font-bold text-lg md:text-2xl mt-4",
                                                      },
                                                      " Welcome To Fartopia Private Server ",
                                                      -1
                                                  )),
                                              o[2] ||
                                                  (o[2] = a(
                                                      "h1",
                                                      {
                                                          class: "shimmer-text md:hidden font-bold text-lg md:text-2xl mt-4",
                                                      },
                                                      " Welcome To Fartopia ",
                                                      -1
                                                  )),
                                              o[3] ||
                                                  (o[3] = a(
                                                      "p",
                                                      {
                                                          class: "text-slate-100 text-sm md:text-lg mt-3",
                                                      },
                                                      " Discover exclusive features, meet incredible players from around the world, and dive into a community built for epic journeys and unforgettable experiences. ",
                                                      -1
                                                  )),
                                              o[4] ||
                                                  (o[4] = a(
                                                      "p",
                                                      {
                                                          class: "text-slate-100 text-sm md:text-md mt-4",
                                                      },
                                                      [
                                                          a(
                                                              "span",
                                                              {
                                                                  class: "shimmer-text",
                                                              },
                                                              "Ready? "
                                                          ),
                                                          l0(
                                                              "Press the button below to begin! "
                                                          ),
                                                      ],
                                                      -1
                                                  )),
                                              a(
                                                  "button",
                                                  {
                                                      onClick: l7(n, [
                                                          "prevent",
                                                      ]),
                                                      class: "mt-2 text-white py-3 px-14 md:py-3 md:px-10 bg-gradient-to-br from-orange-500 via-orange-400 to-orange-300 hover:bg-gradient-to-tr hover:from-orange-500 hover:via-orange-400 hover:to-orange-300 transition-all duration-1000 ease-in-out rounded-2xl md:rounded-lg",
                                                  },
                                                  " Press Me! "
                                              ),
                                          ]),
                                      ]),
                                  ]))
                                : F5("", !0),
                        ]),
                        _: 1,
                    }
                )
            );
        },
    },
    zs = X5(Us, [["__scopeId", "data-v-3550fb3e"]]),
    Ws = { id: "app" },
    Ks = {
        class: "w-full h-auto flex flex-col justify-center items-center text-slate-100 font-sans scroll-smooth",
    },
    qs = {
        __name: "App",
        setup(e) {
            const t = V0(!1),
                r = V0(""),
                n = V0([
                    { text: "Home", href: "#home" },
                    { text: "Tutorial", href: "#tutorial" },
                    { text: "Features", href: "#feature" },
                    { text: "About", href: "#about" },
                    { text: "Community", href: "#community" },
                    { text: "Teams", href: "#teams" },
                ]);
            let l = null;
            const o = () => {
                    l ||
                        (l = setTimeout(() => {
                            t.value = window.scrollY > 50;
                            let d = "";
                            n.value.forEach((u) => {
                                const p = document.querySelector(u.href);
                                if (p) {
                                    const w =
                                            p.getBoundingClientRect().top +
                                            window.scrollY -
                                            100,
                                        M = p.clientHeight;
                                    window.scrollY >= w &&
                                        window.scrollY < w + M &&
                                        (d = u.href.replace("#", ""));
                                }
                            }),
                                (r.value = d),
                                (l = null);
                        }, 10));
                },
                s = (d) => {
                    const u = document.querySelector(d);
                    if (u) {
                        const p = u.offsetTop - 80;
                        window.scrollTo({ top: p, behavior: "smooth" });
                    }
                };
            return (
                m5(() => {
                    window.addEventListener("scroll", o, { passive: !0 }), o();
                }),
                x5(() => {
                    window.removeEventListener("scroll", o);
                }),
                (d, u) => (
                    i(),
                    c("div", Ws, [
                        F(
                            wc,
                            {
                                "is-scrolled": t.value,
                                "active-section": r.value,
                                links: n.value,
                                onScrollToSection: s,
                            },
                            null,
                            8,
                            ["is-scrolled", "active-section", "links"]
                        ),
                        a("main", Ks, [
                            F(Mc, { onScrollToSection: s }),
                            F(Rc),
                            F(Kc),
                            F(Yc),
                            F(is),
                            F(xs),
                        ]),
                        F(Cs),
                        F(Is),
                        F(Ts),
                        F(Os),
                        F(zs),
                    ])
                )
            );
        },
    };
an(qs).mount("#app");
