import {
    ca as Me,
    fa as He
} from "/wp-web-assets/build/_shared/chunk-XVMWKVUN.js";
import {
    a as Ue,
    d as _e
} from "/wp-web-assets/build/_shared/chunk-PYMPMT23.js";
import {
    C as $e,
    a as Bt
} from "/wp-web-assets/build/_shared/chunk-BEEYMAMZ.js";
import {
    a as _t,
    b as Be
} from "/wp-web-assets/build/_shared/chunk-NFQRDOF2.js";
import {
    a as Fe,
    c as K,
    e as z
} from "/wp-web-assets/build/_shared/chunk-H535LSQH.js";
var Ve = K(ve => {
    "use strict";
    var qe = Bt();
    ve.createRoot = qe.createRoot, ve.hydrateRoot = qe.hydrateRoot;
    var Tn
});
var mt = K((U, gt) => {
    var le = typeof globalThis < "u" && globalThis || typeof self < "u" && self || typeof globalThis < "u" && globalThis,
        ce = function() {
            function r() {
                this.fetch = !1, this.DOMException = le.DOMException
            }
            return r.prototype = le, new r
        }();
    (function(r) {
        var e = function(t) {
            var n = typeof r < "u" && r || typeof self < "u" && self || typeof n < "u" && n,
                i = {
                    searchParams: "URLSearchParams" in n,
                    iterable: "Symbol" in n && "iterator" in Symbol,
                    blob: "FileReader" in n && "Blob" in n && function() {
                        try {
                            return new Blob, !0
                        } catch {
                            return !1
                        }
                    }(),
                    formData: "FormData" in n,
                    arrayBuffer: "ArrayBuffer" in n
                };

            function s(l) {
                return l && DataView.prototype.isPrototypeOf(l)
            }
            if (i.arrayBuffer) var o = ["[object Int8Array]", "[object Uint8Array]", "[object Uint8ClampedArray]", "[object Int16Array]", "[object Uint16Array]", "[object Int32Array]", "[object Uint32Array]", "[object Float32Array]", "[object Float64Array]"],
                a = ArrayBuffer.isView || function(l) {
                    return l && o.indexOf(Object.prototype.toString.call(l)) > -1
                };

            function u(l) {
                if (typeof l != "string" && (l = String(l)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(l) || l === "") throw new TypeError('Invalid character in header field name: "' + l + '"');
                return l.toLowerCase()
            }

            function f(l) {
                return typeof l != "string" && (l = String(l)), l
            }

            function d(l) {
                var p = {
                    next: function() {
                        var y = l.shift();
                        return {
                            done: y === void 0,
                            value: y
                        }
                    }
                };
                return i.iterable && (p[Symbol.iterator] = function() {
                    return p
                }), p
            }

            function h(l) {
                this.map = {}, l instanceof h ? l.forEach(function(p, y) {
                    this.append(y, p)
                }, this) : Array.isArray(l) ? l.forEach(function(p) {
                    this.append(p[0], p[1])
                }, this) : l && Object.getOwnPropertyNames(l).forEach(function(p) {
                    this.append(p, l[p])
                }, this)
            }
            h.prototype.append = function(l, p) {
                l = u(l), p = f(p);
                var y = this.map[l];
                this.map[l] = y ? y + ", " + p : p
            }, h.prototype.delete = function(l) {
                delete this.map[u(l)]
            }, h.prototype.get = function(l) {
                return l = u(l), this.has(l) ? this.map[l] : null
            }, h.prototype.has = function(l) {
                return this.map.hasOwnProperty(u(l))
            }, h.prototype.set = function(l, p) {
                this.map[u(l)] = f(p)
            }, h.prototype.forEach = function(l, p) {
                for (var y in this.map) this.map.hasOwnProperty(y) && l.call(p, this.map[y], y, this)
            }, h.prototype.keys = function() {
                var l = [];
                return this.forEach(function(p, y) {
                    l.push(y)
                }), d(l)
            }, h.prototype.values = function() {
                var l = [];
                return this.forEach(function(p) {
                    l.push(p)
                }), d(l)
            }, h.prototype.entries = function() {
                var l = [];
                return this.forEach(function(p, y) {
                    l.push([y, p])
                }), d(l)
            }, i.iterable && (h.prototype[Symbol.iterator] = h.prototype.entries);

            function c(l) {
                if (l.bodyUsed) return Promise.reject(new TypeError("Already read"));
                l.bodyUsed = !0
            }

            function m(l) {
                return new Promise(function(p, y) {
                    l.onload = function() {
                        p(l.result)
                    }, l.onerror = function() {
                        y(l.error)
                    }
                })
            }

            function g(l) {
                var p = new FileReader,
                    y = m(p);
                return p.readAsArrayBuffer(l), y
            }

            function b(l) {
                var p = new FileReader,
                    y = m(p);
                return p.readAsText(l), y
            }

            function S(l) {
                for (var p = new Uint8Array(l), y = new Array(p.length), w = 0; w < p.length; w++) y[w] = String.fromCharCode(p[w]);
                return y.join("")
            }

            function E(l) {
                if (l.slice) return l.slice(0);
                var p = new Uint8Array(l.byteLength);
                return p.set(new Uint8Array(l)), p.buffer
            }

            function P() {
                return this.bodyUsed = !1, this._initBody = function(l) {
                    this.bodyUsed = this.bodyUsed, this._bodyInit = l, l ? typeof l == "string" ? this._bodyText = l : i.blob && Blob.prototype.isPrototypeOf(l) ? this._bodyBlob = l : i.formData && FormData.prototype.isPrototypeOf(l) ? this._bodyFormData = l : i.searchParams && URLSearchParams.prototype.isPrototypeOf(l) ? this._bodyText = l.toString() : i.arrayBuffer && i.blob && s(l) ? (this._bodyArrayBuffer = E(l.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : i.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(l) || a(l)) ? this._bodyArrayBuffer = E(l) : this._bodyText = l = Object.prototype.toString.call(l) : this._bodyText = "", this.headers.get("content-type") || (typeof l == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : i.searchParams && URLSearchParams.prototype.isPrototypeOf(l) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"))
                }, i.blob && (this.blob = function() {
                    var l = c(this);
                    if (l) return l;
                    if (this._bodyBlob) return Promise.resolve(this._bodyBlob);
                    if (this._bodyArrayBuffer) return Promise.resolve(new Blob([this._bodyArrayBuffer]));
                    if (this._bodyFormData) throw new Error("could not read FormData body as blob");
                    return Promise.resolve(new Blob([this._bodyText]))
                }, this.arrayBuffer = function() {
                    if (this._bodyArrayBuffer) {
                        var l = c(this);
                        return l || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(this._bodyArrayBuffer.buffer.slice(this._bodyArrayBuffer.byteOffset, this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength)) : Promise.resolve(this._bodyArrayBuffer))
                    } else return this.blob().then(g)
                }), this.text = function() {
                    var l = c(this);
                    if (l) return l;
                    if (this._bodyBlob) return b(this._bodyBlob);
                    if (this._bodyArrayBuffer) return Promise.resolve(S(this._bodyArrayBuffer));
                    if (this._bodyFormData) throw new Error("could not read FormData body as text");
                    return Promise.resolve(this._bodyText)
                }, i.formData && (this.formData = function() {
                    return this.text().then(T)
                }), this.json = function() {
                    return this.text().then(JSON.parse)
                }, this
            }
            var V = ["DELETE", "GET", "HEAD", "OPTIONS", "POST", "PUT"];

            function O(l) {
                var p = l.toUpperCase();
                return V.indexOf(p) > -1 ? p : l
            }

            function L(l, p) {
                if (!(this instanceof L)) throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
                p = p || {};
                var y = p.body;
                if (l instanceof L) {
                    if (l.bodyUsed) throw new TypeError("Already read");
                    this.url = l.url, this.credentials = l.credentials, p.headers || (this.headers = new h(l.headers)), this.method = l.method, this.mode = l.mode, this.signal = l.signal, !y && l._bodyInit != null && (y = l._bodyInit, l.bodyUsed = !0)
                } else this.url = String(l);
                if (this.credentials = p.credentials || this.credentials || "same-origin", (p.headers || !this.headers) && (this.headers = new h(p.headers)), this.method = O(p.method || this.method || "GET"), this.mode = p.mode || this.mode || null, this.signal = p.signal || this.signal, this.referrer = null, (this.method === "GET" || this.method === "HEAD") && y) throw new TypeError("Body not allowed for GET or HEAD requests");
                if (this._initBody(y), (this.method === "GET" || this.method === "HEAD") && (p.cache === "no-store" || p.cache === "no-cache")) {
                    var w = /([?&])_=[^&]*/;
                    if (w.test(this.url)) this.url = this.url.replace(w, "$1_=" + new Date().getTime());
                    else {
                        var x = /\?/;
                        this.url += (x.test(this.url) ? "&" : "?") + "_=" + new Date().getTime()
                    }
                }
            }
            L.prototype.clone = function() {
                return new L(this, {
                    body: this._bodyInit
                })
            };

            function T(l) {
                var p = new FormData;
                return l.trim().split("&").forEach(function(y) {
                    if (y) {
                        var w = y.split("="),
                            x = w.shift().replace(/\+/g, " "),
                            v = w.join("=").replace(/\+/g, " ");
                        p.append(decodeURIComponent(x), decodeURIComponent(v))
                    }
                }), p
            }

            function C(l) {
                var p = new h,
                    y = l.replace(/\r?\n[\t ]+/g, " ");
                return y.split("\r").map(function(w) {
                    return w.indexOf(`
`) === 0 ? w.substr(1, w.length) : w
                }).forEach(function(w) {
                    var x = w.split(":"),
                        v = x.shift().trim();
                    if (v) {
                        var k = x.join(":").trim();
                        p.append(v, k)
                    }
                }), p
            }
            P.call(L.prototype);

            function j(l, p) {
                if (!(this instanceof j)) throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
                p || (p = {}), this.type = "default", this.status = p.status === void 0 ? 200 : p.status, this.ok = this.status >= 200 && this.status < 300, this.statusText = p.statusText === void 0 ? "" : "" + p.statusText, this.headers = new h(p.headers), this.url = p.url || "", this._initBody(l)
            }
            P.call(j.prototype), j.prototype.clone = function() {
                return new j(this._bodyInit, {
                    status: this.status,
                    statusText: this.statusText,
                    headers: new h(this.headers),
                    url: this.url
                })
            }, j.error = function() {
                var l = new j(null, {
                    status: 0,
                    statusText: ""
                });
                return l.type = "error", l
            };
            var be = [301, 302, 303, 307, 308];
            j.redirect = function(l, p) {
                if (be.indexOf(p) === -1) throw new RangeError("Invalid status code");
                return new j(null, {
                    status: p,
                    headers: {
                        location: l
                    }
                })
            }, t.DOMException = n.DOMException;
            try {
                new t.DOMException
            } catch {
                t.DOMException = function(p, y) {
                    this.message = p, this.name = y;
                    var w = Error(p);
                    this.stack = w.stack
                }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException
            }

            function F(l, p) {
                return new Promise(function(y, w) {
                    var x = new L(l, p);
                    if (x.signal && x.signal.aborted) return w(new t.DOMException("Aborted", "AbortError"));
                    var v = new XMLHttpRequest;

                    function k() {
                        v.abort()
                    }
                    v.onload = function() {
                        var N = {
                            status: v.status,
                            statusText: v.statusText,
                            headers: C(v.getAllResponseHeaders() || "")
                        };
                        N.url = "responseURL" in v ? v.responseURL : N.headers.get("X-Request-URL");
                        var B = "response" in v ? v.response : v.responseText;
                        setTimeout(function() {
                            y(new j(B, N))
                        }, 0)
                    }, v.onerror = function() {
                        setTimeout(function() {
                            w(new TypeError("Network request failed"))
                        }, 0)
                    }, v.ontimeout = function() {
                        setTimeout(function() {
                            w(new TypeError("Network request failed"))
                        }, 0)
                    }, v.onabort = function() {
                        setTimeout(function() {
                            w(new t.DOMException("Aborted", "AbortError"))
                        }, 0)
                    };

                    function $(N) {
                        try {
                            return N === "" && n.location.href ? n.location.href : N
                        } catch {
                            return N
                        }
                    }
                    v.open(x.method, $(x.url), !0), x.credentials === "include" ? v.withCredentials = !0 : x.credentials === "omit" && (v.withCredentials = !1), "responseType" in v && (i.blob ? v.responseType = "blob" : i.arrayBuffer && x.headers.get("Content-Type") && x.headers.get("Content-Type").indexOf("application/octet-stream") !== -1 && (v.responseType = "arraybuffer")), p && typeof p.headers == "object" && !(p.headers instanceof h) ? Object.getOwnPropertyNames(p.headers).forEach(function(N) {
                        v.setRequestHeader(N, f(p.headers[N]))
                    }) : x.headers.forEach(function(N, B) {
                        v.setRequestHeader(B, N)
                    }), x.signal && (x.signal.addEventListener("abort", k), v.onreadystatechange = function() {
                        v.readyState === 4 && x.signal.removeEventListener("abort", k)
                    }), v.send(typeof x._bodyInit > "u" ? null : x._bodyInit)
                })
            }
            return F.polyfill = !0, n.fetch || (n.fetch = F, n.Headers = h, n.Request = L, n.Response = j), t.Headers = h, t.Request = L, t.Response = j, t.fetch = F, t
        }({})
    })(ce);
    ce.fetch.ponyfill = !0;
    delete ce.fetch.polyfill;
    var Y = le.fetch ? le : ce;
    U = Y.fetch;
    U.default = Y.fetch;
    U.fetch = Y.fetch;
    U.Headers = Y.Headers;
    U.Request = Y.Request;
    U.Response = Y.Response;
    gt.exports = U
});
var bt = K((Ne, yt) => {
    var je = typeof fetch == "function" ? fetch : void 0;
    typeof globalThis < "u" && globalThis.fetch ? je = globalThis.fetch : typeof window < "u" && window.fetch && (je = window.fetch);
    typeof Fe < "u" && typeof window > "u" && (re = je || mt(), re.default && (re = re.default), Ne.default = re, yt.exports = Ne.default);
    var re
});
var Nt = K(ge => {
    "use strict";
    Object.defineProperty(ge, "__esModule", {
        value: !0
    });
    ge.sprintf = I;
    ge.vsprintf = En;
    var A = {
        not_string: /[^s]/,
        number: /[diefg]/,
        json: /[j]/,
        not_json: /[^j]/,
        text: /^[^\x25]+/,
        modulo: /^\x25{2}/,
        placeholder: /^\x25(?:([1-9]\d*)\$|\(([^\)]+)\))?(\+)?(0|'[^$])?(-)?(\d+)?(?:\.(\d+))?([b-gijosuxX])/,
        key: /^([a-z_][a-z_\d]*)/i,
        key_access: /^\.([a-z_][a-z_\d]*)/i,
        index_access: /^\[(\d+)\]/,
        sign: /^[\+\-]/
    };

    function I() {
        var r = arguments[0],
            e = I.cache;
        return e[r] && e.hasOwnProperty(r) || (e[r] = I.parse(r)), I.format.call(null, e[r], arguments)
    }
    I.format = function(r, e) {
        var t = 1,
            n = r.length,
            i = "",
            s, o = [],
            a, u, f, d, h, c, m = !0,
            g = "";
        for (a = 0; a < n; a++)
            if (i = pe(r[a]), i === "string") o[o.length] = r[a];
            else if (i === "array") {
            if (f = r[a], f[2])
                for (s = e[t], u = 0; u < f[2].length; u++) {
                    if (!s.hasOwnProperty(f[2][u])) throw new Error(I("[sprintf] property '%s' does not exist", f[2][u]));
                    s = s[f[2][u]]
                } else f[1] ? s = e[f[1]] : s = e[t++];
            if (pe(s) == "function" && (s = s()), A.not_string.test(f[8]) && A.not_json.test(f[8]) && pe(s) != "number" && isNaN(s)) throw new TypeError(I("[sprintf] expecting number but found %s", pe(s)));
            switch (A.number.test(f[8]) && (m = s >= 0), f[8]) {
                case "b":
                    s = s.toString(2);
                    break;
                case "c":
                    s = String.fromCharCode(s);
                    break;
                case "d":
                case "i":
                    s = parseInt(s, 10);
                    break;
                case "j":
                    s = JSON.stringify(s, null, f[6] ? parseInt(f[6]) : 0);
                    break;
                case "e":
                    s = f[7] ? s.toExponential(f[7]) : s.toExponential();
                    break;
                case "f":
                    s = f[7] ? parseFloat(s).toFixed(f[7]) : parseFloat(s);
                    break;
                case "g":
                    s = f[7] ? parseFloat(s).toPrecision(f[7]) : parseFloat(s);
                    break;
                case "o":
                    s = s.toString(8);
                    break;
                case "s":
                    s = (s = String(s)) && f[7] ? s.substring(0, f[7]) : s;
                    break;
                case "u":
                    s = s >>> 0;
                    break;
                case "x":
                    s = s.toString(16);
                    break;
                case "X":
                    s = s.toString(16).toUpperCase();
                    break
            }
            A.json.test(f[8]) ? o[o.length] = s : (A.number.test(f[8]) && (!m || f[3]) ? (g = m ? "+" : "-", s = s.toString().replace(A.sign, "")) : g = "", h = f[4] ? f[4] === "0" ? "0" : f[4].charAt(1) : " ", c = f[6] - (g + s).length, d = f[6] && c > 0 ? jn(h, c) : "", o[o.length] = f[5] ? g + s + d : h === "0" ? g + d + s : d + g + s)
        }
        return o.join("")
    };
    I.cache = {};
    I.parse = function(r) {
        for (var e = r, t = [], n = [], i = 0; e;) {
            if ((t = A.text.exec(e)) !== null) n[n.length] = t[0];
            else if ((t = A.modulo.exec(e)) !== null) n[n.length] = "%";
            else if ((t = A.placeholder.exec(e)) !== null) {
                if (t[2]) {
                    i |= 1;
                    var s = [],
                        o = t[2],
                        a = [];
                    if ((a = A.key.exec(o)) !== null)
                        for (s[s.length] = a[1];
                            (o = o.substring(a[0].length)) !== "";)
                            if ((a = A.key_access.exec(o)) !== null) s[s.length] = a[1];
                            else if ((a = A.index_access.exec(o)) !== null) s[s.length] = a[1];
                    else throw new SyntaxError("[sprintf] failed to parse named argument key");
                    else throw new SyntaxError("[sprintf] failed to parse named argument key");
                    t[2] = s
                } else i |= 2;
                if (i === 3) throw new Error("[sprintf] mixing positional and named placeholders is not (yet) supported");
                n[n.length] = t
            } else throw new SyntaxError("[sprintf] unexpected placeholder");
            e = e.substring(t[0].length)
        }
        return n
    };

    function En(r, e, t) {
        return t = (e || []).slice(0), t.splice(0, 0, r), I.apply(null, t)
    }

    function pe(r) {
        return Object.prototype.toString.call(r).slice(8, -1).toLowerCase()
    }

    function jn(r, e) {
        return Array(e + 1).join(r)
    }
});
var At = K(De => {
    "use strict";
    Object.defineProperty(De, "__esModule", {
        value: !0
    });
    var Nn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
            return typeof r
        } : function(r) {
            return r && typeof Symbol == "function" && r.constructor === Symbol ? "symbol" : typeof r
        },
        Tt = Nt();
    De.default = {
        name: "sprintf",
        type: "postProcessor",
        process: function(e, t, n) {
            return n.sprintf ? Object.prototype.toString.apply(n.sprintf) === "[object Array]" ? (0, Tt.vsprintf)(e, n.sprintf) : Nn(n.sprintf) === "object" ? (0, Tt.sprintf)(e, n.sprintf) : e : e
        },
        overloadTranslationOptionHandler: function(e) {
            for (var t = [], n = 1; n < e.length; n++) t.push(e[n]);
            return {
                postProcess: "sprintf",
                sprintf: t
            }
        }
    }
});
var It = K((wr, Dt) => {
    Dt.exports = At().default
});
var ye = z(_t()),
    Ut = z(Ve());
var Mt = "web",
    Ke = {
        fallbackLng: "en_US",
        defaultNS: Mt
    };
var Ht = {
        type: "logger",
        log(r) {
            this.output("log", r)
        },
        warn(r) {
            this.output("warn", r)
        },
        error(r) {
            this.output("error", r)
        },
        output(r, e) {
            console && console[r] && console[r].apply(console, e)
        }
    },
    W = class {
        constructor(e) {
            let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            this.init(e, t)
        }
        init(e) {
            let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            this.prefix = t.prefix || "i18next:", this.logger = e || Ht, this.options = t, this.debug = t.debug
        }
        log() {
            for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return this.forward(t, "log", "", !0)
        }
        warn() {
            for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return this.forward(t, "warn", "", !0)
        }
        error() {
            for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return this.forward(t, "error", "")
        }
        deprecate() {
            for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return this.forward(t, "warn", "WARNING DEPRECATED: ", !0)
        }
        forward(e, t, n, i) {
            return i && !this.debug ? null : (typeof e[0] == "string" && (e[0] = `${n}${this.prefix} ${e[0]}`), this.logger[t](e))
        }
        create(e) {
            return new W(this.logger, {
                prefix: `${this.prefix}:${e}:`,
                ...this.options
            })
        }
        clone(e) {
            return e = e || this.options, e.prefix = e.prefix || this.prefix, new W(this.logger, e)
        }
    },
    D = new W,
    G = class {
        constructor() {
            this.observers = {}
        }
        on(e, t) {
            return e.split(" ").forEach(n => {
                this.observers[n] = this.observers[n] || [], this.observers[n].push(t)
            }), this
        }
        off(e, t) {
            if (this.observers[e]) {
                if (!t) {
                    delete this.observers[e];
                    return
                }
                this.observers[e] = this.observers[e].filter(n => n !== t)
            }
        }
        emit(e) {
            for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) n[i - 1] = arguments[i];
            this.observers[e] && [].concat(this.observers[e]).forEach(o => {
                o(...n)
            }), this.observers["*"] && [].concat(this.observers["*"]).forEach(o => {
                o.apply(o, [e, ...n])
            })
        }
    };

