(() => {
    var Ho = Object.create;
    var X = Object.defineProperty,
        $o = Object.defineProperties,
        jo = Object.getOwnPropertyDescriptor,
        qo = Object.getOwnPropertyDescriptors,
        Wo = Object.getOwnPropertyNames,
        G = Object.getOwnPropertySymbols,
        Xo = Object.getPrototypeOf,
        Y = Object.prototype.hasOwnProperty,
        se = Object.prototype.propertyIsEnumerable;
    var W = (o, e, t) => e in o ? X(o, e, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: t
        }) : o[e] = t,
        u = (o, e) => {
            for (var t in e || (e = {})) Y.call(e, t) && W(o, t, e[t]);
            if (G)
                for (var t of G(e)) se.call(e, t) && W(o, t, e[t]);
            return o
        },
        f = (o, e) => $o(o, qo(e));
    var ce = (o, e) => {
        var t = {};
        for (var r in o) Y.call(o, r) && e.indexOf(r) < 0 && (t[r] = o[r]);
        if (o != null && G)
            for (var r of G(o)) e.indexOf(r) < 0 && se.call(o, r) && (t[r] = o[r]);
        return t
    };
    var c = (o, e) => () => (o && (e = o(o = 0)), e);
    var Yo = (o, e) => () => (e || o((e = {
        exports: {}
    }).exports, e), e.exports);
    var Qo = (o, e, t, r) => {
        if (e && typeof e == "object" || typeof e == "function")
            for (let a of Wo(e)) !Y.call(o, a) && a !== t && X(o, a, {
                get: () => e[a],
                enumerable: !(r = jo(e, a)) || r.enumerable
            });
        return o
    };
    var Jo = (o, e, t) => (t = o != null ? Ho(Xo(o)) : {}, Qo(e || !o || !o.__esModule ? X(t, "default", {
        value: o,
        enumerable: !0
    }) : t, o));
    var b = (o, e, t) => W(o, typeof e != "symbol" ? e + "" : e, t);
    var i = (o, e, t) => new Promise((r, a) => {
        var n = g => {
                try {
                    m(t.next(g))
                } catch (l) {
                    a(l)
                }
            },
            s = g => {
                try {
                    m(t.throw(g))
                } catch (l) {
                    a(l)
                }
            },
            m = g => g.done ? r(g.value) : Promise.resolve(g.value).then(n, s);
        m((t = t.apply(o, e)).next())
    });
    var me = c(() => {
        "use strict"
    });
    var I, Zo, et, ot, tt, rt, at, nt, it, st, ct, mt, lt, le, ge = c(() => {
        "use strict";
        me();
        I = "(?:.*/)?", Zo = new RegExp(`^${I}blogs/[a-zA-Z0-9_-]+($|/)+$`, "i"), et = new RegExp(`^${I}blogs/+(.*)+/+([\\w]+.*$)`, "i"), ot = new RegExp(`^${I}products+/+([\\w]+.*$)`, "i"), tt = new RegExp(`^${I}collections+/+([\\w]+.*$)`, "i"), rt = new RegExp(`^${I}pages+/+([\\w]+.*$)`, "i"), at = new RegExp("^(/|/[a-zA-Z]{2}-[a-zA-Z]{2,}/?)$", "i"), nt = new RegExp(`^${I}cart(/|$)$`, "i"), it = new RegExp(`^${I}checkouts+/+(?:.*)+(/|$)$`, "i"), st = new RegExp(`^${I}account(/|$)$`, "i"), ct = new RegExp(`^${I}password(/|$)$`, "i"), mt = new RegExp(`^${I}gift_cards(/|$)$`, "i"), lt = new RegExp(`^${I}search(/|$)$`, "i"), le = o => {
            let e;
            try {
                e = new URL(o).pathname
            } catch (t) {
                return "404"
            }
            return e === "/" || at.test(e) ? "index" : ot.test(e) ? "product" : tt.test(e) ? "collection" : nt.test(e) ? "cart" : it.test(e) ? "checkout" : et.test(e) ? "article" : Zo.test(e) ? "blog" : rt.test(e) ? "page" : lt.test(e) ? "search" : st.test(e) ? "account" : ct.test(e) ? "password" : mt.test(e) ? "gift-card" : "404"
        }
    });
    var pe, ue, de, fe, he, K, D = c(() => {
        "use strict";
        pe = "__gemx_tracking", ue = "__gemx_cid", de = "__gemx_cid_r", fe = "__gemx_s_pid", he = "__gemx_s_td", K = "_shopify_s"
    });
    var gt, pt, ut, w, M = c(() => {
        "use strict";
        gt = "myshopify.com", pt = [gt, "spin.dev"], ut = new Date(0), w = class {
            constructor(e, t) {
                this.browser = e;
                this.location = t;
                b(this, "defaultOptions", {
                    path: "/",
                    sameSite: "Lax"
                });
                b(this, "domainCache")
            }
            setCookie(e, t, r = !0) {
                return i(this, null, function*() {
                    yield this.determineCookieDomain(e);
                    let a = r ? 31104e6 : 18e5;
                    yield this.writeCookie(e, t, f(u({}, this.defaultOptions), {
                        maxAge: a,
                        domain: this.domainCache
                    }))
                })
            }
            getCookie(e) {
                return i(this, null, function*() {
                    try {
                        return yield this.browser.cookie.get(e)
                    } catch (t) {
                        console.error(`Error reading cookie ${e}:`, t);
                        return
                    }
                })
            }
            writeCookie(a, n) {
                return i(this, arguments, function*(e, t, r = {}) {
                    try {
                        let s = this.buildCookieString(e, t, u(u({}, this.defaultOptions), r));
                        yield this.browser.cookie.set(s)
                    } catch (s) {
                        console.error(`Error writing cookie ${e}:`, s)
                    }
                })
            }
            determineCookieDomain(e) {
                return i(this, null, function*() {
                    this.domainCache || (this.isDomainInAllowedList() ? this.domainCache = this.location.hostname : this.domainCache = yield this.findCookieDomain("__gemx_test"))
                })
            }
            findCookieDomain(e) {
                return i(this, null, function*() {
                    let r = this.location.hostname.split(".").reverse(),
                        a = "";
                    for (let n of r) {
                        a = a === "" ? `.${n}` : `.${n}${a}`;
                        let s = this.generateShopifyDValue();
                        if (yield this.writeCookie(e, s, {
                                maxAge: 18e5,
                                domain: a
                            }), !!(yield this.readCookieMatches(e, s))) return a
                    }
                    return ""
                })
            }
            readCookieMatches(e, t) {
                return i(this, null, function*() {
                    let r = yield this.getCookie(e);
                    return !!r && r === t
                })
            }
            generateShopifyDValue() {
                return new Date().toJSON()
            }
            buildCookieString(e, t, r) {
                let a = `${encodeURIComponent(e)}=${encodeURIComponent(t)}`,
                    n = u(u({}, this.defaultOptions), r);
                return n.maxAge !== void 0 && (n.expires = n.maxAge < 0 ? ut : new Date(Date.now() + n.maxAge)), n.path && (a += `; path=${n.path}`), n.domain && (a += `; domain=${n.domain}`), n.expires && (a += `; expires=${n.expires.toUTCString()}`), n.sameSite && (a += `; SameSite=${n.sameSite}`), n.secure && (a += "; secure"), a
            }
            isDomainInAllowedList() {
                return pt.some(e => this.isDomainMatch(e))
            }
            isDomainMatch(e) {
                let t = this.location.hostname.split(".").reverse(),
                    r = e.split(".").reverse();
                return t[0] === r[0] && t[1] === r[1]
            }
        }
    });

    function F() {
        let o = dt.replace(/[x]/g, () => (Math.random() * 16 | 0).toString(16)).replace("4", "4").toUpperCase();
        return `${ft()}-${o}`
    }

    function ft() {
        let o, e = 0;
        o = Date.now() >>> 0;
        try {
            e = performance.now() >>> 0
        } catch (t) {
            e = 0
        }
        return Math.abs(o + e).toString(16).toLowerCase().padStart(8, "0")
    }
    var dt, Q = c(() => {
        "use strict";
        dt = "xxxx-4xxx-xxxx-xxxxxxxxxxxx"
    });
    var ht, J, be = c(() => {
        "use strict";
        ht = (() => {
            let o, e, t, r, a, n, s, m, g;
            return {
                setCampaignVariantIds(l) {
                    a != null && a.length || (a = l)
                },
                setPreviousVariantIds(l) {
                    n != null && n.length || (n = l)
                },
                setSessionId(l) {
                    o != null && o.length || (o = l)
                },
                setShopifyPageId(l) {
                    s != null && s.length || (s = l)
                },
                setShopifyTemplate(l) {
                    m || (m = l)
                },
                setShopifySessionId(l) {
                    g != null && g.length || (g = l)
                },
                setVisitorData(l) {
                    e || (e = l)
                },
                setCampaignData(l) {
                    t || (t = l)
                },
                setInitialData(l) {
                    r || (r = l)
                },
                getCampaignVariantIds() {
                    return a
                },
                getCampaignData() {
                    return t
                },
                getPreviousCampaignVariantIds() {
                    return n
                },
                getSessionId() {
                    return o
                },
                getShopifyPageId() {
                    return s
                },
                getVisitorData() {
                    return e
                },
                getInitialData() {
                    return r
                },
                getShopifyTemplate() {
                    return m
                },
                getShopifySessionId() {
                    return g
                }
            }
        })(), J = ht
    });
    var Ee, ye = c(() => {
        "use strict";
        D();
        M();
        Q();
        be();
        Ee = o => {
            let {
                browser: e,
                location: t
            } = o, r = new w(e, t), a = () => i(null, null, function*() {
                return F()
            });
            return {
                get: () => i(null, null, function*() {
                    let s = J.getShopifySessionId();
                    if (s) return s;
                    let m = yield r.getCookie(K), g = yield a(), l = m != null ? m : g;
                    return J.setShopifySessionId(l), l
                }),
                getFromCookie: () => i(null, null, function*() {
                    let s = yield r.getCookie(K);
                    if (s) return s
                }),
                set: s => i(null, null, function*() {
                    yield r.setCookie(K, s)
                })
            }
        }
    });

    function ve(o) {
        return new Z(o)
    }
    var Z, Ie = c(() => {
        "use strict";
        Z = class {
            constructor(e) {
                b(this, "state");
                b(this, "subscribers", []);
                b(this, "actions");
                b(this, "middlewares");
                b(this, "persistKey");
                b(this, "persistFields");
                this.actions = e.actions || {}, this.middlewares = e.middlewares || [], this.persistKey = e.persistKey, this.persistFields = e.persistFields, this.state = this.loadFromLocalStorage(e.initialState)
            }
            getState() {
                return this.state
            }
            setState(e) {
                let t = typeof e == "function" ? e(this.state) : e;
                this.state = t, this.saveToLocalStorage(), this.notifySubscribers()
            }
            subscribe(e) {
                return this.subscribers.push(e), () => {
                    this.subscribers = this.subscribers.filter(t => t !== e)
                }
            }
            notifySubscribers() {
                this.subscribers.forEach(e => e(this.state))
            }
            dispatch(e, ...t) {
                let r = () => {
                    if (this.actions[e]) {
                        let n = this.actions[e](this.state, ...t);
                        n !== void 0 && this.setState(n)
                    } else console.warn(`Action ${e} not found in store`)
                };
                ((n, s, m, g, l) => {
                    let _ = k => {
                        k < n.length ? n[k](s, m, g, () => _(k + 1)) : l()
                    };
                    _(0)
                })(this.middlewares, this, e, t, r)
            }
            saveToLocalStorage() {
                if (this.persistKey) try {
                    let e = this.state;
                    this.persistFields && this.persistFields.length > 0 && (e = this.persistFields.reduce((t, r) => (t[r] = this.state[r], t), {})), localStorage.setItem(this.persistKey, JSON.stringify(e))
                } catch (e) {
                    console.error("Error saving to localStorage:", e)
                }
            }
            loadFromLocalStorage(e) {
                if (this.persistKey) try {
                    let t = localStorage.getItem(this.persistKey);
                    if (t) {
                        let r = JSON.parse(t);
                        if (this.persistFields && this.persistFields.length > 0) {
                            let a = u({}, e);
                            return this.persistFields.forEach(n => {
                                r[n] !== void 0 && (a[n] = r[n])
                            }), a
                        }
                        return u(u({}, e), r)
                    }
                } catch (t) {
                    console.error("Error loading from localStorage:", t)
                }
                return e
            }
            clearLocalStorage() {
                this.persistKey && localStorage.removeItem(this.persistKey)
            }
        }
    });
    var bt, h, x = c(() => {
        "use strict";
        Ie();
        bt = {
            initialState: {
                data: void 0,
                config: void 0,
                campaigns: void 0
            },
            actions: {
                setTrackingData: (o, e) => f(u({}, o), {
                    data: e
                }),
                setTrackingConfig: (o, e) => f(u({}, o), {
                    config: e
                }),
                setTrackingCampaigns: (o, e) => f(u({}, o), {
                    campaigns: e
                })
            }
        }, h = ve(bt)
    });
    var Ce, ke = c(() => {
        "use strict";
        D();
        x();
        M();
        Ce = o => {
            let {
                browser: e,
                location: t
            } = o, r = new w(e, t), a = () => i(null, null, function*() {
                var m;
                let s = (m = h.getState().data) == null ? void 0 : m.campaignVariantIds;
                return s != null && s.length ? s : []
            }), n = () => i(null, null, function*() {
                return []
            });
            return {
                get: a,
                getFromCookie: () => i(null, null, function*() {
                    var m, g;
                    let s = (m = yield r.getCookie(ue)) != null ? m : "";
                    return (g = s == null ? void 0 : s.split(",").filter(Boolean)) != null ? g : []
                }),
                set: s => i(null, null, function*() {}),
                getPrevious: n,
                getLastPrevious: () => i(null, null, function*() {
                    let s = (yield n()) || [];
                    return s[s.length - 1] || ""
                }),
                setPrevious: s => i(null, null, function*() {}),
                getPreviousFromCookie: () => i(null, null, function*() {
                    var m, g;
                    let s = (m = yield r.getCookie(de)) != null ? m : "";
                    return (g = s == null ? void 0 : s.split(",").filter(Boolean)) != null ? g : []
                })
            }
        }
    });
    var we, Te = c(() => {
        "use strict";
        D();
        x();
        M();
        we = o => {
            let {
                browser: e,
                location: t
            } = o, r = new w(e, t);
            return {
                get: () => i(null, null, function*() {
                    var s;
                    let n = (s = h.getState().data) == null ? void 0 : s.template;
                    if (n) return n
                }),
                getFromCookie: () => i(null, null, function*() {
                    let n = yield r.getCookie(he);
                    return n ? JSON.parse(n != null ? n : "{}") : void 0
                }),
                set: n => i(null, null, function*() {})
            }
        }
    });
    var z = c(() => {
        "use strict"
    });
    var Et, p, A = c(() => {
        "use strict";
        x();
        Et = () => {
            let o = (e, t, ...r) => {
                var n;
                if ((n = h.getState().config) != null && n.debugMode) try {
                    let s = "background: #333; color: #F34A70; padding: 2px 4px; border-radius: 3px;",
                        m = `%c[GemX Pixel] ${t}`;
                    r.length ? console[e](m, s, ...r) : console[e](m, s)
                } catch (s) {}
            };
            return {
                log: (e, ...t) => o("log", e, ...t),
                debug: (e, ...t) => o("debug", e, ...t),
                info: (e, ...t) => o("info", e, ...t),
                warn: (e, ...t) => o("warn", e, ...t),
                error: (e, ...t) => o("error", e, ...t),
                group: (e, ...t) => o("group", e, ...t),
                groupEnd: (e, ...t) => o("groupEnd", e, ...t),
                table: (e, ...t) => o("table", e, ...t),
                groupCollapsed: (e, ...t) => o("groupCollapsed", e, ...t)
            }
        }, p = Et()
    });
    var yt, _e, vt, xe = c(() => {
        "use strict";
        z();
        x();
        A();
        yt = o => o === "page_viewed" || o === "collection_viewed" || o === "product_viewed", _e = ({
            settings: o,
            eventName: e,
            campaignVariantIds: t
        }) => {
            if (!yt(e)) return [];
            try {
                let r = o.campaignTemplates,
                    a = o.campaignGroupTemplates,
                    n = t.map(s => {
                        let m = r[s],
                            g = a[s];
                        return m ? f(u({}, m), {
                            cp_v_id: s
                        }) : g ? f(u({}, g), {
                            cp_v_id: s
                        }) : vt(s)
                    }).filter(s => !!s);
                return p.groupCollapsed("Campaign Data Mapping"), p.table("Campaign Data Mapping", n), p.groupEnd("Campaign Data Mapping"), n
            } catch (r) {
                return []
            }
        }, vt = o => {
            let e = h.getState().campaigns;
            if (!e) return {
                cp_v_id: o
            };
            let t = e.find(a => a.variants.some(n => n.id === o)),
                r = t == null ? void 0 : t.variants.find(a => a.id === o);
            return {
                cp_v_id: o,
                cp_ver_id: t == null ? void 0 : t.campaignVersionId,
                cp_v_t: r != null && r.isOrigin ? "A" : "B",
                cp_gr_id: t == null ? void 0 : t.groupId,
                cp_gr_ver_id: t == null ? void 0 : t.campaignGroupVersionId
            }
        }
    });
    var Se, Pe = c(() => {
        "use strict";
        D();
        M();
        x();
        Se = o => {
            let {
                browser: e,
                location: t
            } = o, r = new w(e, t);
            return {
                get: () => i(null, null, function*() {
                    var s;
                    let n = (s = h.getState().data) == null ? void 0 : s.shopifyPageId;
                    if (n) return n
                }),
                getFromCookie: () => i(null, null, function*() {
                    let n = yield r.getCookie(fe);
                    if (n) return n
                }),
                set: n => i(null, null, function*() {})
            }
        }
    });
    var It, Ct, U, De, Ae = c(() => {
        "use strict";
        Q();
        It = "_shopify_y", Ct = "gemx", De = o => {
            let {
                browser: e
            } = o;
            return {
                get: r => i(null, null, function*() {
                    if (r != null && r.clientId) return r.clientId;
                    let a = yield e.cookie.get(It);
                    if (a) return a;
                    let n = U || `${Ct}-${F()}`;
                    return U || (U = n), n
                })
            }
        }
    });
    var Oe = c(() => {
        "use strict"
    });
    var oe, te = c(() => {
        "use strict";
        Oe();
        oe = "https://analytics-api.gemcommerce.com"
    });
    var B, Re = c(() => {
        "use strict";
        A();
        te();
        B = {
            post: (o, e = "/events") => {
                var n, s;
                let t = Array.isArray(o) ? (n = o == null ? void 0 : o[0]) == null ? void 0 : n.shopId : o == null ? void 0 : o.shopId,
                    r = Array.isArray(o) ? (s = o == null ? void 0 : o[0]) == null ? void 0 : s.name : o == null ? void 0 : o.name,
                    a = {
                        method: "POST",
                        body: JSON.stringify(o),
                        headers: {
                            "X-GemX-Shop-ID": t != null ? t : "",
                            "Content-Type": "application/json",
                            Accept: "application/json"
                        },
                        keepalive: !0
                    };
                p.groupCollapsed("Sending event..."), p.log(`Event name: ${r}`), p.table("Event params:", o), p.groupEnd("Sending event...");
                try {
                    fetch(`${oe}${e}`, a), p.log("Track successfully")
                } catch (m) {
                    p.error("Track failed")
                }
            },
            sendBeacon: (o, e, t = "/events") => (p.groupCollapsed("Sending beacon..."), p.log(`Beacon name: ${name}`), p.table("Beacon params:", e), p.groupEnd("Sending beacon..."), o.sendBeacon(`${oe}${t}`, JSON.stringify(e)))
        }
    });

    function Le(o) {
        let t = [{
            name: "paid-search",
            test: r => {
                var a, n;
                return new RegExp("^(?:360.cn|alice|aol|ar.search.yahoo.com|ask|at.search.yahoo.com|au.search.yahoo.com|auone|avg|babylon|baidu|biglobe|biglobe.co.jp|biglobe.ne.jp|bing|br.search.yahoo.com|ca.search.yahoo.com|centrum.cz|ch.search.yahoo.com|cl.search.yahoo.com|cn.bing.com|cnn|co.search.yahoo.com|comcast|conduit|daum|daum.net|de.search.yahoo.com|dk.search.yahoo.com|dogpile|dogpile.com|duckduckgo|ecosia.org|email.seznam.cz|eniro|es.search.yahoo.com|espanol.search.yahoo.com|exalead.com|excite.com|fi.search.yahoo.com|firmy.cz|fr.search.yahoo.com|globo|go.mail.ru|google|google-play|hk.search.yahoo.com|id.search.yahoo.com|in.search.yahoo.com|incredimail|it.search.yahoo.com|kvasir|lens.google.com|lite.qwant.com|lycos|m.baidu.com|m.naver.com|m.search.naver.com|m.sogou.com|mail.rambler.ru|mail.yandex.ru|malaysia.search.yahoo.com|msn|msn.com|mx.search.yahoo.com|najdi|naver|naver.com|news.google.com|nl.search.yahoo.com|no.search.yahoo.com|ntp.msn.com|nz.search.yahoo.com|onet|onet.pl|pe.search.yahoo.com|ph.search.yahoo.com|pl.search.yahoo.com|play.google.com|qwant|qwant.com|rakuten|rakuten.co.jp|rambler|rambler.ru|se.search.yahoo.com|search-results|search.aol.co.uk|search.aol.com|search.google.com|search.smt.docomo.ne.jp|search.ukr.net|secureurl.ukr.net|seznam|seznam.cz|sg.search.yahoo.com|so.com|sogou|sogou.com|sp-web.search.auone.jp|startsiden|startsiden.no|suche.aol.de|terra|th.search.yahoo.com|tr.search.yahoo.com|tut.by|tw.search.yahoo.com|uk.search.yahoo.com|ukr|us.search.yahoo.com|virgilio|vn.search.yahoo.com|wap.sogou.com|webmaster.yandex.ru|websearch.rakuten.co.jp|yahoo|yahoo.co.jp|yahoo.com|yandex|yandex.by|yandex.com|yandex.com.tr|yandex.fr|yandex.kz|yandex.ru|yandex.ua|yandex.uz|zen.yandex.ru)$", "i").test((a = r.utmSource) != null ? a : "") && new RegExp("^(.*cp.*|ppc|retargeting|paid.*)$", "i").test((n = r.utmMedium) != null ? n : "")
            }
        }, {
            name: "paid-social",
            test: r => {
                var a, n;
                return new RegExp("^(?:43things|43things.com|51.com|5ch.net|Hatena|ImageShack|academia.edu|activerain|activerain.com|activeworlds|activeworlds.com|addthis|addthis.com|airg.ca|allnurses.com|allrecipes.com|alumniclass|alumniclass.com|ameba.jp|ameblo.jp|americantowns|americantowns.com|amp.reddit.com|ancestry.com|anobii|anobii.com|answerbag|answerbag.com|answers.yahoo.com|aolanswers|aolanswers.com|apps.facebook.com|ar.pinterest.com|artstation.com|askubuntu|askubuntu.com|asmallworld.com|athlinks|athlinks.com|away.vk.com|awe.sm|b.hatena.ne.jp|baby-gaga|baby-gaga.com|babyblog.ru|badoo|badoo.com|bebo|bebo.com|beforeitsnews|beforeitsnews.com|bharatstudent|bharatstudent.com|biip.no|biswap.org|bit.ly|blackcareernetwork.com|blackplanet|blackplanet.com|blip.fm|blog.com|blog.feedspot.com|blog.goo.ne.jp|blog.naver.com|blog.yahoo.co.jp|blogg.no|bloggang.com|blogger|blogger.com|blogher|blogher.com|bloglines|bloglines.com|blogs.com|blogsome|blogsome.com|blogspot|blogspot.com|blogster|blogster.com|blurtit|blurtit.com|bookmarks.yahoo.co.jp|bookmarks.yahoo.com|br.pinterest.com|brightkite|brightkite.com|brizzly|brizzly.com|business.facebook.com|buzzfeed|buzzfeed.com|buzznet|buzznet.com|cafe.naver.com|cafemom|cafemom.com|camospace|camospace.com|canalblog.com|care.com|care2|care2.com|caringbridge.org|catster|catster.com|cbnt.io|cellufun|cellufun.com|centerblog.net|chat.zalo.me|chegg.com|chicagonow|chicagonow.com|chiebukuro.yahoo.co.jp|classmates|classmates.com|classquest|classquest.com|co.pinterest.com|cocolog-nifty|cocolog-nifty.com|copainsdavant.linternaute.com|couchsurfing.org|cozycot|cozycot.com|cross.tv|crunchyroll|crunchyroll.com|cyworld|cyworld.com|cz.pinterest.com|d.hatena.ne.jp|dailystrength.org|deluxe.com|deviantart|deviantart.com|dianping|dianping.com|digg|digg.com|diigo|diigo.com|discover.hubpages.com|disqus|disqus.com|dogster|dogster.com|dol2day|dol2day.com|doostang|doostang.com|dopplr|dopplr.com|douban|douban.com|draft.blogger.com|draugiem.lv|drugs-forum|drugs-forum.com|dzone|dzone.com|edublogs.org|elftown|elftown.com|epicurious.com|everforo.com|exblog.jp|extole|extole.com|facebook|facebook.com|faceparty|faceparty.com|fandom.com|fanpop|fanpop.com|fark|fark.com|fb|fb.me|fc2|fc2.com|feedspot|feministing|feministing.com|filmaffinity|filmaffinity.com|flickr|flickr.com|flipboard|flipboard.com|folkdirect|folkdirect.com|foodservice|foodservice.com|forums.androidcentral.com|forums.crackberry.com|forums.imore.com|forums.nexopia.com|forums.webosnation.com|forums.wpcentral.com|fotki|fotki.com|fotolog|fotolog.com|foursquare|foursquare.com|free.facebook.com|friendfeed|friendfeed.com|fruehstueckstreff.org|fubar|fubar.com|gaiaonline|gaiaonline.com|gamerdna|gamerdna.com|gather.com|geni.com|getpocket.com|glassboard|glassboard.com|glassdoor|glassdoor.com|godtube|godtube.com|goldenline.pl|goldstar|goldstar.com|goo.gl|gooblog|goodreads|goodreads.com|google+|googlegroups.com|googleplus|govloop|govloop.com|gowalla|gowalla.com|gree.jp|groups.google.com|gulli.com|gutefrage.net|habbo|habbo.com|hi5|hi5.com|hootsuite|hootsuite.com|houzz|houzz.com|hoverspot|hoverspot.com|hr.com|hu.pinterest.com|hubculture|hubculture.com|hubpages.com|hyves.net|hyves.nl|ibibo|ibibo.com|id.pinterest.com|identi.ca|ig|imageshack.com|imageshack.us|imvu|imvu.com|in.pinterest.com|insanejournal|insanejournal.com|instagram|instagram.com|instapaper|instapaper.com|internations.org|interpals.net|intherooms|intherooms.com|irc-galleria.net|is.gd|italki|italki.com|jammerdirect|jammerdirect.com|jappy.com|jappy.de|kaboodle.com|kakao|kakao.com|kakaocorp.com|kaneva|kaneva.com|kin.naver.com|l.facebook.com|l.instagram.com|l.messenger.com|last.fm|librarything|librarything.com|lifestream.aol.com|line|line.me|linkedin|linkedin.com|listal|listal.com|listography|listography.com|livedoor.com|livedoorblog|livejournal|livejournal.com|lm.facebook.com|lnkd.in|m.blog.naver.com|m.cafe.naver.com|m.facebook.com|m.kin.naver.com|m.vk.com|m.yelp.com|mbga.jp|medium.com|meetin.org|meetup|meetup.com|meinvz.net|meneame.net|menuism.com|messages.google.com|messages.yahoo.co.jp|messenger|messenger.com|mix.com|mixi.jp|mobile.facebook.com|mocospace|mocospace.com|mouthshut|mouthshut.com|movabletype|movabletype.com|mubi|mubi.com|my.opera.com|myanimelist.net|myheritage|myheritage.com|mylife|mylife.com|mymodernmet|mymodernmet.com|myspace|myspace.com|netvibes|netvibes.com|news.ycombinator.com|newsshowcase|nexopia|ngopost.org|niconico|nicovideo.jp|nightlifelink|nightlifelink.com|ning|ning.com|nl.pinterest.com|odnoklassniki.ru|odnoklassniki.ua|okwave.jp|old.reddit.com|oneworldgroup.org|onstartups|onstartups.com|opendiary|opendiary.com|oshiete.goo.ne.jp|out.reddit.com|over-blog.com|overblog.com|paper.li|partyflock.nl|photobucket|photobucket.com|pinboard|pinboard.in|pingsta|pingsta.com|pinterest|pinterest.at|pinterest.ca|pinterest.ch|pinterest.cl|pinterest.co.kr|pinterest.co.uk|pinterest.com|pinterest.com.au|pinterest.com.mx|pinterest.de|pinterest.es|pinterest.fr|pinterest.it|pinterest.jp|pinterest.nz|pinterest.ph|pinterest.pt|pinterest.ru|pinterest.se|pixiv.net|pl.pinterest.com|playahead.se|plurk|plurk.com|plus.google.com|plus.url.google.com|pocket.co|posterous|posterous.com|pro.homeadvisor.com|pulse.yahoo.com|qapacity|qapacity.com|quechup|quechup.com|quora|quora.com|qzone.qq.com|ravelry|ravelry.com|reddit|reddit.com|redux|redux.com|renren|renren.com|researchgate.net|reunion|reunion.com|reverbnation|reverbnation.com|rtl.de|ryze|ryze.com|salespider|salespider.com|scoop.it|screenrant|screenrant.com|scribd|scribd.com|scvngr|scvngr.com|secondlife|secondlife.com|serverfault|serverfault.com|shareit|sharethis|sharethis.com|shvoong.com|sites.google.com|skype|skyrock|skyrock.com|slashdot.org|slideshare.net|smartnews.com|snapchat|snapchat.com|social|sociallife.com.br|socialvibe|socialvibe.com|spaces.live.com|spoke|spoke.com|spruz|spruz.com|ssense.com|stackapps|stackapps.com|stackexchange|stackexchange.com|stackoverflow|stackoverflow.com|stardoll.com|stickam|stickam.com|studivz.net|suomi24.fi|superuser|superuser.com|sweeva|sweeva.com|t.co|t.me|tagged|tagged.com|taggedmail|taggedmail.com|talkbiznow|talkbiznow.com|taringa.net|techmeme|techmeme.com|tencent|tencent.com|tiktok|tiktok.com|tinyurl|tinyurl.com|toolbox|toolbox.com|touch.facebook.com|tr.pinterest.com|travellerspoint|travellerspoint.com|tripadvisor|tripadvisor.com|trombi|trombi.com|trustpilot|tudou|tudou.com|tuenti|tuenti.com|tumblr|tumblr.com|tweetdeck|tweetdeck.com|twitter|twitter.com|twoo.com|typepad|typepad.com|unblog.fr|urbanspoon.com|ushareit.com|ushi.cn|vampirefreaks|vampirefreaks.com|vampirerave|vampirerave.com|vg.no|video.ibm.com|vk.com|vkontakte.ru|wakoopa|wakoopa.com|wattpad|wattpad.com|web.facebook.com|web.skype.com|webshots|webshots.com|wechat|wechat.com|weebly|weebly.com|weibo|weibo.com|wer-weiss-was.de|weread|weread.com|whatsapp|whatsapp.com|wiki.answers.com|wikihow.com|wikitravel.org|woot.com|wordpress|wordpress.com|wordpress.org|xanga|xanga.com|xing|xing.com|yahoo-mbga.jp|yammer|yammer.com|yelp|yelp.co.uk|yelp.com|youroom.in|za.pinterest.com|zalo|zoo.gr|zooppa|zooppa.com)$", "i").test((a = r.utmSource) != null ? a : "") && new RegExp("^(.*cp.*|ppc|retargeting|paid.*)$", "i").test((n = r.utmMedium) != null ? n : "")
            }
        }, {
            name: "organic-search",
            test: r => {
                var a, n;
                return new RegExp("^(?:360.cn|alice|aol|ar.search.yahoo.com|ask|at.search.yahoo.com|au.search.yahoo.com|auone|avg|babylon|baidu|biglobe|biglobe.co.jp|biglobe.ne.jp|bing|br.search.yahoo.com|ca.search.yahoo.com|centrum.cz|ch.search.yahoo.com|cl.search.yahoo.com|cn.bing.com|cnn|co.search.yahoo.com|comcast|conduit|daum|daum.net|de.search.yahoo.com|dk.search.yahoo.com|dogpile|dogpile.com|duckduckgo|ecosia.org|email.seznam.cz|eniro|es.search.yahoo.com|espanol.search.yahoo.com|exalead.com|excite.com|fi.search.yahoo.com|firmy.cz|fr.search.yahoo.com|globo|go.mail.ru|google|google-play|hk.search.yahoo.com|id.search.yahoo.com|in.search.yahoo.com|incredimail|it.search.yahoo.com|kvasir|lens.google.com|lite.qwant.com|lycos|m.baidu.com|m.naver.com|m.search.naver.com|m.sogou.com|mail.rambler.ru|mail.yandex.ru|malaysia.search.yahoo.com|msn|msn.com|mx.search.yahoo.com|najdi|naver|naver.com|news.google.com|nl.search.yahoo.com|no.search.yahoo.com|ntp.msn.com|nz.search.yahoo.com|onet|onet.pl|pe.search.yahoo.com|ph.search.yahoo.com|pl.search.yahoo.com|play.google.com|qwant|qwant.com|rakuten|rakuten.co.jp|rambler|rambler.ru|se.search.yahoo.com|search-results|search.aol.co.uk|search.aol.com|search.google.com|search.smt.docomo.ne.jp|search.ukr.net|secureurl.ukr.net|seznam|seznam.cz|sg.search.yahoo.com|so.com|sogou|sogou.com|sp-web.search.auone.jp|startsiden|startsiden.no|suche.aol.de|terra|th.search.yahoo.com|tr.search.yahoo.com|tut.by|tw.search.yahoo.com|uk.search.yahoo.com|ukr|us.search.yahoo.com|virgilio|vn.search.yahoo.com|wap.sogou.com|webmaster.yandex.ru|websearch.rakuten.co.jp|yahoo|yahoo.co.jp|yahoo.com|yandex|yandex.by|yandex.com|yandex.com.tr|yandex.fr|yandex.kz|yandex.ru|yandex.ua|yandex.uz|zen.yandex.ru)$", "i").test((a = r.utmSource) != null ? a : "") || ((n = r == null ? void 0 : r.utmMedium) == null ? void 0 : n.toLowerCase()) === "organic"
            }
        }, {
            name: "organic-social",
            test: r => {
                var a, n;
                return new RegExp("^(?:43things|43things.com|51.com|5ch.net|Hatena|ImageShack|academia.edu|activerain|activerain.com|activeworlds|activeworlds.com|addthis|addthis.com|airg.ca|allnurses.com|allrecipes.com|alumniclass|alumniclass.com|ameba.jp|ameblo.jp|americantowns|americantowns.com|amp.reddit.com|ancestry.com|anobii|anobii.com|answerbag|answerbag.com|answers.yahoo.com|aolanswers|aolanswers.com|apps.facebook.com|ar.pinterest.com|artstation.com|askubuntu|askubuntu.com|asmallworld.com|athlinks|athlinks.com|away.vk.com|awe.sm|b.hatena.ne.jp|baby-gaga|baby-gaga.com|babyblog.ru|badoo|badoo.com|bebo|bebo.com|beforeitsnews|beforeitsnews.com|bharatstudent|bharatstudent.com|biip.no|biswap.org|bit.ly|blackcareernetwork.com|blackplanet|blackplanet.com|blip.fm|blog.com|blog.feedspot.com|blog.goo.ne.jp|blog.naver.com|blog.yahoo.co.jp|blogg.no|bloggang.com|blogger|blogger.com|blogher|blogher.com|bloglines|bloglines.com|blogs.com|blogsome|blogsome.com|blogspot|blogspot.com|blogster|blogster.com|blurtit|blurtit.com|bookmarks.yahoo.co.jp|bookmarks.yahoo.com|br.pinterest.com|brightkite|brightkite.com|brizzly|brizzly.com|business.facebook.com|buzzfeed|buzzfeed.com|buzznet|buzznet.com|cafe.naver.com|cafemom|cafemom.com|camospace|camospace.com|canalblog.com|care.com|care2|care2.com|caringbridge.org|catster|catster.com|cbnt.io|cellufun|cellufun.com|centerblog.net|chat.zalo.me|chegg.com|chicagonow|chicagonow.com|chiebukuro.yahoo.co.jp|classmates|classmates.com|classquest|classquest.com|co.pinterest.com|cocolog-nifty|cocolog-nifty.com|copainsdavant.linternaute.com|couchsurfing.org|cozycot|cozycot.com|cross.tv|crunchyroll|crunchyroll.com|cyworld|cyworld.com|cz.pinterest.com|d.hatena.ne.jp|dailystrength.org|deluxe.com|deviantart|deviantart.com|dianping|dianping.com|digg|digg.com|diigo|diigo.com|discover.hubpages.com|disqus|disqus.com|dogster|dogster.com|dol2day|dol2day.com|doostang|doostang.com|dopplr|dopplr.com|douban|douban.com|draft.blogger.com|draugiem.lv|drugs-forum|drugs-forum.com|dzone|dzone.com|edublogs.org|elftown|elftown.com|epicurious.com|everforo.com|exblog.jp|extole|extole.com|facebook|facebook.com|faceparty|faceparty.com|fandom.com|fanpop|fanpop.com|fark|fark.com|fb|fb.me|fc2|fc2.com|feedspot|feministing|feministing.com|filmaffinity|filmaffinity.com|flickr|flickr.com|flipboard|flipboard.com|folkdirect|folkdirect.com|foodservice|foodservice.com|forums.androidcentral.com|forums.crackberry.com|forums.imore.com|forums.nexopia.com|forums.webosnation.com|forums.wpcentral.com|fotki|fotki.com|fotolog|fotolog.com|foursquare|foursquare.com|free.facebook.com|friendfeed|friendfeed.com|fruehstueckstreff.org|fubar|fubar.com|gaiaonline|gaiaonline.com|gamerdna|gamerdna.com|gather.com|geni.com|getpocket.com|glassboard|glassboard.com|glassdoor|glassdoor.com|godtube|godtube.com|goldenline.pl|goldstar|goldstar.com|goo.gl|gooblog|goodreads|goodreads.com|google+|googlegroups.com|googleplus|govloop|govloop.com|gowalla|gowalla.com|gree.jp|groups.google.com|gulli.com|gutefrage.net|habbo|habbo.com|hi5|hi5.com|hootsuite|hootsuite.com|houzz|houzz.com|hoverspot|hoverspot.com|hr.com|hu.pinterest.com|hubculture|hubculture.com|hubpages.com|hyves.net|hyves.nl|ibibo|ibibo.com|id.pinterest.com|identi.ca|ig|imageshack.com|imageshack.us|imvu|imvu.com|in.pinterest.com|insanejournal|insanejournal.com|instagram|instagram.com|instapaper|instapaper.com|internations.org|interpals.net|intherooms|intherooms.com|irc-galleria.net|is.gd|italki|italki.com|jammerdirect|jammerdirect.com|jappy.com|jappy.de|kaboodle.com|kakao|kakao.com|kakaocorp.com|kaneva|kaneva.com|kin.naver.com|l.facebook.com|l.instagram.com|l.messenger.com|last.fm|librarything|librarything.com|lifestream.aol.com|line|line.me|linkedin|linkedin.com|listal|listal.com|listography|listography.com|livedoor.com|livedoorblog|livejournal|livejournal.com|lm.facebook.com|lnkd.in|m.blog.naver.com|m.cafe.naver.com|m.facebook.com|m.kin.naver.com|m.vk.com|m.yelp.com|mbga.jp|medium.com|meetin.org|meetup|meetup.com|meinvz.net|meneame.net|menuism.com|messages.google.com|messages.yahoo.co.jp|messenger|messenger.com|mix.com|mixi.jp|mobile.facebook.com|mocospace|mocospace.com|mouthshut|mouthshut.com|movabletype|movabletype.com|mubi|mubi.com|my.opera.com|myanimelist.net|myheritage|myheritage.com|mylife|mylife.com|mymodernmet|mymodernmet.com|myspace|myspace.com|netvibes|netvibes.com|news.ycombinator.com|newsshowcase|nexopia|ngopost.org|niconico|nicovideo.jp|nightlifelink|nightlifelink.com|ning|ning.com|nl.pinterest.com|odnoklassniki.ru|odnoklassniki.ua|okwave.jp|old.reddit.com|oneworldgroup.org|onstartups|onstartups.com|opendiary|opendiary.com|oshiete.goo.ne.jp|out.reddit.com|over-blog.com|overblog.com|paper.li|partyflock.nl|photobucket|photobucket.com|pinboard|pinboard.in|pingsta|pingsta.com|pinterest|pinterest.at|pinterest.ca|pinterest.ch|pinterest.cl|pinterest.co.kr|pinterest.co.uk|pinterest.com|pinterest.com.au|pinterest.com.mx|pinterest.de|pinterest.es|pinterest.fr|pinterest.it|pinterest.jp|pinterest.nz|pinterest.ph|pinterest.pt|pinterest.ru|pinterest.se|pixiv.net|pl.pinterest.com|playahead.se|plurk|plurk.com|plus.google.com|plus.url.google.com|pocket.co|posterous|posterous.com|pro.homeadvisor.com|pulse.yahoo.com|qapacity|qapacity.com|quechup|quechup.com|quora|quora.com|qzone.qq.com|ravelry|ravelry.com|reddit|reddit.com|redux|redux.com|renren|renren.com|researchgate.net|reunion|reunion.com|reverbnation|reverbnation.com|rtl.de|ryze|ryze.com|salespider|salespider.com|scoop.it|screenrant|screenrant.com|scribd|scribd.com|scvngr|scvngr.com|secondlife|secondlife.com|serverfault|serverfault.com|shareit|sharethis|sharethis.com|shvoong.com|sites.google.com|skype|skyrock|skyrock.com|slashdot.org|slideshare.net|smartnews.com|snapchat|snapchat.com|social|sociallife.com.br|socialvibe|socialvibe.com|spaces.live.com|spoke|spoke.com|spruz|spruz.com|ssense.com|stackapps|stackapps.com|stackexchange|stackexchange.com|stackoverflow|stackoverflow.com|stardoll.com|stickam|stickam.com|studivz.net|suomi24.fi|superuser|superuser.com|sweeva|sweeva.com|t.co|t.me|tagged|tagged.com|taggedmail|taggedmail.com|talkbiznow|talkbiznow.com|taringa.net|techmeme|techmeme.com|tencent|tencent.com|tiktok|tiktok.com|tinyurl|tinyurl.com|toolbox|toolbox.com|touch.facebook.com|tr.pinterest.com|travellerspoint|travellerspoint.com|tripadvisor|tripadvisor.com|trombi|trombi.com|trustpilot|tudou|tudou.com|tuenti|tuenti.com|tumblr|tumblr.com|tweetdeck|tweetdeck.com|twitter|twitter.com|twoo.com|typepad|typepad.com|unblog.fr|urbanspoon.com|ushareit.com|ushi.cn|vampirefreaks|vampirefreaks.com|vampirerave|vampirerave.com|vg.no|video.ibm.com|vk.com|vkontakte.ru|wakoopa|wakoopa.com|wattpad|wattpad.com|web.facebook.com|web.skype.com|webshots|webshots.com|wechat|wechat.com|weebly|weebly.com|weibo|weibo.com|wer-weiss-was.de|weread|weread.com|whatsapp|whatsapp.com|wiki.answers.com|wikihow.com|wikitravel.org|woot.com|wordpress|wordpress.com|wordpress.org|xanga|xanga.com|xing|xing.com|yahoo-mbga.jp|yammer|yammer.com|yelp|yelp.co.uk|yelp.com|youroom.in|za.pinterest.com|zalo|zoo.gr|zooppa|zooppa.com)$", "i").test((a = r.utmSource) != null ? a : "") || new RegExp("^(?:social|social-network|social-media|sm|social network|social media)$", "i").test((n = r.utmMedium) != null ? n : "")
            }
        }, {
            name: "referral",
            test: r => {
                var a;
                return new RegExp("^(?:referral|app|link)$", "i").test((a = r.utmMedium) != null ? a : "")
            }
        }, {
            name: "email",
            test: r => {
                var a, n;
                return new RegExp("^(?:email|e-mail|e_mail|e mail)$", "i").test((a = r.utmMedium) != null ? a : "") || new RegExp("^(?:email|e-mail|e_mail|e mail)$", "i").test((n = r.utmSource) != null ? n : "")
            }
        }, {
            name: "sms",
            test: r => {
                var a, n;
                return ((a = r == null ? void 0 : r.utmSource) == null ? void 0 : a.toLowerCase()) === "sms" || ((n = r == null ? void 0 : r.utmMedium) == null ? void 0 : n.toLowerCase()) === "sms"
            }
        }].find(r => r.test(o));
        return t ? t.name : null
    }
    var Me = c(() => {
        "use strict"
    });
    var ze, Be = c(() => {
        "use strict";
        Me();
        ze = o => {
            var a, n, s, m, g, l;
            let e = (a = o == null ? void 0 : o.location) == null ? void 0 : a.search,
                t = new URLSearchParams(e != null ? e : ""),
                r = {
                    utmSource: (n = t.get("utm_source")) != null ? n : "",
                    utmMedium: (s = t.get("utm_medium")) != null ? s : "",
                    utmCampaign: (m = t.get("utm_campaign")) != null ? m : "",
                    utmContent: (g = t.get("utm_content")) != null ? g : ""
                };
            return (l = Le(r)) != null ? l : "direct"
        }
    });
    var Ne = c(() => {
        "use strict"
    });

    function Ve(o) {
        return o || (o = navigator.userAgent), /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(o) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(o.substr(0, 4))
    }
    var Ge = c(() => {
        "use strict"
    });

    function Ke(o) {
        return o || (o = navigator.userAgent), /android|ipad|playbook|silk/i.test(o) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(o.substr(0, 4))
    }
    var Fe = c(() => {
        "use strict"
    });
    var Ue, He = c(() => {
        "use strict";
        Ne();
        Ge();
        Fe();
        Ue = o => {
            var t;
            let e = (t = o == null ? void 0 : o.userAgent) != null ? t : "";
            return e ? Ve(e) ? "mobile" : Ke(e) ? "tablet" : "desktop" : "desktop"
        }
    });
    var H = c(() => {
        "use strict";
        Re();
        Be();
        He()
    });
    var kt, wt, Tt, d, T = c(() => {
        "use strict";
        ge();
        ye();
        ke();
        Te();
        xe();
        Pe();
        Ae();
        H();
        kt = ({
            template: o,
            locationUrl: e
        }) => {
            let t = le(e);
            return {
                suffix: (o == null ? void 0 : o.suffix) || "",
                type: t
            }
        }, wt = (a, n) => i(null, [a, n], function*(o, {
            init: e,
            settings: t,
            browser: r
        }) {
            let m = yield De({
                browser: r,
                location
            }).get(o), g = t.accountID, l = e.data.shop.myshopifyDomain, _ = Ue(o.context.navigator), k = ze(o.context.document);
            return f(u({}, o), {
                shopId: g,
                clientId: m,
                storeDomain: l,
                deviceType: _,
                channel: k
            })
        }), Tt = (r, a) => i(null, [r, a], function*(o, {
            browser: e,
            settings: t
        }) {
            var ae, ne, ie;
            let n = Ce({
                    browser: e,
                    location
                }),
                s = Se({
                    browser: e,
                    location
                }),
                m = we({
                    browser: e,
                    location
                }),
                g = Ee({
                    browser: e,
                    location
                }),
                [l, _, k, R] = yield Promise.all([n.get(), s.get(), m.get(), g.get()]), L = _e({
                    eventName: o.name,
                    campaignVariantIds: l,
                    settings: t
                }), Uo = (ie = (ne = (ae = o == null ? void 0 : o.context) == null ? void 0 : ae.document) == null ? void 0 : ne.location) == null ? void 0 : ie.href;
            return f(u(u(u({}, _ ? {
                shopifyPageId: _
            } : {}), R ? {
                shopifySessionId: R
            } : {}), L.length ? {
                campaigns: L
            } : {}), {
                customData: u({
                    template: kt({
                        template: k,
                        locationUrl: Uo
                    })
                }, o.customData)
            })
        }), d = (o, e) => i(null, null, function*() {
            let t = yield wt(o, e), r = yield Tt(o, e);
            return u(u({}, t), r)
        })
    });
    var E, S = c(() => {
        "use strict";
        H();
        E = (o, e) => {
            if (!e) {
                B.post(o);
                return
            }
            B.post(o)
        }
    });
    var $e, je = c(() => {
        "use strict";
        T();
        S();
        $e = (o, e) => i(null, null, function*() {
            let t = yield d(o, e);
            return t ? (yield E(t, e), !0) : !1
        })
    });
    var qe, We = c(() => {
        "use strict";
        qe = [/cart/, /checkouts\/[^.*?]/]
    });

    function Xe(o) {
        return qe.some(e => e.test(o))
    }
    var Ye = c(() => {
        "use strict";
        We()
    });

    function Qe(o, e) {
        return i(this, null, function*() {
            return yield o.localStorage.getItem(e)
        })
    }
    var Je = c(() => {
        "use strict";
        D()
    });
    var _t, xt, Ze = c(() => {
        "use strict";
        z();
        _t = {
            CART_VIEWED: "cart_viewed",
            PAGE_VIEWED: "page_viewed",
            PRODUCT_VIEWED: "product_viewed",
            COLLECTION_VIEWED: "collection_viewed"
        }, xt = f(u({}, _t), {
            PRODUCT_ADDED_TO_CART: "product_added_to_cart",
            CHECKOUT_STARTED: "checkout_started",
            CHECKOUT_COMPLETED: "checkout_completed",
            CLICKED: "clicked",
            CLICK_REDIRECTED: "click_redirected",
            TIME_DURATION: "time_duration"
        })
    });

    function N(o) {
        var a;
        let t = ((a = o == null ? void 0 : o.context) == null ? void 0 : a.document).location.pathname;
        return Xe(t)
    }

    function eo(o) {
        var n;
        if (o.name === "checkout_started" || o.name === "checkout_completed") return !0;
        let e = [/checkouts\/[^.*?]/],
            r = ((n = o == null ? void 0 : o.context) == null ? void 0 : n.document).location.pathname;
        return e.some(s => s.test(r))
    }
    var oo, to, $ = c(() => {
        "use strict";
        D();
        Ye();
        Je();
        te();
        Ze();
        z();
        oo = o => {
            var a;
            let t = ((a = o == null ? void 0 : o.context) == null ? void 0 : a.document).location.search;
            return new URLSearchParams(t).get("gemPreview") === "true"
        }, to = o => i(null, null, function*() {
            let e = `${pe}`;
            return ((yield Qe(o, e)) || {}) === "false"
        })
    });
    var ro, ao = c(() => {
        "use strict";
        T();
        $();
        S();
        ro = (o, e) => i(null, null, function*() {
            if (N(o)) return !1;
            let t = yield d(o, e);
            return t ? (yield E(t, e), !0) : !1
        })
    });
    var no, io = c(() => {
        "use strict";
        T();
        S();
        no = (o, e) => i(null, null, function*() {
            let t = yield d(o, e);
            return t ? (yield E(t, e), !0) : !1
        })
    });
    var so, co = c(() => {
        "use strict";
        T();
        S();
        so = (o, e) => i(null, null, function*() {
            let t = yield d(o, e);
            return t ? (yield E(t, e), !0) : !1
        })
    });
    var mo, lo = c(() => {
        "use strict";
        T();
        S();
        mo = (o, e) => i(null, null, function*() {
            let t = yield d(o, e);
            return t ? (yield E(t, e), !0) : !1
        })
    });
    var go, po = c(() => {
        "use strict";
        T();
        S();
        go = (o, e) => i(null, null, function*() {
            let t = yield d(o, e);
            return t ? (yield E(t, e), !0) : !1
        })
    });
    var uo, fo = c(() => {
        "use strict";
        T();
        S();
        uo = (o, e) => i(null, null, function*() {
            let t = yield d(o, e);
            return t ? (yield E(t, e), !0) : !1
        })
    });
    var ho = c(() => {
        "use strict";
        je();
        ao();
        io();
        co();
        lo();
        po();
        fo()
    });
    var St, O, V, y, bo = c(() => {
        "use strict";
        H();
        St = 2e3, O = [], V = null, y = {
            all: () => O,
            get: o => O[o],
            push: o => {
                O.push(o)
            },
            isEmpty: () => O.length === 0,
            clear: () => {
                O = [], y.clearInterval()
            },
            clearInterval: () => {
                V && (clearInterval(V), V = null)
            },
            pushInterval: o => {
                V || (V = setInterval(() => {
                    o()
                }, St))
            },
            sendBatch: () => {
                if (y.isEmpty()) return;
                let o = y.all();
                B.post(o), y.clear()
            },
            total: () => O.length
        }
    });
    var Pt, Dt, Eo, yo, vo, Io = c(() => {
        "use strict";
        T();
        $();
        bo();
        Pt = 5, Dt = ["LINK", "A", "BUTTON"], Eo = (o, e) => i(null, null, function*() {
            if (N(o)) return !1;
            let t = yield d(o, e);
            return t ? (y.push(vo(t)), y.total() >= Pt ? (yield y.sendBatch(), !0) : Dt.includes(t.data.element.tagName) ? (yield y.sendBatch(), !0) : (y.pushInterval(y.sendBatch), !0)) : !1
        }), yo = (o, e) => i(null, null, function*() {
            if (N(o)) return !1;
            let t = yield d(o, e);
            if (!t) return !1;
            let r = vo(t);
            return y.push(r), y.sendBatch(), !0
        }), vo = o => f(u({}, o), {
            data: f(u({}, o.data), {
                element: f(u({}, o.data.element), {
                    value: o.data.element.value ? `${o.data.element.value}` : ""
                })
            })
        })
    });
    var Co = c(() => {
        "use strict";
        Io()
    });
    var j, ko = c(() => {
        "use strict";
        j = class {
            constructor(e, t = 1, r = () => !0) {
                b(this, "items", []);
                b(this, "isProcessing", !1);
                b(this, "condition");
                b(this, "processCallback");
                b(this, "batchSize");
                this.processCallback = e, this.batchSize = t, this.condition = r
            }
            enqueue(e) {
                this.items.push(e), this.tryProcessQueue()
            }
            dequeue() {
                return this.items.splice(0, Math.min(this.batchSize, this.items.length))
            }
            isEmpty() {
                return this.items.length === 0
            }
            size() {
                return this.items.length
            }
            setCondition(e) {
                this.condition = e, this.tryProcessQueue()
            }
            setCallback(e) {
                this.processCallback = e, this.tryProcessQueue()
            }
            setBatchSize(e) {
                if (e < 1) throw new Error("Batch size must be at least 1");
                this.batchSize = e, this.tryProcessQueue()
            }
            triggerProcessing() {
                this.tryProcessQueue()
            }
            tryProcessQueue() {
                return i(this, null, function*() {
                    if (!(this.isProcessing || this.isEmpty() || !(yield this.condition()))) {
                        for (this.isProcessing = !0; !this.isEmpty();) {
                            let t = this.dequeue();
                            t.length > 0 && ((yield this.processCallback(t)) || (console.warn(`Re-enqueuing failed batch: ${JSON.stringify(t)}`), t.forEach(a => this.enqueue(a))))
                        }
                        this.isProcessing = !1
                    }
                })
            }
        }
    });

    function At(o) {
        return i(this, null, function*() {
            for (let e of o) yield e.data.callback(e.data.event, e.data.options);
            return !0
        })
    }
    var P, q = c(() => {
        "use strict";
        ko();
        P = new j(At, 10, () => !1)
    });
    var wo, To = c(() => {
        "use strict";
        x();
        q();
        A();
        wo = (o, e) => i(null, null, function*() {
            p.groupCollapsed("Syncing data controller..."), p.log("Event: ", o), p.log("Options: ", e), p.groupEnd("Syncing data controller...");
            let t = o.customData;
            return h.dispatch("setTrackingData", {
                template: t.template,
                shopifyPageId: t.shopifyPageId,
                campaignVariantIds: t.campaignVariantIds
            }), h.dispatch("setTrackingCampaigns", t.campaigns), P.setCondition(() => !0), P.triggerProcessing(), !0
        })
    });
    var _o, xo = c(() => {
        "use strict";
        x();
        q();
        A();
        _o = o => i(null, null, function*() {
            p.groupCollapsed("Syncing config..."), p.log("Event: ", o), p.groupEnd("Syncing data...");
            let e = o.customData;
            return h.dispatch("setTrackingConfig", {
                debugMode: e.debugMode
            }), P.triggerProcessing(), !0
        })
    });
    var So, Po = c(() => {
        "use strict";
        T();
        S();
        So = (o, e) => i(null, null, function*() {
            var r;
            let t = yield d(o, e);
            return (r = t == null ? void 0 : t.customData) != null && r.timeOnPage ? (yield E(t, e), !0) : !1
        })
    });
    var Do = c(() => {
        "use strict";
        To();
        xo();
        Po()
    });
    var Ao = c(() => {
        "use strict";
        ho();
        Co();
        Do()
    });
    var Oo, Ro = c(() => {
        Oo = "WebPixel::Render"
    });
    var re, Lo = c(() => {
        Ro();
        re = o => shopify.extend(Oo, o)
    });
    var Mo = c(() => {
        Lo()
    });
    var zo = c(() => {
        Mo()
    });
    var Bo, Ot, Rt, Lt, Mt, No, Vo = c(() => {
        "use strict";
        Bo = "(?:.*/)?", Ot = /^\/a\/(?:gempage|gempages)?(.*)$/i, Rt = new RegExp(`^${Bo}policies/(?:.*)/?$`, "i"), Lt = new RegExp(`^${Bo}apps/(?:.*)/?$`, "i"), Mt = ["cb", "gemx-preview", "gemx-preview-mode"], No = o => {
            try {
                let e = new URL(o);
                return !!(Ot.test(e.pathname) || Rt.test(e.pathname) || Lt.test(e.pathname) || Mt.some(r => e.searchParams.has(r) && e.searchParams.get(r) !== ""))
            } catch (e) {
                return !1
            }
        }
    });

    function C(o, e) {
        return i(this, null, function*() {
            var R, L;
            let {
                event: t,
                options: r
            } = e, {
                browser: a,
                settings: n
            } = r, s = Nt(n);
            if (p.log("Pixel Settings:", n), p.log("checkIgnoreBySettings:", s), s) return;
            let m = yield zt(t, a);
            if (p.log("checkShouldIgnoreEvent:", m), m) return;
            let g = (L = (R = t == null ? void 0 : t.context) == null ? void 0 : R.document) == null ? void 0 : L.location,
                l = Bt(g);
            if (p.log("checkIgnoreByLocation:", l), l) return;
            let {
                data: _
            } = h.getState();
            P.enqueue({
                name: o,
                data: e
            });
            let k = !!_ || eo(t);
            p.log("isTracking:", k), P.setCondition(() => k), p.groupCollapsed(`Processing event: ${o}`), p.log(`Processing event: ${o}`, {
                id: t.id,
                name: t.name,
                timestamp: t.timestamp,
                clientId: t.clientId
            }), p.groupEnd(`Processing event: ${o}`)
        })
    }

    function zt(o, e) {
        return i(this, null, function*() {
            return !!(oo(o) || (yield to(e)))
        })
    }
    var Bt, Nt, Go = c(() => {
        "use strict";
        Vo();
        $();
        x();
        q();
        A();
        Bt = o => o ? No(o.href) : !1, Nt = o => {
            var e, t;
            return typeof((e = o.storeConfig) == null ? void 0 : e.trackingEvent) == "undefined" || ((t = o.storeConfig) == null ? void 0 : t.trackingEvent) === null ? !1 : !o.storeConfig.trackingEvent
        }
    });
    var Ko = c(() => {
        "use strict";
        Go()
    });
    var Fo = Yo(v => {
        "use strict";
        Ao();
        zo();
        Ko();
        z();
        re(t => {
            var r = t,
                {
                    analytics: o
                } = r,
                e = ce(r, ["analytics"]);
            o.subscribe("page_viewed", a => i(null, null, function*() {
                C("page_viewed", {
                    event: a,
                    options: e,
                    callback: ro
                })
            })), o.subscribe("cart_viewed", a => i(null, null, function*() {
                C("cart_viewed", {
                    event: a,
                    options: e,
                    callback: $e
                })
            })), o.subscribe("product_viewed", a => i(null, null, function*() {
                C("product_viewed", {
                    event: a,
                    options: e,
                    callback: go
                })
            })), o.subscribe("collection_viewed", a => i(null, null, function*() {
                C("collection_viewed", {
                    event: a,
                    options: e,
                    callback: uo
                })
            })), o.subscribe("checkout_started", a => i(null, null, function*() {
                C("checkout_started", {
                    event: a,
                    options: e,
                    callback: so
                })
            })), o.subscribe("checkout_completed", a => i(null, null, function*() {
                C("checkout_completed", {
                    event: a,
                    options: e,
                    callback: mo
                })
            })), o.subscribe("product_added_to_cart", a => i(null, null, function*() {
                C("product_added_to_cart", {
                    event: a,
                    options: e,
                    callback: no
                })
            })), o.subscribe("clicked", a => i(null, null, function*() {
                C("clicked", {
                    event: a,
                    options: e,
                    callback: Eo
                })
            })), o.subscribe("click_redirected", a => i(null, null, function*() {
                C("click_redirected", {
                    event: a,
                    options: e,
                    callback: yo
                })
            })), o.subscribe("time_duration", a => i(null, null, function*() {
                C("time_duration", {
                    event: a,
                    options: e,
                    callback: So
                })
            })), o.subscribe("gemx_sync_data", a => i(null, null, function*() {
                wo(a, e)
            })), o.subscribe("gemx_sync_config", a => i(null, null, function*() {
                _o(a, e)
            }))
        })
    });
    var wi = Jo(Fo());
})();