(() => {
    var ze = Object.create;
    var xe = Object.defineProperty;
    var Pe = Object.getOwnPropertyDescriptor;
    var Je = Object.getOwnPropertyNames;
    var Ue = Object.getPrototypeOf,
        We = Object.prototype.hasOwnProperty;
    var u = (d, r) => () => (d && (r = d(d = 0)), r);
    var Xe = (d, r) => () => (r || d((r = {
        exports: {}
    }).exports, r), r.exports);
    var je = (d, r, c, s) => {
        if (r && typeof r == "object" || typeof r == "function")
            for (let t of Je(r)) !We.call(d, t) && t !== c && xe(d, t, {
                get: () => r[t],
                enumerable: !(s = Pe(r, t)) || s.enumerable
            });
        return d
    };
    var Fe = (d, r, c) => (c = d != null ? ze(Ue(d)) : {}, je(r || !d || !d.__esModule ? xe(c, "default", {
        value: d,
        enumerable: !0
    }) : c, d));
    var Ce = (d, r, c) => new Promise((s, t) => {
        var p = a => {
                try {
                    e(c.next(a))
                } catch (o) {
                    t(o)
                }
            },
            i = a => {
                try {
                    e(c.throw(a))
                } catch (o) {
                    t(o)
                }
            },
            e = a => a.done ? s(a.value) : Promise.resolve(a.value).then(p, i);
        e((c = c.apply(d, r)).next())
    });
    var Ee, Te = u(() => {
        Ee = "WebPixel::Render"
    });
    var h, Oe = u(() => {
        Te();
        h = d => shopify.extend(Ee, d)
    });
    var we = u(() => {
        Oe()
    });
    var De = u(() => {
        we()
    });
    var Se = Xe(Ie => {
        "use strict";
        De();
        h(({
            analytics: d,
            browser: r,
            settings: c,
            init: s
        }) => {
            console.log("Web pixel: 2.0.25");
            let t = ["product_added_to_cart", "cart_viewed", "product_removed_from_cart", "collection_viewed", "checkout_completed", "search_submitted", "product_viewed"];
            d.subscribe("all_events", e => Ce(Ie, null, function*() {
                try {
                    let a = p(),
                        o = {};
                    try {
                        let l = yield r.localStorage.getItem("stape_events");
                        l && (o = JSON.parse(l))
                    } catch (l) {
                        console.log("\u{1F680} ~ file: index.js:23 ~ analytics.subscribe ~ error:", l), o = {}
                    }
                    e.ecomm_pagetype = a, e.user_data = i(e), t.includes(e.name) && (o[Date.now() + "_" + e.name] = e, yield r.localStorage.setItem("stape_events", JSON.stringify(o)))
                } catch (a) {
                    console.log("errors", a)
                }
            }));

            function p() {
                let e = s.context.document.location.pathname;
                return e.includes("/collection") ? "category" : e.includes("/product") ? "product" : e.includes("/cart") ? "basket" : e === "/" ? "home" : e.includes("thank_you") || e.includes("thank-you") ? "purchase" : e.includes("/checkout") ? "basket" : "other"
            }

            function i(e) {
                var o, l, m, g, n, k, A, f, y, _, b, N, x, C, E, T, O, w, D, I, S, z, P, J, U, W, X, j, F, R, q, B, G, H, K, L, M, Q, V, Y, Z, $, v, ee, se, ae, de, re, ce, oe, te, le, ue, pe, ie, he, me, ge, ne, ke, Ae, fe, ye, _e, be, Ne;
                let a = {};
                return a.first_name = (m = (l = (o = e.data) == null ? void 0 : o.checkout) == null ? void 0 : l.billingAddress) != null && m.firstName ? e.data.checkout.billingAddress.firstName : (k = (n = (g = e.data) == null ? void 0 : g.checkout) == null ? void 0 : n.shippingAddress) != null && k.firstName ? e.data.checkout.shippingAddress.firstName : (f = (A = s == null ? void 0 : s.data) == null ? void 0 : A.customer) != null && f.firstName ? s.data.customer.firstName : null, a.last_name = (b = (_ = (y = e.data) == null ? void 0 : y.checkout) == null ? void 0 : _.billingAddress) != null && b.lastName ? e.data.checkout.billingAddress.lastName : (C = (x = (N = e.data) == null ? void 0 : N.checkout) == null ? void 0 : x.shippingAddress) != null && C.lastName ? e.data.checkout.shippingAddress.lastName : (T = (E = s == null ? void 0 : s.data) == null ? void 0 : E.customer) != null && T.lastName ? s.data.customer.lastName : null, a.email = (w = (O = e.data) == null ? void 0 : O.checkout) != null && w.email ? e.data.checkout.email : (I = (D = s == null ? void 0 : s.data) == null ? void 0 : D.customer) != null && I.email ? s.data.customer.email : null, a.phone = (P = (z = (S = e.data) == null ? void 0 : S.checkout) == null ? void 0 : z.billingAddress) != null && P.phone ? e.data.checkout.billingAddress.phone : (W = (U = (J = e.data) == null ? void 0 : J.checkout) == null ? void 0 : U.shippingAddress) != null && W.phone ? e.data.checkout.shippingAddress.phone : (j = (X = s == null ? void 0 : s.data) == null ? void 0 : X.customer) != null && j.phone ? s.data.customer.phone : null, a.city = (q = (R = (F = e.data) == null ? void 0 : F.checkout) == null ? void 0 : R.billingAddress) != null && q.city ? e.data.checkout.billingAddress.city : (H = (G = (B = e.data) == null ? void 0 : B.checkout) == null ? void 0 : G.shippingAddress) != null && H.city ? e.data.checkout.shippingAddress.city : null, a.country = (M = (L = (K = e.data) == null ? void 0 : K.checkout) == null ? void 0 : L.billingAddress) != null && M.countryCode ? e.data.checkout.billingAddress.countryCode : (Y = (V = (Q = e.data) == null ? void 0 : Q.checkout) == null ? void 0 : V.shippingAddress) != null && Y.countryCode ? e.data.checkout.shippingAddress.countryCode : null, a.zip = (v = ($ = (Z = e.data) == null ? void 0 : Z.checkout) == null ? void 0 : $.billingAddress) != null && v.zip ? e.data.checkout.billingAddress.zip : (ae = (se = (ee = e.data) == null ? void 0 : ee.checkout) == null ? void 0 : se.shippingAddress) != null && ae.zip ? e.data.checkout.shippingAddress.zip : null, a.region = (ce = (re = (de = e.data) == null ? void 0 : de.checkout) == null ? void 0 : re.billingAddress) != null && ce.provinceCode ? e.data.checkout.billingAddress.provinceCode : (le = (te = (oe = e.data) == null ? void 0 : oe.checkout) == null ? void 0 : te.shippingAddress) != null && le.provinceCode ? e.data.checkout.shippingAddress.provinceCode : null, a.street = (ie = (pe = (ue = e.data) == null ? void 0 : ue.checkout) == null ? void 0 : pe.billingAddress) != null && ie.address1 ? e.data.checkout.billingAddress.address1 : (ge = (me = (he = e.data) == null ? void 0 : he.checkout) == null ? void 0 : me.shippingAddress) != null && ge.address1 ? e.data.checkout.shippingAddress.address1 : null, a.customer_id = (ke = (ne = s == null ? void 0 : s.data) == null ? void 0 : ne.customer) != null && ke.id ? s.data.customer.id : null, a.lifetime_orders = (fe = (Ae = s == null ? void 0 : s.data) == null ? void 0 : Ae.customer) != null && fe.ordersCount ? s.data.customer.ordersCount : 0, a.new_customer = (Ne = (be = (_e = (ye = e == null ? void 0 : e.data) == null ? void 0 : ye.checkout) == null ? void 0 : _e.order) == null ? void 0 : be.customer) == null ? void 0 : Ne.isFirstOrder, a
            }
        })
    });
    var Ze = Fe(Se());
})();