function ee() {
    let r, e, t = new Promise((n, i) => {
        r = n, e = i
    });
    return t.resolve = r, t.reject = e, t
}

function ze(r) {
    return r == null ? "" : "" + r
}

function qt(r, e, t) {
    r.forEach(n => {
        e[n] && (t[n] = e[n])
    })
}

function ke(r, e, t) {
    function n(o) {
        return o && o.indexOf("###") > -1 ? o.replace(/###/g, ".") : o
    }

    function i() {
        return !r || typeof r == "string"
    }
    let s = typeof e != "string" ? [].concat(e) : e.split(".");
    for (; s.length > 1;) {
        if (i()) return {};
        let o = n(s.shift());
        !r[o] && t && (r[o] = new t), Object.prototype.hasOwnProperty.call(r, o) ? r = r[o] : r = {}
    }
    return i() ? {} : {
        obj: r,
        k: n(s.shift())
    }
}

function Xe(r, e, t) {
    let {
        obj: n,
        k: i
    } = ke(r, e, Object);
    n[i] = t
}

function Vt(r, e, t, n) {
    let {
        obj: i,
        k: s
    } = ke(r, e, Object);
    i[s] = i[s] || [], n && (i[s] = i[s].concat(t)), n || i[s].push(t)
}

function oe(r, e) {
    let {
        obj: t,
        k: n
    } = ke(r, e);
    if (t) return t[n]
}

function Kt(r, e, t) {
    let n = oe(r, t);
    return n !== void 0 ? n : oe(e, t)
}

function Ze(r, e, t) {
    for (let n in e) n !== "__proto__" && n !== "constructor" && (n in r ? typeof r[n] == "string" || r[n] instanceof String || typeof e[n] == "string" || e[n] instanceof String ? t && (r[n] = e[n]) : Ze(r[n], e[n], t) : r[n] = e[n]);
    return r
}

function X(r) {
    return r.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&")
}
var zt = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
    "/": "&#x2F;"
};

