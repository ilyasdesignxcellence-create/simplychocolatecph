(() => {
    var Ml = Object.create;
    var Kr = Object.defineProperty;
    var Rl = Object.getOwnPropertyDescriptor;
    var Ol = Object.getOwnPropertyNames;
    var _l = Object.getPrototypeOf,
        Ll = Object.prototype.hasOwnProperty;
    var u = (e, t) => () => (e && (t = e(e = 0)), t);
    var Hl = (e, t) => () => (t || e((t = {
            exports: {}
        }).exports, t), t.exports),
        W = (e, t) => {
            for (var o in t) Kr(e, o, {
                get: t[o],
                enumerable: !0
            })
        },
        Ul = (e, t, o, r) => {
            if (t && typeof t == "object" || typeof t == "function")
                for (let i of Ol(t)) !Ll.call(e, i) && i !== o && Kr(e, i, {
                    get: () => t[i],
                    enumerable: !(r = Rl(t, i)) || r.enumerable
                });
            return e
        };
    var Wl = (e, t, o) => (o = e != null ? Ml(_l(e)) : {}, Ul(t || !e || !e.__esModule ? Kr(o, "default", {
        value: e,
        enumerable: !0
    }) : o, e));
    var S = (e, t, o) => new Promise((r, i) => {
        var n = l => {
                try {
                    s(o.next(l))
                } catch (c) {
                    i(c)
                }
            },
            a = l => {
                try {
                    s(o.throw(l))
                } catch (c) {
                    i(c)
                }
            },
            s = l => l.done ? r(l.value) : Promise.resolve(l.value).then(n, a);
        s((o = o.apply(e, t)).next())
    });
    var za, $a = u(() => {
        za = "WebPixel::Render"
    });
    var Gr, Va = u(() => {
        $a();
        Gr = e => shopify.extend(za, e)
    });
    var Ya = u(() => {
        Va()
    });
    var ja = u(() => {
        Ya()
    });
    var te = u(() => {});
    var I, f = u(() => {
        te();
        I = (m => (m[m.Expire = 365] = "Expire", m[m.SessionExpire = 1] = "SessionExpire", m[m.CookieVersion = 2] = "CookieVersion", m[m.SessionTimeout = 30 * 6e4] = "SessionTimeout", m[m.CookieInterval = 1] = "CookieInterval", m[m.PingInterval = 1 * 6e4] = "PingInterval", m[m.PingTimeout = 5 * 6e4] = "PingTimeout", m[m.SummaryInterval = 100] = "SummaryInterval", m[m.ClickText = 25] = "ClickText", m[m.PayloadLimit = 128] = "PayloadLimit", m[m.PageLimit = 128] = "PageLimit", m[m.ShutdownLimit = 2 * 36e5] = "ShutdownLimit", m[m.RetryLimit = 1] = "RetryLimit", m[m.PlaybackBytesLimit = 10485760] = "PlaybackBytesLimit", m[m.CollectionLimit = 128] = "CollectionLimit", m[m.ClickPrecision = 32767] = "ClickPrecision", m[m.BoxPrecision = 100] = "BoxPrecision", m[m.ScriptErrorLimit = 5] = "ScriptErrorLimit", m[m.DimensionLimit = 256] = "DimensionLimit", m[m.WordLength = 5] = "WordLength", m[m.RestartDelay = 250] = "RestartDelay", m[m.CallStackDepth = 20] = "CallStackDepth", m[m.RatingScale = 100] = "RatingScale", m[m.ViewportIntersectionRatio = .05] = "ViewportIntersectionRatio", m[m.IntersectionRatio = .8] = "IntersectionRatio", m[m.MaxFirstPayloadBytes = 1048576] = "MaxFirstPayloadBytes", m[m.MegaByte = 1048576] = "MegaByte", m[m.UploadFactor = 3] = "UploadFactor", m[m.MinUploadDelay = 100] = "MinUploadDelay", m[m.MaxUploadDelay = 30 * 1e3] = "MaxUploadDelay", m[m.ExtractLimit = 1e4] = "ExtractLimit", m[m.ChecksumPrecision = 28] = "ChecksumPrecision", m[m.UploadTimeout = 15e3] = "UploadTimeout", m[m.LongTask = 30] = "LongTask", m))(I || {})
    });
    var zl, p, J = u(() => {
        te();
        zl = {
            projectId: null,
            delay: 1 * 1e3,
            lean: !1,
            lite: !1,
            track: !0,
            content: !0,
            drop: [],
            mask: [],
            unmask: [],
            regions: [],
            cookies: [],
            fraud: !0,
            checksum: [],
            report: null,
            upload: null,
            fallback: null,
            upgrade: null,
            action: null,
            dob: null,
            delayDom: !1,
            throttleDom: !0,
            conversions: !1,
            includeSubdomains: !0
        }, p = zl
    });
    var ue = u(() => {});

    function we(e, t, o, r = !1, i) {
        if (e) {
            if (t == "input" && (i === "checkbox" || i === "radio")) return e;
            switch (o) {
                case 0:
                    return e;
                case 1:
                    switch (t) {
                        case "*T":
                        case "value":
                        case "placeholder":
                        case "click":
                            return Fl(e);
                        case "input":
                        case "change":
                            return Xa(e)
                    }
                    return e;
                case 2:
                case 3:
                    switch (t) {
                        case "*T":
                        case "data-":
                            return r ? Fa(e) : Oo(e);
                        case "src":
                        case "srcset":
                        case "title":
                        case "alt":
                            return o === 3 ? "" : e;
                        case "value":
                        case "click":
                        case "input":
                        case "change":
                            return Xa(e);
                        case "placeholder":
                            return Oo(e)
                    }
                    break;
                case 4:
                    switch (t) {
                        case "*T":
                        case "data-":
                            return r ? Fa(e) : Oo(e);
                        case "value":
                        case "input":
                        case "click":
                        case "change":
                            return Array(5).join("\u2022");
                        case "checksum":
                            return ""
                    }
                    break;
                case 5:
                    switch (t) {
                        case "*T":
                        case "data-":
                            return $t(e, "\u25AA", "\u25AB");
                        case "value":
                        case "input":
                        case "click":
                        case "change":
                            return Array(5).join("\u2022");
                        case "checksum":
                        case "src":
                        case "srcset":
                        case "alt":
                        case "title":
                            return ""
                    }
                    break
            }
        }
        return e
    }

    function xt(e, t = !1, o = !1) {
        let r = e;
        if (t) r = "https://Electron";
        else {
            let i = p.drop;
            if (i && i.length > 0 && e && e.indexOf("?") > 0) {
                let [n, a] = e.split("?"), s = "*na*";
                r = n + "?" + a.split("&").map(l => i.some(c => l.indexOf(`${c}=`) === 0) ? `${l.split("=")[0]}=${s}` : l).join("&")
            }
        }
        return o && (r = r.substring(0, jl)), r
    }

    function Fa(e) {
        let t = e.trim();
        if (t.length > 0) {
            let o = t[0],
                r = e.indexOf(o),
                i = e.substr(0, r),
                n = e.substr(r + t.length);
            return `${i}${t.length.toString(36)}${n}`
        }
        return e
    }

    function Oo(e) {
        return e.replace(Yl, "\u2022")
    }

    function $t(e, t, o) {
        return Ka(), e && e.replace(qa, t).replace(Jr, o)
    }

    function Xa(e) {
        let t = (Math.floor(e.length / 5) + 1) * 5,
            o = "";
        for (let r = 0; r < t; r++) o += r > 0 && r % 5 === 0 ? " " : "\u2022";
        return o
    }

    function Ka() {
        if (Qr && Jr === null) try {
            Jr = new RegExp("\\p{N}", "gu"), qa = new RegExp("\\p{L}", "gu"), ei = new RegExp("\\p{Sc}", "gu")
        } catch (e) {
            Qr = !1
        }
    }

    function Fl(e) {
        let t = -1,
            o = 0,
            r = !1,
            i = !1,
            n = !1,
            a = null;
        Ka();
        for (let s = 0; s < e.length; s++) {
            let l = e.charCodeAt(s);
            if (r = r || l >= 48 && l <= 57, i = i || l === 64, n = l === 9 || l === 10 || l === 13 || l === 32, s === 0 || s === e.length - 1 || n) {
                if (r || i) {
                    a === null && (a = e.split(""));
                    let c = e.substring(t + 1, n ? s : s + 1);
                    Qr && ei !== null ? c = c.match(ei) ? c : $t(c, "\u25AA", "\u25AB") : c = Oo(c), a.splice(t + 1 - o, c.length, c), o += c.length - 1
                }
                n && (r = !1, i = !1, t = s)
            }
        }
        return a ? a.join("") : e
    }
    var Yl, jl, Qr, Jr, qa, ei, vt = u(() => {
        te();
        f();
        ue();
        J();
        Yl = /\S/gi, jl = 255, Qr = !0, Jr = null, qa = null, ei = null
    });

    function Uo() {
        Ho = performance.now() + performance.timeOrigin
    }

    function g(e = null) {
        if (e) return Math.max(Math.round(new Date(e).getTime() - Ho), 0);
        let t = performance.now(),
            o = performance.timeOrigin;
        return Math.max(Math.round(t + o - Ho), 0)
    }

    function oi() {
        Ho = 0
    }
    var Ho, N = u(() => {
        Ho = 0
    });
    var Xl, Vt, ri = u(() => {
        Xl = "0.8.8", Vt = Xl
    });

    function me(e, t = null) {
        let o = 0,
            r = 5381,
            i = r;
        for (let n = 0; n < e.length; n += 2) {
            let a = e.charCodeAt(n);
            if (r = (r << 5) + r ^ a, n + 1 < e.length) {
                let s = e.charCodeAt(n + 1);
                i = (i << 5) + i ^ s
            }
        }
        return o = Math.abs(r + i * 11579), (t ? o % Math.pow(2, t) : o).toString(36)
    }
    var St = u(() => {});
    var Je = {};
    W(Je, {
        activity: () => Bo,
        compute: () => ai,
        reset: () => Ft,
        start: () => ql,
        state: () => Wo,
        stop: () => Kl,
        track: () => xe,
        visibility: () => ii
    });

    function ql() {
        jt = !1, Ft()
    }

    function Ft() {
        jt && (Wo = {
            time: g(),
            event: 4,
            data: {
                visible: d.visible,
                docWidth: d.docWidth,
                docHeight: d.docHeight,
                screenWidth: d.screenWidth,
                screenHeight: d.screenHeight,
                scrollX: d.scrollX,
                scrollY: d.scrollY,
                pointerX: d.pointerX,
                pointerY: d.pointerY,
                activityTime: d.activityTime,
                scrollTime: d.scrollTime,
                pointerTime: d.pointerTime,
                moveX: d.moveX,
                moveY: d.moveY,
                moveTime: d.moveTime,
                downX: d.downX,
                downY: d.downY,
                downTime: d.downTime,
                upX: d.upX,
                upY: d.upY,
                upTime: d.upTime,
                pointerPrevX: d.pointerPrevX,
                pointerPrevY: d.pointerPrevY,
                pointerPrevTime: d.pointerPrevTime
            }
        }), d = d || {
            visible: 1,
            docWidth: 0,
            docHeight: 0,
            screenWidth: 0,
            screenHeight: 0,
            scrollX: 0,
            scrollY: 0,
            pointerX: 0,
            pointerY: 0,
            activityTime: 0,
            scrollTime: 0,
            pointerTime: void 0,
            moveX: void 0,
            moveY: void 0,
            moveTime: void 0,
            downX: void 0,
            downY: void 0,
            downTime: void 0,
            upX: void 0,
            upY: void 0,
            upTime: void 0,
            pointerPrevX: void 0,
            pointerPrevY: void 0,
            pointerPrevTime: void 0
        }
    }

    function xe(e, t, o, r) {
        switch (e) {
            case 8:
                d.docWidth = t, d.docHeight = o;
                break;
            case 11:
                d.screenWidth = t, d.screenHeight = o;
                break;
            case 10:
                d.scrollX = t, d.scrollY = o, d.scrollTime = r;
                break;
            case 12:
                d.moveX = t, d.moveY = o, d.moveTime = r, d.pointerPrevX = d.pointerX, d.pointerPrevY = d.pointerY, d.pointerPrevTime = d.pointerTime, d.pointerX = t, d.pointerY = o, d.pointerTime = r;
                break;
            default:
                d.pointerPrevX = d.pointerX, d.pointerPrevY = d.pointerY, d.pointerPrevTime = d.pointerTime, d.pointerX = t, d.pointerY = o, d.pointerTime = r;
                break
        }
        jt = !0
    }

    function Bo(e) {
        d.activityTime = e
    }

    function ii(e, t) {
        d.visible = t === "visible" ? 1 : 0, d.visible || Bo(e), jt = !0
    }

    function ai() {
        jt && T(4)
    }

    function Kl() {
        Ft()
    }
    var Wo, d, jt, Tt = u(() => {
        f();
        N();
        X();
        Wo = null, d = null, jt = !1
    });

    function Xt(e, t) {
        ce() && e && typeof e === "string" && e.length < 255 && (t && typeof t === "string" && t.length < 255 ? Dt = {
            key: e,
            value: t
        } : Dt = {
            value: e
        }, T(24))
    }
    var Dt, zo = u(() => {
        f();
        et();
        X();
        Dt = null
    });

    function Qa() {
        q = {}, K = {}, oe(5)
    }

    function Ja() {
        q = {}, K = {}
    }

    function oe(e) {
        e in q || (q[e] = 0), e in K || (K[e] = 0), q[e]++, K[e]++
    }

    function de(e, t) {
        t !== null && (e in q || (q[e] = 0), e in K || (K[e] = 0), q[e] += t, K[e] += t)
    }

    function j(e, t) {
        t !== null && isNaN(t) === !1 && (e in q || (q[e] = 0), (t > q[e] || q[e] === 0) && (K[e] = t, q[e] = t))
    }

    function en() {
        T(0)
    }

    function tn() {
        K = {}
    }
    var q, K, ve = u(() => {
        f();
        X();
        q = null, K = null
    });

    function O(e) {
        return function() {
            let t = performance.now();
            try {
                e.apply(this, arguments)
            } catch (r) {
                throw $o(r)
            }
            let o = performance.now() - t;
            de(4, o), o > 30 && (oe(7), j(6, o), F(9, 0, `${e.dn||e.name}-${o}`))
        }
    }
    var Ae = u(() => {
        f();
        Vo();
        ve();
        Se()
    });

    function V(e, t, o) {
        return globalThis.setTimeout(O(e), t, o)
    }

    function _(e) {
        return globalThis.clearTimeout(e)
    }
    var Re = u(() => {
        Ae()
    });

    function on(e) {
        return S(this, null, function*() {
            try {
                if (Gl) {
                    let o, t = new ReadableStream({
                        start(r) {
                            return S(this, null, function*() {
                                r.enqueue(e), r.close()
                            })
                        }
                    }).pipeThrough(new TextEncoderStream).pipeThrough(new window.CompressionStream("gzip"));
                    return new Uint8Array(yield Zl(t))
                }
            } catch (t) {}
            return null
        })
    }

    function Zl(e) {
        return S(this, null, function*() {
            let t = e.getReader(),
                o = [],
                r = !1,
                i = [];
            for (; !r;) {
                if ({
                        done: r,
                        value: i
                    } = yield t.read(), r) return o;
                o.push(...i)
            }
            return o
        })
    }
    var Gl, rn = u(() => {
        f();
        Gl = !1
    });
    var Jt = {};
    W(Jt, {
        data: () => Qt,
        reset: () => ni,
        start: () => Ql,
        stop: () => Jl
    });

    function Ql() {
        jo = I.PingInterval, Yo = 0
    }

    function ni() {
        Zt && _(Zt), Zt = V(an, jo), Yo = g()
    }

    function an() {
        Qt = {
            gap: g() - Yo
        }, T(25), Qt.gap < I.PingTimeout ? Zt = V(an, jo) : nn()
    }

    function Jl() {
        _(Zt), Yo = 0, jo = 0
    }
    var Qt, Yo, jo, Zt, Fo = u(() => {
        f();
        et();
        N();
        Re();
        X();
        Yo = 0, jo = 0, Zt = null
    });
    var eo = {};
    W(eo, {
        compute: () => li,
        data: () => re,
        reset: () => pi,
        start: () => ep,
        stop: () => tp,
        track: () => si
    });

    function ep() {
        re = {}
    }

    function tp() {
        re = {}
    }

    function si(e, t) {
        if (!(e in re)) re[e] = [
            [t, 0]
        ];
        else {
            let o = re[e],
                r = o[o.length - 1];
            t - r[0] > 100 ? re[e].push([t, 0]) : r[1] = t - r[0]
        }
    }

    function li() {
        T(36)
    }

    function pi() {
        re = {}
    }
    var re, Xo = u(() => {
        f();
        X();
        re = null
    });

    function mi() {
        qo = {}, Ko = [], to = null, sn = null
    }

    function B(o) {
        return S(this, arguments, function*(e, t = 0) {
            for (let i of Ko)
                if (i.task === e) return;
            let r = new Promise(i => {
                let n = t === 1 ? "unshift" : "push";
                Ko[n]({
                    task: e,
                    resolve: i,
                    id: Te()
                })
            });
            return to === null && sn === null && ui(), r
        })
    }

    function ui() {
        let e = Ko.shift();
        e && (to = e, e.task().then(() => {
            e.id === Te() && (e.resolve(), to = null, ui())
        }).catch(t => {
            e.id === Te() && (t && F(0, 1, t.name, t.message, t.stack), to = null, ui())
        }))
    }

    function Go(e) {
        qo[ln(e)] = {
            start: performance.now(),
            calls: 0,
            yield: 30
        }
    }

    function Zo(e) {
        let t = performance.now(),
            o = ln(e),
            r = t - qo[o].start;
        de(e.cost, r), oe(5), qo[o].calls > 0 && de(4, r)
    }

    function ln(e) {
        return `${e.id}.${e.cost}`
    }
    var qo, Ko, to, sn, G = u(() => {
        te();
        f();
        ie();
        ve();
        Se();
        qo = {}, Ko = [], to = null, sn = null
    });
    var ot, _e = u(() => {
        te();
        ot = (n => (n[n.LookAhead = 500] = "LookAhead", n[n.InputLookAhead = 1e3] = "InputLookAhead", n[n.Distance = 20] = "Distance", n[n.Interval = 25] = "Interval", n[n.TimelineSpan = 2 * 1e3] = "TimelineSpan", n))(ot || {})
    });
    var L = u(() => {});

    function pn() {
        ci = []
    }

    function Jo(e, t, o) {
        p.fraud && e !== null && o && o.length >= 5 && (Le = {
            id: e,
            target: t,
            checksum: me(o, 28)
        }, ci.indexOf(Le.checksum) < 0 && (ci.push(Le.checksum), tr(41)))
    }
    var ci, Le, oo = u(() => {
        f();
        J();
        St();
        di();
        ci = []
    });

    function un(e) {
        let t = [],
            o = {},
            r = 0,
            i = null;
        for (let n = 0; n < e.length; n++)
            if (typeof e[n] === "string") {
                let a = e[n],
                    s = o[a] || -1;
                s >= 0 ? i ? i.push(s) : (i = [s], t.push(i), r++) : (i = null, t.push(a), o[a] = r++)
            } else i = null, t.push(e[n]), r++;
        return t
    }
    var mn = u(() => {
        f()
    });
    var De, ro = u(() => {
        De = class {
            constructor(t, o = null) {
                this._childNodes = [];
                this._previousSibling = null;
                this._nextSibling = null;
                this._internalNode = t, this._parentNode = o
            }
            updateInternalNode(t) {
                this._internalNode = t
            }
            get serializationId() {
                return this._internalNode.serializationId
            }
            get nodeType() {
                return this._internalNode.nodeType
            }
            get tagName() {
                return this._internalNode.tagName
            }
            get textContent() {
                return this._internalNode.textContent.trim()
            }
            get attributes() {
                let t = {};
                return this._internalNode.attributes == null || Object.entries(this._internalNode.attributes).forEach(([o, r]) => {
                    o != null && r != null && (t[o.toString()] = r.toString())
                }), t
            }
            get childNodes() {
                return this._childNodes
            }
            get children() {
                var t;
                return (t = this._childNodes) == null ? void 0 : t.filter(o => o.nodeType === 1)
            }
            set previousSibling(t) {
                this._previousSibling = t
            }
            get previousSibling() {
                return this._previousSibling
            }
            set nextSibling(t) {
                this._nextSibling = t
            }
            get nextSibling() {
                return this._nextSibling
            }
            get parentNode() {
                return this._parentNode
            }
            set parentNode(t) {
                this._parentNode = t
            }
            get parentElement() {
                var t;
                return ((t = this._parentNode) == null ? void 0 : t.nodeType) === 1 ? this._parentNode : null
            }
            get ownerDocument() {
                var t;
                return ((t = this._parentNode) == null ? void 0 : t.nodeType) === 9 ? this._parentNode : this.parentElement.ownerDocument
            }
            hasAttribute(t) {
                return this.attributes && t in this.attributes
            }
            getAttribute(t) {
                return this.hasAttribute(t) ? this.attributes[t] : null
            }
            querySelector(t) {
                return t = t.trim().toLowerCase(), this.findSingle(o => o.matchSelectorSegment(t))
            }
            querySelectorAll(t) {
                return t = t.trim().toLowerCase(), this.findAll(o => o.matchSelectorSegment(t))
            }
            matchSelectorSegment(t) {
                var o, r, i, n, a;
                return t === "*" ? !0 : t.startsWith("#") ? ((r = (o = this.attributes) == null ? void 0 : o.id) == null ? void 0 : r.toLowerCase()) === t.substring(1) : t.startsWith(".") ? (n = (i = this.attributes) == null ? void 0 : i.class) == null ? void 0 : n.includes(t.substring(1)) : ((a = this.tagName) == null ? void 0 : a.toLowerCase()) === t
            }
            findSingle(t) {
                let o = [this];
                for (; o.length > 0;) {
                    let r = o.shift();
                    if (t(r)) return r;
                    o.push(...r.childNodes)
                }
                return null
            }
            findAll(t) {
                let o = [],
                    r = [this];
                for (; r.length > 0;) {
                    let i = r.shift();
                    t(i) && o.push(i), r.push(...i.childNodes)
                }
                return o
            }
            traverse(t) {
                let o = [this];
                for (; o.length > 0;) {
                    let r = o.shift();
                    t(r), o.push(...r.childNodes)
                }
            }
            toHTML(t = 0) {
                let o = " ".repeat(t);
                if (this.nodeType === 3) return `${o}${this.textContent}`;
                let r = "";
                r = `${o}<${this.tagName}
`;
                for (let [i, n] of Object.entries(this.attributes)) r += `${o}  ${i}="${n.trim()}"
`;
                return r += `${o}  shopify-serialization-id="${this.serializationId}"
`, r += `${o}>
`, this.childNodes.forEach(i => {
                    r += i.toHTML(t + 2), r += `
`
                }), r += `${o}</${this.tagName}>`, r
            }
            printHTML() {
                console.log(this.toHTML())
            }
        }
    });
    var or, rr, fi = u(() => {
        ro();
        or = class extends De {
            constructor(t, o) {
                super(o, null), this._internalDocument = t
            }
            get title() {
                return this._internalDocument.title
            }
            get referrer() {
                return this._internalDocument.referrer
            }
            get characterSet() {
                return this._internalDocument.characterSet
            }
            get location() {
                return this._internalDocument.location
            }
            get ownerDocument() {
                return null
            }
            get doctype() {
                return this.findSingle(t => t.nodeType === 10)
            }
            get documentElement() {
                return this.findSingle(t => t.tagName === "HTML")
            }
            get body() {
                return this.findSingle(t => t.tagName === "BODY")
            }
            getElementById(t) {
                return this.findSingle(o => {
                    var r;
                    return ((r = o.attributes) == null ? void 0 : r.id) === t
                })
            }
            getElementsByTagName(t) {
                return this.findAll(o => o.tagName === t)
            }
            getElementsByClassName(t) {
                return this.findAll(o => {
                    var r, i;
                    return (i = (r = o.attributes) == null ? void 0 : r.class) == null ? void 0 : i.includes(t)
                })
            }
        }, rr = class extends De {
            constructor(t, o = null) {
                super(t, o)
            }
            get name() {
                return this.getAttribute("name")
            }
            get publicId() {
                return this.getAttribute("publicId")
            }
            get systemId() {
                return this.getAttribute("systemId")
            }
        }
    });
    var rt, ar, nr, sr, gi = u(() => {
        ro();
        rt = class extends De {
            constructor(t, o = null) {
                super(t, o)
            }
            get id() {
                var t;
                return (t = this.getAttribute("id")) != null ? t : ""
            }
            get className() {
                var t;
                return (t = this.getAttribute("class")) != null ? t : ""
            }
            get namespaceURI() {
                var o, r;
                let t = this.getAttribute("xmlns");
                return t || (this.tagName === "svg" ? "http://www.w3.org/2000/svg" : (r = (o = this.parentElement) == null ? void 0 : o.namespaceURI) != null ? r : "http://www.w3.org/1999/xhtml")
            }
            get clientWidth() {
                return Math.floor(this._internalNode.clientRect.width)
            }
            get clientHeight() {
                return Math.floor(this._internalNode.clientRect.height)
            }
            get scrollWidth() {
                return Math.floor(this._internalNode.scroll.width)
            }
            get scrollHeight() {
                return Math.floor(this._internalNode.scroll.height)
            }
            get offsetWidth() {
                return Math.floor(this._internalNode.clientRect.width)
            }
            get offsetHeight() {
                return Math.floor(this._internalNode.clientRect.width)
            }
            get innerHTML() {
                return this.childNodes.map(t => t.toHTML()).join(`
`)
            }
            get outerHTML() {
                return this.toHTML()
            }
        }, ar = class extends rt {
            constructor(t, o = null) {
                super(t, o)
            }
            get textContent() {
                return this.childNodes.map(t => t.textContent).join(`\r
`)
            }
            get dataset() {
                let t = {};
                return Object.entries(this.attributes).forEach(([o, r]) => {
                    if (o.startsWith("data-")) {
                        let i = o.substring(5);
                        t[i] = r
                    }
                }), t
            }
        }, nr = class extends rt {
            constructor(t, o = null) {
                super(t, o)
            }
            get type() {
                let t = this.getAttribute("type");
                if (t && t !== "") return t;
                switch (this.tagName) {
                    case "INPUT":
                    case "TEXTAREA":
                        return "text";
                    case "SELECT":
                        return "select-one"
                }
                return null
            }
            get value() {
                return this.getAttribute("value")
            }
            get placeholder() {
                return this.getAttribute("placeholder")
            }
            get checked() {
                return this._internalNode.checked === !0
            }
        }, sr = class extends rt {
            constructor(t, o = null) {
                super(t, o)
            }
            get src() {
                return this.getAttribute("src")
            }
            get srcset() {
                return this.getAttribute("srcset")
            }
            get alt() {
                return this.getAttribute("alt")
            }
            get width() {
                return parseFloat(this.getAttribute("width"))
            }
            get height() {
                return parseFloat(this.getAttribute("height"))
            }
            get sizes() {
                return this.getAttribute("sizes")
            }
            get loading() {
                return this.getAttribute("loading")
            }
        }
    });

    function cn(e) {
        return S(this, null, function*() {
            ne = !0, ae = e, fe = e.init.context.window, kt = e.init.context.window.screen, se = e.init.context.window.location, w = yield op()
        })
    }

    function dn() {
        ne = !0
    }

    function fn() {
        ne = !1
    }

    function op() {
        return new Promise(e => {
            ae.analytics.subscribe("advanced_dom_available", t => {
                e(bi(t.data.root))
            })
        })
    }

    function bi(e, t = null) {
        let o = rp(e.node, t);
        He.set(e.node.serializationId, o), e.children.forEach(r => {
            o.childNodes.push(bi(r, o))
        });
        for (let r = 1; r < o.childNodes.length; r++) o.childNodes[r - 1].nextSibling = o.childNodes[r], o.childNodes[r].previousSibling = o.childNodes[r - 1];
        return o
    }

    function rp(e, t) {
        if (e.nodeType === 9) return new or(ae.init.context.document, e);
        if (e.nodeType === 10) return new rr(e, t);
        if (e.nodeType === 1) switch (e.tagName) {
            case "STYLE":
                return new ar(e, t);
            case "INPUT":
            case "TEXTAREA":
            case "SELECT":
                return new nr(e, t);
            case "IMG":
                return new sr(e, t);
            default:
                return new rt(e, t)
        }
        return new De(e, t)
    }

    function ip(e, t) {
        for (let o = 0; o < e.length; o++) {
            if (He.has(e[o].node.serializationId)) continue;
            let r = He.get(e[o].parentSerializationId);
            if (r == null) {
                console.error("addDomNodes :: Parent not found in map:", e[o]);
                continue
            }
            let i = bi(e[o], r),
                n = He.get(e[o].prevSiblingSerializationId),
                a = n == null ? void 0 : n.nextSibling,
                s = r.childNodes.indexOf(n);
            s === -1 ? r.childNodes.push(i) : r.childNodes.splice(s + 1, 0, i), i.previousSibling = n, i.nextSibling = a, n && (n.nextSibling = i), a && (a.previousSibling = i), t.addedNodes.push(i)
        }
    }

    function ap(e, t) {
        for (let o = 0; o < e.length; o++) {
            let r = He.get(e[o].serializationId);
            if (r == null) continue;
            let i = r.parentNode;
            if (i == null) {
                console.error("removeDomNodes :: Node has no parent:", e[o]);
                continue
            }
            sp(r);
            let n = r.previousSibling,
                a = r.nextSibling,
                s = i.childNodes.indexOf(r);
            r.parentNode = null, s > -1 ? i.childNodes.splice(s, 1) : console.error("removeDomNodes :: Node not found in parent children list:", e[o]), n && (n.nextSibling = a), a && (a.previousSibling = n), t.removedNodes.push(r)
        }
    }

    function np(e, t) {
        for (let o = 0; o < e.length; o++) {
            let r = He.get(e[o].serializationId);
            if (r == null) {
                console.error("modifyDomNodes :: Node not found in map:", e[o]);
                continue
            }
            r.updateInternalNode(e[o]), t.modifiedNodes.push(r)
        }
    }

    function sp(e) {
        let t = [e];
        for (; t.length > 0;) {
            let o = t.shift();
            He.delete(o.serializationId), t.push(...o.childNodes)
        }
    }

    function gn(e) {
        ae.analytics.subscribe("advanced_dom_changed", t => {
            if (!ne) return;
            let o = new hi;
            ip(t.data.addedFragments, o), ap(t.data.removedNodes, o), np(t.data.modifiedNodes, o), o.length > 0 && e(o)
        })
    }

    function hn(e = null) {
        ae.analytics.subscribe("advanced_dom_window_resized", t => {
            ne && (fe = globalThis.window = t.context.window, kt = t.context.window.screen, se = t.context.window.location, e())
        })
    }

    function bn(e) {
        ae.analytics.subscribe("advanced_dom_mouse_moved", t => {
            ne && e(t)
        })
    }

    function yn(e) {
        ae.analytics.subscribe("advanced_dom_clicked", t => {
            ne && e(t)
        })
    }

    function xn(e) {
        ae.analytics.subscribe("advanced_dom_scrolled", t => {
            ne && e(t)
        })
    }

    function lr(e) {
        ae.analytics.subscribe("advanced_dom_input_changed", t => {
            if (!ne) return;
            let o = He.get(t.data.node.serializationId);
            if (o == null) {
                console.error("observeInputChange :: Node not found in map:", t.data.node);
                return
            }
            o.updateInternalNode(t.data.node), e(t)
        })
    }

    function vn(e) {
        ae.analytics.subscribe("advanced_dom_form_submitted", t => {
            ne && e(t)
        })
    }

    function Sn(e) {
        ae.analytics.subscribe("advanced_dom_clipboard", t => {
            ne && e(t)
        })
    }
    var ae, He, ne, w, fe, kt, se, hi, yi = u(() => {
        fi();
        gi();
        ro();
        fi();
        gi();
        ro();
        ae = null, He = new Map, ne = !0, w = null, fe = null;
        hi = class {
            constructor() {
                this.addedNodes = [];
                this.removedNodes = [];
                this.modifiedNodes = []
            }
            get length() {
                return this.addedNodes.length + this.removedNodes.length + this.modifiedNodes.length
            }
        }
    });

    function pr(o) {
        return S(this, arguments, function*(e, t = []) {
            io = e.browser, Tn = e.init.context.window, Dn = e.init.context.navigator, yield pp("_cltk"), yield xi("_clsk"), yield xi("_clck");
            for (let r of t) yield xi(r)
        })
    }

    function kn(e, t) {
        io.sessionStorage.setItem(e, t), vi[e] = t
    }

    function Nn(e) {
        return vi[e]
    }

    function pp(e) {
        return S(this, null, function*() {
            let t = yield io.sessionStorage.getItem(e);
            vi[e] = t
        })
    }

    function En(e, t, o) {
        if (!Dn.cookieEnabled) return;
        let r = mp(t),
            i = new Date;
        i.setDate(i.getDate() + o);
        let n = i ? "expires=" + i.toUTCString() : "",
            a = "domain=." + Tn.location.hostname,
            s = `${e}=${r};${n};path=/;${a}`;
        io.cookie.set(s), Si[e] = t
    }

    function In(e) {
        return Si[e]
    }

    function xi(e) {
        return S(this, null, function*() {
            let t = yield io.cookie.get(e), o = up(t);
            Si[e] = o
        })
    }

    function up(e) {
        if (e) try {
            let t = decodeURIComponent(e);
            for (; t !== e;) e = t, t = decodeURIComponent(e);
            return t
        } catch (t) {
            return e
        }
        return null
    }

    function mp(e) {
        return encodeURIComponent(e)
    }
    var io, Tn, Dn, vi, Si, ur = u(() => {
        f();
        vi = {}, Si = {}
    });

    function wn(e, t) {
        return S(this, null, function*() {
            yield cn(e), yield pr(e, t.cookies), Ue = e.init.context.navigator, globalThis.window = fe, globalThis.document = w, globalThis.navigator = Ue
        })
    }
    var Ue, P = u(() => {
        yi();
        ur();
        yi();
        ur()
    });

    function Cn() {
        it = null
    }

    function An() {
        Cn(), Nt()
    }

    function Nt() {
        Nt.dn = 19;
        let e = w.body,
            t = w.documentElement,
            o = e ? e.clientWidth : null,
            r = e ? e.scrollWidth : null,
            i = e ? e.offsetWidth : null,
            n = t ? t.clientWidth : null,
            a = t ? t.scrollWidth : null,
            s = t ? t.offsetWidth : null,
            l = Math.max(o, r, i, n, a, s),
            c = e ? e.clientHeight : null,
            b = e ? e.scrollHeight : null,
            v = e ? e.offsetHeight : null,
            E = t ? t.clientHeight : null,
            A = t ? t.scrollHeight : null,
            M = t ? t.offsetHeight : null,
            U = Math.max(c, b, v, E, A, M);
        (it === null || l !== it.width || U !== it.height) && l !== null && U !== null && (it = {
            width: l,
            height: U
        }, We(8))
    }

    function Mn() {
        Cn()
    }
    var it, ao = u(() => {
        f();
        L();
        no();
        P()
    });

    function We(e, t = null) {
        var i;
        let o = t || g(),
            r = [o, e];
        switch (e) {
            case 8:
                let n = it;
                r.push(n.width), r.push(n.height), xe(e, n.width, n.height), x(r);
                break;
            case 7:
                for (let s of Et) r = [s.time, 7], r.push(s.data.id), r.push(s.data.interaction), r.push(s.data.visibility), r.push(s.data.name), x(r, !1);
                cr();
                break;
            case 5:
            case 6:
                let a = Ti();
                if (a.length > 0) {
                    for (let s of a) {
                        let l = s.data,
                            c = s.metadata.active,
                            b = s.metadata.suspend,
                            v = s.metadata.privacy,
                            E = cp(s),
                            A = c ? ["tag", "attributes", "value"] : ["tag"];
                        for (let M of A)
                            if (l[M] || l[M] === "") switch (M) {
                                case "tag":
                                    let U = (i = s.metadata) == null ? void 0 : i.size,
                                        Y = E ? -1 : 1;
                                    r.push(s.id * Y), s.parent && c && (r.push(s.parent), s.previous && r.push(s.previous)), r.push(b ? "*M" : l[M]), U && U.length === 2 && r.push(`#${Rn(U[0])}.${Rn(U[1])}`);
                                    break;
                                case "attributes":
                                    for (let ee in l[M]) l[M][ee] !== void 0 && r.push(dp(ee, l[M][ee], v));
                                    break;
                                case "value":
                                    Jo(s.metadata.fraud, s.id, l[M]), r.push(we(l[M], l.tag, v, E));
                                    break
                            }
                    }
                    e === 6 && Bo(o), x(un(r), !p.lean)
                }
                break
        }
    }

    function cp(e) {
        let t = e.metadata.privacy;
        return e.data.tag === "*T" && !(t === 0 || t === 1)
    }

    function Rn(e) {
        return e.toString(36)
    }

    function dp(e, t, o) {
        return `${e}=${we(t,e.indexOf("data-")===0?"data-":e,o)}`
    }
    var no = u(() => {
        te();
        f();
        ue();
        J();
        vt();
        N();
        Tt();
        mn();
        nt();
        oo();
        ao();
        he();
        Be()
    });

    function _n() {
        cr(), st = new WeakMap, ze = {}, so = []
    }

    function Di(e, t) {
        st.has(e.serializationId) === !1 && st.set(e.serializationId, t)
    }

    function ki(e) {
        return st && st.has(e.serializationId)
    }

    function Ln(e, t) {
        let o = $e(e),
            r = e in ze ? ze[e] : {
                id: e,
                visibility: 0,
                interaction: 16,
                name: st.get(o.serializationId)
            },
            i = 16;
        switch (t) {
            case 9:
                i = 20;
                break;
            case 27:
                i = 30;
                break
        }
        fp(o, r, i, r.visibility)
    }

    function lt() {
        lt.dn = 24;
        let e = [];
        for (let t of so) {
            let o = ke(t.node);
            o ? (t.state.data.id = o, ze[o] = t.state.data, Et.push(t.state)) : e.push(t)
        }
        so = e, Et.length > 0 && We(7)
    }

    function fp(e, t, o, r) {
        let i = o > t.interaction || r > t.visibility;
        t.interaction = o > t.interaction ? o : t.interaction, t.visibility = r > t.visibility ? r : t.visibility, t.id ? (t.id in ze && i || !(t.id in ze)) && (ze[t.id] = t, Et.push(On(t))) : so.push({
            node: e,
            state: On(t)
        })
    }

    function On(e) {
        return {
            time: g(),
            data: {
                id: e.id,
                interaction: e.interaction,
                visibility: e.visibility,
                name: e.name
            }
        }
    }

    function cr() {
        Et = []
    }

    function Hn() {
        cr(), st = null, ze = {}, so = []
    }
    var Et, st, ze, so, Be = u(() => {
        f();
        ue();
        L();
        N();
        he();
        no();
        Et = [], st = null, ze = {}, so = []
    });

    function Wn() {
        It = {}
    }

    function Ni(e, t) {
        let o = e.attributes,
            r = e.prefix ? e.prefix[t] : null,
            i = t === 0 ? `~${e.position-1}` : `:nth-of-type(${e.position})`;
        switch (e.tag) {
            case "STYLE":
            case "TITLE":
            case "LINK":
            case "META":
            case "*T":
            case "*D":
                return "";
            case "HTML":
                return "HTML";
            default:
                if (r === null) return "";
                r = `${r}>`, e.tag = e.tag.indexOf("svg:") === 0 ? e.tag.substr("svg:".length) : e.tag;
                let n = `${r}${e.tag}${i}`,
                    a = "id" in o && o.id.length > 0 ? o.id : null,
                    s = e.tag !== "BODY" && "class" in o && o.class.length > 0 ? o.class.trim().split(/\s+/).filter(l => Un(l)).join(".") : null;
                if (s && s.length > 0)
                    if (t === 0) {
                        let l = `${yp(r)}${e.tag}.${s}`;
                        l in It || (It[l] = []), It[l].indexOf(e.id) < 0 && It[l].push(e.id), n = `${l}~${It[l].indexOf(e.id)}`
                    } else n = `${r}${e.tag}.${s}${i}`;
                return n = a && Un(a) ? `${bp(r)}#${a}` : n, n
        }
    }

    function bp(e) {
        let t = e.lastIndexOf("*S"),
            o = e.lastIndexOf("iframe:HTML"),
            r = Math.max(t, o);
        return r < 0 ? "" : e.substring(0, e.indexOf(">", r) + 1)
    }

    function yp(e) {
        let t = e.split(">");
        for (let o = 0; o < t.length; o++) {
            let r = t[o].indexOf("~"),
                i = t[o].indexOf(".");
            t[o] = t[o].substring(0, i > 0 ? i : r > 0 ? r : t[o].length)
        }
        return t.join(">")
    }

    function Un(e) {
        if (!e || hp.some(t => e.toLowerCase().indexOf(t) >= 0)) return !1;
        for (let t = 0; t < e.length; t++) {
            let o = e.charCodeAt(t);
            if (o >= 48 && o <= 57) return !1
        }
        return !0
    }
    var hp, It, Bn = u(() => {
        f();
        ue();
        hp = "load,active,fixed,visible,focus,show,collaps,animat".split(","), It = {}
    });
    var Z = {};
    W(Z, {
        add: () => Sp,
        get: () => Ip,
        getId: () => ke,
        getNode: () => $e,
        getValue: () => Ai,
        has: () => uo,
        hashText: () => wt,
        lookup: () => Xn,
        parse: () => Pt,
        start: () => wi,
        stop: () => Ci,
        update: () => Tp,
        updates: () => Ti
    });

    function wi() {
        jn(), Pt(w, !0)
    }

    function Ci() {
        jn()
    }

    function jn() {
        D = [], pt = [], dr = {}, Pi = [], Ei = [], zn = "address,password,contact".split(","), $n = "password,secret,pass,social,ssn,code,hidden".split(","), Vn = "radio,checkbox,range,button,reset,submit".split(","), Yn = "INPUT,SELECT,TEXTAREA".split(","), ut = new Map, lo = new Map, po = new Map, Wn()
    }

    function Pt(e, t = !1) {
        try {
            t && p.unmask.forEach(o => {
                o.indexOf("!") < 0 ? Ei.push(o) : Pi.push(o.substring(1))
            }), p.regions.forEach(o => e.querySelectorAll(o[1]).forEach(r => Di(r, `${o[0]}`))), p.mask.forEach(o => e.querySelectorAll(o).forEach(r => lo.set(r.serializationId, 3))), p.checksum.forEach(o => e.querySelectorAll(o[1]).forEach(r => po.set(r.serializationId, o[0]))), Ei.forEach(o => e.querySelectorAll(o).forEach(r => lo.set(r.serializationId, 0)))
        } catch (o) {
            console.error("Error parsing selectors:", o), F(5, 1, o ? o.name : null)
        }
    }

    function ke(e, t = !1) {
        if (e == null) return null;
        let o = e.serializationId;
        return ut.has(o) || t ? o : null
    }

    function Sp(e, t, o, r) {
        let i = t ? ke(t) : null,
            n = ke(e, !0),
            a = Kn(e),
            s = null,
            l = ki(e) ? n : null,
            c = po.has(n) ? po.get(n) : null,
            b = p.content ? 1 : 3;
        i >= 0 && D[i] && (s = D[i], s.children.push(n), l = l === null ? s.region : l, c = c === null ? s.metadata.fraud : c, b = s.metadata.privacy), o.attributes && "data-clarity-region" in o.attributes && (Di(e, o.attributes["data-clarity-region"]), l = n), ut.set(n, e), D[n] = {
            id: n,
            parent: i,
            previous: a,
            children: [],
            data: o,
            selector: null,
            hash: null,
            region: l,
            metadata: {
                active: !0,
                suspend: !1,
                privacy: b,
                position: null,
                fraud: c,
                size: null
            }
        }, Dp(e, D[n], s), Fn(D[n]), Mi(n, r)
    }

    function Tp(e, t, o, r) {
        let i = ke(e),
            n = t ? ke(t) : null,
            a = Kn(e),
            s = !1,
            l = !1;
        if (i in D) {
            let c = D[i];
            if (c.metadata.active = !0, c.previous !== a && (s = !0, c.previous = a), c.parent !== n) {
                s = !0;
                let b = c.parent;
                if (c.parent = n, n !== null && n >= 0) {
                    let v = a === null ? 0 : D[n].children.indexOf(a) + 1;
                    D[n].children.splice(v, 0, i), c.region = ki(e) ? i : D[n].region
                } else Pp(i, r);
                if (b !== null && b >= 0) {
                    let v = D[b].children.indexOf(i);
                    v >= 0 && D[b].children.splice(v, 1)
                }
                l = !0
            }
            for (let b in o) Np(c.data, o, b) && (s = !0, c.data[b] = o[b]);
            Fn(c), Mi(i, r, s, l)
        }
    }

    function Dp(e, t, o) {
        var l;
        let r = t.data,
            i = t.metadata,
            n = i.privacy,
            a = r.attributes || {},
            s = r.tag.toUpperCase();
        switch (!0) {
            case Yn.indexOf(s) >= 0:
                let c = a.type,
                    b = "",
                    v = ["class", "style"];
                Object.keys(a).filter(Y => !v.includes(Y)).forEach(Y => {
                    var ee;
                    b += (ee = a[Y]) == null ? void 0 : ee.toLowerCase()
                });
                let E = $n.some(Y => b.indexOf(Y) >= 0);
                i.privacy = s === "INPUT" && Vn.indexOf(c) >= 0 ? n : E ? 4 : 2;
                break;
            case "data-clarity-mask" in a:
                i.privacy = 3;
                break;
            case "data-clarity-unmask" in a:
                i.privacy = 0;
                break;
            case lo.has(e.serializationId):
                i.privacy = lo.get(e.serializationId);
                break;
            case po.has(e.serializationId):
                i.privacy = 2;
                break;
            case s === "*T":
                let A = o && o.data ? o.data.tag : "",
                    M = o && o.selector ? o.selector[1] : "",
                    U = ["STYLE", "TITLE", "svg:style"];
                i.privacy = U.includes(A) || Pi.some(Y => M.indexOf(Y) >= 0) ? 0 : n;
                break;
            case n === 1:
                i.privacy = kp(a.class, zn, i);
                break;
            case s === "IMG":
                (l = a.src) != null && l.startsWith("blob:") && (i.privacy = 3);
                break
        }
    }

    function kp(e, t, o) {
        return e && t.some(r => e.indexOf(r) >= 0) ? 2 : o.privacy
    }

    function Np(e, t, o) {
        if (typeof e[o] == "object" && typeof t[o] == "object") {
            for (let r in e[o])
                if (e[o][r] !== t[o][r]) return !0;
            for (let r in t[o])
                if (t[o][r] !== e[o][r]) return !0;
            return !1
        }
        return e[o] !== t[o]
    }

    function Ep(e, t) {
        t.metadata.position = 1;
        let o = e ? e.children.indexOf(t.id) : -1;
        for (; o-- > 0;) {
            let r = D[e.children[o]];
            if (t.data.tag === r.data.tag) {
                t.metadata.position = r.metadata.position + 1;
                break
            }
        }
        return t.metadata.position
    }

    function Fn(e) {
        let t = e.parent && e.parent in D ? D[e.parent] : null,
            o = t ? t.selector : null,
            r = e.data,
            i = Ep(t, e),
            n = {
                id: e.id,
                tag: r.tag,
                prefix: o,
                position: i,
                attributes: r.attributes
            };
        e.selector = [Ni(n, 0), Ni(n, 1)], e.hash = e.selector.map(a => a ? me(a) : null), e.hash.forEach(a => dr[a] = e.id)
    }

    function wt(e) {
        let t = Xn(e),
            o = $e(t);
        return o !== null && o.textContent !== null ? o.textContent.substr(0, 25) : ""
    }

    function $e(e) {
        return ut.has(e) ? ut.get(e) : null
    }

    function Ai(e) {
        return e in D ? D[e] : null
    }

    function Ip(e) {
        let t = ke(e);
        return t in D ? D[t] : null
    }

    function Xn(e) {
        return e in dr ? dr[e] : null
    }

    function uo(e) {
        return ut.has(e.serializationId)
    }

    function Ti() {
        let e = [];
        for (let t of pt) t in D && e.push(D[t]);
        return pt = [], e
    }

    function Pp(e, t) {
        if (e in D) {
            let o = D[e];
            o.metadata.active = !1, o.parent = null, Mi(e, t), qn(e)
        }
    }

    function qn(e) {
        ut.delete(e);
        let t = e in D ? D[e] : null;
        if (t && t.children)
            for (let o of t.children) qn(o)
    }

    function Kn(e) {
        let t = null;
        for (; t === null && e.previousSibling;) t = ke(e.previousSibling), e = e.previousSibling;
        return t
    }

    function Mi(e, t, o = !0, r = !1) {
        if (p.lean && p.lite) return;
        let i = pt.indexOf(e);
        i >= 0 && t === 1 && r ? (pt.splice(i, 1), pt.push(e)) : i === -1 && o && pt.push(e)
    }
    var ut, D, pt, dr, Pi, Ei, zn, $n, Vn, Yn, lo, po, he = u(() => {
        te();
        f();
        ue();
        J();
        St();
        Se();
        Be();
        Bn();
        P();
        ut = null, D = [], pt = [], dr = {}, Pi = [], Ei = [], zn = [], $n = [], Vn = [], Yn = [], lo = null, po = null
    });

    function Q(e, t, o = null) {
        let r = {
            id: 0,
            hash: null,
            privacy: 2
        };
        if (e == null) return r;
        let i = Ai(e);
        return i == null || (r.id = i.id, r.hash = i.hash, r.privacy = i.metadata.privacy, i.region && Ln(i.region, t), i.metadata.fraud && Jo(i.metadata.fraud, i.id, o || i.data.value)), r
    }
    var Ri = u(() => {
        te();
        oo();
        he();
        Be()
    });

    function Gn() {
        gr(), lr(Zn)
    }

    function Zn(e) {
        Zn.dn = 5;
        let t = $e(e.data.node.serializationId);
        if (t == null) return;
        let o = t.type,
            r = t.value,
            i = p.fraud && r && r.length >= 5 && "password,secret,pass,social,ssn,code,hidden".indexOf(o) === -1 ? me(r, 28) : "";
        fr.push({
            time: g(e.timestamp),
            event: 42,
            data: {
                target: t.serializationId,
                type: o,
                value: r,
                checksum: i
            }
        }), B(C.bind(this, 42))
    }

    function gr() {
        fr = []
    }

    function Qn() {
        gr()
    }
    var fr, Oi = u(() => {
        f();
        ue();
        L();
        J();
        St();
        G();
        N();
        he();
        P();
        le();
        fr = []
    });

    function es() {
        br(), Ap()
    }

    function Ap() {
        yn(ts)
    }

    function ts(e) {
        let t = e.data;
        ts.dn = 6;
        let o = Math.round(t.pageX),
            r = Math.round(t.pageY),
            i = t.node,
            n = Rp(i),
            a = n ? Math.max(Math.floor((o - n.x) / n.w * 32767), 0) : 0,
            s = n ? Math.max(Math.floor((r - n.y) / n.h * 32767), 0) : 0;
        o !== null && r !== null && (hr.push({
            time: g(e.timestamp),
            event: 9,
            data: {
                target: i.serializationId,
                x: o,
                y: r,
                eX: a,
                eY: s,
                button: i.tagName.toLowerCase() === "button" ? i.serializationId : 0,
                reaction: Mp(i),
                context: Op(i),
                text: "",
                link: i.attributes.href ? i.attributes.href : null,
                hash: null,
                trust: 0,
                isFullText: 0
            }
        }), B(C.bind(this, 9)))
    }

    function Mp(e) {
        if (e.nodeType === 1) {
            let t = e.tagName.toLowerCase();
            if (Cp.indexOf(t) >= 0) return 0
        }
        return 1
    }

    function Rp(e) {
        let t = null,
            {
                x: o,
                y: r,
                height: i,
                width: n
            } = e.clientRect;
        return n > 0 && i > 0 && (t = {
            x: Math.floor(o + fe.pageXOffset),
            y: Math.floor(r + fe.pageYOffset),
            w: Math.floor(n),
            h: Math.floor(i)
        }), t
    }

    function Op(e) {
        var t, o;
        if ((t = e == null ? void 0 : e.attributes) != null && t.target) switch ((o = e == null ? void 0 : e.attributes) == null ? void 0 : o.target) {
            case "_blank":
                return 1;
            case "_parent":
                return 2;
            case "_top":
                return 3
        }
        return 0
    }

    function br() {
        hr = []
    }

    function os() {
        br()
    }
    var Cp, hr, _i = u(() => {
        f();
        _e();
        L();
        G();
        le();
        P();
        P();
        N();
        Cp = ["input", "textarea", "radio", "button", "canvas", "select"], hr = []
    });

    function is() {
        xr(), Sn(as)
    }

    function as(e) {
        as.dn = 7;
        let t = null;
        switch (e.data.action) {
            case "cut":
                t = 0;
                break;
            case "copy":
                t = 1;
                break;
            case "paste":
                t = 2;
                break
        }
        yr.push({
            time: g(e.timestamp),
            event: 38,
            data: {
                target: e.data.node.serializationId,
                action: t
            }
        }), B(C.bind(this, 38))
    }

    function xr() {
        yr = []
    }

    function ns() {
        xr()
    }
    var yr, Li = u(() => {
        f();
        _e();
        L();
        G();
        N();
        P();
        le();
        yr = []
    });

    function ls() {
        vr(), lr(ps)
    }

    function ps(e) {
        ps.dn = 9;
        let t = $e(e.data.node.serializationId);
        if (t == null) return;
        let o = t.type,
            r = t.value;
        _p.includes(o) && (r = t.checked ? "true" : "false");
        let i = {
            target: t.serializationId,
            value: r,
            type: o
        };
        Ve.length > 0 && Ve[Ve.length - 1].data.target === i.target && Ve.pop(), Ve.push({
            time: g(e.timestamp),
            event: 27,
            data: i
        }), _(Hi), Hi = V(Lp, 1e3, 27)
    }

    function Lp(e) {
        B(C.bind(this, e))
    }

    function vr() {
        Ve = []
    }

    function us() {
        _(Hi), vr()
    }
    var _p, Hi, Ve, Ui = u(() => {
        f();
        _e();
        L();
        G();
        N();
        Re();
        he();
        P();
        le();
        _p = ["checkbox", "radio"], Hi = null, Ve = []
    });

    function cs() {
        Bi(), bn(ds)
    }

    function ds(e) {
        ds.dn = 10;
        let t = e.data.pageX,
            o = e.data.pageY;
        if (t == null || o == null) return;
        let r = {
            time: g(e.timestamp),
            event: 12,
            data: {
                target: e.data.node.serializationId,
                x: t,
                y: o
            }
        };
        pe.length > 0 && Hp(pe[pe.length - 1], r) && pe.pop(), pe.push(r), _(Wi), Wi = V(fs, 500, r.event)
    }

    function fs(e) {
        B(C.bind(this, e))
    }

    function Bi() {
        pe = []
    }

    function gs() {
        _(Wi), pe.length > 0 && fs(pe[pe.length - 1].event)
    }

    function Hp(e, t) {
        let o = e.data.x - t.data.x,
            r = e.data.y - t.data.y,
            i = Math.sqrt(o * o + r * r),
            n = t.time - e.time;
        return t.event === e.event && t.data.target === e.data.target && i < 20 && n < 25
    }
    var pe, Wi, zi = u(() => {
        f();
        _e();
        L();
        G();
        N();
        Re();
        P();
        le();
        pe = [], Wi = null
    });

    function bs() {
        Vi = !1, hn(Yi), Yi()
    }

    function Yi() {
        Yi.dn = 12;
        let e = w.documentElement;
        Sr = {
            width: Math.min(e.clientWidth, fe.innerWidth),
            height: Math.min(e.clientHeight, fe.innerHeight)
        }, Vi ? (_($i), $i = V(Up, 500, 11)) : (C(11), Vi = !0)
    }

    function Up(e) {
        B(C.bind(this, e))
    }

    function ji() {
        Sr = null, _($i)
    }

    function ys() {
        ji()
    }
    var Sr, $i, Vi, Fi = u(() => {
        f();
        _e();
        L();
        G();
        Re();
        P();
        P();
        le();
        $i = null, Vi = !1
    });

    function vs() {
        Dr(), vn(Ss)
    }

    function Ss(e) {
        Ss.dn = 16, Tr.push({
            time: g(e.timestamp),
            event: 39,
            data: {
                target: e.data.node.serializationId
            }
        }), B(C.bind(this, 39))
    }

    function Dr() {
        Tr = []
    }

    function Ts() {
        Dr()
    }
    var Tr, Xi = u(() => {
        f();
        L();
        G();
        N();
        P();
        le();
        Tr = []
    });

    function ks() {
        mo = [], kr()
    }

    function kr() {
        co = []
    }

    function Ns(e, t, o, r, i, n = 1, a = 0) {
        mo.push({
            time: e,
            event: 22,
            data: {
                type: t,
                hash: o,
                x: r,
                y: i,
                reaction: n,
                context: a
            }
        }), xe(t, r, i, e)
    }

    function Es() {
        if (!h) return;
        let e = [];
        co = [];
        let t = (h.start || 0) + (h.duration || 0),
            o = Math.max(t - ot.TimelineSpan, 0);
        for (let r of mo) r.time >= o && (r.time <= t && co.push(r), e.push(r));
        mo = e, C(22)
    }

    function Is() {
        mo = [], kr()
    }
    var mo, co, Nr = u(() => {
        f();
        _e();
        Tt();
        At();
        le();
        mo = [], co = []
    });

    function Ps() {
        ws()
    }

    function ws() {
        ws.dn = 18, Er = {
            visible: "visible"
        }, C(28, g())
    }

    function Ki() {
        Er = null
    }

    function Cs() {
        Ki()
    }
    var Er, Gi = u(() => {
        f();
        L();
        N();
        le()
    });

    function C(e, t = null) {
        return S(this, null, function*() {
            let o = t || g(),
                r = [o, e];
            switch (e) {
                case 13:
                case 14:
                case 12:
                case 15:
                case 16:
                case 17:
                case 18:
                case 19:
                case 20:
                    for (let a of pe) {
                        let s = Q(a.data.target, a.event);
                        s.id > 0 && (r = [a.time, a.event], r.push(s.id), r.push(a.data.x), r.push(a.data.y), a.data.id !== void 0 && (r.push(a.data.id), a.data.isPrimary !== void 0 && r.push(a.data.isPrimary.toString())), x(r), xe(a.event, a.data.x, a.data.y, a.time))
                    }
                    Bi();
                    break;
                case 9:
                case 48:
                    for (let a of hr) {
                        let s = Q(a.data.target, a.event, a.data.text);
                        r = [a.time, a.event];
                        let l = s.hash ? s.hash.join(".") : "";
                        r.push(s.id), r.push(a.data.x), r.push(a.data.y), r.push(a.data.eX), r.push(a.data.eY), r.push(a.data.button), r.push(a.data.reaction), r.push(a.data.context), r.push(we(a.data.text, "click", s.privacy)), r.push(xt(a.data.link)), r.push(l), r.push(a.data.trust), r.push(a.data.isFullText), x(r), Ns(a.time, a.event, l, a.data.x, a.data.y, a.data.reaction, a.data.context)
                    }
                    br();
                    break;
                case 38:
                    for (let a of yr) {
                        r = [a.time, a.event];
                        let s = Q(a.data.target, a.event);
                        s.id > 0 && (r.push(s.id), r.push(a.data.action), x(r))
                    }
                    xr();
                    break;
                case 11:
                    let i = Sr;
                    r.push(i.width), r.push(i.height), xe(e, i.width, i.height), ji(), x(r);
                    break;
                case 27:
                    for (let a of Ve) {
                        let s = Q(a.data.target, a.event, a.data.value);
                        r = [a.time, a.event], r.push(s.id), r.push(we(a.data.value, "input", s.privacy, !1, a.data.type)), x(r)
                    }
                    vr();
                    break;
                case 10:
                    for (let a of Ne) {
                        let s = Q(a.data.target, a.event),
                            l = Q(a.data.top, a.event),
                            c = Q(a.data.bottom, a.event),
                            b = l != null && l.hash ? l.hash.join(".") : "",
                            v = c != null && c.hash ? c.hash.join(".") : "";
                        s.id > 0 && (r = [a.time, a.event], r.push(s.id), r.push(a.data.x), r.push(a.data.y), r.push(b), r.push(v), x(r), xe(a.event, a.data.x, a.data.y, a.time))
                    }
                    Ms();
                    break;
                case 42:
                    for (let a of fr) {
                        r = [a.time, a.event];
                        let s = Q(a.data.target, a.event);
                        s.id > 0 && (r = [a.time, a.event], r.push(s.id), r.push(a.data.type), r.push(we(a.data.value, "change", s.privacy)), r.push(we(a.data.checksum, "checksum", s.privacy)), x(r))
                    }
                    gr();
                    break;
                case 39:
                    for (let a of Tr) {
                        r = [a.time, a.event];
                        let s = Q(a.data.target, a.event);
                        s.id > 0 && (r.push(s.id), x(r))
                    }
                    Dr();
                    break;
                case 22:
                    for (let a of co) r = [a.time, a.event], r.push(a.data.type), r.push(a.data.hash), r.push(a.data.x), r.push(a.data.y), r.push(a.data.reaction), r.push(a.data.context), x(r, !1);
                    kr();
                    break;
                case 28:
                    let n = Er;
                    r.push(n.visible), x(r), ii(o, n.visible), Ki();
                    break
            }
        })
    }
    var le = u(() => {
        f();
        vt();
        N();
        Tt();
        nt();
        Oi();
        _i();
        Li();
        Ui();
        zi();
        Fi();
        Ir();
        Xi();
        Nr();
        Gi();
        Ri()
    });

    function Rs() {
        Ne = [], Ji(), xn(Ji)
    }

    function Ji(e = null) {
        var b, v, E, A;
        Ji.dn = 13;
        let t = (b = e == null ? void 0 : e.context) == null ? void 0 : b.window,
            o = (v = e == null ? void 0 : e.data) == null ? void 0 : v.node;
        if (!o) return;
        let r = (o == null ? void 0 : o.nodeType) === 9 ? Math.round(t.pageXOffset) : Math.round((E = o == null ? void 0 : o.scroll) == null ? void 0 : E.x),
            i = (o == null ? void 0 : o.nodeType) === 9 ? Math.round(t.pageYOffset) : Math.round((A = o == null ? void 0 : o.scroll) == null ? void 0 : A.y),
            n = o == null ? void 0 : o.serializationId,
            a = o == null ? void 0 : o.serializationId,
            s = {
                time: g(e == null ? void 0 : e.timestamp),
                event: 10,
                data: {
                    target: o == null ? void 0 : o.serializationId,
                    x: r,
                    y: i,
                    top: n,
                    bottom: a
                }
            };
        if (e === null && r === 0 && i === 0 || r === null || i === null) {
            fo = n, go = a;
            return
        }
        let l = Ne.length,
            c = l > 1 ? Ne[l - 2] : null;
        c && Bp(c, s) && Ne.pop(), Ne.push(s), _(Qi), Qi = V(Wp, 500, 10)
    }

    function Ms() {
        Ne = [], fo = null, go = null
    }

    function Wp(e) {
        B(C.bind(this, e))
    }

    function Bp(e, t) {
        let o = e.data.x - t.data.x,
            r = e.data.y - t.data.y;
        return o * o + r * r < 400 && t.time - e.time < 25
    }

    function ea() {
        var e, t;
        if (ea.dn = 14, fo) {
            let o = Q(fo, null);
            k(31, (e = o == null ? void 0 : o.hash) == null ? void 0 : e.join("."))
        }
        if (go) {
            let o = Q(go, null);
            k(32, (t = o == null ? void 0 : o.hash) == null ? void 0 : t.join("."))
        }
    }

    function Os() {
        _(Qi), Ne = [], fo = null, go = null
    }
    var Ne, fo, go, Qi, Ir = u(() => {
        f();
        _e();
        L();
        G();
        N();
        Re();
        Ye();
        Ri();
        P();
        le();
        Ne = [], fo = null, go = null, Qi = null
    });

    function wr(e, t) {
        var a;
        if (t === 2 && uo(e) === !1) return;
        t !== 0 && e.nodeType === 3 && ((a = e.parentNode) == null ? void 0 : a.tagName) === "STYLE" && (e = e.parentNode);
        let r = uo(e) === !1 ? "add" : "update",
            i = e.parentElement;
        switch (e.nodeType) {
            case 10:
                let s = e,
                    c = {
                        name: s.name ? s.name : "HTML",
                        publicId: s.publicId,
                        systemId: s.systemId
                    },
                    b = {
                        tag: "*D",
                        attributes: c
                    };
                Z[r](e, i, b, t);
                break;
            case 9:
                Pt(e);
                break;
            case 3:
                if (r === "update" || i && uo(i) && i.tagName !== "STYLE" && i.tagName !== "NOSCRIPT") {
                    let M = {
                        tag: "*T",
                        value: e.textContent
                    };
                    Z[r](e, i, M, t)
                }
                break;
            case 1:
                let v = e,
                    E = v.tagName,
                    A = Vp(v);
                switch (v.namespaceURI === "http://www.w3.org/2000/svg" && (E = "svg:" + E), E) {
                    case "NOSCRIPT":
                        let M = {
                            tag: E,
                            attributes: {},
                            value: ""
                        };
                        Z[r](e, i, M, t);
                        break;
                    case "META":
                        var n = "property" in A ? "property" : "name" in A ? "name" : null;
                        if (n && "content" in A) {
                            let yt = A.content;
                            switch (A[n]) {
                                case "og:title":
                                    k(20, yt);
                                    break;
                                case "og:type":
                                    k(19, yt);
                                    break;
                                case "generator":
                                    k(21, yt);
                                    break
                            }
                        }
                        break;
                    case "HEAD":
                        let U = {
                            tag: E,
                            attributes: A
                        };
                        U.attributes["*B"] = se.protocol + "//" + se.host + se.pathname, Z[r](e, i, U, t);
                        break;
                    case "STYLE":
                        let Y = {
                            tag: E,
                            attributes: A,
                            value: $p(v)
                        };
                        Z[r](e, i, Y, t);
                        break;
                    default:
                        let ee = {
                            tag: E,
                            attributes: A
                        };
                        Z[r](e, i, ee, t);
                        break
                }
                break;
            default:
                break
        }
    }

    function $p(e) {
        return e.textContent ? e.textContent.trim() : ""
    }

    function Vp(e) {
        let t = {},
            o = e.attributes;
        return o && Object.entries(o).forEach(([r, i]) => {
            zp.indexOf(r) < 0 && (t[r] = i)
        }), e.tagName === "INPUT" && !("value" in t) && e.value && (t.value = e.value), t
    }
    var zp, ta = u(() => {
        f();
        ue();
        Ye();
        P();
        he();
        zp = ["title", "alt", "onload", "onfocus", "onerror", "data-drupal-form-submit-last", "aria-label"]
    });

    function Cr(e, t) {
        let o = [e];
        for (; o.length > 0;) {
            let r = o.shift();
            for (let i = 0; i < r.childNodes.length; i++) o.push(r.childNodes[i]);
            wr(r, t)
        }
    }
    var oa = u(() => {
        ta()
    });

    function Ar() {
        Yp(), O(Nt)(), O(lt)(), O(ea)()
    }

    function Yp() {
        let e = g(),
            t = {
                id: Te(),
                cost: 3
            };
        Go(t), Cr(w, 0), We(5, e), Zo(t)
    }
    var ra = u(() => {
        f();
        ue();
        Ae();
        G();
        N();
        ie();
        Ir();
        ao();
        no();
        Be();
        oa();
        P()
    });
    var Mr = {};
    W(Mr, {
        data: () => Mt,
        start: () => jp,
        stop: () => Fp,
        upgrade: () => ho
    });

    function jp() {
        !p.lean && p.upgrade && p.upgrade("Config"), Mt = null
    }

    function ho(e) {
        ce() && p.lean && (p.lean = !1, Mt = {
            key: e
        }, Rt(), Ot(), p.upgrade && p.upgrade(e), T(3), p.lite && Ar())
    }

    function Fp() {
        Mt = null
    }
    var Mt, Rr = u(() => {
        f();
        et();
        J();
        X();
        ie();
        ra();
        Mt = null
    });
    var Or = {};
    W(Or, {
        compute: () => aa,
        data: () => je,
        identify: () => ia,
        reset: () => yo,
        set: () => bo,
        start: () => Xp,
        stop: () => qp
    });

    function Xp() {
        yo()
    }

    function bo(e, t) {
        let o = typeof t === "string" ? [t] : t;
        _t(e, o)
    }

    function ia(e, t = null, o = null, r = null) {
        return S(this, null, function*() {
            let i = {
                userId: yield Gp(e), userHint: r || Kp(e)
            };
            return _t("userId", [i.userId]), _t("userHint", [i.userHint]), _t("userType", [Zp(e)]), t && (_t("sessionId", [t]), i.sessionId = t), o && (_t("pageId", [o]), i.pageId = o), i
        })
    }

    function _t(e, t) {
        if (ce() && e && t && typeof e === "string" && e.length < 255) {
            let o = e in je ? je[e] : [];
            for (let r = 0; r < t.length; r++) typeof t[r] === "string" && t[r].length < 255 && o.push(t[r]);
            je[e] = o
        }
    }

    function aa() {
        T(34)
    }

    function yo() {
        je = {}
    }

    function qp() {
        yo()
    }

    function Kp(e) {
        return e && e.length >= 5 ? `${e.substring(0,2)}${$t(e.substring(2),"*","*")}` : $t(e, "*", "*")
    }

    function Gp(e) {
        return S(this, null, function*() {
            try {
                if (crypto && e) {
                    let t = yield crypto.subtle.digest("SHA-256", new TextEncoder().encode(e));
                    return Array.prototype.map.call(new Uint8Array(t), o => ("00" + o.toString(16)).slice(-2)).join("")
                } else return ""
            } catch (t) {
                return ""
            }
        })
    }

    function Zp(e) {
        return e && e.indexOf("@") > 0 ? "email" : "string"
    }
    var je, xo = u(() => {
        f();
        et();
        vt();
        X();
        je = null
    });

    function Qp(e) {
        try {
            return JSON.parse(e)
        } catch (t) {
            return []
        }
    }

    function Hs(e) {
        try {
            if (!Ls) return;
            Qp(e).forEach(o => {
                Ls(o)
            })
        } catch (t) {}
    }
    var Ls, na = u(() => {
        Ls = null
    });

    function Ws() {
        Qa(), Us.forEach(e => O(e.start)())
    }

    function Bs() {
        Us.slice().reverse().forEach(e => O(e.stop)()), Ja()
    }

    function zs() {
        aa(), ai(), ua(), en(), li(), pa(), la(), Vs()
    }
    var Us, _r = u(() => {
        Ae();
        Tt();
        Hr();
        Ye();
        At();
        Lr();
        So();
        ie();
        ve();
        Fo();
        Xo();
        Rr();
        nt();
        xo();
        zo();
        ie();
        na();
        Rr();
        xo();
        Us = [Je, Ee, Or, Lt, eo, Oe, Ct, sa, Jt, Mr, vo]
    });
    var sa = {};
    W(sa, {
        queue: () => x,
        start: () => eu,
        stop: () => tu,
        track: () => Ie
    });

    function eu() {
        Wr = !0, No = 0, Xe = 0, Fe = !1, Ur = 0, Do = [], ko = [], mt = {}, Ie = null
    }

    function x(e, t = !0) {
        if (!Wr) return;
        let o = g(),
            r = e.length > 1 ? e[1] : null,
            i = JSON.stringify(e);
        switch (p.lean ? !Fe && Xe + i.length > 10485760 && (F(10, 0), Fe = !0) : Fe = !1, r) {
            case 5:
                if (Fe) break;
                No += i.length;
            case 37:
            case 6:
            case 43:
            case 45:
            case 46:
                if (Fe) break;
                Xe += i.length, Do.push(i);
                break;
            default:
                ko.push(i);
                break
        }
        oe(25);
        let n = iu();
        o - Ur > n * 2 && (_(Ht), Ht = null), t && Ht === null && (r !== 25 && ni(), Ht = V(js, n), Ur = o, ha(Xe))
    }

    function tu() {
        _(Ht), js(!0), No = 0, Xe = 0, Fe = !1, Ur = 0, Do = [], ko = [], mt = {}, Ie = null, Wr = !1
    }

    function js(e = !1) {
        return S(this, null, function*() {
            if (!Wr) return;
            Ht = null;
            let t = p.lean === !1 && Xe > 0 && (Xe < 1048576 || h.sequence > 0);
            t && j(1, 1), lt(), Es(), zs();
            let o = e === !0;
            if (!h) return;
            let r = JSON.stringify(ba(o)),
                i = `[${ko.join()}]`,
                n = t ? `[${Do.join()}]` : "",
                s = ou({
                    e: r,
                    a: i,
                    p: n
                }),
                l = o ? null : yield on(s);
            de(2, l ? l.length : s.length), fa(s, l, h.sequence), ko = [], t && (Do = [], Xe = 0, No = 0, Fe = !1)
        })
    }

    function ou(e) {
        return e.p.length > 0 ? `{"e":${e.e},"a":${e.a},"p":${e.p}}` : `{"e":${e.e},"a":${e.a}}`
    }

    function fa(e, t, o) {
        if (typeof p.upload === "string") {
            let r = p.upload;
            if (!1 === !1) {
                o in mt ? mt[o].attempts++ : mt[o] = {
                    data: e,
                    attempts: 1
                };
                let n = new XMLHttpRequest;
                n.open("POST", r, !0), n.timeout = 15e3, n.ontimeout = () => {
                    $o(new Error(`Timeout : ${r}`))
                }, o !== null && (n.onreadystatechange = () => {
                    O(ru)(n, o)
                }), n.withCredentials = !0, t ? (n.setRequestHeader("Accept", "application/x-clarity-gzip"), n.send(t)) : n.send(e)
            }
        } else if (p.upload) {
            let r = p.upload;
            r(e), Fs(o)
        }
    }

    function ru(e, t) {
        var o = mt[t];
        e && e.readyState === 4 && o && ((e.status < 200 || e.status > 208) && o.attempts <= 1 ? e.status >= 400 && e.status < 500 ? qe(6) : (e.status === 0 && (p.upload = p.fallback ? p.fallback : p.upload), Ie = {
            sequence: t,
            attempts: o.attempts,
            status: e.status
        }, T(2), fa(o.data, null, t)) : (Ie = {
            sequence: t,
            attempts: o.attempts,
            status: e.status
        }, o.attempts > 1 && T(2), e.status === 200 && e.responseText && au(e.responseText), e.status === 0 && (fa(o.data, null, t), qe(3)), e.status >= 200 && e.status <= 208 && Fs(t), delete mt[t]))
    }

    function Fs(e) {
        e === 1 && (Ot(), Rt())
    }

    function iu() {
        let e = p.lean === !1 && No > 0 ? 100 : h.sequence * p.delay;
        return typeof p.upload === "string" ? Math.max(Math.min(e, I.MaxUploadDelay), 100) : p.delay
    }

    function au(e) {
        let t = e && e.length > 0 ? e.split(`
`) : [];
        for (var o of t) {
            let r = o && o.length > 0 ? o.split(/ (.*)/) : [""];
            switch (r[0]) {
                case "END":
                    qe(6);
                    break;
                case "UPGRADE":
                    ho("Auto");
                    break;
                case "ACTION":
                    p.action && r.length > 1 && p.action(r[1]);
                    break;
                case "EXTRACT":
                    r.length > 1 && ga(r[1]);
                    break;
                case "SIGNAL":
                    r.length > 1 && Hs(r[1]);
                    break;
                case "SNAPSHOT":
                    p.lean = !1;
                    break
            }
        }
    }
    var No, Xe, Do, ko, Ht, mt, Wr, Ur, Fe, Ie, nt = u(() => {
        f();
        Ke();
        J();
        Ae();
        Vo();
        N();
        Re();
        rn();
        X();
        At();
        Lr();
        _r();
        So();
        ie();
        ve();
        Fo();
        na();
        Se();
        Nr();
        Be();
        No = 0, Xe = 0, Ht = null, Ur = 0, Fe = !1
    });

    function tr(e) {
        return S(this, null, function*() {
            let t = [g(), e];
            switch (e) {
                case 33:
                    Ge && (t.push(Ge.code), t.push(Ge.name), t.push(Ge.message), t.push(Ge.stack), t.push(Ge.severity), x(t, !1));
                    break;
                case 41:
                    Le && (t.push(Le.id), t.push(Le.target), t.push(Le.checksum), x(t, !1));
                    break
            }
        })
    }
    var di = u(() => {
        f();
        N();
        nt();
        oo();
        Se()
    });

    function Xs() {
        ct = {}
    }

    function F(e, t, o = null, r = null, i = null) {
        let n = o ? `${o}|${r}` : "";
        e in ct && ct[e].indexOf(n) >= 0 || (Ge = {
            code: e,
            name: o,
            message: r,
            stack: i,
            severity: t
        }, e in ct ? ct[e].push(n) : ct[e] = [n], tr(33))
    }

    function qs() {
        ct = {}
    }
    var ct, Ge, Se = u(() => {
        f();
        di();
        ct = {}
    });
    var vo = {};
    W(vo, {
        clone: () => Gs,
        compute: () => la,
        data: () => Pe,
        keys: () => Ut,
        reset: () => Io,
        start: () => nu,
        stop: () => su,
        trigger: () => ga,
        update: () => Br
    });

    function nu() {
        Io()
    }

    function ga(e) {
        try {
            var t = e && e.length > 0 ? e.split(/ (.*)/) : [""],
                o = t[0].split(/\|(.*)/),
                r = parseInt(o[0]),
                i = o.length > 1 ? o[1] : "",
                n = t.length > 1 ? JSON.parse(t[1]) : {};
            zr[r] = {}, ya[r] = {}, $r[r] = {}, xa[r] = i;
            for (var a in n) {
                let s = parseInt(a),
                    l = n[a],
                    c = 2;
                switch (l.startsWith("~") ? c = 0 : l.startsWith("!") && (c = 4), c) {
                    case 0:
                        let b = l.slice(1);
                        zr[r][s] = lu(b);
                        break;
                    case 2:
                        ya[r][s] = l;
                        break;
                    case 4:
                        let v = l.slice(1);
                        $r[r][s] = v;
                        break
                }
            }
        } catch (s) {
            F(8, 1, s ? s.name : null)
        }
    }

    function Gs(e) {
        return JSON.parse(JSON.stringify(e))
    }

    function la() {
        try {
            for (let e in zr) {
                let t = parseInt(e);
                if (xa[t] == "" || document.querySelector(xa[t])) {
                    let o = zr[t];
                    for (let n in o) {
                        let a = parseInt(n),
                            s = pu(va(Gs(o[a])));
                        s && Br(t, a, s)
                    }
                    let r = ya[t];
                    for (let n in r) {
                        let a = !1,
                            s = parseInt(n),
                            l = r[s];
                        l.startsWith("@") && (a = !0, l = l.slice(1));
                        let c = document.querySelectorAll(l);
                        if (c) {
                            let b = Array.from(c).map(v => v.textContent).join("<SEP>");
                            Br(t, s, (a ? me(b).trim() : b).slice(0, 1e4))
                        }
                    }
                    let i = $r[t];
                    for (let n in i) {
                        let a = parseInt(n),
                            s = wt(i[a]).trim().slice(0, 1e4);
                        Br(t, a, s)
                    }
                }
            }
            Ut.size > 0 && T(40)
        } catch (e) {
            F(5, 1, e ? e.name : null)
        }
    }

    function Io() {
        Ut.clear()
    }

    function Br(e, t, o) {
        var r = !1;
        e in Pe || (Pe[e] = {}, r = !0), !uu($r[e]) && (!(t in Pe[e]) || Pe[e][t] != o) && (r = !0), Pe[e][t] = o, r && Ut.add(e)
    }

    function su() {
        Io()
    }

    function lu(e) {
        let t = [],
            o = e.split(".");
        for (; o.length > 0;) {
            let r = o.shift(),
                i = r.indexOf("["),
                n = r.indexOf("{"),
                a = r.indexOf("}");
            t.push({
                name: i > 0 ? r.slice(0, i) : n > 0 ? r.slice(0, n) : r,
                type: i > 0 ? 1 : n > 0 ? 2 : 3,
                condition: n > 0 ? r.slice(n + 1, a) : null
            })
        }
        return t
    }

    function va(e, t = window) {
        if (e.length == 0) return t;
        let o = e.shift(),
            r;
        if (t && t[o.name]) {
            let n = t[o.name];
            if (o.type !== 1 && Ks(n, o.condition)) r = va(e, n);
            else if (Array.isArray(n)) {
                let a = [];
                for (var i of n)
                    if (Ks(i, o.condition)) {
                        let s = va(e, i);
                        s && a.push(s)
                    }
                r = a
            }
            return r
        }
        return null
    }

    function pu(e) {
        return e && JSON.stringify(e).slice(0, 1e4)
    }

    function Ks(e, t) {
        if (t) {
            let o = t.split(":");
            return o.length > 1 ? e[o[0]] == o[1] : e[o[0]]
        }
        return !0
    }

    function uu(e) {
        return Object.keys(e).length == 0
    }
    var Pe, Ut, zr, ya, $r, xa, Lr = u(() => {
        te();
        f();
        Ke();
        St();
        Se();
        X();
        Pe = {}, Ut = new Set, zr = {}, ya = {}, $r = {}, xa = {}
    });

    function T(e) {
        let o = [g(), e];
        switch (e) {
            case 4:
                {
                    let r = Wo;r && r.data && (o = [r.time, r.event], o.push(r.data.visible), o.push(r.data.docWidth), o.push(r.data.docHeight), o.push(r.data.screenWidth), o.push(r.data.screenHeight), o.push(r.data.scrollX), o.push(r.data.scrollY), o.push(r.data.pointerX), o.push(r.data.pointerY), o.push(r.data.activityTime), o.push(r.data.scrollTime), o.push(r.data.pointerTime), o.push(r.data.moveX), o.push(r.data.moveY), o.push(r.data.moveTime), o.push(r.data.downX), o.push(r.data.downY), o.push(r.data.downTime), o.push(r.data.upX), o.push(r.data.upY), o.push(r.data.upTime), o.push(r.data.pointerPrevX), o.push(r.data.pointerPrevY), o.push(r.data.pointerPrevTime), x(o, !1)),
                    Ft();
                    break
                }
            case 25:
                o.push(Qt.gap), x(o);
                break;
            case 35:
                o.push(ye.check), x(o, !1);
                break;
            case 3:
                o.push(Mt.key), x(o);
                break;
            case 2:
                o.push(Ie.sequence), o.push(Ie.attempts), o.push(Ie.status), x(o, !1);
                break;
            case 24:
                Dt.key && o.push(Dt.key), o.push(Dt.value), x(o);
                break;
            case 34:
                {
                    let r = Object.keys(je);
                    if (r.length > 0) {
                        for (let i of r) o.push(i), o.push(je[i]);
                        yo(), x(o, !1)
                    }
                    break
                }
            case 0:
                {
                    let r = Object.keys(K);
                    if (r.length > 0) {
                        for (let i of r) {
                            let n = parseInt(i, 10);
                            o.push(n), o.push(Math.round(K[i]))
                        }
                        tn(), x(o, !1)
                    }
                    break
                }
            case 1:
                {
                    let r = Object.keys(be);
                    if (r.length > 0) {
                        for (let i of r) {
                            let n = parseInt(i, 10);
                            o.push(n), o.push(be[i])
                        }
                        Sa(), x(o, !1)
                    }
                    break
                }
            case 36:
                {
                    let r = Object.keys(re);
                    if (r.length > 0) {
                        for (let i of r) {
                            let n = parseInt(i, 10);
                            o.push(n), o.push([].concat(...re[i]))
                        }
                        pi(), x(o, !1)
                    }
                    break
                }
            case 40:
                {
                    Ut.forEach(i => {
                        o.push(i);
                        let n = [];
                        for (let a in Pe[i]) {
                            let s = parseInt(a, 10);
                            n.push(s), n.push(Pe[i][a])
                        }
                        o.push(n)
                    }),
                    Io(),
                    x(o, !1);
                    break
                }
            case 47:
                o.push(Wt.source), o.push(Wt.ad_Storage), o.push(Wt.analytics_Storage), x(o, !1);
                break
        }
    }
    var X = u(() => {
        f();
        N();
        Tt();
        Hr();
        zo();
        Ye();
        Lr();
        So();
        ve();
        Fo();
        Xo();
        Rr();
        xo();
        nt()
    });
    var Lt = {};
    W(Lt, {
        check: () => ha,
        compute: () => pa,
        data: () => ye,
        start: () => mu,
        stop: () => cu,
        trigger: () => qe
    });

    function mu() {
        ye = {
            check: 0
        }
    }

    function ha(e) {
        if (ye.check === 0) {
            let t = ye.check;
            t = h.sequence >= 128 ? 1 : t, t = h.pageNum >= 128 ? 7 : t, t = g() > I.ShutdownLimit ? 2 : t, t = e > 10485760 ? 2 : t, t !== ye.check && qe(t)
        }
    }

    function qe(e) {
        ye.check = e, e !== 5 && (Ta(), Bt())
    }

    function pa() {
        ye.check !== 0 && T(35)
    }

    function cu() {
        ye = null
    }
    var ye, So = u(() => {
        f();
        Ke();
        N();
        At();
        ie();
        X()
    });
    var Ee = {};
    W(Ee, {
        compute: () => ua,
        data: () => Ze,
        log: () => k,
        reset: () => Sa,
        start: () => du,
        stop: () => fu,
        updates: () => be
    });

    function du() {
        Ze = {}, be = {}, Po = !1
    }

    function fu() {
        Ze = {}, be = {}, Po = !1
    }

    function k(e, t) {
        if (t && (t = `${t}`, e in Ze || (Ze[e] = []), Ze[e].indexOf(t) < 0)) {
            if (Ze[e].length > 128) {
                Po || (Po = !0, qe(5));
                return
            }
            Ze[e].push(t), e in be || (be[e] = []), be[e].push(t)
        }
    }

    function ua() {
        T(1)
    }

    function Sa() {
        be = {}, Po = !1
    }
    var Ze, be, Po, Ye = u(() => {
        f();
        So();
        X();
        Ze = null, be = null, Po = !1
    });

    function Qs(e) {
        Js(e.analytics_Storage ? 1 : 0), Wt = e
    }

    function Da() {
        Js(2)
    }

    function Js(e) {
        k(36, e.toString())
    }

    function el(e) {
        Wt = e, T(47)
    }

    function Vs() {
        Zs && (T(47), Zs = !1)
    }
    var Wt, Zs, Hr = u(() => {
        f();
        Ye();
        X();
        Wt = null, Zs = !0
    });
    var Oe = {};
    W(Oe, {
        callback: () => Rt,
        callbacks: () => dt,
        clear: () => Ta,
        consent: () => da,
        consentv2: () => To,
        data: () => $,
        electron: () => Vr,
        id: () => Te,
        metadata: () => ca,
        save: () => Ot,
        session: () => Yr,
        shortid: () => wo,
        start: () => hu,
        stop: () => bu,
        user: () => Ao
    });

    function hu() {
        var l, c, b;
        let e = Ue && "userAgent" in Ue ? Ue.userAgent : "",
            t = (b = typeof Intl != "undefined" && ((c = (l = Intl == null ? void 0 : Intl.DateTimeFormat()) == null ? void 0 : l.resolvedOptions()) == null ? void 0 : c.timeZone)) != null ? b : "",
            o = new Date().getTimezoneOffset().toString(),
            r = w && w.title ? w.title : "";
        Vr = e.indexOf("Electron") > 0 ? 1 : 0;
        let i = Yr(),
            n = Ao();
        $ = {
            projectId: p.projectId || me(se.host),
            userId: n.id,
            sessionId: i.session,
            pageNum: i.count
        }, p.lean = p.track && i.upgrade !== null ? i.upgrade === 0 : p.lean, p.upload = p.track && typeof p.upload === "string" && i.upload && i.upload.length > "https://".length ? i.upload : p.upload, k(0, e), k(3, r), k(1, xt(se.href, !!Vr)), k(2, w.referrer), k(15, yu()), k(16, w.documentElement.attributes.lang), k(17, w.documentElement.attributes.dir), k(28, n.dob.toString()), k(29, n.version.toString()), k(34, t), k(35, o), j(0, i.ts), j(1, 0), j(35, Vr), Ue && k(9, Ue.language), kt && (j(14, Math.round(kt.width)), j(15, Math.round(kt.height)));
        for (let v of p.cookies) {
            let E = ka(v);
            E && bo(v, E)
        }
        ft = {
            ad_Storage: p.track ? "granted" : "denied",
            analytics_Storage: p.track ? "granted" : "denied"
        };
        let s = ol(ft, 0);
        Qs(s), rl(n)
    }

    function bu() {
        $ = null, ft = null, dt.forEach(e => {
            e.called = !1
        })
    }

    function ca(e, t = !0, o = !1, r = !1) {
        let i = p.lean ? 0 : 1,
            n = !1;
        $ && (i || t === !1) && (e($, !p.lean, r ? ft : void 0), n = !0), (o || !n) && dt.push({
            callback: e,
            wait: t,
            recall: o,
            called: n,
            consentInfo: r
        })
    }

    function Te() {
        return $ ? [$.userId, $.sessionId, $.pageNum].join(".") : ""
    }

    function da(e = !0) {
        if (!e) {
            To();
            return
        }
        To({
            ad_Storage: "granted",
            analytics_Storage: "granted"
        }), Da()
    }

    function To(e = gu, t = 1) {
        ft = {
            ad_Storage: tl(e.ad_Storage),
            analytics_Storage: tl(e.analytics_Storage)
        }, Rt(!0);
        let o = ol(ft, t);
        if (!o.analytics_Storage) {
            p.track = !1, Co("_clsk", "", -Number.MAX_VALUE), Co("_clck", "", -Number.MAX_VALUE), Bt(), setTimeout(jr, 250);
            return
        }
        ce() && (p.track = !0, rl(Ao(), 1), Ot(), el(o), Da())
    }

    function ol(e, t) {
        return {
            source: t,
            ad_Storage: e.ad_Storage === "granted" ? 1 : 0,
            analytics_Storage: e.analytics_Storage === "granted" ? 1 : 0
        }
    }

    function tl(e) {
        return typeof e == "string" ? e.toLowerCase() : "denied"
    }

    function Ta() {
        Co("_clsk", "", 0)
    }

    function yu() {
        if (p.track) {
            let e = Nn("_cltk");
            return e == null && (e = wo(), kn("_cltk", e)), e
        } else return wo()
    }

    function Rt(e = !1) {
        let t = p.lean ? 0 : 1;
        xu(t, e)
    }

    function Ot() {
        if (!$ || !p.track) return;
        let e = Math.round(Date.now()),
            t = p.upload && typeof p.upload === "string" ? p.upload.replace("https://", "") : "",
            o = p.lean ? 0 : 1;
        Co("_clsk", [$.sessionId, e, $.pageNum, o, t].join("|"), 1)
    }

    function xu(e, t = !1) {
        if (dt.length > 0)
            for (let o = 0; o < dt.length; o++) {
                let r = dt[o];
                r.callback && (!r.called && !t || r.consentInfo && t) && (!r.wait || e) && (r.callback($, !p.lean, r.consentInfo ? ft : void 0), r.called = !0, r.recall || (dt.splice(o, 1), o--))
            }
    }

    function rl(e, t = null) {
        t = t === null ? e.consent : t;
        let o = Math.ceil((Date.now() + 365 * 864e5) / 864e5),
            r = e.dob === 0 ? p.dob === null ? 0 : p.dob : e.dob;
        if (e.expiry === null || Math.abs(o - e.expiry) >= 1 || e.consent !== t || e.dob !== r) {
            let i = [$.userId, 2, o.toString(36), t, r];
            Co("_clck", i.join("|"), 365)
        }
    }

    function wo() {
        return Math.floor(Math.random() * Math.pow(2, 32)).toString(36)
    }

    function Yr() {
        let e = {
                session: wo(),
                ts: Math.round(Date.now()),
                count: 1,
                upgrade: null,
                upload: ""
            },
            t = ka("_clsk", !p.includeSubdomains);
        if (t) {
            let o = t.includes("^") ? t.split("^") : t.split("|");
            o.length >= 5 && e.ts - Qe(o[1]) < I.SessionTimeout && (e.session = o[0], e.count = Qe(o[2]) + 1, e.upgrade = Qe(o[3]), e.upload = o.length >= 6 ? `https://${o[5]}/${o[4]}` : `https://${o[4]}`)
        }
        return e
    }

    function Qe(e, t = 10) {
        return parseInt(e, t)
    }

    function Ao() {
        let e = {
                id: wo(),
                version: 0,
                expiry: null,
                consent: 0,
                dob: 0
            },
            t = ka("_clck", !p.includeSubdomains);
        if (t && t.length > 0) {
            let o = t.includes("^") ? t.split("^") : t.split("|");
            o.length > 1 && (e.version = Qe(o[1])), o.length > 2 && (e.expiry = Qe(o[2], 36)), o.length > 3 && Qe(o[3]) === 1 && (e.consent = 1), o.length > 4 && Qe(o[1]) > 1 && (e.dob = Qe(o[4])), p.track = p.track || e.consent === 1, e.id = p.track ? o[0] : e.id
        }
        return e
    }

    function ka(e, t = !1) {
        let o = In(e);
        return o == null ? null : t ? o.endsWith("~1") ? o.substring(0, o.length - 2) : null : o
    }

    function Co(e, t, o) {
        (p.track || t == "") && En(e, t, o)
    }
    var $, dt, Vr, ft, gu, ie = u(() => {
        te();
        f();
        Ke();
        et();
        J();
        St();
        vt();
        Hr();
        Ye();
        ve();
        xo();
        P();
        P();
        $ = null, dt = [], Vr = 0, ft = null, gu = {
            ad_Storage: "denied",
            analytics_Storage: "denied"
        }
    });
    var Ct = {};
    W(Ct, {
        data: () => h,
        envelope: () => ba,
        start: () => vu,
        stop: () => Su
    });

    function vu() {
        let e = $;
        h = {
            version: Vt,
            sequence: 0,
            start: 0,
            duration: 0,
            projectId: e.projectId,
            userId: e.userId,
            sessionId: e.sessionId,
            pageNum: e.pageNum,
            upload: 0,
            end: 0,
            applicationPlatform: 0,
            url: ""
        }
    }

    function Su() {
        h = null
    }

    function ba(e) {
        return h.start = h.start + h.duration, h.duration = g() - h.start, h.sequence++, h.upload = 0, h.end = e ? 1 : 0, h.applicationPlatform = 0, h.url = xt(se.href, !1, !0), [h.version, h.sequence, h.start, h.duration, h.projectId, h.userId, h.sessionId, h.pageNum, h.upload, h.end, h.applicationPlatform, h.url]
    }
    var h, At = u(() => {
        f();
        vt();
        N();
        ri();
        ie();
        P();
        h = null
    });

    function Na() {
        Fr = []
    }

    function $o(e) {
        if (Fr && Fr.indexOf(e.message) === -1) {
            let t = p.report;
            if (t && t.length > 0) {
                let o = {
                    v: h.version,
                    p: h.projectId,
                    u: h.userId,
                    s: h.sessionId,
                    n: h.pageNum
                };
                e.message && (o.m = e.message), e.stack && (o.e = e.stack);
                let r = new XMLHttpRequest;
                r.open("POST", t, !0), r.send(JSON.stringify(o)), Fr.push(e.message)
            }
        }
        return e
    }
    var Fr, Vo = u(() => {
        J();
        At()
    });

    function il() {
        zt = !0, Uo(), mi(), Na()
    }

    function al() {
        Na(), mi(), oi(), zt = !1
    }

    function ce() {
        return zt
    }

    function nl() {
        try {
            return zt === !1 && typeof Promise != "undefined" && "now" in Date && "now" in performance && typeof WeakMap != "undefined"
        } catch (e) {
            return !1
        }
    }

    function sl(e) {
        if (e === null || zt) return !1;
        for (let t in e) t in p && (p[t] = e[t]);
        return !0
    }

    function nn() {
        zt && (Xt("clarity", "suspend"), Bt())
    }
    var zt, et = u(() => {
        f();
        Ke();
        J();
        Vo();
        G();
        N();
        zo();
        zt = !1
    });
    var Ea = {};
    W(Ea, {
        start: () => ll,
        stop: () => Du
    });

    function ll() {
        ll.dn = 3, pn(), Xs()
    }

    function Du() {
        qs()
    }
    var pl = u(() => {
        L();
        Se();
        oo()
    });
    var Ia = {};
    W(Ia, {
        start: () => ul,
        stop: () => ku
    });

    function ul() {
        ul.dn = 8, ks(), es(), is(), cs(), ls(), bs(), Ps(), Rs(), Gn(), vs()
    }

    function ku() {
        Is(), os(), ns(), gs(), us(), ys(), Cs(), Os(), Qn(), Ts()
    }
    var ml = u(() => {
        L();
        Oi();
        _i();
        Li();
        Ui();
        zi();
        Fi();
        Ir();
        Xi();
        Nr();
        Gi()
    });

    function wa() {
        wa.dn = 21, gt = {}, gn(dl)
    }

    function cl() {
        gt = {}, Xr = []
    }

    function dl(e) {
        dl.dn = 22;
        let t = g();
        si(6, t), Xr.push({
            time: t,
            mutation: e
        }), Nu(), V(Nt), O(lt)()
    }

    function Nu() {
        let e = {
            id: Te(),
            cost: 3
        };
        for (Go(e); Xr.length > 0;) {
            let t = Xr.shift();
            Eu(t.mutation), We(6, t.time)
        }
        Iu(), Zo(e)
    }

    function Eu(e) {
        Pt(w), Pa(e.modifiedNodes, 4), Pa(e.addedNodes, 1), Pa(e.removedNodes, 2)
    }

    function Pa(e, t) {
        let o = e ? e.length : 0;
        for (let r = 0; r < o; r++) {
            let i = e[r];
            t === 1 ? Cr(i, t) : wr(i, t)
        }
    }

    function Iu() {
        let e = g();
        Object.keys(gt).length > 1e4 && (gt = {}, oe(38));
        for (let t of Object.keys(gt)) {
            let o = gt[t];
            e > o[1] + 3e4 && delete gt[t]
        }
    }
    var Xr, gt, fl = u(() => {
        f();
        ue();
        L();
        Ae();
        G();
        N();
        Re();
        ie();
        ve();
        Xo();
        ao();
        he();
        no();
        Be();
        oa();
        P();
        P();
        ta();
        Xr = [], gt = {}
    });
    var Ca = {};
    W(Ca, {
        hashText: () => wt,
        start: () => gl,
        stop: () => wu
    });

    function gl() {
        gl.dn = 20, An(), _n(), wi(), wa(), Ar()
    }

    function wu() {
        Hn(), Ci(), cl(), Mn()
    }
    var Aa = u(() => {
        L();
        ra();
        ao();
        he();
        fl();
        Be();
        he()
    });

    function hl(e) {
        return S(this, null, function*() {
            let o = [g(), e];
            switch (e) {
                case 29:
                    o.push(R.fetchStart), o.push(R.connectStart), o.push(R.connectEnd), o.push(R.requestStart), o.push(R.responseStart), o.push(R.responseEnd), o.push(R.domInteractive), o.push(R.domComplete), o.push(R.loadEventStart), o.push(R.loadEventEnd), o.push(R.redirectCount), o.push(R.size), o.push(R.type), o.push(R.protocol), o.push(R.encodedSize), o.push(R.decodedSize), Mo(), x(o);
                    break
            }
        })
    }
    var bl = u(() => {
        f();
        N();
        nt();
        qr()
    });

    function Mo() {
        R = null
    }

    function yl(e) {
        R = {
            fetchStart: Math.round(e.fetchStart),
            connectStart: Math.round(e.connectStart),
            connectEnd: Math.round(e.connectEnd),
            requestStart: Math.round(e.requestStart),
            responseStart: Math.round(e.responseStart),
            responseEnd: Math.round(e.responseEnd),
            domInteractive: Math.round(e.domInteractive),
            domComplete: Math.round(e.domComplete),
            loadEventStart: Math.round(e.loadEventStart),
            loadEventEnd: Math.round(e.loadEventEnd),
            redirectCount: Math.round(e.redirectCount),
            size: e.transferSize ? e.transferSize : 0,
            type: e.type,
            protocol: e.nextHopProtocol,
            encodedSize: e.encodedBodySize ? e.encodedBodySize : 0,
            decodedSize: e.decodedBodySize ? e.decodedBodySize : 0
        }, hl(29)
    }
    var R, qr = u(() => {
        f();
        bl();
        R = null
    });

    function xl() {
        PerformanceObserver.supportedEntryTypes ? vl() : F(3, 0)
    }

    function vl() {
        vl.dn = 26;
        try {
            ht && ht.disconnect(), ht = new PerformanceObserver(O(Sl));
            for (let e of Cu) PerformanceObserver.supportedEntryTypes.indexOf(e) >= 0 && (e === "layout-shift" && de(9, 0), ht.observe({
                type: e,
                buffered: !0
            }))
        } catch (e) {
            F(3, 1)
        }
    }

    function Sl(e) {
        Sl.dn = 27, Au(e.getEntries())
    }

    function Au(e) {
        for (let t = 0; t < e.length; t++) {
            let o = e[t];
            switch (o.entryType) {
                case "navigation":
                    yl(o);
                    break;
                case "resource":
                    let r = o.name;
                    k(4, Mu(r)), (r === p.upload || r === p.fallback) && j(28, o.duration);
                    break;
                case "longtask":
                    oe(7);
                    break;
                case "first-input":
                    j(10, o.processingStart - o.startTime);
                    break;
                case "layout-shift":
                    o.hadRecentInput || de(9, o.value * 1e3);
                    break;
                case "largest-contentful-paint":
                    j(8, o.startTime);
                    break
            }
        }
    }

    function Tl() {
        ht && ht.disconnect(), ht = null
    }

    function Mu(e) {
        try {
            return new URL(e).host
        } catch (t) {
            return ""
        }
    }
    var ht, Cu, Dl = u(() => {
        f();
        L();
        J();
        Ae();
        Ye();
        ve();
        Se();
        qr();
        Cu = ["navigation", "resource", "longtask", "first-input", "layout-shift", "largest-contentful-paint", "event"]
    });
    var Ra = {};
    W(Ra, {
        start: () => kl,
        stop: () => Ou
    });

    function kl() {
        kl.dn = 25, Mo(), xl()
    }

    function Ou() {
        Tl(), Mo()
    }
    var Nl = u(() => {
        L();
        qr();
        Dl()
    });

    function jr(e = null) {
        nl() && (dn(), sl(e), il(), Ws(), El.forEach(t => O(t.start)()))
    }

    function Bt() {
        ce() && (El.slice().reverse().forEach(e => O(e.stop)()), Bs(), al(), fn())
    }
    var El, Ke = u(() => {
        f();
        et();
        Ae();
        G();
        ri();
        _r();
        pl();
        ml();
        Aa();
        Nl();
        P();
        _r();
        Aa();
        El = [Ea, Ca, Ia, Ra]
    });

    function wl(e, t) {
        Il = t, e.analytics.subscribe("page_viewed", () => {
            Uo()
        }), e.analytics.subscribe("search_submitted", o => {
            bt(o, 210)
        }), e.analytics.subscribe("cart_viewed", o => {
            bt(o, 247)
        }), e.analytics.subscribe("checkout_completed", o => {
            bt(o, 201)
        }), e.analytics.subscribe("checkout_started", o => {
            bt(o, 207)
        }), e.analytics.subscribe("product_added_to_cart", o => {
            bt(o, 204)
        }), e.analytics.subscribe("product_removed_from_cart", o => {
            bt(o, 246)
        }), e.analytics.subscribe("product_viewed", o => {
            bt(o, 245)
        })
    }

    function bt(e, t) {
        var a, s, l, c, b, v, E, A, M, U, Y, ee, yt, _a, La, Ha, Ua, Wa, Ba;
        let o, r;
        t === 204 || t === 246 ? (o = (c = (l = (s = (a = e.data) == null ? void 0 : a.cartLine) == null ? void 0 : s.merchandise) == null ? void 0 : l.product) == null ? void 0 : c.title.substring(0, Ro), r = o = (A = (E = (v = (b = e.data) == null ? void 0 : b.cartLine) == null ? void 0 : v.merchandise) == null ? void 0 : E.product) == null ? void 0 : A.url.substring(0, Ro)) : t === 245 && (o = (Y = (U = (M = e.data) == null ? void 0 : M.productVariant) == null ? void 0 : U.product) == null ? void 0 : Y.title.substring(0, Ro), r = (_a = (yt = (ee = e.data) == null ? void 0 : ee.productVariant) == null ? void 0 : yt.product) == null ? void 0 : _a.url.substring(0, Ro));
        let i = {
                time: g(e.timestamp),
                event: 49,
                data: {
                    type: t,
                    productTitle: o,
                    productUrl: r
                }
            },
            n = (Ba = (Wa = (Ua = (Ha = (La = e.context) == null ? void 0 : La.window) == null ? void 0 : Ha.location) == null ? void 0 : Ua.href) == null ? void 0 : Wa.substring(0, Ro)) != null ? Ba : "";
        Lu(i, n)
    }

    function Lu(e, t) {
        var c, b;
        let o = [e.time, e.event, e.data.type];
        (c = e.data.productTitle) != null && c.length && o.push(e.data.productTitle), (b = e.data.productUrl) != null && b.length && o.push(e.data.productUrl);
        let r = JSON.stringify(Hu(Il, t)),
            i = `[${[JSON.stringify(o)]}]`,
            n = "",
            a = {
                e: r,
                a: i,
                p: n
            },
            s = `{"e":${a.e},"a":${a.a}}`,
            l = new XMLHttpRequest;
        l.open("POST", Pl, !0), l.timeout = 15e3, l.withCredentials = !0, l.send(s)
    }

    function Hu(e, t) {
        let o = Yr(),
            r = Ao();
        return Pl = o.upload, [Vt, _u, 0, 0, e, r.id, o.session, o.count, 0, 0, 0, t]
    }
    var Il, Pl, _u, Ro, Cl = u(() => {
        f();
        Ke();
        N();
        ie();
        Il = null, Pl = null, _u = 255, Ro = 255
    });
    var Al = Hl(Oa => {
        ja();
        Ke();
        P();
        ur();
        Cl();
        var Wu = ["/checkouts/"];
        Gr(e => S(null, null, function*() {
            var t;
            try {
                let o = (t = e.settings.projectId) == null ? void 0 : t.trim();
                if (o == null || o === "") {
                    console.error("Clarity Project ID is required in settings. Exiting Clarity pixel...");
                    return
                }
                if (yield pr(e), wl(e, o), !Bu(e.init.context.window)) return;
                let r = yield zu(o);
                yield wn(e, r), jr(r)
            } catch (o) {
                console.error("Clarity pixel failed to start...", o)
            }
        }));
        var Bu = e => {
                let t = e.location.pathname;
                return Wu.some(o => t.includes(o))
            },
            zu = e => S(null, null, function*() {
                let t = yield fetch(`https://www.clarity.ms/tag/shopify/${e}`);
                if (!t.ok) throw new Error(`Failed to fetch Clarity configs: ${t.statusText}`);
                return t.json()
            })
    });
    var Eh = Wl(Al());
})();