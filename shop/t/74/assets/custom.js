/** Shopify CDN: Minification failed

Line 184:5 Transforming const to the configured target environment ("es5") is not supported yet
Line 221:5 Transforming const to the configured target environment ("es5") is not supported yet
Line 302:6 Unexpected ","

**/

window.slate = window.slate || {};
window.theme = window.theme || {};

$(document).ready(function() {
    // General scripts
    var sections = new slate.Sections();
    sections.register('cart', theme.CartUpsaleItem);
});

/*!
 * jQuery Cookie Plugin v1.4.1
 * https://github.com/carhartl/jquery-cookie
 *
 * Copyright 2006, 2014 Klaus Hartl
 * Released under the MIT license
 */
(function(factory) {
    if (typeof define === 'function' && define.amd) {
        // AMD (Register as an anonymous module)
        define(['jquery'], factory);
    } else if (typeof exports === 'object') {
        // Node/CommonJS
        module.exports = factory(require('jquery'));
    } else {
        // Browser globals
        factory(jQuery);
    }
}(function($) {

    var pluses = /\+/g;

    function encode(s) {
        return config.raw ? s : encodeURIComponent(s);
    }

    function decode(s) {
        return config.raw ? s : decodeURIComponent(s);
    }

    function stringifyCookieValue(value) {
        return encode(config.json ? JSON.stringify(value) : String(value));
    }

    function parseCookieValue(s) {
        if (s.indexOf('"') === 0) {
            // This is a quoted cookie as according to RFC2068, unescape...
            s = s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
        }

        try {
            // Replace server-side written pluses with spaces.
            // If we can't decode the cookie, ignore it, it's unusable.
            // If we can't parse the cookie, ignore it, it's unusable.
            s = decodeURIComponent(s.replace(pluses, ' '));
            return config.json ? JSON.parse(s) : s;
        } catch (e) {}
    }

    function read(s, converter) {
        var value = config.raw ? s : parseCookieValue(s);
        return $.isFunction(converter) ? converter(value) : value;
    }

    var config = $.cookie = function(key, value, options) {

        // Write

        if (arguments.length > 1 && !$.isFunction(value)) {
            options = $.extend({}, config.defaults, options);

            if (typeof options.expires === 'number') {
                var days = options.expires,
                    t = options.expires = new Date();
                t.setMilliseconds(t.getMilliseconds() + days * 864e+5);
            }

            return (document.cookie = [
                encode(key), '=', stringifyCookieValue(value),
                options.expires ? '; expires=' + options.expires.toUTCString() : '', // use expires attribute, max-age is not supported by IE
                options.path ? '; path=' + options.path : '',
                options.domain ? '; domain=' + options.domain : '',
                options.secure ? '; secure' : ''
            ].join(''));
        }

        // Read

        var result = key ? undefined : {},
            // To prevent the for loop in the first place assign an empty array
            // in case there are no cookies at all. Also prevents odd result when
            // calling $.cookie().
            cookies = document.cookie ? document.cookie.split('; ') : [],
            i = 0,
            l = cookies.length;

        for (; i < l; i++) {
            var parts = cookies[i].split('='),
                name = decode(parts.shift()),
                cookie = parts.join('=');

            if (key === name) {
                // If second argument (value) is a function it's a converter...
                result = read(cookie, value);
                break;
            }

            // Prevent storing a cookie that we couldn't decode.
            if (!key && (cookie = read(cookie)) !== undefined) {
                result[name] = cookie;
            }
        }

        return result;
    };

    config.defaults = {};

    $.removeCookie = function(key, options) {
        // Must not alter options, thus extending a fresh object...
        $.cookie(key, '', $.extend({}, options, {
            expires: -1
        }));
        return !$.cookie(key);
    };

}));


/**
 * Cart Template Script
 * ------------------------------------------------------------------------------
 * A file that contains scripts highly couple code to the Cart template.
 *
 * @namespace cart
 */

slate.cart = {

    /**
     * Browser cookies are required to use the cart. This function checks if
     * cookies are enabled in the browser.
     */
    cookiesEnabled: function() {
        var cookieEnabled = navigator.cookieEnabled;

        if (!cookieEnabled) {
            document.cookie = 'testcookie';
            cookieEnabled = (document.cookie.indexOf('testcookie') !== -1);
        }
        return cookieEnabled;
    }
};

/**
 * Shop Switch Script
 * ------------------------------------------------------------------------------
 * A file that contains scripts highly couple code to the Shop Switch module.
 *
 * @namespace CartUpsaleItem
 */

theme.CartUpsaleItem = (function() {
    function CartUpsaleItem(container) {
        var $container = this.$container = $(container);
        var sectionId = $container.attr('data-section-id');

        if (_.isUndefined($container.data('upsale-products'))) {
            return;
        };

        this.data = {
            products: JSON.parse($container.data('upsale-products')),
            inCart: $container.data('variants-cart').split(',')
        };
        var self = this;
        var select = document.getElementById('upsaleCheckBox');


        const inCart = this.data.inCart.map(x => x * 1);

        var itemsToRemove = false;
        if ($(select).is(':checked')) {
            itemsToRemove = true;
        }


        /* Gets a reference to the form element */
        var form = document.getElementById('upsaleTextarea');

        // Adds a listener for the "submit" event.
        /*form.addEventListener('submit', function(e) {
          // Prevents the default input from being submitted
          e.preventDefault();

        }); */
        /*
    // Append & Prepend the input before submitting
    $('.Cart__Checkout').click(function () {
        $('.Cart__Note').map(function () {
            $(this).val($(this).prepend('#cb#').append('#ce#');
            alert($(this).val());
        });
    });
    */

        $(select).click(function() {

            if (itemsToRemove) {
                //this.removeFromCart(this.data.products[0].product);
                Shopify.changeItem(self.data.products[0].product, 0, function(data) {
                    window.location.reload();

                });
            }
        });
        const handleChange = (ev) => {

            if (!itemsToRemove) {
                if ($(select).is(':checked')) {

                    Shopify.addItem(this.data.products[0].product, 1, function(data) {
                        window.location.reload();

                    });
                    var itemsToRemove = true;
                }
            }
        }



        select.addEventListener('change', (ev) => {
            handleChange(ev);
        });

        $(document).on('cart:loaded', (detail) => {
            select = document.getElementById('upsaleCheckBox');
            select.addEventListener('change', (ev) => {
                handleChange(ev);
            });
        });

        window.CartUpsaleItem = this;

    }

    CartUpsaleItem.prototype = $.extend({}, CartUpsaleItem.prototype, {

        addToCart: function(variable) {
            // TODO: Disable checkbox when adding
            $(document).ready(function() {

                console.log(CartUpsaleItem);
                Shopify.addItem(variable, 1, function(data) {
                    // window.location.reload();
                    console.log(data);
                });
            });
            console.log('Adding product to cart: ' + variable);
            Shopify.addItem(variable, 1, function(data) {
                // window.location.reload();
                console.log(data);
            });
        },

        removeFromCart: function(variable) {
            // TODO: Disable checkbox when adding
            console.log('Removing product from cart: ' + variable);
            Shopify.changeItem(variable, 0, function(data) {
                console.log(data);
            });
        },

        onLoad: function() {
            console.log('load');
        },

        onSelect: function() {
            console.log('select');
        },

        onDeselect: function() {},

        onBlockSelect: function(event) {},

        onBlockDeselect: function(event) {},

        onUnload: function() {

        }
    });

    return CartUpsaleItem;
})();,