function Xt(r) {
    return typeof r == "string" ? r.replace(/[&<>"'\/]/g, e => zt[e]) : r
}
var Jt = [" ", ",", "?", "!", ";"];

function Wt(r, e, t) {
    e = e || "", t = t || "";
    let n = Jt.filter(o => e.indexOf(o) < 0 && t.indexOf(o) < 0);
    if (n.length === 0) return !0;
    let i = new RegExp(`(${n.map(o=>o==="?"?"\\?":o).join("|")})`),
        s = !i.test(r);
    if (!s) {
        let o = r.indexOf(t);
        o > 0 && !i.test(r.substring(0, o)) && (s = !0)
    }
    return s
}

function ae(r, e) {
    let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : ".";
    if (!r) return;
    if (r[e]) return r[e];
    let n = e.split(t),
        i = r;
    for (let s = 0; s < n.length; ++s) {
        if (!i || typeof i[n[s]] == "string" && s + 1 < n.length) return;
        if (i[n[s]] === void 0) {
            let o = 2,
                a = n.slice(s, s + o).join(t),
                u = i[a];
            for (; u === void 0 && n.length > s + o;) o++, a = n.slice(s, s + o).join(t), u = i[a];
            if (u === void 0) return;
            if (u === null) return null;
            if (e.endsWith(a)) {
                if (typeof u == "string") return u;
                if (a && typeof u[a] == "string") return u[a]
            }
            let f = n.slice(s + o).join(t);
            return f ? ae(u, f, t) : void 0
        }
        i = i[n[s]]
    }
    return i
}

function Se(r) {
    return r && r.indexOf("_") > 0 ? r.replace("_", "-") : r
}
var ue = class extends G {
        constructor(e) {
            let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
                ns: ["translation"],
                defaultNS: "translation"
            };
            super(), this.data = e || {}, this.options = t, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.options.ignoreJSONStructure === void 0 && (this.options.ignoreJSONStructure = !0)
        }
        addNamespaces(e) {
            this.options.ns.indexOf(e) < 0 && this.options.ns.push(e)
        }
        removeNamespaces(e) {
            let t = this.options.ns.indexOf(e);
            t > -1 && this.options.ns.splice(t, 1)
        }
        getResource(e, t, n) {
            let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {},
                s = i.keySeparator !== void 0 ? i.keySeparator : this.options.keySeparator,
                o = i.ignoreJSONStructure !== void 0 ? i.ignoreJSONStructure : this.options.ignoreJSONStructure,
                a = [e, t];
            n && typeof n != "string" && (a = a.concat(n)), n && typeof n == "string" && (a = a.concat(s ? n.split(s) : n)), e.indexOf(".") > -1 && (a = e.split("."));
            let u = oe(this.data, a);
            return u || !o || typeof n != "string" ? u : ae(this.data && this.data[e] && this.data[e][t], n, s)
        }
        addResource(e, t, n, i) {
            let s = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {
                    silent: !1
                },
                o = s.keySeparator !== void 0 ? s.keySeparator : this.options.keySeparator,
                a = [e, t];
            n && (a = a.concat(o ? n.split(o) : n)), e.indexOf(".") > -1 && (a = e.split("."), i = t, t = a[1]), this.addNamespaces(t), Xe(this.data, a, i), s.silent || this.emit("added", e, t, n, i)
        }
        addResources(e, t, n) {
            let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {
                silent: !1
            };
            for (let s in n)(typeof n[s] == "string" || Object.prototype.toString.apply(n[s]) === "[object Array]") && this.addResource(e, t, s, n[s], {
                silent: !0
            });
            i.silent || this.emit("added", e, t, n)
        }
        addResourceBundle(e, t, n, i, s) {
            let o = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : {
                    silent: !1
                },
                a = [e, t];
            e.indexOf(".") > -1 && (a = e.split("."), i = n, n = t, t = a[1]), this.addNamespaces(t);
            let u = oe(this.data, a) || {};
            i ? Ze(u, n, s) : u = { ...u,
                ...n
            }, Xe(this.data, a, u), o.silent || this.emit("added", e, t, n)
        }
        removeResourceBundle(e, t) {
            this.hasResourceBundle(e, t) && delete this.data[e][t], this.removeNamespaces(t), this.emit("removed", e, t)
        }
        hasResourceBundle(e, t) {
            return this.getResource(e, t) !== void 0
        }
        getResourceBundle(e, t) {
            return t || (t = this.options.defaultNS), this.options.compatibilityAPI === "v1" ? { ...this.getResource(e, t)
            } : this.getResource(e, t)
        }
        getDataByLanguage(e) {
            return this.data[e]
        }
        hasLanguageSomeTranslations(e) {
            let t = this.getDataByLanguage(e);
            return !!(t && Object.keys(t) || []).find(i => t[i] && Object.keys(t[i]).length > 0)
        }
        toJSON() {
            return this.data
        }
    },
    et = {
        processors: {},
        addPostProcessor(r) {
            this.processors[r.name] = r
        },
        handle(r, e, t, n, i) {
            return r.forEach(s => {
                this.processors[s] && (e = this.processors[s].process(e, t, n, i))
            }), e
        }
    },
    Je = {},
    Q = class extends G {
        constructor(e) {
            let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            super(), qt(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], e, this), this.options = t, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.logger = D.create("translator")
        }
        changeLanguage(e) {
            e && (this.language = e)
        }
        exists(e) {
            let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
                interpolation: {}
            };
            if (e == null) return !1;
            let n = this.resolve(e, t);
            return n && n.res !== void 0
        }
        extractFromKey(e, t) {
            let n = t.nsSeparator !== void 0 ? t.nsSeparator : this.options.nsSeparator;
            n === void 0 && (n = ":");
            let i = t.keySeparator !== void 0 ? t.keySeparator : this.options.keySeparator,
                s = t.ns || this.options.defaultNS || [],
                o = n && e.indexOf(n) > -1,
                a = !this.options.userDefinedKeySeparator && !t.keySeparator && !this.options.userDefinedNsSeparator && !t.nsSeparator && !Wt(e, n, i);
            if (o && !a) {
                let u = e.match(this.interpolator.nestingRegexp);
                if (u && u.length > 0) return {
                    key: e,
                    namespaces: s
                };
                let f = e.split(n);
                (n !== i || n === i && this.options.ns.indexOf(f[0]) > -1) && (s = f.shift()), e = f.join(i)
            }
            return typeof s == "string" && (s = [s]), {
                key: e,
                namespaces: s
            }
        }
        translate(e, t, n) {
            if (typeof t != "object" && this.options.overloadTranslationOptionHandler && (t = this.options.overloadTranslationOptionHandler(arguments)), typeof t == "object" && (t = { ...t
                }), t || (t = {}), e == null) return "";
            Array.isArray(e) || (e = [String(e)]);
            let i = t.returnDetails !== void 0 ? t.returnDetails : this.options.returnDetails,
                s = t.keySeparator !== void 0 ? t.keySeparator : this.options.keySeparator,
                {
                    key: o,
                    namespaces: a
                } = this.extractFromKey(e[e.length - 1], t),
                u = a[a.length - 1],
                f = t.lng || this.language,
                d = t.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
            if (f && f.toLowerCase() === "cimode") {
                if (d) {
                    let O = t.nsSeparator || this.options.nsSeparator;
                    return i ? {
                        res: `${u}${O}${o}`,
                        usedKey: o,
                        exactUsedKey: o,
                        usedLng: f,
                        usedNS: u
                    } : `${u}${O}${o}`
                }
                return i ? {
                    res: o,
                    usedKey: o,
                    exactUsedKey: o,
                    usedLng: f,
                    usedNS: u
                } : o
            }
            let h = this.resolve(e, t),
                c = h && h.res,
                m = h && h.usedKey || o,
                g = h && h.exactUsedKey || o,
                b = Object.prototype.toString.apply(c),
                S = ["[object Number]", "[object Function]", "[object RegExp]"],
                E = t.joinArrays !== void 0 ? t.joinArrays : this.options.joinArrays,
                P = !this.i18nFormat || this.i18nFormat.handleAsObject;
            if (P && c && (typeof c != "string" && typeof c != "boolean" && typeof c != "number") && S.indexOf(b) < 0 && !(typeof E == "string" && b === "[object Array]")) {
                if (!t.returnObjects && !this.options.returnObjects) {
                    this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
                    let O = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(m, c, { ...t,
                        ns: a
                    }) : `key '${o} (${this.language})' returned an object instead of string.`;
                    return i ? (h.res = O, h) : O
                }
                if (s) {
                    let O = b === "[object Array]",
                        L = O ? [] : {},
                        T = O ? g : m;
                    for (let C in c)
                        if (Object.prototype.hasOwnProperty.call(c, C)) {
                            let j = `${T}${s}${C}`;
                            L[C] = this.translate(j, { ...t,
                                joinArrays: !1,
                                ns: a
                            }), L[C] === j && (L[C] = c[C])
                        }
                    c = L
                }
            } else if (P && typeof E == "string" && b === "[object Array]") c = c.join(E), c && (c = this.extendTranslation(c, e, t, n));
            else {
                let O = !1,
                    L = !1,
                    T = t.count !== void 0 && typeof t.count != "string",
                    C = Q.hasDefaultValue(t),
                    j = T ? this.pluralResolver.getSuffix(f, t.count, t) : "",
                    be = t.ordinal && T ? this.pluralResolver.getSuffix(f, t.count, {
                        ordinal: !1
                    }) : "",
                    F = t[`defaultValue${j}`] || t[`defaultValue${be}`] || t.defaultValue;
                !this.isValidLookup(c) && C && (O = !0, c = F), this.isValidLookup(c) || (L = !0, c = o);
                let p = (t.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && L ? void 0 : c,
                    y = C && F !== c && this.options.updateMissing;
                if (L || O || y) {
                    if (this.logger.log(y ? "updateKey" : "missingKey", f, u, o, y ? F : c), s) {
                        let k = this.resolve(o, { ...t,
                            keySeparator: !1
                        });
                        k && k.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")
                    }
                    let w = [],
                        x = this.languageUtils.getFallbackCodes(this.options.fallbackLng, t.lng || this.language);
                    if (this.options.saveMissingTo === "fallback" && x && x[0])
                        for (let k = 0; k < x.length; k++) w.push(x[k]);
                    else this.options.saveMissingTo === "all" ? w = this.languageUtils.toResolveHierarchy(t.lng || this.language) : w.push(t.lng || this.language);
                    let v = (k, $, N) => {
                        let B = C && N !== c ? N : p;
                        this.options.missingKeyHandler ? this.options.missingKeyHandler(k, u, $, B, y, t) : this.backendConnector && this.backendConnector.saveMissing && this.backendConnector.saveMissing(k, u, $, B, y, t), this.emit("missingKey", k, u, $, c)
                    };
                    this.options.saveMissing && (this.options.saveMissingPlurals && T ? w.forEach(k => {
                        this.pluralResolver.getSuffixes(k, t).forEach($ => {
                            v([k], o + $, t[`defaultValue${$}`] || F)
                        })
                    }) : v(w, o, F))
                }
                c = this.extendTranslation(c, e, t, h, n), L && c === o && this.options.appendNamespaceToMissingKey && (c = `${u}:${o}`), (L || O) && this.options.parseMissingKeyHandler && (this.options.compatibilityAPI !== "v1" ? c = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${u}:${o}` : o, O ? c : void 0) : c = this.options.parseMissingKeyHandler(c))
            }
            return i ? (h.res = c, h) : c
        }
        extendTranslation(e, t, n, i, s) {
            var o = this;
            if (this.i18nFormat && this.i18nFormat.parse) e = this.i18nFormat.parse(e, { ...this.options.interpolation.defaultVariables,
                ...n
            }, i.usedLng, i.usedNS, i.usedKey, {
                resolved: i
            });
            else if (!n.skipInterpolation) {
                n.interpolation && this.interpolator.init({ ...n,
                    interpolation: { ...this.options.interpolation,
                        ...n.interpolation
                    }
                });
                let f = typeof e == "string" && (n && n.interpolation && n.interpolation.skipOnVariables !== void 0 ? n.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables),
                    d;
                if (f) {
                    let c = e.match(this.interpolator.nestingRegexp);
                    d = c && c.length
                }
                let h = n.replace && typeof n.replace != "string" ? n.replace : n;
                if (this.options.interpolation.defaultVariables && (h = { ...this.options.interpolation.defaultVariables,
                        ...h
                    }), e = this.interpolator.interpolate(e, h, n.lng || this.language, n), f) {
                    let c = e.match(this.interpolator.nestingRegexp),
                        m = c && c.length;
                    d < m && (n.nest = !1)
                }!n.lng && this.options.compatibilityAPI !== "v1" && i && i.res && (n.lng = i.usedLng), n.nest !== !1 && (e = this.interpolator.nest(e, function() {
                    for (var c = arguments.length, m = new Array(c), g = 0; g < c; g++) m[g] = arguments[g];
                    return s && s[0] === m[0] && !n.context ? (o.logger.warn(`It seems you are nesting recursively key: ${m[0]} in key: ${t[0]}`), null) : o.translate(...m, t)
                }, n)), n.interpolation && this.interpolator.reset()
            }
            let a = n.postProcess || this.options.postProcess,
                u = typeof a == "string" ? [a] : a;
            return e != null && u && u.length && n.applyPostProcessor !== !1 && (e = et.handle(u, e, t, this.options && this.options.postProcessPassResolved ? {
                i18nResolved: i,
                ...n
            } : n, this)), e
        }
        resolve(e) {
            let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                n, i, s, o, a;
            return typeof e == "string" && (e = [e]), e.forEach(u => {
                if (this.isValidLookup(n)) return;
                let f = this.extractFromKey(u, t),
                    d = f.key;
                i = d;
                let h = f.namespaces;
                this.options.fallbackNS && (h = h.concat(this.options.fallbackNS));
                let c = t.count !== void 0 && typeof t.count != "string",
                    m = c && !t.ordinal && t.count === 0 && this.pluralResolver.shouldUseIntlApi(),
                    g = t.context !== void 0 && (typeof t.context == "string" || typeof t.context == "number") && t.context !== "",
                    b = t.lngs ? t.lngs : this.languageUtils.toResolveHierarchy(t.lng || this.language, t.fallbackLng);
                h.forEach(S => {
                    this.isValidLookup(n) || (a = S, !Je[`${b[0]}-${S}`] && this.utils && this.utils.hasLoadedNamespace && !this.utils.hasLoadedNamespace(a) && (Je[`${b[0]}-${S}`] = !0, this.logger.warn(`key "${i}" for languages "${b.join(", ")}" won't get resolved as namespace "${a}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")), b.forEach(E => {
                        if (this.isValidLookup(n)) return;
                        o = E;
                        let P = [d];
                        if (this.i18nFormat && this.i18nFormat.addLookupKeys) this.i18nFormat.addLookupKeys(P, d, E, S, t);
                        else {
                            let O;
                            c && (O = this.pluralResolver.getSuffix(E, t.count, t));
                            let L = `${this.options.pluralSeparator}zero`,
                                T = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
                            if (c && (P.push(d + O), t.ordinal && O.indexOf(T) === 0 && P.push(d + O.replace(T, this.options.pluralSeparator)), m && P.push(d + L)), g) {
                                let C = `${d}${this.options.contextSeparator}${t.context}`;
                                P.push(C), c && (P.push(C + O), t.ordinal && O.indexOf(T) === 0 && P.push(C + O.replace(T, this.options.pluralSeparator)), m && P.push(C + L))
                            }
                        }
                        let V;
                        for (; V = P.pop();) this.isValidLookup(n) || (s = V, n = this.getResource(E, S, V, t))
                    }))
                })
            }), {
                res: n,
                usedKey: i,
                exactUsedKey: s,
                usedLng: o,
                usedNS: a
            }
        }
        isValidLookup(e) {
            return e !== void 0 && !(!this.options.returnNull && e === null) && !(!this.options.returnEmptyString && e === "")
        }
        getResource(e, t, n) {
            let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
            return this.i18nFormat && this.i18nFormat.getResource ? this.i18nFormat.getResource(e, t, n, i) : this.resourceStore.getResource(e, t, n, i)
        }
        static hasDefaultValue(e) {
            let t = "defaultValue";
            for (let n in e)
                if (Object.prototype.hasOwnProperty.call(e, n) && t === n.substring(0, t.length) && e[n] !== void 0) return !0;
            return !1
        }
    };

