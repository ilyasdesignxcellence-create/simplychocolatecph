(() => {
    var oe = Object.create;
    var I = Object.defineProperty,
        re = Object.defineProperties,
        ie = Object.getOwnPropertyDescriptor,
        se = Object.getOwnPropertyDescriptors,
        ae = Object.getOwnPropertyNames,
        m = Object.getOwnPropertySymbols,
        ce = Object.getPrototypeOf,
        f = Object.prototype.hasOwnProperty,
        S = Object.prototype.propertyIsEnumerable;
    var T = (e, t, n) => t in e ? I(e, t, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: n
        }) : e[t] = n,
        p = (e, t) => {
            for (var n in t || (t = {})) f.call(t, n) && T(e, n, t[n]);
            if (m)
                for (var n of m(t)) S.call(t, n) && T(e, n, t[n]);
            return e
        },
        N = (e, t) => re(e, se(t));
    var P = (e, t) => {
        var n = {};
        for (var o in e) f.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
        if (e != null && m)
            for (var o of m(e)) t.indexOf(o) < 0 && S.call(e, o) && (n[o] = e[o]);
        return n
    };
    var E = (e, t) => () => (e && (t = e(e = 0)), t);
    var de = (e, t) => () => (t || e((t = {
        exports: {}
    }).exports, t), t.exports);
    var le = (e, t, n, o) => {
        if (t && typeof t == "object" || typeof t == "function")
            for (let r of ae(t)) !f.call(e, r) && r !== n && I(e, r, {
                get: () => t[r],
                enumerable: !(o = ie(t, r)) || o.enumerable
            });
        return e
    };
    var pe = (e, t, n) => (n = e != null ? oe(ce(e)) : {}, le(t || !e || !e.__esModule ? I(n, "default", {
        value: e,
        enumerable: !0
    }) : n, e));
    var l = (e, t, n) => new Promise((o, r) => {
        var s = c => {
                try {
                    a(n.next(c))
                } catch (d) {
                    r(d)
                }
            },
            i = c => {
                try {
                    a(n.throw(c))
                } catch (d) {
                    r(d)
                }
            },
            a = c => c.done ? o(c.value) : Promise.resolve(c.value).then(s, i);
        a((n = n.apply(e, t)).next())
    });
    var k, O = E(() => {
        k = "WebPixel::Render"
    });
    var v, w = E(() => {
        O();
        v = e => shopify.extend(k, e)
    });
    var L = E(() => {
        w()
    });
    var B = E(() => {
        L()
    });
    var V, $, U, X, u, D, K, Y, j, q, G, M, W, A = E(() => {
        V = "https://a.klaviyo.com/client/event-bulk-create", $ = "https://a.klaviyo.com/client/events", U = "2024-10-15", X = "2025-07-15", u = "kl-post-identification-sync", D = "__kl_key", K = JSON.stringify([]), Y = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, j = /^\+?[1-9]\d{1,14}$/, q = "shopify-checkout-extension", G = "shopify-web-pixel", M = "shopify-web-pixel", W = "9BX3wh"
    });

    function y(e, t, n = 0, o, r) {
        return l(this, null, function*() {
            let s = r || 0,
                i = yield e();
            return (o ? o.includes(i.status) : i.status >= 400) && s < t ? (yield me(n), y(e, t, n, o, s + 1)) : i
        })
    }
    var _e, Ee, me, ue, F, ye, Ie, fe, h, ve, Ae, he, J, ge, z, be, H, g = E(() => {
        A();
        _e = e => Y.test(e), Ee = e => j.test(e), me = e => new Promise(t => setTimeout(t, e));
        ue = (e, t) => l(void 0, null, function*() {
            let n = yield e.getItem(u), o = JSON.parse(n || K), r = o.slice(0, t), s = o.slice(t);
            return {
                events: r || [],
                deleteCallback: () => e.setItem(u, JSON.stringify(s))
            }
        }), F = (e, t = 1e3) => ue(e, t), ye = e => l(void 0, null, function*() {
            return yield e.removeItem(u)
        }), Ie = new Set(["$exchange_id", "email", "id", "$email", "$id", "$anonymous", "$phone_number"]), fe = e => Set.prototype.has.call(Ie, e), h = !1, ve = (e, t, n) => ({
            data: {
                type: "event-bulk-create",
                attributes: {
                    profile: {
                        data: {
                            type: "profile",
                            attributes: p({}, t),
                            meta: {
                                identifiers: t
                            }
                        }
                    },
                    events: {
                        data: e.map(o => {
                            let _ = o,
                                {
                                    name: r,
                                    properties: s
                                } = _,
                                i = P(_, ["name", "properties"]),
                                a = p(p({}, s), n || {}),
                                c = a.service;
                            return delete a.service, {
                                type: "event",
                                attributes: p(p({
                                    metric: {
                                        data: {
                                            type: "metric",
                                            attributes: c === "klaviyo" ? {
                                                name: r,
                                                service: c
                                            } : {
                                                name: r
                                            }
                                        }
                                    }
                                }, i), Object.keys(a).length > 0 ? {
                                    properties: a
                                } : {})
                            }
                        })
                    }
                }
            }
        }), Ae = (e, t) => fetch(`${V}/?company_id=${e}`, {
            method: "POST",
            headers: {
                "Access-Control-Allow-Headers": "*",
                "Access-Control-Allow-Origin": "*",
                "Content-Type": "application/json",
                "X-Klaviyo-Onsite": "1",
                "X-Klaviyo-API-Source": q,
                revision: U
            },
            body: JSON.stringify(t)
        }), he = (e, t, n, o) => {
            let r = ve(e, n, o);
            return y(() => Ae(t, r), 5, 1e3 + Math.random() * 1e3, [429])
        }, J = {
            $exchange_id: "_kx",
            email: "email",
            id: "id",
            $email: "email",
            $id: "id",
            $anonymous: "anonymous_id",
            $phone_number: "phone_number"
        }, ge = e => {
            let t = {};
            return Object.keys(J).forEach(n => {
                if (fe(n)) {
                    let o = e[n];
                    if (o) {
                        let r = (n === "$email" || n === "email") && !_e(o),
                            s = n === "$phone_number" && !Ee(o);
                        r || s || (t = N(p({}, t), {
                            [J[n]]: o
                        }))
                    }
                }
            }), t
        }, z = (e, t, n, o, r) => {
            if (e.events.length !== 0) return he(e.events, t, n, r).then(s => {
                if (s.status === 429) throw Error("Saving event cache due to rate limit.");
                e.deleteCallback && e.deleteCallback()
            }).then(() => F(o).then(s => z(s, t, n, o, r)))
        }, be = (e, t, n, o, r) => {
            let s = e;
            if (!s || h) return;
            let i = ge(t);
            !i || Object.keys(i).length === 0 || (h = !0, F(n).then(a => z(a, s, i, n, o)).catch(a => {
                throw a
            }).then(() => {
                ye(n), r && r()
            }).catch(() => {}).finally(() => {
                h = !1
            }))
        }, H = (e, t) => l(void 0, null, function*() {
            let n = yield t.getItem(D);
            if (!n) return;
            let o = e.data.checkout.email,
                r = e.data.checkout.phone;
            be(n, p(p({}, o && {
                $email: o
            }), r && {
                $phone_number: r
            }), t, {
                anonymous_backfill_source: `checkout_pixel_${e.name}`
            })
        })
    });
    var xe, Re, Z, Q = E(() => {
        g();
        A();
        xe = (e, t) => fetch(`${$}/?company_id=${e}`, {
            method: "POST",
            headers: {
                "Access-Control-Allow-Headers": "*",
                "Access-Control-Allow-Origin": "*",
                "Content-Type": "application/json",
                "X-Klaviyo-API-Source": G,
                "X-Klaviyo-User-Agent": M,
                revision: X
            },
            body: JSON.stringify(t)
        }), Re = (e, t) => y(() => xe(e, t), 5, 1e3 + Math.random() * 1e3), Z = (e, t, n, o, r = !1) => l(void 0, null, function*() {
            let s = yield t.sessionStorage.getItem("_kx");
            if (!s) {
                r && console.log("No encoded kx not processing");
                return
            }
            var i = "";
            try {
                i = atob(s)
            } catch (ne) {
                console.warn("Error while parsing exchange id.", ne.message);
                return
            }
            if (!i.includes(".")) {
                r && console.log("Invalid kx not processing");
                return
            }
            let a = i.split(".")[1];
            if (!a || a === W) {
                r && console.log("Invalid cid not processing");
                return
            }
            let c = e.data.cartLine;
            if (!c) {
                r && console.log("Invalid cartLine not processing");
                return
            }
            let d = c.merchandise,
                _ = d.product,
                x = _.id,
                R = d.id;
            if (!x) {
                console.log("Shopify product_added_to_cart web pixel event missing product id");
                return
            }
            if (!R) {
                console.log("Shopify product_added_to_cart web pixel event missing merchandise id");
                return
            }
            let C = {
                    $use_ip: !0,
                    _kx: i,
                    my_shopify_domain: o.data.shop.myshopifyDomain,
                    detail: {
                        metadata: {},
                        payload: {
                            event_id: e.id,
                            event_date_time: e.timestamp,
                            event_type: "product_added_to_cart",
                            user_agent: o.context.navigator.userAgent,
                            client_id: e.clientId,
                            page_url: o.context.window.location.href,
                            currency: d.price.currencyCode,
                            product: {
                                product_id: x,
                                product_title: _.title,
                                variant_id: R,
                                variant_title: d.title || _.title,
                                quantity: c.quantity,
                                variant_price: d.price.amount,
                                product_vendor: _.vendor
                            }
                        }
                    }
                },
                te = {
                    data: {
                        type: "event",
                        attributes: {
                            metric: {
                                data: {
                                    type: "metric",
                                    attributes: {
                                        name: "Added to Cart",
                                        service: "shopify"
                                    }
                                }
                            },
                            profile: {
                                data: {
                                    type: "profile",
                                    attributes: {
                                        _kx: i
                                    }
                                }
                            },
                            properties: C
                        }
                    }
                };
            r && console.log("Sending pixel event:", C), Re(a, te)
        })
    });
    var ee = de(b => {
        B();
        g();
        Q();
        var Ce = ["checkout_completed", "payment_info_submitted", "checkout_contact_info_submitted", "checkout_shipping_info_submitted"];
        v(({
            analytics: e,
            browser: t,
            settings: n,
            init: o
        }) => {
            Ce.map(i => {
                e.subscribe(i, a => l(b, null, function*() {
                    return H(a, t.localStorage)
                }))
            });
            var r = !1,
                s = !1;
            if (n && n.webPixelConfig) try {
                let i = atob(n.webPixelConfig),
                    a = JSON.parse(i);
                r = a.enableAddedToCartEvents === !0, s = a.debugging === !0
            } catch (i) {
                console.error("Error while parsing web pixel config data", i.message)
            }
            r && e.subscribe("product_added_to_cart", i => l(b, null, function*() {
                Z(i, t, n, o, s)
            }))
        })
    });
    var ze = pe(ee());
})();