(() => {
    var R = Object.defineProperty,
        U = Object.defineProperties;
    var $ = Object.getOwnPropertyDescriptors;
    var D = Object.getOwnPropertySymbols;
    var Y = Object.prototype.hasOwnProperty,
        L = Object.prototype.propertyIsEnumerable;
    var J = (o, e, r) => e in o ? R(o, e, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: r
        }) : o[e] = r,
        v = (o, e) => {
            for (var r in e || (e = {})) Y.call(e, r) && J(o, r, e[r]);
            if (D)
                for (var r of D(e)) L.call(e, r) && J(o, r, e[r]);
            return o
        },
        I = (o, e) => U(o, $(e));
    var A = (o, e, r) => new Promise((l, t) => {
        var f = a => {
                try {
                    y(r.next(a))
                } catch (p) {
                    t(p)
                }
            },
            w = a => {
                try {
                    y(r.throw(a))
                } catch (p) {
                    t(p)
                }
            },
            y = a => a.done ? l(a.value) : Promise.resolve(a.value).then(f, w);
        y((r = r.apply(o, e)).next())
    });
    var M = "WebPixel::Render";
    var N = o => shopify.extend(M, o);
    var k = "modash_customer_journey",
        q = 2592e3,
        _ = (o, e) => A(null, null, function*() {
            try {
                let r = yield e(k);
                if (r) {
                    let l = JSON.parse(r);
                    if (Array.isArray(l)) return l.filter(t => typeof t == "object" && typeof t.ref == "string" && typeof t.timestamp == "string" && typeof t.source == "string")
                }
                return []
            } catch (r) {
                return console.error(`[Modash Pixel] Error accessing ${o}:`, r), []
            }
        }),
        b = (o, e, r, l) => A(null, null, function*() {
            try {
                let t = yield _(o, e);
                t.push(l), yield r(k, JSON.stringify(t))
            } catch (t) {
                console.error(`[Modash Pixel] Error updating ${o} journey:`, t)
            }
        });
    N(({
        analytics: o,
        browser: e,
        init: r,
        customerPrivacy: l
    }) => {
        var w, y, a, p;
        let t = (s, i) => A(null, null, function*() {
                return yield e.cookie.set(`${s}=${i}; path=/; max-age=${q}; SameSite=Lax; Secure`)
            }),
            f = {
                marketingAllowed: !1,
                analyticsProcessingAllowed: !1,
                preferencesProcessingAllowed: !1,
                saleOfDataAllowed: !1
            };
        try {
            f = {
                marketingAllowed: ((w = r.customerPrivacy) == null ? void 0 : w.marketingAllowed) || !1,
                analyticsProcessingAllowed: ((y = r.customerPrivacy) == null ? void 0 : y.analyticsProcessingAllowed) || !1,
                preferencesProcessingAllowed: ((a = r.customerPrivacy) == null ? void 0 : a.preferencesProcessingAllowed) || !1,
                saleOfDataAllowed: ((p = r.customerPrivacy) == null ? void 0 : p.saleOfDataAllowed) || !1
            }
        } catch (s) {
            console.error("[Modash Pixel] Error getting initial consent status:", s)
        }
        l.subscribe("visitorConsentCollected", s => {
            var i, g, d, n;
            f = {
                marketingAllowed: ((i = s.customerPrivacy) == null ? void 0 : i.marketingAllowed) || !1,
                analyticsProcessingAllowed: ((g = s.customerPrivacy) == null ? void 0 : g.analyticsProcessingAllowed) || !1,
                preferencesProcessingAllowed: ((d = s.customerPrivacy) == null ? void 0 : d.preferencesProcessingAllowed) || !1,
                saleOfDataAllowed: ((n = s.customerPrivacy) == null ? void 0 : n.saleOfDataAllowed) || !1
            }
        }), o.subscribe("page_viewed", s => {
            var i, g, d;
            try {
                if (!f.marketingAllowed) return;
                let n = (d = (g = (i = s.context) == null ? void 0 : i.document) == null ? void 0 : g.location) == null ? void 0 : d.href;
                if (n) {
                    let u = new URLSearchParams(new URL(n).search).get("ref");
                    if (u) {
                        let P = {
                            id: crypto.randomUUID(),
                            ref: u,
                            timestamp: new Date().toISOString()
                        };
                        b("localStorage", e.localStorage.getItem, e.localStorage.setItem, P), b("cookie", e.cookie.get, t, P)
                    }
                }
            } catch (n) {
                console.error("[Modash Pixel] Error in page_viewed handler:", n)
            }
        }), o.subscribe("checkout_completed", s => A(null, null, function*() {
            var i, g, d, n, x;
            try {
                if (!f.marketingAllowed) return;
                let u = r.data.shop.myshopifyDomain,
                    P = (n = (d = (g = (i = s.data) == null ? void 0 : i.checkout) == null ? void 0 : g.order) == null ? void 0 : d.id) == null ? void 0 : n.toString();
                if (!P || !u) return;
                let S = [],
                    C = yield _("localStorage", e.localStorage.getItem), T = yield _("cookie", e.cookie.get);
                S.push(...C.map(c => I(v({}, c), {
                    source: "localStorage"
                })), ...T.map(c => I(v({}, c), {
                    source: "cookie"
                })));
                let E = (x = s.data) == null ? void 0 : x.checkout;
                if (E && E.attributes) {
                    let m = E.attributes.find(h => h.key === "modashCustomerJourney");
                    if (m && m.value) try {
                        let h = JSON.parse(m.value);
                        Array.isArray(h) && S.push(...h.map(O => ({
                            id: O.id,
                            ref: O.ref,
                            timestamp: O.timestamp,
                            source: "cartAttribute"
                        })))
                    } catch (h) {
                        console.error("[Modash Pixel] Error parsing cart journey attribute:", h)
                    }
                }
                if (S.length === 0) return;
                let j = {
                    shopDomain: u,
                    orderId: P,
                    journeyEvents: S
                };
                try {
                    let c = yield fetch("https://marketer-pr10072.env.dev.modash.io/api/monitoring/no-auth/integrations/collect", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(j)
                    });
                    if (!c.ok) {
                        console.error("[Modash Pixel] Attribution request failed with status:", c.status);
                        return
                    }
                    try {
                        yield e.localStorage.removeItem(k)
                    } catch (m) {
                        console.error("[Modash Pixel] Error clearing localStorage:", m)
                    }
                    try {
                        yield t(k, "")
                    } catch (m) {
                        console.error("[Modash Pixel] Error clearing cookie:", m)
                    }
                } catch (c) {
                    console.error("[Modash Pixel] Attribution request error:", c)
                }
            } catch (u) {
                console.error("[Modash Pixel] Error in checkout completion handler:", u)
            }
        }))
    });
})();