function we(r) {
    return r.charAt(0).toUpperCase() + r.slice(1)
}
var fe = class {
        constructor(e) {
            this.options = e, this.supportedLngs = this.options.supportedLngs || !1, this.logger = D.create("languageUtils")
        }
        getScriptPartFromCode(e) {
            if (e = Se(e), !e || e.indexOf("-") < 0) return null;
            let t = e.split("-");
            return t.length === 2 || (t.pop(), t[t.length - 1].toLowerCase() === "x") ? null : this.formatLanguageCode(t.join("-"))
        }
        getLanguagePartFromCode(e) {
            if (e = Se(e), !e || e.indexOf("-") < 0) return e;
            let t = e.split("-");
            return this.formatLanguageCode(t[0])
        }
        formatLanguageCode(e) {
            if (typeof e == "string" && e.indexOf("-") > -1) {
                let t = ["hans", "hant", "latn", "cyrl", "cans", "mong", "arab"],
                    n = e.split("-");
                return this.options.lowerCaseLng ? n = n.map(i => i.toLowerCase()) : n.length === 2 ? (n[0] = n[0].toLowerCase(), n[1] = n[1].toUpperCase(), t.indexOf(n[1].toLowerCase()) > -1 && (n[1] = we(n[1].toLowerCase()))) : n.length === 3 && (n[0] = n[0].toLowerCase(), n[1].length === 2 && (n[1] = n[1].toUpperCase()), n[0] !== "sgn" && n[2].length === 2 && (n[2] = n[2].toUpperCase()), t.indexOf(n[1].toLowerCase()) > -1 && (n[1] = we(n[1].toLowerCase())), t.indexOf(n[2].toLowerCase()) > -1 && (n[2] = we(n[2].toLowerCase()))), n.join("-")
            }
            return this.options.cleanCode || this.options.lowerCaseLng ? e.toLowerCase() : e
        }
        isSupportedCode(e) {
            return (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) && (e = this.getLanguagePartFromCode(e)), !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.indexOf(e) > -1
        }
        getBestMatchFromCodes(e) {
            if (!e) return null;
            let t;
            return e.forEach(n => {
                if (t) return;
                let i = this.formatLanguageCode(n);
                (!this.options.supportedLngs || this.isSupportedCode(i)) && (t = i)
            }), !t && this.options.supportedLngs && e.forEach(n => {
                if (t) return;
                let i = this.getLanguagePartFromCode(n);
                if (this.isSupportedCode(i)) return t = i;
                t = this.options.supportedLngs.find(s => {
                    if (s === i) return s;
                    if (!(s.indexOf("-") < 0 && i.indexOf("-") < 0) && s.indexOf(i) === 0) return s
                })
            }), t || (t = this.getFallbackCodes(this.options.fallbackLng)[0]), t
        }
        getFallbackCodes(e, t) {
            if (!e) return [];
            if (typeof e == "function" && (e = e(t)), typeof e == "string" && (e = [e]), Object.prototype.toString.apply(e) === "[object Array]") return e;
            if (!t) return e.default || [];
            let n = e[t];
            return n || (n = e[this.getScriptPartFromCode(t)]), n || (n = e[this.formatLanguageCode(t)]), n || (n = e[this.getLanguagePartFromCode(t)]), n || (n = e.default), n || []
        }
        toResolveHierarchy(e, t) {
            let n = this.getFallbackCodes(t || this.options.fallbackLng || [], e),
                i = [],
                s = o => {
                    o && (this.isSupportedCode(o) ? i.push(o) : this.logger.warn(`rejecting language code not found in supportedLngs: ${o}`))
                };
            return typeof e == "string" && (e.indexOf("-") > -1 || e.indexOf("_") > -1) ? (this.options.load !== "languageOnly" && s(this.formatLanguageCode(e)), this.options.load !== "languageOnly" && this.options.load !== "currentOnly" && s(this.getScriptPartFromCode(e)), this.options.load !== "currentOnly" && s(this.getLanguagePartFromCode(e))) : typeof e == "string" && s(this.formatLanguageCode(e)), n.forEach(o => {
                i.indexOf(o) < 0 && s(this.formatLanguageCode(o))
            }), i
        }
    },
    Gt = [{
        lngs: ["ach", "ak", "am", "arn", "br", "fil", "gun", "ln", "mfe", "mg", "mi", "oc", "pt", "pt-BR", "tg", "tl", "ti", "tr", "uz", "wa"],
        nr: [1, 2],
        fc: 1
    }, {
        lngs: ["af", "an", "ast", "az", "bg", "bn", "ca", "da", "de", "dev", "el", "en", "eo", "es", "et", "eu", "fi", "fo", "fur", "fy", "gl", "gu", "ha", "hi", "hu", "hy", "ia", "it", "kk", "kn", "ku", "lb", "mai", "ml", "mn", "mr", "nah", "nap", "nb", "ne", "nl", "nn", "no", "nso", "pa", "pap", "pms", "ps", "pt-PT", "rm", "sco", "se", "si", "so", "son", "sq", "sv", "sw", "ta", "te", "tk", "ur", "yo"],
        nr: [1, 2],
        fc: 2
    }, {
        lngs: ["ay", "bo", "cgg", "fa", "ht", "id", "ja", "jbo", "ka", "km", "ko", "ky", "lo", "ms", "sah", "su", "th", "tt", "ug", "vi", "wo", "zh"],
        nr: [1],
        fc: 3
    }, {
        lngs: ["be", "bs", "cnr", "dz", "hr", "ru", "sr", "uk"],
        nr: [1, 2, 5],
        fc: 4
    }, {
        lngs: ["ar"],
        nr: [0, 1, 2, 3, 11, 100],
        fc: 5
    }, {
        lngs: ["cs", "sk"],
        nr: [1, 2, 5],
        fc: 6
    }, {
        lngs: ["csb", "pl"],
        nr: [1, 2, 5],
        fc: 7
    }, {
        lngs: ["cy"],
        nr: [1, 2, 3, 8],
        fc: 8
    }, {
        lngs: ["fr"],
        nr: [1, 2],
        fc: 9
    }, {
        lngs: ["ga"],
        nr: [1, 2, 3, 7, 11],
        fc: 10
    }, {
        lngs: ["gd"],
        nr: [1, 2, 3, 20],
        fc: 11
    }, {
        lngs: ["is"],
        nr: [1, 2],
        fc: 12
    }, {
        lngs: ["jv"],
        nr: [0, 1],
        fc: 13
    }, {
        lngs: ["kw"],
        nr: [1, 2, 3, 4],
        fc: 14
    }, {
        lngs: ["lt"],
        nr: [1, 2, 10],
        fc: 15
    }, {
        lngs: ["lv"],
        nr: [1, 2, 0],
        fc: 16
    }, {
        lngs: ["mk"],
        nr: [1, 2],
        fc: 17
    }, {
        lngs: ["mnk"],
        nr: [0, 1, 2],
        fc: 18
    }, {
        lngs: ["mt"],
        nr: [1, 2, 11, 20],
        fc: 19
    }, {
        lngs: ["or"],
        nr: [2, 1],
        fc: 2
    }, {
        lngs: ["ro"],
        nr: [1, 2, 20],
        fc: 20
    }, {
        lngs: ["sl"],
        nr: [5, 1, 2, 3],
        fc: 21
    }, {
        lngs: ["he", "iw"],
        nr: [1, 2, 20, 21],
        fc: 22
    }],
    Qt = {
        1: function(r) {
            return Number(r > 1)
        },
        2: function(r) {
            return Number(r != 1)
        },
        3: function(r) {
            return 0
        },
        4: function(r) {
            return Number(r % 10 == 1 && r % 100 != 11 ? 0 : r % 10 >= 2 && r % 10 <= 4 && (r % 100 < 10 || r % 100 >= 20) ? 1 : 2)
        },
        5: function(r) {
            return Number(r == 0 ? 0 : r == 1 ? 1 : r == 2 ? 2 : r % 100 >= 3 && r % 100 <= 10 ? 3 : r % 100 >= 11 ? 4 : 5)
        },
        6: function(r) {
            return Number(r == 1 ? 0 : r >= 2 && r <= 4 ? 1 : 2)
        },
        7: function(r) {
            return Number(r == 1 ? 0 : r % 10 >= 2 && r % 10 <= 4 && (r % 100 < 10 || r % 100 >= 20) ? 1 : 2)
        },
        8: function(r) {
            return Number(r == 1 ? 0 : r == 2 ? 1 : r != 8 && r != 11 ? 2 : 3)
        },
        9: function(r) {
            return Number(r >= 2)
        },
        10: function(r) {
            return Number(r == 1 ? 0 : r == 2 ? 1 : r < 7 ? 2 : r < 11 ? 3 : 4)
        },
        11: function(r) {
            return Number(r == 1 || r == 11 ? 0 : r == 2 || r == 12 ? 1 : r > 2 && r < 20 ? 2 : 3)
        },
        12: function(r) {
            return Number(r % 10 != 1 || r % 100 == 11)
        },
        13: function(r) {
            return Number(r !== 0)
        },
        14: function(r) {
            return Number(r == 1 ? 0 : r == 2 ? 1 : r == 3 ? 2 : 3)
        },
        15: function(r) {
            return Number(r % 10 == 1 && r % 100 != 11 ? 0 : r % 10 >= 2 && (r % 100 < 10 || r % 100 >= 20) ? 1 : 2)
        },
        16: function(r) {
            return Number(r % 10 == 1 && r % 100 != 11 ? 0 : r !== 0 ? 1 : 2)
        },
        17: function(r) {
            return Number(r == 1 || r % 10 == 1 && r % 100 != 11 ? 0 : 1)
        },
        18: function(r) {
            return Number(r == 0 ? 0 : r == 1 ? 1 : 2)
        },
        19: function(r) {
            return Number(r == 1 ? 0 : r == 0 || r % 100 > 1 && r % 100 < 11 ? 1 : r % 100 > 10 && r % 100 < 20 ? 2 : 3)
        },
        20: function(r) {
            return Number(r == 1 ? 0 : r == 0 || r % 100 > 0 && r % 100 < 20 ? 1 : 2)
        },
        21: function(r) {
            return Number(r % 100 == 1 ? 1 : r % 100 == 2 ? 2 : r % 100 == 3 || r % 100 == 4 ? 3 : 0)
        },
        22: function(r) {
            return Number(r == 1 ? 0 : r == 2 ? 1 : (r < 0 || r > 10) && r % 10 == 0 ? 2 : 3)
        }
    },
    Yt = ["v1", "v2", "v3"],
    Zt = ["v4"],
    We = {
        zero: 0,
        one: 1,
        two: 2,
        few: 3,
        many: 4,
        other: 5
    };

function en() {
    let r = {};
    return Gt.forEach(e => {
        e.lngs.forEach(t => {
            r[t] = {
                numbers: e.nr,
                plurals: Qt[e.fc]
            }
        })
    }), r
}
var xe = class {
    constructor(e) {
        let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        this.languageUtils = e, this.options = t, this.logger = D.create("pluralResolver"), (!this.options.compatibilityJSON || Zt.includes(this.options.compatibilityJSON)) && (typeof Intl > "u" || !Intl.PluralRules) && (this.options.compatibilityJSON = "v3", this.logger.error("Your environment seems not to be Intl API compatible, use an Intl.PluralRules polyfill. Will fallback to the compatibilityJSON v3 format handling.")), this.rules = en()
    }
    addRule(e, t) {
        this.rules[e] = t
    }
    getRule(e) {
        let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        if (this.shouldUseIntlApi()) try {
            return new Intl.PluralRules(Se(e), {
                type: t.ordinal ? "ordinal" : "cardinal"
            })
        } catch {
            return
        }
        return this.rules[e] || this.rules[this.languageUtils.getLanguagePartFromCode(e)]
    }
    needsPlural(e) {
        let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
            n = this.getRule(e, t);
        return this.shouldUseIntlApi() ? n && n.resolvedOptions().pluralCategories.length > 1 : n && n.numbers.length > 1
    }
    getPluralFormsOfKey(e, t) {
        let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
        return this.getSuffixes(e, n).map(i => `${t}${i}`)
    }
    getSuffixes(e) {
        let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
            n = this.getRule(e, t);
        return n ? this.shouldUseIntlApi() ? n.resolvedOptions().pluralCategories.sort((i, s) => We[i] - We[s]).map(i => `${this.options.prepend}${t.ordinal?`ordinal${this.options.prepend}`:""}${i}`) : n.numbers.map(i => this.getSuffix(e, i, t)) : []
    }
    getSuffix(e, t) {
        let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
            i = this.getRule(e, n);
        return i ? this.shouldUseIntlApi() ? `${this.options.prepend}${n.ordinal?`ordinal${this.options.prepend}`:""}${i.select(t)}` : this.getSuffixRetroCompatible(i, t) : (this.logger.warn(`no plural rule found for: ${e}`), "")
    }
    getSuffixRetroCompatible(e, t) {
        let n = e.noAbs ? e.plurals(t) : e.plurals(Math.abs(t)),
            i = e.numbers[n];
        this.options.simplifyPluralSuffix && e.numbers.length === 2 && e.numbers[0] === 1 && (i === 2 ? i = "plural" : i === 1 && (i = ""));
        let s = () => this.options.prepend && i.toString() ? this.options.prepend + i.toString() : i.toString();
        return this.options.compatibilityJSON === "v1" ? i === 1 ? "" : typeof i == "number" ? `_plural_${i.toString()}` : s() : this.options.compatibilityJSON === "v2" || this.options.simplifyPluralSuffix && e.numbers.length === 2 && e.numbers[0] === 1 ? s() : this.options.prepend && n.toString() ? this.options.prepend + n.toString() : n.toString()
    }
    shouldUseIntlApi() {
        return !Yt.includes(this.options.compatibilityJSON)
    }
};

