(() => {
    var Nt = Object.create;
    var er = Object.defineProperty;
    var Ot = Object.getOwnPropertyDescriptor;
    var yt = Object.getOwnPropertyNames;
    var Dt = Object.getPrototypeOf,
        bt = Object.prototype.hasOwnProperty;
    var n = (r, t) => () => (r && (t = r(r = 0)), t);
    var Rt = (r, t) => () => (t || r((t = {
        exports: {}
    }).exports, t), t.exports);
    var kt = (r, t, o, e) => {
        if (t && typeof t == "object" || typeof t == "function")
            for (let i of yt(t)) !bt.call(r, i) && i !== o && er(r, i, {
                get: () => t[i],
                enumerable: !(e = Ot(t, i)) || e.enumerable
            });
        return r
    };
    var Ft = (r, t, o) => (o = r != null ? Nt(Dt(r)) : {}, kt(t || !r || !r.__esModule ? er(o, "default", {
        value: r,
        enumerable: !0
    }) : o, r));
    var _ = (r, t, o) => new Promise((e, i) => {
        var s = p => {
                try {
                    u(o.next(p))
                } catch (l) {
                    i(l)
                }
            },
            m = p => {
                try {
                    u(o.throw(p))
                } catch (l) {
                    i(l)
                }
            },
            u = p => p.done ? e(p.value) : Promise.resolve(p.value).then(s, m);
        u((o = o.apply(r, t)).next())
    });
    var nr, sr = n(() => {
        nr = "WebPixel::Render"
    });
    var v, mr = n(() => {
        sr();
        v = r => shopify.extend(nr, r)
    });
    var pr = n(() => {
        mr()
    });
    var ar = n(() => {
        pr()
    });
    var cr, S, w, $t, Jt, j = n(() => {
        "use strict";
        cr = "sc-static.net", S = "https://", w = "snapchat.com", $t = S + "tr." + w, Jt = S + "tr6." + w
    });
    var fr, ur = n(() => {
        "use strict";
        j();
        fr = S + cr + "/scevent.min.js"
    });
    var E, L = n(() => {
        "use strict";
        E = {}
    });

    function dr(r) {
        P = r
    }
    var P, Y = n(() => {
        "use strict"
    });

    function xr(r) {
        E.snaptr("init", r)
    }
    var _r = n(() => {
        "use strict";
        L()
    });
    var Er, Tr, lr, gr, Cr, Ar, hr, C = n(() => {
        "use strict";
        Er = "checkout_completed", Tr = "checkout_started", lr = "page_viewed", gr = "payment_info_submitted", Cr = "product_added_to_cart", Ar = "product_viewed", hr = "search_submitted"
    });

    function Ir(r) {
        return typeof r == "number"
    }
    var Sr = n(() => {
        "use strict"
    });

    function q(r) {
        return !!r && typeof r == "object"
    }
    var X = n(() => {
        "use strict"
    });

    function x(r) {
        return typeof r == "string"
    }
    var A = n(() => {
        "use strict"
    });

    function a(r) {
        return (q(r) || x(r)) && Ir(r.length) ? r.length : 0
    }
    var b = n(() => {
        "use strict";
        Sr();
        X();
        A()
    });

    function h(r) {
        var t, o, e, i, s, m, u, p;
        return {
            client_dedup_id: r,
            user_email: (o = (t = P) == null ? void 0 : t.customer) == null ? void 0 : o.email,
            user_phone_number: (i = (e = P) == null ? void 0 : e.customer) == null ? void 0 : i.phone,
            firstname: (m = (s = P) == null ? void 0 : s.customer) == null ? void 0 : m.firstName,
            lastname: (p = (u = P) == null ? void 0 : u.customer) == null ? void 0 : p.lastName
        }
    }
    var R = n(() => {
        "use strict";
        Y()
    });

    function Pr(r, t) {
        var e, i, s, m, u, p;
        let o = h(r);
        return t.email && a(t.email) && (o.user_email = t.email), t.phone && a(t.phone) ? o.user_phone_number = t.phone : (e = t.shippingAddress) != null && e.phone && a(t.shippingAddress.phone) && (o.user_phone_number = t.shippingAddress.phone), (i = t.shippingAddress) != null && i.firstName && a(t.shippingAddress.firstName) && (o.firstname = t.shippingAddress.firstName), (s = t.shippingAddress) != null && s.lastName && a(t.shippingAddress.lastName) && (o.lastname = t.shippingAddress.lastName), (m = t.shippingAddress) != null && m.country && a(t.shippingAddress.country) && (o.geo_country = t.shippingAddress.country), (u = t.shippingAddress) != null && u.city && a(t.shippingAddress.city) && (o.geo_city = t.shippingAddress.city), (p = t.shippingAddress) != null && p.zip && a(t.shippingAddress.zip) && (o.geo_postal_code = t.shippingAddress.zip), o
    }
    var Nr = n(() => {
        "use strict";
        b();
        R()
    });

    function Or(r) {
        let t = [];
        for (let o = 0; o < r.length; o++) r[o] && t.push(String(r[o].variant_id));
        return t
    }
    var yr = n(() => {
        "use strict"
    });

    function Dr(r) {
        return r.map(t => ({
            title: t.title || "",
            quantity: t.quantity,
            product_id: t.variant.product.id,
            variant_id: t.variant.id,
            sku: t.variant.sku || "",
            variant_title: t.variant.title,
            product_vendor: t.variant.product.vendor,
            price: t.variant.price.amount
        }))
    }
    var br = n(() => {
        "use strict"
    });

    function N(r, t) {
        var s;
        let o = Dr(t.lineItems),
            e = Or(o),
            i = Pr(r, t);
        return i.brands = o.filter(m => a(m.product_vendor) > 0).map(m => m.product_vendor), i.item_ids = e, i.number_items = e.length, i.description = JSON.stringify(o), i.price = t.totalPrice.amount, i.currency = t.currencyCode, (s = t.order) != null && s.id && a(t.order.id) && (i.transaction_id = t.order.id), i
    }
    var H = n(() => {
        "use strict";
        b();
        Nr();
        yr();
        br()
    });
    var Rr, kr = n(() => {
        "use strict";
        Rr = "_scid"
    });

    function Fr(r, t) {
        try {
            return r()
        } catch (o) {
            return t
        }
    }
    var Ur = n(() => {
        "use strict"
    });

    function Ut(r) {
        let t = -1,
            o = "",
            e = r && a(r);
        if (e)
            for (;
                (t += 1) < e;) {
                let i = r.charCodeAt(t),
                    s = t + 1 < e ? r.charCodeAt(t + 1) : 0;
                55296 <= i && i <= 56319 && 56320 <= s && s <= 57343 && (i = 65536 + ((i & 1023) << 10) + (s & 1023), t += 1), i <= 127 ? o += k(i) : i <= 2047 ? o += k(192 | i >>> 6 & 31, 128 | i & 63) : i <= 65535 ? o += k(224 | i >>> 12 & 15, 128 | i >>> 6 & 63, 128 | i & 63) : i <= 2097151 && (o += k(240 | i >>> 18 & 7, 128 | i >>> 12 & 63, 128 | i >>> 6 & 63, 128 | i & 63))
            }
        return o
    }

    function c(r, t) {
        let o = (r & 65535) + (t & 65535);
        return (r >> 16) + (t >> 16) + (o >> 16) << 16 | o & 65535
    }

    function Vt(r) {
        let t = "",
            o = a(r);
        for (let e = 0; e < o; e += 1) {
            let i = r.charCodeAt(e);
            t += Vr.charAt(i >>> 4 & 15) + Vr.charAt(i & 15)
        }
        return t
    }

    function wt(r) {
        let t = "",
            o = a(r) * 32;
        for (let e = 0; e < o; e += 8) t += k(r[e >> 5] >>> 24 - e % 32 & 255);
        return t
    }

    function Lt(r) {
        let t = a(r) * 8,
            o = Array(a(r) >> 2),
            e = a(o),
            i;
        for (i = 0; i < e; i += 1) o[i] = 0;
        for (i = 0; i < t; i += 8) o[i >> 5] |= (r.charCodeAt(i / 8) & 255) << 24 - i % 32;
        return o
    }

    function T(r, t) {
        return r >>> t | r << 32 - t
    }

    function wr(r, t) {
        return r >>> t
    }

    function Ht(r) {
        return T(r, 7) ^ T(r, 18) ^ wr(r, 3)
    }

    function Mt(r) {
        return T(r, 17) ^ T(r, 19) ^ wr(r, 10)
    }

    function Gt(r, t) {
        let o = [1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225],
            e = new Array(64),
            i, s, m, u, p, l, D, U, V, d, B, ir;
        for (r[t >> 5] |= 128 << 24 - t % 32, r[(t + 64 >> 9 << 4) + 15] = t, V = 0; V < a(r); V += 16) {
            for (i = o[0], s = o[1], m = o[2], u = o[3], p = o[4], l = o[5], D = o[6], U = o[7], d = 0; d < 64; d += 1) d < 16 ? e[d] = r[d + V] : e[d] = c(c(c(Mt(e[d - 2]), e[d - 7]), Ht(e[d - 15])), e[d - 16]), B = c(c(c(c(U, T(p, 6) ^ T(p, 11) ^ T(p, 25)), p & l ^ ~p & D), Kt[d]), e[d]), ir = c(T(i, 2) ^ T(i, 13) ^ T(i, 22), i & s ^ i & m ^ s & m), U = D, D = l, l = p, p = c(u, B), u = m, m = s, s = i, i = c(B, ir);
            o[0] = c(i, o[0]), o[1] = c(s, o[1]), o[2] = c(m, o[2]), o[3] = c(u, o[3]), o[4] = c(p, o[4]), o[5] = c(l, o[5]), o[6] = c(D, o[6]), o[7] = c(U, o[7])
        }
        return o
    }

    function F(r) {
        return Fr(() => (r = Ut(x(r) ? r : ""), Vt(wt(Gt(Lt(r), a(r) * 8)))), "")
    }
    var k, Vr, Kt, $ = n(() => {
        "use strict";
        b();
        Ur();
        A();
        k = String.fromCharCode, Vr = "0123456789abcdef";
        Kt = [1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998]
    });

    function Lr(r) {
        return x(r) ? r.toLowerCase() : ""
    }
    var Hr = n(() => {
        "use strict";
        A()
    });

    function M(r) {
        return x(r) ? r.trim() : ""
    }
    var J = n(() => {
        "use strict";
        A()
    });

    function Mr(r) {
        return Lr(M(r))
    }
    var Kr = n(() => {
        "use strict";
        Hr();
        J()
    });
    var Gr, Q = n(() => {
        "use strict";
        Gr = Array.isArray || function(r) {
            return Object.prototype.toString.call(r) === "[object Array]"
        }
    });
    var Wr = n(() => {
        "use strict";
        X()
    });
    var zr = n(() => {
        "use strict";
        Q();
        A();
        Wr()
    });
    var Br = n(() => {
        "use strict"
    });
    var vr = n(() => {
        "use strict";
        Q();
        zr();
        Br()
    });

    function jr(r) {
        return x(r) ? r.toUpperCase() : ""
    }
    var Yr = n(() => {
        "use strict";
        A()
    });
    var qr = n(() => {
        "use strict";
        A()
    });

    function Z(r, t) {
        return jr(M(r)).replace(t || /[^\w]/g, "")
    }
    var Xr = n(() => {
        "use strict";
        vr();
        b();
        $();
        J();
        Yr();
        qr()
    });

    function O(r, t) {
        return _(this, null, function*() {
            let o = yield t.cookie.get(Rr), e = r.email !== null ? F(Mr(r.email)) : "";
            K = K || /[^\w]/g;
            let i = r.phone !== null ? F(Z(r.phone, K)) : r.shippingAddress && r.shippingAddress.phone != null ? F(Z(r.shippingAddress.phone, K)) : "";
            return {
                hashedEmail: e,
                hashedPhone: i,
                cookie1: o
            }
        })
    }
    var K, G = n(() => {
        "use strict";
        kr();
        $();
        Kr();
        Xr()
    });
    var $r, Jr = n(() => {
        "use strict";
        $r = "/scs/shopify"
    });

    function y(r, t) {
        let {
            hashedEmail: o,
            hashedPhone: e,
            cookie1: i
        } = r, s = t.settings.pixelId;
        fetch(S + "tr." + w + $r, {
            method: "POST",
            body: `pid=${s}&u_hem=${o}&u_hpn=${e}&u_c1=${i}`,
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            }
        })
    }
    var W = n(() => {
        "use strict";
        j();
        Jr()
    });
    var Qr, rr, Zr, rt, tt, ot, it, et, g = n(() => {
        "use strict";
        Qr = "ADD_BILLING", rr = "ADD_CART", Zr = "shopify-wpe", rt = "PAGE_VIEW", tt = "PURCHASE", ot = "SEARCH", it = "START_CHECKOUT", et = "VIEW_CONTENT"
    });

    function f(r, t = {}) {
        t.integration = Zr, E.snaptr("track", r, t)
    }
    var I = n(() => {
        "use strict";
        g();
        L()
    });

    function nt(r) {
        r.analytics.subscribe(gr, t => _(null, null, function*() {
            let o = N(t.id, t.data.checkout);
            o.cookie1 = t.clientId;
            let e = yield O(t.data.checkout, r.browser);
            y(e, r), f(Qr, o)
        }))
    }
    var st = n(() => {
        "use strict";
        C();
        H();
        G();
        W();
        I();
        g()
    });

    function mt(r) {
        r.analytics.subscribe(Er, t => _(null, null, function*() {
            let o = N(t.id, t.data.checkout);
            o.cookie1 = t.clientId;
            let e = yield O(t.data.checkout, r.browser);
            y(e, r), f(tt, o)
        }))
    }
    var pt = n(() => {
        "use strict";
        C();
        H();
        G();
        W();
        I();
        g()
    });

    function at(r) {
        r.analytics.subscribe(Tr, t => _(null, null, function*() {
            let o = N(t.id, t.data.checkout);
            o.cookie1 = t.clientId;
            let e = yield O(t.data.checkout, r.browser);
            y(e, r), f(it, o)
        }))
    }
    var ct = n(() => {
        "use strict";
        C();
        H();
        G();
        W();
        I();
        g()
    });

    function ft(r) {
        r.analytics.subscribe(lr, t => {
            let o = h(t.id);
            o.cookie1 = t.clientId, f(rt, o)
        })
    }
    var ut = n(() => {
        "use strict";
        C();
        R();
        I();
        g()
    });

    function tr(r) {
        let t = {};
        return r.replace(/[?&]+([^=&]+)=([^&]*)/gi, (o, e, i) => (t[e] = i, i)), t
    }
    var dt = n(() => {
        "use strict"
    });

    function xt(r, t) {
        let o = "";
        try {
            let e = new URL(r),
                i = e.pathname.split("/");
            if (i[i.length - 1] === "search") o = tr(r).q;
            else if (t) {
                let s = new URL(t);
                if (s.hostname === e.hostname) {
                    let m = s.pathname.split("/");
                    m[m.length - 1] === "search" && (o = tr(s.href).q)
                }
            }
        } catch (e) {}
        return o
    }
    var _t = n(() => {
        "use strict";
        dt()
    });

    function z(r, t, o, e) {
        var m;
        let i = h(r);
        i.item_category = t.product.id, i.item_ids = [String(t.id)], i.description = (m = t.title) == null ? void 0 : m.trim(), i.price = t.price.amount, i.currency = t.price.currencyCode;
        let s = xt(o, e);
        return s !== "" && (i.search_string = s), i
    }
    var or = n(() => {
        "use strict";
        R();
        _t()
    });

    function Et(r) {
        r.analytics.subscribe(Cr, t => {
            let o = t.data.cartLine;
            if (o !== null) {
                let e = z(t.id, o.merchandise, t.context.window.location.href, t.context.document.referrer);
                e.cookie1 = t.clientId, f(rr, e)
            } else f(rr)
        })
    }
    var Tt = n(() => {
        "use strict";
        C();
        or();
        I();
        g()
    });

    function lt(r) {
        r.analytics.subscribe(Ar, t => {
            let o = z(t.id, t.data.productVariant, t.context.window.location.href, t.context.document.referrer);
            o.cookie1 = t.clientId, f(et, o)
        })
    }
    var gt = n(() => {
        "use strict";
        C();
        or();
        I();
        g()
    });

    function Ct(r) {
        r.analytics.subscribe(hr, t => {
            let o = h(t.id);
            o.search_string = t.data.searchResult.query, f(ot, o)
        })
    }
    var At = n(() => {
        "use strict";
        C();
        R();
        I();
        g()
    });

    function ht(r) {
        xr(r.settings.pixelId), dr(r.init.data), ft(r), Ct(r), lt(r), Et(r), nt(r), at(r), mt(r)
    }
    var It = n(() => {
        "use strict";
        Y();
        _r();
        st();
        pt();
        ct();
        ut();
        Tt();
        gt();
        At()
    });
    var Pt = Rt(St => {
        "use strict";
        ar();
        ur();
        L();
        It();
        v(r => _(null, null, function*() {
            E.api = r, E.document = r.init.context.document, E.navigator = r.init.context.navigator, location.shopifyContext = E, importScripts(fr), yield E.shopifyReady, ht(r)
        }))
    });
    var Ke = Ft(Pt());
})();