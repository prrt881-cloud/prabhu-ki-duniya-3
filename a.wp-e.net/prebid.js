/* prebid.js v10.9.0
Updated: 2026-06-11
Modules: consentManagementUsp, consentManagementTcf, tcfControl, 33acrossBidAdapter, criteoBidAdapter, ixBidAdapter, openxBidAdapter, pubmaticBidAdapter, rubiconBidAdapter, sovrnBidAdapter, tripleliftBidAdapter, sharethroughBidAdapter, equativBidAdapter, inmobiBidAdapter, vrtcalBidAdapter, userId, unifiedIdSystem, sharedIdSystem, criteoIdSystem, 33acrossIdSystem */
if (window.pbjs && window.pbjs.libLoaded) try {
    window.pbjs.getConfig("debug") && console.warn("Attempted to load a copy of Prebid.js that clashes with the existing 'pbjs' instance. Load aborted.")
} catch (e) {} else(function() {
    (() => {
        var r, e = {
                8928: (r, e, t) => {
                    function n(r, e, t, n, o) {
                        for (e = e.split ? e.split(".") : e, n = 0; n < e.length; n++) r = r ? r[e[n]] : o;
                        return r === o ? t : r
                    }
                    t.d(e, {
                        A: () => n
                    })
                },
                5481: r => {
                    /*
                     * @license MIT
                     * Fun Hooks v1.1.0
                     * (c) @snapwich
                     */
                    i.SYNC = 1, i.ASYNC = 2, i.QUEUE = 4;
                    var e = "fun-hooks",
                        t = Object.freeze({
                            ready: 0
                        }),
                        n = new WeakMap;

                    function o(r, e) {
                        return Array.prototype.slice.call(r, e)
                    }

                    function i(r) {
                        var a, f = {},
                            c = [];

                        function u(r, e) {
                            return "function" == typeof r ? y.call(null, "sync", r, e) : "string" == typeof r && "function" == typeof e ? y.apply(null, arguments) : "object" == typeof r ? l.apply(null, arguments) : void 0
                        }

                        function l(r, e, t) {
                            var n = !0;
                            void 0 === e && (e = Object.getOwnPropertyNames(r).filter((r => !r.match(/^_/))), n = !1);
                            var o = {},
                                i = ["constructor"];
                            do {
                                e.forEach((function(e) {
                                    var n = e.match(/(?:(sync|async):)?(.+)/),
                                        a = n[1] || "sync",
                                        f = n[2];
                                    if (!o[f] && "function" == typeof r[f] && -1 === i.indexOf(f)) {
                                        var c = r[f];
                                        o[f] = r[f] = y(a, c, t ? [t, f] : void 0)
                                    }
                                })), r = Object.getPrototypeOf(r)
                            } while (n && r);
                            return o
                        }

                        function p(r) {
                            var t = Array.isArray(r) ? r : r.split(".");
                            return t.reduce((function(n, o, i) {
                                var f = n[o],
                                    u = !1;
                                return f || (i === t.length - 1 ? (a || c.push((function() {
                                    u || console.warn(e + ": referenced '" + r + "' but it was never created")
                                })), n[o] = s((function(r) {
                                    n[o] = r, u = !0
                                }))) : n[o] = {})
                            }), f)
                        }

                        function s(r) {
                            var e = [],
                                t = [],
                                o = function() {},
                                i = {
                                    before: function(r, t) {
                                        return f.call(this, e, "before", r, t)
                                    },
                                    after: function(r, e) {
                                        return f.call(this, t, "after", r, e)
                                    },
                                    getHooks: function(r) {
                                        var n = e.concat(t);
                                        "object" == typeof r && (n = n.filter((function(e) {
                                            return Object.keys(r).every((function(t) {
                                                return e[t] === r[t]
                                            }))
                                        })));
                                        try {
                                            Object.assign(n, {
                                                remove: function() {
                                                    return n.forEach((function(r) {
                                                        r.remove()
                                                    })), this
                                                }
                                            })
                                        } catch (r) {
                                            console.error("error adding `remove` to array, did you modify Array.prototype?")
                                        }
                                        return n
                                    },
                                    removeAll: function() {
                                        return this.getHooks().remove()
                                    }
                                },
                                a = {
                                    install: function(n, i, a) {
                                        this.type = n, o = a, a(e, t), r && r(i)
                                    }
                                };
                            return n.set(i.after, a), i;

                            function f(r, n, i, a) {
                                var f = {
                                    hook: i,
                                    type: n,
                                    priority: a || 10,
                                    remove: function() {
                                        var n = r.indexOf(f); - 1 !== n && (r.splice(n, 1), o(e, t))
                                    }
                                };
                                return r.push(f), r.sort((function(r, e) {
                                    return e.priority - r.priority
                                })), o(e, t), this
                            }
                        }

                        function y(t, f, u) {
                            var l = f.after && n.get(f.after);
                            if (l) {
                                if (l.type !== t) throw e + ": recreated hookable with different type";
                                return f
                            }
                            var y, v = u ? p(u) : s(),
                                d = {
                                    get: function(r, e) {
                                        return v[e] || Reflect.get.apply(Reflect, arguments)
                                    }
                                };
                            a || c.push(b);
                            var h = new Proxy(f, d);
                            return n.get(h.after).install(t, h, (function(r, e) {
                                var n, i = [];
                                r.length || e.length ? (r.forEach(a), n = i.push(void 0) - 1, e.forEach(a), y = function(r, e, a) {
                                    var f, c = i.slice(),
                                        u = 0,
                                        l = "async" === t && "function" == typeof a[a.length - 1] && a.pop();

                                    function p(r) {
                                        "sync" === t ? f = r : l && l.apply(null, arguments)
                                    }

                                    function s(r) {
                                        if (c[u]) {
                                            var n = o(arguments);
                                            return s.bail = p, n.unshift(s), c[u++].apply(e, n)
                                        }
                                        "sync" === t ? f = r : l && l.apply(null, arguments)
                                    }
                                    return c[n] = function() {
                                        var n = o(arguments, 1);
                                        "async" === t && l && (delete s.bail, n.push(s));
                                        var i = r.apply(e, n);
                                        "sync" === t && s(i)
                                    }, s.apply(null, a), f
                                }) : y = void 0;

                                function a(r) {
                                    i.push(r.hook)
                                }
                                b()
                            })), h;

                            function b() {
                                !a && ("sync" !== t || r.ready & i.SYNC) && ("async" !== t || r.ready & i.ASYNC) ? "sync" !== t && r.ready & i.QUEUE ? d.apply = function() {
                                    var r = arguments;
                                    c.push((function() {
                                        h.apply(r[1], r[2])
                                    }))
                                } : d.apply = function() {
                                    throw e + ": hooked function not ready"
                                } : d.apply = y
                            }
                        }
                        return (r = Object.assign({}, t, r)).ready ? u.ready = function() {
                            a = !0,
                                function(r) {
                                    for (var e; e = r.shift();) e()
                                }(c)
                        } : a = !0, u.get = p, u
                    }
                    r.exports = i
                },
                3715: (r, e, t) => {
                    t.d(e, {
                        A: () => n
                    });
                    const n = {
                        pbGlobal: "pbjs",
                        defineGlobal: !0,
                        features: {
                            NATIVE: !0,
                            VIDEO: !0,
                            UID2_CSTG: !0,
                            GREEDY: !1,
                            AUDIO: !0,
                            LOG_NON_ERROR: !0,
                            LOG_ERROR: !0
                        },
                        distUrlBase: "https://cdn.jsdelivr.net/npm/prebid.js@10.9.0/dist/chunks/",
                        skipCalls: {}
                    }
                },
                3435: (r, e, t) => {
                    function n(r, e, t) {
                        e.split && (e = e.split("."));
                        for (var n, o, i = 0, a = e.length, f = r; i < a && "__proto__" != (o = "" + e[i++]) && "constructor" !== o && "prototype" !== o;) f = f[o] = i === a ? t : typeof(n = f[o]) == typeof e ? n : 0 * e[i] != 0 || ~("" + e[i]).indexOf(".") ? {} : []
                    }
                    t.d(e, {
                        J: () => n
                    })
                },
                1490: (r, e, t) => {
                    function n(r) {
                        var e, t, o;
                        if (Array.isArray(r)) {
                            for (t = Array(e = r.length); e--;) t[e] = (o = r[e]) && "object" == typeof o ? n(o) : o;
                            return t
                        }
                        if ("[object Object]" === Object.prototype.toString.call(r)) {
                            for (e in t = {}, r) "__proto__" === e ? Object.defineProperty(t, e, {
                                value: n(r[e]),
                                configurable: !0,
                                enumerable: !0,
                                writable: !0
                            }) : t[e] = (o = r[e]) && "object" == typeof o ? n(o) : o;
                            return t
                        }
                        return r
                    }
                    t.d(e, {
                        Q: () => n
                    })
                }
            },
            t = {};

        function n(r) {
            var o = t[r];
            if (void 0 !== o) return o.exports;
            var i = t[r] = {
                exports: {}
            };
            return e[r](i, i.exports, n), i.exports
        }
        n.m = e, r = [], n.O = (e, t, o, i) => {
            if (!t) {
                var a = 1 / 0;
                for (l = 0; l < r.length; l++) {
                    for (var [t, o, i] = r[l], f = !0, c = 0; c < t.length; c++)(!1 & i || a >= i) && Object.keys(n.O).every((r => n.O[r](t[c]))) ? t.splice(c--, 1) : (f = !1, i < a && (a = i));
                    if (f) {
                        r.splice(l--, 1);
                        var u = o();
                        void 0 !== u && (e = u)
                    }
                }
                return e
            }
            i = i || 0;
            for (var l = r.length; l > 0 && r[l - 1][2] > i; l--) r[l] = r[l - 1];
            r[l] = [t, o, i]
        }, n.n = r => {
            var e = r && r.__esModule ? () => r.default : () => r;
            return n.d(e, {
                a: e
            }), e
        }, n.d = (r, e) => {
            for (var t in e) n.o(e, t) && !n.o(r, t) && Object.defineProperty(r, t, {
                enumerable: !0,
                get: e[t]
            })
        }, n.o = (r, e) => Object.prototype.hasOwnProperty.call(r, e), n.r = r => {
            "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(r, Symbol.toStringTag, {
                value: "Module"
            }), Object.defineProperty(r, "__esModule", {
                value: !0
            })
        }, (() => {
            var r = {
                9673: 0
            };
            n.O.j = e => 0 === r[e];
            var e = (e, t) => {
                    var o, i, [a, f, c] = t,
                        u = 0;
                    if (a.some((e => 0 !== r[e]))) {
                        for (o in f) n.o(f, o) && (n.m[o] = f[o]);
                        if (c) var l = c(n)
                    }
                    for (e && e(t); u < a.length; u++) i = a[u], n.o(r, i) && r[i] && r[i][0](), r[i] = 0;
                    return n.O(l)
                },
                t = self.pbjsChunk = self.pbjsChunk || [];
            t.forEach(e.bind(null, 0)), t.push = e.bind(null, t.push.bind(t))
        })();
        var o = n.O(void 0, [802, 7769, 1085], (() => n(1438)));
        o = n.O(o)
    })();
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [802], {
            7464: (e, t, n) => {
                n.d(t, {
                    A4: () => c,
                    J7: () => l,
                    Pg: () => u
                });
                var r = n(5049),
                    i = n(466),
                    o = n(1748),
                    s = n(736);
                const a = (0, o.m)(),
                    d = "outstream";

                function c(e) {
                    const {
                        url: t,
                        config: n,
                        id: o,
                        callback: c,
                        loaded: l,
                        adUnitCode: u,
                        renderNow: g
                    } = e;
                    this.url = t, this.config = n, this.handlers = {}, this.id = o, this.renderNow = g, this.adUnitCode = u, this.loaded = l, this.cmd = [], this.push = e => {
                        "function" == typeof e ? this.loaded ? e.call() : this.cmd.push(e) : (0, i.logError)("Commands given to Renderer.push must be wrapped in a function")
                    }, this.callback = c || (() => {
                        this.loaded = !0, this.process()
                    }), this.render = function() {
                        const e = arguments,
                            n = () => {
                                this._render ? this._render.apply(this, e) : (0, i.logWarn)("No render function was provided, please use .setRender on the renderer")
                            };
                        ! function(e) {
                            const t = a.adUnits.find((t => t.code === e));
                            if (!t) return !1;
                            const n = t ? .renderer,
                                r = !!(n && n.url && n.render),
                                i = t ? .mediaTypes ? .video ? .renderer,
                                o = !!(i && i.url && i.render);
                            return !!(r && !0 !== n.backupOnly || o && !0 !== i.backupOnly)
                        }(u) ? g ? n() : (this.cmd.unshift(n), (0, r.R)(t, s.tp, d, this.callback, this.documentContext)): ((0, i.logWarn)(`External Js not loaded by Renderer since renderer url and callback is already defined on adUnit ${u}`), n())
                    }.bind(this)
                }

                function l(e) {
                    return !(!e || !e.url && !e.renderNow)
                }

                function u(e, t, n) {
                    let r = null;
                    e.config && e.config.documentResolver && (r = e.config.documentResolver(t, document, n)), r || (r = document), e.documentContext = r, e.render(t, e.documentContext)
                }
                c.install = function(e) {
                    let {
                        url: t,
                        config: n,
                        id: r,
                        callback: i,
                        loaded: o,
                        adUnitCode: s,
                        renderNow: a
                    } = e;
                    return new c({
                        url: t,
                        config: n,
                        id: r,
                        callback: i,
                        loaded: o,
                        adUnitCode: s,
                        renderNow: a
                    })
                }, c.prototype.getConfig = function() {
                    return this.config
                }, c.prototype.setRender = function(e) {
                    this._render = e
                }, c.prototype.setEventHandlers = function(e) {
                    this.handlers = e
                }, c.prototype.handleVideoEvent = function(e) {
                    let {
                        id: t,
                        eventName: n
                    } = e;
                    "function" == typeof this.handlers[n] && this.handlers[n](), (0, i.logMessage)(`Prebid Renderer event for id ${t} type ${n}`)
                }, c.prototype.process = function() {
                    for (; this.cmd.length > 0;) try {
                        this.cmd.shift().call()
                    } catch (e) {
                        (0, i.logError)(`Error processing Renderer command on ad unit '${this.adUnitCode}':`, e)
                    }
                }
            },
            5808: (e, t, n) => {
                n.d(t, {
                    DL: () => l,
                    Ml: () => i,
                    Ue: () => r,
                    VJ: () => g,
                    hE: () => u,
                    hq: () => c,
                    mo: () => d,
                    pY: () => f,
                    qX: () => o,
                    uc: () => a,
                    yg: () => p,
                    yl: () => s
                });
                const r = "accessDevice",
                    i = "syncUser",
                    o = "enrichUfpd",
                    s = "enrichEids",
                    a = "fetchBids",
                    d = "reportAnalytics",
                    c = "transmitEids",
                    l = "transmitUfpd",
                    u = "transmitPreciseGeo",
                    g = "transmitTid",
                    f = "loadExternalScript",
                    p = "accessRequestCredentials"
            },
            7610: (e, t, n) => {
                n.d(t, {
                    s: () => i
                });
                var r = n(8668);
                const i = (0, n(5291).ZI)((e => r.Ay.resolveAlias(e)))
            },
            736: (e, t, n) => {
                n.d(t, {
                    Tn: () => a,
                    fW: () => o,
                    tW: () => i,
                    tp: () => r,
                    zu: () => s
                });
                const r = "prebid",
                    i = "bidder",
                    o = "userId",
                    s = "rtd",
                    a = "analytics"
            },
            5291: (e, t, n) => {
                n.d(t, {
                    Dk: () => s,
                    Ez: () => l,
                    Ii: () => o,
                    OI: () => u,
                    TQ: () => h,
                    U3: () => b,
                    XG: () => g,
                    ZI: () => m,
                    Zw: () => c,
                    bt: () => f,
                    e3: () => p,
                    iK: () => a,
                    q7: () => d
                });
                var r = n(736),
                    i = n(2592);
                const o = "component",
                    s = o + "Type",
                    a = o + "Name",
                    d = "adapterCode",
                    c = "storageType",
                    l = "storageKey",
                    u = "write",
                    g = "configName",
                    f = "syncType",
                    p = "syncUrl",
                    h = "_config";

                function m(e) {
                    return function(t, n, i) {
                        const c = {
                            [s]: t,
                            [a]: n,
                            [o]: `${t}.${n}`
                        };
                        return t === r.tW && (c[d] = e(n)), b(Object.assign(c, i))
                    }
                }
                const b = (0, i.A_)("sync", (e => e))
            },
            3202: (e, t, n) => {
                n.d(t, {
                    io: () => s,
                    qB: () => o
                });
                var r = n(466),
                    i = n(5291);
                const [o, s] = function() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, r.prefixLog)("Activity control:");
                    const t = {};

                    function n(e) {
                        return t[e] = t[e] || [], t[e]
                    }

                    function o(t, n, r, o) {
                        let s;
                        try {
                            s = r(o)
                        } catch (r) {
                            e.logError(`Exception in rule ${n} for '${t}'`, r), s = {
                                allow: !1,
                                reason: r
                            }
                        }
                        return s && Object.assign({
                            activity: t,
                            name: n,
                            component: o[i.Ii]
                        }, s)
                    }
                    const s = {};

                    function a(t) {
                        let {
                            activity: n,
                            name: r,
                            allow: i,
                            reason: o,
                            component: a
                        } = t;
                        const d = `${r} ${i?"allowed":"denied"} '${n}' for '${a}'${o?":":""}`,
                            c = s.hasOwnProperty(d);
                        if (c && clearTimeout(s[d]), s[d] = setTimeout((() => delete s[d]), 1e3), !c) {
                            const t = [d];
                            o && t.push(o), (i ? e.logInfo : e.logWarn).apply(e, t)
                        }
                    }
                    return [function(e, t, r) {
                        let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 10;
                        const o = n(e),
                            s = o.findIndex((e => {
                                let [t] = e;
                                return i < t
                            })),
                            a = [i, t, r];
                        return o.splice(s < 0 ? o.length : s, 0, a),
                            function() {
                                const e = o.indexOf(a);
                                e >= 0 && o.splice(e, 1)
                            }
                    }, function(e, t) {
                        let r, i;
                        for (const [s, d, c] of n(e)) {
                            if (r !== s && i) break;
                            r = s;
                            const n = o(e, d, c, t);
                            if (n) {
                                if (!n.allow) return a(n), !1;
                                i = n
                            }
                        }
                        return i && a(i), !0
                    }]
                }()
            },
            1852: (e, t, n) => {
                n.d(t, {
                    $A: () => I,
                    BS: () => P,
                    Hh: () => W,
                    Pk: () => N,
                    Uc: () => O,
                    XO: () => M,
                    bw: () => _,
                    n6: () => C,
                    qn: () => $,
                    vB: () => j,
                    vW: () => R,
                    vd: () => k
                });
                var r = n(466),
                    i = n(8014),
                    o = n(1418),
                    s = n(1933),
                    a = n(7464),
                    d = n(9794),
                    c = n(3006),
                    l = n(5144),
                    u = n(2592),
                    g = n(356),
                    f = n(3064),
                    p = n(8668),
                    h = n(7841),
                    m = n(869),
                    b = n(2122);
                const {
                    AD_RENDER_FAILED: y,
                    AD_RENDER_SUCCEEDED: v,
                    STALE_RENDER: E,
                    BID_WON: A,
                    EXPIRED_RENDER: w
                } = o.qY, {
                    EXCEPTION: T
                } = o.as, I = (0, u.A_)("sync", (function(e) {
                    return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : f.U9.resolve()).then((t => t ? ? c.n.findBidByAdId(e))).catch((() => {}))
                })), C = (0, u.A_)("sync", (function(e) {
                    ((0, b.$T)(e.eventtrackers)[b.RO] ? .[b.Ni] || []).forEach((e => (0, r.triggerPixel)(e))), i.Ic(A, e), c.n.addWinningBid(e)
                }));

                function S(e) {
                    let {
                        reason: t,
                        message: n,
                        bid: o,
                        id: s
                    } = e;
                    const a = {
                        reason: t,
                        message: n
                    };
                    o && (a.bid = o, a.adId = o.adId), s && (a.adId = s), (0, r.logError)(`Error rendering ad (id: ${s}): ${n}`), i.Ic(y, a)
                }

                function B(e) {
                    let {
                        doc: t,
                        bid: n,
                        id: r
                    } = e;
                    const o = {
                        doc: t,
                        bid: n,
                        adId: r
                    };
                    p.Ay.callAdRenderSucceededBidder(n.adapterCode || n.bidder, n), i.Ic(v, o)
                }

                function O(e, t) {
                    switch (e.event) {
                        case o.qY.AD_RENDER_FAILED:
                            S({
                                bid: t,
                                id: t.adId,
                                reason: e.info.reason,
                                message: e.info.message
                            });
                            break;
                        case o.qY.AD_RENDER_SUCCEEDED:
                            B({
                                doc: null,
                                bid: t,
                                id: t.adId
                            });
                            break;
                        default:
                            (0, r.logError)(`Received event request for unsupported event: '${e.event}' (adId: '${t.adId}')`)
                    }
                }

                function R(e, t, n) {
                    let {
                        resizeFn: r,
                        fireTrackers: i = g.vO
                    } = n;
                    if ("resizeNativeHeight" === e.action) r(e.width, e.height);
                    else i(e, t)
                }
                const U = {
                    [o.nl.EVENT]: O
                };
                U[o.nl.NATIVE] = R;
                const k = (0, u.A_)("sync", (function(e, t) {
                        const {
                            ad: n,
                            adUrl: i,
                            cpm: o,
                            originalCpm: s,
                            width: a,
                            height: d,
                            instl: c
                        } = e, l = {
                            AUCTION_PRICE: s || o,
                            CLICKTHROUGH: t ? .clickUrl || ""
                        };
                        return {
                            ad: (0, r.replaceMacros)(n, l),
                            adUrl: (0, r.replaceMacros)(i, l),
                            width: a,
                            height: d,
                            instl: c
                        }
                    })),
                    D = (0, u.A_)("sync", (function(e) {
                        let {
                            renderFn: t,
                            resizeFn: n,
                            bidResponse: i,
                            options: s,
                            doc: a,
                            isMainDocument: c = a === document && !(0, r.inIframe)()
                        } = e;
                        const l = i.mediaType === d.G_;
                        if (c || l) return void S({
                            reason: o.as.PREVENT_WRITING_ON_MAIN_DOCUMENT,
                            message: l ? "Cannot render video ad without a renderer" : "renderAd was prevented from writing to the main document.",
                            bid: i,
                            id: i.adId
                        });
                        const u = k(i, s);
                        t(Object.assign({
                            adId: i.adId
                        }, u));
                        const {
                            width: g,
                            height: f
                        } = u;
                        null != (g ? ? f) && n(g, f)
                    }));

                function _(e) {
                    let {
                        renderFn: t,
                        resizeFn: n,
                        adId: a,
                        options: d,
                        bidResponse: c,
                        doc: l
                    } = e;
                    W(c, (() => {
                        if (null != c) {
                            if ((c.status !== o.tl.RENDERED || ((0, r.logWarn)(`Ad id ${a} has been rendered before`), i.Ic(E, c), !s.$W.getConfig("auctionOptions") ? .suppressStaleRender)) && (m.uW.isBidNotExpired(c) || ((0, r.logWarn)(`Ad id ${a} has been expired`), i.Ic(w, c), !s.$W.getConfig("auctionOptions") ? .suppressExpiredRender))) try {
                                D({
                                    renderFn: t,
                                    resizeFn: n,
                                    bidResponse: c,
                                    options: d,
                                    doc: l
                                })
                            } catch (e) {
                                S({
                                    reason: o.as.EXCEPTION,
                                    message: e.message,
                                    id: a,
                                    bid: c
                                })
                            }
                        } else S({
                            reason: o.as.CANNOT_FIND_AD,
                            message: `Cannot find ad '${a}'`,
                            id: a
                        })
                    }))
                }

                function $(e) {
                    const t = (0, h.BO)(e.metrics);
                    t.checkpoint("bidRender"), t.timeBetween("bidWon", "bidRender", "render.deferred"), t.timeBetween("auctionEnd", "bidRender", "render.pending"), t.timeBetween("requestBids", "bidRender", "render.e2e"), e.status = o.tl.RENDERED
                }
                D.before((function(e, t) {
                    const {
                        bidResponse: n,
                        doc: r
                    } = t;
                    (0, a.J7)(n.renderer) ? ((0, a.Pg)(n.renderer, n, r), B({
                        doc: r,
                        bid: n,
                        id: n.adId
                    }), e.bail()) : e(t)
                }), 100);
                const q = new WeakMap,
                    x = new WeakSet;

                function W(e, t) {
                    null != e ? (q.set(e, t), e.deferRendering || j(e), N(e)) : t()
                }

                function N(e) {
                    x.has(e) || (x.add(e), C(e))
                }

                function j(e) {
                    const t = q.get(e);
                    t && (t(), $(e), q.delete(e))
                }

                function P(e, t, n) {
                    let i;

                    function s(e, n) {
                        S(Object.assign({
                            id: t,
                            bid: i
                        }, {
                            reason: e,
                            message: n
                        }))
                    }

                    function a(t, n) {
                        const r = e.defaultView ? .frameElement;
                        r && (t && (r.width = t, r.style.width && (r.style.width = `${t}px`)), n && (r.height = n, r.style.height && (r.style.height = `${n}px`)))
                    }
                    const d = (c = {
                        resizeFn: a
                    }, function(e, t, n) {
                        U.hasOwnProperty(e) && U[e](t, n, c)
                    });
                    var c;

                    function u(t) {
                        t.ad ? (e.write(t.ad), e.close(), B({
                            doc: e,
                            bid: i,
                            id: i.adId
                        })) : (0, l.HH)(i).then((n => n(t, {
                            sendMessage: (e, t) => d(e, t, i),
                            mkFrame: r.createIframe
                        }, e.defaultView))).then((() => B({
                            doc: e,
                            bid: i,
                            id: i.adId
                        })), (e => {
                            s(e ? .reason || o.as.EXCEPTION, e ? .message), e ? .stack && (0, r.logError)(e)
                        }));
                        const n = document.createComment(`Creative ${i.creativeId} served by ${i.bidder} Prebid.js Header Bidding`);
                        (0, r.insertElement)(n, e, "html")
                    }
                    try {
                        t && e ? I(t).then((r => {
                            i = r, _({
                                renderFn: u,
                                resizeFn: a,
                                adId: t,
                                options: {
                                    clickUrl: n ? .clickThrough
                                },
                                bidResponse: r,
                                doc: e
                            })
                        })) : s(o.as.MISSING_DOC_OR_ADID, "missing " + (t ? "doc" : "adId"))
                    } catch (e) {
                        s(T, e.message)
                    }
                }

                function M() {
                    if (!window.frames[o.IY])
                        if (document.body) {
                            const e = (0, r.createInvisibleIframe)();
                            e.name = o.IY, document.body.appendChild(e)
                        } else window.requestAnimationFrame(M)
                }
            },
            8668: (e, t, n) => {
                n.d(t, {
                    Ay: () => ge,
                    pX: () => se
                });
                var r = n(6665),
                    i = n(466),
                    o = n(356),
                    s = n(3556),
                    a = n(2201),
                    d = n(1933),
                    c = n(2592);
                const l = "requests",
                    u = "wins",
                    g = "auctions";
                let f = {};

                function p(e, t) {
                    const n = f[e] = f[e] || {
                        bidders: {}
                    };
                    return t ? (n.bidders[t] = n.bidders[t] || {}, n.bidders[t]) : n
                }

                function h(e, t) {
                    return function(n, r) {
                        const i = p(n, t && r);
                        return i[e] = (i[e] ? ? 0) + 1, i[e]
                    }
                }

                function m(e, t) {
                    return function(n, r) {
                        return p(n, t && r)[e] ? ? 0
                    }
                }
                const b = h(l, !1),
                    y = h(l, !0),
                    v = h(u, !0),
                    E = h(g, !1),
                    A = m(l, !1),
                    w = m(l, !0),
                    T = m(u, !0),
                    I = m(g, !1);
                var C = n(867),
                    S = n(1385),
                    B = n(8014),
                    O = n(1418),
                    R = n(7841),
                    U = n(3006),
                    k = n(736),
                    D = n(3202),
                    _ = n(5808),
                    $ = n(5291),
                    q = n(8928);
                const x = ["data", "ext.data", "yob", "gender", "keywords", "kwarray", "id", "buyeruid", "customdata"].map((e => `user.${e}`)).concat("device.ext.cdep"),
                    W = ["user.eids", "user.ext.eids"],
                    N = ["user.geo.lat", "user.geo.lon", "device.geo.lat", "device.geo.lon"],
                    j = ["device.ip"],
                    P = ["device.ipv6"];

                function M(e) {
                    return Object.assign({
                        get() {},
                        run(e, t, n, r, i) {
                            const o = n && n[r];
                            if (function(e) {
                                    return null != e && ("object" != typeof e || Object.keys(e).length > 0)
                                }(o) && i()) {
                                const e = this.get(o);
                                void 0 === e ? delete n[r] : n[r] = e
                            }
                        }
                    }, e)
                }

                function F(e) {
                    return e.forEach((e => {
                            e.paths = e.paths.map((e => {
                                const t = e.split("."),
                                    n = t.pop();
                                return [t.length > 0 ? t.join(".") : null, n]
                            }))
                        })),
                        function(t, n) {
                            const r = [];
                            for (var i = arguments.length, o = new Array(i > 2 ? i - 2 : 0), s = 2; s < i; s++) o[s - 2] = arguments[s];
                            const a = function(e) {
                                for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
                                return function(t) {
                                    return e.hasOwnProperty(t.name) || (e[t.name] = !!t.applies(...n)), e[t.name]
                                }
                            }(t, ...o);
                            return e.forEach((e => {
                                if (!1 !== t[e.name])
                                    for (const [i, o] of e.paths) {
                                        const s = null == i ? n : (0, q.A)(n, i);
                                        if (r.push(e.run(n, i, s, o, a.bind(null, e))), !1 === t[e.name]) return
                                    }
                            })), r.filter((e => null != e))
                        }
                }

                function G(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : D.io;
                    return function(n) {
                        return !t(e, n)
                    }
                }

                function L() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : D.io;
                    return [{
                        name: _.DL,
                        paths: x,
                        applies: G(_.DL, e)
                    }, {
                        name: _.hq,
                        paths: W,
                        applies: G(_.hq, e)
                    }, {
                        name: _.hE,
                        paths: N,
                        applies: G(_.hE, e),
                        get: e => Math.round(100 * (e + Number.EPSILON)) / 100
                    }, {
                        name: _.hE,
                        paths: j,
                        applies: G(_.hE, e),
                        get: e => function(e) {
                            if (!e) return null;
                            const t = e.split(".").map(Number);
                            if (4 != t.length) return null;
                            const n = [];
                            for (let e = 0; e < 4; e++) {
                                const t = Math.max(0, Math.min(8, 24 - 8 * e));
                                n.push(255 << 8 - t & 255)
                            }
                            return t.map(((e, t) => e & n[t])).join(".")
                        }(e)
                    }, {
                        name: _.hE,
                        paths: P,
                        applies: G(_.hE, e),
                        get: e => function(e) {
                            if (!e) return null;
                            let t = e.split(":").map((e => parseInt(e, 16)));
                            for (t = t.map((e => isNaN(e) ? 0 : e)); t.length < 8;) t.push(0);
                            if (8 != t.length) return null;
                            const n = [];
                            for (let e = 0; e < 8; e++) {
                                const t = Math.max(0, Math.min(16, 64 - 16 * e));
                                n.push(65535 << 16 - t & 65535)
                            }
                            return t.map(((e, t) => e & n[t])).map((e => e.toString(16))).join(":")
                        }(e)
                    }, {
                        name: _.VJ,
                        paths: ["source.tid"],
                        applies: G(_.VJ, e)
                    }].map(M)
                }
                const z = function() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : D.io;
                    const t = F(L(e)),
                        n = F(function() {
                            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : D.io;
                            return [{
                                name: _.hq,
                                paths: ["userId", "userIdAsEids"],
                                applies: G(_.hq, e)
                            }, {
                                name: _.VJ,
                                paths: ["ortb2Imp.ext.tid"],
                                applies: G(_.VJ, e)
                            }].map(M)
                        }(e));
                    return function(e) {
                        const r = {};
                        return {
                            ortb2: n => (t(r, n, e), n),
                            bidRequest: t => (n(r, t, e), t)
                        }
                    }
                }();
                (0, D.qB)(_.VJ, "enableTIDs config", (() => {
                    if (!d.$W.getConfig("enableTIDs")) return {
                        allow: !1,
                        reason: "TIDs are disabled"
                    }
                }));
                var H = n(2122);
                const V = "pbsBidAdapter",
                    Q = {
                        CLIENT: "client",
                        SERVER: "server"
                    },
                    J = {
                        isAllowed: D.io,
                        redact: z
                    },
                    K = {},
                    Y = {},
                    X = {};
                let Z = [];
                d.$W.getConfig("s2sConfig", (e => {
                    e && e.s2sConfig && (Z = (0, r.cy)(e.s2sConfig) ? e.s2sConfig : [e.s2sConfig])
                }));
                const ee = (0, $.ZI)((e => de.resolveAlias(e)));

                function te(e) {
                    return e.configName ? ? e.name
                }
                const ne = ["nativeParams", "nativeOrtbRequest", "renderer"];

                function re(e) {
                    let {
                        bidderCode: t,
                        auctionId: n,
                        bidderRequestId: o,
                        adUnits: s,
                        src: a,
                        metrics: d,
                        tids: c
                    } = e;
                    return s.reduce(((e, s) => {
                        const l = s.bids.filter((e => e.bidder === t));
                        return null == t && 0 === l.length && null != s.s2sBid && l.push({
                            bidder: null
                        }), e.push(l.reduce(((e, l) => {
                            c.hasOwnProperty(s.transactionId) || (c[s.transactionId] = (0, i.generateUUID)());
                            const u = null == (l = Object.assign({}, l, {
                                ortb2Imp: (0, i.mergeDeep)({}, s.ortb2Imp, l.ortb2Imp, {
                                    ext: {
                                        tid: c[s.transactionId]
                                    }
                                })
                            }, (0, r.SH)(s, ne))).mediaTypes ? s.mediaTypes : l.mediaTypes;
                            return (0, i.isValidMediaTypes)(u) ? l = Object.assign({}, l, {
                                mediaTypes: u
                            }) : (0, i.logError)(`mediaTypes is not correctly configured for adunit ${s.code}`), "client" === a && y(s.code, t), e.push(Object.assign({}, l, {
                                adUnitCode: s.code,
                                transactionId: s.transactionId,
                                adUnitId: s.adUnitId,
                                sizes: u ? .banner ? .sizes || u ? .video ? .playerSize || [],
                                bidId: l.bid_id || (0, i.generateUUID)(),
                                bidderRequestId: o,
                                auctionId: n,
                                src: a,
                                metrics: d,
                                auctionsCount: I(s.code),
                                bidRequestsCount: A(s.code),
                                bidderRequestsCount: w(s.code, l.bidder),
                                bidderWinsCount: T(s.code, l.bidder),
                                deferBilling: !!s.deferBilling
                            })), e
                        }), [])), e
                    }), []).reduce(i.flatten, []).filter((e => "" !== e))
                }
                const ie = (0, c.A_)("sync", (function(e, t) {
                    let {
                        getS2SBidders: n = se
                    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                    if (null == t) return e; {
                        const r = n(t);
                        return e.filter((e => {
                            if (!r.has(e.bidder)) return !1;
                            if (null == e.s2sConfigName) return !0;
                            const n = te(t);
                            return (Array.isArray(e.s2sConfigName) ? e.s2sConfigName : [e.s2sConfigName]).includes(n)
                        }))
                    }
                }), "filterBidsForAdUnit");
                const oe = (0, c.A_)("sync", ((e, t) => e), "setupAdUnitMediaTypes");

                function se(e) {
                    (0, r.cy)(e) || (e = [e]);
                    const t = new Set([null]);
                    return e.filter((e => e && e.enabled)).flatMap((e => e.bidders)).forEach((e => t.add(e))), t
                }
                const ae = (0, c.A_)("sync", (function(e, t) {
                        let {
                            getS2SBidders: n = se
                        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                        const r = n(t);
                        return (0, i.getBidderCodes)(e).reduce(((e, t) => (e[r.has(t) ? Q.SERVER : Q.CLIENT].push(t), e)), {
                            [Q.CLIENT]: [],
                            [Q.SERVER]: []
                        })
                    }), "partitionBidders"),
                    de = {
                        bidderRegistry: K,
                        analyticsRegistry: X,
                        aliasRegistry: Y,
                        makeBidRequests: (0, c.A_)("sync", (function(e, t, n, s, a) {
                            let c = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {},
                                l = arguments.length > 6 ? arguments[6] : void 0;
                            l = (0, R.BO)(l), B.Ic(O.qY.BEFORE_REQUEST_BIDS, e), (0, o.nk)(e), e.map((e => e.code)).filter(i.uniques).forEach(E), e.forEach((e => {
                                (0, r.Qd)(e.mediaTypes) || (e.mediaTypes = {}), e.bids = e.bids.filter((e => !e.bidder || J.isAllowed(_.uc, ee(k.tW, e.bidder)))), b(e.code)
                            })), e = oe(e, a);
                            let {
                                [Q.CLIENT]: u, [Q.SERVER]: g
                            } = ae(e, Z);
                            d.$W.getConfig("bidderSequence") === d.Ov && (u = (0, i.shuffle)(u));
                            const f = (0, C.EN)(),
                                p = [],
                                h = c.global || {},
                                m = c.bidder || {},
                                y = {},
                                v = {};

                            function A(e, t, n) {
                                const r = e.hasOwnProperty(t) ? e[t] : n();
                                return null != t && (e[t] = r), r
                            }

                            function w(e, t) {
                                const n = J.redact(null != t ? t : ee(k.tW, e.bidderCode)),
                                    r = A(y, e.bidderCode, i.generateUUID),
                                    o = Object.freeze(n.ortb2((0, i.mergeDeep)({}, h, m[e.bidderCode], {
                                        source: {
                                            tid: r
                                        }
                                    })));
                                return e.ortb2 = o, e.bids = e.bids.map((e => (e.ortb2 = o, n.bidRequest(e)))), e
                            }
                            Z.forEach((o => {
                                const s = function(e) {
                                    return ee(k.tp, V, {
                                        [$.XG]: te(e)
                                    })
                                }(o);
                                if (o && o.enabled && J.isAllowed(_.uc, s)) {
                                    const {
                                        adUnits: a,
                                        hasModuleBids: d
                                    } = function(e, t) {
                                        let n = (0, r.Go)(e),
                                            o = !1;
                                        return n.forEach((e => {
                                            const n = e.bids.filter((e => e.module === V && e.params ? .configName === te(t)));
                                            1 === n.length ? (e.s2sBid = n[0], o = !0, e.ortb2Imp = (0, i.mergeDeep)({}, e.s2sBid.ortb2Imp, e.ortb2Imp)) : n.length > 1 && (0, i.logWarn)('Multiple "module" bids for the same s2s configuration; all will be ignored', n), e.bids = ie(e.bids, t).map((e => (e.bid_id = (0, i.getUniqueIdentifierStr)(), e)))
                                        })), n = n.filter((e => !(t.filterBidderlessCalls && 1 === e.bids.length && null == e.bids[0].bidder || 0 === e.bids.length && null == e.s2sBid))), {
                                            adUnits: n,
                                            hasModuleBids: o
                                        }
                                    }(e, o), c = (0, i.generateUUID)();
                                    (0 === g.length && d ? [null] : g).forEach((e => {
                                        const d = A(v, e, (() => ({}))),
                                            u = (0, i.generateUUID)(),
                                            g = l.fork(),
                                            h = w({
                                                bidderCode: e,
                                                auctionId: n,
                                                bidderRequestId: u,
                                                uniquePbsTid: c,
                                                bids: re({
                                                    bidderCode: e,
                                                    auctionId: n,
                                                    bidderRequestId: u,
                                                    adUnits: (0, r.Go)(a),
                                                    src: O.RW.SRC,
                                                    metrics: g,
                                                    tids: d
                                                }),
                                                auctionStart: t,
                                                timeout: o.timeout,
                                                src: O.RW.SRC,
                                                refererInfo: f,
                                                metrics: g
                                            }, s);
                                        0 !== h.bids.length && p.push(h)
                                    })), a.forEach((e => {
                                        const t = e.bids.filter((e => p.find((t => t.bids.find((t => t.bidId === e.bid_id))))));
                                        e.bids = t
                                    })), p.forEach((e => {
                                        void 0 === e.adUnitsS2SCopy && (e.adUnitsS2SCopy = a.filter((e => e.bids.length > 0 || null != e.s2sBid)))
                                    }))
                                }
                            }));
                            const T = function(e) {
                                let t = (0, r.Go)(e);
                                return t.forEach((e => {
                                    e.bids = ie(e.bids, null)
                                })), t = t.filter((e => 0 !== e.bids.length)), t
                            }(e);
                            return u.forEach((e => {
                                const o = A(v, e, (() => ({}))),
                                    a = (0, i.generateUUID)(),
                                    d = l.fork(),
                                    c = w({
                                        bidderCode: e,
                                        auctionId: n,
                                        bidderRequestId: a,
                                        bids: re({
                                            bidderCode: e,
                                            auctionId: n,
                                            bidderRequestId: a,
                                            adUnits: (0, r.Go)(T),
                                            src: "client",
                                            metrics: d,
                                            tids: o
                                        }),
                                        auctionStart: t,
                                        timeout: s,
                                        refererInfo: f,
                                        metrics: d
                                    }),
                                    u = K[e];
                                u || (0, i.logError)(`Trying to make a request for bidder that does not exist: ${e}`), u && c.bids && 0 !== c.bids.length && p.push(c)
                            })), p.forEach((e => {
                                S.mW.getConsentData() && (e.gdprConsent = S.mW.getConsentData()), S.t6.getConsentData() && (e.uspConsent = S.t6.getConsentData()), S.ad.getConsentData() && (e.gppConsent = S.ad.getConsentData())
                            })), p
                        }), "makeBidRequests"),
                        callBids(e, t, n, r, o, s, c) {
                            let l = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : {};
                            if (!t.length) return void(0, i.logWarn)("callBids executed with no bidRequests.  Were they filtered by labels or sizing?");
                            const [u, g] = t.reduce(((e, t) => (e[Number(void 0 !== t.src && t.src === O.RW.SRC)].push(t), e)), [
                                [],
                                []
                            ]);
                            var f = [];
                            g.forEach((e => {
                                for (var t = -1, n = 0; n < f.length; ++n)
                                    if (e.uniquePbsTid === f[n].uniquePbsTid) {
                                        t = n;
                                        break
                                    }
                                t <= -1 && f.push(e)
                            }));
                            let p = 0;
                            Z.forEach((e => {
                                if (e && f[p] && se(e).has(f[p].bidderCode)) {
                                    const t = (0, a.g4)(s, o ? {
                                            request: o.request.bind(null, "s2s"),
                                            done: o.done
                                        } : void 0),
                                        d = e.bidders,
                                        u = K[e.adapter],
                                        h = f[p].uniquePbsTid,
                                        m = f[p].adUnitsS2SCopy,
                                        b = g.filter((e => e.uniquePbsTid === h));
                                    if (u) {
                                        const o = {
                                            ad_units: m,
                                            s2sConfig: e,
                                            ortb2Fragments: l,
                                            requestBidsTimeout: s
                                        };
                                        if (o.ad_units.length) {
                                            const e = b.map((e => (e.start = (0, i.timestamp)(), function(t) {
                                                    t || c(e.bidderRequestId);
                                                    for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) i[o - 1] = arguments[o];
                                                    r.apply(e, [t, ...i])
                                                }))),
                                                s = (0, i.getBidderCodes)(o.ad_units).filter((e => d.includes(e)));
                                            (0, i.logMessage)(`CALLING S2S HEADER BIDDERS ==== ${s.length>0?s.join(", "):'No bidder specified, using "ortb2Imp" definition(s) only'}`), b.forEach((e => {
                                                B.Ic(O.qY.BID_REQUESTED, { ...e,
                                                    tid: e.auctionId
                                                })
                                            })), u.callBids(o, g, n, (t => e.forEach((e => e(t)))), t)
                                        }
                                    } else(0, i.logError)("missing " + e.adapter);
                                    p++
                                }
                            })), u.forEach((e => {
                                e.start = (0, i.timestamp)();
                                const t = K[e.bidderCode];
                                d.$W.runWithBidder(e.bidderCode, (() => {
                                    (0, i.logMessage)("CALLING BIDDER"), B.Ic(O.qY.BID_REQUESTED, e)
                                }));
                                const l = (0, a.g4)(s, o ? {
                                        request: o.request.bind(null, e.bidderCode),
                                        done: o.done
                                    } : void 0),
                                    u = r.bind(e);
                                try {
                                    d.$W.runWithBidder(e.bidderCode, t.callBids.bind(t, e, n, u, l, (() => c(e.bidderRequestId)), d.$W.callbackWithBidder(e.bidderCode)))
                                } catch (t) {
                                    (0, i.logError)(`${e.bidderCode} Bid Adapter emitted an uncaught error when parsing their bidRequest`, {
                                        e: t,
                                        bidRequest: e
                                    }), u()
                                }
                            }))
                        },
                        videoAdapters: [],
                        registerBidAdapter(e, t) {
                            let {
                                supportedMediaTypes: n = []
                            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                            e && t ? "function" == typeof e.callBids ? (K[t] = e, S.o2.register(k.tW, t, e.getSpec ? .().gvlid), n.includes("video") && de.videoAdapters.push(t), n.includes("native") && o.mT.push(t)) : (0, i.logError)("Bidder adaptor error for bidder code: " + t + "bidder must implement a callBids() function") : (0, i.logError)("bidAdapter or bidderCode not specified")
                        },
                        aliasBidAdapter(e, t, n) {
                            if (void 0 === K[t]) {
                                const r = K[e];
                                if (void 0 === r) {
                                    const n = [];
                                    Z.forEach((r => {
                                        if (r.bidders && r.bidders.length) {
                                            const i = r && r.bidders;
                                            r && i.includes(t) ? Y[t] = e : n.push(e)
                                        }
                                    })), n.forEach((e => {
                                        (0, i.logError)('bidderCode "' + e + '" is not an existing bidder.', "adapterManager.aliasBidAdapter")
                                    }))
                                } else try {
                                    let a;
                                    const d = function(e) {
                                        const t = [];
                                        de.videoAdapters.includes(e) && t.push("video");
                                        o.mT.includes(e) && t.push("native");
                                        return t
                                    }(e);
                                    if (r.constructor.prototype != Object.prototype) a = new r.constructor, a.setBidderCode(t);
                                    else {
                                        const {
                                            useBaseGvlid: o = !1
                                        } = n || {}, d = r.getSpec(), c = o ? d.gvlid : n ? .gvlid;
                                        null == c && null != d.gvlid && (0, i.logWarn)(`Alias '${t}' will NOT re-use the GVL ID of the original adapter ('${d.code}', gvlid: ${d.gvlid}). Functionality that requires TCF consent may not work as expected.`);
                                        const l = n && n.skipPbsAliasing;
                                        a = (0, s.xb)(Object.assign({}, d, {
                                            code: t,
                                            gvlid: c,
                                            skipPbsAliasing: l
                                        })), Y[t] = e
                                    }
                                    de.registerBidAdapter(a, t, {
                                        supportedMediaTypes: d
                                    })
                                } catch (t) {
                                    (0, i.logError)(e + " bidder does not currently support aliasing.", "adapterManager.aliasBidAdapter")
                                }
                            } else(0, i.logMessage)('alias name "' + t + '" has been already specified.')
                        },
                        resolveAlias(e) {
                            let t, n = e;
                            for (; Y[n] && (!t || !t.has(n));) n = Y[n], (t = t || new Set).add(n);
                            return n
                        },
                        registerAnalyticsAdapter(e) {
                            let {
                                adapter: t,
                                code: n,
                                gvlid: r
                            } = e;
                            t && n ? "function" == typeof t.enableAnalytics ? (t.code = n, X[n] = {
                                adapter: t,
                                gvlid: r
                            }, S.o2.register(k.Tn, n, r)) : (0, i.logError)(`Prebid Error: Analytics adaptor error for analytics "${n}"\n        analytics adapter must implement an enableAnalytics() function`) : (0, i.logError)("Prebid Error: analyticsAdapter or analyticsCode not specified")
                        },
                        enableAnalytics(e) {
                            (0, r.cy)(e) || (e = [e]), e.forEach((e => {
                                const t = X[e.provider];
                                t && t.adapter ? J.isAllowed(_.mo, ee(k.Tn, e.provider, {
                                    [$.TQ]: e
                                })) && t.adapter.enableAnalytics(e) : (0, i.logError)(`Prebid Error: no analytics adapter found in registry for '${e.provider}'.`)
                            }))
                        },
                        getBidAdapter: e => K[e],
                        getAnalyticsAdapter: e => X[e],
                        callTimedOutBidders(e, t, n) {
                            t = t.map((t => (t.params = (0, i.getUserConfiguredParams)(e, t.adUnitCode, t.bidder), t.timeout = n, t))), t = (0, i.groupBy)(t, "bidder"), Object.keys(t).forEach((e => {
                                ue(e, "onTimeout", t[e])
                            }))
                        },
                        callBidWonBidder(e, t, n) {
                            t.params = (0, i.getUserConfiguredParams)(n, t.adUnitCode, t.bidder), v(t.adUnitCode, t.bidder), ue(e, "onBidWon", t)
                        },
                        triggerBilling: (() => {
                            const e = new WeakSet;
                            return t => {
                                e.has(t) || (e.add(t), ((0, H.$T)(t.eventtrackers)[H.OA] ? .[H.Ni] || []).forEach((e => i.internal.triggerPixel(e))), ue(t.bidder, "onBidBillable", t))
                            }
                        })(),
                        callSetTargetingBidder(e, t) {
                            ue(e, "onSetTargeting", t)
                        },
                        callBidViewableBidder(e, t) {
                            ue(e, "onBidViewable", t)
                        },
                        callBidderError(e, t, n) {
                            ue(e, "onBidderError", {
                                error: t,
                                bidderRequest: n
                            })
                        },
                        callAdRenderSucceededBidder(e, t) {
                            ue(e, "onAdRenderSucceeded", t)
                        },
                        callDataDeletionRequest: (0, c.A_)("sync", (function() {
                            for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                            const r = "onDataDeletionRequest";
                            Object.keys(K).filter((e => !Y.hasOwnProperty(e))).forEach((e => {
                                const n = ce(e, r);
                                if (null != n) {
                                    const i = U.n.getBidsRequested().filter((t => function(e) {
                                        const t = new Set;
                                        for (; Y.hasOwnProperty(e) && !t.has(e);) t.add(e), e = Y[e];
                                        return e
                                    }(t.bidderCode) === e));
                                    le(e, r, ...n, i, ...t)
                                }
                            })), Object.entries(X).forEach((e => {
                                let [n, o] = e;
                                const s = o ? .adapter ? .[r];
                                if ("function" == typeof s) try {
                                    s.apply(o.adapter, t)
                                } catch (e) {
                                    (0, i.logError)(`error calling ${r} of ${n}`, e)
                                }
                            }))
                        }))
                    };

                function ce(e, t) {
                    const n = K[e],
                        r = n ? .getSpec && n.getSpec();
                    if (r && r[t] && "function" == typeof r[t]) return [r, r[t]]
                }

                function le(e, t, n, r) {
                    try {
                        (0, i.logInfo)(`Invoking ${e}.${t}`);
                        for (var o = arguments.length, s = new Array(o > 4 ? o - 4 : 0), a = 4; a < o; a++) s[a - 4] = arguments[a];
                        d.$W.runWithBidder(e, r.bind(n, ...s))
                    } catch (n) {
                        (0, i.logWarn)(`Error calling ${t} of ${e}`)
                    }
                }

                function ue(e, t, n) {
                    if (n ? .source !== O.RW.SRC) {
                        const r = ce(e, t);
                        null != r && le(e, t, ...r, n)
                    }
                }
                const ge = de
            },
            3556: (e, t, n) => {
                n.d(t, {
                    xb: () => C,
                    a$: () => T
                });
                var r = n(8668),
                    i = n(1933),
                    o = n(3320),
                    s = n(3391),
                    a = n(356),
                    d = n(6220),
                    c = n(1418),
                    l = n(8014),
                    u = n(6665),
                    g = n(466),
                    f = n(2592),
                    p = n(3006),
                    h = n(7156),
                    m = n(7841),
                    b = n(3202),
                    y = n(7610),
                    v = n(736),
                    E = n(5808);
                const A = ["cpm", "ttl", "creativeId", "netRevenue", "currency"],
                    w = {
                        auctionId: e => e.ortb2 ? .source ? .tid,
                        transactionId: e => e.ortb2Imp ? .ext ? .tid
                    };

                function T(e) {
                    const t = Array.isArray(e.supportedMediaTypes) ? {
                        supportedMediaTypes: e.supportedMediaTypes
                    } : void 0;

                    function n(e) {
                        const n = C(e);
                        r.Ay.registerBidAdapter(n, e.code, t)
                    }
                    n(e), Array.isArray(e.aliases) && e.aliases.forEach((t => {
                        let i, o, s = t;
                        (0, u.Qd)(t) && (s = t.code, i = t.gvlid, o = t.skipPbsAliasing), r.Ay.aliasRegistry[s] = e.code, n(Object.assign({}, e, {
                            code: s,
                            gvlid: i,
                            skipPbsAliasing: o
                        }))
                    }))
                }
                const I = (0, g.memoize)((e => {
                    let {
                        bidderCode: t
                    } = e;
                    const n = (0, b.io)(E.VJ, (0, y.s)(v.tW, t));

                    function r(e, t, r) {
                        return w.hasOwnProperty(t) ? n ? w[t](e) : null : Reflect.get(e, t, r)
                    }

                    function i(e, t) {
                        const n = new Proxy(e, t);
                        return Object.entries(e).filter((e => {
                            let [t, n] = e;
                            return "function" == typeof n
                        })).forEach((t => {
                            let [r, i] = t;
                            n[r] = i.bind(e)
                        })), n
                    }
                    const o = (0, g.memoize)((e => i(e, {
                        get: r
                    })), (e => e.bidId));
                    return {
                        bidRequest: o,
                        bidderRequest: e => i(e, {
                            get: (t, n, i) => "bids" === n ? e.bids.map(o) : r(t, n, i)
                        })
                    }
                }));

                function C(e) {
                    return Object.assign((t = e.code, n = t, {
                        callBids: function() {},
                        setBidderCode: function(e) {
                            n = e
                        },
                        getBidderCode: function() {
                            return n
                        }
                    }), {
                        getSpec: function() {
                            return Object.freeze(Object.assign({}, e))
                        },
                        registerSyncs: s,
                        callBids: function(t, n, f, b, y, v) {
                            if (!Array.isArray(t.bids)) return;
                            const E = I(t),
                                T = {};

                            function C(e, t) {
                                const r = (0, m.BO)(t.metrics);
                                r.checkpoint("addBidResponse"), T[e] = !0, r.measureTime("addBidResponse.validate", (() => function(e, t) {
                                    let {
                                        index: n = p.n.index
                                    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};

                                    function r() {
                                        const e = Object.keys(t);
                                        return A.every((n => e.includes(n) && ![void 0, null].includes(t[n])))
                                    }

                                    function i(e) {
                                        return `Invalid bid from ${t.bidderCode}. Ignoring bid: ${e}`
                                    }
                                    if (!e) return (0, g.logWarn)("No adUnitCode was supplied to addBidResponse."), !1;
                                    if (!t) return (0, g.logWarn)(`Some adapter tried to add an undefined bid for ${e}.`), !1;
                                    if (!r()) return (0, g.logError)(i(`Bidder ${t.bidderCode} is missing required params. Check http://prebid.org/dev-docs/bidder-adapter-1.html for list of params.`)), !1;
                                    if ("native" === t.mediaType && !(0, a.Bm)(t, {
                                            index: n
                                        })) return (0, g.logError)(i("Native bid missing some required properties.")), !1;
                                    if ("video" === t.mediaType && !(0, d.vk)(t, {
                                            index: n
                                        })) return (0, g.logError)(i("Video bid does not have required vastUrl or renderer property")), !1;
                                    if ("banner" === t.mediaType && ! function(e, t) {
                                            let {
                                                index: n = p.n.index
                                            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                                            if ((t.width || 0 === parseInt(t.width, 10)) && (t.height || 0 === parseInt(t.height, 10))) return t.width = parseInt(t.width, 10), t.height = parseInt(t.height, 10), !0;
                                            if (null != t.wratio && null != t.hratio) return t.wratio = parseInt(t.wratio, 10), t.hratio = parseInt(t.hratio, 10), !0;
                                            const r = n.getBidRequest(t),
                                                i = n.getMediaTypes(t),
                                                o = r && r.sizes || i && i.banner && i.banner.sizes,
                                                s = (0, g.parseSizesInput)(o);
                                            if (1 === s.length) {
                                                const [e, n] = s[0].split("x");
                                                return t.width = parseInt(e, 10), t.height = parseInt(n, 10), !0
                                            }
                                            return !1
                                        }(e, t, {
                                            index: n
                                        })) return (0, g.logError)(i("Banner bids require a width and height")), !1;
                                    return !0
                                }(e, t))) ? n(e, t) : n.reject(e, t, c.Tf.INVALID)
                            }
                            const S = [];

                            function O() {
                                f(), i.$W.runWithBidder(e.code, (() => {
                                    l.Ic(c.qY.BIDDER_DONE, t), s(S, t.gdprConsent, t.uspConsent, t.gppConsent)
                                }))
                            }
                            const k = U(t).measureTime("validate", (() => t.bids.filter((t => function(t) {
                                if (!e.isBidRequestValid(t)) return (0, g.logWarn)(`Invalid bid sent to bidder ${e.code}: ${JSON.stringify(t)}`), !1;
                                return !0
                            }(E.bidRequest(t))))));
                            if (0 === k.length) return void O();
                            const D = {};
                            k.forEach((e => {
                                D[e.bidId] = e
                            })), B(e, k, t, b, v, {
                                onRequest: e => l.Ic(c.qY.BEFORE_BIDDER_HTTP, t, e),
                                onResponse: t => {
                                    y(e.code), S.push(t)
                                },
                                onPaapi: e => {
                                    const t = D[e.bidId];
                                    t ? R(t, e) : (0, g.logWarn)("Received fledge auction configuration for an unknown bidId", e)
                                },
                                onError: (n, i) => {
                                    i.timedOut || y(e.code), r.Ay.callBidderError(e.code, i, t), l.Ic(c.qY.BIDDER_ERROR, {
                                        error: i,
                                        bidderRequest: t
                                    }), (0, g.logError)(`Server call for ${e.code} failed: ${n} ${i.status}. Continuing without bids.`, {
                                        bidRequests: k
                                    })
                                },
                                onBid: t => {
                                    const r = D[t.requestId],
                                        i = t;
                                    if (r) {
                                        if (i.adapterCode = r.bidder, function(e, t) {
                                                const n = h.u.get(t, "allowAlternateBidderCodes") || !1;
                                                let r = h.u.get(t, "allowedAlternateBidderCodes");
                                                if (e && t && t !== e && (r = (0, u.cy)(r) ? r.map((e => e.trim().toLowerCase())).filter((e => !!e)).filter(g.uniques) : r, !n || (0, u.cy)(r) && "*" !== r[0] && !r.includes(e))) return !0;
                                                return !1
                                            }(t.bidderCode, r.bidder)) return (0, g.logWarn)(`${t.bidderCode} is not a registered partner or known bidder of ${r.bidder}, hence continuing without bid. If you wish to support this bidder, please mark allowAlternateBidderCodes as true in bidderSettings.`), void n.reject(r.adUnitCode, t, c.Tf.BIDDER_DISALLOWED);
                                        i.originalCpm = t.cpm, i.originalCurrency = t.currency, i.meta = t.meta || Object.assign({}, t[r.bidder]), i.deferBilling = r.deferBilling, i.deferRendering = i.deferBilling && (t.deferRendering ? ? "function" != typeof e.onBidBillable);
                                        const s = Object.assign((0, o.O)(r), i, (0, g.pick)(r, Object.keys(w)));
                                        C(r.adUnitCode, s)
                                    } else(0, g.logWarn)(`Bidder ${e.code} made bid for unknown request ID: ${t.requestId}. Ignoring.`), n.reject(null, t, c.Tf.INVALID_REQUEST_ID)
                                },
                                onCompletion: O
                            })
                        }
                    });
                    var t, n;

                    function s(t, n, r, i) {
                        O(e, t, n, r, i)
                    }
                }
                const S = ["bids", "paapi"],
                    B = (0, f.A_)("async", (function(e, t, n, r, i, o) {
                        let {
                            onRequest: s,
                            onResponse: a,
                            onPaapi: d,
                            onError: l,
                            onBid: f,
                            onCompletion: p
                        } = o;
                        const m = U(n);
                        p = m.startTiming("total").stopBefore(p);
                        const A = I(n);
                        let w = m.measureTime("buildRequests", (() => e.buildRequests(t.map(A.bidRequest), A.bidderRequest(n))));
                        if (Array.isArray(w) || (w = [w]), !w || 0 === w.length) return void p();
                        const T = (0, g.delayExecution)(p, w.length);
                        w.forEach((t => {
                            const n = m.fork();

                            function o(e) {
                                null != e && (e.metrics = n.fork().renameWith()), f(e)
                            }
                            const p = i((function(r, i) {
                                    w();
                                    try {
                                        r = JSON.parse(r)
                                    } catch (e) {}
                                    r = {
                                        body: r,
                                        headers: {
                                            get: i.getResponseHeader.bind(i)
                                        }
                                    }, a(r);
                                    try {
                                        r = n.measureTime("interpretResponse", (() => e.interpretResponse(r, t)))
                                    } catch (t) {
                                        return (0, g.logError)(`Bidder ${e.code} failed to interpret the server's response. Continuing without bids`, null, t), void T()
                                    }
                                    let s, c;
                                    r && !Object.keys(r).some((e => !S.includes(e))) ? (s = r.bids, c = r.paapi) : s = r, (0, u.cy)(c) && c.forEach(d), s && ((0, u.cy)(s) ? s.forEach(o) : o(s)), T()
                                })),
                                A = i((function(e, t) {
                                    w(), l(e, t), T()
                                }));
                            s(t);
                            const w = n.startTiming("net"),
                                I = "TRUE" === (0, g.getParameterByName)(c.M).toUpperCase() || (0, g.debugTurnedOn)();

                            function C(n) {
                                const r = t.options;
                                return Object.assign(n, r, {
                                    browsingTopics: !(r ? .hasOwnProperty("browsingTopics") && !r.browsingTopics) && ((h.u.get(e.code, "topicsHeader") ? ? !0) && (0, b.io)(E.DL, (0, y.s)(v.tW, e.code))),
                                    suppressTopicsEnrollmentWarning: r ? .hasOwnProperty("suppressTopicsEnrollmentWarning") ? r.suppressTopicsEnrollmentWarning : !I
                                })
                            }
                            switch (t.method) {
                                case "GET":
                                    r(`${t.url}${function(e){if(e)return`?${"object"==typeof e?(0,g.parseQueryStringParameters)(e):e}`;return""}(t.data)}`, {
                                        success: p,
                                        error: A
                                    }, void 0, C({
                                        method: "GET",
                                        withCredentials: !0
                                    }));
                                    break;
                                case "POST":
                                    const n = t.options ? .endpointCompression,
                                        i = e => {
                                            let {
                                                url: t,
                                                payload: n
                                            } = e;
                                            r(t, {
                                                success: p,
                                                error: A
                                            }, n, C({
                                                method: "POST",
                                                contentType: "text/plain",
                                                withCredentials: !0
                                            }))
                                        };
                                    n && I && (0, g.logWarn)(`Skipping GZIP compression for ${e.code} as debug mode is enabled`), n && !I && (0, g.isGzipCompressionSupported)() ? (0, g.compressDataWithGZip)(t.data).then((e => {
                                        const n = new URL(t.url, window.location.origin);
                                        n.searchParams.has("gzip") || n.searchParams.set("gzip", "1"), i({
                                            url: n.href,
                                            payload: e
                                        })
                                    })) : i({
                                        url: t.url,
                                        payload: "string" == typeof t.data ? t.data : JSON.stringify(t.data)
                                    });
                                    break;
                                default:
                                    (0, g.logWarn)(`Skipping invalid request from ${e.code}. Request type ${t.method} must be GET or POST`), T()
                            }
                        }))
                    }), "processBidderRequests"),
                    O = (0, f.A_)("async", (function(e, t, n, o, a) {
                        const d = i.$W.getConfig("userSync.aliasSyncEnabled");
                        if (e.getUserSyncs && (d || !r.Ay.aliasRegistry[e.code])) {
                            let r = e.getUserSyncs({
                                iframeEnabled: s.zt.canBidderRegisterSync("iframe", e.code),
                                pixelEnabled: s.zt.canBidderRegisterSync("image", e.code)
                            }, t, n, o, a);
                            r && (Array.isArray(r) || (r = [r]), r.forEach((t => {
                                s.zt.registerSync(t.type, e.code, t.url)
                            })), s.zt.bidderDone(e.code))
                        }
                    }), "registerSyncs"),
                    R = (0, f.A_)("sync", ((e, t) => {}), "addPaapiConfig");

                function U(e) {
                    return (0, m.BO)(e.metrics).renameWith((t => [`adapter.client.${t}`, `adapters.client.${e.bidderCode}.${t}`]))
                }
            },
            5049: (e, t, n) => {
                n.d(t, {
                    R: () => c
                });
                var r = n(5808),
                    i = n(7610),
                    o = n(3202),
                    s = n(466);
                const a = new WeakMap,
                    d = ["debugging", "outstream", "aaxBlockmeter", "adagio", "adloox", "arcspan", "airgrid", "browsi", "brandmetrics", "clean.io", "humansecurityMalvDefense", "humansecurity", "confiant", "contxtful", "hadron", "mediafilter", "medianet", "azerionedge", "a1Media", "geoedge", "qortex", "dynamicAdBoost", "51Degrees", "symitridap", "wurfl", "nodalsAi", "anonymised", "optable", "justtag", "tncId", "ftrackId", "id5"];

                function c(e, t, n, c, l, u) {
                    if (!(0, o.io)(r.pY, (0, i.s)(t, n))) return;
                    if (!n || !e) return void(0, s.logError)("cannot load external script without url and moduleCode");
                    if (!d.includes(n)) return void(0, s.logError)(`${n} not whitelisted for loading external JavaScript`);
                    l || (l = document);
                    const g = h(l, e);
                    if (g) return c && "function" == typeof c && (g.loaded ? c() : g.callbacks.push(c)), g.tag;
                    const f = a.get(l) || {},
                        p = {
                            loaded: !1,
                            tag: null,
                            callbacks: []
                        };
                    return f[e] = p, a.set(l, f), c && "function" == typeof c && p.callbacks.push(c), (0, s.logWarn)(`module ${n} is loading external JavaScript`),
                        function(t, n, r, i) {
                            r || (r = document);
                            var o = r.createElement("script");
                            o.type = "text/javascript", o.async = !0;
                            const a = h(r, e);
                            a && (a.tag = o);
                            o.readyState ? o.onreadystatechange = function() {
                                "loaded" !== o.readyState && "complete" !== o.readyState || (o.onreadystatechange = null, n())
                            } : o.onload = function() {
                                n()
                            };
                            o.src = t, i && (0, s.setScriptAttributes)(o, i);
                            return (0, s.insertElement)(o, r), o
                        }(e, (function() {
                            p.loaded = !0;
                            try {
                                for (let e = 0; e < p.callbacks.length; e++) p.callbacks[e]()
                            } catch (e) {
                                (0, s.logError)("Error executing callback", "adloader.js:loadExternalScript", e)
                            }
                        }), l, u);

                    function h(e, t) {
                        const n = a.get(e);
                        return n && n[t] ? n[t] : null
                    }
                }
            },
            3129: (e, t, n) => {
                n.d(t, {
                    Q: () => r
                });
                const r = (0, n(2592).A_)("sync", (() => {}))
            },
            2201: (e, t, n) => {
                n.d(t, {
                    RD: () => b,
                    g4: () => m,
                    p3: () => f
                });
                var r = n(5808),
                    i = n(7610),
                    o = n(3202),
                    s = n(1933),
                    a = n(2592),
                    d = n(466);
                const c = {
                        fetch: window.fetch.bind(window),
                        makeRequest: (e, t) => new Request(e, t),
                        timeout(e, t) {
                            const n = new AbortController;
                            let r = setTimeout((() => {
                                n.abort(), (0, d.logError)(`Request timeout after ${e}ms`, t), r = null
                            }), e);
                            return {
                                signal: n.signal,
                                done() {
                                    r && clearTimeout(r)
                                }
                            }
                        }
                    },
                    l = "GET",
                    u = "POST",
                    g = "Content-Type",
                    f = (0, a.A_)("async", (function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            t = arguments.length > 1 ? arguments[1] : void 0,
                            n = arguments.length > 2 ? arguments[2] : void 0;
                        return e.withCredentials && (e.withCredentials = t && n ? (0, o.io)(r.yg, (0, i.s)(t, n)) : (0, d.hasDeviceAccess)()), e
                    }), "processRequestOptions");

                function p() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3e3,
                        {
                            request: t,
                            done: n
                        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                        r = arguments.length > 2 ? arguments[2] : void 0,
                        i = arguments.length > 3 ? arguments[3] : void 0,
                        o = (t, n) => {
                            let o;
                            null == e || null != n ? .signal || s.$W.getConfig("disableAjaxTimeout") || (o = c.timeout(e, t), n = Object.assign({
                                signal: o.signal
                            }, n)), f(n, r, i);
                            let a = c.fetch(t, n);
                            return null != o ? .done && (a = a.finally(o.done)), a
                        };
                    return null == t && null == n || (o = (e => function(r, i) {
                        const o = new URL(null == r ? .url ? r : r.url, document.location).origin;
                        let s = e(r, i);
                        return t && t(o), n && (s = s.finally((() => n(o)))), s
                    })(o)), o
                }

                function h(e, t) {
                    let n, {
                        status: r,
                        statusText: i = "",
                        headers: o,
                        url: s
                    } = e;

                    function a(e) {
                        if (void 0 === n) try {
                            n = (new DOMParser).parseFromString(t, o ? .get(g) ? .split(";") ? .[0])
                        } catch (t) {
                            n = null, e && e(t)
                        }
                        return n
                    }
                    return {
                        readyState: XMLHttpRequest.DONE,
                        status: r,
                        statusText: i,
                        responseText: t,
                        response: t,
                        responseType: "",
                        responseURL: s,
                        get responseXML() {
                            return a(d.logError)
                        },
                        getResponseHeader: e => o ? .has(e) ? o.get(e) : null,
                        toJSON() {
                            return Object.assign({
                                responseXML: a()
                            }, this)
                        },
                        timedOut: !1
                    }
                }

                function m() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3e3,
                        {
                            request: t,
                            done: n
                        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    const r = p(e, {
                        request: t,
                        done: n
                    }, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0);
                    return function(e, t, n) {
                        ! function(e, t) {
                            const {
                                success: n,
                                error: r
                            } = "object" == typeof t && null != t ? t : {
                                success: "function" == typeof t ? t : () => null,
                                error: (e, t) => (0, d.logError)("Network error", e, t)
                            };
                            e.then((e => e.text().then((t => [e, t])))).then((e => {
                                let [t, i] = e;
                                const o = h(t, i);
                                t.ok || 304 === t.status ? n(i, o) : r(t.statusText, o)
                            }), (e => r("", Object.assign(h({
                                status: 0
                            }, ""), {
                                reason: e,
                                timedOut: "AbortError" === e ? .name
                            }))))
                        }(r(function(e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                            const r = n.method || (t ? u : l);
                            if (r === l && t) {
                                const r = (0, d.parseUrl)(e, n);
                                Object.assign(r.search, t), e = (0, d.buildUrl)(r)
                            }
                            const i = new Headers(n.customHeaders);
                            i.set(g, n.contentType || "text/plain");
                            const o = {
                                method: r,
                                headers: i
                            };
                            return r !== l && t && (o.body = t), n.withCredentials && (o.credentials = "include"), isSecureContext && (["browsingTopics", "adAuctionHeaders"].forEach((e => {
                                n[e] && (o[e] = !0)
                            })), null != n.suppressTopicsEnrollmentWarning && (o.suppressTopicsEnrollmentWarning = n.suppressTopicsEnrollmentWarning)), n.keepalive && (o.keepalive = !0), c.makeRequest(e, o)
                        }(e, n, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {})), t)
                    }
                }
                const b = m();
                p()
            },
            7391: (e, t, n) => {
                n.d(t, {
                    UZ: () => N,
                    v8: () => K,
                    NE: () => L,
                    HN: () => oe,
                    mX: () => z
                });
                var r = n(466),
                    i = n(6665),
                    o = n(1124),
                    s = n(356),
                    a = n(2201),
                    d = n(1933),
                    c = n(3006);
                const l = 15,
                    u = new Map;

                function g(e) {
                    return e.vastXml ? e.vastXml : (t = e.vastUrl, n = e.vastImpUrl, `<VAST version="3.0">\n    <Ad>\n      <Wrapper>\n        <AdSystem>prebid.org wrapper</AdSystem>\n        <VASTAdTagURI><![CDATA[${t}]]></VASTAdTagURI>\n        ${(n=n&&(Array.isArray(n)?n:[n]))?n.map((e=>`<Impression><![CDATA[${e}]]></Impression>`)).join(""):""}\n        <Creatives></Creatives>\n      </Wrapper>\n    </Ad>\n  </VAST>`);
                    var t, n
                }
                const f = e => {
                        const t = g(e),
                            n = URL.createObjectURL(new Blob([t], {
                                type: "text/xml"
                            }));
                        p(e, n), u.set(e.videoCacheKey, n)
                    },
                    p = (e, t, n) => {
                        e.videoCacheKey = n || (0, r.generateUUID)(), e.vastUrl || (e.vastUrl = t)
                    },
                    h = {
                        store: function(e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : a.g4;
                            const r = {
                                puts: e.map((e => function(e) {
                                    let {
                                        index: t = c.n.index
                                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                    const n = g(e),
                                        r = t.getAuction(e),
                                        i = {
                                            type: "xml",
                                            value: n,
                                            ttlseconds: Number(e.ttl) + l
                                        };
                                    return d.$W.getConfig("cache.vasttrack") && (i.bidder = e.bidder, i.bidid = e.requestId, i.aid = e.auctionId), null != r && (i.timestamp = r.getAuctionStart()), "string" == typeof e.customCacheKey && "" !== e.customCacheKey && (i.key = e.customCacheKey), i
                                }(e)))
                            };
                            n(d.$W.getConfig("cache.timeout"))(d.$W.getConfig("cache.url"), function(e) {
                                return {
                                    success: function(t) {
                                        let n;
                                        try {
                                            n = JSON.parse(t).responses
                                        } catch (t) {
                                            return void e(t, [])
                                        }
                                        n ? e(null, n) : e(new Error("The cache server didn't respond with a responses property."), [])
                                    },
                                    error: function(t, n) {
                                        e(new Error(`Error storing video ad in the cache: ${t}: ${JSON.stringify(n)}`), [])
                                    }
                                }
                            }(t), JSON.stringify(r), {
                                contentType: "text/plain",
                                withCredentials: !0
                            })
                        }
                    };

                function m(e) {
                    const t = e.map((e => e.bidResponse));
                    h.store(t, (function(n, i) {
                        var o;
                        n ? (o = n, (0, r.logError)(`Failed to save to the video cache: ${o}. Video bids will be discarded:`, t)) : e.length !== i.length ? (0, r.logError)(`expected ${e.length} cache IDs, got ${i.length} instead`) : i.forEach(((t, n) => {
                            const {
                                auctionInstance: i,
                                bidResponse: o,
                                afterBidAdded: s
                            } = e[n];
                            var a;
                            "" === t.uuid ? (0, r.logWarn)("Supplied video cache key was already in use by Prebid Cache; caching attempt was rejected. Video bid must be discarded.") : (p(o, (a = t.uuid, `${d.$W.getConfig("cache.url")}?uuid=${a}`), t.uuid), K(i, o), s())
                        }))
                    }))
                }
                let b, y, v;
                d.$W.getConfig("cache", (e => {
                    let {
                        cache: t
                    } = e;
                    b = "number" == typeof t.batchSize && t.batchSize > 0 ? t.batchSize : 1, y = "number" == typeof t.batchTimeout && t.batchTimeout > 0 ? t.batchTimeout : 0, t.useLocal && !v && (v = c.n.onExpiry((e => {
                        e.getBidsReceived().forEach((e => {
                            const t = u.get(e.videoCacheKey);
                            t && t.startsWith("blob") && URL.revokeObjectURL(t), u.delete(e.videoCacheKey)
                        }))
                    })))
                }));
                const E = function() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : setTimeout,
                        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : m,
                        n = [
                            []
                        ],
                        r = !1;
                    const i = e => e();
                    return function(o, s, a) {
                        const d = y > 0 ? e : i;
                        n[n.length - 1].length >= b && n.push([]), n[n.length - 1].push({
                            auctionInstance: o,
                            bidResponse: s,
                            afterBidAdded: a
                        }), r || (r = !0, d((() => {
                            n.forEach(t), n = [
                                []
                            ], r = !1
                        }), y))
                    }
                }();
                var A = n(7464),
                    w = n(3391),
                    T = n(2592),
                    I = n(6220),
                    C = n(9794),
                    S = n(7156),
                    B = n(8014),
                    O = n(8668),
                    R = n(1418),
                    U = n(3064),
                    k = n(7841);
                var D = n(1748),
                    _ = n(939),
                    $ = n(5482);
                const {
                    syncUsers: q
                } = w.zt, x = "started", W = "inProgress", N = "completed";
                B.on(R.qY.BID_ADJUSTMENT, (function(e) {
                    ! function(e) {
                        const t = function(e, t, n) {
                            let {
                                index: i = c.n.index,
                                bs: o = S.u
                            } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                            n = n || i.getBidRequest(t);
                            const s = t ? .adapterCode,
                                a = t ? .bidderCode || n ? .bidder,
                                d = o.get(t ? .adapterCode, "adjustAlternateBids"),
                                l = o.getOwn(a, "bidCpmAdjustment") || o.get(d ? s : a, "bidCpmAdjustment");
                            if (l && "function" == typeof l) try {
                                return l(e, Object.assign({}, t), n)
                            } catch (e) {
                                (0, r.logError)("Error during bid adjustment", e)
                            }
                            return e
                        }(e.cpm, e);
                        t >= 0 && (e.cpm = t)
                    }(e)
                }));
                const j = 4,
                    P = {},
                    M = {},
                    F = [],
                    G = (0, D.m)();
                const L = (0, T.A_)("sync", (e => {}));

                function z(e) {
                    let {
                        adUnits: t,
                        adUnitCodes: n,
                        callback: i,
                        cbTimeout: a,
                        labels: l,
                        auctionId: u,
                        ortb2Fragments: g,
                        metrics: p
                    } = e;
                    p = (0, k.BO)(p);
                    const h = t,
                        m = l,
                        b = n,
                        y = u || (0, r.generateUUID)(),
                        v = a,
                        E = new Set,
                        w = (0, U.v6)(),
                        T = (0, U.v6)();
                    let S = [],
                        D = i,
                        z = [];
                    const Z = (0, _.H)({
                        startTime: e => e.responseTimestamp,
                        ttl: e => null == (0, $.S9)() ? null : 1e3 * Math.max((0, $.S9)(), e.ttl)
                    });
                    let ee, te, ne, re, ie = [],
                        oe = [],
                        se = [];

                    function de() {
                        return {
                            auctionId: y,
                            timestamp: ee,
                            auctionEnd: te,
                            auctionStatus: re,
                            adUnits: h,
                            adUnitCodes: b,
                            labels: m,
                            bidderRequests: z,
                            noBids: ie,
                            bidsReceived: Z.toArray(),
                            bidsRejected: S,
                            winningBids: oe,
                            timeout: v,
                            metrics: p,
                            seatNonBids: se
                        }
                    }

                    function ce(e) {
                        if (e ? B.Ic(R.qY.AUCTION_TIMEOUT, de()) : clearTimeout(ne), void 0 === te) {
                            let n = [];
                            e && ((0, r.logMessage)(`Auction ${y} timedOut`), n = z.filter((e => !E.has(e.bidderRequestId))).flatMap((e => e.bids)), n.length && B.Ic(R.qY.BID_TIMEOUT, n)), re = N, te = Date.now(), p.checkpoint("auctionEnd"), p.timeBetween("requestBids", "auctionEnd", "requestBids.total"), p.timeBetween("callBids", "auctionEnd", "requestBids.callBids"), w.resolve(), B.Ic(R.qY.AUCTION_END, de()), J(h, (function() {
                                try {
                                    if (null != D) {
                                        const t = Z.toArray().filter((e => b.includes(e.adUnitCode))).reduce(ae, {});
                                        D.apply(G, [t, e, y]), D = null
                                    }
                                } catch (e) {
                                    (0, r.logError)("Error executing bidsBackHandler", null, e)
                                } finally {
                                    n.length && O.Ay.callTimedOutBidders(t, n, v);
                                    const e = d.$W.getConfig("userSync") ? ? {};
                                    e.enableOverride || q(e.syncDelay)
                                }
                            }))
                        }
                    }

                    function le() {
                        d.$W.resetBidder(), (0, r.logInfo)(`Bids Received for Auction with id: ${y}`, Z.toArray()), re = N, ce(!1)
                    }

                    function ue(e) {
                        E.add(e)
                    }

                    function ge(e) {
                        e.forEach((e => {
                            var t;
                            t = e, z = z.concat(t)
                        }));
                        const t = {},
                            n = {
                                bidRequests: e,
                                run: () => {
                                    L(this), ne = setTimeout((() => ce(!0)), v), re = W, B.Ic(R.qY.AUCTION_INIT, de());
                                    const n = function(e, t) {
                                        let {
                                            index: n = c.n.index
                                        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, i = 0, a = !1;
                                        const l = new Set,
                                            u = {};

                                        function g() {
                                            i--, a && 0 === i && e()
                                        }

                                        function p(e, t, n) {
                                            return u[t.requestId] = !0,
                                                function(e, t) {
                                                    let {
                                                        index: n = c.n.index
                                                    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                                                    const i = n.getBidderRequest(e),
                                                        o = n.getAdUnit(e),
                                                        s = i && i.start || e.requestTimestamp;
                                                    Object.assign(e, {
                                                        responseTimestamp: e.responseTimestamp || (0, r.timestamp)(),
                                                        requestTimestamp: e.requestTimestamp || s,
                                                        cpm: parseFloat(e.cpm) || 0,
                                                        bidder: e.bidder || e.bidderCode,
                                                        adUnitCode: t
                                                    }), null != o ? .ttlBuffer && (e.ttlBuffer = o.ttlBuffer);
                                                    e.timeToRespond = e.responseTimestamp - e.requestTimestamp
                                                }(t, e), i++, n(g)
                                        }

                                        function h(e, i) {
                                            p(e, i, (e => {
                                                const a = function(e) {
                                                    let {
                                                        index: t = c.n.index
                                                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                                    B.Ic(R.qY.BID_ADJUSTMENT, e);
                                                    const n = t.getAdUnit(e);
                                                    e.instl = 1 === n ? .ortb2Imp ? .instl;
                                                    const r = t.getBidRequest(e) ? .renderer || n.renderer,
                                                        i = e.mediaType,
                                                        s = t.getMediaTypes(e),
                                                        a = s && s[i];
                                                    var l = a && a.renderer,
                                                        u = null;
                                                    !l || !l.render || !0 === l.backupOnly && e.renderer ? !r || !r.render || !0 === r.backupOnly && e.renderer || (u = r) : u = l;
                                                    u && (e.renderer = A.A4.install({
                                                        url: u.url,
                                                        config: u.options,
                                                        renderNow: null == u.url
                                                    }), e.renderer.setRender(u.render));
                                                    const g = X(e.mediaType, s, d.$W.getConfig("mediaTypePriceGranularity")),
                                                        f = (0, o.j)(e.cpm, "object" == typeof g ? g : d.$W.getConfig("customPriceBucket"), d.$W.getConfig("currency.granularityMultiplier"));
                                                    return e.pbLg = f.low, e.pbMg = f.med, e.pbHg = f.high, e.pbAg = f.auto, e.pbDg = f.dense, e.pbCg = f.custom, e
                                                }(i);
                                                B.Ic(R.qY.BID_ACCEPTED, a), a.mediaType === C.G_ || a.mediaType === C.FY ? function(e, t, n) {
                                                    let {
                                                        index: i = c.n.index
                                                    } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, o = !0;
                                                    const s = i.getMediaTypes({
                                                            requestId: t.originalRequestId || t.requestId,
                                                            adUnitId: t.adUnitId
                                                        }) ? .video,
                                                        a = s && s ? .context,
                                                        l = s && s ? .useCacheKey,
                                                        {
                                                            useLocal: u,
                                                            url: g,
                                                            ignoreBidderCacheKey: p
                                                        } = d.$W.getConfig("cache") || {};
                                                    u ? f(t) : g && (l || a !== I.H6) && (!t.videoCacheKey || p ? (o = !1, Y(e, t, n, s)) : t.vastUrl || ((0, r.logError)("videoCacheKey specified but not required vastUrl for video bid"), o = !1));
                                                    o && (K(e, t), n())
                                                }(t, a, e) : ((0, s.l6)(a) && (0, s.gs)(a, n.getAdUnit(a)), K(t, a), e())
                                            }))
                                        }

                                        function m(e, n, i) {
                                            return p(e, n, (e => {
                                                n.rejectionReason = i, (0, r.logWarn)(`Bid from ${n.bidder||"unknown bidder"} was rejected: ${i}`, n), B.Ic(R.qY.BID_REJECTED, n), t.addBidRejected(n), e()
                                            }))
                                        }

                                        function b() {
                                            const n = this;
                                            let o = t.getBidRequests();
                                            const s = d.$W.getConfig("auctionOptions");
                                            if (l.add(n), s && !(0, r.isEmpty)(s)) {
                                                const e = s.secondaryBidders;
                                                e && !o.every((t => e.includes(t.bidderCode))) && (o = o.filter((t => !e.includes(t.bidderCode))))
                                            }
                                            a = o.every((e => l.has(e))), n.bids.forEach((e => {
                                                u[e.bidId] || (t.addNoBid(e), B.Ic(R.qY.NO_BID, e))
                                            })), a && 0 === i && e()
                                        }
                                        return {
                                            addBidResponse: function() {
                                                function e(e, t) {
                                                    H.call({
                                                        dispatch: h
                                                    }, e, t, (() => {
                                                        let n = !1;
                                                        return r => {
                                                            n || (m(e, t, r), n = !0)
                                                        }
                                                    })())
                                                }
                                                return e.reject = m, e
                                            }(),
                                            adapterDone: function() {
                                                V(U.U9.resolve()).finally((() => b.call(this)))
                                            }
                                        }
                                    }(le, this);
                                    O.Ay.callBids(h, e, n.addBidResponse, n.adapterDone, {
                                        request(e, n) {
                                            a(P, n), a(t, e), M[e] || (M[e] = {
                                                SRA: !0,
                                                origin: n
                                            }), t[e] > 1 && (M[e].SRA = !1)
                                        },
                                        done(e) {
                                            P[e]--, F[0] && i(F[0]) && F.shift()
                                        }
                                    }, v, ue, g), T.resolve()
                                }
                            };

                        function i(e) {
                            let t = !0;
                            const n = d.$W.getConfig("maxRequestsPerOrigin") || j;
                            return e.bidRequests.some((e => {
                                let r = 1;
                                const i = void 0 !== e.src && e.src === R.RW.SRC ? "s2s" : e.bidderCode;
                                return M[i] && (!1 === M[i].SRA && (r = Math.min(e.bids.length, n)), P[M[i].origin] + r > n && (t = !1)), !t
                            })), t && e.run(), t
                        }

                        function a(e, t) {
                            void 0 === e[t] ? e[t] = 1 : e[t]++
                        }
                        i(n) || ((0, r.logWarn)("queueing auction due to limited endpoint capacity"), F.push(n))
                    }
                    return (0, $.lc)((() => Z.refresh())), B.on(R.qY.SEAT_NON_BID, (e => {
                        var t;
                        e.auctionId === y && (t = e.seatnonbid, se = se.concat(t))
                    })), {
                        addBidReceived: function(e) {
                            Z.add(e)
                        },
                        addBidRejected: function(e) {
                            S = S.concat(e)
                        },
                        addNoBid: function(e) {
                            ie = ie.concat(e)
                        },
                        callBids: function() {
                            re = x, ee = Date.now();
                            const e = p.measureTime("requestBids.makeRequests", (() => O.Ay.makeBidRequests(h, ee, y, v, m, g, p)));
                            (0, r.logInfo)(`Bids Requested for Auction with id: ${y}`, e), p.checkpoint("callBids"), e.length < 1 ? ((0, r.logWarn)("No valid bid requests returned for auction"), le()) : Q.call({
                                dispatch: ge,
                                context: this
                            }, e)
                        },
                        addWinningBid: function(e) {
                            oe = oe.concat(e), O.Ay.callBidWonBidder(e.adapterCode || e.bidder, e, t), e.deferBilling || O.Ay.triggerBilling(e)
                        },
                        setBidTargeting: function(e) {
                            O.Ay.callSetTargetingBidder(e.adapterCode || e.bidder, e)
                        },
                        getWinningBids: () => oe,
                        getAuctionStart: () => ee,
                        getAuctionEnd: () => te,
                        getTimeout: () => v,
                        getAuctionId: () => y,
                        getAuctionStatus: () => re,
                        getAdUnits: () => h,
                        getAdUnitCodes: () => b,
                        getBidRequests: () => z,
                        getBidsReceived: () => Z.toArray(),
                        getNoBids: () => ie,
                        getNonBids: () => se,
                        getFPD: () => g,
                        getMetrics: () => p,
                        end: w.promise,
                        requestsDone: T.promise,
                        getProperties: de
                    }
                }
                const H = (0, T.u2)((0, T.A_)("async", (function(e, t, n) {
                        ! function(e) {
                            const t = d.$W.getConfig("maxBid");
                            return !t || !e.cpm || t >= Number(e.cpm)
                        }(t) ? n(R.Tf.PRICE_TOO_HIGH): this.dispatch.call(null, e, t)
                    }), "addBidResponse")),
                    V = (0, T.A_)("sync", (e => e), "responsesReady"),
                    Q = (0, T.A_)("sync", (function(e) {
                        this.dispatch.call(this.context, e)
                    }), "addBidderRequests"),
                    J = (0, T.A_)("async", (function(e, t) {
                        t && t()
                    }), "bidsBackCallback");

                function K(e, t) {
                    ! function(e) {
                        let t;
                        const n = !0 === S.u.get(e.bidderCode, "allowZeroCpmBids") ? e.cpm >= 0 : e.cpm > 0;
                        e.bidderCode && (n || e.dealId) && (t = function(e, t) {
                            let {
                                index: n = c.n.index
                            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                            if (!t) return {};
                            const r = n.getBidRequest(t);
                            var i = {};
                            const o = oe(t.mediaType, e);
                            se(i, o, t, r), e && S.u.getOwn(e, R.iD.ADSERVER_TARGETING) && (se(i, S.u.ownSettingsFor(e), t, r), t.sendStandardTargeting = S.u.get(e, "sendStandardTargeting"));
                            return i
                        }(e.bidderCode, e));
                        e.adserverTargeting = Object.assign(e.adserverTargeting || {}, t)
                    }(t), (0, k.BO)(t.metrics).timeSince("addBidResponse", "addBidResponse.total"), e.addBidReceived(t), B.Ic(R.qY.BID_RESPONSE, t)
                }
                const Y = (0, T.A_)("async", (function(e, t, n, r) {
                    E(e, t, n)
                }), "callPrebidCache");

                function X(e, t, n) {
                    if (e && n) {
                        if (e === C.G_) {
                            const e = t ? .[C.G_] ? .context ? ? "instream";
                            if (n[`${C.G_}-${e}`]) return n[`${C.G_}-${e}`]
                        }
                        return n[e]
                    }
                }
                const Z = e => t => {
                        const n = e || function(e) {
                            let {
                                index: t = c.n.index
                            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                            const n = X(e.mediaType, t.getMediaTypes(e), d.$W.getConfig("mediaTypePriceGranularity"));
                            return "string" == typeof e.mediaType && n ? "string" == typeof n ? n : "custom" : d.$W.getConfig("priceGranularity")
                        }(t);
                        return n === R.UE.AUTO ? t.pbAg : n === R.UE.DENSE ? t.pbDg : n === R.UE.LOW ? t.pbLg : n === R.UE.MEDIUM ? t.pbMg : n === R.UE.HIGH ? t.pbHg : n === R.UE.CUSTOM ? t.pbCg : void 0
                    },
                    ee = () => e => e.creativeId ? e.creativeId : "",
                    te = () => e => e.meta && e.meta.advertiserDomains && e.meta.advertiserDomains.length > 0 ? [e.meta.advertiserDomains].flat()[0] : "",
                    ne = () => e => e.meta && (e.meta.networkId || e.meta.networkName) ? e ? .meta ? .networkName || e ? .meta ? .networkId : "",
                    re = () => e => {
                        const t = e ? .meta ? .primaryCatId;
                        return Array.isArray(t) ? t[0] || "" : t || ""
                    };

                function ie(e, t) {
                    return {
                        key: e,
                        val: "function" == typeof t ? function(e, n) {
                            return t(e, n)
                        } : function(e) {
                            return e[t]
                        }
                    }
                }

                function oe(e, t) {
                    const n = Object.assign({}, S.u.settingsFor(null));
                    if (n[R.iD.ADSERVER_TARGETING] || (n[R.iD.ADSERVER_TARGETING] = [ie(R.xS.BIDDER, "bidderCode"), ie(R.xS.AD_ID, "adId"), ie(R.xS.PRICE_BUCKET, Z()), ie(R.xS.SIZE, "size"), ie(R.xS.DEAL, "dealId"), ie(R.xS.SOURCE, "source"), ie(R.xS.FORMAT, "mediaType"), ie(R.xS.ADOMAIN, te()), ie(R.xS.ACAT, re()), ie(R.xS.DSP, ne()), ie(R.xS.CRID, ee())]), "video" === e) {
                        const e = n[R.iD.ADSERVER_TARGETING].slice();
                        if (n[R.iD.ADSERVER_TARGETING] = e, [R.xS.UUID, R.xS.CACHE_ID].forEach((t => {
                                void 0 === e.find((e => e.key === t)) && e.push(ie(t, "videoCacheKey"))
                            })), d.$W.getConfig("cache.url") && (!t || !1 !== S.u.get(t, "sendStandardTargeting"))) {
                            const t = (0, r.parseUrl)(d.$W.getConfig("cache.url"));
                            void 0 === e.find((e => e.key === R.xS.CACHE_HOST)) && e.push(ie(R.xS.CACHE_HOST, (function(e) {
                                return e ? .adserverTargeting ? .[R.xS.CACHE_HOST] || t.hostname
                            })))
                        }
                    }
                    return n
                }

                function se(e, t, n, o) {
                    var s = t[R.iD.ADSERVER_TARGETING];
                    return n.size = n.getSize(), (s || []).forEach((function(s) {
                        var a = s.key,
                            d = s.val;
                        if (e[a] && (0, r.logWarn)("The key: " + a + " is being overwritten"), (0, i.fp)(d)) try {
                            d = d(n, o)
                        } catch (e) {
                            (0, r.logError)("bidmanager", "ERROR", e)
                        }(void 0 === t.suppressEmptyKeys || !0 !== t.suppressEmptyKeys) && a !== R.xS.DEAL && a !== R.xS.ACAT && a !== R.xS.DSP && a !== R.xS.CRID || !(0, r.isEmptyStr)(d) && null != d ? e[a] = d : (0, r.logInfo)("suppressing empty key '" + a + "' from adserver targeting")
                    })), e
                }

                function ae(e, t) {
                    return e[t.adUnitCode] || (e[t.adUnitCode] = {
                        bids: []
                    }), e[t.adUnitCode].bids.push(t), e
                }
            },
            3006: (e, t, n) => {
                n.d(t, {
                    n: () => l
                });
                var r = n(466),
                    i = n(7391);

                function o(e) {
                    Object.assign(this, {
                        getAuction(t) {
                            let {
                                auctionId: n
                            } = t;
                            if (null != n) return e().find((e => e.getAuctionId() === n))
                        },
                        getAdUnit(t) {
                            let {
                                adUnitId: n
                            } = t;
                            if (null != n) return e().flatMap((e => e.getAdUnits())).find((e => e.adUnitId === n))
                        },
                        getMediaTypes(e) {
                            let {
                                adUnitId: t,
                                requestId: n
                            } = e;
                            if (null != n) {
                                const e = this.getBidRequest({
                                    requestId: n
                                });
                                if (null != e && (null == t || e.adUnitId === t)) return e.mediaTypes
                            } else if (null != t) {
                                const e = this.getAdUnit({
                                    adUnitId: t
                                });
                                if (null != e) return e.mediaTypes
                            }
                        },
                        getBidderRequest(t) {
                            let {
                                requestId: n,
                                bidderRequestId: r
                            } = t;
                            if (null != n || null != r) {
                                let t = e().flatMap((e => e.getBidRequests()));
                                return null != r && (t = t.filter((e => e.bidderRequestId === r))), null == n ? t[0] : t.find((e => e.bids && null != e.bids.find((e => e.bidId === n))))
                            }
                        },
                        getBidRequest(t) {
                            let {
                                requestId: n
                            } = t;
                            if (null != n) return e().flatMap((e => e.getBidRequests())).flatMap((e => e.bids)).find((e => e && e.bidId === n))
                        },
                        getOrtb2(e) {
                            return this.getBidderRequest(e) ? .ortb2 || this.getAuction(e) ? .getFPD() ? .global ? .ortb2
                        }
                    })
                }
                var s = n(1418),
                    a = n(7841),
                    d = n(939),
                    c = n(5482);
                const l = function() {
                    const e = (0, d.H)({
                        startTime: e => e.end.then((() => e.getAuctionEnd())),
                        ttl: e => null == (0, c.S9)() ? null : e.end.then((() => 1e3 * Math.max((0, c.S9)(), ...e.getBidsReceived().map((e => e.ttl)))))
                    });
                    (0, c.lc)((() => e.refresh()));
                    const t = {
                        onExpiry: e.onExpiry
                    };

                    function n(t) {
                        for (const n of e)
                            if (n.getAuctionId() === t) return n
                    }

                    function l() {
                        return e.toArray().flatMap((e => e.getBidsReceived()))
                    }
                    return t.addWinningBid = function(e) {
                        const t = (0, a.BO)(e.metrics);
                        t.checkpoint("bidWon"), t.timeBetween("auctionEnd", "bidWon", "adserver.pending"), t.timeBetween("requestBids", "bidWon", "adserver.e2e");
                        const i = n(e.auctionId);
                        i ? i.addWinningBid(e) : (0, r.logWarn)("Auction not found when adding winning bid")
                    }, Object.entries({
                        getAllWinningBids: {
                            name: "getWinningBids"
                        },
                        getBidsRequested: {
                            name: "getBidRequests"
                        },
                        getNoBids: {},
                        getAdUnits: {},
                        getBidsReceived: {
                            pre: e => e.getAuctionStatus() === i.UZ
                        },
                        getAdUnitCodes: {
                            post: r.uniques
                        }
                    }).forEach((n => {
                        let [r, {
                            name: i = r,
                            pre: o,
                            post: s
                        }] = n;
                        const a = null == o ? e => e[i]() : e => o(e) ? e[i]() : [],
                            d = null == s ? e => e : e => e.filter(s);
                        t[r] = () => d(e.toArray().flatMap(a))
                    })), t.getAllBidsForAdUnitCode = function(e) {
                        return l().filter((t => t && t.adUnitCode === e))
                    }, t.createAuction = function(t) {
                        const n = (0, i.mX)(t);
                        return function(t) {
                            e.add(t)
                        }(n), n
                    }, t.findBidByAdId = function(e) {
                        return l().find((t => t.adId === e))
                    }, t.getStandardBidderAdServerTargeting = function() {
                        return (0, i.HN)()[s.iD.ADSERVER_TARGETING]
                    }, t.setStatusForBids = function(e, r) {
                        const i = t.findBidByAdId(e);
                        if (i && (i.status = r), i && r === s.tl.BID_TARGETING_SET) {
                            const e = n(i.auctionId);
                            e && e.setBidTargeting(i)
                        }
                    }, t.getLastAuctionId = function() {
                        const t = e.toArray();
                        return t.length && t[t.length - 1].getAuctionId()
                    }, t.clearAllAuctions = function() {
                        e.clear()
                    }, t.index = new o((() => e.toArray())), t
                }()
            },
            8417: (e, t, n) => {
                n.d(t, {
                    Ai: () => l,
                    kl: () => u
                });
                var r = n(6665),
                    i = n(466),
                    o = n(1933),
                    s = n(2592),
                    a = n(765);
                const d = "outstream",
                    c = [
                        ["mimes", e => Array.isArray(e) && e.length > 0 && e.every((e => "string" == typeof e))],
                        ["minduration", r.Fq],
                        ["maxduration", r.Fq],
                        ["startdelay", r.Fq],
                        ["maxseq", r.Fq],
                        ["poddur", r.Fq],
                        ["protocols", r.Uu],
                        ["battr", r.Uu],
                        ["maxextended", r.Fq],
                        ["minbitrate", r.Fq],
                        ["maxbitrate", r.Fq],
                        ["delivery", r.Uu],
                        ["api", r.Uu],
                        ["companiontype", r.Uu],
                        ["feed", r.Fq],
                        ["stitched", r.Fq],
                        ["nvol", r.Fq]
                    ],
                    l = new Map(c);

                function u(e) {}(0, s.A_)("sync", (function(e, t, n, r, s) {
                    if (n && (s || r !== d)) {
                        const {
                            url: t,
                            useLocal: n
                        } = o.$W.getConfig("cache") || {};
                        return t || n || !e.vastXml || e.vastUrl ? !(!e.vastUrl && !e.vastXml) : ((0, i.logError)(`\n        This bid contains only vastXml and will not work when a prebid cache url is not specified.\n        Try enabling either prebid cache with ${(0,a.k)()}.setConfig({ cache: {url: "..."} });\n        or local cache with ${(0,a.k)()}.setConfig({ cache: { useLocal: true }});\n      `), !1)
                    }
                    return !(r === d && !s) || !!(e.renderer || t && t.renderer || n.renderer)
                }), "checkAudioBidSetup")
            },
            5482: (e, t, n) => {
                n.d(t, {
                    S9: () => l,
                    cT: () => c,
                    lc: () => u
                });
                var r = n(1933),
                    i = n(466);
                const o = "minBidCacheTTL";
                let s = 1,
                    a = null;
                const d = [];

                function c(e) {
                    return e.ttl - (e.hasOwnProperty("ttlBuffer") ? e.ttlBuffer : s)
                }

                function l() {
                    return a
                }

                function u(e) {
                    d.push(e)
                }
                r.$W.getConfig("ttlBuffer", (e => {
                    "number" == typeof e.ttlBuffer ? s = e.ttlBuffer : (0, i.logError)("Invalid value for ttlBuffer", e.ttlBuffer)
                })), r.$W.getConfig(o, (e => {
                    const t = a;
                    a = e ? .[o], a = "number" == typeof a ? a : null, t !== a && d.forEach((e => e(a)))
                }))
            },
            7156: (e, t, n) => {
                n.d(t, {
                    u: () => a
                });
                var r = n(8928),
                    i = n(466),
                    o = n(1748),
                    s = n(1418);
                const a = new class {
                    constructor(e, t) {
                        this.getSettings = e, this.defaultScope = t
                    }
                    get(e, t) {
                        let n = this.getOwn(e, t);
                        return void 0 === n && (n = this.getOwn(null, t)), n
                    }
                    getOwn(e, t) {
                        return e = this.#e(e), (0, r.A)(this.getSettings(), `${e}.${t}`)
                    }
                    getScopes() {
                        return Object.keys(this.getSettings()).filter((e => e !== this.defaultScope))
                    }
                    settingsFor(e) {
                        return (0, i.mergeDeep)({}, this.ownSettingsFor(null), this.ownSettingsFor(e))
                    }
                    ownSettingsFor(e) {
                        return e = this.#e(e), this.getSettings()[e] || {}
                    }#
                    e(e) {
                        return null == e ? this.defaultScope : e
                    }
                }((() => (0, o.m)().bidderSettings || {}), s.iD.BD_SETTING_STANDARD)
            },
            3320: (e, t, n) => {
                n.d(t, {
                    O: () => o
                });
                var r = n(466);

                function i() {
                    let {
                        src: e = "client",
                        bidder: t = "",
                        bidId: n,
                        transactionId: i,
                        adUnitId: o,
                        auctionId: s
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    var a = e;
                    Object.assign(this, {
                        bidderCode: t,
                        width: 0,
                        height: 0,
                        adId: (0, r.getUniqueIdentifierStr)(),
                        requestId: n,
                        transactionId: i,
                        adUnitId: o,
                        auctionId: s,
                        mediaType: "banner",
                        source: a
                    }), this.getSize = function() {
                        return this.width + "x" + this.height
                    }
                }

                function o(e) {
                    return new i(e)
                }
            },
            765: (e, t, n) => {
                n.d(t, {
                    k: () => i,
                    rT: () => s,
                    uP: () => o
                });
                var r = n(3715);

                function i() {
                    return r.A.pbGlobal
                }

                function o() {
                    return r.A.defineGlobal
                }

                function s() {
                    return r.A.distUrlBase
                }
            },
            1933: (e, t, n) => {
                n.d(t, {
                    $W: () => h,
                    Ov: () => l
                });
                var r = n(1124),
                    i = n(466),
                    o = n(6665),
                    s = n(8928),
                    a = n(1418);
                const d = "TRUE" === (0, i.getParameterByName)(a.M).toUpperCase(),
                    c = {},
                    l = "random",
                    u = {};
                u[l] = !0, u.fixed = !0;
                const g = l,
                    f = {
                        LOW: "low",
                        MEDIUM: "medium",
                        HIGH: "high",
                        AUTO: "auto",
                        DENSE: "dense",
                        CUSTOM: "custom"
                    };

                function p(e) {
                    const t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1] ? {
                        priceGranularity: f.MEDIUM,
                        customPriceBucket: {},
                        mediaTypePriceGranularity: {},
                        bidderSequence: g,
                        auctionOptions: {}
                    } : {};

                    function n(e) {
                        return t[e]
                    }

                    function s(n, r) {
                        t.hasOwnProperty(n) || Object.defineProperty(e, n, {
                            enumerable: !0
                        }), t[n] = r
                    }
                    const a = {
                        publisherDomain: {
                            set(e) {
                                null != e && (0, i.logWarn)("publisherDomain is deprecated and has no effect since v7 - use pageUrl instead"), s("publisherDomain", e)
                            }
                        },
                        priceGranularity: {
                            set(e) {
                                c(e) && ("string" == typeof e ? s("priceGranularity", d(e) ? e : f.MEDIUM) : (0, o.Qd)(e) && (s("customPriceBucket", e), s("priceGranularity", f.CUSTOM), (0, i.logMessage)("Using custom price granularity")))
                            }
                        },
                        customPriceBucket: {},
                        mediaTypePriceGranularity: {
                            set(e) {
                                null != e && s("mediaTypePriceGranularity", Object.keys(e).reduce(((t, r) => (c(e[r]) ? "string" == typeof e ? t[r] = d(e[r]) ? e[r] : n("priceGranularity") : (0, o.Qd)(e) && (t[r] = e[r], (0, i.logMessage)(`Using custom price granularity for ${r}`)) : (0, i.logWarn)(`Invalid price granularity for media type: ${r}`), t)), {}))
                            }
                        },
                        bidderSequence: {
                            set(e) {
                                u[e] ? s("bidderSequence", e) : (0, i.logWarn)(`Invalid order: ${e}. Bidder Sequence was not set.`)
                            }
                        },
                        auctionOptions: {
                            set(e) {
                                (function(e) {
                                    if (!(0, o.Qd)(e)) return (0, i.logWarn)("Auction Options must be an object"), !1;
                                    for (const t of Object.keys(e)) {
                                        if ("secondaryBidders" !== t && "suppressStaleRender" !== t && "suppressExpiredRender" !== t) return (0, i.logWarn)(`Auction Options given an incorrect param: ${t}`), !1;
                                        if ("secondaryBidders" === t) {
                                            if (!(0, o.cy)(e[t])) return (0, i.logWarn)(`Auction Options ${t} must be of type Array`), !1;
                                            if (!e[t].every(o.O8)) return (0, i.logWarn)(`Auction Options ${t} must be only string`), !1
                                        } else if (("suppressStaleRender" === t || "suppressExpiredRender" === t) && !(0, o.Lm)(e[t])) return (0, i.logWarn)(`Auction Options ${t} must be of type boolean`), !1
                                    }
                                    return !0
                                })(e) && s("auctionOptions", e)
                            }
                        }
                    };
                    return Object.defineProperties(e, Object.fromEntries(Object.entries(a).map((e => {
                        let [r, i] = e;
                        return [r, Object.assign({
                            get: n.bind(null, r),
                            set: s.bind(null, r),
                            enumerable: t.hasOwnProperty(r),
                            configurable: !t.hasOwnProperty(r)
                        }, i)]
                    })))), e;

                    function d(e) {
                        return Object.keys(f).find((t => e === f[t]))
                    }

                    function c(e) {
                        if (!e) return (0, i.logError)("Prebid Error: no value passed to `setPriceGranularity()`"), !1;
                        if ("string" == typeof e) d(e) || (0, i.logWarn)("Prebid Warning: setPriceGranularity was called with invalid setting, using `medium` as default.");
                        else if ((0, o.Qd)(e) && !(0, r.q)(e)) return (0, i.logError)("Invalid custom price value passed to `setPriceGranularity()`"), !1;
                        return !0
                    }
                }
                const h = function() {
                    const e = [];
                    let t, n, r, a = null;

                    function l() {
                        t = {};
                        const e = p({
                            debug: d,
                            bidderTimeout: 3e3,
                            enableSendAllBids: true,
                            useBidCache: false,
                            deviceAccess: true,
                            disableAjaxTimeout: false,
                            maxNestedIframes: 10,
                            maxBid: 5e3,
                            userSync: {
                                topics: c
                            }
                        });
                        n && v(Object.keys(n).reduce(((t, r) => (n[r] !== e[r] && (t[r] = e[r] || {}), t)), {})), n = e, r = {}
                    }

                    function u() {
                        if (a && r && (0, o.Qd)(r[a])) {
                            const e = r[a],
                                t = new Set([...Object.keys(n), ...Object.keys(e)]),
                                s = {};
                            for (const r of t) {
                                const t = n[r],
                                    a = e[r];
                                s[r] = void 0 === a ? t : void 0 === t ? a : (0, o.Qd)(a) ? (0, i.mergeDeep)({}, t, a) : a
                            }
                            return s
                        }
                        return { ...n
                        }
                    }
                    const [g, f] = [u, function() {
                        const e = u();
                        return Object.defineProperty(e, "ortb2", {
                            get: function() {
                                throw new Error("invalid access to 'orbt2' config - use request parameters instead")
                            }
                        }), e
                    }].map((e => function() {
                        if (arguments.length <= 1 && "function" != typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
                            const t = arguments.length <= 0 ? void 0 : arguments[0];
                            return t ? (0, s.A)(e(), t) : u()
                        }
                        return y(...arguments)
                    })), [h, m] = [f, g].map((e => function() {
                        let t = e(...arguments);
                        return t && "object" == typeof t && (t = (0, o.Go)(t)), t
                    }));

                    function b(e) {
                        if (!(0, o.Qd)(e)) return void(0, i.logError)("setConfig options must be an object");
                        const r = Object.keys(e),
                            s = {};
                        r.forEach((r => {
                            let a = e[r];
                            (0, o.Qd)(t[r]) && (0, o.Qd)(a) && (a = Object.assign({}, t[r], a));
                            try {
                                s[r] = n[r] = a
                            } catch (e) {
                                (0, i.logWarn)(`Cannot set config for property ${r} : `, e)
                            }
                        })), v(s)
                    }

                    function y(t, n) {
                        let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                            o = n;
                        if ("string" != typeof t && (o = t, t = "*", r = n || {}), "function" != typeof o) return void(0, i.logError)("listener must be a function");
                        const s = {
                            topic: t,
                            callback: o
                        };
                        return e.push(s), r.init && o("*" === t ? f() : {
                                [t]: f(t)
                            }),
                            function() {
                                e.splice(e.indexOf(s), 1)
                            }
                    }

                    function v(t) {
                        const n = Object.keys(t);
                        e.filter((e => n.includes(e.topic))).forEach((e => {
                            e.callback({
                                [e.topic]: t[e.topic]
                            })
                        })), e.filter((e => "*" === e.topic)).forEach((e => e.callback(t)))
                    }

                    function E(e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                        try {
                            ! function(e) {
                                if (!(0, o.Qd)(e)) throw new Error("setBidderConfig bidder options must be an object");
                                if (!Array.isArray(e.bidders) || !e.bidders.length) throw new Error("setBidderConfig bidder options must contain a bidders list with at least 1 bidder");
                                if (!(0, o.Qd)(e.config)) throw new Error("setBidderConfig bidder options must contain a config object")
                            }(e), e.bidders.forEach((n => {
                                r[n] || (r[n] = p({}, !1)), Object.keys(e.config).forEach((s => {
                                    const a = e.config[s],
                                        d = r[n][s];
                                    if ((0, o.Qd)(a) && (null == d || (0, o.Qd)(d))) {
                                        const e = t ? i.mergeDeep : Object.assign;
                                        r[n][s] = e({}, d || {}, a)
                                    } else r[n][s] = a
                                }))
                            }))
                        } catch (e) {
                            (0, i.logError)(e)
                        }
                    }

                    function A(e, t) {
                        a = e;
                        try {
                            return t()
                        } finally {
                            w()
                        }
                    }

                    function w() {
                        a = null
                    }
                    return l(), {
                        getCurrentBidder: function() {
                            return a
                        },
                        resetBidder: w,
                        getConfig: f,
                        getAnyConfig: g,
                        readConfig: h,
                        readAnyConfig: m,
                        setConfig: b,
                        mergeConfig: function(e) {
                            if (!(0, o.Qd)(e)) return void(0, i.logError)("mergeConfig input must be an object");
                            const t = (0, i.mergeDeep)(u(), e);
                            return b({ ...t
                            }), t
                        },
                        setDefaults: function(e) {
                            (0, o.Qd)(t) ? (Object.assign(t, e), Object.assign(n, e)) : (0, i.logError)("defaults must be an object")
                        },
                        resetConfig: l,
                        runWithBidder: A,
                        callbackWithBidder: function(e) {
                            return function(t) {
                                return function() {
                                    if ("function" == typeof t) {
                                        for (var n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                                        return A(e, t.bind(this, ...r))
                                    }(0, i.logWarn)("config.callbackWithBidder callback is not a function")
                                }
                            }
                        },
                        setBidderConfig: E,
                        getBidderConfig: function() {
                            return r
                        },
                        mergeBidderConfig: function(e) {
                            return E(e, !0)
                        }
                    }
                }()
            },
            1385: (e, t, n) => {
                n.d(t, {
                    B1: () => a,
                    SL: () => v,
                    ad: () => h,
                    et: () => m,
                    mW: () => f,
                    o2: () => b,
                    t6: () => p
                });
                var r = n(466),
                    i = n(6665),
                    o = n(3064),
                    s = n(1933);
                const a = Object.freeze({}),
                    d = "gdpr",
                    c = "gpp",
                    l = "usp",
                    u = "coppa";
                class g {#
                    t;#
                    n;#
                    r;#
                    i;#
                    o = !0;#
                    s;
                    constructor() {
                        this.reset()
                    }#
                    a(e) {
                        this.#i = !0, this.#n = e, this.#r.resolve(e)
                    }
                    reset() {
                        this.#r = (0, o.v6)(), this.#t = !1, this.#n = null, this.#i = !1, this.generatedTime = null
                    }
                    enable() {
                        this.#t = !0
                    }
                    get enabled() {
                        return this.#t
                    }
                    get ready() {
                        return this.#i
                    }
                    get promise() {
                        return this.#i ? o.U9.resolve(this.#n) : (this.#t || this.#a(null), this.#r.promise)
                    }
                    setConsentData(e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, r.timestamp)();
                        this.generatedTime = t, this.#o = !0, this.#a(e)
                    }
                    getConsentData() {
                        return this.#n
                    }
                    get hash() {
                        return this.#o && (this.#s = (0, r.cyrb53Hash)(JSON.stringify(this.#n && this.hashFields ? this.hashFields.map((e => this.#n[e])) : this.#n)), this.#o = !1), this.#s
                    }
                }
                const f = new class extends g {
                        hashFields = ["gdprApplies", "consentString"];
                        getConsentMeta() {
                            const e = this.getConsentData();
                            if (e && e.vendorData && this.generatedTime) return {
                                gdprApplies: e.gdprApplies,
                                consentStringSize: (0, i.O8)(e.vendorData.tcString) ? e.vendorData.tcString.length : 0,
                                generatedAt: this.generatedTime,
                                apiVersion: e.apiVersion
                            }
                        }
                    },
                    p = new class extends g {
                        getConsentMeta() {
                            if (this.getConsentData() && this.generatedTime) return {
                                generatedAt: this.generatedTime
                            }
                        }
                    },
                    h = new class extends g {
                        hashFields = ["applicableSections", "gppString"];
                        getConsentMeta() {
                            if (this.getConsentData() && this.generatedTime) return {
                                generatedAt: this.generatedTime
                            }
                        }
                    },
                    m = (() => {
                        function e() {
                            return !!s.$W.getConfig("coppa")
                        }
                        return {
                            getCoppa: e,
                            getConsentData: e,
                            getConsentMeta: e,
                            reset() {},
                            get promise() {
                                return o.U9.resolve(e())
                            },
                            get hash() {
                                return e() ? "1" : "0"
                            }
                        }
                    })(),
                    b = function() {
                        const e = {},
                            t = {},
                            n = {};
                        return {
                            register(r, i, o) {
                                o && ((e[i] = e[i] || {})[r] = o, t.hasOwnProperty(i) ? t[i] !== o && (t[i] = n) : t[i] = o)
                            },
                            get(r) {
                                const i = {
                                    modules: e[r] || {}
                                };
                                return t.hasOwnProperty(r) && t[r] !== n && (i.gvlid = t[r]), i
                            }
                        }
                    }(),
                    y = {
                        [d]: f,
                        [l]: p,
                        [c]: h,
                        [u]: m
                    };
                const v = function() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : y;
                    const t = Object.entries(e);
                    return Object.assign({
                        get promise() {
                            return o.U9.all(t.map((e => {
                                let [t, n] = e;
                                return n.promise.then((e => [t, e]))
                            }))).then((e => Object.fromEntries(e)))
                        },
                        get hash() {
                            return (0, r.cyrb53Hash)(t.map((e => {
                                let [t, n] = e;
                                return n.hash
                            })).join(":"))
                        }
                    }, Object.fromEntries(["getConsentData", "getConsentMeta", "reset"].map((e => {
                        return [e, (n = e, function() {
                            return Object.fromEntries(t.map((e => {
                                let [t, r] = e;
                                return [t, r[n]()]
                            })))
                        })];
                        var n
                    }))))
                }()
            },
            1418: (e, t, n) => {
                n.d(t, {
                    IY: () => E,
                    M: () => i,
                    RW: () => g,
                    Tf: () => p,
                    UE: () => d,
                    Zh: () => l,
                    _B: () => y,
                    as: () => s,
                    cA: () => a,
                    h0: () => h,
                    iD: () => r,
                    jO: () => m,
                    nl: () => v,
                    oA: () => b,
                    qY: () => o,
                    tl: () => f,
                    x5: () => u,
                    xS: () => c
                });
                const r = {
                        PL_CODE: "code",
                        PL_SIZE: "sizes",
                        PL_BIDS: "bids",
                        BD_BIDDER: "bidder",
                        BD_ID: "paramsd",
                        BD_PL_ID: "placementId",
                        ADSERVER_TARGETING: "adserverTargeting",
                        BD_SETTING_STANDARD: "standard"
                    },
                    i = "pbjs_debug",
                    o = {
                        AUCTION_INIT: "auctionInit",
                        AUCTION_TIMEOUT: "auctionTimeout",
                        AUCTION_END: "auctionEnd",
                        BID_ADJUSTMENT: "bidAdjustment",
                        BID_TIMEOUT: "bidTimeout",
                        BID_REQUESTED: "bidRequested",
                        BID_RESPONSE: "bidResponse",
                        BID_REJECTED: "bidRejected",
                        NO_BID: "noBid",
                        SEAT_NON_BID: "seatNonBid",
                        BID_WON: "bidWon",
                        BIDDER_DONE: "bidderDone",
                        BIDDER_ERROR: "bidderError",
                        SET_TARGETING: "setTargeting",
                        BEFORE_REQUEST_BIDS: "beforeRequestBids",
                        BEFORE_BIDDER_HTTP: "beforeBidderHttp",
                        REQUEST_BIDS: "requestBids",
                        ADD_AD_UNITS: "addAdUnits",
                        AD_RENDER_FAILED: "adRenderFailed",
                        AD_RENDER_SUCCEEDED: "adRenderSucceeded",
                        TCF2_ENFORCEMENT: "tcf2Enforcement",
                        AUCTION_DEBUG: "auctionDebug",
                        BID_VIEWABLE: "bidViewable",
                        STALE_RENDER: "staleRender",
                        EXPIRED_RENDER: "expiredRender",
                        BILLABLE_EVENT: "billableEvent",
                        BID_ACCEPTED: "bidAccepted",
                        RUN_PAAPI_AUCTION: "paapiRunAuction",
                        PBS_ANALYTICS: "pbsAnalytics",
                        PAAPI_BID: "paapiBid",
                        PAAPI_NO_BID: "paapiNoBid",
                        PAAPI_ERROR: "paapiError",
                        BEFORE_PBS_HTTP: "beforePBSHttp",
                        BROWSI_INIT: "browsiInit",
                        BROWSI_DATA: "browsiData"
                    },
                    s = {
                        PREVENT_WRITING_ON_MAIN_DOCUMENT: "preventWritingOnMainDocument",
                        NO_AD: "noAd",
                        EXCEPTION: "exception",
                        CANNOT_FIND_AD: "cannotFindAd",
                        MISSING_DOC_OR_ADID: "missingDocOrAdid"
                    },
                    a = {
                        bidWon: "adUnitCode"
                    },
                    d = {
                        LOW: "low",
                        MEDIUM: "medium",
                        HIGH: "high",
                        AUTO: "auto",
                        DENSE: "dense",
                        CUSTOM: "custom"
                    },
                    c = {
                        BIDDER: "hb_bidder",
                        AD_ID: "hb_adid",
                        PRICE_BUCKET: "hb_pb",
                        SIZE: "hb_size",
                        DEAL: "hb_deal",
                        SOURCE: "hb_source",
                        FORMAT: "hb_format",
                        UUID: "hb_uuid",
                        CACHE_ID: "hb_cache_id",
                        CACHE_HOST: "hb_cache_host",
                        ADOMAIN: "hb_adomain",
                        ACAT: "hb_acat",
                        CRID: "hb_crid",
                        DSP: "hb_dsp"
                    },
                    l = {
                        BIDDER: "hb_bidder",
                        AD_ID: "hb_adid",
                        PRICE_BUCKET: "hb_pb",
                        SIZE: "hb_size",
                        DEAL: "hb_deal",
                        FORMAT: "hb_format",
                        UUID: "hb_uuid",
                        CACHE_HOST: "hb_cache_host"
                    },
                    u = {
                        title: "hb_native_title",
                        body: "hb_native_body",
                        body2: "hb_native_body2",
                        privacyLink: "hb_native_privacy",
                        privacyIcon: "hb_native_privicon",
                        sponsoredBy: "hb_native_brand",
                        image: "hb_native_image",
                        icon: "hb_native_icon",
                        clickUrl: "hb_native_linkurl",
                        displayUrl: "hb_native_displayurl",
                        cta: "hb_native_cta",
                        rating: "hb_native_rating",
                        address: "hb_native_address",
                        downloads: "hb_native_downloads",
                        likes: "hb_native_likes",
                        phone: "hb_native_phone",
                        price: "hb_native_price",
                        salePrice: "hb_native_saleprice",
                        rendererUrl: "hb_renderer_url",
                        adTemplate: "hb_adTemplate"
                    },
                    g = {
                        SRC: "s2s",
                        DEFAULT_ENDPOINT: "https://prebid.adnxs.com/pbs/v1/openrtb2/auction",
                        SYNCED_BIDDERS_KEY: "pbjsSyncs"
                    },
                    f = {
                        BID_TARGETING_SET: "targetingSet",
                        RENDERED: "rendered",
                        BID_REJECTED: "bidRejected"
                    },
                    p = {
                        INVALID: "Bid has missing or invalid properties",
                        INVALID_REQUEST_ID: "Invalid request ID",
                        BIDDER_DISALLOWED: "Bidder code is not allowed by allowedAlternateBidderCodes / allowUnknownBidderCodes",
                        FLOOR_NOT_MET: "Bid does not meet price floor",
                        CANNOT_CONVERT_CURRENCY: "Unable to convert currency",
                        DSA_REQUIRED: "Bid does not provide required DSA transparency info",
                        DSA_MISMATCH: "Bid indicates inappropriate DSA rendering method",
                        PRICE_TOO_HIGH: "Bid price exceeds maximum value"
                    },
                    h = {
                        body: "desc",
                        body2: "desc2",
                        sponsoredBy: "sponsored",
                        cta: "ctatext",
                        rating: "rating",
                        address: "address",
                        downloads: "downloads",
                        likes: "likes",
                        phone: "phone",
                        price: "price",
                        salePrice: "saleprice",
                        displayUrl: "displayurl"
                    },
                    m = {
                        sponsored: 1,
                        desc: 2,
                        rating: 3,
                        likes: 4,
                        downloads: 5,
                        price: 6,
                        saleprice: 7,
                        phone: 8,
                        address: 9,
                        desc2: 10,
                        displayurl: 11,
                        ctatext: 12
                    },
                    b = {
                        ICON: 1,
                        MAIN: 3
                    },
                    y = ["privacyIcon", "clickUrl", "adTemplate", "rendererUrl", "type"],
                    v = {
                        REQUEST: "Prebid Request",
                        RESPONSE: "Prebid Response",
                        NATIVE: "Prebid Native",
                        EVENT: "Prebid Event"
                    },
                    E = "__pb_locator__"
            },
            1124: (e, t, n) => {
                n.d(t, {
                    j: () => u,
                    q: () => f
                });
                var r = n(466),
                    i = n(1933);
                const o = 2,
                    s = {
                        buckets: [{
                            max: 5,
                            increment: .5
                        }]
                    },
                    a = {
                        buckets: [{
                            max: 20,
                            increment: .1
                        }]
                    },
                    d = {
                        buckets: [{
                            max: 20,
                            increment: .01
                        }]
                    },
                    c = {
                        buckets: [{
                            max: 3,
                            increment: .01
                        }, {
                            max: 8,
                            increment: .05
                        }, {
                            max: 20,
                            increment: .5
                        }]
                    },
                    l = {
                        buckets: [{
                            max: 5,
                            increment: .05
                        }, {
                            max: 10,
                            increment: .1
                        }, {
                            max: 20,
                            increment: .5
                        }]
                    };

                function u(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                        r = parseFloat(e);
                    return isNaN(r) && (r = ""), {
                        low: "" === r ? "" : g(e, s, n),
                        med: "" === r ? "" : g(e, a, n),
                        high: "" === r ? "" : g(e, d, n),
                        auto: "" === r ? "" : g(e, l, n),
                        dense: "" === r ? "" : g(e, c, n),
                        custom: "" === r ? "" : g(e, t, n)
                    }
                }

                function g(e, t, n) {
                    let s = "";
                    if (!f(t)) return s;
                    const a = t.buckets.reduce(((e, t) => e.max > t.max ? e : t), {
                        max: 0
                    });
                    let d = 0;
                    const c = t.buckets.find((t => {
                        if (e > a.max * n) {
                            let e = t.precision;
                            void 0 === e && (e = o), s = (t.max * n).toFixed(e)
                        } else {
                            if (e <= t.max * n && e >= d * n) return t.min = d, t;
                            d = t.max
                        }
                    }));
                    return c && (s = function(e, t, n) {
                        const s = void 0 !== t.precision ? t.precision : o,
                            a = t.increment * n,
                            d = t.min * n;
                        let c = Math.floor;
                        const l = i.$W.getConfig("cpmRoundingFunction");
                        "function" == typeof l && (c = l);
                        const u = Math.pow(10, s + 2),
                            g = (e * u - d * u) / (a * u);
                        let f, p;
                        try {
                            f = c(g) * a + d
                        } catch (e) {
                            p = !0
                        }(p || "number" != typeof f) && ((0, r.logWarn)("Invalid rounding function passed in config"), f = Math.floor(g) * a + d);
                        return f = Number(f.toFixed(10)), f.toFixed(s)
                    }(e, c, n)), s
                }

                function f(e) {
                    if ((0, r.isEmpty)(e) || !e.buckets || !Array.isArray(e.buckets)) return !1;
                    let t = !0;
                    return e.buckets.forEach((e => {
                        e.max && e.increment || (t = !1)
                    })), t
                }
            },
            5144: (e, t, n) => {
                n.d(t, {
                    HH: () => c,
                    kj: () => d,
                    xh: () => a
                });
                var r = n(3064),
                    i = n(466),
                    o = n(3293),
                    s = n(2592);
                const a = 3,
                    d = (0, s.A_)("sync", (function(e) {
                        return o.G
                    })),
                    c = function() {
                        const e = {};
                        return function(t) {
                            const n = d(t);
                            return e.hasOwnProperty(n) || (e[n] = new r.U9((e => {
                                const t = (0, i.createInvisibleIframe)();
                                t.srcdoc = `<script>${n}<\/script>`, t.onload = () => e(t.contentWindow.render), document.body.appendChild(t)
                            }))), e[n]
                        }
                    }()
            },
            2122: (e, t, n) => {
                n.d(t, {
                    $T: () => a,
                    Ni: () => r,
                    OA: () => o,
                    RO: () => s,
                    fR: () => i
                });
                const r = 1,
                    i = 2,
                    o = 1,
                    s = 500;

                function a(e) {
                    return (e ? ? []).reduce(((e, t) => {
                        let {
                            event: n,
                            method: r,
                            url: i
                        } = t;
                        const o = e[n] = e[n] ? ? {};
                        return (o[r] = o[r] ? ? []).push(i), e
                    }), {})
                }
            },
            8014: (e, t, n) => {
                n.d(t, {
                    AU: () => p,
                    Ic: () => b,
                    kQ: () => m,
                    on: () => f
                });
                var r = n(466),
                    i = n(1418),
                    o = n(939),
                    s = n(1933);
                const a = "eventHistoryTTL";
                let d = null;
                const c = (0, o.H)({
                    monotonic: !0,
                    ttl: () => d
                });
                s.$W.getConfig(a, (e => {
                    const t = d,
                        n = e ? .[a];
                    d = "number" == typeof n ? 1e3 * n : null, t !== d && c.refresh()
                }));
                let l = Object.values(i.qY);
                const u = i.cA,
                    g = function() {
                        const e = {};

                        function t(e) {
                            return l.includes(e)
                        }
                        return {
                            has: t,
                            on: function(n, i, o) {
                                if (t(n)) {
                                    const t = e[n] || {
                                        que: []
                                    };
                                    o ? (t[o] = t[o] || {
                                        que: []
                                    }, t[o].que.push(i)) : t.que.push(i), e[n] = t
                                } else r.logError("Wrong event name : " + n + " Valid event names :" + l)
                            },
                            emit: function(t) {
                                for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) i[o - 1] = arguments[o];
                                ! function(t, n) {
                                    r.logMessage("Emitting event for: " + t);
                                    const i = n[0] || {},
                                        o = i[u[t]],
                                        s = e[t] || {
                                            que: []
                                        };
                                    var a = Object.keys(s);
                                    const d = [];
                                    c.add({
                                        eventType: t,
                                        args: i,
                                        id: o,
                                        elapsedTime: r.getPerformanceNow()
                                    }), o && a.includes(o) && d.push(...s[o].que), d.push(...s.que), (d || []).forEach((function(e) {
                                        if (e) try {
                                            e(...n)
                                        } catch (e) {
                                            r.logError("Error executing handler:", "events.js", e, t)
                                        }
                                    }))
                                }(t, i)
                            },
                            off: function(t, n, i) {
                                const o = e[t];
                                r.isEmpty(o) || r.isEmpty(o.que) && r.isEmpty(o[i]) || i && (r.isEmpty(o[i]) || r.isEmpty(o[i].que)) || (i ? (o[i].que || []).forEach((function(e) {
                                    const t = o[i].que;
                                    e === n && t.splice(t.indexOf(e), 1)
                                })) : (o.que || []).forEach((function(e) {
                                    const t = o.que;
                                    e === n && t.splice(t.indexOf(e), 1)
                                })), e[t] = o)
                            },
                            get: function() {
                                return e
                            },
                            addEvents: function(e) {
                                l = l.concat(e)
                            },
                            getEvents: function() {
                                return c.toArray().map((e => Object.assign({}, e)))
                            }
                        }
                    }();
                r._setEventEmitter(g.emit.bind(g));
                const {
                    on: f,
                    off: p,
                    get: h,
                    getEvents: m,
                    emit: b,
                    addEvents: y,
                    has: v
                } = g
            },
            8034: (e, t, n) => {
                n.d(t, {
                    w: () => C
                });
                var r = n(2592),
                    i = n(867),
                    o = n(1780),
                    s = n(466),
                    a = n(3435),
                    d = n(8928),
                    c = n(6665),
                    l = n(1933),
                    u = n(3064);
                const g = ["architecture", "bitness", "model", "platformVersion", "fullVersionList"],
                    f = ["brands", "mobile", "platform"],
                    p = function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator ? .userAgentData;
                        const t = e && f.some((t => void 0 !== e[t])) ? Object.freeze(m(1, e)) : null;
                        return function() {
                            return t
                        }
                    }(),
                    h = function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator ? .userAgentData;
                        const t = {},
                            n = new WeakMap;
                        return function() {
                            let r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : g;
                            if (!n.has(r)) {
                                const e = Array.from(r);
                                e.sort(), n.set(r, e.join("|"))
                            }
                            const i = n.get(r);
                            if (!t.hasOwnProperty(i)) try {
                                t[i] = e.getHighEntropyValues(r).then((e => (0, s.isEmpty)(e) ? null : Object.freeze(m(2, e)))).catch((() => null))
                            } catch (e) {
                                t[i] = u.U9.resolve(null)
                            }
                            return t[i]
                        }
                    }();

                function m(e, t) {
                    function n(e, t) {
                        const n = {
                            brand: e
                        };
                        return (0, c.O8)(t) && !(0, s.isEmptyStr)(t) && (n.version = t.split(".")), n
                    }
                    const r = {
                        source: e
                    };
                    return t.platform && (r.platform = n(t.platform, t.platformVersion)), (t.fullVersionList || t.brands) && (r.browsers = (t.fullVersionList || t.brands).map((e => {
                        let {
                            brand: t,
                            version: r
                        } = e;
                        return n(t, r)
                    }))), void 0 !== t.mobile && (r.mobile = t.mobile ? 1 : 0), ["model", "bitness", "architecture"].forEach((e => {
                        const n = t[e];
                        (0, c.O8)(n) && (r[e] = n)
                    })), r
                }
                var b = n(1833),
                    y = n(3202),
                    v = n(7610),
                    E = n(5808),
                    A = n(736),
                    w = n(183);
                const T = {
                        getRefererInfo: i.EN,
                        findRootDomain: o.S,
                        getWindowTop: s.getWindowTop,
                        getWindowSelf: s.getWindowSelf,
                        getHighEntropySUA: h,
                        getLowEntropySUA: p,
                        getDocument: s.getDocument
                    },
                    I = (0, b.i8)("FPD"),
                    C = (0, r.A_)("sync", (e => {
                        const t = [e, B().catch((() => null)), u.U9.resolve("cookieDeprecationLabel" in navigator && (0, y.io)(E.Ue, (0, v.s)(A.tp, "cdep")) && navigator.cookieDeprecationLabel.getValue()).catch((() => null))];
                        return u.U9.all(t).then((e => {
                            let [t, n, r] = e;
                            const i = T.getRefererInfo();
                            if (Object.entries(R).forEach((e => {
                                    let [n, r] = e;
                                    const o = r(t, i);
                                    o && Object.keys(o).length > 0 && (t[n] = (0, s.mergeDeep)({}, o, t[n]))
                                })), n && (0, a.J)(t, "device.sua", Object.assign({}, n, t.device.sua)), r) {
                                const e = {
                                    cdep: r
                                };
                                (0, a.J)(t, "device.ext", Object.assign({}, e, t.device.ext))
                            }
                            const o = T.getDocument().documentElement.lang;
                            if (o && ((0, a.J)(t, "site.ext.data.documentLang", o), !(0, d.A)(t, "site.content.language"))) {
                                const e = o.split("-")[0];
                                (0, a.J)(t, "site.content.language", e)
                            }
                            t = I(t);
                            for (const e of b.Dy)
                                if ((0, b.O$)(t, e)) {
                                    t[e] = (0, s.mergeDeep)({}, U(t, i), t[e]);
                                    break
                                }
                            return t
                        }))
                    }));

                function S(e) {
                    try {
                        return e(T.getWindowTop())
                    } catch (t) {
                        return e(T.getWindowSelf())
                    }
                }

                function B() {
                    const e = l.$W.getConfig("firstPartyData.uaHints");
                    return Array.isArray(e) && 0 !== e.length ? T.getHighEntropySUA(e) : u.U9.resolve(T.getLowEntropySUA())
                }

                function O(e) {
                    return (0, c.SH)(e, Object.keys(e))
                }
                const R = {
                    site(e, t) {
                        if (!b.Dy.filter((e => "site" !== e)).some(b.O$.bind(null, e))) return O({
                            page: t.page,
                            ref: t.ref
                        })
                    },
                    device: () => S((e => {
                        const t = (0, s.getWinDimensions)().screen.width,
                            n = (0, s.getWinDimensions)().screen.height,
                            {
                                width: r,
                                height: i
                            } = (0, w.M)(),
                            o = {
                                w: t,
                                h: n,
                                dnt: (0, s.getDNT)() ? 1 : 0,
                                ua: e.navigator.userAgent,
                                language: e.navigator.language.split("-").shift(),
                                ext: {
                                    vpw: r,
                                    vph: i
                                }
                            };
                        return e.navigator ? .webdriver && (0, a.J)(o, "ext.webdriver", !0), o
                    })),
                    regs() {
                        const e = {};
                        S((e => e.navigator.globalPrivacyControl)) && (0, a.J)(e, "ext.gpc", "1");
                        const t = l.$W.getConfig("coppa");
                        return "boolean" == typeof t && (e.coppa = t ? 1 : 0), e
                    }
                };

                function U(e, t) {
                    const n = (0, i.gR)(t.page, {
                            noLeadingWww: !0
                        }),
                        r = S((e => e.document.querySelector("meta[name='keywords']"))) ? .content ? .replace ? .(/\s/g, "");
                    return O({
                        domain: n,
                        keywords: r,
                        publisher: O({
                            domain: T.findRootDomain(n)
                        })
                    })
                }
            },
            1833: (e, t, n) => {
                n.d(t, {
                    Dy: () => i,
                    O$: () => s,
                    i8: () => o
                });
                var r = n(466);
                const i = ["dooh", "app", "site"];

                function o(e) {
                    return function(t) {
                        return i.reduce(((n, i) => (s(t, i) && (null != n ? ((0, r.logWarn)(`${e} specifies both '${n}' and '${i}'; dropping the latter.`), delete t[i]) : n = i), n)), null), t
                    }
                }

                function s(e, t) {
                    return null != e[t] && Object.keys(e[t]).length > 0
                }
            },
            1780: (e, t, n) => {
                n.d(t, {
                    S: () => o
                });
                var r = n(466);
                const i = (0, n(1443).CK)("fpdEnrichment"),
                    o = (0, r.memoize)((function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.host;
                        if (!i.cookiesAreEnabled()) return e;
                        const t = e.split(".");
                        if (2 === t.length) return e;
                        let n, o, s = -2;
                        const a = `_rdc${Date.now()}`,
                            d = "writeable";
                        do {
                            n = t.slice(s).join(".");
                            const e = new Date((0, r.timestamp)() + 1e4).toUTCString();
                            i.setCookie(a, d, e, "Lax", n, void 0);
                            i.getCookie(a, void 0) === d ? (o = !1, i.setCookie(a, "", "Thu, 01 Jan 1970 00:00:01 GMT", void 0, n, void 0)) : (s += -1, o = Math.abs(s) <= t.length)
                        } while (o);
                        return n
                    }))
            },
            2592: (e, t, n) => {
                n.d(t, {
                    A_: () => s,
                    Gc: () => d,
                    Y6: () => f,
                    Yn: () => c,
                    bz: () => g,
                    u2: () => p,
                    xG: () => u
                });
                var r = n(5481),
                    i = n.n(r),
                    o = n(3064);
                const s = i()({
                        ready: i().SYNC | i().ASYNC | i().QUEUE
                    }),
                    a = (0, o.v6)();
                s.ready = (() => {
                    const e = s.ready;
                    return function() {
                        try {
                            return e.apply(s)
                        } finally {
                            a.resolve()
                        }
                    }
                })();
                const d = a.promise,
                    c = s.get;
                const l = {};

                function u(e, t) {
                    let {
                        postInstallAllowed: n = !1
                    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                    s("async", (function(r) {
                        r.forEach((e => t(...e))), n && (l[e] = t)
                    }), e)([])
                }

                function g(e) {
                    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
                    const i = l[e];
                    if (i) return i(...n);
                    c(e).before(((e, t) => {
                        t.push(n), e(t)
                    }))
                }

                function f(e, t) {
                    return Object.defineProperties(t, Object.fromEntries(["before", "after", "getHooks", "removeAll"].map((t => [t, {
                        get: () => e[t]
                    }])))), t
                }

                function p(e) {
                    return f(e, (function() {
                        for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
                        return n.push((function() {})), e.apply(this, n)
                    }))
                }
            },
            9794: (e, t, n) => {
                n.d(t, {
                    D4: () => o,
                    FY: () => a,
                    G_: () => i,
                    LM: () => s,
                    s6: () => r
                });
                const r = "native",
                    i = "video",
                    o = "banner",
                    s = "adpod",
                    a = "audio"
            },
            356: (e, t, n) => {
                n.d(t, {
                    Bm: () => y,
                    IX: () => I,
                    gs: () => E,
                    l6: () => p,
                    mT: () => l,
                    nk: () => m,
                    vO: () => v,
                    yl: () => C
                });
                var r = n(466),
                    i = n(6665),
                    o = n(3006),
                    s = n(1418),
                    a = n(1852),
                    d = n(5144),
                    c = n(2122);
                const l = [],
                    u = {
                        image: {
                            ortb: {
                                ver: "1.2",
                                assets: [{
                                    required: 1,
                                    id: 1,
                                    img: {
                                        type: 3,
                                        wmin: 100,
                                        hmin: 100
                                    }
                                }, {
                                    required: 1,
                                    id: 2,
                                    title: {
                                        len: 140
                                    }
                                }, {
                                    required: 1,
                                    id: 3,
                                    data: {
                                        type: 1
                                    }
                                }, {
                                    required: 0,
                                    id: 4,
                                    data: {
                                        type: 2
                                    }
                                }, {
                                    required: 0,
                                    id: 5,
                                    img: {
                                        type: 1,
                                        wmin: 20,
                                        hmin: 20
                                    }
                                }]
                            },
                            image: {
                                required: !0
                            },
                            title: {
                                required: !0
                            },
                            sponsoredBy: {
                                required: !0
                            },
                            clickUrl: {
                                required: !0
                            },
                            body: {
                                required: !1
                            },
                            icon: {
                                required: !1
                            }
                        }
                    },
                    g = R(s.h0),
                    f = R(s.jO);

                function p(e) {
                    return null != e.native && "object" == typeof e.native
                }

                function h(e) {
                    if (e && e.type && function(e) {
                            if (!e || !Object.keys(u).includes(e)) return (0, r.logError)(`${e} nativeParam is not supported`), !1;
                            return !0
                        }(e.type) && (e = u[e.type]), !e || !e.ortb || b(e.ortb)) return e
                }

                function m(e) {
                    e.forEach((e => {
                        const t = e.nativeParams || e ? .mediaTypes ? .native;
                        t && (e.nativeParams = h(t)), e.nativeParams && (e.nativeOrtbRequest = e.nativeParams.ortb || function(e) {
                            if (!e && !(0, i.Qd)(e)) return void(0, r.logError)("Native assets object is empty or not an object: ", e);
                            const t = {
                                ver: "1.2",
                                assets: []
                            };
                            for (const n in e) {
                                if (s._B.includes(n)) continue;
                                if (!s.x5.hasOwnProperty(n)) {
                                    (0, r.logError)(`Unrecognized native asset code: ${n}. Asset will be ignored.`);
                                    continue
                                }
                                if ("privacyLink" === n) {
                                    t.privacy = 1;
                                    continue
                                }
                                const o = e[n];
                                let a = 0;
                                o.required && (0, i.Lm)(o.required) && (a = Number(o.required));
                                const d = {
                                    id: t.assets.length,
                                    required: a
                                };
                                if (n in s.h0) d.data = {
                                    type: s.jO[s.h0[n]]
                                }, o.len && (d.data.len = o.len);
                                else if ("icon" === n || "image" === n) {
                                    if (d.img = {
                                            type: "icon" === n ? s.oA.ICON : s.oA.MAIN
                                        }, o.aspect_ratios)
                                        if ((0, i.cy)(o.aspect_ratios))
                                            if (o.aspect_ratios.length) {
                                                const {
                                                    min_width: e,
                                                    min_height: t
                                                } = o.aspect_ratios[0];
                                                (0, i.Fq)(e) && (0, i.Fq)(t) ? (d.img.wmin = e, d.img.hmin = t) : (0, r.logError)("image.aspect_ratios min_width or min_height are invalid: ", e, t);
                                                const n = o.aspect_ratios.filter((e => e.ratio_width && e.ratio_height)).map((e => `${e.ratio_width}:${e.ratio_height}`));
                                                n.length > 0 && (d.img.ext = {
                                                    aspectratios: n
                                                })
                                            } else(0, r.logError)("image.aspect_ratios was passed, but it's empty:", o.aspect_ratios);
                                    else(0, r.logError)("image.aspect_ratios was passed, but it's not a an array:", o.aspect_ratios);
                                    o.sizes && (2 === o.sizes.length && (0, i.Fq)(o.sizes[0]) && (0, i.Fq)(o.sizes[1]) ? (d.img.w = o.sizes[0], d.img.h = o.sizes[1], delete d.img.hmin, delete d.img.wmin) : (0, r.logError)("image.sizes was passed, but its value is not an array of integers:", o.sizes))
                                } else "title" === n ? d.title = {
                                    len: o.len || 140
                                } : "ext" === n && (d.ext = o, delete d.required);
                                t.assets.push(d)
                            }
                            return t
                        }(e.nativeParams))
                    }))
                }

                function b(e) {
                    const t = e.assets;
                    if (!Array.isArray(t) || 0 === t.length) return (0, r.logError)("assets in mediaTypes.native.ortb is not an array, or it's empty. Assets: ", t), !1;
                    const n = t.map((e => e.id));
                    return t.length !== new Set(n).size || n.some((e => e !== parseInt(e, 10))) ? ((0, r.logError)("each asset object must have 'id' property, it must be unique and it must be an integer"), !1) : e.hasOwnProperty("eventtrackers") && !Array.isArray(e.eventtrackers) ? ((0, r.logError)("ortb.eventtrackers is not an array. Eventtrackers: ", e.eventtrackers), !1) : t.every((e => function(e) {
                        if (!(0, i.Qd)(e)) return (0, r.logError)("asset must be an object. Provided asset: ", e), !1;
                        if (e.img) {
                            if (!(0, i.Et)(e.img.w) && !(0, i.Et)(e.img.wmin)) return (0, r.logError)("for img asset there must be 'w' or 'wmin' property"), !1;
                            if (!(0, i.Et)(e.img.h) && !(0, i.Et)(e.img.hmin)) return (0, r.logError)("for img asset there must be 'h' or 'hmin' property"), !1
                        } else if (e.title) {
                            if (!(0, i.Et)(e.title.len)) return (0, r.logError)("for title asset there must be 'len' property defined"), !1
                        } else if (e.data) {
                            if (!(0, i.Et)(e.data.type)) return (0, r.logError)("for data asset 'type' property must be a number"), !1
                        } else if (e.video && !(Array.isArray(e.video.mimes) && Array.isArray(e.video.protocols) && (0, i.Et)(e.video.minduration) && (0, i.Et)(e.video.maxduration))) return (0, r.logError)("video asset is not properly configured"), !1;
                        return !0
                    }(e)))
                }

                function y(e) {
                    let {
                        index: t = o.n.index
                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    const n = t.getAdUnit(e);
                    if (!n) return !1;
                    const i = n.nativeOrtbRequest;
                    return function(e, t) {
                        if (!e ? .link ? .url) return (0, r.logError)("native response doesn't have 'link' property. Ortb response: ", e), !1;
                        const n = t.assets.filter((e => 1 === e.required)).map((e => e.id)),
                            i = e.assets.map((e => e.id)),
                            o = n.every((e => i.includes(e)));
                        o || (0, r.logError)(`didn't receive a bid with all required assets. Required ids: ${n}, but received ids in response: ${i}`);
                        return o
                    }(e.native ? .ortb || O(e.native, i), i)
                }

                function v(e, t) {
                    const n = t.native.ortb || B(t.native);
                    return "click" === e.action ? function(e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                            {
                                fetchURL: n = r.triggerPixel
                            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                        if (t) {
                            const r = (e.assets || []).filter((e => e.link)).reduce(((e, t) => (e[t.id] = t.link, e)), {}),
                                i = e.link ? .clicktrackers || [],
                                o = r[t];
                            let s = i;
                            o && (s = o.clicktrackers || []), s.forEach((e => n(e)))
                        } else(e.link ? .clicktrackers || []).forEach((e => n(e)))
                    }(n, e ? .assetId) : function(e) {
                        let {
                            runMarkup: t = (e => (0, r.insertHtmlIntoIframe)(e)),
                            fetchURL: n = r.triggerPixel
                        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, {
                            [c.Ni]: i = [],
                            [c.fR]: o = []
                        } = (0, c.$T)(e.eventtrackers || [])[c.OA] || {};
                        e.imptrackers && (i = i.concat(e.imptrackers));
                        i.forEach((e => n(e))), o = o.map((e => `<script async src="${e}"><\/script>`)), e.jstracker && (o = o.concat([e.jstracker]));
                        o.length && t(o.join("\n"))
                    }(n), e.action
                }

                function E(e, t) {
                    const n = t ? .nativeOrtbRequest,
                        r = e.native ? .ortb;
                    if (n && r) {
                        const t = function(e, t) {
                            const n = {},
                                r = t ? .assets || [];
                            n.clickUrl = e.link ? .url, n.privacyLink = e.privacy;
                            for (const t of e ? .assets || []) {
                                const e = r.find((e => t.id === e.id));
                                t.title ? n.title = t.title.text : t.img ? n[e ? .img ? .type === s.oA.MAIN ? "image" : "icon"] = {
                                    url: t.img.url,
                                    width: t.img.w,
                                    height: t.img.h
                                } : t.data && (n[g[f[e ? .data ? .type]]] = t.data.value)
                            }
                            n.impressionTrackers = [];
                            let i = [];
                            e.imptrackers && n.impressionTrackers.push(...e.imptrackers);
                            for (const t of e ? .eventtrackers || []) t.event === c.OA && t.method === c.Ni && n.impressionTrackers.push(t.url), t.event === c.OA && t.method === c.fR && i.push(t.url);
                            i = i.map((e => `<script async src="${e}"><\/script>`)), e ? .jstracker && i.push(e.jstracker);
                            i.length && (n.javascriptTrackers = i.join("\n"));
                            return n
                        }(r, n);
                        Object.assign(e.native, t)
                    }["rendererUrl", "adTemplate"].forEach((n => {
                        const r = t ? .nativeParams ? .[n];
                        r && (e.native[n] = S(r))
                    }))
                }

                function A(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                    const r = [];
                    return Object.entries(e).filter((e => {
                        let [r, i] = e;
                        return i && (!1 === n && "ext" === r || null == t || t.includes(r))
                    })).forEach((e => {
                        let [i, o] = e;
                        !1 === n && "ext" === i ? r.push(...A(o, t, !0)) : (n || s.x5.hasOwnProperty(i)) && r.push({
                            key: i,
                            value: S(o)
                        })
                    })), r
                }

                function w(e, t, n) {
                    let {
                        index: r = o.n.index
                    } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                    const c = {
                        message: "assetResponse",
                        adId: e.adId
                    };
                    let l = (0, a.vd)(t).native;
                    return l ? (c.native = Object.assign({}, l), c.renderer = (0, d.kj)(t), c.rendererVersion = d.xh, null != n && (l.assets = l.assets.filter((e => {
                        let {
                            key: t
                        } = e;
                        return n.includes(t)
                    })))) : l = function(e, t, n) {
                        const r = { ...(0, i.SH)(e.native, ["rendererUrl", "adTemplate"]),
                            assets: A(e.native, n),
                            nativeKeys: s.x5
                        };
                        return e.native.ortb ? r.ortb = e.native.ortb : t.mediaTypes ? .native ? .ortb && (r.ortb = O(e.native, t.nativeOrtbRequest)), r
                    }(t, r.getAdUnit(t), n), Object.assign(c, l)
                }
                const T = Object.fromEntries(Object.entries(s.x5).map((e => {
                    let [t, n] = e;
                    return [n, t]
                })));

                function I(e, t) {
                    const n = e.assets.map((e => T[e]));
                    return w(e, t, n)
                }

                function C(e, t) {
                    return w(e, t, null)
                }

                function S(e) {
                    return e ? .url || e
                }

                function B(e) {
                    const t = {
                        link: {},
                        eventtrackers: []
                    };
                    return Object.entries(e).forEach((e => {
                        let [n, r] = e;
                        switch (n) {
                            case "clickUrl":
                                t.link.url = r;
                                break;
                            case "clickTrackers":
                                t.link.clicktrackers = Array.isArray(r) ? r : [r];
                                break;
                            case "impressionTrackers":
                                (Array.isArray(r) ? r : [r]).forEach((e => {
                                    t.eventtrackers.push({
                                        event: c.OA,
                                        method: c.Ni,
                                        url: e
                                    })
                                }));
                                break;
                            case "javascriptTrackers":
                                t.jstracker = Array.isArray(r) ? r.join("") : r;
                                break;
                            case "privacyLink":
                                t.privacy = r
                        }
                    })), t
                }

                function O(e, t) {
                    const n = { ...B(e),
                        assets: []
                    };

                    function r(e, r) {
                        let o = t.assets.find(e);
                        null != o && (o = (0, i.Go)(o), r(o), n.assets.push(o))
                    }
                    return Object.keys(e).filter((t => !!e[t])).forEach((t => {
                        const n = S(e[t]);
                        switch (t) {
                            case "title":
                                r((e => null != e.title), (e => {
                                    e.title = {
                                        text: n
                                    }
                                }));
                                break;
                            case "image":
                            case "icon":
                                const e = "image" === t ? s.oA.MAIN : s.oA.ICON;
                                r((t => null != t.img && t.img.type === e), (e => {
                                    e.img = {
                                        url: n
                                    }
                                }));
                                break;
                            default:
                                t in s.h0 && r((e => null != e.data && e.data.type === s.jO[s.h0[t]]), (e => {
                                    e.data = {
                                        value: n
                                    }
                                }))
                        }
                    })), n
                }

                function R(e) {
                    var t = {};
                    for (var n in e) t[e[n]] = n;
                    return t
                }
            },
            2517: (e, t, n) => {
                n.d(t, {
                    Cf: () => a,
                    S3: () => i,
                    Tb: () => o,
                    WR: () => s,
                    e4: () => c,
                    pS: () => u,
                    qN: () => d,
                    yB: () => g,
                    zt: () => r
                });
                const r = ["request", "imp", "bidResponse", "response"],
                    [i, o, s, a] = r,
                    [d, c] = ["default", "pbs"],
                    l = new Set(r);
                const {
                    registerOrtbProcessor: u,
                    getProcessors: g
                } = function() {
                    const e = {};
                    return {
                        registerOrtbProcessor(t) {
                            let {
                                type: n,
                                name: i,
                                fn: o,
                                priority: s = 0,
                                dialects: a = [d]
                            } = t;
                            if (!l.has(n)) throw new Error(`ORTB processor type must be one of: ${r.join(", ")}`);
                            a.forEach((t => {
                                e.hasOwnProperty(t) || (e[t] = {}), e[t].hasOwnProperty(n) || (e[t][n] = {}), e[t][n][i] = {
                                    priority: s,
                                    fn: o
                                }
                            }))
                        },
                        getProcessors: t => e[t] || {}
                    }
                }()
            },
            1438: (e, t, n) => {
                n.d(t, {
                    xu: () => he,
                    gH: () => Ae
                });
                var r = n(1748),
                    i = n(466),
                    o = n(6665),
                    s = n(8928),
                    a = n(3435),
                    d = n(356),
                    c = n(1418),
                    l = n(1852),
                    u = n(5144);
                const {
                    REQUEST: g,
                    RESPONSE: f,
                    NATIVE: p,
                    EVENT: h
                } = c.nl, m = {
                    [g]: function(e, t, n) {
                        (0, l.bw)({
                            renderFn(t) {
                                e(Object.assign({
                                    message: f,
                                    renderer: (0, u.kj)(n),
                                    rendererVersion: u.xh
                                }, t))
                            },
                            resizeFn: y(t.adId, n),
                            options: t.options,
                            adId: t.adId,
                            bidResponse: n
                        })
                    },
                    [h]: function(e, t, n) {
                        if (null == n) return void(0, i.logError)(`Cannot find ad '${t.adId}' for x-origin event request`);
                        if (n.status !== c.tl.RENDERED) return void(0, i.logWarn)(`Received x-origin event request without corresponding render request for ad '${n.adId}'`);
                        return (0, l.Uc)(t, n)
                    }
                };

                function b() {
                    window.addEventListener("message", (function(e) {
                        ! function(e) {
                            var t = e.message ? "message" : "data",
                                n = {};
                            try {
                                n = JSON.parse(e[t])
                            } catch (e) {
                                return
                            }
                            if (n && n.adId && n.message && m.hasOwnProperty(n.message))(0, l.$A)(n.adId, n.message === c.nl.REQUEST).then((t => {
                                var r, o;
                                m[n.message]((r = n.adId, o = function(e) {
                                    return null == e.origin && 0 === e.ports.length ? function() {
                                        const e = "Cannot post message to a frame with null origin. Please update creatives to use MessageChannel, see https://github.com/prebid/Prebid.js/issues/7870";
                                        throw (0, i.logError)(e), new Error(e)
                                    } : e.ports.length > 0 ? function(t) {
                                        e.ports[0].postMessage(JSON.stringify(t))
                                    } : function(t) {
                                        e.source.postMessage(JSON.stringify(t), e.origin)
                                    }
                                }(e), function(e) {
                                    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) n[i - 1] = arguments[i];
                                    return o(Object.assign({}, e, {
                                        adId: r
                                    }), ...n)
                                }), n, t)
                            }))
                        }(e)
                    }), !1)
                }

                function y(e, t) {
                    return function(n, r) {
                        ! function(e) {
                            let {
                                instl: t,
                                adId: n,
                                adUnitCode: r,
                                width: o,
                                height: s
                            } = e;
                            if (t) return;

                            function a(e) {
                                return e ? e + "px" : "100%"
                            }

                            function d(e) {
                                if (e) {
                                    const t = e.style;
                                    t.width = a(o), t.height = a(s)
                                } else(0, i.logError)(`Unable to locate matching page element for adUnitCode ${r}.  Can't resize it to ad's dimensions.  Please review setup.`)
                            }
                            const c = l('iframe:not([style*="display: none"])');

                            function l(e) {
                                const t = u(n, r),
                                    i = document.getElementById(t);
                                return i && i.querySelector(e)
                            }

                            function u(e, t) {
                                if ((0, i.isGptPubadsDefined)()) {
                                    const t = g(e);
                                    if (t) return t
                                }
                                if ((0, i.isApnGetTagDefined)()) {
                                    const e = f(t);
                                    if (e) return e
                                }
                                return t
                            }

                            function g(e) {
                                const t = window.googletag.pubads().getSlots().find((t => t.getTargetingKeys().find((n => t.getTargeting(n).includes(e)))));
                                return t ? t.getSlotElementId() : null
                            }

                            function f(e) {
                                const t = window.apntag.getTag(e);
                                return t && t.targetId
                            }[c, c ? .parentElement].forEach(d)
                        }({ ...t,
                            width: n,
                            height: r,
                            adId: e
                        })
                    }
                }
                Object.assign(m, {
                    [p]: function(e, t, n) {
                        if (null == n) return void(0, i.logError)(`Cannot find ad for x-origin event request: '${t.adId}'`);
                        switch (t.action) {
                            case "assetRequest":
                                (0, l.Hh)(n, (() => e((0, d.IX)(t, n))));
                                break;
                            case "allAssetRequest":
                                (0, l.Hh)(n, (() => e((0, d.yl)(t, n))));
                                break;
                            default:
                                (0, l.vW)(t, n, {
                                    resizeFn: y(t.adId, n)
                                }), (0, l.Pk)(n)
                        }
                    }
                });
                var v = n(3391),
                    E = n(1933),
                    A = n(3006),
                    w = n(869),
                    T = n(2592),
                    I = n(3320),
                    C = n(5049),
                    S = n(3064),
                    B = n(736),
                    O = n(9794),
                    R = n(7464),
                    U = n(765);
                const k = `__${(0,U.k)()}_debugging__`;

                function D() {
                    return (0, r.m)().installedModules.includes("debugging")
                }

                function _(e) {
                    return new S.U9((t => {
                        (0, C.R)(e, B.tp, "debugging", t)
                    }))
                }

                function $() {
                    let {
                        alreadyInstalled: e = D,
                        script: t = _
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, n = null;
                    return function() {
                        return null == n && (n = new S.U9(((n, o) => {
                            setTimeout((() => {
                                if (e()) n();
                                else {
                                    const e = `${(0,U.rT)()}debugging-standalone.js`;
                                    (0, i.logMessage)(`Debugging module not installed, loading it from "${e}"...`), (0, r.m)()._installDebugging = !0, t(e).then((() => {
                                        (0, r.m)()._installDebugging({
                                            DEBUG_KEY: k,
                                            hook: T.A_,
                                            config: E.$W,
                                            createBid: I.O,
                                            logger: (0, i.prefixLog)("DEBUG:"),
                                            utils: i,
                                            BANNER: O.D4,
                                            NATIVE: O.s6,
                                            VIDEO: O.G_,
                                            Renderer: R.A4
                                        })
                                    })).then(n, o)
                                }
                            }))
                        }))), n
                    }
                }
                const q = function() {
                    let {
                        load: e = $(),
                        hook: t = (0, T.Yn)("requestBids")
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, n = null, r = !1;

                    function i(e) {
                        for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) r[i - 1] = arguments[i];
                        return (n || S.U9.resolve()).then((() => e.apply(this, r)))
                    }

                    function o() {
                        t.getHooks({
                            hook: i
                        }).remove(), r = !1
                    }
                    return {
                        enable: function() {
                            r || (n = e(), t.before(i, 99), r = !0)
                        },
                        disable: o,
                        reset: function() {
                            n = null, o()
                        }
                    }
                }();
                q.reset;
                E.$W.getConfig("debugging", (function(e) {
                    let {
                        debugging: t
                    } = e;
                    t ? .enabled ? q.enable() : q.disable()
                }));
                var x = n(1443),
                    W = n(8668),
                    N = n(8014),
                    j = n(7841);

                function P() {
                    const e = (0, r.m)().scheduler ? ? window.scheduler;
                    return e ? .yield ? e.yield() : S.U9.resolve()
                }
                var M = n(8034),
                    F = n(1385),
                    G = n(9236),
                    L = n(6220);
                const z = [
                        ["format", e => Array.isArray(e) && e.length > 0 && e.every((e => "object" == typeof e))],
                        ["w", o.Fq],
                        ["h", o.Fq],
                        ["btype", o.Uu],
                        ["battr", o.Uu],
                        ["pos", o.Fq],
                        ["mimes", e => Array.isArray(e) && e.length > 0 && e.every((e => "string" == typeof e))],
                        ["topframe", e => [1, 0].includes(e)],
                        ["expdir", o.Uu],
                        ["api", o.Uu],
                        ["id", o.O8],
                        ["vcm", e => [1, 0].includes(e)]
                    ],
                    H = new Map(z);

                function V(e, t) {
                    var n = this;
                    return function() {
                        for (var r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
                        return document.prerendering && e() ? new Promise((e => {
                            document.addEventListener("prerenderingchange", (() => {
                                (0, i.logInfo)("Auctions were suspended while page was prerendering"), e(t.apply(n, o))
                            }), {
                                once: !0
                            })
                        })) : Promise.resolve(t.apply(n, o))
                    }
                }
                var Q = n(3556);
                const J = (0, T.A_)("sync", (function(e) {
                    return [K, Y].forEach((t => function(e, t) {
                        t.global = e(t.global, "global FPD"), Object.entries(t.bidder).forEach((n => {
                            let [r, i] = n;
                            t.bidder[r] = e(i, `bidder '${r}' FPD`)
                        }))
                    }(t, e))), e
                }));

                function K(e, t) {
                    if (!e) return e;
                    const n = [],
                        r = [...(e ? .user ? .eids ? ? []).map((e => [0, e])), ...(e ? .user ? .ext ? .eids ? ? []).map((e => [1, e]))].filter((e => {
                            let [r, o] = e;
                            return n.findIndex((e => {
                                let [t, n] = e;
                                return r !== t && (0, i.deepEqual)(n, o)
                            })) > -1 ? ((0, i.logWarn)(`Found duplicate EID in user.eids and user.ext.eids (${t})`, o), !1) : (n.push([r, o]), !0)
                        }));
                    return r.length > 0 && (0, a.J)(e, "user.ext.eids", r.map((e => {
                        let [t, n] = e;
                        return n
                    }))), delete e ? .user ? .eids, e
                }

                function Y(e, t) {
                    if (!e) return e;
                    const n = e.source ? .schain,
                        r = e.source ? .ext ? .schain;
                    return null == n || null == r || (0, i.deepEqual)(n, r) || (0, i.logWarn)(`Conflicting source.schain and source.ext.schain (${t}), preferring source.schain`, {
                        "source.schain": n,
                        "source.ext.schain": r
                    }), null != (n ? ? r) && (0, a.J)(e, "source.ext.schain", n ? ? r), delete e.source ? .schain, e
                }
                var X = n(8417);
                const Z = (0, r.m)(),
                    {
                        triggerUserSyncs: ee
                    } = v.zt,
                    {
                        ADD_AD_UNITS: te,
                        REQUEST_BIDS: ne,
                        SET_TARGETING: re
                    } = c.qY;

                function ie(e, t) {
                    let n = [];
                    return (0, o.cy)(e) && (t ? e.length === t : e.length > 0) && (e.every((e => (0, o.Uu)(e, 2))) ? n = e : (0, o.Uu)(e, 2) && n.push(e)), n
                }

                function oe(e, t) {
                    const n = (0, s.A)(e, `ortb2Imp.${t}`),
                        r = (0, s.A)(e, `mediaTypes.${t}`);
                    if (!n && !r) return;
                    const o = {
                        [O.G_]: L.Zy,
                        [O.D4]: H
                    }[t];
                    o && [...o].forEach((n => {
                        let [r, o] = n;
                        const d = (0, s.A)(e, `mediaTypes.${t}.${r}`),
                            c = (0, s.A)(e, `ortb2Imp.${t}.${r}`);
                        null == d && null == c || (null == d ? (0, a.J)(e, `mediaTypes.${t}.${r}`, c) : null == c ? (0, a.J)(e, `ortb2Imp.${t}.${r}`, d) : ((0, i.logWarn)(`adUnit ${e.code}: specifies conflicting ortb2Imp.${t}.${r} and mediaTypes.${t}.${r}, the latter will be ignored`, e), (0, a.J)(e, `mediaTypes.${t}.${r}`, c)))
                    }))
                }

                function se(e) {
                    const t = (0, o.Go)(e),
                        n = t.mediaTypes.banner,
                        r = null == n.sizes ? null : ie(n.sizes),
                        s = e.ortb2Imp ? .banner ? .format ? ? n ? .format;
                    let d;
                    if (null != s) {
                        (0, a.J)(t, "ortb2Imp.banner.format", s), n.format = s;
                        try {
                            d = s.filter((t => {
                                let {
                                    w: n,
                                    h: r,
                                    wratio: o,
                                    hratio: s
                                } = t;
                                return null != (n ? ? r) && null != (o ? ? s) ? ((0, i.logWarn)("Ad unit banner.format specifies both w/h and wratio/hratio", e), !1) : null != n && null != r || null != o && null != s
                            })).map((e => {
                                let {
                                    w: t,
                                    h: n,
                                    wratio: r,
                                    hratio: i
                                } = e;
                                return [t ? ? r, n ? ? i]
                            }))
                        } catch (t) {
                            (0, i.logError)(`Invalid format definition on ad unit ${e.code}`, s)
                        }
                        null == d || null == r || (0, i.deepEqual)(r, d) || (0, i.logWarn)(`Ad unit ${e.code} has conflicting sizes and format definitions`, e)
                    }
                    const c = d ? ? r ? ? [],
                        l = e.ortb2Imp ? .banner ? .expdir ? ? n.expdir;
                    return null != l && (n.expdir = l, (0, a.J)(t, "ortb2Imp.banner.expdir", l)), c.length > 0 ? (n.sizes = c, t.sizes = c) : ((0, i.logError)("Detected a mediaTypes.banner object without a proper sizes field.  Please ensure the sizes are listed like: [[300, 250], ...].  Removing invalid mediaTypes.banner object from request."), delete t.mediaTypes.banner), ce(t, "banner"), oe(t, "banner"), t
                }

                function ae(e) {
                    const t = (0, o.Go)(e);
                    return ce(t, "audio"), oe(t, "audio"), t
                }

                function de(e) {
                    const t = (0, o.Go)(e),
                        n = t.mediaTypes.video;
                    if (n.playerSize) {
                        const e = "number" == typeof n.playerSize[0] ? 2 : 1,
                            r = ie(n.playerSize, e);
                        r.length > 0 ? (2 === e && (0, i.logInfo)("Transforming video.playerSize from [640,480] to [[640,480]] so it's in the proper format."), n.playerSize = r, t.sizes = r) : ((0, i.logError)("Detected incorrect configuration of mediaTypes.video.playerSize.  Please specify only one set of dimensions in a format like: [[640, 480]]. Removing invalid mediaTypes.video.playerSize property from request."), delete t.mediaTypes.video.playerSize)
                    }
                    return ce(t, "video"), oe(t, "video"), t
                }

                function ce(e, t, n) {
                    const r = (e ? .mediaTypes || {})[t],
                        s = {
                            banner: H,
                            audio: X.Ai,
                            video: L.Zy
                        }[t];
                    (0, o.Qd)(r) ? null != r && Object.entries(r).forEach((o => {
                        let [a, d] = o;
                        if (!s.has(a)) return;
                        s.get(a)(d) || ("function" == typeof n ? n(a, d, e) : (delete r[a], (0, i.logWarn)(`Invalid prop in adUnit "${e.code}": Invalid value for mediaTypes.${t}.${a} ORTB property. The property has been removed.`)))
                    })): (0, i.logWarn)(`validateOrtb${t}Fields: ${t}Params must be an object.`)
                }

                function le(e) {
                    function t(t) {
                        return (0, i.logError)(`Error in adUnit "${e.code}": ${t}. Removing native request from ad unit`, e), delete r.mediaTypes.native, r
                    }

                    function n(e) {
                        for (const t of ["types"])
                            if (s.hasOwnProperty(t)) {
                                const n = e(t);
                                if (n) return n
                            }
                    }
                    const r = (0, o.Go)(e),
                        s = r.mediaTypes.native;
                    if (s.ortb) {
                        if (s.ortb.assets ? .some((e => !(0, o.Et)(e.id) || e.id < 0 || e.id % 1 != 0))) return t("native asset ID must be a nonnegative integer");
                        if (n((e => t(`ORTB native requests cannot specify "${e}"`)))) return r;
                        const e = Object.keys(c.x5).filter((e => c.x5[e].includes("hb_native_"))),
                            a = Object.keys(s).filter((t => e.includes(t)));
                        a.length > 0 && ((0, i.logError)(`when using native OpenRTB format, you cannot use legacy native properties. Deleting ${a} keys from request.`), a.forEach((e => delete r.mediaTypes.native[e])))
                    } else n((t => (0, i.logWarn)(`mediaTypes.native.${t} is deprecated, consider using native ORTB instead`, e)));
                    return s.image && s.image.sizes && !Array.isArray(s.image.sizes) && ((0, i.logError)("Please use an array of sizes for native.image.sizes field.  Removing invalid mediaTypes.native.image.sizes property from request."), delete r.mediaTypes.native.image.sizes), s.image && s.image.aspect_ratios && !Array.isArray(s.image.aspect_ratios) && ((0, i.logError)("Please use an array of sizes for native.image.aspect_ratios field.  Removing invalid mediaTypes.native.image.aspect_ratios property from request."), delete r.mediaTypes.native.image.aspect_ratios), s.icon && s.icon.sizes && !Array.isArray(s.icon.sizes) && ((0, i.logError)("Please use an array of sizes for native.icon.sizes field.  Removing invalid mediaTypes.native.icon.sizes property from request."), delete r.mediaTypes.native.icon.sizes), r
                }

                function ue(e, t) {
                    const n = e ? .mediaTypes ? .[t] ? .pos;
                    if (!(0, o.Et)(n) || isNaN(n) || !isFinite(n)) {
                        const n = `Value of property 'pos' on ad unit ${e.code} should be of type: Number`;
                        (0, i.logWarn)(n), delete e.mediaTypes[t].pos
                    }
                    return e
                }

                function ge(e) {
                    const t = e => `adUnit.code '${n.code}' ${e}`,
                        n = e,
                        r = n.mediaTypes,
                        s = n.bids;
                    return null == s || (0, o.cy)(s) ? null == s && null == n.ortb2Imp ? ((0, i.logError)(t("has no 'adUnit.bids' and no 'adUnit.ortb2Imp'. Removing adUnit from auction")), null) : r && 0 !== Object.keys(r).length ? (null == n.ortb2Imp || null != s && 0 !== s.length || (n.bids = [{
                        bidder: null
                    }], (0, i.logMessage)(t("defines 'adUnit.ortb2Imp' with no 'adUnit.bids'; it will be seen only by S2S adapters"))), n) : ((0, i.logError)(t("does not define a 'mediaTypes' object.  This is a required field for the auction, so this adUnit has been removed.")), null) : ((0, i.logError)(t("defines 'adUnit.bids' that is not an array. Removing adUnit from auction")), null)
                }! function() {
                    let e = null;
                    try {
                        e = window.sessionStorage
                    } catch (e) {}
                    if (null !== e) {
                        const t = q;
                        let n = null;
                        try {
                            n = e.getItem(k)
                        } catch (e) {}
                        null !== n && t.enable()
                    }
                }(), Z.bidderSettings = Z.bidderSettings || {}, Z.libLoaded = !0, Z.version = "v10.9.0", (0, i.logInfo)("Prebid.js v10.9.0 loaded"), Z.adUnits = Z.adUnits || [];
                const fe = {
                    validateAdUnit: ge,
                    validateBannerMediaType: se,
                    validateSizes: ie
                };
                Object.assign(fe, {
                    validateNativeMediaType: le
                }), Object.assign(fe, {
                    validateVideoMediaType: de
                }), Object.assign(fe, {
                    validateAudioMediaType: ae
                });
                const pe = (0, T.A_)("sync", (function(e) {
                    const t = [];
                    return e.forEach((e => {
                        const n = ge(e);
                        if (null == n) return;
                        const r = n.mediaTypes;
                        let i, o, s, a;
                        r.banner && (i = se(n), r.banner.hasOwnProperty("pos") && (i = ue(i, "banner"))), r.video && (o = de(i || n), r.video.hasOwnProperty("pos") && (o = ue(o, "video"))), r.native && (s = le(o || (i || n))), r.audio && (a = ae(s || n));
                        const d = Object.assign({}, i, o, s, a);
                        t.push(d)
                    })), t
                }), "checkAdUnitSetup");

                function he(e, t) {
                    let n = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
                    (0, r.m)()[e] = n ? function(e, t) {
                        return function() {
                            for (var n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                            return (0, i.logInfo)(`Invoking ${(0,U.k)()}.${e}`, r), t.apply(this, r)
                        }
                    }(e, t) : t
                }

                function me(e) {
                    return be(e)[e]
                }

                function be(e) {
                    return w.iS.getAllTargeting(e)
                }

                function ye(e) {
                    return (e = e.slice()).bids = e, e
                }

                function ve(e) {
                    const t = A.n[e]().filter((e => A.n.getAdUnitCodes().includes(e.adUnitCode))),
                        n = A.n.getLastAuctionId();
                    return t.map((e => e.adUnitCode)).filter(i.uniques).map((e => t.filter((t => t.auctionId === n && t.adUnitCode === e)))).filter((e => e && e[0] && e[0].adUnitCode)).map((e => ({
                        [e[0].adUnitCode]: ye(e)
                    }))).reduce(((e, t) => Object.assign(e, t)), {})
                }
                he("triggerUserSyncs", ee), he("getAdserverTargetingForAdUnitCodeStr", (function(e) {
                    if (e) {
                        const t = me(e);
                        return (0, i.transformAdServerTargetingObj)(t)
                    }(0, i.logMessage)("Need to call getAdserverTargetingForAdUnitCodeStr with adunitCode")
                })), he("getHighestUnusedBidResponseForAdUnitCode", (function(e) {
                    if (e) {
                        const t = A.n.getAllBidsForAdUnitCode(e).filter(w.Yl);
                        return t.length ? t.reduce(G.Vk) : null
                    }(0, i.logMessage)("Need to call getHighestUnusedBidResponseForAdUnitCode with adunitCode")
                })), he("getAdserverTargetingForAdUnitCode", me), he("getAdserverTargeting", be), he("getConsentMetadata", (function() {
                    return F.SL.getConsentMeta()
                })), he("getNoBids", (function() {
                    return ve("getNoBids")
                })), he("getNoBidsForAdUnitCode", (function(e) {
                    return ye(A.n.getNoBids().filter((t => t.adUnitCode === e)))
                })), he("getBidResponses", (function() {
                    return ve("getBidsReceived")
                })), he("getBidResponsesForAdUnitCode", (function(e) {
                    return ye(A.n.getBidsReceived().filter((t => t.adUnitCode === e)))
                })), he("setTargetingForGPTAsync", (function(e, t) {
                    (0, i.isGptPubadsDefined)() ? w.iS.setTargetingForGPT(e, t): (0, i.logError)("window.googletag is not defined on the page")
                })), he("setTargetingForAst", (function(e) {
                    w.iS.isApntagDefined() ? (w.iS.setTargetingForAst(e), N.Ic(re, w.iS.getAllTargeting())) : (0, i.logError)("window.apntag is not defined on the page")
                })), he("renderAd", (async function(e, t, n) {
                    await P(), (0, l.BS)(e, t, n)
                })), he("removeAdUnit", (function(e) {
                    if (!e) return void(Z.adUnits = []);
                    let t;
                    t = (0, o.cy)(e) ? e : [e], t.forEach((e => {
                        for (let t = Z.adUnits.length - 1; t >= 0; t--) Z.adUnits[t].code === e && Z.adUnits.splice(t, 1)
                    }))
                }));
                const Ee = function() {
                    const e = (0, T.A_)("async", (function(e) {
                        let {
                            bidsBackHandler: t,
                            timeout: n,
                            adUnits: r,
                            adUnitCodes: s,
                            labels: a,
                            auctionId: d,
                            ttlBuffer: c,
                            ortb2: l,
                            metrics: u,
                            defer: g
                        } = e ? ? {};
                        N.Ic(ne);
                        const f = n || E.$W.getConfig("bidderTimeout");
                        null == s || Array.isArray(s) || (s = [s]), s && s.length ? r = r.filter((e => s.includes(e.code))) : s = r && r.map((e => e.code)), s = s.filter(i.uniques);
                        let p = {
                            global: (0, i.mergeDeep)({}, E.$W.getAnyConfig("ortb2") || {}, l || {}),
                            bidder: Object.fromEntries(Object.entries(E.$W.getBidderConfig()).map((e => {
                                let [t, n] = e;
                                return [t, (0, o.Go)(n.ortb2)]
                            })).filter((e => {
                                let [t, n] = e;
                                return null != n
                            })))
                        };
                        p = J(p), (0, M.w)(S.U9.resolve(p.global)).then((e => (p.global = e, Ae({
                            bidsBackHandler: t,
                            timeout: f,
                            adUnits: r,
                            adUnitCodes: s,
                            labels: a,
                            auctionId: d,
                            ttlBuffer: c,
                            ortb2Fragments: p,
                            metrics: u,
                            defer: g
                        }))))
                    }), "requestBids");
                    return (0, T.Y6)(e, V((() => !E.$W.getConfig("allowPrerendering")), (function() {
                        const t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            n = t.adUnits || Z.adUnits;
                        return t.adUnits = Array.isArray(n) ? n.slice() : [n], t.metrics = (0, j.K7)(), t.metrics.checkpoint("requestBids"), t.defer = (0, S.v6)({
                            promiseFactory: e => new Promise(e)
                        }), e.call(this, t), t.defer.promise
                    })))
                }();
                he("requestBids", Ee);
                const Ae = (0, T.A_)("async", (function() {
                    let {
                        bidsBackHandler: e,
                        timeout: t,
                        adUnits: n,
                        ttlBuffer: r,
                        adUnitCodes: o,
                        labels: s,
                        auctionId: a,
                        ortb2Fragments: d,
                        metrics: c,
                        defer: l
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    const u = (0, W.pX)(E.$W.getConfig("s2sConfig") || []);
                    ! function(e) {
                        e.forEach((e => (0, L.V0)(e))), e.forEach((e => (0, X.kl)(e)))
                    }(n);
                    const g = (0, j.BO)(c).measureTime("requestBids.validate", (() => pe(n)));

                    function f(t, n, r) {
                        if ("function" == typeof e) try {
                            e(t, n, r)
                        } catch (e) {
                            (0, i.logError)("Error executing bidsBackHandler", null, e)
                        }
                        l.resolve({
                            bids: t,
                            timedOut: n,
                            auctionId: r
                        })
                    }
                    const p = {};
                    if (g.forEach((e => {
                            const t = Object.keys(e.mediaTypes || {
                                    banner: "banner"
                                }),
                                n = e.bids.map((e => e.bidder)),
                                o = W.Ay.bidderRegistry,
                                s = n.filter((e => !u.has(e)));
                            e.adUnitId = (0, i.generateUUID)();
                            const a = e.ortb2Imp ? .ext ? .tid;
                            a && (p.hasOwnProperty(e.code) ? (0, i.logWarn)(`Multiple distinct ortb2Imp.ext.tid were provided for twin ad units '${e.code}'`) : p[e.code] = a), null == r || e.hasOwnProperty("ttlBuffer") || (e.ttlBuffer = r), s.forEach((n => {
                                const r = o[n],
                                    s = r && r.getSpec && r.getSpec(),
                                    a = s && s.supportedMediaTypes || ["banner"];
                                t.some((e => a.includes(e))) || ((0, i.logWarn)((0, i.unsupportedBidderMessage)(e, n)), e.bids = e.bids.filter((e => e.bidder !== n)))
                            }))
                        })), g && 0 !== g.length) {
                        g.forEach((e => {
                            const t = e.ortb2Imp ? .ext ? .tid || p[e.code] || (0, i.generateUUID)();
                            p.hasOwnProperty(e.code) || (p[e.code] = t), e.transactionId = t
                        }));
                        const e = A.n.createAuction({
                                adUnits: g,
                                adUnitCodes: o,
                                callback: f,
                                cbTimeout: t,
                                labels: s,
                                auctionId: a,
                                ortb2Fragments: d,
                                metrics: c
                            }),
                            n = g.length;
                        n > 15 && (0, i.logInfo)(`Current auction ${e.getAuctionId()} contains ${n} adUnits.`, g), o.forEach((t => w.iS.setLatestAuctionForAdUnit(t, e.getAuctionId()))), e.callBids()
                    } else(0, i.logMessage)("No adUnits configured. No bids requested."), f()
                }), "startAuction");
                Ee.before((function(e, t) {
                    function n(e) {
                        let t;
                        for (; t = e.shift();) t()
                    }
                    n(x.s0), n(Ie), e.call(this, t)
                }), 49), he("addAdUnits", (function(e) {
                    Z.adUnits.push(...Array.isArray(e) ? e : [e]), N.Ic(te)
                }));
                const we = {
                    bidWon(e) {
                        if (A.n.getBidsRequested().map((e => e.bids.map((e => e.adUnitCode)))).reduce(i.flatten).filter(i.uniques).includes(e)) return !0;
                        (0, i.logError)('The "' + e + '" placement is not defined.')
                    }
                };

                function Te(e, t) {
                    return we.hasOwnProperty(e) && we[e](t)
                }
                he("onEvent", (function(e, t, n) {
                    (0, o.fp)(t) ? !n || Te(e, n) ? N.on(e, t, n) : (0, i.logError)('The id provided is not valid for event "' + e + '" and no handler was set.'): (0, i.logError)('The event handler provided is not a function and was not set on event "' + e + '".')
                })), he("offEvent", (function(e, t, n) {
                    n && !Te(e, n) || N.AU(e, t, n)
                })), he("getEvents", (function() {
                    return N.kQ()
                })), he("registerBidAdapter", (function(e, t, n) {
                    try {
                        const r = n ? (0, Q.xb)(n) : e();
                        W.Ay.registerBidAdapter(r, t)
                    } catch (e) {
                        (0, i.logError)("Error registering bidder adapter : " + e.message)
                    }
                })), he("registerAnalyticsAdapter", (function(e) {
                    try {
                        W.Ay.registerAnalyticsAdapter(e)
                    } catch (e) {
                        (0, i.logError)("Error registering analytics adapter : " + e.message)
                    }
                }));
                const Ie = [],
                    Ce = (0, T.A_)("async", (function(e) {
                        e && !(0, i.isEmpty)(e) ? W.Ay.enableAnalytics(e) : (0, i.logError)(`${(0,U.k)()}.enableAnalytics should be called with option {}`)
                    }), "enableAnalyticsCb");

                function Se(e) {
                    if ("function" == typeof e) try {
                        e.call()
                    } catch (e) {
                        (0, i.logError)("Error processing command :", e.message, e.stack)
                    } else(0, i.logError)(`Commands written into ${(0,U.k)()}.cmd.push must be wrapped in a function`)
                }
                async function Be(e) {
                    for (const t of e) {
                        if (void 0 === t.called) try {
                            t.call(), t.called = !0
                        } catch (e) {
                            (0, i.logError)("Error processing command :", "prebid.js", e)
                        }
                        await P()
                    }
                }
                he("enableAnalytics", (function(e) {
                    Ie.push(Ce.bind(this, e))
                })), he("aliasBidder", (function(e, t, n) {
                    e && t ? W.Ay.aliasBidAdapter(e, t, n) : (0, i.logError)("bidderCode and alias must be passed as arguments", `${(0,U.k)()}.aliasBidder`)
                })), Z.aliasRegistry = W.Ay.aliasRegistry, E.$W.getConfig("aliasRegistry", (e => {
                    "private" === e.aliasRegistry && delete Z.aliasRegistry
                })), he("getAllWinningBids", (function() {
                    return A.n.getAllWinningBids()
                })), he("getAllPrebidWinningBids", (function() {
                    return (0, i.logWarn)("getAllPrebidWinningBids may be removed or renamed in a future version. This function returns bids that have won in prebid and have had targeting set but have not (yet?) won in the ad server. It excludes bids that have been rendered."), A.n.getBidsReceived().filter((e => e.status === c.tl.BID_TARGETING_SET))
                })), he("getHighestCpmBids", (function(e) {
                    return w.iS.getWinningBids(e)
                })), he("clearAllAuctions", (function() {
                    A.n.clearAllAuctions()
                })), he("markWinningBidAsUsed", (function(e) {
                    let t, {
                        adId: n,
                        adUnitCode: r,
                        analytics: o = !1,
                        events: s = !1
                    } = e;
                    r && null == n ? t = w.iS.getWinningBids(r) : n ? t = A.n.getBidsReceived().filter((e => e.adId === n)) : (0, i.logWarn)("Improper use of markWinningBidAsUsed. It needs an adUnitCode or an adId to function."), t.length > 0 && (o || s ? (0, l.n6)(t[0]) : A.n.addWinningBid(t[0]), (0, l.qn)(t[0]))
                })), he("getConfig", E.$W.getAnyConfig), he("readConfig", E.$W.readAnyConfig), he("mergeConfig", E.$W.mergeConfig), he("mergeBidderConfig", E.$W.mergeBidderConfig), he("setConfig", E.$W.setConfig), he("setBidderConfig", E.$W.setBidderConfig), Z.que.push((() => b()));
                he("processQueue", V((() => Z.delayPrerendering), (async function() {
                    Z.que.push = Z.cmd.push = Se, (0, l.XO)(), T.A_.ready(), await Be(Z.que), await Be(Z.cmd)
                })), !1), he("triggerBilling", (function(e) {
                    let {
                        adId: t,
                        adUnitCode: n
                    } = e;
                    A.n.getAllWinningBids().filter((e => e.adId === t || null == t && e.adUnitCode === n)).forEach((e => {
                        W.Ay.triggerBilling(e), (0, l.vB)(e)
                    }))
                }))
            },
            1748: (e, t, n) => {
                n.d(t, {
                    E: () => a,
                    m: () => s
                });
                var r = n(765);
                const i = (0, r.uP)() ? window : {},
                    o = i[(0, r.k)()] = i[(0, r.k)()] || {};

                function s() {
                    return o
                }

                function a(e) {
                    o.installedModules.push(e)
                }
                o.cmd = o.cmd || [], o.que = o.que || [], o.installedModules = o.installedModules || [], i === window && (i._pbjsGlobals = i._pbjsGlobals || [], i._pbjsGlobals.push((0, r.k)()))
            },
            867: (e, t, n) => {
                n.d(t, {
                    EN: () => d,
                    gR: () => s
                });
                var r = n(1933),
                    i = n(466);

                function o(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : window;
                    if (!e) return e;
                    if (/\w+:\/\//.exec(e)) return e;
                    let n = t.location.protocol;
                    try {
                        n = t.top.location.protocol
                    } catch (e) {}
                    return /^\/\//.exec(e) ? n + e : `${n}//${e}`
                }

                function s(e) {
                    let t, {
                        noLeadingWww: n = !1,
                        noPort: r = !1
                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    try {
                        t = new URL(o(e))
                    } catch (e) {
                        return
                    }
                    return t = r ? t.hostname : t.host, n && t.startsWith("www.") && (t = t.substring(4)), t
                }

                function a(e) {
                    try {
                        const t = e.querySelector("link[rel='canonical']");
                        if (null !== t) return t.href
                    } catch (e) {}
                    return null
                }
                const d = function(e) {
                    let t, n, r, i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : window;
                    return i.top !== i ? e : function() {
                        const o = a(i.document),
                            s = i.location.href;
                        return t === o && s === n || (t = o, n = s, r = e()), r
                    }
                }((c = window, function() {
                    const e = [],
                        t = function(e) {
                            try {
                                if (!e.location.ancestorOrigins) return;
                                return e.location.ancestorOrigins
                            } catch (e) {}
                        }(c),
                        n = r.$W.getConfig("maxNestedIframes");
                    let d, l, u, g, f = !1,
                        p = 0,
                        h = !1,
                        m = !1,
                        b = !1;
                    do {
                        const n = d,
                            r = m;
                        let o, s = !1,
                            g = null;
                        m = !1, d = d ? d.parent : c;
                        try {
                            o = d.location.href || null
                        } catch (e) {
                            s = !0
                        }
                        if (s)
                            if (r) {
                                const e = n.context;
                                try {
                                    g = e.sourceUrl, l = g, b = !0, h = !0, d === c.top && (f = !0), e.canonicalUrl && (u = e.canonicalUrl)
                                } catch (e) {}
                            } else {
                                (0, i.logWarn)("Trying to access cross domain iframe. Continuing without referrer and location");
                                try {
                                    const e = n.document.referrer;
                                    e && (g = e, d === c.top && (f = !0))
                                } catch (e) {}!g && t && t[p - 1] && (g = t[p - 1], d === c.top && (b = !0)), g && !h && (l = g)
                            }
                        else {
                            if (o && (g = o, l = g, h = !1, d === c.top)) {
                                f = !0;
                                const e = a(d.document);
                                e && (u = e)
                            }
                            d.context && d.context.sourceUrl && (m = !0)
                        }
                        e.push(g), p++
                    } while (d !== c.top && p < n);
                    e.reverse();
                    try {
                        g = c.top.document.referrer
                    } catch (e) {}
                    const y = f || b ? l : null,
                        v = r.$W.getConfig("pageUrl") || u || null;
                    let E = r.$W.getConfig("pageUrl") || y || o(v, c);
                    return y && y.indexOf("?") > -1 && -1 === E.indexOf("?") && (E = `${E}${y.substring(y.indexOf("?"))}`), {
                        reachedTop: f,
                        isAmp: h,
                        numIframes: p - 1,
                        stack: e,
                        topmostLocation: l || null,
                        location: y,
                        canonicalUrl: v,
                        page: E,
                        domain: s(E) || null,
                        ref: g || null,
                        legacy: {
                            reachedTop: f,
                            isAmp: h,
                            numIframes: p - 1,
                            stack: e,
                            referer: l || null,
                            canonicalUrl: v
                        }
                    }
                }));
                var c
            },
            1443: (e, t, n) => {
                n.d(t, {
                    CK: () => y,
                    X0: () => p,
                    le: () => m,
                    p6: () => E,
                    qk: () => f,
                    s0: () => h,
                    vM: () => b
                });
                var r = n(466),
                    i = n(7156),
                    o = n(736),
                    s = n(3202),
                    a = n(5291),
                    d = n(5808),
                    c = n(1933),
                    l = n(2592),
                    u = n(8668),
                    g = n(7610);
                const f = "html5",
                    p = "cookie";
                let h = [];

                function m() {
                    let {
                        moduleName: e,
                        moduleType: t,
                        advertiseKeys: n = !0
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, {
                        isAllowed: i = s.io
                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};

                    function l(r, s, l, f) {
                        let p = e;
                        const h = c.$W.getCurrentBidder();
                        h && t === o.tW && u.Ay.aliasRegistry[h] === e && (p = h);
                        const m = {
                            [a.Zw]: s,
                            [a.OI]: f
                        };
                        n && null != l && (m[a.Ez] = l);
                        return r({
                            valid: i(d.Ue, (0, g.s)(t, p, m))
                        })
                    }

                    function m(e, t, n, r, i) {
                        if (!i || "function" != typeof i) return l(e, t, n, r);
                        h.push((function() {
                            let o = l(e, t, n, r);
                            i(o)
                        }))
                    }

                    function b(e) {
                        const t = e.charAt(0).toUpperCase() + e.substring(1),
                            n = () => window[e],
                            i = function(t) {
                                return m((function(t) {
                                    if (t && t.valid) try {
                                        return !!n()
                                    } catch (t) {
                                        (0, r.logError)(`${e} api disabled`)
                                    }
                                    return !1
                                }), f, null, !1, t)
                            };
                        return {
                            [`has${t}`]: i,
                            [`${e}IsEnabled`]: e => m((function(e) {
                                if (e && e.valid) try {
                                    return n().setItem("prebid.cookieTest", "1"), "1" === n().getItem("prebid.cookieTest")
                                } catch (e) {} finally {
                                    try {
                                        n().removeItem("prebid.cookieTest")
                                    } catch (e) {}
                                }
                                return !1
                            }), f, null, !1, e),
                            [`setDataIn${t}`]: (e, t, r) => m((function(r) {
                                r && r.valid && i() && n().setItem(e, t)
                            }), f, e, !0, r),
                            [`getDataFrom${t}`]: (e, t) => m((function(t) {
                                return t && t.valid && i() ? n().getItem(e) : null
                            }), f, e, !1, t),
                            [`removeDataFrom${t}`]: (e, t) => m((function(t) {
                                t && t.valid && i() && n().removeItem(e)
                            }), f, e, !0, t)
                        }
                    }
                    return {
                        setCookie: function(e, t, n, r, i, o) {
                            return m((function(o) {
                                if (o && o.valid) {
                                    const o = i && "" !== i ? ` ;domain=${encodeURIComponent(i)}` : "",
                                        s = n && "" !== n ? ` ;expires=${n}` : "",
                                        a = null != r && "none" == r.toLowerCase() ? "; Secure" : "";
                                    document.cookie = `${e}=${encodeURIComponent(t)}${s}; path=/${o}${r?`; SameSite=${r}`:""}${a}`
                                }
                            }), p, e, !0, o)
                        },
                        getCookie: function(e, t) {
                            return m((function(t) {
                                if (t && t.valid) {
                                    let t = window.document.cookie.match("(^|;)\\s*" + e + "\\s*=\\s*([^;]*)\\s*(;|$)");
                                    return t ? decodeURIComponent(t[2]) : null
                                }
                                return null
                            }), p, e, !1, t)
                        },
                        cookiesAreEnabled: function(e) {
                            return m((function(e) {
                                return !(!e || !e.valid) && (0, r.checkCookieSupport)()
                            }), p, null, !1, e)
                        },
                        ...b("localStorage"),
                        ...b("sessionStorage"),
                        findSimilarCookies: function(e, t) {
                            return m((function(t) {
                                if (t && t.valid) {
                                    const t = [];
                                    if ((0, r.hasDeviceAccess)()) {
                                        const n = document.cookie.split(";");
                                        for (; n.length;) {
                                            const r = n.pop();
                                            let i = r.indexOf("=");
                                            i = i < 0 ? r.length : i;
                                            decodeURIComponent(r.slice(0, i).replace(/^\s+/, "")).indexOf(e) >= 0 && t.push(decodeURIComponent(r.slice(i + 1)))
                                        }
                                    }
                                    return t
                                }
                            }), p, e, !1, t)
                        }
                    }
                }

                function b() {
                    let {
                        moduleType: e,
                        moduleName: t,
                        bidderCode: n
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};

                    function r() {
                        throw new Error("Invalid invocation for getStorageManager: must set either bidderCode, or moduleType + moduleName")
                    }
                    return n ? ((e && e !== o.tW || t) && r(), e = o.tW, t = n) : t && e || r(), m({
                        moduleType: e,
                        moduleName: t
                    })
                }

                function y(e) {
                    return m({
                        moduleName: e,
                        moduleType: o.tp
                    })
                }

                function v() {
                    if (!(0, r.hasDeviceAccess)()) return {
                        allow: !1
                    }
                }(0, s.qB)(d.Ue, "deviceAccess config", v), (0, s.qB)(d.yg, "deviceAccess config", v), (0, s.qB)(d.Ue, "bidderSettings.*.storageAllowed", (function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i.u;
                    if (e[a.Dk] !== o.tW) return;
                    let n = t.get(e[a.q7], "storageAllowed");
                    if (n && !0 !== n) {
                        const t = e[a.Zw];
                        n = Array.isArray(n) ? n.some((e => e === t)) : n === t
                    } else n = !!n;
                    return n ? void 0 : {
                        allow: n
                    }
                }));
                const E = (0, l.A_)("sync", ((e, t) => {}))
            },
            869: (e, t, n) => {
                n.d(t, {
                    uW: () => I,
                    Yl: () => C,
                    iS: () => O
                });
                var r = n(3006),
                    i = n(5482),
                    o = n(7156),
                    s = n(1933),
                    a = n(1418),
                    d = n(8014),
                    c = n(2592),
                    l = n(9794),
                    u = n(466),
                    g = n(6665),
                    f = n(8928),
                    p = n(9236),
                    h = n(939);
                const m = 3e3;
                const b = function() {
                    let e, t, n = (0, h.H)({
                        monotonic: !0,
                        ttl: () => e,
                        slack: 0
                    });
                    s.$W.getConfig("targetingControls", (r => {
                        ({
                            lock: t,
                            lockTimeout: e = m
                        } = r.targetingControls ? ? {}), null == t || Array.isArray(t) ? null == t && i() : t = [t], n.clear()
                    }));
                    const [r, i] = (() => {
                        let e = !1;

                        function r(e) {
                            let {
                                slot: r
                            } = e;
                            t ? .forEach((e => r.getTargeting(e) ? .forEach(n.delete)))
                        }
                        return [() => {
                            null != t && !e && (0, u.isGptPubadsDefined)() && (googletag.pubads().addEventListener ? .("slotRenderEnded", r), e = !0)
                        }, () => {
                            e && (0, u.isGptPubadsDefined)() && (googletag.pubads().removeEventListener ? .("slotRenderEnded", r), e = !1)
                        }]
                    })();
                    return {
                        isLocked: e => t ? .some((t => null != e[t] && n.has(e[t]))) ? ? !1,
                        lock(e) {
                            r(), t ? .forEach((t => null != e[t] && n.add(e[t])))
                        }
                    }
                }();
                var y = [];
                const v = 20,
                    E = "targetingControls.allowTargetingKeys",
                    A = "targetingControls.addTargetingKeys",
                    w = `Only one of "${E}" or "${A}" can be set`,
                    T = Object.keys(a.xS).map((e => a.xS[e])),
                    I = {
                        isBidNotExpired: e => e.responseTimestamp + 1e3 * (0, i.cT)(e) > (0, u.timestamp)(),
                        isUnusedBid: e => e && (e.status && ![a.tl.RENDERED].includes(e.status) || !e.status),
                        isBidNotLocked: e => !b.isLocked(e.adserverTargeting)
                    };

                function C(e) {
                    return !Object.values(I).some((t => !t(e)))
                }
                const S = (0, c.A_)("sync", (function(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                        r = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
                        i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : u.sortByHighestCpm;
                    if (!r) {
                        const r = [],
                            o = s.$W.getConfig("sendBidsControl.dealPrioritization"),
                            a = (0, u.groupBy)(e, "adUnitCode");
                        return Object.keys(a).forEach((e => {
                            let s = [];
                            const d = (0, u.groupBy)(a[e], "bidderCode");
                            Object.keys(d).forEach((e => {
                                s.push(d[e].reduce(t))
                            })), n ? (s = o ? s.sort(B(!0)) : s.sort(((e, t) => t.cpm - e.cpm)), r.push(...s.slice(0, n))) : (s = s.sort(i), r.push(...s))
                        })), r
                    }
                    return e
                }));

                function B() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                    return function(t, n) {
                        return void 0 !== t.adserverTargeting.hb_deal && void 0 === n.adserverTargeting.hb_deal ? -1 : void 0 === t.adserverTargeting.hb_deal && void 0 !== n.adserverTargeting.hb_deal ? 1 : e ? n.cpm - t.cpm : n.adserverTargeting.hb_pb - t.adserverTargeting.hb_pb
                    }
                }
                const O = function(e) {
                    const t = {},
                        n = {
                            setLatestAuctionForAdUnit(e, n) {
                                t[e] = n
                            },
                            resetPresetTargetingAST(e) {
                                r(e).forEach((function(e) {
                                    const t = window.apntag.getTag(e);
                                    if (t && t.keywords) {
                                        const n = Object.keys(t.keywords),
                                            r = {};
                                        n.forEach((e => {
                                            y.includes(e.toLowerCase()) || (r[e] = t.keywords[e])
                                        })), window.apntag.modifyTag(e, {
                                            keywords: r
                                        })
                                    }
                                }))
                            },
                            getAllTargeting(t, n, d) {
                                let c = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : p.Vk,
                                    l = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : u.sortByHighestCpm;
                                d || = i(c, l);
                                const f = r(t),
                                    b = s.$W.getConfig("enableSendAllBids"),
                                    I = s.$W.getConfig("sendBidsControl.bidLimit"),
                                    C = b && (n || I) || 0,
                                    {
                                        customKeysByUnit: O,
                                        filteredBids: R
                                    } = function(e, t) {
                                        const n = [],
                                            r = {},
                                            i = s.$W.getConfig("targetingControls.alwaysIncludeDeals");
                                        return t.forEach((t => {
                                            const s = e.includes(t.adUnitCode),
                                                a = !0 === o.u.get(t.bidderCode, "allowZeroCpmBids") ? t.cpm >= 0 : t.cpm > 0,
                                                d = i && t.dealId;
                                            s && (d || a) && (n.push(t), Object.keys(t.adserverTargeting).filter(function() {
                                                const e = m();
                                                return function(t) {
                                                    return -1 === e.indexOf(t)
                                                }
                                            }()).forEach((e => {
                                                const n = e.substring(0, 20),
                                                    i = r[t.adUnitCode] || {},
                                                    o = [t.adserverTargeting[e]];
                                                i[n] ? i[n] = i[n].concat(o).filter(u.uniques) : i[n] = o, r[t.adUnitCode] = i
                                            })))
                                        })), {
                                            filteredBids: n,
                                            customKeysByUnit: r
                                        }
                                    }(f, d);
                                let U = function(t, n, r) {
                                    const i = !0 === s.$W.getConfig("targetingControls.allBidsCustomTargeting"),
                                        o = h(t, r).concat(function(e) {
                                            const t = s.$W.getConfig("targetingControls.alwaysIncludeDeals"),
                                                n = s.$W.getConfig("enableSendAllBids");
                                            return function(e) {
                                                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                                    n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                                                const r = T.slice(),
                                                    i = s.$W.getConfig("targetingControls.allowSendAllBidsTargetingKeys"),
                                                    o = i ? i.map((e => a.xS[e])) : r;
                                                return e.reduce(((e, i) => {
                                                    if (t || n && i.dealId) {
                                                        const t = function(e, t) {
                                                            return t.reduce(((t, n) => (e.adserverTargeting[n] && t.push({
                                                                [`${n}_${e.bidderCode}`.substring(0, v)]: [e.adserverTargeting[n]]
                                                            }), t)), [])
                                                        }(i, r.filter((e => void 0 !== i.adserverTargeting[e] && (n || -1 !== o.indexOf(e)))));
                                                        t && e.push({
                                                            [i.adUnitCode]: t
                                                        })
                                                    }
                                                    return e
                                                }), [])
                                            }(e, n, t)
                                        }(t)).concat(function(t) {
                                            function n(e) {
                                                return e ? .[a.iD.ADSERVER_TARGETING]
                                            }

                                            function r(e) {
                                                const t = n(e);
                                                return Object.keys(t).map((function(e) {
                                                    return (0, g.O8)(t[e]) && (t[e] = t[e].split(",").map((e => e.trim()))), (0, g.cy)(t[e]) || (t[e] = [t[e]]), {
                                                        [e]: t[e]
                                                    }
                                                }))
                                            }
                                            return e.getAdUnits().filter((e => t.includes(e.code) && n(e))).reduce(((e, t) => {
                                                const n = r(t);
                                                return n && e.push({
                                                    [t.code]: n
                                                }), e
                                            }), [])
                                        }(r));
                                    i && o.push(... function(e, t) {
                                        return e.reduce(((e, n) => {
                                            const r = Object.assign({}, n),
                                                i = t[r.adUnitCode],
                                                o = [];
                                            return i && Object.keys(i).forEach((e => {
                                                e && i[e] && o.push({
                                                    [e]: i[e]
                                                })
                                            })), e.push({
                                                [r.adUnitCode]: o
                                            }), e
                                        }), [])
                                    }(t, n));
                                    return o.forEach((e => {
                                        ! function(e) {
                                            Object.keys(e).forEach((t => {
                                                e[t].forEach((e => {
                                                    const t = Object.keys(e); - 1 === y.indexOf(t[0]) && (y = t.concat(y))
                                                }))
                                            }))
                                        }(e)
                                    })), o
                                }(S(R, c, C, void 0, l), O, f);
                                const k = Object.keys(Object.assign({}, a.Zh));
                                let D = s.$W.getConfig(E);
                                const _ = s.$W.getConfig(A);
                                if (null != _ && null != D) throw new Error(w);
                                D = null != _ ? k.concat(_) : D || k, Array.isArray(D) && D.length > 0 && (U = function(e, t) {
                                    const n = Object.assign({}, a.xS),
                                        r = Object.keys(a.xS),
                                        i = {};
                                    (0, u.logInfo)(`allowTargetingKeys - allowed keys [ ${t.map((e=>n[e])).join(", ")} ]`), e.map((e => {
                                        const o = Object.keys(e)[0],
                                            s = e[o].filter((e => {
                                                const o = Object.keys(e)[0],
                                                    s = 0 === r.filter((e => 0 === o.indexOf(n[e]))).length || t.find((e => {
                                                        const t = n[e];
                                                        return 0 === o.indexOf(t)
                                                    }));
                                                return i[o] = !s, s
                                            }));
                                        e[o] = s
                                    }));
                                    const o = Object.keys(i).filter((e => i[e]));
                                    (0, u.logInfo)(`allowTargetingKeys - removed keys [ ${o.join(", ")} ]`);
                                    const s = e.filter((e => e[Object.keys(e)[0]].length > 0));
                                    return s
                                }(U, D));
                                let $ = function(e) {
                                    return e.map((e => ({
                                        [Object.keys(e)[0]]: e[Object.keys(e)[0]].map((e => ({
                                            [Object.keys(e)[0]]: e[Object.keys(e)[0]].join(",")
                                        }))).reduce(((e, t) => Object.assign(t, e)), {})
                                    }))).reduce((function(e, t) {
                                        var n = Object.keys(t)[0];
                                        return e[n] = Object.assign({}, e[n], t[n]), e
                                    }), {})
                                }(U);
                                const q = s.$W.getConfig("targetingControls.auctionKeyMaxChars");
                                return q && ((0, u.logInfo)(`Detected 'targetingControls.auctionKeyMaxChars' was active for this auction; set with a limit of ${q} characters.  Running checks on auction keys...`), $ = function(e, t) {
                                    const n = (0, g.Go)(e),
                                        r = Object.keys(n).map((e => ({
                                            adUnitCode: e,
                                            adserverTargeting: n[e]
                                        }))).sort(B());
                                    return r.reduce((function(e, r, i, o) {
                                        let s = (a = r.adserverTargeting, Object.keys(a).reduce((function(e, t) {
                                            return e += `${t}%3d${encodeURIComponent(a[t])}%26`
                                        }), ""));
                                        var a;
                                        i + 1 === o.length && (s = s.slice(0, -3));
                                        const d = r.adUnitCode,
                                            c = s.length;
                                        return c <= t ? (t -= c, (0, u.logInfo)(`AdUnit '${d}' auction keys comprised of ${c} characters.  Deducted from running threshold; new limit is ${t}`, n[d]), e[d] = n[d]) : (0, u.logWarn)(`The following keys for adUnitCode '${d}' exceeded the current limit of the 'auctionKeyMaxChars' setting.\nThe key-set size was ${c}, the current allotted amount was ${t}.\n`, n[d]), i + 1 === o.length && 0 === Object.keys(e).length && (0, u.logError)("No auction targeting keys were permitted due to the setting in setConfig(targetingControls.auctionKeyMaxChars).  Please review setup and consider adjusting."), e
                                    }), {})
                                }($, q)), f.forEach((e => {
                                    $[e] || ($[e] = {})
                                })), $
                            },
                            setTargetingForGPT: (0, c.A_)("sync", (function(t, r) {
                                const i = n.getAllTargeting(t),
                                    o = Object.fromEntries(y.map((e => [e, null])));
                                Object.entries(function(e, t) {
                                    return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => window.googletag.pubads().getSlots())().reduce(((e, n) => {
                                        const r = (0, g.fp)(t) && t(n);
                                        return Object.keys(e).filter((0, g.fp)(r) ? r : (0, u.isAdUnitCodeMatchingSlot)(n)).forEach((t => e[t].push(n))), e
                                    }), Object.fromEntries(e.map((e => [e, []]))))
                                }(Object.keys(i), r)).forEach((e => {
                                    let [t, n] = e;
                                    n.forEach((e => {
                                        Object.keys(i[t]).forEach((e => {
                                            let n = i[t][e];
                                            "string" == typeof n && -1 !== n.indexOf(",") && (n = n.split(",")), i[t][e] = n
                                        })), (0, u.logMessage)(`Attempting to set targeting-map for slot: ${e.getSlotElementId()} with targeting-map:`, i[t]), e.updateTargetingFromMap(Object.assign({}, o, i[t])), b.lock(i[t])
                                    }))
                                })), Object.keys(i).forEach((t => {
                                    Object.keys(i[t]).forEach((n => {
                                        "hb_adid" === n && e.setStatusForBids(i[t][n], a.tl.BID_TARGETING_SET)
                                    }))
                                })), n.targetingDone(i), d.Ic(a.qY.SET_TARGETING, i)
                            }), "setTargetingForGPT"),
                            targetingDone: (0, c.A_)("sync", (function(e) {
                                return e
                            }), "targetingDone"),
                            getWinningBids(e, t) {
                                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : p.Vk,
                                    s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : u.sortByHighestCpm;
                                const a = t || i(n, s),
                                    d = r(e);
                                return a.filter((e => d.includes(e.adUnitCode))).filter((e => !0 === o.u.get(e.bidderCode, "allowZeroCpmBids") ? e.cpm >= 0 : e.cpm > 0)).map((e => e.adUnitCode)).filter(u.uniques).map((e => a.filter((t => t.adUnitCode === e ? t : null)).reduce(p.Vk)))
                            },
                            setTargetingForAst(e) {
                                const t = n.getAllTargeting(e);
                                try {
                                    n.resetPresetTargetingAST(e)
                                } catch (e) {
                                    (0, u.logError)("unable to reset targeting for AST" + e)
                                }
                                Object.keys(t).forEach((e => {
                                    b.lock(t[e]), Object.keys(t[e]).forEach((n => {
                                        if ((0, u.logMessage)(`Attempting to set targeting for targetId: ${e} key: ${n} value: ${t[e][n]}`), (0, g.O8)(t[e][n]) || (0, g.cy)(t[e][n])) {
                                            const r = {},
                                                i = /pt[0-9]/;
                                            n.search(i) < 0 ? r[n.toUpperCase()] = t[e][n] : r[n] = t[e][n], window.apntag.setKeywords(e, r, {
                                                overrideKeyValue: !0
                                            })
                                        }
                                    }))
                                }))
                            },
                            isApntagDefined() {
                                if (window.apntag && (0, g.fp)(window.apntag.setKeywords)) return !0
                            }
                        };

                    function r(t) {
                        return "string" == typeof t ? [t] : (0, g.cy)(t) ? t : e.getAdUnitCodes() || []
                    }

                    function i() {
                        let n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : p.Bq,
                            r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0;
                        const i = e.getBidsReceived().reduce(((e, n) => {
                            const r = s.$W.getConfig("useBidCache"),
                                i = s.$W.getConfig("bidCacheFilterFunction"),
                                o = t[n.adUnitCode] === n.auctionId,
                                a = !(r && !o && "function" == typeof i) || !!i(n);
                            return (r || o) && a && n ? .video ? .context !== l.LM && C(n) && (n.latestTargetedAuctionId = t[n.adUnitCode], e.push(n)), e
                        }), []);
                        return S(i, n, void 0, void 0, r)
                    }

                    function h(e, t) {
                        const r = n.getWinningBids(t, e),
                            i = m();
                        return r.map((e => ({
                            [e.adUnitCode]: Object.keys(e.adserverTargeting).filter((t => void 0 === e.sendStandardTargeting || e.sendStandardTargeting || -1 === i.indexOf(t))).reduce(((t, n) => {
                                const r = [e.adserverTargeting[n]],
                                    i = {
                                        [n.substring(0, v)]: r
                                    };
                                if (n === a.xS.DEAL) {
                                    const o = `${n}_${e.bidderCode}`.substring(0, v),
                                        s = {
                                            [o]: r
                                        };
                                    return [...t, i, s]
                                }
                                return [...t, i]
                            }), [])
                        })))
                    }

                    function m() {
                        return e.getStandardBidderAdServerTargeting().map((e => e.key)).concat(T).filter(u.uniques)
                    }
                    return s.$W.getConfig("targetingControls", (function(e) {
                        null != (0, f.A)(e, E) && null != (0, f.A)(e, A) && (0, u.logError)(w)
                    })), n
                }(r.n)
            },
            3391: (e, t, n) => {
                n.d(t, {
                    qh: () => g,
                    zt: () => p
                });
                var r = n(6665),
                    i = n(466),
                    o = n(1933),
                    s = n(1443),
                    a = n(3202),
                    d = n(5808),
                    c = n(5291),
                    l = n(736),
                    u = n(7610);
                const g = {
                    syncEnabled: !0,
                    filterSettings: {
                        image: {
                            bidders: "*",
                            filter: "include"
                        }
                    },
                    syncsPerBidder: 5,
                    syncDelay: 3e3,
                    auctionDelay: 500
                };
                o.$W.setDefaults({
                    userSync: (0, r.Go)(g)
                });
                const f = (0, s.CK)("usersync");
                const p = function(e) {
                    const t = {};
                    let n = {
                        image: [],
                        iframe: []
                    };
                    const s = new Set;
                    let a = {};
                    const g = {
                        image: !0,
                        iframe: !1
                    };
                    let f = e.config;

                    function p() {
                        if (f.syncEnabled && e.browserSupportsCookies) {
                            try {
                                ! function() {
                                    if (!g.iframe) return;
                                    h(n.iframe, (e => {
                                        const [t, r] = e;
                                        (0, i.logMessage)(`Invoking iframe user sync for bidder: ${t}`), (0, i.insertUserSyncIframe)(r),
                                        function(e, t) {
                                            e.image = e.image.filter((e => e[0] !== t))
                                        }(n, t)
                                    }))
                                }(),
                                function() {
                                    if (!g.image) return;
                                    h(n.image, (e => {
                                        const [t, n] = e;
                                        (0, i.logMessage)(`Invoking image pixel user sync for bidder: ${t}`), (0, i.triggerPixel)(n)
                                    }))
                                }()
                            } catch (e) {
                                return (0, i.logError)("Error firing user syncs", e)
                            }
                            n = {
                                image: [],
                                iframe: []
                            }
                        }
                    }

                    function h(e, t) {
                        (0, i.shuffle)(e).forEach(t)
                    }

                    function m(e, t) {
                        const n = f.filterSettings;
                        if (function(e, t) {
                                if (e.all && e[t]) return (0, i.logWarn)(`Detected presence of the "filterSettings.all" and "filterSettings.${t}" in userSync config.  You cannot mix "all" with "iframe/image" configs; they are mutually exclusive.`), !1;
                                const n = e.all ? e.all : e[t],
                                    o = e.all ? "all" : t;
                                if (!n) return !1;
                                const s = n.filter,
                                    a = n.bidders;
                                if (s && "include" !== s && "exclude" !== s) return (0, i.logWarn)(`UserSync "filterSettings.${o}.filter" setting '${s}' is not a valid option; use either 'include' or 'exclude'.`), !1;
                                if ("*" !== a && !(Array.isArray(a) && a.length > 0 && a.every((e => (0, r.O8)(e) && "*" !== e)))) return (0, i.logWarn)(`Detected an invalid setup in userSync "filterSettings.${o}.bidders"; use either '*' (to represent all bidders) or an array of bidders.`), !1;
                                return !0
                            }(n, e)) {
                            g[e] = !0;
                            const r = n.all ? n.all : n[e],
                                i = "*" === r.bidders ? [t] : r.bidders,
                                o = {
                                    include: (e, t) => !e.includes(t),
                                    exclude: (e, t) => e.includes(t)
                                };
                            return o[r.filter || "include"](i, t)
                        }
                        return !g[e]
                    }
                    return o.$W.getConfig("userSync", (e => {
                        if (e.userSync) {
                            const t = e.userSync.filterSettings;
                            (0, r.Qd)(t) && (t.image || t.all || (e.userSync.filterSettings.image = {
                                bidders: "*",
                                filter: "include"
                            }))
                        }
                        f = Object.assign(f, e.userSync)
                    })), e.regRule(d.Ml, "userSync config", (e => {
                        if (!f.syncEnabled) return {
                            allow: !1,
                            reason: "syncs are disabled"
                        };
                        if (e[c.Dk] === l.tW) {
                            const n = e[c.bt],
                                r = e[c.iK];
                            if (!t.canBidderRegisterSync(n, r)) return {
                                allow: !1,
                                reason: `${n} syncs are not enabled for ${r}`
                            }
                        }
                    })), t.registerSync = (t, o, g) => s.has(o) ? (0, i.logMessage)(`already fired syncs for "${o}", ignoring registerSync call`) : f.syncEnabled && (0, r.cy)(n[t]) ? o ? 0 !== f.syncsPerBidder && Number(a[o]) >= f.syncsPerBidder ? (0, i.logWarn)(`Number of user syncs exceeded for "${o}"`) : void(e.isAllowed(d.Ml, (0, u.s)(l.tW, o, {
                        [c.bt]: t,
                        [c.e3]: g
                    })) && (n[t].push([o, g]), a = function(e, t) {
                        return e[t] ? e[t] += 1 : e[t] = 1, e
                    }(a, o))) : (0, i.logWarn)("Bidder is required for registering sync") : (0, i.logWarn)(`User sync type "${t}" not supported`), t.bidderDone = s.add.bind(s), t.syncUsers = function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                        if (e) return setTimeout(p, Number(e));
                        p()
                    }, t.triggerUserSyncs = () => {
                        f.enableOverride && t.syncUsers()
                    }, t.canBidderRegisterSync = (e, t) => !f.filterSettings || !m(e, t), t
                }(Object.defineProperties({
                    config: o.$W.getConfig("userSync"),
                    isAllowed: a.io,
                    regRule: a.qB
                }, {
                    browserSupportsCookies: {
                        get: function() {
                            return !(0, i.isSafariBrowser)() && f.cookiesAreEnabled()
                        }
                    }
                }))
            },
            466: (e, t, n) => {
                n.r(t), n.d(t, {
                    _each: () => te,
                    _map: () => re,
                    _setEventEmitter: () => m,
                    binarySearch: () => rt,
                    buildUrl: () => He,
                    canAccessWindowTop: () => M,
                    checkCookieSupport: () => De,
                    cleanObj: () => Me,
                    compareCodeAndSlot: () => Ne,
                    compressDataWithGZip: () => ct,
                    contains: () => ne,
                    convertObjectToArray: () => tt,
                    createIframe: () => K,
                    createInvisibleIframe: () => Y,
                    createTrackPixelHtml: () => ce,
                    createTrackPixelIframeHtml: () => ue,
                    cyrb53Hash: () => Ke,
                    debugTurnedOn: () => J,
                    deepAccess: () => s.A,
                    deepClone: () => a.Go,
                    deepEqual: () => Ve,
                    deepSetValue: () => d.J,
                    delayExecution: () => _e,
                    encodeMacroURI: () => le,
                    extractDomainFromHost: () => st,
                    flatten: () => fe,
                    formatQS: () => Le,
                    generateUUID: () => S,
                    getBidIdParameter: () => B,
                    getBidRequest: () => pe,
                    getBidderCodes: () => me,
                    getDNT: () => We,
                    getDefinedParams: () => a.SH,
                    getDocument: () => P,
                    getDomLoadingDuration: () => Ue,
                    getParameterByName: () => X,
                    getPerformanceNow: () => Re,
                    getPrebidInternal: () => w,
                    getSafeframeGeometry: () => Te,
                    getUniqueIdentifierStr: () => C,
                    getUnixTimestampFromNow: () => et,
                    getUserConfiguredParams: () => xe,
                    getValue: () => he,
                    getWinDimensions: () => y,
                    getWindowLocation: () => j,
                    getWindowSelf: () => N,
                    getWindowTop: () => W,
                    groupBy: () => $e,
                    hasConsoleLogger: () => Q,
                    hasDeviceAccess: () => ke,
                    hasNonSerializableProperty: () => it,
                    inIframe: () => Ae,
                    insertElement: () => ie,
                    insertHtmlIntoIframe: () => ae,
                    insertUserSyncIframe: () => de,
                    internal: () => E,
                    isA: () => a.KG,
                    isAdUnitCodeMatchingSlot: () => je,
                    isApnGetTagDefined: () => ye,
                    isArray: () => a.cy,
                    isArrayOfNums: () => a.Uu,
                    isBoolean: () => a.Lm,
                    isEmpty: () => Z,
                    isEmptyStr: () => ee,
                    isFn: () => a.fp,
                    isGptPubadsDefined: () => be,
                    isGzipCompressionSupported: () => dt,
                    isInteger: () => a.Fq,
                    isNumber: () => a.Et,
                    isPlainObject: () => a.Qd,
                    isSafariBrowser: () => Ie,
                    isSafeFrameWindow: () => we,
                    isStr: () => a.O8,
                    isValidMediaTypes: () => qe,
                    logError: () => z,
                    logInfo: () => G,
                    logMessage: () => F,
                    logWarn: () => L,
                    memoize: () => Ze,
                    mergeDeep: () => Qe,
                    parseGPTSingleSizeArray: () => _,
                    parseGPTSingleSizeArrayToRtbSize: () => q,
                    parseQS: () => Ge,
                    parseQueryStringParameters: () => O,
                    parseSizesInput: () => k,
                    parseUrl: () => ze,
                    pick: () => Fe,
                    prefixLog: () => H,
                    replaceAuctionPrice: () => Se,
                    replaceClickThrough: () => Be,
                    replaceMacros: () => Ce,
                    resetWinDimensions: () => v,
                    safeJSONEncode: () => Xe,
                    safeJSONParse: () => Ye,
                    setOnAny: () => ot,
                    setScriptAttributes: () => nt,
                    shuffle: () => Ee,
                    sizeTupleToRtbSize: () => $,
                    sizeTupleToSizeString: () => D,
                    sizesToSizeTuples: () => U,
                    sortByHighestCpm: () => ve,
                    timestamp: () => Oe,
                    transformAdServerTargetingObj: () => R,
                    triggerNurlWithCpm: () => at,
                    triggerPixel: () => se,
                    uniques: () => ge,
                    unsupportedBidderMessage: () => Pe,
                    waitForElementToLoad: () => oe
                });
                var r = n(1933),
                    i = n(1418),
                    o = n(3064),
                    s = n(8928),
                    a = n(6665),
                    d = n(3435);
                const c = Boolean(window.console),
                    l = Boolean(c && window.console.log),
                    u = Boolean(c && window.console.info),
                    g = Boolean(c && window.console.warn),
                    f = Boolean(c && window.console.error);
                let p, h;

                function m(e) {
                    p = e
                }

                function b() {
                    null != p && p(...arguments)
                }
                const y = function() {
                    let e;
                    return () => ((!h || !e || Date.now() - e > 20) && (E.resetWinDimensions(), e = Date.now()), h)
                }();

                function v() {
                    const e = M() ? E.getWindowTop() : E.getWindowSelf();
                    h = {
                        screen: {
                            width: e.screen ? .width,
                            height: e.screen ? .height,
                            availWidth: e.screen ? .availWidth,
                            availHeight: e.screen ? .availHeight,
                            colorDepth: e.screen ? .colorDepth
                        },
                        innerHeight: e.innerHeight,
                        innerWidth: e.innerWidth,
                        outerWidth: e.outerWidth,
                        outerHeight: e.outerHeight,
                        visualViewport: {
                            height: e.visualViewport ? .height,
                            width: e.visualViewport ? .width
                        },
                        document: {
                            documentElement: {
                                clientWidth: e.document ? .documentElement ? .clientWidth,
                                clientHeight: e.document ? .documentElement ? .clientHeight,
                                scrollTop: e.document ? .documentElement ? .scrollTop,
                                scrollLeft: e.document ? .documentElement ? .scrollLeft
                            },
                            body: {
                                scrollTop: document.body ? .scrollTop,
                                scrollLeft: document.body ? .scrollLeft,
                                clientWidth: document.body ? .clientWidth,
                                clientHeight: document.body ? .clientHeight
                            }
                        }
                    }
                }
                const E = {
                        checkCookieSupport: De,
                        createTrackPixelIframeHtml: ue,
                        getWindowSelf: N,
                        getWindowTop: W,
                        canAccessWindowTop: M,
                        getWindowLocation: j,
                        insertUserSyncIframe: de,
                        insertElement: ie,
                        isFn: a.fp,
                        triggerPixel: se,
                        logError: z,
                        logWarn: L,
                        logMessage: F,
                        logInfo: G,
                        parseQS: Ge,
                        formatQS: Le,
                        deepEqual: Ve,
                        resetWinDimensions: v
                    },
                    A = {};

                function w() {
                    return A
                }
                var T, I = (T = 0, function() {
                    return ++T
                });

                function C() {
                    return I() + Math.random().toString(16).substr(2)
                }

                function S(e) {
                    return e ? (e ^ (window && window.crypto && window.crypto.getRandomValues ? crypto.getRandomValues(new Uint8Array(1))[0] % 16 : 16 * Math.random()) >> e / 4).toString(16) : ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, S)
                }

                function B(e, t) {
                    return t ? .[e] || ""
                }

                function O(e) {
                    let t = "";
                    for (var n in e) e.hasOwnProperty(n) && (t += n + "=" + encodeURIComponent(e[n]) + "&");
                    return t = t.replace(/&$/, ""), t
                }

                function R(e) {
                    return e && Object.getOwnPropertyNames(e).length > 0 ? Object.keys(e).map((t => `${t}=${encodeURIComponent(e[t])}`)).join("&") : ""
                }

                function U(e) {
                    return "string" == typeof e ? e.split(/\s*,\s*/).map((e => e.match(/^(\d+)x(\d+)$/i))).filter((e => e)).map((e => {
                        let [t, n, r] = e;
                        return [parseInt(n, 10), parseInt(r, 10)]
                    })) : Array.isArray(e) ? x(e) ? [e] : e.filter(x) : []
                }

                function k(e) {
                    return U(e).map(D)
                }

                function D(e) {
                    return e[0] + "x" + e[1]
                }

                function _(e) {
                    if (x(e)) return D(e)
                }

                function $(e) {
                    return {
                        w: e[0],
                        h: e[1]
                    }
                }

                function q(e) {
                    if (x(e)) return $(e)
                }

                function x(e) {
                    return (0, a.cy)(e) && 2 === e.length && !isNaN(e[0]) && !isNaN(e[1])
                }

                function W() {
                    return window.top
                }

                function N() {
                    return window.self
                }

                function j() {
                    return window.location
                }

                function P() {
                    return document
                }

                function M() {
                    try {
                        if (E.getWindowTop().location.href) return !0
                    } catch (e) {
                        return !1
                    }
                }

                function F() {
                    J() && l && console.log.apply(console, V(arguments, "MESSAGE:"))
                }

                function G() {
                    J() && u && console.info.apply(console, V(arguments, "INFO:"))
                }

                function L() {
                    J() && g && console.warn.apply(console, V(arguments, "WARNING:")), b(i.qY.AUCTION_DEBUG, {
                        type: "WARNING",
                        arguments
                    })
                }

                function z() {
                    J() && f && console.error.apply(console, V(arguments, "ERROR:")), b(i.qY.AUCTION_DEBUG, {
                        type: "ERROR",
                        arguments
                    })
                }

                function H(e) {
                    function t(t) {
                        return function() {
                            for (var n = arguments.length, r = new Array(n), i = 0; i < n; i++) r[i] = arguments[i];
                            t(e, ...r)
                        }
                    }
                    return {
                        logError: t(z),
                        logWarn: t(L),
                        logMessage: t(F),
                        logInfo: t(G)
                    }
                }

                function V(e, t) {
                    e = [].slice.call(e);
                    const n = r.$W.getCurrentBidder();
                    return t && e.unshift(t), n && e.unshift(i("#aaa")), e.unshift(i("#3b88c3")), e.unshift("%cPrebid" + (n ? `%c${n}` : "")), e;

                    function i(e) {
                        return `display: inline-block; color: #fff; background: ${e}; padding: 1px 4px; border-radius: 3px;`
                    }
                }

                function Q() {
                    return l
                }

                function J() {
                    return !!r.$W.getConfig("debug")
                }
                const K = (() => {
                    const e = {
                        border: "0px",
                        hspace: "0",
                        vspace: "0",
                        marginWidth: "0",
                        marginHeight: "0",
                        scrolling: "no",
                        frameBorder: "0",
                        allowtransparency: "true"
                    };
                    return function(t, n) {
                        let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                        const i = t.createElement("iframe");
                        return Object.assign(i, Object.assign({}, e, n)), Object.assign(i.style, r), i
                    }
                })();

                function Y() {
                    return K(document, {
                        id: C(),
                        width: 0,
                        height: 0,
                        src: "about:blank"
                    }, {
                        display: "none",
                        height: "0px",
                        width: "0px",
                        border: "0px"
                    })
                }

                function X(e) {
                    return Ge(j().search)[e] || ""
                }

                function Z(e) {
                    return !e || ((0, a.cy)(e) || (0, a.O8)(e) ? !(e.length > 0) : Object.keys(e).length <= 0)
                }

                function ee(e) {
                    return (0, a.O8)(e) && (!e || 0 === e.length)
                }

                function te(e, t) {
                    if ((0, a.fp)(e ? .forEach)) return e.forEach(t, this);
                    Object.entries(e || {}).forEach((e => {
                        let [n, r] = e;
                        return t.call(this, r, n)
                    }))
                }

                function ne(e, t) {
                    return (0, a.fp)(e ? .includes) && e.includes(t)
                }

                function re(e, t) {
                    return (0, a.fp)(e ? .map) ? e.map(t) : Object.entries(e || {}).map((n => {
                        let [r, i] = n;
                        return t(i, r, e)
                    }))
                }

                function ie(e, t, n, r) {
                    let i;
                    t = t || document, i = n ? t.getElementsByTagName(n) : t.getElementsByTagName("head");
                    try {
                        if (i = i.length ? i : t.getElementsByTagName("body"), i.length) {
                            i = i[0];
                            const t = r ? null : i.firstChild;
                            return i.insertBefore(e, t)
                        }
                    } catch (e) {}
                }

                function oe(e, t) {
                    let n = null;
                    return new o.U9((r => {
                        const i = function() {
                            e.removeEventListener("load", i), e.removeEventListener("error", i), null != n && window.clearTimeout(n), r()
                        };
                        e.addEventListener("load", i), e.addEventListener("error", i), null != t && (n = window.setTimeout(i, t))
                    }))
                }

                function se(e, t, n) {
                    const r = new Image;
                    t && E.isFn(t) && oe(r, n).then(t), r.src = e
                }

                function ae(e) {
                    if (!e) return;
                    const t = Y();
                    var n;
                    E.insertElement(t, document, "body"), (n = t.contentWindow.document).open(), n.write(e), n.close()
                }

                function de(e, t, n) {
                    const r = E.createTrackPixelIframeHtml(e, !1, "allow-scripts allow-same-origin"),
                        i = document.createElement("div");
                    i.innerHTML = r;
                    const o = i.firstChild;
                    t && E.isFn(t) && oe(o, n).then(t), E.insertElement(o, document, "html", !0)
                }

                function ce(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : encodeURI;
                    if (!e) return "";
                    let n = '<div style="position:absolute;left:0px;top:0px;visibility:hidden;">';
                    return n += '<img src="' + t(e) + '"></div>', n
                }

                function le(e) {
                    return Array.from(e.matchAll(/\$({[^}]+})/g)).map((e => e[1])).reduce(((e, t) => e.replace("$" + encodeURIComponent(t), "$" + t)), encodeURI(e))
                }

                function ue(e) {
                    let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                    return e ? ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && (e = encodeURI(e)), t && (t = `sandbox="${t}"`), `<iframe ${t} id="${C()}"\n      frameborder="0"\n      allowtransparency="true"\n      marginheight="0" marginwidth="0"\n      width="0" hspace="0" vspace="0" height="0"\n      style="height:0px;width:0px;display:none;"\n      scrolling="no"\n      src="${e}">\n    </iframe>`) : ""
                }

                function ge(e, t, n) {
                    return n.indexOf(e) === t
                }

                function fe(e, t) {
                    return e.concat(t)
                }

                function pe(e, t) {
                    if (e) return t.flatMap((e => e.bids)).find((t => ["bidId", "adId", "bid_id"].some((n => t[n] === e))))
                }

                function he(e, t) {
                    return e[t]
                }

                function me(e) {
                    return e.map((e => e.bids.map((e => e.bidder)).reduce(fe, []))).reduce(fe, []).filter((e => void 0 !== e)).filter(ge)
                }

                function be() {
                    if (window.googletag && (0, a.fp)(window.googletag.pubads) && (0, a.fp)(window.googletag.pubads().getSlots)) return !0
                }

                function ye() {
                    if (window.apntag && (0, a.fp)(window.apntag.getTag)) return !0
                }
                const ve = (e, t) => t.cpm - e.cpm;

                function Ee(e) {
                    let t = e.length;
                    for (; t > 0;) {
                        const n = Math.floor(Math.random() * t);
                        t--;
                        const r = e[t];
                        e[t] = e[n], e[n] = r
                    }
                    return e
                }

                function Ae() {
                    try {
                        return E.getWindowSelf() !== E.getWindowTop()
                    } catch (e) {
                        return !0
                    }
                }

                function we() {
                    if (!Ae()) return !1;
                    const e = E.getWindowSelf();
                    return !(!e.$sf || !e.$sf.ext)
                }

                function Te() {
                    try {
                        const e = N();
                        return "function" == typeof e.$sf.ext.geom ? e.$sf.ext.geom() : void 0
                    } catch (e) {
                        return void z("Error getting SafeFrame geometry", e)
                    }
                }

                function Ie() {
                    return /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent)
                }

                function Ce(e, t) {
                    if (e) return Object.entries(t).reduce(((e, t) => {
                        let [n, r] = t;
                        return e.replace(new RegExp("\\$\\{" + n + "\\}", "g"), r || "")
                    }), e)
                }

                function Se(e, t) {
                    return Ce(e, {
                        AUCTION_PRICE: t
                    })
                }

                function Be(e, t) {
                    if (e && t && "string" == typeof t) return e.replace(/\${CLICKTHROUGH}/g, t)
                }

                function Oe() {
                    return (new Date).getTime()
                }

                function Re() {
                    return window.performance && window.performance.now && window.performance.now() || 0
                }

                function Ue(e) {
                    let t = -1;
                    const n = (e = e || N()).performance;
                    if (e.performance ? .timing && e.performance.timing.navigationStart > 0) {
                        const e = n.timing.domLoading - n.timing.navigationStart;
                        e > 0 && (t = e)
                    }
                    return t
                }

                function ke() {
                    return !1 !== r.$W.getConfig("deviceAccess")
                }

                function De() {
                    if (window.navigator.cookieEnabled || document.cookie.length) return !0
                }

                function _e(e, t) {
                    if (t < 1) throw new Error(`numRequiredCalls must be a positive number. Got ${t}`);
                    let n = 0;
                    return function() {
                        n++, n === t && e.apply(this, arguments)
                    }
                }

                function $e(e, t) {
                    return e.reduce((function(e, n) {
                        return (e[n[t]] = e[n[t]] || []).push(n), e
                    }), {})
                }

                function qe(e) {
                    const t = ["banner", "native", "video", "audio"],
                        n = ["instream", "outstream", "adpod"];
                    return !!Object.keys(e).every((e => t.includes(e))) && (!e.video || !e.video.context || n.includes(e.video.context))
                }

                function xe(e, t, n) {
                    return e.filter((e => e.code === t)).flatMap((e => e.bids)).filter((e => e.bidder === n)).map((e => e.params || {}))
                }

                function We() {
                    return "1" === navigator.doNotTrack || "1" === window.doNotTrack || "1" === navigator.msDoNotTrack || "yes" === navigator.doNotTrack
                }
                const Ne = (e, t) => e.getAdUnitPath() === t || e.getSlotElementId() === t;

                function je(e) {
                    return t => Ne(e, t)
                }

                function Pe(e, t) {
                    const n = Object.keys(e.mediaTypes || {
                        banner: "banner"
                    }).join(", ");
                    return `\n    ${e.code} is a ${n} ad unit\n    containing bidders that don't support ${n}: ${t}.\n    This bidder won't fetch demand.\n  `
                }

                function Me(e) {
                    return Object.fromEntries(Object.entries(e).filter((e => {
                        let [t, n] = e;
                        return void 0 !== n
                    })))
                }

                function Fe(e, t) {
                    return "object" != typeof e ? {} : t.reduce(((n, r, i) => {
                        if ("function" == typeof r) return n;
                        let o = r;
                        const s = r.match(/^(.+?)\sas\s(.+?)$/i);
                        s && (r = s[1], o = s[2]);
                        let a = e[r];
                        return "function" == typeof t[i + 1] && (a = t[i + 1](a, n)), void 0 !== a && (n[o] = a), n
                    }), {})
                }

                function Ge(e) {
                    return e ? e.replace(/^\?/, "").split("&").reduce(((e, t) => {
                        let [n, r] = t.split("=");
                        return /\[\]$/.test(n) ? (n = n.replace("[]", ""), e[n] = e[n] || [], e[n].push(r)) : e[n] = r || "", e
                    }), {}) : {}
                }

                function Le(e) {
                    return Object.keys(e).map((t => Array.isArray(e[t]) ? e[t].map((e => `${t}[]=${e}`)).join("&") : `${t}=${e[t]}`)).join("&")
                }

                function ze(e, t) {
                    const n = document.createElement("a");
                    t && "noDecodeWholeURL" in t && t.noDecodeWholeURL ? n.href = e : n.href = decodeURIComponent(e);
                    const r = t && "decodeSearchAsString" in t && t.decodeSearchAsString;
                    return {
                        href: n.href,
                        protocol: (n.protocol || "").replace(/:$/, ""),
                        hostname: n.hostname,
                        port: +n.port,
                        pathname: n.pathname.replace(/^(?!\/)/, "/"),
                        search: r ? n.search : E.parseQS(n.search || ""),
                        hash: (n.hash || "").replace(/^#/, ""),
                        host: n.host || window.location.host
                    }
                }

                function He(e) {
                    return (e.protocol || "http") + "://" + (e.host || e.hostname + (e.port ? `:${e.port}` : "")) + (e.pathname || "") + (e.search ? `?${E.formatQS(e.search||"")}` : "") + (e.hash ? `#${e.hash}` : "")
                }

                function Ve(e, t) {
                    let {
                        checkTypes: n = !1
                    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                    if (e === t) return !0;
                    if ("object" != typeof e || null === e || "object" != typeof t || null === t) return !1;
                    const r = Array.isArray(e),
                        i = Array.isArray(t);
                    if (r && i) {
                        if (e.length !== t.length) return !1;
                        for (let r = 0; r < e.length; r++)
                            if (!Ve(e[r], t[r], {
                                    checkTypes: n
                                })) return !1;
                        return !0
                    }
                    if (r || i) return !1;
                    if (n && e.constructor !== t.constructor) return !1;
                    const o = Object.keys(e),
                        s = Object.keys(t);
                    if (o.length !== s.length) return !1;
                    for (const r of o) {
                        if (!Object.prototype.hasOwnProperty.call(t, r)) return !1;
                        if (!Ve(e[r], t[r], {
                                checkTypes: n
                            })) return !1
                    }
                    return !0
                }

                function Qe(e) {
                    for (let t = 0; t < (arguments.length <= 1 ? 0 : arguments.length - 1); t++) {
                        const n = t + 1 < 1 || arguments.length <= t + 1 ? void 0 : arguments[t + 1];
                        (0, a.Qd)(n) && Je(e, n)
                    }
                    return e
                }

                function Je(e, t) {
                    if (!(0, a.Qd)(e) || !(0, a.Qd)(t)) return;
                    const n = Object.keys(t);
                    for (let r = 0; r < n.length; r++) {
                        const i = n[r];
                        if ("__proto__" === i || "constructor" === i) continue;
                        const o = t[i];
                        (0, a.Qd)(o) ? (e[i] || (e[i] = {}), Je(e[i], o)) : Array.isArray(o) ? Array.isArray(e[i]) ? o.forEach((t => {
                            e[i].some((e => Ve(e, t))) || e[i].push(t)
                        })) : e[i] = [...o] : e[i] = o
                    }
                }

                function Ke(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    const n = function(e, t) {
                        if ((0, a.fp)(Math.imul)) return Math.imul(e, t);
                        var n = (4194303 & e) * (t |= 0);
                        return 4290772992 & e && (n += (4290772992 & e) * t | 0), 0 | n
                    };
                    let r = 3735928559 ^ t,
                        i = 1103547991 ^ t;
                    for (let t, o = 0; o < e.length; o++) t = e.charCodeAt(o), r = n(r ^ t, 2654435761), i = n(i ^ t, 1597334677);
                    return r = n(r ^ r >>> 16, 2246822507) ^ n(i ^ i >>> 13, 3266489909), i = n(i ^ i >>> 16, 2246822507) ^ n(r ^ r >>> 13, 3266489909), (4294967296 * (2097151 & i) + (r >>> 0)).toString()
                }

                function Ye(e) {
                    try {
                        return JSON.parse(e)
                    } catch (e) {}
                }

                function Xe(e) {
                    try {
                        return JSON.stringify(e)
                    } catch (e) {
                        return ""
                    }
                }

                function Ze(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(e) {
                        return e
                    };
                    const n = new Map,
                        r = function() {
                            const r = t.apply(this, arguments);
                            return n.has(r) || n.set(r, e.apply(this, arguments)), n.get(r)
                        };
                    return r.clear = n.clear.bind(n), r
                }

                function et() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
                        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "d";
                    if (["m", "d"].indexOf(t) < 0) return Date.now();
                    const n = e / ("m" === t ? 1440 : 1);
                    return Date.now() + (e && e > 0 ? 864e5 * n : 0)
                }

                function tt(e) {
                    return Object.keys(e).map((t => ({
                        [t]: e[t]
                    })))
                }

                function nt(e, t) {
                    Object.entries(t).forEach((t => {
                        let [n, r] = t;
                        return e.setAttribute(n, r)
                    }))
                }

                function rt(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : e => e,
                        r = 0,
                        i = e.length && e.length - 1;
                    const o = n(t);
                    for (; i - r > 1;) {
                        const t = r + Math.round((i - r) / 2);
                        o > n(e[t]) ? r = t : i = t
                    }
                    for (; e.length > r && o > n(e[r]);) r++;
                    return r
                }

                function it(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Set;
                    for (const n in e) {
                        const r = e[n],
                            i = typeof r;
                        if (void 0 === r || "function" === i || "symbol" === i || r instanceof RegExp || r instanceof Map || r instanceof Set || r instanceof Date || null !== r && "object" === i && r.hasOwnProperty("toJSON")) return !0;
                        if (null !== r && "object" === i && r.constructor === Object) {
                            if (t.has(r)) return !0;
                            if (t.add(r), it(r, t)) return !0
                        }
                    }
                    return !1
                }

                function ot(e, t) {
                    for (let n, r = 0; r < e.length; r++)
                        if (n = (0, s.A)(e[r], t), n) return n
                }

                function st(e) {
                    let t = null;
                    try {
                        const n = /[-\w]+\.([-\w]+|[-\w]{3,}|[-\w]{1,3}\.[-\w]{2})$/i.exec(e);
                        if (null != n && n.length > 0) {
                            t = n[0];
                            for (let e = 1; e < n.length; e++) n[e].length > t.length && (t = n[e])
                        }
                    } catch (e) {
                        t = null
                    }
                    return t
                }

                function at(e, t) {
                    (0, a.O8)(e.nurl) && "" !== e.nurl && (e.nurl = e.nurl.replace(/\${AUCTION_PRICE}/, t), se(e.nurl))
                }
                const dt = function() {
                    let e;
                    return function() {
                        if (void 0 !== e) return e;
                        try {
                            void 0 === window.CompressionStream ? e = !1 : (new window.CompressionStream("gzip"), e = !0)
                        } catch (t) {
                            e = !1
                        }
                        return e
                    }
                }();
                async function ct(e) {
                    "string" != typeof e && (e = JSON.stringify(e));
                    const t = (new TextEncoder).encode(e),
                        n = new Blob([t]).stream().pipeThrough(new window.CompressionStream("gzip")),
                        r = await new Response(n).blob(),
                        i = await r.arrayBuffer();
                    return new Uint8Array(i)
                }
            },
            3448: (e, t, n) => {
                function r(e) {
                    return !e ? .gdprApplies || !0 === e ? .vendorData ? .purpose ? .consents ? .[1]
                }
                n.d(t, {
                    C: () => r
                })
            },
            6665: (e, t, n) => {
                n.d(t, {
                    Et: () => m,
                    Fq: () => v,
                    Go: () => i,
                    KG: () => g,
                    Lm: () => y,
                    O8: () => p,
                    Qd: () => b,
                    SH: () => o,
                    Uu: () => E,
                    cy: () => h,
                    fp: () => f
                });
                var r = n(1490);

                function i(e) {
                    return (0, r.Q)(e) || {}
                }

                function o(e, t) {
                    return t.filter((t => e[t])).reduce(((t, n) => Object.assign(t, {
                        [n]: e[n]
                    })), {})
                }
                const s = "String",
                    a = "Function",
                    d = "Number",
                    c = "Object",
                    l = "Boolean",
                    u = Object.prototype.toString;

                function g(e, t) {
                    return u.call(e) === "[object " + t + "]"
                }

                function f(e) {
                    return g(e, a)
                }

                function p(e) {
                    return g(e, s)
                }
                const h = Array.isArray.bind(Array);

                function m(e) {
                    return g(e, d)
                }

                function b(e) {
                    return g(e, c)
                }

                function y(e) {
                    return g(e, l)
                }
                const v = Number.isInteger.bind(Number);

                function E(e, t) {
                    return h(e) && (!t || e.length === t) && e.every((e => v(e)))
                }
            },
            7841: (e, t, n) => {
                n.d(t, {
                    Ak: () => m,
                    BO: () => f,
                    K7: () => p
                });
                var r = n(1933);
                const i = "performanceMetrics",
                    o = window.performance && window.performance.now ? () => window.performance.now() : () => Date.now(),
                    s = new WeakMap;

                function a(e, t, n) {
                    return function() {
                        t && t();
                        try {
                            for (var r = arguments.length, i = new Array(r), o = 0; o < r; o++) i[o] = arguments[o];
                            return e.apply(this, i)
                        } finally {
                            n && n()
                        }
                    }
                }

                function d() {
                    let {
                        now: e = o,
                        mkNode: t = l,
                        mkTimer: n = c,
                        mkRenamer: r = (e => e),
                        nodes: i = s
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return function() {
                        return function o(s) {
                            let a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => ({
                                forEach(t) {
                                    t(e)
                                }
                            });
                            a = r(a);
                            const d = (c = "timestamps", function(e) {
                                return s.dfWalk({
                                    visit(t, n) {
                                        const r = n[c];
                                        if (r.hasOwnProperty(e)) return r[e]
                                    }
                                })
                            });
                            var c;

                            function l(e, t) {
                                const n = a(e);
                                s.dfWalk({
                                    follow: (e, t) => t.propagate && (!e || !e.stopPropagation),
                                    visit(e, r) {
                                        n.forEach((n => {
                                            null == e ? r.metrics[n] = t : (r.groups.hasOwnProperty(n) || (r.groups[n] = []), r.groups[n].push(t))
                                        }))
                                    }
                                })
                            }

                            function u(t) {
                                return n(e, (e => l(t, e)))
                            }

                            function g() {
                                let e = {};
                                return s.dfWalk({
                                    visit(t, n) {
                                        e = Object.assign({}, !t || t.includeGroups ? n.groups : null, n.metrics, e)
                                    }
                                }), e
                            }
                            const f = {
                                startTiming: u,
                                measureTime: function(e, t) {
                                    return u(e).stopAfter(t)()
                                },
                                measureHookTime: function(e, t, n) {
                                    const r = u(e);
                                    return n(function(e) {
                                        const t = r.stopBefore(e);
                                        return t.bail = e.bail && r.stopBefore(e.bail), t.stopTiming = r, t.untimed = e, t
                                    }(t))
                                },
                                checkpoint: function(t) {
                                    s.timestamps[t] = e()
                                },
                                timeSince: function(t, n) {
                                    const r = d(t),
                                        i = null != r ? e() - r : null;
                                    return null != n && l(n, i), i
                                },
                                timeBetween: function(e, t, n) {
                                    const r = d(e),
                                        i = d(t),
                                        o = null != r && null != i ? i - r : null;
                                    return null != n && l(n, o), o
                                },
                                setMetric: l,
                                getMetrics: g,
                                fork: function() {
                                    let {
                                        propagate: e = !0,
                                        stopPropagation: n = !1,
                                        includeGroups: r = !1
                                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                    return o(t([
                                        [s, {
                                            propagate: e,
                                            stopPropagation: n,
                                            includeGroups: r
                                        }]
                                    ]), a)
                                },
                                join: function(e) {
                                    let {
                                        propagate: t = !0,
                                        stopPropagation: n = !1,
                                        includeGroups: r = !1
                                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                    const o = i.get(e);
                                    null != o && o.addParent(s, {
                                        propagate: t,
                                        stopPropagation: n,
                                        includeGroups: r
                                    })
                                },
                                newMetrics: function() {
                                    return o(s.newSibling(), a)
                                },
                                renameWith: function(e) {
                                    return o(s, e)
                                },
                                toJSON: () => g()
                            };
                            return i.set(f, s), f
                        }(t([]))
                    }
                }

                function c(e, t) {
                    const n = e();
                    let r = !1;

                    function i() {
                        r || (t(e() - n), r = !0)
                    }
                    return i.stopBefore = e => a(e, i), i.stopAfter = e => a(e, null, i), i
                }

                function l(e) {
                    return {
                        metrics: {},
                        timestamps: {},
                        groups: {},
                        addParent(t, n) {
                            e.push([t, n])
                        },
                        newSibling: () => l(e.slice()),
                        dfWalk() {
                            let t, {
                                visit: n,
                                follow: r = (() => !0),
                                visited: i = new Set,
                                inEdge: o
                            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                            if (!i.has(this)) {
                                if (i.add(this), t = n(o, this), null != t) return t;
                                for (const [s, a] of e)
                                    if (r(o, a) && (t = s.dfWalk({
                                            visit: n,
                                            follow: r,
                                            visited: i,
                                            inEdge: a
                                        }), null != t)) return t
                            }
                        }
                    }
                }
                const u = (() => {
                    const e = function() {},
                        t = () => ({}),
                        n = {
                            forEach: e
                        },
                        r = () => null;
                    r.stopBefore = e => e, r.stopAfter = e => e;
                    const i = Object.defineProperties({
                        dfWalk: e,
                        newSibling: () => i,
                        addParent: e
                    }, Object.fromEntries(["metrics", "timestamps", "groups"].map((e => [e, {
                        get: t
                    }]))));
                    return d({
                        now: () => 0,
                        mkNode: () => i,
                        mkRenamer: () => () => n,
                        mkTimer: () => r,
                        nodes: {
                            get: e,
                            set: e
                        }
                    })()
                })();
                let g = !0;

                function f(e) {
                    return g && e || u
                }
                r.$W.getConfig(i, (e => {
                    g = !!e[i]
                }));
                const p = (() => {
                    const e = d();
                    return function() {
                        return g ? e() : u
                    }
                })();

                function h(e, t) {
                    return function(n, r) {
                        var i = this;
                        return function(o) {
                            for (var s = arguments.length, a = new Array(s > 1 ? s - 1 : 0), d = 1; d < s; d++) a[d - 1] = arguments[d];
                            return f(t.apply(i, a)).measureHookTime(e + n, o, (e => r.call(i, e, ...a)))
                        }
                    }
                }
                const m = h("requestBids.", (e => e.metrics));
                h("addBidResponse.", ((e, t) => t.metrics))
            },
            3064: (e, t, n) => {
                n.d(t, {
                    U9: () => o,
                    cb: () => s,
                    v6: () => a
                });
                var r = n(1748);
                const i = (0, r.m)().setTimeout ? ? setTimeout,
                    o = (0, r.m)().Promise ? ? Promise;

                function s() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                    return new o((t => {
                        i(t, e)
                    }))
                }

                function a() {
                    let e, t, {
                        promiseFactory: n = (e => new o(e))
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};

                    function r(e) {
                        return t => e(t)
                    }
                    return {
                        promise: n(((n, r) => {
                            e = n, t = r
                        })),
                        resolve: r(e),
                        reject: r(t)
                    }
                }
            },
            9236: (e, t, n) => {
                function r(e, t) {
                    return e === t ? 0 : e < t ? -1 : 1
                }

                function i() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e => e;
                    return (t, n) => r(e(t), e(n))
                }

                function o() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : r;
                    return (t, n) => -e(t, n) || 0
                }

                function s() {
                    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return function(e, n) {
                        for (const r of t) {
                            const t = r(e, n);
                            if (0 !== t) return t
                        }
                        return 0
                    }
                }

                function a() {
                    return function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : r;
                        return (t, n) => e(n, t) < 0 ? n : t
                    }(o(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : r))
                }
                n.d(t, {
                    Bq: () => u,
                    Vk: () => l
                });
                const d = i((e => e.cpm)),
                    c = i((e => e.responseTimestamp)),
                    l = a(s(d, o(i((e => e.timeToRespond))))),
                    u = a(s(d, o(c)));
                a(s(d, c))
            },
            939: (e, t, n) => {
                n.d(t, {
                    H: () => l
                });
                var r = n(3064),
                    i = n(466);
                let o = null,
                    s = 0,
                    a = [];

                function d() {
                    document.hidden ? o = Date.now() : (s += Date.now() - (o ? ? 0), o = null, a.forEach((e => {
                        let {
                            callback: t,
                            startTime: n,
                            setTimerId: r
                        } = e;
                        return r(c(t, s - n)())
                    })), a = [])
                }

                function c(e, t) {
                    const n = s;
                    let r = setTimeout((() => {
                        s === n && null == o ? e() : null != o ? a.push({
                            callback: e,
                            startTime: n,
                            setTimerId(e) {
                                r = e
                            }
                        }) : r = c(e, s - n)()
                    }), t);
                    return () => r
                }

                function l() {
                    let {
                        startTime: e = i.timestamp,
                        ttl: t = (() => null),
                        monotonic: n = !1,
                        slack: o = 5e3
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    const s = new Map,
                        a = [],
                        d = [],
                        l = n ? e => d.push(e) : e => d.splice((0, i.binarySearch)(d, e, (e => e.expiry)), 0, e);
                    let u, g;

                    function f() {
                        if (g && clearTimeout(g), d.length > 0) {
                            const e = (0, i.timestamp)();
                            u = Math.max(e, d[0].expiry + o), g = c((() => {
                                const e = (0, i.timestamp)();
                                let t = 0;
                                for (const n of d) {
                                    if (n.expiry > e) break;
                                    a.forEach((e => {
                                        try {
                                            e(n.item)
                                        } catch (e) {
                                            (0, i.logError)(e)
                                        }
                                    })), s.delete(n.item), t++
                                }
                                d.splice(0, t), g = null, f()
                            }), u - e)
                        } else g = null
                    }

                    function p(n) {
                        const i = {},
                            s = h;
                        let a;
                        const [d, c] = Object.entries({
                            start: e,
                            delta: t
                        }).map((e => {
                            let t, [d, c] = e;
                            return function() {
                                const e = t = {};
                                r.U9.resolve(c(n)).then((n => {
                                    e === t && (i[d] = n, s === h && null != i.start && null != i.delta && (a = i.start + i.delta, l(p), (null == g || u > a + o) && f()))
                                }))
                            }
                        })), p = {
                            item: n,
                            refresh: c,
                            get expiry() {
                                return a
                            }
                        };
                        return d(), c(), p
                    }
                    let h = {};
                    return {
                        [Symbol.iterator]: () => s.keys(),
                        add(e) {
                            !s.has(e) && s.set(e, p(e))
                        },
                        has: e => s.has(e),
                        delete(e) {
                            const t = s.get(e);
                            if (t)
                                for (let e = 0; e < d.length && d[e].expiry <= t.expiry; e++)
                                    if (d[e] === t) {
                                        d.splice(e, 1);
                                        break
                                    }
                            return s.delete(e)
                        },
                        clear() {
                            d.length = 0, f(), s.clear(), h = {}
                        },
                        toArray: () => Array.from(s.keys()),
                        refresh() {
                            d.length = 0, f();
                            for (const e of s.values()) e.refresh()
                        },
                        onExpiry: e => (a.push(e), () => {
                            const t = a.indexOf(e);
                            t >= 0 && a.splice(t, 1)
                        })
                    }
                }
                document.addEventListener("visibilitychange", d)
            },
            6220: (e, t, n) => {
                n.d(t, {
                    H6: () => c,
                    V0: () => f,
                    Zy: () => g,
                    mn: () => l,
                    vk: () => p
                });
                var r = n(6665),
                    i = n(466),
                    o = n(1933),
                    s = n(2592),
                    a = n(3006),
                    d = n(765);
                const c = "outstream",
                    l = "instream",
                    u = [
                        ["mimes", e => Array.isArray(e) && e.length > 0 && e.every((e => "string" == typeof e))],
                        ["minduration", r.Fq],
                        ["maxduration", r.Fq],
                        ["startdelay", r.Fq],
                        ["maxseq", r.Fq],
                        ["poddur", r.Fq],
                        ["protocols", r.Uu],
                        ["w", r.Fq],
                        ["h", r.Fq],
                        ["podid", r.O8],
                        ["podseq", r.Fq],
                        ["rqddurs", r.Uu],
                        ["placement", r.Fq],
                        ["plcmt", r.Fq],
                        ["linearity", r.Fq],
                        ["skip", e => [1, 0].includes(e)],
                        ["skipmin", r.Fq],
                        ["skipafter", r.Fq],
                        ["sequence", r.Fq],
                        ["slotinpod", r.Fq],
                        ["mincpmpersec", r.Et],
                        ["battr", r.Uu],
                        ["maxextended", r.Fq],
                        ["minbitrate", r.Fq],
                        ["maxbitrate", r.Fq],
                        ["boxingallowed", r.Fq],
                        ["playbackmethod", r.Uu],
                        ["playbackend", r.Fq],
                        ["delivery", r.Uu],
                        ["pos", r.Fq],
                        ["api", r.Uu],
                        ["companiontype", r.Uu],
                        ["poddedupe", r.Uu]
                    ],
                    g = new Map(u);

                function f(e) {
                    const t = e ? .mediaTypes ? .video;
                    if (null != t) {
                        null == t.plcmt && (t.context === c || [2, 3, 4].includes(t.placement) ? t.plcmt = 4 : t.playbackmethod ? .some ? .((e => [2, 6].includes(e))) && (t.plcmt = 2));
                        const n = (0, r.Uu)(t.playerSize, 2) ? t.playerSize : Array.isArray(t.playerSize) && (0, r.Uu)(t.playerSize[0]) ? t.playerSize[0] : null,
                            o = (0, r.Et)(t.w) && (0, r.Et)(t.h) ? [t.w, t.h] : null;
                        let s = !1;
                        null == n ? null != o && (null != t.playerSize ? s = !0 : t.playerSize = [o]) : ["w", "h"].forEach(((e, r) => {
                            null != t[e] && t[e] !== n[r] ? s = !0 : t[e] = n[r]
                        })), s && (0, i.logWarn)(`Ad unit "${e.code} has conflicting playerSize and w/h`, e)
                    }
                }

                function p(e) {
                    let {
                        index: t = a.n.index
                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    const n = t.getMediaTypes(e) ? .video,
                        r = n && n ? .context,
                        i = n && n ? .useCacheKey,
                        o = t.getAdUnit(e);
                    return h(e, o, n, r, i)
                }
                const h = (0, s.A_)("sync", (function(e, t, n, r, s) {
                    if (n && (s || r !== c)) {
                        const {
                            url: t,
                            useLocal: n
                        } = o.$W.getConfig("cache") || {};
                        return t || n || !e.vastXml || e.vastUrl ? !(!e.vastUrl && !e.vastXml) : ((0, i.logError)(`\n        This bid contains only vastXml and will not work when a prebid cache url is not specified.\n        Try enabling either prebid cache with ${(0,d.k)()}.setConfig({ cache: {url: "..."} });\n        or local cache with ${(0,d.k)()}.setConfig({ cache: { useLocal: true }});\n      `), !1)
                    }
                    return !(r === c && !s) || !!(e.renderer || t && t.renderer || n.renderer)
                }), "checkVideoBidSetup")
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [7769], {
            183: (t, n, e) => {
                e.d(n, {
                    M: () => c
                });
                var i = e(466);

                function c() {
                    const t = (0, i.getWinDimensions)();
                    try {
                        const n = t.innerHeight || t.document.documentElement.clientHeight || t.document.body.clientHeight || 0;
                        return {
                            width: t.innerWidth || t.document.documentElement.clientWidth || t.document.body.clientWidth || 0,
                            height: n
                        }
                    } catch (t) {
                        return {}
                    }
                }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [1085], {
            3293: (e, t, n) => {
                n.d(t, {
                    G: () => r
                });
                const r = '(()=>{"use strict";window.render=function(e,t,n){let{ad:r,adUrl:i,width:o,height:d,instl:h}=e,{mkFrame:l}=t;if(!r&&!i){const e=new Error("Missing ad markup or URL");throw e.reason="noAd",e}{if(null==d){const e=n.document?.body;[e,e?.parentElement].filter((e=>null!=e?.style)).forEach((e=>{e.style.height="100%"}))}const e=n.document,t={width:o??"100%",height:d??"100%"};if(i&&!r?t.src=i:t.srcdoc=r,e.body.appendChild(l(e,t)),h&&n.frameElement){const e=n.frameElement.style;e.width=o?`${o}px`:"100vw",e.height=d?`${d}px`:"100vh"}}}})();'
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [8498], {
            9201: (e, t, r) => {
                r.d(t, {
                    T: () => b,
                    A: () => f
                });
                const n = new WeakMap;
                var i = r(466),
                    o = r(9794);
                var s = r(6220);
                var a = r(7500),
                    d = r(6665);
                var p = r(2517),
                    c = r(1833),
                    u = r(8417);
                const m = {
                    [p.S3]: {
                        fpd: {
                            priority: 99,
                            fn(e, t) {
                                (0, i.mergeDeep)(e, t.ortb2)
                            }
                        },
                        onlyOneClient: {
                            priority: -99,
                            fn: (0, c.i8)("ORTB request")
                        },
                        props: {
                            fn(e, t) {
                                Object.assign(e, {
                                    id: e.id || (0, i.generateUUID)(),
                                    test: e.test || 0
                                });
                                const r = parseInt(t.timeout, 10);
                                isNaN(r) || (e.tmax = r)
                            }
                        }
                    },
                    [p.Tb]: {
                        fpd: {
                            priority: 99,
                            fn(e, t) {
                                (0, i.mergeDeep)(e, t.ortb2Imp)
                            }
                        },
                        id: {
                            fn(e, t) {
                                e.id = t.bidId
                            }
                        },
                        banner: {
                            fn: function(e, t, r) {
                                if (r.mediaType && r.mediaType !== o.D4) return;
                                const n = t ? .mediaTypes ? .banner;
                                if (n) {
                                    const r = {
                                        topframe: !0 === (0, i.inIframe)() ? 0 : 1
                                    };
                                    n.sizes && null == t.ortb2Imp ? .banner ? .format && (r.format = (0, i.sizesToSizeTuples)(n.sizes).map(i.sizeTupleToRtbSize)), n.hasOwnProperty("pos") && (r.pos = n.pos), e.banner = (0, i.mergeDeep)(r, e.banner)
                                }
                            }
                        },
                        secure: {
                            fn(e, t) {
                                e.secure = e.secure ? ? 1
                            }
                        }
                    },
                    [p.WR]: {
                        mediaType: {
                            priority: 99,
                            fn: a.K
                        },
                        banner: {
                            fn: function() {
                                let {
                                    createPixel: e = (e => (0, i.createTrackPixelHtml)(decodeURIComponent(e), i.encodeMacroURI))
                                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                return function(t, r) {
                                    t.mediaType === o.D4 && (r.adm && r.nurl ? t.ad = e(r.nurl) + r.adm : r.adm ? t.ad = r.adm : r.nurl && (t.adUrl = r.nurl))
                                }
                            }()
                        },
                        props: {
                            fn(e, t, r) {
                                Object.entries({
                                    requestId: r.bidRequest ? .bidId,
                                    seatBidId: t.id,
                                    cpm: t.price,
                                    currency: r.ortbResponse.cur || r.currency,
                                    width: t.w,
                                    height: t.h,
                                    wratio: t.wratio,
                                    hratio: t.hratio,
                                    dealId: t.dealid,
                                    creative_id: t.crid,
                                    creativeId: t.crid,
                                    burl: t.burl,
                                    ttl: t.exp || r.ttl,
                                    netRevenue: r.netRevenue
                                }).filter((e => {
                                    let [t, r] = e;
                                    return void 0 !== r
                                })).forEach((t => {
                                    let [r, n] = t;
                                    e[r] = n
                                })), e.meta || (e.meta = {}), t.adomain && (e.meta.advertiserDomains = t.adomain), t.ext ? .dsa && (e.meta.dsa = t.ext.dsa), t.cat && (e.meta.primaryCatId = t.cat[0], e.meta.secondaryCatIds = t.cat.slice(1)), t.attr && (e.meta.attr = t.attr), t.ext ? .eventtrackers && (e.eventtrackers = (e.eventtrackers ? ? []).concat(t.ext.eventtrackers))
                            }
                        }
                    }
                };
                m[p.Tb].native = {
                    fn: function(e, t, r) {
                        if (r.mediaType && r.mediaType !== o.s6) return;
                        let n = t.nativeOrtbRequest;
                        n && (n = Object.assign({}, r.nativeRequest, n), n.assets ? .length ? e.native = (0, i.mergeDeep)({}, {
                            request: JSON.stringify(n),
                            ver: n.ver
                        }, e.native) : (0, i.logWarn)("mediaTypes.native is set, but no assets were specified. Native request skipped.", t))
                    }
                }, m[p.WR].native = {
                    fn: function(e, t) {
                        if (e.mediaType === o.s6) {
                            let r;
                            if (r = "string" == typeof t.adm ? JSON.parse(t.adm) : t.adm, !(0, d.Qd)(r) || !Array.isArray(r.assets)) throw new Error("ORTB native response contained no assets");
                            e.native = {
                                ortb: r
                            }
                        }
                    }
                }, m[p.Tb].video = {
                    fn: function(e, t, r) {
                        if (r.mediaType && r.mediaType !== o.G_) return;
                        const n = t ? .mediaTypes ? .video;
                        if (!(0, i.isEmpty)(n)) {
                            const t = Object.fromEntries(Object.entries(n).filter((e => {
                                let [t] = e;
                                return s.Zy.has(t)
                            })));
                            if (n.playerSize) {
                                const e = (0, i.sizesToSizeTuples)(n.playerSize).map(i.sizeTupleToRtbSize);
                                e.length > 1 && (0, i.logWarn)("video request specifies more than one playerSize; all but the first will be ignored"), Object.assign(t, e[0])
                            }
                            e.video = (0, i.mergeDeep)(t, e.video)
                        }
                    }
                }, m[p.WR].video = {
                    fn: function(e, t, r) {
                        e.mediaType === o.G_ && (r ? .imp ? .video ? .w && r ? .imp ? .video ? .h && ([e.playerWidth, e.playerHeight] = [r.imp.video.w, r.imp.video.h]), t.adm && (e.vastXml = t.adm), t.nurl && (e.vastUrl = t.nurl))
                    }
                }, m[p.Tb].audio = {
                    fn: function(e, t, r) {
                        if (r.mediaType && r.mediaType !== o.FY) return;
                        const n = t ? .mediaTypes ? .audio;
                        if (!(0, i.isEmpty)(n)) {
                            const t = Object.fromEntries(Object.entries(n).filter((e => {
                                let [t] = e;
                                return u.Ai.has(t)
                            })));
                            e.audio = (0, i.mergeDeep)(t, e.audio)
                        }
                    }
                }, m[p.WR].audio = {
                    fn: function(e, t) {
                        e.mediaType === o.FY && (t.adm && (e.vastXml = t.adm), t.nurl && (e.vastUrl = t.nurl))
                    }
                };
                var l = r(877);

                function f() {
                    let {
                        context: e = {},
                        processors: t = b,
                        overrides: r = {},
                        imp: o,
                        request: s,
                        bidResponse: a,
                        response: d
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    const c = new WeakMap;

                    function u(e, i, o, s) {
                        let a;
                        return function() {
                            null == a && (a = function() {
                                let a = o.bind(this, function(e) {
                                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                    if (!n.has(e)) {
                                        const t = Object.entries(e);
                                        t.sort(((e, t) => (e = e[1].priority || 0) === (t = t[1].priority || 0) ? 0 : e > t ? -1 : 1)), n.set(e, t.map((e => {
                                            let [t, r] = e;
                                            return [t, r.fn]
                                        })))
                                    }
                                    const r = n.get(e).filter((e => {
                                        let [r] = e;
                                        return !t.hasOwnProperty(r) || t[r]
                                    })).map((function(e) {
                                        let [r, n] = e;
                                        return t.hasOwnProperty(r) ? t[r].bind(this, n) : n
                                    }));
                                    return function() {
                                        const e = Array.from(arguments);
                                        r.forEach((t => {
                                            t.apply(this, e)
                                        }))
                                    }
                                }(t()[e] || {}, r[e] || {}));
                                return i && (a = i.bind(this, a)),
                                    function() {
                                        for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                                        try {
                                            return a.apply(this, t)
                                        } catch (e) {
                                            s.call(this, e, ...t)
                                        }
                                    }
                            }());
                            for (var d = arguments.length, p = new Array(d), c = 0; c < d; c++) p[c] = arguments[c];
                            return a.apply(this, p)
                        }
                    }
                    const m = u(p.Tb, o, (function(e, t, r) {
                            const n = {};
                            return e(n, t, r), n
                        }), (function(e, t, r) {
                            (0, i.logError)("Error while converting bidRequest to ORTB imp; request skipped.", {
                                error: e,
                                bidRequest: t,
                                context: r
                            })
                        })),
                        l = u(p.S3, s, (function(e, t, r, n) {
                            const i = {
                                imp: t
                            };
                            return e(i, r, n), i
                        }), (function(e, t, r, n) {
                            throw (0, i.logError)("Error while converting to ORTB request", {
                                error: e,
                                imps: t,
                                bidderRequest: r,
                                context: n
                            }), e
                        })),
                        f = u(p.WR, a, (function(e, t, r) {
                            const n = {};
                            return e(n, t, r), n
                        }), (function(e, t, r) {
                            (0, i.logError)("Error while converting ORTB seatbid.bid to bidResponse; bid skipped.", {
                                error: e,
                                bid: t,
                                context: r
                            })
                        })),
                        y = u(p.Cf, d, (function(e, t, r, n) {
                            const i = {
                                bids: t
                            };
                            return e(i, r, n), i
                        }), (function(e, t, r, n) {
                            throw (0, i.logError)("Error while converting from ORTB response", {
                                error: e,
                                bidResponses: t,
                                ortbResponse: r,
                                context: n
                            }), e
                        }));
                    return {
                        toORTB(t) {
                            let {
                                bidderRequest: r,
                                bidRequests: n,
                                context: o = {}
                            } = t;
                            n = n || r.bids;
                            const s = {
                                req: Object.assign({
                                    bidRequests: n
                                }, e, o),
                                imp: {}
                            };
                            s.req.impContext = s.imp;
                            const a = n.map((t => {
                                    const n = Object.assign({
                                            bidderRequest: r,
                                            reqContext: s.req
                                        }, e, o),
                                        a = m(t, n);
                                    if (null != a) {
                                        if (a.hasOwnProperty("id")) return Object.assign(n, {
                                            bidRequest: t,
                                            imp: a
                                        }), s.imp[a.id] = n, a;
                                        (0, i.logError)("Converted ORTB imp does not specify an id, ignoring bid request", t, a)
                                    }
                                })).filter(Boolean),
                                d = l(a, r, s.req);
                            return s.req.bidderRequest = r, null != d && c.set(d, s), d
                        },
                        fromORTB(e) {
                            let {
                                request: t,
                                response: r
                            } = e;
                            const n = c.get(t);
                            if (null == n) throw new Error("ortbRequest passed to `fromORTB` must be the same object returned by `toORTB`");

                            function o(e) {
                                let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                return Object.assign(e, {
                                    ortbRequest: t
                                }, r)
                            }
                            const s = Object.fromEntries((t.imp || []).map((e => [e.id, e]))),
                                a = (r ? .seatbid || []).flatMap((e => (e.bid || []).map((t => {
                                    if (s.hasOwnProperty(t.impid) && n.imp.hasOwnProperty(t.impid)) return f(t, o(n.imp[t.impid], {
                                        imp: s[t.impid],
                                        seatbid: e,
                                        ortbResponse: r
                                    }));
                                    (0, i.logError)("ORTB response seatbid[].bid[].impid does not match any imp in request; ignoring bid", t)
                                })))).filter(Boolean);
                            return y(a, r, o(n.req))
                        }
                    }
                }
                const b = (0, i.memoize)((() => (0, l.U)(m, (0, p.yB)(p.qN))))
            },
            877: (e, t, r) => {
                r.d(t, {
                    U: () => i
                });
                var n = r(2517);

                function i() {
                    for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                    const o = t.shift(),
                        s = t.length > 1 ? i(...t) : t[0];
                    return Object.fromEntries(n.zt.map((e => [e, Object.assign({}, o[e], s[e])])))
                }
            },
            7500: (e, t, r) => {
                r.d(t, {
                    K: () => o,
                    X: () => i
                });
                var n = r(9794);
                const i = {
                    1: n.D4,
                    2: n.G_,
                    4: n.s6
                };

                function o(e, t, r) {
                    if (e.mediaType) return;
                    const n = r.mediaType;
                    if (!n && !i.hasOwnProperty(t.mtype)) throw new Error("Cannot determine mediaType for response");
                    e.mediaType = n || i[t.mtype]
                }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [3005], {
            2819: (t, e, n) => {
                n.d(e, {
                    mw: () => d,
                    p: () => u
                });
                var o = n(466);
                const s = new Map;

                function d(t) {
                    return e => (0, o.compareCodeAndSlot)(e, t)
                }

                function u(t) {
                    if (s.has(t)) return s.get(t);
                    const e = function(t) {
                        let e;
                        return (0, o.isGptPubadsDefined)() && (e = window.googletag.pubads().getSlots().find(d(t))), e
                    }(t);
                    let n = {};
                    return e && (n = {
                        gptSlot: e.getAdUnitPath(),
                        divId: e.getSlotElementId()
                    }), !(0, o.isEmpty)(n) && s.set(t, n), n
                }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [4472], {
            4621: (t, i, o) => {
                o.d(i, {
                    K_: () => n,
                    gl: () => r,
                    tF: () => l
                });
                var e = o(466),
                    h = o(8317);
                const n = function(t) {
                    let {
                        w: i,
                        h: o
                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    const n = function(t) {
                            let {
                                w: i,
                                h: o
                            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, {
                                width: e,
                                height: n,
                                left: l,
                                top: r,
                                right: f,
                                bottom: g,
                                x: u,
                                y: m
                            } = (0, h.G)(t);
                            return (0 === e || 0 === n) && i && o && (e = i, n = o, f = l + i, g = r + o), {
                                width: e,
                                height: n,
                                left: l,
                                top: r,
                                right: f,
                                bottom: g,
                                x: u,
                                y: m
                            }
                        }(t, {
                            w: i,
                            h: o
                        }),
                        {
                            innerHeight: l,
                            innerWidth: r
                        } = (0, e.getWinDimensions)(),
                        f = function(t) {
                            const i = {
                                left: t[0].left,
                                right: t[0].right,
                                top: t[0].top,
                                bottom: t[0].bottom
                            };
                            for (let o = 1; o < t.length; ++o) {
                                if (i.left = Math.max(i.left, t[o].left), i.right = Math.min(i.right, t[o].right), i.left >= i.right) return null;
                                if (i.top = Math.max(i.top, t[o].top), i.bottom = Math.min(i.bottom, t[o].bottom), i.top >= i.bottom) return null
                            }
                            return i.width = i.right - i.left, i.height = i.bottom - i.top, i
                        }([{
                            left: 0,
                            top: 0,
                            right: r,
                            bottom: l
                        }, n]);
                    let g, u;
                    return null !== f ? (g = f.width * f.height, u = n.width * n.height, g / u * 100) : 0
                };

                function l(t) {
                    return !(0, e.inIframe)() && null !== t
                }

                function r(t, i, o) {
                    return "visible" === i.document.visibilityState ? n(t, o) : 0
                }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [2316], {
            8317: (e, n, t) => {
                t.d(n, {
                    G: () => l
                });
                var s = t(1438);
                const u = new Map;

                function l(e) {
                    let n;
                    return u.has(e) ? n = u.get(e) : (n = e.getBoundingClientRect(), u.set(e, n)), n
                }
                s.gH.before(((e, n) => {
                    u.clear(), e(n)
                }))
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [8139], {
            3457: (u, e, h) => {
                function n(u) {
                    return u.reduce(((u, e) => e.h * e.w < u.h * u.w ? e : u))
                }
                h.d(e, {
                    M$: () => n
                })
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [5025], {
            1673: (n, e, t) => {
                t.d(e, {
                    d: () => u
                });
                var r = t(466);

                function u() {
                    try {
                        return (0, r.getWindowSelf)() !== (0, r.getWindowTop)()
                    } catch (n) {
                        return !0
                    }
                }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [2764], {
            8074: (o, n, e) => {
                function t(o, n) {
                    return function() {
                        const e = document.domain.split("."),
                            t = `_gd${Date.now()}_${n}`;
                        for (let n, i, s = 0; s < e.length; s++) {
                            const u = e.slice(s).join(".");
                            if (o.setCookie(t, "1", void 0, void 0, u), i = o.getCookie(t), o.setCookie(t, "", "Thu, 01 Jan 1970 00:00:01 GMT", void 0, u), "1" !== i) return n;
                            n = u
                        }
                    }
                }
                e.d(n, {
                    w: () => t
                })
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [7109], {
            3254: (t, e, n) => {
                n.d(e, {
                    c5: () => o
                });
                var a = n(3064);
                const c = 0,
                    l = 1,
                    r = 2;

                function o(t) {
                    let {
                        apiName: e,
                        apiVersion: n,
                        apiArgs: o = ["command", "callback", "parameter", "version"],
                        callbackArgs: s = ["returnValue", "success"],
                        mode: i = c
                    } = t, u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : window;
                    const f = {},
                        d = `${e}Call`,
                        p = `${e}Return`;

                    function b(t) {
                        const e = "string" == typeof t.data && t.data.includes(p) ? JSON.parse(t.data) : t.data;
                        if (e ? .[p] ? .callId) {
                            const t = e[p];
                            f.hasOwnProperty(t.callId) && f[t.callId](...s.map((e => t[e])))
                        }
                    }
                    const [k, m] = function() {
                        let t, n = u,
                            a = !1;
                        for (; null != n;) {
                            try {
                                if ("function" == typeof n[e]) {
                                    t = n, a = !0;
                                    break
                                }
                            } catch (t) {}
                            try {
                                if (n.frames[`${e}Locator`]) {
                                    t = n;
                                    break
                                }
                            } catch (t) {}
                            if (n === u.top) break;
                            n = n.parent
                        }
                        return [t, a]
                    }();
                    if (!k) return;

                    function g(t) {
                        return t = Object.assign({
                            version: n
                        }, t), o.map((e => [e, t[e]]))
                    }

                    function h(t, e, n, a) {
                        const c = "function" == typeof t;
                        return function(r, o) {
                            if (a && a(), i !== l) {
                                (null == o || o ? e : n)(c ? void 0 : r)
                            }
                            c && t.apply(this, arguments)
                        }
                    }
                    let v;
                    return m ? v = function() {
                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        return new a.U9(((n, a) => {
                            const o = k[e](...g({ ...t,
                                callback: t.callback || i === r ? h(t.callback, n, a) : void 0
                            }).map((t => {
                                let [e, n] = t;
                                return n
                            })));
                            (i === l || null == t.callback && i === c) && n(o)
                        }))
                    } : (u.addEventListener("message", b, !1), v = function(t) {
                        let e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                        return new a.U9(((n, a) => {
                            const c = Math.random().toString(),
                                r = {
                                    [d]: { ...Object.fromEntries(g(t).filter((t => {
                                            let [e] = t;
                                            return "callback" !== e
                                        }))),
                                        callId: c
                                    }
                                };
                            f[c] = h(t ? .callback, n, a, (e || null == t ? .callback) && (() => {
                                delete f[c]
                            })), k.postMessage(r, "*"), i === l && n()
                        }))
                    }), Object.assign(v, {
                        isDirect: m,
                        close() {
                            !m && u.removeEventListener("message", b)
                        }
                    })
                }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [10], {
            3965: (n, t, e) => {
                e.d(t, {
                    yq: () => c
                });
                var o = e(7841),
                    a = e(466),
                    s = e(6665),
                    r = e(3064),
                    i = e(5291),
                    l = e(2592);

                function c() {
                    let n, t, e, {
                        namespace: c,
                        displayName: u,
                        consentDataHandler: m,
                        parseConsentData: g,
                        getNullConsent: d,
                        cmpHandlers: f,
                        DEFAULT_CMP: p = "iab",
                        DEFAULT_CONSENT_TIMEOUT: C = 1e4
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};

                    function D(n) {
                        return `consentManagement.${c} ${n}`
                    }

                    function h(n, t) {
                        return n(Object.assign({
                            [`${c}Consent`]: m.getConsentData()
                        }, t))
                    }

                    function T() {
                        return t().then((n => {
                            let {
                                error: t
                            } = n;
                            return {
                                error: t,
                                consentData: m.getConsentData()
                            }
                        }))
                    }

                    function b() {
                        null == n && (n = function(n, t) {
                            const e = new WeakSet;
                            return (0, o.Ak)(n, (function(n, o) {
                                return t().then((t => {
                                    let {
                                        consentData: s,
                                        error: r
                                    } = t;
                                    !r || s && e.has(r) || (e.add(r), (0, a.logWarn)(r.message, ...r.args || [])), n.call(this, o)
                                })).catch((t => {
                                    (0, a.logError)(`${t?.message} Canceling auction as per consentManagement config.`, ...t ? .args || []), n.stopTiming(), "function" == typeof o.bidsBackHandler ? o.bidsBackHandler() : (0, a.logError)("Error executing bidsBackHandler")
                                }))
                            }))
                        }(c, (() => t())), (0, l.Yn)("requestBids").before(n, 50), i.U3.before(h), (0, a.logInfo)(`${u} consentManagement module has been activated...`))
                    }
                    return function(o) {
                        const k = o ? .[c];
                        if (!k || "object" != typeof k) return (0, a.logWarn)(D("config not defined, exiting consent manager module")), null != n && ((0, l.Yn)("requestBids").getHooks({
                            hook: n
                        }).remove(), i.U3.getHooks({
                            hook: h
                        }).remove(), n = null), {};
                        let w, y;
                        (0, s.O8)(k.cmpApi) ? w = k.cmpApi: (w = p, (0, a.logInfo)(D(`config did not specify cmp.  Using system default setting (${p}).`))), (0, s.Et)(k.timeout) ? y = k.timeout : (y = C, (0, a.logInfo)(D(`config did not specify timeout.  Using system default setting (${C}).`)));
                        const E = (0, s.Et)(k.actionTimeout) ? k.actionTimeout : null;
                        let H;
                        "static" === w ? (0, s.Qd)(k.consentData) ? (e = k.consentData, y = null, H = () => new r.U9((n => n(m.setConsentData(g(e)))))) : (0, a.logError)(D("config with cmpApi: 'static' did not specify consentData. No consents will be available to adapters.")) : f.hasOwnProperty(w) ? H = f[w] : (m.setConsentData(null), (0, a.logWarn)(`${u} CMP framework (${w}) is not a supported framework.  Aborting consentManagement module and resuming auction.`), H = () => r.U9.resolve());
                        const $ = () => function(n) {
                            let t, {
                                name: e,
                                consentDataHandler: o,
                                setupCmp: a,
                                cmpTimeout: s,
                                actionTimeout: r,
                                getNullConsent: i
                            } = n;
                            return o.enable(), new Promise(((n, l) => {
                                let c, u = !1;

                                function m(a) {
                                    null != t && clearTimeout(t), t = null != a ? setTimeout((() => {
                                        const t = o.getConsentData() ? ? (u ? c : i()),
                                            a = "timeout waiting for " + (u ? "user action on CMP" : "CMP to load");
                                        o.setConsentData(t), n({
                                            consentData: t,
                                            error: new Error(`${e} ${a}`)
                                        })
                                    }), a) : null
                                }
                                a((function(n) {
                                    c = n, u || (u = !0, null != r && m(r))
                                })).then((() => n({
                                    consentData: o.getConsentData()
                                })), l), null != s && m(s)
                            })).finally((() => {
                                t && clearTimeout(t)
                            })).catch((n => {
                                throw o.setConsentData(null), n
                            }))
                        }({
                            name: u,
                            consentDataHandler: m,
                            setupCmp: H,
                            cmpTimeout: y,
                            actionTimeout: E,
                            getNullConsent: d
                        });
                        return t = (() => {
                            let n;
                            return function() {
                                return null == n && (n = $().catch((t => {
                                    throw n = null, t
                                }))), n
                            }
                        })(), b(), {
                            cmpHandler: w,
                            cmpTimeout: y,
                            actionTimeout: E,
                            staticConsentData: e,
                            loadConsentData: T,
                            requestBidsHook: n
                        }
                    }
                }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [5889], {
            9547: (e, r, n) => {
                n.d(r, {
                    FE: () => c
                });
                var t = n(8928),
                    s = n(3435),
                    o = n(466);
                const u = Object.freeze([...["device.sua", "source.schain", "regs.gdpr", "regs.us_privacy", "regs.gpp", "regs.gpp_sid", "user.consent", "user.eids"].map((e => function(e) {
                    let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (e, r) => `${e}.ext.${r}`;
                    const [n, o] = function(e) {
                        const r = e.split(".");
                        return [r.slice(0, r.length - 1).join("."), r[r.length - 1]]
                    }(e);
                    return r = r(n, o), e => {
                        const u = (0, t.A)(e, n);
                        if (null != u ? .[o]) return (0, s.J)(e, r, u[o]), () => delete u[o]
                    }
                }(e))), ...["app", "content", "site", "user"].map((function(e) {
                    return r => {
                        const n = r[e] ? .kwarray;
                        if (null != n) {
                            const t = (r[e].keywords || "").split(",");
                            return Array.isArray(n) && t.push(...n), r[e].keywords = t.join(","), () => delete r[e].kwarray
                        }
                    }
                }))]);

                function c() {
                    let e = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
                        r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : u;
                    return function(n) {
                        return r.forEach((r => {
                            try {
                                const t = r(n);
                                "function" == typeof t && e && t()
                            } catch (e) {
                                (0, o.logError)("Error translating request to ORTB 2.5", e)
                            }
                        })), n
                    }
                }
                c()
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [4577], {
            5767: (n, e, s) => {
                function u(n, e, s) {
                    return s ? `${n}${e}=${encodeURIComponent(s)}&` : n
                }
                s.d(e, {
                    v: () => u
                })
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [467], {
            4603: (e, n, t) => {
                t.d(n, {
                    Fd: () => r,
                    Wz: () => d,
                    mN: () => i
                });
                var o = t(5767);

                function r(e, n, t, o, r) {
                    const a = [];
                    return e.forEach((e => {
                        const s = {},
                            i = function(o, r) {
                                let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                                    i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
                                const d = function(e, n, t, o, r) {
                                    return e.getFloor ? .({
                                        currency: r,
                                        mediaType: n,
                                        size: [t, o]
                                    }).floor || e.params.bidfloor || -1
                                }(n, o, a, i, t);
                                s[d] || (s[d] = { ...e,
                                    bidfloor: d
                                }), s[d][r] || (s[d][r] = "banner" === o ? {
                                    format: []
                                } : e[o]), "banner" === o && s[d][r].format.push({
                                    w: a,
                                    h: i
                                })
                            };
                        e.banner ? .format ? .length && e.banner.format.forEach((e => i("banner", "bannerTemp", e ? .w, e ? .h))), i("native", "nativeTemp"), i("video", "videoTemp", e.video ? .w, e.video ? .h), Object.values(s).forEach((n => {
                            if ([
                                    ["banner", "bannerTemp"],
                                    ["native", "nativeTemp"],
                                    ["video", "videoTemp"]
                                ].forEach((e => {
                                    let [t, o] = e;
                                    n = function(e, n, t) {
                                        const o = {};
                                        for (const r in e) r === n ? Object.prototype.hasOwnProperty.call(e, t) && (o[n] = e[t]) : r !== t && (o[r] = e[r]);
                                        return -1 === o.bidfloor && delete o.bidfloor, o
                                    }(n, t, o)
                                })), n.banner || n.video || n.native) {
                                const t = function() {
                                    const e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
                                    let n = 0,
                                        t = "";
                                    for (; n++ < 14;) t += e.charAt(Math.floor(62 * Math.random()));
                                    return t
                                }();
                                o[t] = n.id, n.id = t, n.banner && "stx" === r && (n.banner.pos = e.banner.pos, n.banner.topframe = e.banner.topframe), a.push(n)
                            }
                        }))
                    })), a
                }
                const a = "https://apps.smartadserver.com",
                    s = `${a}/diff/templates/asset/csync.html`,
                    i = "eqt_pid";

                function d(e, n, t, r, d) {
                    if (e.iframeEnabled) {
                        window.addEventListener("message", (function e(n) {
                            n.origin === a && "getConsent" === n.data.action && (n.source && n.source.postMessage && n.source.postMessage({
                                action: "consentResponse",
                                id: n.data.id,
                                consents: t.vendorData.vendor.consents
                            }, n.origin), n.data.pid && d.setDataInLocalStorage(i, n.data.pid), this.removeEventListener("message", e))
                        }));
                        let e = (0, o.v)(s + "?", "nwid", r);
                        return e = (0, o.v)(e, "gdpr", t ? .gdprApplies ? "1" : "0"), [{
                            type: "iframe",
                            url: e
                        }]
                    }
                    return []
                }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [7464], {
            6685: (e, r, n) => {
                n.d(r, {
                    k: () => i,
                    z: () => l
                });
                var a = n(6665),
                    t = n(466);
                const l = function(e, r) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                        if ((0, a.O8)(r) && r.length > 0) {
                            const n = r.split("|").filter((e => e.trim().length > 0));
                            r = n.map((e => e.trim())).join("|"), e.ext.key_val = r
                        } else(0, t.logWarn)(n + "Ignoring param : dctr with value : " + r + ", expects string-value, found empty or non-string value")
                    },
                    i = function(e, r) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                        (0, a.cy)(r) ? r.forEach((r => {
                            "string" == typeof r && r.length > 3 ? (e.pmp || (e.pmp = {
                                private_auction: 0,
                                deals: []
                            }), e.pmp.deals.push({
                                id: r
                            })) : (0, t.logWarn)(`${n}Error: deal-id present in array bid.params.deals should be a string with more than 3 characters length, deal-id ignored: ${r}`)
                        })): (0, t.logWarn)(`${n}Error: bid.params.deals should be an array of strings.`)
                    }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [7618], {
            2372: (e, t, i) => {
                i.d(t, {
                    m: () => h
                });
                var r = i(877),
                    d = i(2517),
                    n = i(6665),
                    s = i(466),
                    a = i(8928),
                    b = i(9794),
                    o = i(7500);
                const p = {
                    [b.D4]: "banner",
                    [b.s6]: "native",
                    [b.G_]: "video"
                };
                var c = i(8668),
                    f = i(1933),
                    l = i(3435);
                var u = i(1748);
                var g = i(2122);
                const v = {
                    [d.S3]: {
                        extPrebid: {
                            fn: function(e, t) {
                                (0, l.J)(e, "ext.prebid", (0, s.mergeDeep)({
                                    auctiontimestamp: t.auctionStart,
                                    targeting: {
                                        includewinners: !0,
                                        includebidderkeys: !1
                                    }
                                }, e.ext ? .prebid)), f.$W.getConfig("debug") && (e.ext.prebid.debug = !0)
                            }
                        },
                        extPrebidChannel: {
                            fn: function(e) {
                                (0, l.J)(e, "ext.prebid.channel", Object.assign({
                                    name: "pbjs",
                                    version: (0, u.m)().version
                                }, e.ext ? .prebid ? .channel))
                            }
                        },
                        extPrebidAliases: {
                            fn: function(e, t, i) {
                                let {
                                    am: r = c.Ay
                                } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                                if (r.aliasRegistry[t.bidderCode]) {
                                    const i = r.bidderRegistry[t.bidderCode];
                                    if (!i || !i.getSpec().skipPbsAliasing) {
                                        (0, l.J)(e, `ext.prebid.aliases.${t.bidderCode}`, r.aliasRegistry[t.bidderCode]);
                                        const d = f.$W.getConfig(`gvlMapping.${t.bidderCode}`) || i ? .getSpec ? .().gvlid;
                                        d && (0, l.J)(e, `ext.prebid.aliasgvlids.${t.bidderCode}`, d)
                                    }
                                }
                            }
                        }
                    },
                    [d.Tb]: {
                        params: {
                            fn: function(e, t) {
                                const i = t.params;
                                i && (0, l.J)(e, `ext.prebid.bidder.${t.bidder}`, i)
                            }
                        },
                        adUnitCode: {
                            fn: function(e, t) {
                                const i = t.adUnitCode;
                                i && (0, l.J)(e, "ext.prebid.adunitcode", i)
                            }
                        }
                    },
                    [d.WR]: {
                        mediaType: {
                            fn: function(e, t, i) {
                                let r = i.mediaType;
                                r || (r = o.X.hasOwnProperty(t.mtype) ? o.X[t.mtype] : t.ext ? .prebid ? .type, p.hasOwnProperty(r) || (r = b.D4)), e.mediaType = r
                            },
                            priority: 99
                        },
                        videoCache: {
                            fn: function(e, t) {
                                if (e.mediaType === b.G_) {
                                    let {
                                        cacheId: i,
                                        url: r
                                    } = t ? .ext ? .prebid ? .cache ? .vastXml ? ? {};
                                    if (!i || !r) {
                                        const {
                                            hb_uuid: e,
                                            hb_cache_host: d,
                                            hb_cache_path: n
                                        } = t ? .ext ? .prebid ? .targeting ? ? {};
                                        e && d && n && (i = e, r = `https://${d}${n}?uuid=${e}`)
                                    }
                                    i && r && Object.assign(e, {
                                        videoCacheKey: i,
                                        vastUrl: r
                                    })
                                }
                            },
                            priority: -10
                        },
                        bidderCode: {
                            fn(e, t, i) {
                                e.bidderCode = i.seatbid.seat, e.adapterCode = t ? .ext ? .prebid ? .meta ? .adaptercode || i.bidRequest ? .bidder || e.bidderCode
                            }
                        },
                        pbsBidId: {
                            fn(e, t) {
                                const i = t ? .ext ? .prebid ? .bidid;
                                (0, n.O8)(i) && (e.pbsBidId = i)
                            }
                        },
                        adserverTargeting: {
                            fn(e, t) {
                                const i = t ? .ext ? .prebid ? .targeting;
                                (0, n.Qd)(i) && (e.adserverTargeting = i)
                            }
                        },
                        extPrebidMeta: {
                            fn(e, t) {
                                e.meta = (0, s.mergeDeep)({}, t ? .ext ? .prebid ? .meta, e.meta)
                            }
                        },
                        pbsWinTrackers: {
                            fn: function(e, t) {
                                e.eventtrackers = e.eventtrackers || [], [
                                    [t.burl, g.OA],
                                    [t ? .ext ? .prebid ? .events ? .win, g.RO]
                                ].filter((t => {
                                    let [i, r] = t;
                                    return i && null == e.eventtrackers.find((e => {
                                        let {
                                            method: t,
                                            event: d,
                                            url: n
                                        } = e;
                                        return d === r && t === g.Ni && n === i
                                    }))
                                })).forEach((t => {
                                    let [i, r] = t;
                                    e.eventtrackers.push({
                                        method: g.Ni,
                                        event: r,
                                        url: i
                                    })
                                }))
                            }
                        }
                    },
                    [d.Cf]: {
                        serverSideStats: {
                            fn(e, t, i) {
                                Object.entries({
                                    errors: "serverErrors",
                                    responsetimemillis: "serverResponseTimeMs"
                                }).forEach((e => {
                                    let [r, d] = e;
                                    const n = (0, a.A)(t, `ext.${r}.${i.bidderRequest.bidderCode}`);
                                    n && (i.bidderRequest[d] = n, i.bidRequests.forEach((e => {
                                        e[d] = n
                                    })))
                                }))
                            }
                        }
                    }
                };
                var m = i(9201);
                const h = (0, s.memoize)((() => (0, r.U)((0, m.T)(), v, (0, d.yB)(d.e4))))
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [6550], {
            9077: (p, n, e) => {
                function t(p, n, e) {
                    const t = {};
                    return p && ("boolean" == typeof p.gdprApplies && (t.gdpr = Number(p.gdprApplies)), "string" == typeof p.consentString && (t.gdpr_consent = p.consentString)), n && (t.us_privacy = encodeURIComponent(n)), e ? .gppString && (t.gpp = e.gppString, t.gpp_sid = e.applicableSections ? .toString()), t
                }
                e.d(n, {
                    d: () => t
                })
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [7247], {
            3819: (r, e, a) => {
                a.d(e, {
                    D: () => o
                });
                var n = a(1833),
                    t = a(8928);
                const s = ["user.keywords"].concat(n.Dy.flatMap((r => ["keywords", "content.keywords"].map((e => `${r}.${e}`)))));

                function o(r) {
                    for (var e = arguments.length, a = new Array(e > 1 ? e - 1 : 0), n = 1; n < e; n++) a[n - 1] = arguments[n];
                    return function() {
                        const r = new Set;
                        for (var e = arguments.length, a = new Array(e), n = 0; n < e; n++) a[n] = arguments[n];
                        return a.filter((r => r)).flatMap((r => Array.isArray(r) ? r : r.split(","))).map((r => r.replace(/^\s*/, "").replace(/\s*$/, ""))).filter((r => r)).forEach((e => r.add(e))), Array.from(r.keys())
                    }(...s.map((e => (0, t.A)(r, e))), ...a)
                }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [9498], {
            5056: (r, e, a) => {
                a.d(e, {
                    Z: () => y
                });
                var i = a(6665);
                const y = {
                    mimes: r => Array.isArray(r) && r.length > 0 && r.every((r => "string" == typeof r)),
                    minduration: r => (0, i.Fq)(r),
                    maxduration: r => (0, i.Fq)(r),
                    protocols: r => Array.isArray(r) && r.every((r => r >= 1 && r <= 10)),
                    w: r => (0, i.Fq)(r),
                    h: r => (0, i.Fq)(r),
                    startdelay: r => (0, i.Fq)(r),
                    linearity: r => -1 !== [1, 2].indexOf(r),
                    skip: r => -1 !== [0, 1].indexOf(r),
                    skipmin: r => (0, i.Fq)(r),
                    skipafter: r => (0, i.Fq)(r),
                    sequence: r => (0, i.Fq)(r),
                    battr: r => Array.isArray(r) && r.every((r => r >= 1 && r <= 17)),
                    maxextended: r => (0, i.Fq)(r),
                    minbitrate: r => (0, i.Fq)(r),
                    maxbitrate: r => (0, i.Fq)(r),
                    boxingallowed: r => -1 !== [0, 1].indexOf(r),
                    playbackmethod: r => Array.isArray(r) && r.every((r => r >= 1 && r <= 6)),
                    playbackend: r => -1 !== [1, 2, 3].indexOf(r),
                    api: r => Array.isArray(r) && r.every((r => r >= 1 && r <= 6))
                }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [7045], {
            4967: (e, t, r) => {
                r.d(t, {
                    M: () => n
                });
                const n = {
                    tdid: {
                        source: "adserver.org",
                        atype: 1,
                        getValue: function(e) {
                            return e.id ? e.id : e
                        },
                        getUidExt: function(e) {
                            return {
                                rtiPartner: "TDID",
                                ...e.ext
                            }
                        }
                    }
                }
            }
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [2416], {
            4271: (e, t, n) => {
                var r = n(1748),
                    i = n(3556),
                    o = n(1933),
                    s = n(8928),
                    a = n(466),
                    d = n(6665),
                    c = n(9794),
                    u = n(2819),
                    p = n(9201),
                    l = n(4621),
                    m = n(3457),
                    f = n(1673);
                const g = "https://ssc.33across.com/api/v1/hb",
                    y = "https://ssc-cms.33across.com/ps/?m=xch&rt=html&ru=deb",
                    b = "USD",
                    h = /^[a-zA-Z0-9_-]{22}$/,
                    A = 60,
                    I = {
                        SIAB: "siab",
                        INVIEW: "inview",
                        INSTREAM: "instream"
                    },
                    v = ["mimes", "minduration", "maxduration", "placement", "plcmt", "protocols", "startdelay", "skip", "skipmin", "skipafter", "minbitrate", "maxbitrate", "delivery", "playbackmethod", "api", "linearity", "rqddurs", "maxseq", "poddur", "podid", "podseq", "mincpmpersec", "slotinpod"],
                    x = {
                        uniqueSiteIds: []
                    },
                    S = "nm",
                    T = (0, p.A)({
                        context: {
                            netRevenue: !0,
                            ttl: A,
                            currency: b
                        }
                    });

                function R() {
                    return Object.assign({}, o.$W.getConfig("ttxSettings"))
                }

                function C(e) {
                    const t = Array.isArray(e) ? [...e] : Object.assign({}, e),
                        n = [null, void 0, ""];
                    for (const e in t) n.includes(t[e]) || Array.isArray(t[e]) && 0 === t[e].length ? delete t[e] : "object" == typeof t[e] && (t[e] = C(t[e]), 0 === Object.entries(t[e]).length && delete t[e]);
                    return t
                }

                function w(e) {
                    return `${e.params.siteId}:${e.params.productId}`
                }

                function $(e) {
                    return `${e.bidId}`
                }

                function q(e) {
                    let {
                        bidRequests: t,
                        gdprConsent: n = {},
                        referer: r,
                        ttxSettings: i,
                        convertedORTB: o
                    } = e;
                    const d = t[0],
                        {
                            siteId: c,
                            test: u
                        } = d.params,
                        p = C({
                            imp: t.map((e => {
                                return C({
                                    id: (t = e).bidId,
                                    ext: {
                                        ttx: {
                                            prod: (0, s.A)(t, "params.productId")
                                        },
                                        gpid: (0, s.A)(t, "ortb2Imp.ext.gpid")
                                    },
                                    banner: (0, s.A)(t, "mediaTypes.banner") ? { ...z(t)
                                    } : null,
                                    video: (0, s.A)(t, "mediaTypes.video") ? j(t) : null
                                });
                                var t
                            })),
                            site: {
                                id: c,
                                ref: r
                            },
                            device: {
                                ext: {
                                    ttx: {
                                        vp: M()
                                    }
                                }
                            },
                            regs: {
                                gdpr: Number(n.gdprApplies)
                            },
                            ext: {
                                ttx: {
                                    prebidStartedAt: Date.now(),
                                    caller: [{
                                        name: "prebidjs",
                                        version: "10.9.0"
                                    }]
                                }
                            },
                            test: 1 === u ? 1 : null
                        });
                    delete o.imp;
                    const l = JSON.stringify((0, a.mergeDeep)(p, o));
                    return {
                        method: "POST",
                        url: i.url || `${g}?guid=${c}`,
                        data: l,
                        options: {
                            contentType: "text/plain",
                            withCredentials: !0
                        }
                    }
                }

                function E(e) {
                    return {
                        w: parseInt(e[0], 10),
                        h: parseInt(e[1], 10)
                    }
                }

                function O(e) {
                    return (0, a.mergeDeep)({}, e, {
                        params: {
                            productId: N(e)
                        }
                    })
                }

                function N(e) {
                    const {
                        params: t,
                        mediaTypes: n
                    } = e, {
                        banner: r,
                        video: i
                    } = n;
                    return i && !r && "instream" === i.context ? I.INSTREAM : t.productId === I.INVIEW ? t.productId : I.SIAB
                }

                function z(e) {
                    const t = (0, s.A)(e, "mediaTypes.banner", {}),
                        n = (r = e.adUnitCode, document.getElementById(r) || document.getElementById(function(e) {
                            if ((0, a.isGptPubadsDefined)()) {
                                const t = googletag.pubads().getSlots(),
                                    n = (0, u.mw)(e);
                                for (let r = 0; r < t.length; r++)
                                    if (n(t[r])) {
                                        const n = t[r].getSlotElementId();
                                        return (0, a.logInfo)(`[33Across Adapter] Map ad unit path to HTML element id: '${e}' -> ${n}`), n
                                    }
                            }
                            return (0, a.logWarn)(`[33Across Adapter] Unable to locate element for ad unit code: '${e}'`), null
                        }(r)));
                    var r;
                    const i = function(e) {
                            return (0, d.cy)(e) && 2 === e.length && !(0, d.cy)(e[0]) ? [E(e)] : e.map(E)
                        }(t.sizes),
                        o = "function" == typeof e.getFloor ? i.map((t => {
                            const n = U(e, t, c.D4);
                            let r;
                            return n && (r = {
                                ext: {
                                    ttx: {
                                        bidfloors: [n]
                                    }
                                }
                            }), Object.assign({}, t, r)
                        })) : i,
                        p = (0, m.M$)(i),
                        g = function(e) {
                            return !(0, f.d)() && null !== e
                        }(n) ? function(e, t) {
                            let {
                                w: n,
                                h: r
                            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                            return "visible" === t.document.visibilityState ? (0, l.K_)(e, {
                                w: n,
                                h: r
                            }) : 0
                        }(n, (0, a.getWindowTop)(), p) : S;
                    return {
                        format: o,
                        ext: B(g)
                    }
                }

                function j(e) {
                    const t = { ...(0, s.A)(e, "mediaTypes.video", {}),
                            ...(0, s.A)(e, "params.video", {})
                        },
                        n = E(t.playerSize[0]),
                        r = {
                            w: n.w,
                            h: n.h
                        };
                    if (v.forEach((e => {
                            t.hasOwnProperty(e) && (r[e] = t[e])
                        })), N(e) === I.INSTREAM && (r.startdelay = r.startdelay || 0), "function" == typeof e.getFloor) {
                        const t = U(e, {
                            w: r.w,
                            h: r.h
                        }, c.G_);
                        t && Object.assign(r, {
                            ext: {
                                ttx: {
                                    bidfloors: [t]
                                }
                            }
                        })
                    }
                    return r
                }

                function U(e, t, n) {
                    const r = e.getFloor({
                        currency: b,
                        mediaType: n,
                        size: [t.w, t.h]
                    });
                    if (!isNaN(r ? .floor) && r ? .currency === b) return r.floor
                }

                function B(e) {
                    return {
                        ttx: {
                            viewability: {
                                amount: isNaN(e) ? e : Math.round(e)
                            }
                        }
                    }
                }

                function M() {
                    const e = function() {
                        let e = (0, a.getWindowSelf)();
                        try {
                            for (; e.parent !== e && e.parent.document;) e = e.parent
                        } catch (e) {}
                        return e
                    }().document.documentElement;
                    return {
                        w: e.clientWidth,
                        h: e.clientHeight
                    }
                }
                const _ = {
                    NON_MEASURABLE: S,
                    code: "33across",
                    aliases: ["33across_mgni"],
                    supportedMediaTypes: [c.D4, c.G_],
                    gvlid: 58,
                    isBidRequestValid: function(e) {
                        return function(e) {
                            if (!e.params) return !1;
                            if (! function(e) {
                                    const t = (0, s.A)(e, "params.siteId", "") || "";
                                    if (null === t.trim().match(h)) return !1;
                                    return !0
                                }(e)) return !1;
                            return !0
                        }(e) && function(e) {
                            const t = (0, s.A)(e, "mediaTypes.banner");
                            if (void 0 === t) return !0;
                            if (!Array.isArray(t.sizes)) return !1;
                            return !0
                        }(e) && function(e) {
                            const t = (0, s.A)(e, "mediaTypes.video"),
                                n = (0, s.A)(e, "params.video", {});
                            if (void 0 === t) return !0;
                            if (!Array.isArray(t.playerSize)) return !1;
                            if (!t.context) return !1;
                            const r = { ...t,
                                ...n
                            };
                            if (!Array.isArray(r.mimes) || 0 === r.mimes.length) return !1;
                            if (!Array.isArray(r.protocols) || 0 === r.protocols.length) return !1;
                            if ([r.placement, r.plcmt].some((e => void 0 !== e && "number" != typeof e))) return !1;
                            if ("instream" === t.context && void 0 !== r.startdelay && "number" != typeof r.startdelay) return !1;
                            return !0
                        }(e)
                    },
                    buildRequests: function(e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                        const n = T.toORTB({
                                bidRequests: e,
                                bidderRequest: t
                            }),
                            {
                                ttxSettings: r,
                                gdprConsent: i,
                                referer: o
                            } = function(e, t) {
                                const n = R(),
                                    r = Object.assign({
                                        consentString: void 0,
                                        gdprApplies: !1
                                    }, t.gdprConsent);
                                return x.uniqueSiteIds = e.map((e => e.params.siteId)).filter(a.uniques), {
                                    ttxSettings: n,
                                    gdprConsent: r,
                                    referer: t.refererInfo ? .ref
                                }
                            }(e, t),
                            s = function(e, t) {
                                const n = t.map(O),
                                    r = e.enableSRAMode;
                                return function(e, t) {
                                    const n = {};
                                    return e.forEach((e => {
                                        const r = t(e);
                                        n[r] = n[r] || [], n[r].push(e)
                                    })), n
                                }(n, !0 === r ? w : $)
                            }(r, e),
                            d = [];
                        for (const e in s) d.push(q({
                            bidRequests: s[e],
                            gdprConsent: i,
                            referer: o,
                            ttxSettings: r,
                            convertedORTB: n
                        }));
                        return d
                    },
                    interpretResponse: function(e, t) {
                        const {
                            seatbid: n,
                            cur: r = b
                        } = e.body;
                        return (0, d.cy)(n) ? n.filter((e => (0, d.cy)(e.bid) && e.bid.length > 0)).reduce(((e, t) => e.concat(t.bid.map((e => function(e, t) {
                            const n = e.adomain ? .length,
                                r = {
                                    requestId: e.impid,
                                    cpm: e.price,
                                    width: e.w,
                                    height: e.h,
                                    ad: e.adm,
                                    ttl: e.ttl || A,
                                    creativeId: e.crid,
                                    mediaType: (0, s.A)(e, "ext.ttx.mediaType", c.D4),
                                    currency: t,
                                    netRevenue: !0
                                };
                            n && (r.meta = {
                                advertiserDomains: e.adomain
                            });
                            if (r.mediaType === c.G_) {
                                "xml" === (0, s.A)(e, "ext.ttx.vastType", "xml") ? r.vastXml = r.ad: r.vastUrl = r.ad
                            }
                            return r
                        }(e, r))))), []) : []
                    },
                    getUserSyncs: function(e, t, n, r, i) {
                        const o = e.iframeEnabled ? x.uniqueSiteIds.map((e => function(e) {
                            let {
                                siteId: t = "zzz000000000003zzz",
                                gdprConsent: n = {},
                                uspConsent: r,
                                gppConsent: i = {}
                            } = e;
                            const o = R().syncUrl || y,
                                {
                                    consentString: s,
                                    gdprApplies: a
                                } = n,
                                {
                                    gppString: d = "",
                                    applicableSections: c = []
                                } = i,
                                u = {
                                    type: "iframe",
                                    url: `${o}&id=${t}&gdpr_consent=${encodeURIComponent(s)}&us_privacy=${encodeURIComponent(r)}&gpp=${encodeURIComponent(d)}&gpp_sid=${encodeURIComponent(c.join(","))}`
                                };
                            "boolean" == typeof a && (u.url += `&gdpr=${Number(a)}`);
                            return u
                        }({
                            gdprConsent: n,
                            uspConsent: r,
                            gppConsent: i,
                            siteId: e
                        }))) : [];
                        return x.uniqueSiteIds = [], o
                    }
                };
                (0, i.a$)(_), (0, r.E)("33acrossBidAdapter")
            }
        },
        e => {
            e.O(0, [802, 8498, 3005, 4472, 2316, 8139, 5025, 7769, 1085], (() => {
                return t = 4271, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [4262], {
            5749: (e, o, r) => {
                var t = r(1748),
                    n = r(466),
                    s = r(2201),
                    a = r(2592),
                    p = r(1385),
                    i = r(1443),
                    d = r(736),
                    c = r(8074);
                const l = "33acrossId",
                    u = "https://lexicon.33across.com/v1/envelope",
                    g = "33acrossIdFp",
                    v = "33acrossIdTp",
                    f = "33acrossIdHm",
                    m = !0,
                    b = !0,
                    h = (0, i.vM)({
                        moduleType: d.fW,
                        moduleName: l
                    }),
                    S = {
                        domainOverride: (0, c.w)(h, l)
                    };

                function C(e) {
                    if (h.cookiesAreEnabled()) {
                        const o = new Date(0).toUTCString();
                        h.setCookie(e, "", o, "Lax", S.domainOverride())
                    }
                    h.removeDataFromLocalStorage(e)
                }

                function I(e, o) {
                    let r;
                    return o.find((o => (o === i.X0 ? r = h.getCookie(e) : o === i.qk && (r = h.getDataFromLocalStorage(e)), !!r))), r
                }

                function T(e, o) {
                    const [r, t, n] = e;
                    n ? C(r) : t && function(e, o, r) {
                        let {
                            enabledStorageTypes: t,
                            expires: n
                        } = r;
                        t.forEach((r => {
                            if (r === i.X0) {
                                const r = 864e5 * n,
                                    t = new Date(Date.now() + r);
                                h.setCookie(e, o, t.toUTCString(), "Lax", S.domainOverride())
                            } else r === i.qk && h.setDataInLocalStorage(e, o)
                        }))
                    }(r, t, o)
                }

                function D(e, o) {
                    let {
                        enabledStorageTypes: r,
                        expires: t,
                        ...n
                    } = o;
                    (function(e, o) {
                        let {
                            tp: r,
                            fp: t,
                            hem: n
                        } = e, {
                            storeFpid: s,
                            storeTpid: a,
                            envelopeAvailable: p
                        } = o;
                        const i = [];
                        return s && i.push([g, t, !t], [f, n, !p]), a && i.push([v, r, !r]), i
                    })(e, n).forEach((e => {
                        T(e, {
                            enabledStorageTypes: r,
                            expires: t
                        })
                    }))
                }
                const y = {
                    name: l,
                    gvlid: 58,
                    decode: e => ({
                        [l]: {
                            envelope: e
                        }
                    }),
                    getId(e) {
                        let {
                            params: o = {},
                            enabledStorageTypes: r = [],
                            storage: t = {}
                        } = e, {
                            gdpr: a
                        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                        if ("string" != typeof o.pid) return void(0, n.logError)(`${l}: Submodule requires a partner ID to be defined`);
                        if (!0 === a ? .gdprApplies) return void(0, n.logWarn)(`${l}: Submodule cannot be used where GDPR applies`);
                        const {
                            storeFpid: i = m,
                            storeTpid: d = b,
                            apiUrl: c = u,
                            pid: h,
                            hem: S
                        } = o, T = S || window._33across ? .hem ? .sha256;
                        return {
                            callback(e) {
                                (0, s.g4)(1e4)(c, {
                                    success(o) {
                                        let s = {};
                                        try {
                                            s = function(e) {
                                                return e.succeeded ? e.data.envelope ? {
                                                    envelope: e.data.envelope,
                                                    fp: e.data.fp,
                                                    tp: e.data.tp
                                                } : ((0, n.logMessage)(`${l}: No envelope was received`), {}) : ("Cookied User" == e.error ? (0, n.logMessage)(`${l}: Unsuccessful response`.concat(" ", e.error)) : (0, n.logError)(`${l}: Unsuccessful response`.concat(" ", e.error)), {})
                                            }(JSON.parse(o))
                                        } catch (e) {
                                            (0, n.logError)(`${l}: ID reading error:`, e)
                                        }
                                        s.envelope || ["", "_last", "_exp", "_cst"].forEach((e => {
                                            C(`${l}${e}`)
                                        })), D({
                                            fp: s.fp,
                                            tp: s.tp,
                                            hem: T
                                        }, {
                                            storeFpid: i,
                                            storeTpid: d,
                                            envelopeAvailable: !!s.envelope,
                                            enabledStorageTypes: r,
                                            expires: t.expires
                                        }), e(s.envelope)
                                    },
                                    error(o) {
                                        (0, n.logError)(`${l}: ID error response`, o), e()
                                    }
                                }, function(e, o, r) {
                                    let {
                                        pid: t,
                                        pubProvidedHem: n
                                    } = e;
                                    const s = p.t6.getConsentData(),
                                        a = p.et.getCoppa(),
                                        i = p.ad.getConsentData(),
                                        d = {
                                            pid: t,
                                            gdpr: 0,
                                            src: "pbjs",
                                            ver: "10.9.0",
                                            coppa: Number(a)
                                        };
                                    if (s && (d.us_privacy = s), i) {
                                        const {
                                            gppString: e = "",
                                            applicableSections: o = []
                                        } = i;
                                        d.gpp = e, d.gpp_sid = encodeURIComponent(o.join(","))
                                    }
                                    o ? .consentString && (d.gdpr_consent = o.consentString);
                                    const c = I(g, r);
                                    c && (d.fp = encodeURIComponent(c));
                                    const l = I(v, r);
                                    l && (d.tp = encodeURIComponent(l));
                                    const u = n || I(f, r);
                                    return u && (d.sha256 = encodeURIComponent(u)), d
                                }({
                                    pid: h,
                                    pubProvidedHem: T
                                }, a, r), {
                                    method: "GET",
                                    withCredentials: !0
                                })
                            }
                        }
                    },
                    domainOverride: S.domainOverride,
                    eids: {
                        "33acrossId": {
                            source: "33across.com",
                            atype: 1,
                            getValue: function(e) {
                                return e.envelope
                            }
                        }
                    }
                };
                (0, a.bz)("userId", y), (0, t.E)("33acrossIdSystem")
            }
        },
        e => {
            e.O(0, [2764, 802, 7769, 1085], (() => {
                return o = 5749, e(e.s = o);
                var o
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [5081], {
            6264: (e, n, t) => {
                var o = t(1748),
                    r = t(466),
                    s = t(6665),
                    a = t(3435),
                    c = t(1933),
                    i = t(1385),
                    p = t(2517),
                    d = t(8034),
                    l = t(3254),
                    g = t(3965);
                let u, f, C = {};
                const m = 2,
                    b = {
                        iab: function(e) {
                            return new Promise(((n, t) => {
                                const o = (0, l.c5)({
                                    apiName: "__tcfapi",
                                    apiVersion: m,
                                    apiArgs: ["command", "version", "callback", "parameter"]
                                });
                                o || t(new Error("TCF2 CMP not found.")), o.isDirect ? (0, r.logInfo)("Detected CMP API is directly accessible, calling it now...") : (0, r.logInfo)("Detected CMP is outside the current iframe where Prebid.js is located, calling it now..."), o({
                                    command: "addEventListener",
                                    callback: function(o, s) {
                                        if ((0, r.logInfo)("Received a response from CMP", o), s) {
                                            try {
                                                e(D(o))
                                            } catch (e) {}
                                            if (!1 === o.gdprApplies || "tcloaded" === o.eventStatus || "useractioncomplete" === o.eventStatus) try {
                                                i.mW.setConsentData(D(o)), n()
                                            } catch (e) {
                                                t(e)
                                            }
                                        } else t(Error("CMP unable to register callback function.  Please check CMP setup."))
                                    }
                                })
                            }))
                        }
                    };

                function D(e) {
                    if (function() {
                            const n = e && "boolean" == typeof e.gdprApplies ? e.gdprApplies : u,
                                t = e && e.tcString;
                            return !("boolean" == typeof n && (!0 !== n || t && (0, s.O8)(t)))
                        }()) throw Object.assign(new Error("CMP returned unexpected value during lookup process."), {
                        args: [e]
                    });
                    return v(e)
                }

                function v(e) {
                    const n = {
                        consentString: e ? e.tcString : void 0,
                        vendorData: e || void 0,
                        gdprApplies: e && "boolean" == typeof e.gdprApplies ? e.gdprApplies : u,
                        apiVersion: m
                    };
                    return e && e.addtlConsent && (0, s.O8)(e.addtlConsent) && (n.addtlConsent = e.addtlConsent), n
                }
                const P = (0, g.yq)({
                    namespace: "gdpr",
                    displayName: "TCF",
                    consentDataHandler: i.mW,
                    cmpHandlers: b,
                    parseConsentData: D,
                    getNullConsent: () => v(null)
                });
                c.$W.getConfig("consentManagement", (e => function(e) {
                    const n = e && (e.gdpr || e.usp || e.gpp ? e.gdpr : e);
                    return null != n ? .consentData ? .getTCData && (n.consentData = n.consentData.getTCData), u = !0 === n ? .defaultGdprScope, f = !!n ? .dsaPlatform, C = P({
                        gdpr: n
                    }), C.loadConsentData ? .() ? .catch ? .((() => null))
                }(e.consentManagement))), d.w.before((function(e, n) {
                    return e(n.then((e => {
                        const n = i.mW.getConsentData();
                        return n && ("boolean" == typeof n.gdprApplies && (0, a.J)(e, "regs.ext.gdpr", n.gdprApplies ? 1 : 0), (0, a.J)(e, "user.ext.consent", n.consentString)), f && (0, a.J)(e, "regs.ext.dsa.dsarequired", 3), e
                    })))
                })), (0, p.pS)({
                    type: p.S3,
                    name: "gdprAddtlConsent",
                    fn: function(e, n) {
                        const t = n.gdprConsent ? .addtlConsent;
                        t && "string" == typeof t && (0, a.J)(e, "user.ext.ConsentedProvidersSettings.consented_providers", t)
                    }
                }), (0, o.E)("consentManagementTcf")
            }
        },
        e => {
            e.O(0, [802, 7109, 10, 7769, 1085], (() => {
                return n = 6264, e(e.s = n);
                var n
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [8662], {
            4957: (n, t, e) => {
                var o = e(1748),
                    a = e(466),
                    s = e(6665),
                    i = e(3435),
                    c = e(1933),
                    r = e(8668),
                    u = e(1385),
                    l = e(7841),
                    g = e(2592),
                    f = e(8034),
                    d = e(3254);
                const p = "iab";
                let m, P, v = p,
                    S = 50,
                    b = !1;
                const D = {
                    iab: function(n) {
                        let {
                            onSuccess: t,
                            onError: e
                        } = n;
                        const o = function() {
                                const n = {};
                                return {
                                    consentDataCallback: (o, a) => {
                                        a && o.uspString && (n.usPrivacy = o.uspString), n.usPrivacy ? U(n, {
                                            onSuccess: t,
                                            onError: e
                                        }) : e("Unable to get USP consent string.")
                                    }
                                }
                            }(),
                            s = (0, d.c5)({
                                apiName: "__uspapi",
                                apiVersion: 1,
                                apiArgs: ["command", "version", "callback"]
                            });
                        if (!s) return e("USP CMP not found.");
                        s.isDirect ? (0, a.logInfo)("Detected USP CMP is directly accessible, calling it now...") : (0, a.logInfo)("Detected USP CMP is outside the current iframe where Prebid.js is located, calling it now...");
                        s({
                            command: "getUSPData",
                            callback: o.consentDataCallback
                        }), s({
                            command: "registerDeletion",
                            callback: (n, t) => (null == t || t) && r.Ay.callDataDeletionRequest(n)
                        }).catch((n => {
                            (0, a.logError)("Error invoking CMP `registerDeletion`:", n)
                        }))
                    },
                    static: function(n) {
                        let {
                            onSuccess: t,
                            onError: e
                        } = n;
                        U(m, {
                            onSuccess: t,
                            onError: e
                        })
                    }
                };

                function y(n) {
                    let t = null,
                        e = !1;

                    function o(o, a) {
                        if (null != t && clearTimeout(t), e = !0, u.t6.setConsentData(o), null != n) {
                            for (var s = arguments.length, i = new Array(s > 2 ? s - 2 : 0), c = 2; c < s; c++) i[c - 2] = arguments[c];
                            n(a, ...i)
                        }
                    }
                    if (!D[v]) return void o(null, `USP framework (${v}) is not a supported framework. Aborting consentManagement module and resuming auction.`);
                    const a = {
                        onSuccess: o,
                        onError: function(n) {
                            for (var t = arguments.length, e = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) e[a - 1] = arguments[a];
                            o(null, `${n} Resuming auction without consent data as per consentManagement config.`, ...e)
                        }
                    };
                    D[v](a), e || (0 === S ? U(void 0, a) : t = setTimeout(a.onError.bind(null, "USPAPI workflow exceeded timeout threshold."), S))
                }
                const h = (0, l.Ak)("usp", (function(n, t) {
                    var e = this;
                    b || w(), y((function(o) {
                        if (null != o) {
                            for (var s = arguments.length, i = new Array(s > 1 ? s - 1 : 0), c = 1; c < s; c++) i[c - 1] = arguments[c];
                            (0, a.logWarn)(o, ...i)
                        }
                        n.call(e, t)
                    }))
                }));

                function U(n, t) {
                    let {
                        onSuccess: e,
                        onError: o
                    } = t;
                    !n || !n.usPrivacy ? o("USPAPI returned unexpected value during lookup process.", n) : (! function(n) {
                        n && n.usPrivacy && (P = n.usPrivacy)
                    }(n), e(P))
                }

                function w() {
                    let n = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                    b || ((0, a.logInfo)("USPAPI consentManagement module has been activated" + (n ? "" : ` using default values (api: '${v}', timeout: ${S}ms)`)), b = !0, u.t6.enable()), y()
                }
                c.$W.getConfig("consentManagement", (n => function(n) {
                    (n = n && n.usp) && "object" == typeof n || (0, a.logWarn)("consentManagement.usp config not defined, using defaults"), n && (0, s.O8)(n.cmpApi) ? v = n.cmpApi : (v = p, (0, a.logInfo)(`consentManagement.usp config did not specify cmpApi. Using system default setting (${p}).`)), n && (0, s.Et)(n.timeout) ? S = n.timeout : (S = 50, (0, a.logInfo)("consentManagement.usp config did not specify timeout. Using system default setting (50).")), "static" === v && ((0, s.Qd)(n.consentData) && (0, s.Qd)(n.consentData.getUSPData) ? (n.consentData.getUSPData.uspString && (m = {
                        usPrivacy: n.consentData.getUSPData.uspString
                    }), S = 0) : (0, a.logError)("consentManagement config with cmpApi: 'static' did not specify consentData. No consents will be available to adapters.")), w(!0)
                }(n.consentManagement))), (0, g.Yn)("requestBids").before(h, 50), f.w.before((function(n, t) {
                    return n(t.then((n => {
                        const t = u.t6.getConsentData();
                        return t && (0, i.J)(n, "regs.ext.us_privacy", t), n
                    })))
                })), (0, o.E)("consentManagementUsp")
            }
        },
        n => {
            n.O(0, [7109, 802, 7769, 1085], (() => {
                return t = 4957, n(n.s = t);
                var t
            }));
            n.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [1829], {
            196: (e, t, i) => {
                var r = i(1748),
                    o = i(3435),
                    a = i(466),
                    n = i(6665),
                    s = i(8928),
                    d = i(3556),
                    p = i(9794),
                    l = i(1443),
                    c = i(867),
                    u = i(3448),
                    m = i(7464),
                    v = i(6220),
                    g = i(2201),
                    f = i(9201),
                    y = i(9547),
                    b = i(1933);
                const h = "criteo",
                    I = "https://grid-bidder.criteo.com/openrtb_2_5/pbjs/auction/request",
                    T = (0, l.vM)({
                        bidderCode: h
                    }),
                    k = "Criteo: ",
                    x = (0, y.FE)(),
                    C = "https://static.criteo.net/js/ld/publishertag.renderer.js",
                    S = "cto_optout",
                    E = "cto_bundle",
                    w = !0,
                    P = (0, f.A)({
                        context: {
                            netRevenue: !0,
                            ttl: 60
                        },
                        imp: function(e, t, i) {
                            const r = e(t, i),
                                a = t.params;
                            r.tagid = t.adUnitCode, (0, o.J)(r, "ext", { ...t.params.ext,
                                ...r.ext,
                                rwdd: r.rwdd,
                                floors: L(t),
                                bidder: {
                                    publishersubid: a ? .publisherSubId,
                                    zoneid: a ? .zoneId,
                                    uid: a ? .uid
                                }
                            }), delete r.rwdd, !i.fledgeEnabled && r.ext.igs ? .ae && delete r.ext.igs.ae;
                            if (J(t)) {
                                const e = t.params.video;
                                void 0 !== e && (0, o.J)(r, "video", { ...r.video,
                                    skip: r.video.skip || e.skip || 0,
                                    placement: r.video.placement || e.placement,
                                    minduration: r.video.minduration || e.minduration,
                                    playbackmethod: r.video.playbackmethod || e.playbackmethod,
                                    startdelay: r.video.startdelay || e.startdelay || 0
                                }), (0, o.J)(r, "video.ext", {
                                    context: t.mediaTypes.video.context,
                                    playersizes: $(t ? .mediaTypes ? .video ? .playerSize, z),
                                    plcmt: t.mediaTypes.video.plcmt,
                                    poddur: t.mediaTypes.video.adPodDurationSec,
                                    rqddurs: t.mediaTypes.video.durationRangeSec
                                })
                            }
                            if (r.native && void 0 !== r.native.request) {
                                const e = JSON.parse(r.native.request);
                                e.assets && (1 !== e.assets.length || Object.keys(e.assets[0]).length) || delete e.assets, (0, o.J)(r, "native.request_native", e), delete r.native.request
                            }
                            return r
                        },
                        request: function(e, t, i, r) {
                            let a = e(t, i, r);
                            void 0 !== r.publisherId && (void 0 !== a.app ? (0, o.J)(a, "app.publisher.id", r.publisherId) : (0, o.J)(a, "site.publisher.id", r.publisherId));
                            i && i.gdprConsent && (0, o.J)(a, "regs.ext.gdprversion", i.gdprConsent.apiVersion);
                            return a = x(a), a
                        },
                        bidResponse: function(e, t, i) {
                            i.mediaType = t ? .ext ? .mediatype, i.mediaType === p.s6 && void 0 !== t.adm_native && (t.adm = t.adm_native, delete t.adm_native);
                            const r = e(t, i),
                                {
                                    bidRequest: a
                                } = i;
                            r.currency = t ? .ext ? .cur, void 0 !== t ? .ext ? .meta && (0, o.J)(r, "meta", { ...r.meta,
                                ...t.ext.meta
                            });
                            void 0 !== t ? .ext ? .paf ? .content_id && (0, o.J)(r, "meta.paf.content_id", t.ext.paf.content_id);
                            r.mediaType === p.G_ && (r.vastUrl = t.ext ? .displayurl, a ? .mediaTypes ? .video ? .context === v.H6 && (r.renderer = function(e) {
                                if (void 0 === e.ext ? .videoPlayerConfig || void 0 === e.ext ? .videoPlayerType) return;
                                const t = {
                                        documentResolver: (e, t, i) => i ? ? t
                                    },
                                    i = (t, i) => {
                                        const r = {
                                                slotid: e.id,
                                                vastUrl: e.ext ? .displayurl,
                                                vastXml: e.adm,
                                                documentContext: i
                                            },
                                            o = e.ext.videoPlayerConfig;
                                        window.CriteoOutStream[e.ext.videoPlayerType].play(r, o)
                                    },
                                    r = m.A4.install({
                                        url: C,
                                        config: t
                                    });
                                return r.setRender(i), r
                            }(t)));
                            return r
                        },
                        response: function(e, t, i, r) {
                            const a = e(t, i, r),
                                n = i ? .ext ? .paf ? .transmission;
                            return a.bids.forEach((e => {
                                void 0 !== n && void 0 !== e ? .meta ? .paf ? .content_id ? (0, o.J)(e, "meta.paf.transmission", n) : delete e.meta.paf
                            })), a
                        }
                    });
                const q = {
                    code: h,
                    gvlid: 91,
                    supportedMediaTypes: [p.D4, p.G_, p.s6],
                    getUserSyncs: function(e, t, i, r) {
                        let o = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
                        const {
                            gppString: n = "",
                            applicableSections: s = []
                        } = o, d = (0, c.EN)(), p = "criteoPrebidAdapter";
                        if (e.iframeEnabled && (0, u.C)(i)) {
                            const l = [];
                            if (l.push(`origin=${p}`), l.push(`topUrl=${d.domain}`), i && (i.gdprApplies && l.push("gdpr=" + (1 == i.gdprApplies ? 1 : 0)), i.consentString && l.push(`gdpr_consent=${i.consentString}`)), r && l.push(`us_privacy=${r}`), l.push(`gpp=${n}`), Array.isArray(s))
                                for (const y of s) l.push(`gpp_sid=${y}`);
                            const m = Math.random().toString(),
                                v = {
                                    bundle: R(E),
                                    cw: T.cookiesAreEnabled(),
                                    lsw: T.localStorageIsEnabled(),
                                    optoutCookie: R(S),
                                    origin: p,
                                    requestId: m,
                                    tld: d.domain,
                                    topUrl: d.domain,
                                    version: "10.9.0".replace(/\./g, "_")
                                };

                            function g(e) {
                                if (!e.data || "https://gum.criteo.com" != e.origin) return;
                                if (e.data.requestId !== m) return;
                                window.removeEventListener("message", g, !0), e.stopImmediatePropagation();
                                const t = e.data;
                                t.optout ? (A(E), U(S, !0, 43200, d.domain)) : (t.bundle && U(E, t.bundle, 9360, d.domain), t ? .callbacks ? .forEach ? .(a.triggerPixel))
                            }
                            window.removeEventListener("message", g, !0), window.addEventListener("message", g, !0);
                            const f = JSON.stringify(v).replace(/"/g, "%22");
                            return [{
                                type: "iframe",
                                url: `https://gum.criteo.com/syncframe?${l.join("&")}#${f}`
                            }]
                        }
                        if (e.pixelEnabled && (0, u.C)(i)) {
                            const b = [];
                            if (b.push("profile=207"), i && (!0 === i.gdprApplies && b.push("gdprapplies=true"), i.consentString && b.push(`gdpr=${i.consentString}`)), r && b.push(`ccpa=${r}`), b.push(`gpp=${n}`), Array.isArray(s))
                                for (const h of s) b.push(`gpp_sid=${h}`);
                            return [{
                                type: "image",
                                url: `https://ssp-sync.criteo.com/user-sync/redirect?${b.join("&")}`
                            }]
                        }
                        return []
                    },
                    isBidRequestValid: e => !(!e || !e.params || !e.params.zoneId && !e.params.networkId) && !(J(e) && ! function(e) {
                        let t = !0;
                        return ["mimes", "playerSize", "maxduration", "protocols", "api", "skip", "placement", "playbackmethod"].forEach((function(i) {
                            "placement" === i ? void 0 === e ? .mediaTypes ? .video ? .[i] && void 0 === e ? .params ? .video ? .[i] && void 0 === e ? .mediaTypes ? .video ? .plcmt && void 0 === e ? .params ? .video ? .plcmt && (t = !1, (0, a.logError)("Criteo Bid Adapter: mediaTypes.video." + i + " or mediaTypes.video.plcmt is required")) : void 0 === e ? .mediaTypes ? .video ? .[i] && void 0 === e ? .params ? .video ? .[i] && (t = !1, (0, a.logError)("Criteo Bid Adapter: mediaTypes.video." + i + " is required"))
                        })), t
                    }(e)),
                    buildRequests: (e, t) => {
                        e.forEach((e => {
                            (function(e) {
                                return void 0 !== e ? .mediaTypes ? .native
                            })(e) && (function(e) {
                                return !(e.nativeParams && (e.nativeParams.image && !0 !== e.nativeParams.image.sendId || e.nativeParams.icon && !0 !== e.nativeParams.icon.sendId || e.nativeParams.clickUrl && !0 !== e.nativeParams.clickUrl.sendId || e.nativeParams.displayUrl && !0 !== e.nativeParams.displayUrl.sendId || e.nativeParams.privacyLink && !0 !== e.nativeParams.privacyLink.sendId || e.nativeParams.privacyIcon && !0 !== e.nativeParams.privacyIcon.sendId))
                            }(e) || (0, a.logWarn)(k + "all native assets containing URL should be sent as placeholders with sendId(icon, image, clickUrl, displayUrl, privacyLink, privacyIcon)"), null == e ? .nativeOrtbRequest ? .assets && ((0, a.logWarn)(k + "native asset requirements are missing"), (0, o.J)(e, "nativeOrtbRequest.assets", [{}])))
                        }));
                        const i = function(e, t) {
                                const i = (0, a.parseUrl)(t ? .refererInfo ? .topmostLocation).search;
                                return {
                                    url: t ? .refererInfo ? .page || "",
                                    debug: "1" === i.pbt_debug,
                                    noLog: "1" === i.pbt_nolog,
                                    fledgeEnabled: t.paapi ? .enabled,
                                    amp: e.some((e => "amp" === e.params.integrationMode)),
                                    networkId: e.find((e => e.params ? .networkId)) ? .params.networkId,
                                    publisherId: e.find((e => e.params ? .pubid)) ? .params.pubid
                                }
                            }(e, t),
                            r = function(e) {
                                let t = I;
                                t += "?profileId=207", t += "&av=" + String(37), t += "&wv=" + encodeURIComponent("10.9.0"), t += "&cb=" + String(Math.floor(99999999999 * Math.random())), T.localStorageIsEnabled() ? t += "&lsavail=1" : t += "&lsavail=0";
                                e.amp && (t += "&im=1");
                                e.debug && (t += "&debug=1");
                                e.noLog && (t += "&nolog=1");
                                const i = R(E);
                                i && (t += `&bundle=${i}`);
                                R(S) && (t += "&optout=1");
                                e.networkId && (t += "&networkId=" + e.networkId);
                                return t
                            }(i),
                            n = P.toORTB({
                                bidderRequest: t,
                                bidRequests: e,
                                context: i
                            });
                        if (n) return {
                            method: "POST",
                            url: r,
                            data: n,
                            bidRequests: e,
                            options: {
                                endpointCompression: _()
                            }
                        }
                    },
                    interpretResponse: (e, t) => {
                        if (void 0 === e ? .body) return [];
                        const i = P.fromORTB({
                                response: e.body,
                                request: t.data
                            }).bids || [],
                            r = e.body ? .ext ? .igi ? .filter((e => (0, n.cy)(e ? .igs))).flatMap((e => e.igs));
                        return r ? .length ? {
                            bids: i,
                            paapi: r
                        } : i
                    },
                    onDataDeletionRequest: e => {
                        const t = R(E);
                        t && (A(E), (0, g.RD)("https://privacy.criteo.com/api/privacy/datadeletionrequest", null, JSON.stringify({
                            publisherUserId: t
                        }), {
                            contentType: "application/json",
                            method: "POST"
                        }))
                    }
                };

                function _() {
                    try {
                        const e = (0, s.A)(b.$W.getBidderConfig(), "criteo.gzipEnabled");
                        if (void 0 !== e) {
                            const t = String(e).toLowerCase().trim();
                            if ("true" === t || "false" === t) {
                                const e = "true" === t;
                                return (0, a.logInfo)("Criteo: Using bidder-specific gzipEnabled setting:", e), e
                            }(0, a.logWarn)("Criteo: Invalid gzipEnabled value in bidder config:", e)
                        }
                    } catch (e) {
                        (0, a.logWarn)("Criteo: Error accessing bidder config:", e)
                    }
                    return (0, a.logInfo)("Criteo: Using default gzipEnabled setting:", w), w
                }

                function R(e) {
                    const t = T.getCookie(e),
                        i = T.getDataFromLocalStorage(e);
                    return t || i || void 0
                }

                function U(e, t, i, r) {
                    const o = new Date;
                    o.setTime(o.getTime() + 60 * i * 60 * 1e3);
                    const a = `expires=${o.toUTCString()}`,
                        n = r.split(".");
                    for (let i = 0; i < n.length; ++i) {
                        const r = n.slice(n.length - i - 1, n.length).join(".");
                        try {
                            T.setCookie(e, t, a, null, "." + r);
                            const i = T.getCookie(e);
                            if (i && i === t) break
                        } catch (e) {}
                    }
                    T.setDataInLocalStorage(e, t)
                }

                function A(e) {
                    T.setCookie(e, "", 0), T.removeDataFromLocalStorage(e)
                }

                function $(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
                    return null == e ? [] : Array.isArray(e[0]) ? e.map((e => t(e))) : [t(e)]
                }

                function z(e) {
                    return e[0] + "x" + e[1]
                }

                function J(e) {
                    return void 0 !== e ? .mediaTypes ? .video
                }

                function L(e) {
                    try {
                        const t = {},
                            i = function(e) {
                                if (e.getFloor) return e.getFloor;
                                if (e.params.bidFloor && e.params.bidFloorCur) try {
                                    const t = parseFloat(e.params.bidFloor);
                                    return () => ({
                                        currency: e.params.bidFloorCur,
                                        floor: t
                                    })
                                } catch {}
                            }(e);
                        if (i) {
                            if (e.mediaTypes ? .banner) {
                                t.banner = {};
                                $(e ? .mediaTypes ? .banner ? .sizes).forEach((r => {
                                    t.banner[z(r).toString()] = i.call(e, {
                                        size: r,
                                        mediaType: p.D4
                                    })
                                }))
                            }
                            if (e.mediaTypes ? .video) {
                                t.video = {};
                                $(e ? .mediaTypes ? .video ? .playerSize).forEach((r => {
                                    t.video[z(r).toString()] = i.call(e, {
                                        size: r,
                                        mediaType: p.G_
                                    })
                                }))
                            }
                            return e.mediaTypes ? .native && (t.native = {}, t.native["*"] = i.call(e, {
                                size: "*",
                                mediaType: p.s6
                            })), t
                        }
                    } catch (e) {
                        (0, a.logError)("Could not parse floors from Prebid: " + e)
                    }
                }(0, d.a$)(q), (0, r.E)("criteoBidAdapter")
            }
        },
        e => {
            e.O(0, [802, 8498, 5889, 7769, 1085], (() => {
                return t = 196, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [931], {
            6938: (e, t, o) => {
                var n = o(1748),
                    r = o(466),
                    i = o(2201),
                    a = o(867),
                    c = o(2592),
                    s = o(1443),
                    d = o(736),
                    l = o(1385);
                const p = "criteo",
                    g = (0, s.vM)({
                        moduleType: d.fW,
                        moduleName: p
                    }),
                    u = "cto_bidid",
                    m = "cto_bundle",
                    b = "html5",
                    I = "cookie",
                    y = new Date(0).toString(),
                    f = new Date((0, r.timestamp)() + 33696e6).toString();

                function S(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                    const o = (0, r.parseUrl)(e, {
                        noDecodeWholeURL: !0
                    });
                    return t ? `${o.hostname}` : `${o.protocol}://${o.hostname}${o.port?":"+o.port:""}/`
                }

                function h(e, t) {
                    return e ? .storage ? .type === b ? g.getDataFromLocalStorage(t) : e ? .storage ? .type === I ? g.getCookie(t) : g.getCookie(t) || g.getDataFromLocalStorage(t)
                }

                function C(e, t, o, n) {
                    t && o && (e ? .storage ? .type === b ? g.setDataInLocalStorage(t, o) : (e ? .storage ? .type === I || g.setDataInLocalStorage(t, o), U(t, o, f, n, !0)))
                }

                function U(e, t, o, n, r) {
                    const i = n.split(".");
                    for (let n = 0; n < i.length; ++n) {
                        const a = i.slice(i.length - n - 1, i.length).join(".");
                        try {
                            if (g.setCookie(e, t, o, null, "." + a), r) {
                                const o = g.getCookie(e);
                                if (o && o === t) break
                            }
                        } catch (e) {}
                    }
                }

                function v(e, t, o) {
                    const n = (void 0 === e ? .storage ? .type || e ? .storage ? .type === I) && g.cookiesAreEnabled(),
                        c = (void 0 === e ? .storage ? .type || e ? .storage ? .type === b) && g.localStorageIsEnabled(),
                        s = S((0, a.EN)().page),
                        d = S(document.location.href, !0),
                        p = "undefined" != typeof criteo_pubtag,
                        f = function(e, t, o, n, r, i, a) {
                            let c = "https://gum.criteo.com/sid/json?origin=prebid" + (e ? "&topUrl=" + encodeURIComponent(e) : "") + (t ? "&domain=" + encodeURIComponent(t) : "") + (o ? "&bundle=" + encodeURIComponent(o) : "") + (n ? "&info=" + encodeURIComponent(n) : "") + (r ? "&cw=1" : "") + (a ? "&pbt=1" : "") + (i ? "&lsw=1" : "");
                            const s = l.t6.getConsentData();
                            s && (c += `&us_privacy=${encodeURIComponent(s)}`);
                            const d = l.mW.getConsentData();
                            d && (c = c + "" + (d.consentString ? "&gdprString=" + encodeURIComponent(d.consentString) : ""), c = c + "&gdpr=" + (!0 === d.gdprApplies ? 1 : 0));
                            const p = l.ad.getConsentData();
                            return p && (c = c + "" + (p.gppString ? "&gpp=" + encodeURIComponent(p.gppString) : ""), c = c + "" + (p.applicableSections ? "&gpp_sid=" + encodeURIComponent(p.applicableSections) : "")), c
                        }(s, d, t.bundle, t.dnaBundle, n, c, p),
                        h = {
                            success: t => {
                                const n = JSON.parse(t);
                                if (n.pixels && n.pixels.forEach((t => function(e, t, o) {
                                        o.writeBundleInStorage && o.bundlePropertyName && o.storageKeyName ? (0, i.RD)(o.pixelUrl, {
                                            success: n => {
                                                if (n) {
                                                    const r = JSON.parse(n);
                                                    r && r[o.bundlePropertyName] && C(e, o.storageKeyName, r[o.bundlePropertyName], t)
                                                }
                                            },
                                            error: e => {
                                                (0, r.logError)("criteoIdSystem: unable to sync user id", e)
                                            }
                                        }, void 0, {
                                            method: "GET",
                                            withCredentials: !0
                                        }) : (0, r.triggerPixel)(o.pixelUrl)
                                    }(e, d, t))), n.acwsUrl) {
                                    ("string" == typeof n.acwsUrl ? [n.acwsUrl] : n.acwsUrl).forEach((e => (0, r.triggerPixel)(e)))
                                } else n.bundle && C(e, m, n.bundle, d);
                                if (n.bidId) {
                                    C(e, u, n.bidId, d);
                                    const t = {
                                        criteoId: n.bidId
                                    };
                                    o(t)
                                } else U(a = u, "", y, d, !0), g.removeDataFromLocalStorage(a), o();
                                var a
                            },
                            error: e => {
                                (0, r.logError)("criteoIdSystem: unable to sync user id", e), o()
                            }
                        };
                    (0, i.RD)(f, h, void 0, {
                        method: "GET",
                        contentType: "application/json",
                        withCredentials: !0
                    })
                }
                const D = {
                    name: p,
                    gvlid: 91,
                    decode: e => e,
                    getId(e) {
                        const t = function(e) {
                            return {
                                bundle: h(e, m),
                                dnaBundle: h(e, "cto_dna_bundle"),
                                bidId: h(e, u)
                            }
                        }(e);
                        return {
                            id: t.bidId ? {
                                criteoId: t.bidId
                            } : void 0,
                            callback: o => v(e, t, o)
                        }
                    },
                    eids: {
                        criteoId: {
                            source: "criteo.com",
                            atype: 1
                        }
                    }
                };
                (0, c.bz)("userId", D), (0, n.E)("criteoIdSystem")
            }
        },
        e => {
            e.O(0, [802, 7769, 1085], (() => {
                return t = 6938, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [5538], {
            6081: (e, t, r) => {
                var d = r(1748),
                    i = r(9201),
                    s = r(4603),
                    o = r(3556),
                    a = r(1933),
                    p = r(9794),
                    n = r(7464),
                    u = r(1443),
                    b = r(3435),
                    l = r(466),
                    m = r(8928);
                const c = "equativ",
                    h = "Equativ:";
                let f = [],
                    v = {},
                    g = 0,
                    y = {};

                function q(e) {
                    return !(e.mediaTypes.video && "{}" === JSON.stringify(e.mediaTypes.video) || e.mediaTypes.native && "{}" === JSON.stringify(e.mediaTypes.native))
                }
                const I = (0, u.vM)({
                        bidderCode: c
                    }),
                    x = {
                        code: c,
                        gvlid: 45,
                        supportedMediaTypes: [p.D4, p.G_, p.s6],
                        buildRequests: (e, t) => {
                            if (0 === e.filter(q).length) return void(0, l.logError)(`${h} No useful bid requests to process. No requests will be sent.`, e);
                            const r = [];
                            return e.forEach((e => {
                                const d = A.toORTB({
                                    bidRequests: [e],
                                    bidderRequest: t
                                });
                                r.push({
                                    data: d,
                                    method: "POST",
                                    url: "https://ssb-global.smartadserver.com/api/bid?callerId=169"
                                })
                            })), r
                        },
                        interpretResponse: (e, t) => (t.data ? .imp ? .length && t.data.imp.forEach((e => {
                            e.id = v[e.id]
                        })), e.body ? .seatbid ? .length && e.body.seatbid.filter((e => e ? .bid ? .length)).forEach((e => e.bid.forEach((e => {
                            e.impid = v[e.impid], (0, m.A)(e, "ext.feedback_token") && (y[e.impid] = e.ext.feedback_token), e.ttl = "number" == typeof e.exp && e.exp > 0 ? e.exp : 300
                        })))), A.fromORTB({
                            request: t.data,
                            response: e.body
                        })),
                        isBidRequestValid: e => !!((0, m.A)(e, "params.networkId") || (0, m.A)(e, "ortb2.site.publisher.id") || (0, m.A)(e, "ortb2.app.publisher.id") || (0, m.A)(e, "ortb2.dooh.publisher.id")),
                        getUserSyncs: (e, t, r) => (0, s.Wz)(e, t, r, g, I)
                    },
                    A = (0, i.A)({
                        context: {
                            netRevenue: !0,
                            ttl: 300
                        },
                        bidResponse(e, t, r) {
                            const {
                                bidRequest: d
                            } = r, i = e(t, r);
                            if (i.mediaType === p.G_ && "outstream" === d.mediaTypes.video.context) {
                                const e = n.A4.install({
                                    adUnitCode: d.adUnitCode,
                                    id: d.bidId,
                                    url: "https://apps.sascdn.com/diff/video-outstream/equativ-video-outstream.js"
                                });
                                e.setRender((e => {
                                    e.renderer.push((() => {
                                        window.EquativVideoOutstream.renderAd({
                                            slotId: e.adUnitCode,
                                            vast: e.vastUrl || e.vastXml
                                        })
                                    }))
                                })), i.renderer = e
                            }
                            return i
                        },
                        imp(e, t, r) {
                            const d = e(t, r),
                                {
                                    siteId: i,
                                    pageId: s,
                                    formatId: o
                                } = t.params;
                            delete d.dt, d.secure = 1, d.tagid = t.adUnitCode, !(0, m.A)(t, "ortb2Imp.rwdd") && (0, m.A)(t, "mediaTypes.video.ext.rewarded") && (0, l.mergeDeep)(d, {
                                rwdd: t.mediaTypes.video.ext.rewarded
                            });
                            const a = { ...i && {
                                    siteId: i
                                },
                                ...s && {
                                    pageId: s
                                },
                                ...o && {
                                    formatId: o
                                }
                            };
                            return Object.keys(a).length && (0, l.mergeDeep)(d.ext, {
                                bidder: a
                            }), d
                        },
                        request(e, t, r, d) {
                            const i = d.bidRequests[0],
                                o = a.$W.getConfig("currency.adServerCurrency") || "USD";
                            let p = e((0, s.Fd)(t, i, o, v, "eqtv"), r, d),
                                n = ["ortb2.site.publisher", "ortb2.app.publisher", "ortb2.dooh.publisher"].find((e => (0, m.A)(i, e))) || "ortb2.site.publisher";
                            g = (0, m.A)(i, n + ".id") || i.params.networkId, (0, b.J)(p, n.replace("ortb2.", "") + ".id", g), [{
                                path: "mediaTypes.video",
                                props: ["mimes", "placement"]
                            }, {
                                path: "ortb2Imp.audio",
                                props: ["mimes"]
                            }, {
                                path: "mediaTypes.native.ortb",
                                props: ["privacy", "plcmttype", "eventtrackers"]
                            }].forEach((e => {
                                let {
                                    path: t,
                                    props: r
                                } = e;
                                (0, m.A)(i, t) && r.forEach((e => {
                                    (0, m.A)(i, `${t}.${e}`) || (0, l.logWarn)(`${h} Property "${t}.${e}" is missing from request. Request will proceed, but the use of "${e}" is strongly encouraged.`, i)
                                }))
                            }));
                            const u = I.getDataFromLocalStorage(s.mN);
                            return u && (0, b.J)(p, "user.buyeruid", u), (0, b.J)(p, "ext.equativprebidjsversion", "10.9.0"), p = function(e) {
                                return e ? .ext ? .prebid ? .previousauctioninfo && (e.ext.prebid.previousauctioninfo.forEach((e => {
                                    y[e ? .bidId] && (f.push({
                                        feedback_token: y[e.bidId],
                                        loss: e.bidderCpm == e.highestBidCpm ? 0 : 102,
                                        price: e.highestBidCpm
                                    }), delete y[e.bidId])
                                })), delete e.ext.prebid), f.length && ((0, b.J)(e, "ext.bid_feedback", f[0]), f.shift()), e
                            }(p), p
                        }
                    });
                (0, o.a$)(x), (0, d.E)("equativBidAdapter")
            }
        },
        e => {
            e.O(0, [802, 8498, 4577, 467, 7769, 1085], (() => {
                return t = 6081, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [6047], {
            838: (e, n, t) => {
                var r = t(1748),
                    o = t(6665),
                    i = t(3435),
                    s = t(8928),
                    d = t(3556),
                    a = t(9794),
                    p = t(9201),
                    c = t(9547),
                    l = t(5767);
                const u = (0, c.FE)(),
                    m = "USD",
                    b = "POST",
                    g = "text/plain",
                    f = (0, p.A)({
                        context: {
                            netRevenue: !0,
                            ttl: 3600,
                            currency: m
                        },
                        imp: function(e, n, t) {
                            const r = e(n, t),
                                s = n.params;
                            r.tagid = n.adUnitCode;
                            let d = {};
                            (0, o.fp)(n.getFloor) && (d = n.getFloor({
                                currency: m,
                                size: "*",
                                mediaType: "*"
                            }));
                            !r.bidfloor && n.params.bidfloor && (r.bidfloor = n.params.bidfloor, r.bidfloorcur = m);
                            return (0, i.J)(r, "ext", { ...r.ext,
                                params: n.params,
                                bidder: {
                                    plc: s ? .plc
                                },
                                moduleFloors: d
                            }), r.secure = Number("https:" === window.location.protocol), r
                        },
                        request: function(e, n, t, r) {
                            let o = e(n, t, r);
                            return (0, i.J)(o, "ext.prebid.channel.name", "pbjs_InMobi"), (0, i.J)(o, "ext.prebid.channel.pbjsversion", "10.9.0"), (0, i.J)(o, "ext.prebid.channel.adapterversion", 1), o = u(o), o
                        },
                        bidResponse: function(e, n, t) {
                            if (t.mtype = (0, s.A)(n, "mtype"), 4 === t.mtype) {
                                const e = JSON.parse(n.adm);
                                n.adm = JSON.stringify(e.native)
                            }
                            const r = e(n, t);
                            void 0 !== (0, s.A)(n, "ext") && (0, i.J)(r, "meta", { ...r.meta,
                                ...n.ext
                            });
                            return r
                        },
                        response: function(e, n, t, r) {
                            const o = e(n, t, r);
                            return o
                        }
                    });
                const y = {
                    code: "inmobi",
                    gvlid: 333,
                    supportedMediaTypes: [a.D4, a.G_, a.s6],
                    getUserSyncs: (e, n, t, r, o) => {
                        const i = [];
                        if (!e.iframeEnabled && !e.pixelEnabled) return i;
                        const d = e.iframeEnabled ? "iframe" : "image";
                        let a = "";
                        return t && (a = (0, l.v)(a, "gdpr", t.gdprApplies ? 1 : 0)), t && "string" == typeof t.consentString && (a = (0, l.v)(a, "gdpr_consent", t.consentString)), r && (a = (0, l.v)(a, "us_privacy", r)), o ? .gppString && o ? .applicableSections ? .length && (a = (0, l.v)(a, "gpp", o.gppString), a = (0, l.v)(a, "gpp_sid", o ? .applicableSections ? .join(","))), "&" === a.slice(-1) && (a = a.slice(0, -1)), "iframe" !== d && n && 0 !== n.length ? (n.forEach((e => {
                            const n = (0, s.A)(e, "body.ext.prebidjs.urls");
                            n && n.forEach((e => {
                                let n = e.url;
                                a && (n = n + (-1 === n.indexOf("?") ? "?" : "&") + a), i.push({
                                    type: d,
                                    url: n
                                })
                            }))
                        })), i) : [{
                            type: d,
                            url: "https://sync.inmobi.com/prebidjs?" + a
                        }]
                    },
                    isBidRequestValid: e => !!(e && e.params && e.params.plc),
                    buildRequests: (e, n) => {
                        const t = f.toORTB({
                            bidderRequest: n,
                            bidRequests: e
                        });
                        if (t) {
                            return {
                                method: b,
                                url: "https://api.w.inmobi.com/openrtb/bidder/prebidjs",
                                data: t,
                                options: {
                                    contentType: g,
                                    crossOrigin: !0,
                                    withCredentials: !0
                                }
                            }
                        }
                    },
                    interpretResponse: (e, n) => {
                        if (void 0 === e ? .body) return [];
                        return f.fromORTB({
                            response: e.body,
                            request: n.data
                        }).bids || []
                    },
                    onTimeout: e => {
                        h("onTimeout", e)
                    },
                    onSetTargeting: e => {
                        h("onSetTargeting", e ? .meta)
                    },
                    onAdRenderSucceeded: e => {
                        h("onAdRenderSucceeded", e ? .meta)
                    },
                    onBidderError: e => {
                        h("onBidderError", e)
                    },
                    onBidWon: e => {
                        h("onBidWon", e ? .meta)
                    }
                };

                function h(e, n) {
                    if (!n) return;
                    if (["onBidWon", "onAdRenderSucceeded", "onSetTargeting"].includes(e) && 0 == n.loggingPercentage) return;
                    const t = JSON.stringify({
                        domain: location.hostname,
                        eventPayload: n
                    });
                    fetch(`https://sync.inmobi.com/report/${e}`, {
                        body: t,
                        keepalive: !0,
                        credentials: "include",
                        method: b,
                        headers: {
                            "Content-Type": g
                        }
                    }).catch((e => {}))
                }(0, d.a$)(y), (0, r.E)("inmobiBidAdapter")
            }
        },
        e => {
            e.O(0, [802, 8498, 4577, 5889, 7769, 1085], (() => {
                return n = 838, e(e.s = n);
                var n
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [3170], {
            73: (e, t, i) => {
                var r = i(1748),
                    n = i(8928),
                    o = i(466),
                    a = i(6665),
                    s = i(3435),
                    d = i(9794),
                    p = i(1933),
                    c = i(1443),
                    l = i(3556),
                    u = i(6220),
                    f = i(7464),
                    m = i(2819);
                const g = {};

                function x(e) {
                    if (g[e]) return g[e];
                    const t = document.getElementById(e) ? e : (0, m.p)(e).divId;
                    return g[e] = t, t
                }
                const b = "ix",
                    h = [d.D4, d.G_, d.s6],
                    y = 50,
                    v = [144, 144],
                    I = {
                        JPY: 1
                    },
                    A = {
                        PBJS: "p",
                        IX: "x"
                    },
                    w = {
                        SITE: ["id", "name", "domain", "cat", "sectioncat", "pagecat", "page", "ref", "search", "mobile", "privacypolicy", "publisher", "content", "keywords", "ext"],
                        USER: ["id", "buyeruid", "yob", "gender", "keywords", "customdata", "geo", "data", "ext"]
                    },
                    C = {
                        "liveramp.com": "idl",
                        "netid.de": "NETID",
                        "neustar.biz": "fabrickId",
                        "zeotap.com": "zeotapIdPlus",
                        "uidapi.com": "UID2",
                        "adserver.org": "TDID"
                    },
                    O = ["mimes", "minduration", "maxduration"],
                    U = ["mimes", "minduration", "maxduration", "protocols", "protocol", "startdelay", "placement", "linearity", "skip", "skipmin", "skipafter", "sequence", "battr", "maxextended", "minbitrate", "maxbitrate", "boxingallowed", "playbackmethod", "playbackend", "delivery", "pos", "companionad", "api", "companiontype", "ext", "playerSize", "w", "h", "plcmt"],
                    S = `${b}_features`,
                    E = (0, c.vM)({
                        bidderCode: b
                    }),
                    T = {
                        REQUESTED_FEATURE_TOGGLES: ["pbjs_enable_multiformat", "pbjs_allow_all_eids"],
                        featureToggles: {},
                        isFeatureEnabled: function(e) {
                            return (0, n.A)(this.featureToggles, `features.${e}.activated`, !1)
                        },
                        getFeatureToggles: function() {
                            if (E.localStorageIsEnabled()) {
                                const e = (0, o.safeJSONParse)(E.getDataFromLocalStorage(S));
                                (0, n.A)(e, "expiry") && e.expiry >= (new Date).getTime() ? this.featureToggles = e : this.clearFeatureToggles()
                            }
                        },
                        setFeatureToggles: function(e) {
                            const t = e.body,
                                i = new Date,
                                r = (0, n.A)(t, "ext.features");
                            r && (this.featureToggles = {
                                expiry: i.setHours(i.getHours() + 1),
                                features: r
                            }, E.localStorageIsEnabled() && E.setDataInLocalStorage(S, JSON.stringify(this.featureToggles)))
                        },
                        clearFeatureToggles: function() {
                            this.featureToggles = {}, E.localStorageIsEnabled() && E.removeDataFromLocalStorage(S)
                        }
                    };
                let D = 0,
                    P = "",
                    _ = "",
                    J = !1;
                const k = 2;

                function F(e) {
                    const t = j(e, d.G_),
                        i = (0, n.A)(e, "mediaTypes.video"),
                        r = (0, n.A)(e, "params.video");
                    if (W(i, r).length) return {};
                    t.video = r ? (0, a.Go)(e.params.video) : {};
                    const p = (0, n.A)(e, "ortb2Imp.ext.tid");
                    p && (0, s.J)(t, "ext.tid", p),
                        function(e, t) {
                            if ((0, n.A)(t, "mediaTypes.video.context") === u.H6) {
                                let i = (0, n.A)(t, "mediaTypes.video.renderer");
                                if (i || (i = (0, n.A)(t, "renderer")), (0, n.A)(t, "ortb2.source.ext.schain", !1)) e.displaymanager = "pbjs_wrapper";
                                else if (i && "object" == typeof i) {
                                    if (void 0 !== i.url) {
                                        let t = "";
                                        try {
                                            t = new URL(i.url).hostname
                                        } catch {
                                            return
                                        }
                                        t.includes("js-sec.indexww") ? e.displaymanager = "ix" : e.displaymanager = i.url
                                    }
                                } else e.displaymanager = "ix"
                            }
                        }(t, e), M(t, e);
                    for (const e in i) - 1 === U.indexOf(e) || t.video.hasOwnProperty(e) || (t.video[e] = i[e]);
                    if (t.video.minduration > t.video.maxduration) return (0, o.logError)(`IX Bid Adapter: video minduration [${t.video.minduration}] cannot be greater than video maxduration [${t.video.maxduration}]`), {};
                    const c = r && r.context || i && i.context;
                    if (function(e) {
                            e.video.hasOwnProperty("plcmt") && (!(0, a.Fq)(e.video.plcmt) || e.video.plcmt < 1 || e.video.plcmt > 4) && ((0, o.logWarn)(`IX Bid Adapter: video.plcmt [${e.video.plcmt}] must be an integer between 1-4 inclusive`), delete e.video.plcmt)
                        }(t), c && !t.video.hasOwnProperty("placement") && (c === u.mn ? t.video.placement = 1 : c === u.H6 ? (0, n.A)(r, "playerConfig.floatOnScroll") ? t.video.placement = 5 : (t.video.placement = 3, J = !0) : (0, o.logWarn)(`IX Bid Adapter: Video context '${c}' is not supported`)), !t.video.w || !t.video.h) {
                        const i = X((0, n.A)(t, "video.playerSize")) || X((0, n.A)(e, "params.size"));
                        if (!i) return (0, o.logWarn)("IX Bid Adapter: Video size is missing in [mediaTypes.video]"), {};
                        t.video.w = i[0], t.video.h = i[1]
                    }
                    return B(e, t, d.G_), t
                }

                function j(e, t) {
                    const i = {};
                    if (i.id = e.bidId, ne() && (0, n.A)(e, "params.externalId") && (0, s.J)(i, "ext.externalID", e.params.externalId), (0, n.A)(e, `params.${t}.siteId`) && !isNaN(Number(e.params[t].siteId))) switch (t) {
                        case d.D4:
                            (0, s.J)(i, "ext.siteID", e.params.banner.siteId.toString());
                            break;
                        case d.G_:
                            (0, s.J)(i, "ext.siteID", e.params.video.siteId.toString());
                            break;
                        case d.s6:
                            (0, s.J)(i, "ext.siteID", e.params.native.siteId.toString())
                    } else e.params.siteId && (0, s.J)(i, "ext.siteID", e.params.siteId.toString());
                    return !e.params.hasOwnProperty("id") || "string" != typeof e.params.id && "number" != typeof e.params.id || (0, s.J)(i, "ext.sid", String(e.params.id)), i
                }

                function B(e, t, i) {
                    let r = null,
                        n = null;
                    if (e.params.bidFloor && e.params.bidFloorCur && (r = {
                            floor: e.params.bidFloor,
                            currency: e.params.bidFloorCur
                        }), (0, a.fp)(e.getFloor)) {
                        let r = "*",
                            a = "*";
                        if (i && (0, o.contains)(h, i)) {
                            const {
                                w: e,
                                h: n
                            } = t[i];
                            r = i, a = [e, n]
                        }
                        try {
                            n = e.getFloor({
                                mediaType: r,
                                size: a
                            })
                        } catch (e) {
                            (0, o.logWarn)("priceFloors module call getFloor failed, error : ", e)
                        }
                    }
                    let p = !1;
                    n ? (t.bidfloor = n.floor, t.bidfloorcur = n.currency, (0, s.J)(t, "ext.fl", A.PBJS), p = !0) : r && (t.bidfloor = r.floor, t.bidfloorcur = r.currency, (0, s.J)(t, "ext.fl", A.IX), p = !0), p && (i == d.D4 ? ((0, s.J)(t, "banner.ext.bidfloor", t.bidfloor), (0, s.J)(t, "banner.ext.fl", t.ext.fl)) : i == d.G_ ? ((0, s.J)(t, "video.ext.bidfloor", t.bidfloor), (0, s.J)(t, "video.ext.fl", t.ext.fl)) : ((0, s.J)(t, "native.ext.bidfloor", t.bidfloor), (0, s.J)(t, "native.ext.fl", t.ext.fl)))
                }

                function z(e, t, i) {
                    const r = {},
                        s = !(!(0, n.A)(e, "exp") || !(0, a.Fq)(e.exp)),
                        p = (0, n.A)(e, "dealid") || (0, n.A)(e, "ext.dealid");
                    I.hasOwnProperty(t) ? r.cpm = e.price / I[t] : r.cpm = e.price / 100, r.requestId = e.impid, p && (r.dealId = p), r.netRevenue = true, r.currency = t, r.creativeId = e.hasOwnProperty("crid") ? e.crid : "-", e.mtype != k || (!e.ext || e.ext.vasturl) && e.ext ? e.ext && e.ext.vasturl && (r.vastUrl = e.ext.vasturl) : r.vastXml = e.adm;
                    let c = null;
                    if ("string" == typeof e.adm && "{" === e.adm[0] && "}" === e.adm[e.adm.length - 1]) try {
                        c = JSON.parse(e.adm)
                    } catch (e) {
                        (0, o.logWarn)("adm looks like JSON but failed to parse: ", e)
                    }
                    return e.ext && e.ext.vasturl || e.mtype == k ? (r.width = i.video.w, r.height = i.video.h, r.mediaType = d.G_, r.mediaTypes = i.mediaTypes, r.ttl = s ? e.exp : 3600) : c && c.native ? (r.native = {
                        ortb: c.native
                    }, r.width = e.w ? e.w : 1, r.height = e.h ? e.h : 1, r.mediaType = d.s6, r.ttl = s ? e.exp : 3600) : (r.ad = e.adm, r.width = e.w, r.height = e.h, r.mediaType = d.D4, r.ttl = s ? e.exp : 300), r.meta = {}, r.meta.networkId = (0, n.A)(e, "ext.dspid"), r.meta.brandId = (0, n.A)(e, "ext.advbrandid"), r.meta.brandName = (0, n.A)(e, "ext.advbrand"), e.adomain && e.adomain.length > 0 && (r.meta.advertiserDomains = e.adomain), e.ext ? .dsa && (r.meta.dsa = e.ext.dsa), e.ext ? .ibv && (r.ext = r.ext || {}, r.ext.ibv = e.ext.ibv), r
                }

                function R(e) {
                    return Array.isArray(e) && 2 === e.length && (0, a.Fq)(e[0]) && (0, a.Fq)(e[1])
                }

                function $() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                    if (R(e)) return e[0] === t[0] && e[1] === t[1];
                    for (let i = 0; i < e.length; i++)
                        if (e[i][0] === t[0] && e[i][1] === t[1]) return !0;
                    return !1
                }

                function W(e, t) {
                    const i = [];
                    e || (0, o.logWarn)("IX Bid Adapter: mediaTypes.video is the preferred location for video params in ad unit");
                    for (const r of O) {
                        const n = e && e.hasOwnProperty(r),
                            o = t && t.hasOwnProperty(r);
                        n || o || i.push(`IX Bid Adapter: ${r} is not included in either the adunit or params level`)
                    }
                    const r = e && e.hasOwnProperty("protocol"),
                        n = e && e.hasOwnProperty("protocols"),
                        a = t && t.hasOwnProperty("protocol"),
                        s = t && t.hasOwnProperty("protocols");
                    return r || n || a || s || i.push("IX Bid Adapter: protocol/protcols is not included in either the adunit or params level"), i
                }

                function X() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                    return R(e) ? e : !!R(e[0]) && e[0]
                }

                function q(e, t, i) {
                    if (!e) return;
                    return { ...i.find((t => t.bidId === e)),
                        ...t.find((t => t.id === e))
                    }
                }

                function G(e, t, i, r) {
                    const d = "https://htlb.casalemedia.com/openrtb/pbjs",
                        c = function(e) {
                            const t = [],
                                i = {};
                            if ((0, a.cy)(e))
                                for (const r of e) {
                                    const e = C.hasOwnProperty(r.source);
                                    if ((0, n.A)(r, "uids.0") && (i[r.source] = !0, e && "" !== C[r.source] && (r.uids[0].ext = {
                                            rtiPartner: C[r.source]
                                        }), t.push(r), t.length >= y)) break
                                }
                            return {
                                toSend: t,
                                seenSources: i
                            }
                        }((0, n.A)(e, "0.userIdAsEids")),
                        l = c.toSend;
                    window.headertag && "function" == typeof window.headertag.getIdentityInfo && function(e, t) {
                        const i = window.headertag.getIdentityInfo();
                        if (i && "object" == typeof i)
                            for (const r in i) {
                                if (e.length >= y) return;
                                if (i.hasOwnProperty(r)) {
                                    const n = i[r];
                                    !n.responsePending && n.data && "object" == typeof n.data && Object.keys(n.data).length && !t.seenSources[n.data.source] && e.push(n.data)
                                }
                            }
                    }(l, c);
                    const u = [];
                    let f = function(e) {
                        const t = {};
                        return t.id = e[0].bidderRequestId.toString(), t.site = {}, t.ext = {}, t.ext.source = "prebid", t.ext.ixdiag = {}, t.ext.ixdiag.ls = E.localStorageIsEnabled(), t.imp = [], t.at = 1, t
                    }(e);
                    f = function(e, t) {
                        t.length > 0 && (e.ext.features = {}, t.forEach((t => {
                            e.ext.features[t] = {
                                activated: T.isFeatureEnabled(t)
                            }
                        })));
                        return e
                    }(f, T.REQUESTED_FEATURE_TOGGLES);
                    const m = function(e, t) {
                        var i = e.map((e => e.adUnitCode)).filter(((e, t, i) => i.indexOf(e) === t));
                        const r = (0, n.A)(e, "0.userIdAsEids", []),
                            o = {
                                mfu: 0,
                                bu: 0,
                                iu: 0,
                                nu: 0,
                                ou: 0,
                                allu: 0,
                                ren: !1,
                                version: "10.9.0",
                                url: window.location.href.split("?")[0],
                                vpd: J,
                                ae: t,
                                eidLength: r.length
                            };
                        for (const t of i) {
                            const i = e.filter((e => e.adUnitCode === t))[0];
                            (0, n.A)(i, "mediaTypes") && (Object.keys(i.mediaTypes).length > 1 && o.mfu++, (0, n.A)(i, "mediaTypes.native") && o.nu++, (0, n.A)(i, "mediaTypes.banner") && o.bu++, "outstream" === (0, n.A)(i, "mediaTypes.video.context") && (o.ou++, re(i) && (o.ren = !0)), "instream" === (0, n.A)(i, "mediaTypes.video.context") && o.iu++, o.allu++)
                        }
                        return o
                    }(e, (0, n.A)(t, "paapi.enabled"));
                    for (const e in m) f.ext.ixdiag[e] = m[e];
                    f = function(e, t, i, r, o) {
                        const a = (0, n.A)(t, "timeout");
                        a && (e.ext.ixdiag.tmax = a);
                        p.$W.getConfig("userSync") && (e.ext.ixdiag.syncsPerBidder = p.$W.getConfig("userSync").syncsPerBidder);
                        e.ext.ixdiag.imps = Object.keys(i).length, e.source = {
                            tid: t ? .ortb2 ? .source ? .tid
                        };
                        const s = r[0] ? .ortb2 ? .source ? .ext ? .schain;
                        s && (e.source = e.source || {}, e.source.ext = e.source.ext || {}, e.source.ext.schain = s);
                        o.length > 0 && (e.user = {}, e.user.eids = o);
                        document.referrer && "" !== document.referrer && (e.site.ref = document.referrer);
                        return e
                    }(f, t, i, e, l), f = function(e, t) {
                        if (t) {
                            t.gdprConsent && (P = t.gdprConsent, P.hasOwnProperty("gdprApplies") && (e.regs = {
                                ext: {
                                    gdpr: P.gdprApplies ? 1 : 0
                                }
                            }), P.hasOwnProperty("consentString") && (e.user = e.user || {}, e.user.ext = {
                                consent: P.consentString || ""
                            }, P.hasOwnProperty("addtlConsent") && P.addtlConsent && (e.user.ext.consented_providers_settings = {
                                addtl_consent: P.addtlConsent
                            }))), t.uspConsent && ((0, s.J)(e, "regs.ext.us_privacy", t.uspConsent), _ = t.uspConsent);
                            const i = (0, n.A)(t, "refererInfo.page");
                            i && (e.site.page = i), t.gppConsent && ((0, s.J)(e, "regs.gpp", t.gppConsent.gppString), (0, s.J)(e, "regs.gpp_sid", t.gppConsent.applicableSections))
                        }
                        p.$W.getConfig("coppa") && (0, s.J)(e, "regs.coppa", 1);
                        return e
                    }(f, t);
                    const g = {};
                    e[0].params.siteId && (D = e[0].params.siteId, g.s = D);
                    const x = Object.keys(i);
                    let b = !1;
                    for (let r = 0; r < x.length && !(u.length >= 4); r++) {
                        f = L(i, x, f, r);
                        const s = (0, n.A)(t, "ortb2") || {},
                            c = { ...s.site || s.context
                            };
                        c.page = N(t);
                        const l = { ...s.user
                        };
                        (0, o.isEmpty)(s) || b || (f = H(t, f, s, c, l), f.site = (0, o.mergeDeep)({}, f.site, c), f.user = (0, o.mergeDeep)({}, f.user, l), b = !0), f = Q(i, f, x, r, g, d);
                        const m = r === x.length - 1;
                        if (f = ce(f), f = se(f), f = de(f), m) {
                            let t = `${d}?`;
                            0 !== D && (t += `s=${D}`), ne() && (t += 0 !== D ? "&" : "", t += `p=${p.$W.getConfig("exchangeId")}`), u.push({
                                method: "POST",
                                url: t,
                                data: (0, a.Go)(f),
                                options: {
                                    contentType: "text/plain",
                                    withCredentials: !0
                                },
                                validBidRequests: e
                            }), f.imp = [], b = !1
                        }
                    }
                    return u
                }

                function L(e, t, i, r) {
                    const o = e[t[r]],
                        {
                            missingImps: p = [],
                            ixImps: c = []
                        } = o,
                        l = {
                            ixImps: c,
                            missingBannerImpressions: p
                        },
                        u = Object.keys(l).map((e => l[e])).filter((e => Array.isArray(e))).reduce(((e, t) => e.concat(...t)), []),
                        f = e[t[r]].gpid,
                        m = e[t[r]].dfp_ad_unit_code,
                        g = e[t[r]].tid,
                        x = e[t[r]].sid,
                        b = e[t[r]].ae,
                        h = e[t[r]].paapi,
                        y = u.filter((e => d.D4 in e)),
                        v = u.filter((e => !(d.D4 in e)));
                    if (y.length > 0) {
                        const o = y.reduce(((e, t) => (e[t.adunitCode] || (e[t.adunitCode] = []), e[t.adunitCode].push(t), e)), {});
                        for (const d in o) {
                            const p = o[d],
                                {
                                    id: c,
                                    banner: {
                                        topframe: l
                                    }
                                } = p[0],
                                u = (0, n.A)(p[0], "ext.externalID"),
                                y = {
                                    id: c,
                                    banner: {
                                        topframe: l,
                                        format: p.map((e => {
                                            let {
                                                banner: {
                                                    w: t,
                                                    h: i
                                                },
                                                ext: r
                                            } = e;
                                            return {
                                                w: t,
                                                h: i,
                                                ext: r
                                            }
                                        }))
                                    }
                                };
                            for (let e = 0; e < y.banner.format.length; e++) {
                                null != y.banner.format[e].ext && (null != y.banner.format[e].ext.sid && delete y.banner.format[e].ext.sid, null != y.banner.format[e].ext.externalID && delete y.banner.format[e].ext.externalID), "bidfloor" in p[e] && (y.banner.format[e].ext.bidfloor = p[e].bidfloor);
                                const t = y.banner.format[e].ext;
                                t && 0 === Object.keys(t).length && delete y.banner.format[e].ext
                            }
                            const v = e[t[r]].pos;
                            (0, a.Fq)(v) && (y.banner.pos = v), (m || f || g || x || b || u || h) && (y.ext = {}, y.ext.dfp_ad_unit_code = m, y.ext.gpid = f, y.ext.tid = g, y.ext.sid = x, y.ext.externalID = u, 1 == b && (y.ext.ae = 1, y.ext.paapi = h)), "bidfloor" in p[0] && (y.bidfloor = p[0].bidfloor), "bidfloorcur" in p[0] && (y.bidfloorcur = p[0].bidfloorcur);
                            const I = e[t[r]].adUnitFPD;
                            I && (0, s.J)(y, "ext.data", I), i.imp.push(y)
                        }
                    }
                    return v.length > 0 && v.forEach((e => {
                        if (f && (0, s.J)(e, "ext.gpid", f), i.imp.length > 0) {
                            let t = !1;
                            i.imp.forEach(((r, o) => {
                                e.id === r.id && d.G_ in e ? (r.video = e.video, r.video.ext = Object.assign({}, e.video.ext, e.ext), (0, n.A)(r, "video.ext.bidfloor", !1) && (0, n.A)(r, "bidfloor", !1) && r.video.ext.bidfloor < r.bidfloor && (r.bidfloor = r.video.ext.bidfloor), !(0, n.A)(r, "ext.siteID", !1) && (0, n.A)(e, "video.ext.siteID") && ((0, s.J)(r, "ext.siteID", e.video.ext.siteID), (0, s.J)(i, "ext.ixdiag.usid", !0)), t = !0) : e.id === r.id && d.s6 in e && (r.native = e.native, r.native.ext = Object.assign({}, e.native.ext, e.ext), (0, n.A)(r, "native.ext.bidfloor", !1) && (0, n.A)(r, "bidfloor", !1) && r.native.ext.bidfloor < r.bidfloor && (r.bidfloor = r.native.ext.bidfloor), !(0, n.A)(r, "ext.siteID", !1) && (0, n.A)(e, "native.ext.siteID", !1) && ((0, s.J)(r, "ext.siteID", e.native.ext.siteID), (0, s.J)(i, "ext.ixdiag.usid", !0)), t = !0)
                            })), t || i.imp.push(e)
                        } else i.imp.push(e)
                    })), i
                }

                function N(e) {
                    const t = e && e.bidderCode || "ix",
                        i = p.$W.getConfig(t);
                    let r = "";
                    if (r = (0, n.A)(e, "ortb2.site.page") ? e.ortb2.site.page : (0, n.A)(e, "refererInfo.page"), i && "object" == typeof i.firstPartyData) {
                        return function(e, t, i) {
                            let r;
                            try {
                                r = new URL(t)
                            } catch (i) {
                                (0, o.logWarn)(`IX Bid Adapter: Invalid URL set in ortb2.site.page: ${t}. Using referer URL instead.`), r = new URL((0, n.A)(e, "refererInfo.page"))
                            }
                            const a = new URLSearchParams(r.search);
                            for (const [e, t] of Object.entries(i)) a.has(e) || a.append(e, t);
                            return r.search = a.toString(), r.toString()
                        }(e, r, i.firstPartyData)
                    }
                    return r
                }

                function H(e, t, i, r, n) {
                    if (t.ext.ixdiag.fpd = !0, Object.keys(r).forEach((e => {
                            -1 === w.SITE.indexOf(e) && delete r[e]
                        })), Object.keys(n).forEach((e => {
                            -1 === w.USER.indexOf(e) && delete n[e]
                        })), i.device) {
                        const e = { ...i.device.sua
                        };
                        (0, o.isEmpty)(e) || (0, s.J)(t, "device.sua", e);
                        const r = i.device.ip;
                        r && (0, s.J)(t, "device.ip", r);
                        const n = i.device.ipv6;
                        n && (0, s.J)(t, "device.ipv6", n);
                        const a = i.device.geo;
                        a && (0, s.J)(t, "device.geo", a)
                    }
                    if (i.hasOwnProperty("regs") && !e.gppConsent && (i.regs.hasOwnProperty("gpp") && "string" == typeof i.regs.gpp && (0, s.J)(t, "regs.gpp", i.regs.gpp), i.regs.hasOwnProperty("gpp_sid") && Array.isArray(i.regs.gpp_sid) && (0, s.J)(t, "regs.gpp_sid", i.regs.gpp_sid), i.regs.ext ? .dsa)) {
                        const e = i.regs.ext.dsa,
                            r = {};
                        if (["dsarequired", "pubrender", "datatopub"].forEach((t => {
                                (0, a.Et)(e[t]) && (r[t] = e[t])
                            })), (0, a.cy)(e.transparency)) {
                            const t = [];
                            e.transparency.forEach((e => {
                                (0, a.Qd)(e) && (0, a.O8)(e.domain) && "" != e.domain && (0, a.cy)(e.dsaparams) && e.dsaparams.every((e => (0, a.Et)(e))) && t.push(e)
                            })), t.length > 0 && (r.transparency = t)
                        }(0, o.isEmpty)(r) || (0, s.J)(t, "regs.ext.dsa", r)
                    }
                    return t
                }

                function M(e, t) {
                    const i = (0, n.A)(t, "ortb2Imp.ext.data");
                    i && (0, s.J)(e, "ext.data", i)
                }

                function Q(e, t, i, r, n, o) {
                    const a = e[i[r]].tagId,
                        s = e[i[r]].adUnitCode,
                        d = e[i[r]].divId;
                    return (a || s || d) && (t.ext.ixdiag.tagid = a, t.ext.ixdiag.adunitcode = s, t.ext.ixdiag.divId = d), t
                }

                function V(e, t) {
                    if (t)
                        for (let i = 0; i < e.length; i++) {
                            const r = e[i];
                            if (t[0] === r[0] && t[1] === r[1]) {
                                e.splice(i, 1);
                                break
                            }
                        }
                }

                function Y(e, t) {
                    const i = function(e) {
                        const t = j(e, d.s6),
                            i = e.nativeOrtbRequest;
                        i.eventtrackers = [{
                            event: 1,
                            methods: [1, 2]
                        }], i.privacy = 1, t.native = {
                            request: JSON.stringify(i),
                            ver: "1.2"
                        };
                        const r = (0, n.A)(e, "ortb2Imp.ext.tid");
                        return r && (0, s.J)(t, "ext.tid", r), M(t, e), B(e, t, d.s6), t
                    }(e);
                    if (0 != Object.keys(i).length) {
                        t[e.adUnitCode] = {}, t[e.adUnitCode].ixImps = [], t[e.adUnitCode].ixImps.push(i), t[e.adUnitCode].gpid = (0, n.A)(e, "ortb2Imp.ext.gpid"), t[e.adUnitCode].dfp_ad_unit_code = (0, n.A)(e, "ortb2Imp.ext.data.adserver.adslot"), t[e.adUnitCode].tagId = (0, n.A)(e, "params.tagId");
                        const r = e.adUnitCode,
                            o = x(r);
                        t[e.adUnitCode].adUnitCode = r, t[e.adUnitCode].divId = o
                    }
                }

                function Z(e, t) {
                    const i = F(e);
                    if (0 != Object.keys(i).length) {
                        t[e.adUnitCode] = {}, t[e.adUnitCode].ixImps = [], t[e.adUnitCode].ixImps.push(i), t[e.adUnitCode].gpid = (0, n.A)(e, "ortb2Imp.ext.gpid"), t[e.adUnitCode].dfp_ad_unit_code = (0, n.A)(e, "ortb2Imp.ext.data.adserver.adslot"), t[e.adUnitCode].tagId = (0, n.A)(e, "params.tagId");
                        const r = e.adUnitCode,
                            o = x(r);
                        t[e.adUnitCode].adUnitCode = r, t[e.adUnitCode].divId = o
                    }
                }

                function K(e, t, i, r) {
                    const s = function(e) {
                            const t = j(e, d.D4);
                            t.banner = {}, t.adunitCode = e.adUnitCode;
                            const i = (0, n.A)(e, "params.size");
                            return i && (t.banner.w = i[0], t.banner.h = i[1]), t.banner.topframe = (0, o.inIframe)() ? 0 : 1, B(e, t, d.D4), t
                        }(e),
                        p = $((0, n.A)(e, "mediaTypes.banner.sizes"), (0, n.A)(e, "params.size"));
                    i.hasOwnProperty(e.adUnitCode) || (i[e.adUnitCode] = {}), i[e.adUnitCode].gpid = (0, n.A)(e, "ortb2Imp.ext.gpid"), i[e.adUnitCode].dfp_ad_unit_code = (0, n.A)(e, "ortb2Imp.ext.data.adserver.adslot"), i[e.adUnitCode].tid = (0, n.A)(e, "ortb2Imp.ext.tid"), i[e.adUnitCode].tagId = (0, n.A)(e, "params.tagId"), i[e.adUnitCode].pos = (0, n.A)(e, "mediaTypes.banner.pos");
                    if ((0, n.A)(r, "paapi.enabled")) {
                        const t = (0, n.A)(e, "ortb2Imp.ext.ae"),
                            r = (0, n.A)(e, "ortb2Imp.ext.paapi");
                        r && (i[e.adUnitCode].paapi = r), t && ((0, a.Fq)(t) ? i[e.adUnitCode].ae = t : (0, o.logWarn)("error setting auction environment flag - must be an integer"))
                    }
                    const c = (0, n.A)(e, "ortb2Imp.ext.data");
                    c && (i[e.adUnitCode].adUnitFPD = c);
                    const l = (0, n.A)(e, "params.id");
                    !l || "string" != typeof l && "number" != typeof l || (i[e.adUnitCode].sid = String(l));
                    const u = e.adUnitCode,
                        f = x(u);
                    i[e.adUnitCode].adUnitCode = u, i[e.adUnitCode].divId = f, p && (i[e.adUnitCode].hasOwnProperty("ixImps") || (i[e.adUnitCode].ixImps = []), i[e.adUnitCode].ixImps.push(s)),
                        function(e, t, i) {
                            if (t.hasOwnProperty(e.adUnitCode)) {
                                let i = [];
                                t[e.adUnitCode].hasOwnProperty("missingSizes") && (i = t[e.adUnitCode].missingSizes), V(i, e.params.size), t[e.adUnitCode].missingSizes = i
                            } else if ((0, n.A)(e, "mediaTypes.banner.sizes")) {
                                const r = (0, a.Go)(e.mediaTypes.banner.sizes);
                                V(r, e.params.size);
                                const n = {
                                    missingSizes: r,
                                    impression: i
                                };
                                t[e.adUnitCode] = n
                            }
                        }(e, t, s)
                }

                function ee(e, t, i) {
                    const r = (0, a.Go)(t);
                    return r.banner.w = i[0], r.banner.h = i[1], B(e, r, d.D4), r
                }

                function te(e) {
                    e.renderer.push((function() {
                        const t = x(e.adUnitCode);
                        t ? window.createIXPlayer(t, e) : (0, o.logWarn)(`IX Bid Adapter: adUnitCode: ${t} not found on page.`)
                    }))
                }

                function ie(e, t) {
                    const i = f.A4.install({
                        id: e,
                        url: t,
                        loaded: !1
                    });
                    try {
                        i.setRender(te)
                    } catch (e) {
                        return (0, o.logWarn)("Prebid Error calling setRender on renderer", e), null
                    }
                    return t ? i : ((0, o.logWarn)("Outstream renderer URL not found"), null)
                }

                function re(e) {
                    if ("outstream" !== (0, n.A)(e, "mediaTypes.video.context")) return !1;
                    let t = (0, n.A)(e, "mediaTypes.video.renderer");
                    t || (t = (0, n.A)(e, "renderer"));
                    return !!("object" != typeof t || !t.url || !t.render) || t.backupOnly
                }

                function ne() {
                    const e = p.$W.getConfig("exchangeId");
                    return !("number" != typeof e || !isFinite(e)) || !("string" != typeof e || "" === e.trim() || !isFinite(Number(e)))
                }
                const oe = {
                    code: b,
                    gvlid: 10,
                    supportedMediaTypes: h,
                    isBidRequestValid: function(e) {
                        const t = (0, n.A)(e, "params.video"),
                            i = (0, n.A)(e, "params.size"),
                            r = (0, n.A)(e, "mediaTypes.banner.sizes"),
                            a = (0, n.A)(e, "mediaTypes.video"),
                            s = (0, n.A)(e, "mediaTypes.video.playerSize"),
                            d = e.params.hasOwnProperty("bidFloor"),
                            p = e.params.hasOwnProperty("bidFloorCur");
                        if (e.hasOwnProperty("mediaType") && !(0, o.contains)(h, e.mediaType)) return (0, o.logWarn)("IX Bid Adapter: media type is not supported."), !1;
                        if ((0, n.A)(e, "mediaTypes.banner") && !r) return !1;
                        if (i) {
                            const t = X(i);
                            if (!t) return (0, o.logError)("IX Bid Adapter: size has invalid format."), !1;
                            if (!$(e.sizes, t) && !$(s, t) && !$(r, t)) return (0, o.logError)("IX Bid Adapter: bid size is not included in ad unit sizes or player size."), !1
                        }
                        if (!ne() && null == e.params.siteId) return (0, o.logError)("IX Bid Adapter: Invalid configuration - either siteId or exchangeId must be configured."), !1;
                        if (void 0 !== e.params.siteId) {
                            if ("string" != typeof e.params.siteId && "number" != typeof e.params.siteId) return (0, o.logError)("IX Bid Adapter: siteId must be string or number type."), !1;
                            if ("string" != typeof e.params.siteId && isNaN(Number(e.params.siteId))) return (0, o.logError)("IX Bid Adapter: siteId must valid value"), !1
                        }
                        if ((d || p) && !(d && p && (c = e.params.bidFloor, l = e.params.bidFloorCur, Boolean("number" == typeof c && "string" == typeof l && l.match(/^[A-Z]{3}$/))))) return (0, o.logError)("IX Bid Adapter: bidFloor / bidFloorCur parameter has invalid format."), !1;
                        var c, l;
                        if (a && t) {
                            const i = F(e).video,
                                r = W(a, t);
                            if ((0, n.A)(e, "mediaTypes.video.context") === u.H6 && re(e) && i) {
                                const e = [(0, n.A)(i, "w"), (0, n.A)(i, "h")];
                                if (!(e[0] >= v[0] && e[1] >= v[1])) return (0, o.logError)(`IX Bid Adapter: ${e} is an invalid size for IX outstream renderer`), !1
                            }
                            if (r.length) return r.forEach((e => {
                                (0, o.logError)(e)
                            })), !1
                        }
                        return function(e) {
                            return void 0 === (0, n.A)(e, "mediaTypes.native") || e.nativeOrtbRequest && Array.isArray(e.nativeOrtbRequest.assets) && e.nativeOrtbRequest.assets.length > 0
                        }(e)
                    },
                    resetSiteID: function() {
                        D = 0
                    },
                    buildRequests: function(e, t) {
                        const i = [],
                            r = {},
                            a = {},
                            s = {},
                            p = {};
                        T.getFeatureToggles(), e.forEach((e => {
                            const i = Object.keys((0, n.A)(e, "mediaTypes", {}));
                            for (const n of i) switch (n) {
                                case d.D4:
                                    K(e, p, r, t);
                                    break;
                                case d.G_:
                                    Z(e, a);
                                    break;
                                case d.s6:
                                    Y(e, s);
                                    break;
                                default:
                                    (0, o.logWarn)(`IX Bid Adapter: ad unit mediaTypes ${n} is not supported`)
                            }
                        }));
                        for (const t in p)
                            if (p.hasOwnProperty(t)) {
                                const i = p[t].missingSizes;
                                r.hasOwnProperty(t) || (r[t] = {}), r[t].hasOwnProperty("missingImps") || (r[t].missingImps = [], r[t].missingCount = 0);
                                const n = p[t].impression;
                                for (let o = 0; o < i.length; o++) {
                                    const a = ee(e[0], n, i[o]);
                                    r[t].missingImps.push(a), r[t].missingCount++
                                }
                            }
                        const c = [];
                        return Object.keys(r).length > 0 && c.push(r), Object.keys(a).length > 0 && c.push(a), Object.keys(s).length > 0 && c.push(s), T.isFeatureEnabled("pbjs_enable_multiformat") ? i.push(...G(e, t, function(e) {
                            const t = {};
                            return e.forEach((e => {
                                Object.keys(e).forEach((i => {
                                    t.hasOwnProperty(i) ? t[i].hasOwnProperty("ixImps") && e[i].hasOwnProperty("ixImps") ? t[i].ixImps = [...t[i].ixImps, ...e[i].ixImps] : t[i].hasOwnProperty("missingImps") && e[i].hasOwnProperty("missingImps") ? t[i].missingImps = [...t[i].missingImps, ...e[i].missingImps] : e[i].hasOwnProperty("ixImps") ? t[i].ixImps = e[i].ixImps : e[i].hasOwnProperty("missingImps") && (t[i].missingImps = e[i].missingImps) : t[i] = e[i]
                                }))
                            })), t
                        }(c))) : (Object.keys(r).length > 0 && i.push(...G(e, t, r)), Object.keys(a).length > 0 && i.push(...G(e, t, a)), Object.keys(s).length > 0 && i.push(...G(e, t, s))), i
                    },
                    interpretResponse: function(e, t) {
                        const i = [];
                        let r = null,
                            a = (0, n.A)(e, "body.ext.protectedAudienceAuctionConfigs") || [];
                        if (T.setFeatureToggles(e), !e.hasOwnProperty("body")) return i;
                        const s = e.body,
                            p = s.seatbid || [];
                        for (let e = 0; e < p.length; e++) {
                            if (!p[e].hasOwnProperty("bid")) continue;
                            const a = p[e].bid,
                                c = t.data;
                            for (let e = 0; e < a.length; e++) {
                                const o = q(a[e].impid, c.imp, t.validBidRequests);
                                if (r = z(a[e], s.cur, o), r.mediaType === d.G_ && re(o)) {
                                    const t = (0, n.A)(s, "ext.videoplayerurl");
                                    if (r.renderer = ie(a[e].bidId, t), !r.renderer) continue
                                }
                                i.push(r)
                            }
                            if ((0, n.A)(c, "ext.ixdiag.err") && E.localStorageIsEnabled()) try {
                                E.removeDataFromLocalStorage("ixdiag")
                            } catch (e) {
                                (0, o.logError)("ix can not clear ixdiag from localStorage.")
                            }
                        }
                        if (!(Array.isArray(a) && a.length > 0)) return i;
                        a = a.filter((e => !! function(e) {
                            return "object" == typeof e && null !== e
                        }(e) || ((0, o.logWarn)("Malformed auction config detected:", e), !1)));
                        try {
                            return {
                                bids: i,
                                paapi: a
                            }
                        } catch (e) {
                            return (0, o.logWarn)("Error attaching AuctionConfigs", e), i
                        }
                    },
                    getUserSyncs: function(e, t) {
                        const i = [];
                        let r = null;
                        if (t.length > 0 && (r = (0, n.A)(t[0], "body.ext.publishersyncsperbidderoverride")), void 0 !== r && 0 == r) return [];
                        if (e.iframeEnabled) i.push({
                            type: "iframe",
                            url: "https://js-sec.indexww.com/um/ixmatch.html"
                        });
                        else {
                            let e = null;
                            p.$W.getConfig("userSync") && (e = p.$W.getConfig("userSync").syncsPerBidder), 0 === e && (e = r), e = r && (0 === e || e) ? r > e ? e : r : 1;
                            for (let t = 0; t < e; t++) i.push({
                                type: "image",
                                url: ae(e, t)
                            })
                        }
                        return i
                    }
                };

                function ae(e, t) {
                    let i = "",
                        r = "0";
                    P && P.hasOwnProperty("gdprApplies") && (r = P.gdprApplies ? "1" : "0"), P && P.hasOwnProperty("consentString") && (i = P.consentString || "");
                    return "https://dsum.casalemedia.com/pbusermatch?origin=prebid" + (0 !== D ? "&site_id=" + D.toString() : "") + "&p=" + e.toString() + "&i=" + t.toString() + "&gdpr=" + r + "&gdpr_consent=" + i + "&us_privacy=" + (_ || "")
                }

                function se(e) {
                    return e.imp.forEach(((t, i) => {
                        const r = t.ext;
                        if (null == r) return e;
                        pe(t) < 2 || Object.keys(r).forEach((n => {
                            if (d.D4 in t) {
                                const o = t.banner.ext;
                                if (void 0 !== o && void 0 !== o[n] && o[n] == r[n] && delete e.imp[i].banner.ext[n], void 0 !== t.banner.format)
                                    for (let o = 0; o < t.banner.format.length; o++) null != t.banner.format[o].ext && null != t.banner.format[o].ext[n] && t.banner.format[o].ext[n] == r[n] && delete e.imp[i].banner.format[o].ext[n]
                            }
                            if (d.G_ in t) {
                                const o = t.video.ext;
                                void 0 !== o && void 0 !== o[n] && o[n] == r[n] && delete e.imp[i].video.ext[n]
                            }
                            if (d.s6 in t) {
                                const o = t.native.ext;
                                void 0 !== o && void 0 !== o[n] && o[n] == r[n] && delete e.imp[i].native.ext[n]
                            }
                        }))
                    })), e
                }

                function de(e) {
                    return e.imp.forEach(((t, i) => {
                        if (null == t.ext) return e;
                        if (!(pe(t) < 2)) {
                            if (d.D4 in t) {
                                const r = t.banner.ext;
                                if (void 0 !== r && void 0 !== r.siteID && delete e.imp[i].banner.ext.siteID, void 0 !== t.banner.format)
                                    for (let r = 0; r < t.banner.format.length; r++) void 0 !== t.banner.format[r].ext && void 0 !== t.banner.format[r].ext.siteID && ((0, s.J)(e.imp[i], "ext.siteID", t.banner.format[r].ext.siteID), (0, s.J)(e, "ext.ixdiag.usid", !0), delete e.imp[i].banner.format[r].ext.siteID)
                            }
                            if (d.G_ in t) {
                                const r = t.video.ext;
                                void 0 !== r && void 0 !== r.siteID && delete e.imp[i].video.ext.siteID
                            }
                            if (d.s6 in t) {
                                const r = t.native.ext;
                                void 0 !== r && void 0 !== r.siteID && delete e.imp[i].native.ext.siteID
                            }
                        }
                    })), e
                }

                function pe(e) {
                    let t = 0;
                    return void 0 !== e.banner && (t += 1), void 0 !== e.video && (t += 1), void 0 !== e.native && (t += 1), t
                }

                function ce(e) {
                    return null == e.device && (e.device = {}), e.device.h = window.screen.height, e.device.w = window.screen.width, e
                }(0, l.a$)(oe), (0, r.E)("ixBidAdapter")
            }
        },
        e => {
            e.O(0, [3005, 802, 7769, 1085], (() => {
                return t = 73, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [3879], {
            3686: (e, t, n) => {
                var a = n(1748),
                    r = n(1933),
                    s = n(3556),
                    o = n(3435),
                    p = n(8928),
                    i = n(466),
                    d = n(9794),
                    m = n(9201);
                const u = "https://rtb.openx.net/openrtbb/prebidjs",
                    l = {
                        code: "openx",
                        gvlid: 69,
                        supportedMediaTypes: [d.D4, d.G_, d.s6],
                        isBidRequestValid: function(e) {
                            const t = e.params.delDomain || e.params.platform;
                            if (p.A(e, "mediaTypes.banner") && t) return !!e.params.unit || p.A(e, "mediaTypes.banner.sizes.length") > 0;
                            return !(!e.params.unit || !t)
                        },
                        buildRequests: function(e, t) {
                            const n = e.filter((e => f(e))),
                                a = e.filter((e => function(e) {
                                    const t = !f(e) && !g(e);
                                    return p.A(e, "mediaTypes.banner") || t
                                }(e) || g(e))).map((e => ({ ...e,
                                    mediaTypes: { ...e.mediaTypes,
                                        video: void 0
                                    }
                                }))),
                                r = a.length ? [b(a, t, null)] : [];
                            return n.forEach((e => {
                                r.push(b([e], t, d.G_))
                            })), r
                        },
                        interpretResponse: function(e, t) {
                            e.body || (e.body = {
                                nbr: 0
                            });
                            return c.fromORTB({
                                request: t.data,
                                response: e.body
                            })
                        },
                        getUserSyncs: function(e, t, n, a, r) {
                            if (e.iframeEnabled || e.pixelEnabled) {
                                const s = e.iframeEnabled ? "iframe" : "image",
                                    o = [];
                                let p = "https://u.openx.net/w/1.0/pd";
                                if (n && (o.push("gdpr=" + (n.gdprApplies ? 1 : 0)), o.push("gdpr_consent=" + encodeURIComponent(n.consentString || ""))), a && o.push("us_privacy=" + encodeURIComponent(a)), r ? .gppString && r ? .applicableSections ? .length && (o.push("gpp=" + encodeURIComponent(r.gppString)), o.push("gpp_sid=" + r.applicableSections.join(","))), t.length > 0 && t[0].body && t[0].body.ext) {
                                    const e = t[0].body.ext;
                                    e.delDomain ? p = `https://${e.delDomain}/w/1.0/pd` : e.platform && o.push("ph=" + e.platform)
                                } else o.push("ph=2d1251ae-7f3a-47cf-bd2a-2f288854a0ba");
                                return [{
                                    type: s,
                                    url: `${p}${o.length>0?"?"+o.join("&"):""}`
                                }]
                            }
                        }
                    };
                (0, s.a$)(l);
                const c = (0, m.A)({
                    context: {
                        netRevenue: !0,
                        ttl: 300,
                        nativeRequest: {
                            eventtrackers: [{
                                event: 1,
                                methods: [1, 2]
                            }]
                        }
                    },
                    imp(e, t, n) {
                        const a = e(t, n);
                        return (0, i.mergeDeep)(a, {
                            tagid: t.params.unit,
                            ext: {
                                divid: t.adUnitCode
                            }
                        }), t.params.customParams && o.J(a, "ext.customParams", t.params.customParams), t.params.customFloor && !a.bidfloor && (a.bidfloor = t.params.customFloor), a
                    },
                    request(e, t, n, a) {
                        const r = e(t, n, a);
                        (0, i.mergeDeep)(r, {
                            at: 1,
                            ext: {
                                bc: "hb_pb_ortb_2.0",
                                pv: "10.9.0"
                            }
                        });
                        const s = a.bidRequests[0];
                        return s.params.coppa && o.J(r, "regs.coppa", 1), s.params.doNotTrack && o.J(r, "device.dnt", 1), s.params.platform && o.J(r, "ext.platform", s.params.platform), s.params.delDomain && o.J(r, "ext.delDomain", s.params.delDomain), s.params.response_template_name && o.J(r, "ext.response_template_name", s.params.response_template_name), s.params.test && (r.test = 1), r
                    },
                    bidResponse(e, t, n) {
                        const a = e(t, n);
                        return t.ext && (a.meta.networkId = t.ext.dsp_id, a.meta.advertiserId = t.ext.buyer_id, a.meta.brandId = t.ext.brand_id), a
                    },
                    response(e, t, n, a) {
                        const {
                            ortbRequest: r
                        } = a;
                        r.ext && (r.ext.delDomain && o.J(n, "ext.delDomain", r.ext.delDomain), r.ext.platform && o.J(n, "ext.platform", r.ext.platform));
                        const s = e(t, n, a);
                        let d = p.A(n, "ext.fledge_auction_configs");
                        return d ? (d = Object.entries(d).map((e => {
                            let [t, n] = e;
                            return {
                                bidId: t,
                                config: (0, i.mergeDeep)(Object.assign({}, n), {
                                    auctionSignals: {
                                        ortb2Imp: a.impContext[t] ? .imp
                                    }
                                })
                            }
                        })), {
                            bids: s.bids,
                            paapi: d
                        }) : s
                    },
                    overrides: {
                        imp: {
                            bidfloor(e, t, n, a) {
                                const r = {};
                                e(r, n, { ...a,
                                    currency: "USD"
                                }), "USD" === r.bidfloorcur && Object.assign(t, r)
                            },
                            video(e, t, n, a) {
                                {
                                    let r = n.mediaTypes[d.G_];
                                    r && (r = Object.assign({}, r, n.params.video), n = { ...n,
                                        mediaTypes: {
                                            [d.G_]: r
                                        }
                                    }), e(t, n, a)
                                }
                            }
                        }
                    }
                });

                function b(e, t, n) {
                    return {
                        method: "POST",
                        url: r.$W.getConfig("openxOrtbUrl") || u,
                        data: c.toORTB({
                            bidRequests: e,
                            bidderRequest: t,
                            context: {
                                mediaType: n
                            }
                        })
                    }
                }

                function f(e) {
                    return p.A(e, "mediaTypes.video")
                }

                function g(e) {
                    return p.A(e, "mediaTypes.native")
                }(0, a.E)("openxBidAdapter")
            }
        },
        e => {
            e.O(0, [802, 8498, 7769, 1085], (() => {
                return t = 3686, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [1252], {
            755: (e, t, r) => {
                var i = r(1748),
                    n = r(3435),
                    o = r(466),
                    a = r(6665),
                    s = r(8928),
                    d = r(3556),
                    l = r(9794),
                    c = r(1933),
                    p = r(7464),
                    u = r(4621),
                    m = r(7156),
                    g = r(9201),
                    f = r(1418),
                    b = r(6685);
                const h = "PubMatic: ",
                    y = void 0,
                    v = "https://pubmatic.bbvms.com/r/".concat("$RENDERER", ".js"),
                    w = Object.values(f.h0),
                    x = !0,
                    I = {
                        kadpageurl: "",
                        gender: "",
                        yob: "",
                        lat: "",
                        lon: "",
                        wiid: ""
                    },
                    O = {
                        1: "PMP",
                        5: "PREF",
                        6: "PMPG"
                    },
                    _ = {
                        banner: 360,
                        video: 1800,
                        native: 1800
                    };
                let C, $ = {},
                    j = [],
                    R = [],
                    E = 0;
                const U = (0, g.A)({
                        context: {
                            netRevenue: !0,
                            ttl: 360
                        },
                        imp(e, t, r) {
                            const {
                                kadfloor: i,
                                currency: n,
                                adSlot: o = "",
                                deals: a,
                                dctr: s,
                                pmzoneid: d,
                                hashedKey: l
                            } = t.params, {
                                adUnitCode: c,
                                mediaTypes: p,
                                rtd: u,
                                ortb2: m
                            } = t, g = e(t, r);
                            if (!g.hasOwnProperty("banner") && !g.hasOwnProperty("video") && !g.hasOwnProperty("native")) return null;
                            a && (0, b.k)(g, a, h), s && (0, b.z)(g, s, h);
                            const f = k(m);
                            if (f) {
                                g.ext = g.ext || {};
                                const e = Object.values(f).filter(Boolean);
                                e.length && (g.ext.key_val = g.ext.key_val ? `${g.ext.key_val}|${e.join("|")}` : e.join("|"))
                            }
                            return u ? .jwplayer && z(g, u.jwplayer), g.bidfloor = K("kadfloor", i), g.bidfloorcur = n ? K("currency", n) : "USD", T(g, t), g.hasOwnProperty("banner") && S(g.banner, o), g.hasOwnProperty("video") && M(p ? .video, c, g), g.hasOwnProperty("native") && W(g, p ? .native), (g.hasOwnProperty("banner") || g.hasOwnProperty("video")) && Y(g, c, t ? .sizes), d && (g.ext.pmZoneId = d), q(g, o.trim(), l), P(g), ["banner", "video", "native"].forEach((e => {
                                g[e] ? .battr && !Array.isArray(g[e].battr) && delete g[e].battr
                            })), g
                        },
                        request(e, t, r, i) {
                            const o = e(t, r, i);
                            if (j.length || o.bcat) {
                                const e = X([...j || [], ...o.bcat || []]);
                                e.length && (o.bcat = e)
                            }
                            if (R.length || o.acat) {
                                const e = L([...R || [], ...o.acat || []]);
                                e.length && (o.acat = e)
                            }
                            B(o), F(o, i ? .bidRequests), G(o);
                            return (r ? .bidderCode ? m.u.get(r.bidderCode, "allowAlternateBidderCodes") : void 0) && N(o, r), r ? .ortb2 ? .ext ? .prebid ? .previousauctioninfo && (0, n.J)(o, "ext.previousAuctionInfo", r.ortb2.ext.prebid.previousauctioninfo), o
                        },
                        bidResponse(e, t, r) {
                            const i = e(t, r);
                            i.meta && (i.meta.mediaType = i.mediaType), D(i, t, r);
                            const {
                                mediaType: n,
                                playerWidth: a,
                                playerHeight: s
                            } = i, {
                                params: d,
                                adUnitCode: c,
                                mediaTypes: p
                            } = r ? .bidRequest;
                            if (n === l.G_) {
                                i.width || (i.width = a), i.height || (i.height = s);
                                const {
                                    context: e,
                                    maxduration: t
                                } = p[n];
                                "outstream" === e && d.outstreamAU && c && (i.rendererCode = d.outstreamAU, i.renderer = H.newRenderer(i.rendererCode, c)), J(i, e, t)
                            }
                            if (n === l.s6 && t.adm) {
                                try {
                                    const e = JSON.parse(t.adm.replace(/\\/g, ""));
                                    i.native = {
                                        ortb: { ...e.native
                                        }
                                    }
                                } catch (e) {
                                    return void(0, o.logWarn)(`${h}Error: Cannot parse native response for ad response: ${t.adm}`)
                                }
                                i.width = t.w || 0, i.height = t.h || 0
                            }
                            return i
                        },
                        response: (e, t, r, i) => e(t, r, i),
                        overrides: {
                            imp: {
                                bidfloor: !1,
                                extBidfloor: !1
                            },
                            bidResponse: {
                                native: !1
                            }
                        }
                    }),
                    k = e => {
                        const t = e ? .user ? .ext ? .data ? .im_segments,
                            r = e ? .site ? .ext ? .data ? .["ias-brand-safety"],
                            i = t && (0, a.cy)(t) && t.length,
                            n = "object" == typeof r && Object.keys(r).length,
                            o = {};
                        return i && (o.im_segments = `im_segments=${t.join(",")}`), n && (o["ias-brand-safety"] = Object.entries(r).map((e => {
                            let [t, r] = e;
                            return `${t}=${r}`
                        })).join("|")), Object.keys(o).length ? o : void 0
                    };
                const A = e => {
                        const t = {};
                        if (e.aspect_ratios && (0, a.cy)(e.aspect_ratios) && e.aspect_ratios.length) {
                            const {
                                min_width: r,
                                min_height: i
                            } = e.aspect_ratios[0];
                            (0, a.Fq)(r) && (0, a.Fq)(i) && (t.wmin = r, t.hmin = i), t.ext = {
                                aspectratios: e.aspect_ratios.filter((e => {
                                    let {
                                        ratio_width: t,
                                        ratio_height: r
                                    } = e;
                                    return t && r
                                })).map((e => {
                                    let {
                                        ratio_width: t,
                                        ratio_height: r
                                    } = e;
                                    return `${t}:${r}`
                                }))
                            }
                        }
                        return t.w = e.w || e.width, t.h = e.h || e.height, e.sizes && 2 === e.sizes.length && (0, a.Fq)(e.sizes[0]) && (0, a.Fq)(e.sizes[1]) && (t.w = e.sizes[0], t.h = e.sizes[1], delete t.wmin, delete t.hmin), e.ext && (t.ext = e.ext), e.mimes && (t.mimes = e.mimes), t
                    },
                    P = e => {
                        e.displaymanager || = "Prebid.js", e.displaymanagerver || = "10.9.0";
                        const t = e.ext ? .data ? .adserver ? .adslot;
                        t && (e.ext.dfp_ad_unit_code = t), e.ext ? .data && 0 === Object.keys(e.ext.data).length && delete e.ext.data
                    };
                const T = (e, t) => {
                        let r = -1;
                        const i = Object.keys(t.mediaTypes),
                            n = i.length > 1;
                        "function" != typeof t.getFloor || c.$W.getConfig("pubmatic.disableFloors") || [l.D4, l.G_, l.s6].forEach((i => {
                            if (!e.hasOwnProperty(i)) return;
                            (("banner" === i ? e[i] ? .format ? .map((e => {
                                let {
                                    w: t,
                                    h: r
                                } = e;
                                return [t, r]
                            })) : ["*"]) || ["*"]).forEach((s => {
                                const d = t.getFloor({
                                    currency: e.bidfloorcur,
                                    mediaType: i,
                                    size: s
                                });
                                if ((0, o.logInfo)(h, "floor from floor module returned for mediatype:", i, " and size:", s, " is: currency", d.currency, "floor", d.floor), (0, a.Qd)(d) && d ? .currency === e.bidfloorcur && !isNaN(parseInt(d.floor))) {
                                    const t = parseFloat(d.floor);
                                    n && i !== l.D4 && ((0, o.logInfo)(h, "floor from floor module returned for mediatype:", i, "is : ", t, "with currency :", e.bidfloorcur), e[i].ext = {
                                        bidfloor: t,
                                        bidfloorcur: e.bidfloorcur
                                    }), (0, o.logInfo)(h, "floor from floor module:", t, "previous floor value", r, "Min:", Math.min(t, r)), r = -1 === r ? t : Math.min(t, r), (0, o.logInfo)(h, "new floor value:", r)
                                }
                            })), n && i === l.D4 && (e[i].ext = {
                                bidfloor: r,
                                bidfloorcur: e.bidfloorcur
                            })
                        })), e.bidfloor && ((0, o.logInfo)(h, "Comparing floors:", "from floor module:", r, "impObj.bidfloor:", e.bidfloor, "Max:", Math.max(r, e.bidfloor)), r = Math.max(r, e.bidfloor)), e.bidfloor = r > 0 ? r : y, (0, o.logInfo)(h, "Updated imp.bidfloor:", e.bidfloor), n && function(e, t) {
                            t.forEach((t => {
                                e[t] ? .ext && e[t].ext.bidfloor === e.bidfloor && e[t].ext.bidfloorcur === e.bidfloorcur && delete e[t].ext
                            }))
                        }(e, i)
                    },
                    S = (e, t) => {
                        const r = t.split(":");
                        let i = r[0] ? .split("@");
                        i = 2 == i ? .length ? i[1].split("x") : 3 == i.length ? i[2].split("x") : [];
                        const n = e.format[0];
                        2 !== i.length || 0 == parseInt(i[0]) && 0 == parseInt(i[1]) ? (e.w = n.w, e.h = n.h) : (e.w = parseInt(i[0]), e.h = parseInt(i[1])), e.format = e.format.filter((t => !(t.w === e.w && t.h === e.h))), e.format ? .length || delete e.format, e.pos ? ? = 0
                    },
                    q = (e, t, r) => {
                        const i = t.split(":")[0].split("@");
                        e.tagid = r || i[0]
                    },
                    W = (e, t) => {
                        if (t ? .ortb || (e.native.request = JSON.stringify((e => {
                                const t = {
                                    ver: "1.2",
                                    assets: []
                                };
                                for (const r in e) {
                                    if (f._B.includes(r)) continue;
                                    if (!f.x5.hasOwnProperty(r) && !w.includes(r)) {
                                        (0, o.logWarn)(`${h}: Unrecognized asset: ${r}. Ignored.`);
                                        continue
                                    }
                                    const i = e[r],
                                        n = i.required && (0, a.Lm)(i.required) ? 1 : 0,
                                        s = {
                                            id: t.assets.length,
                                            required: n
                                        };
                                    r in f.h0 ? s.data = {
                                        type: f.jO[f.h0[r]],
                                        ...i.len && {
                                            len: i.len
                                        },
                                        ...i.ext && {
                                            ext: i.ext
                                        }
                                    } : "icon" === r || "image" === r ? s.img = {
                                        type: "icon" === r ? f.oA.ICON : f.oA.MAIN,
                                        ...A(i)
                                    } : "title" === r ? s.title = {
                                        len: i.len || 140,
                                        ...i.ext && {
                                            ext: i.ext
                                        }
                                    } : "ext" === r && (s.ext = i, delete s.required), t.assets.push(s)
                                }
                                return t
                            })(t))), t ? .ortb) {
                            const t = JSON.parse(e.native.request),
                                {
                                    assets: r
                                } = t;
                            r ? .some((e => e.title || e.img || e.data || e.video)) ? e.native.request = JSON.stringify({
                                ver: "1.2",
                                ...t
                            }) : ((0, o.logWarn)(`${h}: Native assets object is empty or contains invalid objects`), delete e.native)
                        }
                    },
                    M = (e, t, r) => {
                        const i = r.video;
                        (0, s.A)(e, "plcmt") || (0, o.logWarn)("Video.plcmt param missing for " + t), e && (i.w || i.h) || (delete r.video, (0, o.logWarn)(`${h}Error: Missing ${e?"video size params (playersize or w&h)":"video config params"} for adunit: ${t} with mediaType set as video. Ignoring video impression in the adunit.`))
                    },
                    z = (e, t) => {
                        const r = t ? .targeting;
                        if (!r || !r.segments ? .length) return;
                        const i = `${`jw-id=${r.content.id}`}|${r.segments.map((e=>`jw-${e}=1`)).join("|")}`;
                        e.ext = e.ext || {}, e.ext.key_val = e.ext.key_val ? `${e.ext.key_val}|${i}` : i
                    },
                    N = (e, t) => {
                        const r = ["all"],
                            i = m.u.get(t.bidderCode, "allowedAlternateBidderCodes"),
                            n = (0, a.cy)(i) ? i.map((e => e.trim().toLowerCase())).filter(o.uniques) : r;
                        e.ext.marketplace = {
                            allowedbidders: n.includes("*") || n.includes("all") ? r : [...new Set(["pubmatic", ...n.filter((e => e && e.trim()))])]
                        }
                    },
                    B = e => {
                        (0, n.J)(e, "at", 1), (0, n.J)(e, "cur", ["USD"]), e.test = window.location.href.includes("pubmaticTest=true") ? 1 : void 0, e.source && !Object.keys(e.source).length && delete e.source, e.app ? .publisher && (e.app.publisher.id = E)
                    },
                    F = (e, t) => {
                        const {
                            gender: r,
                            yob: i,
                            pubId: n,
                            refURL: o,
                            kadpageurl: a
                        } = $, {
                            user: d
                        } = e;
                        e.device && Object.assign(e.device, {
                            js: 1,
                            connectiontype: V()
                        }), e.user = { ...e.user,
                            gender: d ? .gender || r ? .trim() || y,
                            yob: d ? .yob || K("yob", i)
                        };
                        const l = (0, s.A)(t, "0.userIdAsEids");
                        t.length && l ? .length && !e.user.ext ? .eids && (e.user.ext = e.user.ext || {}, e.user.ext.eids = l), e.site ? .publisher && (e.site.ref = e.site.ref || o, e.site.publisher.id = n ? .trim()), e.site ? .page && a && (e.site.page = a.trim()), e.device.geo && !e.user.geo ? e.user.geo = e.device.geo : e.user.geo && !e.device.geo && (e.device.geo = e.user.geo)
                    },
                    D = (e, t, r) => {
                        const {
                            ortbRequest: i,
                            seatbid: n
                        } = r;
                        if (e.referrer = i.site ? .ref || "", e.sspID = e.partnerImpId = t.id || "", e.ad = t.adm, e.pm_dspid = t.ext ? .dspid ? t.ext.dspid : null, e.pm_seat = n.seat, e.creativeId || (e.creativeId = t.id), 360 == e.ttl && (e.ttl = _[e.mediaType]), t.dealid && (e.dealChannel = t.ext ? .deal_channel ? O[t.ext.deal_channel] || null : "PMP"), n.ext ? .buyid && (e.adserverTargeting = {
                                hb_buyid_pubmatic: n.ext.buyid
                            }), t.ext ? .marketplace && (e.bidderCode = t.ext.marketplace), t.ext) {
                            const {
                                dspid: r,
                                dchain: i,
                                dsa: n,
                                ibv: o
                            } = t.ext;
                            r && (e.meta.networkId = e.meta.demandSource = r), i && (e.meta.dchain = i), n && Object.keys(n).length && (e.meta.dsa = n), o && (e.ext = e.ext || {}, e.ext.ibv = o, e.meta.mediaType = l.G_)
                        }
                        const o = n.seat || t.ext ? .advid;
                        o && (e.meta.advertiserId = e.meta.agencyId = e.meta.buyerId = o), Q(t.adomain) && (e.meta.clickUrl = e.meta.brandId = t.adomain[0]), t.cat && Q(t.cat) && (e.meta.secondaryCatIds = t.cat, e.meta.primaryCatId = t.cat[0])
                    },
                    G = e => {
                        const {
                            profId: t,
                            verId: r,
                            wiid: i,
                            transactionId: n
                        } = $;
                        e.ext = {
                            epoch: (new Date).getTime(),
                            wrapper: {
                                profile: t ? parseInt(t) : void 0,
                                version: r ? parseInt(r) : void 0,
                                wiid: i,
                                wv: "prebid_prebid_10.9.0",
                                transactionId: n,
                                wp: "pbjs"
                            },
                            cpmAdjustment: C
                        }
                    },
                    J = (e, t, r) => {
                        if (!e ? .ext ? .prebiddealpriority) return;
                        if (t != l.LM) return;
                        const i = e ? .ext ? .video ? .duration || r;
                        e.video = {
                            context: l.LM,
                            durationSeconds: i,
                            dealTier: e.ext.prebiddealpriority
                        }
                    },
                    L = e => [...new Set(e.filter((e => {
                        if ("string" == typeof e) return !0;
                        (0, o.logWarn)(h + "acat: Each category should be a string, ignoring category: " + e)
                    })).map((e => e.trim())))],
                    X = e => {
                        const t = (e = e.map((e => "string" == typeof e ? e.trim() : e))).filter((e => "string" != typeof e || e.length < 3));
                        return (0, o.logWarn)(h + "bcat: Each category must be a string with a length greater than 3, ignoring " + t), [...new Set(e.filter((e => "string" == typeof e && e.length >= 3)))]
                    },
                    V = () => {
                        const e = window.navigator && (window.navigator.connection || window.navigator.mozConnection || window.navigator.webkitConnection);
                        return {
                            ethernet: 1,
                            wifi: 2,
                            "slow-2g": 4,
                            "2g": 4,
                            "3g": 5,
                            "4g": 6
                        }[e ? .effectiveType] || 0
                    },
                    H = {
                        bootstrapPlayer: function(e) {
                            const t = {
                                code: e.adUnitCode,
                                vastXml: e.vastXml || null,
                                vastUrl: e.vastUrl || null
                            };
                            if (!t.vastXml && !t.vastUrl) return void(0, o.logWarn)(`${h}: No vastXml or vastUrl on bid, bailing...`);
                            const r = H.getRendererId("pubmatic", e.rendererCode),
                                i = document.getElementById(e.adUnitCode),
                                n = window.bluebillywig.renderers.find((e => e._id === r));
                            n ? n.bootstrap(t, i) : (0, o.logWarn)(`${h}: Couldn't find a renderer with ${r}`)
                        },
                        newRenderer: function(e, t) {
                            const r = v.replace("$RENDERER", e),
                                i = p.A4.install({
                                    url: r,
                                    loaded: !1,
                                    adUnitCode: t
                                });
                            try {
                                i.setRender(H.outstreamRender)
                            } catch (e) {
                                (0, o.logWarn)(`${h}: Error tying to setRender on renderer`, e)
                            }
                            return i
                        },
                        outstreamRender: function(e) {
                            e.renderer.push((() => H.bootstrapPlayer(e)))
                        },
                        getRendererId: function(e, t) {
                            return `${e}-${t}`
                        }
                    };

                function K(e, t) {
                    if (!(0, a.O8)(t)) return t && (0, o.logWarn)(h + "Ignoring param key: " + e + ", expects string-value, found " + typeof t), y;
                    const r = {
                        pmzoneid: () => t.split(",").slice(0, 50).map((e => e.trim())).join(),
                        kadfloor: () => parseFloat(t),
                        lat: () => parseFloat(t),
                        lon: () => parseFloat(t),
                        yob: () => parseInt(t)
                    };
                    return r[e] ? .() || t
                }

                function Q(e) {
                    return !0 === (0, a.cy)(e) && e.length > 0
                }

                function Z() {
                    try {
                        const e = (0, s.A)(c.$W.getBidderConfig(), "pubmatic.gzipEnabled");
                        if (void 0 !== e) {
                            const t = String(e).toLowerCase().trim();
                            if ("true" === t || "false" === t) {
                                const e = "true" === t;
                                return (0, o.logInfo)("PubMatic: Using bidder-specific gzipEnabled setting:", e), e
                            }(0, o.logWarn)("PubMatic: Invalid gzipEnabled value in bidder config:", e)
                        }
                    } catch (e) {
                        (0, o.logWarn)("PubMatic: Error accessing bidder config:", e)
                    }
                    return (0, o.logInfo)("PubMatic: Using default gzipEnabled setting:", x), x
                }
                const Y = (e, t, r) => {
                        let i = {
                            w: 0,
                            h: 0
                        };
                        e.video ? .w > 0 && e.video ? .h > 0 ? (i.w = e.video.w, i.h = e.video.h) : i = function(e) {
                            return e && e.length ? e.reduce(((e, t) => t.h * t.w < e.h * e.w ? t : e), e[0]) : {
                                w: 0,
                                h: 0
                            }
                        }(r);
                        const n = document.getElementById(t);
                        if (!n) return;
                        const a = (0, u.tF)(n) ? (0, u.gl)(n, (0, o.getWindowTop)(), i) : "na";
                        e.ext || (e.ext = {}), e.ext.viewability = {
                            amount: isNaN(a) ? a : Math.round(a)
                        }
                    },
                    ee = {
                        code: "pubmatic",
                        gvlid: 76,
                        supportedMediaTypes: [l.D4, l.G_, l.s6],
                        isBidRequestValid: e => {
                            if (!e || !e.params) return !1;
                            const {
                                publisherId: t
                            } = e.params, r = e.mediaTypes || {}, i = r[l.G_] || {};
                            if (!(0, a.O8)(t)) return (0, o.logWarn)(h + "Error: publisherId is mandatory and cannot be numeric (wrap it in quotes in your config). Call to OpenBid will not be sent for ad unit: " + JSON.stringify(e)), !1;
                            if (r.hasOwnProperty(l.G_)) {
                                const t = (0, s.A)(e, "mediaTypes.video.mimes"),
                                    n = (0, s.A)(e, "params.video.mimes");
                                if (!Q(t) && !Q(n)) return (0, o.logWarn)(h + "Error: For video ads, bid.mediaTypes.video.mimes OR bid.params.video.mimes should be present and must be a non-empty array. Call to OpenBid will not be sent for ad unit:" + JSON.stringify(e)), !1;
                                if (!i.context) return (0, o.logError)(`${h}: No context specified in bid. Rejecting bid: `, e), !1;
                                if ("outstream" === i.context && !(0, a.O8)(e.params.outstreamAU) && !e.renderer && !i.renderer) return r.hasOwnProperty(l.D4) || r.hasOwnProperty(l.s6) ? (delete r[l.G_], (0, o.logWarn)(`${h}: for "outstream" bids either outstreamAU parameter must be provided or ad unit supplied renderer is required. Rejecting mediatype Video of bid: `, e), !0) : ((0, o.logError)(`${h}: for "outstream" bids either outstreamAU parameter must be provided or ad unit supplied renderer is required. Rejecting bid: `, e), !1)
                            }
                            return !0
                        },
                        buildRequests: (e, t) => {
                            const {
                                page: r,
                                ref: i
                            } = t ? .refererInfo || {}, {
                                publisherId: n,
                                profId: s,
                                verId: d
                            } = t ? .bids ? .[0] ? .params || {};
                            var l;
                            E = n ? .trim() || (l = t ? .bids, Array.isArray(l) && l.length > 0 && l.find((e => e.params ? .publisherId ? .trim())) ? .params.publisherId || null) ? .trim();
                            const c = (0, o.generateUUID)();
                            let p;
                            j = [], R = [], $ = {
                                pageURL: r || window.location.href,
                                refURL: i || window.document.referrer,
                                pubId: E,
                                kadpageurl: r || window.location.href,
                                profId: s,
                                verId: d
                            }, e.forEach((e => {
                                e.params.wiid = e.params.wiid || t.auctionId || c, p = (0, a.Go)(e), ((e, t) => {
                                    Object.keys(I).forEach((r => {
                                        const i = e[r];
                                        i && ((0, a.O8)(i) ? t[r] = i : (0, o.logWarn)(`${h}Ignoring param: ${r} with value: ${I[r]}, expects string value, found ${typeof i}`))
                                    }))
                                })(p.params, $), $.transactionId = p.ortb2Imp ? .ext ? .tid;
                                const {
                                    bcat: r,
                                    acat: i
                                } = p.params;
                                r && (j = j.concat(r)), i && (R = R.concat(i))
                            }));
                            const u = U.toORTB({
                                    validBidRequests: e,
                                    bidderRequest: t
                                }),
                                m = {
                                    method: "POST",
                                    url: "https://hbopenbid.pubmatic.com/translator?source=prebid-client",
                                    data: u,
                                    bidderRequest: t,
                                    options: {
                                        endpointCompression: Z()
                                    }
                                };
                            return u ? .imp ? .length ? m : null
                        },
                        interpretResponse: (e, t) => {
                            const {
                                bids: r
                            } = U.fromORTB({
                                response: e.body,
                                request: t.data
                            }), i = (0, s.A)(e.body, "ext.fledge_auction_configs");
                            return i ? {
                                bids: r,
                                paapi: Object.entries(i).map((e => {
                                    let [t, r] = e;
                                    return {
                                        bidId: t,
                                        config: {
                                            auctionSignals: {},
                                            ...r
                                        }
                                    }
                                }))
                            } : r
                        },
                        getUserSyncs: (e, t, r, i, n) => {
                            let o = E;
                            r && (o += `&gdpr=${r.gdprApplies?1:0}&gdpr_consent=${encodeURIComponent(r.consentString||"")}`), i && (o += `&us_privacy=${encodeURIComponent(i)}`), n ? .gppString && n ? .applicableSections ? .length && (o += `&gpp=${encodeURIComponent(n.gppString)}&gpp_sid=${encodeURIComponent(n.applicableSections.join(","))}`), !0 === c.$W.getConfig("coppa") && (o += "&coppa=1");
                            const a = e.iframeEnabled ? "iframe" : "image";
                            return [{
                                type: a,
                                url: ("iframe" === a ? "https://ads.pubmatic.com/AdServer/js/user_sync.html?kdntuid=1&p=" : "https://image8.pubmatic.com/AdServer/ImgSync?p=") + o
                            }]
                        },
                        onBidWon: e => {
                            ! function(e) {
                                if (!e) return;
                                const {
                                    originalCurrency: t,
                                    currency: r,
                                    cpm: i,
                                    originalCpm: n,
                                    meta: o
                                } = e, s = t !== r && (0, a.fp)(e.getCpmInNewCurrency) ? e.getCpmInNewCurrency(t) : i, d = e.mediaType, l = o ? .mediaType;
                                C = C || {
                                    currency: r,
                                    originalCurrency: t,
                                    adjustment: []
                                };
                                const c = {
                                        cpmAdjustment: Number(((n - s) / n).toFixed(2)),
                                        mediaType: d,
                                        metaMediaType: l,
                                        cpm: s,
                                        originalCpm: n
                                    },
                                    p = C ? .adjustment ? .findIndex((e => e ? .mediaType === d && e ? .metaMediaType === l)); - 1 !== p ? C.adjustment.splice(p, 1, c) : C.adjustment.push(c)
                            }(e)
                        }
                    };
                (0, d.a$)(ee), (0, i.E)("pubmaticBidAdapter")
            }
        },
        e => {
            e.O(0, [802, 8498, 4472, 2316, 7464, 7769, 1085], (() => {
                return t = 755, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [2711], {
            2326: (e, t, r) => {
                var i = r(1748),
                    n = r(9201),
                    o = r(2372),
                    s = r(3556),
                    a = r(1933),
                    d = r(9794),
                    c = r(7464),
                    p = r(466),
                    u = r(3435),
                    l = r(8928),
                    m = r(6665),
                    g = r(3819),
                    x = r(9077);
                const b = "https://video-outstream.rubiconproject.com/apex-2.2.1.js";
                let f = a.$W.getConfig("rubicon") || {};
                a.$W.getConfig("rubicon", (e => {
                    (0, p.mergeDeep)(f, e.rubicon)
                }));
                let y = {};
                var h = {
                    1: "468x60",
                    2: "728x90",
                    5: "120x90",
                    7: "125x125",
                    8: "120x600",
                    9: "160x600",
                    10: "300x600",
                    13: "200x200",
                    14: "250x250",
                    15: "300x250",
                    16: "336x280",
                    17: "240x400",
                    19: "300x100",
                    31: "980x120",
                    32: "250x360",
                    33: "180x500",
                    35: "980x150",
                    37: "468x400",
                    38: "930x180",
                    39: "750x100",
                    40: "750x200",
                    41: "750x300",
                    42: "2x4",
                    43: "320x50",
                    44: "300x50",
                    48: "300x300",
                    53: "1024x768",
                    54: "300x1050",
                    55: "970x90",
                    57: "970x250",
                    58: "1000x90",
                    59: "320x80",
                    60: "320x150",
                    61: "1000x1000",
                    64: "580x500",
                    65: "640x480",
                    66: "930x600",
                    67: "320x480",
                    68: "1800x1000",
                    72: "320x320",
                    73: "320x160",
                    78: "980x240",
                    79: "980x300",
                    80: "980x400",
                    83: "480x300",
                    85: "300x120",
                    90: "548x150",
                    94: "970x310",
                    95: "970x100",
                    96: "970x210",
                    101: "480x320",
                    102: "768x1024",
                    103: "480x280",
                    105: "250x800",
                    108: "320x240",
                    113: "1000x300",
                    117: "320x100",
                    125: "800x250",
                    126: "200x600",
                    144: "980x600",
                    145: "980x150",
                    152: "1000x250",
                    156: "640x320",
                    159: "320x250",
                    179: "250x600",
                    195: "600x300",
                    198: "640x360",
                    199: "640x200",
                    213: "1030x590",
                    214: "980x360",
                    221: "1x1",
                    229: "320x180",
                    230: "2000x1400",
                    232: "580x400",
                    234: "6x6",
                    251: "2x2",
                    256: "480x820",
                    257: "400x600",
                    258: "500x200",
                    259: "998x200",
                    261: "480x480",
                    264: "970x1000",
                    265: "1920x1080",
                    274: "1800x200",
                    278: "320x500",
                    282: "320x400",
                    288: "640x380",
                    484: "720x1280",
                    524: "1x2",
                    548: "500x1000",
                    550: "980x480",
                    552: "300x200",
                    558: "640x640",
                    562: "300x431",
                    564: "320x431",
                    566: "320x300",
                    568: "300x150",
                    570: "300x125",
                    572: "250x350",
                    574: "620x891",
                    576: "610x877",
                    578: "980x552",
                    580: "505x656",
                    622: "192x160",
                    632: "1200x450",
                    634: "340x450",
                    680: "970x570",
                    682: "300x240",
                    684: "970x550",
                    686: "300x210",
                    688: "300x220",
                    690: "970x170",
                    710: "600x250",
                    712: "340x430"
                };
                (0, p._each)(h, ((e, t) => {
                    h[e] = t
                }));
                const _ = (0, n.A)({
                        request(e, t, r, n) {
                            const {
                                bidRequests: o
                            } = n, s = e(t, r, n);
                            var d;
                            s.cur = ["USD"], s.test = a.$W.getConfig("debug") ? 1 : 0, (0, u.J)(s, "ext.prebid.cache", {
                                vastxml: {
                                    returnCreative: !0 === f.returnVast
                                }
                            }), (0, u.J)(s, "ext.prebid.bidders", {
                                rubicon: {
                                    integration: f.int_type || "pbjs"
                                }
                            }), (0, u.J)(s, "ext.prebid.targeting.pricegranularity", {
                                ranges: {
                                    low: [{
                                        max: 5,
                                        increment: .5
                                    }],
                                    medium: [{
                                        max: 20,
                                        increment: .1
                                    }],
                                    high: [{
                                        max: 20,
                                        increment: .01
                                    }],
                                    auto: [{
                                        max: 5,
                                        increment: .05
                                    }, {
                                        min: 5,
                                        max: 10,
                                        increment: .1
                                    }, {
                                        min: 10,
                                        max: 20,
                                        increment: .5
                                    }],
                                    dense: [{
                                        max: 3,
                                        increment: .01
                                    }, {
                                        min: 3,
                                        max: 8,
                                        increment: .05
                                    }, {
                                        min: 8,
                                        max: 20,
                                        increment: .5
                                    }],
                                    custom: (d = a.$W).getConfig("customPriceBucket") && d.getConfig("customPriceBucket").buckets
                                }[d.getConfig("priceGranularity")]
                            });
                            const c = (0, i.m)().installedModules;
                            !c || c.length && -1 === c.indexOf("rubiconAnalyticsAdapter") || (0, u.J)(s, "ext.prebid.analytics", {
                                    rubicon: {
                                        "client-analytics": !0
                                    }
                                }),
                                function(e, t, r) {
                                    let i = {};
                                    const n = (0, g.D)(r, ...t.map((e => e.params.keywords)));
                                    t.forEach((t => {
                                        const r = {
                                                user: {
                                                    ext: {
                                                        data: { ...t.params.visitor
                                                        }
                                                    }
                                                },
                                                site: {
                                                    ext: {
                                                        data: { ...t.params.inventory
                                                        }
                                                    }
                                                }
                                            },
                                            n = e.imp.find((e => e.ext ? .prebid ? .bidder ? .rubicon ? .video ? .language));
                                        n && (r.site.content = {
                                            language: n.ext ? .prebid ? .bidder ? .rubicon ? .video ? .language
                                        }), i = (0, p.mergeDeep)(i, t.ortb2 || {}, r);
                                        const o = a.$W.getConfig("user.id");
                                        i.user.id = i.user.id || o
                                    })), (0, p.mergeDeep)(e, i), n && n.length && (0, u.J)(e, "site.keywords", n.join(","));
                                    delete e ? .ext ? .prebid ? .storedrequest
                                }(s, o, r.ortb2), delete s ? .ext ? .prebid ? .storedrequest, !0 === f.disableFloors && delete s.ext.prebid.floors;
                            return o.filter((e => "object" == typeof e.floorData)).length > 0 && (s.ext.prebid.floors = {
                                enabled: !1
                            }), s
                        },
                        imp(e, t, r) {
                            const i = R(t);
                            if (i.includes(d.D4) && 1 == i.length) return;
                            const n = e(t, r);
                            return n.id = t.adUnitCode, delete n.banner, "atf" === t.params.position && n.video && (n.video.pos = 1), "btf" === t.params.position && n.video && (n.video.pos = 3), delete n.ext ? .prebid ? .storedrequest, !0 === t.params.bidonmultiformat && i.length > 1 && (0, u.J)(n, "ext.prebid.bidder.rubicon.formats", i),
                                function(e, t) {
                                    "USD" != t.bidfloorcur && (delete t.bidfloor, delete t.bidfloorcur);
                                    if (!t.bidfloor) {
                                        const r = parseFloat((0, l.A)(e, "params.floor"));
                                        isNaN(r) || (t.bidfloor = r, t.bidfloorcur = "USD")
                                    }
                                }(t, n), n.id = y[n.id] ? n.id + y[n.id]++ : (y[n.id] = 2, n.id), n
                        },
                        bidResponse(e, t, r) {
                            const i = e(t, r);
                            i.meta.mediaType = (0, l.A)(t, "ext.prebid.type");
                            const {
                                bidRequest: n
                            } = r, [o, s] = "outstream" === n.mediaTypes.video ? .context ? $(n, d.G_) : [void 0, void 0];
                            return i.width = t.w || o || i.playerWidth || 0, i.height = t.h || s || i.playerHeight || 0, i.mediaType === d.G_ && "outstream" === n.mediaTypes.video.context && (i.renderer = function(e) {
                                const t = c.A4.install({
                                    id: e.adId,
                                    url: f.rendererUrl || b,
                                    config: f.rendererConfig || {},
                                    loaded: !1,
                                    adUnitCode: e.adUnitCode
                                });
                                try {
                                    t.setRender(j)
                                } catch (e) {
                                    (0, p.logWarn)("Prebid Error calling setRender on renderer", e)
                                }
                                return t
                            }(i)), (0, l.A)(t, "ext.bidder.rp.advid") && (0, u.J)(i, "meta.advertiserId", t.ext.bidder.rp.advid), i
                        },
                        context: {
                            netRevenue: !1 !== f.netRevenue,
                            ttl: 360
                        },
                        processors: o.m
                    }),
                    v = {
                        code: "rubicon",
                        gvlid: 52,
                        supportedMediaTypes: [d.D4, d.G_, d.s6],
                        isBidRequestValid: function(e) {
                            let t = !0;
                            if ("object" != typeof e.params) return !1;
                            for (let t = 0, r = ["accountId", "siteId", "zoneId"]; t < r.length; t++)
                                if (e.params[r[t]] = parseInt(e.params[r[t]]), isNaN(e.params[r[t]])) return (0, p.logError)("Rubicon: wrong format of accountId or siteId or zoneId."), !1;
                            const r = R(e, !0);
                            if (!r.length) return !1;
                            r.includes(d.G_) && (t = function(e) {
                                let t = !0;
                                const r = Object.prototype.toString.call([]),
                                    i = Object.prototype.toString.call(0);
                                var n = {
                                    mimes: r,
                                    protocols: r,
                                    linearity: i
                                };
                                return Object.keys(n).forEach((function(r) {
                                    Object.prototype.toString.call((0, l.A)(e, "mediaTypes.video." + r)) !== n[r] && (t = !1, (0, p.logError)("Rubicon: mediaTypes.video." + r + " is required and must be of type: " + n[r]))
                                })), t
                            }(e));
                            const i = [d.D4, d.s6].filter((e => r.includes(e))).length > 0;
                            return i ? t && i : t
                        },
                        buildRequests: function(e, t) {
                            let r = [];
                            const i = [];
                            let n;
                            if (n = e.filter((e => {
                                    const t = R(e) || [],
                                        {
                                            length: r
                                        } = t,
                                        {
                                            bidonmultiformat: i,
                                            video: n
                                        } = e.params || {};
                                    return 1 === r && (t.includes(d.G_) || t.includes(d.s6)) || 2 === r && !t.includes(d.D4) || n && t.includes(d.G_) || i && (t.includes(d.G_) || t.includes(d.s6))
                                })), n && n.length) {
                                const e = _.toORTB({
                                    bidRequests: n,
                                    bidderRequest: t
                                });
                                C(), i.push({
                                    method: "POST",
                                    url: `https://${f.videoHost||"prebid-server"}.rubiconproject.com/openrtb2/auction`,
                                    data: e,
                                    bidRequest: n
                                })
                            }
                            const o = e.filter((e => {
                                const t = R(e) || [],
                                    {
                                        bidonmultiformat: r,
                                        video: i
                                    } = e.params || {};
                                return t.includes(d.D4) && (1 === t.length || r || !r && !i || !r && i && !t.includes(d.G_))
                            }));
                            if (!0 !== f.singleRequest) r = i.concat(o.map((e => {
                                const r = v.createSlotParams(e, t);
                                return {
                                    method: "GET",
                                    url: `https://${f.bannerHost||"fastlane"}.rubiconproject.com/a/api/fastlane.json`,
                                    data: v.getOrderedParams(r).reduce(((e, t) => {
                                        const i = r[t];
                                        return (0, m.O8)(i) && "" !== i || (0, m.Et)(i) ? `${e}${O(t,i)}&` : e
                                    }), "") + `slots=1&rand=${Math.random()}`,
                                    bidRequest: e
                                }
                            })));
                            else {
                                const e = o.reduce(((e, t) => ((e[t.params.siteId] = e[t.params.siteId] || []).push(t), e)), {}),
                                    n = 10;
                                r = i.concat(Object.keys(e).reduce(((r, i) => (function(e, t) {
                                    const r = [];
                                    for (let i = 0; i < e.length; i += t) r.push(e.slice(i, i + t));
                                    return r
                                }(e[i], n).forEach((e => {
                                    const i = v.combineSlotUrlParams(e.map((e => v.createSlotParams(e, t))));
                                    r.push({
                                        method: "GET",
                                        url: `https://${f.bannerHost||"fastlane"}.rubiconproject.com/a/api/fastlane.json`,
                                        data: v.getOrderedParams(i).reduce(((e, t) => {
                                            const r = i[t];
                                            return (0, m.O8)(r) && "" !== r || (0, m.Et)(r) ? `${e}${O(t,r)}&` : e
                                        }), "") + `slots=${e.length}&rand=${Math.random()}`,
                                        bidRequest: e
                                    })
                                })), r)), []))
                            }
                            return r
                        },
                        getOrderedParams: function(e) {
                            const t = /^tg_v/,
                                r = /^tg_i/,
                                i = /^eid_|^tpid_/,
                                n = ["account_id", "site_id", "zone_id", "size_id", "alt_size_ids", "p_pos", "gdpr", "gdpr_consent", "us_privacy", "gpp", "gpp_sid", "rp_schain"].concat(Object.keys(e).filter((e => i.test(e)))).concat(["x_liverampidl", "ppuid", "rf", "p_geo.latitude", "p_geo.longitude", "kw"]).concat(Object.keys(e).filter((e => t.test(e)))).concat(Object.keys(e).filter((e => r.test(e)))).concat(["tk_flint", "x_source.tid", "l_pb_bid_id", "p_screen_res", "o_ae", "o_cdep", "rp_floor", "rp_secure", "tk_user_key"]);
                            return n.concat(Object.keys(e).filter((e => -1 === n.indexOf(e))))
                        },
                        combineSlotUrlParams: function(e) {
                            if (1 === e.length) return e[0];
                            const t = e.reduce((function(t, r, i) {
                                    return Object.keys(r).forEach((function(n) {
                                        t.hasOwnProperty(n) || (t[n] = new Array(e.length)), t[n].splice(i, 1, r[n])
                                    })), t
                                }), {}),
                                r = new RegExp("^([^;]*)(;\\1)+$");
                            return Object.keys(t).forEach((function(e) {
                                const i = t[e].join(";"),
                                    n = i.match(r);
                                t[e] = n ? n[1] : i
                            })), t
                        },
                        createSlotParams: function(e, t) {
                            e.startTime = (new Date).getTime();
                            const r = e.params,
                                i = $(e, "banner"),
                                [n, o] = r.latLong || [],
                                s = {
                                    account_id: r.accountId,
                                    site_id: r.siteId,
                                    zone_id: r.zoneId,
                                    size_id: i[0],
                                    alt_size_ids: i.slice(1).join(",") || void 0,
                                    rp_floor: (r.floor = parseFloat(r.floor)) >= .01 ? r.floor : void 0,
                                    rp_secure: "1",
                                    tk_flint: `${f.int_type||"pbjs_lite"}_v10.9.0`,
                                    "x_source.tid": t.ortb2 ? .source ? .tid,
                                    "x_imp.ext.tid": e.ortb2Imp ? .ext ? .tid,
                                    l_pb_bid_id: e.bidId,
                                    o_cdep: e.ortb2 ? .device ? .ext ? .cdep,
                                    ip: e.ortb2 ? .device ? .ip,
                                    ipv6: e.ortb2 ? .device ? .ipv6,
                                    p_screen_res: [window.screen.width, window.screen.height].join("x"),
                                    tk_user_key: r.userId,
                                    "p_geo.latitude": isNaN(parseFloat(n)) ? void 0 : parseFloat(n).toFixed(4),
                                    "p_geo.longitude": isNaN(parseFloat(o)) ? void 0 : parseFloat(o).toFixed(4),
                                    "tg_fl.eid": e.code,
                                    rf: A(e, t)
                                };
                            if ("function" == typeof e.getFloor && !f.disableFloors) {
                                let t;
                                try {
                                    t = e.getFloor({
                                        currency: "USD",
                                        mediaType: "banner",
                                        size: "*"
                                    })
                                } catch (e) {
                                    (0, p.logError)("Rubicon: getFloor threw an error: ", e)
                                }
                                s.rp_hard_floor = (0, m.Qd)(t) && "USD" === t.currency && !isNaN(parseInt(t.floor)) ? t.floor : void 0
                            }!0 === r.bidonmultiformat && (0, l.A)(e, "mediaTypes") && Object.keys(e.mediaTypes).length > 1 && (s.p_formats = Object.keys(e.mediaTypes).join(","));
                            const c = {
                                1: "atf",
                                3: "btf"
                            }[(0, l.A)(e, "mediaTypes.banner.pos")] || "";
                            s.p_pos = "atf" === r.position || "btf" === r.position ? r.position : c;
                            const u = a.$W.getConfig("user.id");
                            u && (s.ppuid = u), e ? .ortb2Imp ? .ext ? .ae && (s.o_ae = 1), "number" == typeof e ? .ortb2 ? .site ? .mobile && (s["p_site.mobile"] = e.ortb2.site.mobile),
                                function(e, t) {
                                    if (!1 === f.readTopics) return;
                                    const r = [1, 2, 5, 6, 7, 507].concat(f.sendSiteSegtax ? .map((e => Number(e))) || []),
                                        i = [4, 508].concat(f.sendUserSegtax ? .map((e => Number(e))) || []),
                                        n = e.ortb2 ? .user ? .data || [],
                                        o = e.ortb2 ? .site ? .content ? .data || [];
                                    n.forEach(k(t, "v", i)), o.forEach(k(t, "i", r))
                                }(t, s), e ? .ortb2 ? .user ? .ext ? .eids && e.ortb2.user.ext.eids.forEach((e => {
                                    let {
                                        source: t,
                                        uids: r = [],
                                        inserter: i,
                                        matcher: n,
                                        mm: o,
                                        ext: a = {}
                                    } = e;
                                    try {
                                        const e = r[0];
                                        if (!e) return;
                                        const a = e => [e.id, e.atype || "", "", i || "", n || "", o || "", e ? .ext ? .rtiPartner || e ? .ext ? .rtipartner || ""].join("^"),
                                            d = a(e);
                                        if (s[`eid_${t}`] = d, !s.ppuid) {
                                            const e = r.find((e => "ppuid" === e.ext ? .stype));
                                            e ? .id && (s.ppuid = e.id)
                                        }
                                    } catch (e) {
                                        (0, p.logWarn)("Rubicon: error reading eid:", {
                                            source: t,
                                            uids: r
                                        }, e)
                                    }
                                })), t.gdprConsent && ("boolean" == typeof t.gdprConsent.gdprApplies && (s.gdpr = Number(t.gdprConsent.gdprApplies)), s.gdpr_consent = t.gdprConsent.consentString), t.uspConsent && (s.us_privacy = encodeURIComponent(t.uspConsent)), t.gppConsent ? .gppString && (s.gpp = t.gppConsent.gppString, s.gpp_sid = t.gppConsent ? .applicableSections ? .toString()), s.rp_maxbids = t.bidLimit,
                                function(e, t, r) {
                                    const i = {
                                        user: {
                                            ext: {
                                                data: { ...e.params.visitor
                                                }
                                            }
                                        },
                                        site: {
                                            ext: {
                                                data: { ...e.params.inventory
                                                }
                                            }
                                        }
                                    };
                                    e.params.keywords && (i.site.keywords = (0, m.cy)(e.params.keywords) ? e.params.keywords.join(",") : e.params.keywords);
                                    const n = (0, p.mergeDeep)({}, e.ortb2 || {}, i),
                                        o = (0, l.A)(e.ortb2Imp, "ext") || {},
                                        s = (0, l.A)(e.ortb2Imp, "ext.data") || {},
                                        a = (0, l.A)(e, "ortb2Imp.ext.gpid"),
                                        c = (0, l.A)(n, "regs.ext.dsa"),
                                        u = {
                                            user: [4],
                                            site: [1, 2, 5, 6, 7]
                                        },
                                        g = {
                                            user: "tg_v.",
                                            site: "tg_i.",
                                            adserver: "tg_i.dfp_ad_unit_code",
                                            pbadslot: "tg_i.pbadslot",
                                            keywords: "kw"
                                        },
                                        x = function(e, t, r) {
                                            return "data" === t && Array.isArray(e) ? e.filter((e => e.segment && (0, l.A)(e, "ext.segtax") && u[r] && -1 !== u[r].indexOf((0, l.A)(e, "ext.segtax")))).map((e => {
                                                const t = e.segment.filter((e => e.id)).reduce(((e, t) => (e.push(t.id), e)), []);
                                                if (t.length > 0) return t.toString()
                                            })).toString() : ("object" != typeof e || Array.isArray(e)) && void 0 !== e ? Array.isArray(e) ? e.filter((e => {
                                                if ("object" != typeof e && void 0 !== e) return e.toString();
                                                (0, p.logWarn)("Rubicon: Filtered value: ", e, "for key", t, ": Expected value to be string, integer, or an array of strings/ints")
                                            })).toString() : e.toString() : void 0
                                        },
                                        b = function(e, t, i) {
                                            let n = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
                                            const o = x(e, i, t),
                                                s = g[i] && n ? `${g[i]}` : "data" === i ? `${g[t]}iab` : `${g[t]}${i}`;
                                            r[s] = r[s] ? r[s].concat(",", o) : o
                                        };
                                    if (t === d.D4) {
                                        ["site", "user"].forEach((e => {
                                            Object.keys(n[e]).forEach((t => {
                                                "site" === e && "content" === t && n[e][t].data ? b(n[e][t].data, e, "data") : "ext" !== t ? b(n[e][t], e, t) : n[e][t].data && Object.keys(n[e].ext.data).forEach((t => {
                                                    b(n[e].ext.data[t], e, t, !1)
                                                }))
                                            }))
                                        })), Object.keys(s).forEach((e => {
                                            "adserver" !== e ? b(s[e], "site", e) : "gam" === s[e].name && b(s[e].adslot, name, e)
                                        })), a && (r.p_gpid = a), c && Object.keys(c).length && (0, p.pick)(c, ["dsainfo", e => {
                                            r.dsainfo = e
                                        }, "dsarequired", e => {
                                            r.dsarequired = e
                                        }, "pubrender", e => {
                                            r.dsapubrender = e
                                        }, "datatopub", e => {
                                            r.dsadatatopubs = e
                                        }, "transparency", e => {
                                            Array.isArray(e) && e.length && (r.dsatransparency = e.reduce(((e, t) => {
                                                const r = t.domain || "";
                                                if (!r) return e;
                                                const i = t.dsaparams || t.params;
                                                return Array.isArray(i) && 0 !== i.length ? (e && (e += "~~"), e += `${r}~${i.join("_")}`) : e
                                            }), ""))
                                        }]), r["tg_i.pbadslot"] && delete r["tg_i.dfp_ad_unit_code"];
                                        const e = (0, l.A)(n, "device.sua");
                                        e && !1 !== f.chEnabled && (0, p.pick)(e, ["architecture", e => {
                                            r.m_ch_arch = e
                                        }, "bitness", e => {
                                            r.m_ch_bitness = e
                                        }, "browsers", e => {
                                            if (!Array.isArray(e)) return;
                                            const [t, i] = e.reduce(((e, t) => (e[0].push(`"${t?.brand}"|v="${t?.version?.[0]}"`), t ? .version ? .length > 1 && e[1].push(`"${t?.brand}"|v="${t?.version?.join?.(".")}"`), e)), [
                                                [],
                                                []
                                            ]);
                                            r.m_ch_ua = t ? .join ? .(","), r.m_ch_full_ver = i ? .join ? .(",")
                                        }, "mobile", e => {
                                            r.m_ch_mobile = `?${e}`
                                        }, "model", e => {
                                            r.m_ch_model = e
                                        }, "platform", e => {
                                            r.m_ch_platform = e ? .brand, r.m_ch_platform_ver = e ? .version ? .join ? .(".")
                                        }])
                                    } else Object.keys(o).length && (0, p.mergeDeep)(r.imp[0].ext, o), a && (r.imp[0].ext.gpid = a), (0, p.mergeDeep)(r, n)
                                }(e, d.D4, s), !0 === a.$W.getConfig("coppa") && (s.coppa = 1);
                            const g = e ? .ortb2 ? .source ? .ext ? .schain;
                            return g && I(g) && (s.rp_schain = v.serializeSupplyChain(g)), s
                        },
                        serializeSupplyChain: function(e) {
                            if (!I(e)) return "";
                            const {
                                ver: t,
                                complete: r,
                                nodes: i
                            } = e;
                            return `${t},${r}!${v.serializeSupplyChainNodes(i)}`
                        },
                        serializeSupplyChainNodes: function(e) {
                            const t = ["asi", "sid", "hp", "rid", "name", "domain"];
                            return e.map((e => t.map((t => encodeURIComponent(e[t] || ""))).join(","))).join("!")
                        },
                        interpretResponse: function(e, t) {
                            e = e.body;
                            const {
                                data: r
                            } = t;
                            if (!e || "object" != typeof e) return [];
                            if (e.seatbid) {
                                const t = (0, l.A)(e, "ext.errors.rubicon");
                                Array.isArray(t) && t.length > 0 && (0, p.logWarn)("Rubicon: Error in video response");
                                return _.fromORTB({
                                    request: r,
                                    response: e
                                }).bids
                            }
                            let i, n = e.ads,
                                o = 0;
                            const {
                                bidRequest: s
                            } = t;
                            if ("object" == typeof s && !Array.isArray(s) && R(s).includes(d.G_) && "object" == typeof n && (n = n[s.adUnitCode]), !Array.isArray(n) || n.length < 1) return [];
                            const a = n.reduce(((t, r, n) => {
                                    if (r.impression_id && i === r.impression_id ? o++ : i = r.impression_id, "ok" !== r.status) return t;
                                    const a = Array.isArray(s) ? s[n - o] : s;
                                    if (a && "object" == typeof a) {
                                        const e = {
                                            requestId: a.bidId,
                                            currency: "USD",
                                            creativeId: r.creative_id || `${r.network||""}-${r.advertiser||""}`,
                                            cpm: r.cpm || 0,
                                            dealId: r.deal,
                                            ttl: 360,
                                            netRevenue: !1 !== f.netRevenue,
                                            rubicon: {
                                                advertiserId: r.advertiser,
                                                networkId: r.network
                                            },
                                            meta: {
                                                advertiserId: r.advertiser,
                                                networkId: r.network,
                                                mediaType: d.D4
                                            }
                                        };
                                        r.creative_type && (e.mediaType = r.creative_type), r.dsa && Object.keys(r.dsa).length && (e.meta.dsa = r.dsa), r.adomain && (e.meta.advertiserDomains = Array.isArray(r.adomain) ? r.adomain : [r.adomain]), r.emulated_format && (e.meta.mediaType = r.emulated_format), r.creative_type === d.G_ ? (e.width = a.params.video.playerWidth, e.height = a.params.video.playerHeight, e.vastUrl = r.creative_depot_url, e.impression_id = r.impression_id, e.videoCacheKey = r.impression_id) : (e.ad = (c = r.script, `<html>\n<head><script type='text/javascript'>inDapIF=true;<\/script></head>\n<body style='margin : 0; padding: 0;'>\n\x3c!-- Rubicon Project Ad Tag --\x3e\n<div data-rp-impression-id='${r.impression_id}'>\n<script type='text/javascript'>${c}<\/script>\n</div>\n</body>\n</html>`), [e.width, e.height] = h[r.size_id].split("x").map((e => Number(e)))), e.rubiconTargeting = (Array.isArray(r.targeting) ? r.targeting : []).reduce(((e, t) => (e[t.key] = t.values[0], e)), {
                                            rpfl_elemid: a.adUnitCode
                                        }), t.push(e)
                                    } else(0, p.logError)(`Rubicon: bidRequest undefined at index position:${n}`, s, e);
                                    var c;
                                    return t
                                }), []).sort(((e, t) => (t.cpm || 0) - (e.cpm || 0))),
                                c = e.component_auction_config ? .map((e => ({
                                    config: e,
                                    bidId: e.bidId
                                })));
                            return c ? {
                                bids: a,
                                paapi: c
                            } : a
                        },
                        getUserSyncs: function(e, t, r, i, n) {
                            if (e.iframeEnabled) {
                                let e = (0, x.d)(r, i, n);
                                return e = Object.keys(e).length ? `?${(0,p.formatQS)(e)}` : "", {
                                    type: "iframe",
                                    url: `https://${f.syncHost||"eus"}.rubiconproject.com/usync.html` + e
                                }
                            }
                        }
                    };

                function A(e, t) {
                    let r;
                    return r = e.params.referrer ? e.params.referrer : t.refererInfo.page, e.params.secure ? r.replace(/^http:/i, "https:") : r
                }

                function j(e) {
                    const t = document.getElementById(e.adUnitCode);
                    ! function(e) {
                        const t = e.querySelector("div[id^='google_ads']");
                        t && t.style.setProperty("display", "none")
                    }(t),
                    function(e) {
                        const t = e.querySelector("script[id^='sas_script']"),
                            r = t && t.nextSibling;
                        r && "iframe" === r.localName && r.style.setProperty("display", "none")
                    }(t);
                    const r = { ...{
                            align: "center",
                            position: "append",
                            closeButton: !1,
                            label: void 0,
                            collapse: !0
                        },
                        ...e.renderer.getConfig()
                    };
                    e.renderer.push((() => {
                        window.MagniteApex.renderAd({
                            width: e.width,
                            height: e.height,
                            vastUrl: e.vastUrl,
                            placement: {
                                attachTo: `#${e.adUnitCode}`,
                                align: r.align,
                                position: r.position
                            },
                            closeButton: r.closeButton,
                            label: r.label,
                            collapse: r.collapse
                        })
                    }))
                }

                function $(e, t) {
                    const r = e.params;
                    if (t === d.G_) {
                        let t = [];
                        return r.video && r.video.playerWidth && r.video.playerHeight ? t = [r.video.playerWidth, r.video.playerHeight] : Array.isArray((0, l.A)(e, "mediaTypes.video.playerSize")) && 1 === e.mediaTypes.video.playerSize.length ? t = e.mediaTypes.video.playerSize[0] : Array.isArray(e.sizes) && e.sizes.length > 0 && Array.isArray(e.sizes[0]) && e.sizes[0].length > 1 && (t = e.sizes[0]), t
                    }
                    let i = [];
                    return Array.isArray(r.sizes) ? i = r.sizes : void 0 !== (0, l.A)(e, "mediaTypes.banner.sizes") ? i = S(e.mediaTypes.banner.sizes) : Array.isArray(e.sizes) && e.sizes.length > 0 ? i = S(e.sizes) : (0, p.logWarn)("Rubicon: no sizes are setup or found"),
                        function(e) {
                            const t = [15, 2, 9];
                            return e.sort(((e, r) => {
                                const i = t.indexOf(e),
                                    n = t.indexOf(r);
                                return i > -1 || n > -1 ? -1 === i ? 1 : -1 === n ? -1 : i - n : e - r
                            }))
                        }(i)
                }

                function k(e, t, r) {
                    return i => {
                        const n = Number(i.ext ? .segtax);
                        r.includes(n) && (e[`tg_${t}.tax${n}`] = i.segment ? .map((e => e.id)).join(","))
                    }
                }

                function S(e) {
                    return (0, p.parseSizesInput)(e).reduce(((e, t) => {
                        const r = parseInt(h[t], 10);
                        return r && e.push(r), e
                    }), [])
                }

                function R(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                    const r = [];
                    if (function(e) {
                            let t = void 0 !== (0, l.A)(e, `mediaTypes.${d.G_}`);
                            const r = void 0 !== (0, l.A)(e, `mediaTypes.${d.D4}`),
                                i = void 0 !== (0, l.A)(e, "params.bidonmultiformat"),
                                n = "object" != typeof(0, l.A)(e, "params.video");
                            return !(!t || !i) || (r && n && (t = !1), t && n && (0, u.J)(e, "params.video", {}), t)
                        }(e)) {
                        if (-1 === ["outstream", "instream"].indexOf((0, l.A)(e, `mediaTypes.${d.G_}.context`))) return t && (0, p.logError)("Rubicon: mediaTypes.video.context must be outstream or instream"), r;
                        if ($(e, d.G_).length < 2) return t && (0, p.logError)("Rubicon: could not determine the playerSize of the video"), r;
                        t && (0, p.logMessage)("Rubicon: making video request for adUnit", e.adUnitCode), r.push(d.G_)
                    }
                    if (void 0 !== (0, l.A)(e, `mediaTypes.${d.s6}`) && r.push(d.s6), void 0 !== (0, l.A)(e, `mediaTypes.${d.D4}`)) {
                        if (0 === $(e, d.D4).length) return t && (0, p.logError)("Rubicon: could not determine the sizes for banner request"), r;
                        t && (0, p.logMessage)("Rubicon: making banner request for adUnit", e.adUnitCode), r.push(d.D4)
                    }
                    return r
                }
                const C = () => {
                    y = {}
                };

                function I(e) {
                    let t = !1;
                    const r = ["asi", "sid", "hp"];
                    return e.nodes ? (t = e.nodes.reduce(((e, t) => e ? r.every((e => t.hasOwnProperty(e))) : e), !0), t || (0, p.logError)("Rubicon: required schain params missing"), t) : t
                }

                function O(e, t) {
                    return "rp_schain" === e ? `rp_schain=${t}` : `${e}=${encodeURIComponent(t)}`
                }(0, s.a$)(v), (0, i.E)("rubiconBidAdapter")
            }
        },
        e => {
            e.O(0, [802, 8498, 7618, 6550, 7247, 7769, 1085], (() => {
                return t = 2326, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [5496], {
            8959: (e, o, t) => {
                var n = t(1748),
                    r = t(466),
                    d = t(2592),
                    i = t(1443),
                    a = t(1385),
                    u = t(736),
                    s = t(8074);
                const c = (0, i.vM)({
                        moduleType: u.fW,
                        moduleName: "sharedId"
                    }),
                    l = "cookie",
                    m = "html5",
                    p = "_pubcid_optout",
                    f = "PublisherCommonId";

                function g(e, o) {
                    if (o === l) return c.getCookie(e);
                    if (o === m && c.hasLocalStorage()) {
                        const o = c.getDataFromLocalStorage(`${e}_exp`);
                        if (!o) return c.getDataFromLocalStorage(e);
                        if (new Date(o).getTime() - Date.now() > 0) return c.getDataFromLocalStorage(e)
                    }
                }

                function I(e, o) {
                    return function(t, n) {
                        o ? b(o, e, (() => {
                            t(n() || e)
                        }))() : t(e)
                    }
                }

                function b(e) {
                    let o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                        t = arguments.length > 2 ? arguments[2] : void 0;
                    if (!e) return;
                    const n = (0, r.parseUrl)(e);
                    n.search.id = encodeURIComponent("pubcid:" + o);
                    const d = (0, r.buildUrl)(n);
                    return function() {
                        (0, r.triggerPixel)(d, t)
                    }
                }

                function h() {
                    return !!(c.cookiesAreEnabled() && g(p, l) || c.hasLocalStorage() && g(p, m))
                }
                const v = {
                    name: "sharedId",
                    aliasName: "pubCommonId",
                    gvlid: a.B1,
                    disclosureURL: "local://prebid/sharedId-optout.json",
                    decode(e, o) {
                        if (h()) return void(0, r.logInfo)("PubCommonId decode: Has opted-out");
                        (0, r.logInfo)(" Decoded value PubCommonId " + e);
                        return {
                            pubcid: e
                        }
                    },
                    getId: function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            o = arguments.length > 1 ? arguments[1] : void 0,
                            t = arguments.length > 2 ? arguments[2] : void 0;
                        if (h()) return void(0, r.logInfo)("PubCommonId: Has opted-out");
                        if (o ? .coppa) return void(0, r.logInfo)("PubCommonId: IDs not provided for coppa requests, exiting PubCommonId");
                        const {
                            params: {
                                create: n = !0,
                                pixelUrl: d
                            } = {}
                        } = e;
                        let i = t;
                        if (!i) {
                            try {
                                "object" == typeof window[f] && (i = window[f].getId())
                            } catch (e) {}
                            i || (i = n && (0, r.hasDeviceAccess)() ? (0, r.generateUUID)() : void 0)
                        }
                        return {
                            id: i,
                            callback: I(i, d)
                        }
                    },
                    extendId: function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            o = arguments.length > 1 ? arguments[1] : void 0,
                            t = arguments.length > 2 ? arguments[2] : void 0;
                        if (h()) return (0, r.logInfo)("PubCommonId: Has opted-out"), {
                            id: void 0
                        };
                        if (o ? .coppa) return void(0, r.logInfo)("PubCommonId: IDs not provided for coppa requests, exiting PubCommonId");
                        const {
                            params: {
                                extend: n = !1,
                                pixelUrl: d
                            } = {}
                        } = e;
                        if (n) {
                            if (d) {
                                return {
                                    callback: b(d, t)
                                }
                            }
                            return {
                                id: t
                            }
                        }
                    },
                    domainOverride: (0, s.w)(c, "sharedId"),
                    eids: {
                        pubcid(e, o) {
                            const t = {
                                source: "pubcid.org",
                                uids: e.map((e => ({
                                    id: e,
                                    atype: 1
                                })))
                            };
                            return null != o ? .params ? .inserter && (t.inserter = o.params.inserter), t
                        }
                    }
                };
                (0, d.bz)("userId", v), (0, n.E)("sharedIdSystem")
            }
        },
        e => {
            e.O(0, [2764, 802, 7769, 1085], (() => {
                return o = 8959, e(e.s = o);
                var o
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [89], {
            3240: (e, t, r) => {
                var a = r(1748),
                    n = r(9794),
                    i = r(1933),
                    s = r(9201),
                    o = r(4603),
                    d = r(3556),
                    p = r(466),
                    l = r(8928),
                    c = r(6665),
                    u = r(1443);
                const m = "sharethrough";
                let g = {},
                    b = 0,
                    y = null;
                const v = (0, u.vM)({
                    bidderCode: m
                });
                const h = {
                        getProtocol: function() {
                            return window.location.protocol
                        }
                    },
                    x = (0, s.A)({
                        context: {
                            netRevenue: !0,
                            ttl: 360
                        }
                    }),
                    f = {
                        code: m,
                        supportedMediaTypes: [n.G_, n.D4, n.s6],
                        gvlid: 80,
                        isBidRequestValid: e => !!e.params.pkey,
                        buildRequests: (e, t) => {
                            const r = t.timeout,
                                a = t.ortb2 || {},
                                n = h.getProtocol().indexOf("http") < 0 || h.getProtocol().indexOf("https") > -1,
                                s = {
                                    id: (0, p.generateUUID)(),
                                    at: 1,
                                    cur: ["USD"],
                                    tmax: r,
                                    site: {
                                        domain: (0, l.A)(t, "refererInfo.domain", window.location.hostname),
                                        page: (0, l.A)(t, "refererInfo.page", window.location.href),
                                        ref: (0, l.A)(t, "refererInfo.ref"),
                                        ...a.site
                                    },
                                    device: {
                                        ua: navigator.userAgent,
                                        language: navigator.language,
                                        js: 1,
                                        dnt: "1" === navigator.doNotTrack ? 1 : 0,
                                        h: window.screen.height,
                                        w: window.screen.width,
                                        ext: {}
                                    },
                                    regs: {
                                        coppa: !0 === i.$W.getConfig("coppa") ? 1 : 0,
                                        ext: {}
                                    },
                                    source: {
                                        tid: t.ortb2 ? .source ? .tid,
                                        ext: {
                                            version: "10.9.0",
                                            str: "4.3.0",
                                            schain: e[0] ? .ortb2 ? .source ? .ext ? .schain
                                        }
                                    },
                                    bcat: (0, l.A)(t.ortb2, "bcat") || e[0].params.bcat || [],
                                    badv: (0, l.A)(t.ortb2, "badv") || e[0].params.badv || [],
                                    test: 0
                                };
                            if (s.user = a.user ? ? {}, s.user.ext || (s.user.ext = {}), s.user.ext.eids = e[0].userIdAsEids || [], e[0].params.equativNetworkId) {
                                y = !0, b = e[0].params.equativNetworkId, s.site.publisher = {
                                    id: e[0].params.equativNetworkId,
                                    ...s.site.publisher
                                };
                                const t = v.getDataFromLocalStorage(o.mN);
                                t && (s.user.buyeruid = t)
                            }
                            if (t.ortb2 ? .device ? .ext ? .cdep && (s.device.ext.cdep = t.ortb2.device.ext.cdep), t ? .ortb2 ? .device && (0, p.mergeDeep)(s.device, t.ortb2.device), t.gdprConsent) {
                                const e = !0 === t.gdprConsent.gdprApplies;
                                s.regs.ext.gdpr = e ? 1 : 0, e && (s.user.ext.consent = t.gdprConsent.consentString)
                            }
                            t.uspConsent && (s.regs.ext.us_privacy = t.uspConsent, s.regs.us_privacy = t.uspConsent), t ? .gppConsent ? .gppString ? (s.regs.gpp = t.gppConsent.gppString, s.regs.gpp_sid = t.gppConsent.applicableSections) : t ? .ortb2 ? .regs ? .gpp && (s.regs.ext.gpp = t.ortb2.regs.gpp, s.regs.ext.gpp_sid = t.ortb2.regs.gpp_sid), t ? .ortb2 ? .regs ? .ext ? .dsa && (s.regs.ext.dsa = t.ortb2.regs.ext.dsa);
                            const d = e.map((e => {
                                const r = {
                                        ext: {}
                                    },
                                    a = (0, l.A)(e, "ortb2Imp.ext.tid");
                                a && (r.ext.tid = a);
                                const i = (0, l.A)(e, "ortb2Imp.ext.gpid");
                                i && (r.ext.gpid = i);
                                const s = (0, l.A)(e, "mediaTypes.native"),
                                    o = (0, l.A)(e, "mediaTypes.video");
                                if (t.paapi ? .enabled && e.mediaTypes.banner && (0, p.mergeDeep)(r, {
                                        ext: {
                                            ae: 1
                                        }
                                    }), o) {
                                    let [e, t] = [640, 360];
                                    o.playerSize && o.playerSize[0] && o.playerSize[0][0] && o.playerSize[0][1] && ([e, t] = o.playerSize[0]);
                                    const a = (e, t, r) => {
                                        if (["api", "battr", "mimes", "playbackmethod", "protocols"].includes(e)) {
                                            if ((!Array.isArray(t[e]) || 0 === t[e].length) && t[e]) return void(0, p.logWarn)(`Sharethrough: Invalid video request property: "${e}" must be an array with at least 1 entry.  Value supplied: "${t[e]}".  This will not be added to the bid request.`)
                                        }
                                        t[e] && (r.video[e] = t[e])
                                    };
                                    r.video = {
                                        pos: o.pos ? ? 0,
                                        topframe: (0, p.inIframe)() ? 0 : 1,
                                        w: e,
                                        h: t
                                    };
                                    const n = ["api", "battr", "companiontype", "delivery", "linearity", "maxduration", "mimes", "minduration", "placement", "playbackmethod", "plcmt", "protocols", "skip", "skipafter", "skipmin", "startdelay"];
                                    y || n.push("companionad"), n.forEach((e => {
                                        a(e, o, r)
                                    }))
                                } else if (y && s) {
                                    const a = x.toORTB({
                                        bidRequests: [e],
                                        bidderRequest: t
                                    });
                                    r.native = { ...a.imp[0].native
                                    }
                                } else {
                                    r.banner = {
                                        pos: (0, l.A)(e, "mediaTypes.banner.pos", 0),
                                        topframe: (0, p.inIframe)() ? 0 : 1,
                                        format: e.sizes.map((e => ({
                                            w: +e[0],
                                            h: +e[1]
                                        })))
                                    };
                                    const t = (0, l.A)(e, "mediaTypes.banner.battr", null) || (0, l.A)(e, "ortb2Imp.banner.battr");
                                    t && (r.banner.battr = t)
                                }
                                const d = y ? e.adUnitCode : String(e.params.pkey);
                                return {
                                    id: e.bidId,
                                    tagid: d,
                                    secure: n ? 1 : 0,
                                    bidfloor: I(e),
                                    ...r
                                }
                            })).filter((e => !!e));
                            let c = [];
                            if (y) {
                                const t = e[0],
                                    r = i.$W.getConfig("currency.adServerCurrency") || "USD";
                                c = (0, o.Fd)(d, t, r, g, "stx")
                            }
                            return d.map((e => ({
                                method: "POST",
                                url: y ? "https://ssb.smartadserver.com/api/bid?callerId=233" : "https://btlr.sharethrough.com/universal/v1?supply_id=WYu2BXv1",
                                data: { ...s,
                                    imp: y ? c : [e]
                                }
                            })))
                        },
                        interpretResponse: (e, t) => {
                            let {
                                body: r
                            } = e;
                            if (!r || !r.seatbid || 0 === r.seatbid.length || !r.seatbid[0].bid || 0 === r.seatbid[0].bid.length) return [];
                            const a = r.ext ? .auctionConfigs,
                                i = t.data.imp[0],
                                s = r.seatbid[0].bid.map((e => {
                                    const t = {
                                        requestId: y ? g[e.impid] : e.impid,
                                        width: +e.w,
                                        height: +e.h,
                                        cpm: +e.price,
                                        creativeId: e.crid,
                                        dealId: e.dealid || null,
                                        mediaType: i.video ? n.G_ : i.native ? n.s6 : n.D4,
                                        currency: r.cur || "USD",
                                        netRevenue: !0,
                                        ttl: "number" == typeof e.exp && e.exp > 0 ? e.exp : 360,
                                        ad: e.adm,
                                        nurl: e.nurl,
                                        meta: {
                                            advertiserDomains: e.adomain || [],
                                            networkId: e.ext ? .networkId || null,
                                            networkName: e.ext ? .networkName || null,
                                            agencyId: e.ext ? .agencyId || null,
                                            agencyName: e.ext ? .agencyName || null,
                                            advertiserId: e.ext ? .advertiserId || null,
                                            advertiserName: e.ext ? .advertiserName || null,
                                            brandId: e.ext ? .brandId || null,
                                            brandName: e.ext ? .brandName || null,
                                            demandSource: e.ext ? .demandSource || null,
                                            dchain: e.ext ? .dchain || null,
                                            primaryCatId: e.ext ? .primaryCatId || null,
                                            secondaryCatIds: e.ext ? .secondaryCatIds || null,
                                            mediaType: e.ext ? .mediaType || null
                                        }
                                    };
                                    return t.mediaType === n.G_ ? (t.ttl = 3600, t.vastXml = e.adm) : t.mediaType === n.s6 && (t.native = {
                                        ortb: JSON.parse(e.adm)
                                    }), t
                                }));
                            return a && !y ? {
                                bids: s,
                                paapi: r.ext ? .auctionConfigs || {}
                            } : s
                        },
                        getUserSyncs: (e, t, r) => {
                            if (y) return (0, o.Wz)(e, t, r, b, v);
                            return e.pixelEnabled && void 0 !== (0, l.A)(t, "0.body.cookieSyncUrls") ? t[0].body.cookieSyncUrls.map((e => ({
                                type: "image",
                                url: e
                            }))) : []
                        },
                        onTimeout: e => {},
                        onBidWon: e => {},
                        onSetTargeting: e => {}
                    };

                function I(e) {
                    let t = null;
                    if ("function" == typeof e.getFloor) {
                        const r = e.getFloor({
                            currency: "USD",
                            mediaType: e.mediaTypes && e.mediaTypes.video ? "video" : "banner",
                            size: e.sizes.map((e => ({
                                w: e[0],
                                h: e[1]
                            })))
                        });
                        (0, c.Qd)(r) && "USD" === r.currency && !isNaN(parseFloat(r.floor)) && (t = parseFloat(r.floor))
                    }
                    return null !== t ? t : 0
                }(0, d.a$)(f), (0, a.E)("sharethroughBidAdapter")
            }
        },
        e => {
            e.O(0, [802, 8498, 4577, 467, 7769, 1085], (() => {
                return t = 3240, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [8723], {
            130: (e, t, r) => {
                var i = r(1748),
                    s = r(6665),
                    n = r(466),
                    a = r(8928),
                    o = r(3435),
                    d = r(3556),
                    p = r(9794);
                const c = { ...r(5056).Z,
                        placement: e => (0, s.Fq)(e) && e >= 1 && e <= 5,
                        plcmt: e => (0, s.Fq)(e) && e >= 1 && e <= 4,
                        delivery: e => Array.isArray(e) && e.every((e => e >= 1 && e <= 3)),
                        pos: e => (0, s.Fq)(e) && e >= 1 && e <= 7
                    },
                    l = {
                        mimes: c.mimes,
                        maxduration: c.maxduration,
                        protocols: c.protocols
                    },
                    u = {
                        code: "sovrn",
                        supportedMediaTypes: [p.D4, p.G_],
                        gvlid: 13,
                        isBidRequestValid: function(e) {
                            const t = e ? .mediaTypes ? .video;
                            return !(!e.params.tagid || isNaN(parseFloat(e.params.tagid)) || !isFinite(e.params.tagid) || t && !Object.keys(l).every((e => l[e](t[e]))))
                        },
                        buildRequests: function(e, t) {
                            try {
                                const r = [];
                                let i, d, p, l;
                                (0, n._each)(e, (function(e) {
                                    !p && e.userIdAsEids && (p = e.userIdAsEids, p.forEach((function(e) {
                                        e.uids && e.uids[0] && "criteo.com" === e.source && (l = e.uids[0].id)
                                    })));
                                    const o = e ? .ortb2 ? .source ? .ext ? .schain;
                                    o && (d = d || o), i = i || (0, n.getBidIdParameter)("iv", e.params);
                                    const u = {
                                        adunitcode: e.adUnitCode,
                                        id: e.bidId,
                                        tagid: String((0, n.getBidIdParameter)("tagid", e.params)),
                                        bidfloor: m(e)
                                    };
                                    if ((0, a.A)(e, "mediaTypes.banner")) {
                                        let t = (0, a.A)(e, "mediaTypes.banner.sizes") || e.sizes;
                                        t = (0, s.cy)(t) && (0, s.cy)(t[0]) ? t : [t], t = t.filter((e => (0, s.cy)(e)));
                                        const r = t.map((e => ({
                                            w: parseInt(e[0], 10),
                                            h: parseInt(e[1], 10)
                                        })));
                                        u.banner = {
                                            format: r,
                                            w: 1,
                                            h: 1
                                        }
                                    }(0, a.A)(e, "mediaTypes.video") && (u.video = function(e) {
                                        const t = {},
                                            r = (0, a.A)(e, "sizes"),
                                            i = (0, a.A)(e, "mediaTypes.video", {}),
                                            s = (0, a.A)(e, "params.video", {}),
                                            o = {};
                                        if (r) {
                                            const e = Array.isArray(r[0]) ? r[0] : r;
                                            o.w = e[0], o.h = e[1]
                                        } else if (Array.isArray(i.playerSize)) {
                                            const e = Array.isArray(i.playerSize[0]) ? i.playerSize[0] : i.playerSize;
                                            o.w = e[0], o.h = e[1]
                                        }
                                        const d = { ...o,
                                            ...i,
                                            ...s
                                        };
                                        return Object.keys(c).forEach((e => {
                                            d.hasOwnProperty(e) && (c[e](d[e]) ? t[e] = d[e] : (0, n.logWarn)(`The OpenRTB video param ${e} has been skipped due to misformating. Please refer to OpenRTB 2.5 spec.`))
                                        })), t
                                    }(e)), u.ext = (0, n.getBidIdParameter)("ext", e.ortb2Imp) || void 0;
                                    const g = (0, n.getBidIdParameter)("segments", e.params);
                                    g && (u.ext = u.ext || {}, u.ext.deals = g.split(",").map((e => e.trim())));
                                    const y = e ? .ortb2Imp ? .ext ? .ae;
                                    t.paapi ? .enabled && (0, s.Fq)(y) ? (u.ext = u.ext || {}, u.ext.ae = y) : u.ext ? .ae && delete u.ext.ae, r.push(u)
                                }));
                                const u = t.ortb2 || {},
                                    g = u.site || {};
                                g.page = t.refererInfo.page, g.domain = t.refererInfo.domain;
                                const y = (0, a.A)(t, "timeout"),
                                    b = {
                                        id: (0, n.getUniqueIdentifierStr)(),
                                        imp: r,
                                        site: g,
                                        user: u.user || {},
                                        tmax: y
                                    };
                                d && (b.source = {
                                    ext: {
                                        schain: d
                                    }
                                });
                                const f = (0, a.A)(t, "ortb2.source.tid");
                                f && (0, o.J)(b, "source.tid", f);
                                (0, a.A)(t, "ortb2.regs.coppa") && (0, o.J)(b, "regs.coppa", 1);
                                const h = (0, a.A)(t, "ortb2.bcat");
                                h && (0, o.J)(b, "bcat", h), t.gdprConsent && ((0, o.J)(b, "regs.ext.gdpr", +t.gdprConsent.gdprApplies), (0, o.J)(b, "user.ext.consent", t.gdprConsent.consentString)), t.uspConsent && (0, o.J)(b, "regs.ext.us_privacy", t.uspConsent), t.gppConsent && ((0, o.J)(b, "regs.gpp", t.gppConsent.gppString), (0, o.J)(b, "regs.gpp_sid", t.gppConsent.applicableSections)), t ? .ortb2 ? .device && (b.device = b.device || {}, (0, n.mergeDeep)(b.device, t.ortb2.device)), p && ((0, o.J)(b, "user.ext.eids", p), l && (0, o.J)(b, "user.ext.prebid_criteoid", l));
                                let v = "https://ap.lijit.com/rtb/bid?src=prebid_prebid_10.9.0";
                                return i && (v += `&iv=${i}`), {
                                    method: "POST",
                                    url: v,
                                    data: JSON.stringify(b),
                                    options: {
                                        contentType: "text/plain"
                                    }
                                }
                            } catch (e) {
                                (0, n.logError)("Could not build bidrequest, error deatils:", e)
                            }
                        },
                        interpretResponse: function(e) {
                            let {
                                body: {
                                    id: t,
                                    seatbid: r,
                                    ext: i
                                }
                            } = e;
                            if (!t || !r || !Array.isArray(r)) return [];
                            try {
                                const e = r.filter((e => e)).map((e => e.bid.map((e => {
                                    const t = {
                                        requestId: e.impid,
                                        cpm: parseFloat(e.price),
                                        width: parseInt(e.w),
                                        height: parseInt(e.h),
                                        creativeId: e.crid || e.id,
                                        dealId: e.dealid || null,
                                        currency: "USD",
                                        netRevenue: !0,
                                        mediaType: 2 == e.mtype ? p.G_ : p.D4,
                                        ttl: e.ext ? .ttl || 90,
                                        meta: {
                                            advertiserDomains: e && e.adomain ? e.adomain : []
                                        }
                                    };
                                    return 2 == e.mtype ? t.vastXml = decodeURIComponent(e.adm) : t.ad = e.nurl ? decodeURIComponent(`${e.adm}<img src="${e.nurl}">`) : decodeURIComponent(e.adm), t
                                })))).flat();
                                let t = null;
                                if ((0, s.cy)(i ? .igbid)) {
                                    const e = i.seller,
                                        r = i.decisionLogicUrl,
                                        a = i.sellerTimeout;
                                    i.igbid.filter((e => {
                                        return t = e, !(0, n.isEmptyStr)(t.impid) && (0, s.cy)(t.igbuyer) && t.igbuyer.length;
                                        var t
                                    })).forEach((i => {
                                        const s = {};
                                        i.igbuyer.filter((e => {
                                            return t = e, !(0, n.isEmptyStr)(t.igdomain);
                                            var t
                                        })).forEach((e => {
                                            s[e.igdomain] = e.buyerdata
                                        }));
                                        const o = [...Object.keys(s)];
                                        o.length && (t = t || {}, t[i.impid] = {
                                            seller: e,
                                            decisionLogicUrl: r,
                                            sellerTimeout: a,
                                            interestGroupBuyers: o,
                                            perBuyerSignals: s
                                        })
                                    }))
                                }
                                return t ? (t = Object.entries(t).map((e => {
                                    let [t, r] = e;
                                    return {
                                        bidId: t,
                                        config: Object.assign({
                                            auctionSignals: {}
                                        }, r)
                                    }
                                })), {
                                    bids: e,
                                    paapi: t
                                }) : e
                            } catch (e) {
                                return (0, n.logError)("Could not interpret bidresponse, error details:", e), e
                            }
                        },
                        getUserSyncs: function(e, t, r, i, s) {
                            try {
                                const n = [];
                                if (t && 0 !== t.length) {
                                    if (e.iframeEnabled) {
                                        const e = t.filter((e => (0, a.A)(e, "body.ext.iid"))).map((e => e.body.ext.iid)),
                                            o = [];
                                        r && r.gdprApplies && "string" == typeof r.consentString && o.push(["gdpr_consent", r.consentString]), i && o.push(["us_privacy", i]), s && (o.push(["gpp", s.gppString]), o.push(["gpp_sid", s.applicableSections])), e[0] && (o.push(["informer", e[0]]), n.push({
                                            type: "iframe",
                                            url: "https://ce.lijit.com/beacon?" + o.map((e => e.join("="))).join("&")
                                        }))
                                    }
                                    e.pixelEnabled && t.filter((e => (0, a.A)(e, "body.ext.sync.pixels"))).reduce(((e, t) => e.concat(t.body.ext.sync.pixels)), []).map((e => e.url)).forEach((e => n.push({
                                        type: "image",
                                        url: e
                                    })))
                                }
                                return n
                            } catch (e) {
                                return []
                            }
                        }
                    };

                function m(e) {
                    const t = e.getFloor && "function" == typeof e.getFloor ? e.getFloor({
                            currency: "USD",
                            mediaType: e.mediaTypes && e.mediaTypes.banner ? "banner" : "video",
                            size: "*"
                        }) : {},
                        r = parseFloat(t ? .floor);
                    if (!isNaN(r)) return r;
                    const i = parseFloat((0, n.getBidIdParameter)("bidfloor", e.params));
                    return isNaN(i) ? void 0 : i
                }(0, d.a$)(u), (0, i.E)("sovrnBidAdapter")
            }
        },
        e => {
            e.O(0, [9498, 802, 7769, 1085], (() => {
                return t = 130, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [4085], {
            1492: (e, n, t) => {
                var r = t(1748),
                    o = t(466),
                    s = t(8928),
                    u = t(1933),
                    p = t(8668),
                    i = t(1385),
                    l = t(8014),
                    c = t(1418),
                    d = t(736),
                    a = t(5291),
                    f = t(3202),
                    g = t(5808),
                    h = t(2201);
                const v = {
                        purpose: {},
                        feature: {}
                    },
                    m = {
                        purpose: !1,
                        feature: "specialFeatureOptins"
                    },
                    y = {
                        storage: {
                            type: "purpose",
                            default: {
                                purpose: "storage",
                                enforcePurpose: !0,
                                enforceVendor: !0,
                                vendorExceptions: []
                            },
                            id: 1
                        },
                        basicAds: {
                            type: "purpose",
                            id: 2,
                            default: {
                                purpose: "basicAds",
                                enforcePurpose: !0,
                                enforceVendor: !0,
                                vendorExceptions: []
                            }
                        },
                        personalizedAds: {
                            type: "purpose",
                            id: 4,
                            default: {
                                purpose: "personalizedAds",
                                enforcePurpose: !0,
                                enforceVendor: !0,
                                vendorExceptions: [],
                                eidsRequireP4Consent: !1
                            }
                        },
                        measurement: {
                            type: "purpose",
                            id: 7,
                            default: {
                                purpose: "measurement",
                                enforcePurpose: !0,
                                enforceVendor: !0,
                                vendorExceptions: []
                            }
                        },
                        transmitPreciseGeo: {
                            type: "feature",
                            id: 1,
                            default: {
                                purpose: "transmitPreciseGeo",
                                enforcePurpose: !0,
                                enforceVendor: !0,
                                vendorExceptions: []
                            }
                        }
                    },
                    E = new Set,
                    B = new Set,
                    A = new Set,
                    q = new Set,
                    C = new Set,
                    $ = new Set;
                let k = !1,
                    P = !1;
                const b = [d.tW, d.fW, d.Tn, d.zu],
                    w = "TCF2",
                    D = [],
                    W = [2],
                    x = [2, 7, 9, 10];

                function O(e, n, t, r) {
                    const o = (0, s.A)(e, `vendorData.${n}`);
                    return !!o ? .consents ? .[t] || r && !!o ? .legitimateInterests ? .[t]
                }

                function V(e, n, t, r) {
                    let o;
                    if (!1 !== m[n]) o = !!(0, s.A)(e, `vendorData.${m[n]}.${t}`);
                    else {
                        const [n, s] = r === i.B1 ? ["publisher", x] : ["purpose", W];
                        o = O(e, n, t, s.includes(t))
                    }
                    return {
                        purpose: o,
                        vendor: O(e, "vendor", r, W.includes(t))
                    }
                }

                function S(e, n, t, r) {
                    const o = y[e.purpose];
                    if ((e.vendorExceptions || []).includes(t)) return !0;
                    const s = e.enforceVendor && !(r === i.B1 || (e.softVendorExceptions || []).includes(t)),
                        {
                            purpose: u,
                            vendor: p
                        } = V(n, o.type, o.id, r);
                    return (!e.enforcePurpose || u) && (!s || p)
                }

                function T(e, n) {
                    let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => null;
                    return function(s) {
                        const p = i.mW.getConsentData(),
                            l = s[a.iK];
                        if (function(e, n, t) {
                                return null == e && i.mW.enabled ? ((0, o.logWarn)(`Attempting operation that requires purpose ${n} consent while consent data is not available${t?` (module: ${t})`:""}. Assuming no consent was given.`), !0) : e && e.gdprApplies
                            }(p, e, l)) {
                            const e = function(e, n, t) {
                                    if (n) {
                                        const r = u.$W.getConfig("gvlMapping");
                                        if (r && r[n]) return r[n];
                                        if (e === d.tp) return i.B1; {
                                            let {
                                                gvlid: r,
                                                modules: s
                                            } = i.o2.get(n);
                                            if (null == r && Object.keys(s).length > 0)
                                                for (const t of b)
                                                    if (s.hasOwnProperty(t)) {
                                                        r = s[t], t !== e && (0, o.logWarn)(`Multiple GVL IDs found for module '${n}'; using the ${t} module's ID (${r}) instead of the ${e}'s ID (${s[e]})`);
                                                        break
                                                    }
                                            return null == r && t && (r = t()), r || null
                                        }
                                    }
                                    return null
                                }(s[a.Dk], l, r(s)),
                                c = !!n(p, l, e);
                            if (!c) return t && t.add(l), {
                                allow: c
                            }
                        }
                    }
                }

                function F(e) {
                    return T(e, ((n, t, r) => !!S(v.purpose[e], n, t, r)), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null)
                }

                function I(e) {
                    return function(n) {
                        if (n[a.Dk] !== d.tp) return e(n)
                    }
                }
                const M = (j = F(1, E), function(e) {
                    if (e[a.Dk] !== d.tp || P) return j(e)
                });
                var j;
                const N = F(1, E),
                    z = F(1, E),
                    G = I(F(2, B)),
                    R = F(7, A, (e => function(e, n) {
                        const t = p.Ay.getAnalyticsAdapter(e);
                        return (r => {
                            if ("function" != typeof r) return r;
                            try {
                                return r.call(t.adapter, n)
                            } catch (n) {
                                (0, o.logError)(`Error invoking ${e} adapter.gvlid()`, n)
                            }
                        })(t ? .adapter ? .gvlid)
                    }(e[a.iK], e[a.TQ]))),
                    K = F(4, q),
                    L = I((() => {
                        const e = T("2-10", (function(e, n, t) {
                                for (let r = 2; r <= 10; r++) {
                                    if (v.purpose[r] ? .vendorExceptions ? .includes(n)) return !0;
                                    const {
                                        purpose: o,
                                        vendor: s
                                    } = V(e, "purpose", r, t);
                                    if (o && (s || v.purpose[r] ? .softVendorExceptions ? .includes(n))) return !0
                                }
                                return !1
                            }), C),
                            n = F(4, C);
                        return function() {
                            const t = v.purpose[4] ? .eidsRequireP4Consent ? n : e;
                            for (var r = arguments.length, o = new Array(r), s = 0; s < r; s++) o[s] = arguments[s];
                            return t.apply(this, o)
                        }
                    })()),
                    U = T("Special Feature 1", ((e, n, t) => S(v.feature[1], e, n, t)), $);

                function Y(e) {
                    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                        t = arguments.length > 2 ? arguments[2] : void 0,
                        r = arguments.length > 3 ? arguments[3] : void 0;
                    if (!n.withCredentials || t && r) return void e(n);
                    const s = i.mW.getConsentData(),
                        u = v.purpose[1],
                        p = y[u.purpose],
                        {
                            purpose: l
                        } = V(s, p.type, p.id, null);
                    !l && u.enforcePurpose && (n.withCredentials = !1, (0, o.logWarn)(`${w} denied ${g.yg}`)), e(n)
                }
                l.on(c.qY.AUCTION_END, (function() {
                    const e = function(e) {
                            return Array.from(e.keys()).filter((e => null != e))
                        },
                        n = {
                            storageBlocked: e(E),
                            biddersBlocked: e(B),
                            analyticsBlocked: e(A),
                            ufpdBlocked: e(q),
                            eidsBlocked: e(C),
                            geoBlocked: e($)
                        };
                    l.Ic(c.qY.TCF2_ENFORCEMENT, n), [E, B, A, q, C, $].forEach((e => e.clear()))
                })), u.$W.getConfig("consentManagement", (e => function(e) {
                    let n = (0, s.A)(e, "gdpr.rules");
                    n || (0, o.logWarn)("TCF2: enforcing P1 and P2 by default"), n = Object.fromEntries((n || []).map((e => [e.purpose, e]))), P = !!(0, s.A)(e, "strictStorageEnforcement"), Object.entries(y).forEach((e => {
                        let [t, r] = e;
                        v[r.type][r.id] = n[t] ? ? r.default
                    })), k || (null != v.purpose[1] && (k = !0, D.push((0, f.qB)(g.Ue, w, M)), D.push((0, f.qB)(g.Ml, w, N)), D.push((0, f.qB)(g.yl, w, z)), h.p3.after(Y)), null != v.purpose[2] && D.push((0, f.qB)(g.uc, w, G)), null != v.purpose[4] && D.push((0, f.qB)(g.DL, w, K), (0, f.qB)(g.qX, w, K)), null != v.purpose[7] && D.push((0, f.qB)(g.mo, w, R)), null != v.feature[1] && D.push((0, f.qB)(g.hE, w, U)), D.push((0, f.qB)(g.hq, w, L)))
                }(e.consentManagement))), (0, r.E)("tcfControl")
            }
        },
        e => {
            e.O(0, [802, 7769, 1085], (() => {
                return n = 1492, e(e.s = n);
                var n
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [8282], {
            6497: (e, t, r) => {
                var n = r(1748),
                    i = r(8928),
                    o = r(6665),
                    s = r(466),
                    a = r(9794),
                    d = r(3556),
                    p = r(1933),
                    c = r(1443),
                    l = r(5767);
                const u = "triplelift";
                let m = null,
                    f = null;
                const g = (0, c.vM)({
                        bidderCode: u
                    }),
                    b = {
                        gvlid: 28,
                        code: u,
                        supportedMediaTypes: [a.D4, a.G_],
                        isBidRequestValid: function(e) {
                            return void 0 !== e.params.inventoryCode
                        },
                        buildRequests: function(e, t) {
                            let r = "https://tlx.3lift.com/header/auction?";
                            const n = function(e, t) {
                                const r = {},
                                    n = e[0] ? .ortb2 ? .source ? .ext ? .schain,
                                    o = function(e) {
                                        const t = {},
                                            r = {},
                                            n = {},
                                            i = e.ortb2 || {},
                                            o = function() {
                                                const e = g.getDataFromLocalStorage("opecloud_ctx");
                                                if (!e) return null;
                                                try {
                                                    return JSON.parse(e)
                                                } catch (e) {
                                                    return (0, s.logError)("Triplelift: error parsing JSON: ", e), null
                                                }
                                            }(),
                                            a = Object.assign({}, i.site),
                                            d = Object.assign({}, i.user);
                                        if (o) {
                                            d.data = d.data || [];
                                            try {
                                                d.data.push({
                                                    name: "www.1plusx.com",
                                                    ext: o
                                                })
                                            } catch (e) {
                                                (0, s.logError)("Triplelift: error adding 1plusX segments: ", e)
                                            }
                                        }
                                        _(r, a), _(n, d), (0, s.isEmpty)(r) || (t.context = r);
                                        (0, s.isEmpty)(n) || (t.user = n);
                                        return t
                                    }(t);
                                r.imp = e.map((function(e, t) {
                                    const r = {
                                        id: t,
                                        tagid: e.params.inventoryCode,
                                        floor: x(e)
                                    };
                                    return y(e) && (r.video = function(e) {
                                        const t = { ...e.params.video,
                                            ...e.mediaTypes.video
                                        };
                                        try {
                                            t.w || (t.w = t.playerSize[0][0]), t.h || (t.h = t.playerSize[0][1])
                                        } catch (e) {
                                            (0, s.logWarn)("Video size not defined", e)
                                        }
                                        t.playbackmethod && Number.isInteger(t.playbackmethod) && (t.playbackmethod = Array.from(String(t.playbackmethod), Number));
                                        return delete t.playerSize, t
                                    }(e)), e.mediaTypes.banner && !v(e) && (r.banner = {
                                        format: E(e.sizes)
                                    }), (0, s.isEmpty)(e.ortb2Imp) || (r.fpd = function(e) {
                                        const t = {},
                                            r = {};
                                        _(r, e.ext), (0, s.isEmpty)(r) || (t.context = r);
                                        return t
                                    }(e.ortb2Imp), (0, s.isEmpty)(e.ortb2Imp.ext) || (r.ext = { ...e.ortb2Imp.ext
                                    })), r
                                }));
                                let a = [];
                                e[0].userIdAsEids && (a = i.A(e[0], "userIdAsEids"), r.user = {
                                    ext: {
                                        eids: a
                                    }
                                });
                                const d = function(e, t) {
                                    const r = {};
                                    (0, s.isEmpty)(e) || (r.schain = { ...e
                                    });
                                    (0, s.isEmpty)(t) || (r.fpd = { ...t
                                    });
                                    return r
                                }(n, o);
                                (0, s.isEmpty)(d) || (r.ext = d);
                                t ? .ortb2 ? .regs ? .gpp && (r.regs = Object.assign({}, t.ortb2.regs));
                                t ? .ortb2 && (r.ext.ortb2 = Object.assign({}, t.ortb2));
                                return r
                            }(e, t);
                            if (r = (0, l.v)(r, "lib", "prebid"), r = (0, l.v)(r, "v", "10.9.0"), t && t.refererInfo) {
                                const e = t.refererInfo.page;
                                r = (0, l.v)(r, "referrer", e)
                            }
                            return t && t.timeout && (r = (0, l.v)(r, "tmax", t.timeout)), t && t.gdprConsent && (m = void 0 === t.gdprConsent.gdprApplies || t.gdprConsent.gdprApplies, r = (0, l.v)(r, "gdpr", m.toString()), void 0 !== t.gdprConsent.consentString && (f = t.gdprConsent.consentString, r = (0, l.v)(r, "cmp_cs", f))), t && t.uspConsent && (r = (0, l.v)(r, "us_privacy", t.uspConsent)), t ? .paapi ? .enabled && (r = (0, l.v)(r, "fledge", t.paapi.enabled)), !0 === p.$W.getConfig("coppa") && (r = (0, l.v)(r, "coppa", !0)), r.lastIndexOf("&") === r.length - 1 && (r = r.substring(0, r.length - 1)), (0, s.logMessage)("tlCall request built: " + r), {
                                method: "POST",
                                url: r,
                                data: n,
                                bidderRequest: t
                            }
                        },
                        interpretResponse: function(e, t) {
                            let {
                                bidderRequest: r
                            } = t, n = e.body.bids || [];
                            const i = e.body.paapi || [];
                            if (n = n.map((e => function(e, t) {
                                    let r = {};
                                    const n = t.width || 1,
                                        i = t.height || 1,
                                        o = t.deal_id || "",
                                        s = t.crid || "",
                                        a = e.bids[t.imp_id];
                                    0 != t.cpm && t.ad && (r = {
                                        requestId: a.bidId,
                                        cpm: t.cpm,
                                        width: n,
                                        height: i,
                                        netRevenue: !0,
                                        ad: t.ad,
                                        creativeId: s,
                                        dealId: o,
                                        currency: "USD",
                                        ttl: 300,
                                        tl_source: t.tl_source,
                                        meta: {}
                                    }, y(a) && "video" === t.media_type && (r.vastXml = t.ad, r.mediaType = "video", r.ttl = 3600), t.advertiser_name && (r.meta.advertiserName = t.advertiser_name), t.adomain && t.adomain.length && (r.meta.advertiserDomains = t.adomain), t.tl_source && "hdx" == t.tl_source && (y(a) && "video" === t.media_type ? r.meta.mediaType = "video" : r.meta.mediaType = "banner"), t.tl_source && "tlx" == t.tl_source && (r.meta.mediaType = "native"), s && (r.meta.networkId = s.slice(0, s.indexOf("_"))));
                                    return r
                                }(r, e))), i.length > 0) {
                                const e = i.map((e => ({
                                    bidId: r.bids[e.imp_id].bidId,
                                    config: e.auctionConfig
                                })));
                                return (0, s.logMessage)("Response with FLEDGE:", {
                                    bids: n,
                                    fledgeAuctionConfigs: e
                                }), {
                                    bids: n,
                                    paapi: e
                                }
                            }
                            return n
                        },
                        getUserSyncs: function(e, t, r, n, i) {
                            const o = function(e) {
                                if (!e) return;
                                if (e.iframeEnabled) return "iframe";
                                if (e.pixelEnabled) return "image"
                            }(e);
                            if (!o) return;
                            let s = "https://eb2.3lift.com/sync?";
                            return "image" === o && (s = (0, l.v)(s, "px", 1), s = (0, l.v)(s, "src", "prebid")), (null !== f || m) && (s = (0, l.v)(s, "gdpr", m), s = (0, l.v)(s, "cmp_cs", f)), n && (s = (0, l.v)(s, "us_privacy", n)), i && (i.gppString && (s = (0, l.v)(s, "gpp", i.gppString)), i.applicableSections && 0 !== i.applicableSections.length && (s = (0, l.v)(s, "gpp_sid", i.applicableSections.filter((e => Number.isInteger(e))).join(",")))), [{
                                type: o,
                                url: s
                            }]
                        }
                    };

                function y(e) {
                    return h(e) && (v(e) || function(e) {
                        return h(e) && "outstream" === e.mediaTypes.video.context.toLowerCase()
                    }(e))
                }

                function v(e) {
                    return h(e) && "instream" === e.mediaTypes.video.context.toLowerCase()
                }

                function h(e) {
                    return e.mediaTypes.video && e.mediaTypes.video.context
                }

                function x(e) {
                    let t = null;
                    if ("function" == typeof e.getFloor) try {
                        const r = e.getFloor({
                            currency: "USD",
                            mediaType: y(e) ? "video" : "banner",
                            size: "*"
                        });
                        o.Qd(r) && "USD" === r.currency && !isNaN(parseFloat(r.floor)) && (t = parseFloat(r.floor))
                    } catch (e) {
                        (0, s.logError)("Triplelift: getFloor threw an error: ", e)
                    }
                    return null !== t ? t : e.params.floor
                }

                function _(e, t) {
                    (0, s.isEmpty)(t) || Object.keys(t).forEach((r => {
                        null != t[r] && (e[r] = t[r])
                    }))
                }

                function E(e) {
                    return e.filter(S).map((function(e) {
                        return {
                            w: e[0],
                            h: e[1]
                        }
                    }))
                }

                function S(e) {
                    return 2 === e.length && "number" == typeof e[0] && "number" == typeof e[1]
                }(0, d.a$)(b), (0, n.E)("tripleliftBidAdapter")
            }
        },
        e => {
            e.O(0, [4577, 802, 7769, 1085], (() => {
                return t = 6497, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [891], {
            8202: (r, e, t) => {
                var d = t(1748),
                    s = t(466),
                    o = t(2201),
                    i = t(2592),
                    n = t(4967);
                const a = "unifiedId",
                    u = {
                        name: a,
                        gvlid: 21,
                        decode: r => r && "string" == typeof r.TDID ? {
                            tdid: r.TDID
                        } : void 0,
                        getId(r) {
                            const e = r && r.params || {};
                            if (!e || "string" != typeof e.partner && "string" != typeof e.url) return void(0, s.logError)("User ID - unifiedId submodule requires either partner or url to be defined");
                            const t = e.url || `https://match.adsrvr.org/track/rid?ttd_pid=${e.partner}&fmt=json`;
                            return {
                                callback: function(r) {
                                    const e = {
                                        success: e => {
                                            let t;
                                            if (e) try {
                                                t = JSON.parse(e)
                                            } catch (r) {
                                                (0, s.logError)(r)
                                            }
                                            r(t)
                                        },
                                        error: e => {
                                            (0, s.logError)(`${a}: ID fetch encountered an error`, e), r()
                                        }
                                    };
                                    (0, o.RD)(t, e, void 0, {
                                        method: "GET",
                                        withCredentials: !0
                                    })
                                }
                            }
                        },
                        eids: {
                            tdid: { ...n.M.tdid,
                                mm: 4,
                                inserter: "adserver.org",
                                matcher: "adserver.org"
                            }
                        }
                    };
                (0, i.bz)("userId", u), (0, d.E)("unifiedIdSystem")
            }
        },
        r => {
            r.O(0, [7045, 802, 7769, 1085], (() => {
                return e = 8202, r(r.s = e);
                var e
            }));
            r.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [3469], {
            7355: (e, t, n) => {
                var o = n(1748),
                    r = n(1933),
                    s = n(8014),
                    i = n(1438),
                    a = n(8668),
                    c = n(1418),
                    u = n(2592),
                    l = n(6665),
                    d = n(466);
                const f = new Map;

                function g(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : f;
                    const n = {};

                    function o(e) {
                        const t = JSON.stringify([e.source ? .toLowerCase(), ...Object.keys(e).filter((e => !["uids", "source"].includes(e))).sort().map((t => e[t]))]);
                        n.hasOwnProperty(t) ? n[t].uids.push(...e.uids) : n[t] = e
                    }
                    return Object.entries(e).forEach((e => {
                        let [n, r] = e;
                        r = Array.isArray(r) ? r : [r];
                        const s = t.get(n);
                        let i;
                        if ("pubProvidedId" === n) i = (0, l.Go)(r);
                        else if ("function" == typeof s) try {
                            i = s(r), Array.isArray(i) || (i = [i]), i.forEach((e => {
                                e.uids = e.uids.filter((e => {
                                    let {
                                        id: t
                                    } = e;
                                    return (0, l.O8)(t)
                                }))
                            })), i = i.filter((e => {
                                let {
                                    uids: t
                                } = e;
                                return t ? .length > 0
                            }))
                        } catch (e) {
                            (0, d.logError)(`Could not generate EID for "${n}"`, e)
                        } else i = r.map((e => function(e, t, n) {
                            if (n && e) {
                                const t = {};
                                t.source = (0, l.fp)(n.getSource) ? n.getSource(e) : n.source;
                                const o = (0, l.fp)(n.getValue) ? n.getValue(e) : e;
                                if ((0, l.O8)(o)) {
                                    const r = {
                                        id: o,
                                        atype: n.atype
                                    };
                                    if ((0, l.fp)(n.getUidExt)) {
                                        const t = n.getUidExt(e);
                                        t && (r.ext = t)
                                    }
                                    if (t.uids = [r], n.inserter || (0, l.fp)(n.getInserter)) {
                                        const o = (0, l.fp)(n.getInserter) ? n.getInserter(e) : n.inserter;
                                        null != o && (t.inserter = o)
                                    }
                                    if (n.matcher || (0, l.fp)(n.getMatcher)) {
                                        const o = (0, l.fp)(n.getMatcher) ? n.getMatcher(e) : n.matcher;
                                        null != o && (t.matcher = o)
                                    }
                                    if (null != n.mm && (t.mm = n.mm), (0, l.fp)(n.getEidExt)) {
                                        const o = n.getEidExt(e);
                                        o && (t.ext = o)
                                    }
                                    return t
                                }
                            }
                            return null
                        }(e, 0, s)));
                        Array.isArray(i) && i.filter((e => null != e)).forEach(o)
                    })), Object.values(n)
                }

                function m(e) {
                    const t = new Map,
                        n = {};
                    return Object.entries(e).forEach((e => {
                        let [o, r] = e;
                        const s = r();
                        if (s) {
                            n[o] = s.idObj[o];
                            let e = s.submodule.eids ? .[o];
                            "function" == typeof e && (i = e, e = function() {
                                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                                return i(...t, s.config)
                            }), t.set(o, e)
                        }
                        var i
                    })), g(n, t)
                }
                var b = n(1443),
                    h = n(3435),
                    p = n(3129),
                    y = n(3064),
                    I = n(7841),
                    w = n(1780),
                    E = n(1385),
                    v = n(736),
                    D = n(3202),
                    S = n(5808),
                    O = n(7610),
                    k = n(3391),
                    $ = n(5291),
                    j = n(7391);
                const x = "User ID",
                    A = b.X0,
                    C = b.qk,
                    T = "_pbjs_id_optout",
                    U = (0, b.CK)("userId"),
                    N = {
                        isAllowed: D.io
                    };
                let P, L, _, W, q, M, R = [],
                    F = [],
                    G = {},
                    J = [];
                const B = (() => {
                    let e;
                    return () => (null == e && (e = (0, I.K7)()), e)
                })();

                function K(e) {
                    return B().fork().renameWith((t => [`userId.mod.${t}`, `userId.mods.${e}.${t}`]))
                }

                function Q(e, t) {
                    t = t || e.storageMgr;
                    const n = "function" == typeof e.submodule.domainOverride ? e.submodule.domainOverride() : null,
                        o = e.config.storage.name;
                    return function(e, r, s) {
                        t.setCookie(o + (e || ""), r, s, "Lax", n)
                    }
                }

                function H(e, t) {
                    const n = e.config.storage;
                    try {
                        const o = new Date(Date.now() + 864e5 * n.expires).toUTCString(),
                            r = (0, l.Qd)(t) ? JSON.stringify(t) : t;
                        e.enabledStorageTypes.forEach((t => {
                            switch (t) {
                                case A:
                                    ! function(e, t, n) {
                                        const o = e.config.storage,
                                            r = Q(e);
                                        r(null, t, n), r("_cst", ye(), n), "number" == typeof o.refreshInSeconds && r("_last", (new Date).toUTCString(), n)
                                    }(e, r, o);
                                    break;
                                case C:
                                    ! function(e, t, n) {
                                        const o = e.config.storage,
                                            r = e.storageMgr;
                                        r.setDataInLocalStorage(`${o.name}_exp`, n), r.setDataInLocalStorage(`${o.name}_cst`, ye()), r.setDataInLocalStorage(o.name, encodeURIComponent(t)), "number" == typeof o.refreshInSeconds && r.setDataInLocalStorage(`${o.name}_last`, (new Date).toUTCString())
                                    }(e, r, o)
                            }
                        }))
                    } catch (e) {
                        (0, d.logError)(e)
                    }
                }
                const V = ["", "_last", "_cst"];
                const Y = ["", "_last", "_exp", "_cst"];

                function Z(e) {
                    ke(e), e.enabledStorageTypes.forEach((t => {
                        switch (t) {
                            case A:
                                ! function(e) {
                                    const t = Q(e, U),
                                        n = new Date(Date.now() - 864e5).toUTCString();
                                    V.forEach((e => {
                                        try {
                                            t(e, "", n)
                                        } catch (e) {
                                            (0, d.logError)(e)
                                        }
                                    }))
                                }(e);
                                break;
                            case C:
                                ! function(e) {
                                    Y.forEach((t => {
                                        try {
                                            U.removeDataFromLocalStorage(e.config.storage.name + t)
                                        } catch (e) {
                                            (0, d.logError)(e)
                                        }
                                    }))
                                }(e)
                        }
                    }))
                }

                function z(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0;
                    const n = e.config.storage,
                        o = t ? `${n.name}_${t}` : n.name;
                    let r;
                    try {
                        e.enabledStorageTypes.find((t => {
                            switch (t) {
                                case A:
                                    r = function(e, t) {
                                        return e.storageMgr.getCookie(t)
                                    }(e, o);
                                    break;
                                case C:
                                    r = function(e, t) {
                                        const n = e.storageMgr,
                                            o = e.config.storage,
                                            r = n.getDataFromLocalStorage(`${o.name}_exp`);
                                        return "" === r ? n.getDataFromLocalStorage(t) : r && new Date(r).getTime() - Date.now() > 0 ? decodeURIComponent(n.getDataFromLocalStorage(t)) : void 0
                                    }(e, o)
                            }
                            return !!r
                        })), "string" == typeof r && "{" === r.trim().charAt(0) && (r = JSON.parse(r))
                    } catch (e) {
                        (0, d.logError)(e)
                    }
                    return r
                }

                function X(e, t, n) {
                    t = B().fork().startTiming("userId.callbacks.total").stopBefore(t);
                    const o = (0, d.delayExecution)((() => {
                        clearTimeout(L), t()
                    }), e.length);
                    e.forEach((function(e) {
                        const t = K(e.submodule.name).startTiming("callback").stopBefore(o);
                        try {
                            e.callback((function(o) {
                                o ? (e.config.storage && H(e, o), e.idObj = e.submodule.decode(o, e.config), n.refresh(), we(n)) : (0, d.logInfo)(`${x}: ${e.submodule.name} - request id responded with an empty value`), t()
                            }), z.bind(null, e))
                        } catch (n) {
                            (0, d.logError)(`Error in userID module '${e.submodule.name}':`, n), t()
                        }
                        e.callback = void 0
                    }))
                }

                function ee(e, t, n) {
                    const o = {};
                    return e.forEach((e => {
                        const r = n(e),
                            s = function(e) {
                                if (e.primaryIds) return e.primaryIds;
                                const t = Object.keys(e.eids ? ? {});
                                if (t.length > 1) throw new Error(`ID submodule ${e.name} can provide multiple IDs, but does not specify 'primaryIds'`);
                                return t
                            }(r);
                        t(e).forEach((t => {
                            const n = o[t] = o[t] ? ? [],
                                i = G[t] ? .indexOf(r.name) ? ? (s.includes(t) ? 0 : -1),
                                a = n.findIndex((e => {
                                    let [t] = e;
                                    return t < i
                                }));
                            n.splice(-1 === a ? n.length : a, 0, [i, e])
                        }))
                    })), Object.fromEntries(Object.entries(o).map((e => {
                        let [t, n] = e;
                        return [t, n.map((e => {
                            let [t, n] = e;
                            return n
                        }))]
                    })))
                }

                function te() {
                    const e = {
                        submodules: [],
                        global: {},
                        bidder: {},
                        combined: {},
                        refresh() {
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                            const n = new Set(t.map((e => e.submodule)));
                            e.submodules = e.submodules.filter((e => !n.has(e.submodule))).concat(t),
                                function() {
                                    const t = ee(e.submodules, (e => Object.keys(e.idObj ? ? {})), (e => e.submodule)),
                                        n = {},
                                        o = {};

                                    function r(e, t, n) {
                                        return function() {
                                            for (const {
                                                    allowed: o,
                                                    bidders: r,
                                                    module: s
                                                } of n) {
                                                if (!N.isAllowed(S.yl, (0, O.s)(v.fW, s ? .config ? .name, {
                                                        init: !1
                                                    }))) continue;
                                                const i = s.idObj ? .[e];
                                                if (null != i) {
                                                    if (o) return s;
                                                    if (t) {
                                                        const t = e => e.map((e => e.module.submodule.name)).join(", ");
                                                        return (0, d.logWarn)(`userID modules ${t(n)} provide the same ID ('${e}'); ${s.submodule.name} is the preferred source, but it's configured only for some bidders, unlike ${t(n.filter((e=>null==e.bidders)))}. Other bidders will not see the "${e}" ID.`), null
                                                    }
                                                    if (null == r) return null
                                                }
                                            }
                                            return null
                                        }
                                    }
                                    Object.entries(t).forEach((e => {
                                        let [t, s] = e, i = !0;
                                        const a = new Set;
                                        s = s.map((e => {
                                            let t = null;
                                            return Array.isArray(e.config.bidders) && e.config.bidders.length > 0 ? (t = e.config.bidders, t.forEach((e => a.add(e)))) : i = !1, {
                                                module: e,
                                                bidders: t
                                            }
                                        })), i || (n[t] = r(t, !0, s.map((e => {
                                            let {
                                                bidders: t,
                                                module: n
                                            } = e;
                                            return {
                                                allowed: null == t,
                                                bidders: t,
                                                module: n
                                            }
                                        })))), a.forEach((e => {
                                            o[e] = o[e] ? ? {}, o[e][t] = r(t, !1, s.map((t => {
                                                let {
                                                    bidders: n,
                                                    module: o
                                                } = t;
                                                return {
                                                    allowed: n ? .includes(e),
                                                    bidders: n,
                                                    module: o
                                                }
                                            })))
                                        }))
                                    }));
                                    const s = Object.values(o).concat([n]).reduce(((e, t) => Object.assign(e, t)), {});
                                    Object.assign(e, {
                                        global: n,
                                        bidder: o,
                                        combined: s
                                    })
                                }()
                        }
                    };
                    return e
                }

                function ne(e) {
                    let {
                        ortb2Fragments: t
                    } = e;
                    t = t ? ? {
                            global: {},
                            bidder: {}
                        },
                        function(e) {
                            const {
                                global: t,
                                bidder: n
                            } = e, {
                                global: o,
                                bidder: r
                            } = P, s = m(o);
                            s.length > 0 && (0, h.J)(t, "user.ext.eids", (t.user ? .ext ? .eids ? ? []).concat(s)), Object.entries(r).forEach((e => {
                                let [t, o] = e;
                                const r = m(o);
                                r.length > 0 && (0, h.J)(n, `${t}.user.ext.eids`, (n[t] ? .user ? .ext ? .eids ? ? []).concat(r))
                            }))
                        }(t)
                }
                const oe = {};
                let re;

                function se() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : le() || [];
                    const t = q && e.find((e => e.source === q));
                    if (t && "string" == typeof t ? .uids ? .[0] ? .id) {
                        const e = t.uids[0].id.replace(/[\W_]/g, "");
                        if (e.length >= 32 && e.length <= 150) return e;
                        (0, d.logWarn)(`User ID - Googletag Publisher Provided ID for ${q} is not between 32 and 150 characters - ${e}`)
                    }
                }
                const ie = (0, I.Ak)("userId", (function(e, t) {
                    let {
                        mkDelay: n = y.cb,
                        getIds: o = pe
                    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                    y.U9.race([o().catch((() => null)), n(W)]).then((() => {
                        ne(t), B().join((0, I.BO)(t.metrics), {
                            propagate: !1,
                            includeGroups: !0
                        }), e.call(this, t)
                    }))
                }));

                function ae(e, t) {
                    t.forEach((e => {
                        e.bids.forEach((t => Object.defineProperty(t, "userIdAsEids", {
                            configurable: !0,
                            get: () => e.ortb2.user ? .ext ? .eids ? ? []
                        })))
                    })), e(t)
                }

                function ce(e, t) {
                    const n = {},
                        o = t.getFPD() ? .global ? .user ? .ext ? .eids ? ? [];
                    t.getAdUnits().flatMap((e => e.bids)).forEach((e => {
                        const r = null == (s = e.bidder) ? o : (n.hasOwnProperty(s) || (n[s] = (0, d.mergeDeep)({
                            eids: []
                        }, {
                            eids: o
                        }, {
                            eids: t.getFPD() ? .bidder ? .[s] ? .user ? .ext ? .eids ? ? []
                        }).eids), n[s]);
                        var s;
                        r.length > 0 && (e.userIdAsEids = r)
                    })), e(t)
                }

                function ue() {
                    return e = P.combined, Object.fromEntries(Object.entries(e).map((e => {
                        let [t, n] = e;
                        return [t, n() ? .idObj ? .[t]]
                    })).filter((e => {
                        let [t, n] = e;
                        return null != n
                    })));
                    var e
                }

                function le() {
                    return m(P.combined)
                }

                function de(e) {
                    return le().filter((t => t.source === e))[0]
                }

                function fe(e, t, n) {
                    return be().then((() => {
                        const o = {};
                        if ((0, l.fp)(n)) {
                            (0, d.logInfo)(`${x} - Getting encrypted signal from custom function : ${n.name} & source : ${e} `);
                            const t = n(e);
                            o[e] = t ? ge(t) : null
                        } else {
                            const n = de(e);
                            (0, d.logInfo)(`${x} - Getting encrypted signal for eids :${JSON.stringify(n)}`), (0, d.isEmpty)(n) || (o[n.source] = !0 === t ? ge(n) : n.uids[0].id)
                        }
                        return (0, d.logInfo)(`${x} - Fetching encrypted eids: ${o[e]}`), o[e]
                    }))
                }

                function ge(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
                        n = "";
                    if (1 === t) n = "object" == typeof e ? window.btoa(JSON.stringify(e)) : window.btoa(e);
                    return `${t}||${n}`
                }

                function me() {
                    if (!(0, d.isGptPubadsDefined)()) return;
                    const e = window.googletag.secureSignalProviders = window.googletag.secureSignalProviders || [],
                        t = new Set(e.map((e => "id" in e ? e.id : e.networkCode))),
                        n = r.$W.getConfig("userSync.encryptedSignalSources");
                    if (n) {
                        const o = n.registerDelay || 0;
                        setTimeout((() => {
                            n.sources && n.sources.forEach((n => {
                                let {
                                    source: o,
                                    encrypt: r,
                                    customFunc: s
                                } = n;
                                o.forEach((n => {
                                    t.has(n) || (e.push({
                                        id: n,
                                        collectorFunction: () => fe(n, r, s)
                                    }), t.add(n))
                                }))
                            }))
                        }), o)
                    } else(0, d.logWarn)(`${x} - ESP : encryptedSignalSources config not defined under userSync Object`)
                }

                function be(e) {
                    return re(e).then((() => ue()), (e => e === oe ? Promise.resolve().then(pe) : ((0, d.logError)("Error initializing userId", e), y.U9.reject(e))))
                }

                function he() {
                    let {
                        submoduleNames: e
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0;
                    return be({
                        refresh: !0,
                        submoduleNames: e
                    }).then((e => (t && (0, l.fp)(t) && t(), e)))
                }

                function pe() {
                    return be()
                }

                function ye() {
                    let e = Number(E.SL.hash);
                    const t = [];
                    for (; e > 0;) t.push(String.fromCharCode(255 & e)), e >>>= 8;
                    return btoa(t.join(""))
                }

                function Ie(e, t) {
                    const n = E.SL.getConsentData();
                    if (e.config.storage) {
                        let o, r = z(e),
                            s = !1;
                        if ("number" == typeof e.config.storage.refreshInSeconds) {
                            const t = new Date(z(e, "last"));
                            s = t && Date.now() - t.getTime() > 1e3 * e.config.storage.refreshInSeconds
                        }
                        if (!r || s || t || function(e) {
                                const t = z(e, "cst");
                                return !t || t !== ye()
                            }(e)) {
                            const t = Object.assign({
                                enabledStorageTypes: e.enabledStorageTypes
                            }, e.config);
                            o = e.submodule.getId(t, n, r)
                        } else "function" == typeof e.submodule.extendId && (o = e.submodule.extendId(e.config, n, r));
                        (0, l.Qd)(o) && (o.id && (H(e, o.id), r = o.id), "function" == typeof o.callback && (e.callback = o.callback)), r && (e.idObj = e.submodule.decode(r, e.config))
                    } else if (e.config.value) e.idObj = e.config.value;
                    else {
                        const t = e.submodule.getId(e.config, n);
                        (0, l.Qd)(t) && ("function" == typeof t.callback && (e.callback = t.callback), t.id && (e.idObj = e.submodule.decode(t.id, e.config)))
                    }
                }

                function we(e) {
                    const t = m(e.combined);
                    if (t.length && q) {
                        const e = se(t);
                        e && ((0, d.isGptPubadsDefined)() ? window.googletag.pubads().setPublisherProvidedId(e) : (window.googletag = window.googletag || {}, window.googletag.cmd = window.googletag.cmd || [], window.googletag.cmd.push((function() {
                            window.googletag.pubads().setPublisherProvidedId(e)
                        }))))
                    }
                }

                function Ee(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                    return B().fork().measureTime("userId.init.modules", (function() {
                        if (!t.length) return [];
                        if (t.forEach((e => ke(e))), !(t = t.filter((e => (!e.config.storage || !!e.enabledStorageTypes.length) && N.isAllowed(S.yl, (0, O.s)(v.fW, e.config.name))))).length) return (0, d.logWarn)(`${x} - no ID module configured`), [];
                        const o = t.reduce(((e, t) => K(t.submodule.name).measureTime("init", (() => {
                            try {
                                Ie(t, n), e.push(t)
                            } catch (e) {
                                (0, d.logError)(`Error in userID module '${t.submodule.name}':`, e)
                            }
                            return e
                        }))), []);
                        return e.refresh(o), we(e), o
                    }))
                }

                function ve(e) {
                    return e ? .storage ? .type ? .trim().split(/\s*&\s*/) || []
                }

                function De(e) {
                    function t(e) {
                        for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), o = 1; o < t; o++) n[o - 1] = arguments[o];
                        (0, d.logWarn)(`Invalid userSync.userId config: ${e}`, ...n)
                    }
                    return Array.isArray(e) ? e.filter((e => {
                        if (!e ? .name) return t('must specify "name"', e);
                        if (e.storage) {
                            if (!e.storage.name || !e.storage.type) return t('must specify "storage.name" and "storage.type"', e);
                            if (! function(e) {
                                    return ve(e).every((e => Se.has(e)))
                                }(e)) return t('invalid "storage.type"', e);
                            ["expires", "refreshInSeconds"].forEach((n => {
                                let o = e.storage[n];
                                null != o && "number" != typeof o && (o = Number(o), isNaN(o) ? (t(`storage.${n} must be a number and will be ignored`, e), delete e.storage[n]) : e.storage[n] = o)
                            }))
                        }
                        return !0
                    })) : (null != e && t("must be an array", e), [])
                }
                const Se = new Set([C, A]);
                const Oe = [1, 2, 3, 4, 7];

                function ke(e) {
                    if (e.enabledStorageTypes) return;
                    const t = ve(e.config);
                    e.enabledStorageTypes = t.filter((t => {
                        switch (t) {
                            case C:
                                return Y.forEach((t => {
                                        (0, b.p6)("userId", {
                                            type: "web",
                                            identifier: e.config.storage.name + t,
                                            purposes: Oe
                                        })
                                    })),
                                    function(e) {
                                        return !(!e.storageMgr.localStorageIsEnabled() || U.getDataFromLocalStorage(T) && ((0, d.logInfo)(`${x} - opt-out localStorage found, storage disabled`), 1))
                                    }(e);
                            case A:
                                return V.forEach((t => {
                                        (0, b.p6)("userId", {
                                            type: "cookie",
                                            identifier: e.config.storage.name + t,
                                            purposes: Oe,
                                            maxAgeSeconds: 24 * (e.config.storage.expires ? ? 0) * 60 * 60,
                                            cookieRefresh: !0
                                        })
                                    })),
                                    function(e) {
                                        return !(!e.storageMgr.cookiesAreEnabled() || U.getCookie(T) && ((0, d.logInfo)(`${x} - opt-out cookie found, storage disabled`), 1))
                                    }(e)
                        }
                        return !1
                    }))
                }

                function $e(e) {
                    f.clear(), Object.entries(ee(e, (e => Object.keys(e.eids || {})), (e => e))).forEach((e => {
                        let [t, n] = e;
                        return f.set(t, n[0].eids[t])
                    }))
                }

                function je() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    $e(J);
                    const t = De(F);
                    if (!t.length) return;
                    const n = function(e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : R,
                            o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : J;
                        const {
                            autoRefresh: r,
                            retainConfig: s
                        } = e;
                        return o.reduce(((e, o) => {
                            const {
                                name: i,
                                aliasName: a
                            } = o, c = e => [i, a].some((t => t ? .toLowerCase() === e.toLowerCase())), u = t.find((e => c(e.name)));
                            if (!u) {
                                if (!s) return e;
                                const t = n.find((e => c(e.config.name)));
                                return t ? [...e, t] : e
                            }
                            const l = {
                                submodule: o,
                                config: { ...u,
                                    name: o.name
                                },
                                callback: void 0,
                                idObj: void 0,
                                storageMgr: (0, b.le)({
                                    moduleType: v.fW,
                                    moduleName: u.name,
                                    advertiseKeys: !1
                                })
                            };
                            if (r) {
                                const e = n.find((e => c(e.config.name)));
                                l.refreshIds = !e || !(0, d.deepEqual)(l.config, e.config)
                            }
                            return [...e, l]
                        }), [])
                    }(e, t);
                    R.splice(0, R.length), R.push(...n), R.length && (i.gH.getHooks({
                        hook: ie
                    }).length || (i.gH.before(ie, 100), a.Ay.callDataDeletionRequest.before(xe), p.Q.after((e => e(se())))), (0, d.logInfo)(`${x} - usersync config updated for ${R.length} submodules: `, R.map((e => e.submodule.name))))
                }

                function xe(e) {
                    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), o = 1; o < t; o++) n[o - 1] = arguments[o];
                    (0, d.logInfo)("UserID: received data deletion request; deleting all stored IDs..."), R.forEach((e => {
                        if ("function" == typeof e.submodule.onDataDeletionRequest) try {
                            e.submodule.onDataDeletionRequest(e.config, e.idObj, ...n)
                        } catch (t) {
                            (0, d.logError)(`Error calling onDataDeletionRequest for ID submodule ${e.submodule.name}`, t)
                        }
                        Z(e)
                    })), e.apply(this, n)
                }

                function Ae(e) {
                    return function() {
                        for (var t = arguments.length, n = new Array(t), o = 0; o < t; o++) n[o] = arguments[o];
                        return Promise.resolve(e.apply(this, n))
                    }
                }
                const Ce = (e, t) => n => {
                    if (n[$.Dk] !== v.fW || !n[$.OI]) return;
                    const o = e.find((e => {
                        return t = e.name, n[$.iK] ? .toLowerCase() === t ? .toLowerCase();
                        var t
                    }));
                    if (o && o.storage && n[$.Zw] !== o.storage.type) {
                        const e = `${o.name} attempts to store data in ${n[$.Zw]} while configuration allows ${o.storage.type}.`;
                        if (t) return {
                            allow: !1,
                            reason: e
                        };
                        (0, d.logWarn)(e)
                    }
                };

                function Te(e) {
                    let t, {
                        mkDelay: n = y.cb
                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    q = void 0, R = [], F = [], P = te(), re = function() {
                        let {
                            mkDelay: e = y.cb
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        const t = (0, y.v6)(),
                            n = (0, y.v6)();
                        let o, r, i = !1;

                        function a(e) {
                            return r = B().fork(), null != o && o.reject(oe), o = (0, y.v6)(), y.U9.race([e, o.promise]).finally(r.startTiming("userId.total"))
                        }
                        const d = P,
                            f = R;

                        function g(e) {
                            return function() {
                                if (d === P && f === R) return e(...arguments)
                            }
                        }

                        function m() {
                            return E.SL.promise.finally(r.startTiming("userId.init.consent"))
                        }
                        let b = a(y.U9.all([u.Gc, t.promise]).then(m).then(g((() => {
                            Ee(d, f)
                        }))).then((() => n.promise.finally(r.startTiming("userId.callbacks.pending")))).then(g((() => {
                            const e = d.submodules.filter((e => (0, l.fp)(e.callback)));
                            if (e.length) return new y.U9((t => X(e, t, d)))
                        }))));
                        return function() {
                            let {
                                refresh: o = !1,
                                submoduleNames: r = null,
                                ready: u = !1
                            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                            return u && !i && (i = !0, t.resolve(), W > 0 ? n.resolve() : s.on(c.qY.AUCTION_END, (function t() {
                                s.AU(c.qY.AUCTION_END, t), e(_).then(n.resolve)
                            }))), o && i && (b = a(b.catch((() => null)).then(m).then(g((() => {
                                const e = Ee(d, f.filter((e => null == r || r.includes(e.submodule.name))), !0).filter((e => null != e.callback));
                                if (e.length) return new y.U9((t => X(e, t, d)))
                            }))))), b
                        }
                    }({
                        mkDelay: n
                    }), null != M && M(), J = [], M = e.getConfig("userSync", (e => {
                        const n = e.userSync;
                        if (n && (q = n.ppid, n.userIds)) {
                            const {
                                autoRefresh: e = !1,
                                retainConfig: o = !0,
                                enforceStorageType: r
                            } = n;
                            F = n.userIds, _ = (0, l.Et)(n.syncDelay) ? n.syncDelay : k.qh.syncDelay, W = (0, l.Et)(n.auctionDelay) ? n.auctionDelay : k.qh.auctionDelay, je({
                                    retainConfig: o,
                                    autoRefresh: e
                                }), t ? .(), t = (0, D.qB)(S.Ue, "enforceStorageTypeRule", Ce(R.map((e => {
                                    let {
                                        config: t
                                    } = e;
                                    return t
                                })), r)),
                                function(e, t) {
                                    if (e) {
                                        const n = {},
                                            o = new Map(t.map((e => e.aliasName ? [e.aliasName, e.name] : [])));
                                        Object.keys(e).forEach((t => {
                                            const r = (0, l.cy)(e[t]) ? [...e[t]].reverse() : [];
                                            n[t] = r.map((e => o.has(e) ? o.get(e) : e))
                                        })), G = n
                                    } else G = {};
                                    P.refresh(), $e(t)
                                }(n.idPriority, J), re({
                                    ready: !0
                                });
                            const s = R.filter((e => e.refreshIds));
                            s.length && he({
                                submoduleNames: s.map((e => e.submodule.name))
                            })
                        }
                    })), a.Ay.makeBidRequests.after(ae), j.NE.before(ce), (0, i.xu)("getUserIds", ue), (0, i.xu)("getUserIdsAsEids", le), (0, i.xu)("getEncryptedEidsForSource", Ae(fe)), (0, i.xu)("registerSignalSources", me), (0, i.xu)("refreshUserIds", Ae(he)), (0, i.xu)("getUserIdsAsync", Ae(pe)), (0, i.xu)("getUserIdsAsEidBySource", de)
                }
                Te(r.$W), (0, u.xG)("userId", (function(e) {
                    e.findRootDomain = w.S, (J || []).find((t => t.name === e.name)) || (J.push(e), E.o2.register(v.fW, e.name, e.gvlid), je(), re({
                        refresh: !0,
                        submoduleNames: [e.name]
                    }))
                }), {
                    postInstallAllowed: !0
                }), (0, o.E)("userId")
            }
        },
        e => {
            e.O(0, [802, 7769, 1085], (() => {
                return t = 7355, e(e.s = t);
                var t
            }));
            e.O()
        }
    ]);
    (self.pbjsChunk = self.pbjsChunk || []).push([
        [8689], {
            2336: (e, i, t) => {
                var n = t(1748),
                    r = t(3556),
                    s = t(9794),
                    p = t(2201),
                    d = t(1933),
                    a = t(6665),
                    o = t(8928);
                const c = {
                    code: "vrtcal",
                    gvlid: 706,
                    supportedMediaTypes: [s.D4],
                    isBidRequestValid: function(e) {
                        return !0
                    },
                    buildRequests: function(e) {
                        return e.map((function(i) {
                            let t = 0;
                            if ((0, a.fp)(i.getFloor)) {
                                const e = i.getFloor({
                                    currency: "USD",
                                    mediaType: "banner",
                                    size: i.sizes.map((e => {
                                        let [i, t] = e;
                                        return {
                                            w: i,
                                            h: t
                                        }
                                    }))
                                });
                                (0, a.Qd)(e) && "USD" === e.currency && !isNaN(parseFloat(e.floor)) && (t = Math.max(t, parseFloat(e.floor)))
                            }
                            let n = 0,
                                r = "",
                                s = "",
                                p = 0,
                                c = 0,
                                u = [];
                            e[0].userIdAsEids && e[0].userIdAsEids.length > 0 && (u = e[0].userIdAsEids), i && i.gdprConsent && (n = i.gdprConsent.gdprApplies ? 1 : 0, r = i.gdprConsent.consentString), i && i.uspConsent && (s = i.uspConsent), !0 === d.$W.getConfig("coppa") && (p = 1), c = i.timeout;
                            const l = {
                                prebidJS: 1,
                                prebidAdUnitCode: i.adUnitCode,
                                id: i.bidId,
                                tmax: c,
                                imp: [{
                                    id: "1",
                                    banner: {},
                                    bidfloor: t
                                }],
                                site: {
                                    id: "VRTCAL_FILLED",
                                    name: "VRTCAL_FILLED",
                                    cat: (0, o.A)(i, "ortb2.site.cat", []),
                                    domain: decodeURIComponent(window.location.href).replace("https://", "").replace("http://", "").split("/")[0],
                                    page: window.location.href
                                },
                                device: {
                                    language: navigator.language,
                                    ua: navigator.userAgent,
                                    ip: (0, o.A)(i, "params.bidOverride.device.ip") || (0, o.A)(i, "params.ext.ip") || void 0
                                },
                                regs: {
                                    coppa: p,
                                    ext: {
                                        gdpr: n,
                                        us_privacy: s
                                    }
                                },
                                user: {
                                    ext: {
                                        consent: r,
                                        eids: u
                                    }
                                }
                            };
                            return void 0 !== i.mediaTypes && void 0 !== i.mediaTypes.banner && void 0 !== i.mediaTypes.banner.sizes ? (l.imp[0].banner.w = i.mediaTypes.banner.sizes[0][0], l.imp[0].banner.h = i.mediaTypes.banner.sizes[0][1]) : (l.imp[0].banner.w = i.sizes[0][0], l.imp[0].banner.h = i.sizes[0][1]), i.ortb2 ? .regs ? .gpp && (l.regs.ext.gpp = i.ortb2.regs.gpp, l.regs.ext.gpp_sid = i.ortb2.regs.gpp_sid), {
                                method: "POST",
                                url: "https://rtb.vrtcal.com/bidder_prebid.vap?ssp=1804",
                                data: JSON.stringify(l),
                                options: {
                                    withCredentials: !1,
                                    crossOrigin: !0
                                }
                            }
                        }))
                    },
                    interpretResponse: function(e, i) {
                        if (!e || !e.body) return [];
                        const t = [];
                        var n = e.body;
                        if (n) {
                            const e = {
                                requestId: n.id,
                                cpm: n.seatbid[0].bid[0].price,
                                width: n.seatbid[0].bid[0].w,
                                height: n.seatbid[0].bid[0].h,
                                creativeId: n.seatbid[0].bid[0].crid,
                                currency: "USD",
                                netRevenue: !0,
                                ttl: 900,
                                ad: n.seatbid[0].bid[0].adm,
                                nurl: n.seatbid[0].bid[0].nurl
                            };
                            n.seatbid[0].bid[0].adomain && n.seatbid[0].bid[0].adomain.length && (e.meta = {
                                advertiserDomains: n.seatbid[0].bid[0].adomain
                            }), t.push(e)
                        }
                        return t
                    },
                    onBidWon: function(e) {
                        if (!e.nurl) return !1;
                        const i = e.nurl.replace(/\$\{AUCTION_PRICE\}/, e.cpm);
                        return (0, p.RD)(i, null), !0
                    },
                    getUserSyncs: function(e, i) {
                        let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                            n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                            r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
                        const s = [],
                            p = "&gdpr=" + (t.gdprApplies ? 1 : 0),
                            d = `&gdpr_consent=${encodeURIComponent(t.consentString||"")}`,
                            a = `&us_privacy=${encodeURIComponent(n)}`,
                            o = r.gppString ? r.gppString : "",
                            c = Array.isArray(r.applicableSections) ? r.applicableSections.join(",") : "";
                        let u = "";
                        return e.iframeEnabled ? (u = `https://usync.vrtcal.com/i?ssp=1804&synctype=iframe${a}${p}${d}&gpp=${o}&gpp_sid=${c}&surl=`, s.push({
                            type: "iframe",
                            url: u
                        })) : (u = `https://usync.vrtcal.com/i?ssp=1804&synctype=redirect${a}${p}${d}&gpp=${o}&gpp_sid=${c}&surl=`, s.push({
                            type: "image",
                            url: u
                        })), s
                    }
                };
                (0, r.a$)(c), (0, n.E)("vrtcalBidAdapter")
            }
        },
        e => {
            e.O(0, [802, 7769, 1085], (() => {
                return i = 2336, e(e.s = i);
                var i
            }));
            e.O()
        }
    ]);
})(), pbjs.processQueue();