function Ge(r, e, t) {
    let n = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : ".",
        i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !0,
        s = Kt(r, e, t);
    return !s && i && typeof t == "string" && (s = ae(r, t, n), s === void 0 && (s = ae(e, t, n))), s
}
var Oe = class {
    constructor() {
        let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        this.logger = D.create("interpolator"), this.options = e, this.format = e.interpolation && e.interpolation.format || (t => t), this.init(e)
    }
    init() {
        let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        e.interpolation || (e.interpolation = {
            escapeValue: !0
        });
        let t = e.interpolation;
        this.escape = t.escape !== void 0 ? t.escape : Xt, this.escapeValue = t.escapeValue !== void 0 ? t.escapeValue : !0, this.useRawValueToEscape = t.useRawValueToEscape !== void 0 ? t.useRawValueToEscape : !1, this.prefix = t.prefix ? X(t.prefix) : t.prefixEscaped || "{{", this.suffix = t.suffix ? X(t.suffix) : t.suffixEscaped || "}}", this.formatSeparator = t.formatSeparator ? t.formatSeparator : t.formatSeparator || ",", this.unescapePrefix = t.unescapeSuffix ? "" : t.unescapePrefix || "-", this.unescapeSuffix = this.unescapePrefix ? "" : t.unescapeSuffix || "", this.nestingPrefix = t.nestingPrefix ? X(t.nestingPrefix) : t.nestingPrefixEscaped || X("$t("), this.nestingSuffix = t.nestingSuffix ? X(t.nestingSuffix) : t.nestingSuffixEscaped || X(")"), this.nestingOptionsSeparator = t.nestingOptionsSeparator ? t.nestingOptionsSeparator : t.nestingOptionsSeparator || ",", this.maxReplaces = t.maxReplaces ? t.maxReplaces : 1e3, this.alwaysFormat = t.alwaysFormat !== void 0 ? t.alwaysFormat : !1, this.resetRegExp()
    }
    reset() {
        this.options && this.init(this.options)
    }
    resetRegExp() {
        let e = `${this.prefix}(.+?)${this.suffix}`;
        this.regexp = new RegExp(e, "g");
        let t = `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`;
        this.regexpUnescape = new RegExp(t, "g");
        let n = `${this.nestingPrefix}(.+?)${this.nestingSuffix}`;
        this.nestingRegexp = new RegExp(n, "g")
    }
    interpolate(e, t, n, i) {
        let s, o, a, u = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {};

        function f(g) {
            return g.replace(/\$/g, "$$$$")
        }
        let d = g => {
            if (g.indexOf(this.formatSeparator) < 0) {
                let P = Ge(t, u, g, this.options.keySeparator, this.options.ignoreJSONStructure);
                return this.alwaysFormat ? this.format(P, void 0, n, { ...i,
                    ...t,
                    interpolationkey: g
                }) : P
            }
            let b = g.split(this.formatSeparator),
                S = b.shift().trim(),
                E = b.join(this.formatSeparator).trim();
            return this.format(Ge(t, u, S, this.options.keySeparator, this.options.ignoreJSONStructure), E, n, { ...i,
                ...t,
                interpolationkey: S
            })
        };
        this.resetRegExp();
        let h = i && i.missingInterpolationHandler || this.options.missingInterpolationHandler,
            c = i && i.interpolation && i.interpolation.skipOnVariables !== void 0 ? i.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
        return [{
            regex: this.regexpUnescape,
            safeValue: g => f(g)
        }, {
            regex: this.regexp,
            safeValue: g => this.escapeValue ? f(this.escape(g)) : f(g)
        }].forEach(g => {
            for (a = 0; s = g.regex.exec(e);) {
                let b = s[1].trim();
                if (o = d(b), o === void 0)
                    if (typeof h == "function") {
                        let E = h(e, s, i);
                        o = typeof E == "string" ? E : ""
                    } else if (i && Object.prototype.hasOwnProperty.call(i, b)) o = "";
                else if (c) {
                    o = s[0];
                    continue
                } else this.logger.warn(`missed to pass in variable ${b} for interpolating ${e}`), o = "";
                else typeof o != "string" && !this.useRawValueToEscape && (o = ze(o));
                let S = g.safeValue(o);
                if (e = e.replace(s[0], S), c ? (g.regex.lastIndex += o.length, g.regex.lastIndex -= s[0].length) : g.regex.lastIndex = 0, a++, a >= this.maxReplaces) break
            }
        }), e
    }
    nest(e, t) {
        let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
            i, s, o;

        function a(u, f) {
            let d = this.nestingOptionsSeparator;
            if (u.indexOf(d) < 0) return u;
            let h = u.split(new RegExp(`${d}[ ]*{`)),
                c = `{${h[1]}`;
            u = h[0], c = this.interpolate(c, o);
            let m = c.match(/'/g),
                g = c.match(/"/g);
            (m && m.length % 2 === 0 && !g || g.length % 2 !== 0) && (c = c.replace(/'/g, '"'));
            try {
                o = JSON.parse(c), f && (o = { ...f,
                    ...o
                })
            } catch (b) {
                return this.logger.warn(`failed parsing options string in nesting for key ${u}`, b), `${u}${d}${c}`
            }
            return delete o.defaultValue, u
        }
        for (; i = this.nestingRegexp.exec(e);) {
            let u = [];
            o = { ...n
            }, o = o.replace && typeof o.replace != "string" ? o.replace : o, o.applyPostProcessor = !1, delete o.defaultValue;
            let f = !1;
            if (i[0].indexOf(this.formatSeparator) !== -1 && !/{.*}/.test(i[1])) {
                let d = i[1].split(this.formatSeparator).map(h => h.trim());
                i[1] = d.shift(), u = d, f = !0
            }
            if (s = t(a.call(this, i[1].trim(), o), o), s && i[0] === e && typeof s != "string") return s;
            typeof s != "string" && (s = ze(s)), s || (this.logger.warn(`missed to resolve ${i[1]} for nesting ${e}`), s = ""), f && (s = u.reduce((d, h) => this.format(d, h, n.lng, { ...n,
                interpolationkey: i[1].trim()
            }), s.trim())), e = e.replace(i[0], s), this.regexp.lastIndex = 0
        }
        return e
    }
};

function tn(r) {
    let e = r.toLowerCase().trim(),
        t = {};
    if (r.indexOf("(") > -1) {
        let n = r.split("(");
        e = n[0].toLowerCase().trim();
        let i = n[1].substring(0, n[1].length - 1);
        e === "currency" && i.indexOf(":") < 0 ? t.currency || (t.currency = i.trim()) : e === "relativetime" && i.indexOf(":") < 0 ? t.range || (t.range = i.trim()) : i.split(";").forEach(o => {
            if (!o) return;
            let [a, ...u] = o.split(":"), f = u.join(":").trim().replace(/^'+|'+$/g, "");
            t[a.trim()] || (t[a.trim()] = f), f === "false" && (t[a.trim()] = !1), f === "true" && (t[a.trim()] = !0), isNaN(f) || (t[a.trim()] = parseInt(f, 10))
        })
    }
    return {
        formatName: e,
        formatOptions: t
    }
}

function J(r) {
    let e = {};
    return function(n, i, s) {
        let o = i + JSON.stringify(s),
            a = e[o];
        return a || (a = r(i, s), e[o] = a), a(n)
    }
}
var Le = class {
    constructor() {
        let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        this.logger = D.create("formatter"), this.options = e, this.formats = {
            number: J((t, n) => {
                let i = new Intl.NumberFormat(t, { ...n
                });
                return s => i.format(s)
            }),
            currency: J((t, n) => {
                let i = new Intl.NumberFormat(t, { ...n,
                    style: "currency"
                });
                return s => i.format(s)
            }),
            datetime: J((t, n) => {
                let i = new Intl.DateTimeFormat(t, { ...n
                });
                return s => i.format(s)
            }),
            relativetime: J((t, n) => {
                let i = new Intl.RelativeTimeFormat(t, { ...n
                });
                return s => i.format(s, n.range || "day")
            }),
            list: J((t, n) => {
                let i = new Intl.ListFormat(t, { ...n
                });
                return s => i.format(s)
            })
        }, this.init(e)
    }
    init(e) {
        let n = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
            interpolation: {}
        }).interpolation;
        this.formatSeparator = n.formatSeparator ? n.formatSeparator : n.formatSeparator || ","
    }
    add(e, t) {
        this.formats[e.toLowerCase().trim()] = t
    }
    addCached(e, t) {
        this.formats[e.toLowerCase().trim()] = J(t)
    }
    format(e, t, n) {
        let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
        return t.split(this.formatSeparator).reduce((a, u) => {
            let {
                formatName: f,
                formatOptions: d
            } = tn(u);
            if (this.formats[f]) {
                let h = a;
                try {
                    let c = i && i.formatParams && i.formatParams[i.interpolationkey] || {},
                        m = c.locale || c.lng || i.locale || i.lng || n;
                    h = this.formats[f](a, m, { ...d,
                        ...i,
                        ...c
                    })
                } catch (c) {
                    this.logger.warn(c)
                }
                return h
            } else this.logger.warn(`there was no format function for ${f}`);
            return a
        }, e)
    }
};

function nn(r, e) {
    r.pending[e] !== void 0 && (delete r.pending[e], r.pendingCount--)
}
var Pe = class extends G {
    constructor(e, t, n) {
        let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
        super(), this.backend = e, this.store = t, this.services = n, this.languageUtils = n.languageUtils, this.options = i, this.logger = D.create("backendConnector"), this.waitingReads = [], this.maxParallelReads = i.maxParallelReads || 10, this.readingCalls = 0, this.maxRetries = i.maxRetries >= 0 ? i.maxRetries : 5, this.retryTimeout = i.retryTimeout >= 1 ? i.retryTimeout : 350, this.state = {}, this.queue = [], this.backend && this.backend.init && this.backend.init(n, i.backend, i)
    }
    queueLoad(e, t, n, i) {
        let s = {},
            o = {},
            a = {},
            u = {};
        return e.forEach(f => {
            let d = !0;
            t.forEach(h => {
                let c = `${f}|${h}`;
                !n.reload && this.store.hasResourceBundle(f, h) ? this.state[c] = 2 : this.state[c] < 0 || (this.state[c] === 1 ? o[c] === void 0 && (o[c] = !0) : (this.state[c] = 1, d = !1, o[c] === void 0 && (o[c] = !0), s[c] === void 0 && (s[c] = !0), u[h] === void 0 && (u[h] = !0)))
            }), d || (a[f] = !0)
        }), (Object.keys(s).length || Object.keys(o).length) && this.queue.push({
            pending: o,
            pendingCount: Object.keys(o).length,
            loaded: {},
            errors: [],
            callback: i
        }), {
            toLoad: Object.keys(s),
            pending: Object.keys(o),
            toLoadLanguages: Object.keys(a),
            toLoadNamespaces: Object.keys(u)
        }
    }
    loaded(e, t, n) {
        let i = e.split("|"),
            s = i[0],
            o = i[1];
        t && this.emit("failedLoading", s, o, t), n && this.store.addResourceBundle(s, o, n), this.state[e] = t ? -1 : 2;
        let a = {};
        this.queue.forEach(u => {
            Vt(u.loaded, [s], o), nn(u, e), t && u.errors.push(t), u.pendingCount === 0 && !u.done && (Object.keys(u.loaded).forEach(f => {
                a[f] || (a[f] = {});
                let d = u.loaded[f];
                d.length && d.forEach(h => {
                    a[f][h] === void 0 && (a[f][h] = !0)
                })
            }), u.done = !0, u.errors.length ? u.callback(u.errors) : u.callback())
        }), this.emit("loaded", a), this.queue = this.queue.filter(u => !u.done)
    }
    read(e, t, n) {
        let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0,
            s = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : this.retryTimeout,
            o = arguments.length > 5 ? arguments[5] : void 0;
        if (!e.length) return o(null, {});
        if (this.readingCalls >= this.maxParallelReads) {
            this.waitingReads.push({
                lng: e,
                ns: t,
                fcName: n,
                tried: i,
                wait: s,
                callback: o
            });
            return
        }
        this.readingCalls++;
        let a = (f, d) => {
                if (this.readingCalls--, this.waitingReads.length > 0) {
                    let h = this.waitingReads.shift();
                    this.read(h.lng, h.ns, h.fcName, h.tried, h.wait, h.callback)
                }
                if (f && d && i < this.maxRetries) {
                    setTimeout(() => {
                        this.read.call(this, e, t, n, i + 1, s * 2, o)
                    }, s);
                    return
                }
                o(f, d)
            },
            u = this.backend[n].bind(this.backend);
        if (u.length === 2) {
            try {
                let f = u(e, t);
                f && typeof f.then == "function" ? f.then(d => a(null, d)).catch(a) : a(null, f)
            } catch (f) {
                a(f)
            }
            return
        }
        return u(e, t, a)
    }
    prepareLoading(e, t) {
        let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
            i = arguments.length > 3 ? arguments[3] : void 0;
        if (!this.backend) return this.logger.warn("No backend was added via i18next.use. Will not load resources."), i && i();
        typeof e == "string" && (e = this.languageUtils.toResolveHierarchy(e)), typeof t == "string" && (t = [t]);
        let s = this.queueLoad(e, t, n, i);
        if (!s.toLoad.length) return s.pending.length || i(), null;
        s.toLoad.forEach(o => {
            this.loadOne(o)
        })
    }
    load(e, t, n) {
        this.prepareLoading(e, t, {}, n)
    }
    reload(e, t, n) {
        this.prepareLoading(e, t, {
            reload: !0
        }, n)
    }
    loadOne(e) {
        let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "",
            n = e.split("|"),
            i = n[0],
            s = n[1];
        this.read(i, s, "read", void 0, void 0, (o, a) => {
            o && this.logger.warn(`${t}loading namespace ${s} for language ${i} failed`, o), !o && a && this.logger.log(`${t}loaded namespace ${s} for language ${i}`, a), this.loaded(e, o, a)
        })
    }
    saveMissing(e, t, n, i, s) {
        let o = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : {},
            a = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : () => {};
        if (this.services.utils && this.services.utils.hasLoadedNamespace && !this.services.utils.hasLoadedNamespace(t)) {
            this.logger.warn(`did not save key "${n}" as the namespace "${t}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
            return
        }
        if (!(n == null || n === "")) {
            if (this.backend && this.backend.create) {
                let u = { ...o,
                        isUpdate: s
                    },
                    f = this.backend.create.bind(this.backend);
                if (f.length < 6) try {
                    let d;
                    f.length === 5 ? d = f(e, t, n, i, u) : d = f(e, t, n, i), d && typeof d.then == "function" ? d.then(h => a(null, h)).catch(a) : a(null, d)
                } catch (d) {
                    a(d)
                } else f(e, t, n, i, a, u)
            }!e || !e[0] || this.store.addResource(e[0], t, n, i)
        }
    }
};

function Qe() {
    return {
        debug: !1,
        initImmediate: !0,
        ns: ["translation"],
        defaultNS: ["translation"],
        fallbackLng: ["dev"],
        fallbackNS: !1,
        supportedLngs: !1,
        nonExplicitSupportedLngs: !1,
        load: "all",
        preload: !1,
        simplifyPluralSuffix: !0,
        keySeparator: ".",
        nsSeparator: ":",
        pluralSeparator: "_",
        contextSeparator: "_",
        partialBundledLanguages: !1,
        saveMissing: !1,
        updateMissing: !1,
        saveMissingTo: "fallback",
        saveMissingPlurals: !0,
        missingKeyHandler: !1,
        missingInterpolationHandler: !1,
        postProcess: !1,
        postProcessPassResolved: !1,
        returnNull: !1,
        returnEmptyString: !0,
        returnObjects: !1,
        joinArrays: !1,
        returnedObjectHandler: !1,
        parseMissingKeyHandler: !1,
        appendNamespaceToMissingKey: !1,
        appendNamespaceToCIMode: !1,
        overloadTranslationOptionHandler: function(e) {
            let t = {};
            if (typeof e[1] == "object" && (t = e[1]), typeof e[1] == "string" && (t.defaultValue = e[1]), typeof e[2] == "string" && (t.tDescription = e[2]), typeof e[2] == "object" || typeof e[3] == "object") {
                let n = e[3] || e[2];
                Object.keys(n).forEach(i => {
                    t[i] = n[i]
                })
            }
            return t
        },
        interpolation: {
            escapeValue: !0,
            format: (r, e, t, n) => r,
            prefix: "{{",
            suffix: "}}",
            formatSeparator: ",",
            unescapePrefix: "-",
            nestingPrefix: "$t(",
            nestingSuffix: ")",
            nestingOptionsSeparator: ",",
            maxReplaces: 1e3,
            skipOnVariables: !0
        }
    }
}

function Ye(r) {
    return typeof r.ns == "string" && (r.ns = [r.ns]), typeof r.fallbackLng == "string" && (r.fallbackLng = [r.fallbackLng]), typeof r.fallbackNS == "string" && (r.fallbackNS = [r.fallbackNS]), r.supportedLngs && r.supportedLngs.indexOf("cimode") < 0 && (r.supportedLngs = r.supportedLngs.concat(["cimode"])), r
}

function se() {}

function rn(r) {
    Object.getOwnPropertyNames(Object.getPrototypeOf(r)).forEach(t => {
        typeof r[t] == "function" && (r[t] = r[t].bind(r))
    })
}
var M = class extends G {
        constructor() {
            let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
                t = arguments.length > 1 ? arguments[1] : void 0;
            if (super(), this.options = Ye(e), this.services = {}, this.logger = D, this.modules = {
                    external: []
                }, rn(this), t && !this.isInitialized && !e.isClone) {
                if (!this.options.initImmediate) return this.init(e, t), this;
                setTimeout(() => {
                    this.init(e, t)
                }, 0)
            }
        }
        init() {
            var e = this;
            let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
                n = arguments.length > 1 ? arguments[1] : void 0;
            typeof t == "function" && (n = t, t = {}), !t.defaultNS && t.defaultNS !== !1 && t.ns && (typeof t.ns == "string" ? t.defaultNS = t.ns : t.ns.indexOf("translation") < 0 && (t.defaultNS = t.ns[0]));
            let i = Qe();
            this.options = { ...i,
                ...this.options,
                ...Ye(t)
            }, this.options.compatibilityAPI !== "v1" && (this.options.interpolation = { ...i.interpolation,
                ...this.options.interpolation
            }), t.keySeparator !== void 0 && (this.options.userDefinedKeySeparator = t.keySeparator), t.nsSeparator !== void 0 && (this.options.userDefinedNsSeparator = t.nsSeparator);

            function s(d) {
                return d ? typeof d == "function" ? new d : d : null
            }
            if (!this.options.isClone) {
                this.modules.logger ? D.init(s(this.modules.logger), this.options) : D.init(null, this.options);
                let d;
                this.modules.formatter ? d = this.modules.formatter : typeof Intl < "u" && (d = Le);
                let h = new fe(this.options);
                this.store = new ue(this.options.resources, this.options);
                let c = this.services;
                c.logger = D, c.resourceStore = this.store, c.languageUtils = h, c.pluralResolver = new xe(h, {
                    prepend: this.options.pluralSeparator,
                    compatibilityJSON: this.options.compatibilityJSON,
                    simplifyPluralSuffix: this.options.simplifyPluralSuffix
                }), d && (!this.options.interpolation.format || this.options.interpolation.format === i.interpolation.format) && (c.formatter = s(d), c.formatter.init(c, this.options), this.options.interpolation.format = c.formatter.format.bind(c.formatter)), c.interpolator = new Oe(this.options), c.utils = {
                    hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
                }, c.backendConnector = new Pe(s(this.modules.backend), c.resourceStore, c, this.options), c.backendConnector.on("*", function(m) {
                    for (var g = arguments.length, b = new Array(g > 1 ? g - 1 : 0), S = 1; S < g; S++) b[S - 1] = arguments[S];
                    e.emit(m, ...b)
                }), this.modules.languageDetector && (c.languageDetector = s(this.modules.languageDetector), c.languageDetector.init && c.languageDetector.init(c, this.options.detection, this.options)), this.modules.i18nFormat && (c.i18nFormat = s(this.modules.i18nFormat), c.i18nFormat.init && c.i18nFormat.init(this)), this.translator = new Q(this.services, this.options), this.translator.on("*", function(m) {
                    for (var g = arguments.length, b = new Array(g > 1 ? g - 1 : 0), S = 1; S < g; S++) b[S - 1] = arguments[S];
                    e.emit(m, ...b)
                }), this.modules.external.forEach(m => {
                    m.init && m.init(this)
                })
            }
            if (this.format = this.options.interpolation.format, n || (n = se), this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
                let d = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
                d.length > 0 && d[0] !== "dev" && (this.options.lng = d[0])
            }!this.services.languageDetector && !this.options.lng && this.logger.warn("init: no languageDetector is used and no lng is defined"), ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"].forEach(d => {
                this[d] = function() {
                    return e.store[d](...arguments)
                }
            }), ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"].forEach(d => {
                this[d] = function() {
                    return e.store[d](...arguments), e
                }
            });
            let u = ee(),
                f = () => {
                    let d = (h, c) => {
                        this.isInitialized && !this.initializedStoreOnce && this.logger.warn("init: i18next is already initialized. You should call init just once!"), this.isInitialized = !0, this.options.isClone || this.logger.log("initialized", this.options), this.emit("initialized", this.options), u.resolve(c), n(h, c)
                    };
                    if (this.languages && this.options.compatibilityAPI !== "v1" && !this.isInitialized) return d(null, this.t.bind(this));
                    this.changeLanguage(this.options.lng, d)
                };
            return this.options.resources || !this.options.initImmediate ? f() : setTimeout(f, 0), u
        }
        loadResources(e) {
            let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : se,
                i = typeof e == "string" ? e : this.language;
            if (typeof e == "function" && (n = e), !this.options.resources || this.options.partialBundledLanguages) {
                if (i && i.toLowerCase() === "cimode") return n();
                let s = [],
                    o = a => {
                        if (!a) return;
                        this.services.languageUtils.toResolveHierarchy(a).forEach(f => {
                            s.indexOf(f) < 0 && s.push(f)
                        })
                    };
                i ? o(i) : this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(u => o(u)), this.options.preload && this.options.preload.forEach(a => o(a)), this.services.backendConnector.load(s, this.options.ns, a => {
                    !a && !this.resolvedLanguage && this.language && this.setResolvedLanguage(this.language), n(a)
                })
            } else n(null)
        }
        reloadResources(e, t, n) {
            let i = ee();
            return e || (e = this.languages), t || (t = this.options.ns), n || (n = se), this.services.backendConnector.reload(e, t, s => {
                i.resolve(), n(s)
            }), i
        }
        use(e) {
            if (!e) throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
            if (!e.type) throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
            return e.type === "backend" && (this.modules.backend = e), (e.type === "logger" || e.log && e.warn && e.error) && (this.modules.logger = e), e.type === "languageDetector" && (this.modules.languageDetector = e), e.type === "i18nFormat" && (this.modules.i18nFormat = e), e.type === "postProcessor" && et.addPostProcessor(e), e.type === "formatter" && (this.modules.formatter = e), e.type === "3rdParty" && this.modules.external.push(e), this
        }
        setResolvedLanguage(e) {
            if (!(!e || !this.languages) && !(["cimode", "dev"].indexOf(e) > -1))
                for (let t = 0; t < this.languages.length; t++) {
                    let n = this.languages[t];
                    if (!(["cimode", "dev"].indexOf(n) > -1) && this.store.hasLanguageSomeTranslations(n)) {
                        this.resolvedLanguage = n;
                        break
                    }
                }
        }
        changeLanguage(e, t) {
            var n = this;
            this.isLanguageChangingTo = e;
            let i = ee();
            this.emit("languageChanging", e);
            let s = u => {
                    this.language = u, this.languages = this.services.languageUtils.toResolveHierarchy(u), this.resolvedLanguage = void 0, this.setResolvedLanguage(u)
                },
                o = (u, f) => {
                    f ? (s(f), this.translator.changeLanguage(f), this.isLanguageChangingTo = void 0, this.emit("languageChanged", f), this.logger.log("languageChanged", f)) : this.isLanguageChangingTo = void 0, i.resolve(function() {
                        return n.t(...arguments)
                    }), t && t(u, function() {
                        return n.t(...arguments)
                    })
                },
                a = u => {
                    !e && !u && this.services.languageDetector && (u = []);
                    let f = typeof u == "string" ? u : this.services.languageUtils.getBestMatchFromCodes(u);
                    f && (this.language || s(f), this.translator.language || this.translator.changeLanguage(f), this.services.languageDetector && this.services.languageDetector.cacheUserLanguage && this.services.languageDetector.cacheUserLanguage(f)), this.loadResources(f, d => {
                        o(d, f)
                    })
                };
            return !e && this.services.languageDetector && !this.services.languageDetector.async ? a(this.services.languageDetector.detect()) : !e && this.services.languageDetector && this.services.languageDetector.async ? this.services.languageDetector.detect.length === 0 ? this.services.languageDetector.detect().then(a) : this.services.languageDetector.detect(a) : a(e), i
        }
        getFixedT(e, t, n) {
            var i = this;
            let s = function(o, a) {
                let u;
                if (typeof a != "object") {
                    for (var f = arguments.length, d = new Array(f > 2 ? f - 2 : 0), h = 2; h < f; h++) d[h - 2] = arguments[h];
                    u = i.options.overloadTranslationOptionHandler([o, a].concat(d))
                } else u = { ...a
                };
                u.lng = u.lng || s.lng, u.lngs = u.lngs || s.lngs, u.ns = u.ns || s.ns, u.keyPrefix = u.keyPrefix || n || s.keyPrefix;
                let c = i.options.keySeparator || ".",
                    m;
                return u.keyPrefix && Array.isArray(o) ? m = o.map(g => `${u.keyPrefix}${c}${g}`) : m = u.keyPrefix ? `${u.keyPrefix}${c}${o}` : o, i.t(m, u)
            };
            return typeof e == "string" ? s.lng = e : s.lngs = e, s.ns = t, s.keyPrefix = n, s
        }
        t() {
            return this.translator && this.translator.translate(...arguments)
        }
        exists() {
            return this.translator && this.translator.exists(...arguments)
        }
        setDefaultNamespace(e) {
            this.options.defaultNS = e
        }
        hasLoadedNamespace(e) {
            let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            if (!this.isInitialized) return this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages), !1;
            if (!this.languages || !this.languages.length) return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages), !1;
            let n = t.lng || this.resolvedLanguage || this.languages[0],
                i = this.options ? this.options.fallbackLng : !1,
                s = this.languages[this.languages.length - 1];
            if (n.toLowerCase() === "cimode") return !0;
            let o = (a, u) => {
                let f = this.services.backendConnector.state[`${a}|${u}`];
                return f === -1 || f === 2
            };
            if (t.precheck) {
                let a = t.precheck(this, o);
                if (a !== void 0) return a
            }
            return !!(this.hasResourceBundle(n, e) || !this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages || o(n, e) && (!i || o(s, e)))
        }
        loadNamespaces(e, t) {
            let n = ee();
            return this.options.ns ? (typeof e == "string" && (e = [e]), e.forEach(i => {
                this.options.ns.indexOf(i) < 0 && this.options.ns.push(i)
            }), this.loadResources(i => {
                n.resolve(), t && t(i)
            }), n) : (t && t(), Promise.resolve())
        }
        loadLanguages(e, t) {
            let n = ee();
            typeof e == "string" && (e = [e]);
            let i = this.options.preload || [],
                s = e.filter(o => i.indexOf(o) < 0);
            return s.length ? (this.options.preload = i.concat(s), this.loadResources(o => {
                n.resolve(), t && t(o)
            }), n) : (t && t(), Promise.resolve())
        }
        dir(e) {
            if (e || (e = this.resolvedLanguage || (this.languages && this.languages.length > 0 ? this.languages[0] : this.language)), !e) return "rtl";
            let t = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"],
                n = this.services && this.services.languageUtils || new fe(Qe());
            return t.indexOf(n.getLanguagePartFromCode(e)) > -1 || e.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr"
        }
        static createInstance() {
            let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
                t = arguments.length > 1 ? arguments[1] : void 0;
            return new M(e, t)
        }
        cloneInstance() {
            let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
                t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : se,
                n = e.forkResourceStore;
            n && delete e.forkResourceStore;
            let i = { ...this.options,
                    ...e,
                    isClone: !0
                },
                s = new M(i);
            return (e.debug !== void 0 || e.prefix !== void 0) && (s.logger = s.logger.clone(e)), ["store", "services", "language"].forEach(a => {
                s[a] = this[a]
            }), s.services = { ...this.services
            }, s.services.utils = {
                hasLoadedNamespace: s.hasLoadedNamespace.bind(s)
            }, n && (s.store = new ue(this.store.data, i), s.services.resourceStore = s.store), s.translator = new Q(s.services, i), s.translator.on("*", function(a) {
                for (var u = arguments.length, f = new Array(u > 1 ? u - 1 : 0), d = 1; d < u; d++) f[d - 1] = arguments[d];
                s.emit(a, ...f)
            }), s.init(i, t), s.translator.options = i, s.translator.backendConnector.services.utils = {
                hasLoadedNamespace: s.hasLoadedNamespace.bind(s)
            }, s
        }
        toJSON() {
            return {
                options: this.options,
                store: this.store,
                language: this.language,
                languages: this.languages,
                resolvedLanguage: this.resolvedLanguage
            }
        }
    },
    R = M.createInstance();
R.createInstance = M.createInstance;
var In = R.createInstance,
    Fn = R.dir,
    $n = R.init,
    Un = R.loadResources,
    _n = R.reloadResources,
    Bn = R.use,
    Mn = R.changeLanguage,
    Hn = R.getFixedT,
    qn = R.t,
    Vn = R.exists,
    Kn = R.setDefaultNamespace,
    zn = R.hasLoadedNamespace,
    Xn = R.loadNamespaces,
    Jn = R.loadLanguages;

function tt(r, e) {
    if (!(r instanceof e)) throw new TypeError("Cannot call a class as a function")
}

function H(r) {
    return H = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
    }, H(r)
}

function nt(r, e) {
    if (H(r) != "object" || !r) return r;
    var t = r[Symbol.toPrimitive];
    if (t !== void 0) {
        var n = t.call(r, e || "default");
        if (H(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (e === "string" ? String : Number)(r)
}

function rt(r) {
    var e = nt(r, "string");
    return H(e) == "symbol" ? e : e + ""
}

function it(r, e) {
    for (var t = 0; t < e.length; t++) {
        var n = e[t];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(r, rt(n.key), n)
    }
}

function st(r, e, t) {
    return e && it(r.prototype, e), t && it(r, t), Object.defineProperty(r, "prototype", {
        writable: !1
    }), r
}
var lt = [],
    sn = lt.forEach,
    on = lt.slice;

function an(r) {
    return sn.call(on.call(arguments, 1), function(e) {
        if (e)
            for (var t in e) r[t] === void 0 && (r[t] = e[t])
    }), r
}
var ot = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/,
    un = function(e, t, n) {
        var i = n || {};
        i.path = i.path || "/";
        var s = encodeURIComponent(t),
            o = "".concat(e, "=").concat(s);
        if (i.maxAge > 0) {
            var a = i.maxAge - 0;
            if (Number.isNaN(a)) throw new Error("maxAge should be a Number");
            o += "; Max-Age=".concat(Math.floor(a))
        }
        if (i.domain) {
            if (!ot.test(i.domain)) throw new TypeError("option domain is invalid");
            o += "; Domain=".concat(i.domain)
        }
        if (i.path) {
            if (!ot.test(i.path)) throw new TypeError("option path is invalid");
            o += "; Path=".concat(i.path)
        }
        if (i.expires) {
            if (typeof i.expires.toUTCString != "function") throw new TypeError("option expires is invalid");
            o += "; Expires=".concat(i.expires.toUTCString())
        }
        if (i.httpOnly && (o += "; HttpOnly"), i.secure && (o += "; Secure"), i.sameSite) {
            var u = typeof i.sameSite == "string" ? i.sameSite.toLowerCase() : i.sameSite;
            switch (u) {
                case !0:
                    o += "; SameSite=Strict";
                    break;
                case "lax":
                    o += "; SameSite=Lax";
                    break;
                case "strict":
                    o += "; SameSite=Strict";
                    break;
                case "none":
                    o += "; SameSite=None";
                    break;
                default:
                    throw new TypeError("option sameSite is invalid")
            }
        }
        return o
    },
    at = {
        create: function(e, t, n, i) {
            var s = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {
                path: "/",
                sameSite: "strict"
            };
            n && (s.expires = new Date, s.expires.setTime(s.expires.getTime() + n * 60 * 1e3)), i && (s.domain = i), document.cookie = un(e, encodeURIComponent(t), s)
        },
        read: function(e) {
            for (var t = "".concat(e, "="), n = document.cookie.split(";"), i = 0; i < n.length; i++) {
                for (var s = n[i]; s.charAt(0) === " ";) s = s.substring(1, s.length);
                if (s.indexOf(t) === 0) return s.substring(t.length, s.length)
            }
            return null
        },
        remove: function(e) {
            this.create(e, "", -1)
        }
    },
    fn = {
        name: "cookie",
        lookup: function(e) {
            var t;
            if (e.lookupCookie && typeof document < "u") {
                var n = at.read(e.lookupCookie);
                n && (t = n)
            }
            return t
        },
        cacheUserLanguage: function(e, t) {
            t.lookupCookie && typeof document < "u" && at.create(t.lookupCookie, e, t.cookieMinutes, t.cookieDomain, t.cookieOptions)
        }
    },
    ln = {
        name: "querystring",
        lookup: function(e) {
            var t;
            if (typeof window < "u") {
                var n = window.location.search;
                !window.location.search && window.location.hash && window.location.hash.indexOf("?") > -1 && (n = window.location.hash.substring(window.location.hash.indexOf("?")));
                for (var i = n.substring(1), s = i.split("&"), o = 0; o < s.length; o++) {
                    var a = s[o].indexOf("=");
                    if (a > 0) {
                        var u = s[o].substring(0, a);
                        u === e.lookupQuerystring && (t = s[o].substring(a + 1))
                    }
                }
            }
            return t
        }
    },
    te = null,
    ut = function() {
        if (te !== null) return te;
        try {
            te = window !== "undefined" && window.localStorage !== null;
            var e = "i18next.translate.boo";
            window.localStorage.setItem(e, "foo"), window.localStorage.removeItem(e)
        } catch {
            te = !1
        }
        return te
    },
    cn = {
        name: "localStorage",
        lookup: function(e) {
            var t;
            if (e.lookupLocalStorage && ut()) {
                var n = window.localStorage.getItem(e.lookupLocalStorage);
                n && (t = n)
            }
            return t
        },
        cacheUserLanguage: function(e, t) {
            t.lookupLocalStorage && ut() && window.localStorage.setItem(t.lookupLocalStorage, e)
        }
    },
    ne = null,
    ft = function() {
        if (ne !== null) return ne;
        try {
            ne = window !== "undefined" && window.sessionStorage !== null;
            var e = "i18next.translate.boo";
            window.sessionStorage.setItem(e, "foo"), window.sessionStorage.removeItem(e)
        } catch {
            ne = !1
        }
        return ne
    },
    dn = {
        name: "sessionStorage",
        lookup: function(e) {
            var t;
            if (e.lookupSessionStorage && ft()) {
                var n = window.sessionStorage.getItem(e.lookupSessionStorage);
                n && (t = n)
            }
            return t
        },
        cacheUserLanguage: function(e, t) {
            t.lookupSessionStorage && ft() && window.sessionStorage.setItem(t.lookupSessionStorage, e)
        }
    },
    hn = {
        name: "navigator",
        lookup: function(e) {
            var t = [];
            if (typeof navigator < "u") {
                if (navigator.languages)
                    for (var n = 0; n < navigator.languages.length; n++) t.push(navigator.languages[n]);
                navigator.userLanguage && t.push(navigator.userLanguage), navigator.language && t.push(navigator.language)
            }
            return t.length > 0 ? t : void 0
        }
    },
    pn = {
        name: "htmlTag",
        lookup: function(e) {
            var t, n = e.htmlTag || (typeof document < "u" ? document.documentElement : null);
            return n && typeof n.getAttribute == "function" && (t = n.getAttribute("lang")), t
        }
    },
    gn = {
        name: "path",
        lookup: function(e) {
            var t;
            if (typeof window < "u") {
                var n = window.location.pathname.match(/\/([a-zA-Z-]*)/g);
                if (n instanceof Array)
                    if (typeof e.lookupFromPathIndex == "number") {
                        if (typeof n[e.lookupFromPathIndex] != "string") return;
                        t = n[e.lookupFromPathIndex].replace("/", "")
                    } else t = n[0].replace("/", "")
            }
            return t
        }
    },
    mn = {
        name: "subdomain",
        lookup: function(e) {
            var t = typeof e.lookupFromSubdomainIndex == "number" ? e.lookupFromSubdomainIndex + 1 : 1,
                n = typeof window < "u" && window.location && window.location.hostname && window.location.hostname.match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);
            if (n) return n[t]
        }
    },
    ct = !1;
try {
    document.cookie, ct = !0
} catch {}
var dt = ["querystring", "cookie", "localStorage", "sessionStorage", "navigator", "htmlTag"];
ct || dt.splice(1, 1);

function yn() {
    return {
        order: dt,
        lookupQuerystring: "lng",
        lookupCookie: "i18next",
        lookupLocalStorage: "i18nextLng",
        lookupSessionStorage: "i18nextLng",
        caches: ["localStorage"],
        excludeCacheFor: ["cimode"],
        convertDetectedLanguage: function(e) {
            return e
        }
    }
}
var Re = function() {
    function r(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        tt(this, r), this.type = "languageDetector", this.detectors = {}, this.init(e, t)
    }
    return st(r, [{
        key: "init",
        value: function(t) {
            var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
            this.services = t || {
                languageUtils: {}
            }, this.options = an(n, this.options || {}, yn()), typeof this.options.convertDetectedLanguage == "string" && this.options.convertDetectedLanguage.indexOf("15897") > -1 && (this.options.convertDetectedLanguage = function(s) {
                return s.replace("-", "_")
            }), this.options.lookupFromUrlIndex && (this.options.lookupFromPathIndex = this.options.lookupFromUrlIndex), this.i18nOptions = i, this.addDetector(fn), this.addDetector(ln), this.addDetector(cn), this.addDetector(dn), this.addDetector(hn), this.addDetector(pn), this.addDetector(gn), this.addDetector(mn)
        }
    }, {
        key: "addDetector",
        value: function(t) {
            return this.detectors[t.name] = t, this
        }
    }, {
        key: "detect",
        value: function(t) {
            var n = this;
            t || (t = this.options.order);
            var i = [];
            return t.forEach(function(s) {
                if (n.detectors[s]) {
                    var o = n.detectors[s].lookup(n.options);
                    o && typeof o == "string" && (o = [o]), o && (i = i.concat(o))
                }
            }), i = i.map(function(s) {
                return n.options.convertDetectedLanguage(s)
            }), this.services.languageUtils.getBestMatchFromCodes ? i : i.length > 0 ? i[0] : null
        }
    }, {
        key: "cacheUserLanguage",
        value: function(t, n) {
            var i = this;
            n || (n = this.options.caches), n && (this.options.excludeCacheFor && this.options.excludeCacheFor.indexOf(t) > -1 || n.forEach(function(s) {
                i.detectors[s] && i.detectors[s].cacheUserLanguage(t, i.options)
            }))
        }
    }])
}();
Re.type = "languageDetector";

function Ce(r) {
    return Ce = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
    }, Ce(r)
}
var ht = [],
    ur = ht.forEach,
    fr = ht.slice;

function Ee() {
    return typeof XMLHttpRequest == "function" || (typeof XMLHttpRequest > "u" ? "undefined" : Ce(XMLHttpRequest)) === "object"
}

function bn(r) {
    return !!r && typeof r.then == "function"
}

function pt(r) {
    return bn(r) ? r : Promise.resolve(r)
}
var de = z(bt(), 1);

function vt(r, e) {
    var t = Object.keys(r);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(r);
        e && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(r, i).enumerable
        })), t.push.apply(t, n)
    }
    return t
}

function wt(r) {
    for (var e = 1; e < arguments.length; e++) {
        var t = arguments[e] != null ? arguments[e] : {};
        e % 2 ? vt(Object(t), !0).forEach(function(n) {
            vn(r, n, t[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(t)) : vt(Object(t)).forEach(function(n) {
            Object.defineProperty(r, n, Object.getOwnPropertyDescriptor(t, n))
        })
    }
    return r
}

function vn(r, e, t) {
    return (e = wn(e)) in r ? Object.defineProperty(r, e, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : r[e] = t, r
}

function wn(r) {
    var e = Sn(r, "string");
    return q(e) == "symbol" ? e : e + ""
}

function Sn(r, e) {
    if (q(r) != "object" || !r) return r;
    var t = r[Symbol.toPrimitive];
    if (t !== void 0) {
        var n = t.call(r, e || "default");
        if (q(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (e === "string" ? String : Number)(r)
}

function q(r) {
    return q = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
    }, q(r)
}
var _ = typeof fetch == "function" ? fetch : void 0;
typeof globalThis < "u" && globalThis.fetch ? _ = globalThis.fetch : typeof window < "u" && window.fetch && (_ = window.fetch);
var ie;
Ee() && (typeof globalThis < "u" && globalThis.XMLHttpRequest ? ie = globalThis.XMLHttpRequest : typeof window < "u" && window.XMLHttpRequest && (ie = window.XMLHttpRequest));
var he;
typeof ActiveXObject == "function" && (typeof globalThis < "u" && globalThis.ActiveXObject ? he = globalThis.ActiveXObject : typeof window < "u" && window.ActiveXObject && (he = window.ActiveXObject));
!_ && de && !ie && !he && (_ = de.default || de);
typeof _ != "function" && (_ = void 0);
var Te = function(e, t) {
        if (t && q(t) === "object") {
            var n = "";
            for (var i in t) n += "&" + encodeURIComponent(i) + "=" + encodeURIComponent(t[i]);
            if (!n) return e;
            e = e + (e.indexOf("?") !== -1 ? "&" : "?") + n.slice(1)
        }
        return e
    },
    St = function(e, t, n, i) {
        var s = function(u) {
            if (!u.ok) return n(u.statusText || "Error", {
                status: u.status
            });
            u.text().then(function(f) {
                n(null, {
                    status: u.status,
                    data: f
                })
            }).catch(n)
        };
        if (i) {
            var o = i(e, t);
            if (o instanceof Promise) {
                o.then(s).catch(n);
                return
            }
        }
        typeof fetch == "function" ? fetch(e, t).then(s).catch(n) : _(e, t).then(s).catch(n)
    },
    xt = !1,
    xn = function(e, t, n, i) {
        e.queryStringParams && (t = Te(t, e.queryStringParams));
        var s = wt({}, typeof e.customHeaders == "function" ? e.customHeaders() : e.customHeaders);
        typeof window > "u" && typeof globalThis < "u" && typeof globalThis.process < "u" && globalThis.process.versions && globalThis.process.versions.node && (s["User-Agent"] = "i18next-http-backend (node/".concat(globalThis.process.version, "; ").concat(globalThis.process.platform, " ").concat(globalThis.process.arch, ")")), n && (s["Content-Type"] = "application/json");
        var o = typeof e.requestOptions == "function" ? e.requestOptions(n) : e.requestOptions,
            a = wt({
                method: n ? "POST" : "GET",
                body: n ? e.stringify(n) : void 0,
                headers: s
            }, xt ? {} : o),
            u = typeof e.alternateFetch == "function" && e.alternateFetch.length >= 1 ? e.alternateFetch : void 0;
        try {
            St(t, a, i, u)
        } catch (f) {
            if (!o || Object.keys(o).length === 0 || !f.message || f.message.indexOf("not implemented") < 0) return i(f);
            try {
                Object.keys(o).forEach(function(d) {
                    delete a[d]
                }), St(t, a, i, u), xt = !0
            } catch (d) {
                i(d)
            }
        }
    },
    On = function(e, t, n, i) {
        n && q(n) === "object" && (n = Te("", n).slice(1)), e.queryStringParams && (t = Te(t, e.queryStringParams));
        try {
            var s;
            ie ? s = new ie : s = new he("MSXML2.XMLHTTP.3.0"), s.open(n ? "POST" : "GET", t, 1), e.crossDomain || s.setRequestHeader("X-Requested-With", "XMLHttpRequest"), s.withCredentials = !!e.withCredentials, n && s.setRequestHeader("Content-Type", "application/x-www-form-urlencoded"), s.overrideMimeType && s.overrideMimeType("application/json");
            var o = e.customHeaders;
            if (o = typeof o == "function" ? o() : o, o)
                for (var a in o) s.setRequestHeader(a, o[a]);
            s.onreadystatechange = function() {
                s.readyState > 3 && i(s.status >= 400 ? s.statusText : null, {
                    status: s.status,
                    data: s.responseText
                })
            }, s.send(n)
        } catch (u) {
            console && console.log(u)
        }
    },
    Ln = function(e, t, n, i) {
        if (typeof n == "function" && (i = n, n = void 0), i = i || function() {}, _ && t.indexOf("file:") !== 0) return xn(e, t, n, i);
        if (Ee() || typeof ActiveXObject == "function") return On(e, t, n, i);
        i(new Error("No fetch and no xhr implementation found!"))
    },
    Ot = Ln;

function Z(r) {
    return Z = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
    }, Z(r)
}

function Lt(r, e) {
    var t = Object.keys(r);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(r);
        e && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(r, i).enumerable
        })), t.push.apply(t, n)
    }
    return t
}

function Ae(r) {
    for (var e = 1; e < arguments.length; e++) {
        var t = arguments[e] != null ? arguments[e] : {};
        e % 2 ? Lt(Object(t), !0).forEach(function(n) {
            kt(r, n, t[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(t)) : Lt(Object(t)).forEach(function(n) {
            Object.defineProperty(r, n, Object.getOwnPropertyDescriptor(t, n))
        })
    }
    return r
}

function Pn(r, e) {
    if (!(r instanceof e)) throw new TypeError("Cannot call a class as a function")
}

function Pt(r, e) {
    for (var t = 0; t < e.length; t++) {
        var n = e[t];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(r, Rt(n.key), n)
    }
}

function kn(r, e, t) {
    return e && Pt(r.prototype, e), t && Pt(r, t), Object.defineProperty(r, "prototype", {
        writable: !1
    }), r
}

function kt(r, e, t) {
    return (e = Rt(e)) in r ? Object.defineProperty(r, e, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : r[e] = t, r
}

function Rt(r) {
    var e = Rn(r, "string");
    return Z(e) == "symbol" ? e : e + ""
}

function Rn(r, e) {
    if (Z(r) != "object" || !r) return r;
    var t = r[Symbol.toPrimitive];
    if (t !== void 0) {
        var n = t.call(r, e || "default");
        if (Z(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (e === "string" ? String : Number)(r)
}
var Cn = function() {
        return {
            loadPath: "/locales/{{lng}}/{{ns}}.json",
            addPath: "/locales/add/{{lng}}/{{ns}}",
            parse: function(t) {
                return JSON.parse(t)
            },
            stringify: JSON.stringify,
            parsePayload: function(t, n, i) {
                return kt({}, n, i || "")
            },
            parseLoadPayload: function(t, n) {},
            request: Ot,
            reloadInterval: typeof window < "u" ? !1 : 60 * 60 * 1e3,
            customHeaders: {},
            queryStringParams: {},
            crossDomain: !1,
            withCredentials: !1,
            overrideMimeType: !1,
            requestOptions: {
                mode: "cors",
                credentials: "same-origin",
                cache: "default"
            }
        }
    },
    Ct = function() {
        function r(e) {
            var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
            Pn(this, r), this.services = e, this.options = t, this.allOptions = n, this.type = "backend", this.init(e, t, n)
        }
        return kn(r, [{
            key: "init",
            value: function(t) {
                var n = this,
                    i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                    s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
                if (this.services = t, this.options = Ae(Ae(Ae({}, Cn()), this.options || {}), i), this.allOptions = s, this.services && this.options.reloadInterval) {
                    var o = setInterval(function() {
                        return n.reload()
                    }, this.options.reloadInterval);
                    Z(o) === "object" && typeof o.unref == "function" && o.unref()
                }
            }
        }, {
            key: "readMulti",
            value: function(t, n, i) {
                this._readAny(t, t, n, n, i)
            }
        }, {
            key: "read",
            value: function(t, n, i) {
                this._readAny([t], t, [n], n, i)
            }
        }, {
            key: "_readAny",
            value: function(t, n, i, s, o) {
                var a = this,
                    u = this.options.loadPath;
                typeof this.options.loadPath == "function" && (u = this.options.loadPath(t, i)), u = pt(u), u.then(function(f) {
                    if (!f) return o(null, {});
                    var d = a.services.interpolator.interpolate(f, {
                        lng: t.join("+"),
                        ns: i.join("+")
                    });
                    a.loadUrl(d, o, n, s)
                })
            }
        }, {
            key: "loadUrl",
            value: function(t, n, i, s) {
                var o = this,
                    a = typeof i == "string" ? [i] : i,
                    u = typeof s == "string" ? [s] : s,
                    f = this.options.parseLoadPayload(a, u);
                this.options.request(this.options, t, f, function(d, h) {
                    if (h && (h.status >= 500 && h.status < 600 || !h.status)) return n("failed loading " + t + "; status code: " + h.status, !0);
                    if (h && h.status >= 400 && h.status < 500) return n("failed loading " + t + "; status code: " + h.status, !1);
                    if (!h && d && d.message) {
                        var c = d.message.toLowerCase(),
                            m = ["failed", "fetch", "network", "load"].find(function(S) {
                                return c.indexOf(S) > -1
                            });
                        if (m) return n("failed loading " + t + ": " + d.message, !0)
                    }
                    if (d) return n(d, !1);
                    var g, b;
                    try {
                        typeof h.data == "string" ? g = o.options.parse(h.data, i, s) : g = h.data
                    } catch {
                        b = "failed parsing " + t + " to json"
                    }
                    if (b) return n(b, !1);
                    n(null, g)
                })
            }
        }, {
            key: "create",
            value: function(t, n, i, s, o) {
                var a = this;
                if (this.options.addPath) {
                    typeof t == "string" && (t = [t]);
                    var u = this.options.parsePayload(n, i, s),
                        f = 0,
                        d = [],
                        h = [];
                    t.forEach(function(c) {
                        var m = a.options.addPath;
                        typeof a.options.addPath == "function" && (m = a.options.addPath(c, n));
                        var g = a.services.interpolator.interpolate(m, {
                            lng: c,
                            ns: n
                        });
                        a.options.request(a.options, g, u, function(b, S) {
                            f += 1, d.push(b), h.push(S), f === t.length && typeof o == "function" && o(d, h)
                        })
                    })
                }
            }
        }, {
            key: "reload",
            value: function() {
                var t = this,
                    n = this.services,
                    i = n.backendConnector,
                    s = n.languageUtils,
                    o = n.logger,
                    a = i.language;
                if (!(a && a.toLowerCase() === "cimode")) {
                    var u = [],
                        f = function(h) {
                            var c = s.toResolveHierarchy(h);
                            c.forEach(function(m) {
                                u.indexOf(m) < 0 && u.push(m)
                            })
                        };
                    f(a), this.allOptions.preload && this.allOptions.preload.forEach(function(d) {
                        return f(d)
                    }), u.forEach(function(d) {
                        t.allOptions.ns.forEach(function(h) {
                            i.read(d, h, "read", null, null, function(c, m) {
                                c && o.warn("loading namespace ".concat(h, " for language ").concat(d, " failed"), c), !c && m && o.log("loaded namespace ".concat(h, " for language ").concat(d), m), i.loaded("".concat(d, "|").concat(h), c, m)
                            })
                        })
                    })
                }
            }
        }])
    }();
Ct.type = "backend";
var Et = Ct;

function jt() {
    return [...new Set(Object.values(window.__remixRouteModules).filter(e => {
        var t;
        return ((t = e.handle) === null || t === void 0 ? void 0 : t.i18n) !== void 0
    }).flatMap(e => e.handle.i18n))]
}
var Ie = z(It());
async function Ft() {
    return await R.use(Ue).use(Re).use(Et).use(Ie.default).init({ ...Ke,
        overloadTranslationOptionHandler: Ie.default.overloadTranslationOptionHandler,
        postProcess: "sprintf",
        ns: jt(),
        returnEmptyString: !1,
        nsSeparator: "",
        load: "currentOnly",
        backend: {
            loadPath: r => `/wp-web-assets/locales/${r[0].replace("-","_")}/{{ns}}.json`
        },
        detection: {
            order: ["htmlTag"],
            caches: []
        }
    }), R
}
var me = z(Be());
async function $t() {
    let r = await Ft();
    (0, ye.startTransition)(() => {
        (0, Ut.hydrateRoot)(document, (0, me.jsx)(_e, {
            i18n: r,
            children: (0, me.jsx)(ye.StrictMode, {
                children: (0, me.jsx)($e, {})
            })
        }))
    })
}
typeof requestIdleCallback == "function" ? requestIdleCallback($t) : setTimeout($t, 1);
window.te = He();
window && (window.__atha = Me);