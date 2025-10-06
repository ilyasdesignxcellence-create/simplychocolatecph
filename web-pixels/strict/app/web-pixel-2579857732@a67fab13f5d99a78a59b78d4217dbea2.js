(() => {
    var de = Object.defineProperty,
        le = Object.defineProperties;
    var ue = Object.getOwnPropertyDescriptors;
    var ie = Object.getOwnPropertySymbols;
    var me = Object.prototype.hasOwnProperty,
        pe = Object.prototype.propertyIsEnumerable;
    var se = (r, e, t) => e in r ? de(r, e, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: t
        }) : r[e] = t,
        re = (r, e) => {
            for (var t in e || (e = {})) me.call(e, t) && se(r, t, e[t]);
            if (ie)
                for (var t of ie(e)) pe.call(e, t) && se(r, t, e[t]);
            return r
        },
        ne = (r, e) => le(r, ue(e));
    var l = (r, e, t) => new Promise((a, i) => {
        var o = c => {
                try {
                    n(t.next(c))
                } catch (d) {
                    i(d)
                }
            },
            s = c => {
                try {
                    n(t.throw(c))
                } catch (d) {
                    i(d)
                }
            },
            n = c => c.done ? a(c.value) : Promise.resolve(c.value).then(o, s);
        n((t = t.apply(r, e)).next())
    });
    var ae = "WebPixel::Render";
    var v = r => shopify.extend(ae, r);

    function b(r, e, t, a) {
        return l(this, null, function*() {
            let i = e.data.productVariant,
                o = JSON.parse(yield r.sessionStorage.getItem(t));
            o || (o = a), o.VeiewedProducts.findIndex(n => n.id === i.id) === -1 && (o.VeiewedProducts.push(i), yield r.sessionStorage.setItem(t, JSON.stringify(o)))
        })
    }

    function _(r, e, t, a) {
        return l(this, null, function*() {
            let i = {
                    id: e.data.cartLine.merchandise.id,
                    title: e.data.cartLine.merchandise.title,
                    price: e.data.cartLine.merchandise.price.amount,
                    currencyCode: e.data.cartLine.merchandise.price.currencyCode,
                    discountAllocations: [],
                    product: {
                        id: e.data.cartLine.merchandise.product.id,
                        title: e.data.cartLine.merchandise.product.title,
                        type: e.data.cartLine.merchandise.product.type,
                        untranslatedTitle: e.data.cartLine.merchandise.product.untranslatedTitle,
                        vedor: e.data.cartLine.merchandise.product.vendor
                    },
                    quantity: 0,
                    total_Price: 0
                },
                o = JSON.parse(yield r.sessionStorage.getItem(t));
            o || (o = a);
            let s = o.Cart.items.findIndex(n => n.id === i.id);
            s !== -1 ? (o.Cart.items[s].quantity = o.Cart.items[s].quantity + e.data.cartLine.quantity, o.Cart.items[s].total_Price = o.Cart.items[s].quantity * o.Cart.items[s].price) : s === -1 && (i.quantity = e.data.cartLine.quantity, i.total_Price = i.quantity * i.price, o.Cart.items.push(i), o.Cart.currencyCode = i.currencyCode), o.Cart.totalPrice = Math.round(o.Cart.items.reduce((n, c) => n + c.total_Price, 0)), o.Cart.totalTypeOfItems = o.Cart.items.length, o.Cart.totalItems = o.Cart.items.reduce((n, c) => n + c.quantity, 0), yield r.sessionStorage.setItem(t, JSON.stringify(o))
        })
    }

    function I(r, e, t, a, i) {
        return l(this, null, function*() {
            console.log("Page Viewed Event count 1", {
                browser: r,
                Key: e,
                CustomerData: t,
                Data: a,
                init: i
            });
            let o = JSON.parse(yield r.sessionStorage.getItem(e)),
                s = i.data,
                n = {
                    email: "",
                    firstName: "",
                    lastName: "",
                    phone: "",
                    ordersCount: 0,
                    id: ""
                },
                c = {
                    totalAmmount: 0,
                    currencyCode: "",
                    totalQuantity: 0,
                    items: []
                };
            if (s.cart !== null) {
                c.totalAmmount = s.cart.cost.totalAmount.amount, c.currencyCode = s.cart.cost.totalAmount.currencyCode, c.totalQuantity = s.cart.totalQuantity, c.attributes = s.cart.attributes;
                for (let d = 0; d < s.cart.lines.length; d++) {
                    let u = {
                        cost: s.cart.lines[d].cost,
                        itemDetials: {
                            id: s.cart.lines[d].merchandise.id,
                            title: s.cart.lines[d].merchandise.title,
                            quantity: s.cart.lines[d].quantity,
                            sku: s.cart.lines[d].merchandise.sku,
                            price: s.cart.lines[d].merchandise.price,
                            untranslatedTitle: s.cart.lines[d].merchandise.untranslatedTitle,
                            image: s.cart.lines[d].merchandise.image,
                            product: {
                                id: s.cart.lines[d].merchandise.product.id,
                                title: s.cart.lines[d].merchandise.product.title,
                                type: s.cart.lines[d].merchandise.product.type,
                                untranslatedTitle: s.cart.lines[d].merchandise.product.untranslatedTitle,
                                url: s.cart.lines[d].merchandise.product.url,
                                vendor: s.cart.lines[d].merchandise.product.vendor
                            }
                        }
                    };
                    c.items.push(u)
                }
            }
            if (s.customer !== null && (s.customer.email !== null && (n.email = s.customer.email), s.customer.firstName !== null && (n.firstName = s.customer.firstName), s.customer.lastName !== null && (n.lastName = s.customer.lastName), s.customer.phone !== null && (n.phone = s.customer.phone), s.customer.ordersCount !== null && (n.ordersCount = s.customer.ordersCount), s.customer.id !== null && (n.id = s.customer.id)), !o) {
                t.Customer.id = n.id, t.Customer.email = n.email, t.Customer.firstName = n.firstName, t.Customer.lastName = n.lastName, t.Customer.phone = n.phone, t.Customer.ordersCount = n.ordersCount, t.Cart.totalPrice = c.totalAmmount, t.Cart.currencyCode = c.currencyCode, t.Cart.totalItems = c.totalQuantity, t.Cart.totalTypeOfItems = c.items.length;
                for (let u = 0; u < c.items.length; u++) {
                    let k = {
                        id: c.items[u].itemDetials.id,
                        title: c.items[u].itemDetials.title,
                        price: c.items[u].itemDetials.price.amount,
                        currencyCode: c.currencyCode,
                        discountAllocations: [],
                        product: {
                            id: c.items[u].itemDetials.product.id,
                            title: c.items[u].itemDetials.product.title,
                            type: c.items[u].itemDetials.product.type,
                            untranslatedTitle: c.items[u].itemDetials.product.untranslatedTitle,
                            vendor: c.items[u].itemDetials.product.vendor
                        },
                        quantity: c.items[u].itemDetials.quantity,
                        total_Price: c.items[u].cost.totalAmount.amount
                    };
                    t.Cart.items.push(k)
                }
                let d = {
                    email: i.data.customer.email,
                    firstName: i.data.customer.firstName,
                    lastName: i.data.customer.lastName,
                    id: i.data.customer.id,
                    ordersCount: i.data.customer.ordersCount,
                    phone: i.data.customer.phone
                };
                d.email !== t.Customer.email && (t.Customer.email = d.email), d.firstName !== t.Customer.firstName && (t.Customer.firstName = d.firstName), d.lastName !== t.Customer.lastName && (t.Customer.lastName = d.lastName), d.id !== t.Customer.id && (t.Customer.id = d.id), d.ordersCount !== t.Customer.ordersCount && (t.Customer.ordersCount = d.ordersCount), d.phone !== t.Customer.phone && (t.Customer.phone = d.phone), o = t, yield r.sessionStorage.setItem(e, JSON.stringify(o))
            }
        })
    }

    function A(r, e, t, a) {
        return l(this, null, function*() {
            console.log("Checkout Contact Info Submitted Event", e)
        })
    }

    function w(r, e, t, a) {
        return l(this, null, function*() {
            console.log("Checkout Started Event", e);
            let i = {
                    billingAddress: {
                        address1: e.data.checkout.billingAddress.address1,
                        address2: e.data.checkout.billingAddress.address2,
                        city: e.data.checkout.billingAddress.city,
                        country: e.data.checkout.billingAddress.country,
                        countryCode: e.data.checkout.billingAddress.countryCode,
                        firstName: e.data.checkout.billingAddress.firstName,
                        lastName: e.data.checkout.billingAddress.lastName,
                        phone: e.data.checkout.billingAddress.phone,
                        zip: e.data.checkout.billingAddress.zip,
                        province: e.data.checkout.billingAddress.province,
                        provinceCode: e.data.checkout.billingAddress.provinceCode
                    },
                    Delivery: e.data.checkout.delivery,
                    discountApplications: e.data.checkout.discountApplications,
                    discountsAmount: e.data.checkout.discountsAmount,
                    email: e.data.checkout.email,
                    lineItems: e.data.checkout.lineItems,
                    localization: {
                        country: {
                            isCode: e.data.checkout.localization.country.isCode
                        },
                        language: {
                            isCode: e.data.checkout.localization.language.isCode
                        },
                        market: {
                            handle: e.data.checkout.localization.market.handle,
                            id: e.data.checkout.localization.market.id
                        }
                    },
                    phone: e.data.checkout.phone,
                    shippingAddress: {
                        address1: e.data.checkout.shippingAddress.address1,
                        address2: e.data.checkout.shippingAddress.address2,
                        city: e.data.checkout.shippingAddress.city,
                        country: e.data.checkout.shippingAddress.country,
                        countryCode: e.data.checkout.shippingAddress.countryCode,
                        firstName: e.data.checkout.shippingAddress.firstName,
                        lastName: e.data.checkout.shippingAddress.lastName,
                        phone: e.data.checkout.shippingAddress.phone,
                        zip: e.data.checkout.shippingAddress.zip,
                        province: e.data.checkout.shippingAddress.province,
                        provinceCode: e.data.checkout.shippingAddress.provinceCode
                    },
                    shippingLine: e.data.checkout.shippingLine,
                    smsMarketingPhone: e.data.checkout.smsMarketingPhone,
                    subtotalPrice: e.data.checkout.subtotalPrice,
                    totalPrice: e.data.checkout.totalPrice,
                    totalTax: e.data.checkout.totalTax,
                    transactions: e.data.checkout.transactions
                },
                o = JSON.parse(yield r.sessionStorage.getItem(t));
            o || (o = a), o.Customer.email = i.email, o.Customer.firstName = i.shippingAddress.firstName, o.Customer.lastName = i.shippingAddress.lastName, o.Customer.phone = i.phone, o.Customer.fullAddress = `${i.shippingAddress.address1}, ${i.shippingAddress.address2}, ${i.shippingAddress.city}, ${i.shippingAddress.province}, ${i.shippingAddress.country}, ${i.shippingAddress.zip}`, o.Customer.address = i.shippingAddress, o.Cart.BillingAddress = i.billingAddress, o.Cart.totalPrice = i.totalPrice, o.Cart.totalTax = i.totalTax, o.Cart.subtotalPrice = i.subtotalPrice, o.Cart.transactions = i.transactions, o.Cart.discountApplications = i.discountApplications, o.Cart.TotalDiscountValue = i.discountsAmount, o.Cart.PriceAfterDiscount = i.totalPrice - i.discountsAmount, console.log("CheckoutObject", i), o.Cart.items.forEach(s => {
                s.discountAllocations = i.discountApplications
            }), o.Cart.Shipping = i.shippingLine, yield r.sessionStorage.setItem(t, JSON.stringify(o))
        })
    }

    function P(r, e, t, a) {
        return l(this, null, function*() {
            console.log("Checkout Address Info Submitted Event", e)
        })
    }

    function x(r, e, t, a) {
        return l(this, null, function*() {
            console.log("Checkout Payment Info Submitted Event", e)
        })
    }
    var T = class {
        constructor(e, t, a = {}) {
            this.browser = e, this.init = t, this.debug = a.debug || !1, this.mimirEndpoint = "https://20250814t202131-dot-mimir-181311.ew.r.appspot.com/", this.debug && (console.log("[SleekNote] Constructor - browser:", !!e), console.log("[SleekNote] Constructor - init:", t), console.log("[SleekNote] Constructor - init.context:", t == null ? void 0 : t.context), console.log("[SleekNote] Constructor - init.data:", t == null ? void 0 : t.data))
        }
        getVisitorId() {
            return l(this, null, function*() {
                this.debug && console.log("[SleekNote] getVisitorId - Starting");
                try {
                    let e = yield this.browser.cookie.get("_sn_a");
                    if (this.debug && console.log("[SleekNote] getVisitorId - Cookie _sn_a:", e), e) {
                        let t = JSON.parse(e);
                        if (t.v) return this.debug && console.log("[SleekNote] getVisitorId - Found visitor ID from cookie:", t.v), t.v
                    }
                } catch (e) {
                    this.debug && console.error("[SleekNote] getVisitorId - Cookie error:", e)
                }
                try {
                    let e = yield this.browser.localStorage.getItem("_sn_a");
                    if (this.debug && console.log("[SleekNote] getVisitorId - localStorage _sn_a:", e), e) {
                        let t = JSON.parse(e);
                        if (t.v) return this.debug && console.log("[SleekNote] getVisitorId - Found visitor ID from localStorage:", t.v), t.v
                    }
                } catch (e) {
                    this.debug && console.error("[SleekNote] getVisitorId - localStorage error:", e)
                }
                try {
                    let e = yield this.browser.sessionStorage.getItem("_sn_a");
                    if (this.debug && console.log("[SleekNote] getVisitorId - sessionStorage _sn_a:", e), e) {
                        let t = JSON.parse(e);
                        if (t.v) return this.debug && console.log("[SleekNote] getVisitorId - Found visitor ID from sessionStorage:", t.v), t.v
                    }
                } catch (e) {
                    this.debug && console.error("[SleekNote] getVisitorId - sessionStorage error:", e)
                }
                return this.debug && console.warn("[SleekNote] getVisitorId - No visitor ID found"), null
            })
        }
        getSessionData() {
            return l(this, null, function*() {
                this.debug && console.log("[SleekNote] getSessionData - Starting");
                let e = null,
                    t = null,
                    a = !0;
                try {
                    let o = yield this.browser.cookie.get("_sn_a");
                    if (this.debug && console.log("[SleekNote] getSessionData - Cookie _sn_a:", o), o) {
                        let n = JSON.parse(o);
                        n.a && (n.v && (e = n.v), n.a.s && (t = new Date(n.a.s).toISOString().split(".")[0] + "Z")), console.log("[SleekNote] getSessionData - Found session data from cookie:", {
                            sessionId: e,
                            sessionStartTime: t,
                            isNewVisitor: a,
                            data: n
                        })
                    }
                    let s = yield this.browser.cookie.get("_sn_m");
                    if (this.debug && console.log("[SleekNote] getSessionData - Cookie _sn_m:", s), s) {
                        let n = JSON.parse(s);
                        n.r && n.r.n != null && (a = n.r.n)
                    }
                } catch (o) {
                    this.debug && console.error("[SleekNote] getSessionData - Cookie error:", o)
                }
                let i = {
                    sessionId: e,
                    sessionStartTime: t,
                    isNewVisitor: a
                };
                return this.debug && console.log("[SleekNote] getSessionData - Result:", i), i
            })
        }
        getTimezone() {
            try {
                let t = -new Date().getTimezoneOffset(),
                    a = Math.floor(Math.abs(t) / 60),
                    i = Math.abs(t) % 60,
                    o = t >= 0 ? "+" : "-",
                    s = a.toString().padStart ? a.toString().padStart(2, "0") : ("0" + a).slice(-2),
                    n = i.toString().padStart ? i.toString().padStart(2, "0") : ("0" + i).slice(-2);
                return `UTC${o}${s}:${n}`
            } catch (e) {
                return "UTC+00:00"
            }
        }
        transformShopifyData(e) {
            return l(this, null, function*() {
                var z, R, F, U, $, j, Q, B;
                this.debug && (console.log("[SleekNote] transformShopifyData - Starting"), console.log("[SleekNote] transformShopifyData - checkoutData:", e), console.log("[SleekNote] transformShopifyData - checkoutData.data:", e.data), console.log("[SleekNote] transformShopifyData - checkoutData.context:", e.context), console.log("[SleekNote] transformShopifyData - this.init:", this.init), console.log("[SleekNote] transformShopifyData - this.init?.context:", (z = this.init) == null ? void 0 : z.context));
                let t = yield this.getVisitorId(), {
                    sessionId: a,
                    sessionStartTime: i,
                    isNewVisitor: o
                } = yield this.getSessionData();
                this.debug && (console.log("[SleekNote] transformShopifyData - visitorId:", t), console.log("[SleekNote] transformShopifyData - sessionData:", {
                    sessionId: a,
                    sessionStartTime: i,
                    isNewVisitor: o
                }));
                let s = ((R = e.data) == null ? void 0 : R.checkout) || e.checkout || e;
                this.debug && (console.log("[SleekNote] transformShopifyData - checkout object:", s), console.log("[SleekNote] transformShopifyData - checkout.totalPrice:", s.totalPrice), console.log("[SleekNote] transformShopifyData - checkout.order:", s.order), console.log("[SleekNote] transformShopifyData - checkout.lineItems:", s.lineItems));
                let n = parseFloat(((F = s.totalPrice) == null ? void 0 : F.amount) || ((U = s.subtotalPrice) == null ? void 0 : U.amount) || 0),
                    c = (($ = s.totalPrice) == null ? void 0 : $.currencyCode) || s.currencyCode || "USD",
                    d = ((j = s.order) == null ? void 0 : j.id) || s.token || "unknown";
                this.debug && console.log("[SleekNote] transformShopifyData - Purchase data:", {
                    totalPrice: n,
                    currencyCode: c,
                    orderId: d
                });
                let u = s.lineItems || [];
                this.debug && (console.log("[SleekNote] transformShopifyData - Raw lineItems:", u), console.log("[SleekNote] transformShopifyData - lineItems length:", u.length));
                let k = u.map(p => {
                    var Z, X, W, G, H, Y, K, D, ee, te, oe;
                    return this.debug && (console.log("[SleekNote] transformShopifyData - Processing item:", p), console.log("[SleekNote] transformShopifyData - item.variant:", p.variant)), {
                        item_id: ((X = (Z = p.variant) == null ? void 0 : Z.product) == null ? void 0 : X.id) || ((W = p.variant) == null ? void 0 : W.id) || p.id,
                        item_name: p.title || ((H = (G = p.variant) == null ? void 0 : G.product) == null ? void 0 : H.title),
                        item_category: ((K = (Y = p.variant) == null ? void 0 : Y.product) == null ? void 0 : K.type) || "",
                        item_variant: ((D = p.variant) == null ? void 0 : D.title) || "",
                        price: parseFloat(((te = (ee = p.variant) == null ? void 0 : ee.price) == null ? void 0 : te.amount) || ((oe = p.finalLinePrice) == null ? void 0 : oe.amount) || 0),
                        quantity: p.quantity || 1
                    }
                });
                this.debug && console.log("[SleekNote] transformShopifyData - Mapped items:", k);
                let ce = new Date,
                    C = e.context || {},
                    q = ((Q = this.init) == null ? void 0 : Q.context) || {},
                    S = Object.keys(C).length > 0 ? C : q,
                    y = S.navigator || {},
                    N = S.document || {},
                    J = N.location || ((B = S.window) == null ? void 0 : B.location) || {};
                this.debug && (console.log("[SleekNote] transformShopifyData - Context breakdown:"), console.log("  - eventContext:", C), console.log("  - initContext:", q), console.log("  - selected context:", S), console.log("  - navigator:", y), console.log("  - document:", N), console.log("  - location:", J));
                let m = {
                    userAgent: y.userAgent || "",
                    language: y.language || "",
                    timezone: this.getTimezone(),
                    url: J.href || "",
                    referrer: N.referrer || "",
                    timestamp: ce.toISOString().split(".")[0] + "Z"
                };
                this.debug && console.log("[SleekNote] transformShopifyData - Browser data:", m);
                let M = {
                    s1: "712",
                    s3: m.url ? new URL(m.url).hostname : "",
                    s4: m.referrer ? new URL(m.referrer).protocol + "//" + new URL(m.referrer).hostname : "",
                    s9: new URL(m.url).protocol || "",
                    s7: m.language || "",
                    s11: m.url ? new URL(m.url).pathname : "",
                    v0: t,
                    v4: m.referrer || "",
                    v5: m.userAgent,
                    v8: "Purchase",
                    v21: a,
                    v22: i,
                    v23: o ? 1 : 0,
                    v24: Math.round(Date.now() / 1e3),
                    v25: n,
                    v26: c,
                    v27: d,
                    v28: k.length,
                    v29: JSON.stringify(k),
                    v30: m.userAgent,
                    v31: m.language,
                    v32: m.timezone,
                    v33: m.url,
                    v34: m.referrer,
                    v35: m.timestamp,
                    event_type: "13_purchase",
                    source: "shopify_web_pixel"
                };
                return this.debug && console.log("[SleekNote] transformShopifyData - Final tracking data:", M), M
            })
        }
        trackPurchase(e) {
            return l(this, null, function*() {
                try {
                    let t = yield this.transformShopifyData(e);
                    if (this.debug && console.log("[SleekNote] Tracking purchase:", t), !t.v0) return this.debug && console.warn("[SleekNote] No visitor ID found, skipping purchase tracking"), !1;
                    let a = ne(re({}, t), {
                        v36: JSON.stringify(t)
                    });
                    this.debug && (console.log("[SleekNote] trackPurchase - trackingData object:", t), console.log("[SleekNote] trackPurchase - mimirData:", a), console.log("[SleekNote] trackPurchase - Endpoint:", this.mimirEndpoint));
                    let i = yield this.sendToMimir(a);
                    return this.debug && console.log("[SleekNote] Purchase tracking result:", i), i
                } catch (t) {
                    return this.debug && console.error("[SleekNote] Purchase tracking error:", t), !1
                }
            })
        }
        sendToMimir(e) {
            return l(this, null, function*() {
                try {
                    this.debug && (console.log("[SleekNote] sendToMimir - Starting"), console.log("[SleekNote] sendToMimir - Raw data:", e), console.log("[SleekNote] sendToMimir - Endpoint:", this.mimirEndpoint), console.log("[SleekNote] sendToMimir - Data keys:", Object.keys(e)), console.log("[SleekNote] sendToMimir - v36 JSON string:", e.v36));
                    let t = yield fetch(this.mimirEndpoint, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Accept: "*/*"
                        },
                        body: JSON.stringify(e),
                        keepalive: !0
                    });
                    if (this.debug && (console.log("[SleekNote] sendToMimir - JSON Response status:", t.status), console.log("[SleekNote] sendToMimir - JSON Response ok:", t.ok), !t.ok)) try {
                        let a = yield t.text();
                        console.log("[SleekNote] sendToMimir - JSON Error response body:", a)
                    } catch (a) {
                        console.log("[SleekNote] sendToMimir - Could not read JSON error response:", a)
                    }
                    return t.ok
                } catch (t) {
                    return this.debug && console.error("[SleekNote] sendToMimir - Error:", t), !1
                }
            })
        }
    };

    function E(r, e, t, a, i) {
        return l(this, null, function*() {
            console.log("[SleekNote] handleCheckoutCompletedEvent - Starting"), console.log("[SleekNote] handleCheckoutCompletedEvent - Parameters:"), console.log("  - browser:", !!r), console.log("  - Data:", e), console.log("  - Key:", t), console.log("  - CustomerData:", a), console.log("  - init:", i), (yield new T(r, i, {
                debug: !0
            }).trackPurchase(e)) ? console.log("\u2705 SleekNote purchase tracked successfully") : console.warn("\u26A0\uFE0F SleekNote purchase tracking failed"), console.log("Checkout Completed Event", e)
        })
    }

    function O(r, e, t, a) {
        return l(this, null, function*() {
            console.log("Product Removed Event", e);
            let i = {
                    id: e.data.cartLine.merchandise.id,
                    title: e.data.cartLine.merchandise.title,
                    price: e.data.cartLine.merchandise.price.amount,
                    currencyCode: e.data.cartLine.merchandise.price.currencyCode,
                    quantity: e.data.cartLine.quantity,
                    product: {
                        id: e.data.cartLine.merchandise.product.id,
                        title: e.data.cartLine.merchandise.product.title,
                        type: e.data.cartLine.merchandise.product.type,
                        untranslatedTitle: e.data.cartLine.merchandise.product.untranslatedTitle,
                        vedor: e.data.cartLine.merchandise.product.vendor
                    }
                },
                o = JSON.parse(yield r.sessionStorage.getItem(t));
            o || (o = a);
            let s = o.Cart.items.findIndex(n => n.id === i.id);
            s !== -1 && (o.Cart.items[s].quantity === i.quantity ? (o.Cart.totalPrice = Math.round(o.Cart.totalPrice - o.Cart.items[s].total_Price), o.Cart.totalItems = o.Cart.totalItems - o.Cart.items[s].quantity, o.Cart.totalTypeOfItems = o.Cart.totalTypeOfItems - 1, o.Cart.items.splice(s, 1)) : (o.Cart.items[s].quantity = o.Cart.items[s].quantity - i.quantity, o.Cart.items[s].total_Price = Math.round(o.Cart.items[s].quantity * o.Cart.items[s].price), o.Cart.totalPrice = o.Cart.totalPrice - Math.round(o.Cart.items[s].price * i.quantity), o.Cart.totalItems = o.Cart.totalItems - i.quantity)), console.log("Result", o), yield r.sessionStorage.setItem(t, JSON.stringify(o))
        })
    }

    function V(r, e, t, a) {
        return l(this, null, function*() {
            console.log("Cart Viewed Event")
        })
    }

    function L(r, e, t, a) {
        return l(this, null, function*() {
            console.log("Collection Viewed Event", e);
            let i = {
                    id: e.data.collection.id,
                    title: e.data.collection.title,
                    productVariants: e.data.collection.productVariants,
                    count: 1
                },
                o = JSON.parse(yield r.sessionStorage.getItem(t));
            o || (o = a);
            let s = o.VeiewedCollections.findIndex(n => n.id === i.id);
            s === -1 ? o.VeiewedCollections.push(i) : o.VeiewedCollections[s].count = o.VeiewedCollections[s].count + 1, console.log("Result", o), yield r.sessionStorage.setItem(t, JSON.stringify(o))
        })
    }
    var g = "SleekNote",
        f = {
            Customer: {
                id: 0,
                email: "",
                firstName: "",
                lastName: "",
                phone: "",
                ClienId: "",
                address: {
                    address1: "",
                    address2: "",
                    city: "",
                    country: "",
                    countryCode: "",
                    firstName: "",
                    lastName: "",
                    phone: "",
                    zip: "",
                    province: "",
                    provinceCode: ""
                },
                fullAddress: "",
                ordersCount: 0
            },
            VeiewedProducts: [],
            VeiewedCollections: [],
            Cart: {
                items: [],
                currencyCode: "",
                totalPrice: 0,
                totalTax: 0,
                subtotalPrice: 0,
                totalTypeOfItems: 0,
                totalItems: 0,
                DiscountsApplied: [],
                TotalDiscountValue: 0,
                discountApplications: [],
                Transactions: [],
                BillingAddress: {},
                PriceAfterDiscount: 0,
                Shipping: {}
            }
        };

    function h(r, e, t, a) {
        switch (e) {
            case "page_viewed":
                I(r, g, f, t, a);
                break;
            case "checkout_started":
                w(r, t, g, f);
                break;
            case "checkout_address_info_submitted":
                P(r, t, g, f);
                break;
            case "payment_info_submitted":
                x(r, t, g, f);
                break;
            case "checkout_completed":
                E(r, t, g, f);
                break;
            case "product_added_to_cart":
                _(r, t, g, f);
                break;
            case "product_removed_from_cart":
                O(r, t, g, f);
                break;
            case "product_viewed":
                b(r, t, g, f);
                break;
            case "cart_viewed":
                V(r, t, g, f);
                break;
            case "checkout_contact_info_submitted":
                A(r, t, g, f);
                break;
            case "collection_viewed":
                L(r, t, g, f)
        }
    }
    v(({
        configuration: r,
        analytics: e,
        browser: t,
        init: a
    }) => {
        e.subscribe("page_viewed", i => {
            h(t, "page_viewed", i, a)
        }), e.subscribe("checkout_started", i => {
            h(t, "checkout_started", i)
        }), e.subscribe("checkout_address_info_submitted", i => {
            h(t, "checkout_address_info_submitted", i)
        }), e.subscribe("payment_info_submitted", i => {
            h(t, "payment_info_submitted", i)
        }), e.subscribe("checkout_completed", i => {
            h(t, "checkout_completed", i)
        }), e.subscribe("product_added_to_cart", i => {
            h(t, "product_added_to_cart", i)
        }), e.subscribe("product_removed_from_cart", i => {
            h(t, "product_removed_from_cart", i)
        }), e.subscribe("product_viewed", i => {
            h(t, "product_viewed", i)
        }), e.subscribe("cart_viewed", i => {
            h(t, "cart_viewed", i)
        }), e.subscribe("checkout_contact_info_submitted", i => {
            h(t, "checkout_contact_info_submitted", i)
        }), e.subscribe("collection_viewed", i => {
            h(t, "collection_viewed", i)
        })
    });
})();