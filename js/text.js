(function() {
    const a = document.createElement("link").relList;
    if (a && a.supports && a.supports("modulepreload"))
        return;
    for (const c of document.querySelectorAll('link[rel="modulepreload"]'))
        o(c);
    new MutationObserver(c => {
        for (const f of c)
            if (f.type === "childList")
                for (const d of f.addedNodes)
                    d.tagName === "LINK" && d.rel === "modulepreload" && o(d)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function s(c) {
        const f = {};
        return c.integrity && (f.integrity = c.integrity),
        c.referrerPolicy && (f.referrerPolicy = c.referrerPolicy),
        c.crossOrigin === "use-credentials" ? f.credentials = "include" : c.crossOrigin === "anonymous" ? f.credentials = "omit" : f.credentials = "same-origin",
        f
    }
    function o(c) {
        if (c.ep)
            return;
        c.ep = !0;
        const f = s(c);
        fetch(c.href, f)
    }
}
)();
const Tr = [];
let tg = !0;
const ng = console.error;
function Zh(r) {
    Tr.length > 5 || !tg || Tr.push(r)
}
function lg(r) {
    Tr.push({
        type: "runtime",
        args: r
    })
}
function ag(r) {
    r.preventDefault()
}
function gy(r) {
    try {
        const a = r.find(s => s instanceof Error);
        if (a && a.stack)
            Zh({
                type: "console.error",
                args: a
            });
        else if (r.length > 0) {
            const s = r.map(c => typeof c == "object" ? JSON.stringify(c) : String(c)).join(" ")
              , o = new Error(s);
            Zh({
                type: "console.error",
                args: o
            })
        }
    } catch (a) {
        console.warn(a)
    }
}
window.addEventListener("error", lg);
window.addEventListener("unhandledrejection", ag);
console.error = function(...a) {
    gy(a),
    ng.apply(this, a)
}
;
function py() {
    return window.removeEventListener("error", lg),
    window.removeEventListener("unhandledrejection", ag),
    console.error = ng,
    tg = !1,
    Tr
}
const yy = 1e3
  , kh = Symbol("postMessageResponseTimeout");
let xr = 0;
const no = "*";
class Wa {
    client;
    baseTimeout;
    waitRes = new Map;
    removeListeners = new Set;
    clear;
    constructor(a, s) {
        this.client = a,
        this.baseTimeout = s?.timeout || yy;
        const o = this.emitResponse.bind(this);
        this.clear = () => {
            window.removeEventListener("message", o)
        }
        ,
        window.addEventListener("message", o)
    }
    destroy() {
        this.clear(),
        this.removeListeners.forEach(a => a())
    }
    isTimeout(a) {
        return a === kh
    }
    post(a, s, o) {
        xr++;
        const {timeout: c, origin: f=no} = o || {};
        return this.client.postMessage({
            data: s,
            id: xr,
            type: a
        }, f),
        new Promise(d => {
            this.waitRes.set(xr, m => {
                d(m)
            }
            ),
            setTimeout( () => {
                this.waitRes.delete(xr),
                d(kh)
            }
            , c || this.baseTimeout)
        }
        )
    }
    on(a, s, o) {
        const {once: c, origin: f=no} = o || {}
          , d = async g => {
            const {id: p, type: b, data: x} = g.data;
            let w;
            b === a && (w = await s(x),
            console.log(a, c, w, x),
            (p && f === g.origin || f === no) && g.source?.postMessage({
                fromType: a,
                id: p,
                data: w
            }, g.origin),
            c && m())
        }
        ;
        window.addEventListener("message", d);
        const m = () => {
            window.removeEventListener("message", d),
            this.removeListeners.delete(m)
        }
        ;
        return this.removeListeners.add(m),
        m
    }
    emitResponse(a) {
        const s = a.data
          , {id: o, data: c} = s
          , f = this.waitRes.get(o);
        f && f(c)
    }
}
function vy(r) {
    return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r
}
function xy(r) {
    if (Object.prototype.hasOwnProperty.call(r, "__esModule"))
        return r;
    var a = r.default;
    if (typeof a == "function") {
        var s = function o() {
            var c = !1;
            try {
                c = this instanceof o
            } catch {}
            return c ? Reflect.construct(a, arguments, this.constructor) : a.apply(this, arguments)
        };
        s.prototype = a.prototype
    } else
        s = {};
    return Object.defineProperty(s, "__esModule", {
        value: !0
    }),
    Object.keys(r).forEach(function(o) {
        var c = Object.getOwnPropertyDescriptor(r, o);
        Object.defineProperty(s, o, c.get ? c : {
            enumerable: !0,
            get: function() {
                return r[o]
            }
        })
    }),
    s
}
var Ha = {}, lo = {}, ao = {}, io = {}, Kh;
function by() {
    if (Kh)
        return io;
    Kh = 1;
    const r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
    return io.encode = function(a) {
        if (0 <= a && a < r.length)
            return r[a];
        throw new TypeError("Must be between 0 and 63: " + a)
    }
    ,
    io
}
var Jh;
function ig() {
    if (Jh)
        return ao;
    Jh = 1;
    const r = by()
      , a = 5
      , s = 1 << a
      , o = s - 1
      , c = s;
    function f(d) {
        return d < 0 ? (-d << 1) + 1 : (d << 1) + 0
    }
    return ao.encode = function(m) {
        let g = "", p, b = f(m);
        do
            p = b & o,
            b >>>= a,
            b > 0 && (p |= c),
            g += r.encode(p);
        while (b > 0);
        return g
    }
    ,
    ao
}
var Dt = {};
const Sy = {}
  , wy = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Sy
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Ey = xy(wy);
var ro, $h;
function _y() {
    return $h || ($h = 1,
    ro = typeof URL == "function" ? URL : Ey.URL),
    ro
}
var Fh;
function zr() {
    if (Fh)
        return Dt;
    Fh = 1;
    const r = _y();
    function a(Q, Z, K) {
        if (Z in Q)
            return Q[Z];
        if (arguments.length === 3)
            return K;
        throw new Error('"' + Z + '" is a required argument.')
    }
    Dt.getArg = a;
    const s = (function() {
        return !("__proto__"in Object.create(null))
    }
    )();
    function o(Q) {
        return Q
    }
    function c(Q) {
        return d(Q) ? "$" + Q : Q
    }
    Dt.toSetString = s ? o : c;
    function f(Q) {
        return d(Q) ? Q.slice(1) : Q
    }
    Dt.fromSetString = s ? o : f;
    function d(Q) {
        if (!Q)
            return !1;
        const Z = Q.length;
        if (Z < 9 || Q.charCodeAt(Z - 1) !== 95 || Q.charCodeAt(Z - 2) !== 95 || Q.charCodeAt(Z - 3) !== 111 || Q.charCodeAt(Z - 4) !== 116 || Q.charCodeAt(Z - 5) !== 111 || Q.charCodeAt(Z - 6) !== 114 || Q.charCodeAt(Z - 7) !== 112 || Q.charCodeAt(Z - 8) !== 95 || Q.charCodeAt(Z - 9) !== 95)
            return !1;
        for (let K = Z - 10; K >= 0; K--)
            if (Q.charCodeAt(K) !== 36)
                return !1;
        return !0
    }
    function m(Q, Z) {
        return Q === Z ? 0 : Q === null ? 1 : Z === null ? -1 : Q > Z ? 1 : -1
    }
    function g(Q, Z) {
        let K = Q.generatedLine - Z.generatedLine;
        return K !== 0 || (K = Q.generatedColumn - Z.generatedColumn,
        K !== 0) || (K = m(Q.source, Z.source),
        K !== 0) || (K = Q.originalLine - Z.originalLine,
        K !== 0) || (K = Q.originalColumn - Z.originalColumn,
        K !== 0) ? K : m(Q.name, Z.name)
    }
    Dt.compareByGeneratedPositionsInflated = g;
    function p(Q) {
        return JSON.parse(Q.replace(/^\)]}'[^\n]*\n/, ""))
    }
    Dt.parseSourceMapInput = p;
    const b = "http:"
      , x = `${b}//host`;
    function w(Q) {
        return Z => {
            const K = z(Z)
              , le = T(Z)
              , ce = new r(Z,le);
            Q(ce);
            const Ne = ce.toString();
            return K === "absolute" ? Ne : K === "scheme-relative" ? Ne.slice(b.length) : K === "path-absolute" ? Ne.slice(x.length) : U(le, Ne)
        }
    }
    function S(Q, Z) {
        return new r(Q,Z).toString()
    }
    function E(Q, Z) {
        let K = 0;
        do {
            const le = Q + K++;
            if (Z.indexOf(le) === -1)
                return le
        } while (!0)
    }
    function T(Q) {
        const Z = Q.split("..").length - 1
          , K = E("p", Q);
        let le = `${x}/`;
        for (let ce = 0; ce < Z; ce++)
            le += `${K}/`;
        return le
    }
    const N = /^[A-Za-z0-9\+\-\.]+:/;
    function z(Q) {
        return Q[0] === "/" ? Q[1] === "/" ? "scheme-relative" : "path-absolute" : N.test(Q) ? "absolute" : "path-relative"
    }
    function U(Q, Z) {
        typeof Q == "string" && (Q = new r(Q)),
        typeof Z == "string" && (Z = new r(Z));
        const K = Z.pathname.split("/")
          , le = Q.pathname.split("/");
        for (le.length > 0 && !le[le.length - 1] && le.pop(); K.length > 0 && le.length > 0 && K[0] === le[0]; )
            K.shift(),
            le.shift();
        return le.map( () => "..").concat(K).join("/") + Z.search + Z.hash
    }
    const V = w(Q => {
        Q.pathname = Q.pathname.replace(/\/?$/, "/")
    }
    )
      , J = w(Q => {
        Q.href = new r(".",Q.toString()).toString()
    }
    )
      , W = w(Q => {}
    );
    Dt.normalize = W;
    function oe(Q, Z) {
        const K = z(Z)
          , le = z(Q);
        if (Q = V(Q),
        K === "absolute")
            return S(Z, void 0);
        if (le === "absolute")
            return S(Z, Q);
        if (K === "scheme-relative")
            return W(Z);
        if (le === "scheme-relative")
            return S(Z, S(Q, x)).slice(b.length);
        if (K === "path-absolute")
            return W(Z);
        if (le === "path-absolute")
            return S(Z, S(Q, x)).slice(x.length);
        const ce = T(Z + Q)
          , Ne = S(Z, S(Q, ce));
        return U(ce, Ne)
    }
    Dt.join = oe;
    function P(Q, Z) {
        const K = pe(Q, Z);
        return typeof K == "string" ? K : W(Z)
    }
    Dt.relative = P;
    function pe(Q, Z) {
        if (z(Q) !== z(Z))
            return null;
        const le = T(Q + Z)
          , ce = new r(Q,le)
          , Ne = new r(Z,le);
        try {
            new r("",Ne.toString())
        } catch {
            return null
        }
        return Ne.protocol !== ce.protocol || Ne.user !== ce.user || Ne.password !== ce.password || Ne.hostname !== ce.hostname || Ne.port !== ce.port ? null : U(ce, Ne)
    }
    function we(Q, Z, K) {
        Q && z(Z) === "path-absolute" && (Z = Z.replace(/^\//, ""));
        let le = W(Z || "");
        return Q && (le = oe(Q, le)),
        K && (le = oe(J(K), le)),
        le
    }
    return Dt.computeSourceURL = we,
    Dt
}
var so = {}, Wh;
function rg() {
    if (Wh)
        return so;
    Wh = 1;
    class r {
        constructor() {
            this._array = [],
            this._set = new Map
        }
        static fromArray(s, o) {
            const c = new r;
            for (let f = 0, d = s.length; f < d; f++)
                c.add(s[f], o);
            return c
        }
        size() {
            return this._set.size
        }
        add(s, o) {
            const c = this.has(s)
              , f = this._array.length;
            (!c || o) && this._array.push(s),
            c || this._set.set(s, f)
        }
        has(s) {
            return this._set.has(s)
        }
        indexOf(s) {
            const o = this._set.get(s);
            if (o >= 0)
                return o;
            throw new Error('"' + s + '" is not in the set.')
        }
        at(s) {
            if (s >= 0 && s < this._array.length)
                return this._array[s];
            throw new Error("No element indexed by " + s)
        }
        toArray() {
            return this._array.slice()
        }
    }
    return so.ArraySet = r,
    so
}
var uo = {}, Ph;
function Ny() {
    if (Ph)
        return uo;
    Ph = 1;
    const r = zr();
    function a(o, c) {
        const f = o.generatedLine
          , d = c.generatedLine
          , m = o.generatedColumn
          , g = c.generatedColumn;
        return d > f || d == f && g >= m || r.compareByGeneratedPositionsInflated(o, c) <= 0
    }
    class s {
        constructor() {
            this._array = [],
            this._sorted = !0,
            this._last = {
                generatedLine: -1,
                generatedColumn: 0
            }
        }
        unsortedForEach(c, f) {
            this._array.forEach(c, f)
        }
        add(c) {
            a(this._last, c) ? (this._last = c,
            this._array.push(c)) : (this._sorted = !1,
            this._array.push(c))
        }
        toArray() {
            return this._sorted || (this._array.sort(r.compareByGeneratedPositionsInflated),
            this._sorted = !0),
            this._array
        }
    }
    return uo.MappingList = s,
    uo
}
var Ih;
function sg() {
    if (Ih)
        return lo;
    Ih = 1;
    const r = ig()
      , a = zr()
      , s = rg().ArraySet
      , o = Ny().MappingList;
    class c {
        constructor(d) {
            d || (d = {}),
            this._file = a.getArg(d, "file", null),
            this._sourceRoot = a.getArg(d, "sourceRoot", null),
            this._skipValidation = a.getArg(d, "skipValidation", !1),
            this._sources = new s,
            this._names = new s,
            this._mappings = new o,
            this._sourcesContents = null
        }
        static fromSourceMap(d) {
            const m = d.sourceRoot
              , g = new c({
                file: d.file,
                sourceRoot: m
            });
            return d.eachMapping(function(p) {
                const b = {
                    generated: {
                        line: p.generatedLine,
                        column: p.generatedColumn
                    }
                };
                p.source != null && (b.source = p.source,
                m != null && (b.source = a.relative(m, b.source)),
                b.original = {
                    line: p.originalLine,
                    column: p.originalColumn
                },
                p.name != null && (b.name = p.name)),
                g.addMapping(b)
            }),
            d.sources.forEach(function(p) {
                let b = p;
                m != null && (b = a.relative(m, p)),
                g._sources.has(b) || g._sources.add(b);
                const x = d.sourceContentFor(p);
                x != null && g.setSourceContent(p, x)
            }),
            g
        }
        addMapping(d) {
            const m = a.getArg(d, "generated")
              , g = a.getArg(d, "original", null);
            let p = a.getArg(d, "source", null)
              , b = a.getArg(d, "name", null);
            this._skipValidation || this._validateMapping(m, g, p, b),
            p != null && (p = String(p),
            this._sources.has(p) || this._sources.add(p)),
            b != null && (b = String(b),
            this._names.has(b) || this._names.add(b)),
            this._mappings.add({
                generatedLine: m.line,
                generatedColumn: m.column,
                originalLine: g && g.line,
                originalColumn: g && g.column,
                source: p,
                name: b
            })
        }
        setSourceContent(d, m) {
            let g = d;
            this._sourceRoot != null && (g = a.relative(this._sourceRoot, g)),
            m != null ? (this._sourcesContents || (this._sourcesContents = Object.create(null)),
            this._sourcesContents[a.toSetString(g)] = m) : this._sourcesContents && (delete this._sourcesContents[a.toSetString(g)],
            Object.keys(this._sourcesContents).length === 0 && (this._sourcesContents = null))
        }
        applySourceMap(d, m, g) {
            let p = m;
            if (m == null) {
                if (d.file == null)
                    throw new Error(`SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's "file" property. Both were omitted.`);
                p = d.file
            }
            const b = this._sourceRoot;
            b != null && (p = a.relative(b, p));
            const x = this._mappings.toArray().length > 0 ? new s : this._sources
              , w = new s;
            this._mappings.unsortedForEach(function(S) {
                if (S.source === p && S.originalLine != null) {
                    const N = d.originalPositionFor({
                        line: S.originalLine,
                        column: S.originalColumn
                    });
                    N.source != null && (S.source = N.source,
                    g != null && (S.source = a.join(g, S.source)),
                    b != null && (S.source = a.relative(b, S.source)),
                    S.originalLine = N.line,
                    S.originalColumn = N.column,
                    N.name != null && (S.name = N.name))
                }
                const E = S.source;
                E != null && !x.has(E) && x.add(E);
                const T = S.name;
                T != null && !w.has(T) && w.add(T)
            }, this),
            this._sources = x,
            this._names = w,
            d.sources.forEach(function(S) {
                const E = d.sourceContentFor(S);
                E != null && (g != null && (S = a.join(g, S)),
                b != null && (S = a.relative(b, S)),
                this.setSourceContent(S, E))
            }, this)
        }
        _validateMapping(d, m, g, p) {
            if (m && typeof m.line != "number" && typeof m.column != "number")
                throw new Error("original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values.");
            if (!(d && "line"in d && "column"in d && d.line > 0 && d.column >= 0 && !m && !g && !p)) {
                if (!(d && "line"in d && "column"in d && m && "line"in m && "column"in m && d.line > 0 && d.column >= 0 && m.line > 0 && m.column >= 0 && g))
                    throw new Error("Invalid mapping: " + JSON.stringify({
                        generated: d,
                        source: g,
                        original: m,
                        name: p
                    }))
            }
        }
        _serializeMappings() {
            let d = 0, m = 1, g = 0, p = 0, b = 0, x = 0, w = "", S, E, T, N;
            const z = this._mappings.toArray();
            for (let U = 0, V = z.length; U < V; U++) {
                if (E = z[U],
                S = "",
                E.generatedLine !== m)
                    for (d = 0; E.generatedLine !== m; )
                        S += ";",
                        m++;
                else if (U > 0) {
                    if (!a.compareByGeneratedPositionsInflated(E, z[U - 1]))
                        continue;
                    S += ","
                }
                S += r.encode(E.generatedColumn - d),
                d = E.generatedColumn,
                E.source != null && (N = this._sources.indexOf(E.source),
                S += r.encode(N - x),
                x = N,
                S += r.encode(E.originalLine - 1 - p),
                p = E.originalLine - 1,
                S += r.encode(E.originalColumn - g),
                g = E.originalColumn,
                E.name != null && (T = this._names.indexOf(E.name),
                S += r.encode(T - b),
                b = T)),
                w += S
            }
            return w
        }
        _generateSourcesContent(d, m) {
            return d.map(function(g) {
                if (!this._sourcesContents)
                    return null;
                m != null && (g = a.relative(m, g));
                const p = a.toSetString(g);
                return Object.prototype.hasOwnProperty.call(this._sourcesContents, p) ? this._sourcesContents[p] : null
            }, this)
        }
        toJSON() {
            const d = {
                version: this._version,
                sources: this._sources.toArray(),
                names: this._names.toArray(),
                mappings: this._serializeMappings()
            };
            return this._file != null && (d.file = this._file),
            this._sourceRoot != null && (d.sourceRoot = this._sourceRoot),
            this._sourcesContents && (d.sourcesContent = this._generateSourcesContent(d.sources, d.sourceRoot)),
            d
        }
        toString() {
            return JSON.stringify(this.toJSON())
        }
    }
    return c.prototype._version = 3,
    lo.SourceMapGenerator = c,
    lo
}
var qa = {}, oo = {}, em;
function Cy() {
    return em || (em = 1,
    (function(r) {
        r.GREATEST_LOWER_BOUND = 1,
        r.LEAST_UPPER_BOUND = 2;
        function a(s, o, c, f, d, m) {
            const g = Math.floor((o - s) / 2) + s
              , p = d(c, f[g], !0);
            return p === 0 ? g : p > 0 ? o - g > 1 ? a(g, o, c, f, d, m) : m === r.LEAST_UPPER_BOUND ? o < f.length ? o : -1 : g : g - s > 1 ? a(s, g, c, f, d, m) : m == r.LEAST_UPPER_BOUND ? g : s < 0 ? -1 : s
        }
        r.search = function(o, c, f, d) {
            if (c.length === 0)
                return -1;
            let m = a(-1, c.length, o, c, f, d || r.GREATEST_LOWER_BOUND);
            if (m < 0)
                return -1;
            for (; m - 1 >= 0 && f(c[m], c[m - 1], !0) === 0; )
                --m;
            return m
        }
    }
    )(oo)),
    oo
}
var br = {
    exports: {}
}, tm;
function ug() {
    if (tm)
        return br.exports;
    tm = 1;
    let r = null;
    return br.exports = function() {
        if (typeof r == "string")
            return fetch(r).then(s => s.arrayBuffer());
        if (r instanceof ArrayBuffer)
            return Promise.resolve(r);
        throw new Error("You must provide the string URL or ArrayBuffer contents of lib/mappings.wasm by calling SourceMapConsumer.initialize({ 'lib/mappings.wasm': ... }) before using SourceMapConsumer")
    }
    ,
    br.exports.initialize = a => {
        r = a
    }
    ,
    br.exports
}
var co, nm;
function jy() {
    if (nm)
        return co;
    nm = 1;
    const r = ug();
    function a() {
        this.generatedLine = 0,
        this.generatedColumn = 0,
        this.lastGeneratedColumn = null,
        this.source = null,
        this.originalLine = null,
        this.originalColumn = null,
        this.name = null
    }
    let s = null;
    return co = function() {
        if (s)
            return s;
        const c = [];
        return s = r().then(f => WebAssembly.instantiate(f, {
            env: {
                mapping_callback(d, m, g, p, b, x, w, S, E, T) {
                    const N = new a;
                    N.generatedLine = d + 1,
                    N.generatedColumn = m,
                    g && (N.lastGeneratedColumn = p - 1),
                    b && (N.source = x,
                    N.originalLine = w + 1,
                    N.originalColumn = S,
                    E && (N.name = T)),
                    c[c.length - 1](N)
                },
                start_all_generated_locations_for() {
                    console.time("all_generated_locations_for")
                },
                end_all_generated_locations_for() {
                    console.timeEnd("all_generated_locations_for")
                },
                start_compute_column_spans() {
                    console.time("compute_column_spans")
                },
                end_compute_column_spans() {
                    console.timeEnd("compute_column_spans")
                },
                start_generated_location_for() {
                    console.time("generated_location_for")
                },
                end_generated_location_for() {
                    console.timeEnd("generated_location_for")
                },
                start_original_location_for() {
                    console.time("original_location_for")
                },
                end_original_location_for() {
                    console.timeEnd("original_location_for")
                },
                start_parse_mappings() {
                    console.time("parse_mappings")
                },
                end_parse_mappings() {
                    console.timeEnd("parse_mappings")
                },
                start_sort_by_generated_location() {
                    console.time("sort_by_generated_location")
                },
                end_sort_by_generated_location() {
                    console.timeEnd("sort_by_generated_location")
                },
                start_sort_by_original_location() {
                    console.time("sort_by_original_location")
                },
                end_sort_by_original_location() {
                    console.timeEnd("sort_by_original_location")
                }
            }
        })).then(f => ({
            exports: f.instance.exports,
            withMappingCallback: (d, m) => {
                c.push(d);
                try {
                    m()
                } finally {
                    c.pop()
                }
            }
        })).then(null, f => {
            throw s = null,
            f
        }
        ),
        s
    }
    ,
    co
}
var lm;
function Ty() {
    if (lm)
        return qa;
    lm = 1;
    const r = zr()
      , a = Cy()
      , s = rg().ArraySet;
    ig();
    const o = ug()
      , c = jy()
      , f = Symbol("smcInternal");
    class d {
        constructor(w, S) {
            return w == f ? Promise.resolve(this) : p(w, S)
        }
        static initialize(w) {
            o.initialize(w["lib/mappings.wasm"])
        }
        static fromSourceMap(w, S) {
            return b(w, S)
        }
        static async with(w, S, E) {
            const T = await new d(w,S);
            try {
                return await E(T)
            } finally {
                T.destroy()
            }
        }
        eachMapping(w, S, E) {
            throw new Error("Subclasses must implement eachMapping")
        }
        allGeneratedPositionsFor(w) {
            throw new Error("Subclasses must implement allGeneratedPositionsFor")
        }
        destroy() {
            throw new Error("Subclasses must implement destroy")
        }
    }
    d.prototype._version = 3,
    d.GENERATED_ORDER = 1,
    d.ORIGINAL_ORDER = 2,
    d.GREATEST_LOWER_BOUND = 1,
    d.LEAST_UPPER_BOUND = 2,
    qa.SourceMapConsumer = d;
    class m extends d {
        constructor(w, S) {
            return super(f).then(E => {
                let T = w;
                typeof w == "string" && (T = r.parseSourceMapInput(w));
                const N = r.getArg(T, "version")
                  , z = r.getArg(T, "sources").map(String)
                  , U = r.getArg(T, "names", [])
                  , V = r.getArg(T, "sourceRoot", null)
                  , J = r.getArg(T, "sourcesContent", null)
                  , W = r.getArg(T, "mappings")
                  , oe = r.getArg(T, "file", null)
                  , P = r.getArg(T, "x_google_ignoreList", null);
                if (N != E._version)
                    throw new Error("Unsupported version: " + N);
                return E._sourceLookupCache = new Map,
                E._names = s.fromArray(U.map(String), !0),
                E._sources = s.fromArray(z, !0),
                E._absoluteSources = s.fromArray(E._sources.toArray().map(function(pe) {
                    return r.computeSourceURL(V, pe, S)
                }), !0),
                E.sourceRoot = V,
                E.sourcesContent = J,
                E._mappings = W,
                E._sourceMapURL = S,
                E.file = oe,
                E.x_google_ignoreList = P,
                E._computedColumnSpans = !1,
                E._mappingsPtr = 0,
                E._wasm = null,
                c().then(pe => (E._wasm = pe,
                E))
            }
            )
        }
        _findSourceIndex(w) {
            const S = this._sourceLookupCache.get(w);
            if (typeof S == "number")
                return S;
            const E = r.computeSourceURL(null, w, this._sourceMapURL);
            if (this._absoluteSources.has(E)) {
                const N = this._absoluteSources.indexOf(E);
                return this._sourceLookupCache.set(w, N),
                N
            }
            const T = r.computeSourceURL(this.sourceRoot, w, this._sourceMapURL);
            if (this._absoluteSources.has(T)) {
                const N = this._absoluteSources.indexOf(T);
                return this._sourceLookupCache.set(w, N),
                N
            }
            return -1
        }
        static fromSourceMap(w, S) {
            return new m(w.toString())
        }
        get sources() {
            return this._absoluteSources.toArray()
        }
        _getMappingsPtr() {
            return this._mappingsPtr === 0 && this._parseMappings(),
            this._mappingsPtr
        }
        _parseMappings() {
            const w = this._mappings
              , S = w.length
              , E = this._wasm.exports.allocate_mappings(S) >>> 0
              , T = new Uint8Array(this._wasm.exports.memory.buffer,E,S);
            for (let z = 0; z < S; z++)
                T[z] = w.charCodeAt(z);
            const N = this._wasm.exports.parse_mappings(E);
            if (!N) {
                const z = this._wasm.exports.get_last_error();
                let U = `Error parsing mappings (code ${z}): `;
                switch (z) {
                case 1:
                    U += "the mappings contained a negative line, column, source index, or name index";
                    break;
                case 2:
                    U += "the mappings contained a number larger than 2**32";
                    break;
                case 3:
                    U += "reached EOF while in the middle of parsing a VLQ";
                    break;
                case 4:
                    U += "invalid base 64 character while parsing a VLQ";
                    break;
                default:
                    U += "unknown error code";
                    break
                }
                throw new Error(U)
            }
            this._mappingsPtr = N
        }
        eachMapping(w, S, E) {
            const T = S || null
              , N = E || d.GENERATED_ORDER;
            this._wasm.withMappingCallback(z => {
                z.source !== null && (z.source = this._absoluteSources.at(z.source),
                z.name !== null && (z.name = this._names.at(z.name))),
                this._computedColumnSpans && z.lastGeneratedColumn === null && (z.lastGeneratedColumn = 1 / 0),
                w.call(T, z)
            }
            , () => {
                switch (N) {
                case d.GENERATED_ORDER:
                    this._wasm.exports.by_generated_location(this._getMappingsPtr());
                    break;
                case d.ORIGINAL_ORDER:
                    this._wasm.exports.by_original_location(this._getMappingsPtr());
                    break;
                default:
                    throw new Error("Unknown order of iteration.")
                }
            }
            )
        }
        allGeneratedPositionsFor(w) {
            let S = r.getArg(w, "source");
            const E = r.getArg(w, "line")
              , T = w.column || 0;
            if (S = this._findSourceIndex(S),
            S < 0)
                return [];
            if (E < 1)
                throw new Error("Line numbers must be >= 1");
            if (T < 0)
                throw new Error("Column numbers must be >= 0");
            const N = [];
            return this._wasm.withMappingCallback(z => {
                let U = z.lastGeneratedColumn;
                this._computedColumnSpans && U === null && (U = 1 / 0),
                N.push({
                    line: z.generatedLine,
                    column: z.generatedColumn,
                    lastColumn: U
                })
            }
            , () => {
                this._wasm.exports.all_generated_locations_for(this._getMappingsPtr(), S, E - 1, "column"in w, T)
            }
            ),
            N
        }
        destroy() {
            this._mappingsPtr !== 0 && (this._wasm.exports.free_mappings(this._mappingsPtr),
            this._mappingsPtr = 0)
        }
        computeColumnSpans() {
            this._computedColumnSpans || (this._wasm.exports.compute_column_spans(this._getMappingsPtr()),
            this._computedColumnSpans = !0)
        }
        originalPositionFor(w) {
            const S = {
                generatedLine: r.getArg(w, "line"),
                generatedColumn: r.getArg(w, "column")
            };
            if (S.generatedLine < 1)
                throw new Error("Line numbers must be >= 1");
            if (S.generatedColumn < 0)
                throw new Error("Column numbers must be >= 0");
            let E = r.getArg(w, "bias", d.GREATEST_LOWER_BOUND);
            E == null && (E = d.GREATEST_LOWER_BOUND);
            let T;
            if (this._wasm.withMappingCallback(N => T = N, () => {
                this._wasm.exports.original_location_for(this._getMappingsPtr(), S.generatedLine - 1, S.generatedColumn, E)
            }
            ),
            T && T.generatedLine === S.generatedLine) {
                let N = r.getArg(T, "source", null);
                N !== null && (N = this._absoluteSources.at(N));
                let z = r.getArg(T, "name", null);
                return z !== null && (z = this._names.at(z)),
                {
                    source: N,
                    line: r.getArg(T, "originalLine", null),
                    column: r.getArg(T, "originalColumn", null),
                    name: z
                }
            }
            return {
                source: null,
                line: null,
                column: null,
                name: null
            }
        }
        hasContentsOfAllSources() {
            return this.sourcesContent ? this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(w) {
                return w == null
            }) : !1
        }
        sourceContentFor(w, S) {
            if (!this.sourcesContent)
                return null;
            const E = this._findSourceIndex(w);
            if (E >= 0)
                return this.sourcesContent[E];
            if (S)
                return null;
            throw new Error('"' + w + '" is not in the SourceMap.')
        }
        generatedPositionFor(w) {
            let S = r.getArg(w, "source");
            if (S = this._findSourceIndex(S),
            S < 0)
                return {
                    line: null,
                    column: null,
                    lastColumn: null
                };
            const E = {
                source: S,
                originalLine: r.getArg(w, "line"),
                originalColumn: r.getArg(w, "column")
            };
            if (E.originalLine < 1)
                throw new Error("Line numbers must be >= 1");
            if (E.originalColumn < 0)
                throw new Error("Column numbers must be >= 0");
            let T = r.getArg(w, "bias", d.GREATEST_LOWER_BOUND);
            T == null && (T = d.GREATEST_LOWER_BOUND);
            let N;
            if (this._wasm.withMappingCallback(z => N = z, () => {
                this._wasm.exports.generated_location_for(this._getMappingsPtr(), E.source, E.originalLine - 1, E.originalColumn, T)
            }
            ),
            N && N.source === E.source) {
                let z = N.lastGeneratedColumn;
                return this._computedColumnSpans && z === null && (z = 1 / 0),
                {
                    line: r.getArg(N, "generatedLine", null),
                    column: r.getArg(N, "generatedColumn", null),
                    lastColumn: z
                }
            }
            return {
                line: null,
                column: null,
                lastColumn: null
            }
        }
    }
    m.prototype.consumer = d,
    qa.BasicSourceMapConsumer = m;
    class g extends d {
        constructor(w, S) {
            return super(f).then(E => {
                let T = w;
                typeof w == "string" && (T = r.parseSourceMapInput(w));
                const N = r.getArg(T, "version")
                  , z = r.getArg(T, "sections");
                if (N != E._version)
                    throw new Error("Unsupported version: " + N);
                let U = {
                    line: -1,
                    column: 0
                };
                return Promise.all(z.map(V => {
                    if (V.url)
                        throw new Error("Support for url field in sections not implemented.");
                    const J = r.getArg(V, "offset")
                      , W = r.getArg(J, "line")
                      , oe = r.getArg(J, "column");
                    if (W < U.line || W === U.line && oe < U.column)
                        throw new Error("Section offsets must be ordered and non-overlapping.");
                    return U = J,
                    new d(r.getArg(V, "map"),S).then(pe => ({
                        generatedOffset: {
                            generatedLine: W + 1,
                            generatedColumn: oe + 1
                        },
                        consumer: pe
                    }))
                }
                )).then(V => (E._sections = V,
                E))
            }
            )
        }
        get sources() {
            const w = [];
            for (let S = 0; S < this._sections.length; S++)
                for (let E = 0; E < this._sections[S].consumer.sources.length; E++)
                    w.push(this._sections[S].consumer.sources[E]);
            return w
        }
        originalPositionFor(w) {
            const S = {
                generatedLine: r.getArg(w, "line"),
                generatedColumn: r.getArg(w, "column")
            }
              , E = a.search(S, this._sections, function(N, z) {
                const U = N.generatedLine - z.generatedOffset.generatedLine;
                return U || N.generatedColumn - (z.generatedOffset.generatedColumn - 1)
            })
              , T = this._sections[E];
            return T ? T.consumer.originalPositionFor({
                line: S.generatedLine - (T.generatedOffset.generatedLine - 1),
                column: S.generatedColumn - (T.generatedOffset.generatedLine === S.generatedLine ? T.generatedOffset.generatedColumn - 1 : 0),
                bias: w.bias
            }) : {
                source: null,
                line: null,
                column: null,
                name: null
            }
        }
        hasContentsOfAllSources() {
            return this._sections.every(function(w) {
                return w.consumer.hasContentsOfAllSources()
            })
        }
        sourceContentFor(w, S) {
            for (let E = 0; E < this._sections.length; E++) {
                const N = this._sections[E].consumer.sourceContentFor(w, !0);
                if (N)
                    return N
            }
            if (S)
                return null;
            throw new Error('"' + w + '" is not in the SourceMap.')
        }
        _findSectionIndex(w) {
            for (let S = 0; S < this._sections.length; S++) {
                const {consumer: E} = this._sections[S];
                if (E._findSourceIndex(w) !== -1)
                    return S
            }
            return -1
        }
        generatedPositionFor(w) {
            const S = this._findSectionIndex(r.getArg(w, "source"))
              , E = S >= 0 ? this._sections[S] : null
              , T = S >= 0 && S + 1 < this._sections.length ? this._sections[S + 1] : null
              , N = E && E.consumer.generatedPositionFor(w);
            if (N && N.line !== null) {
                const z = E.generatedOffset.generatedLine - 1
                  , U = E.generatedOffset.generatedColumn - 1;
                return N.line === 1 && (N.column += U,
                typeof N.lastColumn == "number" && (N.lastColumn += U)),
                N.lastColumn === 1 / 0 && T && N.line === T.generatedOffset.generatedLine && (N.lastColumn = T.generatedOffset.generatedColumn - 2),
                N.line += z,
                N
            }
            return {
                line: null,
                column: null,
                lastColumn: null
            }
        }
        allGeneratedPositionsFor(w) {
            const S = this._findSectionIndex(r.getArg(w, "source"))
              , E = S >= 0 ? this._sections[S] : null
              , T = S >= 0 && S + 1 < this._sections.length ? this._sections[S + 1] : null;
            return E ? E.consumer.allGeneratedPositionsFor(w).map(N => {
                const z = E.generatedOffset.generatedLine - 1
                  , U = E.generatedOffset.generatedColumn - 1;
                return N.line === 1 && (N.column += U,
                typeof N.lastColumn == "number" && (N.lastColumn += U)),
                N.lastColumn === 1 / 0 && T && N.line === T.generatedOffset.generatedLine && (N.lastColumn = T.generatedOffset.generatedColumn - 2),
                N.line += z,
                N
            }
            ) : []
        }
        eachMapping(w, S, E) {
            this._sections.forEach( (T, N) => {
                const z = N + 1 < this._sections.length ? this._sections[N + 1] : null
                  , {generatedOffset: U} = T
                  , V = U.generatedLine - 1
                  , J = U.generatedColumn - 1;
                T.consumer.eachMapping(function(W) {
                    W.generatedLine === 1 && (W.generatedColumn += J,
                    typeof W.lastGeneratedColumn == "number" && (W.lastGeneratedColumn += J)),
                    W.lastGeneratedColumn === 1 / 0 && z && W.generatedLine === z.generatedOffset.generatedLine && (W.lastGeneratedColumn = z.generatedOffset.generatedColumn - 2),
                    W.generatedLine += V,
                    w.call(this, W)
                }, S, E)
            }
            )
        }
        computeColumnSpans() {
            for (let w = 0; w < this._sections.length; w++)
                this._sections[w].consumer.computeColumnSpans()
        }
        destroy() {
            for (let w = 0; w < this._sections.length; w++)
                this._sections[w].consumer.destroy()
        }
    }
    qa.IndexedSourceMapConsumer = g;
    function p(x, w) {
        let S = x;
        typeof x == "string" && (S = r.parseSourceMapInput(x));
        const E = S.sections != null ? new g(S,w) : new m(S,w);
        return Promise.resolve(E)
    }
    function b(x, w) {
        return m.fromSourceMap(x, w)
    }
    return qa
}
var fo = {}, am;
function Oy() {
    if (am)
        return fo;
    am = 1;
    const r = sg().SourceMapGenerator
      , a = zr()
      , s = /(\r?\n)/
      , o = 10
      , c = "$$$isSourceNode$$$";
    class f {
        constructor(m, g, p, b, x) {
            this.children = [],
            this.sourceContents = {},
            this.line = m ?? null,
            this.column = g ?? null,
            this.source = p ?? null,
            this.name = x ?? null,
            this[c] = !0,
            b != null && this.add(b)
        }
        static fromStringWithSourceMap(m, g, p) {
            const b = new f
              , x = m.split(s);
            let w = 0;
            const S = function() {
                const V = W()
                  , J = W() || "";
                return V + J;
                function W() {
                    return w < x.length ? x[w++] : void 0
                }
            };
            let E = 1, T = 0, N = null, z;
            return g.eachMapping(function(V) {
                if (N !== null)
                    if (E < V.generatedLine)
                        U(N, S()),
                        E++,
                        T = 0;
                    else {
                        z = x[w] || "";
                        const J = z.substr(0, V.generatedColumn - T);
                        x[w] = z.substr(V.generatedColumn - T),
                        T = V.generatedColumn,
                        U(N, J),
                        N = V;
                        return
                    }
                for (; E < V.generatedLine; )
                    b.add(S()),
                    E++;
                T < V.generatedColumn && (z = x[w] || "",
                b.add(z.substr(0, V.generatedColumn)),
                x[w] = z.substr(V.generatedColumn),
                T = V.generatedColumn),
                N = V
            }, this),
            w < x.length && (N && U(N, S()),
            b.add(x.splice(w).join(""))),
            g.sources.forEach(function(V) {
                const J = g.sourceContentFor(V);
                J != null && (p != null && (V = a.join(p, V)),
                b.setSourceContent(V, J))
            }),
            b;
            function U(V, J) {
                if (V === null || V.source === void 0)
                    b.add(J);
                else {
                    const W = p ? a.join(p, V.source) : V.source;
                    b.add(new f(V.originalLine,V.originalColumn,W,J,V.name))
                }
            }
        }
        add(m) {
            if (Array.isArray(m))
                m.forEach(function(g) {
                    this.add(g)
                }, this);
            else if (m[c] || typeof m == "string")
                m && this.children.push(m);
            else
                throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + m);
            return this
        }
        prepend(m) {
            if (Array.isArray(m))
                for (let g = m.length - 1; g >= 0; g--)
                    this.prepend(m[g]);
            else if (m[c] || typeof m == "string")
                this.children.unshift(m);
            else
                throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + m);
            return this
        }
        walk(m) {
            let g;
            for (let p = 0, b = this.children.length; p < b; p++)
                g = this.children[p],
                g[c] ? g.walk(m) : g !== "" && m(g, {
                    source: this.source,
                    line: this.line,
                    column: this.column,
                    name: this.name
                })
        }
        join(m) {
            let g, p;
            const b = this.children.length;
            if (b > 0) {
                for (g = [],
                p = 0; p < b - 1; p++)
                    g.push(this.children[p]),
                    g.push(m);
                g.push(this.children[p]),
                this.children = g
            }
            return this
        }
        replaceRight(m, g) {
            const p = this.children[this.children.length - 1];
            return p[c] ? p.replaceRight(m, g) : typeof p == "string" ? this.children[this.children.length - 1] = p.replace(m, g) : this.children.push("".replace(m, g)),
            this
        }
        setSourceContent(m, g) {
            this.sourceContents[a.toSetString(m)] = g
        }
        walkSourceContents(m) {
            for (let p = 0, b = this.children.length; p < b; p++)
                this.children[p][c] && this.children[p].walkSourceContents(m);
            const g = Object.keys(this.sourceContents);
            for (let p = 0, b = g.length; p < b; p++)
                m(a.fromSetString(g[p]), this.sourceContents[g[p]])
        }
        toString() {
            let m = "";
            return this.walk(function(g) {
                m += g
            }),
            m
        }
        toStringWithSourceMap(m) {
            const g = {
                code: "",
                line: 1,
                column: 0
            }
              , p = new r(m);
            let b = !1
              , x = null
              , w = null
              , S = null
              , E = null;
            return this.walk(function(T, N) {
                g.code += T,
                N.source !== null && N.line !== null && N.column !== null ? ((x !== N.source || w !== N.line || S !== N.column || E !== N.name) && p.addMapping({
                    source: N.source,
                    original: {
                        line: N.line,
                        column: N.column
                    },
                    generated: {
                        line: g.line,
                        column: g.column
                    },
                    name: N.name
                }),
                x = N.source,
                w = N.line,
                S = N.column,
                E = N.name,
                b = !0) : b && (p.addMapping({
                    generated: {
                        line: g.line,
                        column: g.column
                    }
                }),
                x = null,
                b = !1);
                for (let z = 0, U = T.length; z < U; z++)
                    T.charCodeAt(z) === o ? (g.line++,
                    g.column = 0,
                    z + 1 === U ? (x = null,
                    b = !1) : b && p.addMapping({
                        source: N.source,
                        original: {
                            line: N.line,
                            column: N.column
                        },
                        generated: {
                            line: g.line,
                            column: g.column
                        },
                        name: N.name
                    })) : g.column++
            }),
            this.walkSourceContents(function(T, N) {
                p.setSourceContent(T, N)
            }),
            {
                code: g.code,
                map: p
            }
        }
    }
    return fo.SourceNode = f,
    fo
}
var im;
function Ay() {
    return im || (im = 1,
    Ha.SourceMapGenerator = sg().SourceMapGenerator,
    Ha.SourceMapConsumer = Ty().SourceMapConsumer,
    Ha.SourceNode = Oy().SourceNode),
    Ha
}
var Oo = Ay();
function Ry(r, a, s) {
    const o = r[a];
    if (!o)
        return {
            lineIndex: a,
            column: s
        };
    const c = o.trim()
      , f = /^<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(c)
      , d = /<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(c);
    let m = !1;
    if (s != null) {
        const g = o.substring(0, s);
        m = /<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(g)
    }
    if (f || d || m) {
        if (s != null) {
            const g = o.substring(s)
              , p = g.match(/<([A-Za-z][A-Za-z0-9\-_.]*)/);
            if (p && g[p.index + 1] !== "/")
                return {
                    lineIndex: a,
                    column: s + p.index + 1
                }
        }
        for (let g = a + 1; g < r.length && g < a + 50; g++) {
            const p = r[g]
              , b = p.match(/<([A-Za-z][A-Za-z0-9\-_.]*)/);
            if (b && p[b.index + 1] !== "/")
                return {
                    lineIndex: g,
                    column: b.index + 1
                }
        }
    }
    return {
        lineIndex: a,
        column: s
    }
}
function Lo(r, a, s) {
    let o = 0;
    for (let c = a; c < r.length; c++) {
        const f = r[c]
          , d = c === a ? s : 0;
        for (let m = d; m < f.length; m++) {
            const g = f[m];
            if (g === "{")
                o++;
            else if (g === "}")
                o--;
            else if (o === 0) {
                if (g === "/" && f[m + 1] === ">")
                    return {
                        lineIndex: c,
                        columnEnd: m + 2,
                        isSelfClosing: !0
                    };
                if (g === ">")
                    return {
                        lineIndex: c,
                        columnEnd: m + 1,
                        isSelfClosing: !1
                    }
            }
        }
    }
}
function og(r, a, s, o) {
    let c = 1;
    const f = new RegExp(`<${a}(?=\\s|>|/>)`,"g")
      , d = new RegExp(`</${a}\\s*>`,"g");
    for (let m = s; m < r.length; m++) {
        const g = m === s ? o : 0
          , p = r[m].substring(g)
          , b = [];
        let x;
        for (f.lastIndex = 0; (x = f.exec(p)) !== null; ) {
            const w = Lo([p], 0, x.index + x[0].length);
            w && !w.isSelfClosing && b.push({
                type: "open",
                index: x.index,
                length: x[0].length
            })
        }
        for (d.lastIndex = 0; (x = d.exec(p)) !== null; )
            b.push({
                type: "close",
                index: x.index,
                length: x[0].length
            });
        b.sort( (w, S) => w.index - S.index);
        for (const w of b)
            if (w.type === "open")
                c++;
            else if (w.type === "close" && (c--,
            c === 0))
                return {
                    lineIndex: m,
                    columnEnd: g + w.index + w.length
                }
    }
}
function rm(r, a, s) {
    let o;
    for (let c = a; c >= 0; c--) {
        const f = r[c]
          , d = /<([A-Za-z][A-Za-z0-9\-_.]*)/g;
        let m;
        for (; (m = d.exec(f)) !== null; ) {
            const g = m.index
              , p = m[1];
            if (f[g + 1] === "/" || !(c < a || c === a && g <= (s ?? f.length)))
                continue;
            const x = g + m[0].length
              , w = Lo(r, c, x);
            if (!w)
                continue;
            let S = c
              , E = w.columnEnd;
            if (!w.isSelfClosing) {
                const N = og(r, p, c, w.columnEnd);
                if (!N)
                    continue;
                S = N.lineIndex,
                E = N.columnEnd
            }
            (c < a || c === a && g <= (s ?? f.length)) && (S > a || S === a && E >= (s ?? 0)) && (!o || S - c < o.closeLineIndex - o.lineIndex || S - c === o.closeLineIndex - o.lineIndex && E - g < o.closeColumnEnd - o.columnStart) && (o = {
                tagName: p,
                lineIndex: c,
                columnStart: g,
                columnEnd: w.columnEnd,
                isSelfClosing: w.isSelfClosing,
                closeLineIndex: S,
                closeColumnEnd: E
            })
        }
    }
    return o
}
function My(r, a, s) {
    const o = new RegExp(`<(${s})(?=\\s|>|/>)`,"i");
    for (let c = a + 1; c < r.length && c < a + 50; c++) {
        const f = r[c]
          , d = o.exec(f);
        if (d) {
            const m = d.index
              , g = d[1]
              , p = m + d[0].length
              , b = Lo(r, c, p);
            if (!b)
                continue;
            let x = c
              , w = b.columnEnd;
            if (!b.isSelfClosing) {
                const S = og(r, g, c, b.columnEnd);
                if (!S)
                    continue;
                x = S.lineIndex,
                w = S.columnEnd
            }
            return {
                tagName: g,
                lineIndex: c,
                columnStart: m,
                columnEnd: b.columnEnd,
                isSelfClosing: b.isSelfClosing,
                closeLineIndex: x,
                closeColumnEnd: w
            }
        }
    }
}
function zy(r, a, s, o, c) {
    if (a === o)
        return r[a].substring(s, c);
    let f = r[a].substring(s);
    for (let d = a + 1; d < o; d++)
        f += `
` + r[d];
    return f += `
` + r[o].substring(0, c),
    f
}
function Ly(r, a, s=10) {
    const o = r.split(`
`)
      , c = Math.max(0, a - s - 1)
      , f = Math.min(o.length - 1, a + s - 1)
      , d = [];
    for (let m = c; m <= f; m++) {
        const g = m + 1
          , x = `${g === a ? ">>>" : "   "} ${g.toString().padStart(4, " ")} | ${o[m] || ""}`;
        d.push(x)
    }
    return d.join(`
`)
}
async function Dy(r) {
    try {
        const a = await fetch(r);
        if (!a.ok)
            throw new Error(`Failed to load source map: ${a.status}`);
        return await a.json()
    } catch (a) {
        const s = a instanceof Error ? a.message : String(a);
        console.warn("Error loading source map from", r, s)
    }
}
let ho = !1;
const Ql = new Map
  , Uy = 300 * 1e3
  , By = 1e3;
setInterval( () => {
    const r = Date.now();
    for (const [a,s] of Ql.entries())
        r - s.timestamp > Uy && Ql.delete(a)
}
, 6e4);
async function Hy() {
    if (!ho)
        try {
            await Oo.SourceMapConsumer.initialize({
                "lib/mappings.wasm": "https://unpkg.com/source-map@0.7.6/lib/mappings.wasm"
            }),
            ho = !0
        } catch (r) {
            console.warn("Failed to initialize SourceMapConsumer:", r);
            try {
                await Oo.SourceMapConsumer.initialize({}),
                ho = !0
            } catch (a) {
                throw console.error("SourceMapConsumer initialization failed completely:", a),
                a
            }
        }
}
function qy(r) {
    if (!r || !r.stack)
        return `no-stack-${r?.message || "unknown"}`;
    const o = r.stack.split(`
`).slice(0, 6).map(c => c.replace(/\?t=\d+/g, "").replace(/\?v=[\w\d]+/g, "").replace(/\d{13,}/g, "TIMESTAMP"));
    return `${r.name || "Error"}-${r.message}-${o.join("|")}`
}
const Gy = "preview-inject/";
async function Xa(r, a=10, s) {
    if (!r || !r.stack)
        return {
            errorMessage: r?.message || "",
            mappedStack: r?.stack || "",
            sourceContext: []
        };
    const o = qy(r);
    if (Ql.has(o)) {
        const x = Ql.get(o);
        return console.log("Using cached error mapping for:", o),
        x
    }
    if (Ql.size >= By)
        return null;
    await Hy();
    const c = r.stack.split(`
`)
      , f = []
      , d = []
      , m = new Map
      , g = new Map;
    let p = 0;
    for (const x of c) {
        const w = x.match(/at\s+(.+?)\s+\((.+?):(\d+):(\d+)\)|at\s+(.+?):(\d+):(\d+)|([^@]*)@(.+?):(\d+):(\d+)/);
        if (!w) {
            f.push(x);
            continue
        }
        let S, E, T, N;
        w[1] ? (S = w[1],
        E = w[2],
        T = parseInt(w[3]),
        N = parseInt(w[4])) : w[5] ? (S = "<anonymous>",
        E = w[5],
        T = parseInt(w[6]),
        N = parseInt(w[7])) : (S = w[8],
        E = w[9],
        T = parseInt(w[10]),
        N = parseInt(w[11]));
        try {
            const z = `${E}.map`;
            let U = m.get(z);
            if (!U) {
                const J = await Dy(z);
                U = await new Oo.SourceMapConsumer(J),
                m.set(z, U)
            }
            const V = U.originalPositionFor({
                line: T,
                column: N
            });
            if (V.source) {
                if (V.source.includes(Gy))
                    continue;
                const J = V.source.split("/").filter(P => P !== "..").join("/")
                  , oe = `    at ${V.name || S} (${J}:${V.line}:${V.column})`;
                if (f.push(oe),
                V.line && V.column && p < a) {
                    p++;
                    try {
                        const P = await Yy(U, V.source, g);
                        if (P) {
                            const pe = J.includes("node_modules")
                              , we = /\.(tsx|jsx)$/.test(J);
                            let Q;
                            if (!pe && we) {
                                const K = Vy(P, V.line, V.column, s);
                                K && (Q = {
                                    tagName: K.tagName,
                                    code: K.code,
                                    context: K.context,
                                    startLine: K.startLine,
                                    endLine: K.endLine
                                })
                            }
                            const Z = Ly(P, V.line, pe ? 1 : 10);
                            d.push({
                                file: J,
                                line: V.line,
                                column: V.column,
                                context: Z,
                                closedBlock: Q
                            })
                        }
                    } catch (P) {
                        console.warn("Failed to extract source context:", P)
                    }
                }
            } else
                f.push(x)
        } catch (z) {
            console.warn("Failed to map stack line:", x, z),
            f.push(x)
        }
    }
    for (const x of m.values())
        x.destroy();
    const b = {
        errorMessage: r?.message || "",
        mappedStack: f.join(`
`),
        sourceContext: d
    };
    return b.timestamp = Date.now(),
    Ql.set(o, b),
    b
}
async function Yy(r, a, s) {
    if (s.has(a))
        return s.get(a) || null;
    const o = r.sourceContentFor(a);
    return o ? (s.set(a, o),
    o) : null
}
function Vy(r, a, s, o) {
    const c = r.split(`
`);
    let f = a - 1;
    if (f < 0 || f >= c.length)
        return;
    let d = rm(c, f, s);
    if (o && d) {
        const S = o.toLowerCase()
          , E = d.tagName.toLowerCase();
        if (S !== E) {
            const T = My(c, f, S);
            T && (d = T)
        }
    } else if (!d) {
        const S = Ry(c, f, s);
        d = rm(c, S.lineIndex, S.column)
    }
    if (!d)
        return;
    const {tagName: m, lineIndex: g, columnStart: p, closeLineIndex: b, closeColumnEnd: x, isSelfClosing: w} = d;
    return {
        tagName: m,
        code: zy(c, g, p, b, x),
        context: c.slice(g, b + 1).join(`
`),
        startLine: g + 1,
        endLine: b + 1,
        isSelfClosing: w
    }
}
class Qy {
    client;
    originalConsoleError;
    constructor() {
        const a = py();
        a.length > 0 && a.forEach(s => {
            s.type === "console.error" ? this.handleConsoleError(s.args) : s.type === "runtime" && this.handleError(s.args)
        }
        ),
        this.client = new Wa(window.parent),
        this.originalConsoleError = console.error,
        this.initErrorHandlers()
    }
    initErrorHandlers() {
        window.addEventListener("error", this.handleError.bind(this)),
        window.addEventListener("unhandledrejection", this.handlePromiseRejection.bind(this)),
        this.interceptConsoleError()
    }
    async handleError(a) {
        const s = a.target;
        if (!(s && s instanceof HTMLElement && s.tagName && ["IMG", "SCRIPT", "LINK", "VIDEO", "AUDIO", "SOURCE", "IFRAME"].includes(s.tagName)) && a.error && a.error.stack)
            try {
                const o = await Xa(a.error);
                this.sendError(o)
            } catch (o) {
                console.warn("Failed to map error stack:", o)
            }
    }
    async handlePromiseRejection(a) {
        const s = a.reason instanceof Error ? a.reason : new Error(String(a.reason));
        if (s.stack)
            try {
                const o = await Xa(s);
                this.sendError(o)
            } catch (o) {
                console.warn("Failed to map promise rejection stack:", o)
            }
    }
    interceptConsoleError() {
        console.error = (...a) => {
            this.originalConsoleError.apply(console, a);
            const s = a.find(o => o instanceof Error);
            if (s && s.stack)
                this.handleConsoleError(s);
            else if (a.length > 0) {
                const o = a.map(f => typeof f == "object" ? JSON.stringify(f) : String(f)).join(" ")
                  , c = new Error(o);
                this.handleConsoleError(c)
            }
        }
    }
    async handleConsoleError(a) {
        try {
            const s = await Xa(a);
            this.sendError(s)
        } catch (s) {
            console.warn("Failed to map console error stack:", s)
        }
    }
    reportError(a) {
        this.handleReactError(a)
    }
    async handleReactError(a) {
        try {
            const s = await Xa(a);
            this.sendError(s)
        } catch (s) {
            console.warn("Failed to map React error stack:", s)
        }
    }
    async sendError(a) {
        if (!a) {
            console.warn("error is too many");
            return
        }
        if (a.sourceContext.length !== 0)
            try {
                await this.client.post("runtime-error", a)
            } catch (s) {
                console.warn("Failed to send error to parent:", s)
            }
    }
    destroy() {
        console.error = this.originalConsoleError,
        this.client.destroy()
    }
}
function Xy() {
    const r = new Qy;
    return window.runtimeErrorCollector = r,
    r
}
class Zy {
    _client;
    constructor() {
        this._client = new Wa(window.parent),
        this._domContentLoadedListener()
    }
    _domContentLoadedListener() {
        const a = () => {
            console.log("DOMContentLoaded"),
            this._client.post("DOMContentLoaded"),
            document.removeEventListener("DOMContentLoaded", a)
        }
        ;
        document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", a) : (console.log("DOMContentLoaded"),
        this._client.post("DOMContentLoaded"))
    }
}
function ky() {
    return new Zy
}
const Do = r => {
    const a = "/preview/b4b20ff2-ebb8-4f4d-8d96-1630cf50a6ec/6382903";
    return r.startsWith(a) ? r.replaceAll(a, "") || "/" : r || "/"
}
  , Ky = "modulepreload"
  , Jy = function(r) {
    return "/preview/b4b20ff2-ebb8-4f4d-8d96-1630cf50a6ec/6382903/" + r
}
  , sm = {}
  , cg = function(a, s, o) {
    let c = Promise.resolve();
    if (s && s.length > 0) {
        let p = function(b) {
            return Promise.all(b.map(x => Promise.resolve(x).then(w => ({
                status: "fulfilled",
                value: w
            }), w => ({
                status: "rejected",
                reason: w
            }))))
        };
        var d = p;
        document.getElementsByTagName("link");
        const m = document.querySelector("meta[property=csp-nonce]")
          , g = m?.nonce || m?.getAttribute("nonce");
        c = p(s.map(b => {
            if (b = Jy(b),
            b in sm)
                return;
            sm[b] = !0;
            const x = b.endsWith(".css")
              , w = x ? '[rel="stylesheet"]' : "";
            if (document.querySelector(`link[href="${b}"]${w}`))
                return;
            const S = document.createElement("link");
            if (S.rel = x ? "stylesheet" : Ky,
            x || (S.as = "script"),
            S.crossOrigin = "",
            S.href = b,
            g && S.setAttribute("nonce", g),
            document.head.appendChild(S),
            x)
                return new Promise( (E, T) => {
                    S.addEventListener("load", E),
                    S.addEventListener("error", () => T(new Error(`Unable to preload CSS for ${b}`)))
                }
                )
        }
        ))
    }
    function f(m) {
        const g = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (g.payload = m,
        window.dispatchEvent(g),
        !g.defaultPrevented)
            throw m
    }
    return c.then(m => {
        for (const g of m || [])
            g.status === "rejected" && f(g.reason);
        return a().catch(f)
    }
    )
};
async function $y() {
    await await cg( () => Promise.resolve().then( () => a1), []).then(a => a.navigatePromise).catch(a => (console.error(a),
    Promise.resolve( () => {}
    ))),
    window.REACT_APP_ROUTER = {
        push: (a, s) => {
            window.REACT_APP_NAVIGATE(a, s)
        }
        ,
        replace: (a, s, o) => {
            window.REACT_APP_NAVIGATE(a, {
                replace: !0,
                ...o
            })
        }
        ,
        forward: () => {
            window.REACT_APP_NAVIGATE(1)
        }
        ,
        back: () => {
            window.REACT_APP_NAVIGATE(-1)
        }
        ,
        refresh: () => {
            window.REACT_APP_NAVIGATE(0)
        }
        ,
        prefetch: (a, s) => {
            window.REACT_APP_NAVIGATE(a, s)
        }
    }
}
const fg = new Promise(r => {
    $y().then( () => {
        r(window.REACT_APP_ROUTER)
    }
    )
}
)
  , Uo = () => window.REACT_APP_ROUTER
  , dg = new Wa(window.parent)
  , Ao = async (r, a) => {
    await dg.post("routeWillChange", {
        next: Do(r)
    }, a)
}
;
function Fy(r) {
    const a = document.querySelector(r);
    a && a.scrollIntoView({
        behavior: "smooth"
    })
}
function Wy() {
    const r = window.open;
    return window.open = function(a, s, o) {
        return a && typeof a == "string" && a.startsWith("#") ? (Fy(a),
        null) : (r(a, "_blank", o),
        null)
    }
    ,
    () => {
        window.open = r
    }
}
function Py() {
    const r = async a => {
        const o = a.target.closest("a");
        if (!o || o.tagName !== "A")
            return;
        const c = o.getAttribute("href");
        if (c && !["#", "javascript:void(0)", ""].includes(c) && !c.startsWith("#")) {
            if (a.preventDefault(),
            c.startsWith("/")) {
                const f = Uo();
                await Ao(c, {
                    timeout: 500
                });
                const d = Do(c);
                f.push(d);
                return
            }
            window.open(o.href, "_blank")
        }
    }
    ;
    return window.addEventListener("click", r, !0),
    () => {
        window.removeEventListener("click", r, !0)
    }
}
const um = r => r.startsWith("http://") || r.startsWith("https://");
function Iy() {
    const r = () => {
        const a = Uo()
          , s = a.push;
        a.push = async function(c, f, d) {
            return um(c) ? (window.open(c, "_blank"),
            Promise.resolve(!1)) : (await Ao(c, {
                timeout: 500
            }),
            s.call(this, c, f, d))
        }
        ;
        const o = a.replace;
        a.replace = async function(c, f, d) {
            return um(c) ? (window.open(c, "_blank"),
            Promise.resolve(!1)) : (await Ao(c, {
                timeout: 500
            }),
            o.call(this, c, f, d))
        }
    }
    ;
    return window.addEventListener("load", r),
    () => {
        window.removeEventListener("load", r)
    }
}
async function ev() {
    await fg;
    const r = Wy()
      , a = Py()
      , s = Iy();
    return () => {
        dg.destroy(),
        r(),
        a(),
        s()
    }
}
async function tv() {
    const r = await cg( () => Promise.resolve().then( () => n1), void 0).then(f => f.default).catch(f => []);
    let a = []
      , s = 0;
    function o(f, d) {
        const {path: m="", children: g, index: p} = f;
        s++;
        const b = p === !0 || m === ""
          , x = m && m[0] === "/"
          , w = b ? d.path : `${d.path}/${m}`
          , S = x && !b ? m : w
          , E = {
            id: s,
            parentId: d.id,
            path: "/" + S.split("/").filter(Boolean).join("/")
        };
        /\*/.test(E.path) || a.push(E),
        g && g.forEach(T => o(T, E))
    }
    r.forEach(f => o(f, {
        id: 0,
        path: ""
    }));
    const c = new Set;
    return a = a.filter(f => c.has(f.path) ? !1 : (c.add(f.path),
    !0)),
    a
}
async function nv() {
    const r = new Wa(window.parent)
      , a = await tv();
    window.REACT_APP_ROUTES = a,
    r.post("routes", {
        routes: a
    }),
    r.on("getRouteInfo", async x => a),
    await fg,
    r.on("routeAction", async x => {
        const w = Uo()
          , {action: S, route: E} = x;
        switch (S) {
        case "goForward":
            w.forward();
            break;
        case "goBack":
            w.back();
            break;
        case "refresh":
            w.refresh();
            break;
        case "goTo":
            E && w.push(E);
            break;
        default:
            console.warn("Unknown action:", S)
        }
    }
    );
    function s() {
        const x = window.history.state?.index ?? 0
          , w = window.history.length > x + 1
          , S = x > 0
          , E = window.location.pathname;
        r.post("updateNavigationState", {
            canGoForward: w,
            canGoBack: S,
            currentRoute: Do(E)
        })
    }
    function o() {
        const x = new MutationObserver(S => {
            S.forEach(E => {
                (E.type === "childList" || E.type === "characterData") && r.post("titleChanged", {
                    title: document.title
                })
            }
            )
        }
        )
          , w = document.querySelector("title");
        return r.post("titleChanged", {
            title: document.title
        }),
        w && x.observe(w, {
            childList: !0,
            characterData: !0,
            subtree: !0
        }),
        x
    }
    let c = o();
    function f() {
        c.disconnect(),
        setTimeout( () => {
            c = o()
        }
        , 100)
    }
    const d = window.history.pushState
      , m = window.history.replaceState
      , g = window.history.go
      , p = window.history.back
      , b = window.history.forward;
    return window.history.pushState = function(x, w, S) {
        d.apply(this, arguments),
        s(),
        f()
    }
    ,
    window.history.replaceState = function(x, w, S) {
        m.apply(this, arguments),
        s(),
        f()
    }
    ,
    window.history.go = function(x) {
        g.apply(this, arguments),
        setTimeout( () => {
            s(),
            f()
        }
        , 100)
    }
    ,
    window.history.back = function() {
        p.apply(this, arguments),
        setTimeout( () => {
            s(),
            f()
        }
        , 100)
    }
    ,
    window.history.forward = function() {
        b.apply(this, arguments),
        setTimeout( () => {
            s(),
            f()
        }
        , 100)
    }
    ,
    {
        destroy: () => {
            r.destroy(),
            c.disconnect()
        }
    }
}
var mo = {
    exports: {}
}
  , ie = {};
var om;
function lv() {
    if (om)
        return ie;
    om = 1;
    var r = Symbol.for("react.transitional.element")
      , a = Symbol.for("react.portal")
      , s = Symbol.for("react.fragment")
      , o = Symbol.for("react.strict_mode")
      , c = Symbol.for("react.profiler")
      , f = Symbol.for("react.consumer")
      , d = Symbol.for("react.context")
      , m = Symbol.for("react.forward_ref")
      , g = Symbol.for("react.suspense")
      , p = Symbol.for("react.memo")
      , b = Symbol.for("react.lazy")
      , x = Symbol.for("react.activity")
      , w = Symbol.iterator;
    function S(C) {
        return C === null || typeof C != "object" ? null : (C = w && C[w] || C["@@iterator"],
        typeof C == "function" ? C : null)
    }
    var E = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , T = Object.assign
      , N = {};
    function z(C, q, k) {
        this.props = C,
        this.context = q,
        this.refs = N,
        this.updater = k || E
    }
    z.prototype.isReactComponent = {},
    z.prototype.setState = function(C, q) {
        if (typeof C != "object" && typeof C != "function" && C != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, C, q, "setState")
    }
    ,
    z.prototype.forceUpdate = function(C) {
        this.updater.enqueueForceUpdate(this, C, "forceUpdate")
    }
    ;
    function U() {}
    U.prototype = z.prototype;
    function V(C, q, k) {
        this.props = C,
        this.context = q,
        this.refs = N,
        this.updater = k || E
    }
    var J = V.prototype = new U;
    J.constructor = V,
    T(J, z.prototype),
    J.isPureReactComponent = !0;
    var W = Array.isArray;
    function oe() {}
    var P = {
        H: null,
        A: null,
        T: null,
        S: null
    }
      , pe = Object.prototype.hasOwnProperty;
    function we(C, q, k) {
        var $ = k.ref;
        return {
            $$typeof: r,
            type: C,
            key: q,
            ref: $ !== void 0 ? $ : null,
            props: k
        }
    }
    function Q(C, q) {
        return we(C.type, q, C.props)
    }
    function Z(C) {
        return typeof C == "object" && C !== null && C.$$typeof === r
    }
    function K(C) {
        var q = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + C.replace(/[=:]/g, function(k) {
            return q[k]
        })
    }
    var le = /\/+/g;
    function ce(C, q) {
        return typeof C == "object" && C !== null && C.key != null ? K("" + C.key) : q.toString(36)
    }
    function Ne(C) {
        switch (C.status) {
        case "fulfilled":
            return C.value;
        case "rejected":
            throw C.reason;
        default:
            switch (typeof C.status == "string" ? C.then(oe, oe) : (C.status = "pending",
            C.then(function(q) {
                C.status === "pending" && (C.status = "fulfilled",
                C.value = q)
            }, function(q) {
                C.status === "pending" && (C.status = "rejected",
                C.reason = q)
            })),
            C.status) {
            case "fulfilled":
                return C.value;
            case "rejected":
                throw C.reason
            }
        }
        throw C
    }
    function D(C, q, k, $, re) {
        var fe = typeof C;
        (fe === "undefined" || fe === "boolean") && (C = null);
        var _e = !1;
        if (C === null)
            _e = !0;
        else
            switch (fe) {
            case "bigint":
            case "string":
            case "number":
                _e = !0;
                break;
            case "object":
                switch (C.$$typeof) {
                case r:
                case a:
                    _e = !0;
                    break;
                case b:
                    return _e = C._init,
                    D(_e(C._payload), q, k, $, re)
                }
            }
        if (_e)
            return re = re(C),
            _e = $ === "" ? "." + ce(C, 0) : $,
            W(re) ? (k = "",
            _e != null && (k = _e.replace(le, "$&/") + "/"),
            D(re, q, k, "", function(Zl) {
                return Zl
            })) : re != null && (Z(re) && (re = Q(re, k + (re.key == null || C && C.key === re.key ? "" : ("" + re.key).replace(le, "$&/") + "/") + _e)),
            q.push(re)),
            1;
        _e = 0;
        var nt = $ === "" ? "." : $ + ":";
        if (W(C))
            for (var Be = 0; Be < C.length; Be++)
                $ = C[Be],
                fe = nt + ce($, Be),
                _e += D($, q, k, fe, re);
        else if (Be = S(C),
        typeof Be == "function")
            for (C = Be.call(C),
            Be = 0; !($ = C.next()).done; )
                $ = $.value,
                fe = nt + ce($, Be++),
                _e += D($, q, k, fe, re);
        else if (fe === "object") {
            if (typeof C.then == "function")
                return D(Ne(C), q, k, $, re);
            throw q = String(C),
            Error("Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead.")
        }
        return _e
    }
    function X(C, q, k) {
        if (C == null)
            return C;
        var $ = []
          , re = 0;
        return D(C, $, "", "", function(fe) {
            return q.call(k, fe, re++)
        }),
        $
    }
    function te(C) {
        if (C._status === -1) {
            var q = C._result;
            q = q(),
            q.then(function(k) {
                (C._status === 0 || C._status === -1) && (C._status = 1,
                C._result = k)
            }, function(k) {
                (C._status === 0 || C._status === -1) && (C._status = 2,
                C._result = k)
            }),
            C._status === -1 && (C._status = 0,
            C._result = q)
        }
        if (C._status === 1)
            return C._result.default;
        throw C._result
    }
    var ve = typeof reportError == "function" ? reportError : function(C) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var q = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof C == "object" && C !== null && typeof C.message == "string" ? String(C.message) : String(C),
                error: C
            });
            if (!window.dispatchEvent(q))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", C);
            return
        }
        console.error(C)
    }
      , Ee = {
        map: X,
        forEach: function(C, q, k) {
            X(C, function() {
                q.apply(this, arguments)
            }, k)
        },
        count: function(C) {
            var q = 0;
            return X(C, function() {
                q++
            }),
            q
        },
        toArray: function(C) {
            return X(C, function(q) {
                return q
            }) || []
        },
        only: function(C) {
            if (!Z(C))
                throw Error("React.Children.only expected to receive a single React element child.");
            return C
        }
    };
    return ie.Activity = x,
    ie.Children = Ee,
    ie.Component = z,
    ie.Fragment = s,
    ie.Profiler = c,
    ie.PureComponent = V,
    ie.StrictMode = o,
    ie.Suspense = g,
    ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P,
    ie.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(C) {
            return P.H.useMemoCache(C)
        }
    },
    ie.cache = function(C) {
        return function() {
            return C.apply(null, arguments)
        }
    }
    ,
    ie.cacheSignal = function() {
        return null
    }
    ,
    ie.cloneElement = function(C, q, k) {
        if (C == null)
            throw Error("The argument must be a React element, but you passed " + C + ".");
        var $ = T({}, C.props)
          , re = C.key;
        if (q != null)
            for (fe in q.key !== void 0 && (re = "" + q.key),
            q)
                !pe.call(q, fe) || fe === "key" || fe === "__self" || fe === "__source" || fe === "ref" && q.ref === void 0 || ($[fe] = q[fe]);
        var fe = arguments.length - 2;
        if (fe === 1)
            $.children = k;
        else if (1 < fe) {
            for (var _e = Array(fe), nt = 0; nt < fe; nt++)
                _e[nt] = arguments[nt + 2];
            $.children = _e
        }
        return we(C.type, re, $)
    }
    ,
    ie.createContext = function(C) {
        return C = {
            $$typeof: d,
            _currentValue: C,
            _currentValue2: C,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        C.Provider = C,
        C.Consumer = {
            $$typeof: f,
            _context: C
        },
        C
    }
    ,
    ie.createElement = function(C, q, k) {
        var $, re = {}, fe = null;
        if (q != null)
            for ($ in q.key !== void 0 && (fe = "" + q.key),
            q)
                pe.call(q, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (re[$] = q[$]);
        var _e = arguments.length - 2;
        if (_e === 1)
            re.children = k;
        else if (1 < _e) {
            for (var nt = Array(_e), Be = 0; Be < _e; Be++)
                nt[Be] = arguments[Be + 2];
            re.children = nt
        }
        if (C && C.defaultProps)
            for ($ in _e = C.defaultProps,
            _e)
                re[$] === void 0 && (re[$] = _e[$]);
        return we(C, fe, re)
    }
    ,
    ie.createRef = function() {
        return {
            current: null
        }
    }
    ,
    ie.forwardRef = function(C) {
        return {
            $$typeof: m,
            render: C
        }
    }
    ,
    ie.isValidElement = Z,
    ie.lazy = function(C) {
        return {
            $$typeof: b,
            _payload: {
                _status: -1,
                _result: C
            },
            _init: te
        }
    }
    ,
    ie.memo = function(C, q) {
        return {
            $$typeof: p,
            type: C,
            compare: q === void 0 ? null : q
        }
    }
    ,
    ie.startTransition = function(C) {
        var q = P.T
          , k = {};
        P.T = k;
        try {
            var $ = C()
              , re = P.S;
            re !== null && re(k, $),
            typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(oe, ve)
        } catch (fe) {
            ve(fe)
        } finally {
            q !== null && k.types !== null && (q.types = k.types),
            P.T = q
        }
    }
    ,
    ie.unstable_useCacheRefresh = function() {
        return P.H.useCacheRefresh()
    }
    ,
    ie.use = function(C) {
        return P.H.use(C)
    }
    ,
    ie.useActionState = function(C, q, k) {
        return P.H.useActionState(C, q, k)
    }
    ,
    ie.useCallback = function(C, q) {
        return P.H.useCallback(C, q)
    }
    ,
    ie.useContext = function(C) {
        return P.H.useContext(C)
    }
    ,
    ie.useDebugValue = function() {}
    ,
    ie.useDeferredValue = function(C, q) {
        return P.H.useDeferredValue(C, q)
    }
    ,
    ie.useEffect = function(C, q) {
        return P.H.useEffect(C, q)
    }
    ,
    ie.useEffectEvent = function(C) {
        return P.H.useEffectEvent(C)
    }
    ,
    ie.useId = function() {
        return P.H.useId()
    }
    ,
    ie.useImperativeHandle = function(C, q, k) {
        return P.H.useImperativeHandle(C, q, k)
    }
    ,
    ie.useInsertionEffect = function(C, q) {
        return P.H.useInsertionEffect(C, q)
    }
    ,
    ie.useLayoutEffect = function(C, q) {
        return P.H.useLayoutEffect(C, q)
    }
    ,
    ie.useMemo = function(C, q) {
        return P.H.useMemo(C, q)
    }
    ,
    ie.useOptimistic = function(C, q) {
        return P.H.useOptimistic(C, q)
    }
    ,
    ie.useReducer = function(C, q, k) {
        return P.H.useReducer(C, q, k)
    }
    ,
    ie.useRef = function(C) {
        return P.H.useRef(C)
    }
    ,
    ie.useState = function(C) {
        return P.H.useState(C)
    }
    ,
    ie.useSyncExternalStore = function(C, q, k) {
        return P.H.useSyncExternalStore(C, q, k)
    }
    ,
    ie.useTransition = function() {
        return P.H.useTransition()
    }
    ,
    ie.version = "19.2.4",
    ie
}
var cm;
function Bo() {
    return cm || (cm = 1,
    mo.exports = lv()),
    mo.exports
}
var H = Bo();
const fm = vy(H);
var go = {
    exports: {}
}
  , Ga = {};
var dm;
function av() {
    if (dm)
        return Ga;
    dm = 1;
    var r = Symbol.for("react.transitional.element")
      , a = Symbol.for("react.fragment");
    function s(o, c, f) {
        var d = null;
        if (f !== void 0 && (d = "" + f),
        c.key !== void 0 && (d = "" + c.key),
        "key"in c) {
            f = {};
            for (var m in c)
                m !== "key" && (f[m] = c[m])
        } else
            f = c;
        return c = f.ref,
        {
            $$typeof: r,
            type: o,
            key: d,
            ref: c !== void 0 ? c : null,
            props: f
        }
    }
    return Ga.Fragment = a,
    Ga.jsx = s,
    Ga.jsxs = s,
    Ga
}
var hm;
function iv() {
    return hm || (hm = 1,
    go.exports = av()),
    go.exports
}
var y = iv()
  , po = {
    exports: {}
}
  , Sr = {};
var mm;
function rv() {
    if (mm)
        return Sr;
    mm = 1;
    var r = Symbol.for("react.fragment");
    return Sr.Fragment = r,
    Sr.jsxDEV = void 0,
    Sr
}
var gm;
function sv() {
    return gm || (gm = 1,
    po.exports = rv()),
    po.exports
}
var pm = sv();
class hg {
    static getFiberFromDOMNode(a) {
        if (!a)
            return null;
        const s = Object.keys(a).find(o => o.startsWith("__reactFiber$") || o.startsWith("__reactInternalInstance$"));
        return s ? a[s] : null
    }
}
const mg = new WeakMap
  , gg = new WeakMap
  , ym = new WeakMap
  , yo = new WeakMap
  , vm = new WeakMap
  , xm = new WeakMap
  , vo = (r, a) => {
    try {
        gg.set(r, a);
        const s = hg.getFiberFromDOMNode(r);
        s && mg.set(s, a)
    } catch {}
}
  , wr = (r, a) => {
    if (!r)
        return s => {
            s instanceof HTMLElement && vo(s, a)
        }
        ;
    if (typeof r == "function") {
        let s = yo.get(r);
        s || (s = [],
        yo.set(r, s)),
        s.push(a);
        let o = ym.get(r);
        return o || (o = c => {
            if (c instanceof HTMLElement) {
                const f = yo.get(r);
                if (f && f.length > 0) {
                    const d = f.shift();
                    vo(c, d)
                }
            }
            r(c)
        }
        ,
        ym.set(r, o)),
        o
    }
    if (r && typeof r == "object" && "current"in r) {
        xm.set(r, a);
        let s = vm.get(r);
        return s || (s = o => {
            if (o instanceof HTMLElement) {
                const c = xm.get(r);
                c && vo(o, c)
            }
            r.current = o
        }
        ,
        vm.set(r, s)),
        s
    }
}
;
function uv() {
    const r = fm.createElement
      , a = y.jsx
      , s = y.jsxs
      , o = pm.jsxDEV
      , c = () => {
        const d = new Error;
        return () => d
    }
      , f = d => typeof d == "string";
    fm.createElement = function(d, m, ...g) {
        if (!f(d) && typeof d != "function")
            return r(d, m, ...g);
        const p = c()
          , b = m ? {
            ...m
        } : {}
          , x = wr(b.ref, p);
        return x && (b.ref = x),
        r(d, b, ...g)
    }
    ,
    y.jsx = function(d, m, g) {
        if (!f(d) && typeof d != "function")
            return a(d, m, g);
        const p = c()
          , b = m ? {
            ...m
        } : {}
          , x = wr(b.ref, p);
        return x && (b.ref = x),
        a(d, b, g)
    }
    ,
    y.jsxs = function(d, m, g) {
        if (!f(d) && typeof d != "function")
            return s(d, m, g);
        const p = c()
          , b = m ? {
            ...m
        } : {}
          , x = wr(b.ref, p);
        return x && (b.ref = x),
        s(d, b, g)
    }
    ,
    o && (pm.jsxDEV = function(d, m, g, p, b, x) {
        if (!f(d) && typeof d != "function")
            return o(d, m, g, p, b, x);
        const w = c()
          , S = m ? {
            ...m
        } : {}
          , E = wr(S.ref, w);
        return E && (S.ref = E),
        o(d, S, g, p, b, x)
    }
    )
}
function ov(r) {
    const a = document.querySelector(r);
    if (!a)
        return null;
    const s = a.tagName.toLowerCase()
      , o = gg.get(a);
    if (o)
        return {
            element: a,
            tagName: s,
            debugError: o()
        };
    const c = hg.getFiberFromDOMNode(a);
    if (c) {
        const f = mg.get(c);
        if (f)
            return {
                element: a,
                tagName: s,
                debugError: f()
            }
    }
    return null
}
uv();
function cv() {
    const r = new WeakMap
      , a = new Wa(window.parent);
    return a.on("get-element-source", async ({selector: s}) => {
        const o = ov(s);
        if (!o)
            return null;
        const {element: c, tagName: f, debugError: d} = o;
        if (r.has(c))
            return r.get(c);
        const m = await Xa(d, 10, f);
        if (!m)
            return null;
        const p = {
            ...m.sourceContext.filter(b => !b.file.includes("node_modules"))[0],
            domInfo: {
                tagName: c.tagName,
                textContent: c.textContent.slice(0, 300)
            }
        };
        return r.set(c, p),
        p
    }
    ),
    () => {
        a.destroy()
    }
}
const fv = !0;
console.log("Is preview build:", fv);
async function dv() {
    Xy(),
    ev(),
    ky(),
    nv(),
    cv()
}
dv();
const hv = "phc_V7JMHB0fVJGRu8UHyrsj6pSL1BS76P5zD8qCi7lrTTV"
  , Je = {
    colors: {
        text: "#5D5D5D",
        white: "#FFFFFF",
        border: "rgba(0, 10, 36, 0.08)"
    },
    font: {
        family: '"Geist"',
        weight: "600",
        size: {
            normal: "14px",
            button: "18px"
        },
        lineHeight: "20px"
    },
    button: {
        gradient: "linear-gradient(180deg, #A797FF 0%, #7057FF 100%)"
    },
    shadow: "0px 8px 12px 0px rgba(9, 10, 20, 0.06)",
    zIndex: `${Number.MAX_SAFE_INTEGER}`
}
  , bm = {
    close: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2D303D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>')}`,
    generate: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" fill="none" width="16" height="16" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M4.87 4.94c.227-.71 1.21-.723 1.456-.02l1.177 3.378 3.101 1.013c.708.231.714 1.216.01 1.455l-3.183 1.082-1.105 3.17c-.245.704-1.23.69-1.455-.02l-.989-3.107-3.367-1.203c-.702-.25-.68-1.234.04-1.455l3.282-1.016 1.043-3.277Z" fill="#FFF"/><path fill-rule="evenodd" d="M12.238 1.3c.167-.667 1.1-.667 1.266 0l.388 1.551 1.55.388c.666.166.667 1.1 0 1.266l-1.55.388-.388 1.55c-.167.666-1.1.667-1.266 0l-.388-1.55-1.55-.388c-.667-.166-.667-1.1 0-1.266l1.55-.388.388-1.551Z" fill="#FFF"/></svg>')}`
}

  , Sm = {
    en: {
        prefix: "This Website is Made with",
        suffix: ". You can also get one like this in minutes",
        button: "Get one for FREE"
    },
    zh: {
        prefix: "本网站来自",
        suffix: "你也可以在几分钟内拥有同样的页面",
        button: "立即免费拥有"
    }
}
//   , mv = () => navigator.language?.toLowerCase().startsWith("zh") ?? !1
//   , xo = () => mv() ? Sm.zh : Sm.en
//   , gv = () => window.innerWidth > 768 && !("ontouchstart"in window)
//   , pv = () => {
//     const r = window.location.hostname;
//     return ["readdy.ai", "dev.readdy.ai", "localhost"].some(s => r === s || r.endsWith(`.${s}`))
// }
;
function yv() {
    if (window.posthog)
        return;
    const r = document.createElement("script");
    r.src = Za.posthogCDN,
    r.async = !0,
    r.onload = () => {
        window.posthog?.init(hv, {
            api_host: "https://us.i.posthog.com",
            autocapture: !1,
            capture_pageview: !1,
            capture_pageleave: !1,
            disable_session_recording: !0,
            disable_scroll_properties: !0,
            capture_performance: {
                web_vitals: !1
            },
            rageclick: !1,
            loaded: function(a) {
                a.sessionRecording && a.sessionRecording.stopRecording()
            }
        })
    }
    ,
    document.head.appendChild(r)
}
function wm(r, a) {
    window.posthog?.capture(r, {
        ...a,
        version: 2
    })
}
function Gt(r, a) {
    Object.assign(r.style, a)
}
function bo(r, a="0") {
    Gt(r, {
        color: Je.colors.text,
        fontFamily: Je.font.family,
        fontSize: Je.font.size.normal,
        lineHeight: Je.font.lineHeight,
        fontWeight: Je.font.weight,
        whiteSpace: "nowrap",
        marginRight: a
    })
}
function Er(r, a="row") {
    Gt(r, {
        display: "flex",
        flexDirection: a,
        alignItems: "center",
        justifyContent: "center"
    })
}
// function vv() {
//     if (pv())
//         return;
//     const r = "https://readdy.ai/api/public/user/is_free"
//       , a = "b4b20ff2-ebb8-4f4d-8d96-1630cf50a6ec";
//     async function s(S) {
//         try {
//             return !(await (await fetch(`${r}?projectId=${S}`, {
//                 method: "GET",
//                 headers: {
//                     "Content-Type": "application/json"
//                 }
//             })).json()).data.is_free
//         } catch {
//             return !0
//         }
//     }
//     function o() {
//         document.querySelector('link[rel="icon"]')?.remove();
//         const S = document.createElement("link");
//         S.type = "image/png",
//         S.rel = "icon",
//         S.href = Za.readdyLogo,
//         document.head.appendChild(S);
//         const E = document.createElement("link");
//         E.rel = "stylesheet",
//         E.href = Za.fontStylesheet,
//         document.head.appendChild(E)
//     }
//     function c(S) {
//         wm(S),
//         window.open(Za.readdyLink, "_blank")
//     }
    function f() {
        const S = document.createElement("div");
        S.id = "close-button",
        Gt(S, {
            position: "absolute",
            top: "-12px",
            right: "-12px",
            width: "32px",
            height: "32px",
            backgroundColor: Je.colors.white,
            borderRadius: "50%",
            borderStyle: "solid",
            borderWidth: "1px",
            borderColor: Je.colors.border,
            cursor: "pointer",
            boxShadow: Je.shadow
        }),
        Er(S);
        const E = document.createElement("img");
        return E.src = bm.close,
        Gt(E, {
            width: "24px",
            height: "24px"
        }),
        S.appendChild(E),
        S.addEventListener("click", T => {
            T.stopPropagation(),
            wm("watermark_close_button_click"),
            document.getElementById("watermark")?.remove()
        }
        ),
        S
    }
    function d(S) {
        const E = document.createElement("div");
        E.id = "generate-button",
        Gt(E, {
            padding: S ? "8px 16px" : "10px 20px",
            background: Je.button.gradient,
            borderRadius: "999px",
            border: "none",
            gap: "6px",
            cursor: "pointer",
            marginLeft: S ? "12px" : "0",
            whiteSpace: "nowrap",
            width: S ? "auto" : "100%"
        }),
        Er(E);
        const T = document.createElement("img");
        T.src = bm.generate,
        Gt(T, {
            width: "16px",
            height: "16px",
            flexShrink: "0"
        });
        const N = document.createElement("span");
        return N.textContent = xo().button,
        Gt(N, {
            color: Je.colors.white,
            fontFamily: Je.font.family,
            fontSize: Je.font.size.button,
            fontWeight: Je.font.weight,
            lineHeight: Je.font.lineHeight
        }),
        E.append(T, N),
        E.addEventListener("click", z => {
            z.stopPropagation(),
            c("watermark_create_button_click")
        }
        ),
        E
    }
    function m() {
        const S = document.createElement("img");
        return S.src = Za.watermarkLogo,
        Gt(S, {
            width: "92px",
            height: "auto",
            paddingLeft: "8px",
            flexShrink: "0"
        }),
        S
    }
    function g(S) {
        const E = xo()
          , T = document.createElement("div");
        T.textContent = E.prefix,
        bo(T);
        const N = m()
          , z = document.createElement("div");
        z.textContent = E.suffix,
        bo(z, "12px"),
        S.append(T, N, z, d(!0))
    }
    function p(S, E) {
        const T = document.createElement("div");
        return T.textContent = S,
        bo(T),
        E && Gt(T, E),
        T
    }
    function b(S) {
        const {prefix: E, suffix: T} = xo()
          , [N,z] = T.startsWith(".") ? [".", T.slice(1).trim()] : ["", T]
          , U = document.createElement("div");
        Er(U),
        U.style.marginBottom = "4px",
        U.append(p(E, {
            marginRight: "6px"
        }), m(), ...N ? [p(N)] : []),
        S.append(U, p(z, {
            textAlign: "center",
            marginBottom: "12px"
        }), d(!1))
    }
    function x() {
        const S = gv()
          , E = document.createElement("div");
        return E.id = "watermark",
        Gt(E, {
            zIndex: Je.zIndex,
            position: "fixed",
            bottom: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            width: S ? "fit-content" : "calc(100% - 32px)",
            maxWidth: S ? "none" : "100%",
            backgroundColor: Je.colors.white,
            borderStyle: "solid",
            borderWidth: "1px",
            borderRadius: S ? "999px" : "36px",
            borderColor: Je.colors.border,
            padding: S ? "12px 20px" : "16px",
            boxShadow: Je.shadow,
            cursor: "pointer"
        }),
        Er(E, S ? "row" : "column"),
        E.appendChild(f()),
        S ? g(E) : b(E),
        E.addEventListener("click", T => {
            T.target.closest("#generate-button, #close-button") || c("watermark_create_button_click")
        }
        ),
        E
    }
    function w(S) {
        const E = document.getElementById("watermark");
        !E && !S ? (document.body.appendChild(x()),
        o(),
        yv()) : S && E && E.remove()
    }
    s(a).then(w)
}
vv();
const ae = r => typeof r == "string"
  , Ya = () => {
    let r, a;
    const s = new Promise( (o, c) => {
        r = o,
        a = c
    }
    );
    return s.resolve = r,
    s.reject = a,
    s
}
  , Em = r => r == null ? "" : "" + r
  , xv = (r, a, s) => {
    r.forEach(o => {
        a[o] && (s[o] = a[o])
    }
    )
}
  , bv = /###/g
  , _m = r => r && r.indexOf("###") > -1 ? r.replace(bv, ".") : r
  , Nm = r => !r || ae(r)
  , Ka = (r, a, s) => {
    const o = ae(a) ? a.split(".") : a;
    let c = 0;
    for (; c < o.length - 1; ) {
        if (Nm(r))
            return {};
        const f = _m(o[c]);
        !r[f] && s && (r[f] = new s),
        Object.prototype.hasOwnProperty.call(r, f) ? r = r[f] : r = {},
        ++c
    }
    return Nm(r) ? {} : {
        obj: r,
        k: _m(o[c])
    }
}
  , Cm = (r, a, s) => {
    const {obj: o, k: c} = Ka(r, a, Object);
    if (o !== void 0 || a.length === 1) {
        o[c] = s;
        return
    }
    let f = a[a.length - 1]
      , d = a.slice(0, a.length - 1)
      , m = Ka(r, d, Object);
    for (; m.obj === void 0 && d.length; )
        f = `${d[d.length - 1]}.${f}`,
        d = d.slice(0, d.length - 1),
        m = Ka(r, d, Object),
        m?.obj && typeof m.obj[`${m.k}.${f}`] < "u" && (m.obj = void 0);
    m.obj[`${m.k}.${f}`] = s
}
  , Sv = (r, a, s, o) => {
    const {obj: c, k: f} = Ka(r, a, Object);
    c[f] = c[f] || [],
    c[f].push(s)
}
  , Or = (r, a) => {
    const {obj: s, k: o} = Ka(r, a);
    if (s && Object.prototype.hasOwnProperty.call(s, o))
        return s[o]
}
  , wv = (r, a, s) => {
    const o = Or(r, s);
    return o !== void 0 ? o : Or(a, s)
}
  , pg = (r, a, s) => {
    for (const o in a)
        o !== "__proto__" && o !== "constructor" && (o in r ? ae(r[o]) || r[o]instanceof String || ae(a[o]) || a[o]instanceof String ? s && (r[o] = a[o]) : pg(r[o], a[o], s) : r[o] = a[o]);
    return r
}
  , Gl = r => r.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
var Ev = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
    "/": "&#x2F;"
};
const _v = r => ae(r) ? r.replace(/[&<>"'\/]/g, a => Ev[a]) : r;
class Nv {
    constructor(a) {
        this.capacity = a,
        this.regExpMap = new Map,
        this.regExpQueue = []
    }
    getRegExp(a) {
        const s = this.regExpMap.get(a);
        if (s !== void 0)
            return s;
        const o = new RegExp(a);
        return this.regExpQueue.length === this.capacity && this.regExpMap.delete(this.regExpQueue.shift()),
        this.regExpMap.set(a, o),
        this.regExpQueue.push(a),
        o
    }
}
const Cv = [" ", ",", "?", "!", ";"]
  , jv = new Nv(20)
  , Tv = (r, a, s) => {
    a = a || "",
    s = s || "";
    const o = Cv.filter(d => a.indexOf(d) < 0 && s.indexOf(d) < 0);
    if (o.length === 0)
        return !0;
    const c = jv.getRegExp(`(${o.map(d => d === "?" ? "\\?" : d).join("|")})`);
    let f = !c.test(r);
    if (!f) {
        const d = r.indexOf(s);
        d > 0 && !c.test(r.substring(0, d)) && (f = !0)
    }
    return f
}
  , Ro = (r, a, s=".") => {
    if (!r)
        return;
    if (r[a])
        return Object.prototype.hasOwnProperty.call(r, a) ? r[a] : void 0;
    const o = a.split(s);
    let c = r;
    for (let f = 0; f < o.length; ) {
        if (!c || typeof c != "object")
            return;
        let d, m = "";
        for (let g = f; g < o.length; ++g)
            if (g !== f && (m += s),
            m += o[g],
            d = c[m],
            d !== void 0) {
                if (["string", "number", "boolean"].indexOf(typeof d) > -1 && g < o.length - 1)
                    continue;
                f += g - f + 1;
                break
            }
        c = d
    }
    return c
}
  , Ja = r => r?.replace("_", "-")
  , Ov = {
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
    output(r, a) {
        console?.[r]?.apply?.(console, a)
    }
};
class Ar {
    constructor(a, s={}) {
        this.init(a, s)
    }
    init(a, s={}) {
        this.prefix = s.prefix || "i18next:",
        this.logger = a || Ov,
        this.options = s,
        this.debug = s.debug
    }
    log(...a) {
        return this.forward(a, "log", "", !0)
    }
    warn(...a) {
        return this.forward(a, "warn", "", !0)
    }
    error(...a) {
        return this.forward(a, "error", "")
    }
    deprecate(...a) {
        return this.forward(a, "warn", "WARNING DEPRECATED: ", !0)
    }
    forward(a, s, o, c) {
        return c && !this.debug ? null : (ae(a[0]) && (a[0] = `${o}${this.prefix} ${a[0]}`),
        this.logger[s](a))
    }
    create(a) {
        return new Ar(this.logger,{
            prefix: `${this.prefix}:${a}:`,
            ...this.options
        })
    }
    clone(a) {
        return a = a || this.options,
        a.prefix = a.prefix || this.prefix,
        new Ar(this.logger,a)
    }
}
var Yt = new Ar;
class Lr {
    constructor() {
        this.observers = {}
    }
    on(a, s) {
        return a.split(" ").forEach(o => {
            this.observers[o] || (this.observers[o] = new Map);
            const c = this.observers[o].get(s) || 0;
            this.observers[o].set(s, c + 1)
        }
        ),
        this
    }
    off(a, s) {
        if (this.observers[a]) {
            if (!s) {
                delete this.observers[a];
                return
            }
            this.observers[a].delete(s)
        }
    }
    emit(a, ...s) {
        this.observers[a] && Array.from(this.observers[a].entries()).forEach( ([c,f]) => {
            for (let d = 0; d < f; d++)
                c(...s)
        }
        ),
        this.observers["*"] && Array.from(this.observers["*"].entries()).forEach( ([c,f]) => {
            for (let d = 0; d < f; d++)
                c.apply(c, [a, ...s])
        }
        )
    }
}
class jm extends Lr {
    constructor(a, s={
        ns: ["translation"],
        defaultNS: "translation"
    }) {
        super(),
        this.data = a || {},
        this.options = s,
        this.options.keySeparator === void 0 && (this.options.keySeparator = "."),
        this.options.ignoreJSONStructure === void 0 && (this.options.ignoreJSONStructure = !0)
    }
    addNamespaces(a) {
        this.options.ns.indexOf(a) < 0 && this.options.ns.push(a)
    }
    removeNamespaces(a) {
        const s = this.options.ns.indexOf(a);
        s > -1 && this.options.ns.splice(s, 1)
    }
    getResource(a, s, o, c={}) {
        const f = c.keySeparator !== void 0 ? c.keySeparator : this.options.keySeparator
          , d = c.ignoreJSONStructure !== void 0 ? c.ignoreJSONStructure : this.options.ignoreJSONStructure;
        let m;
        a.indexOf(".") > -1 ? m = a.split(".") : (m = [a, s],
        o && (Array.isArray(o) ? m.push(...o) : ae(o) && f ? m.push(...o.split(f)) : m.push(o)));
        const g = Or(this.data, m);
        return !g && !s && !o && a.indexOf(".") > -1 && (a = m[0],
        s = m[1],
        o = m.slice(2).join(".")),
        g || !d || !ae(o) ? g : Ro(this.data?.[a]?.[s], o, f)
    }
    addResource(a, s, o, c, f={
        silent: !1
    }) {
        const d = f.keySeparator !== void 0 ? f.keySeparator : this.options.keySeparator;
        let m = [a, s];
        o && (m = m.concat(d ? o.split(d) : o)),
        a.indexOf(".") > -1 && (m = a.split("."),
        c = s,
        s = m[1]),
        this.addNamespaces(s),
        Cm(this.data, m, c),
        f.silent || this.emit("added", a, s, o, c)
    }
    addResources(a, s, o, c={
        silent: !1
    }) {
        for (const f in o)
            (ae(o[f]) || Array.isArray(o[f])) && this.addResource(a, s, f, o[f], {
                silent: !0
            });
        c.silent || this.emit("added", a, s, o)
    }
    addResourceBundle(a, s, o, c, f, d={
        silent: !1,
        skipCopy: !1
    }) {
        let m = [a, s];
        a.indexOf(".") > -1 && (m = a.split("."),
        c = o,
        o = s,
        s = m[1]),
        this.addNamespaces(s);
        let g = Or(this.data, m) || {};
        d.skipCopy || (o = JSON.parse(JSON.stringify(o))),
        c ? pg(g, o, f) : g = {
            ...g,
            ...o
        },
        Cm(this.data, m, g),
        d.silent || this.emit("added", a, s, o)
    }
    removeResourceBundle(a, s) {
        this.hasResourceBundle(a, s) && delete this.data[a][s],
        this.removeNamespaces(s),
        this.emit("removed", a, s)
    }
    hasResourceBundle(a, s) {
        return this.getResource(a, s) !== void 0
    }
    getResourceBundle(a, s) {
        return s || (s = this.options.defaultNS),
        this.getResource(a, s)
    }
    getDataByLanguage(a) {
        return this.data[a]
    }
    hasLanguageSomeTranslations(a) {
        const s = this.getDataByLanguage(a);
        return !!(s && Object.keys(s) || []).find(c => s[c] && Object.keys(s[c]).length > 0)
    }
    toJSON() {
        return this.data
    }
}
var yg = {
    processors: {},
    addPostProcessor(r) {
        this.processors[r.name] = r
    },
    handle(r, a, s, o, c) {
        return r.forEach(f => {
            a = this.processors[f]?.process(a, s, o, c) ?? a
        }
        ),
        a
    }
};
const vg = Symbol("i18next/PATH_KEY");
function Av() {
    const r = []
      , a = Object.create(null);
    let s;
    return a.get = (o, c) => (s?.revoke?.(),
    c === vg ? r : (r.push(c),
    s = Proxy.revocable(o, a),
    s.proxy)),
    Proxy.revocable(Object.create(null), a).proxy
}
function Mo(r, a) {
    const {[vg]: s} = r(Av());
    return s.join(a?.keySeparator ?? ".")
}
const Tm = {}
  , Om = r => !ae(r) && typeof r != "boolean" && typeof r != "number";
class Rr extends Lr {
    constructor(a, s={}) {
        super(),
        xv(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], a, this),
        this.options = s,
        this.options.keySeparator === void 0 && (this.options.keySeparator = "."),
        this.logger = Yt.create("translator")
    }
    changeLanguage(a) {
        a && (this.language = a)
    }
    exists(a, s={
        interpolation: {}
    }) {
        const o = {
            ...s
        };
        return a == null ? !1 : this.resolve(a, o)?.res !== void 0
    }
    extractFromKey(a, s) {
        let o = s.nsSeparator !== void 0 ? s.nsSeparator : this.options.nsSeparator;
        o === void 0 && (o = ":");
        const c = s.keySeparator !== void 0 ? s.keySeparator : this.options.keySeparator;
        let f = s.ns || this.options.defaultNS || [];
        const d = o && a.indexOf(o) > -1
          , m = !this.options.userDefinedKeySeparator && !s.keySeparator && !this.options.userDefinedNsSeparator && !s.nsSeparator && !Tv(a, o, c);
        if (d && !m) {
            const g = a.match(this.interpolator.nestingRegexp);
            if (g && g.length > 0)
                return {
                    key: a,
                    namespaces: ae(f) ? [f] : f
                };
            const p = a.split(o);
            (o !== c || o === c && this.options.ns.indexOf(p[0]) > -1) && (f = p.shift()),
            a = p.join(c)
        }
        return {
            key: a,
            namespaces: ae(f) ? [f] : f
        }
    }
    translate(a, s, o) {
        let c = typeof s == "object" ? {
            ...s
        } : s;
        if (typeof c != "object" && this.options.overloadTranslationOptionHandler && (c = this.options.overloadTranslationOptionHandler(arguments)),
        typeof options == "object" && (c = {
            ...c
        }),
        c || (c = {}),
        a == null)
            return "";
        typeof a == "function" && (a = Mo(a, c)),
        Array.isArray(a) || (a = [String(a)]);
        const f = c.returnDetails !== void 0 ? c.returnDetails : this.options.returnDetails
          , d = c.keySeparator !== void 0 ? c.keySeparator : this.options.keySeparator
          , {key: m, namespaces: g} = this.extractFromKey(a[a.length - 1], c)
          , p = g[g.length - 1];
        let b = c.nsSeparator !== void 0 ? c.nsSeparator : this.options.nsSeparator;
        b === void 0 && (b = ":");
        const x = c.lng || this.language
          , w = c.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
        if (x?.toLowerCase() === "cimode")
            return w ? f ? {
                res: `${p}${b}${m}`,
                usedKey: m,
                exactUsedKey: m,
                usedLng: x,
                usedNS: p,
                usedParams: this.getUsedParamsDetails(c)
            } : `${p}${b}${m}` : f ? {
                res: m,
                usedKey: m,
                exactUsedKey: m,
                usedLng: x,
                usedNS: p,
                usedParams: this.getUsedParamsDetails(c)
            } : m;
        const S = this.resolve(a, c);
        let E = S?.res;
        const T = S?.usedKey || m
          , N = S?.exactUsedKey || m
          , z = ["[object Number]", "[object Function]", "[object RegExp]"]
          , U = c.joinArrays !== void 0 ? c.joinArrays : this.options.joinArrays
          , V = !this.i18nFormat || this.i18nFormat.handleAsObject
          , J = c.count !== void 0 && !ae(c.count)
          , W = Rr.hasDefaultValue(c)
          , oe = J ? this.pluralResolver.getSuffix(x, c.count, c) : ""
          , P = c.ordinal && J ? this.pluralResolver.getSuffix(x, c.count, {
            ordinal: !1
        }) : ""
          , pe = J && !c.ordinal && c.count === 0
          , we = pe && c[`defaultValue${this.options.pluralSeparator}zero`] || c[`defaultValue${oe}`] || c[`defaultValue${P}`] || c.defaultValue;
        let Q = E;
        V && !E && W && (Q = we);
        const Z = Om(Q)
          , K = Object.prototype.toString.apply(Q);
        if (V && Q && Z && z.indexOf(K) < 0 && !(ae(U) && Array.isArray(Q))) {
            if (!c.returnObjects && !this.options.returnObjects) {
                this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
                const le = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(T, Q, {
                    ...c,
                    ns: g
                }) : `key '${m} (${this.language})' returned an object instead of string.`;
                return f ? (S.res = le,
                S.usedParams = this.getUsedParamsDetails(c),
                S) : le
            }
            if (d) {
                const le = Array.isArray(Q)
                  , ce = le ? [] : {}
                  , Ne = le ? N : T;
                for (const D in Q)
                    if (Object.prototype.hasOwnProperty.call(Q, D)) {
                        const X = `${Ne}${d}${D}`;
                        W && !E ? ce[D] = this.translate(X, {
                            ...c,
                            defaultValue: Om(we) ? we[D] : void 0,
                            joinArrays: !1,
                            ns: g
                        }) : ce[D] = this.translate(X, {
                            ...c,
                            joinArrays: !1,
                            ns: g
                        }),
                        ce[D] === X && (ce[D] = Q[D])
                    }
                E = ce
            }
        } else if (V && ae(U) && Array.isArray(E))
            E = E.join(U),
            E && (E = this.extendTranslation(E, a, c, o));
        else {
            let le = !1
              , ce = !1;
            !this.isValidLookup(E) && W && (le = !0,
            E = we),
            this.isValidLookup(E) || (ce = !0,
            E = m);
            const D = (c.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && ce ? void 0 : E
              , X = W && we !== E && this.options.updateMissing;
            if (ce || le || X) {
                if (this.logger.log(X ? "updateKey" : "missingKey", x, p, m, X ? we : E),
                d) {
                    const C = this.resolve(m, {
                        ...c,
                        keySeparator: !1
                    });
                    C && C.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")
                }
                let te = [];
                const ve = this.languageUtils.getFallbackCodes(this.options.fallbackLng, c.lng || this.language);
                if (this.options.saveMissingTo === "fallback" && ve && ve[0])
                    for (let C = 0; C < ve.length; C++)
                        te.push(ve[C]);
                else
                    this.options.saveMissingTo === "all" ? te = this.languageUtils.toResolveHierarchy(c.lng || this.language) : te.push(c.lng || this.language);
                const Ee = (C, q, k) => {
                    const $ = W && k !== E ? k : D;
                    this.options.missingKeyHandler ? this.options.missingKeyHandler(C, p, q, $, X, c) : this.backendConnector?.saveMissing && this.backendConnector.saveMissing(C, p, q, $, X, c),
                    this.emit("missingKey", C, p, q, E)
                }
                ;
                this.options.saveMissing && (this.options.saveMissingPlurals && J ? te.forEach(C => {
                    const q = this.pluralResolver.getSuffixes(C, c);
                    pe && c[`defaultValue${this.options.pluralSeparator}zero`] && q.indexOf(`${this.options.pluralSeparator}zero`) < 0 && q.push(`${this.options.pluralSeparator}zero`),
                    q.forEach(k => {
                        Ee([C], m + k, c[`defaultValue${k}`] || we)
                    }
                    )
                }
                ) : Ee(te, m, we))
            }
            E = this.extendTranslation(E, a, c, S, o),
            ce && E === m && this.options.appendNamespaceToMissingKey && (E = `${p}${b}${m}`),
            (ce || le) && this.options.parseMissingKeyHandler && (E = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${p}${b}${m}` : m, le ? E : void 0, c))
        }
        return f ? (S.res = E,
        S.usedParams = this.getUsedParamsDetails(c),
        S) : E
    }
    extendTranslation(a, s, o, c, f) {
        if (this.i18nFormat?.parse)
            a = this.i18nFormat.parse(a, {
                ...this.options.interpolation.defaultVariables,
                ...o
            }, o.lng || this.language || c.usedLng, c.usedNS, c.usedKey, {
                resolved: c
            });
        else if (!o.skipInterpolation) {
            o.interpolation && this.interpolator.init({
                ...o,
                interpolation: {
                    ...this.options.interpolation,
                    ...o.interpolation
                }
            });
            const g = ae(a) && (o?.interpolation?.skipOnVariables !== void 0 ? o.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
            let p;
            if (g) {
                const x = a.match(this.interpolator.nestingRegexp);
                p = x && x.length
            }
            let b = o.replace && !ae(o.replace) ? o.replace : o;
            if (this.options.interpolation.defaultVariables && (b = {
                ...this.options.interpolation.defaultVariables,
                ...b
            }),
            a = this.interpolator.interpolate(a, b, o.lng || this.language || c.usedLng, o),
            g) {
                const x = a.match(this.interpolator.nestingRegexp)
                  , w = x && x.length;
                p < w && (o.nest = !1)
            }
            !o.lng && c && c.res && (o.lng = this.language || c.usedLng),
            o.nest !== !1 && (a = this.interpolator.nest(a, (...x) => f?.[0] === x[0] && !o.context ? (this.logger.warn(`It seems you are nesting recursively key: ${x[0]} in key: ${s[0]}`),
            null) : this.translate(...x, s), o)),
            o.interpolation && this.interpolator.reset()
        }
        const d = o.postProcess || this.options.postProcess
          , m = ae(d) ? [d] : d;
        return a != null && m?.length && o.applyPostProcessor !== !1 && (a = yg.handle(m, a, s, this.options && this.options.postProcessPassResolved ? {
            i18nResolved: {
                ...c,
                usedParams: this.getUsedParamsDetails(o)
            },
            ...o
        } : o, this)),
        a
    }
    resolve(a, s={}) {
        let o, c, f, d, m;
        return ae(a) && (a = [a]),
        a.forEach(g => {
            if (this.isValidLookup(o))
                return;
            const p = this.extractFromKey(g, s)
              , b = p.key;
            c = b;
            let x = p.namespaces;
            this.options.fallbackNS && (x = x.concat(this.options.fallbackNS));
            const w = s.count !== void 0 && !ae(s.count)
              , S = w && !s.ordinal && s.count === 0
              , E = s.context !== void 0 && (ae(s.context) || typeof s.context == "number") && s.context !== ""
              , T = s.lngs ? s.lngs : this.languageUtils.toResolveHierarchy(s.lng || this.language, s.fallbackLng);
            x.forEach(N => {
                this.isValidLookup(o) || (m = N,
                !Tm[`${T[0]}-${N}`] && this.utils?.hasLoadedNamespace && !this.utils?.hasLoadedNamespace(m) && (Tm[`${T[0]}-${N}`] = !0,
                this.logger.warn(`key "${c}" for languages "${T.join(", ")}" won't get resolved as namespace "${m}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),
                T.forEach(z => {
                    if (this.isValidLookup(o))
                        return;
                    d = z;
                    const U = [b];
                    if (this.i18nFormat?.addLookupKeys)
                        this.i18nFormat.addLookupKeys(U, b, z, N, s);
                    else {
                        let J;
                        w && (J = this.pluralResolver.getSuffix(z, s.count, s));
                        const W = `${this.options.pluralSeparator}zero`
                          , oe = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
                        if (w && (s.ordinal && J.indexOf(oe) === 0 && U.push(b + J.replace(oe, this.options.pluralSeparator)),
                        U.push(b + J),
                        S && U.push(b + W)),
                        E) {
                            const P = `${b}${this.options.contextSeparator || "_"}${s.context}`;
                            U.push(P),
                            w && (s.ordinal && J.indexOf(oe) === 0 && U.push(P + J.replace(oe, this.options.pluralSeparator)),
                            U.push(P + J),
                            S && U.push(P + W))
                        }
                    }
                    let V;
                    for (; V = U.pop(); )
                        this.isValidLookup(o) || (f = V,
                        o = this.getResource(z, N, V, s))
                }
                ))
            }
            )
        }
        ),
        {
            res: o,
            usedKey: c,
            exactUsedKey: f,
            usedLng: d,
            usedNS: m
        }
    }
    isValidLookup(a) {
        return a !== void 0 && !(!this.options.returnNull && a === null) && !(!this.options.returnEmptyString && a === "")
    }
    getResource(a, s, o, c={}) {
        return this.i18nFormat?.getResource ? this.i18nFormat.getResource(a, s, o, c) : this.resourceStore.getResource(a, s, o, c)
    }
    getUsedParamsDetails(a={}) {
        const s = ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"]
          , o = a.replace && !ae(a.replace);
        let c = o ? a.replace : a;
        if (o && typeof a.count < "u" && (c.count = a.count),
        this.options.interpolation.defaultVariables && (c = {
            ...this.options.interpolation.defaultVariables,
            ...c
        }),
        !o) {
            c = {
                ...c
            };
            for (const f of s)
                delete c[f]
        }
        return c
    }
    static hasDefaultValue(a) {
        const s = "defaultValue";
        for (const o in a)
            if (Object.prototype.hasOwnProperty.call(a, o) && s === o.substring(0, s.length) && a[o] !== void 0)
                return !0;
        return !1
    }
}
class Am {
    constructor(a) {
        this.options = a,
        this.supportedLngs = this.options.supportedLngs || !1,
        this.logger = Yt.create("languageUtils")
    }
    getScriptPartFromCode(a) {
        if (a = Ja(a),
        !a || a.indexOf("-") < 0)
            return null;
        const s = a.split("-");
        return s.length === 2 || (s.pop(),
        s[s.length - 1].toLowerCase() === "x") ? null : this.formatLanguageCode(s.join("-"))
    }
    getLanguagePartFromCode(a) {
        if (a = Ja(a),
        !a || a.indexOf("-") < 0)
            return a;
        const s = a.split("-");
        return this.formatLanguageCode(s[0])
    }
    formatLanguageCode(a) {
        if (ae(a) && a.indexOf("-") > -1) {
            let s;
            try {
                s = Intl.getCanonicalLocales(a)[0]
            } catch {}
            return s && this.options.lowerCaseLng && (s = s.toLowerCase()),
            s || (this.options.lowerCaseLng ? a.toLowerCase() : a)
        }
        return this.options.cleanCode || this.options.lowerCaseLng ? a.toLowerCase() : a
    }
    isSupportedCode(a) {
        return (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) && (a = this.getLanguagePartFromCode(a)),
        !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.indexOf(a) > -1
    }
    getBestMatchFromCodes(a) {
        if (!a)
            return null;
        let s;
        return a.forEach(o => {
            if (s)
                return;
            const c = this.formatLanguageCode(o);
            (!this.options.supportedLngs || this.isSupportedCode(c)) && (s = c)
        }
        ),
        !s && this.options.supportedLngs && a.forEach(o => {
            if (s)
                return;
            const c = this.getScriptPartFromCode(o);
            if (this.isSupportedCode(c))
                return s = c;
            const f = this.getLanguagePartFromCode(o);
            if (this.isSupportedCode(f))
                return s = f;
            s = this.options.supportedLngs.find(d => {
                if (d === f)
                    return d;
                if (!(d.indexOf("-") < 0 && f.indexOf("-") < 0) && (d.indexOf("-") > 0 && f.indexOf("-") < 0 && d.substring(0, d.indexOf("-")) === f || d.indexOf(f) === 0 && f.length > 1))
                    return d
            }
            )
        }
        ),
        s || (s = this.getFallbackCodes(this.options.fallbackLng)[0]),
        s
    }
    getFallbackCodes(a, s) {
        if (!a)
            return [];
        if (typeof a == "function" && (a = a(s)),
        ae(a) && (a = [a]),
        Array.isArray(a))
            return a;
        if (!s)
            return a.default || [];
        let o = a[s];
        return o || (o = a[this.getScriptPartFromCode(s)]),
        o || (o = a[this.formatLanguageCode(s)]),
        o || (o = a[this.getLanguagePartFromCode(s)]),
        o || (o = a.default),
        o || []
    }
    toResolveHierarchy(a, s) {
        const o = this.getFallbackCodes((s === !1 ? [] : s) || this.options.fallbackLng || [], a)
          , c = []
          , f = d => {
            d && (this.isSupportedCode(d) ? c.push(d) : this.logger.warn(`rejecting language code not found in supportedLngs: ${d}`))
        }
        ;
        return ae(a) && (a.indexOf("-") > -1 || a.indexOf("_") > -1) ? (this.options.load !== "languageOnly" && f(this.formatLanguageCode(a)),
        this.options.load !== "languageOnly" && this.options.load !== "currentOnly" && f(this.getScriptPartFromCode(a)),
        this.options.load !== "currentOnly" && f(this.getLanguagePartFromCode(a))) : ae(a) && f(this.formatLanguageCode(a)),
        o.forEach(d => {
            c.indexOf(d) < 0 && f(this.formatLanguageCode(d))
        }
        ),
        c
    }
}
const Rm = {
    zero: 0,
    one: 1,
    two: 2,
    few: 3,
    many: 4,
    other: 5
}
  , Mm = {
    select: r => r === 1 ? "one" : "other",
    resolvedOptions: () => ({
        pluralCategories: ["one", "other"]
    })
};
class Rv {
    constructor(a, s={}) {
        this.languageUtils = a,
        this.options = s,
        this.logger = Yt.create("pluralResolver"),
        this.pluralRulesCache = {}
    }
    addRule(a, s) {
        this.rules[a] = s
    }
    clearCache() {
        this.pluralRulesCache = {}
    }
    getRule(a, s={}) {
        const o = Ja(a === "dev" ? "en" : a)
          , c = s.ordinal ? "ordinal" : "cardinal"
          , f = JSON.stringify({
            cleanedCode: o,
            type: c
        });
        if (f in this.pluralRulesCache)
            return this.pluralRulesCache[f];
        let d;
        try {
            d = new Intl.PluralRules(o,{
                type: c
            })
        } catch {
            if (!Intl)
                return this.logger.error("No Intl support, please use an Intl polyfill!"),
                Mm;
            if (!a.match(/-|_/))
                return Mm;
            const g = this.languageUtils.getLanguagePartFromCode(a);
            d = this.getRule(g, s)
        }
        return this.pluralRulesCache[f] = d,
        d
    }
    needsPlural(a, s={}) {
        let o = this.getRule(a, s);
        return o || (o = this.getRule("dev", s)),
        o?.resolvedOptions().pluralCategories.length > 1
    }
    getPluralFormsOfKey(a, s, o={}) {
        return this.getSuffixes(a, o).map(c => `${s}${c}`)
    }
    getSuffixes(a, s={}) {
        let o = this.getRule(a, s);
        return o || (o = this.getRule("dev", s)),
        o ? o.resolvedOptions().pluralCategories.sort( (c, f) => Rm[c] - Rm[f]).map(c => `${this.options.prepend}${s.ordinal ? `ordinal${this.options.prepend}` : ""}${c}`) : []
    }
    getSuffix(a, s, o={}) {
        const c = this.getRule(a, o);
        return c ? `${this.options.prepend}${o.ordinal ? `ordinal${this.options.prepend}` : ""}${c.select(s)}` : (this.logger.warn(`no plural rule found for: ${a}`),
        this.getSuffix("dev", s, o))
    }
}
const zm = (r, a, s, o=".", c=!0) => {
    let f = wv(r, a, s);
    return !f && c && ae(s) && (f = Ro(r, s, o),
    f === void 0 && (f = Ro(a, s, o))),
    f
}
  , So = r => r.replace(/\$/g, "$$$$");
class Mv {
    constructor(a={}) {
        this.logger = Yt.create("interpolator"),
        this.options = a,
        this.format = a?.interpolation?.format || (s => s),
        this.init(a)
    }
    init(a={}) {
        a.interpolation || (a.interpolation = {
            escapeValue: !0
        });
        const {escape: s, escapeValue: o, useRawValueToEscape: c, prefix: f, prefixEscaped: d, suffix: m, suffixEscaped: g, formatSeparator: p, unescapeSuffix: b, unescapePrefix: x, nestingPrefix: w, nestingPrefixEscaped: S, nestingSuffix: E, nestingSuffixEscaped: T, nestingOptionsSeparator: N, maxReplaces: z, alwaysFormat: U} = a.interpolation;
        this.escape = s !== void 0 ? s : _v,
        this.escapeValue = o !== void 0 ? o : !0,
        this.useRawValueToEscape = c !== void 0 ? c : !1,
        this.prefix = f ? Gl(f) : d || "{{",
        this.suffix = m ? Gl(m) : g || "}}",
        this.formatSeparator = p || ",",
        this.unescapePrefix = b ? "" : x || "-",
        this.unescapeSuffix = this.unescapePrefix ? "" : b || "",
        this.nestingPrefix = w ? Gl(w) : S || Gl("$t("),
        this.nestingSuffix = E ? Gl(E) : T || Gl(")"),
        this.nestingOptionsSeparator = N || ",",
        this.maxReplaces = z || 1e3,
        this.alwaysFormat = U !== void 0 ? U : !1,
        this.resetRegExp()
    }
    reset() {
        this.options && this.init(this.options)
    }
    resetRegExp() {
        const a = (s, o) => s?.source === o ? (s.lastIndex = 0,
        s) : new RegExp(o,"g");
        this.regexp = a(this.regexp, `${this.prefix}(.+?)${this.suffix}`),
        this.regexpUnescape = a(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),
        this.nestingRegexp = a(this.nestingRegexp, `${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)
    }
    interpolate(a, s, o, c) {
        let f, d, m;
        const g = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {}
          , p = S => {
            if (S.indexOf(this.formatSeparator) < 0) {
                const z = zm(s, g, S, this.options.keySeparator, this.options.ignoreJSONStructure);
                return this.alwaysFormat ? this.format(z, void 0, o, {
                    ...c,
                    ...s,
                    interpolationkey: S
                }) : z
            }
            const E = S.split(this.formatSeparator)
              , T = E.shift().trim()
              , N = E.join(this.formatSeparator).trim();
            return this.format(zm(s, g, T, this.options.keySeparator, this.options.ignoreJSONStructure), N, o, {
                ...c,
                ...s,
                interpolationkey: T
            })
        }
        ;
        this.resetRegExp();
        const b = c?.missingInterpolationHandler || this.options.missingInterpolationHandler
          , x = c?.interpolation?.skipOnVariables !== void 0 ? c.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
        return [{
            regex: this.regexpUnescape,
            safeValue: S => So(S)
        }, {
            regex: this.regexp,
            safeValue: S => this.escapeValue ? So(this.escape(S)) : So(S)
        }].forEach(S => {
            for (m = 0; f = S.regex.exec(a); ) {
                const E = f[1].trim();
                if (d = p(E),
                d === void 0)
                    if (typeof b == "function") {
                        const N = b(a, f, c);
                        d = ae(N) ? N : ""
                    } else if (c && Object.prototype.hasOwnProperty.call(c, E))
                        d = "";
                    else if (x) {
                        d = f[0];
                        continue
                    } else
                        this.logger.warn(`missed to pass in variable ${E} for interpolating ${a}`),
                        d = "";
                else
                    !ae(d) && !this.useRawValueToEscape && (d = Em(d));
                const T = S.safeValue(d);
                if (a = a.replace(f[0], T),
                x ? (S.regex.lastIndex += d.length,
                S.regex.lastIndex -= f[0].length) : S.regex.lastIndex = 0,
                m++,
                m >= this.maxReplaces)
                    break
            }
        }
        ),
        a
    }
    nest(a, s, o={}) {
        let c, f, d;
        const m = (g, p) => {
            const b = this.nestingOptionsSeparator;
            if (g.indexOf(b) < 0)
                return g;
            const x = g.split(new RegExp(`${b}[ ]*{`));
            let w = `{${x[1]}`;
            g = x[0],
            w = this.interpolate(w, d);
            const S = w.match(/'/g)
              , E = w.match(/"/g);
            ((S?.length ?? 0) % 2 === 0 && !E || E.length % 2 !== 0) && (w = w.replace(/'/g, '"'));
            try {
                d = JSON.parse(w),
                p && (d = {
                    ...p,
                    ...d
                })
            } catch (T) {
                return this.logger.warn(`failed parsing options string in nesting for key ${g}`, T),
                `${g}${b}${w}`
            }
            return d.defaultValue && d.defaultValue.indexOf(this.prefix) > -1 && delete d.defaultValue,
            g
        }
        ;
        for (; c = this.nestingRegexp.exec(a); ) {
            let g = [];
            d = {
                ...o
            },
            d = d.replace && !ae(d.replace) ? d.replace : d,
            d.applyPostProcessor = !1,
            delete d.defaultValue;
            const p = /{.*}/.test(c[1]) ? c[1].lastIndexOf("}") + 1 : c[1].indexOf(this.formatSeparator);
            if (p !== -1 && (g = c[1].slice(p).split(this.formatSeparator).map(b => b.trim()).filter(Boolean),
            c[1] = c[1].slice(0, p)),
            f = s(m.call(this, c[1].trim(), d), d),
            f && c[0] === a && !ae(f))
                return f;
            ae(f) || (f = Em(f)),
            f || (this.logger.warn(`missed to resolve ${c[1]} for nesting ${a}`),
            f = ""),
            g.length && (f = g.reduce( (b, x) => this.format(b, x, o.lng, {
                ...o,
                interpolationkey: c[1].trim()
            }), f.trim())),
            a = a.replace(c[0], f),
            this.regexp.lastIndex = 0
        }
        return a
    }
}
const zv = r => {
    let a = r.toLowerCase().trim();
    const s = {};
    if (r.indexOf("(") > -1) {
        const o = r.split("(");
        a = o[0].toLowerCase().trim();
        const c = o[1].substring(0, o[1].length - 1);
        a === "currency" && c.indexOf(":") < 0 ? s.currency || (s.currency = c.trim()) : a === "relativetime" && c.indexOf(":") < 0 ? s.range || (s.range = c.trim()) : c.split(";").forEach(d => {
            if (d) {
                const [m,...g] = d.split(":")
                  , p = g.join(":").trim().replace(/^'+|'+$/g, "")
                  , b = m.trim();
                s[b] || (s[b] = p),
                p === "false" && (s[b] = !1),
                p === "true" && (s[b] = !0),
                isNaN(p) || (s[b] = parseInt(p, 10))
            }
        }
        )
    }
    return {
        formatName: a,
        formatOptions: s
    }
}
  , Lm = r => {
    const a = {};
    return (s, o, c) => {
        let f = c;
        c && c.interpolationkey && c.formatParams && c.formatParams[c.interpolationkey] && c[c.interpolationkey] && (f = {
            ...f,
            [c.interpolationkey]: void 0
        });
        const d = o + JSON.stringify(f);
        let m = a[d];
        return m || (m = r(Ja(o), c),
        a[d] = m),
        m(s)
    }
}
  , Lv = r => (a, s, o) => r(Ja(s), o)(a);
class Dv {
    constructor(a={}) {
        this.logger = Yt.create("formatter"),
        this.options = a,
        this.init(a)
    }
    init(a, s={
        interpolation: {}
    }) {
        this.formatSeparator = s.interpolation.formatSeparator || ",";
        const o = s.cacheInBuiltFormats ? Lm : Lv;
        this.formats = {
            number: o( (c, f) => {
                const d = new Intl.NumberFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            ),
            currency: o( (c, f) => {
                const d = new Intl.NumberFormat(c,{
                    ...f,
                    style: "currency"
                });
                return m => d.format(m)
            }
            ),
            datetime: o( (c, f) => {
                const d = new Intl.DateTimeFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            ),
            relativetime: o( (c, f) => {
                const d = new Intl.RelativeTimeFormat(c,{
                    ...f
                });
                return m => d.format(m, f.range || "day")
            }
            ),
            list: o( (c, f) => {
                const d = new Intl.ListFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            )
        }
    }
    add(a, s) {
        this.formats[a.toLowerCase().trim()] = s
    }
    addCached(a, s) {
        this.formats[a.toLowerCase().trim()] = Lm(s)
    }
    format(a, s, o, c={}) {
        const f = s.split(this.formatSeparator);
        if (f.length > 1 && f[0].indexOf("(") > 1 && f[0].indexOf(")") < 0 && f.find(m => m.indexOf(")") > -1)) {
            const m = f.findIndex(g => g.indexOf(")") > -1);
            f[0] = [f[0], ...f.splice(1, m)].join(this.formatSeparator)
        }
        return f.reduce( (m, g) => {
            const {formatName: p, formatOptions: b} = zv(g);
            if (this.formats[p]) {
                let x = m;
                try {
                    const w = c?.formatParams?.[c.interpolationkey] || {}
                      , S = w.locale || w.lng || c.locale || c.lng || o;
                    x = this.formats[p](m, S, {
                        ...b,
                        ...c,
                        ...w
                    })
                } catch (w) {
                    this.logger.warn(w)
                }
                return x
            } else
                this.logger.warn(`there was no format function for ${p}`);
            return m
        }
        , a)
    }
}
const Uv = (r, a) => {
    r.pending[a] !== void 0 && (delete r.pending[a],
    r.pendingCount--)
}
;
class Bv extends Lr {
    constructor(a, s, o, c={}) {
        super(),
        this.backend = a,
        this.store = s,
        this.services = o,
        this.languageUtils = o.languageUtils,
        this.options = c,
        this.logger = Yt.create("backendConnector"),
        this.waitingReads = [],
        this.maxParallelReads = c.maxParallelReads || 10,
        this.readingCalls = 0,
        this.maxRetries = c.maxRetries >= 0 ? c.maxRetries : 5,
        this.retryTimeout = c.retryTimeout >= 1 ? c.retryTimeout : 350,
        this.state = {},
        this.queue = [],
        this.backend?.init?.(o, c.backend, c)
    }
    queueLoad(a, s, o, c) {
        const f = {}
          , d = {}
          , m = {}
          , g = {};
        return a.forEach(p => {
            let b = !0;
            s.forEach(x => {
                const w = `${p}|${x}`;
                !o.reload && this.store.hasResourceBundle(p, x) ? this.state[w] = 2 : this.state[w] < 0 || (this.state[w] === 1 ? d[w] === void 0 && (d[w] = !0) : (this.state[w] = 1,
                b = !1,
                d[w] === void 0 && (d[w] = !0),
                f[w] === void 0 && (f[w] = !0),
                g[x] === void 0 && (g[x] = !0)))
            }
            ),
            b || (m[p] = !0)
        }
        ),
        (Object.keys(f).length || Object.keys(d).length) && this.queue.push({
            pending: d,
            pendingCount: Object.keys(d).length,
            loaded: {},
            errors: [],
            callback: c
        }),
        {
            toLoad: Object.keys(f),
            pending: Object.keys(d),
            toLoadLanguages: Object.keys(m),
            toLoadNamespaces: Object.keys(g)
        }
    }
    loaded(a, s, o) {
        const c = a.split("|")
          , f = c[0]
          , d = c[1];
        s && this.emit("failedLoading", f, d, s),
        !s && o && this.store.addResourceBundle(f, d, o, void 0, void 0, {
            skipCopy: !0
        }),
        this.state[a] = s ? -1 : 2,
        s && o && (this.state[a] = 0);
        const m = {};
        this.queue.forEach(g => {
            Sv(g.loaded, [f], d),
            Uv(g, a),
            s && g.errors.push(s),
            g.pendingCount === 0 && !g.done && (Object.keys(g.loaded).forEach(p => {
                m[p] || (m[p] = {});
                const b = g.loaded[p];
                b.length && b.forEach(x => {
                    m[p][x] === void 0 && (m[p][x] = !0)
                }
                )
            }
            ),
            g.done = !0,
            g.errors.length ? g.callback(g.errors) : g.callback())
        }
        ),
        this.emit("loaded", m),
        this.queue = this.queue.filter(g => !g.done)
    }
    read(a, s, o, c=0, f=this.retryTimeout, d) {
        if (!a.length)
            return d(null, {});
        if (this.readingCalls >= this.maxParallelReads) {
            this.waitingReads.push({
                lng: a,
                ns: s,
                fcName: o,
                tried: c,
                wait: f,
                callback: d
            });
            return
        }
        this.readingCalls++;
        const m = (p, b) => {
            if (this.readingCalls--,
            this.waitingReads.length > 0) {
                const x = this.waitingReads.shift();
                this.read(x.lng, x.ns, x.fcName, x.tried, x.wait, x.callback)
            }
            if (p && b && c < this.maxRetries) {
                setTimeout( () => {
                    this.read.call(this, a, s, o, c + 1, f * 2, d)
                }
                , f);
                return
            }
            d(p, b)
        }
          , g = this.backend[o].bind(this.backend);
        if (g.length === 2) {
            try {
                const p = g(a, s);
                p && typeof p.then == "function" ? p.then(b => m(null, b)).catch(m) : m(null, p)
            } catch (p) {
                m(p)
            }
            return
        }
        return g(a, s, m)
    }
    prepareLoading(a, s, o={}, c) {
        if (!this.backend)
            return this.logger.warn("No backend was added via i18next.use. Will not load resources."),
            c && c();
        ae(a) && (a = this.languageUtils.toResolveHierarchy(a)),
        ae(s) && (s = [s]);
        const f = this.queueLoad(a, s, o, c);
        if (!f.toLoad.length)
            return f.pending.length || c(),
            null;
        f.toLoad.forEach(d => {
            this.loadOne(d)
        }
        )
    }
    load(a, s, o) {
        this.prepareLoading(a, s, {}, o)
    }
    reload(a, s, o) {
        this.prepareLoading(a, s, {
            reload: !0
        }, o)
    }
    loadOne(a, s="") {
        const o = a.split("|")
          , c = o[0]
          , f = o[1];
        this.read(c, f, "read", void 0, void 0, (d, m) => {
            d && this.logger.warn(`${s}loading namespace ${f} for language ${c} failed`, d),
            !d && m && this.logger.log(`${s}loaded namespace ${f} for language ${c}`, m),
            this.loaded(a, d, m)
        }
        )
    }
    saveMissing(a, s, o, c, f, d={}, m= () => {}
    ) {
        if (this.services?.utils?.hasLoadedNamespace && !this.services?.utils?.hasLoadedNamespace(s)) {
            this.logger.warn(`did not save key "${o}" as the namespace "${s}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
            return
        }
        if (!(o == null || o === "")) {
            if (this.backend?.create) {
                const g = {
                    ...d,
                    isUpdate: f
                }
                  , p = this.backend.create.bind(this.backend);
                if (p.length < 6)
                    try {
                        let b;
                        p.length === 5 ? b = p(a, s, o, c, g) : b = p(a, s, o, c),
                        b && typeof b.then == "function" ? b.then(x => m(null, x)).catch(m) : m(null, b)
                    } catch (b) {
                        m(b)
                    }
                else
                    p(a, s, o, c, m, g)
            }
            !a || !a[0] || this.store.addResource(a[0], s, o, c)
        }
    }
}
const Dm = () => ({
    debug: !1,
    initAsync: !0,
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
    overloadTranslationOptionHandler: r => {
        let a = {};
        if (typeof r[1] == "object" && (a = r[1]),
        ae(r[1]) && (a.defaultValue = r[1]),
        ae(r[2]) && (a.tDescription = r[2]),
        typeof r[2] == "object" || typeof r[3] == "object") {
            const s = r[3] || r[2];
            Object.keys(s).forEach(o => {
                a[o] = s[o]
            }
            )
        }
        return a
    }
    ,
    interpolation: {
        escapeValue: !0,
        format: r => r,
        prefix: "{{",
        suffix: "}}",
        formatSeparator: ",",
        unescapePrefix: "-",
        nestingPrefix: "$t(",
        nestingSuffix: ")",
        nestingOptionsSeparator: ",",
        maxReplaces: 1e3,
        skipOnVariables: !0
    },
    cacheInBuiltFormats: !0
})
  , Um = r => (ae(r.ns) && (r.ns = [r.ns]),
ae(r.fallbackLng) && (r.fallbackLng = [r.fallbackLng]),
ae(r.fallbackNS) && (r.fallbackNS = [r.fallbackNS]),
r.supportedLngs?.indexOf?.("cimode") < 0 && (r.supportedLngs = r.supportedLngs.concat(["cimode"])),
typeof r.initImmediate == "boolean" && (r.initAsync = r.initImmediate),
r)
  , _r = () => {}
  , Hv = r => {
    Object.getOwnPropertyNames(Object.getPrototypeOf(r)).forEach(s => {
        typeof r[s] == "function" && (r[s] = r[s].bind(r))
    }
    )
}
;
class $a extends Lr {
    constructor(a={}, s) {
        if (super(),
        this.options = Um(a),
        this.services = {},
        this.logger = Yt,
        this.modules = {
            external: []
        },
        Hv(this),
        s && !this.isInitialized && !a.isClone) {
            if (!this.options.initAsync)
                return this.init(a, s),
                this;
            setTimeout( () => {
                this.init(a, s)
            }
            , 0)
        }
    }
    init(a={}, s) {
        this.isInitializing = !0,
        typeof a == "function" && (s = a,
        a = {}),
        a.defaultNS == null && a.ns && (ae(a.ns) ? a.defaultNS = a.ns : a.ns.indexOf("translation") < 0 && (a.defaultNS = a.ns[0]));
        const o = Dm();
        this.options = {
            ...o,
            ...this.options,
            ...Um(a)
        },
        this.options.interpolation = {
            ...o.interpolation,
            ...this.options.interpolation
        },
        a.keySeparator !== void 0 && (this.options.userDefinedKeySeparator = a.keySeparator),
        a.nsSeparator !== void 0 && (this.options.userDefinedNsSeparator = a.nsSeparator);
        const c = p => p ? typeof p == "function" ? new p : p : null;
        if (!this.options.isClone) {
            this.modules.logger ? Yt.init(c(this.modules.logger), this.options) : Yt.init(null, this.options);
            let p;
            this.modules.formatter ? p = this.modules.formatter : p = Dv;
            const b = new Am(this.options);
            this.store = new jm(this.options.resources,this.options);
            const x = this.services;
            x.logger = Yt,
            x.resourceStore = this.store,
            x.languageUtils = b,
            x.pluralResolver = new Rv(b,{
                prepend: this.options.pluralSeparator,
                simplifyPluralSuffix: this.options.simplifyPluralSuffix
            }),
            this.options.interpolation.format && this.options.interpolation.format !== o.interpolation.format && this.logger.deprecate("init: you are still using the legacy format function, please use the new approach: https://www.i18next.com/translation-function/formatting"),
            p && (!this.options.interpolation.format || this.options.interpolation.format === o.interpolation.format) && (x.formatter = c(p),
            x.formatter.init && x.formatter.init(x, this.options),
            this.options.interpolation.format = x.formatter.format.bind(x.formatter)),
            x.interpolator = new Mv(this.options),
            x.utils = {
                hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
            },
            x.backendConnector = new Bv(c(this.modules.backend),x.resourceStore,x,this.options),
            x.backendConnector.on("*", (S, ...E) => {
                this.emit(S, ...E)
            }
            ),
            this.modules.languageDetector && (x.languageDetector = c(this.modules.languageDetector),
            x.languageDetector.init && x.languageDetector.init(x, this.options.detection, this.options)),
            this.modules.i18nFormat && (x.i18nFormat = c(this.modules.i18nFormat),
            x.i18nFormat.init && x.i18nFormat.init(this)),
            this.translator = new Rr(this.services,this.options),
            this.translator.on("*", (S, ...E) => {
                this.emit(S, ...E)
            }
            ),
            this.modules.external.forEach(S => {
                S.init && S.init(this)
            }
            )
        }
        if (this.format = this.options.interpolation.format,
        s || (s = _r),
        this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
            const p = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
            p.length > 0 && p[0] !== "dev" && (this.options.lng = p[0])
        }
        !this.services.languageDetector && !this.options.lng && this.logger.warn("init: no languageDetector is used and no lng is defined"),
        ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"].forEach(p => {
            this[p] = (...b) => this.store[p](...b)
        }
        ),
        ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"].forEach(p => {
            this[p] = (...b) => (this.store[p](...b),
            this)
        }
        );
        const m = Ya()
          , g = () => {
            const p = (b, x) => {
                this.isInitializing = !1,
                this.isInitialized && !this.initializedStoreOnce && this.logger.warn("init: i18next is already initialized. You should call init just once!"),
                this.isInitialized = !0,
                this.options.isClone || this.logger.log("initialized", this.options),
                this.emit("initialized", this.options),
                m.resolve(x),
                s(b, x)
            }
            ;
            if (this.languages && !this.isInitialized)
                return p(null, this.t.bind(this));
            this.changeLanguage(this.options.lng, p)
        }
        ;
        return this.options.resources || !this.options.initAsync ? g() : setTimeout(g, 0),
        m
    }
    loadResources(a, s=_r) {
        let o = s;
        const c = ae(a) ? a : this.language;
        if (typeof a == "function" && (o = a),
        !this.options.resources || this.options.partialBundledLanguages) {
            if (c?.toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0))
                return o();
            const f = []
              , d = m => {
                if (!m || m === "cimode")
                    return;
                this.services.languageUtils.toResolveHierarchy(m).forEach(p => {
                    p !== "cimode" && f.indexOf(p) < 0 && f.push(p)
                }
                )
            }
            ;
            c ? d(c) : this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(g => d(g)),
            this.options.preload?.forEach?.(m => d(m)),
            this.services.backendConnector.load(f, this.options.ns, m => {
                !m && !this.resolvedLanguage && this.language && this.setResolvedLanguage(this.language),
                o(m)
            }
            )
        } else
            o(null)
    }
    reloadResources(a, s, o) {
        const c = Ya();
        return typeof a == "function" && (o = a,
        a = void 0),
        typeof s == "function" && (o = s,
        s = void 0),
        a || (a = this.languages),
        s || (s = this.options.ns),
        o || (o = _r),
        this.services.backendConnector.reload(a, s, f => {
            c.resolve(),
            o(f)
        }
        ),
        c
    }
    use(a) {
        if (!a)
            throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
        if (!a.type)
            throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
        return a.type === "backend" && (this.modules.backend = a),
        (a.type === "logger" || a.log && a.warn && a.error) && (this.modules.logger = a),
        a.type === "languageDetector" && (this.modules.languageDetector = a),
        a.type === "i18nFormat" && (this.modules.i18nFormat = a),
        a.type === "postProcessor" && yg.addPostProcessor(a),
        a.type === "formatter" && (this.modules.formatter = a),
        a.type === "3rdParty" && this.modules.external.push(a),
        this
    }
    setResolvedLanguage(a) {
        if (!(!a || !this.languages) && !(["cimode", "dev"].indexOf(a) > -1)) {
            for (let s = 0; s < this.languages.length; s++) {
                const o = this.languages[s];
                if (!(["cimode", "dev"].indexOf(o) > -1) && this.store.hasLanguageSomeTranslations(o)) {
                    this.resolvedLanguage = o;
                    break
                }
            }
            !this.resolvedLanguage && this.languages.indexOf(a) < 0 && this.store.hasLanguageSomeTranslations(a) && (this.resolvedLanguage = a,
            this.languages.unshift(a))
        }
    }
    changeLanguage(a, s) {
        this.isLanguageChangingTo = a;
        const o = Ya();
        this.emit("languageChanging", a);
        const c = m => {
            this.language = m,
            this.languages = this.services.languageUtils.toResolveHierarchy(m),
            this.resolvedLanguage = void 0,
            this.setResolvedLanguage(m)
        }
          , f = (m, g) => {
            g ? this.isLanguageChangingTo === a && (c(g),
            this.translator.changeLanguage(g),
            this.isLanguageChangingTo = void 0,
            this.emit("languageChanged", g),
            this.logger.log("languageChanged", g)) : this.isLanguageChangingTo = void 0,
            o.resolve( (...p) => this.t(...p)),
            s && s(m, (...p) => this.t(...p))
        }
          , d = m => {
            !a && !m && this.services.languageDetector && (m = []);
            const g = ae(m) ? m : m && m[0]
              , p = this.store.hasLanguageSomeTranslations(g) ? g : this.services.languageUtils.getBestMatchFromCodes(ae(m) ? [m] : m);
            p && (this.language || c(p),
            this.translator.language || this.translator.changeLanguage(p),
            this.services.languageDetector?.cacheUserLanguage?.(p)),
            this.loadResources(p, b => {
                f(b, p)
            }
            )
        }
        ;
        return !a && this.services.languageDetector && !this.services.languageDetector.async ? d(this.services.languageDetector.detect()) : !a && this.services.languageDetector && this.services.languageDetector.async ? this.services.languageDetector.detect.length === 0 ? this.services.languageDetector.detect().then(d) : this.services.languageDetector.detect(d) : d(a),
        o
    }
    getFixedT(a, s, o) {
        const c = (f, d, ...m) => {
            let g;
            typeof d != "object" ? g = this.options.overloadTranslationOptionHandler([f, d].concat(m)) : g = {
                ...d
            },
            g.lng = g.lng || c.lng,
            g.lngs = g.lngs || c.lngs,
            g.ns = g.ns || c.ns,
            g.keyPrefix !== "" && (g.keyPrefix = g.keyPrefix || o || c.keyPrefix);
            const p = this.options.keySeparator || ".";
            let b;
            return g.keyPrefix && Array.isArray(f) ? b = f.map(x => (typeof x == "function" && (x = Mo(x, d)),
            `${g.keyPrefix}${p}${x}`)) : (typeof f == "function" && (f = Mo(f, d)),
            b = g.keyPrefix ? `${g.keyPrefix}${p}${f}` : f),
            this.t(b, g)
        }
        ;
        return ae(a) ? c.lng = a : c.lngs = a,
        c.ns = s,
        c.keyPrefix = o,
        c
    }
    t(...a) {
        return this.translator?.translate(...a)
    }
    exists(...a) {
        return this.translator?.exists(...a)
    }
    setDefaultNamespace(a) {
        this.options.defaultNS = a
    }
    hasLoadedNamespace(a, s={}) {
        if (!this.isInitialized)
            return this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages),
            !1;
        if (!this.languages || !this.languages.length)
            return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages),
            !1;
        const o = s.lng || this.resolvedLanguage || this.languages[0]
          , c = this.options ? this.options.fallbackLng : !1
          , f = this.languages[this.languages.length - 1];
        if (o.toLowerCase() === "cimode")
            return !0;
        const d = (m, g) => {
            const p = this.services.backendConnector.state[`${m}|${g}`];
            return p === -1 || p === 0 || p === 2
        }
        ;
        if (s.precheck) {
            const m = s.precheck(this, d);
            if (m !== void 0)
                return m
        }
        return !!(this.hasResourceBundle(o, a) || !this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages || d(o, a) && (!c || d(f, a)))
    }
    loadNamespaces(a, s) {
        const o = Ya();
        return this.options.ns ? (ae(a) && (a = [a]),
        a.forEach(c => {
            this.options.ns.indexOf(c) < 0 && this.options.ns.push(c)
        }
        ),
        this.loadResources(c => {
            o.resolve(),
            s && s(c)
        }
        ),
        o) : (s && s(),
        Promise.resolve())
    }
    loadLanguages(a, s) {
        const o = Ya();
        ae(a) && (a = [a]);
        const c = this.options.preload || []
          , f = a.filter(d => c.indexOf(d) < 0 && this.services.languageUtils.isSupportedCode(d));
        return f.length ? (this.options.preload = c.concat(f),
        this.loadResources(d => {
            o.resolve(),
            s && s(d)
        }
        ),
        o) : (s && s(),
        Promise.resolve())
    }
    dir(a) {
        if (a || (a = this.resolvedLanguage || (this.languages?.length > 0 ? this.languages[0] : this.language)),
        !a)
            return "rtl";
        try {
            const c = new Intl.Locale(a);
            if (c && c.getTextInfo) {
                const f = c.getTextInfo();
                if (f && f.direction)
                    return f.direction
            }
        } catch {}
        const s = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"]
          , o = this.services?.languageUtils || new Am(Dm());
        return a.toLowerCase().indexOf("-latn") > 1 ? "ltr" : s.indexOf(o.getLanguagePartFromCode(a)) > -1 || a.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr"
    }
    static createInstance(a={}, s) {
        return new $a(a,s)
    }
    cloneInstance(a={}, s=_r) {
        const o = a.forkResourceStore;
        o && delete a.forkResourceStore;
        const c = {
            ...this.options,
            ...a,
            isClone: !0
        }
          , f = new $a(c);
        if ((a.debug !== void 0 || a.prefix !== void 0) && (f.logger = f.logger.clone(a)),
        ["store", "services", "language"].forEach(m => {
            f[m] = this[m]
        }
        ),
        f.services = {
            ...this.services
        },
        f.services.utils = {
            hasLoadedNamespace: f.hasLoadedNamespace.bind(f)
        },
        o) {
            const m = Object.keys(this.store.data).reduce( (g, p) => (g[p] = {
                ...this.store.data[p]
            },
            g[p] = Object.keys(g[p]).reduce( (b, x) => (b[x] = {
                ...g[p][x]
            },
            b), g[p]),
            g), {});
            f.store = new jm(m,c),
            f.services.resourceStore = f.store
        }
        return f.translator = new Rr(f.services,c),
        f.translator.on("*", (m, ...g) => {
            f.emit(m, ...g)
        }
        ),
        f.init(c, s),
        f.translator.options = c,
        f.translator.backendConnector.services.utils = {
            hasLoadedNamespace: f.hasLoadedNamespace.bind(f)
        },
        f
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
}
const et = $a.createInstance();
et.createInstance = $a.createInstance;
et.createInstance;
et.dir;
et.init;
et.loadResources;
et.reloadResources;
et.use;
et.changeLanguage;
et.getFixedT;
et.t;
et.exists;
et.setDefaultNamespace;
et.hasLoadedNamespace;
et.loadNamespaces;
et.loadLanguages;
const qv = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g
  , Gv = {
    "&amp;": "&",
    "&#38;": "&",
    "&lt;": "<",
    "&#60;": "<",
    "&gt;": ">",
    "&#62;": ">",
    "&apos;": "'",
    "&#39;": "'",
    "&quot;": '"',
    "&#34;": '"',
    "&nbsp;": " ",
    "&#160;": " ",
    "&copy;": "©",
    "&#169;": "©",
    "&reg;": "®",
    "&#174;": "®",
    "&hellip;": "…",
    "&#8230;": "…",
    "&#x2F;": "/",
    "&#47;": "/"
}
  , Yv = r => Gv[r]
  , Vv = r => r.replace(qv, Yv);
let Bm = {
    bindI18n: "languageChanged",
    bindI18nStore: "",
    transEmptyNodeValue: "",
    transSupportBasicHtmlNodes: !0,
    transWrapTextNodes: "",
    transKeepBasicHtmlNodesFor: ["br", "strong", "i", "p"],
    useSuspense: !0,
    unescape: Vv
};
const Qv = (r={}) => {
    Bm = {
        ...Bm,
        ...r
    }
}
  , Xv = {
    type: "3rdParty",
    init(r) {
        Qv(r.options.react)
    }
}
  , Zv = H.createContext();
function kv({i18n: r, defaultNS: a, children: s}) {
    const o = H.useMemo( () => ({
        i18n: r,
        defaultNS: a
    }), [r, a]);
    return H.createElement(Zv.Provider, {
        value: o
    }, s)
}
const {slice: Kv, forEach: Jv} = [];
function $v(r) {
    return Jv.call(Kv.call(arguments, 1), a => {
        if (a)
            for (const s in a)
                r[s] === void 0 && (r[s] = a[s])
    }
    ),
    r
}
function Fv(r) {
    return typeof r != "string" ? !1 : [/<\s*script.*?>/i, /<\s*\/\s*script\s*>/i, /<\s*img.*?on\w+\s*=/i, /<\s*\w+\s*on\w+\s*=.*?>/i, /javascript\s*:/i, /vbscript\s*:/i, /expression\s*\(/i, /eval\s*\(/i, /alert\s*\(/i, /document\.cookie/i, /document\.write\s*\(/i, /window\.location/i, /innerHTML/i].some(s => s.test(r))
}
const Hm = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/
  , Wv = function(r, a) {
    const o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
        path: "/"
    }
      , c = encodeURIComponent(a);
    let f = `${r}=${c}`;
    if (o.maxAge > 0) {
        const d = o.maxAge - 0;
        if (Number.isNaN(d))
            throw new Error("maxAge should be a Number");
        f += `; Max-Age=${Math.floor(d)}`
    }
    if (o.domain) {
        if (!Hm.test(o.domain))
            throw new TypeError("option domain is invalid");
        f += `; Domain=${o.domain}`
    }
    if (o.path) {
        if (!Hm.test(o.path))
            throw new TypeError("option path is invalid");
        f += `; Path=${o.path}`
    }
    if (o.expires) {
        if (typeof o.expires.toUTCString != "function")
            throw new TypeError("option expires is invalid");
        f += `; Expires=${o.expires.toUTCString()}`
    }
    if (o.httpOnly && (f += "; HttpOnly"),
    o.secure && (f += "; Secure"),
    o.sameSite)
        switch (typeof o.sameSite == "string" ? o.sameSite.toLowerCase() : o.sameSite) {
        case !0:
            f += "; SameSite=Strict";
            break;
        case "lax":
            f += "; SameSite=Lax";
            break;
        case "strict":
            f += "; SameSite=Strict";
            break;
        case "none":
            f += "; SameSite=None";
            break;
        default:
            throw new TypeError("option sameSite is invalid")
        }
    return o.partitioned && (f += "; Partitioned"),
    f
}
  , qm = {
    create(r, a, s, o) {
        let c = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {
            path: "/",
            sameSite: "strict"
        };
        s && (c.expires = new Date,
        c.expires.setTime(c.expires.getTime() + s * 60 * 1e3)),
        o && (c.domain = o),
        document.cookie = Wv(r, a, c)
    },
    read(r) {
        const a = `${r}=`
          , s = document.cookie.split(";");
        for (let o = 0; o < s.length; o++) {
            let c = s[o];
            for (; c.charAt(0) === " "; )
                c = c.substring(1, c.length);
            if (c.indexOf(a) === 0)
                return c.substring(a.length, c.length)
        }
        return null
    },
    remove(r, a) {
        this.create(r, "", -1, a)
    }
};
var Pv = {
    name: "cookie",
    lookup(r) {
        let {lookupCookie: a} = r;
        if (a && typeof document < "u")
            return qm.read(a) || void 0
    },
    cacheUserLanguage(r, a) {
        let {lookupCookie: s, cookieMinutes: o, cookieDomain: c, cookieOptions: f} = a;
        s && typeof document < "u" && qm.create(s, r, o, c, f)
    }
}
  , Iv = {
    name: "querystring",
    lookup(r) {
        let {lookupQuerystring: a} = r, s;
        if (typeof window < "u") {
            let {search: o} = window.location;
            !window.location.search && window.location.hash?.indexOf("?") > -1 && (o = window.location.hash.substring(window.location.hash.indexOf("?")));
            const f = o.substring(1).split("&");
            for (let d = 0; d < f.length; d++) {
                const m = f[d].indexOf("=");
                m > 0 && f[d].substring(0, m) === a && (s = f[d].substring(m + 1))
            }
        }
        return s
    }
}
  , ex = {
    name: "hash",
    lookup(r) {
        let {lookupHash: a, lookupFromHashIndex: s} = r, o;
        if (typeof window < "u") {
            const {hash: c} = window.location;
            if (c && c.length > 2) {
                const f = c.substring(1);
                if (a) {
                    const d = f.split("&");
                    for (let m = 0; m < d.length; m++) {
                        const g = d[m].indexOf("=");
                        g > 0 && d[m].substring(0, g) === a && (o = d[m].substring(g + 1))
                    }
                }
                if (o)
                    return o;
                if (!o && s > -1) {
                    const d = c.match(/\/([a-zA-Z-]*)/g);
                    return Array.isArray(d) ? d[typeof s == "number" ? s : 0]?.replace("/", "") : void 0
                }
            }
        }
        return o
    }
};
let Yl = null;
const Gm = () => {
    if (Yl !== null)
        return Yl;
    try {
        if (Yl = typeof window < "u" && window.localStorage !== null,
        !Yl)
            return !1;
        const r = "i18next.translate.boo";
        window.localStorage.setItem(r, "foo"),
        window.localStorage.removeItem(r)
    } catch {
        Yl = !1
    }
    return Yl
}
;
var tx = {
    name: "localStorage",
    lookup(r) {
        let {lookupLocalStorage: a} = r;
        if (a && Gm())
            return window.localStorage.getItem(a) || void 0
    },
    cacheUserLanguage(r, a) {
        let {lookupLocalStorage: s} = a;
        s && Gm() && window.localStorage.setItem(s, r)
    }
};
let Vl = null;
const Ym = () => {
    if (Vl !== null)
        return Vl;
    try {
        if (Vl = typeof window < "u" && window.sessionStorage !== null,
        !Vl)
            return !1;
        const r = "i18next.translate.boo";
        window.sessionStorage.setItem(r, "foo"),
        window.sessionStorage.removeItem(r)
    } catch {
        Vl = !1
    }
    return Vl
}
;
var nx = {
    name: "sessionStorage",
    lookup(r) {
        let {lookupSessionStorage: a} = r;
        if (a && Ym())
            return window.sessionStorage.getItem(a) || void 0
    },
    cacheUserLanguage(r, a) {
        let {lookupSessionStorage: s} = a;
        s && Ym() && window.sessionStorage.setItem(s, r)
    }
}
  , lx = {
    name: "navigator",
    lookup(r) {
        const a = [];
        if (typeof navigator < "u") {
            const {languages: s, userLanguage: o, language: c} = navigator;
            if (s)
                for (let f = 0; f < s.length; f++)
                    a.push(s[f]);
            o && a.push(o),
            c && a.push(c)
        }
        return a.length > 0 ? a : void 0
    }
}
  , ax = {
    name: "htmlTag",
    lookup(r) {
        let {htmlTag: a} = r, s;
        const o = a || (typeof document < "u" ? document.documentElement : null);
        return o && typeof o.getAttribute == "function" && (s = o.getAttribute("lang")),
        s
    }
}
  , ix = {
    name: "path",
    lookup(r) {
        let {lookupFromPathIndex: a} = r;
        if (typeof window > "u")
            return;
        const s = window.location.pathname.match(/\/([a-zA-Z-]*)/g);
        return Array.isArray(s) ? s[typeof a == "number" ? a : 0]?.replace("/", "") : void 0
    }
}
  , rx = {
    name: "subdomain",
    lookup(r) {
        let {lookupFromSubdomainIndex: a} = r;
        const s = typeof a == "number" ? a + 1 : 1
          , o = typeof window < "u" && window.location?.hostname?.match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);
        if (o)
            return o[s]
    }
};
let xg = !1;
try {
    document.cookie,
    xg = !0
} catch {}
const bg = ["querystring", "cookie", "localStorage", "sessionStorage", "navigator", "htmlTag"];
xg || bg.splice(1, 1);
const sx = () => ({
    order: bg,
    lookupQuerystring: "lng",
    lookupCookie: "i18next",
    lookupLocalStorage: "i18nextLng",
    lookupSessionStorage: "i18nextLng",
    caches: ["localStorage"],
    excludeCacheFor: ["cimode"],
    convertDetectedLanguage: r => r
});
class Sg {
    constructor(a) {
        let s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        this.type = "languageDetector",
        this.detectors = {},
        this.init(a, s)
    }
    init() {
        let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
            languageUtils: {}
        }
          , s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}
          , o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
        this.services = a,
        this.options = $v(s, this.options || {}, sx()),
        typeof this.options.convertDetectedLanguage == "string" && this.options.convertDetectedLanguage.indexOf("15897") > -1 && (this.options.convertDetectedLanguage = c => c.replace("-", "_")),
        this.options.lookupFromUrlIndex && (this.options.lookupFromPathIndex = this.options.lookupFromUrlIndex),
        this.i18nOptions = o,
        this.addDetector(Pv),
        this.addDetector(Iv),
        this.addDetector(tx),
        this.addDetector(nx),
        this.addDetector(lx),
        this.addDetector(ax),
        this.addDetector(ix),
        this.addDetector(rx),
        this.addDetector(ex)
    }
    addDetector(a) {
        return this.detectors[a.name] = a,
        this
    }
    detect() {
        let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.options.order
          , s = [];
        return a.forEach(o => {
            if (this.detectors[o]) {
                let c = this.detectors[o].lookup(this.options);
                c && typeof c == "string" && (c = [c]),
                c && (s = s.concat(c))
            }
        }
        ),
        s = s.filter(o => o != null && !Fv(o)).map(o => this.options.convertDetectedLanguage(o)),
        this.services && this.services.languageUtils && this.services.languageUtils.getBestMatchFromCodes ? s : s.length > 0 ? s[0] : null
    }
    cacheUserLanguage(a) {
        let s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.options.caches;
        s && (this.options.excludeCacheFor && this.options.excludeCacheFor.indexOf(a) > -1 || s.forEach(o => {
            this.detectors[o] && this.detectors[o].cacheUserLanguage(a, this.options)
        }
        ))
    }
}
Sg.type = "languageDetector";
const Vm = Object.assign({})
  , ka = {};
Object.keys(Vm).forEach(r => {
    const a = r.match(/\.\/([^/]+)\/([^/]+)\.ts$/);
    if (a) {
        const [,s] = a
          , o = Vm[r];
        ka[s] || (ka[s] = {
            translation: {}
        }),
        o.default && (ka[s].translation = {
            ...ka[s].translation,
            ...o.default
        })
    }
}
);
et.use(Sg).use(Xv).init({
    lng: "en",
    fallbackLng: "en",
    debug: !1,
    resources: ka,
    interpolation: {
        escapeValue: !1
    }
});
var wo = {
    exports: {}
}
  , Va = {}
  , Eo = {
    exports: {}
}
  , _o = {};
var Qm;
function ux() {
    return Qm || (Qm = 1,
    (function(r) {
        function a(D, X) {
            var te = D.length;
            D.push(X);
            e: for (; 0 < te; ) {
                var ve = te - 1 >>> 1
                  , Ee = D[ve];
                if (0 < c(Ee, X))
                    D[ve] = X,
                    D[te] = Ee,
                    te = ve;
                else
                    break e
            }
        }
        function s(D) {
            return D.length === 0 ? null : D[0]
        }
        function o(D) {
            if (D.length === 0)
                return null;
            var X = D[0]
              , te = D.pop();
            if (te !== X) {
                D[0] = te;
                e: for (var ve = 0, Ee = D.length, C = Ee >>> 1; ve < C; ) {
                    var q = 2 * (ve + 1) - 1
                      , k = D[q]
                      , $ = q + 1
                      , re = D[$];
                    if (0 > c(k, te))
                        $ < Ee && 0 > c(re, k) ? (D[ve] = re,
                        D[$] = te,
                        ve = $) : (D[ve] = k,
                        D[q] = te,
                        ve = q);
                    else if ($ < Ee && 0 > c(re, te))
                        D[ve] = re,
                        D[$] = te,
                        ve = $;
                    else
                        break e
                }
            }
            return X
        }
        function c(D, X) {
            var te = D.sortIndex - X.sortIndex;
            return te !== 0 ? te : D.id - X.id
        }
        if (r.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var f = performance;
            r.unstable_now = function() {
                return f.now()
            }
        } else {
            var d = Date
              , m = d.now();
            r.unstable_now = function() {
                return d.now() - m
            }
        }
        var g = []
          , p = []
          , b = 1
          , x = null
          , w = 3
          , S = !1
          , E = !1
          , T = !1
          , N = !1
          , z = typeof setTimeout == "function" ? setTimeout : null
          , U = typeof clearTimeout == "function" ? clearTimeout : null
          , V = typeof setImmediate < "u" ? setImmediate : null;
        function J(D) {
            for (var X = s(p); X !== null; ) {
                if (X.callback === null)
                    o(p);
                else if (X.startTime <= D)
                    o(p),
                    X.sortIndex = X.expirationTime,
                    a(g, X);
                else
                    break;
                X = s(p)
            }
        }
        function W(D) {
            if (T = !1,
            J(D),
            !E)
                if (s(g) !== null)
                    E = !0,
                    oe || (oe = !0,
                    K());
                else {
                    var X = s(p);
                    X !== null && Ne(W, X.startTime - D)
                }
        }
        var oe = !1
          , P = -1
          , pe = 5
          , we = -1;
        function Q() {
            return N ? !0 : !(r.unstable_now() - we < pe)
        }
        function Z() {
            if (N = !1,
            oe) {
                var D = r.unstable_now();
                we = D;
                var X = !0;
                try {
                    e: {
                        E = !1,
                        T && (T = !1,
                        U(P),
                        P = -1),
                        S = !0;
                        var te = w;
                        try {
                            t: {
                                for (J(D),
                                x = s(g); x !== null && !(x.expirationTime > D && Q()); ) {
                                    var ve = x.callback;
                                    if (typeof ve == "function") {
                                        x.callback = null,
                                        w = x.priorityLevel;
                                        var Ee = ve(x.expirationTime <= D);
                                        if (D = r.unstable_now(),
                                        typeof Ee == "function") {
                                            x.callback = Ee,
                                            J(D),
                                            X = !0;
                                            break t
                                        }
                                        x === s(g) && o(g),
                                        J(D)
                                    } else
                                        o(g);
                                    x = s(g)
                                }
                                if (x !== null)
                                    X = !0;
                                else {
                                    var C = s(p);
                                    C !== null && Ne(W, C.startTime - D),
                                    X = !1
                                }
                            }
                            break e
                        } finally {
                            x = null,
                            w = te,
                            S = !1
                        }
                        X = void 0
                    }
                } finally {
                    X ? K() : oe = !1
                }
            }
        }
        var K;
        if (typeof V == "function")
            K = function() {
                V(Z)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var le = new MessageChannel
              , ce = le.port2;
            le.port1.onmessage = Z,
            K = function() {
                ce.postMessage(null)
            }
        } else
            K = function() {
                z(Z, 0)
            }
            ;
        function Ne(D, X) {
            P = z(function() {
                D(r.unstable_now())
            }, X)
        }
        r.unstable_IdlePriority = 5,
        r.unstable_ImmediatePriority = 1,
        r.unstable_LowPriority = 4,
        r.unstable_NormalPriority = 3,
        r.unstable_Profiling = null,
        r.unstable_UserBlockingPriority = 2,
        r.unstable_cancelCallback = function(D) {
            D.callback = null
        }
        ,
        r.unstable_forceFrameRate = function(D) {
            0 > D || 125 < D ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : pe = 0 < D ? Math.floor(1e3 / D) : 5
        }
        ,
        r.unstable_getCurrentPriorityLevel = function() {
            return w
        }
        ,
        r.unstable_next = function(D) {
            switch (w) {
            case 1:
            case 2:
            case 3:
                var X = 3;
                break;
            default:
                X = w
            }
            var te = w;
            w = X;
            try {
                return D()
            } finally {
                w = te
            }
        }
        ,
        r.unstable_requestPaint = function() {
            N = !0
        }
        ,
        r.unstable_runWithPriority = function(D, X) {
            switch (D) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                D = 3
            }
            var te = w;
            w = D;
            try {
                return X()
            } finally {
                w = te
            }
        }
        ,
        r.unstable_scheduleCallback = function(D, X, te) {
            var ve = r.unstable_now();
            switch (typeof te == "object" && te !== null ? (te = te.delay,
            te = typeof te == "number" && 0 < te ? ve + te : ve) : te = ve,
            D) {
            case 1:
                var Ee = -1;
                break;
            case 2:
                Ee = 250;
                break;
            case 5:
                Ee = 1073741823;
                break;
            case 4:
                Ee = 1e4;
                break;
            default:
                Ee = 5e3
            }
            return Ee = te + Ee,
            D = {
                id: b++,
                callback: X,
                priorityLevel: D,
                startTime: te,
                expirationTime: Ee,
                sortIndex: -1
            },
            te > ve ? (D.sortIndex = te,
            a(p, D),
            s(g) === null && D === s(p) && (T ? (U(P),
            P = -1) : T = !0,
            Ne(W, te - ve))) : (D.sortIndex = Ee,
            a(g, D),
            E || S || (E = !0,
            oe || (oe = !0,
            K()))),
            D
        }
        ,
        r.unstable_shouldYield = Q,
        r.unstable_wrapCallback = function(D) {
            var X = w;
            return function() {
                var te = w;
                w = X;
                try {
                    return D.apply(this, arguments)
                } finally {
                    w = te
                }
            }
        }
    }
    )(_o)),
    _o
}
var Xm;
function ox() {
    return Xm || (Xm = 1,
    Eo.exports = ux()),
    Eo.exports
}
var No = {
    exports: {}
}
  , tt = {};
var Zm;
function cx() {
    if (Zm)
        return tt;
    Zm = 1;
    var r = Bo();
    function a(g) {
        var p = "https://react.dev/errors/" + g;
        if (1 < arguments.length) {
            p += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var b = 2; b < arguments.length; b++)
                p += "&args[]=" + encodeURIComponent(arguments[b])
        }
        return "Minified React error #" + g + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function s() {}
    var o = {
        d: {
            f: s,
            r: function() {
                throw Error(a(522))
            },
            D: s,
            C: s,
            L: s,
            m: s,
            X: s,
            S: s,
            M: s
        },
        p: 0,
        findDOMNode: null
    }
      , c = Symbol.for("react.portal");
    function f(g, p, b) {
        var x = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: c,
            key: x == null ? null : "" + x,
            children: g,
            containerInfo: p,
            implementation: b
        }
    }
    var d = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function m(g, p) {
        if (g === "font")
            return "";
        if (typeof p == "string")
            return p === "use-credentials" ? p : ""
    }
    return tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o,
    tt.createPortal = function(g, p) {
        var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
            throw Error(a(299));
        return f(g, p, null, b)
    }
    ,
    tt.flushSync = function(g) {
        var p = d.T
          , b = o.p;
        try {
            if (d.T = null,
            o.p = 2,
            g)
                return g()
        } finally {
            d.T = p,
            o.p = b,
            o.d.f()
        }
    }
    ,
    tt.preconnect = function(g, p) {
        typeof g == "string" && (p ? (p = p.crossOrigin,
        p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null,
        o.d.C(g, p))
    }
    ,
    tt.prefetchDNS = function(g) {
        typeof g == "string" && o.d.D(g)
    }
    ,
    tt.preinit = function(g, p) {
        if (typeof g == "string" && p && typeof p.as == "string") {
            var b = p.as
              , x = m(b, p.crossOrigin)
              , w = typeof p.integrity == "string" ? p.integrity : void 0
              , S = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
            b === "style" ? o.d.S(g, typeof p.precedence == "string" ? p.precedence : void 0, {
                crossOrigin: x,
                integrity: w,
                fetchPriority: S
            }) : b === "script" && o.d.X(g, {
                crossOrigin: x,
                integrity: w,
                fetchPriority: S,
                nonce: typeof p.nonce == "string" ? p.nonce : void 0
            })
        }
    }
    ,
    tt.preinitModule = function(g, p) {
        if (typeof g == "string")
            if (typeof p == "object" && p !== null) {
                if (p.as == null || p.as === "script") {
                    var b = m(p.as, p.crossOrigin);
                    o.d.M(g, {
                        crossOrigin: b,
                        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
                        nonce: typeof p.nonce == "string" ? p.nonce : void 0
                    })
                }
            } else
                p == null && o.d.M(g)
    }
    ,
    tt.preload = function(g, p) {
        if (typeof g == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
            var b = p.as
              , x = m(b, p.crossOrigin);
            o.d.L(g, b, {
                crossOrigin: x,
                integrity: typeof p.integrity == "string" ? p.integrity : void 0,
                nonce: typeof p.nonce == "string" ? p.nonce : void 0,
                type: typeof p.type == "string" ? p.type : void 0,
                fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
                referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
                imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
                imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
                media: typeof p.media == "string" ? p.media : void 0
            })
        }
    }
    ,
    tt.preloadModule = function(g, p) {
        if (typeof g == "string")
            if (p) {
                var b = m(p.as, p.crossOrigin);
                o.d.m(g, {
                    as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
                    crossOrigin: b,
                    integrity: typeof p.integrity == "string" ? p.integrity : void 0
                })
            } else
                o.d.m(g)
    }
    ,
    tt.requestFormReset = function(g) {
        o.d.r(g)
    }
    ,
    tt.unstable_batchedUpdates = function(g, p) {
        return g(p)
    }
    ,
    tt.useFormState = function(g, p, b) {
        return d.H.useFormState(g, p, b)
    }
    ,
    tt.useFormStatus = function() {
        return d.H.useHostTransitionStatus()
    }
    ,
    tt.version = "19.2.4",
    tt
}
var km;
function fx() {
    if (km)
        return No.exports;
    km = 1;
    function r() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)
            } catch (a) {
                console.error(a)
            }
    }
    return r(),
    No.exports = cx(),
    No.exports
}
var Km;
function dx() {
    if (Km)
        return Va;
    Km = 1;
    var r = ox()
      , a = Bo()
      , s = fx();
    function o(e) {
        var t = "https://react.dev/errors/" + e;
        if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++)
                t += "&args[]=" + encodeURIComponent(arguments[n])
        }
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function c(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }
    function f(e) {
        var t = e
          , n = e;
        if (e.alternate)
            for (; t.return; )
                t = t.return;
        else {
            e = t;
            do
                t = e,
                (t.flags & 4098) !== 0 && (n = t.return),
                e = t.return;
            while (e)
        }
        return t.tag === 3 ? n : null
    }
    function d(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function m(e) {
        if (e.tag === 31) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function g(e) {
        if (f(e) !== e)
            throw Error(o(188))
    }
    function p(e) {
        var t = e.alternate;
        if (!t) {
            if (t = f(e),
            t === null)
                throw Error(o(188));
            return t !== e ? null : e
        }
        for (var n = e, l = t; ; ) {
            var i = n.return;
            if (i === null)
                break;
            var u = i.alternate;
            if (u === null) {
                if (l = i.return,
                l !== null) {
                    n = l;
                    continue
                }
                break
            }
            if (i.child === u.child) {
                for (u = i.child; u; ) {
                    if (u === n)
                        return g(i),
                        e;
                    if (u === l)
                        return g(i),
                        t;
                    u = u.sibling
                }
                throw Error(o(188))
            }
            if (n.return !== l.return)
                n = i,
                l = u;
            else {
                for (var h = !1, v = i.child; v; ) {
                    if (v === n) {
                        h = !0,
                        n = i,
                        l = u;
                        break
                    }
                    if (v === l) {
                        h = !0,
                        l = i,
                        n = u;
                        break
                    }
                    v = v.sibling
                }
                if (!h) {
                    for (v = u.child; v; ) {
                        if (v === n) {
                            h = !0,
                            n = u,
                            l = i;
                            break
                        }
                        if (v === l) {
                            h = !0,
                            l = u,
                            n = i;
                            break
                        }
                        v = v.sibling
                    }
                    if (!h)
                        throw Error(o(189))
                }
            }
            if (n.alternate !== l)
                throw Error(o(190))
        }
        if (n.tag !== 3)
            throw Error(o(188));
        return n.stateNode.current === n ? e : t
    }
    function b(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e;
        for (e = e.child; e !== null; ) {
            if (t = b(e),
            t !== null)
                return t;
            e = e.sibling
        }
        return null
    }
    var x = Object.assign
      , w = Symbol.for("react.element")
      , S = Symbol.for("react.transitional.element")
      , E = Symbol.for("react.portal")
      , T = Symbol.for("react.fragment")
      , N = Symbol.for("react.strict_mode")
      , z = Symbol.for("react.profiler")
      , U = Symbol.for("react.consumer")
      , V = Symbol.for("react.context")
      , J = Symbol.for("react.forward_ref")
      , W = Symbol.for("react.suspense")
      , oe = Symbol.for("react.suspense_list")
      , P = Symbol.for("react.memo")
      , pe = Symbol.for("react.lazy")
      , we = Symbol.for("react.activity")
      , Q = Symbol.for("react.memo_cache_sentinel")
      , Z = Symbol.iterator;
    function K(e) {
        return e === null || typeof e != "object" ? null : (e = Z && e[Z] || e["@@iterator"],
        typeof e == "function" ? e : null)
    }
    var le = Symbol.for("react.client.reference");
    function ce(e) {
        if (e == null)
            return null;
        if (typeof e == "function")
            return e.$$typeof === le ? null : e.displayName || e.name || null;
        if (typeof e == "string")
            return e;
        switch (e) {
        case T:
            return "Fragment";
        case z:
            return "Profiler";
        case N:
            return "StrictMode";
        case W:
            return "Suspense";
        case oe:
            return "SuspenseList";
        case we:
            return "Activity"
        }
        if (typeof e == "object")
            switch (e.$$typeof) {
            case E:
                return "Portal";
            case V:
                return e.displayName || "Context";
            case U:
                return (e._context.displayName || "Context") + ".Consumer";
            case J:
                var t = e.render;
                return e = e.displayName,
                e || (e = t.displayName || t.name || "",
                e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
                e;
            case P:
                return t = e.displayName || null,
                t !== null ? t : ce(e.type) || "Memo";
            case pe:
                t = e._payload,
                e = e._init;
                try {
                    return ce(e(t))
                } catch {}
            }
        return null
    }
    var Ne = Array.isArray
      , D = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , X = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , te = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , ve = []
      , Ee = -1;
    function C(e) {
        return {
            current: e
        }
    }
    function q(e) {
        0 > Ee || (e.current = ve[Ee],
        ve[Ee] = null,
        Ee--)
    }
    function k(e, t) {
        Ee++,
        ve[Ee] = e.current,
        e.current = t
    }
    var $ = C(null)
      , re = C(null)
      , fe = C(null)
      , _e = C(null);
    function nt(e, t) {
        switch (k(fe, t),
        k(re, e),
        k($, null),
        t.nodeType) {
        case 9:
        case 11:
            e = (e = t.documentElement) && (e = e.namespaceURI) ? mh(e) : 0;
            break;
        default:
            if (e = t.tagName,
            t = t.namespaceURI)
                t = mh(t),
                e = gh(t, e);
            else
                switch (e) {
                case "svg":
                    e = 1;
                    break;
                case "math":
                    e = 2;
                    break;
                default:
                    e = 0
                }
        }
        q($),
        k($, e)
    }
    function Be() {
        q($),
        q(re),
        q(fe)
    }
    function Zl(e) {
        e.memoizedState !== null && k(_e, e);
        var t = $.current
          , n = gh(t, e.type);
        t !== n && (k(re, e),
        k($, n))
    }
    function ti(e) {
        re.current === e && (q($),
        q(re)),
        _e.current === e && (q(_e),
        La._currentValue = te)
    }
    var Hr, Qo;
    function Bn(e) {
        if (Hr === void 0)
            try {
                throw Error()
            } catch (n) {
                var t = n.stack.trim().match(/\n( *(at )?)/);
                Hr = t && t[1] || "",
                Qo = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + Hr + e + Qo
    }
    var qr = !1;
    function Gr(e, t) {
        if (!e || qr)
            return "";
        qr = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var l = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (t) {
                            var Y = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(Y.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(Y, [])
                                } catch (L) {
                                    var M = L
                                }
                                Reflect.construct(e, [], Y)
                            } else {
                                try {
                                    Y.call()
                                } catch (L) {
                                    M = L
                                }
                                e.call(Y.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (L) {
                                M = L
                            }
                            (Y = e()) && typeof Y.catch == "function" && Y.catch(function() {})
                        }
                    } catch (L) {
                        if (L && M && typeof L.stack == "string")
                            return [L.stack, M.stack]
                    }
                    return [null, null]
                }
            };
            l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var i = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
            i && i.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var u = l.DetermineComponentFrameRoot()
              , h = u[0]
              , v = u[1];
            if (h && v) {
                var _ = h.split(`
`)
                  , R = v.split(`
`);
                for (i = l = 0; l < _.length && !_[l].includes("DetermineComponentFrameRoot"); )
                    l++;
                for (; i < R.length && !R[i].includes("DetermineComponentFrameRoot"); )
                    i++;
                if (l === _.length || i === R.length)
                    for (l = _.length - 1,
                    i = R.length - 1; 1 <= l && 0 <= i && _[l] !== R[i]; )
                        i--;
                for (; 1 <= l && 0 <= i; l--,
                i--)
                    if (_[l] !== R[i]) {
                        if (l !== 1 || i !== 1)
                            do
                                if (l--,
                                i--,
                                0 > i || _[l] !== R[i]) {
                                    var B = `
` + _[l].replace(" at new ", " at ");
                                    return e.displayName && B.includes("<anonymous>") && (B = B.replace("<anonymous>", e.displayName)),
                                    B
                                }
                            while (1 <= l && 0 <= i);
                        break
                    }
            }
        } finally {
            qr = !1,
            Error.prepareStackTrace = n
        }
        return (n = e ? e.displayName || e.name : "") ? Bn(n) : ""
    }
    function kg(e, t) {
        switch (e.tag) {
        case 26:
        case 27:
        case 5:
            return Bn(e.type);
        case 16:
            return Bn("Lazy");
        case 13:
            return e.child !== t && t !== null ? Bn("Suspense Fallback") : Bn("Suspense");
        case 19:
            return Bn("SuspenseList");
        case 0:
        case 15:
            return Gr(e.type, !1);
        case 11:
            return Gr(e.type.render, !1);
        case 1:
            return Gr(e.type, !0);
        case 31:
            return Bn("Activity");
        default:
            return ""
        }
    }
    function Xo(e) {
        try {
            var t = ""
              , n = null;
            do
                t += kg(e, n),
                n = e,
                e = e.return;
            while (e);
            return t
        } catch (l) {
            return `
Error generating stack: ` + l.message + `
` + l.stack
        }
    }
    var Yr = Object.prototype.hasOwnProperty
      , Vr = r.unstable_scheduleCallback
      , Qr = r.unstable_cancelCallback
      , Kg = r.unstable_shouldYield
      , Jg = r.unstable_requestPaint
      , ft = r.unstable_now
      , $g = r.unstable_getCurrentPriorityLevel
      , Zo = r.unstable_ImmediatePriority
      , ko = r.unstable_UserBlockingPriority
      , ni = r.unstable_NormalPriority
      , Fg = r.unstable_LowPriority
      , Ko = r.unstable_IdlePriority
      , Wg = r.log
      , Pg = r.unstable_setDisableYieldValue
      , kl = null
      , dt = null;
    function fn(e) {
        if (typeof Wg == "function" && Pg(e),
        dt && typeof dt.setStrictMode == "function")
            try {
                dt.setStrictMode(kl, e)
            } catch {}
    }
    var ht = Math.clz32 ? Math.clz32 : tp
      , Ig = Math.log
      , ep = Math.LN2;
    function tp(e) {
        return e >>>= 0,
        e === 0 ? 32 : 31 - (Ig(e) / ep | 0) | 0
    }
    var li = 256
      , ai = 262144
      , ii = 4194304;
    function Hn(e) {
        var t = e & 42;
        if (t !== 0)
            return t;
        switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
            return 64;
        case 128:
            return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
            return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return e & 62914560;
        case 67108864:
            return 67108864;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 0;
        default:
            return e
        }
    }
    function ri(e, t, n) {
        var l = e.pendingLanes;
        if (l === 0)
            return 0;
        var i = 0
          , u = e.suspendedLanes
          , h = e.pingedLanes;
        e = e.warmLanes;
        var v = l & 134217727;
        return v !== 0 ? (l = v & ~u,
        l !== 0 ? i = Hn(l) : (h &= v,
        h !== 0 ? i = Hn(h) : n || (n = v & ~e,
        n !== 0 && (i = Hn(n))))) : (v = l & ~u,
        v !== 0 ? i = Hn(v) : h !== 0 ? i = Hn(h) : n || (n = l & ~e,
        n !== 0 && (i = Hn(n)))),
        i === 0 ? 0 : t !== 0 && t !== i && (t & u) === 0 && (u = i & -i,
        n = t & -t,
        u >= n || u === 32 && (n & 4194048) !== 0) ? t : i
    }
    function Kl(e, t) {
        return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
    }
    function np(e, t) {
        switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
            return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function Jo() {
        var e = ii;
        return ii <<= 1,
        (ii & 62914560) === 0 && (ii = 4194304),
        e
    }
    function Xr(e) {
        for (var t = [], n = 0; 31 > n; n++)
            t.push(e);
        return t
    }
    function Jl(e, t) {
        e.pendingLanes |= t,
        t !== 268435456 && (e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0)
    }
    function lp(e, t, n, l, i, u) {
        var h = e.pendingLanes;
        e.pendingLanes = n,
        e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0,
        e.expiredLanes &= n,
        e.entangledLanes &= n,
        e.errorRecoveryDisabledLanes &= n,
        e.shellSuspendCounter = 0;
        var v = e.entanglements
          , _ = e.expirationTimes
          , R = e.hiddenUpdates;
        for (n = h & ~n; 0 < n; ) {
            var B = 31 - ht(n)
              , Y = 1 << B;
            v[B] = 0,
            _[B] = -1;
            var M = R[B];
            if (M !== null)
                for (R[B] = null,
                B = 0; B < M.length; B++) {
                    var L = M[B];
                    L !== null && (L.lane &= -536870913)
                }
            n &= ~Y
        }
        l !== 0 && $o(e, l, 0),
        u !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(h & ~t))
    }
    function $o(e, t, n) {
        e.pendingLanes |= t,
        e.suspendedLanes &= ~t;
        var l = 31 - ht(t);
        e.entangledLanes |= t,
        e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930
    }
    function Fo(e, t) {
        var n = e.entangledLanes |= t;
        for (e = e.entanglements; n; ) {
            var l = 31 - ht(n)
              , i = 1 << l;
            i & t | e[l] & t && (e[l] |= t),
            n &= ~i
        }
    }
    function Wo(e, t) {
        var n = t & -t;
        return n = (n & 42) !== 0 ? 1 : Zr(n),
        (n & (e.suspendedLanes | t)) !== 0 ? 0 : n
    }
    function Zr(e) {
        switch (e) {
        case 2:
            e = 1;
            break;
        case 8:
            e = 4;
            break;
        case 32:
            e = 16;
            break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            e = 128;
            break;
        case 268435456:
            e = 134217728;
            break;
        default:
            e = 0
        }
        return e
    }
    function kr(e) {
        return e &= -e,
        2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function Po() {
        var e = X.p;
        return e !== 0 ? e : (e = window.event,
        e === void 0 ? 32 : Hh(e.type))
    }
    function Io(e, t) {
        var n = X.p;
        try {
            return X.p = e,
            t()
        } finally {
            X.p = n
        }
    }
    var dn = Math.random().toString(36).slice(2)
      , $e = "__reactFiber$" + dn
      , at = "__reactProps$" + dn
      , nl = "__reactContainer$" + dn
      , Kr = "__reactEvents$" + dn
      , ap = "__reactListeners$" + dn
      , ip = "__reactHandles$" + dn
      , ec = "__reactResources$" + dn
      , $l = "__reactMarker$" + dn;
    function Jr(e) {
        delete e[$e],
        delete e[at],
        delete e[Kr],
        delete e[ap],
        delete e[ip]
    }
    function ll(e) {
        var t = e[$e];
        if (t)
            return t;
        for (var n = e.parentNode; n; ) {
            if (t = n[nl] || n[$e]) {
                if (n = t.alternate,
                t.child !== null || n !== null && n.child !== null)
                    for (e = wh(e); e !== null; ) {
                        if (n = e[$e])
                            return n;
                        e = wh(e)
                    }
                return t
            }
            e = n,
            n = e.parentNode
        }
        return null
    }
    function al(e) {
        if (e = e[$e] || e[nl]) {
            var t = e.tag;
            if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
                return e
        }
        return null
    }
    function Fl(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e.stateNode;
        throw Error(o(33))
    }
    function il(e) {
        var t = e[ec];
        return t || (t = e[ec] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        t
    }
    function ke(e) {
        e[$l] = !0
    }
    var tc = new Set
      , nc = {};
    function qn(e, t) {
        rl(e, t),
        rl(e + "Capture", t)
    }
    function rl(e, t) {
        for (nc[e] = t,
        e = 0; e < t.length; e++)
            tc.add(t[e])
    }
    var rp = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , lc = {}
      , ac = {};
    function sp(e) {
        return Yr.call(ac, e) ? !0 : Yr.call(lc, e) ? !1 : rp.test(e) ? ac[e] = !0 : (lc[e] = !0,
        !1)
    }
    function si(e, t, n) {
        if (sp(t))
            if (n === null)
                e.removeAttribute(t);
            else {
                switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                    e.removeAttribute(t);
                    return;
                case "boolean":
                    var l = t.toLowerCase().slice(0, 5);
                    if (l !== "data-" && l !== "aria-") {
                        e.removeAttribute(t);
                        return
                    }
                }
                e.setAttribute(t, "" + n)
            }
    }
    function ui(e, t, n) {
        if (n === null)
            e.removeAttribute(t);
        else {
            switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(t);
                return
            }
            e.setAttribute(t, "" + n)
        }
    }
    function Qt(e, t, n, l) {
        if (l === null)
            e.removeAttribute(n);
        else {
            switch (typeof l) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(n);
                return
            }
            e.setAttributeNS(t, n, "" + l)
        }
    }
    function St(e) {
        switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
        }
    }
    function ic(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }
    function up(e, t, n) {
        var l = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
        if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
            var i = l.get
              , u = l.set;
            return Object.defineProperty(e, t, {
                configurable: !0,
                get: function() {
                    return i.call(this)
                },
                set: function(h) {
                    n = "" + h,
                    u.call(this, h)
                }
            }),
            Object.defineProperty(e, t, {
                enumerable: l.enumerable
            }),
            {
                getValue: function() {
                    return n
                },
                setValue: function(h) {
                    n = "" + h
                },
                stopTracking: function() {
                    e._valueTracker = null,
                    delete e[t]
                }
            }
        }
    }
    function $r(e) {
        if (!e._valueTracker) {
            var t = ic(e) ? "checked" : "value";
            e._valueTracker = up(e, t, "" + e[t])
        }
    }
    function rc(e) {
        if (!e)
            return !1;
        var t = e._valueTracker;
        if (!t)
            return !0;
        var n = t.getValue()
          , l = "";
        return e && (l = ic(e) ? e.checked ? "true" : "false" : e.value),
        e = l,
        e !== n ? (t.setValue(e),
        !0) : !1
    }
    function oi(e) {
        if (e = e || (typeof document < "u" ? document : void 0),
        typeof e > "u")
            return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }
    var op = /[\n"\\]/g;
    function wt(e) {
        return e.replace(op, function(t) {
            return "\\" + t.charCodeAt(0).toString(16) + " "
        })
    }
    function Fr(e, t, n, l, i, u, h, v) {
        e.name = "",
        h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"),
        t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + St(t)) : e.value !== "" + St(t) && (e.value = "" + St(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"),
        t != null ? Wr(e, h, St(t)) : n != null ? Wr(e, h, St(n)) : l != null && e.removeAttribute("value"),
        i == null && u != null && (e.defaultChecked = !!u),
        i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"),
        v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.name = "" + St(v) : e.removeAttribute("name")
    }
    function sc(e, t, n, l, i, u, h, v) {
        if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u),
        t != null || n != null) {
            if (!(u !== "submit" && u !== "reset" || t != null)) {
                $r(e);
                return
            }
            n = n != null ? "" + St(n) : "",
            t = t != null ? "" + St(t) : n,
            v || t === e.value || (e.value = t),
            e.defaultValue = t
        }
        l = l ?? i,
        l = typeof l != "function" && typeof l != "symbol" && !!l,
        e.checked = v ? e.checked : !!l,
        e.defaultChecked = !!l,
        h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h),
        $r(e)
    }
    function Wr(e, t, n) {
        t === "number" && oi(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n)
    }
    function sl(e, t, n, l) {
        if (e = e.options,
        t) {
            t = {};
            for (var i = 0; i < n.length; i++)
                t["$" + n[i]] = !0;
            for (n = 0; n < e.length; n++)
                i = t.hasOwnProperty("$" + e[n].value),
                e[n].selected !== i && (e[n].selected = i),
                i && l && (e[n].defaultSelected = !0)
        } else {
            for (n = "" + St(n),
            t = null,
            i = 0; i < e.length; i++) {
                if (e[i].value === n) {
                    e[i].selected = !0,
                    l && (e[i].defaultSelected = !0);
                    return
                }
                t !== null || e[i].disabled || (t = e[i])
            }
            t !== null && (t.selected = !0)
        }
    }
    function uc(e, t, n) {
        if (t != null && (t = "" + St(t),
        t !== e.value && (e.value = t),
        n == null)) {
            e.defaultValue !== t && (e.defaultValue = t);
            return
        }
        e.defaultValue = n != null ? "" + St(n) : ""
    }
    function oc(e, t, n, l) {
        if (t == null) {
            if (l != null) {
                if (n != null)
                    throw Error(o(92));
                if (Ne(l)) {
                    if (1 < l.length)
                        throw Error(o(93));
                    l = l[0]
                }
                n = l
            }
            n == null && (n = ""),
            t = n
        }
        n = St(t),
        e.defaultValue = n,
        l = e.textContent,
        l === n && l !== "" && l !== null && (e.value = l),
        $r(e)
    }
    function ul(e, t) {
        if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && n.nodeType === 3) {
                n.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }
    var cp = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function cc(e, t, n) {
        var l = t.indexOf("--") === 0;
        n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || cp.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px"
    }
    function fc(e, t, n) {
        if (t != null && typeof t != "object")
            throw Error(o(62));
        if (e = e.style,
        n != null) {
            for (var l in n)
                !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
            for (var i in t)
                l = t[i],
                t.hasOwnProperty(i) && n[i] !== l && cc(e, i, l)
        } else
            for (var u in t)
                t.hasOwnProperty(u) && cc(e, u, t[u])
    }
    function Pr(e) {
        if (e.indexOf("-") === -1)
            return !1;
        switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
        }
    }
    var fp = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , dp = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function ci(e) {
        return dp.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e
    }
    function Xt() {}
    var Ir = null;
    function es(e) {
        return e = e.target || e.srcElement || window,
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
    }
    var ol = null
      , cl = null;
    function dc(e) {
        var t = al(e);
        if (t && (e = t.stateNode)) {
            var n = e[at] || null;
            e: switch (e = t.stateNode,
            t.type) {
            case "input":
                if (Fr(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name),
                t = n.name,
                n.type === "radio" && t != null) {
                    for (n = e; n.parentNode; )
                        n = n.parentNode;
                    for (n = n.querySelectorAll('input[name="' + wt("" + t) + '"][type="radio"]'),
                    t = 0; t < n.length; t++) {
                        var l = n[t];
                        if (l !== e && l.form === e.form) {
                            var i = l[at] || null;
                            if (!i)
                                throw Error(o(90));
                            Fr(l, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name)
                        }
                    }
                    for (t = 0; t < n.length; t++)
                        l = n[t],
                        l.form === e.form && rc(l)
                }
                break e;
            case "textarea":
                uc(e, n.value, n.defaultValue);
                break e;
            case "select":
                t = n.value,
                t != null && sl(e, !!n.multiple, t, !1)
            }
        }
    }
    var ts = !1;
    function hc(e, t, n) {
        if (ts)
            return e(t, n);
        ts = !0;
        try {
            var l = e(t);
            return l
        } finally {
            if (ts = !1,
            (ol !== null || cl !== null) && (Wi(),
            ol && (t = ol,
            e = cl,
            cl = ol = null,
            dc(t),
            e)))
                for (t = 0; t < e.length; t++)
                    dc(e[t])
        }
    }
    function Wl(e, t) {
        var n = e.stateNode;
        if (n === null)
            return null;
        var l = n[at] || null;
        if (l === null)
            return null;
        n = l[t];
        e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (l = !l.disabled) || (e = e.type,
            l = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
            e = !l;
            break e;
        default:
            e = !1
        }
        if (e)
            return null;
        if (n && typeof n != "function")
            throw Error(o(231, t, typeof n));
        return n
    }
    var Zt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , ns = !1;
    if (Zt)
        try {
            var Pl = {};
            Object.defineProperty(Pl, "passive", {
                get: function() {
                    ns = !0
                }
            }),
            window.addEventListener("test", Pl, Pl),
            window.removeEventListener("test", Pl, Pl)
        } catch {
            ns = !1
        }
    var hn = null
      , ls = null
      , fi = null;
    function mc() {
        if (fi)
            return fi;
        var e, t = ls, n = t.length, l, i = "value"in hn ? hn.value : hn.textContent, u = i.length;
        for (e = 0; e < n && t[e] === i[e]; e++)
            ;
        var h = n - e;
        for (l = 1; l <= h && t[n - l] === i[u - l]; l++)
            ;
        return fi = i.slice(e, 1 < l ? 1 - l : void 0)
    }
    function di(e) {
        var t = e.keyCode;
        return "charCode"in e ? (e = e.charCode,
        e === 0 && t === 13 && (e = 13)) : e = t,
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
    }
    function hi() {
        return !0
    }
    function gc() {
        return !1
    }
    function it(e) {
        function t(n, l, i, u, h) {
            this._reactName = n,
            this._targetInst = i,
            this.type = l,
            this.nativeEvent = u,
            this.target = h,
            this.currentTarget = null;
            for (var v in e)
                e.hasOwnProperty(v) && (n = e[v],
                this[v] = n ? n(u) : u[v]);
            return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? hi : gc,
            this.isPropagationStopped = gc,
            this
        }
        return x(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var n = this.nativeEvent;
                n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
                this.isDefaultPrevented = hi)
            },
            stopPropagation: function() {
                var n = this.nativeEvent;
                n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
                this.isPropagationStopped = hi)
            },
            persist: function() {},
            isPersistent: hi
        }),
        t
    }
    var Gn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, mi = it(Gn), Il = x({}, Gn, {
        view: 0,
        detail: 0
    }), hp = it(Il), as, is, ea, gi = x({}, Il, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: ss,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX"in e ? e.movementX : (e !== ea && (ea && e.type === "mousemove" ? (as = e.screenX - ea.screenX,
            is = e.screenY - ea.screenY) : is = as = 0,
            ea = e),
            as)
        },
        movementY: function(e) {
            return "movementY"in e ? e.movementY : is
        }
    }), pc = it(gi), mp = x({}, gi, {
        dataTransfer: 0
    }), gp = it(mp), pp = x({}, Il, {
        relatedTarget: 0
    }), rs = it(pp), yp = x({}, Gn, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), vp = it(yp), xp = x({}, Gn, {
        clipboardData: function(e) {
            return "clipboardData"in e ? e.clipboardData : window.clipboardData
        }
    }), bp = it(xp), Sp = x({}, Gn, {
        data: 0
    }), yc = it(Sp), wp = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    }, Ep = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    }, _p = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function Np(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = _p[e]) ? !!t[e] : !1
    }
    function ss() {
        return Np
    }
    var Cp = x({}, Il, {
        key: function(e) {
            if (e.key) {
                var t = wp[e.key] || e.key;
                if (t !== "Unidentified")
                    return t
            }
            return e.type === "keypress" ? (e = di(e),
            e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ep[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: ss,
        charCode: function(e) {
            return e.type === "keypress" ? di(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? di(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    })
      , jp = it(Cp)
      , Tp = x({}, gi, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , vc = it(Tp)
      , Op = x({}, Il, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: ss
    })
      , Ap = it(Op)
      , Rp = x({}, Gn, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , Mp = it(Rp)
      , zp = x({}, gi, {
        deltaX: function(e) {
            return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , Lp = it(zp)
      , Dp = x({}, Gn, {
        newState: 0,
        oldState: 0
    })
      , Up = it(Dp)
      , Bp = [9, 13, 27, 32]
      , us = Zt && "CompositionEvent"in window
      , ta = null;
    Zt && "documentMode"in document && (ta = document.documentMode);
    var Hp = Zt && "TextEvent"in window && !ta
      , xc = Zt && (!us || ta && 8 < ta && 11 >= ta)
      , bc = " "
      , Sc = !1;
    function wc(e, t) {
        switch (e) {
        case "keyup":
            return Bp.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function Ec(e) {
        return e = e.detail,
        typeof e == "object" && "data"in e ? e.data : null
    }
    var fl = !1;
    function qp(e, t) {
        switch (e) {
        case "compositionend":
            return Ec(t);
        case "keypress":
            return t.which !== 32 ? null : (Sc = !0,
            bc);
        case "textInput":
            return e = t.data,
            e === bc && Sc ? null : e;
        default:
            return null
        }
    }
    function Gp(e, t) {
        if (fl)
            return e === "compositionend" || !us && wc(e, t) ? (e = mc(),
            fi = ls = hn = null,
            fl = !1,
            e) : null;
        switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return xc && t.locale !== "ko" ? null : t.data;
        default:
            return null
        }
    }
    var Yp = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function _c(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === "input" ? !!Yp[e.type] : t === "textarea"
    }
    function Nc(e, t, n, l) {
        ol ? cl ? cl.push(l) : cl = [l] : ol = l,
        t = ar(t, "onChange"),
        0 < t.length && (n = new mi("onChange","change",null,n,l),
        e.push({
            event: n,
            listeners: t
        }))
    }
    var na = null
      , la = null;
    function Vp(e) {
        uh(e, 0)
    }
    function pi(e) {
        var t = Fl(e);
        if (rc(t))
            return e
    }
    function Cc(e, t) {
        if (e === "change")
            return t
    }
    var jc = !1;
    if (Zt) {
        var os;
        if (Zt) {
            var cs = "oninput"in document;
            if (!cs) {
                var Tc = document.createElement("div");
                Tc.setAttribute("oninput", "return;"),
                cs = typeof Tc.oninput == "function"
            }
            os = cs
        } else
            os = !1;
        jc = os && (!document.documentMode || 9 < document.documentMode)
    }
    function Oc() {
        na && (na.detachEvent("onpropertychange", Ac),
        la = na = null)
    }
    function Ac(e) {
        if (e.propertyName === "value" && pi(la)) {
            var t = [];
            Nc(t, la, e, es(e)),
            hc(Vp, t)
        }
    }
    function Qp(e, t, n) {
        e === "focusin" ? (Oc(),
        na = t,
        la = n,
        na.attachEvent("onpropertychange", Ac)) : e === "focusout" && Oc()
    }
    function Xp(e) {
        if (e === "selectionchange" || e === "keyup" || e === "keydown")
            return pi(la)
    }
    function Zp(e, t) {
        if (e === "click")
            return pi(t)
    }
    function kp(e, t) {
        if (e === "input" || e === "change")
            return pi(t)
    }
    function Kp(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
    }
    var mt = typeof Object.is == "function" ? Object.is : Kp;
    function aa(e, t) {
        if (mt(e, t))
            return !0;
        if (typeof e != "object" || e === null || typeof t != "object" || t === null)
            return !1;
        var n = Object.keys(e)
          , l = Object.keys(t);
        if (n.length !== l.length)
            return !1;
        for (l = 0; l < n.length; l++) {
            var i = n[l];
            if (!Yr.call(t, i) || !mt(e[i], t[i]))
                return !1
        }
        return !0
    }
    function Rc(e) {
        for (; e && e.firstChild; )
            e = e.firstChild;
        return e
    }
    function Mc(e, t) {
        var n = Rc(e);
        e = 0;
        for (var l; n; ) {
            if (n.nodeType === 3) {
                if (l = e + n.textContent.length,
                e <= t && l >= t)
                    return {
                        node: n,
                        offset: t - e
                    };
                e = l
            }
            e: {
                for (; n; ) {
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break e
                    }
                    n = n.parentNode
                }
                n = void 0
            }
            n = Rc(n)
        }
    }
    function zc(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? zc(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }
    function Lc(e) {
        e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
        for (var t = oi(e.document); t instanceof e.HTMLIFrameElement; ) {
            try {
                var n = typeof t.contentWindow.location.href == "string"
            } catch {
                n = !1
            }
            if (n)
                e = t.contentWindow;
            else
                break;
            t = oi(e.document)
        }
        return t
    }
    function fs(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
    }
    var Jp = Zt && "documentMode"in document && 11 >= document.documentMode
      , dl = null
      , ds = null
      , ia = null
      , hs = !1;
    function Dc(e, t, n) {
        var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        hs || dl == null || dl !== oi(l) || (l = dl,
        "selectionStart"in l && fs(l) ? l = {
            start: l.selectionStart,
            end: l.selectionEnd
        } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(),
        l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset
        }),
        ia && aa(ia, l) || (ia = l,
        l = ar(ds, "onSelect"),
        0 < l.length && (t = new mi("onSelect","select",null,t,n),
        e.push({
            event: t,
            listeners: l
        }),
        t.target = dl)))
    }
    function Yn(e, t) {
        var n = {};
        return n[e.toLowerCase()] = t.toLowerCase(),
        n["Webkit" + e] = "webkit" + t,
        n["Moz" + e] = "moz" + t,
        n
    }
    var hl = {
        animationend: Yn("Animation", "AnimationEnd"),
        animationiteration: Yn("Animation", "AnimationIteration"),
        animationstart: Yn("Animation", "AnimationStart"),
        transitionrun: Yn("Transition", "TransitionRun"),
        transitionstart: Yn("Transition", "TransitionStart"),
        transitioncancel: Yn("Transition", "TransitionCancel"),
        transitionend: Yn("Transition", "TransitionEnd")
    }
      , ms = {}
      , Uc = {};
    Zt && (Uc = document.createElement("div").style,
    "AnimationEvent"in window || (delete hl.animationend.animation,
    delete hl.animationiteration.animation,
    delete hl.animationstart.animation),
    "TransitionEvent"in window || delete hl.transitionend.transition);
    function Vn(e) {
        if (ms[e])
            return ms[e];
        if (!hl[e])
            return e;
        var t = hl[e], n;
        for (n in t)
            if (t.hasOwnProperty(n) && n in Uc)
                return ms[e] = t[n];
        return e
    }
    var Bc = Vn("animationend")
      , Hc = Vn("animationiteration")
      , qc = Vn("animationstart")
      , $p = Vn("transitionrun")
      , Fp = Vn("transitionstart")
      , Wp = Vn("transitioncancel")
      , Gc = Vn("transitionend")
      , Yc = new Map
      , gs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    gs.push("scrollEnd");
    function Mt(e, t) {
        Yc.set(e, t),
        qn(t, [e])
    }
    var yi = typeof reportError == "function" ? reportError : function(e) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var t = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
                error: e
            });
            if (!window.dispatchEvent(t))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", e);
            return
        }
        console.error(e)
    }
      , Et = []
      , ml = 0
      , ps = 0;
    function vi() {
        for (var e = ml, t = ps = ml = 0; t < e; ) {
            var n = Et[t];
            Et[t++] = null;
            var l = Et[t];
            Et[t++] = null;
            var i = Et[t];
            Et[t++] = null;
            var u = Et[t];
            if (Et[t++] = null,
            l !== null && i !== null) {
                var h = l.pending;
                h === null ? i.next = i : (i.next = h.next,
                h.next = i),
                l.pending = i
            }
            u !== 0 && Vc(n, i, u)
        }
    }
    function xi(e, t, n, l) {
        Et[ml++] = e,
        Et[ml++] = t,
        Et[ml++] = n,
        Et[ml++] = l,
        ps |= l,
        e.lanes |= l,
        e = e.alternate,
        e !== null && (e.lanes |= l)
    }
    function ys(e, t, n, l) {
        return xi(e, t, n, l),
        bi(e)
    }
    function Qn(e, t) {
        return xi(e, null, null, t),
        bi(e)
    }
    function Vc(e, t, n) {
        e.lanes |= n;
        var l = e.alternate;
        l !== null && (l.lanes |= n);
        for (var i = !1, u = e.return; u !== null; )
            u.childLanes |= n,
            l = u.alternate,
            l !== null && (l.childLanes |= n),
            u.tag === 22 && (e = u.stateNode,
            e === null || e._visibility & 1 || (i = !0)),
            e = u,
            u = u.return;
        return e.tag === 3 ? (u = e.stateNode,
        i && t !== null && (i = 31 - ht(n),
        e = u.hiddenUpdates,
        l = e[i],
        l === null ? e[i] = [t] : l.push(t),
        t.lane = n | 536870912),
        u) : null
    }
    function bi(e) {
        if (50 < ja)
            throw ja = 0,
            Cu = null,
            Error(o(185));
        for (var t = e.return; t !== null; )
            e = t,
            t = e.return;
        return e.tag === 3 ? e.stateNode : null
    }
    var gl = {};
    function Pp(e, t, n, l) {
        this.tag = e,
        this.key = n,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.refCleanup = this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = l,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function gt(e, t, n, l) {
        return new Pp(e,t,n,l)
    }
    function vs(e) {
        return e = e.prototype,
        !(!e || !e.isReactComponent)
    }
    function kt(e, t) {
        var n = e.alternate;
        return n === null ? (n = gt(e.tag, t, e.key, e.mode),
        n.elementType = e.elementType,
        n.type = e.type,
        n.stateNode = e.stateNode,
        n.alternate = e,
        e.alternate = n) : (n.pendingProps = t,
        n.type = e.type,
        n.flags = 0,
        n.subtreeFlags = 0,
        n.deletions = null),
        n.flags = e.flags & 65011712,
        n.childLanes = e.childLanes,
        n.lanes = e.lanes,
        n.child = e.child,
        n.memoizedProps = e.memoizedProps,
        n.memoizedState = e.memoizedState,
        n.updateQueue = e.updateQueue,
        t = e.dependencies,
        n.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        },
        n.sibling = e.sibling,
        n.index = e.index,
        n.ref = e.ref,
        n.refCleanup = e.refCleanup,
        n
    }
    function Qc(e, t) {
        e.flags &= 65011714;
        var n = e.alternate;
        return n === null ? (e.childLanes = 0,
        e.lanes = t,
        e.child = null,
        e.subtreeFlags = 0,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.updateQueue = null,
        e.dependencies = null,
        e.stateNode = null) : (e.childLanes = n.childLanes,
        e.lanes = n.lanes,
        e.child = n.child,
        e.subtreeFlags = 0,
        e.deletions = null,
        e.memoizedProps = n.memoizedProps,
        e.memoizedState = n.memoizedState,
        e.updateQueue = n.updateQueue,
        e.type = n.type,
        t = n.dependencies,
        e.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }),
        e
    }
    function Si(e, t, n, l, i, u) {
        var h = 0;
        if (l = e,
        typeof e == "function")
            vs(e) && (h = 1);
        else if (typeof e == "string")
            h = ly(e, n, $.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
        else
            e: switch (e) {
            case we:
                return e = gt(31, n, t, i),
                e.elementType = we,
                e.lanes = u,
                e;
            case T:
                return Xn(n.children, i, u, t);
            case N:
                h = 8,
                i |= 24;
                break;
            case z:
                return e = gt(12, n, t, i | 2),
                e.elementType = z,
                e.lanes = u,
                e;
            case W:
                return e = gt(13, n, t, i),
                e.elementType = W,
                e.lanes = u,
                e;
            case oe:
                return e = gt(19, n, t, i),
                e.elementType = oe,
                e.lanes = u,
                e;
            default:
                if (typeof e == "object" && e !== null)
                    switch (e.$$typeof) {
                    case V:
                        h = 10;
                        break e;
                    case U:
                        h = 9;
                        break e;
                    case J:
                        h = 11;
                        break e;
                    case P:
                        h = 14;
                        break e;
                    case pe:
                        h = 16,
                        l = null;
                        break e
                    }
                h = 29,
                n = Error(o(130, e === null ? "null" : typeof e, "")),
                l = null
            }
        return t = gt(h, n, t, i),
        t.elementType = e,
        t.type = l,
        t.lanes = u,
        t
    }
    function Xn(e, t, n, l) {
        return e = gt(7, e, l, t),
        e.lanes = n,
        e
    }
    function xs(e, t, n) {
        return e = gt(6, e, null, t),
        e.lanes = n,
        e
    }
    function Xc(e) {
        var t = gt(18, null, null, 0);
        return t.stateNode = e,
        t
    }
    function bs(e, t, n) {
        return t = gt(4, e.children !== null ? e.children : [], e.key, t),
        t.lanes = n,
        t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        },
        t
    }
    var Zc = new WeakMap;
    function _t(e, t) {
        if (typeof e == "object" && e !== null) {
            var n = Zc.get(e);
            return n !== void 0 ? n : (t = {
                value: e,
                source: t,
                stack: Xo(t)
            },
            Zc.set(e, t),
            t)
        }
        return {
            value: e,
            source: t,
            stack: Xo(t)
        }
    }
    var pl = []
      , yl = 0
      , wi = null
      , ra = 0
      , Nt = []
      , Ct = 0
      , mn = null
      , Ut = 1
      , Bt = "";
    function Kt(e, t) {
        pl[yl++] = ra,
        pl[yl++] = wi,
        wi = e,
        ra = t
    }
    function kc(e, t, n) {
        Nt[Ct++] = Ut,
        Nt[Ct++] = Bt,
        Nt[Ct++] = mn,
        mn = e;
        var l = Ut;
        e = Bt;
        var i = 32 - ht(l) - 1;
        l &= ~(1 << i),
        n += 1;
        var u = 32 - ht(t) + i;
        if (30 < u) {
            var h = i - i % 5;
            u = (l & (1 << h) - 1).toString(32),
            l >>= h,
            i -= h,
            Ut = 1 << 32 - ht(t) + i | n << i | l,
            Bt = u + e
        } else
            Ut = 1 << u | n << i | l,
            Bt = e
    }
    function Ss(e) {
        e.return !== null && (Kt(e, 1),
        kc(e, 1, 0))
    }
    function ws(e) {
        for (; e === wi; )
            wi = pl[--yl],
            pl[yl] = null,
            ra = pl[--yl],
            pl[yl] = null;
        for (; e === mn; )
            mn = Nt[--Ct],
            Nt[Ct] = null,
            Bt = Nt[--Ct],
            Nt[Ct] = null,
            Ut = Nt[--Ct],
            Nt[Ct] = null
    }
    function Kc(e, t) {
        Nt[Ct++] = Ut,
        Nt[Ct++] = Bt,
        Nt[Ct++] = mn,
        Ut = t.id,
        Bt = t.overflow,
        mn = e
    }
    var Fe = null
      , Me = null
      , ye = !1
      , gn = null
      , jt = !1
      , Es = Error(o(519));
    function pn(e) {
        var t = Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw sa(_t(t, e)),
        Es
    }
    function Jc(e) {
        var t = e.stateNode
          , n = e.type
          , l = e.memoizedProps;
        switch (t[$e] = e,
        t[at] = l,
        n) {
        case "dialog":
            he("cancel", t),
            he("close", t);
            break;
        case "iframe":
        case "object":
        case "embed":
            he("load", t);
            break;
        case "video":
        case "audio":
            for (n = 0; n < Oa.length; n++)
                he(Oa[n], t);
            break;
        case "source":
            he("error", t);
            break;
        case "img":
        case "image":
        case "link":
            he("error", t),
            he("load", t);
            break;
        case "details":
            he("toggle", t);
            break;
        case "input":
            he("invalid", t),
            sc(t, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, !0);
            break;
        case "select":
            he("invalid", t);
            break;
        case "textarea":
            he("invalid", t),
            oc(t, l.value, l.defaultValue, l.children)
        }
        n = l.children,
        typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || dh(t.textContent, n) ? (l.popover != null && (he("beforetoggle", t),
        he("toggle", t)),
        l.onScroll != null && he("scroll", t),
        l.onScrollEnd != null && he("scrollend", t),
        l.onClick != null && (t.onclick = Xt),
        t = !0) : t = !1,
        t || pn(e, !0)
    }
    function $c(e) {
        for (Fe = e.return; Fe; )
            switch (Fe.tag) {
            case 5:
            case 31:
            case 13:
                jt = !1;
                return;
            case 27:
            case 3:
                jt = !0;
                return;
            default:
                Fe = Fe.return
            }
    }
    function vl(e) {
        if (e !== Fe)
            return !1;
        if (!ye)
            return $c(e),
            ye = !0,
            !1;
        var t = e.tag, n;
        if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type,
        n = !(n !== "form" && n !== "button") || Yu(e.type, e.memoizedProps)),
        n = !n),
        n && Me && pn(e),
        $c(e),
        t === 13) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(o(317));
            Me = Sh(e)
        } else if (t === 31) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(o(317));
            Me = Sh(e)
        } else
            t === 27 ? (t = Me,
            An(e.type) ? (e = ku,
            ku = null,
            Me = e) : Me = t) : Me = Fe ? Ot(e.stateNode.nextSibling) : null;
        return !0
    }
    function Zn() {
        Me = Fe = null,
        ye = !1
    }
    function _s() {
        var e = gn;
        return e !== null && (ot === null ? ot = e : ot.push.apply(ot, e),
        gn = null),
        e
    }
    function sa(e) {
        gn === null ? gn = [e] : gn.push(e)
    }
    var Ns = C(null)
      , kn = null
      , Jt = null;
    function yn(e, t, n) {
        k(Ns, t._currentValue),
        t._currentValue = n
    }
    function $t(e) {
        e._currentValue = Ns.current,
        q(Ns)
    }
    function Cs(e, t, n) {
        for (; e !== null; ) {
            var l = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t,
            l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t),
            e === n)
                break;
            e = e.return
        }
    }
    function js(e, t, n, l) {
        var i = e.child;
        for (i !== null && (i.return = e); i !== null; ) {
            var u = i.dependencies;
            if (u !== null) {
                var h = i.child;
                u = u.firstContext;
                e: for (; u !== null; ) {
                    var v = u;
                    u = i;
                    for (var _ = 0; _ < t.length; _++)
                        if (v.context === t[_]) {
                            u.lanes |= n,
                            v = u.alternate,
                            v !== null && (v.lanes |= n),
                            Cs(u.return, n, e),
                            l || (h = null);
                            break e
                        }
                    u = v.next
                }
            } else if (i.tag === 18) {
                if (h = i.return,
                h === null)
                    throw Error(o(341));
                h.lanes |= n,
                u = h.alternate,
                u !== null && (u.lanes |= n),
                Cs(h, n, e),
                h = null
            } else
                h = i.child;
            if (h !== null)
                h.return = i;
            else
                for (h = i; h !== null; ) {
                    if (h === e) {
                        h = null;
                        break
                    }
                    if (i = h.sibling,
                    i !== null) {
                        i.return = h.return,
                        h = i;
                        break
                    }
                    h = h.return
                }
            i = h
        }
    }
    function xl(e, t, n, l) {
        e = null;
        for (var i = t, u = !1; i !== null; ) {
            if (!u) {
                if ((i.flags & 524288) !== 0)
                    u = !0;
                else if ((i.flags & 262144) !== 0)
                    break
            }
            if (i.tag === 10) {
                var h = i.alternate;
                if (h === null)
                    throw Error(o(387));
                if (h = h.memoizedProps,
                h !== null) {
                    var v = i.type;
                    mt(i.pendingProps.value, h.value) || (e !== null ? e.push(v) : e = [v])
                }
            } else if (i === _e.current) {
                if (h = i.alternate,
                h === null)
                    throw Error(o(387));
                h.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(La) : e = [La])
            }
            i = i.return
        }
        e !== null && js(t, e, n, l),
        t.flags |= 262144
    }
    function Ei(e) {
        for (e = e.firstContext; e !== null; ) {
            if (!mt(e.context._currentValue, e.memoizedValue))
                return !0;
            e = e.next
        }
        return !1
    }
    function Kn(e) {
        kn = e,
        Jt = null,
        e = e.dependencies,
        e !== null && (e.firstContext = null)
    }
    function We(e) {
        return Fc(kn, e)
    }
    function _i(e, t) {
        return kn === null && Kn(e),
        Fc(e, t)
    }
    function Fc(e, t) {
        var n = t._currentValue;
        if (t = {
            context: t,
            memoizedValue: n,
            next: null
        },
        Jt === null) {
            if (e === null)
                throw Error(o(308));
            Jt = t,
            e.dependencies = {
                lanes: 0,
                firstContext: t
            },
            e.flags |= 524288
        } else
            Jt = Jt.next = t;
        return n
    }
    var Ip = typeof AbortController < "u" ? AbortController : function() {
        var e = []
          , t = this.signal = {
            aborted: !1,
            addEventListener: function(n, l) {
                e.push(l)
            }
        };
        this.abort = function() {
            t.aborted = !0,
            e.forEach(function(n) {
                return n()
            })
        }
    }
      , e0 = r.unstable_scheduleCallback
      , t0 = r.unstable_NormalPriority
      , Ge = {
        $$typeof: V,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
    };
    function Ts() {
        return {
            controller: new Ip,
            data: new Map,
            refCount: 0
        }
    }
    function ua(e) {
        e.refCount--,
        e.refCount === 0 && e0(t0, function() {
            e.controller.abort()
        })
    }
    var oa = null
      , Os = 0
      , bl = 0
      , Sl = null;
    function n0(e, t) {
        if (oa === null) {
            var n = oa = [];
            Os = 0,
            bl = Mu(),
            Sl = {
                status: "pending",
                value: void 0,
                then: function(l) {
                    n.push(l)
                }
            }
        }
        return Os++,
        t.then(Wc, Wc),
        t
    }
    function Wc() {
        if (--Os === 0 && oa !== null) {
            Sl !== null && (Sl.status = "fulfilled");
            var e = oa;
            oa = null,
            bl = 0,
            Sl = null;
            for (var t = 0; t < e.length; t++)
                (0,
                e[t])()
        }
    }
    function l0(e, t) {
        var n = []
          , l = {
            status: "pending",
            value: null,
            reason: null,
            then: function(i) {
                n.push(i)
            }
        };
        return e.then(function() {
            l.status = "fulfilled",
            l.value = t;
            for (var i = 0; i < n.length; i++)
                (0,
                n[i])(t)
        }, function(i) {
            for (l.status = "rejected",
            l.reason = i,
            i = 0; i < n.length; i++)
                (0,
                n[i])(void 0)
        }),
        l
    }
    var Pc = D.S;
    D.S = function(e, t) {
        Ud = ft(),
        typeof t == "object" && t !== null && typeof t.then == "function" && n0(e, t),
        Pc !== null && Pc(e, t)
    }
    ;
    var Jn = C(null);
    function As() {
        var e = Jn.current;
        return e !== null ? e : Re.pooledCache
    }
    function Ni(e, t) {
        t === null ? k(Jn, Jn.current) : k(Jn, t.pool)
    }
    function Ic() {
        var e = As();
        return e === null ? null : {
            parent: Ge._currentValue,
            pool: e
        }
    }
    var wl = Error(o(460))
      , Rs = Error(o(474))
      , Ci = Error(o(542))
      , ji = {
        then: function() {}
    };
    function ef(e) {
        return e = e.status,
        e === "fulfilled" || e === "rejected"
    }
    function tf(e, t, n) {
        switch (n = e[n],
        n === void 0 ? e.push(t) : n !== t && (t.then(Xt, Xt),
        t = n),
        t.status) {
        case "fulfilled":
            return t.value;
        case "rejected":
            throw e = t.reason,
            lf(e),
            e;
        default:
            if (typeof t.status == "string")
                t.then(Xt, Xt);
            else {
                if (e = Re,
                e !== null && 100 < e.shellSuspendCounter)
                    throw Error(o(482));
                e = t,
                e.status = "pending",
                e.then(function(l) {
                    if (t.status === "pending") {
                        var i = t;
                        i.status = "fulfilled",
                        i.value = l
                    }
                }, function(l) {
                    if (t.status === "pending") {
                        var i = t;
                        i.status = "rejected",
                        i.reason = l
                    }
                })
            }
            switch (t.status) {
            case "fulfilled":
                return t.value;
            case "rejected":
                throw e = t.reason,
                lf(e),
                e
            }
            throw Fn = t,
            wl
        }
    }
    function $n(e) {
        try {
            var t = e._init;
            return t(e._payload)
        } catch (n) {
            throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Fn = n,
            wl) : n
        }
    }
    var Fn = null;
    function nf() {
        if (Fn === null)
            throw Error(o(459));
        var e = Fn;
        return Fn = null,
        e
    }
    function lf(e) {
        if (e === wl || e === Ci)
            throw Error(o(483))
    }
    var El = null
      , ca = 0;
    function Ti(e) {
        var t = ca;
        return ca += 1,
        El === null && (El = []),
        tf(El, e, t)
    }
    function fa(e, t) {
        t = t.props.ref,
        e.ref = t !== void 0 ? t : null
    }
    function Oi(e, t) {
        throw t.$$typeof === w ? Error(o(525)) : (e = Object.prototype.toString.call(t),
        Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)))
    }
    function af(e) {
        function t(O, j) {
            if (e) {
                var A = O.deletions;
                A === null ? (O.deletions = [j],
                O.flags |= 16) : A.push(j)
            }
        }
        function n(O, j) {
            if (!e)
                return null;
            for (; j !== null; )
                t(O, j),
                j = j.sibling;
            return null
        }
        function l(O) {
            for (var j = new Map; O !== null; )
                O.key !== null ? j.set(O.key, O) : j.set(O.index, O),
                O = O.sibling;
            return j
        }
        function i(O, j) {
            return O = kt(O, j),
            O.index = 0,
            O.sibling = null,
            O
        }
        function u(O, j, A) {
            return O.index = A,
            e ? (A = O.alternate,
            A !== null ? (A = A.index,
            A < j ? (O.flags |= 67108866,
            j) : A) : (O.flags |= 67108866,
            j)) : (O.flags |= 1048576,
            j)
        }
        function h(O) {
            return e && O.alternate === null && (O.flags |= 67108866),
            O
        }
        function v(O, j, A, G) {
            return j === null || j.tag !== 6 ? (j = xs(A, O.mode, G),
            j.return = O,
            j) : (j = i(j, A),
            j.return = O,
            j)
        }
        function _(O, j, A, G) {
            var ee = A.type;
            return ee === T ? B(O, j, A.props.children, G, A.key) : j !== null && (j.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === pe && $n(ee) === j.type) ? (j = i(j, A.props),
            fa(j, A),
            j.return = O,
            j) : (j = Si(A.type, A.key, A.props, null, O.mode, G),
            fa(j, A),
            j.return = O,
            j)
        }
        function R(O, j, A, G) {
            return j === null || j.tag !== 4 || j.stateNode.containerInfo !== A.containerInfo || j.stateNode.implementation !== A.implementation ? (j = bs(A, O.mode, G),
            j.return = O,
            j) : (j = i(j, A.children || []),
            j.return = O,
            j)
        }
        function B(O, j, A, G, ee) {
            return j === null || j.tag !== 7 ? (j = Xn(A, O.mode, G, ee),
            j.return = O,
            j) : (j = i(j, A),
            j.return = O,
            j)
        }
        function Y(O, j, A) {
            if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
                return j = xs("" + j, O.mode, A),
                j.return = O,
                j;
            if (typeof j == "object" && j !== null) {
                switch (j.$$typeof) {
                case S:
                    return A = Si(j.type, j.key, j.props, null, O.mode, A),
                    fa(A, j),
                    A.return = O,
                    A;
                case E:
                    return j = bs(j, O.mode, A),
                    j.return = O,
                    j;
                case pe:
                    return j = $n(j),
                    Y(O, j, A)
                }
                if (Ne(j) || K(j))
                    return j = Xn(j, O.mode, A, null),
                    j.return = O,
                    j;
                if (typeof j.then == "function")
                    return Y(O, Ti(j), A);
                if (j.$$typeof === V)
                    return Y(O, _i(O, j), A);
                Oi(O, j)
            }
            return null
        }
        function M(O, j, A, G) {
            var ee = j !== null ? j.key : null;
            if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
                return ee !== null ? null : v(O, j, "" + A, G);
            if (typeof A == "object" && A !== null) {
                switch (A.$$typeof) {
                case S:
                    return A.key === ee ? _(O, j, A, G) : null;
                case E:
                    return A.key === ee ? R(O, j, A, G) : null;
                case pe:
                    return A = $n(A),
                    M(O, j, A, G)
                }
                if (Ne(A) || K(A))
                    return ee !== null ? null : B(O, j, A, G, null);
                if (typeof A.then == "function")
                    return M(O, j, Ti(A), G);
                if (A.$$typeof === V)
                    return M(O, j, _i(O, A), G);
                Oi(O, A)
            }
            return null
        }
        function L(O, j, A, G, ee) {
            if (typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint")
                return O = O.get(A) || null,
                v(j, O, "" + G, ee);
            if (typeof G == "object" && G !== null) {
                switch (G.$$typeof) {
                case S:
                    return O = O.get(G.key === null ? A : G.key) || null,
                    _(j, O, G, ee);
                case E:
                    return O = O.get(G.key === null ? A : G.key) || null,
                    R(j, O, G, ee);
                case pe:
                    return G = $n(G),
                    L(O, j, A, G, ee)
                }
                if (Ne(G) || K(G))
                    return O = O.get(A) || null,
                    B(j, O, G, ee, null);
                if (typeof G.then == "function")
                    return L(O, j, A, Ti(G), ee);
                if (G.$$typeof === V)
                    return L(O, j, A, _i(j, G), ee);
                Oi(j, G)
            }
            return null
        }
        function F(O, j, A, G) {
            for (var ee = null, xe = null, I = j, ue = j = 0, ge = null; I !== null && ue < A.length; ue++) {
                I.index > ue ? (ge = I,
                I = null) : ge = I.sibling;
                var be = M(O, I, A[ue], G);
                if (be === null) {
                    I === null && (I = ge);
                    break
                }
                e && I && be.alternate === null && t(O, I),
                j = u(be, j, ue),
                xe === null ? ee = be : xe.sibling = be,
                xe = be,
                I = ge
            }
            if (ue === A.length)
                return n(O, I),
                ye && Kt(O, ue),
                ee;
            if (I === null) {
                for (; ue < A.length; ue++)
                    I = Y(O, A[ue], G),
                    I !== null && (j = u(I, j, ue),
                    xe === null ? ee = I : xe.sibling = I,
                    xe = I);
                return ye && Kt(O, ue),
                ee
            }
            for (I = l(I); ue < A.length; ue++)
                ge = L(I, O, ue, A[ue], G),
                ge !== null && (e && ge.alternate !== null && I.delete(ge.key === null ? ue : ge.key),
                j = u(ge, j, ue),
                xe === null ? ee = ge : xe.sibling = ge,
                xe = ge);
            return e && I.forEach(function(Dn) {
                return t(O, Dn)
            }),
            ye && Kt(O, ue),
            ee
        }
        function ne(O, j, A, G) {
            if (A == null)
                throw Error(o(151));
            for (var ee = null, xe = null, I = j, ue = j = 0, ge = null, be = A.next(); I !== null && !be.done; ue++,
            be = A.next()) {
                I.index > ue ? (ge = I,
                I = null) : ge = I.sibling;
                var Dn = M(O, I, be.value, G);
                if (Dn === null) {
                    I === null && (I = ge);
                    break
                }
                e && I && Dn.alternate === null && t(O, I),
                j = u(Dn, j, ue),
                xe === null ? ee = Dn : xe.sibling = Dn,
                xe = Dn,
                I = ge
            }
            if (be.done)
                return n(O, I),
                ye && Kt(O, ue),
                ee;
            if (I === null) {
                for (; !be.done; ue++,
                be = A.next())
                    be = Y(O, be.value, G),
                    be !== null && (j = u(be, j, ue),
                    xe === null ? ee = be : xe.sibling = be,
                    xe = be);
                return ye && Kt(O, ue),
                ee
            }
            for (I = l(I); !be.done; ue++,
            be = A.next())
                be = L(I, O, ue, be.value, G),
                be !== null && (e && be.alternate !== null && I.delete(be.key === null ? ue : be.key),
                j = u(be, j, ue),
                xe === null ? ee = be : xe.sibling = be,
                xe = be);
            return e && I.forEach(function(my) {
                return t(O, my)
            }),
            ye && Kt(O, ue),
            ee
        }
        function Ae(O, j, A, G) {
            if (typeof A == "object" && A !== null && A.type === T && A.key === null && (A = A.props.children),
            typeof A == "object" && A !== null) {
                switch (A.$$typeof) {
                case S:
                    e: {
                        for (var ee = A.key; j !== null; ) {
                            if (j.key === ee) {
                                if (ee = A.type,
                                ee === T) {
                                    if (j.tag === 7) {
                                        n(O, j.sibling),
                                        G = i(j, A.props.children),
                                        G.return = O,
                                        O = G;
                                        break e
                                    }
                                } else if (j.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === pe && $n(ee) === j.type) {
                                    n(O, j.sibling),
                                    G = i(j, A.props),
                                    fa(G, A),
                                    G.return = O,
                                    O = G;
                                    break e
                                }
                                n(O, j);
                                break
                            } else
                                t(O, j);
                            j = j.sibling
                        }
                        A.type === T ? (G = Xn(A.props.children, O.mode, G, A.key),
                        G.return = O,
                        O = G) : (G = Si(A.type, A.key, A.props, null, O.mode, G),
                        fa(G, A),
                        G.return = O,
                        O = G)
                    }
                    return h(O);
                case E:
                    e: {
                        for (ee = A.key; j !== null; ) {
                            if (j.key === ee)
                                if (j.tag === 4 && j.stateNode.containerInfo === A.containerInfo && j.stateNode.implementation === A.implementation) {
                                    n(O, j.sibling),
                                    G = i(j, A.children || []),
                                    G.return = O,
                                    O = G;
                                    break e
                                } else {
                                    n(O, j);
                                    break
                                }
                            else
                                t(O, j);
                            j = j.sibling
                        }
                        G = bs(A, O.mode, G),
                        G.return = O,
                        O = G
                    }
                    return h(O);
                case pe:
                    return A = $n(A),
                    Ae(O, j, A, G)
                }
                if (Ne(A))
                    return F(O, j, A, G);
                if (K(A)) {
                    if (ee = K(A),
                    typeof ee != "function")
                        throw Error(o(150));
                    return A = ee.call(A),
                    ne(O, j, A, G)
                }
                if (typeof A.then == "function")
                    return Ae(O, j, Ti(A), G);
                if (A.$$typeof === V)
                    return Ae(O, j, _i(O, A), G);
                Oi(O, A)
            }
            return typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint" ? (A = "" + A,
            j !== null && j.tag === 6 ? (n(O, j.sibling),
            G = i(j, A),
            G.return = O,
            O = G) : (n(O, j),
            G = xs(A, O.mode, G),
            G.return = O,
            O = G),
            h(O)) : n(O, j)
        }
        return function(O, j, A, G) {
            try {
                ca = 0;
                var ee = Ae(O, j, A, G);
                return El = null,
                ee
            } catch (I) {
                if (I === wl || I === Ci)
                    throw I;
                var xe = gt(29, I, null, O.mode);
                return xe.lanes = G,
                xe.return = O,
                xe
            }
        }
    }
    var Wn = af(!0)
      , rf = af(!1)
      , vn = !1;
    function Ms(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }
    function zs(e, t) {
        e = e.updateQueue,
        t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null
        })
    }
    function xn(e) {
        return {
            lane: e,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function bn(e, t, n) {
        var l = e.updateQueue;
        if (l === null)
            return null;
        if (l = l.shared,
        (Se & 2) !== 0) {
            var i = l.pending;
            return i === null ? t.next = t : (t.next = i.next,
            i.next = t),
            l.pending = t,
            t = bi(e),
            Vc(e, null, n),
            t
        }
        return xi(e, l, t, n),
        bi(e)
    }
    function da(e, t, n) {
        if (t = t.updateQueue,
        t !== null && (t = t.shared,
        (n & 4194048) !== 0)) {
            var l = t.lanes;
            l &= e.pendingLanes,
            n |= l,
            t.lanes = n,
            Fo(e, n)
        }
    }
    function Ls(e, t) {
        var n = e.updateQueue
          , l = e.alternate;
        if (l !== null && (l = l.updateQueue,
        n === l)) {
            var i = null
              , u = null;
            if (n = n.firstBaseUpdate,
            n !== null) {
                do {
                    var h = {
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: null,
                        next: null
                    };
                    u === null ? i = u = h : u = u.next = h,
                    n = n.next
                } while (n !== null);
                u === null ? i = u = t : u = u.next = t
            } else
                i = u = t;
            n = {
                baseState: l.baseState,
                firstBaseUpdate: i,
                lastBaseUpdate: u,
                shared: l.shared,
                callbacks: l.callbacks
            },
            e.updateQueue = n;
            return
        }
        e = n.lastBaseUpdate,
        e === null ? n.firstBaseUpdate = t : e.next = t,
        n.lastBaseUpdate = t
    }
    var Ds = !1;
    function ha() {
        if (Ds) {
            var e = Sl;
            if (e !== null)
                throw e
        }
    }
    function ma(e, t, n, l) {
        Ds = !1;
        var i = e.updateQueue;
        vn = !1;
        var u = i.firstBaseUpdate
          , h = i.lastBaseUpdate
          , v = i.shared.pending;
        if (v !== null) {
            i.shared.pending = null;
            var _ = v
              , R = _.next;
            _.next = null,
            h === null ? u = R : h.next = R,
            h = _;
            var B = e.alternate;
            B !== null && (B = B.updateQueue,
            v = B.lastBaseUpdate,
            v !== h && (v === null ? B.firstBaseUpdate = R : v.next = R,
            B.lastBaseUpdate = _))
        }
        if (u !== null) {
            var Y = i.baseState;
            h = 0,
            B = R = _ = null,
            v = u;
            do {
                var M = v.lane & -536870913
                  , L = M !== v.lane;
                if (L ? (me & M) === M : (l & M) === M) {
                    M !== 0 && M === bl && (Ds = !0),
                    B !== null && (B = B.next = {
                        lane: 0,
                        tag: v.tag,
                        payload: v.payload,
                        callback: null,
                        next: null
                    });
                    e: {
                        var F = e
                          , ne = v;
                        M = t;
                        var Ae = n;
                        switch (ne.tag) {
                        case 1:
                            if (F = ne.payload,
                            typeof F == "function") {
                                Y = F.call(Ae, Y, M);
                                break e
                            }
                            Y = F;
                            break e;
                        case 3:
                            F.flags = F.flags & -65537 | 128;
                        case 0:
                            if (F = ne.payload,
                            M = typeof F == "function" ? F.call(Ae, Y, M) : F,
                            M == null)
                                break e;
                            Y = x({}, Y, M);
                            break e;
                        case 2:
                            vn = !0
                        }
                    }
                    M = v.callback,
                    M !== null && (e.flags |= 64,
                    L && (e.flags |= 8192),
                    L = i.callbacks,
                    L === null ? i.callbacks = [M] : L.push(M))
                } else
                    L = {
                        lane: M,
                        tag: v.tag,
                        payload: v.payload,
                        callback: v.callback,
                        next: null
                    },
                    B === null ? (R = B = L,
                    _ = Y) : B = B.next = L,
                    h |= M;
                if (v = v.next,
                v === null) {
                    if (v = i.shared.pending,
                    v === null)
                        break;
                    L = v,
                    v = L.next,
                    L.next = null,
                    i.lastBaseUpdate = L,
                    i.shared.pending = null
                }
            } while (!0);
            B === null && (_ = Y),
            i.baseState = _,
            i.firstBaseUpdate = R,
            i.lastBaseUpdate = B,
            u === null && (i.shared.lanes = 0),
            Nn |= h,
            e.lanes = h,
            e.memoizedState = Y
        }
    }
    function sf(e, t) {
        if (typeof e != "function")
            throw Error(o(191, e));
        e.call(t)
    }
    function uf(e, t) {
        var n = e.callbacks;
        if (n !== null)
            for (e.callbacks = null,
            e = 0; e < n.length; e++)
                sf(n[e], t)
    }
    var _l = C(null)
      , Ai = C(0);
    function of(e, t) {
        e = an,
        k(Ai, e),
        k(_l, t),
        an = e | t.baseLanes
    }
    function Us() {
        k(Ai, an),
        k(_l, _l.current)
    }
    function Bs() {
        an = Ai.current,
        q(_l),
        q(Ai)
    }
    var pt = C(null)
      , Tt = null;
    function Sn(e) {
        var t = e.alternate;
        k(He, He.current & 1),
        k(pt, e),
        Tt === null && (t === null || _l.current !== null || t.memoizedState !== null) && (Tt = e)
    }
    function Hs(e) {
        k(He, He.current),
        k(pt, e),
        Tt === null && (Tt = e)
    }
    function cf(e) {
        e.tag === 22 ? (k(He, He.current),
        k(pt, e),
        Tt === null && (Tt = e)) : wn()
    }
    function wn() {
        k(He, He.current),
        k(pt, pt.current)
    }
    function yt(e) {
        q(pt),
        Tt === e && (Tt = null),
        q(He)
    }
    var He = C(0);
    function Ri(e) {
        for (var t = e; t !== null; ) {
            if (t.tag === 13) {
                var n = t.memoizedState;
                if (n !== null && (n = n.dehydrated,
                n === null || Xu(n) || Zu(n)))
                    return t
            } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
                if ((t.flags & 128) !== 0)
                    return t
            } else if (t.child !== null) {
                t.child.return = t,
                t = t.child;
                continue
            }
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return null;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
        return null
    }
    var Ft = 0
      , se = null
      , Te = null
      , Ye = null
      , Mi = !1
      , Nl = !1
      , Pn = !1
      , zi = 0
      , ga = 0
      , Cl = null
      , a0 = 0;
    function De() {
        throw Error(o(321))
    }
    function qs(e, t) {
        if (t === null)
            return !1;
        for (var n = 0; n < t.length && n < e.length; n++)
            if (!mt(e[n], t[n]))
                return !1;
        return !0
    }
    function Gs(e, t, n, l, i, u) {
        return Ft = u,
        se = t,
        t.memoizedState = null,
        t.updateQueue = null,
        t.lanes = 0,
        D.H = e === null || e.memoizedState === null ? Kf : tu,
        Pn = !1,
        u = n(l, i),
        Pn = !1,
        Nl && (u = df(t, n, l, i)),
        ff(e),
        u
    }
    function ff(e) {
        D.H = va;
        var t = Te !== null && Te.next !== null;
        if (Ft = 0,
        Ye = Te = se = null,
        Mi = !1,
        ga = 0,
        Cl = null,
        t)
            throw Error(o(300));
        e === null || Ve || (e = e.dependencies,
        e !== null && Ei(e) && (Ve = !0))
    }
    function df(e, t, n, l) {
        se = e;
        var i = 0;
        do {
            if (Nl && (Cl = null),
            ga = 0,
            Nl = !1,
            25 <= i)
                throw Error(o(301));
            if (i += 1,
            Ye = Te = null,
            e.updateQueue != null) {
                var u = e.updateQueue;
                u.lastEffect = null,
                u.events = null,
                u.stores = null,
                u.memoCache != null && (u.memoCache.index = 0)
            }
            D.H = Jf,
            u = t(n, l)
        } while (Nl);
        return u
    }
    function i0() {
        var e = D.H
          , t = e.useState()[0];
        return t = typeof t.then == "function" ? pa(t) : t,
        e = e.useState()[0],
        (Te !== null ? Te.memoizedState : null) !== e && (se.flags |= 1024),
        t
    }
    function Ys() {
        var e = zi !== 0;
        return zi = 0,
        e
    }
    function Vs(e, t, n) {
        t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~n
    }
    function Qs(e) {
        if (Mi) {
            for (e = e.memoizedState; e !== null; ) {
                var t = e.queue;
                t !== null && (t.pending = null),
                e = e.next
            }
            Mi = !1
        }
        Ft = 0,
        Ye = Te = se = null,
        Nl = !1,
        ga = zi = 0,
        Cl = null
    }
    function lt() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Ye === null ? se.memoizedState = Ye = e : Ye = Ye.next = e,
        Ye
    }
    function qe() {
        if (Te === null) {
            var e = se.alternate;
            e = e !== null ? e.memoizedState : null
        } else
            e = Te.next;
        var t = Ye === null ? se.memoizedState : Ye.next;
        if (t !== null)
            Ye = t,
            Te = e;
        else {
            if (e === null)
                throw se.alternate === null ? Error(o(467)) : Error(o(310));
            Te = e,
            e = {
                memoizedState: Te.memoizedState,
                baseState: Te.baseState,
                baseQueue: Te.baseQueue,
                queue: Te.queue,
                next: null
            },
            Ye === null ? se.memoizedState = Ye = e : Ye = Ye.next = e
        }
        return Ye
    }
    function Li() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function pa(e) {
        var t = ga;
        return ga += 1,
        Cl === null && (Cl = []),
        e = tf(Cl, e, t),
        t = se,
        (Ye === null ? t.memoizedState : Ye.next) === null && (t = t.alternate,
        D.H = t === null || t.memoizedState === null ? Kf : tu),
        e
    }
    function Di(e) {
        if (e !== null && typeof e == "object") {
            if (typeof e.then == "function")
                return pa(e);
            if (e.$$typeof === V)
                return We(e)
        }
        throw Error(o(438, String(e)))
    }
    function Xs(e) {
        var t = null
          , n = se.updateQueue;
        if (n !== null && (t = n.memoCache),
        t == null) {
            var l = se.alternate;
            l !== null && (l = l.updateQueue,
            l !== null && (l = l.memoCache,
            l != null && (t = {
                data: l.data.map(function(i) {
                    return i.slice()
                }),
                index: 0
            })))
        }
        if (t == null && (t = {
            data: [],
            index: 0
        }),
        n === null && (n = Li(),
        se.updateQueue = n),
        n.memoCache = t,
        n = t.data[t.index],
        n === void 0)
            for (n = t.data[t.index] = Array(e),
            l = 0; l < e; l++)
                n[l] = Q;
        return t.index++,
        n
    }
    function Wt(e, t) {
        return typeof t == "function" ? t(e) : t
    }
    function Ui(e) {
        var t = qe();
        return Zs(t, Te, e)
    }
    function Zs(e, t, n) {
        var l = e.queue;
        if (l === null)
            throw Error(o(311));
        l.lastRenderedReducer = n;
        var i = e.baseQueue
          , u = l.pending;
        if (u !== null) {
            if (i !== null) {
                var h = i.next;
                i.next = u.next,
                u.next = h
            }
            t.baseQueue = i = u,
            l.pending = null
        }
        if (u = e.baseState,
        i === null)
            e.memoizedState = u;
        else {
            t = i.next;
            var v = h = null
              , _ = null
              , R = t
              , B = !1;
            do {
                var Y = R.lane & -536870913;
                if (Y !== R.lane ? (me & Y) === Y : (Ft & Y) === Y) {
                    var M = R.revertLane;
                    if (M === 0)
                        _ !== null && (_ = _.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: R.action,
                            hasEagerState: R.hasEagerState,
                            eagerState: R.eagerState,
                            next: null
                        }),
                        Y === bl && (B = !0);
                    else if ((Ft & M) === M) {
                        R = R.next,
                        M === bl && (B = !0);
                        continue
                    } else
                        Y = {
                            lane: 0,
                            revertLane: R.revertLane,
                            gesture: null,
                            action: R.action,
                            hasEagerState: R.hasEagerState,
                            eagerState: R.eagerState,
                            next: null
                        },
                        _ === null ? (v = _ = Y,
                        h = u) : _ = _.next = Y,
                        se.lanes |= M,
                        Nn |= M;
                    Y = R.action,
                    Pn && n(u, Y),
                    u = R.hasEagerState ? R.eagerState : n(u, Y)
                } else
                    M = {
                        lane: Y,
                        revertLane: R.revertLane,
                        gesture: R.gesture,
                        action: R.action,
                        hasEagerState: R.hasEagerState,
                        eagerState: R.eagerState,
                        next: null
                    },
                    _ === null ? (v = _ = M,
                    h = u) : _ = _.next = M,
                    se.lanes |= Y,
                    Nn |= Y;
                R = R.next
            } while (R !== null && R !== t);
            if (_ === null ? h = u : _.next = v,
            !mt(u, e.memoizedState) && (Ve = !0,
            B && (n = Sl,
            n !== null)))
                throw n;
            e.memoizedState = u,
            e.baseState = h,
            e.baseQueue = _,
            l.lastRenderedState = u
        }
        return i === null && (l.lanes = 0),
        [e.memoizedState, l.dispatch]
    }
    function ks(e) {
        var t = qe()
          , n = t.queue;
        if (n === null)
            throw Error(o(311));
        n.lastRenderedReducer = e;
        var l = n.dispatch
          , i = n.pending
          , u = t.memoizedState;
        if (i !== null) {
            n.pending = null;
            var h = i = i.next;
            do
                u = e(u, h.action),
                h = h.next;
            while (h !== i);
            mt(u, t.memoizedState) || (Ve = !0),
            t.memoizedState = u,
            t.baseQueue === null && (t.baseState = u),
            n.lastRenderedState = u
        }
        return [u, l]
    }
    function hf(e, t, n) {
        var l = se
          , i = qe()
          , u = ye;
        if (u) {
            if (n === void 0)
                throw Error(o(407));
            n = n()
        } else
            n = t();
        var h = !mt((Te || i).memoizedState, n);
        if (h && (i.memoizedState = n,
        Ve = !0),
        i = i.queue,
        $s(pf.bind(null, l, i, e), [e]),
        i.getSnapshot !== t || h || Ye !== null && Ye.memoizedState.tag & 1) {
            if (l.flags |= 2048,
            jl(9, {
                destroy: void 0
            }, gf.bind(null, l, i, n, t), null),
            Re === null)
                throw Error(o(349));
            u || (Ft & 127) !== 0 || mf(l, t, n)
        }
        return n
    }
    function mf(e, t, n) {
        e.flags |= 16384,
        e = {
            getSnapshot: t,
            value: n
        },
        t = se.updateQueue,
        t === null ? (t = Li(),
        se.updateQueue = t,
        t.stores = [e]) : (n = t.stores,
        n === null ? t.stores = [e] : n.push(e))
    }
    function gf(e, t, n, l) {
        t.value = n,
        t.getSnapshot = l,
        yf(t) && vf(e)
    }
    function pf(e, t, n) {
        return n(function() {
            yf(t) && vf(e)
        })
    }
    function yf(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !mt(e, n)
        } catch {
            return !0
        }
    }
    function vf(e) {
        var t = Qn(e, 2);
        t !== null && ct(t, e, 2)
    }
    function Ks(e) {
        var t = lt();
        if (typeof e == "function") {
            var n = e;
            if (e = n(),
            Pn) {
                fn(!0);
                try {
                    n()
                } finally {
                    fn(!1)
                }
            }
        }
        return t.memoizedState = t.baseState = e,
        t.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Wt,
            lastRenderedState: e
        },
        t
    }
    function xf(e, t, n, l) {
        return e.baseState = n,
        Zs(e, Te, typeof l == "function" ? l : Wt)
    }
    function r0(e, t, n, l, i) {
        if (qi(e))
            throw Error(o(485));
        if (e = t.action,
        e !== null) {
            var u = {
                payload: i,
                action: e,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(h) {
                    u.listeners.push(h)
                }
            };
            D.T !== null ? n(!0) : u.isTransition = !1,
            l(u),
            n = t.pending,
            n === null ? (u.next = t.pending = u,
            bf(t, u)) : (u.next = n.next,
            t.pending = n.next = u)
        }
    }
    function bf(e, t) {
        var n = t.action
          , l = t.payload
          , i = e.state;
        if (t.isTransition) {
            var u = D.T
              , h = {};
            D.T = h;
            try {
                var v = n(i, l)
                  , _ = D.S;
                _ !== null && _(h, v),
                Sf(e, t, v)
            } catch (R) {
                Js(e, t, R)
            } finally {
                u !== null && h.types !== null && (u.types = h.types),
                D.T = u
            }
        } else
            try {
                u = n(i, l),
                Sf(e, t, u)
            } catch (R) {
                Js(e, t, R)
            }
    }
    function Sf(e, t, n) {
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(function(l) {
            wf(e, t, l)
        }, function(l) {
            return Js(e, t, l)
        }) : wf(e, t, n)
    }
    function wf(e, t, n) {
        t.status = "fulfilled",
        t.value = n,
        Ef(t),
        e.state = n,
        t = e.pending,
        t !== null && (n = t.next,
        n === t ? e.pending = null : (n = n.next,
        t.next = n,
        bf(e, n)))
    }
    function Js(e, t, n) {
        var l = e.pending;
        if (e.pending = null,
        l !== null) {
            l = l.next;
            do
                t.status = "rejected",
                t.reason = n,
                Ef(t),
                t = t.next;
            while (t !== l)
        }
        e.action = null
    }
    function Ef(e) {
        e = e.listeners;
        for (var t = 0; t < e.length; t++)
            (0,
            e[t])()
    }
    function _f(e, t) {
        return t
    }
    function Nf(e, t) {
        if (ye) {
            var n = Re.formState;
            if (n !== null) {
                e: {
                    var l = se;
                    if (ye) {
                        if (Me) {
                            t: {
                                for (var i = Me, u = jt; i.nodeType !== 8; ) {
                                    if (!u) {
                                        i = null;
                                        break t
                                    }
                                    if (i = Ot(i.nextSibling),
                                    i === null) {
                                        i = null;
                                        break t
                                    }
                                }
                                u = i.data,
                                i = u === "F!" || u === "F" ? i : null
                            }
                            if (i) {
                                Me = Ot(i.nextSibling),
                                l = i.data === "F!";
                                break e
                            }
                        }
                        pn(l)
                    }
                    l = !1
                }
                l && (t = n[0])
            }
        }
        return n = lt(),
        n.memoizedState = n.baseState = t,
        l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: _f,
            lastRenderedState: t
        },
        n.queue = l,
        n = Xf.bind(null, se, l),
        l.dispatch = n,
        l = Ks(!1),
        u = eu.bind(null, se, !1, l.queue),
        l = lt(),
        i = {
            state: t,
            dispatch: null,
            action: e,
            pending: null
        },
        l.queue = i,
        n = r0.bind(null, se, i, u, n),
        i.dispatch = n,
        l.memoizedState = e,
        [t, n, !1]
    }
    function Cf(e) {
        var t = qe();
        return jf(t, Te, e)
    }
    function jf(e, t, n) {
        if (t = Zs(e, t, _f)[0],
        e = Ui(Wt)[0],
        typeof t == "object" && t !== null && typeof t.then == "function")
            try {
                var l = pa(t)
            } catch (h) {
                throw h === wl ? Ci : h
            }
        else
            l = t;
        t = qe();
        var i = t.queue
          , u = i.dispatch;
        return n !== t.memoizedState && (se.flags |= 2048,
        jl(9, {
            destroy: void 0
        }, s0.bind(null, i, n), null)),
        [l, u, e]
    }
    function s0(e, t) {
        e.action = t
    }
    function Tf(e) {
        var t = qe()
          , n = Te;
        if (n !== null)
            return jf(t, n, e);
        qe(),
        t = t.memoizedState,
        n = qe();
        var l = n.queue.dispatch;
        return n.memoizedState = e,
        [t, l, !1]
    }
    function jl(e, t, n, l) {
        return e = {
            tag: e,
            create: n,
            deps: l,
            inst: t,
            next: null
        },
        t = se.updateQueue,
        t === null && (t = Li(),
        se.updateQueue = t),
        n = t.lastEffect,
        n === null ? t.lastEffect = e.next = e : (l = n.next,
        n.next = e,
        e.next = l,
        t.lastEffect = e),
        e
    }
    function Of() {
        return qe().memoizedState
    }
    function Bi(e, t, n, l) {
        var i = lt();
        se.flags |= e,
        i.memoizedState = jl(1 | t, {
            destroy: void 0
        }, n, l === void 0 ? null : l)
    }
    function Hi(e, t, n, l) {
        var i = qe();
        l = l === void 0 ? null : l;
        var u = i.memoizedState.inst;
        Te !== null && l !== null && qs(l, Te.memoizedState.deps) ? i.memoizedState = jl(t, u, n, l) : (se.flags |= e,
        i.memoizedState = jl(1 | t, u, n, l))
    }
    function Af(e, t) {
        Bi(8390656, 8, e, t)
    }
    function $s(e, t) {
        Hi(2048, 8, e, t)
    }
    function u0(e) {
        se.flags |= 4;
        var t = se.updateQueue;
        if (t === null)
            t = Li(),
            se.updateQueue = t,
            t.events = [e];
        else {
            var n = t.events;
            n === null ? t.events = [e] : n.push(e)
        }
    }
    function Rf(e) {
        var t = qe().memoizedState;
        return u0({
            ref: t,
            nextImpl: e
        }),
        function() {
            if ((Se & 2) !== 0)
                throw Error(o(440));
            return t.impl.apply(void 0, arguments)
        }
    }
    function Mf(e, t) {
        return Hi(4, 2, e, t)
    }
    function zf(e, t) {
        return Hi(4, 4, e, t)
    }
    function Lf(e, t) {
        if (typeof t == "function") {
            e = e();
            var n = t(e);
            return function() {
                typeof n == "function" ? n() : t(null)
            }
        }
        if (t != null)
            return e = e(),
            t.current = e,
            function() {
                t.current = null
            }
    }
    function Df(e, t, n) {
        n = n != null ? n.concat([e]) : null,
        Hi(4, 4, Lf.bind(null, t, e), n)
    }
    function Fs() {}
    function Uf(e, t) {
        var n = qe();
        t = t === void 0 ? null : t;
        var l = n.memoizedState;
        return t !== null && qs(t, l[1]) ? l[0] : (n.memoizedState = [e, t],
        e)
    }
    function Bf(e, t) {
        var n = qe();
        t = t === void 0 ? null : t;
        var l = n.memoizedState;
        if (t !== null && qs(t, l[1]))
            return l[0];
        if (l = e(),
        Pn) {
            fn(!0);
            try {
                e()
            } finally {
                fn(!1)
            }
        }
        return n.memoizedState = [l, t],
        l
    }
    function Ws(e, t, n) {
        return n === void 0 || (Ft & 1073741824) !== 0 && (me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n,
        e = Hd(),
        se.lanes |= e,
        Nn |= e,
        n)
    }
    function Hf(e, t, n, l) {
        return mt(n, t) ? n : _l.current !== null ? (e = Ws(e, n, l),
        mt(e, t) || (Ve = !0),
        e) : (Ft & 42) === 0 || (Ft & 1073741824) !== 0 && (me & 261930) === 0 ? (Ve = !0,
        e.memoizedState = n) : (e = Hd(),
        se.lanes |= e,
        Nn |= e,
        t)
    }
    function qf(e, t, n, l, i) {
        var u = X.p;
        X.p = u !== 0 && 8 > u ? u : 8;
        var h = D.T
          , v = {};
        D.T = v,
        eu(e, !1, t, n);
        try {
            var _ = i()
              , R = D.S;
            if (R !== null && R(v, _),
            _ !== null && typeof _ == "object" && typeof _.then == "function") {
                var B = l0(_, l);
                ya(e, t, B, bt(e))
            } else
                ya(e, t, l, bt(e))
        } catch (Y) {
            ya(e, t, {
                then: function() {},
                status: "rejected",
                reason: Y
            }, bt())
        } finally {
            X.p = u,
            h !== null && v.types !== null && (h.types = v.types),
            D.T = h
        }
    }
    function o0() {}
    function Ps(e, t, n, l) {
        if (e.tag !== 5)
            throw Error(o(476));
        var i = Gf(e).queue;
        qf(e, i, t, te, n === null ? o0 : function() {
            return Yf(e),
            n(l)
        }
        )
    }
    function Gf(e) {
        var t = e.memoizedState;
        if (t !== null)
            return t;
        t = {
            memoizedState: te,
            baseState: te,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Wt,
                lastRenderedState: te
            },
            next: null
        };
        var n = {};
        return t.next = {
            memoizedState: n,
            baseState: n,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Wt,
                lastRenderedState: n
            },
            next: null
        },
        e.memoizedState = t,
        e = e.alternate,
        e !== null && (e.memoizedState = t),
        t
    }
    function Yf(e) {
        var t = Gf(e);
        t.next === null && (t = e.alternate.memoizedState),
        ya(e, t.next.queue, {}, bt())
    }
    function Is() {
        return We(La)
    }
    function Vf() {
        return qe().memoizedState
    }
    function Qf() {
        return qe().memoizedState
    }
    function c0(e) {
        for (var t = e.return; t !== null; ) {
            switch (t.tag) {
            case 24:
            case 3:
                var n = bt();
                e = xn(n);
                var l = bn(t, e, n);
                l !== null && (ct(l, t, n),
                da(l, t, n)),
                t = {
                    cache: Ts()
                },
                e.payload = t;
                return
            }
            t = t.return
        }
    }
    function f0(e, t, n) {
        var l = bt();
        n = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        qi(e) ? Zf(t, n) : (n = ys(e, t, n, l),
        n !== null && (ct(n, e, l),
        kf(n, t, l)))
    }
    function Xf(e, t, n) {
        var l = bt();
        ya(e, t, n, l)
    }
    function ya(e, t, n, l) {
        var i = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (qi(e))
            Zf(t, i);
        else {
            var u = e.alternate;
            if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer,
            u !== null))
                try {
                    var h = t.lastRenderedState
                      , v = u(h, n);
                    if (i.hasEagerState = !0,
                    i.eagerState = v,
                    mt(v, h))
                        return xi(e, t, i, 0),
                        Re === null && vi(),
                        !1
                } catch {}
            if (n = ys(e, t, i, l),
            n !== null)
                return ct(n, e, l),
                kf(n, t, l),
                !0
        }
        return !1
    }
    function eu(e, t, n, l) {
        if (l = {
            lane: 2,
            revertLane: Mu(),
            gesture: null,
            action: l,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        qi(e)) {
            if (t)
                throw Error(o(479))
        } else
            t = ys(e, n, l, 2),
            t !== null && ct(t, e, 2)
    }
    function qi(e) {
        var t = e.alternate;
        return e === se || t !== null && t === se
    }
    function Zf(e, t) {
        Nl = Mi = !0;
        var n = e.pending;
        n === null ? t.next = t : (t.next = n.next,
        n.next = t),
        e.pending = t
    }
    function kf(e, t, n) {
        if ((n & 4194048) !== 0) {
            var l = t.lanes;
            l &= e.pendingLanes,
            n |= l,
            t.lanes = n,
            Fo(e, n)
        }
    }
    var va = {
        readContext: We,
        use: Di,
        useCallback: De,
        useContext: De,
        useEffect: De,
        useImperativeHandle: De,
        useLayoutEffect: De,
        useInsertionEffect: De,
        useMemo: De,
        useReducer: De,
        useRef: De,
        useState: De,
        useDebugValue: De,
        useDeferredValue: De,
        useTransition: De,
        useSyncExternalStore: De,
        useId: De,
        useHostTransitionStatus: De,
        useFormState: De,
        useActionState: De,
        useOptimistic: De,
        useMemoCache: De,
        useCacheRefresh: De
    };
    va.useEffectEvent = De;
    var Kf = {
        readContext: We,
        use: Di,
        useCallback: function(e, t) {
            return lt().memoizedState = [e, t === void 0 ? null : t],
            e
        },
        useContext: We,
        useEffect: Af,
        useImperativeHandle: function(e, t, n) {
            n = n != null ? n.concat([e]) : null,
            Bi(4194308, 4, Lf.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return Bi(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            Bi(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = lt();
            t = t === void 0 ? null : t;
            var l = e();
            if (Pn) {
                fn(!0);
                try {
                    e()
                } finally {
                    fn(!1)
                }
            }
            return n.memoizedState = [l, t],
            l
        },
        useReducer: function(e, t, n) {
            var l = lt();
            if (n !== void 0) {
                var i = n(t);
                if (Pn) {
                    fn(!0);
                    try {
                        n(t)
                    } finally {
                        fn(!1)
                    }
                }
            } else
                i = t;
            return l.memoizedState = l.baseState = i,
            e = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: i
            },
            l.queue = e,
            e = e.dispatch = f0.bind(null, se, e),
            [l.memoizedState, e]
        },
        useRef: function(e) {
            var t = lt();
            return e = {
                current: e
            },
            t.memoizedState = e
        },
        useState: function(e) {
            e = Ks(e);
            var t = e.queue
              , n = Xf.bind(null, se, t);
            return t.dispatch = n,
            [e.memoizedState, n]
        },
        useDebugValue: Fs,
        useDeferredValue: function(e, t) {
            var n = lt();
            return Ws(n, e, t)
        },
        useTransition: function() {
            var e = Ks(!1);
            return e = qf.bind(null, se, e.queue, !0, !1),
            lt().memoizedState = e,
            [!1, e]
        },
        useSyncExternalStore: function(e, t, n) {
            var l = se
              , i = lt();
            if (ye) {
                if (n === void 0)
                    throw Error(o(407));
                n = n()
            } else {
                if (n = t(),
                Re === null)
                    throw Error(o(349));
                (me & 127) !== 0 || mf(l, t, n)
            }
            i.memoizedState = n;
            var u = {
                value: n,
                getSnapshot: t
            };
            return i.queue = u,
            Af(pf.bind(null, l, u, e), [e]),
            l.flags |= 2048,
            jl(9, {
                destroy: void 0
            }, gf.bind(null, l, u, n, t), null),
            n
        },
        useId: function() {
            var e = lt()
              , t = Re.identifierPrefix;
            if (ye) {
                var n = Bt
                  , l = Ut;
                n = (l & ~(1 << 32 - ht(l) - 1)).toString(32) + n,
                t = "_" + t + "R_" + n,
                n = zi++,
                0 < n && (t += "H" + n.toString(32)),
                t += "_"
            } else
                n = a0++,
                t = "_" + t + "r_" + n.toString(32) + "_";
            return e.memoizedState = t
        },
        useHostTransitionStatus: Is,
        useFormState: Nf,
        useActionState: Nf,
        useOptimistic: function(e) {
            var t = lt();
            t.memoizedState = t.baseState = e;
            var n = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return t.queue = n,
            t = eu.bind(null, se, !0, n),
            n.dispatch = t,
            [e, t]
        },
        useMemoCache: Xs,
        useCacheRefresh: function() {
            return lt().memoizedState = c0.bind(null, se)
        },
        useEffectEvent: function(e) {
            var t = lt()
              , n = {
                impl: e
            };
            return t.memoizedState = n,
            function() {
                if ((Se & 2) !== 0)
                    throw Error(o(440));
                return n.impl.apply(void 0, arguments)
            }
        }
    }
      , tu = {
        readContext: We,
        use: Di,
        useCallback: Uf,
        useContext: We,
        useEffect: $s,
        useImperativeHandle: Df,
        useInsertionEffect: Mf,
        useLayoutEffect: zf,
        useMemo: Bf,
        useReducer: Ui,
        useRef: Of,
        useState: function() {
            return Ui(Wt)
        },
        useDebugValue: Fs,
        useDeferredValue: function(e, t) {
            var n = qe();
            return Hf(n, Te.memoizedState, e, t)
        },
        useTransition: function() {
            var e = Ui(Wt)[0]
              , t = qe().memoizedState;
            return [typeof e == "boolean" ? e : pa(e), t]
        },
        useSyncExternalStore: hf,
        useId: Vf,
        useHostTransitionStatus: Is,
        useFormState: Cf,
        useActionState: Cf,
        useOptimistic: function(e, t) {
            var n = qe();
            return xf(n, Te, e, t)
        },
        useMemoCache: Xs,
        useCacheRefresh: Qf
    };
    tu.useEffectEvent = Rf;
    var Jf = {
        readContext: We,
        use: Di,
        useCallback: Uf,
        useContext: We,
        useEffect: $s,
        useImperativeHandle: Df,
        useInsertionEffect: Mf,
        useLayoutEffect: zf,
        useMemo: Bf,
        useReducer: ks,
        useRef: Of,
        useState: function() {
            return ks(Wt)
        },
        useDebugValue: Fs,
        useDeferredValue: function(e, t) {
            var n = qe();
            return Te === null ? Ws(n, e, t) : Hf(n, Te.memoizedState, e, t)
        },
        useTransition: function() {
            var e = ks(Wt)[0]
              , t = qe().memoizedState;
            return [typeof e == "boolean" ? e : pa(e), t]
        },
        useSyncExternalStore: hf,
        useId: Vf,
        useHostTransitionStatus: Is,
        useFormState: Tf,
        useActionState: Tf,
        useOptimistic: function(e, t) {
            var n = qe();
            return Te !== null ? xf(n, Te, e, t) : (n.baseState = e,
            [e, n.queue.dispatch])
        },
        useMemoCache: Xs,
        useCacheRefresh: Qf
    };
    Jf.useEffectEvent = Rf;
    function nu(e, t, n, l) {
        t = e.memoizedState,
        n = n(l, t),
        n = n == null ? t : x({}, t, n),
        e.memoizedState = n,
        e.lanes === 0 && (e.updateQueue.baseState = n)
    }
    var lu = {
        enqueueSetState: function(e, t, n) {
            e = e._reactInternals;
            var l = bt()
              , i = xn(l);
            i.payload = t,
            n != null && (i.callback = n),
            t = bn(e, i, l),
            t !== null && (ct(t, e, l),
            da(t, e, l))
        },
        enqueueReplaceState: function(e, t, n) {
            e = e._reactInternals;
            var l = bt()
              , i = xn(l);
            i.tag = 1,
            i.payload = t,
            n != null && (i.callback = n),
            t = bn(e, i, l),
            t !== null && (ct(t, e, l),
            da(t, e, l))
        },
        enqueueForceUpdate: function(e, t) {
            e = e._reactInternals;
            var n = bt()
              , l = xn(n);
            l.tag = 2,
            t != null && (l.callback = t),
            t = bn(e, l, n),
            t !== null && (ct(t, e, n),
            da(t, e, n))
        }
    };
    function $f(e, t, n, l, i, u, h) {
        return e = e.stateNode,
        typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, h) : t.prototype && t.prototype.isPureReactComponent ? !aa(n, l) || !aa(i, u) : !0
    }
    function Ff(e, t, n, l) {
        e = t.state,
        typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l),
        typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l),
        t.state !== e && lu.enqueueReplaceState(t, t.state, null)
    }
    function In(e, t) {
        var n = t;
        if ("ref"in t) {
            n = {};
            for (var l in t)
                l !== "ref" && (n[l] = t[l])
        }
        if (e = e.defaultProps) {
            n === t && (n = x({}, n));
            for (var i in e)
                n[i] === void 0 && (n[i] = e[i])
        }
        return n
    }
    function Wf(e) {
        yi(e)
    }
    function Pf(e) {
        console.error(e)
    }
    function If(e) {
        yi(e)
    }
    function Gi(e, t) {
        try {
            var n = e.onUncaughtError;
            n(t.value, {
                componentStack: t.stack
            })
        } catch (l) {
            setTimeout(function() {
                throw l
            })
        }
    }
    function ed(e, t, n) {
        try {
            var l = e.onCaughtError;
            l(n.value, {
                componentStack: n.stack,
                errorBoundary: t.tag === 1 ? t.stateNode : null
            })
        } catch (i) {
            setTimeout(function() {
                throw i
            })
        }
    }
    function au(e, t, n) {
        return n = xn(n),
        n.tag = 3,
        n.payload = {
            element: null
        },
        n.callback = function() {
            Gi(e, t)
        }
        ,
        n
    }
    function td(e) {
        return e = xn(e),
        e.tag = 3,
        e
    }
    function nd(e, t, n, l) {
        var i = n.type.getDerivedStateFromError;
        if (typeof i == "function") {
            var u = l.value;
            e.payload = function() {
                return i(u)
            }
            ,
            e.callback = function() {
                ed(t, n, l)
            }
        }
        var h = n.stateNode;
        h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
            ed(t, n, l),
            typeof i != "function" && (Cn === null ? Cn = new Set([this]) : Cn.add(this));
            var v = l.stack;
            this.componentDidCatch(l.value, {
                componentStack: v !== null ? v : ""
            })
        }
        )
    }
    function d0(e, t, n, l, i) {
        if (n.flags |= 32768,
        l !== null && typeof l == "object" && typeof l.then == "function") {
            if (t = n.alternate,
            t !== null && xl(t, n, i, !0),
            n = pt.current,
            n !== null) {
                switch (n.tag) {
                case 31:
                case 13:
                    return Tt === null ? Pi() : n.alternate === null && Ue === 0 && (Ue = 3),
                    n.flags &= -257,
                    n.flags |= 65536,
                    n.lanes = i,
                    l === ji ? n.flags |= 16384 : (t = n.updateQueue,
                    t === null ? n.updateQueue = new Set([l]) : t.add(l),
                    Ou(e, l, i)),
                    !1;
                case 22:
                    return n.flags |= 65536,
                    l === ji ? n.flags |= 16384 : (t = n.updateQueue,
                    t === null ? (t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([l])
                    },
                    n.updateQueue = t) : (n = t.retryQueue,
                    n === null ? t.retryQueue = new Set([l]) : n.add(l)),
                    Ou(e, l, i)),
                    !1
                }
                throw Error(o(435, n.tag))
            }
            return Ou(e, l, i),
            Pi(),
            !1
        }
        if (ye)
            return t = pt.current,
            t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            t.flags |= 65536,
            t.lanes = i,
            l !== Es && (e = Error(o(422), {
                cause: l
            }),
            sa(_t(e, n)))) : (l !== Es && (t = Error(o(423), {
                cause: l
            }),
            sa(_t(t, n))),
            e = e.current.alternate,
            e.flags |= 65536,
            i &= -i,
            e.lanes |= i,
            l = _t(l, n),
            i = au(e.stateNode, l, i),
            Ls(e, i),
            Ue !== 4 && (Ue = 2)),
            !1;
        var u = Error(o(520), {
            cause: l
        });
        if (u = _t(u, n),
        Ca === null ? Ca = [u] : Ca.push(u),
        Ue !== 4 && (Ue = 2),
        t === null)
            return !0;
        l = _t(l, n),
        n = t;
        do {
            switch (n.tag) {
            case 3:
                return n.flags |= 65536,
                e = i & -i,
                n.lanes |= e,
                e = au(n.stateNode, l, e),
                Ls(n, e),
                !1;
            case 1:
                if (t = n.type,
                u = n.stateNode,
                (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Cn === null || !Cn.has(u))))
                    return n.flags |= 65536,
                    i &= -i,
                    n.lanes |= i,
                    i = td(i),
                    nd(i, e, n, l),
                    Ls(n, i),
                    !1
            }
            n = n.return
        } while (n !== null);
        return !1
    }
    var iu = Error(o(461))
      , Ve = !1;
    function Pe(e, t, n, l) {
        t.child = e === null ? rf(t, null, n, l) : Wn(t, e.child, n, l)
    }
    function ld(e, t, n, l, i) {
        n = n.render;
        var u = t.ref;
        if ("ref"in l) {
            var h = {};
            for (var v in l)
                v !== "ref" && (h[v] = l[v])
        } else
            h = l;
        return Kn(t),
        l = Gs(e, t, n, h, u, i),
        v = Ys(),
        e !== null && !Ve ? (Vs(e, t, i),
        Pt(e, t, i)) : (ye && v && Ss(t),
        t.flags |= 1,
        Pe(e, t, l, i),
        t.child)
    }
    function ad(e, t, n, l, i) {
        if (e === null) {
            var u = n.type;
            return typeof u == "function" && !vs(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15,
            t.type = u,
            id(e, t, u, l, i)) : (e = Si(n.type, null, l, t, t.mode, i),
            e.ref = t.ref,
            e.return = t,
            t.child = e)
        }
        if (u = e.child,
        !hu(e, i)) {
            var h = u.memoizedProps;
            if (n = n.compare,
            n = n !== null ? n : aa,
            n(h, l) && e.ref === t.ref)
                return Pt(e, t, i)
        }
        return t.flags |= 1,
        e = kt(u, l),
        e.ref = t.ref,
        e.return = t,
        t.child = e
    }
    function id(e, t, n, l, i) {
        if (e !== null) {
            var u = e.memoizedProps;
            if (aa(u, l) && e.ref === t.ref)
                if (Ve = !1,
                t.pendingProps = l = u,
                hu(e, i))
                    (e.flags & 131072) !== 0 && (Ve = !0);
                else
                    return t.lanes = e.lanes,
                    Pt(e, t, i)
        }
        return ru(e, t, n, l, i)
    }
    function rd(e, t, n, l) {
        var i = l.children
          , u = e !== null ? e.memoizedState : null;
        if (e === null && t.stateNode === null && (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        l.mode === "hidden") {
            if ((t.flags & 128) !== 0) {
                if (u = u !== null ? u.baseLanes | n : n,
                e !== null) {
                    for (l = t.child = e.child,
                    i = 0; l !== null; )
                        i = i | l.lanes | l.childLanes,
                        l = l.sibling;
                    l = i & ~u
                } else
                    l = 0,
                    t.child = null;
                return sd(e, t, u, n, l)
            }
            if ((n & 536870912) !== 0)
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                e !== null && Ni(t, u !== null ? u.cachePool : null),
                u !== null ? of(t, u) : Us(),
                cf(t);
            else
                return l = t.lanes = 536870912,
                sd(e, t, u !== null ? u.baseLanes | n : n, n, l)
        } else
            u !== null ? (Ni(t, u.cachePool),
            of(t, u),
            wn(),
            t.memoizedState = null) : (e !== null && Ni(t, null),
            Us(),
            wn());
        return Pe(e, t, i, n),
        t.child
    }
    function xa(e, t) {
        return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        t.sibling
    }
    function sd(e, t, n, l, i) {
        var u = As();
        return u = u === null ? null : {
            parent: Ge._currentValue,
            pool: u
        },
        t.memoizedState = {
            baseLanes: n,
            cachePool: u
        },
        e !== null && Ni(t, null),
        Us(),
        cf(t),
        e !== null && xl(e, t, l, !0),
        t.childLanes = i,
        null
    }
    function Yi(e, t) {
        return t = Qi({
            mode: t.mode,
            children: t.children
        }, e.mode),
        t.ref = e.ref,
        e.child = t,
        t.return = e,
        t
    }
    function ud(e, t, n) {
        return Wn(t, e.child, null, n),
        e = Yi(t, t.pendingProps),
        e.flags |= 2,
        yt(t),
        t.memoizedState = null,
        e
    }
    function h0(e, t, n) {
        var l = t.pendingProps
          , i = (t.flags & 128) !== 0;
        if (t.flags &= -129,
        e === null) {
            if (ye) {
                if (l.mode === "hidden")
                    return e = Yi(t, l),
                    t.lanes = 536870912,
                    xa(null, e);
                if (Hs(t),
                (e = Me) ? (e = bh(e, jt),
                e = e !== null && e.data === "&" ? e : null,
                e !== null && (t.memoizedState = {
                    dehydrated: e,
                    treeContext: mn !== null ? {
                        id: Ut,
                        overflow: Bt
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = Xc(e),
                n.return = t,
                t.child = n,
                Fe = t,
                Me = null)) : e = null,
                e === null)
                    throw pn(t);
                return t.lanes = 536870912,
                null
            }
            return Yi(t, l)
        }
        var u = e.memoizedState;
        if (u !== null) {
            var h = u.dehydrated;
            if (Hs(t),
            i)
                if (t.flags & 256)
                    t.flags &= -257,
                    t = ud(e, t, n);
                else if (t.memoizedState !== null)
                    t.child = e.child,
                    t.flags |= 128,
                    t = null;
                else
                    throw Error(o(558));
            else if (Ve || xl(e, t, n, !1),
            i = (n & e.childLanes) !== 0,
            Ve || i) {
                if (l = Re,
                l !== null && (h = Wo(l, n),
                h !== 0 && h !== u.retryLane))
                    throw u.retryLane = h,
                    Qn(e, h),
                    ct(l, e, h),
                    iu;
                Pi(),
                t = ud(e, t, n)
            } else
                e = u.treeContext,
                Me = Ot(h.nextSibling),
                Fe = t,
                ye = !0,
                gn = null,
                jt = !1,
                e !== null && Kc(t, e),
                t = Yi(t, l),
                t.flags |= 4096;
            return t
        }
        return e = kt(e.child, {
            mode: l.mode,
            children: l.children
        }),
        e.ref = t.ref,
        t.child = e,
        e.return = t,
        e
    }
    function Vi(e, t) {
        var n = t.ref;
        if (n === null)
            e !== null && e.ref !== null && (t.flags |= 4194816);
        else {
            if (typeof n != "function" && typeof n != "object")
                throw Error(o(284));
            (e === null || e.ref !== n) && (t.flags |= 4194816)
        }
    }
    function ru(e, t, n, l, i) {
        return Kn(t),
        n = Gs(e, t, n, l, void 0, i),
        l = Ys(),
        e !== null && !Ve ? (Vs(e, t, i),
        Pt(e, t, i)) : (ye && l && Ss(t),
        t.flags |= 1,
        Pe(e, t, n, i),
        t.child)
    }
    function od(e, t, n, l, i, u) {
        return Kn(t),
        t.updateQueue = null,
        n = df(t, l, n, i),
        ff(e),
        l = Ys(),
        e !== null && !Ve ? (Vs(e, t, u),
        Pt(e, t, u)) : (ye && l && Ss(t),
        t.flags |= 1,
        Pe(e, t, n, u),
        t.child)
    }
    function cd(e, t, n, l, i) {
        if (Kn(t),
        t.stateNode === null) {
            var u = gl
              , h = n.contextType;
            typeof h == "object" && h !== null && (u = We(h)),
            u = new n(l,u),
            t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null,
            u.updater = lu,
            t.stateNode = u,
            u._reactInternals = t,
            u = t.stateNode,
            u.props = l,
            u.state = t.memoizedState,
            u.refs = {},
            Ms(t),
            h = n.contextType,
            u.context = typeof h == "object" && h !== null ? We(h) : gl,
            u.state = t.memoizedState,
            h = n.getDerivedStateFromProps,
            typeof h == "function" && (nu(t, n, h, l),
            u.state = t.memoizedState),
            typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (h = u.state,
            typeof u.componentWillMount == "function" && u.componentWillMount(),
            typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(),
            h !== u.state && lu.enqueueReplaceState(u, u.state, null),
            ma(t, l, u, i),
            ha(),
            u.state = t.memoizedState),
            typeof u.componentDidMount == "function" && (t.flags |= 4194308),
            l = !0
        } else if (e === null) {
            u = t.stateNode;
            var v = t.memoizedProps
              , _ = In(n, v);
            u.props = _;
            var R = u.context
              , B = n.contextType;
            h = gl,
            typeof B == "object" && B !== null && (h = We(B));
            var Y = n.getDerivedStateFromProps;
            B = typeof Y == "function" || typeof u.getSnapshotBeforeUpdate == "function",
            v = t.pendingProps !== v,
            B || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (v || R !== h) && Ff(t, u, l, h),
            vn = !1;
            var M = t.memoizedState;
            u.state = M,
            ma(t, l, u, i),
            ha(),
            R = t.memoizedState,
            v || M !== R || vn ? (typeof Y == "function" && (nu(t, n, Y, l),
            R = t.memoizedState),
            (_ = vn || $f(t, n, _, l, M, R, h)) ? (B || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(),
            typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()),
            typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
            t.memoizedProps = l,
            t.memoizedState = R),
            u.props = l,
            u.state = R,
            u.context = h,
            l = _) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
            l = !1)
        } else {
            u = t.stateNode,
            zs(e, t),
            h = t.memoizedProps,
            B = In(n, h),
            u.props = B,
            Y = t.pendingProps,
            M = u.context,
            R = n.contextType,
            _ = gl,
            typeof R == "object" && R !== null && (_ = We(R)),
            v = n.getDerivedStateFromProps,
            (R = typeof v == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h !== Y || M !== _) && Ff(t, u, l, _),
            vn = !1,
            M = t.memoizedState,
            u.state = M,
            ma(t, l, u, i),
            ha();
            var L = t.memoizedState;
            h !== Y || M !== L || vn || e !== null && e.dependencies !== null && Ei(e.dependencies) ? (typeof v == "function" && (nu(t, n, v, l),
            L = t.memoizedState),
            (B = vn || $f(t, n, B, l, M, L, _) || e !== null && e.dependencies !== null && Ei(e.dependencies)) ? (R || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, L, _),
            typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(l, L, _)),
            typeof u.componentDidUpdate == "function" && (t.flags |= 4),
            typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && M === e.memoizedState || (t.flags |= 4),
            typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024),
            t.memoizedProps = l,
            t.memoizedState = L),
            u.props = l,
            u.state = L,
            u.context = _,
            l = B) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && M === e.memoizedState || (t.flags |= 4),
            typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024),
            l = !1)
        }
        return u = l,
        Vi(e, t),
        l = (t.flags & 128) !== 0,
        u || l ? (u = t.stateNode,
        n = l && typeof n.getDerivedStateFromError != "function" ? null : u.render(),
        t.flags |= 1,
        e !== null && l ? (t.child = Wn(t, e.child, null, i),
        t.child = Wn(t, null, n, i)) : Pe(e, t, n, i),
        t.memoizedState = u.state,
        e = t.child) : e = Pt(e, t, i),
        e
    }
    function fd(e, t, n, l) {
        return Zn(),
        t.flags |= 256,
        Pe(e, t, n, l),
        t.child
    }
    var su = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function uu(e) {
        return {
            baseLanes: e,
            cachePool: Ic()
        }
    }
    function ou(e, t, n) {
        return e = e !== null ? e.childLanes & ~n : 0,
        t && (e |= xt),
        e
    }
    function dd(e, t, n) {
        var l = t.pendingProps, i = !1, u = (t.flags & 128) !== 0, h;
        if ((h = u) || (h = e !== null && e.memoizedState === null ? !1 : (He.current & 2) !== 0),
        h && (i = !0,
        t.flags &= -129),
        h = (t.flags & 32) !== 0,
        t.flags &= -33,
        e === null) {
            if (ye) {
                if (i ? Sn(t) : wn(),
                (e = Me) ? (e = bh(e, jt),
                e = e !== null && e.data !== "&" ? e : null,
                e !== null && (t.memoizedState = {
                    dehydrated: e,
                    treeContext: mn !== null ? {
                        id: Ut,
                        overflow: Bt
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = Xc(e),
                n.return = t,
                t.child = n,
                Fe = t,
                Me = null)) : e = null,
                e === null)
                    throw pn(t);
                return Zu(e) ? t.lanes = 32 : t.lanes = 536870912,
                null
            }
            var v = l.children;
            return l = l.fallback,
            i ? (wn(),
            i = t.mode,
            v = Qi({
                mode: "hidden",
                children: v
            }, i),
            l = Xn(l, i, n, null),
            v.return = t,
            l.return = t,
            v.sibling = l,
            t.child = v,
            l = t.child,
            l.memoizedState = uu(n),
            l.childLanes = ou(e, h, n),
            t.memoizedState = su,
            xa(null, l)) : (Sn(t),
            cu(t, v))
        }
        var _ = e.memoizedState;
        if (_ !== null && (v = _.dehydrated,
        v !== null)) {
            if (u)
                t.flags & 256 ? (Sn(t),
                t.flags &= -257,
                t = fu(e, t, n)) : t.memoizedState !== null ? (wn(),
                t.child = e.child,
                t.flags |= 128,
                t = null) : (wn(),
                v = l.fallback,
                i = t.mode,
                l = Qi({
                    mode: "visible",
                    children: l.children
                }, i),
                v = Xn(v, i, n, null),
                v.flags |= 2,
                l.return = t,
                v.return = t,
                l.sibling = v,
                t.child = l,
                Wn(t, e.child, null, n),
                l = t.child,
                l.memoizedState = uu(n),
                l.childLanes = ou(e, h, n),
                t.memoizedState = su,
                t = xa(null, l));
            else if (Sn(t),
            Zu(v)) {
                if (h = v.nextSibling && v.nextSibling.dataset,
                h)
                    var R = h.dgst;
                h = R,
                l = Error(o(419)),
                l.stack = "",
                l.digest = h,
                sa({
                    value: l,
                    source: null,
                    stack: null
                }),
                t = fu(e, t, n)
            } else if (Ve || xl(e, t, n, !1),
            h = (n & e.childLanes) !== 0,
            Ve || h) {
                if (h = Re,
                h !== null && (l = Wo(h, n),
                l !== 0 && l !== _.retryLane))
                    throw _.retryLane = l,
                    Qn(e, l),
                    ct(h, e, l),
                    iu;
                Xu(v) || Pi(),
                t = fu(e, t, n)
            } else
                Xu(v) ? (t.flags |= 192,
                t.child = e.child,
                t = null) : (e = _.treeContext,
                Me = Ot(v.nextSibling),
                Fe = t,
                ye = !0,
                gn = null,
                jt = !1,
                e !== null && Kc(t, e),
                t = cu(t, l.children),
                t.flags |= 4096);
            return t
        }
        return i ? (wn(),
        v = l.fallback,
        i = t.mode,
        _ = e.child,
        R = _.sibling,
        l = kt(_, {
            mode: "hidden",
            children: l.children
        }),
        l.subtreeFlags = _.subtreeFlags & 65011712,
        R !== null ? v = kt(R, v) : (v = Xn(v, i, n, null),
        v.flags |= 2),
        v.return = t,
        l.return = t,
        l.sibling = v,
        t.child = l,
        xa(null, l),
        l = t.child,
        v = e.child.memoizedState,
        v === null ? v = uu(n) : (i = v.cachePool,
        i !== null ? (_ = Ge._currentValue,
        i = i.parent !== _ ? {
            parent: _,
            pool: _
        } : i) : i = Ic(),
        v = {
            baseLanes: v.baseLanes | n,
            cachePool: i
        }),
        l.memoizedState = v,
        l.childLanes = ou(e, h, n),
        t.memoizedState = su,
        xa(e.child, l)) : (Sn(t),
        n = e.child,
        e = n.sibling,
        n = kt(n, {
            mode: "visible",
            children: l.children
        }),
        n.return = t,
        n.sibling = null,
        e !== null && (h = t.deletions,
        h === null ? (t.deletions = [e],
        t.flags |= 16) : h.push(e)),
        t.child = n,
        t.memoizedState = null,
        n)
    }
    function cu(e, t) {
        return t = Qi({
            mode: "visible",
            children: t
        }, e.mode),
        t.return = e,
        e.child = t
    }
    function Qi(e, t) {
        return e = gt(22, e, null, t),
        e.lanes = 0,
        e
    }
    function fu(e, t, n) {
        return Wn(t, e.child, null, n),
        e = cu(t, t.pendingProps.children),
        e.flags |= 2,
        t.memoizedState = null,
        e
    }
    function hd(e, t, n) {
        e.lanes |= t;
        var l = e.alternate;
        l !== null && (l.lanes |= t),
        Cs(e.return, t, n)
    }
    function du(e, t, n, l, i, u) {
        var h = e.memoizedState;
        h === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: n,
            tailMode: i,
            treeForkCount: u
        } : (h.isBackwards = t,
        h.rendering = null,
        h.renderingStartTime = 0,
        h.last = l,
        h.tail = n,
        h.tailMode = i,
        h.treeForkCount = u)
    }
    function md(e, t, n) {
        var l = t.pendingProps
          , i = l.revealOrder
          , u = l.tail;
        l = l.children;
        var h = He.current
          , v = (h & 2) !== 0;
        if (v ? (h = h & 1 | 2,
        t.flags |= 128) : h &= 1,
        k(He, h),
        Pe(e, t, l, n),
        l = ye ? ra : 0,
        !v && e !== null && (e.flags & 128) !== 0)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && hd(e, n, t);
                else if (e.tag === 19)
                    hd(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        switch (i) {
        case "forwards":
            for (n = t.child,
            i = null; n !== null; )
                e = n.alternate,
                e !== null && Ri(e) === null && (i = n),
                n = n.sibling;
            n = i,
            n === null ? (i = t.child,
            t.child = null) : (i = n.sibling,
            n.sibling = null),
            du(t, !1, i, n, u, l);
            break;
        case "backwards":
        case "unstable_legacy-backwards":
            for (n = null,
            i = t.child,
            t.child = null; i !== null; ) {
                if (e = i.alternate,
                e !== null && Ri(e) === null) {
                    t.child = i;
                    break
                }
                e = i.sibling,
                i.sibling = n,
                n = i,
                i = e
            }
            du(t, !0, n, null, u, l);
            break;
        case "together":
            du(t, !1, null, null, void 0, l);
            break;
        default:
            t.memoizedState = null
        }
        return t.child
    }
    function Pt(e, t, n) {
        if (e !== null && (t.dependencies = e.dependencies),
        Nn |= t.lanes,
        (n & t.childLanes) === 0)
            if (e !== null) {
                if (xl(e, t, n, !1),
                (n & t.childLanes) === 0)
                    return null
            } else
                return null;
        if (e !== null && t.child !== e.child)
            throw Error(o(153));
        if (t.child !== null) {
            for (e = t.child,
            n = kt(e, e.pendingProps),
            t.child = n,
            n.return = t; e.sibling !== null; )
                e = e.sibling,
                n = n.sibling = kt(e, e.pendingProps),
                n.return = t;
            n.sibling = null
        }
        return t.child
    }
    function hu(e, t) {
        return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies,
        !!(e !== null && Ei(e)))
    }
    function m0(e, t, n) {
        switch (t.tag) {
        case 3:
            nt(t, t.stateNode.containerInfo),
            yn(t, Ge, e.memoizedState.cache),
            Zn();
            break;
        case 27:
        case 5:
            Zl(t);
            break;
        case 4:
            nt(t, t.stateNode.containerInfo);
            break;
        case 10:
            yn(t, t.type, t.memoizedProps.value);
            break;
        case 31:
            if (t.memoizedState !== null)
                return t.flags |= 128,
                Hs(t),
                null;
            break;
        case 13:
            var l = t.memoizedState;
            if (l !== null)
                return l.dehydrated !== null ? (Sn(t),
                t.flags |= 128,
                null) : (n & t.child.childLanes) !== 0 ? dd(e, t, n) : (Sn(t),
                e = Pt(e, t, n),
                e !== null ? e.sibling : null);
            Sn(t);
            break;
        case 19:
            var i = (e.flags & 128) !== 0;
            if (l = (n & t.childLanes) !== 0,
            l || (xl(e, t, n, !1),
            l = (n & t.childLanes) !== 0),
            i) {
                if (l)
                    return md(e, t, n);
                t.flags |= 128
            }
            if (i = t.memoizedState,
            i !== null && (i.rendering = null,
            i.tail = null,
            i.lastEffect = null),
            k(He, He.current),
            l)
                break;
            return null;
        case 22:
            return t.lanes = 0,
            rd(e, t, n, t.pendingProps);
        case 24:
            yn(t, Ge, e.memoizedState.cache)
        }
        return Pt(e, t, n)
    }
    function gd(e, t, n) {
        if (e !== null)
            if (e.memoizedProps !== t.pendingProps)
                Ve = !0;
            else {
                if (!hu(e, n) && (t.flags & 128) === 0)
                    return Ve = !1,
                    m0(e, t, n);
                Ve = (e.flags & 131072) !== 0
            }
        else
            Ve = !1,
            ye && (t.flags & 1048576) !== 0 && kc(t, ra, t.index);
        switch (t.lanes = 0,
        t.tag) {
        case 16:
            e: {
                var l = t.pendingProps;
                if (e = $n(t.elementType),
                t.type = e,
                typeof e == "function")
                    vs(e) ? (l = In(e, l),
                    t.tag = 1,
                    t = cd(null, t, e, l, n)) : (t.tag = 0,
                    t = ru(null, t, e, l, n));
                else {
                    if (e != null) {
                        var i = e.$$typeof;
                        if (i === J) {
                            t.tag = 11,
                            t = ld(null, t, e, l, n);
                            break e
                        } else if (i === P) {
                            t.tag = 14,
                            t = ad(null, t, e, l, n);
                            break e
                        }
                    }
                    throw t = ce(e) || e,
                    Error(o(306, t, ""))
                }
            }
            return t;
        case 0:
            return ru(e, t, t.type, t.pendingProps, n);
        case 1:
            return l = t.type,
            i = In(l, t.pendingProps),
            cd(e, t, l, i, n);
        case 3:
            e: {
                if (nt(t, t.stateNode.containerInfo),
                e === null)
                    throw Error(o(387));
                l = t.pendingProps;
                var u = t.memoizedState;
                i = u.element,
                zs(e, t),
                ma(t, l, null, n);
                var h = t.memoizedState;
                if (l = h.cache,
                yn(t, Ge, l),
                l !== u.cache && js(t, [Ge], n, !0),
                ha(),
                l = h.element,
                u.isDehydrated)
                    if (u = {
                        element: l,
                        isDehydrated: !1,
                        cache: h.cache
                    },
                    t.updateQueue.baseState = u,
                    t.memoizedState = u,
                    t.flags & 256) {
                        t = fd(e, t, l, n);
                        break e
                    } else if (l !== i) {
                        i = _t(Error(o(424)), t),
                        sa(i),
                        t = fd(e, t, l, n);
                        break e
                    } else
                        for (e = t.stateNode.containerInfo,
                        e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e,
                        Me = Ot(e.firstChild),
                        Fe = t,
                        ye = !0,
                        gn = null,
                        jt = !0,
                        n = rf(t, null, l, n),
                        t.child = n; n; )
                            n.flags = n.flags & -3 | 4096,
                            n = n.sibling;
                else {
                    if (Zn(),
                    l === i) {
                        t = Pt(e, t, n);
                        break e
                    }
                    Pe(e, t, l, n)
                }
                t = t.child
            }
            return t;
        case 26:
            return Vi(e, t),
            e === null ? (n = Ch(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : ye || (n = t.type,
            e = t.pendingProps,
            l = ir(fe.current).createElement(n),
            l[$e] = t,
            l[at] = e,
            Ie(l, n, e),
            ke(l),
            t.stateNode = l) : t.memoizedState = Ch(t.type, e.memoizedProps, t.pendingProps, e.memoizedState),
            null;
        case 27:
            return Zl(t),
            e === null && ye && (l = t.stateNode = Eh(t.type, t.pendingProps, fe.current),
            Fe = t,
            jt = !0,
            i = Me,
            An(t.type) ? (ku = i,
            Me = Ot(l.firstChild)) : Me = i),
            Pe(e, t, t.pendingProps.children, n),
            Vi(e, t),
            e === null && (t.flags |= 4194304),
            t.child;
        case 5:
            return e === null && ye && ((i = l = Me) && (l = X0(l, t.type, t.pendingProps, jt),
            l !== null ? (t.stateNode = l,
            Fe = t,
            Me = Ot(l.firstChild),
            jt = !1,
            i = !0) : i = !1),
            i || pn(t)),
            Zl(t),
            i = t.type,
            u = t.pendingProps,
            h = e !== null ? e.memoizedProps : null,
            l = u.children,
            Yu(i, u) ? l = null : h !== null && Yu(i, h) && (t.flags |= 32),
            t.memoizedState !== null && (i = Gs(e, t, i0, null, null, n),
            La._currentValue = i),
            Vi(e, t),
            Pe(e, t, l, n),
            t.child;
        case 6:
            return e === null && ye && ((e = n = Me) && (n = Z0(n, t.pendingProps, jt),
            n !== null ? (t.stateNode = n,
            Fe = t,
            Me = null,
            e = !0) : e = !1),
            e || pn(t)),
            null;
        case 13:
            return dd(e, t, n);
        case 4:
            return nt(t, t.stateNode.containerInfo),
            l = t.pendingProps,
            e === null ? t.child = Wn(t, null, l, n) : Pe(e, t, l, n),
            t.child;
        case 11:
            return ld(e, t, t.type, t.pendingProps, n);
        case 7:
            return Pe(e, t, t.pendingProps, n),
            t.child;
        case 8:
            return Pe(e, t, t.pendingProps.children, n),
            t.child;
        case 12:
            return Pe(e, t, t.pendingProps.children, n),
            t.child;
        case 10:
            return l = t.pendingProps,
            yn(t, t.type, l.value),
            Pe(e, t, l.children, n),
            t.child;
        case 9:
            return i = t.type._context,
            l = t.pendingProps.children,
            Kn(t),
            i = We(i),
            l = l(i),
            t.flags |= 1,
            Pe(e, t, l, n),
            t.child;
        case 14:
            return ad(e, t, t.type, t.pendingProps, n);
        case 15:
            return id(e, t, t.type, t.pendingProps, n);
        case 19:
            return md(e, t, n);
        case 31:
            return h0(e, t, n);
        case 22:
            return rd(e, t, n, t.pendingProps);
        case 24:
            return Kn(t),
            l = We(Ge),
            e === null ? (i = As(),
            i === null && (i = Re,
            u = Ts(),
            i.pooledCache = u,
            u.refCount++,
            u !== null && (i.pooledCacheLanes |= n),
            i = u),
            t.memoizedState = {
                parent: l,
                cache: i
            },
            Ms(t),
            yn(t, Ge, i)) : ((e.lanes & n) !== 0 && (zs(e, t),
            ma(t, null, null, n),
            ha()),
            i = e.memoizedState,
            u = t.memoizedState,
            i.parent !== l ? (i = {
                parent: l,
                cache: l
            },
            t.memoizedState = i,
            t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i),
            yn(t, Ge, l)) : (l = u.cache,
            yn(t, Ge, l),
            l !== i.cache && js(t, [Ge], n, !0))),
            Pe(e, t, t.pendingProps.children, n),
            t.child;
        case 29:
            throw t.pendingProps
        }
        throw Error(o(156, t.tag))
    }
    function It(e) {
        e.flags |= 4
    }
    function mu(e, t, n, l, i) {
        if ((t = (e.mode & 32) !== 0) && (t = !1),
        t) {
            if (e.flags |= 16777216,
            (i & 335544128) === i)
                if (e.stateNode.complete)
                    e.flags |= 8192;
                else if (Vd())
                    e.flags |= 8192;
                else
                    throw Fn = ji,
                    Rs
        } else
            e.flags &= -16777217
    }
    function pd(e, t) {
        if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
            e.flags &= -16777217;
        else if (e.flags |= 16777216,
        !Rh(t))
            if (Vd())
                e.flags |= 8192;
            else
                throw Fn = ji,
                Rs
    }
    function Xi(e, t) {
        t !== null && (e.flags |= 4),
        e.flags & 16384 && (t = e.tag !== 22 ? Jo() : 536870912,
        e.lanes |= t,
        Rl |= t)
    }
    function ba(e, t) {
        if (!ye)
            switch (e.tailMode) {
            case "hidden":
                t = e.tail;
                for (var n = null; t !== null; )
                    t.alternate !== null && (n = t),
                    t = t.sibling;
                n === null ? e.tail = null : n.sibling = null;
                break;
            case "collapsed":
                n = e.tail;
                for (var l = null; n !== null; )
                    n.alternate !== null && (l = n),
                    n = n.sibling;
                l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null
            }
    }
    function ze(e) {
        var t = e.alternate !== null && e.alternate.child === e.child
          , n = 0
          , l = 0;
        if (t)
            for (var i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                l |= i.subtreeFlags & 65011712,
                l |= i.flags & 65011712,
                i.return = e,
                i = i.sibling;
        else
            for (i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                l |= i.subtreeFlags,
                l |= i.flags,
                i.return = e,
                i = i.sibling;
        return e.subtreeFlags |= l,
        e.childLanes = n,
        t
    }
    function g0(e, t, n) {
        var l = t.pendingProps;
        switch (ws(t),
        t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return ze(t),
            null;
        case 1:
            return ze(t),
            null;
        case 3:
            return n = t.stateNode,
            l = null,
            e !== null && (l = e.memoizedState.cache),
            t.memoizedState.cache !== l && (t.flags |= 2048),
            $t(Ge),
            Be(),
            n.pendingContext && (n.context = n.pendingContext,
            n.pendingContext = null),
            (e === null || e.child === null) && (vl(t) ? It(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024,
            _s())),
            ze(t),
            null;
        case 26:
            var i = t.type
              , u = t.memoizedState;
            return e === null ? (It(t),
            u !== null ? (ze(t),
            pd(t, u)) : (ze(t),
            mu(t, i, null, l, n))) : u ? u !== e.memoizedState ? (It(t),
            ze(t),
            pd(t, u)) : (ze(t),
            t.flags &= -16777217) : (e = e.memoizedProps,
            e !== l && It(t),
            ze(t),
            mu(t, i, e, l, n)),
            null;
        case 27:
            if (ti(t),
            n = fe.current,
            i = t.type,
            e !== null && t.stateNode != null)
                e.memoizedProps !== l && It(t);
            else {
                if (!l) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return ze(t),
                    null
                }
                e = $.current,
                vl(t) ? Jc(t) : (e = Eh(i, l, n),
                t.stateNode = e,
                It(t))
            }
            return ze(t),
            null;
        case 5:
            if (ti(t),
            i = t.type,
            e !== null && t.stateNode != null)
                e.memoizedProps !== l && It(t);
            else {
                if (!l) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return ze(t),
                    null
                }
                if (u = $.current,
                vl(t))
                    Jc(t);
                else {
                    var h = ir(fe.current);
                    switch (u) {
                    case 1:
                        u = h.createElementNS("http://www.w3.org/2000/svg", i);
                        break;
                    case 2:
                        u = h.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                        break;
                    default:
                        switch (i) {
                        case "svg":
                            u = h.createElementNS("http://www.w3.org/2000/svg", i);
                            break;
                        case "math":
                            u = h.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                            break;
                        case "script":
                            u = h.createElement("div"),
                            u.innerHTML = "<script><\/script>",
                            u = u.removeChild(u.firstChild);
                            break;
                        case "select":
                            u = typeof l.is == "string" ? h.createElement("select", {
                                is: l.is
                            }) : h.createElement("select"),
                            l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                            break;
                        default:
                            u = typeof l.is == "string" ? h.createElement(i, {
                                is: l.is
                            }) : h.createElement(i)
                        }
                    }
                    u[$e] = t,
                    u[at] = l;
                    e: for (h = t.child; h !== null; ) {
                        if (h.tag === 5 || h.tag === 6)
                            u.appendChild(h.stateNode);
                        else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                            h.child.return = h,
                            h = h.child;
                            continue
                        }
                        if (h === t)
                            break e;
                        for (; h.sibling === null; ) {
                            if (h.return === null || h.return === t)
                                break e;
                            h = h.return
                        }
                        h.sibling.return = h.return,
                        h = h.sibling
                    }
                    t.stateNode = u;
                    e: switch (Ie(u, i, l),
                    i) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        l = !!l.autoFocus;
                        break e;
                    case "img":
                        l = !0;
                        break e;
                    default:
                        l = !1
                    }
                    l && It(t)
                }
            }
            return ze(t),
            mu(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n),
            null;
        case 6:
            if (e && t.stateNode != null)
                e.memoizedProps !== l && It(t);
            else {
                if (typeof l != "string" && t.stateNode === null)
                    throw Error(o(166));
                if (e = fe.current,
                vl(t)) {
                    if (e = t.stateNode,
                    n = t.memoizedProps,
                    l = null,
                    i = Fe,
                    i !== null)
                        switch (i.tag) {
                        case 27:
                        case 5:
                            l = i.memoizedProps
                        }
                    e[$e] = t,
                    e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || dh(e.nodeValue, n)),
                    e || pn(t, !0)
                } else
                    e = ir(e).createTextNode(l),
                    e[$e] = t,
                    t.stateNode = e
            }
            return ze(t),
            null;
        case 31:
            if (n = t.memoizedState,
            e === null || e.memoizedState !== null) {
                if (l = vl(t),
                n !== null) {
                    if (e === null) {
                        if (!l)
                            throw Error(o(318));
                        if (e = t.memoizedState,
                        e = e !== null ? e.dehydrated : null,
                        !e)
                            throw Error(o(557));
                        e[$e] = t
                    } else
                        Zn(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    ze(t),
                    e = !1
                } else
                    n = _s(),
                    e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n),
                    e = !0;
                if (!e)
                    return t.flags & 256 ? (yt(t),
                    t) : (yt(t),
                    null);
                if ((t.flags & 128) !== 0)
                    throw Error(o(558))
            }
            return ze(t),
            null;
        case 13:
            if (l = t.memoizedState,
            e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (i = vl(t),
                l !== null && l.dehydrated !== null) {
                    if (e === null) {
                        if (!i)
                            throw Error(o(318));
                        if (i = t.memoizedState,
                        i = i !== null ? i.dehydrated : null,
                        !i)
                            throw Error(o(317));
                        i[$e] = t
                    } else
                        Zn(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    ze(t),
                    i = !1
                } else
                    i = _s(),
                    e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i),
                    i = !0;
                if (!i)
                    return t.flags & 256 ? (yt(t),
                    t) : (yt(t),
                    null)
            }
            return yt(t),
            (t.flags & 128) !== 0 ? (t.lanes = n,
            t) : (n = l !== null,
            e = e !== null && e.memoizedState !== null,
            n && (l = t.child,
            i = null,
            l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool),
            u = null,
            l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool),
            u !== i && (l.flags |= 2048)),
            n !== e && n && (t.child.flags |= 8192),
            Xi(t, t.updateQueue),
            ze(t),
            null);
        case 4:
            return Be(),
            e === null && Uu(t.stateNode.containerInfo),
            ze(t),
            null;
        case 10:
            return $t(t.type),
            ze(t),
            null;
        case 19:
            if (q(He),
            l = t.memoizedState,
            l === null)
                return ze(t),
                null;
            if (i = (t.flags & 128) !== 0,
            u = l.rendering,
            u === null)
                if (i)
                    ba(l, !1);
                else {
                    if (Ue !== 0 || e !== null && (e.flags & 128) !== 0)
                        for (e = t.child; e !== null; ) {
                            if (u = Ri(e),
                            u !== null) {
                                for (t.flags |= 128,
                                ba(l, !1),
                                e = u.updateQueue,
                                t.updateQueue = e,
                                Xi(t, e),
                                t.subtreeFlags = 0,
                                e = n,
                                n = t.child; n !== null; )
                                    Qc(n, e),
                                    n = n.sibling;
                                return k(He, He.current & 1 | 2),
                                ye && Kt(t, l.treeForkCount),
                                t.child
                            }
                            e = e.sibling
                        }
                    l.tail !== null && ft() > $i && (t.flags |= 128,
                    i = !0,
                    ba(l, !1),
                    t.lanes = 4194304)
                }
            else {
                if (!i)
                    if (e = Ri(u),
                    e !== null) {
                        if (t.flags |= 128,
                        i = !0,
                        e = e.updateQueue,
                        t.updateQueue = e,
                        Xi(t, e),
                        ba(l, !0),
                        l.tail === null && l.tailMode === "hidden" && !u.alternate && !ye)
                            return ze(t),
                            null
                    } else
                        2 * ft() - l.renderingStartTime > $i && n !== 536870912 && (t.flags |= 128,
                        i = !0,
                        ba(l, !1),
                        t.lanes = 4194304);
                l.isBackwards ? (u.sibling = t.child,
                t.child = u) : (e = l.last,
                e !== null ? e.sibling = u : t.child = u,
                l.last = u)
            }
            return l.tail !== null ? (e = l.tail,
            l.rendering = e,
            l.tail = e.sibling,
            l.renderingStartTime = ft(),
            e.sibling = null,
            n = He.current,
            k(He, i ? n & 1 | 2 : n & 1),
            ye && Kt(t, l.treeForkCount),
            e) : (ze(t),
            null);
        case 22:
        case 23:
            return yt(t),
            Bs(),
            l = t.memoizedState !== null,
            e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192),
            l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (ze(t),
            t.subtreeFlags & 6 && (t.flags |= 8192)) : ze(t),
            n = t.updateQueue,
            n !== null && Xi(t, n.retryQueue),
            n = null,
            e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool),
            l = null,
            t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool),
            l !== n && (t.flags |= 2048),
            e !== null && q(Jn),
            null;
        case 24:
            return n = null,
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            $t(Ge),
            ze(t),
            null;
        case 25:
            return null;
        case 30:
            return null
        }
        throw Error(o(156, t.tag))
    }
    function p0(e, t) {
        switch (ws(t),
        t.tag) {
        case 1:
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 3:
            return $t(Ge),
            Be(),
            e = t.flags,
            (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 26:
        case 27:
        case 5:
            return ti(t),
            null;
        case 31:
            if (t.memoizedState !== null) {
                if (yt(t),
                t.alternate === null)
                    throw Error(o(340));
                Zn()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 13:
            if (yt(t),
            e = t.memoizedState,
            e !== null && e.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(o(340));
                Zn()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 19:
            return q(He),
            null;
        case 4:
            return Be(),
            null;
        case 10:
            return $t(t.type),
            null;
        case 22:
        case 23:
            return yt(t),
            Bs(),
            e !== null && q(Jn),
            e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 24:
            return $t(Ge),
            null;
        case 25:
            return null;
        default:
            return null
        }
    }
    function yd(e, t) {
        switch (ws(t),
        t.tag) {
        case 3:
            $t(Ge),
            Be();
            break;
        case 26:
        case 27:
        case 5:
            ti(t);
            break;
        case 4:
            Be();
            break;
        case 31:
            t.memoizedState !== null && yt(t);
            break;
        case 13:
            yt(t);
            break;
        case 19:
            q(He);
            break;
        case 10:
            $t(t.type);
            break;
        case 22:
        case 23:
            yt(t),
            Bs(),
            e !== null && q(Jn);
            break;
        case 24:
            $t(Ge)
        }
    }
    function Sa(e, t) {
        try {
            var n = t.updateQueue
              , l = n !== null ? n.lastEffect : null;
            if (l !== null) {
                var i = l.next;
                n = i;
                do {
                    if ((n.tag & e) === e) {
                        l = void 0;
                        var u = n.create
                          , h = n.inst;
                        l = u(),
                        h.destroy = l
                    }
                    n = n.next
                } while (n !== i)
            }
        } catch (v) {
            je(t, t.return, v)
        }
    }
    function En(e, t, n) {
        try {
            var l = t.updateQueue
              , i = l !== null ? l.lastEffect : null;
            if (i !== null) {
                var u = i.next;
                l = u;
                do {
                    if ((l.tag & e) === e) {
                        var h = l.inst
                          , v = h.destroy;
                        if (v !== void 0) {
                            h.destroy = void 0,
                            i = t;
                            var _ = n
                              , R = v;
                            try {
                                R()
                            } catch (B) {
                                je(i, _, B)
                            }
                        }
                    }
                    l = l.next
                } while (l !== u)
            }
        } catch (B) {
            je(t, t.return, B)
        }
    }
    function vd(e) {
        var t = e.updateQueue;
        if (t !== null) {
            var n = e.stateNode;
            try {
                uf(t, n)
            } catch (l) {
                je(e, e.return, l)
            }
        }
    }
    function xd(e, t, n) {
        n.props = In(e.type, e.memoizedProps),
        n.state = e.memoizedState;
        try {
            n.componentWillUnmount()
        } catch (l) {
            je(e, t, l)
        }
    }
    function wa(e, t) {
        try {
            var n = e.ref;
            if (n !== null) {
                switch (e.tag) {
                case 26:
                case 27:
                case 5:
                    var l = e.stateNode;
                    break;
                case 30:
                    l = e.stateNode;
                    break;
                default:
                    l = e.stateNode
                }
                typeof n == "function" ? e.refCleanup = n(l) : n.current = l
            }
        } catch (i) {
            je(e, t, i)
        }
    }
    function Ht(e, t) {
        var n = e.ref
          , l = e.refCleanup;
        if (n !== null)
            if (typeof l == "function")
                try {
                    l()
                } catch (i) {
                    je(e, t, i)
                } finally {
                    e.refCleanup = null,
                    e = e.alternate,
                    e != null && (e.refCleanup = null)
                }
            else if (typeof n == "function")
                try {
                    n(null)
                } catch (i) {
                    je(e, t, i)
                }
            else
                n.current = null
    }
    function bd(e) {
        var t = e.type
          , n = e.memoizedProps
          , l = e.stateNode;
        try {
            e: switch (t) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                n.autoFocus && l.focus();
                break e;
            case "img":
                n.src ? l.src = n.src : n.srcSet && (l.srcset = n.srcSet)
            }
        } catch (i) {
            je(e, e.return, i)
        }
    }
    function gu(e, t, n) {
        try {
            var l = e.stateNode;
            H0(l, e.type, n, t),
            l[at] = t
        } catch (i) {
            je(e, e.return, i)
        }
    }
    function Sd(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && An(e.type) || e.tag === 4
    }
    function pu(e) {
        e: for (; ; ) {
            for (; e.sibling === null; ) {
                if (e.return === null || Sd(e.return))
                    return null;
                e = e.return
            }
            for (e.sibling.return = e.return,
            e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
                if (e.tag === 27 && An(e.type) || e.flags & 2 || e.child === null || e.tag === 4)
                    continue e;
                e.child.return = e,
                e = e.child
            }
            if (!(e.flags & 2))
                return e.stateNode
        }
    }
    function yu(e, t, n) {
        var l = e.tag;
        if (l === 5 || l === 6)
            e = e.stateNode,
            t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n,
            t.appendChild(e),
            n = n._reactRootContainer,
            n != null || t.onclick !== null || (t.onclick = Xt));
        else if (l !== 4 && (l === 27 && An(e.type) && (n = e.stateNode,
        t = null),
        e = e.child,
        e !== null))
            for (yu(e, t, n),
            e = e.sibling; e !== null; )
                yu(e, t, n),
                e = e.sibling
    }
    function Zi(e, t, n) {
        var l = e.tag;
        if (l === 5 || l === 6)
            e = e.stateNode,
            t ? n.insertBefore(e, t) : n.appendChild(e);
        else if (l !== 4 && (l === 27 && An(e.type) && (n = e.stateNode),
        e = e.child,
        e !== null))
            for (Zi(e, t, n),
            e = e.sibling; e !== null; )
                Zi(e, t, n),
                e = e.sibling
    }
    function wd(e) {
        var t = e.stateNode
          , n = e.memoizedProps;
        try {
            for (var l = e.type, i = t.attributes; i.length; )
                t.removeAttributeNode(i[0]);
            Ie(t, l, n),
            t[$e] = e,
            t[at] = n
        } catch (u) {
            je(e, e.return, u)
        }
    }
    var en = !1
      , Qe = !1
      , vu = !1
      , Ed = typeof WeakSet == "function" ? WeakSet : Set
      , Ke = null;
    function y0(e, t) {
        if (e = e.containerInfo,
        qu = dr,
        e = Lc(e),
        fs(e)) {
            if ("selectionStart"in e)
                var n = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                };
            else
                e: {
                    n = (n = e.ownerDocument) && n.defaultView || window;
                    var l = n.getSelection && n.getSelection();
                    if (l && l.rangeCount !== 0) {
                        n = l.anchorNode;
                        var i = l.anchorOffset
                          , u = l.focusNode;
                        l = l.focusOffset;
                        try {
                            n.nodeType,
                            u.nodeType
                        } catch {
                            n = null;
                            break e
                        }
                        var h = 0
                          , v = -1
                          , _ = -1
                          , R = 0
                          , B = 0
                          , Y = e
                          , M = null;
                        t: for (; ; ) {
                            for (var L; Y !== n || i !== 0 && Y.nodeType !== 3 || (v = h + i),
                            Y !== u || l !== 0 && Y.nodeType !== 3 || (_ = h + l),
                            Y.nodeType === 3 && (h += Y.nodeValue.length),
                            (L = Y.firstChild) !== null; )
                                M = Y,
                                Y = L;
                            for (; ; ) {
                                if (Y === e)
                                    break t;
                                if (M === n && ++R === i && (v = h),
                                M === u && ++B === l && (_ = h),
                                (L = Y.nextSibling) !== null)
                                    break;
                                Y = M,
                                M = Y.parentNode
                            }
                            Y = L
                        }
                        n = v === -1 || _ === -1 ? null : {
                            start: v,
                            end: _
                        }
                    } else
                        n = null
                }
            n = n || {
                start: 0,
                end: 0
            }
        } else
            n = null;
        for (Gu = {
            focusedElem: e,
            selectionRange: n
        },
        dr = !1,
        Ke = t; Ke !== null; )
            if (t = Ke,
            e = t.child,
            (t.subtreeFlags & 1028) !== 0 && e !== null)
                e.return = t,
                Ke = e;
            else
                for (; Ke !== null; ) {
                    switch (t = Ke,
                    u = t.alternate,
                    e = t.flags,
                    t.tag) {
                    case 0:
                        if ((e & 4) !== 0 && (e = t.updateQueue,
                        e = e !== null ? e.events : null,
                        e !== null))
                            for (n = 0; n < e.length; n++)
                                i = e[n],
                                i.ref.impl = i.nextImpl;
                        break;
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((e & 1024) !== 0 && u !== null) {
                            e = void 0,
                            n = t,
                            i = u.memoizedProps,
                            u = u.memoizedState,
                            l = n.stateNode;
                            try {
                                var F = In(n.type, i);
                                e = l.getSnapshotBeforeUpdate(F, u),
                                l.__reactInternalSnapshotBeforeUpdate = e
                            } catch (ne) {
                                je(n, n.return, ne)
                            }
                        }
                        break;
                    case 3:
                        if ((e & 1024) !== 0) {
                            if (e = t.stateNode.containerInfo,
                            n = e.nodeType,
                            n === 9)
                                Qu(e);
                            else if (n === 1)
                                switch (e.nodeName) {
                                case "HEAD":
                                case "HTML":
                                case "BODY":
                                    Qu(e);
                                    break;
                                default:
                                    e.textContent = ""
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        if ((e & 1024) !== 0)
                            throw Error(o(163))
                    }
                    if (e = t.sibling,
                    e !== null) {
                        e.return = t.return,
                        Ke = e;
                        break
                    }
                    Ke = t.return
                }
    }
    function _d(e, t, n) {
        var l = n.flags;
        switch (n.tag) {
        case 0:
        case 11:
        case 15:
            nn(e, n),
            l & 4 && Sa(5, n);
            break;
        case 1:
            if (nn(e, n),
            l & 4)
                if (e = n.stateNode,
                t === null)
                    try {
                        e.componentDidMount()
                    } catch (h) {
                        je(n, n.return, h)
                    }
                else {
                    var i = In(n.type, t.memoizedProps);
                    t = t.memoizedState;
                    try {
                        e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate)
                    } catch (h) {
                        je(n, n.return, h)
                    }
                }
            l & 64 && vd(n),
            l & 512 && wa(n, n.return);
            break;
        case 3:
            if (nn(e, n),
            l & 64 && (e = n.updateQueue,
            e !== null)) {
                if (t = null,
                n.child !== null)
                    switch (n.child.tag) {
                    case 27:
                    case 5:
                        t = n.child.stateNode;
                        break;
                    case 1:
                        t = n.child.stateNode
                    }
                try {
                    uf(e, t)
                } catch (h) {
                    je(n, n.return, h)
                }
            }
            break;
        case 27:
            t === null && l & 4 && wd(n);
        case 26:
        case 5:
            nn(e, n),
            t === null && l & 4 && bd(n),
            l & 512 && wa(n, n.return);
            break;
        case 12:
            nn(e, n);
            break;
        case 31:
            nn(e, n),
            l & 4 && jd(e, n);
            break;
        case 13:
            nn(e, n),
            l & 4 && Td(e, n),
            l & 64 && (e = n.memoizedState,
            e !== null && (e = e.dehydrated,
            e !== null && (n = C0.bind(null, n),
            k0(e, n))));
            break;
        case 22:
            if (l = n.memoizedState !== null || en,
            !l) {
                t = t !== null && t.memoizedState !== null || Qe,
                i = en;
                var u = Qe;
                en = l,
                (Qe = t) && !u ? ln(e, n, (n.subtreeFlags & 8772) !== 0) : nn(e, n),
                en = i,
                Qe = u
            }
            break;
        case 30:
            break;
        default:
            nn(e, n)
        }
    }
    function Nd(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null,
        Nd(t)),
        e.child = null,
        e.deletions = null,
        e.sibling = null,
        e.tag === 5 && (t = e.stateNode,
        t !== null && Jr(t)),
        e.stateNode = null,
        e.return = null,
        e.dependencies = null,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.pendingProps = null,
        e.stateNode = null,
        e.updateQueue = null
    }
    var Le = null
      , rt = !1;
    function tn(e, t, n) {
        for (n = n.child; n !== null; )
            Cd(e, t, n),
            n = n.sibling
    }
    function Cd(e, t, n) {
        if (dt && typeof dt.onCommitFiberUnmount == "function")
            try {
                dt.onCommitFiberUnmount(kl, n)
            } catch {}
        switch (n.tag) {
        case 26:
            Qe || Ht(n, t),
            tn(e, t, n),
            n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode,
            n.parentNode.removeChild(n));
            break;
        case 27:
            Qe || Ht(n, t);
            var l = Le
              , i = rt;
            An(n.type) && (Le = n.stateNode,
            rt = !1),
            tn(e, t, n),
            Ra(n.stateNode),
            Le = l,
            rt = i;
            break;
        case 5:
            Qe || Ht(n, t);
        case 6:
            if (l = Le,
            i = rt,
            Le = null,
            tn(e, t, n),
            Le = l,
            rt = i,
            Le !== null)
                if (rt)
                    try {
                        (Le.nodeType === 9 ? Le.body : Le.nodeName === "HTML" ? Le.ownerDocument.body : Le).removeChild(n.stateNode)
                    } catch (u) {
                        je(n, t, u)
                    }
                else
                    try {
                        Le.removeChild(n.stateNode)
                    } catch (u) {
                        je(n, t, u)
                    }
            break;
        case 18:
            Le !== null && (rt ? (e = Le,
            vh(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode),
            ql(e)) : vh(Le, n.stateNode));
            break;
        case 4:
            l = Le,
            i = rt,
            Le = n.stateNode.containerInfo,
            rt = !0,
            tn(e, t, n),
            Le = l,
            rt = i;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            En(2, n, t),
            Qe || En(4, n, t),
            tn(e, t, n);
            break;
        case 1:
            Qe || (Ht(n, t),
            l = n.stateNode,
            typeof l.componentWillUnmount == "function" && xd(n, t, l)),
            tn(e, t, n);
            break;
        case 21:
            tn(e, t, n);
            break;
        case 22:
            Qe = (l = Qe) || n.memoizedState !== null,
            tn(e, t, n),
            Qe = l;
            break;
        default:
            tn(e, t, n)
        }
    }
    function jd(e, t) {
        if (t.memoizedState === null && (e = t.alternate,
        e !== null && (e = e.memoizedState,
        e !== null))) {
            e = e.dehydrated;
            try {
                ql(e)
            } catch (n) {
                je(t, t.return, n)
            }
        }
    }
    function Td(e, t) {
        if (t.memoizedState === null && (e = t.alternate,
        e !== null && (e = e.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null))))
            try {
                ql(e)
            } catch (n) {
                je(t, t.return, n)
            }
    }
    function v0(e) {
        switch (e.tag) {
        case 31:
        case 13:
        case 19:
            var t = e.stateNode;
            return t === null && (t = e.stateNode = new Ed),
            t;
        case 22:
            return e = e.stateNode,
            t = e._retryCache,
            t === null && (t = e._retryCache = new Ed),
            t;
        default:
            throw Error(o(435, e.tag))
        }
    }
    function ki(e, t) {
        var n = v0(e);
        t.forEach(function(l) {
            if (!n.has(l)) {
                n.add(l);
                var i = j0.bind(null, e, l);
                l.then(i, i)
            }
        })
    }
    function st(e, t) {
        var n = t.deletions;
        if (n !== null)
            for (var l = 0; l < n.length; l++) {
                var i = n[l]
                  , u = e
                  , h = t
                  , v = h;
                e: for (; v !== null; ) {
                    switch (v.tag) {
                    case 27:
                        if (An(v.type)) {
                            Le = v.stateNode,
                            rt = !1;
                            break e
                        }
                        break;
                    case 5:
                        Le = v.stateNode,
                        rt = !1;
                        break e;
                    case 3:
                    case 4:
                        Le = v.stateNode.containerInfo,
                        rt = !0;
                        break e
                    }
                    v = v.return
                }
                if (Le === null)
                    throw Error(o(160));
                Cd(u, h, i),
                Le = null,
                rt = !1,
                u = i.alternate,
                u !== null && (u.return = null),
                i.return = null
            }
        if (t.subtreeFlags & 13886)
            for (t = t.child; t !== null; )
                Od(t, e),
                t = t.sibling
    }
    var zt = null;
    function Od(e, t) {
        var n = e.alternate
          , l = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            st(t, e),
            ut(e),
            l & 4 && (En(3, e, e.return),
            Sa(3, e),
            En(5, e, e.return));
            break;
        case 1:
            st(t, e),
            ut(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            l & 64 && en && (e = e.updateQueue,
            e !== null && (l = e.callbacks,
            l !== null && (n = e.shared.hiddenCallbacks,
            e.shared.hiddenCallbacks = n === null ? l : n.concat(l))));
            break;
        case 26:
            var i = zt;
            if (st(t, e),
            ut(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            l & 4) {
                var u = n !== null ? n.memoizedState : null;
                if (l = e.memoizedState,
                n === null)
                    if (l === null)
                        if (e.stateNode === null) {
                            e: {
                                l = e.type,
                                n = e.memoizedProps,
                                i = i.ownerDocument || i;
                                t: switch (l) {
                                case "title":
                                    u = i.getElementsByTagName("title")[0],
                                    (!u || u[$l] || u[$e] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = i.createElement(l),
                                    i.head.insertBefore(u, i.querySelector("head > title"))),
                                    Ie(u, l, n),
                                    u[$e] = e,
                                    ke(u),
                                    l = u;
                                    break e;
                                case "link":
                                    var h = Oh("link", "href", i).get(l + (n.href || ""));
                                    if (h) {
                                        for (var v = 0; v < h.length; v++)
                                            if (u = h[v],
                                            u.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && u.getAttribute("rel") === (n.rel == null ? null : n.rel) && u.getAttribute("title") === (n.title == null ? null : n.title) && u.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                                h.splice(v, 1);
                                                break t
                                            }
                                    }
                                    u = i.createElement(l),
                                    Ie(u, l, n),
                                    i.head.appendChild(u);
                                    break;
                                case "meta":
                                    if (h = Oh("meta", "content", i).get(l + (n.content || ""))) {
                                        for (v = 0; v < h.length; v++)
                                            if (u = h[v],
                                            u.getAttribute("content") === (n.content == null ? null : "" + n.content) && u.getAttribute("name") === (n.name == null ? null : n.name) && u.getAttribute("property") === (n.property == null ? null : n.property) && u.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && u.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                                                h.splice(v, 1);
                                                break t
                                            }
                                    }
                                    u = i.createElement(l),
                                    Ie(u, l, n),
                                    i.head.appendChild(u);
                                    break;
                                default:
                                    throw Error(o(468, l))
                                }
                                u[$e] = e,
                                ke(u),
                                l = u
                            }
                            e.stateNode = l
                        } else
                            Ah(i, e.type, e.stateNode);
                    else
                        e.stateNode = Th(i, l, e.memoizedProps);
                else
                    u !== l ? (u === null ? n.stateNode !== null && (n = n.stateNode,
                    n.parentNode.removeChild(n)) : u.count--,
                    l === null ? Ah(i, e.type, e.stateNode) : Th(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && gu(e, e.memoizedProps, n.memoizedProps)
            }
            break;
        case 27:
            st(t, e),
            ut(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            n !== null && l & 4 && gu(e, e.memoizedProps, n.memoizedProps);
            break;
        case 5:
            if (st(t, e),
            ut(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            e.flags & 32) {
                i = e.stateNode;
                try {
                    ul(i, "")
                } catch (F) {
                    je(e, e.return, F)
                }
            }
            l & 4 && e.stateNode != null && (i = e.memoizedProps,
            gu(e, i, n !== null ? n.memoizedProps : i)),
            l & 1024 && (vu = !0);
            break;
        case 6:
            if (st(t, e),
            ut(e),
            l & 4) {
                if (e.stateNode === null)
                    throw Error(o(162));
                l = e.memoizedProps,
                n = e.stateNode;
                try {
                    n.nodeValue = l
                } catch (F) {
                    je(e, e.return, F)
                }
            }
            break;
        case 3:
            if (ur = null,
            i = zt,
            zt = rr(t.containerInfo),
            st(t, e),
            zt = i,
            ut(e),
            l & 4 && n !== null && n.memoizedState.isDehydrated)
                try {
                    ql(t.containerInfo)
                } catch (F) {
                    je(e, e.return, F)
                }
            vu && (vu = !1,
            Ad(e));
            break;
        case 4:
            l = zt,
            zt = rr(e.stateNode.containerInfo),
            st(t, e),
            ut(e),
            zt = l;
            break;
        case 12:
            st(t, e),
            ut(e);
            break;
        case 31:
            st(t, e),
            ut(e),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            ki(e, l)));
            break;
        case 13:
            st(t, e),
            ut(e),
            e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Ji = ft()),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            ki(e, l)));
            break;
        case 22:
            i = e.memoizedState !== null;
            var _ = n !== null && n.memoizedState !== null
              , R = en
              , B = Qe;
            if (en = R || i,
            Qe = B || _,
            st(t, e),
            Qe = B,
            en = R,
            ut(e),
            l & 8192)
                e: for (t = e.stateNode,
                t._visibility = i ? t._visibility & -2 : t._visibility | 1,
                i && (n === null || _ || en || Qe || el(e)),
                n = null,
                t = e; ; ) {
                    if (t.tag === 5 || t.tag === 26) {
                        if (n === null) {
                            _ = n = t;
                            try {
                                if (u = _.stateNode,
                                i)
                                    h = u.style,
                                    typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none";
                                else {
                                    v = _.stateNode;
                                    var Y = _.memoizedProps.style
                                      , M = Y != null && Y.hasOwnProperty("display") ? Y.display : null;
                                    v.style.display = M == null || typeof M == "boolean" ? "" : ("" + M).trim()
                                }
                            } catch (F) {
                                je(_, _.return, F)
                            }
                        }
                    } else if (t.tag === 6) {
                        if (n === null) {
                            _ = t;
                            try {
                                _.stateNode.nodeValue = i ? "" : _.memoizedProps
                            } catch (F) {
                                je(_, _.return, F)
                            }
                        }
                    } else if (t.tag === 18) {
                        if (n === null) {
                            _ = t;
                            try {
                                var L = _.stateNode;
                                i ? xh(L, !0) : xh(_.stateNode, !1)
                            } catch (F) {
                                je(_, _.return, F)
                            }
                        }
                    } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                        t.child.return = t,
                        t = t.child;
                        continue
                    }
                    if (t === e)
                        break e;
                    for (; t.sibling === null; ) {
                        if (t.return === null || t.return === e)
                            break e;
                        n === t && (n = null),
                        t = t.return
                    }
                    n === t && (n = null),
                    t.sibling.return = t.return,
                    t = t.sibling
                }
            l & 4 && (l = e.updateQueue,
            l !== null && (n = l.retryQueue,
            n !== null && (l.retryQueue = null,
            ki(e, n))));
            break;
        case 19:
            st(t, e),
            ut(e),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            ki(e, l)));
            break;
        case 30:
            break;
        case 21:
            break;
        default:
            st(t, e),
            ut(e)
        }
    }
    function ut(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                for (var n, l = e.return; l !== null; ) {
                    if (Sd(l)) {
                        n = l;
                        break
                    }
                    l = l.return
                }
                if (n == null)
                    throw Error(o(160));
                switch (n.tag) {
                case 27:
                    var i = n.stateNode
                      , u = pu(e);
                    Zi(e, u, i);
                    break;
                case 5:
                    var h = n.stateNode;
                    n.flags & 32 && (ul(h, ""),
                    n.flags &= -33);
                    var v = pu(e);
                    Zi(e, v, h);
                    break;
                case 3:
                case 4:
                    var _ = n.stateNode.containerInfo
                      , R = pu(e);
                    yu(e, R, _);
                    break;
                default:
                    throw Error(o(161))
                }
            } catch (B) {
                je(e, e.return, B)
            }
            e.flags &= -3
        }
        t & 4096 && (e.flags &= -4097)
    }
    function Ad(e) {
        if (e.subtreeFlags & 1024)
            for (e = e.child; e !== null; ) {
                var t = e;
                Ad(t),
                t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
                e = e.sibling
            }
    }
    function nn(e, t) {
        if (t.subtreeFlags & 8772)
            for (t = t.child; t !== null; )
                _d(e, t.alternate, t),
                t = t.sibling
    }
    function el(e) {
        for (e = e.child; e !== null; ) {
            var t = e;
            switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                En(4, t, t.return),
                el(t);
                break;
            case 1:
                Ht(t, t.return);
                var n = t.stateNode;
                typeof n.componentWillUnmount == "function" && xd(t, t.return, n),
                el(t);
                break;
            case 27:
                Ra(t.stateNode);
            case 26:
            case 5:
                Ht(t, t.return),
                el(t);
                break;
            case 22:
                t.memoizedState === null && el(t);
                break;
            case 30:
                el(t);
                break;
            default:
                el(t)
            }
            e = e.sibling
        }
    }
    function ln(e, t, n) {
        for (n = n && (t.subtreeFlags & 8772) !== 0,
        t = t.child; t !== null; ) {
            var l = t.alternate
              , i = e
              , u = t
              , h = u.flags;
            switch (u.tag) {
            case 0:
            case 11:
            case 15:
                ln(i, u, n),
                Sa(4, u);
                break;
            case 1:
                if (ln(i, u, n),
                l = u,
                i = l.stateNode,
                typeof i.componentDidMount == "function")
                    try {
                        i.componentDidMount()
                    } catch (R) {
                        je(l, l.return, R)
                    }
                if (l = u,
                i = l.updateQueue,
                i !== null) {
                    var v = l.stateNode;
                    try {
                        var _ = i.shared.hiddenCallbacks;
                        if (_ !== null)
                            for (i.shared.hiddenCallbacks = null,
                            i = 0; i < _.length; i++)
                                sf(_[i], v)
                    } catch (R) {
                        je(l, l.return, R)
                    }
                }
                n && h & 64 && vd(u),
                wa(u, u.return);
                break;
            case 27:
                wd(u);
            case 26:
            case 5:
                ln(i, u, n),
                n && l === null && h & 4 && bd(u),
                wa(u, u.return);
                break;
            case 12:
                ln(i, u, n);
                break;
            case 31:
                ln(i, u, n),
                n && h & 4 && jd(i, u);
                break;
            case 13:
                ln(i, u, n),
                n && h & 4 && Td(i, u);
                break;
            case 22:
                u.memoizedState === null && ln(i, u, n),
                wa(u, u.return);
                break;
            case 30:
                break;
            default:
                ln(i, u, n)
            }
            t = t.sibling
        }
    }
    function xu(e, t) {
        var n = null;
        e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool),
        e = null,
        t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++,
        n != null && ua(n))
    }
    function bu(e, t) {
        e = null,
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        t = t.memoizedState.cache,
        t !== e && (t.refCount++,
        e != null && ua(e))
    }
    function Lt(e, t, n, l) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; )
                Rd(e, t, n, l),
                t = t.sibling
    }
    function Rd(e, t, n, l) {
        var i = t.flags;
        switch (t.tag) {
        case 0:
        case 11:
        case 15:
            Lt(e, t, n, l),
            i & 2048 && Sa(9, t);
            break;
        case 1:
            Lt(e, t, n, l);
            break;
        case 3:
            Lt(e, t, n, l),
            i & 2048 && (e = null,
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            t = t.memoizedState.cache,
            t !== e && (t.refCount++,
            e != null && ua(e)));
            break;
        case 12:
            if (i & 2048) {
                Lt(e, t, n, l),
                e = t.stateNode;
                try {
                    var u = t.memoizedProps
                      , h = u.id
                      , v = u.onPostCommit;
                    typeof v == "function" && v(h, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0)
                } catch (_) {
                    je(t, t.return, _)
                }
            } else
                Lt(e, t, n, l);
            break;
        case 31:
            Lt(e, t, n, l);
            break;
        case 13:
            Lt(e, t, n, l);
            break;
        case 23:
            break;
        case 22:
            u = t.stateNode,
            h = t.alternate,
            t.memoizedState !== null ? u._visibility & 2 ? Lt(e, t, n, l) : Ea(e, t) : u._visibility & 2 ? Lt(e, t, n, l) : (u._visibility |= 2,
            Tl(e, t, n, l, (t.subtreeFlags & 10256) !== 0 || !1)),
            i & 2048 && xu(h, t);
            break;
        case 24:
            Lt(e, t, n, l),
            i & 2048 && bu(t.alternate, t);
            break;
        default:
            Lt(e, t, n, l)
        }
    }
    function Tl(e, t, n, l, i) {
        for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1),
        t = t.child; t !== null; ) {
            var u = e
              , h = t
              , v = n
              , _ = l
              , R = h.flags;
            switch (h.tag) {
            case 0:
            case 11:
            case 15:
                Tl(u, h, v, _, i),
                Sa(8, h);
                break;
            case 23:
                break;
            case 22:
                var B = h.stateNode;
                h.memoizedState !== null ? B._visibility & 2 ? Tl(u, h, v, _, i) : Ea(u, h) : (B._visibility |= 2,
                Tl(u, h, v, _, i)),
                i && R & 2048 && xu(h.alternate, h);
                break;
            case 24:
                Tl(u, h, v, _, i),
                i && R & 2048 && bu(h.alternate, h);
                break;
            default:
                Tl(u, h, v, _, i)
            }
            t = t.sibling
        }
    }
    function Ea(e, t) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; ) {
                var n = e
                  , l = t
                  , i = l.flags;
                switch (l.tag) {
                case 22:
                    Ea(n, l),
                    i & 2048 && xu(l.alternate, l);
                    break;
                case 24:
                    Ea(n, l),
                    i & 2048 && bu(l.alternate, l);
                    break;
                default:
                    Ea(n, l)
                }
                t = t.sibling
            }
    }
    var _a = 8192;
    function Ol(e, t, n) {
        if (e.subtreeFlags & _a)
            for (e = e.child; e !== null; )
                Md(e, t, n),
                e = e.sibling
    }
    function Md(e, t, n) {
        switch (e.tag) {
        case 26:
            Ol(e, t, n),
            e.flags & _a && e.memoizedState !== null && ay(n, zt, e.memoizedState, e.memoizedProps);
            break;
        case 5:
            Ol(e, t, n);
            break;
        case 3:
        case 4:
            var l = zt;
            zt = rr(e.stateNode.containerInfo),
            Ol(e, t, n),
            zt = l;
            break;
        case 22:
            e.memoizedState === null && (l = e.alternate,
            l !== null && l.memoizedState !== null ? (l = _a,
            _a = 16777216,
            Ol(e, t, n),
            _a = l) : Ol(e, t, n));
            break;
        default:
            Ol(e, t, n)
        }
    }
    function zd(e) {
        var t = e.alternate;
        if (t !== null && (e = t.child,
        e !== null)) {
            t.child = null;
            do
                t = e.sibling,
                e.sibling = null,
                e = t;
            while (e !== null)
        }
    }
    function Na(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var n = 0; n < t.length; n++) {
                    var l = t[n];
                    Ke = l,
                    Dd(l, e)
                }
            zd(e)
        }
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; )
                Ld(e),
                e = e.sibling
    }
    function Ld(e) {
        switch (e.tag) {
        case 0:
        case 11:
        case 15:
            Na(e),
            e.flags & 2048 && En(9, e, e.return);
            break;
        case 3:
            Na(e);
            break;
        case 12:
            Na(e);
            break;
        case 22:
            var t = e.stateNode;
            e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3,
            Ki(e)) : Na(e);
            break;
        default:
            Na(e)
        }
    }
    function Ki(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var n = 0; n < t.length; n++) {
                    var l = t[n];
                    Ke = l,
                    Dd(l, e)
                }
            zd(e)
        }
        for (e = e.child; e !== null; ) {
            switch (t = e,
            t.tag) {
            case 0:
            case 11:
            case 15:
                En(8, t, t.return),
                Ki(t);
                break;
            case 22:
                n = t.stateNode,
                n._visibility & 2 && (n._visibility &= -3,
                Ki(t));
                break;
            default:
                Ki(t)
            }
            e = e.sibling
        }
    }
    function Dd(e, t) {
        for (; Ke !== null; ) {
            var n = Ke;
            switch (n.tag) {
            case 0:
            case 11:
            case 15:
                En(8, n, t);
                break;
            case 23:
            case 22:
                if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                    var l = n.memoizedState.cachePool.pool;
                    l != null && l.refCount++
                }
                break;
            case 24:
                ua(n.memoizedState.cache)
            }
            if (l = n.child,
            l !== null)
                l.return = n,
                Ke = l;
            else
                e: for (n = e; Ke !== null; ) {
                    l = Ke;
                    var i = l.sibling
                      , u = l.return;
                    if (Nd(l),
                    l === n) {
                        Ke = null;
                        break e
                    }
                    if (i !== null) {
                        i.return = u,
                        Ke = i;
                        break e
                    }
                    Ke = u
                }
        }
    }
    var x0 = {
        getCacheForType: function(e) {
            var t = We(Ge)
              , n = t.data.get(e);
            return n === void 0 && (n = e(),
            t.data.set(e, n)),
            n
        },
        cacheSignal: function() {
            return We(Ge).controller.signal
        }
    }
      , b0 = typeof WeakMap == "function" ? WeakMap : Map
      , Se = 0
      , Re = null
      , de = null
      , me = 0
      , Ce = 0
      , vt = null
      , _n = !1
      , Al = !1
      , Su = !1
      , an = 0
      , Ue = 0
      , Nn = 0
      , tl = 0
      , wu = 0
      , xt = 0
      , Rl = 0
      , Ca = null
      , ot = null
      , Eu = !1
      , Ji = 0
      , Ud = 0
      , $i = 1 / 0
      , Fi = null
      , Cn = null
      , Xe = 0
      , jn = null
      , Ml = null
      , rn = 0
      , _u = 0
      , Nu = null
      , Bd = null
      , ja = 0
      , Cu = null;
    function bt() {
        return (Se & 2) !== 0 && me !== 0 ? me & -me : D.T !== null ? Mu() : Po()
    }
    function Hd() {
        if (xt === 0)
            if ((me & 536870912) === 0 || ye) {
                var e = ai;
                ai <<= 1,
                (ai & 3932160) === 0 && (ai = 262144),
                xt = e
            } else
                xt = 536870912;
        return e = pt.current,
        e !== null && (e.flags |= 32),
        xt
    }
    function ct(e, t, n) {
        (e === Re && (Ce === 2 || Ce === 9) || e.cancelPendingCommit !== null) && (zl(e, 0),
        Tn(e, me, xt, !1)),
        Jl(e, n),
        ((Se & 2) === 0 || e !== Re) && (e === Re && ((Se & 2) === 0 && (tl |= n),
        Ue === 4 && Tn(e, me, xt, !1)),
        qt(e))
    }
    function qd(e, t, n) {
        if ((Se & 6) !== 0)
            throw Error(o(327));
        var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Kl(e, t)
          , i = l ? E0(e, t) : Tu(e, t, !0)
          , u = l;
        do {
            if (i === 0) {
                Al && !l && Tn(e, t, 0, !1);
                break
            } else {
                if (n = e.current.alternate,
                u && !S0(n)) {
                    i = Tu(e, t, !1),
                    u = !1;
                    continue
                }
                if (i === 2) {
                    if (u = t,
                    e.errorRecoveryDisabledLanes & u)
                        var h = 0;
                    else
                        h = e.pendingLanes & -536870913,
                        h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
                    if (h !== 0) {
                        t = h;
                        e: {
                            var v = e;
                            i = Ca;
                            var _ = v.current.memoizedState.isDehydrated;
                            if (_ && (zl(v, h).flags |= 256),
                            h = Tu(v, h, !1),
                            h !== 2) {
                                if (Su && !_) {
                                    v.errorRecoveryDisabledLanes |= u,
                                    tl |= u,
                                    i = 4;
                                    break e
                                }
                                u = ot,
                                ot = i,
                                u !== null && (ot === null ? ot = u : ot.push.apply(ot, u))
                            }
                            i = h
                        }
                        if (u = !1,
                        i !== 2)
                            continue
                    }
                }
                if (i === 1) {
                    zl(e, 0),
                    Tn(e, t, 0, !0);
                    break
                }
                e: {
                    switch (l = e,
                    u = i,
                    u) {
                    case 0:
                    case 1:
                        throw Error(o(345));
                    case 4:
                        if ((t & 4194048) !== t)
                            break;
                    case 6:
                        Tn(l, t, xt, !_n);
                        break e;
                    case 2:
                        ot = null;
                        break;
                    case 3:
                    case 5:
                        break;
                    default:
                        throw Error(o(329))
                    }
                    if ((t & 62914560) === t && (i = Ji + 300 - ft(),
                    10 < i)) {
                        if (Tn(l, t, xt, !_n),
                        ri(l, 0, !0) !== 0)
                            break e;
                        rn = t,
                        l.timeoutHandle = ph(Gd.bind(null, l, n, ot, Fi, Eu, t, xt, tl, Rl, _n, u, "Throttled", -0, 0), i);
                        break e
                    }
                    Gd(l, n, ot, Fi, Eu, t, xt, tl, Rl, _n, u, null, -0, 0)
                }
            }
            break
        } while (!0);
        qt(e)
    }
    function Gd(e, t, n, l, i, u, h, v, _, R, B, Y, M, L) {
        if (e.timeoutHandle = -1,
        Y = t.subtreeFlags,
        Y & 8192 || (Y & 16785408) === 16785408) {
            Y = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: Xt
            },
            Md(t, u, Y);
            var F = (u & 62914560) === u ? Ji - ft() : (u & 4194048) === u ? Ud - ft() : 0;
            if (F = iy(Y, F),
            F !== null) {
                rn = u,
                e.cancelPendingCommit = F(Jd.bind(null, e, t, u, n, l, i, h, v, _, B, Y, null, M, L)),
                Tn(e, u, h, !R);
                return
            }
        }
        Jd(e, t, u, n, l, i, h, v, _)
    }
    function S0(e) {
        for (var t = e; ; ) {
            var n = t.tag;
            if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue,
            n !== null && (n = n.stores,
            n !== null)))
                for (var l = 0; l < n.length; l++) {
                    var i = n[l]
                      , u = i.getSnapshot;
                    i = i.value;
                    try {
                        if (!mt(u(), i))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (n = t.child,
            t.subtreeFlags & 16384 && n !== null)
                n.return = t,
                t = n;
            else {
                if (t === e)
                    break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        return !0;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        }
        return !0
    }
    function Tn(e, t, n, l) {
        t &= ~wu,
        t &= ~tl,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        l && (e.warmLanes |= t),
        l = e.expirationTimes;
        for (var i = t; 0 < i; ) {
            var u = 31 - ht(i)
              , h = 1 << u;
            l[u] = -1,
            i &= ~h
        }
        n !== 0 && $o(e, n, t)
    }
    function Wi() {
        return (Se & 6) === 0 ? (Ta(0),
        !1) : !0
    }
    function ju() {
        if (de !== null) {
            if (Ce === 0)
                var e = de.return;
            else
                e = de,
                Jt = kn = null,
                Qs(e),
                El = null,
                ca = 0,
                e = de;
            for (; e !== null; )
                yd(e.alternate, e),
                e = e.return;
            de = null
        }
    }
    function zl(e, t) {
        var n = e.timeoutHandle;
        n !== -1 && (e.timeoutHandle = -1,
        Y0(n)),
        n = e.cancelPendingCommit,
        n !== null && (e.cancelPendingCommit = null,
        n()),
        rn = 0,
        ju(),
        Re = e,
        de = n = kt(e.current, null),
        me = t,
        Ce = 0,
        vt = null,
        _n = !1,
        Al = Kl(e, t),
        Su = !1,
        Rl = xt = wu = tl = Nn = Ue = 0,
        ot = Ca = null,
        Eu = !1,
        (t & 8) !== 0 && (t |= t & 32);
        var l = e.entangledLanes;
        if (l !== 0)
            for (e = e.entanglements,
            l &= t; 0 < l; ) {
                var i = 31 - ht(l)
                  , u = 1 << i;
                t |= e[i],
                l &= ~u
            }
        return an = t,
        vi(),
        n
    }
    function Yd(e, t) {
        se = null,
        D.H = va,
        t === wl || t === Ci ? (t = nf(),
        Ce = 3) : t === Rs ? (t = nf(),
        Ce = 4) : Ce = t === iu ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1,
        vt = t,
        de === null && (Ue = 1,
        Gi(e, _t(t, e.current)))
    }
    function Vd() {
        var e = pt.current;
        return e === null ? !0 : (me & 4194048) === me ? Tt === null : (me & 62914560) === me || (me & 536870912) !== 0 ? e === Tt : !1
    }
    function Qd() {
        var e = D.H;
        return D.H = va,
        e === null ? va : e
    }
    function Xd() {
        var e = D.A;
        return D.A = x0,
        e
    }
    function Pi() {
        Ue = 4,
        _n || (me & 4194048) !== me && pt.current !== null || (Al = !0),
        (Nn & 134217727) === 0 && (tl & 134217727) === 0 || Re === null || Tn(Re, me, xt, !1)
    }
    function Tu(e, t, n) {
        var l = Se;
        Se |= 2;
        var i = Qd()
          , u = Xd();
        (Re !== e || me !== t) && (Fi = null,
        zl(e, t)),
        t = !1;
        var h = Ue;
        e: do
            try {
                if (Ce !== 0 && de !== null) {
                    var v = de
                      , _ = vt;
                    switch (Ce) {
                    case 8:
                        ju(),
                        h = 6;
                        break e;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        pt.current === null && (t = !0);
                        var R = Ce;
                        if (Ce = 0,
                        vt = null,
                        Ll(e, v, _, R),
                        n && Al) {
                            h = 0;
                            break e
                        }
                        break;
                    default:
                        R = Ce,
                        Ce = 0,
                        vt = null,
                        Ll(e, v, _, R)
                    }
                }
                w0(),
                h = Ue;
                break
            } catch (B) {
                Yd(e, B)
            }
        while (!0);
        return t && e.shellSuspendCounter++,
        Jt = kn = null,
        Se = l,
        D.H = i,
        D.A = u,
        de === null && (Re = null,
        me = 0,
        vi()),
        h
    }
    function w0() {
        for (; de !== null; )
            Zd(de)
    }
    function E0(e, t) {
        var n = Se;
        Se |= 2;
        var l = Qd()
          , i = Xd();
        Re !== e || me !== t ? (Fi = null,
        $i = ft() + 500,
        zl(e, t)) : Al = Kl(e, t);
        e: do
            try {
                if (Ce !== 0 && de !== null) {
                    t = de;
                    var u = vt;
                    t: switch (Ce) {
                    case 1:
                        Ce = 0,
                        vt = null,
                        Ll(e, t, u, 1);
                        break;
                    case 2:
                    case 9:
                        if (ef(u)) {
                            Ce = 0,
                            vt = null,
                            kd(t);
                            break
                        }
                        t = function() {
                            Ce !== 2 && Ce !== 9 || Re !== e || (Ce = 7),
                            qt(e)
                        }
                        ,
                        u.then(t, t);
                        break e;
                    case 3:
                        Ce = 7;
                        break e;
                    case 4:
                        Ce = 5;
                        break e;
                    case 7:
                        ef(u) ? (Ce = 0,
                        vt = null,
                        kd(t)) : (Ce = 0,
                        vt = null,
                        Ll(e, t, u, 7));
                        break;
                    case 5:
                        var h = null;
                        switch (de.tag) {
                        case 26:
                            h = de.memoizedState;
                        case 5:
                        case 27:
                            var v = de;
                            if (h ? Rh(h) : v.stateNode.complete) {
                                Ce = 0,
                                vt = null;
                                var _ = v.sibling;
                                if (_ !== null)
                                    de = _;
                                else {
                                    var R = v.return;
                                    R !== null ? (de = R,
                                    Ii(R)) : de = null
                                }
                                break t
                            }
                        }
                        Ce = 0,
                        vt = null,
                        Ll(e, t, u, 5);
                        break;
                    case 6:
                        Ce = 0,
                        vt = null,
                        Ll(e, t, u, 6);
                        break;
                    case 8:
                        ju(),
                        Ue = 6;
                        break e;
                    default:
                        throw Error(o(462))
                    }
                }
                _0();
                break
            } catch (B) {
                Yd(e, B)
            }
        while (!0);
        return Jt = kn = null,
        D.H = l,
        D.A = i,
        Se = n,
        de !== null ? 0 : (Re = null,
        me = 0,
        vi(),
        Ue)
    }
    function _0() {
        for (; de !== null && !Kg(); )
            Zd(de)
    }
    function Zd(e) {
        var t = gd(e.alternate, e, an);
        e.memoizedProps = e.pendingProps,
        t === null ? Ii(e) : de = t
    }
    function kd(e) {
        var t = e
          , n = t.alternate;
        switch (t.tag) {
        case 15:
        case 0:
            t = od(n, t, t.pendingProps, t.type, void 0, me);
            break;
        case 11:
            t = od(n, t, t.pendingProps, t.type.render, t.ref, me);
            break;
        case 5:
            Qs(t);
        default:
            yd(n, t),
            t = de = Qc(t, an),
            t = gd(n, t, an)
        }
        e.memoizedProps = e.pendingProps,
        t === null ? Ii(e) : de = t
    }
    function Ll(e, t, n, l) {
        Jt = kn = null,
        Qs(t),
        El = null,
        ca = 0;
        var i = t.return;
        try {
            if (d0(e, i, t, n, me)) {
                Ue = 1,
                Gi(e, _t(n, e.current)),
                de = null;
                return
            }
        } catch (u) {
            if (i !== null)
                throw de = i,
                u;
            Ue = 1,
            Gi(e, _t(n, e.current)),
            de = null;
            return
        }
        t.flags & 32768 ? (ye || l === 1 ? e = !0 : Al || (me & 536870912) !== 0 ? e = !1 : (_n = e = !0,
        (l === 2 || l === 9 || l === 3 || l === 6) && (l = pt.current,
        l !== null && l.tag === 13 && (l.flags |= 16384))),
        Kd(t, e)) : Ii(t)
    }
    function Ii(e) {
        var t = e;
        do {
            if ((t.flags & 32768) !== 0) {
                Kd(t, _n);
                return
            }
            e = t.return;
            var n = g0(t.alternate, t, an);
            if (n !== null) {
                de = n;
                return
            }
            if (t = t.sibling,
            t !== null) {
                de = t;
                return
            }
            de = t = e
        } while (t !== null);
        Ue === 0 && (Ue = 5)
    }
    function Kd(e, t) {
        do {
            var n = p0(e.alternate, e);
            if (n !== null) {
                n.flags &= 32767,
                de = n;
                return
            }
            if (n = e.return,
            n !== null && (n.flags |= 32768,
            n.subtreeFlags = 0,
            n.deletions = null),
            !t && (e = e.sibling,
            e !== null)) {
                de = e;
                return
            }
            de = e = n
        } while (e !== null);
        Ue = 6,
        de = null
    }
    function Jd(e, t, n, l, i, u, h, v, _) {
        e.cancelPendingCommit = null;
        do
            er();
        while (Xe !== 0);
        if ((Se & 6) !== 0)
            throw Error(o(327));
        if (t !== null) {
            if (t === e.current)
                throw Error(o(177));
            if (u = t.lanes | t.childLanes,
            u |= ps,
            lp(e, n, u, h, v, _),
            e === Re && (de = Re = null,
            me = 0),
            Ml = t,
            jn = e,
            rn = n,
            _u = u,
            Nu = i,
            Bd = l,
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null,
            e.callbackPriority = 0,
            T0(ni, function() {
                return Id(),
                null
            })) : (e.callbackNode = null,
            e.callbackPriority = 0),
            l = (t.flags & 13878) !== 0,
            (t.subtreeFlags & 13878) !== 0 || l) {
                l = D.T,
                D.T = null,
                i = X.p,
                X.p = 2,
                h = Se,
                Se |= 4;
                try {
                    y0(e, t, n)
                } finally {
                    Se = h,
                    X.p = i,
                    D.T = l
                }
            }
            Xe = 1,
            $d(),
            Fd(),
            Wd()
        }
    }
    function $d() {
        if (Xe === 1) {
            Xe = 0;
            var e = jn
              , t = Ml
              , n = (t.flags & 13878) !== 0;
            if ((t.subtreeFlags & 13878) !== 0 || n) {
                n = D.T,
                D.T = null;
                var l = X.p;
                X.p = 2;
                var i = Se;
                Se |= 4;
                try {
                    Od(t, e);
                    var u = Gu
                      , h = Lc(e.containerInfo)
                      , v = u.focusedElem
                      , _ = u.selectionRange;
                    if (h !== v && v && v.ownerDocument && zc(v.ownerDocument.documentElement, v)) {
                        if (_ !== null && fs(v)) {
                            var R = _.start
                              , B = _.end;
                            if (B === void 0 && (B = R),
                            "selectionStart"in v)
                                v.selectionStart = R,
                                v.selectionEnd = Math.min(B, v.value.length);
                            else {
                                var Y = v.ownerDocument || document
                                  , M = Y && Y.defaultView || window;
                                if (M.getSelection) {
                                    var L = M.getSelection()
                                      , F = v.textContent.length
                                      , ne = Math.min(_.start, F)
                                      , Ae = _.end === void 0 ? ne : Math.min(_.end, F);
                                    !L.extend && ne > Ae && (h = Ae,
                                    Ae = ne,
                                    ne = h);
                                    var O = Mc(v, ne)
                                      , j = Mc(v, Ae);
                                    if (O && j && (L.rangeCount !== 1 || L.anchorNode !== O.node || L.anchorOffset !== O.offset || L.focusNode !== j.node || L.focusOffset !== j.offset)) {
                                        var A = Y.createRange();
                                        A.setStart(O.node, O.offset),
                                        L.removeAllRanges(),
                                        ne > Ae ? (L.addRange(A),
                                        L.extend(j.node, j.offset)) : (A.setEnd(j.node, j.offset),
                                        L.addRange(A))
                                    }
                                }
                            }
                        }
                        for (Y = [],
                        L = v; L = L.parentNode; )
                            L.nodeType === 1 && Y.push({
                                element: L,
                                left: L.scrollLeft,
                                top: L.scrollTop
                            });
                        for (typeof v.focus == "function" && v.focus(),
                        v = 0; v < Y.length; v++) {
                            var G = Y[v];
                            G.element.scrollLeft = G.left,
                            G.element.scrollTop = G.top
                        }
                    }
                    dr = !!qu,
                    Gu = qu = null
                } finally {
                    Se = i,
                    X.p = l,
                    D.T = n
                }
            }
            e.current = t,
            Xe = 2
        }
    }
    function Fd() {
        if (Xe === 2) {
            Xe = 0;
            var e = jn
              , t = Ml
              , n = (t.flags & 8772) !== 0;
            if ((t.subtreeFlags & 8772) !== 0 || n) {
                n = D.T,
                D.T = null;
                var l = X.p;
                X.p = 2;
                var i = Se;
                Se |= 4;
                try {
                    _d(e, t.alternate, t)
                } finally {
                    Se = i,
                    X.p = l,
                    D.T = n
                }
            }
            Xe = 3
        }
    }
    function Wd() {
        if (Xe === 4 || Xe === 3) {
            Xe = 0,
            Jg();
            var e = jn
              , t = Ml
              , n = rn
              , l = Bd;
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Xe = 5 : (Xe = 0,
            Ml = jn = null,
            Pd(e, e.pendingLanes));
            var i = e.pendingLanes;
            if (i === 0 && (Cn = null),
            kr(n),
            t = t.stateNode,
            dt && typeof dt.onCommitFiberRoot == "function")
                try {
                    dt.onCommitFiberRoot(kl, t, void 0, (t.current.flags & 128) === 128)
                } catch {}
            if (l !== null) {
                t = D.T,
                i = X.p,
                X.p = 2,
                D.T = null;
                try {
                    for (var u = e.onRecoverableError, h = 0; h < l.length; h++) {
                        var v = l[h];
                        u(v.value, {
                            componentStack: v.stack
                        })
                    }
                } finally {
                    D.T = t,
                    X.p = i
                }
            }
            (rn & 3) !== 0 && er(),
            qt(e),
            i = e.pendingLanes,
            (n & 261930) !== 0 && (i & 42) !== 0 ? e === Cu ? ja++ : (ja = 0,
            Cu = e) : ja = 0,
            Ta(0)
        }
    }
    function Pd(e, t) {
        (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache,
        t != null && (e.pooledCache = null,
        ua(t)))
    }
    function er() {
        return $d(),
        Fd(),
        Wd(),
        Id()
    }
    function Id() {
        if (Xe !== 5)
            return !1;
        var e = jn
          , t = _u;
        _u = 0;
        var n = kr(rn)
          , l = D.T
          , i = X.p;
        try {
            X.p = 32 > n ? 32 : n,
            D.T = null,
            n = Nu,
            Nu = null;
            var u = jn
              , h = rn;
            if (Xe = 0,
            Ml = jn = null,
            rn = 0,
            (Se & 6) !== 0)
                throw Error(o(331));
            var v = Se;
            if (Se |= 4,
            Ld(u.current),
            Rd(u, u.current, h, n),
            Se = v,
            Ta(0, !1),
            dt && typeof dt.onPostCommitFiberRoot == "function")
                try {
                    dt.onPostCommitFiberRoot(kl, u)
                } catch {}
            return !0
        } finally {
            X.p = i,
            D.T = l,
            Pd(e, t)
        }
    }
    function eh(e, t, n) {
        t = _t(n, t),
        t = au(e.stateNode, t, 2),
        e = bn(e, t, 2),
        e !== null && (Jl(e, 2),
        qt(e))
    }
    function je(e, t, n) {
        if (e.tag === 3)
            eh(e, e, n);
        else
            for (; t !== null; ) {
                if (t.tag === 3) {
                    eh(t, e, n);
                    break
                } else if (t.tag === 1) {
                    var l = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Cn === null || !Cn.has(l))) {
                        e = _t(n, e),
                        n = td(2),
                        l = bn(t, n, 2),
                        l !== null && (nd(n, l, t, e),
                        Jl(l, 2),
                        qt(l));
                        break
                    }
                }
                t = t.return
            }
    }
    function Ou(e, t, n) {
        var l = e.pingCache;
        if (l === null) {
            l = e.pingCache = new b0;
            var i = new Set;
            l.set(t, i)
        } else
            i = l.get(t),
            i === void 0 && (i = new Set,
            l.set(t, i));
        i.has(n) || (Su = !0,
        i.add(n),
        e = N0.bind(null, e, t, n),
        t.then(e, e))
    }
    function N0(e, t, n) {
        var l = e.pingCache;
        l !== null && l.delete(t),
        e.pingedLanes |= e.suspendedLanes & n,
        e.warmLanes &= ~n,
        Re === e && (me & n) === n && (Ue === 4 || Ue === 3 && (me & 62914560) === me && 300 > ft() - Ji ? (Se & 2) === 0 && zl(e, 0) : wu |= n,
        Rl === me && (Rl = 0)),
        qt(e)
    }
    function th(e, t) {
        t === 0 && (t = Jo()),
        e = Qn(e, t),
        e !== null && (Jl(e, t),
        qt(e))
    }
    function C0(e) {
        var t = e.memoizedState
          , n = 0;
        t !== null && (n = t.retryLane),
        th(e, n)
    }
    function j0(e, t) {
        var n = 0;
        switch (e.tag) {
        case 31:
        case 13:
            var l = e.stateNode
              , i = e.memoizedState;
            i !== null && (n = i.retryLane);
            break;
        case 19:
            l = e.stateNode;
            break;
        case 22:
            l = e.stateNode._retryCache;
            break;
        default:
            throw Error(o(314))
        }
        l !== null && l.delete(t),
        th(e, n)
    }
    function T0(e, t) {
        return Vr(e, t)
    }
    var tr = null
      , Dl = null
      , Au = !1
      , nr = !1
      , Ru = !1
      , On = 0;
    function qt(e) {
        e !== Dl && e.next === null && (Dl === null ? tr = Dl = e : Dl = Dl.next = e),
        nr = !0,
        Au || (Au = !0,
        A0())
    }
    function Ta(e, t) {
        if (!Ru && nr) {
            Ru = !0;
            do
                for (var n = !1, l = tr; l !== null; ) {
                    if (e !== 0) {
                        var i = l.pendingLanes;
                        if (i === 0)
                            var u = 0;
                        else {
                            var h = l.suspendedLanes
                              , v = l.pingedLanes;
                            u = (1 << 31 - ht(42 | e) + 1) - 1,
                            u &= i & ~(h & ~v),
                            u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0
                        }
                        u !== 0 && (n = !0,
                        ih(l, u))
                    } else
                        u = me,
                        u = ri(l, l === Re ? u : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1),
                        (u & 3) === 0 || Kl(l, u) || (n = !0,
                        ih(l, u));
                    l = l.next
                }
            while (n);
            Ru = !1
        }
    }
    function O0() {
        nh()
    }
    function nh() {
        nr = Au = !1;
        var e = 0;
        On !== 0 && G0() && (e = On);
        for (var t = ft(), n = null, l = tr; l !== null; ) {
            var i = l.next
              , u = lh(l, t);
            u === 0 ? (l.next = null,
            n === null ? tr = i : n.next = i,
            i === null && (Dl = n)) : (n = l,
            (e !== 0 || (u & 3) !== 0) && (nr = !0)),
            l = i
        }
        Xe !== 0 && Xe !== 5 || Ta(e),
        On !== 0 && (On = 0)
    }
    function lh(e, t) {
        for (var n = e.suspendedLanes, l = e.pingedLanes, i = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
            var h = 31 - ht(u)
              , v = 1 << h
              , _ = i[h];
            _ === -1 ? ((v & n) === 0 || (v & l) !== 0) && (i[h] = np(v, t)) : _ <= t && (e.expiredLanes |= v),
            u &= ~v
        }
        if (t = Re,
        n = me,
        n = ri(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        l = e.callbackNode,
        n === 0 || e === t && (Ce === 2 || Ce === 9) || e.cancelPendingCommit !== null)
            return l !== null && l !== null && Qr(l),
            e.callbackNode = null,
            e.callbackPriority = 0;
        if ((n & 3) === 0 || Kl(e, n)) {
            if (t = n & -n,
            t === e.callbackPriority)
                return t;
            switch (l !== null && Qr(l),
            kr(n)) {
            case 2:
            case 8:
                n = ko;
                break;
            case 32:
                n = ni;
                break;
            case 268435456:
                n = Ko;
                break;
            default:
                n = ni
            }
            return l = ah.bind(null, e),
            n = Vr(n, l),
            e.callbackPriority = t,
            e.callbackNode = n,
            t
        }
        return l !== null && l !== null && Qr(l),
        e.callbackPriority = 2,
        e.callbackNode = null,
        2
    }
    function ah(e, t) {
        if (Xe !== 0 && Xe !== 5)
            return e.callbackNode = null,
            e.callbackPriority = 0,
            null;
        var n = e.callbackNode;
        if (er() && e.callbackNode !== n)
            return null;
        var l = me;
        return l = ri(e, e === Re ? l : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        l === 0 ? null : (qd(e, l, t),
        lh(e, ft()),
        e.callbackNode != null && e.callbackNode === n ? ah.bind(null, e) : null)
    }
    function ih(e, t) {
        if (er())
            return null;
        qd(e, t, !0)
    }
    function A0() {
        V0(function() {
            (Se & 6) !== 0 ? Vr(Zo, O0) : nh()
        })
    }
    function Mu() {
        if (On === 0) {
            var e = bl;
            e === 0 && (e = li,
            li <<= 1,
            (li & 261888) === 0 && (li = 256)),
            On = e
        }
        return On
    }
    function rh(e) {
        return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ci("" + e)
    }
    function sh(e, t) {
        var n = t.ownerDocument.createElement("input");
        return n.name = t.name,
        n.value = t.value,
        e.id && n.setAttribute("form", e.id),
        t.parentNode.insertBefore(n, t),
        e = new FormData(e),
        n.parentNode.removeChild(n),
        e
    }
    function R0(e, t, n, l, i) {
        if (t === "submit" && n && n.stateNode === i) {
            var u = rh((i[at] || null).action)
              , h = l.submitter;
            h && (t = (t = h[at] || null) ? rh(t.formAction) : h.getAttribute("formAction"),
            t !== null && (u = t,
            h = null));
            var v = new mi("action","action",null,l,i);
            e.push({
                event: v,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (l.defaultPrevented) {
                            if (On !== 0) {
                                var _ = h ? sh(i, h) : new FormData(i);
                                Ps(n, {
                                    pending: !0,
                                    data: _,
                                    method: i.method,
                                    action: u
                                }, null, _)
                            }
                        } else
                            typeof u == "function" && (v.preventDefault(),
                            _ = h ? sh(i, h) : new FormData(i),
                            Ps(n, {
                                pending: !0,
                                data: _,
                                method: i.method,
                                action: u
                            }, u, _))
                    },
                    currentTarget: i
                }]
            })
        }
    }
    for (var zu = 0; zu < gs.length; zu++) {
        var Lu = gs[zu]
          , M0 = Lu.toLowerCase()
          , z0 = Lu[0].toUpperCase() + Lu.slice(1);
        Mt(M0, "on" + z0)
    }
    Mt(Bc, "onAnimationEnd"),
    Mt(Hc, "onAnimationIteration"),
    Mt(qc, "onAnimationStart"),
    Mt("dblclick", "onDoubleClick"),
    Mt("focusin", "onFocus"),
    Mt("focusout", "onBlur"),
    Mt($p, "onTransitionRun"),
    Mt(Fp, "onTransitionStart"),
    Mt(Wp, "onTransitionCancel"),
    Mt(Gc, "onTransitionEnd"),
    rl("onMouseEnter", ["mouseout", "mouseover"]),
    rl("onMouseLeave", ["mouseout", "mouseover"]),
    rl("onPointerEnter", ["pointerout", "pointerover"]),
    rl("onPointerLeave", ["pointerout", "pointerover"]),
    qn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    qn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    qn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    qn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    qn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    qn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Oa = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , L0 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Oa));
    function uh(e, t) {
        t = (t & 4) !== 0;
        for (var n = 0; n < e.length; n++) {
            var l = e[n]
              , i = l.event;
            l = l.listeners;
            e: {
                var u = void 0;
                if (t)
                    for (var h = l.length - 1; 0 <= h; h--) {
                        var v = l[h]
                          , _ = v.instance
                          , R = v.currentTarget;
                        if (v = v.listener,
                        _ !== u && i.isPropagationStopped())
                            break e;
                        u = v,
                        i.currentTarget = R;
                        try {
                            u(i)
                        } catch (B) {
                            yi(B)
                        }
                        i.currentTarget = null,
                        u = _
                    }
                else
                    for (h = 0; h < l.length; h++) {
                        if (v = l[h],
                        _ = v.instance,
                        R = v.currentTarget,
                        v = v.listener,
                        _ !== u && i.isPropagationStopped())
                            break e;
                        u = v,
                        i.currentTarget = R;
                        try {
                            u(i)
                        } catch (B) {
                            yi(B)
                        }
                        i.currentTarget = null,
                        u = _
                    }
            }
        }
    }
    function he(e, t) {
        var n = t[Kr];
        n === void 0 && (n = t[Kr] = new Set);
        var l = e + "__bubble";
        n.has(l) || (oh(t, e, 2, !1),
        n.add(l))
    }
    function Du(e, t, n) {
        var l = 0;
        t && (l |= 4),
        oh(n, e, l, t)
    }
    var lr = "_reactListening" + Math.random().toString(36).slice(2);
    function Uu(e) {
        if (!e[lr]) {
            e[lr] = !0,
            tc.forEach(function(n) {
                n !== "selectionchange" && (L0.has(n) || Du(n, !1, e),
                Du(n, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[lr] || (t[lr] = !0,
            Du("selectionchange", !1, t))
        }
    }
    function oh(e, t, n, l) {
        switch (Hh(t)) {
        case 2:
            var i = uy;
            break;
        case 8:
            i = oy;
            break;
        default:
            i = Wu
        }
        n = i.bind(null, t, n, e),
        i = void 0,
        !ns || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0),
        l ? i !== void 0 ? e.addEventListener(t, n, {
            capture: !0,
            passive: i
        }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
            passive: i
        }) : e.addEventListener(t, n, !1)
    }
    function Bu(e, t, n, l, i) {
        var u = l;
        if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
            e: for (; ; ) {
                if (l === null)
                    return;
                var h = l.tag;
                if (h === 3 || h === 4) {
                    var v = l.stateNode.containerInfo;
                    if (v === i)
                        break;
                    if (h === 4)
                        for (h = l.return; h !== null; ) {
                            var _ = h.tag;
                            if ((_ === 3 || _ === 4) && h.stateNode.containerInfo === i)
                                return;
                            h = h.return
                        }
                    for (; v !== null; ) {
                        if (h = ll(v),
                        h === null)
                            return;
                        if (_ = h.tag,
                        _ === 5 || _ === 6 || _ === 26 || _ === 27) {
                            l = u = h;
                            continue e
                        }
                        v = v.parentNode
                    }
                }
                l = l.return
            }
        hc(function() {
            var R = u
              , B = es(n)
              , Y = [];
            e: {
                var M = Yc.get(e);
                if (M !== void 0) {
                    var L = mi
                      , F = e;
                    switch (e) {
                    case "keypress":
                        if (di(n) === 0)
                            break e;
                    case "keydown":
                    case "keyup":
                        L = jp;
                        break;
                    case "focusin":
                        F = "focus",
                        L = rs;
                        break;
                    case "focusout":
                        F = "blur",
                        L = rs;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        L = rs;
                        break;
                    case "click":
                        if (n.button === 2)
                            break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        L = pc;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        L = gp;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        L = Ap;
                        break;
                    case Bc:
                    case Hc:
                    case qc:
                        L = vp;
                        break;
                    case Gc:
                        L = Mp;
                        break;
                    case "scroll":
                    case "scrollend":
                        L = hp;
                        break;
                    case "wheel":
                        L = Lp;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        L = bp;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        L = vc;
                        break;
                    case "toggle":
                    case "beforetoggle":
                        L = Up
                    }
                    var ne = (t & 4) !== 0
                      , Ae = !ne && (e === "scroll" || e === "scrollend")
                      , O = ne ? M !== null ? M + "Capture" : null : M;
                    ne = [];
                    for (var j = R, A; j !== null; ) {
                        var G = j;
                        if (A = G.stateNode,
                        G = G.tag,
                        G !== 5 && G !== 26 && G !== 27 || A === null || O === null || (G = Wl(j, O),
                        G != null && ne.push(Aa(j, G, A))),
                        Ae)
                            break;
                        j = j.return
                    }
                    0 < ne.length && (M = new L(M,F,null,n,B),
                    Y.push({
                        event: M,
                        listeners: ne
                    }))
                }
            }
            if ((t & 7) === 0) {
                e: {
                    if (M = e === "mouseover" || e === "pointerover",
                    L = e === "mouseout" || e === "pointerout",
                    M && n !== Ir && (F = n.relatedTarget || n.fromElement) && (ll(F) || F[nl]))
                        break e;
                    if ((L || M) && (M = B.window === B ? B : (M = B.ownerDocument) ? M.defaultView || M.parentWindow : window,
                    L ? (F = n.relatedTarget || n.toElement,
                    L = R,
                    F = F ? ll(F) : null,
                    F !== null && (Ae = f(F),
                    ne = F.tag,
                    F !== Ae || ne !== 5 && ne !== 27 && ne !== 6) && (F = null)) : (L = null,
                    F = R),
                    L !== F)) {
                        if (ne = pc,
                        G = "onMouseLeave",
                        O = "onMouseEnter",
                        j = "mouse",
                        (e === "pointerout" || e === "pointerover") && (ne = vc,
                        G = "onPointerLeave",
                        O = "onPointerEnter",
                        j = "pointer"),
                        Ae = L == null ? M : Fl(L),
                        A = F == null ? M : Fl(F),
                        M = new ne(G,j + "leave",L,n,B),
                        M.target = Ae,
                        M.relatedTarget = A,
                        G = null,
                        ll(B) === R && (ne = new ne(O,j + "enter",F,n,B),
                        ne.target = A,
                        ne.relatedTarget = Ae,
                        G = ne),
                        Ae = G,
                        L && F)
                            t: {
                                for (ne = D0,
                                O = L,
                                j = F,
                                A = 0,
                                G = O; G; G = ne(G))
                                    A++;
                                G = 0;
                                for (var ee = j; ee; ee = ne(ee))
                                    G++;
                                for (; 0 < A - G; )
                                    O = ne(O),
                                    A--;
                                for (; 0 < G - A; )
                                    j = ne(j),
                                    G--;
                                for (; A--; ) {
                                    if (O === j || j !== null && O === j.alternate) {
                                        ne = O;
                                        break t
                                    }
                                    O = ne(O),
                                    j = ne(j)
                                }
                                ne = null
                            }
                        else
                            ne = null;
                        L !== null && ch(Y, M, L, ne, !1),
                        F !== null && Ae !== null && ch(Y, Ae, F, ne, !0)
                    }
                }
                e: {
                    if (M = R ? Fl(R) : window,
                    L = M.nodeName && M.nodeName.toLowerCase(),
                    L === "select" || L === "input" && M.type === "file")
                        var xe = Cc;
                    else if (_c(M))
                        if (jc)
                            xe = kp;
                        else {
                            xe = Xp;
                            var I = Qp
                        }
                    else
                        L = M.nodeName,
                        !L || L.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? R && Pr(R.elementType) && (xe = Cc) : xe = Zp;
                    if (xe && (xe = xe(e, R))) {
                        Nc(Y, xe, n, B);
                        break e
                    }
                    I && I(e, M, R),
                    e === "focusout" && R && M.type === "number" && R.memoizedProps.value != null && Wr(M, "number", M.value)
                }
                switch (I = R ? Fl(R) : window,
                e) {
                case "focusin":
                    (_c(I) || I.contentEditable === "true") && (dl = I,
                    ds = R,
                    ia = null);
                    break;
                case "focusout":
                    ia = ds = dl = null;
                    break;
                case "mousedown":
                    hs = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    hs = !1,
                    Dc(Y, n, B);
                    break;
                case "selectionchange":
                    if (Jp)
                        break;
                case "keydown":
                case "keyup":
                    Dc(Y, n, B)
                }
                var ue;
                if (us)
                    e: {
                        switch (e) {
                        case "compositionstart":
                            var ge = "onCompositionStart";
                            break e;
                        case "compositionend":
                            ge = "onCompositionEnd";
                            break e;
                        case "compositionupdate":
                            ge = "onCompositionUpdate";
                            break e
                        }
                        ge = void 0
                    }
                else
                    fl ? wc(e, n) && (ge = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ge = "onCompositionStart");
                ge && (xc && n.locale !== "ko" && (fl || ge !== "onCompositionStart" ? ge === "onCompositionEnd" && fl && (ue = mc()) : (hn = B,
                ls = "value"in hn ? hn.value : hn.textContent,
                fl = !0)),
                I = ar(R, ge),
                0 < I.length && (ge = new yc(ge,e,null,n,B),
                Y.push({
                    event: ge,
                    listeners: I
                }),
                ue ? ge.data = ue : (ue = Ec(n),
                ue !== null && (ge.data = ue)))),
                (ue = Hp ? qp(e, n) : Gp(e, n)) && (ge = ar(R, "onBeforeInput"),
                0 < ge.length && (I = new yc("onBeforeInput","beforeinput",null,n,B),
                Y.push({
                    event: I,
                    listeners: ge
                }),
                I.data = ue)),
                R0(Y, e, R, n, B)
            }
            uh(Y, t)
        })
    }
    function Aa(e, t, n) {
        return {
            instance: e,
            listener: t,
            currentTarget: n
        }
    }
    function ar(e, t) {
        for (var n = t + "Capture", l = []; e !== null; ) {
            var i = e
              , u = i.stateNode;
            if (i = i.tag,
            i !== 5 && i !== 26 && i !== 27 || u === null || (i = Wl(e, n),
            i != null && l.unshift(Aa(e, i, u)),
            i = Wl(e, t),
            i != null && l.push(Aa(e, i, u))),
            e.tag === 3)
                return l;
            e = e.return
        }
        return []
    }
    function D0(e) {
        if (e === null)
            return null;
        do
            e = e.return;
        while (e && e.tag !== 5 && e.tag !== 27);
        return e || null
    }
    function ch(e, t, n, l, i) {
        for (var u = t._reactName, h = []; n !== null && n !== l; ) {
            var v = n
              , _ = v.alternate
              , R = v.stateNode;
            if (v = v.tag,
            _ !== null && _ === l)
                break;
            v !== 5 && v !== 26 && v !== 27 || R === null || (_ = R,
            i ? (R = Wl(n, u),
            R != null && h.unshift(Aa(n, R, _))) : i || (R = Wl(n, u),
            R != null && h.push(Aa(n, R, _)))),
            n = n.return
        }
        h.length !== 0 && e.push({
            event: t,
            listeners: h
        })
    }
    var U0 = /\r\n?/g
      , B0 = /\u0000|\uFFFD/g;
    function fh(e) {
        return (typeof e == "string" ? e : "" + e).replace(U0, `
`).replace(B0, "")
    }
    function dh(e, t) {
        return t = fh(t),
        fh(e) === t
    }
    function Oe(e, t, n, l, i, u) {
        switch (n) {
        case "children":
            typeof l == "string" ? t === "body" || t === "textarea" && l === "" || ul(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && ul(e, "" + l);
            break;
        case "className":
            ui(e, "class", l);
            break;
        case "tabIndex":
            ui(e, "tabindex", l);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            ui(e, n, l);
            break;
        case "style":
            fc(e, l, u);
            break;
        case "data":
            if (t !== "object") {
                ui(e, "data", l);
                break
            }
        case "src":
        case "href":
            if (l === "" && (t !== "a" || n !== "href")) {
                e.removeAttribute(n);
                break
            }
            if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
                e.removeAttribute(n);
                break
            }
            l = ci("" + l),
            e.setAttribute(n, l);
            break;
        case "action":
        case "formAction":
            if (typeof l == "function") {
                e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break
            } else
                typeof u == "function" && (n === "formAction" ? (t !== "input" && Oe(e, t, "name", i.name, i, null),
                Oe(e, t, "formEncType", i.formEncType, i, null),
                Oe(e, t, "formMethod", i.formMethod, i, null),
                Oe(e, t, "formTarget", i.formTarget, i, null)) : (Oe(e, t, "encType", i.encType, i, null),
                Oe(e, t, "method", i.method, i, null),
                Oe(e, t, "target", i.target, i, null)));
            if (l == null || typeof l == "symbol" || typeof l == "boolean") {
                e.removeAttribute(n);
                break
            }
            l = ci("" + l),
            e.setAttribute(n, l);
            break;
        case "onClick":
            l != null && (e.onclick = Xt);
            break;
        case "onScroll":
            l != null && he("scroll", e);
            break;
        case "onScrollEnd":
            l != null && he("scrollend", e);
            break;
        case "dangerouslySetInnerHTML":
            if (l != null) {
                if (typeof l != "object" || !("__html"in l))
                    throw Error(o(61));
                if (n = l.__html,
                n != null) {
                    if (i.children != null)
                        throw Error(o(60));
                    e.innerHTML = n
                }
            }
            break;
        case "multiple":
            e.multiple = l && typeof l != "function" && typeof l != "symbol";
            break;
        case "muted":
            e.muted = l && typeof l != "function" && typeof l != "symbol";
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
            break;
        case "autoFocus":
            break;
        case "xlinkHref":
            if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
                e.removeAttribute("xlink:href");
                break
            }
            n = ci("" + l),
            e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "" + l) : e.removeAttribute(n);
            break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
            l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
            break;
        case "capture":
        case "download":
            l === !0 ? e.setAttribute(n, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, l) : e.removeAttribute(n);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(n, l) : e.removeAttribute(n);
            break;
        case "rowSpan":
        case "start":
            l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(n) : e.setAttribute(n, l);
            break;
        case "popover":
            he("beforetoggle", e),
            he("toggle", e),
            si(e, "popover", l);
            break;
        case "xlinkActuate":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
            break;
        case "xlinkArcrole":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
            break;
        case "xlinkRole":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
            break;
        case "xlinkShow":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
            break;
        case "xlinkTitle":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
            break;
        case "xlinkType":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
            break;
        case "xmlBase":
            Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
            break;
        case "xmlLang":
            Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
            break;
        case "xmlSpace":
            Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
            break;
        case "is":
            si(e, "is", l);
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = fp.get(n) || n,
            si(e, n, l))
        }
    }
    function Hu(e, t, n, l, i, u) {
        switch (n) {
        case "style":
            fc(e, l, u);
            break;
        case "dangerouslySetInnerHTML":
            if (l != null) {
                if (typeof l != "object" || !("__html"in l))
                    throw Error(o(61));
                if (n = l.__html,
                n != null) {
                    if (i.children != null)
                        throw Error(o(60));
                    e.innerHTML = n
                }
            }
            break;
        case "children":
            typeof l == "string" ? ul(e, l) : (typeof l == "number" || typeof l == "bigint") && ul(e, "" + l);
            break;
        case "onScroll":
            l != null && he("scroll", e);
            break;
        case "onScrollEnd":
            l != null && he("scrollend", e);
            break;
        case "onClick":
            l != null && (e.onclick = Xt);
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            if (!nc.hasOwnProperty(n))
                e: {
                    if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"),
                    t = n.slice(2, i ? n.length - 7 : void 0),
                    u = e[at] || null,
                    u = u != null ? u[n] : null,
                    typeof u == "function" && e.removeEventListener(t, u, i),
                    typeof l == "function")) {
                        typeof u != "function" && u !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)),
                        e.addEventListener(t, l, i);
                        break e
                    }
                    n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : si(e, n, l)
                }
        }
    }
    function Ie(e, t, n) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "img":
            he("error", e),
            he("load", e);
            var l = !1, i = !1, u;
            for (u in n)
                if (n.hasOwnProperty(u)) {
                    var h = n[u];
                    if (h != null)
                        switch (u) {
                        case "src":
                            l = !0;
                            break;
                        case "srcSet":
                            i = !0;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(o(137, t));
                        default:
                            Oe(e, t, u, h, n, null)
                        }
                }
            i && Oe(e, t, "srcSet", n.srcSet, n, null),
            l && Oe(e, t, "src", n.src, n, null);
            return;
        case "input":
            he("invalid", e);
            var v = u = h = i = null
              , _ = null
              , R = null;
            for (l in n)
                if (n.hasOwnProperty(l)) {
                    var B = n[l];
                    if (B != null)
                        switch (l) {
                        case "name":
                            i = B;
                            break;
                        case "type":
                            h = B;
                            break;
                        case "checked":
                            _ = B;
                            break;
                        case "defaultChecked":
                            R = B;
                            break;
                        case "value":
                            u = B;
                            break;
                        case "defaultValue":
                            v = B;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (B != null)
                                throw Error(o(137, t));
                            break;
                        default:
                            Oe(e, t, l, B, n, null)
                        }
                }
            sc(e, u, v, _, R, h, i, !1);
            return;
        case "select":
            he("invalid", e),
            l = h = u = null;
            for (i in n)
                if (n.hasOwnProperty(i) && (v = n[i],
                v != null))
                    switch (i) {
                    case "value":
                        u = v;
                        break;
                    case "defaultValue":
                        h = v;
                        break;
                    case "multiple":
                        l = v;
                    default:
                        Oe(e, t, i, v, n, null)
                    }
            t = u,
            n = h,
            e.multiple = !!l,
            t != null ? sl(e, !!l, t, !1) : n != null && sl(e, !!l, n, !0);
            return;
        case "textarea":
            he("invalid", e),
            u = i = l = null;
            for (h in n)
                if (n.hasOwnProperty(h) && (v = n[h],
                v != null))
                    switch (h) {
                    case "value":
                        l = v;
                        break;
                    case "defaultValue":
                        i = v;
                        break;
                    case "children":
                        u = v;
                        break;
                    case "dangerouslySetInnerHTML":
                        if (v != null)
                            throw Error(o(91));
                        break;
                    default:
                        Oe(e, t, h, v, n, null)
                    }
            oc(e, l, i, u);
            return;
        case "option":
            for (_ in n)
                n.hasOwnProperty(_) && (l = n[_],
                l != null) && (_ === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Oe(e, t, _, l, n, null));
            return;
        case "dialog":
            he("beforetoggle", e),
            he("toggle", e),
            he("cancel", e),
            he("close", e);
            break;
        case "iframe":
        case "object":
            he("load", e);
            break;
        case "video":
        case "audio":
            for (l = 0; l < Oa.length; l++)
                he(Oa[l], e);
            break;
        case "image":
            he("error", e),
            he("load", e);
            break;
        case "details":
            he("toggle", e);
            break;
        case "embed":
        case "source":
        case "link":
            he("error", e),
            he("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
            for (R in n)
                if (n.hasOwnProperty(R) && (l = n[R],
                l != null))
                    switch (R) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        throw Error(o(137, t));
                    default:
                        Oe(e, t, R, l, n, null)
                    }
            return;
        default:
            if (Pr(t)) {
                for (B in n)
                    n.hasOwnProperty(B) && (l = n[B],
                    l !== void 0 && Hu(e, t, B, l, n, void 0));
                return
            }
        }
        for (v in n)
            n.hasOwnProperty(v) && (l = n[v],
            l != null && Oe(e, t, v, l, n, null))
    }
    function H0(e, t, n, l) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "input":
            var i = null
              , u = null
              , h = null
              , v = null
              , _ = null
              , R = null
              , B = null;
            for (L in n) {
                var Y = n[L];
                if (n.hasOwnProperty(L) && Y != null)
                    switch (L) {
                    case "checked":
                        break;
                    case "value":
                        break;
                    case "defaultValue":
                        _ = Y;
                    default:
                        l.hasOwnProperty(L) || Oe(e, t, L, null, l, Y)
                    }
            }
            for (var M in l) {
                var L = l[M];
                if (Y = n[M],
                l.hasOwnProperty(M) && (L != null || Y != null))
                    switch (M) {
                    case "type":
                        u = L;
                        break;
                    case "name":
                        i = L;
                        break;
                    case "checked":
                        R = L;
                        break;
                    case "defaultChecked":
                        B = L;
                        break;
                    case "value":
                        h = L;
                        break;
                    case "defaultValue":
                        v = L;
                        break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (L != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        L !== Y && Oe(e, t, M, L, l, Y)
                    }
            }
            Fr(e, h, v, _, R, B, u, i);
            return;
        case "select":
            L = h = v = M = null;
            for (u in n)
                if (_ = n[u],
                n.hasOwnProperty(u) && _ != null)
                    switch (u) {
                    case "value":
                        break;
                    case "multiple":
                        L = _;
                    default:
                        l.hasOwnProperty(u) || Oe(e, t, u, null, l, _)
                    }
            for (i in l)
                if (u = l[i],
                _ = n[i],
                l.hasOwnProperty(i) && (u != null || _ != null))
                    switch (i) {
                    case "value":
                        M = u;
                        break;
                    case "defaultValue":
                        v = u;
                        break;
                    case "multiple":
                        h = u;
                    default:
                        u !== _ && Oe(e, t, i, u, l, _)
                    }
            t = v,
            n = h,
            l = L,
            M != null ? sl(e, !!n, M, !1) : !!l != !!n && (t != null ? sl(e, !!n, t, !0) : sl(e, !!n, n ? [] : "", !1));
            return;
        case "textarea":
            L = M = null;
            for (v in n)
                if (i = n[v],
                n.hasOwnProperty(v) && i != null && !l.hasOwnProperty(v))
                    switch (v) {
                    case "value":
                        break;
                    case "children":
                        break;
                    default:
                        Oe(e, t, v, null, l, i)
                    }
            for (h in l)
                if (i = l[h],
                u = n[h],
                l.hasOwnProperty(h) && (i != null || u != null))
                    switch (h) {
                    case "value":
                        M = i;
                        break;
                    case "defaultValue":
                        L = i;
                        break;
                    case "children":
                        break;
                    case "dangerouslySetInnerHTML":
                        if (i != null)
                            throw Error(o(91));
                        break;
                    default:
                        i !== u && Oe(e, t, h, i, l, u)
                    }
            uc(e, M, L);
            return;
        case "option":
            for (var F in n)
                M = n[F],
                n.hasOwnProperty(F) && M != null && !l.hasOwnProperty(F) && (F === "selected" ? e.selected = !1 : Oe(e, t, F, null, l, M));
            for (_ in l)
                M = l[_],
                L = n[_],
                l.hasOwnProperty(_) && M !== L && (M != null || L != null) && (_ === "selected" ? e.selected = M && typeof M != "function" && typeof M != "symbol" : Oe(e, t, _, M, l, L));
            return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
            for (var ne in n)
                M = n[ne],
                n.hasOwnProperty(ne) && M != null && !l.hasOwnProperty(ne) && Oe(e, t, ne, null, l, M);
            for (R in l)
                if (M = l[R],
                L = n[R],
                l.hasOwnProperty(R) && M !== L && (M != null || L != null))
                    switch (R) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (M != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        Oe(e, t, R, M, l, L)
                    }
            return;
        default:
            if (Pr(t)) {
                for (var Ae in n)
                    M = n[Ae],
                    n.hasOwnProperty(Ae) && M !== void 0 && !l.hasOwnProperty(Ae) && Hu(e, t, Ae, void 0, l, M);
                for (B in l)
                    M = l[B],
                    L = n[B],
                    !l.hasOwnProperty(B) || M === L || M === void 0 && L === void 0 || Hu(e, t, B, M, l, L);
                return
            }
        }
        for (var O in n)
            M = n[O],
            n.hasOwnProperty(O) && M != null && !l.hasOwnProperty(O) && Oe(e, t, O, null, l, M);
        for (Y in l)
            M = l[Y],
            L = n[Y],
            !l.hasOwnProperty(Y) || M === L || M == null && L == null || Oe(e, t, Y, M, l, L)
    }
    function hh(e) {
        switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
            return !0;
        default:
            return !1
        }
    }
    function q0() {
        if (typeof performance.getEntriesByType == "function") {
            for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
                var i = n[l]
                  , u = i.transferSize
                  , h = i.initiatorType
                  , v = i.duration;
                if (u && v && hh(h)) {
                    for (h = 0,
                    v = i.responseEnd,
                    l += 1; l < n.length; l++) {
                        var _ = n[l]
                          , R = _.startTime;
                        if (R > v)
                            break;
                        var B = _.transferSize
                          , Y = _.initiatorType;
                        B && hh(Y) && (_ = _.responseEnd,
                        h += B * (_ < v ? 1 : (v - R) / (_ - R)))
                    }
                    if (--l,
                    t += 8 * (u + h) / (i.duration / 1e3),
                    e++,
                    10 < e)
                        break
                }
            }
            if (0 < e)
                return t / e / 1e6
        }
        return navigator.connection && (e = navigator.connection.downlink,
        typeof e == "number") ? e : 5
    }
    var qu = null
      , Gu = null;
    function ir(e) {
        return e.nodeType === 9 ? e : e.ownerDocument
    }
    function mh(e) {
        switch (e) {
        case "http://www.w3.org/2000/svg":
            return 1;
        case "http://www.w3.org/1998/Math/MathML":
            return 2;
        default:
            return 0
        }
    }
    function gh(e, t) {
        if (e === 0)
            switch (t) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
            }
        return e === 1 && t === "foreignObject" ? 0 : e
    }
    function Yu(e, t) {
        return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var Vu = null;
    function G0() {
        var e = window.event;
        return e && e.type === "popstate" ? e === Vu ? !1 : (Vu = e,
        !0) : (Vu = null,
        !1)
    }
    var ph = typeof setTimeout == "function" ? setTimeout : void 0
      , Y0 = typeof clearTimeout == "function" ? clearTimeout : void 0
      , yh = typeof Promise == "function" ? Promise : void 0
      , V0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof yh < "u" ? function(e) {
        return yh.resolve(null).then(e).catch(Q0)
    }
    : ph;
    function Q0(e) {
        setTimeout(function() {
            throw e
        })
    }
    function An(e) {
        return e === "head"
    }
    function vh(e, t) {
        var n = t
          , l = 0;
        do {
            var i = n.nextSibling;
            if (e.removeChild(n),
            i && i.nodeType === 8)
                if (n = i.data,
                n === "/$" || n === "/&") {
                    if (l === 0) {
                        e.removeChild(i),
                        ql(t);
                        return
                    }
                    l--
                } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
                    l++;
                else if (n === "html")
                    Ra(e.ownerDocument.documentElement);
                else if (n === "head") {
                    n = e.ownerDocument.head,
                    Ra(n);
                    for (var u = n.firstChild; u; ) {
                        var h = u.nextSibling
                          , v = u.nodeName;
                        u[$l] || v === "SCRIPT" || v === "STYLE" || v === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u),
                        u = h
                    }
                } else
                    n === "body" && Ra(e.ownerDocument.body);
            n = i
        } while (n);
        ql(t)
    }
    function xh(e, t) {
        var n = e;
        e = 0;
        do {
            var l = n.nextSibling;
            if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display,
            n.style.display = "none") : (n.style.display = n._stashedDisplay || "",
            n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue,
            n.nodeValue = "") : n.nodeValue = n._stashedText || ""),
            l && l.nodeType === 8)
                if (n = l.data,
                n === "/$") {
                    if (e === 0)
                        break;
                    e--
                } else
                    n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
            n = l
        } while (n)
    }
    function Qu(e) {
        var t = e.firstChild;
        for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
            var n = t;
            switch (t = t.nextSibling,
            n.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                Qu(n),
                Jr(n);
                continue;
            case "SCRIPT":
            case "STYLE":
                continue;
            case "LINK":
                if (n.rel.toLowerCase() === "stylesheet")
                    continue
            }
            e.removeChild(n)
        }
    }
    function X0(e, t, n, l) {
        for (; e.nodeType === 1; ) {
            var i = n;
            if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
                    break
            } else if (l) {
                if (!e[$l])
                    switch (t) {
                    case "meta":
                        if (!e.hasAttribute("itemprop"))
                            break;
                        return e;
                    case "link":
                        if (u = e.getAttribute("rel"),
                        u === "stylesheet" && e.hasAttribute("data-precedence"))
                            break;
                        if (u !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                            break;
                        return e;
                    case "style":
                        if (e.hasAttribute("data-precedence"))
                            break;
                        return e;
                    case "script":
                        if (u = e.getAttribute("src"),
                        (u !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                            break;
                        return e;
                    default:
                        return e
                    }
            } else if (t === "input" && e.type === "hidden") {
                var u = i.name == null ? null : "" + i.name;
                if (i.type === "hidden" && e.getAttribute("name") === u)
                    return e
            } else
                return e;
            if (e = Ot(e.nextSibling),
            e === null)
                break
        }
        return null
    }
    function Z0(e, t, n) {
        if (t === "")
            return null;
        for (; e.nodeType !== 3; )
            if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Ot(e.nextSibling),
            e === null))
                return null;
        return e
    }
    function bh(e, t) {
        for (; e.nodeType !== 8; )
            if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Ot(e.nextSibling),
            e === null))
                return null;
        return e
    }
    function Xu(e) {
        return e.data === "$?" || e.data === "$~"
    }
    function Zu(e) {
        return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading"
    }
    function k0(e, t) {
        var n = e.ownerDocument;
        if (e.data === "$~")
            e._reactRetry = t;
        else if (e.data !== "$?" || n.readyState !== "loading")
            t();
        else {
            var l = function() {
                t(),
                n.removeEventListener("DOMContentLoaded", l)
            };
            n.addEventListener("DOMContentLoaded", l),
            e._reactRetry = l
        }
    }
    function Ot(e) {
        for (; e != null; e = e.nextSibling) {
            var t = e.nodeType;
            if (t === 1 || t === 3)
                break;
            if (t === 8) {
                if (t = e.data,
                t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
                    break;
                if (t === "/$" || t === "/&")
                    return null
            }
        }
        return e
    }
    var ku = null;
    function Sh(e) {
        e = e.nextSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === "/$" || n === "/&") {
                    if (t === 0)
                        return Ot(e.nextSibling);
                    t--
                } else
                    n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++
            }
            e = e.nextSibling
        }
        return null
    }
    function wh(e) {
        e = e.previousSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
                    if (t === 0)
                        return e;
                    t--
                } else
                    n !== "/$" && n !== "/&" || t++
            }
            e = e.previousSibling
        }
        return null
    }
    function Eh(e, t, n) {
        switch (t = ir(n),
        e) {
        case "html":
            if (e = t.documentElement,
            !e)
                throw Error(o(452));
            return e;
        case "head":
            if (e = t.head,
            !e)
                throw Error(o(453));
            return e;
        case "body":
            if (e = t.body,
            !e)
                throw Error(o(454));
            return e;
        default:
            throw Error(o(451))
        }
    }
    function Ra(e) {
        for (var t = e.attributes; t.length; )
            e.removeAttributeNode(t[0]);
        Jr(e)
    }
    var At = new Map
      , _h = new Set;
    function rr(e) {
        return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument
    }
    var sn = X.d;
    X.d = {
        f: K0,
        r: J0,
        D: $0,
        C: F0,
        L: W0,
        m: P0,
        X: ey,
        S: I0,
        M: ty
    };
    function K0() {
        var e = sn.f()
          , t = Wi();
        return e || t
    }
    function J0(e) {
        var t = al(e);
        t !== null && t.tag === 5 && t.type === "form" ? Yf(t) : sn.r(e)
    }
    var Ul = typeof document > "u" ? null : document;
    function Nh(e, t, n) {
        var l = Ul;
        if (l && typeof t == "string" && t) {
            var i = wt(t);
            i = 'link[rel="' + e + '"][href="' + i + '"]',
            typeof n == "string" && (i += '[crossorigin="' + n + '"]'),
            _h.has(i) || (_h.add(i),
            e = {
                rel: e,
                crossOrigin: n,
                href: t
            },
            l.querySelector(i) === null && (t = l.createElement("link"),
            Ie(t, "link", e),
            ke(t),
            l.head.appendChild(t)))
        }
    }
    function $0(e) {
        sn.D(e),
        Nh("dns-prefetch", e, null)
    }
    function F0(e, t) {
        sn.C(e, t),
        Nh("preconnect", e, t)
    }
    function W0(e, t, n) {
        sn.L(e, t, n);
        var l = Ul;
        if (l && e && t) {
            var i = 'link[rel="preload"][as="' + wt(t) + '"]';
            t === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + wt(n.imageSrcSet) + '"]',
            typeof n.imageSizes == "string" && (i += '[imagesizes="' + wt(n.imageSizes) + '"]')) : i += '[href="' + wt(e) + '"]';
            var u = i;
            switch (t) {
            case "style":
                u = Bl(e);
                break;
            case "script":
                u = Hl(e)
            }
            At.has(u) || (e = x({
                rel: "preload",
                href: t === "image" && n && n.imageSrcSet ? void 0 : e,
                as: t
            }, n),
            At.set(u, e),
            l.querySelector(i) !== null || t === "style" && l.querySelector(Ma(u)) || t === "script" && l.querySelector(za(u)) || (t = l.createElement("link"),
            Ie(t, "link", e),
            ke(t),
            l.head.appendChild(t)))
        }
    }
    function P0(e, t) {
        sn.m(e, t);
        var n = Ul;
        if (n && e) {
            var l = t && typeof t.as == "string" ? t.as : "script"
              , i = 'link[rel="modulepreload"][as="' + wt(l) + '"][href="' + wt(e) + '"]'
              , u = i;
            switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
                u = Hl(e)
            }
            if (!At.has(u) && (e = x({
                rel: "modulepreload",
                href: e
            }, t),
            At.set(u, e),
            n.querySelector(i) === null)) {
                switch (l) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    if (n.querySelector(za(u)))
                        return
                }
                l = n.createElement("link"),
                Ie(l, "link", e),
                ke(l),
                n.head.appendChild(l)
            }
        }
    }
    function I0(e, t, n) {
        sn.S(e, t, n);
        var l = Ul;
        if (l && e) {
            var i = il(l).hoistableStyles
              , u = Bl(e);
            t = t || "default";
            var h = i.get(u);
            if (!h) {
                var v = {
                    loading: 0,
                    preload: null
                };
                if (h = l.querySelector(Ma(u)))
                    v.loading = 5;
                else {
                    e = x({
                        rel: "stylesheet",
                        href: e,
                        "data-precedence": t
                    }, n),
                    (n = At.get(u)) && Ku(e, n);
                    var _ = h = l.createElement("link");
                    ke(_),
                    Ie(_, "link", e),
                    _._p = new Promise(function(R, B) {
                        _.onload = R,
                        _.onerror = B
                    }
                    ),
                    _.addEventListener("load", function() {
                        v.loading |= 1
                    }),
                    _.addEventListener("error", function() {
                        v.loading |= 2
                    }),
                    v.loading |= 4,
                    sr(h, t, l)
                }
                h = {
                    type: "stylesheet",
                    instance: h,
                    count: 1,
                    state: v
                },
                i.set(u, h)
            }
        }
    }
    function ey(e, t) {
        sn.X(e, t);
        var n = Ul;
        if (n && e) {
            var l = il(n).hoistableScripts
              , i = Hl(e)
              , u = l.get(i);
            u || (u = n.querySelector(za(i)),
            u || (e = x({
                src: e,
                async: !0
            }, t),
            (t = At.get(i)) && Ju(e, t),
            u = n.createElement("script"),
            ke(u),
            Ie(u, "link", e),
            n.head.appendChild(u)),
            u = {
                type: "script",
                instance: u,
                count: 1,
                state: null
            },
            l.set(i, u))
        }
    }
    function ty(e, t) {
        sn.M(e, t);
        var n = Ul;
        if (n && e) {
            var l = il(n).hoistableScripts
              , i = Hl(e)
              , u = l.get(i);
            u || (u = n.querySelector(za(i)),
            u || (e = x({
                src: e,
                async: !0,
                type: "module"
            }, t),
            (t = At.get(i)) && Ju(e, t),
            u = n.createElement("script"),
            ke(u),
            Ie(u, "link", e),
            n.head.appendChild(u)),
            u = {
                type: "script",
                instance: u,
                count: 1,
                state: null
            },
            l.set(i, u))
        }
    }
    function Ch(e, t, n, l) {
        var i = (i = fe.current) ? rr(i) : null;
        if (!i)
            throw Error(o(446));
        switch (e) {
        case "meta":
        case "title":
            return null;
        case "style":
            return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Bl(n.href),
            n = il(i).hoistableStyles,
            l = n.get(t),
            l || (l = {
                type: "style",
                instance: null,
                count: 0,
                state: null
            },
            n.set(t, l)),
            l) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        case "link":
            if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
                e = Bl(n.href);
                var u = il(i).hoistableStyles
                  , h = u.get(e);
                if (h || (i = i.ownerDocument || i,
                h = {
                    type: "stylesheet",
                    instance: null,
                    count: 0,
                    state: {
                        loading: 0,
                        preload: null
                    }
                },
                u.set(e, h),
                (u = i.querySelector(Ma(e))) && !u._p && (h.instance = u,
                h.state.loading = 5),
                At.has(e) || (n = {
                    rel: "preload",
                    as: "style",
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy
                },
                At.set(e, n),
                u || ny(i, e, n, h.state))),
                t && l === null)
                    throw Error(o(528, ""));
                return h
            }
            if (t && l !== null)
                throw Error(o(529, ""));
            return null;
        case "script":
            return t = n.async,
            n = n.src,
            typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Hl(n),
            n = il(i).hoistableScripts,
            l = n.get(t),
            l || (l = {
                type: "script",
                instance: null,
                count: 0,
                state: null
            },
            n.set(t, l)),
            l) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        default:
            throw Error(o(444, e))
        }
    }
    function Bl(e) {
        return 'href="' + wt(e) + '"'
    }
    function Ma(e) {
        return 'link[rel="stylesheet"][' + e + "]"
    }
    function jh(e) {
        return x({}, e, {
            "data-precedence": e.precedence,
            precedence: null
        })
    }
    function ny(e, t, n, l) {
        e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"),
        l.preload = t,
        t.addEventListener("load", function() {
            return l.loading |= 1
        }),
        t.addEventListener("error", function() {
            return l.loading |= 2
        }),
        Ie(t, "link", n),
        ke(t),
        e.head.appendChild(t))
    }
    function Hl(e) {
        return '[src="' + wt(e) + '"]'
    }
    function za(e) {
        return "script[async]" + e
    }
    function Th(e, t, n) {
        if (t.count++,
        t.instance === null)
            switch (t.type) {
            case "style":
                var l = e.querySelector('style[data-href~="' + wt(n.href) + '"]');
                if (l)
                    return t.instance = l,
                    ke(l),
                    l;
                var i = x({}, n, {
                    "data-href": n.href,
                    "data-precedence": n.precedence,
                    href: null,
                    precedence: null
                });
                return l = (e.ownerDocument || e).createElement("style"),
                ke(l),
                Ie(l, "style", i),
                sr(l, n.precedence, e),
                t.instance = l;
            case "stylesheet":
                i = Bl(n.href);
                var u = e.querySelector(Ma(i));
                if (u)
                    return t.state.loading |= 4,
                    t.instance = u,
                    ke(u),
                    u;
                l = jh(n),
                (i = At.get(i)) && Ku(l, i),
                u = (e.ownerDocument || e).createElement("link"),
                ke(u);
                var h = u;
                return h._p = new Promise(function(v, _) {
                    h.onload = v,
                    h.onerror = _
                }
                ),
                Ie(u, "link", l),
                t.state.loading |= 4,
                sr(u, n.precedence, e),
                t.instance = u;
            case "script":
                return u = Hl(n.src),
                (i = e.querySelector(za(u))) ? (t.instance = i,
                ke(i),
                i) : (l = n,
                (i = At.get(u)) && (l = x({}, n),
                Ju(l, i)),
                e = e.ownerDocument || e,
                i = e.createElement("script"),
                ke(i),
                Ie(i, "link", l),
                e.head.appendChild(i),
                t.instance = i);
            case "void":
                return null;
            default:
                throw Error(o(443, t.type))
            }
        else
            t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance,
            t.state.loading |= 4,
            sr(l, n.precedence, e));
        return t.instance
    }
    function sr(e, t, n) {
        for (var l = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), i = l.length ? l[l.length - 1] : null, u = i, h = 0; h < l.length; h++) {
            var v = l[h];
            if (v.dataset.precedence === t)
                u = v;
            else if (u !== i)
                break
        }
        u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n,
        t.insertBefore(e, t.firstChild))
    }
    function Ku(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.title == null && (e.title = t.title)
    }
    function Ju(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.integrity == null && (e.integrity = t.integrity)
    }
    var ur = null;
    function Oh(e, t, n) {
        if (ur === null) {
            var l = new Map
              , i = ur = new Map;
            i.set(n, l)
        } else
            i = ur,
            l = i.get(n),
            l || (l = new Map,
            i.set(n, l));
        if (l.has(e))
            return l;
        for (l.set(e, null),
        n = n.getElementsByTagName(e),
        i = 0; i < n.length; i++) {
            var u = n[i];
            if (!(u[$l] || u[$e] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
                var h = u.getAttribute(t) || "";
                h = e + h;
                var v = l.get(h);
                v ? v.push(u) : l.set(h, [u])
            }
        }
        return l
    }
    function Ah(e, t, n) {
        e = e.ownerDocument || e,
        e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null)
    }
    function ly(e, t, n) {
        if (n === 1 || t.itemProp != null)
            return !1;
        switch (e) {
        case "meta":
        case "title":
            return !0;
        case "style":
            if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
                break;
            return !0;
        case "link":
            if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
                break;
            return t.rel === "stylesheet" ? (e = t.disabled,
            typeof t.precedence == "string" && e == null) : !0;
        case "script":
            if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
                return !0
        }
        return !1
    }
    function Rh(e) {
        return !(e.type === "stylesheet" && (e.state.loading & 3) === 0)
    }
    function ay(e, t, n, l) {
        if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
            if (n.instance === null) {
                var i = Bl(l.href)
                  , u = t.querySelector(Ma(i));
                if (u) {
                    t = u._p,
                    t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++,
                    e = or.bind(e),
                    t.then(e, e)),
                    n.state.loading |= 4,
                    n.instance = u,
                    ke(u);
                    return
                }
                u = t.ownerDocument || t,
                l = jh(l),
                (i = At.get(i)) && Ku(l, i),
                u = u.createElement("link"),
                ke(u);
                var h = u;
                h._p = new Promise(function(v, _) {
                    h.onload = v,
                    h.onerror = _
                }
                ),
                Ie(u, "link", l),
                n.instance = u
            }
            e.stylesheets === null && (e.stylesheets = new Map),
            e.stylesheets.set(n, t),
            (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++,
            n = or.bind(e),
            t.addEventListener("load", n),
            t.addEventListener("error", n))
        }
    }
    var $u = 0;
    function iy(e, t) {
        return e.stylesheets && e.count === 0 && fr(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount ? function(n) {
            var l = setTimeout(function() {
                if (e.stylesheets && fr(e, e.stylesheets),
                e.unsuspend) {
                    var u = e.unsuspend;
                    e.unsuspend = null,
                    u()
                }
            }, 6e4 + t);
            0 < e.imgBytes && $u === 0 && ($u = 62500 * q0());
            var i = setTimeout(function() {
                if (e.waitingForImages = !1,
                e.count === 0 && (e.stylesheets && fr(e, e.stylesheets),
                e.unsuspend)) {
                    var u = e.unsuspend;
                    e.unsuspend = null,
                    u()
                }
            }, (e.imgBytes > $u ? 50 : 800) + t);
            return e.unsuspend = n,
            function() {
                e.unsuspend = null,
                clearTimeout(l),
                clearTimeout(i)
            }
        }
        : null
    }
    function or() {
        if (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets)
                fr(this, this.stylesheets);
            else if (this.unsuspend) {
                var e = this.unsuspend;
                this.unsuspend = null,
                e()
            }
        }
    }
    var cr = null;
    function fr(e, t) {
        e.stylesheets = null,
        e.unsuspend !== null && (e.count++,
        cr = new Map,
        t.forEach(ry, e),
        cr = null,
        or.call(e))
    }
    function ry(e, t) {
        if (!(t.state.loading & 4)) {
            var n = cr.get(e);
            if (n)
                var l = n.get(null);
            else {
                n = new Map,
                cr.set(e, n);
                for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), u = 0; u < i.length; u++) {
                    var h = i[u];
                    (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") && (n.set(h.dataset.precedence, h),
                    l = h)
                }
                l && n.set(null, l)
            }
            i = t.instance,
            h = i.getAttribute("data-precedence"),
            u = n.get(h) || l,
            u === l && n.set(null, i),
            n.set(h, i),
            this.count++,
            l = or.bind(this),
            i.addEventListener("load", l),
            i.addEventListener("error", l),
            u ? u.parentNode.insertBefore(i, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e,
            e.insertBefore(i, e.firstChild)),
            t.state.loading |= 4
        }
    }
    var La = {
        $$typeof: V,
        Provider: null,
        Consumer: null,
        _currentValue: te,
        _currentValue2: te,
        _threadCount: 0
    };
    function sy(e, t, n, l, i, u, h, v, _) {
        this.tag = 1,
        this.containerInfo = e,
        this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
        this.callbackPriority = 0,
        this.expirationTimes = Xr(-1),
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = Xr(0),
        this.hiddenUpdates = Xr(null),
        this.identifierPrefix = l,
        this.onUncaughtError = i,
        this.onCaughtError = u,
        this.onRecoverableError = h,
        this.pooledCache = null,
        this.pooledCacheLanes = 0,
        this.formState = _,
        this.incompleteTransitions = new Map
    }
    function Mh(e, t, n, l, i, u, h, v, _, R, B, Y) {
        return e = new sy(e,t,n,h,_,R,B,Y,v),
        t = 1,
        u === !0 && (t |= 24),
        u = gt(3, null, null, t),
        e.current = u,
        u.stateNode = e,
        t = Ts(),
        t.refCount++,
        e.pooledCache = t,
        t.refCount++,
        u.memoizedState = {
            element: l,
            isDehydrated: n,
            cache: t
        },
        Ms(u),
        e
    }
    function zh(e) {
        return e ? (e = gl,
        e) : gl
    }
    function Lh(e, t, n, l, i, u) {
        i = zh(i),
        l.context === null ? l.context = i : l.pendingContext = i,
        l = xn(t),
        l.payload = {
            element: n
        },
        u = u === void 0 ? null : u,
        u !== null && (l.callback = u),
        n = bn(e, l, t),
        n !== null && (ct(n, e, t),
        da(n, e, t))
    }
    function Dh(e, t) {
        if (e = e.memoizedState,
        e !== null && e.dehydrated !== null) {
            var n = e.retryLane;
            e.retryLane = n !== 0 && n < t ? n : t
        }
    }
    function Fu(e, t) {
        Dh(e, t),
        (e = e.alternate) && Dh(e, t)
    }
    function Uh(e) {
        if (e.tag === 13 || e.tag === 31) {
            var t = Qn(e, 67108864);
            t !== null && ct(t, e, 67108864),
            Fu(e, 67108864)
        }
    }
    function Bh(e) {
        if (e.tag === 13 || e.tag === 31) {
            var t = bt();
            t = Zr(t);
            var n = Qn(e, t);
            n !== null && ct(n, e, t),
            Fu(e, t)
        }
    }
    var dr = !0;
    function uy(e, t, n, l) {
        var i = D.T;
        D.T = null;
        var u = X.p;
        try {
            X.p = 2,
            Wu(e, t, n, l)
        } finally {
            X.p = u,
            D.T = i
        }
    }
    function oy(e, t, n, l) {
        var i = D.T;
        D.T = null;
        var u = X.p;
        try {
            X.p = 8,
            Wu(e, t, n, l)
        } finally {
            X.p = u,
            D.T = i
        }
    }
    function Wu(e, t, n, l) {
        if (dr) {
            var i = Pu(l);
            if (i === null)
                Bu(e, t, l, hr, n),
                qh(e, l);
            else if (fy(i, e, t, n, l))
                l.stopPropagation();
            else if (qh(e, l),
            t & 4 && -1 < cy.indexOf(e)) {
                for (; i !== null; ) {
                    var u = al(i);
                    if (u !== null)
                        switch (u.tag) {
                        case 3:
                            if (u = u.stateNode,
                            u.current.memoizedState.isDehydrated) {
                                var h = Hn(u.pendingLanes);
                                if (h !== 0) {
                                    var v = u;
                                    for (v.pendingLanes |= 2,
                                    v.entangledLanes |= 2; h; ) {
                                        var _ = 1 << 31 - ht(h);
                                        v.entanglements[1] |= _,
                                        h &= ~_
                                    }
                                    qt(u),
                                    (Se & 6) === 0 && ($i = ft() + 500,
                                    Ta(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            v = Qn(u, 2),
                            v !== null && ct(v, u, 2),
                            Wi(),
                            Fu(u, 2)
                        }
                    if (u = Pu(l),
                    u === null && Bu(e, t, l, hr, n),
                    u === i)
                        break;
                    i = u
                }
                i !== null && l.stopPropagation()
            } else
                Bu(e, t, l, null, n)
        }
    }
    function Pu(e) {
        return e = es(e),
        Iu(e)
    }
    var hr = null;
    function Iu(e) {
        if (hr = null,
        e = ll(e),
        e !== null) {
            var t = f(e);
            if (t === null)
                e = null;
            else {
                var n = t.tag;
                if (n === 13) {
                    if (e = d(t),
                    e !== null)
                        return e;
                    e = null
                } else if (n === 31) {
                    if (e = m(t),
                    e !== null)
                        return e;
                    e = null
                } else if (n === 3) {
                    if (t.stateNode.current.memoizedState.isDehydrated)
                        return t.tag === 3 ? t.stateNode.containerInfo : null;
                    e = null
                } else
                    t !== e && (e = null)
            }
        }
        return hr = e,
        null
    }
    function Hh(e) {
        switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 8;
        case "message":
            switch ($g()) {
            case Zo:
                return 2;
            case ko:
                return 8;
            case ni:
            case Fg:
                return 32;
            case Ko:
                return 268435456;
            default:
                return 32
            }
        default:
            return 32
        }
    }
    var eo = !1
      , Rn = null
      , Mn = null
      , zn = null
      , Da = new Map
      , Ua = new Map
      , Ln = []
      , cy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function qh(e, t) {
        switch (e) {
        case "focusin":
        case "focusout":
            Rn = null;
            break;
        case "dragenter":
        case "dragleave":
            Mn = null;
            break;
        case "mouseover":
        case "mouseout":
            zn = null;
            break;
        case "pointerover":
        case "pointerout":
            Da.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Ua.delete(t.pointerId)
        }
    }
    function Ba(e, t, n, l, i, u) {
        return e === null || e.nativeEvent !== u ? (e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: l,
            nativeEvent: u,
            targetContainers: [i]
        },
        t !== null && (t = al(t),
        t !== null && Uh(t)),
        e) : (e.eventSystemFlags |= l,
        t = e.targetContainers,
        i !== null && t.indexOf(i) === -1 && t.push(i),
        e)
    }
    function fy(e, t, n, l, i) {
        switch (t) {
        case "focusin":
            return Rn = Ba(Rn, e, t, n, l, i),
            !0;
        case "dragenter":
            return Mn = Ba(Mn, e, t, n, l, i),
            !0;
        case "mouseover":
            return zn = Ba(zn, e, t, n, l, i),
            !0;
        case "pointerover":
            var u = i.pointerId;
            return Da.set(u, Ba(Da.get(u) || null, e, t, n, l, i)),
            !0;
        case "gotpointercapture":
            return u = i.pointerId,
            Ua.set(u, Ba(Ua.get(u) || null, e, t, n, l, i)),
            !0
        }
        return !1
    }
    function Gh(e) {
        var t = ll(e.target);
        if (t !== null) {
            var n = f(t);
            if (n !== null) {
                if (t = n.tag,
                t === 13) {
                    if (t = d(n),
                    t !== null) {
                        e.blockedOn = t,
                        Io(e.priority, function() {
                            Bh(n)
                        });
                        return
                    }
                } else if (t === 31) {
                    if (t = m(n),
                    t !== null) {
                        e.blockedOn = t,
                        Io(e.priority, function() {
                            Bh(n)
                        });
                        return
                    }
                } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }
    function mr(e) {
        if (e.blockedOn !== null)
            return !1;
        for (var t = e.targetContainers; 0 < t.length; ) {
            var n = Pu(e.nativeEvent);
            if (n === null) {
                n = e.nativeEvent;
                var l = new n.constructor(n.type,n);
                Ir = l,
                n.target.dispatchEvent(l),
                Ir = null
            } else
                return t = al(n),
                t !== null && Uh(t),
                e.blockedOn = n,
                !1;
            t.shift()
        }
        return !0
    }
    function Yh(e, t, n) {
        mr(e) && n.delete(t)
    }
    function dy() {
        eo = !1,
        Rn !== null && mr(Rn) && (Rn = null),
        Mn !== null && mr(Mn) && (Mn = null),
        zn !== null && mr(zn) && (zn = null),
        Da.forEach(Yh),
        Ua.forEach(Yh)
    }
    function gr(e, t) {
        e.blockedOn === t && (e.blockedOn = null,
        eo || (eo = !0,
        r.unstable_scheduleCallback(r.unstable_NormalPriority, dy)))
    }
    var pr = null;
    function Vh(e) {
        pr !== e && (pr = e,
        r.unstable_scheduleCallback(r.unstable_NormalPriority, function() {
            pr === e && (pr = null);
            for (var t = 0; t < e.length; t += 3) {
                var n = e[t]
                  , l = e[t + 1]
                  , i = e[t + 2];
                if (typeof l != "function") {
                    if (Iu(l || n) === null)
                        continue;
                    break
                }
                var u = al(n);
                u !== null && (e.splice(t, 3),
                t -= 3,
                Ps(u, {
                    pending: !0,
                    data: i,
                    method: n.method,
                    action: l
                }, l, i))
            }
        }))
    }
    function ql(e) {
        function t(_) {
            return gr(_, e)
        }
        Rn !== null && gr(Rn, e),
        Mn !== null && gr(Mn, e),
        zn !== null && gr(zn, e),
        Da.forEach(t),
        Ua.forEach(t);
        for (var n = 0; n < Ln.length; n++) {
            var l = Ln[n];
            l.blockedOn === e && (l.blockedOn = null)
        }
        for (; 0 < Ln.length && (n = Ln[0],
        n.blockedOn === null); )
            Gh(n),
            n.blockedOn === null && Ln.shift();
        if (n = (e.ownerDocument || e).$$reactFormReplay,
        n != null)
            for (l = 0; l < n.length; l += 3) {
                var i = n[l]
                  , u = n[l + 1]
                  , h = i[at] || null;
                if (typeof u == "function")
                    h || Vh(n);
                else if (h) {
                    var v = null;
                    if (u && u.hasAttribute("formAction")) {
                        if (i = u,
                        h = u[at] || null)
                            v = h.formAction;
                        else if (Iu(i) !== null)
                            continue
                    } else
                        v = h.action;
                    typeof v == "function" ? n[l + 1] = v : (n.splice(l, 3),
                    l -= 3),
                    Vh(n)
                }
            }
    }
    function Qh() {
        function e(u) {
            u.canIntercept && u.info === "react-transition" && u.intercept({
                handler: function() {
                    return new Promise(function(h) {
                        return i = h
                    }
                    )
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }
        function t() {
            i !== null && (i(),
            i = null),
            l || setTimeout(n, 20)
        }
        function n() {
            if (!l && !navigation.transition) {
                var u = navigation.currentEntry;
                u && u.url != null && navigation.navigate(u.url, {
                    state: u.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var l = !1
              , i = null;
            return navigation.addEventListener("navigate", e),
            navigation.addEventListener("navigatesuccess", t),
            navigation.addEventListener("navigateerror", t),
            setTimeout(n, 100),
            function() {
                l = !0,
                navigation.removeEventListener("navigate", e),
                navigation.removeEventListener("navigatesuccess", t),
                navigation.removeEventListener("navigateerror", t),
                i !== null && (i(),
                i = null)
            }
        }
    }
    function to(e) {
        this._internalRoot = e
    }
    yr.prototype.render = to.prototype.render = function(e) {
        var t = this._internalRoot;
        if (t === null)
            throw Error(o(409));
        var n = t.current
          , l = bt();
        Lh(n, l, e, t, null, null)
    }
    ,
    yr.prototype.unmount = to.prototype.unmount = function() {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            Lh(e.current, 2, null, e, null, null),
            Wi(),
            t[nl] = null
        }
    }
    ;
    function yr(e) {
        this._internalRoot = e
    }
    yr.prototype.unstable_scheduleHydration = function(e) {
        if (e) {
            var t = Po();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for (var n = 0; n < Ln.length && t !== 0 && t < Ln[n].priority; n++)
                ;
            Ln.splice(n, 0, e),
            n === 0 && Gh(e)
        }
    }
    ;
    var Xh = a.version;
    if (Xh !== "19.2.4")
        throw Error(o(527, Xh, "19.2.4"));
    X.findDOMNode = function(e) {
        var t = e._reactInternals;
        if (t === void 0)
            throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","),
            Error(o(268, e)));
        return e = p(t),
        e = e !== null ? b(e) : null,
        e = e === null ? null : e.stateNode,
        e
    }
    ;
    var hy = {
        bundleType: 0,
        version: "19.2.4",
        rendererPackageName: "react-dom",
        currentDispatcherRef: D,
        reconcilerVersion: "19.2.4"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var vr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vr.isDisabled && vr.supportsFiber)
            try {
                kl = vr.inject(hy),
                dt = vr
            } catch {}
    }
    return Va.createRoot = function(e, t) {
        if (!c(e))
            throw Error(o(299));
        var n = !1
          , l = ""
          , i = Wf
          , u = Pf
          , h = If;
        return t != null && (t.unstable_strictMode === !0 && (n = !0),
        t.identifierPrefix !== void 0 && (l = t.identifierPrefix),
        t.onUncaughtError !== void 0 && (i = t.onUncaughtError),
        t.onCaughtError !== void 0 && (u = t.onCaughtError),
        t.onRecoverableError !== void 0 && (h = t.onRecoverableError)),
        t = Mh(e, 1, !1, null, null, n, l, null, i, u, h, Qh),
        e[nl] = t.current,
        Uu(e),
        new to(t)
    }
    ,
    Va.hydrateRoot = function(e, t, n) {
        if (!c(e))
            throw Error(o(299));
        var l = !1
          , i = ""
          , u = Wf
          , h = Pf
          , v = If
          , _ = null;
        return n != null && (n.unstable_strictMode === !0 && (l = !0),
        n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
        n.onUncaughtError !== void 0 && (u = n.onUncaughtError),
        n.onCaughtError !== void 0 && (h = n.onCaughtError),
        n.onRecoverableError !== void 0 && (v = n.onRecoverableError),
        n.formState !== void 0 && (_ = n.formState)),
        t = Mh(e, 1, !0, t, n ?? null, l, i, _, u, h, v, Qh),
        t.context = zh(null),
        n = t.current,
        l = bt(),
        l = Zr(l),
        i = xn(l),
        i.callback = null,
        bn(n, i, l),
        n = l,
        t.current.lanes = n,
        Jl(t, n),
        qt(t),
        e[nl] = t.current,
        Uu(e),
        new yr(t)
    }
    ,
    Va.version = "19.2.4",
    Va
}
var Jm;
function hx() {
    if (Jm)
        return wo.exports;
    Jm = 1;
    function r() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)
            } catch (a) {
                console.error(a)
            }
    }
    return r(),
    wo.exports = dx(),
    wo.exports
}
var mx = hx();
var $m = "popstate";
function gx(r={}) {
    function a(o, c) {
        let {pathname: f, search: d, hash: m} = o.location;
        return zo("", {
            pathname: f,
            search: d,
            hash: m
        }, c.state && c.state.usr || null, c.state && c.state.key || "default")
    }
    function s(o, c) {
        return typeof c == "string" ? c : Fa(c)
    }
    return yx(a, s, null, r)
}
function Ze(r, a) {
    if (r === !1 || r === null || typeof r > "u")
        throw new Error(a)
}
function Vt(r, a) {
    if (!r) {
        typeof console < "u" && console.warn(a);
        try {
            throw new Error(a)
        } catch {}
    }
}
function px() {
    return Math.random().toString(36).substring(2, 10)
}
function Fm(r, a) {
    return {
        usr: r.state,
        key: r.key,
        idx: a
    }
}
function zo(r, a, s=null, o) {
    return {
        pathname: typeof r == "string" ? r : r.pathname,
        search: "",
        hash: "",
        ...typeof a == "string" ? Pa(a) : a,
        state: s,
        key: a && a.key || o || px()
    }
}
function Fa({pathname: r="/", search: a="", hash: s=""}) {
    return a && a !== "?" && (r += a.charAt(0) === "?" ? a : "?" + a),
    s && s !== "#" && (r += s.charAt(0) === "#" ? s : "#" + s),
    r
}
function Pa(r) {
    let a = {};
    if (r) {
        let s = r.indexOf("#");
        s >= 0 && (a.hash = r.substring(s),
        r = r.substring(0, s));
        let o = r.indexOf("?");
        o >= 0 && (a.search = r.substring(o),
        r = r.substring(0, o)),
        r && (a.pathname = r)
    }
    return a
}
function yx(r, a, s, o={}) {
    let {window: c=document.defaultView, v5Compat: f=!1} = o
      , d = c.history
      , m = "POP"
      , g = null
      , p = b();
    p == null && (p = 0,
    d.replaceState({
        ...d.state,
        idx: p
    }, ""));
    function b() {
        return (d.state || {
            idx: null
        }).idx
    }
    function x() {
        m = "POP";
        let N = b()
          , z = N == null ? null : N - p;
        p = N,
        g && g({
            action: m,
            location: T.location,
            delta: z
        })
    }
    function w(N, z) {
        m = "PUSH";
        let U = zo(T.location, N, z);
        p = b() + 1;
        let V = Fm(U, p)
          , J = T.createHref(U);
        try {
            d.pushState(V, "", J)
        } catch (W) {
            if (W instanceof DOMException && W.name === "DataCloneError")
                throw W;
            c.location.assign(J)
        }
        f && g && g({
            action: m,
            location: T.location,
            delta: 1
        })
    }
    function S(N, z) {
        m = "REPLACE";
        let U = zo(T.location, N, z);
        p = b();
        let V = Fm(U, p)
          , J = T.createHref(U);
        d.replaceState(V, "", J),
        f && g && g({
            action: m,
            location: T.location,
            delta: 0
        })
    }
    function E(N) {
        return vx(N)
    }
    let T = {
        get action() {
            return m
        },
        get location() {
            return r(c, d)
        },
        listen(N) {
            if (g)
                throw new Error("A history only accepts one active listener");
            return c.addEventListener($m, x),
            g = N,
            () => {
                c.removeEventListener($m, x),
                g = null
            }
        },
        createHref(N) {
            return a(c, N)
        },
        createURL: E,
        encodeLocation(N) {
            let z = E(N);
            return {
                pathname: z.pathname,
                search: z.search,
                hash: z.hash
            }
        },
        push: w,
        replace: S,
        go(N) {
            return d.go(N)
        }
    };
    return T
}
function vx(r, a=!1) {
    let s = "http://localhost";
    typeof window < "u" && (s = window.location.origin !== "null" ? window.location.origin : window.location.href),
    Ze(s, "No window.location.(origin|href) available to create URL");
    let o = typeof r == "string" ? r : Fa(r);
    return o = o.replace(/ $/, "%20"),
    !a && o.startsWith("//") && (o = s + o),
    new URL(o,s)
}
function wg(r, a, s="/") {
    return xx(r, a, s, !1)
}
function xx(r, a, s, o) {
    let c = typeof a == "string" ? Pa(a) : a
      , f = on(c.pathname || "/", s);
    if (f == null)
        return null;
    let d = Eg(r);
    bx(d);
    let m = null;
    for (let g = 0; m == null && g < d.length; ++g) {
        let p = Rx(f);
        m = Ox(d[g], p, o)
    }
    return m
}
function Eg(r, a=[], s=[], o="", c=!1) {
    let f = (d, m, g=c, p) => {
        let b = {
            relativePath: p === void 0 ? d.path || "" : p,
            caseSensitive: d.caseSensitive === !0,
            childrenIndex: m,
            route: d
        };
        if (b.relativePath.startsWith("/")) {
            if (!b.relativePath.startsWith(o) && g)
                return;
            Ze(b.relativePath.startsWith(o), `Absolute route path "${b.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),
            b.relativePath = b.relativePath.slice(o.length)
        }
        let x = un([o, b.relativePath])
          , w = s.concat(b);
        d.children && d.children.length > 0 && (Ze(d.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${x}".`),
        Eg(d.children, a, w, x, g)),
        !(d.path == null && !d.index) && a.push({
            path: x,
            score: jx(x, d.index),
            routesMeta: w
        })
    }
    ;
    return r.forEach( (d, m) => {
        if (d.path === "" || !d.path?.includes("?"))
            f(d, m);
        else
            for (let g of _g(d.path))
                f(d, m, !0, g)
    }
    ),
    a
}
function _g(r) {
    let a = r.split("/");
    if (a.length === 0)
        return [];
    let[s,...o] = a
      , c = s.endsWith("?")
      , f = s.replace(/\?$/, "");
    if (o.length === 0)
        return c ? [f, ""] : [f];
    let d = _g(o.join("/"))
      , m = [];
    return m.push(...d.map(g => g === "" ? f : [f, g].join("/"))),
    c && m.push(...d),
    m.map(g => r.startsWith("/") && g === "" ? "/" : g)
}
function bx(r) {
    r.sort( (a, s) => a.score !== s.score ? s.score - a.score : Tx(a.routesMeta.map(o => o.childrenIndex), s.routesMeta.map(o => o.childrenIndex)))
}
var Sx = /^:[\w-]+$/
  , wx = 3
  , Ex = 2
  , _x = 1
  , Nx = 10
  , Cx = -2
  , Wm = r => r === "*";
function jx(r, a) {
    let s = r.split("/")
      , o = s.length;
    return s.some(Wm) && (o += Cx),
    a && (o += Ex),
    s.filter(c => !Wm(c)).reduce( (c, f) => c + (Sx.test(f) ? wx : f === "" ? _x : Nx), o)
}
function Tx(r, a) {
    return r.length === a.length && r.slice(0, -1).every( (o, c) => o === a[c]) ? r[r.length - 1] - a[a.length - 1] : 0
}
function Ox(r, a, s=!1) {
    let {routesMeta: o} = r
      , c = {}
      , f = "/"
      , d = [];
    for (let m = 0; m < o.length; ++m) {
        let g = o[m]
          , p = m === o.length - 1
          , b = f === "/" ? a : a.slice(f.length) || "/"
          , x = Mr({
            path: g.relativePath,
            caseSensitive: g.caseSensitive,
            end: p
        }, b)
          , w = g.route;
        if (!x && p && s && !o[o.length - 1].route.index && (x = Mr({
            path: g.relativePath,
            caseSensitive: g.caseSensitive,
            end: !1
        }, b)),
        !x)
            return null;
        Object.assign(c, x.params),
        d.push({
            params: c,
            pathname: un([f, x.pathname]),
            pathnameBase: Dx(un([f, x.pathnameBase])),
            route: w
        }),
        x.pathnameBase !== "/" && (f = un([f, x.pathnameBase]))
    }
    return d
}
function Mr(r, a) {
    typeof r == "string" && (r = {
        path: r,
        caseSensitive: !1,
        end: !0
    });
    let[s,o] = Ax(r.path, r.caseSensitive, r.end)
      , c = a.match(s);
    if (!c)
        return null;
    let f = c[0]
      , d = f.replace(/(.)\/+$/, "$1")
      , m = c.slice(1);
    return {
        params: o.reduce( (p, {paramName: b, isOptional: x}, w) => {
            if (b === "*") {
                let E = m[w] || "";
                d = f.slice(0, f.length - E.length).replace(/(.)\/+$/, "$1")
            }
            const S = m[w];
            return x && !S ? p[b] = void 0 : p[b] = (S || "").replace(/%2F/g, "/"),
            p
        }
        , {}),
        pathname: f,
        pathnameBase: d,
        pattern: r
    }
}
function Ax(r, a=!1, s=!0) {
    Vt(r === "*" || !r.endsWith("*") || r.endsWith("/*"), `Route path "${r}" will be treated as if it were "${r.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/, "/*")}".`);
    let o = []
      , c = "^" + r.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (d, m, g) => (o.push({
        paramName: m,
        isOptional: g != null
    }),
    g ? "/?([^\\/]+)?" : "/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    return r.endsWith("*") ? (o.push({
        paramName: "*"
    }),
    c += r === "*" || r === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : s ? c += "\\/*$" : r !== "" && r !== "/" && (c += "(?:(?=\\/|$))"),
    [new RegExp(c,a ? void 0 : "i"), o]
}
function Rx(r) {
    try {
        return r.split("/").map(a => decodeURIComponent(a).replace(/\//g, "%2F")).join("/")
    } catch (a) {
        return Vt(!1, `The URL path "${r}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${a}).`),
        r
    }
}
function on(r, a) {
    if (a === "/")
        return r;
    if (!r.toLowerCase().startsWith(a.toLowerCase()))
        return null;
    let s = a.endsWith("/") ? a.length - 1 : a.length
      , o = r.charAt(s);
    return o && o !== "/" ? null : r.slice(s) || "/"
}
var Mx = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function zx(r, a="/") {
    let {pathname: s, search: o="", hash: c=""} = typeof r == "string" ? Pa(r) : r, f;
    return s ? (s = s.replace(/\/\/+/g, "/"),
    s.startsWith("/") ? f = Pm(s.substring(1), "/") : f = Pm(s, a)) : f = a,
    {
        pathname: f,
        search: Ux(o),
        hash: Bx(c)
    }
}
function Pm(r, a) {
    let s = a.replace(/\/+$/, "").split("/");
    return r.split("/").forEach(c => {
        c === ".." ? s.length > 1 && s.pop() : c !== "." && s.push(c)
    }
    ),
    s.length > 1 ? s.join("/") : "/"
}
function Co(r, a, s, o) {
    return `Cannot include a '${r}' character in a manually specified \`to.${a}\` field [${JSON.stringify(o)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}
function Lx(r) {
    return r.filter( (a, s) => s === 0 || a.route.path && a.route.path.length > 0)
}
function Ng(r) {
    let a = Lx(r);
    return a.map( (s, o) => o === a.length - 1 ? s.pathname : s.pathnameBase)
}
function Cg(r, a, s, o=!1) {
    let c;
    typeof r == "string" ? c = Pa(r) : (c = {
        ...r
    },
    Ze(!c.pathname || !c.pathname.includes("?"), Co("?", "pathname", "search", c)),
    Ze(!c.pathname || !c.pathname.includes("#"), Co("#", "pathname", "hash", c)),
    Ze(!c.search || !c.search.includes("#"), Co("#", "search", "hash", c)));
    let f = r === "" || c.pathname === "", d = f ? "/" : c.pathname, m;
    if (d == null)
        m = s;
    else {
        let x = a.length - 1;
        if (!o && d.startsWith("..")) {
            let w = d.split("/");
            for (; w[0] === ".."; )
                w.shift(),
                x -= 1;
            c.pathname = w.join("/")
        }
        m = x >= 0 ? a[x] : "/"
    }
    let g = zx(c, m)
      , p = d && d !== "/" && d.endsWith("/")
      , b = (f || d === ".") && s.endsWith("/");
    return !g.pathname.endsWith("/") && (p || b) && (g.pathname += "/"),
    g
}
var un = r => r.join("/").replace(/\/\/+/g, "/")
  , Dx = r => r.replace(/\/+$/, "").replace(/^\/*/, "/")
  , Ux = r => !r || r === "?" ? "" : r.startsWith("?") ? r : "?" + r
  , Bx = r => !r || r === "#" ? "" : r.startsWith("#") ? r : "#" + r
  , Hx = class {
    constructor(r, a, s, o=!1) {
        this.status = r,
        this.statusText = a || "",
        this.internal = o,
        s instanceof Error ? (this.data = s.toString(),
        this.error = s) : this.data = s
    }
}
;
function qx(r) {
    return r != null && typeof r.status == "number" && typeof r.statusText == "string" && typeof r.internal == "boolean" && "data"in r
}
function Gx(r) {
    return r.map(a => a.route.path).filter(Boolean).join("/").replace(/\/\/*/g, "/") || "/"
}
var jg = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function Tg(r, a) {
    let s = r;
    if (typeof s != "string" || !Mx.test(s))
        return {
            absoluteURL: void 0,
            isExternal: !1,
            to: s
        };
    let o = s
      , c = !1;
    if (jg)
        try {
            let f = new URL(window.location.href)
              , d = s.startsWith("//") ? new URL(f.protocol + s) : new URL(s)
              , m = on(d.pathname, a);
            d.origin === f.origin && m != null ? s = m + d.search + d.hash : c = !0
        } catch {
            Vt(!1, `<Link to="${s}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
        }
    return {
        absoluteURL: o,
        isExternal: c,
        to: s
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Og = ["POST", "PUT", "PATCH", "DELETE"];
new Set(Og);
var Yx = ["GET", ...Og];
new Set(Yx);
var Xl = H.createContext(null);
Xl.displayName = "DataRouter";
var Dr = H.createContext(null);
Dr.displayName = "DataRouterState";
var Vx = H.createContext(!1)
  , Ag = H.createContext({
    isTransitioning: !1
});
Ag.displayName = "ViewTransition";
var Qx = H.createContext(new Map);
Qx.displayName = "Fetchers";
var Xx = H.createContext(null);
Xx.displayName = "Await";
var Rt = H.createContext(null);
Rt.displayName = "Navigation";
var Ur = H.createContext(null);
Ur.displayName = "Location";
var cn = H.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
});
cn.displayName = "Route";
var Ho = H.createContext(null);
Ho.displayName = "RouteError";
var Rg = "REACT_ROUTER_ERROR"
  , Zx = "REDIRECT"
  , kx = "ROUTE_ERROR_RESPONSE";
function Kx(r) {
    if (r.startsWith(`${Rg}:${Zx}:{`))
        try {
            let a = JSON.parse(r.slice(28));
            if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string" && typeof a.location == "string" && typeof a.reloadDocument == "boolean" && typeof a.replace == "boolean")
                return a
        } catch {}
}
function Jx(r) {
    if (r.startsWith(`${Rg}:${kx}:{`))
        try {
            let a = JSON.parse(r.slice(40));
            if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string")
                return new Hx(a.status,a.statusText,a.data)
        } catch {}
}
function $x(r, {relative: a}={}) {
    Ze(Ia(), "useHref() may be used only in the context of a <Router> component.");
    let {basename: s, navigator: o} = H.useContext(Rt)
      , {hash: c, pathname: f, search: d} = ei(r, {
        relative: a
    })
      , m = f;
    return s !== "/" && (m = f === "/" ? s : un([s, f])),
    o.createHref({
        pathname: m,
        search: d,
        hash: c
    })
}
function Ia() {
    return H.useContext(Ur) != null
}
function Un() {
    return Ze(Ia(), "useLocation() may be used only in the context of a <Router> component."),
    H.useContext(Ur).location
}
var Mg = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function zg(r) {
    H.useContext(Rt).static || H.useLayoutEffect(r)
}
function Lg() {
    let {isDataRoute: r} = H.useContext(cn);
    return r ? ub() : Fx()
}
function Fx() {
    Ze(Ia(), "useNavigate() may be used only in the context of a <Router> component.");
    let r = H.useContext(Xl)
      , {basename: a, navigator: s} = H.useContext(Rt)
      , {matches: o} = H.useContext(cn)
      , {pathname: c} = Un()
      , f = JSON.stringify(Ng(o))
      , d = H.useRef(!1);
    return zg( () => {
        d.current = !0
    }
    ),
    H.useCallback( (g, p={}) => {
        if (Vt(d.current, Mg),
        !d.current)
            return;
        if (typeof g == "number") {
            s.go(g);
            return
        }
        let b = Cg(g, JSON.parse(f), c, p.relative === "path");
        r == null && a !== "/" && (b.pathname = b.pathname === "/" ? a : un([a, b.pathname])),
        (p.replace ? s.replace : s.push)(b, p.state, p)
    }
    , [a, s, f, c, r])
}
H.createContext(null);
function ei(r, {relative: a}={}) {
    let {matches: s} = H.useContext(cn)
      , {pathname: o} = Un()
      , c = JSON.stringify(Ng(s));
    return H.useMemo( () => Cg(r, JSON.parse(c), o, a === "path"), [r, c, o, a])
}
function Wx(r, a) {
    return Dg(r)
}
function Dg(r, a, s, o, c) {
    Ze(Ia(), "useRoutes() may be used only in the context of a <Router> component.");
    let {navigator: f} = H.useContext(Rt)
      , {matches: d} = H.useContext(cn)
      , m = d[d.length - 1]
      , g = m ? m.params : {}
      , p = m ? m.pathname : "/"
      , b = m ? m.pathnameBase : "/"
      , x = m && m.route;
    {
        let U = x && x.path || "";
        Bg(p, !x || U.endsWith("*") || U.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${U}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${U}"> to <Route path="${U === "/" ? "*" : `${U}/*`}">.`)
    }
    let w = Un(), S;
    S = w;
    let E = S.pathname || "/"
      , T = E;
    if (b !== "/") {
        let U = b.replace(/^\//, "").split("/");
        T = "/" + E.replace(/^\//, "").split("/").slice(U.length).join("/")
    }
    let N = wg(r, {
        pathname: T
    });
    return Vt(x || N != null, `No routes matched location "${S.pathname}${S.search}${S.hash}" `),
    Vt(N == null || N[N.length - 1].route.element !== void 0 || N[N.length - 1].route.Component !== void 0 || N[N.length - 1].route.lazy !== void 0, `Matched leaf route at location "${S.pathname}${S.search}${S.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`),
    nb(N && N.map(U => Object.assign({}, U, {
        params: Object.assign({}, g, U.params),
        pathname: un([b, f.encodeLocation ? f.encodeLocation(U.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : U.pathname]),
        pathnameBase: U.pathnameBase === "/" ? b : un([b, f.encodeLocation ? f.encodeLocation(U.pathnameBase.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : U.pathnameBase])
    })), d, s, o, c)
}
function Px() {
    let r = sb()
      , a = qx(r) ? `${r.status} ${r.statusText}` : r instanceof Error ? r.message : JSON.stringify(r)
      , s = r instanceof Error ? r.stack : null
      , o = "rgba(200,200,200, 0.5)"
      , c = {
        padding: "0.5rem",
        backgroundColor: o
    }
      , f = {
        padding: "2px 4px",
        backgroundColor: o
    }
      , d = null;
    return console.error("Error handled by React Router default ErrorBoundary:", r),
    d = H.createElement(H.Fragment, null, H.createElement("p", null, "💿 Hey developer 👋"), H.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", H.createElement("code", {
        style: f
    }, "ErrorBoundary"), " or", " ", H.createElement("code", {
        style: f
    }, "errorElement"), " prop on your route.")),
    H.createElement(H.Fragment, null, H.createElement("h2", null, "Unexpected Application Error!"), H.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, a), s ? H.createElement("pre", {
        style: c
    }, s) : null, d)
}
var Ix = H.createElement(Px, null)
  , Ug = class extends H.Component {
    constructor(r) {
        super(r),
        this.state = {
            location: r.location,
            revalidation: r.revalidation,
            error: r.error
        }
    }
    static getDerivedStateFromError(r) {
        return {
            error: r
        }
    }
    static getDerivedStateFromProps(r, a) {
        return a.location !== r.location || a.revalidation !== "idle" && r.revalidation === "idle" ? {
            error: r.error,
            location: r.location,
            revalidation: r.revalidation
        } : {
            error: r.error !== void 0 ? r.error : a.error,
            location: a.location,
            revalidation: r.revalidation || a.revalidation
        }
    }
    componentDidCatch(r, a) {
        this.props.onError ? this.props.onError(r, a) : console.error("React Router caught the following error during render", r)
    }
    render() {
        let r = this.state.error;
        if (this.context && typeof r == "object" && r && "digest"in r && typeof r.digest == "string") {
            const s = Jx(r.digest);
            s && (r = s)
        }
        let a = r !== void 0 ? H.createElement(cn.Provider, {
            value: this.props.routeContext
        }, H.createElement(Ho.Provider, {
            value: r,
            children: this.props.component
        })) : this.props.children;
        return this.context ? H.createElement(eb, {
            error: r
        }, a) : a
    }
}
;
Ug.contextType = Vx;
var jo = new WeakMap;
function eb({children: r, error: a}) {
    let {basename: s} = H.useContext(Rt);
    if (typeof a == "object" && a && "digest"in a && typeof a.digest == "string") {
        let o = Kx(a.digest);
        if (o) {
            let c = jo.get(a);
            if (c)
                throw c;
            let f = Tg(o.location, s);
            if (jg && !jo.get(a))
                if (f.isExternal || o.reloadDocument)
                    window.location.href = f.absoluteURL || f.to;
                else {
                    const d = Promise.resolve().then( () => window.__reactRouterDataRouter.navigate(f.to, {
                        replace: o.replace
                    }));
                    throw jo.set(a, d),
                    d
                }
            return H.createElement("meta", {
                httpEquiv: "refresh",
                content: `0;url=${f.absoluteURL || f.to}`
            })
        }
    }
    return r
}
function tb({routeContext: r, match: a, children: s}) {
    let o = H.useContext(Xl);
    return o && o.static && o.staticContext && (a.route.errorElement || a.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = a.route.id),
    H.createElement(cn.Provider, {
        value: r
    }, s)
}
function nb(r, a=[], s=null, o=null, c=null) {
    if (r == null) {
        if (!s)
            return null;
        if (s.errors)
            r = s.matches;
        else if (a.length === 0 && !s.initialized && s.matches.length > 0)
            r = s.matches;
        else
            return null
    }
    let f = r
      , d = s?.errors;
    if (d != null) {
        let b = f.findIndex(x => x.route.id && d?.[x.route.id] !== void 0);
        Ze(b >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),
        f = f.slice(0, Math.min(f.length, b + 1))
    }
    let m = !1
      , g = -1;
    if (s)
        for (let b = 0; b < f.length; b++) {
            let x = f[b];
            if ((x.route.HydrateFallback || x.route.hydrateFallbackElement) && (g = b),
            x.route.id) {
                let {loaderData: w, errors: S} = s
                  , E = x.route.loader && !w.hasOwnProperty(x.route.id) && (!S || S[x.route.id] === void 0);
                if (x.route.lazy || E) {
                    m = !0,
                    g >= 0 ? f = f.slice(0, g + 1) : f = [f[0]];
                    break
                }
            }
        }
    let p = s && o ? (b, x) => {
        o(b, {
            location: s.location,
            params: s.matches?.[0]?.params ?? {},
            unstable_pattern: Gx(s.matches),
            errorInfo: x
        })
    }
    : void 0;
    return f.reduceRight( (b, x, w) => {
        let S, E = !1, T = null, N = null;
        s && (S = d && x.route.id ? d[x.route.id] : void 0,
        T = x.route.errorElement || Ix,
        m && (g < 0 && w === 0 ? (Bg("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"),
        E = !0,
        N = null) : g === w && (E = !0,
        N = x.route.hydrateFallbackElement || null)));
        let z = a.concat(f.slice(0, w + 1))
          , U = () => {
            let V;
            return S ? V = T : E ? V = N : x.route.Component ? V = H.createElement(x.route.Component, null) : x.route.element ? V = x.route.element : V = b,
            H.createElement(tb, {
                match: x,
                routeContext: {
                    outlet: b,
                    matches: z,
                    isDataRoute: s != null
                },
                children: V
            })
        }
        ;
        return s && (x.route.ErrorBoundary || x.route.errorElement || w === 0) ? H.createElement(Ug, {
            location: s.location,
            revalidation: s.revalidation,
            component: T,
            error: S,
            children: U(),
            routeContext: {
                outlet: null,
                matches: z,
                isDataRoute: !0
            },
            onError: p
        }) : U()
    }
    , null)
}
function qo(r) {
    return `${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function lb(r) {
    let a = H.useContext(Xl);
    return Ze(a, qo(r)),
    a
}
function ab(r) {
    let a = H.useContext(Dr);
    return Ze(a, qo(r)),
    a
}
function ib(r) {
    let a = H.useContext(cn);
    return Ze(a, qo(r)),
    a
}
function Go(r) {
    let a = ib(r)
      , s = a.matches[a.matches.length - 1];
    return Ze(s.route.id, `${r} can only be used on routes that contain a unique "id"`),
    s.route.id
}
function rb() {
    return Go("useRouteId")
}
function sb() {
    let r = H.useContext(Ho)
      , a = ab("useRouteError")
      , s = Go("useRouteError");
    return r !== void 0 ? r : a.errors?.[s]
}
function ub() {
    let {router: r} = lb("useNavigate")
      , a = Go("useNavigate")
      , s = H.useRef(!1);
    return zg( () => {
        s.current = !0
    }
    ),
    H.useCallback(async (c, f={}) => {
        Vt(s.current, Mg),
        s.current && (typeof c == "number" ? await r.navigate(c) : await r.navigate(c, {
            fromRouteId: a,
            ...f
        }))
    }
    , [r, a])
}
var Im = {};
function Bg(r, a, s) {
    !a && !Im[r] && (Im[r] = !0,
    Vt(!1, s))
}
H.memo(ob);
function ob({routes: r, future: a, state: s, onError: o}) {
    return Dg(r, void 0, s, o, a)
}
function cb({basename: r="/", children: a=null, location: s, navigationType: o="POP", navigator: c, static: f=!1, unstable_useTransitions: d}) {
    Ze(!Ia(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
    let m = r.replace(/^\/*/, "/")
      , g = H.useMemo( () => ({
        basename: m,
        navigator: c,
        static: f,
        unstable_useTransitions: d,
        future: {}
    }), [m, c, f, d]);
    typeof s == "string" && (s = Pa(s));
    let {pathname: p="/", search: b="", hash: x="", state: w=null, key: S="default"} = s
      , E = H.useMemo( () => {
        let T = on(p, m);
        return T == null ? null : {
            location: {
                pathname: T,
                search: b,
                hash: x,
                state: w,
                key: S
            },
            navigationType: o
        }
    }
    , [m, p, b, x, w, S, o]);
    return Vt(E != null, `<Router basename="${m}"> is not able to match the URL "${p}${b}${x}" because it does not start with the basename, so the <Router> won't render anything.`),
    E == null ? null : H.createElement(Rt.Provider, {
        value: g
    }, H.createElement(Ur.Provider, {
        children: a,
        value: E
    }))
}
var Cr = "get"
  , jr = "application/x-www-form-urlencoded";
function Br(r) {
    return typeof HTMLElement < "u" && r instanceof HTMLElement
}
function fb(r) {
    return Br(r) && r.tagName.toLowerCase() === "button"
}
function db(r) {
    return Br(r) && r.tagName.toLowerCase() === "form"
}
function hb(r) {
    return Br(r) && r.tagName.toLowerCase() === "input"
}
function mb(r) {
    return !!(r.metaKey || r.altKey || r.ctrlKey || r.shiftKey)
}
function gb(r, a) {
    return r.button === 0 && (!a || a === "_self") && !mb(r)
}
var Nr = null;
function pb() {
    if (Nr === null)
        try {
            new FormData(document.createElement("form"),0),
            Nr = !1
        } catch {
            Nr = !0
        }
    return Nr
}
var yb = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);
function To(r) {
    return r != null && !yb.has(r) ? (Vt(!1, `"${r}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${jr}"`),
    null) : r
}
function vb(r, a) {
    let s, o, c, f, d;
    if (db(r)) {
        let m = r.getAttribute("action");
        o = m ? on(m, a) : null,
        s = r.getAttribute("method") || Cr,
        c = To(r.getAttribute("enctype")) || jr,
        f = new FormData(r)
    } else if (fb(r) || hb(r) && (r.type === "submit" || r.type === "image")) {
        let m = r.form;
        if (m == null)
            throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
        let g = r.getAttribute("formaction") || m.getAttribute("action");
        if (o = g ? on(g, a) : null,
        s = r.getAttribute("formmethod") || m.getAttribute("method") || Cr,
        c = To(r.getAttribute("formenctype")) || To(m.getAttribute("enctype")) || jr,
        f = new FormData(m,r),
        !pb()) {
            let {name: p, type: b, value: x} = r;
            if (b === "image") {
                let w = p ? `${p}.` : "";
                f.append(`${w}x`, "0"),
                f.append(`${w}y`, "0")
            } else
                p && f.append(p, x)
        }
    } else {
        if (Br(r))
            throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
        s = Cr,
        o = null,
        c = jr,
        d = r
    }
    return f && c === "text/plain" && (d = f,
    f = void 0),
    {
        action: o,
        method: s.toLowerCase(),
        encType: c,
        formData: f,
        body: d
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Yo(r, a) {
    if (r === !1 || r === null || typeof r > "u")
        throw new Error(a)
}
function xb(r, a, s, o) {
    let c = typeof r == "string" ? new URL(r,typeof window > "u" ? "server://singlefetch/" : window.location.origin) : r;
    return s ? c.pathname.endsWith("/") ? c.pathname = `${c.pathname}_.${o}` : c.pathname = `${c.pathname}.${o}` : c.pathname === "/" ? c.pathname = `_root.${o}` : a && on(c.pathname, a) === "/" ? c.pathname = `${a.replace(/\/$/, "")}/_root.${o}` : c.pathname = `${c.pathname.replace(/\/$/, "")}.${o}`,
    c
}
async function bb(r, a) {
    if (r.id in a)
        return a[r.id];
    try {
        let s = await import(r.module);
        return a[r.id] = s,
        s
    } catch (s) {
        return console.error(`Error loading route module \`${r.module}\`, reloading page...`),
        console.error(s),
        window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
        window.location.reload(),
        new Promise( () => {}
        )
    }
}
function Sb(r) {
    return r == null ? !1 : r.href == null ? r.rel === "preload" && typeof r.imageSrcSet == "string" && typeof r.imageSizes == "string" : typeof r.rel == "string" && typeof r.href == "string"
}
async function wb(r, a, s) {
    let o = await Promise.all(r.map(async c => {
        let f = a.routes[c.route.id];
        if (f) {
            let d = await bb(f, s);
            return d.links ? d.links() : []
        }
        return []
    }
    ));
    return Cb(o.flat(1).filter(Sb).filter(c => c.rel === "stylesheet" || c.rel === "preload").map(c => c.rel === "stylesheet" ? {
        ...c,
        rel: "prefetch",
        as: "style"
    } : {
        ...c,
        rel: "prefetch"
    }))
}
function eg(r, a, s, o, c, f) {
    let d = (g, p) => s[p] ? g.route.id !== s[p].route.id : !0
      , m = (g, p) => s[p].pathname !== g.pathname || s[p].route.path?.endsWith("*") && s[p].params["*"] !== g.params["*"];
    return f === "assets" ? a.filter( (g, p) => d(g, p) || m(g, p)) : f === "data" ? a.filter( (g, p) => {
        let b = o.routes[g.route.id];
        if (!b || !b.hasLoader)
            return !1;
        if (d(g, p) || m(g, p))
            return !0;
        if (g.route.shouldRevalidate) {
            let x = g.route.shouldRevalidate({
                currentUrl: new URL(c.pathname + c.search + c.hash,window.origin),
                currentParams: s[0]?.params || {},
                nextUrl: new URL(r,window.origin),
                nextParams: g.params,
                defaultShouldRevalidate: !0
            });
            if (typeof x == "boolean")
                return x
        }
        return !0
    }
    ) : []
}
function Eb(r, a, {includeHydrateFallback: s}={}) {
    return _b(r.map(o => {
        let c = a.routes[o.route.id];
        if (!c)
            return [];
        let f = [c.module];
        return c.clientActionModule && (f = f.concat(c.clientActionModule)),
        c.clientLoaderModule && (f = f.concat(c.clientLoaderModule)),
        s && c.hydrateFallbackModule && (f = f.concat(c.hydrateFallbackModule)),
        c.imports && (f = f.concat(c.imports)),
        f
    }
    ).flat(1))
}
function _b(r) {
    return [...new Set(r)]
}
function Nb(r) {
    let a = {}
      , s = Object.keys(r).sort();
    for (let o of s)
        a[o] = r[o];
    return a
}
function Cb(r, a) {
    let s = new Set;
    return new Set(a),
    r.reduce( (o, c) => {
        let f = JSON.stringify(Nb(c));
        return s.has(f) || (s.add(f),
        o.push({
            key: f,
            link: c
        })),
        o
    }
    , [])
}
function Hg() {
    let r = H.useContext(Xl);
    return Yo(r, "You must render this element inside a <DataRouterContext.Provider> element"),
    r
}
function jb() {
    let r = H.useContext(Dr);
    return Yo(r, "You must render this element inside a <DataRouterStateContext.Provider> element"),
    r
}
var Vo = H.createContext(void 0);
Vo.displayName = "FrameworkContext";
function qg() {
    let r = H.useContext(Vo);
    return Yo(r, "You must render this element inside a <HydratedRouter> element"),
    r
}
function Tb(r, a) {
    let s = H.useContext(Vo)
      , [o,c] = H.useState(!1)
      , [f,d] = H.useState(!1)
      , {onFocus: m, onBlur: g, onMouseEnter: p, onMouseLeave: b, onTouchStart: x} = a
      , w = H.useRef(null);
    H.useEffect( () => {
        if (r === "render" && d(!0),
        r === "viewport") {
            let T = z => {
                z.forEach(U => {
                    d(U.isIntersecting)
                }
                )
            }
              , N = new IntersectionObserver(T,{
                threshold: .5
            });
            return w.current && N.observe(w.current),
            () => {
                N.disconnect()
            }
        }
    }
    , [r]),
    H.useEffect( () => {
        if (o) {
            let T = setTimeout( () => {
                d(!0)
            }
            , 100);
            return () => {
                clearTimeout(T)
            }
        }
    }
    , [o]);
    let S = () => {
        c(!0)
    }
      , E = () => {
        c(!1),
        d(!1)
    }
    ;
    return s ? r !== "intent" ? [f, w, {}] : [f, w, {
        onFocus: Qa(m, S),
        onBlur: Qa(g, E),
        onMouseEnter: Qa(p, S),
        onMouseLeave: Qa(b, E),
        onTouchStart: Qa(x, S)
    }] : [!1, w, {}]
}
function Qa(r, a) {
    return s => {
        r && r(s),
        s.defaultPrevented || a(s)
    }
}
function Ob({page: r, ...a}) {
    let {router: s} = Hg()
      , o = H.useMemo( () => wg(s.routes, r, s.basename), [s.routes, r, s.basename]);
    return o ? H.createElement(Rb, {
        page: r,
        matches: o,
        ...a
    }) : null
}
function Ab(r) {
    let {manifest: a, routeModules: s} = qg()
      , [o,c] = H.useState([]);
    return H.useEffect( () => {
        let f = !1;
        return wb(r, a, s).then(d => {
            f || c(d)
        }
        ),
        () => {
            f = !0
        }
    }
    , [r, a, s]),
    o
}
function Rb({page: r, matches: a, ...s}) {
    let o = Un()
      , {future: c, manifest: f, routeModules: d} = qg()
      , {basename: m} = Hg()
      , {loaderData: g, matches: p} = jb()
      , b = H.useMemo( () => eg(r, a, p, f, o, "data"), [r, a, p, f, o])
      , x = H.useMemo( () => eg(r, a, p, f, o, "assets"), [r, a, p, f, o])
      , w = H.useMemo( () => {
        if (r === o.pathname + o.search + o.hash)
            return [];
        let T = new Set
          , N = !1;
        if (a.forEach(U => {
            let V = f.routes[U.route.id];
            !V || !V.hasLoader || (!b.some(J => J.route.id === U.route.id) && U.route.id in g && d[U.route.id]?.shouldRevalidate || V.hasClientLoader ? N = !0 : T.add(U.route.id))
        }
        ),
        T.size === 0)
            return [];
        let z = xb(r, m, c.unstable_trailingSlashAwareDataRequests, "data");
        return N && T.size > 0 && z.searchParams.set("_routes", a.filter(U => T.has(U.route.id)).map(U => U.route.id).join(",")),
        [z.pathname + z.search]
    }
    , [m, c.unstable_trailingSlashAwareDataRequests, g, o, f, b, a, r, d])
      , S = H.useMemo( () => Eb(x, f), [x, f])
      , E = Ab(x);
    return H.createElement(H.Fragment, null, w.map(T => H.createElement("link", {
        key: T,
        rel: "prefetch",
        as: "fetch",
        href: T,
        ...s
    })), S.map(T => H.createElement("link", {
        key: T,
        rel: "modulepreload",
        href: T,
        ...s
    })), E.map( ({key: T, link: N}) => H.createElement("link", {
        key: T,
        nonce: s.nonce,
        ...N,
        crossOrigin: N.crossOrigin ?? s.crossOrigin
    })))
}
function Mb(...r) {
    return a => {
        r.forEach(s => {
            typeof s == "function" ? s(a) : s != null && (s.current = a)
        }
        )
    }
}
var zb = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
    zb && (window.__reactRouterVersion = "7.13.0")
} catch {}
function Lb({basename: r, children: a, unstable_useTransitions: s, window: o}) {
    let c = H.useRef();
    c.current == null && (c.current = gx({
        window: o,
        v5Compat: !0
    }));
    let f = c.current
      , [d,m] = H.useState({
        action: f.action,
        location: f.location
    })
      , g = H.useCallback(p => {
        s === !1 ? m(p) : H.startTransition( () => m(p))
    }
    , [s]);
    return H.useLayoutEffect( () => f.listen(g), [f, g]),
    H.createElement(cb, {
        basename: r,
        children: a,
        location: d.location,
        navigationType: d.action,
        navigator: f,
        unstable_useTransitions: s
    })
}
var Gg = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , Yg = H.forwardRef(function({onClick: a, discover: s="render", prefetch: o="none", relative: c, reloadDocument: f, replace: d, state: m, target: g, to: p, preventScrollReset: b, viewTransition: x, unstable_defaultShouldRevalidate: w, ...S}, E) {
    let {basename: T, unstable_useTransitions: N} = H.useContext(Rt)
      , z = typeof p == "string" && Gg.test(p)
      , U = Tg(p, T);
    p = U.to;
    let V = $x(p, {
        relative: c
    })
      , [J,W,oe] = Tb(o, S)
      , P = Hb(p, {
        replace: d,
        state: m,
        target: g,
        preventScrollReset: b,
        relative: c,
        viewTransition: x,
        unstable_defaultShouldRevalidate: w,
        unstable_useTransitions: N
    });
    function pe(Q) {
        a && a(Q),
        Q.defaultPrevented || P(Q)
    }
    let we = H.createElement("a", {
        ...S,
        ...oe,
        href: U.absoluteURL || V,
        onClick: U.isExternal || f ? a : pe,
        ref: Mb(E, W),
        target: g,
        "data-discover": !z && s === "render" ? "true" : void 0
    });
    return J && !z ? H.createElement(H.Fragment, null, we, H.createElement(Ob, {
        page: V
    })) : we
});
Yg.displayName = "Link";
var Db = H.forwardRef(function({"aria-current": a="page", caseSensitive: s=!1, className: o="", end: c=!1, style: f, to: d, viewTransition: m, children: g, ...p}, b) {
    let x = ei(d, {
        relative: p.relative
    })
      , w = Un()
      , S = H.useContext(Dr)
      , {navigator: E, basename: T} = H.useContext(Rt)
      , N = S != null && Qb(x) && m === !0
      , z = E.encodeLocation ? E.encodeLocation(x).pathname : x.pathname
      , U = w.pathname
      , V = S && S.navigation && S.navigation.location ? S.navigation.location.pathname : null;
    s || (U = U.toLowerCase(),
    V = V ? V.toLowerCase() : null,
    z = z.toLowerCase()),
    V && T && (V = on(V, T) || V);
    const J = z !== "/" && z.endsWith("/") ? z.length - 1 : z.length;
    let W = U === z || !c && U.startsWith(z) && U.charAt(J) === "/", oe = V != null && (V === z || !c && V.startsWith(z) && V.charAt(z.length) === "/"), P = {
        isActive: W,
        isPending: oe,
        isTransitioning: N
    }, pe = W ? a : void 0, we;
    typeof o == "function" ? we = o(P) : we = [o, W ? "active" : null, oe ? "pending" : null, N ? "transitioning" : null].filter(Boolean).join(" ");
    let Q = typeof f == "function" ? f(P) : f;
    return H.createElement(Yg, {
        ...p,
        "aria-current": pe,
        className: we,
        ref: b,
        style: Q,
        to: d,
        viewTransition: m
    }, typeof g == "function" ? g(P) : g)
});
Db.displayName = "NavLink";
var Ub = H.forwardRef( ({discover: r="render", fetcherKey: a, navigate: s, reloadDocument: o, replace: c, state: f, method: d=Cr, action: m, onSubmit: g, relative: p, preventScrollReset: b, viewTransition: x, unstable_defaultShouldRevalidate: w, ...S}, E) => {
    let {unstable_useTransitions: T} = H.useContext(Rt)
      , N = Yb()
      , z = Vb(m, {
        relative: p
    })
      , U = d.toLowerCase() === "get" ? "get" : "post"
      , V = typeof m == "string" && Gg.test(m)
      , J = W => {
        if (g && g(W),
        W.defaultPrevented)
            return;
        W.preventDefault();
        let oe = W.nativeEvent.submitter
          , P = oe?.getAttribute("formmethod") || d
          , pe = () => N(oe || W.currentTarget, {
            fetcherKey: a,
            method: P,
            navigate: s,
            replace: c,
            state: f,
            relative: p,
            preventScrollReset: b,
            viewTransition: x,
            unstable_defaultShouldRevalidate: w
        });
        T && s !== !1 ? H.startTransition( () => pe()) : pe()
    }
    ;
    return H.createElement("form", {
        ref: E,
        method: U,
        action: z,
        onSubmit: o ? g : J,
        ...S,
        "data-discover": !V && r === "render" ? "true" : void 0
    })
}
);
Ub.displayName = "Form";
function Bb(r) {
    return `${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function Vg(r) {
    let a = H.useContext(Xl);
    return Ze(a, Bb(r)),
    a
}
function Hb(r, {target: a, replace: s, state: o, preventScrollReset: c, relative: f, viewTransition: d, unstable_defaultShouldRevalidate: m, unstable_useTransitions: g}={}) {
    let p = Lg()
      , b = Un()
      , x = ei(r, {
        relative: f
    });
    return H.useCallback(w => {
        if (gb(w, a)) {
            w.preventDefault();
            let S = s !== void 0 ? s : Fa(b) === Fa(x)
              , E = () => p(r, {
                replace: S,
                state: o,
                preventScrollReset: c,
                relative: f,
                viewTransition: d,
                unstable_defaultShouldRevalidate: m
            });
            g ? H.startTransition( () => E()) : E()
        }
    }
    , [b, p, x, s, o, a, r, c, f, d, m, g])
}
var qb = 0
  , Gb = () => `__${String(++qb)}__`;
function Yb() {
    let {router: r} = Vg("useSubmit")
      , {basename: a} = H.useContext(Rt)
      , s = rb()
      , o = r.fetch
      , c = r.navigate;
    return H.useCallback(async (f, d={}) => {
        let {action: m, method: g, encType: p, formData: b, body: x} = vb(f, a);
        if (d.navigate === !1) {
            let w = d.fetcherKey || Gb();
            await o(w, s, d.action || m, {
                unstable_defaultShouldRevalidate: d.unstable_defaultShouldRevalidate,
                preventScrollReset: d.preventScrollReset,
                formData: b,
                body: x,
                formMethod: d.method || g,
                formEncType: d.encType || p,
                flushSync: d.flushSync
            })
        } else
            await c(d.action || m, {
                unstable_defaultShouldRevalidate: d.unstable_defaultShouldRevalidate,
                preventScrollReset: d.preventScrollReset,
                formData: b,
                body: x,
                formMethod: d.method || g,
                formEncType: d.encType || p,
                replace: d.replace,
                state: d.state,
                fromRouteId: s,
                flushSync: d.flushSync,
                viewTransition: d.viewTransition
            })
    }
    , [o, c, a, s])
}
function Vb(r, {relative: a}={}) {
    let {basename: s} = H.useContext(Rt)
      , o = H.useContext(cn);
    Ze(o, "useFormAction must be used inside a RouteContext");
    let[c] = o.matches.slice(-1)
      , f = {
        ...ei(r || ".", {
            relative: a
        })
    }
      , d = Un();
    if (r == null) {
        f.search = d.search;
        let m = new URLSearchParams(f.search)
          , g = m.getAll("index");
        if (g.some(b => b === "")) {
            m.delete("index"),
            g.filter(x => x).forEach(x => m.append("index", x));
            let b = m.toString();
            f.search = b ? `?${b}` : ""
        }
    }
    return (!r || r === ".") && c.route.index && (f.search = f.search ? f.search.replace(/^\?/, "?index&") : "?index"),
    s !== "/" && (f.pathname = f.pathname === "/" ? s : un([s, f.pathname])),
    Fa(f)
}
function Qb(r, {relative: a}={}) {
    let s = H.useContext(Ag);
    Ze(s != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let {basename: o} = Vg("useViewTransitionState")
      , c = ei(r, {
        relative: a
    });
    if (!s.isTransitioning)
        return !1;
    let f = on(s.currentLocation.pathname, o) || s.currentLocation.pathname
      , d = on(s.nextLocation.pathname, o) || s.nextLocation.pathname;
    return Mr(c.pathname, d) != null || Mr(c.pathname, f) != null
}
function Xb() {
    const r = Un();
    return y.jsxs("div", {
        className: "relative flex flex-col items-center justify-center h-screen text-center px-4",
        children: [y.jsx("h1", {
            className: "absolute bottom-0 text-9xl md:text-[12rem] font-black text-gray-50 select-none pointer-events-none z-0",
            children: "404"
        }), y.jsxs("div", {
            className: "relative z-10",
            children: [y.jsx("h1", {
                className: "text-xl md:text-2xl font-semibold mt-6",
                children: "This page has not been generated"
            }), y.jsx("p", {
                className: "mt-2 text-base text-gray-400 font-mono",
                children: r.pathname
            }), y.jsx("p", {
                className: "mt-4 text-lg md:text-xl text-gray-500",
                children: "Tell me more about this page, so I can generate it"
            })]
        })]
    })
}
function Zb() {
    const [r,a] = H.useState(!1);
    return H.useEffect( () => {
        const s = () => {
            a(window.scrollY > 50)
        }
        ;
        return window.addEventListener("scroll", s),
        () => window.removeEventListener("scroll", s)
    }
    , []),
    y.jsx("nav", {
        className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${r ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"}`,
        children: y.jsx("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-12",
            children: y.jsxs("div", {
                className: "flex items-center justify-between h-20",
                children: [y.jsxs("a", {
                    href: "/",
                    className: "flex items-center space-x-2 group",
                    children: [y.jsx("div", {
                        className: "w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300",
                        children: y.jsx("i", {
                            className: "ri-leaf-line text-white text-xl"
                        })
                    }), y.jsx("span", {
                        className: "text-2xl font-bold bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent",
                        style: {
                            fontFamily: "Pacifico, cursive"
                        },
                        children: "ProBiome"
                    })]
                }), y.jsxs("div", {
                    className: "hidden md:flex items-center space-x-8",
                    children: [y.jsxs("a", {
                        href: "#benefits",
                        className: "text-gray-700 hover:text-teal-600 font-medium transition-colors duration-200 relative group",
                        children: ["Benefits", y.jsx("span", {
                            className: "absolute bottom-0 left-0 w-0 h-0.5 bg-teal-600 group-hover:w-full transition-all duration-300"
                        })]
                    }), y.jsxs("a", {
                        href: "#products",
                        className: "text-gray-700 hover:text-teal-600 font-medium transition-colors duration-200 relative group",
                        children: ["Products", y.jsx("span", {
                            className: "absolute bottom-0 left-0 w-0 h-0.5 bg-teal-600 group-hover:w-full transition-all duration-300"
                        })]
                    }), y.jsxs("a", {
                        href: "#how-it-works",
                        className: "text-gray-700 hover:text-teal-600 font-medium transition-colors duration-200 relative group",
                        children: ["How It Works", y.jsx("span", {
                            className: "absolute bottom-0 left-0 w-0 h-0.5 bg-teal-600 group-hover:w-full transition-all duration-300"
                        })]
                    }), y.jsxs("a", {
                        href: "#testimonials",
                        className: "text-gray-700 hover:text-teal-600 font-medium transition-colors duration-200 relative group",
                        children: ["Reviews", y.jsx("span", {
                            className: "absolute bottom-0 left-0 w-0 h-0.5 bg-teal-600 group-hover:w-full transition-all duration-300"
                        })]
                    }), y.jsx("a", {
                        href: "#products",
                        className: "px-6 py-2.5 bg-teal-600 text-white rounded-full font-medium hover:bg-teal-700 hover:shadow-lg transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer",
                        children: "Shop Now"
                    })]
                }), y.jsx("button", {
                    className: "md:hidden text-gray-700 hover:text-teal-600 transition-colors",
                    children: y.jsx("i", {
                        className: "ri-menu-line text-2xl"
                    })
                })]
            })
        })
    })
}
function kb() {
    const [r,a] = H.useState(!1);
    H.useEffect( () => {
        a(!0)
    }
    , []);
    const s = o => {
        o.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjcwMCIgdmlld0JveD0iMCAwIDYwMCA3MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjYwMCIgaGVpZ2h0PSI3MDAiIGZpbGw9IiNFMEUwRTAiIC8+PHRleHQgeD0iMzAwIiB5PSIzNTAiIGZpbGw9IiM3Nzc3NzciIGZvbnQtZmFtaWx5PSJBcmlhbCIsIGZvbnQtc2l6ZT0iMTIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5JbWFnZSBOb3QgQXZhaWxhYmxlPC90ZXh0Pjwvc3ZnPg=="
    }
    ;
    return y.jsxs("section", {
        className: "relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-teal-50 via-white to-teal-50/30",
        children: [y.jsx("div", {
            className: "absolute top-20 left-10 w-32 h-32 bg-teal-100/50 rounded-full blur-3xl"
        }), y.jsx("div", {
            className: "absolute bottom-20 right-20 w-48 h-48 bg-teal-200/30 rounded-full blur-3xl"
        }), y.jsx("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-12 py-32 w-full",
            children: y.jsxs("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                children: [y.jsxs("div", {
                    className: `transform transition-all duration-1000 ${r ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`,
                    children: [y.jsxs("div", {
                        className: "inline-flex items-center space-x-2 bg-teal-100 border border-teal-200 rounded-full px-4 py-2 mb-6",
                        children: [y.jsx("i", {
                            className: "ri-sparkling-fill text-teal-600"
                        }), y.jsx("span", {
                            className: "text-sm font-medium text-teal-700",
                            children: "Time to Upgrade Your Oral Care"
                        })]
                    }), y.jsxs("h1", {
                        className: "text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight",
                        style: {
                            fontFamily: "Plus Jakarta Sans, sans-serif"
                        },
                        children: ["Welcome to the Power", y.jsx("br", {}), y.jsx("span", {
                            className: "text-teal-600",
                            children: "of Positive Bacteria"
                        })]
                    }), y.jsx("p", {
                        className: "text-lg text-gray-600 mb-8 leading-relaxed max-w-lg",
                        children: "ProBiora probiotics use beneficial bacteria to crowd out the harmful bacteria that cause bad breath, tooth decay, and gum disease. It's oral care reinvented for the whole family."
                    }), y.jsxs("div", {
                        className: `flex flex-wrap items-center gap-4 mb-10 transform transition-all duration-1000 delay-300 ${r ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`,
                        children: [y.jsxs("a", {
                            href: "#products",
                            className: "group px-8 py-4 bg-teal-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:bg-teal-700 transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center space-x-2",
                            children: [y.jsx("span", {
                                children: "Shop Now"
                            }), y.jsx("i", {
                                className: "ri-arrow-right-line transform group-hover:translate-x-1 transition-transform duration-300"
                            })]
                        }), y.jsx("a", {
                            href: "#how-it-works",
                            className: "px-8 py-4 bg-white text-teal-600 border-2 border-teal-200 rounded-full font-semibold text-lg hover:border-teal-400 hover:bg-teal-50 transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer",
                            children: "Why ProBiora"
                        })]
                    }), y.jsxs("div", {
                        className: `flex flex-wrap items-center gap-6 transform transition-all duration-1000 delay-500 ${r ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`,
                        children: [y.jsxs("div", {
                            className: "flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100",
                            children: [y.jsx("i", {
                                className: "ri-verified-badge-fill text-teal-600 text-lg"
                            }), y.jsx("span", {
                                className: "text-sm font-medium text-gray-700",
                                children: "CLINICALLY TESTED"
                            })]
                        }), y.jsxs("div", {
                            className: "flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100",
                            children: [y.jsx("i", {
                                className: "ri-shield-star-fill text-teal-600 text-lg"
                            }), y.jsx("span", {
                                className: "text-sm font-medium text-gray-700",
                                children: "DENTIST APPROVED"
                            })]
                        })]
                    })]
                }), y.jsx("div", {
                    className: `relative transform transition-all duration-1000 delay-200 ${r ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`,
                    children: y.jsxs("div", {
                        className: "relative",
                        children: [y.jsx("div", {
                            className: "relative rounded-3xl overflow-hidden shadow-2xl",
                            children: y.jsx("img", {
                                src: "https://readdy.ai/api/search-image?query=Beautiful%20smiling%20African%20American%20woman%20in%20her%20thirties%20holding%20a%20white%20probiotic%20supplement%20bottle%2C%20bright%20natural%20lighting%2C%20clean%20modern%20bathroom%20background%20with%20mint%20green%20accents%2C%20healthy%20lifestyle%20photography%2C%20warm%20and%20friendly%20expression%2C%20professional%20commercial%20photography%2C%20wellness%20and%20health%20aesthetic%2C%20high%20quality%20portrait%20with%20soft%20natural%20tones&width=600&height=700&seq=hero-woman-001&orientation=portrait",
                                alt: "Happy customer with ProBiora",
                                className: "w-full h-auto object-cover object-top",
                                onError: s
                            })
                        }), y.jsxs("div", {
                            className: "absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center space-x-3 border border-gray-100",
                            children: [y.jsx("div", {
                                className: "w-16 h-16 rounded-xl overflow-hidden bg-teal-50",
                                children: y.jsx("img", {
                                    src: "https://readdy.ai/api/search-image?query=Single%20white%20probiotic%20supplement%20bottle%20with%20teal%20label%20on%20pure%20white%20background%2C%20minimalist%20product%20photography%2C%20clean%20modern%20packaging%20design%2C%20dental%20oral%20care%20supplement%2C%20professional%20studio%20lighting%2C%20commercial%20quality&width=100&height=100&seq=mini-prod-001&orientation=squarish",
                                    alt: "ProBiora Product",
                                    className: "w-full h-full object-cover",
                                    onError: s
                                })
                            }), y.jsxs("div", {
                                children: [y.jsx("p", {
                                    className: "text-xs text-gray-500 uppercase tracking-wide",
                                    children: "Best Seller"
                                }), y.jsx("p", {
                                    className: "font-bold text-gray-900",
                                    children: "ProBiora Plus"
                                }), y.jsxs("div", {
                                    className: "flex items-center space-x-1",
                                    children: [y.jsx("i", {
                                        className: "ri-star-fill text-yellow-400 text-sm"
                                    }), y.jsx("span", {
                                        className: "text-sm text-gray-600",
                                        children: "4.9 (2,847)"
                                    })]
                                })]
                            })]
                        }), y.jsx("div", {
                            className: "absolute top-6 -right-4 bg-teal-600 text-white rounded-full px-4 py-2 shadow-lg",
                            children: y.jsx("span", {
                                className: "text-sm font-bold",
                                children: "30-Day Supply"
                            })
                        })]
                    })
                })]
            })
        })]
    })
}
function Kb() {
    const r = [{
        id: 1,
        name: "ProBiora Plus",
        subtitle: "Adult Formula",
        description: "Daily oral probiotic for fresh breath and healthy gums",
        price: 49.99,
        image: "https://readdy.ai/api/search-image?query=white%20probiotic%20bottle%20teal%20label%20clean%20background%20dental%20product&width=300&height=350&seq=prod-adult-v2&orientation=portrait",
        badge: "Best Seller",
        rating: 4.9,
        reviews: 2847,
        color: "bg-gradient-to-br from-teal-50 to-cyan-50"
    }, {
        id: 2,
        name: "ProBiora Pro",
        subtitle: "Professional Strength",
        description: "Maximum strength formula for intensive oral care",
        price: 59.99,
        image: "https://readdy.ai/api/search-image?query=white%20probiotic%20bottle%20navy%20blue%20label%20clean%20background%20dental%20product&width=300&height=350&seq=prod-pro-v2&orientation=portrait",
        badge: "Most Popular",
        rating: 4.8,
        reviews: 1923,
        color: "bg-gradient-to-br from-blue-50 to-indigo-50"
    }, {
        id: 3,
        name: "ProBiora Junior",
        subtitle: "For Kids",
        description: "Gentle formula designed for children ages 3 and up",
        price: 34.99,
        image: "https://readdy.ai/api/search-image?query=colorful%20kids%20probiotic%20bottle%20orange%20yellow%20label%20clean%20background%20dental%20product&width=300&height=350&seq=prod-kids-v2&orientation=portrait",
        badge: "Kid Friendly",
        rating: 4.9,
        reviews: 856,
        color: "bg-gradient-to-br from-orange-50 to-yellow-50"
    }, {
        id: 4,
        name: "ProBiora Pet",
        subtitle: "For Pets",
        description: "Oral health support for dogs and cats",
        price: 39.99,
        image: "https://readdy.ai/api/search-image?query=pet%20probiotic%20bottle%20green%20label%20paw%20print%20clean%20background%20dental%20product&width=300&height=350&seq=prod-pet-v2&orientation=portrait",
        badge: "New",
        rating: 4.7,
        reviews: 634,
        color: "bg-gradient-to-br from-green-50 to-emerald-50"
    }];
    return y.jsx("section", {
        id: "products",
        className: "py-24 bg-gradient-to-b from-teal-50/50 to-white",
        children: y.jsxs("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-12",
            children: [y.jsxs("div", {
                className: "text-center mb-16",
                children: [y.jsxs("h2", {
                    className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                    style: {
                        fontFamily: "Plus Jakarta Sans, sans-serif"
                    },
                    children: ["Dental Probiotics for the", " ", y.jsx("span", {
                        className: "text-teal-600",
                        children: "Whole Family!"
                    })]
                }), y.jsx("p", {
                    className: "text-lg text-gray-600 max-w-3xl mx-auto",
                    children: "Our oral probiotics contain beneficial bacteria that naturally support healthy teeth, gums, and fresh breath for every member of your family."
                })]
            }), y.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12",
                "data-product-shop": !0,
                children: r.map(a => y.jsxs("div", {
                    className: `group relative rounded-3xl overflow-hidden border border-gray-100 hover:border-teal-300 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 ${a.color}`,
                    "data-product-shop": !0,
                    children: [a.badge && y.jsx("div", {
                        className: "absolute top-4 left-4 z-10 bg-teal-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md",
                        children: a.badge
                    }), y.jsx("div", {
                        className: "relative h-56 flex items-center justify-center p-6",
                        children: y.jsx("img", {
                            src: a.image,
                            alt: a.name,
                            className: "h-full w-auto object-contain group-hover:scale-110 transition-transform duration-500"
                        })
                    }), y.jsxs("div", {
                        className: "bg-white p-6 rounded-t-3xl -mt-4 relative",
                        children: [y.jsx("p", {
                            className: "text-xs text-teal-600 font-semibold uppercase tracking-wide mb-1",
                            children: a.subtitle
                        }), y.jsx("h3", {
                            className: "text-xl font-bold text-gray-900 mb-2",
                            children: a.name
                        }), y.jsx("p", {
                            className: "text-sm text-gray-500 mb-4 line-clamp-2",
                            children: a.description
                        }), y.jsxs("div", {
                            className: "flex items-center space-x-2 mb-4",
                            children: [y.jsx("div", {
                                className: "flex items-center",
                                children: [...Array(5)].map( (s, o) => y.jsx("i", {
                                    className: `ri-star-fill text-sm ${o < Math.floor(a.rating) ? "text-yellow-400" : "text-gray-300"}`
                                }, o))
                            }), y.jsxs("span", {
                                className: "text-sm text-gray-500",
                                children: ["(", a.reviews, ")"]
                            })]
                        }), y.jsxs("div", {
                            className: "flex items-center justify-between",
                            children: [y.jsxs("span", {
                                className: "text-2xl font-bold text-gray-900",
                                children: ["$", a.price]
                            }), y.jsx("button", {
                                className: "px-5 py-2.5 bg-teal-600 text-white rounded-full font-medium hover:bg-teal-700 transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer text-sm",
                                children: "Add to Cart"
                            })]
                        })]
                    })]
                }, a.id))
            }), y.jsxs("div", {
                className: "flex flex-wrap items-center justify-center gap-4",
                children: [y.jsxs("a", {
                    href: "#products",
                    className: "px-8 py-4 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-700 transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center space-x-2",
                    children: [y.jsx("span", {
                        children: "All Products"
                    }), y.jsx("i", {
                        className: "ri-arrow-right-line"
                    })]
                }), y.jsx("a", {
                    href: "#how-it-works",
                    className: "px-8 py-4 bg-white text-teal-600 border-2 border-teal-200 rounded-full font-semibold hover:border-teal-400 hover:bg-teal-50 transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer",
                    children: "View All Products"
                })]
            })]
        })
    })
}
function Jb() {
    return y.jsx("section", {
        className: "py-24 bg-white",
        children: y.jsx("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-12",
            children: y.jsxs("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center",
                children: [y.jsxs("div", {
                    className: "relative",
                    children: [y.jsx("div", {
                        className: "relative rounded-3xl overflow-hidden shadow-xl",
                        children: y.jsx("img", {
                            src: "https://readdy.ai/api/search-image?query=white%20probiotic%20bottles%20on%20teal%20background%20with%20mint%20leaves%20professional%20product%20photography&width=600&height=500&seq=nextgen-prod&orientation=landscape",
                            alt: "ProBiora Product Collection",
                            className: "w-full h-auto object-cover"
                        })
                    }), y.jsx("div", {
                        className: "absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 border border-gray-100",
                        children: y.jsxs("div", {
                            className: "flex items-center space-x-4",
                            children: [y.jsx("div", {
                                className: "w-14 h-14 bg-teal-100 rounded-full flex items-center justify-center",
                                children: y.jsx("i", {
                                    className: "ri-heart-pulse-fill text-teal-600 text-2xl"
                                })
                            }), y.jsxs("div", {
                                children: [y.jsx("p", {
                                    className: "text-3xl font-bold text-gray-900",
                                    children: "3B+"
                                }), y.jsx("p", {
                                    className: "text-sm text-gray-500",
                                    children: "Beneficial Bacteria"
                                })]
                            })]
                        })
                    })]
                }), y.jsxs("div", {
                    children: [y.jsxs("div", {
                        className: "inline-flex items-center space-x-2 bg-teal-100 rounded-full px-4 py-2 mb-6",
                        children: [y.jsx("i", {
                            className: "ri-flask-fill text-teal-600"
                        }), y.jsx("span", {
                            className: "text-sm font-medium text-teal-700",
                            children: "Science-Backed Formula"
                        })]
                    }), y.jsxs("h2", {
                        className: "text-4xl md:text-5xl font-bold text-gray-900 mb-6",
                        style: {
                            fontFamily: "Plus Jakarta Sans, sans-serif"
                        },
                        children: ["The Next Generation of", " ", y.jsx("span", {
                            className: "text-teal-600",
                            children: "Oral Care"
                        })]
                    }), y.jsx("p", {
                        className: "text-lg text-gray-600 mb-6 leading-relaxed",
                        children: "ProBiora represents a revolutionary approach to oral health. Instead of killing all bacteria (good and bad), our probiotics work by introducing beneficial bacteria that naturally crowd out the harmful ones."
                    }), y.jsx("p", {
                        className: "text-gray-600 mb-8 leading-relaxed",
                        children: "Our patented blend of three probiotic strains has been clinically proven to support healthy teeth and gums, freshen breath, and promote a balanced oral microbiome. It's the smarter way to care for your mouth."
                    }), y.jsxs("div", {
                        className: "space-y-4 mb-8",
                        children: [y.jsxs("div", {
                            className: "flex items-start space-x-3",
                            children: [y.jsx("div", {
                                className: "w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                                children: y.jsx("i", {
                                    className: "ri-check-line text-teal-600 text-sm"
                                })
                            }), y.jsx("p", {
                                className: "text-gray-700",
                                children: "Clinically tested probiotic strains"
                            })]
                        }), y.jsxs("div", {
                            className: "flex items-start space-x-3",
                            children: [y.jsx("div", {
                                className: "w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                                children: y.jsx("i", {
                                    className: "ri-check-line text-teal-600 text-sm"
                                })
                            }), y.jsx("p", {
                                className: "text-gray-700",
                                children: "Works naturally with your body's ecosystem"
                            })]
                        }), y.jsxs("div", {
                            className: "flex items-start space-x-3",
                            children: [y.jsx("div", {
                                className: "w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                                children: y.jsx("i", {
                                    className: "ri-check-line text-teal-600 text-sm"
                                })
                            }), y.jsx("p", {
                                className: "text-gray-700",
                                children: "Safe for the whole family, including pets"
                            })]
                        })]
                    }), y.jsxs("a", {
                        href: "#products",
                        className: "inline-flex items-center space-x-2 px-8 py-4 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-700 transform hover:scale-105 transition-all duration-300 cursor-pointer",
                        children: [y.jsx("span", {
                            children: "Try ProBiora"
                        }), y.jsx("i", {
                            className: "ri-arrow-right-line"
                        })]
                    })]
                })]
            })
        })
    })
}
function $b() {
    const r = [{
        icon: "ri-leaf-fill",
        title: "Natural Probiotic Strains",
        description: "Clinically tested beneficial bacteria"
    }, {
        icon: "ri-heart-pulse-fill",
        title: "Supports Healthier Gums",
        description: "Promotes gum tissue health naturally"
    }, {
        icon: "ri-wind-fill",
        title: "Helps Freshen Breath",
        description: "Reduces odor-causing bacteria"
    }, {
        icon: "ri-shield-star-fill",
        title: "Whitens Teeth Naturally",
        description: "Gentle whitening without chemicals"
    }, {
        icon: "ri-sparkling-fill",
        title: "Balances Oral Microbiome",
        description: "Creates a healthy bacterial balance"
    }, {
        icon: "ri-user-heart-fill",
        title: "Safe for Everyday Use",
        description: "Gentle enough for the whole family"
    }];
    return y.jsx("section", {
        id: "benefits",
        className: "py-24 bg-gradient-to-b from-white to-teal-50/30",
        children: y.jsxs("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-12",
            children: [y.jsxs("div", {
                className: "text-center mb-16",
                children: [y.jsxs("h2", {
                    className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                    style: {
                        fontFamily: "Plus Jakarta Sans, sans-serif"
                    },
                    children: ["6 Reasons You’ll Love", " ", y.jsx("span", {
                        className: "text-teal-600",
                        children: "ProBiora"
                    })]
                }), y.jsx("p", {
                    className: "text-lg text-gray-600 max-w-2xl mx-auto",
                    children: "Discover why thousands of families trust ProBiora for their oral health"
                })]
            }), y.jsxs("div", {
                className: "grid grid-cols-1 lg:grid-cols-3 gap-8 items-center",
                children: [y.jsx("div", {
                    className: "space-y-8",
                    children: r.slice(0, 3).map( (a, s) => y.jsxs("div", {
                        className: "group flex items-start space-x-4 p-6 bg-white rounded-2xl border border-gray-100 hover:border-teal-300 hover:shadow-lg transition-all duration-300",
                        children: [y.jsx("div", {
                            className: "w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-teal-600 transition-colors duration-300",
                            children: y.jsx("i", {
                                className: `${a.icon} text-2xl text-teal-600 group-hover:text-white transition-colors duration-300`
                            })
                        }), y.jsxs("div", {
                            children: [y.jsx("h3", {
                                className: "text-lg font-bold text-gray-900 mb-1",
                                children: a.title
                            }), y.jsx("p", {
                                className: "text-gray-600 text-sm",
                                children: a.description
                            })]
                        })]
                    }, s))
                }), y.jsx("div", {
                    className: "relative flex items-center justify-center",
                    children: y.jsxs("div", {
                        className: "relative",
                        children: [y.jsx("div", {
                            className: "absolute inset-0 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-full scale-110 blur-xl opacity-50"
                        }), y.jsx("div", {
                            className: "relative z-10",
                            children: y.jsx("img", {
                                src: "https://readdy.ai/api/search-image?query=Single%20white%20probiotic%20supplement%20bottle%20with%20teal%20label%20floating%20on%20transparent%20background%20with%20fresh%20mint%20leaves%20around%20it%2C%20dental%20oral%20care%20product%2C%20clean%20modern%20design%2C%20professional%20product%20photography%20with%20soft%20shadows%2C%20commercial%20quality%2C%20isolated%20product%20shot&width=400&height=500&seq=center-prod-001&orientation=portrait",
                                alt: "ProBiora Plus",
                                className: "w-full max-w-xs mx-auto drop-shadow-2xl"
                            })
                        }), y.jsx("div", {
                            className: "absolute top-0 right-0 bg-white rounded-full p-3 shadow-lg",
                            children: y.jsx("i", {
                                className: "ri-leaf-fill text-green-500 text-xl"
                            })
                        }), y.jsx("div", {
                            className: "absolute bottom-10 left-0 bg-white rounded-full p-3 shadow-lg",
                            children: y.jsx("i", {
                                className: "ri-heart-fill text-red-400 text-xl"
                            })
                        })]
                    })
                }), y.jsx("div", {
                    className: "space-y-8",
                    children: r.slice(3, 6).map( (a, s) => y.jsxs("div", {
                        className: "group flex items-start space-x-4 p-6 bg-white rounded-2xl border border-gray-100 hover:border-teal-300 hover:shadow-lg transition-all duration-300",
                        children: [y.jsx("div", {
                            className: "w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-teal-600 transition-colors duration-300",
                            children: y.jsx("i", {
                                className: `${a.icon} text-2xl text-teal-600 group-hover:text-white transition-colors duration-300`
                            })
                        }), y.jsxs("div", {
                            children: [y.jsx("h3", {
                                className: "text-lg font-bold text-gray-900 mb-1",
                                children: a.title
                            }), y.jsx("p", {
                                className: "text-gray-600 text-sm",
                                children: a.description
                            })]
                        })]
                    }, s))
                })]
            })]
        })
    })
}
function Fb() {
    const r = [{
        number: "1",
        title: "Place it on Your Tongue",
        description: "Simply place one mint‑flavored tablet on your tongue after brushing. Let it dissolve naturally.",
        icon: "ri-medicine-bottle-fill",
        image: "https://readdy.ai/api/search-image?query=Simple%20illustration%20of%20person%20placing%20tablet%20on%20tongue%2C%20minimalist%20line%20art%20style%2C%20teal%20and%20white%20colors%2C%20clean%20modern%20design%20%2C%20health%20wellness%20aesthetic%2C%20soft%20pastel%20background&width=200&height=200&seq=step-1-001&orientation=squarish"
    }, {
        number: "2",
        title: "Just Once Daily",
        description: "Take ProBiora once daily, preferably at bedtime after your regular oral care routine.",
        icon: "ri-time-fill",
        image: "https://readdy.ai/api/search-image?query=Simple%20illustration%20of%20clock%20showing%20bedtime%20routine%2C%20minimalist%20line%20art%20style%2C%20teal%20and%20white%20colors%2C%20clean%20modern%20design%20%2C%20health%20wellness%20aesthetic%2C%20soft%20pastel%20background&width=200&height=200&seq=step-2-001&orientation=squarish"
    }, {
        number: "3",
        title: "Let it Melt",
        description: "Allow the tablet to dissolve completely. The probiotics will begin colonizing your mouth.",
        icon: "ri-drop-fill",
        image: "https://readdy.ai/api/search-image?query=Simple%20illustration%20of%20dissolving%20tablet%20with%20sparkles%2C%20minimalist%20line%20art%20style%2C%20teal%20and%20white%20colors%2C%20clean%20modern%20design%20%2C%20health%20wellness%20aesthetic%2C%20soft%20pastel%20background&width=200&height=200&seq=step-3-001&orientation=squarish"
    }, {
        number: "4",
        title: "Experience the Difference",
        description: "Within weeks, enjoy fresher breath, healthier gums, and a balanced oral microbiome.",
        icon: "ri-emotion-happy-fill",
        image: "https://readdy.ai/api/search-image?query=Simple%20illustration%20of%20happy%20smiling%20face%20with%20sparkles%2C%20minimalist%20line%20art%20style%2C%20teal%20and%20white%20colors%2C%20clean%20modern%20design%20%2C%20health%20wellness%20aesthetic%2C%20soft%20pastel%20background&width=200&height=200&seq=step-4-001&orientation=squarish"
    }];
    return y.jsx("section", {
        id: "how-it-works",
        className: "py-24 bg-white",
        children: y.jsxs("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-12",
            children: [y.jsxs("div", {
                className: "text-center mb-16",
                children: [y.jsxs("h2", {
                    className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                    style: {
                        fontFamily: "Plus Jakarta Sans, sans-serif"
                    },
                    children: ["How to Add ProBiora to ", y.jsx("span", {
                        className: "text-teal-600",
                        children: "Your Routine"
                    })]
                }), y.jsx("p", {
                    className: "text-lg text-gray-600 max-w-2xl mx-auto",
                    children: "It's simple to incorporate ProBiora into your daily oral care routine"
                })]
            }), y.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",
                children: r.map( (a, s) => y.jsxs("div", {
                    className: "group relative bg-gradient-to-b from-teal-50/50 to-white rounded-3xl p-8 border border-gray-100 hover:border-teal-300 hover:shadow-xl transition-all duration-300",
                    children: [y.jsx("div", {
                        className: "absolute -top-4 left-8 w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg",
                        children: a.number
                    }), y.jsx("div", {
                        className: "w-24 h-24 mx-auto mb-6 mt-4 bg-teal-100 rounded-full flex items-center justify-center group-hover:bg-teal-200 transition-colors duration-300",
                        children: y.jsx("i", {
                            className: `${a.icon} text-4xl text-teal-600`
                        })
                    }), y.jsx("h3", {
                        className: "text-xl font-bold text-gray-900 mb-3 text-center",
                        children: a.title
                    }), y.jsx("p", {
                        className: "text-gray-600 text-center text-sm leading-relaxed",
                        children: a.description
                    }), s < r.length - 1 && y.jsx("div", {
                        className: "hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-teal-200"
                    })]
                }, s))
            })]
        })
    })
}
function Wb() {
    return y.jsx("section", {
        className: "py-24 bg-gradient-to-b from-teal-50/30 to-white",
        children: y.jsx("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-12",
            children: y.jsxs("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center",
                children: [y.jsxs("div", {
                    children: [y.jsxs("div", {
                        className: "inline-flex items-center space-x-2 bg-teal-100 rounded-full px-4 py-2 mb-6",
                        children: [y.jsx("i", {
                            className: "ri-stethoscope-fill text-teal-600"
                        }), y.jsx("span", {
                            className: "text-sm font-medium text-teal-700",
                            children: "Expert Endorsed"
                        })]
                    }), y.jsxs("h2", {
                        className: "text-4xl md:text-5xl font-bold text-gray-900 mb-6",
                        style: {
                            fontFamily: "Plus Jakarta Sans, sans-serif"
                        },
                        children: ["The Healthy Mouth ", y.jsx("span", {
                            className: "text-teal-600",
                            children: "Experts"
                        })]
                    }), y.jsx("p", {
                        className: "text-lg text-gray-600 mb-6 leading-relaxed",
                        children: `"As a dentist with over 25 years of experience, I've seen countless oral care products come and go. ProBiora is different. It works with your body's natural systems rather than against them."`
                    }), y.jsx("p", {
                        className: "text-gray-600 mb-8 leading-relaxed",
                        children: `"The science behind oral probiotics is compelling, and the results I've seen in my patients are remarkable. Healthier gums, fresher breath, and fewer cavities. I recommend ProBiora to all my patients as part of their daily oral care routine."`
                    }), y.jsxs("div", {
                        className: "flex items-center space-x-4 mb-8",
                        children: [y.jsx("div", {
                            className: "w-16 h-16 rounded-full overflow-hidden border-2 border-teal-200",
                            children: y.jsx("img", {
                                src: "https://readdy.ai/api/search-image?query=professional%20male%20dentist%20headshot%20white%20coat%20friendly%20smile%20clean%20background&width=150&height=150&seq=dentist-portrait&orientation=squarish",
                                alt: "Dr. Robert Mitchell",
                                className: "w-full h-full object-cover"
                            })
                        }), y.jsxs("div", {
                            children: [y.jsx("p", {
                                className: "font-bold text-gray-900",
                                children: "Dr. Robert Mitchell, DDS"
                            }), y.jsx("p", {
                                className: "text-sm text-gray-500",
                                children: "Board Certified Periodontist"
                            }), y.jsx("p", {
                                className: "text-sm text-teal-600",
                                children: "25+ Years Experience"
                            })]
                        })]
                    }), y.jsxs("a", {
                        href: "#products",
                        className: "inline-flex items-center space-x-2 px-8 py-4 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-700 transform hover:scale-105 transition-all duration-300 cursor-pointer",
                        children: [y.jsx("span", {
                            children: "Shop Now"
                        }), y.jsx("i", {
                            className: "ri-arrow-right-line"
                        })]
                    })]
                }), y.jsxs("div", {
                    className: "relative",
                    children: [y.jsx("div", {
                        className: "relative rounded-3xl overflow-hidden shadow-2xl",
                        children: y.jsx("img", {
                            src: "https://readdy.ai/api/search-image?query=modern%20dental%20clinic%20bright%20clean%20professional&width=600&height=500&seq=dental-office-v2&orientation=landscape",
                            alt: "Dr. Mitchell in his practice",
                            className: "w-full h-auto object-cover"
                        })
                    }), y.jsx("div", {
                        className: "absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 border border-gray-100",
                        children: y.jsxs("div", {
                            className: "flex items-center space-x-3",
                            children: [y.jsx("div", {
                                className: "w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center",
                                children: y.jsx("i", {
                                    className: "ri-award-fill text-teal-600 text-xl"
                                })
                            }), y.jsxs("div", {
                                children: [y.jsx("p", {
                                    className: "font-bold text-gray-900",
                                    children: "Board Certified"
                                }), y.jsx("p", {
                                    className: "text-sm text-gray-500",
                                    children: "American Dental Association"
                                })]
                            })]
                        })
                    }), y.jsxs("div", {
                        className: "absolute top-6 -right-6 bg-teal-600 text-white rounded-2xl shadow-xl p-4",
                        children: [y.jsx("p", {
                            className: "text-3xl font-bold",
                            children: "10,000+"
                        }), y.jsx("p", {
                            className: "text-sm text-teal-100",
                            children: "Patients Treated"
                        })]
                    })]
                })]
            })
        })
    })
}
function Pb() {
    return y.jsx("section", {
        className: "py-24 bg-gradient-to-br from-teal-600 to-teal-700",
        children: y.jsx("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-12",
            children: y.jsxs("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center",
                children: [y.jsxs("div", {
                    className: "relative",
                    children: [y.jsxs("div", {
                        className: "grid grid-cols-3 gap-4",
                        children: [y.jsx("div", {
                            className: "bg-white/10 backdrop-blur-sm rounded-3xl p-6 flex items-center justify-center",
                            children: y.jsx("img", {
                                src: "https://readdy.ai/api/search-image?query=white%20probiotic%20bottle%20transparent%20background%20clean%20product%20shot%20dental%20care&width=200&height=250&seq=bottle-1&orientation=portrait",
                                alt: "ProBiora Product",
                                className: "w-full h-auto drop-shadow-lg"
                            })
                        }), y.jsx("div", {
                            className: "bg-white/10 backdrop-blur-sm rounded-3xl p-6 flex items-center justify-center -mt-8",
                            children: y.jsx("img", {
                                src: "https://readdy.ai/api/search-image?query=white%20probiotic%20bottle%20teal%20label%20transparent%20background%20product%20shot&width=200&height=250&seq=bottle-2&orientation=portrait",
                                alt: "ProBiora Product",
                                className: "w-full h-auto drop-shadow-lg"
                            })
                        }), y.jsx("div", {
                            className: "bg-white/10 backdrop-blur-sm rounded-3xl p-6 flex items-center justify-center",
                            children: y.jsx("img", {
                                src: "https://readdy.ai/api/search-image?query=white%20probiotic%20bottle%20blue%20label%20transparent%20background%20product%20shot&width=200&height=250&seq=bottle-3&orientation=portrait",
                                alt: "ProBiora Product",
                                className: "w-full h-auto drop-shadow-lg"
                            })
                        })]
                    }), y.jsx("div", {
                        className: "mt-8 bg-white/10 backdrop-blur-sm rounded-3xl p-8",
                        children: y.jsxs("div", {
                            className: "flex items-center justify-around",
                            children: [y.jsxs("div", {
                                className: "text-center",
                                children: [y.jsx("div", {
                                    className: "w-20 h-20 bg-red-400/20 rounded-full flex items-center justify-center mb-3 mx-auto",
                                    children: y.jsx("i", {
                                        className: "ri-bug-fill text-red-300 text-3xl"
                                    })
                                }), y.jsx("p", {
                                    className: "text-white/80 text-sm",
                                    children: "Bad Bacteria"
                                })]
                            }), y.jsx("div", {
                                className: "text-white text-4xl",
                                children: y.jsx("i", {
                                    className: "ri-arrow-right-line"
                                })
                            }), y.jsxs("div", {
                                className: "text-center",
                                children: [y.jsx("div", {
                                    className: "w-20 h-20 bg-green-400/20 rounded-full flex items-center justify-center mb-3 mx-auto",
                                    children: y.jsx("i", {
                                        className: "ri-heart-fill text-green-300 text-3xl"
                                    })
                                }), y.jsx("p", {
                                    className: "text-white/80 text-sm",
                                    children: "Good Bacteria"
                                })]
                            })]
                        })
                    })]
                }), y.jsxs("div", {
                    className: "text-white",
                    children: [y.jsxs("div", {
                        className: "inline-flex items-center space-x-2 bg-white/20 rounded-full px-4 py-2 mb-6",
                        children: [y.jsx("i", {
                            className: "ri-lightbulb-fill text-yellow-300"
                        }), y.jsx("span", {
                            className: "text-sm font-medium",
                            children: "The ProBiora Difference"
                        })]
                    }), y.jsx("h2", {
                        className: "text-4xl md:text-5xl font-bold mb-6",
                        style: {
                            fontFamily: "Plus Jakarta Sans, sans-serif"
                        },
                        children: "Not All Probiotics Are Created Equal"
                    }), y.jsx("p", {
                        className: "text-lg text-white/90 mb-6 leading-relaxed",
                        children: "ProBiora is different from other probiotics because it's specifically designed for your mouth. While gut probiotics focus on digestive health, our oral probiotics target the unique environment of your oral cavity."
                    }), y.jsx("p", {
                        className: "text-white/80 mb-8 leading-relaxed",
                        children: "Our patented S. oralis, S. uberis, and S. rattus strains have been clinically proven to crowd out harmful bacteria, support healthy gums, and freshen breath naturally."
                    }), y.jsxs("div", {
                        className: "space-y-4 mb-8",
                        children: [y.jsxs("div", {
                            className: "flex items-center space-x-3",
                            children: [y.jsx("div", {
                                className: "w-8 h-8 bg-white/20 rounded-full flex items-center justify-center",
                                children: y.jsx("i", {
                                    className: "ri-check-line text-white"
                                })
                            }), y.jsx("p", {
                                className: "text-white/90",
                                children: "Specifically formulated for oral health"
                            })]
                        }), y.jsxs("div", {
                            className: "flex items-center space-x-3",
                            children: [y.jsx("div", {
                                className: "w-8 h-8 bg-white/20 rounded-full flex items-center justify-center",
                                children: y.jsx("i", {
                                    className: "ri-check-line text-white"
                                })
                            }), y.jsx("p", {
                                className: "text-white/90",
                                children: "Patented probiotic strains"
                            })]
                        }), y.jsxs("div", {
                            className: "flex items-center space-x-3",
                            children: [y.jsx("div", {
                                className: "w-8 h-8 bg-white/20 rounded-full flex items-center justify-center",
                                children: y.jsx("i", {
                                    className: "ri-check-line text-white"
                                })
                            }), y.jsx("p", {
                                className: "text-white/90",
                                children: "Clinically tested and proven effective"
                            })]
                        })]
                    }), y.jsxs("div", {
                        className: "flex flex-wrap gap-4",
                        children: [y.jsx("a", {
                            href: "#products",
                            className: "px-8 py-4 bg-white text-teal-600 rounded-full font-semibold hover:bg-teal-50 transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer",
                            children: "Learn More"
                        }), y.jsx("a", {
                            href: "#products",
                            className: "px-8 py-4 bg-transparent text-white border-2 border-white/50 rounded-full font-semibold hover:bg-white/10 transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer",
                            children: "Compare Products"
                        })]
                    })]
                })]
            })
        })
    })
}
function Ib() {
    const r = [{
        name: "Sarah Mitchell",
        location: "Los Angeles, CA",
        image: "https://readdy.ai/api/search-image?query=professional%20woman%20portrait%20natural%20smile%20white%20background%20bright%20lighting&width=150&height=150&seq=sarah-m&orientation=squarish",
        rating: 5,
        text: "I've been using ProBiora for 3 months now and the difference is incredible. My dentist even commented on how healthy my gums look!"
    }, {
        name: "Michael Chen",
        location: "Seattle, WA",
        image: "https://readdy.ai/api/search-image?query=professional%20asian%20man%20portrait%20confident%20smile%20white%20background%20bright%20lighting&width=150&height=150&seq=michael-c&orientation=squarish",
        rating: 5,
        text: "As someone who struggled with bad breath for years, ProBiora has been a game-changer. I finally feel confident in close conversations."
    }, {
        name: "Emily Rodriguez",
        location: "Austin, TX",
        image: "https://readdy.ai/api/search-image?query=professional%20hispanic%20woman%20portrait%20warm%20smile%20white%20background%20bright%20lighting&width=150&height=150&seq=emily-r&orientation=squarish",
        rating: 5,
        text: "My whole family uses ProBiora now - even my kids love the mint flavor! It's become an essential part of our bedtime routine."
    }, {
        name: "David Thompson",
        location: "Chicago, IL",
        image: "https://readdy.ai/api/search-image?query=professional%20mature%20man%20portrait%20warm%20smile%20white%20background%20bright%20lighting&width=150&height=150&seq=david-t&orientation=squarish",
        rating: 5,
        text: "After years of gum problems, my periodontist recommended ProBiora. Six months later, my gum health has improved dramatically."
    }]
      , a = s => {
        s.target.onerror = null,
        s.target.src = "https://via.placeholder.com/150?text=No+Image"
    }
    ;
    return y.jsx("section", {
        id: "testimonials",
        className: "py-24 bg-white",
        children: y.jsxs("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-12",
            children: [y.jsxs("div", {
                className: "text-center mb-16",
                children: [y.jsxs("h2", {
                    className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                    style: {
                        fontFamily: "Plus Jakarta Sans, sans-serif"
                    },
                    children: ["Healthy Mouths and ", y.jsx("span", {
                        className: "text-teal-600",
                        children: "Happy Customers"
                    })]
                }), y.jsx("p", {
                    className: "text-lg text-gray-600 max-w-2xl mx-auto",
                    children: "Join thousands of satisfied customers who have transformed their oral health with ProBiora"
                })]
            }), y.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                children: r.map( (s, o) => y.jsxs("div", {
                    className: "group bg-gradient-to-br from-teal-50/50 to-white p-8 rounded-3xl border border-gray-100 hover:border-teal-300 hover:shadow-xl transition-all duration-300",
                    children: [y.jsx("div", {
                        className: "flex items-center mb-4",
                        children: [...Array(s.rating)].map( (c, f) => y.jsx("i", {
                            className: "ri-star-fill text-yellow-400 text-lg"
                        }, f))
                    }), y.jsxs("p", {
                        className: "text-gray-700 leading-relaxed mb-6 text-lg",
                        children: ['"', s.text, '"']
                    }), y.jsxs("div", {
                        className: "flex items-center space-x-4",
                        children: [y.jsx("div", {
                            className: "w-14 h-14 rounded-full overflow-hidden border-2 border-teal-200",
                            children: y.jsx("img", {
                                src: s.image,
                                alt: s.name,
                                className: "w-full h-full object-cover",
                                onError: a
                            })
                        }), y.jsxs("div", {
                            children: [y.jsx("h4", {
                                className: "font-bold text-gray-900",
                                children: s.name
                            }), y.jsx("p", {
                                className: "text-sm text-gray-500",
                                children: s.location
                            })]
                        }), y.jsx("div", {
                            className: "ml-auto",
                            children: y.jsx("i", {
                                className: "ri-double-quotes-r text-4xl text-teal-200"
                            })
                        })]
                    })]
                }, o))
            }), y.jsxs("div", {
                className: "mt-16 grid grid-cols-2 md:grid-cols-4 gap-8",
                children: [y.jsxs("div", {
                    className: "text-center",
                    children: [y.jsx("p", {
                        className: "text-4xl font-bold text-teal-600 mb-2",
                        children: "50,000+"
                    }), y.jsx("p", {
                        className: "text-gray-600",
                        children: "Happy Customers"
                    })]
                }), y.jsxs("div", {
                    className: "text-center",
                    children: [y.jsx("p", {
                        className: "text-4xl font-bold text-teal-600 mb-2",
                        children: "4.9/5"
                    }), y.jsx("p", {
                        className: "text-gray-600",
                        children: "Average Rating"
                    })]
                }), y.jsxs("div", {
                    className: "text-center",
                    children: [y.jsx("p", {
                        className: "text-4xl font-bold text-teal-600 mb-2",
                        children: "98%"
                    }), y.jsx("p", {
                        className: "text-gray-600",
                        children: "Would Recommend"
                    })]
                }), y.jsxs("div", {
                    className: "text-center",
                    children: [y.jsx("p", {
                        className: "text-4xl font-bold text-teal-600 mb-2",
                        children: "30-Day"
                    }), y.jsx("p", {
                        className: "text-gray-600",
                        children: "Money Back Guarantee"
                    })]
                })]
            })]
        })
    })
}
function e1() {
    const [r,a] = H.useState("")
      , [s,o] = H.useState(!1)
      , c = async f => {
        if (f.preventDefault(),
        !!r.trim())
            try {
                await new Promise(d => setTimeout(d, 500)),
                o(!0),
                a("")
            } catch (d) {
                console.error("Subscription failed:", d)
            }
    }
    ;
    return y.jsxs("footer", {
        className: "bg-teal-600 text-white",
        children: [y.jsx("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-12 py-16",
            children: y.jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12",
                children: [y.jsxs("div", {
                    children: [y.jsxs("div", {
                        className: "flex items-center space-x-2 mb-6",
                        children: [y.jsx("div", {
                            className: "w-10 h-10 bg-white rounded-full flex items-center justify-center",
                            children: y.jsx("i", {
                                className: "ri-leaf-line text-teal-600 text-xl"
                            })
                        }), y.jsx("span", {
                            className: "text-2xl font-bold",
                            style: {
                                fontFamily: "Pacifico, cursive"
                            },
                            children: "ProBiora"
                        })]
                    }), y.jsx("p", {
                        className: "text-teal-100 leading-relaxed mb-6",
                        children: "Transform your oral health naturally with our clinically-proven probiotic formulas designed for the whole family."
                    }), y.jsxs("div", {
                        className: "flex items-center space-x-4",
                        children: [y.jsx("a", {
                            href: "#",
                            className: "w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer",
                            children: y.jsx("i", {
                                className: "ri-facebook-fill text-lg"
                            })
                        }), y.jsx("a", {
                            href: "#",
                            className: "w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer",
                            children: y.jsx("i", {
                                className: "ri-instagram-fill text-lg"
                            })
                        }), y.jsx("a", {
                            href: "#",
                            className: "w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer",
                            children: y.jsx("i", {
                                className: "ri-twitter-x-fill text-lg"
                            })
                        }), y.jsx("a", {
                            href: "#",
                            className: "w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer",
                            children: y.jsx("i", {
                                className: "ri-youtube-fill text-lg"
                            })
                        })]
                    })]
                }), y.jsxs("div", {
                    children: [y.jsx("h3", {
                        className: "font-bold text-lg mb-6",
                        children: "Quick Links"
                    }), y.jsxs("ul", {
                        className: "space-y-3",
                        children: [y.jsx("li", {
                            children: y.jsxs("a", {
                                href: "#products",
                                className: "text-teal-100 hover:text-white transition-colors cursor-pointer flex items-center space-x-2",
                                children: [y.jsx("i", {
                                    className: "ri-arrow-right-s-line"
                                }), y.jsx("span", {
                                    children: "Our Products"
                                })]
                            })
                        }), y.jsx("li", {
                            children: y.jsxs("a", {
                                href: "#benefits",
                                className: "text-teal-100 hover:text-white transition-colors cursor-pointer flex items-center space-x-2",
                                children: [y.jsx("i", {
                                    className: "ri-arrow-right-s-line"
                                }), y.jsx("span", {
                                    children: "Benefits"
                                })]
                            })
                        }), y.jsx("li", {
                            children: y.jsxs("a", {
                                href: "#how-it-works",
                                className: "text-teal-100 hover:text-white transition-colors cursor-pointer flex items-center space-x-2",
                                children: [y.jsx("i", {
                                    className: "ri-arrow-right-s-line"
                                }), y.jsx("span", {
                                    children: "How It Works"
                                })]
                            })
                        }), y.jsx("li", {
                            children: y.jsxs("a", {
                                href: "#testimonials",
                                className: "text-teal-100 hover:text-white transition-colors cursor-pointer flex items-center space-x-2",
                                children: [y.jsx("i", {
                                    className: "ri-arrow-right-s-line"
                                }), y.jsx("span", {
                                    children: "Reviews"
                                })]
                            })
                        }), y.jsx("li", {
                            children: y.jsxs("a", {
                                href: "#",
                                className: "text-teal-100 hover:text-white transition-colors cursor-pointer flex items-center space-x-2",
                                children: [y.jsx("i", {
                                    className: "ri-arrow-right-s-line"
                                }), y.jsx("span", {
                                    children: "About Us"
                                })]
                            })
                        })]
                    })]
                }), y.jsxs("div", {
                    children: [y.jsx("h3", {
                        className: "font-bold text-lg mb-6",
                        children: "Support"
                    }), y.jsxs("ul", {
                        className: "space-y-3",
                        children: [y.jsx("li", {
                            children: y.jsxs("a", {
                                href: "#",
                                className: "text-teal-100 hover:text-white transition-colors cursor-pointer flex items-center space-x-2",
                                children: [y.jsx("i", {
                                    className: "ri-arrow-right-s-line"
                                }), y.jsx("span", {
                                    children: "FAQ"
                                })]
                            })
                        }), y.jsx("li", {
                            children: y.jsxs("a", {
                                href: "#",
                                className: "text-teal-100 hover:text-white transition-colors cursor-pointer flex items-center space-x-2",
                                children: [y.jsx("i", {
                                    className: "ri-arrow-right-s-line"
                                }), y.jsx("span", {
                                    children: "Shipping Info"
                                })]
                            })
                        }), y.jsx("li", {
                            children: y.jsxs("a", {
                                href: "#",
                                className: "text-teal-100 hover:text-white transition-colors cursor-pointer flex items-center space-x-2",
                                children: [y.jsx("i", {
                                    className: "ri-arrow-right-s-line"
                                }), y.jsx("span", {
                                    children: "Returns & Refunds"
                                })]
                            })
                        }), y.jsx("li", {
                            children: y.jsxs("a", {
                                href: "#",
                                className: "text-teal-100 hover:text-white transition-colors cursor-pointer flex items-center space-x-2",
                                children: [y.jsx("i", {
                                    className: "ri-arrow-right-s-line"
                                }), y.jsx("span", {
                                    children: "Contact Us"
                                })]
                            })
                        }), y.jsx("li", {
                            children: y.jsxs("a", {
                                href: "#",
                                className: "text-teal-100 hover:text-white transition-colors cursor-pointer flex items-center space-x-2",
                                children: [y.jsx("i", {
                                    className: "ri-arrow-right-s-line"
                                }), y.jsx("span", {
                                    children: "Privacy Policy"
                                })]
                            })
                        })]
                    })]
                }), y.jsxs("div", {
                    children: [y.jsx("h3", {
                        className: "font-bold text-lg mb-6",
                        children: "Stay Updated"
                    }), y.jsx("p", {
                        className: "text-teal-100 mb-4 text-sm",
                        children: "Subscribe for oral health tips, exclusive offers, and new product announcements."
                    }), s ? y.jsxs("div", {
                        className: "bg-white/20 rounded-xl p-4 text-center",
                        children: [y.jsx("i", {
                            className: "ri-check-line text-2xl mb-2"
                        }), y.jsx("p", {
                            className: "font-medium",
                            children: "Thanks for subscribing!"
                        })]
                    }) : y.jsxs("form", {
                        onSubmit: c,
                        className: "space-y-3",
                        children: [y.jsx("input", {
                            type: "email",
                            value: r,
                            onChange: f => a(f.target.value),
                            placeholder: "Enter your email",
                            className: "w-full px-4 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white text-sm",
                            required: !0
                        }), y.jsx("button", {
                            type: "submit",
                            className: "w-full px-6 py-3 bg-white text-teal-600 rounded-full font-semibold hover:bg-teal-50 transition-colors whitespace-nowrap cursor-pointer",
                            children: "Subscribe"
                        })]
                    })]
                })]
            })
        }), y.jsx("div", {
            className: "border-t border-teal-500",
            children: y.jsx("div", {
                className: "max-w-7xl mx-auto px-6 lg:px-12 py-6",
                children: y.jsxs("div", {
                    className: "flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0",
                    children: [y.jsx("p", {
                        className: "text-teal-100 text-sm",
                        children: "© 2025 ProBiora. All rights reserved."
                    }), y.jsxs("div", {
                        className: "flex items-center space-x-6 text-sm",
                        children: [y.jsx("a", {
                            href: "#",
                            className: "text-teal-100 hover:text-white transition-colors cursor-pointer",
                            children: "Terms of Service"
                        }), y.jsx("a", {
                            href: "#",
                            className: "text-teal-100 hover:text-white transition-colors cursor-pointer",
                            children: "Privacy Policy"
                        }), y.jsx("a", {
                            // href: "https://readdy.ai/?ref=logo",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "text-teal-100 hover:text-white transition-colors cursor-pointer",
                            children: "Powered by kafiludddin"
                        })]
                    })]
                })
            })
        })]
    })
}
function t1() {
    return y.jsxs("div", {
        className: "min-h-screen bg-white",
        children: [y.jsx(Zb, {}), y.jsx(kb, {}), y.jsx(Kb, {}), y.jsx(Jb, {}), y.jsx($b, {}), y.jsx(Fb, {}), y.jsx(Wb, {}), y.jsx(Pb, {}), y.jsx(Ib, {}), y.jsx(e1, {})]
    })
}
const Qg = [{
    path: "/",
    element: y.jsx(t1, {})
}, {
    path: "*",
    element: y.jsx(Xb, {})
}]
  , n1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Qg
}, Symbol.toStringTag, {
    value: "Module"
}));
let Xg;
const l1 = new Promise(r => {
    Xg = r
}
);
function Zg() {
    const r = Wx(Qg)
      , a = Lg();
    return H.useEffect( () => {
        window.REACT_APP_NAVIGATE = a,
        Xg(window.REACT_APP_NAVIGATE)
    }
    ),
    r
}
const a1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    AppRoutes: Zg,
    navigatePromise: l1
}, Symbol.toStringTag, {
    value: "Module"
}));
function i1() {
    return y.jsx(kv, {
        i18n: et,
        children: y.jsx(Lb, {
            basename: "/preview/b4b20ff2-ebb8-4f4d-8d96-1630cf50a6ec/6382903",
            children: y.jsx(Zg, {})
        })
    })
}
mx.createRoot(document.getElementById("root")).render(y.jsx(H.StrictMode, {
    children: y.jsx(i1, {})
}));
//# sourceMappingURL=index-D411leHP.js.map
