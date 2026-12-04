var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/fast-deep-equal/index.js
var require_fast_deep_equal = __commonJS({
  "node_modules/fast-deep-equal/index.js"(exports, module) {
    "use strict";
    module.exports = function equal(a, b) {
      if (a === b) return true;
      if (a && b && typeof a == "object" && typeof b == "object") {
        if (a.constructor !== b.constructor) return false;
        var length, i, keys;
        if (Array.isArray(a)) {
          length = a.length;
          if (length != b.length) return false;
          for (i = length; i-- !== 0; )
            if (!equal(a[i], b[i])) return false;
          return true;
        }
        if (a.constructor === RegExp) return a.source === b.source && a.flags === b.flags;
        if (a.valueOf !== Object.prototype.valueOf) return a.valueOf() === b.valueOf();
        if (a.toString !== Object.prototype.toString) return a.toString() === b.toString();
        keys = Object.keys(a);
        length = keys.length;
        if (length !== Object.keys(b).length) return false;
        for (i = length; i-- !== 0; )
          if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return false;
        for (i = length; i-- !== 0; ) {
          var key = keys[i];
          if (!equal(a[key], b[key])) return false;
        }
        return true;
      }
      return a !== a && b !== b;
    };
  }
});

// node_modules/object-hash/dist/object_hash.js
var require_object_hash = __commonJS({
  "node_modules/object-hash/dist/object_hash.js"(exports, module) {
    !function(e) {
      var t2;
      "object" == typeof exports ? module.exports = e() : "function" == typeof define && define.amd ? define(e) : ("undefined" != typeof window ? t2 = window : "undefined" != typeof global ? t2 = global : "undefined" != typeof self && (t2 = self), t2.objectHash = e());
    }(function() {
      return function r(o, i, u) {
        function s2(n2, e2) {
          if (!i[n2]) {
            if (!o[n2]) {
              var t2 = "function" == typeof __require && __require;
              if (!e2 && t2) return t2(n2, true);
              if (a) return a(n2, true);
              throw new Error("Cannot find module '" + n2 + "'");
            }
            e2 = i[n2] = { exports: {} };
            o[n2][0].call(e2.exports, function(e3) {
              var t3 = o[n2][1][e3];
              return s2(t3 || e3);
            }, e2, e2.exports, r, o, i, u);
          }
          return i[n2].exports;
        }
        for (var a = "function" == typeof __require && __require, e = 0; e < u.length; e++) s2(u[e]);
        return s2;
      }({ 1: [function(w, b, m) {
        !function(e, n2, s2, c, d, h, p, g, y) {
          "use strict";
          var r = w("crypto");
          function t2(e2, t3) {
            t3 = u(e2, t3);
            var n3;
            return void 0 === (n3 = "passthrough" !== t3.algorithm ? r.createHash(t3.algorithm) : new l2()).write && (n3.write = n3.update, n3.end = n3.update), f(t3, n3).dispatch(e2), n3.update || n3.end(""), n3.digest ? n3.digest("buffer" === t3.encoding ? void 0 : t3.encoding) : (e2 = n3.read(), "buffer" !== t3.encoding ? e2.toString(t3.encoding) : e2);
          }
          (m = b.exports = t2).sha1 = function(e2) {
            return t2(e2);
          }, m.keys = function(e2) {
            return t2(e2, { excludeValues: true, algorithm: "sha1", encoding: "hex" });
          }, m.MD5 = function(e2) {
            return t2(e2, { algorithm: "md5", encoding: "hex" });
          }, m.keysMD5 = function(e2) {
            return t2(e2, { algorithm: "md5", encoding: "hex", excludeValues: true });
          };
          var o = r.getHashes ? r.getHashes().slice() : ["sha1", "md5"], i = (o.push("passthrough"), ["buffer", "hex", "binary", "base64"]);
          function u(e2, t3) {
            var n3 = {};
            if (n3.algorithm = (t3 = t3 || {}).algorithm || "sha1", n3.encoding = t3.encoding || "hex", n3.excludeValues = !!t3.excludeValues, n3.algorithm = n3.algorithm.toLowerCase(), n3.encoding = n3.encoding.toLowerCase(), n3.ignoreUnknown = true === t3.ignoreUnknown, n3.respectType = false !== t3.respectType, n3.respectFunctionNames = false !== t3.respectFunctionNames, n3.respectFunctionProperties = false !== t3.respectFunctionProperties, n3.unorderedArrays = true === t3.unorderedArrays, n3.unorderedSets = false !== t3.unorderedSets, n3.unorderedObjects = false !== t3.unorderedObjects, n3.replacer = t3.replacer || void 0, n3.excludeKeys = t3.excludeKeys || void 0, void 0 === e2) throw new Error("Object argument required.");
            for (var r2 = 0; r2 < o.length; ++r2) o[r2].toLowerCase() === n3.algorithm.toLowerCase() && (n3.algorithm = o[r2]);
            if (-1 === o.indexOf(n3.algorithm)) throw new Error('Algorithm "' + n3.algorithm + '"  not supported. supported values: ' + o.join(", "));
            if (-1 === i.indexOf(n3.encoding) && "passthrough" !== n3.algorithm) throw new Error('Encoding "' + n3.encoding + '"  not supported. supported values: ' + i.join(", "));
            return n3;
          }
          function a(e2) {
            if ("function" == typeof e2) return null != /^function\s+\w*\s*\(\s*\)\s*{\s+\[native code\]\s+}$/i.exec(Function.prototype.toString.call(e2));
          }
          function f(o2, t3, i2) {
            i2 = i2 || [];
            function u2(e2) {
              return t3.update ? t3.update(e2, "utf8") : t3.write(e2, "utf8");
            }
            return { dispatch: function(e2) {
              return this["_" + (null === (e2 = o2.replacer ? o2.replacer(e2) : e2) ? "null" : typeof e2)](e2);
            }, _object: function(t4) {
              var n3, e2 = Object.prototype.toString.call(t4), r2 = /\[object (.*)\]/i.exec(e2);
              r2 = (r2 = r2 ? r2[1] : "unknown:[" + e2 + "]").toLowerCase();
              if (0 <= (e2 = i2.indexOf(t4))) return this.dispatch("[CIRCULAR:" + e2 + "]");
              if (i2.push(t4), void 0 !== s2 && s2.isBuffer && s2.isBuffer(t4)) return u2("buffer:"), u2(t4);
              if ("object" === r2 || "function" === r2 || "asyncfunction" === r2) return e2 = Object.keys(t4), o2.unorderedObjects && (e2 = e2.sort()), false === o2.respectType || a(t4) || e2.splice(0, 0, "prototype", "__proto__", "constructor"), o2.excludeKeys && (e2 = e2.filter(function(e3) {
                return !o2.excludeKeys(e3);
              })), u2("object:" + e2.length + ":"), n3 = this, e2.forEach(function(e3) {
                n3.dispatch(e3), u2(":"), o2.excludeValues || n3.dispatch(t4[e3]), u2(",");
              });
              if (!this["_" + r2]) {
                if (o2.ignoreUnknown) return u2("[" + r2 + "]");
                throw new Error('Unknown object type "' + r2 + '"');
              }
              this["_" + r2](t4);
            }, _array: function(e2, t4) {
              t4 = void 0 !== t4 ? t4 : false !== o2.unorderedArrays;
              var n3 = this;
              if (u2("array:" + e2.length + ":"), !t4 || e2.length <= 1) return e2.forEach(function(e3) {
                return n3.dispatch(e3);
              });
              var r2 = [], t4 = e2.map(function(e3) {
                var t5 = new l2(), n4 = i2.slice();
                return f(o2, t5, n4).dispatch(e3), r2 = r2.concat(n4.slice(i2.length)), t5.read().toString();
              });
              return i2 = i2.concat(r2), t4.sort(), this._array(t4, false);
            }, _date: function(e2) {
              return u2("date:" + e2.toJSON());
            }, _symbol: function(e2) {
              return u2("symbol:" + e2.toString());
            }, _error: function(e2) {
              return u2("error:" + e2.toString());
            }, _boolean: function(e2) {
              return u2("bool:" + e2.toString());
            }, _string: function(e2) {
              u2("string:" + e2.length + ":"), u2(e2.toString());
            }, _function: function(e2) {
              u2("fn:"), a(e2) ? this.dispatch("[native]") : this.dispatch(e2.toString()), false !== o2.respectFunctionNames && this.dispatch("function-name:" + String(e2.name)), o2.respectFunctionProperties && this._object(e2);
            }, _number: function(e2) {
              return u2("number:" + e2.toString());
            }, _xml: function(e2) {
              return u2("xml:" + e2.toString());
            }, _null: function() {
              return u2("Null");
            }, _undefined: function() {
              return u2("Undefined");
            }, _regexp: function(e2) {
              return u2("regex:" + e2.toString());
            }, _uint8array: function(e2) {
              return u2("uint8array:"), this.dispatch(Array.prototype.slice.call(e2));
            }, _uint8clampedarray: function(e2) {
              return u2("uint8clampedarray:"), this.dispatch(Array.prototype.slice.call(e2));
            }, _int8array: function(e2) {
              return u2("int8array:"), this.dispatch(Array.prototype.slice.call(e2));
            }, _uint16array: function(e2) {
              return u2("uint16array:"), this.dispatch(Array.prototype.slice.call(e2));
            }, _int16array: function(e2) {
              return u2("int16array:"), this.dispatch(Array.prototype.slice.call(e2));
            }, _uint32array: function(e2) {
              return u2("uint32array:"), this.dispatch(Array.prototype.slice.call(e2));
            }, _int32array: function(e2) {
              return u2("int32array:"), this.dispatch(Array.prototype.slice.call(e2));
            }, _float32array: function(e2) {
              return u2("float32array:"), this.dispatch(Array.prototype.slice.call(e2));
            }, _float64array: function(e2) {
              return u2("float64array:"), this.dispatch(Array.prototype.slice.call(e2));
            }, _arraybuffer: function(e2) {
              return u2("arraybuffer:"), this.dispatch(new Uint8Array(e2));
            }, _url: function(e2) {
              return u2("url:" + e2.toString());
            }, _map: function(e2) {
              u2("map:");
              e2 = Array.from(e2);
              return this._array(e2, false !== o2.unorderedSets);
            }, _set: function(e2) {
              u2("set:");
              e2 = Array.from(e2);
              return this._array(e2, false !== o2.unorderedSets);
            }, _file: function(e2) {
              return u2("file:"), this.dispatch([e2.name, e2.size, e2.type, e2.lastModfied]);
            }, _blob: function() {
              if (o2.ignoreUnknown) return u2("[blob]");
              throw Error('Hashing Blob objects is currently not supported\n(see https://github.com/puleos/object-hash/issues/26)\nUse "options.replacer" or "options.ignoreUnknown"\n');
            }, _domwindow: function() {
              return u2("domwindow");
            }, _bigint: function(e2) {
              return u2("bigint:" + e2.toString());
            }, _process: function() {
              return u2("process");
            }, _timer: function() {
              return u2("timer");
            }, _pipe: function() {
              return u2("pipe");
            }, _tcp: function() {
              return u2("tcp");
            }, _udp: function() {
              return u2("udp");
            }, _tty: function() {
              return u2("tty");
            }, _statwatcher: function() {
              return u2("statwatcher");
            }, _securecontext: function() {
              return u2("securecontext");
            }, _connection: function() {
              return u2("connection");
            }, _zlib: function() {
              return u2("zlib");
            }, _context: function() {
              return u2("context");
            }, _nodescript: function() {
              return u2("nodescript");
            }, _httpparser: function() {
              return u2("httpparser");
            }, _dataview: function() {
              return u2("dataview");
            }, _signal: function() {
              return u2("signal");
            }, _fsevent: function() {
              return u2("fsevent");
            }, _tlswrap: function() {
              return u2("tlswrap");
            } };
          }
          function l2() {
            return { buf: "", write: function(e2) {
              this.buf += e2;
            }, end: function(e2) {
              this.buf += e2;
            }, read: function() {
              return this.buf;
            } };
          }
          m.writeToStream = function(e2, t3, n3) {
            return void 0 === n3 && (n3 = t3, t3 = {}), f(t3 = u(e2, t3), n3).dispatch(e2);
          };
        }.call(this, w("lYpoI2"), "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, w("buffer").Buffer, arguments[3], arguments[4], arguments[5], arguments[6], "/fake_9a5aa49d.js", "/");
      }, { buffer: 3, crypto: 5, lYpoI2: 11 }], 2: [function(e, t2, f) {
        !function(e2, t3, n2, r, o, i, u, s2, a) {
          !function(e3) {
            "use strict";
            var a2 = "undefined" != typeof Uint8Array ? Uint8Array : Array, t4 = "+".charCodeAt(0), n3 = "/".charCodeAt(0), r2 = "0".charCodeAt(0), o2 = "a".charCodeAt(0), i2 = "A".charCodeAt(0), u2 = "-".charCodeAt(0), s3 = "_".charCodeAt(0);
            function f2(e4) {
              e4 = e4.charCodeAt(0);
              return e4 === t4 || e4 === u2 ? 62 : e4 === n3 || e4 === s3 ? 63 : e4 < r2 ? -1 : e4 < r2 + 10 ? e4 - r2 + 26 + 26 : e4 < i2 + 26 ? e4 - i2 : e4 < o2 + 26 ? e4 - o2 + 26 : void 0;
            }
            e3.toByteArray = function(e4) {
              var t5, n4;
              if (0 < e4.length % 4) throw new Error("Invalid string. Length must be a multiple of 4");
              var r3 = e4.length, r3 = "=" === e4.charAt(r3 - 2) ? 2 : "=" === e4.charAt(r3 - 1) ? 1 : 0, o3 = new a2(3 * e4.length / 4 - r3), i3 = 0 < r3 ? e4.length - 4 : e4.length, u3 = 0;
              function s4(e5) {
                o3[u3++] = e5;
              }
              for (t5 = 0; t5 < i3; t5 += 4, 0) s4((16711680 & (n4 = f2(e4.charAt(t5)) << 18 | f2(e4.charAt(t5 + 1)) << 12 | f2(e4.charAt(t5 + 2)) << 6 | f2(e4.charAt(t5 + 3)))) >> 16), s4((65280 & n4) >> 8), s4(255 & n4);
              return 2 == r3 ? s4(255 & (n4 = f2(e4.charAt(t5)) << 2 | f2(e4.charAt(t5 + 1)) >> 4)) : 1 == r3 && (s4((n4 = f2(e4.charAt(t5)) << 10 | f2(e4.charAt(t5 + 1)) << 4 | f2(e4.charAt(t5 + 2)) >> 2) >> 8 & 255), s4(255 & n4)), o3;
            }, e3.fromByteArray = function(e4) {
              var t5, n4, r3, o3, i3 = e4.length % 3, u3 = "";
              function s4(e5) {
                return "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(e5);
              }
              for (t5 = 0, r3 = e4.length - i3; t5 < r3; t5 += 3) n4 = (e4[t5] << 16) + (e4[t5 + 1] << 8) + e4[t5 + 2], u3 += s4((o3 = n4) >> 18 & 63) + s4(o3 >> 12 & 63) + s4(o3 >> 6 & 63) + s4(63 & o3);
              switch (i3) {
                case 1:
                  u3 = (u3 += s4((n4 = e4[e4.length - 1]) >> 2)) + s4(n4 << 4 & 63) + "==";
                  break;
                case 2:
                  u3 = (u3 = (u3 += s4((n4 = (e4[e4.length - 2] << 8) + e4[e4.length - 1]) >> 10)) + s4(n4 >> 4 & 63)) + s4(n4 << 2 & 63) + "=";
              }
              return u3;
            };
          }(void 0 === f ? this.base64js = {} : f);
        }.call(this, e("lYpoI2"), "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, e("buffer").Buffer, arguments[3], arguments[4], arguments[5], arguments[6], "/node_modules/gulp-browserify/node_modules/base64-js/lib/b64.js", "/node_modules/gulp-browserify/node_modules/base64-js/lib");
      }, { buffer: 3, lYpoI2: 11 }], 3: [function(O, e, H) {
        !function(e2, n2, f, r, h, p, g, y, w) {
          var a = O("base64-js"), i = O("ieee754");
          function f(e3, t3, n3) {
            if (!(this instanceof f)) return new f(e3, t3, n3);
            var r2, o2, i2, u2, s3 = typeof e3;
            if ("base64" === t3 && "string" == s3) for (e3 = (u2 = e3).trim ? u2.trim() : u2.replace(/^\s+|\s+$/g, ""); e3.length % 4 != 0; ) e3 += "=";
            if ("number" == s3) r2 = j(e3);
            else if ("string" == s3) r2 = f.byteLength(e3, t3);
            else {
              if ("object" != s3) throw new Error("First argument needs to be a number, array or string.");
              r2 = j(e3.length);
            }
            if (f._useTypedArrays ? o2 = f._augment(new Uint8Array(r2)) : ((o2 = this).length = r2, o2._isBuffer = true), f._useTypedArrays && "number" == typeof e3.byteLength) o2._set(e3);
            else if (C(u2 = e3) || f.isBuffer(u2) || u2 && "object" == typeof u2 && "number" == typeof u2.length) for (i2 = 0; i2 < r2; i2++) f.isBuffer(e3) ? o2[i2] = e3.readUInt8(i2) : o2[i2] = e3[i2];
            else if ("string" == s3) o2.write(e3, 0, t3);
            else if ("number" == s3 && !f._useTypedArrays && !n3) for (i2 = 0; i2 < r2; i2++) o2[i2] = 0;
            return o2;
          }
          function b(e3, t3, n3, r2) {
            return f._charsWritten = c(function(e4) {
              for (var t4 = [], n4 = 0; n4 < e4.length; n4++) t4.push(255 & e4.charCodeAt(n4));
              return t4;
            }(t3), e3, n3, r2);
          }
          function m(e3, t3, n3, r2) {
            return f._charsWritten = c(function(e4) {
              for (var t4, n4, r3 = [], o2 = 0; o2 < e4.length; o2++) n4 = e4.charCodeAt(o2), t4 = n4 >> 8, n4 = n4 % 256, r3.push(n4), r3.push(t4);
              return r3;
            }(t3), e3, n3, r2);
          }
          function v(e3, t3, n3) {
            var r2 = "";
            n3 = Math.min(e3.length, n3);
            for (var o2 = t3; o2 < n3; o2++) r2 += String.fromCharCode(e3[o2]);
            return r2;
          }
          function o(e3, t3, n3, r2) {
            r2 || (d("boolean" == typeof n3, "missing or invalid endian"), d(null != t3, "missing offset"), d(t3 + 1 < e3.length, "Trying to read beyond buffer length"));
            var o2, r2 = e3.length;
            if (!(r2 <= t3)) return n3 ? (o2 = e3[t3], t3 + 1 < r2 && (o2 |= e3[t3 + 1] << 8)) : (o2 = e3[t3] << 8, t3 + 1 < r2 && (o2 |= e3[t3 + 1])), o2;
          }
          function u(e3, t3, n3, r2) {
            r2 || (d("boolean" == typeof n3, "missing or invalid endian"), d(null != t3, "missing offset"), d(t3 + 3 < e3.length, "Trying to read beyond buffer length"));
            var o2, r2 = e3.length;
            if (!(r2 <= t3)) return n3 ? (t3 + 2 < r2 && (o2 = e3[t3 + 2] << 16), t3 + 1 < r2 && (o2 |= e3[t3 + 1] << 8), o2 |= e3[t3], t3 + 3 < r2 && (o2 += e3[t3 + 3] << 24 >>> 0)) : (t3 + 1 < r2 && (o2 = e3[t3 + 1] << 16), t3 + 2 < r2 && (o2 |= e3[t3 + 2] << 8), t3 + 3 < r2 && (o2 |= e3[t3 + 3]), o2 += e3[t3] << 24 >>> 0), o2;
          }
          function _(e3, t3, n3, r2) {
            if (r2 || (d("boolean" == typeof n3, "missing or invalid endian"), d(null != t3, "missing offset"), d(t3 + 1 < e3.length, "Trying to read beyond buffer length")), !(e3.length <= t3)) return r2 = o(e3, t3, n3, true), 32768 & r2 ? -1 * (65535 - r2 + 1) : r2;
          }
          function E(e3, t3, n3, r2) {
            if (r2 || (d("boolean" == typeof n3, "missing or invalid endian"), d(null != t3, "missing offset"), d(t3 + 3 < e3.length, "Trying to read beyond buffer length")), !(e3.length <= t3)) return r2 = u(e3, t3, n3, true), 2147483648 & r2 ? -1 * (4294967295 - r2 + 1) : r2;
          }
          function I(e3, t3, n3, r2) {
            return r2 || (d("boolean" == typeof n3, "missing or invalid endian"), d(t3 + 3 < e3.length, "Trying to read beyond buffer length")), i.read(e3, t3, n3, 23, 4);
          }
          function A(e3, t3, n3, r2) {
            return r2 || (d("boolean" == typeof n3, "missing or invalid endian"), d(t3 + 7 < e3.length, "Trying to read beyond buffer length")), i.read(e3, t3, n3, 52, 8);
          }
          function s2(e3, t3, n3, r2, o2) {
            o2 || (d(null != t3, "missing value"), d("boolean" == typeof r2, "missing or invalid endian"), d(null != n3, "missing offset"), d(n3 + 1 < e3.length, "trying to write beyond buffer length"), Y(t3, 65535));
            o2 = e3.length;
            if (!(o2 <= n3)) for (var i2 = 0, u2 = Math.min(o2 - n3, 2); i2 < u2; i2++) e3[n3 + i2] = (t3 & 255 << 8 * (r2 ? i2 : 1 - i2)) >>> 8 * (r2 ? i2 : 1 - i2);
          }
          function l2(e3, t3, n3, r2, o2) {
            o2 || (d(null != t3, "missing value"), d("boolean" == typeof r2, "missing or invalid endian"), d(null != n3, "missing offset"), d(n3 + 3 < e3.length, "trying to write beyond buffer length"), Y(t3, 4294967295));
            o2 = e3.length;
            if (!(o2 <= n3)) for (var i2 = 0, u2 = Math.min(o2 - n3, 4); i2 < u2; i2++) e3[n3 + i2] = t3 >>> 8 * (r2 ? i2 : 3 - i2) & 255;
          }
          function B(e3, t3, n3, r2, o2) {
            o2 || (d(null != t3, "missing value"), d("boolean" == typeof r2, "missing or invalid endian"), d(null != n3, "missing offset"), d(n3 + 1 < e3.length, "Trying to write beyond buffer length"), F(t3, 32767, -32768)), e3.length <= n3 || s2(e3, 0 <= t3 ? t3 : 65535 + t3 + 1, n3, r2, o2);
          }
          function L(e3, t3, n3, r2, o2) {
            o2 || (d(null != t3, "missing value"), d("boolean" == typeof r2, "missing or invalid endian"), d(null != n3, "missing offset"), d(n3 + 3 < e3.length, "Trying to write beyond buffer length"), F(t3, 2147483647, -2147483648)), e3.length <= n3 || l2(e3, 0 <= t3 ? t3 : 4294967295 + t3 + 1, n3, r2, o2);
          }
          function U(e3, t3, n3, r2, o2) {
            o2 || (d(null != t3, "missing value"), d("boolean" == typeof r2, "missing or invalid endian"), d(null != n3, "missing offset"), d(n3 + 3 < e3.length, "Trying to write beyond buffer length"), D(t3, 34028234663852886e22, -34028234663852886e22)), e3.length <= n3 || i.write(e3, t3, n3, r2, 23, 4);
          }
          function x(e3, t3, n3, r2, o2) {
            o2 || (d(null != t3, "missing value"), d("boolean" == typeof r2, "missing or invalid endian"), d(null != n3, "missing offset"), d(n3 + 7 < e3.length, "Trying to write beyond buffer length"), D(t3, 17976931348623157e292, -17976931348623157e292)), e3.length <= n3 || i.write(e3, t3, n3, r2, 52, 8);
          }
          H.Buffer = f, H.SlowBuffer = f, H.INSPECT_MAX_BYTES = 50, f.poolSize = 8192, f._useTypedArrays = function() {
            try {
              var e3 = new ArrayBuffer(0), t3 = new Uint8Array(e3);
              return t3.foo = function() {
                return 42;
              }, 42 === t3.foo() && "function" == typeof t3.subarray;
            } catch (e4) {
              return false;
            }
          }(), f.isEncoding = function(e3) {
            switch (String(e3).toLowerCase()) {
              case "hex":
              case "utf8":
              case "utf-8":
              case "ascii":
              case "binary":
              case "base64":
              case "raw":
              case "ucs2":
              case "ucs-2":
              case "utf16le":
              case "utf-16le":
                return true;
              default:
                return false;
            }
          }, f.isBuffer = function(e3) {
            return !(null == e3 || !e3._isBuffer);
          }, f.byteLength = function(e3, t3) {
            var n3;
            switch (e3 += "", t3 || "utf8") {
              case "hex":
                n3 = e3.length / 2;
                break;
              case "utf8":
              case "utf-8":
                n3 = T(e3).length;
                break;
              case "ascii":
              case "binary":
              case "raw":
                n3 = e3.length;
                break;
              case "base64":
                n3 = M(e3).length;
                break;
              case "ucs2":
              case "ucs-2":
              case "utf16le":
              case "utf-16le":
                n3 = 2 * e3.length;
                break;
              default:
                throw new Error("Unknown encoding");
            }
            return n3;
          }, f.concat = function(e3, t3) {
            if (d(C(e3), "Usage: Buffer.concat(list, [totalLength])\nlist should be an Array."), 0 === e3.length) return new f(0);
            if (1 === e3.length) return e3[0];
            if ("number" != typeof t3) for (o2 = t3 = 0; o2 < e3.length; o2++) t3 += e3[o2].length;
            for (var n3 = new f(t3), r2 = 0, o2 = 0; o2 < e3.length; o2++) {
              var i2 = e3[o2];
              i2.copy(n3, r2), r2 += i2.length;
            }
            return n3;
          }, f.prototype.write = function(e3, t3, n3, r2) {
            isFinite(t3) ? isFinite(n3) || (r2 = n3, n3 = void 0) : (a2 = r2, r2 = t3, t3 = n3, n3 = a2), t3 = Number(t3) || 0;
            var o2, i2, u2, s3, a2 = this.length - t3;
            switch ((!n3 || a2 < (n3 = Number(n3))) && (n3 = a2), r2 = String(r2 || "utf8").toLowerCase()) {
              case "hex":
                o2 = function(e4, t4, n4, r3) {
                  n4 = Number(n4) || 0;
                  var o3 = e4.length - n4;
                  (!r3 || o3 < (r3 = Number(r3))) && (r3 = o3), d((o3 = t4.length) % 2 == 0, "Invalid hex string"), o3 / 2 < r3 && (r3 = o3 / 2);
                  for (var i3 = 0; i3 < r3; i3++) {
                    var u3 = parseInt(t4.substr(2 * i3, 2), 16);
                    d(!isNaN(u3), "Invalid hex string"), e4[n4 + i3] = u3;
                  }
                  return f._charsWritten = 2 * i3, i3;
                }(this, e3, t3, n3);
                break;
              case "utf8":
              case "utf-8":
                i2 = this, u2 = t3, s3 = n3, o2 = f._charsWritten = c(T(e3), i2, u2, s3);
                break;
              case "ascii":
              case "binary":
                o2 = b(this, e3, t3, n3);
                break;
              case "base64":
                i2 = this, u2 = t3, s3 = n3, o2 = f._charsWritten = c(M(e3), i2, u2, s3);
                break;
              case "ucs2":
              case "ucs-2":
              case "utf16le":
              case "utf-16le":
                o2 = m(this, e3, t3, n3);
                break;
              default:
                throw new Error("Unknown encoding");
            }
            return o2;
          }, f.prototype.toString = function(e3, t3, n3) {
            var r2, o2, i2, u2, s3 = this;
            if (e3 = String(e3 || "utf8").toLowerCase(), t3 = Number(t3) || 0, (n3 = void 0 !== n3 ? Number(n3) : s3.length) === t3) return "";
            switch (e3) {
              case "hex":
                r2 = function(e4, t4, n4) {
                  var r3 = e4.length;
                  (!t4 || t4 < 0) && (t4 = 0);
                  (!n4 || n4 < 0 || r3 < n4) && (n4 = r3);
                  for (var o3 = "", i3 = t4; i3 < n4; i3++) o3 += k(e4[i3]);
                  return o3;
                }(s3, t3, n3);
                break;
              case "utf8":
              case "utf-8":
                r2 = function(e4, t4, n4) {
                  var r3 = "", o3 = "";
                  n4 = Math.min(e4.length, n4);
                  for (var i3 = t4; i3 < n4; i3++) e4[i3] <= 127 ? (r3 += N(o3) + String.fromCharCode(e4[i3]), o3 = "") : o3 += "%" + e4[i3].toString(16);
                  return r3 + N(o3);
                }(s3, t3, n3);
                break;
              case "ascii":
              case "binary":
                r2 = v(s3, t3, n3);
                break;
              case "base64":
                o2 = s3, u2 = n3, r2 = 0 === (i2 = t3) && u2 === o2.length ? a.fromByteArray(o2) : a.fromByteArray(o2.slice(i2, u2));
                break;
              case "ucs2":
              case "ucs-2":
              case "utf16le":
              case "utf-16le":
                r2 = function(e4, t4, n4) {
                  for (var r3 = e4.slice(t4, n4), o3 = "", i3 = 0; i3 < r3.length; i3 += 2) o3 += String.fromCharCode(r3[i3] + 256 * r3[i3 + 1]);
                  return o3;
                }(s3, t3, n3);
                break;
              default:
                throw new Error("Unknown encoding");
            }
            return r2;
          }, f.prototype.toJSON = function() {
            return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
          }, f.prototype.copy = function(e3, t3, n3, r2) {
            if (t3 = t3 || 0, (r2 = r2 || 0 === r2 ? r2 : this.length) !== (n3 = n3 || 0) && 0 !== e3.length && 0 !== this.length) {
              d(n3 <= r2, "sourceEnd < sourceStart"), d(0 <= t3 && t3 < e3.length, "targetStart out of bounds"), d(0 <= n3 && n3 < this.length, "sourceStart out of bounds"), d(0 <= r2 && r2 <= this.length, "sourceEnd out of bounds"), r2 > this.length && (r2 = this.length);
              var o2 = (r2 = e3.length - t3 < r2 - n3 ? e3.length - t3 + n3 : r2) - n3;
              if (o2 < 100 || !f._useTypedArrays) for (var i2 = 0; i2 < o2; i2++) e3[i2 + t3] = this[i2 + n3];
              else e3._set(this.subarray(n3, n3 + o2), t3);
            }
          }, f.prototype.slice = function(e3, t3) {
            var n3 = this.length;
            if (e3 = S(e3, n3, 0), t3 = S(t3, n3, n3), f._useTypedArrays) return f._augment(this.subarray(e3, t3));
            for (var r2 = t3 - e3, o2 = new f(r2, void 0, true), i2 = 0; i2 < r2; i2++) o2[i2] = this[i2 + e3];
            return o2;
          }, f.prototype.get = function(e3) {
            return console.log(".get() is deprecated. Access using array indexes instead."), this.readUInt8(e3);
          }, f.prototype.set = function(e3, t3) {
            return console.log(".set() is deprecated. Access using array indexes instead."), this.writeUInt8(e3, t3);
          }, f.prototype.readUInt8 = function(e3, t3) {
            if (t3 || (d(null != e3, "missing offset"), d(e3 < this.length, "Trying to read beyond buffer length")), !(e3 >= this.length)) return this[e3];
          }, f.prototype.readUInt16LE = function(e3, t3) {
            return o(this, e3, true, t3);
          }, f.prototype.readUInt16BE = function(e3, t3) {
            return o(this, e3, false, t3);
          }, f.prototype.readUInt32LE = function(e3, t3) {
            return u(this, e3, true, t3);
          }, f.prototype.readUInt32BE = function(e3, t3) {
            return u(this, e3, false, t3);
          }, f.prototype.readInt8 = function(e3, t3) {
            if (t3 || (d(null != e3, "missing offset"), d(e3 < this.length, "Trying to read beyond buffer length")), !(e3 >= this.length)) return 128 & this[e3] ? -1 * (255 - this[e3] + 1) : this[e3];
          }, f.prototype.readInt16LE = function(e3, t3) {
            return _(this, e3, true, t3);
          }, f.prototype.readInt16BE = function(e3, t3) {
            return _(this, e3, false, t3);
          }, f.prototype.readInt32LE = function(e3, t3) {
            return E(this, e3, true, t3);
          }, f.prototype.readInt32BE = function(e3, t3) {
            return E(this, e3, false, t3);
          }, f.prototype.readFloatLE = function(e3, t3) {
            return I(this, e3, true, t3);
          }, f.prototype.readFloatBE = function(e3, t3) {
            return I(this, e3, false, t3);
          }, f.prototype.readDoubleLE = function(e3, t3) {
            return A(this, e3, true, t3);
          }, f.prototype.readDoubleBE = function(e3, t3) {
            return A(this, e3, false, t3);
          }, f.prototype.writeUInt8 = function(e3, t3, n3) {
            n3 || (d(null != e3, "missing value"), d(null != t3, "missing offset"), d(t3 < this.length, "trying to write beyond buffer length"), Y(e3, 255)), t3 >= this.length || (this[t3] = e3);
          }, f.prototype.writeUInt16LE = function(e3, t3, n3) {
            s2(this, e3, t3, true, n3);
          }, f.prototype.writeUInt16BE = function(e3, t3, n3) {
            s2(this, e3, t3, false, n3);
          }, f.prototype.writeUInt32LE = function(e3, t3, n3) {
            l2(this, e3, t3, true, n3);
          }, f.prototype.writeUInt32BE = function(e3, t3, n3) {
            l2(this, e3, t3, false, n3);
          }, f.prototype.writeInt8 = function(e3, t3, n3) {
            n3 || (d(null != e3, "missing value"), d(null != t3, "missing offset"), d(t3 < this.length, "Trying to write beyond buffer length"), F(e3, 127, -128)), t3 >= this.length || (0 <= e3 ? this.writeUInt8(e3, t3, n3) : this.writeUInt8(255 + e3 + 1, t3, n3));
          }, f.prototype.writeInt16LE = function(e3, t3, n3) {
            B(this, e3, t3, true, n3);
          }, f.prototype.writeInt16BE = function(e3, t3, n3) {
            B(this, e3, t3, false, n3);
          }, f.prototype.writeInt32LE = function(e3, t3, n3) {
            L(this, e3, t3, true, n3);
          }, f.prototype.writeInt32BE = function(e3, t3, n3) {
            L(this, e3, t3, false, n3);
          }, f.prototype.writeFloatLE = function(e3, t3, n3) {
            U(this, e3, t3, true, n3);
          }, f.prototype.writeFloatBE = function(e3, t3, n3) {
            U(this, e3, t3, false, n3);
          }, f.prototype.writeDoubleLE = function(e3, t3, n3) {
            x(this, e3, t3, true, n3);
          }, f.prototype.writeDoubleBE = function(e3, t3, n3) {
            x(this, e3, t3, false, n3);
          }, f.prototype.fill = function(e3, t3, n3) {
            if (t3 = t3 || 0, n3 = n3 || this.length, d("number" == typeof (e3 = "string" == typeof (e3 = e3 || 0) ? e3.charCodeAt(0) : e3) && !isNaN(e3), "value is not a number"), d(t3 <= n3, "end < start"), n3 !== t3 && 0 !== this.length) {
              d(0 <= t3 && t3 < this.length, "start out of bounds"), d(0 <= n3 && n3 <= this.length, "end out of bounds");
              for (var r2 = t3; r2 < n3; r2++) this[r2] = e3;
            }
          }, f.prototype.inspect = function() {
            for (var e3 = [], t3 = this.length, n3 = 0; n3 < t3; n3++) if (e3[n3] = k(this[n3]), n3 === H.INSPECT_MAX_BYTES) {
              e3[n3 + 1] = "...";
              break;
            }
            return "<Buffer " + e3.join(" ") + ">";
          }, f.prototype.toArrayBuffer = function() {
            if ("undefined" == typeof Uint8Array) throw new Error("Buffer.toArrayBuffer not supported in this browser");
            if (f._useTypedArrays) return new f(this).buffer;
            for (var e3 = new Uint8Array(this.length), t3 = 0, n3 = e3.length; t3 < n3; t3 += 1) e3[t3] = this[t3];
            return e3.buffer;
          };
          var t2 = f.prototype;
          function S(e3, t3, n3) {
            return "number" != typeof e3 ? n3 : t3 <= (e3 = ~~e3) ? t3 : 0 <= e3 || 0 <= (e3 += t3) ? e3 : 0;
          }
          function j(e3) {
            return (e3 = ~~Math.ceil(+e3)) < 0 ? 0 : e3;
          }
          function C(e3) {
            return (Array.isArray || function(e4) {
              return "[object Array]" === Object.prototype.toString.call(e4);
            })(e3);
          }
          function k(e3) {
            return e3 < 16 ? "0" + e3.toString(16) : e3.toString(16);
          }
          function T(e3) {
            for (var t3 = [], n3 = 0; n3 < e3.length; n3++) {
              var r2 = e3.charCodeAt(n3);
              if (r2 <= 127) t3.push(e3.charCodeAt(n3));
              else for (var o2 = n3, i2 = (55296 <= r2 && r2 <= 57343 && n3++, encodeURIComponent(e3.slice(o2, n3 + 1)).substr(1).split("%")), u2 = 0; u2 < i2.length; u2++) t3.push(parseInt(i2[u2], 16));
            }
            return t3;
          }
          function M(e3) {
            return a.toByteArray(e3);
          }
          function c(e3, t3, n3, r2) {
            for (var o2 = 0; o2 < r2 && !(o2 + n3 >= t3.length || o2 >= e3.length); o2++) t3[o2 + n3] = e3[o2];
            return o2;
          }
          function N(e3) {
            try {
              return decodeURIComponent(e3);
            } catch (e4) {
              return String.fromCharCode(65533);
            }
          }
          function Y(e3, t3) {
            d("number" == typeof e3, "cannot write a non-number as a number"), d(0 <= e3, "specified a negative value for writing an unsigned value"), d(e3 <= t3, "value is larger than maximum value for type"), d(Math.floor(e3) === e3, "value has a fractional component");
          }
          function F(e3, t3, n3) {
            d("number" == typeof e3, "cannot write a non-number as a number"), d(e3 <= t3, "value larger than maximum allowed value"), d(n3 <= e3, "value smaller than minimum allowed value"), d(Math.floor(e3) === e3, "value has a fractional component");
          }
          function D(e3, t3, n3) {
            d("number" == typeof e3, "cannot write a non-number as a number"), d(e3 <= t3, "value larger than maximum allowed value"), d(n3 <= e3, "value smaller than minimum allowed value");
          }
          function d(e3, t3) {
            if (!e3) throw new Error(t3 || "Failed assertion");
          }
          f._augment = function(e3) {
            return e3._isBuffer = true, e3._get = e3.get, e3._set = e3.set, e3.get = t2.get, e3.set = t2.set, e3.write = t2.write, e3.toString = t2.toString, e3.toLocaleString = t2.toString, e3.toJSON = t2.toJSON, e3.copy = t2.copy, e3.slice = t2.slice, e3.readUInt8 = t2.readUInt8, e3.readUInt16LE = t2.readUInt16LE, e3.readUInt16BE = t2.readUInt16BE, e3.readUInt32LE = t2.readUInt32LE, e3.readUInt32BE = t2.readUInt32BE, e3.readInt8 = t2.readInt8, e3.readInt16LE = t2.readInt16LE, e3.readInt16BE = t2.readInt16BE, e3.readInt32LE = t2.readInt32LE, e3.readInt32BE = t2.readInt32BE, e3.readFloatLE = t2.readFloatLE, e3.readFloatBE = t2.readFloatBE, e3.readDoubleLE = t2.readDoubleLE, e3.readDoubleBE = t2.readDoubleBE, e3.writeUInt8 = t2.writeUInt8, e3.writeUInt16LE = t2.writeUInt16LE, e3.writeUInt16BE = t2.writeUInt16BE, e3.writeUInt32LE = t2.writeUInt32LE, e3.writeUInt32BE = t2.writeUInt32BE, e3.writeInt8 = t2.writeInt8, e3.writeInt16LE = t2.writeInt16LE, e3.writeInt16BE = t2.writeInt16BE, e3.writeInt32LE = t2.writeInt32LE, e3.writeInt32BE = t2.writeInt32BE, e3.writeFloatLE = t2.writeFloatLE, e3.writeFloatBE = t2.writeFloatBE, e3.writeDoubleLE = t2.writeDoubleLE, e3.writeDoubleBE = t2.writeDoubleBE, e3.fill = t2.fill, e3.inspect = t2.inspect, e3.toArrayBuffer = t2.toArrayBuffer, e3;
          };
        }.call(this, O("lYpoI2"), "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, O("buffer").Buffer, arguments[3], arguments[4], arguments[5], arguments[6], "/node_modules/gulp-browserify/node_modules/buffer/index.js", "/node_modules/gulp-browserify/node_modules/buffer");
      }, { "base64-js": 2, buffer: 3, ieee754: 10, lYpoI2: 11 }], 4: [function(c, d, e) {
        !function(e2, t2, a, n2, r, o, i, u, s2) {
          var a = c("buffer").Buffer, f = 4, l2 = new a(f);
          l2.fill(0);
          d.exports = { hash: function(e3, t3, n3, r2) {
            for (var o2 = t3(function(e4, t4) {
              e4.length % f != 0 && (n4 = e4.length + (f - e4.length % f), e4 = a.concat([e4, l2], n4));
              for (var n4, r3 = [], o3 = t4 ? e4.readInt32BE : e4.readInt32LE, i3 = 0; i3 < e4.length; i3 += f) r3.push(o3.call(e4, i3));
              return r3;
            }(e3 = a.isBuffer(e3) ? e3 : new a(e3), r2), 8 * e3.length), t3 = r2, i2 = new a(n3), u2 = t3 ? i2.writeInt32BE : i2.writeInt32LE, s3 = 0; s3 < o2.length; s3++) u2.call(i2, o2[s3], 4 * s3, true);
            return i2;
          } };
        }.call(this, c("lYpoI2"), "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, c("buffer").Buffer, arguments[3], arguments[4], arguments[5], arguments[6], "/node_modules/gulp-browserify/node_modules/crypto-browserify/helpers.js", "/node_modules/gulp-browserify/node_modules/crypto-browserify");
      }, { buffer: 3, lYpoI2: 11 }], 5: [function(v, e, _) {
        !function(l2, c, u, d, h, p, g, y, w) {
          var u = v("buffer").Buffer, e2 = v("./sha"), t2 = v("./sha256"), n2 = v("./rng"), b = { sha1: e2, sha256: t2, md5: v("./md5") }, s2 = 64, a = new u(s2);
          function r(e3, n3) {
            var r2 = b[e3 = e3 || "sha1"], o2 = [];
            return r2 || i("algorithm:", e3, "is not yet supported"), { update: function(e4) {
              return u.isBuffer(e4) || (e4 = new u(e4)), o2.push(e4), e4.length, this;
            }, digest: function(e4) {
              var t3 = u.concat(o2), t3 = n3 ? function(e5, t4, n4) {
                u.isBuffer(t4) || (t4 = new u(t4)), u.isBuffer(n4) || (n4 = new u(n4)), t4.length > s2 ? t4 = e5(t4) : t4.length < s2 && (t4 = u.concat([t4, a], s2));
                for (var r3 = new u(s2), o3 = new u(s2), i2 = 0; i2 < s2; i2++) r3[i2] = 54 ^ t4[i2], o3[i2] = 92 ^ t4[i2];
                return n4 = e5(u.concat([r3, n4])), e5(u.concat([o3, n4]));
              }(r2, n3, t3) : r2(t3);
              return o2 = null, e4 ? t3.toString(e4) : t3;
            } };
          }
          function i() {
            var e3 = [].slice.call(arguments).join(" ");
            throw new Error([e3, "we accept pull requests", "http://github.com/dominictarr/crypto-browserify"].join("\n"));
          }
          a.fill(0), _.createHash = function(e3) {
            return r(e3);
          }, _.createHmac = r, _.randomBytes = function(e3, t3) {
            if (!t3 || !t3.call) return new u(n2(e3));
            try {
              t3.call(this, void 0, new u(n2(e3)));
            } catch (e4) {
              t3(e4);
            }
          };
          var o, f = ["createCredentials", "createCipher", "createCipheriv", "createDecipher", "createDecipheriv", "createSign", "createVerify", "createDiffieHellman", "pbkdf2"], m = function(e3) {
            _[e3] = function() {
              i("sorry,", e3, "is not implemented yet");
            };
          };
          for (o in f) m(f[o], o);
        }.call(this, v("lYpoI2"), "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, v("buffer").Buffer, arguments[3], arguments[4], arguments[5], arguments[6], "/node_modules/gulp-browserify/node_modules/crypto-browserify/index.js", "/node_modules/gulp-browserify/node_modules/crypto-browserify");
      }, { "./md5": 6, "./rng": 7, "./sha": 8, "./sha256": 9, buffer: 3, lYpoI2: 11 }], 6: [function(w, b, e) {
        !function(e2, r, o, i, u, a, f, l2, y) {
          var t2 = w("./helpers");
          function n2(e3, t3) {
            e3[t3 >> 5] |= 128 << t3 % 32, e3[14 + (t3 + 64 >>> 9 << 4)] = t3;
            for (var n3 = 1732584193, r2 = -271733879, o2 = -1732584194, i2 = 271733878, u2 = 0; u2 < e3.length; u2 += 16) {
              var s3 = n3, a2 = r2, f2 = o2, l3 = i2, n3 = c(n3, r2, o2, i2, e3[u2 + 0], 7, -680876936), i2 = c(i2, n3, r2, o2, e3[u2 + 1], 12, -389564586), o2 = c(o2, i2, n3, r2, e3[u2 + 2], 17, 606105819), r2 = c(r2, o2, i2, n3, e3[u2 + 3], 22, -1044525330);
              n3 = c(n3, r2, o2, i2, e3[u2 + 4], 7, -176418897), i2 = c(i2, n3, r2, o2, e3[u2 + 5], 12, 1200080426), o2 = c(o2, i2, n3, r2, e3[u2 + 6], 17, -1473231341), r2 = c(r2, o2, i2, n3, e3[u2 + 7], 22, -45705983), n3 = c(n3, r2, o2, i2, e3[u2 + 8], 7, 1770035416), i2 = c(i2, n3, r2, o2, e3[u2 + 9], 12, -1958414417), o2 = c(o2, i2, n3, r2, e3[u2 + 10], 17, -42063), r2 = c(r2, o2, i2, n3, e3[u2 + 11], 22, -1990404162), n3 = c(n3, r2, o2, i2, e3[u2 + 12], 7, 1804603682), i2 = c(i2, n3, r2, o2, e3[u2 + 13], 12, -40341101), o2 = c(o2, i2, n3, r2, e3[u2 + 14], 17, -1502002290), n3 = d(n3, r2 = c(r2, o2, i2, n3, e3[u2 + 15], 22, 1236535329), o2, i2, e3[u2 + 1], 5, -165796510), i2 = d(i2, n3, r2, o2, e3[u2 + 6], 9, -1069501632), o2 = d(o2, i2, n3, r2, e3[u2 + 11], 14, 643717713), r2 = d(r2, o2, i2, n3, e3[u2 + 0], 20, -373897302), n3 = d(n3, r2, o2, i2, e3[u2 + 5], 5, -701558691), i2 = d(i2, n3, r2, o2, e3[u2 + 10], 9, 38016083), o2 = d(o2, i2, n3, r2, e3[u2 + 15], 14, -660478335), r2 = d(r2, o2, i2, n3, e3[u2 + 4], 20, -405537848), n3 = d(n3, r2, o2, i2, e3[u2 + 9], 5, 568446438), i2 = d(i2, n3, r2, o2, e3[u2 + 14], 9, -1019803690), o2 = d(o2, i2, n3, r2, e3[u2 + 3], 14, -187363961), r2 = d(r2, o2, i2, n3, e3[u2 + 8], 20, 1163531501), n3 = d(n3, r2, o2, i2, e3[u2 + 13], 5, -1444681467), i2 = d(i2, n3, r2, o2, e3[u2 + 2], 9, -51403784), o2 = d(o2, i2, n3, r2, e3[u2 + 7], 14, 1735328473), n3 = h(n3, r2 = d(r2, o2, i2, n3, e3[u2 + 12], 20, -1926607734), o2, i2, e3[u2 + 5], 4, -378558), i2 = h(i2, n3, r2, o2, e3[u2 + 8], 11, -2022574463), o2 = h(o2, i2, n3, r2, e3[u2 + 11], 16, 1839030562), r2 = h(r2, o2, i2, n3, e3[u2 + 14], 23, -35309556), n3 = h(n3, r2, o2, i2, e3[u2 + 1], 4, -1530992060), i2 = h(i2, n3, r2, o2, e3[u2 + 4], 11, 1272893353), o2 = h(o2, i2, n3, r2, e3[u2 + 7], 16, -155497632), r2 = h(r2, o2, i2, n3, e3[u2 + 10], 23, -1094730640), n3 = h(n3, r2, o2, i2, e3[u2 + 13], 4, 681279174), i2 = h(i2, n3, r2, o2, e3[u2 + 0], 11, -358537222), o2 = h(o2, i2, n3, r2, e3[u2 + 3], 16, -722521979), r2 = h(r2, o2, i2, n3, e3[u2 + 6], 23, 76029189), n3 = h(n3, r2, o2, i2, e3[u2 + 9], 4, -640364487), i2 = h(i2, n3, r2, o2, e3[u2 + 12], 11, -421815835), o2 = h(o2, i2, n3, r2, e3[u2 + 15], 16, 530742520), n3 = p(n3, r2 = h(r2, o2, i2, n3, e3[u2 + 2], 23, -995338651), o2, i2, e3[u2 + 0], 6, -198630844), i2 = p(i2, n3, r2, o2, e3[u2 + 7], 10, 1126891415), o2 = p(o2, i2, n3, r2, e3[u2 + 14], 15, -1416354905), r2 = p(r2, o2, i2, n3, e3[u2 + 5], 21, -57434055), n3 = p(n3, r2, o2, i2, e3[u2 + 12], 6, 1700485571), i2 = p(i2, n3, r2, o2, e3[u2 + 3], 10, -1894986606), o2 = p(o2, i2, n3, r2, e3[u2 + 10], 15, -1051523), r2 = p(r2, o2, i2, n3, e3[u2 + 1], 21, -2054922799), n3 = p(n3, r2, o2, i2, e3[u2 + 8], 6, 1873313359), i2 = p(i2, n3, r2, o2, e3[u2 + 15], 10, -30611744), o2 = p(o2, i2, n3, r2, e3[u2 + 6], 15, -1560198380), r2 = p(r2, o2, i2, n3, e3[u2 + 13], 21, 1309151649), n3 = p(n3, r2, o2, i2, e3[u2 + 4], 6, -145523070), i2 = p(i2, n3, r2, o2, e3[u2 + 11], 10, -1120210379), o2 = p(o2, i2, n3, r2, e3[u2 + 2], 15, 718787259), r2 = p(r2, o2, i2, n3, e3[u2 + 9], 21, -343485551), n3 = g(n3, s3), r2 = g(r2, a2), o2 = g(o2, f2), i2 = g(i2, l3);
            }
            return Array(n3, r2, o2, i2);
          }
          function s2(e3, t3, n3, r2, o2, i2) {
            return g((t3 = g(g(t3, e3), g(r2, i2))) << o2 | t3 >>> 32 - o2, n3);
          }
          function c(e3, t3, n3, r2, o2, i2, u2) {
            return s2(t3 & n3 | ~t3 & r2, e3, t3, o2, i2, u2);
          }
          function d(e3, t3, n3, r2, o2, i2, u2) {
            return s2(t3 & r2 | n3 & ~r2, e3, t3, o2, i2, u2);
          }
          function h(e3, t3, n3, r2, o2, i2, u2) {
            return s2(t3 ^ n3 ^ r2, e3, t3, o2, i2, u2);
          }
          function p(e3, t3, n3, r2, o2, i2, u2) {
            return s2(n3 ^ (t3 | ~r2), e3, t3, o2, i2, u2);
          }
          function g(e3, t3) {
            var n3 = (65535 & e3) + (65535 & t3);
            return (e3 >> 16) + (t3 >> 16) + (n3 >> 16) << 16 | 65535 & n3;
          }
          b.exports = function(e3) {
            return t2.hash(e3, n2, 16);
          };
        }.call(this, w("lYpoI2"), "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, w("buffer").Buffer, arguments[3], arguments[4], arguments[5], arguments[6], "/node_modules/gulp-browserify/node_modules/crypto-browserify/md5.js", "/node_modules/gulp-browserify/node_modules/crypto-browserify");
      }, { "./helpers": 4, buffer: 3, lYpoI2: 11 }], 7: [function(e, l2, t2) {
        !function(e2, t3, n2, r, o, i, u, s2, f) {
          var a;
          l2.exports = a || function(e3) {
            for (var t4, n3 = new Array(e3), r2 = 0; r2 < e3; r2++) 0 == (3 & r2) && (t4 = 4294967296 * Math.random()), n3[r2] = t4 >>> ((3 & r2) << 3) & 255;
            return n3;
          };
        }.call(this, e("lYpoI2"), "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, e("buffer").Buffer, arguments[3], arguments[4], arguments[5], arguments[6], "/node_modules/gulp-browserify/node_modules/crypto-browserify/rng.js", "/node_modules/gulp-browserify/node_modules/crypto-browserify");
      }, { buffer: 3, lYpoI2: 11 }], 8: [function(c, d, e) {
        !function(e2, t2, n2, r, o, s2, a, f, l2) {
          var i = c("./helpers");
          function u(l3, c2) {
            l3[c2 >> 5] |= 128 << 24 - c2 % 32, l3[15 + (c2 + 64 >> 9 << 4)] = c2;
            for (var e3, t3, n3, r2 = Array(80), o2 = 1732584193, i2 = -271733879, u2 = -1732584194, s3 = 271733878, d2 = -1009589776, h = 0; h < l3.length; h += 16) {
              for (var p = o2, g = i2, y = u2, w = s3, b = d2, a2 = 0; a2 < 80; a2++) {
                r2[a2] = a2 < 16 ? l3[h + a2] : v(r2[a2 - 3] ^ r2[a2 - 8] ^ r2[a2 - 14] ^ r2[a2 - 16], 1);
                var f2 = m(m(v(o2, 5), (f2 = i2, t3 = u2, n3 = s3, (e3 = a2) < 20 ? f2 & t3 | ~f2 & n3 : !(e3 < 40) && e3 < 60 ? f2 & t3 | f2 & n3 | t3 & n3 : f2 ^ t3 ^ n3)), m(m(d2, r2[a2]), (e3 = a2) < 20 ? 1518500249 : e3 < 40 ? 1859775393 : e3 < 60 ? -1894007588 : -899497514)), d2 = s3, s3 = u2, u2 = v(i2, 30), i2 = o2, o2 = f2;
              }
              o2 = m(o2, p), i2 = m(i2, g), u2 = m(u2, y), s3 = m(s3, w), d2 = m(d2, b);
            }
            return Array(o2, i2, u2, s3, d2);
          }
          function m(e3, t3) {
            var n3 = (65535 & e3) + (65535 & t3);
            return (e3 >> 16) + (t3 >> 16) + (n3 >> 16) << 16 | 65535 & n3;
          }
          function v(e3, t3) {
            return e3 << t3 | e3 >>> 32 - t3;
          }
          d.exports = function(e3) {
            return i.hash(e3, u, 20, true);
          };
        }.call(this, c("lYpoI2"), "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, c("buffer").Buffer, arguments[3], arguments[4], arguments[5], arguments[6], "/node_modules/gulp-browserify/node_modules/crypto-browserify/sha.js", "/node_modules/gulp-browserify/node_modules/crypto-browserify");
      }, { "./helpers": 4, buffer: 3, lYpoI2: 11 }], 9: [function(c, d, e) {
        !function(e2, t2, n2, r, u, s2, a, f, l2) {
          function b(e3, t3) {
            var n3 = (65535 & e3) + (65535 & t3);
            return (e3 >> 16) + (t3 >> 16) + (n3 >> 16) << 16 | 65535 & n3;
          }
          function o(e3, l3) {
            var c2, d2 = new Array(1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298), t3 = new Array(1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225), n3 = new Array(64);
            e3[l3 >> 5] |= 128 << 24 - l3 % 32, e3[15 + (l3 + 64 >> 9 << 4)] = l3;
            for (var r2, o2, h = 0; h < e3.length; h += 16) {
              for (var i2 = t3[0], u2 = t3[1], s3 = t3[2], p = t3[3], a2 = t3[4], g = t3[5], y = t3[6], w = t3[7], f2 = 0; f2 < 64; f2++) n3[f2] = f2 < 16 ? e3[f2 + h] : b(b(b((o2 = n3[f2 - 2], m(o2, 17) ^ m(o2, 19) ^ v(o2, 10)), n3[f2 - 7]), (o2 = n3[f2 - 15], m(o2, 7) ^ m(o2, 18) ^ v(o2, 3))), n3[f2 - 16]), c2 = b(b(b(b(w, m(o2 = a2, 6) ^ m(o2, 11) ^ m(o2, 25)), a2 & g ^ ~a2 & y), d2[f2]), n3[f2]), r2 = b(m(r2 = i2, 2) ^ m(r2, 13) ^ m(r2, 22), i2 & u2 ^ i2 & s3 ^ u2 & s3), w = y, y = g, g = a2, a2 = b(p, c2), p = s3, s3 = u2, u2 = i2, i2 = b(c2, r2);
              t3[0] = b(i2, t3[0]), t3[1] = b(u2, t3[1]), t3[2] = b(s3, t3[2]), t3[3] = b(p, t3[3]), t3[4] = b(a2, t3[4]), t3[5] = b(g, t3[5]), t3[6] = b(y, t3[6]), t3[7] = b(w, t3[7]);
            }
            return t3;
          }
          var i = c("./helpers"), m = function(e3, t3) {
            return e3 >>> t3 | e3 << 32 - t3;
          }, v = function(e3, t3) {
            return e3 >>> t3;
          };
          d.exports = function(e3) {
            return i.hash(e3, o, 32, true);
          };
        }.call(this, c("lYpoI2"), "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, c("buffer").Buffer, arguments[3], arguments[4], arguments[5], arguments[6], "/node_modules/gulp-browserify/node_modules/crypto-browserify/sha256.js", "/node_modules/gulp-browserify/node_modules/crypto-browserify");
      }, { "./helpers": 4, buffer: 3, lYpoI2: 11 }], 10: [function(e, t2, f) {
        !function(e2, t3, n2, r, o, i, u, s2, a) {
          f.read = function(e3, t4, n3, r2, o2) {
            var i2, u2, l2 = 8 * o2 - r2 - 1, c = (1 << l2) - 1, d = c >> 1, s3 = -7, a2 = n3 ? o2 - 1 : 0, f2 = n3 ? -1 : 1, o2 = e3[t4 + a2];
            for (a2 += f2, i2 = o2 & (1 << -s3) - 1, o2 >>= -s3, s3 += l2; 0 < s3; i2 = 256 * i2 + e3[t4 + a2], a2 += f2, s3 -= 8) ;
            for (u2 = i2 & (1 << -s3) - 1, i2 >>= -s3, s3 += r2; 0 < s3; u2 = 256 * u2 + e3[t4 + a2], a2 += f2, s3 -= 8) ;
            if (0 === i2) i2 = 1 - d;
            else {
              if (i2 === c) return u2 ? NaN : 1 / 0 * (o2 ? -1 : 1);
              u2 += Math.pow(2, r2), i2 -= d;
            }
            return (o2 ? -1 : 1) * u2 * Math.pow(2, i2 - r2);
          }, f.write = function(e3, t4, l2, n3, r2, c) {
            var o2, i2, u2 = 8 * c - r2 - 1, s3 = (1 << u2) - 1, a2 = s3 >> 1, d = 23 === r2 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, f2 = n3 ? 0 : c - 1, h = n3 ? 1 : -1, c = t4 < 0 || 0 === t4 && 1 / t4 < 0 ? 1 : 0;
            for (t4 = Math.abs(t4), isNaN(t4) || t4 === 1 / 0 ? (i2 = isNaN(t4) ? 1 : 0, o2 = s3) : (o2 = Math.floor(Math.log(t4) / Math.LN2), t4 * (n3 = Math.pow(2, -o2)) < 1 && (o2--, n3 *= 2), 2 <= (t4 += 1 <= o2 + a2 ? d / n3 : d * Math.pow(2, 1 - a2)) * n3 && (o2++, n3 /= 2), s3 <= o2 + a2 ? (i2 = 0, o2 = s3) : 1 <= o2 + a2 ? (i2 = (t4 * n3 - 1) * Math.pow(2, r2), o2 += a2) : (i2 = t4 * Math.pow(2, a2 - 1) * Math.pow(2, r2), o2 = 0)); 8 <= r2; e3[l2 + f2] = 255 & i2, f2 += h, i2 /= 256, r2 -= 8) ;
            for (o2 = o2 << r2 | i2, u2 += r2; 0 < u2; e3[l2 + f2] = 255 & o2, f2 += h, o2 /= 256, u2 -= 8) ;
            e3[l2 + f2 - h] |= 128 * c;
          };
        }.call(this, e("lYpoI2"), "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, e("buffer").Buffer, arguments[3], arguments[4], arguments[5], arguments[6], "/node_modules/gulp-browserify/node_modules/ieee754/index.js", "/node_modules/gulp-browserify/node_modules/ieee754");
      }, { buffer: 3, lYpoI2: 11 }], 11: [function(e, h, t2) {
        !function(e2, t3, n2, r, o, f, l2, c, d) {
          var i, u, s2;
          function a() {
          }
          (e2 = h.exports = {}).nextTick = (u = "undefined" != typeof window && window.setImmediate, s2 = "undefined" != typeof window && window.postMessage && window.addEventListener, u ? function(e3) {
            return window.setImmediate(e3);
          } : s2 ? (i = [], window.addEventListener("message", function(e3) {
            var t4 = e3.source;
            t4 !== window && null !== t4 || "process-tick" !== e3.data || (e3.stopPropagation(), 0 < i.length && i.shift()());
          }, true), function(e3) {
            i.push(e3), window.postMessage("process-tick", "*");
          }) : function(e3) {
            setTimeout(e3, 0);
          }), e2.title = "browser", e2.browser = true, e2.env = {}, e2.argv = [], e2.on = a, e2.addListener = a, e2.once = a, e2.off = a, e2.removeListener = a, e2.removeAllListeners = a, e2.emit = a, e2.binding = function(e3) {
            throw new Error("process.binding is not supported");
          }, e2.cwd = function() {
            return "/";
          }, e2.chdir = function(e3) {
            throw new Error("process.chdir is not supported");
          };
        }.call(this, e("lYpoI2"), "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, e("buffer").Buffer, arguments[3], arguments[4], arguments[5], arguments[6], "/node_modules/gulp-browserify/node_modules/process/browser.js", "/node_modules/gulp-browserify/node_modules/process");
      }, { buffer: 3, lYpoI2: 11 }] }, {}, [1])(1);
    });
  }
});

// core/ee2/assets/data/index.ts
var data_exports = {};
__export(data_exports, {
  APP_PATRONS: () => APP_PATRONS,
  AUGMENT_DATA_BY_AUGMENT: () => AUGMENT_DATA_BY_AUGMENT,
  AUGMENT_DATA_BY_TRADE_ID: () => AUGMENT_DATA_BY_TRADE_ID,
  CATALYST_TO_TAG: () => CATALYST_TO_TAG,
  CATALYST_TYPES: () => CATALYST_TYPES,
  CLIENT_STRINGS: () => CLIENT_STRINGS,
  CLIENT_STRINGS_REF: () => CLIENT_STRINGS_REF,
  GEM_NS_NAMES: () => GEM_NS_NAMES,
  GROUPED_AUGMENTS: () => GROUPED_AUGMENTS,
  HIGH_VALUE_AUGMENTS_HARDCODED: () => HIGH_VALUE_AUGMENTS_HARDCODED,
  ITEMS_ITERATOR: () => ITEMS_ITERATOR,
  ITEM_BY_REF: () => ITEM_BY_REF,
  ITEM_BY_TRANSLATED: () => ITEM_BY_TRANSLATED,
  ITEM_DROP: () => ITEM_DROP,
  ITEM_NS_NAMES: () => ITEM_NS_NAMES,
  STATS_ITERATOR: () => STATS_ITERATOR,
  STAT_BY_MATCH_STR: () => STAT_BY_MATCH_STR,
  STAT_BY_REF: () => STAT_BY_REF,
  StatBetter: () => StatBetter,
  TAG_TO_CATALYST: () => TAG_TO_CATALYST,
  TRADE_ITEM_BY_REF: () => TRADE_ITEM_BY_REF,
  TRADE_STAT_BY_MATCH_STR: () => TRADE_STAT_BY_MATCH_STR,
  TRADE_STAT_BY_STAT_ID: () => TRADE_STAT_BY_STAT_ID,
  TRADE_TAG_TO_REF: () => TRADE_TAG_TO_REF,
  UNIQUE_NS_NAMES: () => UNIQUE_NS_NAMES,
  __testExports: () => __testExports,
  init: () => init,
  loadForLang: () => loadForLang,
  loadUltraLateItems: () => loadUltraLateItems,
  stat: () => stat
});

// node_modules/@sindresorhus/fnv1a/index.js
var FNV_PRIMES = {
  32: 16777619n,
  64: 1099511628211n,
  128: 309485009821345068724781371n,
  256: 374144419156711147060143317175368453031918731002211n,
  512: 35835915874844867368919076489095108449946327955754392558399825615420669938882575126094039892345713852759n,
  1024: 5016456510113118655434598811035278955030765345404790744303017523831112055108147451509157692220295382716162651878526895249385292291816524375083746691371804094271873160484737966720260389217684476157468082573n
};
var FNV_OFFSETS = {
  32: 2166136261n,
  64: 14695981039346656037n,
  128: 144066263297769815596495629667062367629n,
  256: 100029257958052580907070968620625704837092796014241193945225284501741471925557n,
  512: 9659303129496669498009435400716310466090418745672637896108374329434462657994582932197716438449813051892206539805784495328239340083876191928701583869517785n,
  1024: 14197795064947621068722070641403218320880622795441933960878474914617582723252296732303717722150864096521202355549365628174669108571814760471015076148029755969804077320157692458563003215304957150157403644460363550505412711285966361610267868082893823963790439336411086884584107735010676915n
};
var cachedEncoder = new TextEncoder();
function fnv1aUint8Array(uint8Array, size) {
  const fnvPrime = FNV_PRIMES[size];
  let hash2 = FNV_OFFSETS[size];
  for (let index = 0; index < uint8Array.length; index++) {
    hash2 ^= BigInt(uint8Array[index]);
    hash2 = BigInt.asUintN(size, hash2 * fnvPrime);
  }
  return hash2;
}
function fnv1aEncodeInto(string, size, utf8Buffer) {
  if (utf8Buffer.length < 4) {
    throw new RangeError("The `utf8Buffer` option must have a length of at least 4");
  }
  const fnvPrime = FNV_PRIMES[size];
  let hash2 = FNV_OFFSETS[size];
  let remaining = string;
  while (remaining.length > 0) {
    const result = cachedEncoder.encodeInto(remaining, utf8Buffer);
    remaining = remaining.slice(result.read);
    for (let index = 0; index < result.written; index++) {
      hash2 ^= BigInt(utf8Buffer[index]);
      hash2 = BigInt.asUintN(size, hash2 * fnvPrime);
    }
  }
  return hash2;
}
function fnv1a(value, { size = 32, utf8Buffer } = {}) {
  if (!Object.hasOwn(FNV_PRIMES, size)) {
    throw new Error("The `size` option must be one of 32, 64, 128, 256, 512, or 1024");
  }
  if (typeof value === "string") {
    if (utf8Buffer) {
      return fnv1aEncodeInto(value, size, utf8Buffer);
    }
    value = cachedEncoder.encode(value);
  }
  return fnv1aUint8Array(value, size);
}

// core/ee2/assets/client-string-loader.ts
async function loadClientStrings(lang) {
  const url = `${"/"}data/${lang}/client_strings.js`;
  const hook = globalThis.__ee2import;
  return (hook ? await hook(url) : await import(
    /* @vite-ignore */
    url
  )).default;
}

// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function makeMap(str) {
  const map = /* @__PURE__ */ Object.create(null);
  for (const key of str.split(",")) map[key] = 1;
  return (val) => val in map;
}
var EMPTY_OBJ = false ? Object.freeze({}) : {};
var EMPTY_ARR = false ? Object.freeze([]) : [];
var NOOP = () => {
};
var extend = Object.assign;
var remove = (arr, el) => {
  const i = arr.indexOf(el);
  if (i > -1) {
    arr.splice(i, 1);
  }
};
var hasOwnProperty = Object.prototype.hasOwnProperty;
var hasOwn = (val, key) => hasOwnProperty.call(val, key);
var isArray = Array.isArray;
var isMap = (val) => toTypeString(val) === "[object Map]";
var isSet = (val) => toTypeString(val) === "[object Set]";
var isFunction = (val) => typeof val === "function";
var isString = (val) => typeof val === "string";
var isSymbol = (val) => typeof val === "symbol";
var isObject = (val) => val !== null && typeof val === "object";
var isPromise = (val) => {
  return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
};
var objectToString = Object.prototype.toString;
var toTypeString = (value) => objectToString.call(value);
var toRawType = (value) => {
  return toTypeString(value).slice(8, -1);
};
var isPlainObject = (val) => toTypeString(val) === "[object Object]";
var isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
var hasChanged = (value, oldValue) => !Object.is(value, oldValue);
var _globalThis;
var getGlobalThis = () => {
  return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
};
var specialBooleanAttrs = `itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`;
var isBooleanAttr = /* @__PURE__ */ makeMap(
  specialBooleanAttrs + `,async,autofocus,autoplay,controls,default,defer,disabled,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected`
);

// node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
function warn(msg, ...args) {
  console.warn(`[Vue warn] ${msg}`, ...args);
}
var activeEffectScope;
var EffectScope = class {
  // TODO isolatedDeclarations "__v_skip"
  constructor(detached = false) {
    this.detached = detached;
    this._active = true;
    this._on = 0;
    this.effects = [];
    this.cleanups = [];
    this._isPaused = false;
    this._warnOnRun = true;
    this.__v_skip = true;
    if (!detached && activeEffectScope) {
      if (activeEffectScope.active) {
        this.parent = activeEffectScope;
        this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(
          this
        ) - 1;
      } else {
        this._active = false;
        this._warnOnRun = false;
      }
    }
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = true;
      let i, l2;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i = 0, l2 = scopes.length; i < l2; i++) {
          scopes[i].pause();
        }
      }
      for (i = 0, l2 = this.effects.length; i < l2; i++) {
        this.effects[i].pause();
      }
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active) {
      if (this._isPaused) {
        this._isPaused = false;
        let i, l2;
        if (this.scopes) {
          const scopes = this.scopes.slice();
          for (i = 0, l2 = scopes.length; i < l2; i++) {
            scopes[i].resume();
          }
        }
        const effects = this.effects.slice();
        for (i = 0, l2 = effects.length; i < l2; i++) {
          effects[i].resume();
        }
      }
    }
  }
  run(fn) {
    if (this._active) {
      const currentEffectScope = activeEffectScope;
      try {
        activeEffectScope = this;
        return fn();
      } finally {
        activeEffectScope = currentEffectScope;
      }
    } else if (false) {
      warn(`cannot run an inactive effect scope.`);
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    if (++this._on === 1) {
      this.prevScope = activeEffectScope;
      activeEffectScope = this;
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (activeEffectScope === this) {
        activeEffectScope = this.prevScope;
      } else {
        let current = activeEffectScope;
        while (current) {
          if (current.prevScope === this) {
            current.prevScope = this.prevScope;
            break;
          }
          current = current.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(fromParent) {
    if (this._active) {
      this._active = false;
      let i, l2;
      for (i = 0, l2 = this.effects.length; i < l2; i++) {
        this.effects[i].stop();
      }
      this.effects.length = 0;
      for (i = 0, l2 = this.cleanups.length; i < l2; i++) {
        this.cleanups[i]();
      }
      this.cleanups.length = 0;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i = 0, l2 = scopes.length; i < l2; i++) {
          scopes[i].stop(true);
        }
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !fromParent) {
        const last = this.parent.scopes.pop();
        if (last && last !== this) {
          this.parent.scopes[this.index] = last;
          last.index = this.index;
        }
      }
      this.parent = void 0;
    }
  }
};
function effectScope(detached) {
  return new EffectScope(detached);
}
function getCurrentScope() {
  return activeEffectScope;
}
var activeSub;
var pausedQueueEffects = /* @__PURE__ */ new WeakSet();
var ReactiveEffect = class {
  constructor(fn) {
    this.fn = fn;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 1 | 4;
    this.next = void 0;
    this.cleanup = void 0;
    this.scheduler = void 0;
    if (activeEffectScope) {
      if (activeEffectScope.active) {
        activeEffectScope.effects.push(this);
      } else {
        this.flags &= -2;
      }
    }
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    if (this.flags & 64) {
      this.flags &= -65;
      if (pausedQueueEffects.has(this)) {
        pausedQueueEffects.delete(this);
        this.trigger();
      }
    }
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags & 2 && !(this.flags & 32)) {
      return;
    }
    if (!(this.flags & 8)) {
      batch(this);
    }
  }
  run() {
    if (!(this.flags & 1)) {
      return this.fn();
    }
    this.flags |= 2;
    cleanupEffect(this);
    prepareDeps(this);
    const prevEffect = activeSub;
    const prevShouldTrack = shouldTrack;
    activeSub = this;
    shouldTrack = true;
    try {
      return this.fn();
    } finally {
      if (false) {
        warn(
          "Active effect was not restored correctly - this is likely a Vue internal bug."
        );
      }
      cleanupDeps(this);
      activeSub = prevEffect;
      shouldTrack = prevShouldTrack;
      this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let link = this.deps; link; link = link.nextDep) {
        removeSub(link);
      }
      this.deps = this.depsTail = void 0;
      cleanupEffect(this);
      this.onStop && this.onStop();
      this.flags &= -2;
    }
  }
  trigger() {
    if (this.flags & 64) {
      pausedQueueEffects.add(this);
    } else if (this.scheduler) {
      this.scheduler();
    } else {
      this.runIfDirty();
    }
  }
  /**
   * @internal
   */
  runIfDirty() {
    if (isDirty(this)) {
      this.run();
    }
  }
  get dirty() {
    return isDirty(this);
  }
};
var batchDepth = 0;
var batchedSub;
var batchedComputed;
function batch(sub, isComputed = false) {
  sub.flags |= 8;
  if (isComputed) {
    sub.next = batchedComputed;
    batchedComputed = sub;
    return;
  }
  sub.next = batchedSub;
  batchedSub = sub;
}
function startBatch() {
  batchDepth++;
}
function endBatch() {
  if (--batchDepth > 0) {
    return;
  }
  if (batchedComputed) {
    let e = batchedComputed;
    batchedComputed = void 0;
    while (e) {
      const next = e.next;
      e.next = void 0;
      e.flags &= -9;
      e = next;
    }
  }
  let error;
  while (batchedSub) {
    let e = batchedSub;
    batchedSub = void 0;
    while (e) {
      const next = e.next;
      e.next = void 0;
      e.flags &= -9;
      if (e.flags & 1) {
        try {
          ;
          e.trigger();
        } catch (err2) {
          if (!error) error = err2;
        }
      }
      e = next;
    }
  }
  if (error) throw error;
}
function prepareDeps(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    link.version = -1;
    link.prevActiveLink = link.dep.activeLink;
    link.dep.activeLink = link;
  }
}
function cleanupDeps(sub) {
  let head;
  let tail = sub.depsTail;
  let link = tail;
  while (link) {
    const prev = link.prevDep;
    if (link.version === -1) {
      if (link === tail) tail = prev;
      removeSub(link);
      removeDep(link);
    } else {
      head = link;
    }
    link.dep.activeLink = link.prevActiveLink;
    link.prevActiveLink = void 0;
    link = prev;
  }
  sub.deps = head;
  sub.depsTail = tail;
}
function isDirty(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) {
      return true;
    }
  }
  if (sub._dirty) {
    return true;
  }
  return false;
}
function refreshComputed(computed3) {
  if (computed3.flags & 4 && !(computed3.flags & 16)) {
    return;
  }
  computed3.flags &= -17;
  if (computed3.globalVersion === globalVersion) {
    return;
  }
  computed3.globalVersion = globalVersion;
  if (!computed3.isSSR && computed3.flags & 128 && (!computed3.deps && !computed3._dirty || !isDirty(computed3))) {
    return;
  }
  computed3.flags |= 2;
  const dep = computed3.dep;
  const prevSub = activeSub;
  const prevShouldTrack = shouldTrack;
  activeSub = computed3;
  shouldTrack = true;
  try {
    prepareDeps(computed3);
    const value = computed3.fn(computed3._value);
    if (dep.version === 0 || hasChanged(value, computed3._value)) {
      computed3.flags |= 128;
      computed3._value = value;
      dep.version++;
    }
  } catch (err2) {
    dep.version++;
    throw err2;
  } finally {
    activeSub = prevSub;
    shouldTrack = prevShouldTrack;
    cleanupDeps(computed3);
    computed3.flags &= -3;
  }
}
function removeSub(link, soft = false) {
  const { dep, prevSub, nextSub } = link;
  if (prevSub) {
    prevSub.nextSub = nextSub;
    link.prevSub = void 0;
  }
  if (nextSub) {
    nextSub.prevSub = prevSub;
    link.nextSub = void 0;
  }
  if (false) {
    dep.subsHead = nextSub;
  }
  if (dep.subs === link) {
    dep.subs = prevSub;
    if (!prevSub && dep.computed) {
      dep.computed.flags &= -5;
      for (let l2 = dep.computed.deps; l2; l2 = l2.nextDep) {
        removeSub(l2, true);
      }
    }
  }
  if (!soft && !--dep.sc && dep.map) {
    dep.map.delete(dep.key);
  }
}
function removeDep(link) {
  const { prevDep, nextDep } = link;
  if (prevDep) {
    prevDep.nextDep = nextDep;
    link.prevDep = void 0;
  }
  if (nextDep) {
    nextDep.prevDep = prevDep;
    link.nextDep = void 0;
  }
}
var shouldTrack = true;
var trackStack = [];
function pauseTracking() {
  trackStack.push(shouldTrack);
  shouldTrack = false;
}
function resetTracking() {
  const last = trackStack.pop();
  shouldTrack = last === void 0 ? true : last;
}
function cleanupEffect(e) {
  const { cleanup } = e;
  e.cleanup = void 0;
  if (cleanup) {
    const prevSub = activeSub;
    activeSub = void 0;
    try {
      cleanup();
    } finally {
      activeSub = prevSub;
    }
  }
}
var globalVersion = 0;
var Link = class {
  constructor(sub, dep) {
    this.sub = sub;
    this.dep = dep;
    this.version = dep.version;
    this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
};
var Dep = class {
  // TODO isolatedDeclarations "__v_skip"
  constructor(computed3) {
    this.computed = computed3;
    this.version = 0;
    this.activeLink = void 0;
    this.subs = void 0;
    this.map = void 0;
    this.key = void 0;
    this.sc = 0;
    this.__v_skip = true;
    if (false) {
      this.subsHead = void 0;
    }
  }
  track(debugInfo) {
    if (!activeSub || !shouldTrack || activeSub === this.computed) {
      return;
    }
    let link = this.activeLink;
    if (link === void 0 || link.sub !== activeSub) {
      link = this.activeLink = new Link(activeSub, this);
      if (!activeSub.deps) {
        activeSub.deps = activeSub.depsTail = link;
      } else {
        link.prevDep = activeSub.depsTail;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
      }
      addSub(link);
    } else if (link.version === -1) {
      link.version = this.version;
      if (link.nextDep) {
        const next = link.nextDep;
        next.prevDep = link.prevDep;
        if (link.prevDep) {
          link.prevDep.nextDep = next;
        }
        link.prevDep = activeSub.depsTail;
        link.nextDep = void 0;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
        if (activeSub.deps === link) {
          activeSub.deps = next;
        }
      }
    }
    if (false) {
      activeSub.onTrack(
        extend(
          {
            effect: activeSub
          },
          debugInfo
        )
      );
    }
    return link;
  }
  trigger(debugInfo) {
    this.version++;
    globalVersion++;
    this.notify(debugInfo);
  }
  notify(debugInfo) {
    startBatch();
    try {
      if (false) {
        for (let head = this.subsHead; head; head = head.nextSub) {
          if (head.sub.onTrigger && !(head.sub.flags & 8)) {
            head.sub.onTrigger(
              extend(
                {
                  effect: head.sub
                },
                debugInfo
              )
            );
          }
        }
      }
      for (let link = this.subs; link; link = link.prevSub) {
        if (link.sub.notify()) {
          ;
          link.sub.dep.notify();
        }
      }
    } finally {
      endBatch();
    }
  }
};
function addSub(link) {
  link.dep.sc++;
  if (link.sub.flags & 4) {
    const computed3 = link.dep.computed;
    if (computed3 && !link.dep.subs) {
      computed3.flags |= 4 | 16;
      for (let l2 = computed3.deps; l2; l2 = l2.nextDep) {
        addSub(l2);
      }
    }
    const currentTail = link.dep.subs;
    if (currentTail !== link) {
      link.prevSub = currentTail;
      if (currentTail) currentTail.nextSub = link;
    }
    if (false) {
      link.dep.subsHead = link;
    }
    link.dep.subs = link;
  }
}
var targetMap = /* @__PURE__ */ new WeakMap();
var ITERATE_KEY = /* @__PURE__ */ Symbol(
  false ? "Object iterate" : ""
);
var MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  false ? "Map keys iterate" : ""
);
var ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  false ? "Array iterate" : ""
);
function track(target, type, key) {
  if (shouldTrack && activeSub) {
    let depsMap = targetMap.get(target);
    if (!depsMap) {
      targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
    }
    let dep = depsMap.get(key);
    if (!dep) {
      depsMap.set(key, dep = new Dep());
      dep.map = depsMap;
      dep.key = key;
    }
    if (false) {
      dep.track({
        target,
        type,
        key
      });
    } else {
      dep.track();
    }
  }
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
  const depsMap = targetMap.get(target);
  if (!depsMap) {
    globalVersion++;
    return;
  }
  const run = (dep) => {
    if (dep) {
      if (false) {
        dep.trigger({
          target,
          type,
          key,
          newValue,
          oldValue,
          oldTarget
        });
      } else {
        dep.trigger();
      }
    }
  };
  startBatch();
  if (type === "clear") {
    depsMap.forEach(run);
  } else {
    const targetIsArray = isArray(target);
    const isArrayIndex = targetIsArray && isIntegerKey(key);
    if (targetIsArray && key === "length") {
      const newLength = Number(newValue);
      depsMap.forEach((dep, key2) => {
        if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) {
          run(dep);
        }
      });
    } else {
      if (key !== void 0 || depsMap.has(void 0)) {
        run(depsMap.get(key));
      }
      if (isArrayIndex) {
        run(depsMap.get(ARRAY_ITERATE_KEY));
      }
      switch (type) {
        case "add":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          } else if (isArrayIndex) {
            run(depsMap.get("length"));
          }
          break;
        case "delete":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          }
          break;
        case "set":
          if (isMap(target)) {
            run(depsMap.get(ITERATE_KEY));
          }
          break;
      }
    }
  }
  endBatch();
}
function reactiveReadArray(array) {
  const raw = /* @__PURE__ */ toRaw(array);
  if (raw === array) return raw;
  track(raw, "iterate", ARRAY_ITERATE_KEY);
  if (/* @__PURE__ */ isShallow(array)) return raw;
  if (!/* @__PURE__ */ isReadonly(array)) return raw.map(toReactive);
  return /* @__PURE__ */ isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
}
function shallowReadArray(arr) {
  track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
  return arr;
}
function toWrapped(target, item) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return /* @__PURE__ */ isReactive(target) ? toReadonly(toReactive(item)) : toReadonly(item);
  }
  return toReactive(item);
}
var arrayInstrumentations = {
  __proto__: null,
  [Symbol.iterator]() {
    return iterator(this, Symbol.iterator, (item) => toWrapped(this, item));
  },
  concat(...args) {
    return reactiveReadArray(this).concat(
      ...args.map((x) => isArray(x) ? reactiveReadArray(x) : x)
    );
  },
  entries() {
    return iterator(this, "entries", (value) => {
      value[1] = toWrapped(this, value[1]);
      return value;
    });
  },
  every(fn, thisArg) {
    return apply(this, "every", fn, thisArg, void 0, arguments);
  },
  filter(fn, thisArg) {
    return apply(
      this,
      "filter",
      fn,
      thisArg,
      (v) => v.map((item) => toWrapped(this, item)),
      arguments
    );
  },
  find(fn, thisArg) {
    return apply(
      this,
      "find",
      fn,
      thisArg,
      (item) => toWrapped(this, item),
      arguments
    );
  },
  findIndex(fn, thisArg) {
    return apply(this, "findIndex", fn, thisArg, void 0, arguments);
  },
  findLast(fn, thisArg) {
    return apply(
      this,
      "findLast",
      fn,
      thisArg,
      (item) => toWrapped(this, item),
      arguments
    );
  },
  findLastIndex(fn, thisArg) {
    return apply(this, "findLastIndex", fn, thisArg, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(fn, thisArg) {
    return apply(this, "forEach", fn, thisArg, void 0, arguments);
  },
  includes(...args) {
    return searchProxy(this, "includes", args);
  },
  indexOf(...args) {
    return searchProxy(this, "indexOf", args);
  },
  join(separator) {
    return reactiveReadArray(this).join(separator);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...args) {
    return searchProxy(this, "lastIndexOf", args);
  },
  map(fn, thisArg) {
    return apply(this, "map", fn, thisArg, void 0, arguments);
  },
  pop() {
    return noTracking(this, "pop");
  },
  push(...args) {
    return noTracking(this, "push", args);
  },
  reduce(fn, ...args) {
    return reduce(this, "reduce", fn, args);
  },
  reduceRight(fn, ...args) {
    return reduce(this, "reduceRight", fn, args);
  },
  shift() {
    return noTracking(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(fn, thisArg) {
    return apply(this, "some", fn, thisArg, void 0, arguments);
  },
  splice(...args) {
    return noTracking(this, "splice", args);
  },
  toReversed() {
    return reactiveReadArray(this).toReversed();
  },
  toSorted(comparer) {
    return reactiveReadArray(this).toSorted(comparer);
  },
  toSpliced(...args) {
    return reactiveReadArray(this).toSpliced(...args);
  },
  unshift(...args) {
    return noTracking(this, "unshift", args);
  },
  values() {
    return iterator(this, "values", (item) => toWrapped(this, item));
  }
};
function iterator(self2, method, wrapValue) {
  const arr = shallowReadArray(self2);
  const methodFn = arr[method];
  const iter = methodFn.call(arr);
  if (arr !== self2 && !/* @__PURE__ */ isShallow(self2)) {
    if (iter[Symbol.toStringTag] === "Array Iterator") {
      const wrapped = Object.create(Object.getPrototypeOf(iter));
      wrapped.next = () => wrapResult(iter.next(), wrapValue);
      if (methodFn !== arrayProto[method]) {
        Object.defineProperties(wrapped, {
          return: {
            get() {
              const fn = iter.return;
              return typeof fn === "function" ? fn.bind(iter) : fn;
            }
          },
          throw: {
            get() {
              const fn = iter.throw;
              return typeof fn === "function" ? fn.bind(iter) : fn;
            }
          }
        });
      }
      return wrapped;
    }
    iter._next = iter.next;
    iter.next = () => wrapResult(iter._next(), wrapValue);
  }
  return iter;
}
function wrapResult(result, wrapValue) {
  if (!result.done) {
    result.value = wrapValue(result.value);
  }
  return result;
}
var arrayProto = Array.prototype;
function apply(self2, method, fn, thisArg, wrappedRetFn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  const methodFn = arr[method];
  if (methodFn !== arrayProto[method]) {
    const result2 = methodFn.apply(self2, args);
    return needsWrap ? toReactive(result2) : result2;
  }
  let wrappedFn = fn;
  if (arr !== self2) {
    if (needsWrap) {
      wrappedFn = function(item, index) {
        return fn.call(this, toWrapped(self2, item), index, self2);
      };
    } else if (fn.length > 2) {
      wrappedFn = function(item, index) {
        return fn.call(this, item, index, self2);
      };
    }
  }
  const result = methodFn.call(arr, wrappedFn, thisArg);
  return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
}
function reduce(self2, method, fn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  let wrappedFn = fn;
  let wrapInitialAccumulator = false;
  if (arr !== self2) {
    if (needsWrap) {
      wrapInitialAccumulator = args.length === 0;
      wrappedFn = function(acc, item, index) {
        if (wrapInitialAccumulator) {
          wrapInitialAccumulator = false;
          acc = toWrapped(self2, acc);
        }
        return fn.call(this, acc, toWrapped(self2, item), index, self2);
      };
    } else if (fn.length > 3) {
      wrappedFn = function(acc, item, index) {
        return fn.call(this, acc, item, index, self2);
      };
    }
  }
  const result = arr[method](wrappedFn, ...args);
  return wrapInitialAccumulator ? toWrapped(self2, result) : result;
}
function searchProxy(self2, method, args) {
  const arr = /* @__PURE__ */ toRaw(self2);
  track(arr, "iterate", ARRAY_ITERATE_KEY);
  const res = arr[method](...args);
  if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
    args[0] = /* @__PURE__ */ toRaw(args[0]);
    return arr[method](...args);
  }
  return res;
}
function noTracking(self2, method, args = []) {
  pauseTracking();
  startBatch();
  const res = (/* @__PURE__ */ toRaw(self2))[method].apply(self2, args);
  endBatch();
  resetTracking();
  return res;
}
var isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
var builtInSymbols = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
);
function hasOwnProperty2(key) {
  if (!isSymbol(key)) key = String(key);
  const obj = /* @__PURE__ */ toRaw(this);
  track(obj, "has", key);
  return obj.hasOwnProperty(key);
}
var BaseReactiveHandler = class {
  constructor(_isReadonly = false, _isShallow = false) {
    this._isReadonly = _isReadonly;
    this._isShallow = _isShallow;
  }
  get(target, key, receiver) {
    if (key === "__v_skip") return target["__v_skip"];
    const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return isShallow2;
    } else if (key === "__v_raw") {
      if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) {
        return target;
      }
      return;
    }
    const targetIsArray = isArray(target);
    if (!isReadonly2) {
      let fn;
      if (targetIsArray && (fn = arrayInstrumentations[key])) {
        return fn;
      }
      if (key === "hasOwnProperty") {
        return hasOwnProperty2;
      }
    }
    const res = Reflect.get(
      target,
      key,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
      return res;
    }
    if (!isReadonly2) {
      track(target, "get", key);
    }
    if (isShallow2) {
      return res;
    }
    if (/* @__PURE__ */ isRef(res)) {
      const value = targetIsArray && isIntegerKey(key) ? res : res.value;
      return isReadonly2 && isObject(value) ? /* @__PURE__ */ readonly(value) : value;
    }
    if (isObject(res)) {
      return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
    }
    return res;
  }
};
var MutableReactiveHandler = class extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(false, isShallow2);
  }
  set(target, key, value, receiver) {
    let oldValue = target[key];
    const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
    if (!this._isShallow) {
      const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
      if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
        oldValue = /* @__PURE__ */ toRaw(oldValue);
        value = /* @__PURE__ */ toRaw(value);
      }
      if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
        if (isOldValueReadonly) {
          if (false) {
            warn(
              `Set operation on key "${String(key)}" failed: target is readonly.`,
              target[key]
            );
          }
          return true;
        } else {
          oldValue.value = value;
          return true;
        }
      }
    }
    const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
    const result = Reflect.set(
      target,
      key,
      value,
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (target === /* @__PURE__ */ toRaw(receiver) && result) {
      if (!hadKey) {
        trigger(target, "add", key, value);
      } else if (hasChanged(value, oldValue)) {
        trigger(target, "set", key, value, oldValue);
      }
    }
    return result;
  }
  deleteProperty(target, key) {
    const hadKey = hasOwn(target, key);
    const oldValue = target[key];
    const result = Reflect.deleteProperty(target, key);
    if (result && hadKey) {
      trigger(target, "delete", key, void 0, oldValue);
    }
    return result;
  }
  has(target, key) {
    const result = Reflect.has(target, key);
    if (!isSymbol(key) || !builtInSymbols.has(key)) {
      track(target, "has", key);
    }
    return result;
  }
  ownKeys(target) {
    track(
      target,
      "iterate",
      isArray(target) ? "length" : ITERATE_KEY
    );
    return Reflect.ownKeys(target);
  }
};
var ReadonlyReactiveHandler = class extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(true, isShallow2);
  }
  set(target, key) {
    if (false) {
      warn(
        `Set operation on key "${String(key)}" failed: target is readonly.`,
        target
      );
    }
    return true;
  }
  deleteProperty(target, key) {
    if (false) {
      warn(
        `Delete operation on key "${String(key)}" failed: target is readonly.`,
        target
      );
    }
    return true;
  }
};
var mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
var readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
var shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
var toShallow = (value) => value;
var getProto = (v) => Reflect.getPrototypeOf(v);
function createIterableMethod(method, isReadonly2, isShallow2) {
  return function(...args) {
    const target = this["__v_raw"];
    const rawTarget = /* @__PURE__ */ toRaw(target);
    const targetIsMap = isMap(rawTarget);
    const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
    const isKeyOnly = method === "keys" && targetIsMap;
    const innerIterator = target[method](...args);
    const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
    !isReadonly2 && track(
      rawTarget,
      "iterate",
      isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY
    );
    return extend(
      // inheriting all iterator properties
      Object.create(innerIterator),
      {
        // iterator protocol
        next() {
          const { value, done } = innerIterator.next();
          return done ? { value, done } : {
            value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
            done
          };
        }
      }
    );
  };
}
function createReadonlyMethod(type) {
  return function(...args) {
    if (false) {
      const key = args[0] ? `on key "${args[0]}" ` : ``;
      warn(
        `${capitalize(type)} operation ${key}failed: target is readonly.`,
        /* @__PURE__ */ toRaw(this)
      );
    }
    return type === "delete" ? false : type === "clear" ? void 0 : this;
  };
}
function createInstrumentations(readonly2, shallow) {
  const instrumentations = {
    get(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "get", key);
        }
        track(rawTarget, "get", rawKey);
      }
      const { has } = getProto(rawTarget);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      if (has.call(rawTarget, key)) {
        return wrap(target.get(key));
      } else if (has.call(rawTarget, rawKey)) {
        return wrap(target.get(rawKey));
      } else if (target !== rawTarget) {
        target.get(key);
      }
    },
    get size() {
      const target = this["__v_raw"];
      !readonly2 && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
      return target.size;
    },
    has(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "has", key);
        }
        track(rawTarget, "has", rawKey);
      }
      return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
    },
    forEach(callback, thisArg) {
      const observed = this;
      const target = observed["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      !readonly2 && track(rawTarget, "iterate", ITERATE_KEY);
      return target.forEach((value, key) => {
        return callback.call(thisArg, wrap(value), wrap(key), observed);
      });
    }
  };
  extend(
    instrumentations,
    readonly2 ? {
      add: createReadonlyMethod("add"),
      set: createReadonlyMethod("set"),
      delete: createReadonlyMethod("delete"),
      clear: createReadonlyMethod("clear")
    } : {
      add(value) {
        const target = /* @__PURE__ */ toRaw(this);
        const proto = getProto(target);
        const rawValue = /* @__PURE__ */ toRaw(value);
        const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
        const hadKey = proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue);
        if (!hadKey) {
          target.add(valueToAdd);
          trigger(target, "add", valueToAdd, valueToAdd);
        }
        return this;
      },
      set(key, value) {
        if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
          value = /* @__PURE__ */ toRaw(value);
        }
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        } else if (false) {
          checkIdentityKeys(target, has, key);
        }
        const oldValue = get.call(target, key);
        target.set(key, value);
        if (!hadKey) {
          trigger(target, "add", key, value);
        } else if (hasChanged(value, oldValue)) {
          trigger(target, "set", key, value, oldValue);
        }
        return this;
      },
      delete(key) {
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        } else if (false) {
          checkIdentityKeys(target, has, key);
        }
        const oldValue = get ? get.call(target, key) : void 0;
        const result = target.delete(key);
        if (hadKey) {
          trigger(target, "delete", key, void 0, oldValue);
        }
        return result;
      },
      clear() {
        const target = /* @__PURE__ */ toRaw(this);
        const hadItems = target.size !== 0;
        const oldTarget = false ? isMap(target) ? new Map(target) : new Set(target) : void 0;
        const result = target.clear();
        if (hadItems) {
          trigger(
            target,
            "clear",
            void 0,
            void 0,
            oldTarget
          );
        }
        return result;
      }
    }
  );
  const iteratorMethods = [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ];
  iteratorMethods.forEach((method) => {
    instrumentations[method] = createIterableMethod(method, readonly2, shallow);
  });
  return instrumentations;
}
function createInstrumentationGetter(isReadonly2, shallow) {
  const instrumentations = createInstrumentations(isReadonly2, shallow);
  return (target, key, receiver) => {
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return shallow;
    } else if (key === "__v_raw") {
      return target;
    }
    return Reflect.get(
      hasOwn(instrumentations, key) && key in target ? instrumentations : target,
      key,
      receiver
    );
  };
}
var mutableCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, false)
};
var shallowCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, true)
};
var readonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, false)
};
var reactiveMap = /* @__PURE__ */ new WeakMap();
var shallowReactiveMap = /* @__PURE__ */ new WeakMap();
var readonlyMap = /* @__PURE__ */ new WeakMap();
var shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
function targetTypeMap(rawType) {
  switch (rawType) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function reactive(target) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return target;
  }
  return createReactiveObject(
    target,
    false,
    mutableHandlers,
    mutableCollectionHandlers,
    reactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReactive(target) {
  return createReactiveObject(
    target,
    false,
    shallowReactiveHandlers,
    shallowCollectionHandlers,
    shallowReactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function readonly(target) {
  return createReactiveObject(
    target,
    true,
    readonlyHandlers,
    readonlyCollectionHandlers,
    readonlyMap
  );
}
function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
  if (!isObject(target)) {
    if (false) {
      warn(
        `value cannot be made ${isReadonly2 ? "readonly" : "reactive"}: ${String(
          target
        )}`
      );
    }
    return target;
  }
  if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) {
    return target;
  }
  if (target["__v_skip"] || !Object.isExtensible(target)) {
    return target;
  }
  const existingProxy = proxyMap.get(target);
  if (existingProxy) {
    return existingProxy;
  }
  const targetType = targetTypeMap(toRawType(target));
  if (targetType === 0) {
    return target;
  }
  const proxy = new Proxy(
    target,
    targetType === 2 ? collectionHandlers : baseHandlers
  );
  proxyMap.set(target, proxy);
  return proxy;
}
// @__NO_SIDE_EFFECTS__
function isReactive(value) {
  if (/* @__PURE__ */ isReadonly(value)) {
    return /* @__PURE__ */ isReactive(value["__v_raw"]);
  }
  return !!(value && value["__v_isReactive"]);
}
// @__NO_SIDE_EFFECTS__
function isReadonly(value) {
  return !!(value && value["__v_isReadonly"]);
}
// @__NO_SIDE_EFFECTS__
function isShallow(value) {
  return !!(value && value["__v_isShallow"]);
}
// @__NO_SIDE_EFFECTS__
function isProxy(value) {
  return value ? !!value["__v_raw"] : false;
}
// @__NO_SIDE_EFFECTS__
function toRaw(observed) {
  const raw = observed && observed["__v_raw"];
  return raw ? /* @__PURE__ */ toRaw(raw) : observed;
}
var toReactive = (value) => isObject(value) ? /* @__PURE__ */ reactive(value) : value;
var toReadonly = (value) => isObject(value) ? /* @__PURE__ */ readonly(value) : value;
// @__NO_SIDE_EFFECTS__
function isRef(r) {
  return r ? r["__v_isRef"] === true : false;
}
// @__NO_SIDE_EFFECTS__
function shallowRef(value) {
  return createRef(value, true);
}
function createRef(rawValue, shallow) {
  if (/* @__PURE__ */ isRef(rawValue)) {
    return rawValue;
  }
  return new RefImpl(rawValue, shallow);
}
var RefImpl = class {
  constructor(value, isShallow2) {
    this.dep = new Dep();
    this["__v_isRef"] = true;
    this["__v_isShallow"] = false;
    this._rawValue = isShallow2 ? value : /* @__PURE__ */ toRaw(value);
    this._value = isShallow2 ? value : toReactive(value);
    this["__v_isShallow"] = isShallow2;
  }
  get value() {
    if (false) {
      this.dep.track({
        target: this,
        type: "get",
        key: "value"
      });
    } else {
      this.dep.track();
    }
    return this._value;
  }
  set value(newValue) {
    const oldValue = this._rawValue;
    const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
    newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
    if (hasChanged(newValue, oldValue)) {
      this._rawValue = newValue;
      this._value = useDirectValue ? newValue : toReactive(newValue);
      if (false) {
        this.dep.trigger({
          target: this,
          type: "set",
          key: "value",
          newValue,
          oldValue
        });
      } else {
        this.dep.trigger();
      }
    }
  }
};
var ComputedRefImpl = class {
  constructor(fn, setter, isSSR) {
    this.fn = fn;
    this.setter = setter;
    this._value = void 0;
    this.dep = new Dep(this);
    this.__v_isRef = true;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 16;
    this.globalVersion = globalVersion - 1;
    this.next = void 0;
    this.effect = this;
    this["__v_isReadonly"] = !setter;
    this.isSSR = isSSR;
  }
  /**
   * @internal
   */
  notify() {
    this.flags |= 16;
    if (!(this.flags & 8) && // avoid infinite self recursion
    activeSub !== this) {
      batch(this, true);
      return true;
    } else if (false) ;
  }
  get value() {
    const link = false ? this.dep.track({
      target: this,
      type: "get",
      key: "value"
    }) : this.dep.track();
    refreshComputed(this);
    if (link) {
      link.version = this.dep.version;
    }
    return this._value;
  }
  set value(newValue) {
    if (this.setter) {
      this.setter(newValue);
    } else if (false) {
      warn("Write operation failed: computed value is readonly");
    }
  }
};
// @__NO_SIDE_EFFECTS__
function computed(getterOrOptions, debugOptions, isSSR = false) {
  let getter;
  let setter;
  if (isFunction(getterOrOptions)) {
    getter = getterOrOptions;
  } else {
    getter = getterOrOptions.get;
    setter = getterOrOptions.set;
  }
  const cRef = new ComputedRefImpl(getter, setter, isSSR);
  if (false) {
    cRef.onTrack = debugOptions.onTrack;
    cRef.onTrigger = debugOptions.onTrigger;
  }
  return cRef;
}
var INITIAL_WATCHER_VALUE = {};
var cleanupMap = /* @__PURE__ */ new WeakMap();
var activeWatcher = void 0;
function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
  if (owner) {
    let cleanups = cleanupMap.get(owner);
    if (!cleanups) cleanupMap.set(owner, cleanups = []);
    cleanups.push(cleanupFn);
  } else if (false) {
    warn(
      `onWatcherCleanup() was called when there was no active watcher to associate with.`
    );
  }
}
function watch(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, once, scheduler, augmentJob, call } = options;
  const warnInvalidSource = (s2) => {
    (options.onWarn || warn)(
      `Invalid watch source: `,
      s2,
      `A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.`
    );
  };
  const reactiveGetter = (source2) => {
    if (deep) return source2;
    if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0)
      return traverse(source2, 1);
    return traverse(source2);
  };
  let effect2;
  let getter;
  let cleanup;
  let boundCleanup;
  let forceTrigger = false;
  let isMultiSource = false;
  if (/* @__PURE__ */ isRef(source)) {
    getter = () => source.value;
    forceTrigger = /* @__PURE__ */ isShallow(source);
  } else if (/* @__PURE__ */ isReactive(source)) {
    getter = () => reactiveGetter(source);
    forceTrigger = true;
  } else if (isArray(source)) {
    isMultiSource = true;
    forceTrigger = source.some((s2) => /* @__PURE__ */ isReactive(s2) || /* @__PURE__ */ isShallow(s2));
    getter = () => source.map((s2) => {
      if (/* @__PURE__ */ isRef(s2)) {
        return s2.value;
      } else if (/* @__PURE__ */ isReactive(s2)) {
        return reactiveGetter(s2);
      } else if (isFunction(s2)) {
        return call ? call(s2, 2) : s2();
      } else {
      }
    });
  } else if (isFunction(source)) {
    if (cb) {
      getter = call ? () => call(source, 2) : source;
    } else {
      getter = () => {
        if (cleanup) {
          pauseTracking();
          try {
            cleanup();
          } finally {
            resetTracking();
          }
        }
        const currentEffect = activeWatcher;
        activeWatcher = effect2;
        try {
          return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
        } finally {
          activeWatcher = currentEffect;
        }
      };
    }
  } else {
    getter = NOOP;
  }
  if (cb && deep) {
    const baseGetter = getter;
    const depth = deep === true ? Infinity : deep;
    getter = () => traverse(baseGetter(), depth);
  }
  const scope = getCurrentScope();
  const watchHandle = () => {
    effect2.stop();
    if (scope && scope.active) {
      remove(scope.effects, effect2);
    }
  };
  if (once && cb) {
    const _cb = cb;
    cb = (...args) => {
      try {
        return _cb(...args);
      } finally {
        watchHandle();
      }
    };
  }
  let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
  const job = (immediateFirstRun) => {
    if (!(effect2.flags & 1) || !effect2.dirty && !immediateFirstRun) {
      return;
    }
    if (cb) {
      const newValue = effect2.run();
      if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
        const currentWatcher = activeWatcher;
        pauseTracking();
        try {
          if (cleanup) {
            cleanup();
          }
          activeWatcher = effect2;
          const args = [
            newValue,
            // pass undefined as the old value when it's changed for the first time
            oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
            boundCleanup
          ];
          oldValue = newValue;
          call ? call(cb, 3, args) : (
            // @ts-expect-error
            cb(...args)
          );
        } finally {
          activeWatcher = currentWatcher;
          resetTracking();
        }
      }
    } else {
      effect2.run();
    }
  };
  if (augmentJob) {
    augmentJob(job);
  }
  effect2 = new ReactiveEffect(getter);
  effect2.scheduler = scheduler ? () => scheduler(job, false) : job;
  boundCleanup = (fn) => onWatcherCleanup(fn, false, effect2);
  cleanup = effect2.onStop = () => {
    const cleanups = cleanupMap.get(effect2);
    if (cleanups) {
      if (call) {
        call(cleanups, 4);
      } else {
        for (const cleanup2 of cleanups) cleanup2();
      }
      cleanupMap.delete(effect2);
    }
  };
  if (false) {
    effect2.onTrack = options.onTrack;
    effect2.onTrigger = options.onTrigger;
  }
  if (cb) {
    if (immediate) {
      job(true);
    } else {
      oldValue = effect2.run();
    }
  } else if (scheduler) {
    scheduler(job.bind(null, true), true);
  } else {
    effect2.run();
  }
  watchHandle.pause = effect2.pause.bind(effect2);
  watchHandle.resume = effect2.resume.bind(effect2);
  watchHandle.stop = watchHandle;
  return watchHandle;
}
function traverse(value, depth = Infinity, seen) {
  if (depth <= 0 || !isObject(value) || value["__v_skip"]) {
    return value;
  }
  seen = seen || /* @__PURE__ */ new Map();
  if ((seen.get(value) || 0) >= depth) {
    return value;
  }
  seen.set(value, depth);
  depth--;
  if (/* @__PURE__ */ isRef(value)) {
    traverse(value.value, depth, seen);
  } else if (isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      traverse(value[i], depth, seen);
    }
  } else if (isSet(value) || isMap(value)) {
    value.forEach((v) => {
      traverse(v, depth, seen);
    });
  } else if (isPlainObject(value)) {
    for (const key in value) {
      traverse(value[key], depth, seen);
    }
    for (const key of Object.getOwnPropertySymbols(value)) {
      if (Object.prototype.propertyIsEnumerable.call(value, key)) {
        traverse(value[key], depth, seen);
      }
    }
  }
  return value;
}

// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function callWithErrorHandling(fn, instance, type, args) {
  try {
    return args ? fn(...args) : fn();
  } catch (err2) {
    handleError(err2, instance, type);
  }
}
function callWithAsyncErrorHandling(fn, instance, type, args) {
  if (isFunction(fn)) {
    const res = callWithErrorHandling(fn, instance, type, args);
    if (res && isPromise(res)) {
      res.catch((err2) => {
        handleError(err2, instance, type, void 0, true);
      });
    }
    return res;
  }
  if (isArray(fn)) {
    const values = [];
    for (let i = 0; i < fn.length; i++) {
      values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
    }
    return values;
  } else if (false) {
    warn$1(
      `Invalid value type passed to callWithAsyncErrorHandling(): ${typeof fn}`
    );
  }
}
function handleError(err2, instance, type, throwInDev = true, isAsyncError = false) {
  const contextVNode = instance ? instance.vnode : null;
  const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
  if (instance) {
    let cur = instance.parent;
    const exposedInstance = instance.proxy;
    const errorInfo = false ? ErrorTypeStrings$1[type] : `https://vuejs.org/error-reference/#runtime-${type}`;
    while (cur) {
      const errorCapturedHooks = cur.ec;
      if (errorCapturedHooks && !cur.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!isAsyncError || cur.scope.active)) {
        for (let i = 0; i < errorCapturedHooks.length; i++) {
          if (errorCapturedHooks[i](err2, exposedInstance, errorInfo) === false) {
            return;
          }
        }
      }
      cur = cur.parent;
    }
    if (errorHandler) {
      pauseTracking();
      callWithErrorHandling(errorHandler, null, 10, [
        err2,
        exposedInstance,
        errorInfo
      ]);
      resetTracking();
      return;
    }
  }
  logError(err2, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
}
function logError(err2, type, contextVNode, throwInDev = true, throwInProd = false) {
  if (false) {
    const info = ErrorTypeStrings$1[type];
    if (contextVNode) {
      pushWarningContext(contextVNode);
    }
    warn$1(`Unhandled error${info ? ` during execution of ${info}` : ``}`);
    if (contextVNode) {
      popWarningContext();
    }
    if (throwInDev) {
      throw err2;
    } else {
      console.error(err2);
    }
  } else if (throwInProd) {
    throw err2;
  } else {
    console.error(err2);
  }
}
var queue = [];
var flushIndex = -1;
var pendingPostFlushCbs = [];
var activePostFlushCbs = null;
var postFlushIndex = 0;
var resolvedPromise = /* @__PURE__ */ Promise.resolve();
var currentFlushPromise = null;
function findInsertionIndex(id) {
  let start = flushIndex + 1;
  let end = queue.length;
  while (start < end) {
    const middle = start + end >>> 1;
    const middleJob = queue[middle];
    const middleJobId = getId(middleJob);
    if (middleJobId < id || middleJobId === id && middleJob.flags & 2) {
      start = middle + 1;
    } else {
      end = middle;
    }
  }
  return start;
}
function queueJob(job) {
  if (!(job.flags & 1)) {
    const jobId = getId(job);
    const lastJob = queue[queue.length - 1];
    if (!lastJob || // fast path when the job id is larger than the tail
    !(job.flags & 2) && jobId >= getId(lastJob)) {
      queue.push(job);
    } else {
      queue.splice(findInsertionIndex(jobId), 0, job);
    }
    job.flags |= 1;
    queueFlush();
  }
}
function queueFlush() {
  if (!currentFlushPromise) {
    currentFlushPromise = resolvedPromise.then(flushJobs);
  }
}
function queuePostFlushCb(cb) {
  if (!isArray(cb)) {
    if (activePostFlushCbs && cb.id === -1) {
      activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
    } else if (!(cb.flags & 1)) {
      pendingPostFlushCbs.push(cb);
      cb.flags |= 1;
    }
  } else {
    for (let i = 0; i < cb.length; i++) {
      pendingPostFlushCbs.push(cb[i]);
    }
  }
  queueFlush();
}
function flushPostFlushCbs(seen, skip, minUid = 0) {
  if (pendingPostFlushCbs.length) {
    let cbs = pendingPostFlushCbs;
    let kept = 0;
    if (skip) {
      cbs = [];
      for (let i = 0; i < pendingPostFlushCbs.length; i++) {
        const cb = pendingPostFlushCbs[i];
        if (cb.i !== void 0 ? !cb.i || cb.i.uid < minUid : skip.has(cb)) {
          pendingPostFlushCbs[kept++] = cb;
        } else {
          cbs.push(cb);
        }
      }
    }
    const deduped = [...new Set(cbs)].sort((a, b) => getId(a) - getId(b));
    pendingPostFlushCbs.length = kept;
    if (activePostFlushCbs) {
      for (let i = 0; i < deduped.length; i++) {
        activePostFlushCbs.push(deduped[i]);
      }
      return;
    }
    activePostFlushCbs = deduped;
    if (false) {
      seen = seen || /* @__PURE__ */ new Map();
    }
    for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
      const cb = activePostFlushCbs[postFlushIndex];
      if (false) {
        continue;
      }
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      if (!(cb.flags & 8)) cb();
      cb.flags &= -2;
    }
    activePostFlushCbs = null;
    postFlushIndex = 0;
  }
}
var getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
function flushJobs(seen) {
  if (false) {
    seen = seen || /* @__PURE__ */ new Map();
  }
  const check = false ? (job) => checkRecursiveUpdates(seen, job) : NOOP;
  try {
    for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job && !(job.flags & 8)) {
        if (false) {
          continue;
        }
        if (job.flags & 4) {
          job.flags &= ~1;
        }
        callWithErrorHandling(
          job,
          job.i,
          job.i ? 15 : 14
        );
        if (!(job.flags & 4)) {
          job.flags &= ~1;
        }
      }
    }
  } finally {
    for (; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job) {
        job.flags &= -2;
      }
    }
    flushIndex = -1;
    queue.length = 0;
    flushPostFlushCbs(seen);
    currentFlushPromise = null;
    if (queue.length || pendingPostFlushCbs.length) {
      flushJobs(seen);
    }
  }
}
if (false) {
  getGlobalThis().__VUE_HMR_RUNTIME__ = {
    createRecord: tryWrap(createRecord),
    rerender: tryWrap(rerender),
    reload: tryWrap(reload)
  };
}
var currentRenderingInstance = null;
function inject(key, defaultValue, treatDefaultAsFactory = false) {
  const instance = getCurrentInstance();
  if (instance || currentApp) {
    let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
    if (provides && key in provides) {
      return provides[key];
    } else if (arguments.length > 1) {
      return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
    } else if (false) {
      warn$1(`injection "${String(key)}" not found.`);
    }
  } else if (false) {
    warn$1(`inject() can only be used inside setup() or functional components.`);
  }
}
var ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
var useSSRContext = () => {
  {
    const ctx = inject(ssrContextKey);
    if (!ctx) {
    }
    return ctx;
  }
};
function watch2(source, cb, options) {
  if (false) {
    warn$1(
      `\`watch(fn, options?)\` signature has been moved to a separate API. Use \`watchEffect(fn, options?)\` instead. \`watch\` now only supports \`watch(source, cb, options?) signature.`
    );
  }
  return doWatch(source, cb, options);
}
function doWatch(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, flush, once } = options;
  if (false) {
    if (immediate !== void 0) {
      warn$1(
        `watch() "immediate" option is only respected when using the watch(source, callback, options?) signature.`
      );
    }
    if (deep !== void 0) {
      warn$1(
        `watch() "deep" option is only respected when using the watch(source, callback, options?) signature.`
      );
    }
    if (once !== void 0) {
      warn$1(
        `watch() "once" option is only respected when using the watch(source, callback, options?) signature.`
      );
    }
  }
  const baseWatchOptions = extend({}, options);
  if (false) baseWatchOptions.onWarn = warn$1;
  const runsImmediately = cb && immediate || !cb && flush !== "post";
  let ssrCleanup;
  if (isInSSRComponentSetup) {
    if (flush === "sync") {
      const ctx = useSSRContext();
      ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
    } else if (!runsImmediately) {
      const watchStopHandle = () => {
      };
      watchStopHandle.stop = NOOP;
      watchStopHandle.resume = NOOP;
      watchStopHandle.pause = NOOP;
      return watchStopHandle;
    }
  }
  const instance = currentInstance;
  baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
  let isPre = false;
  if (flush === "post") {
    baseWatchOptions.scheduler = (job) => {
      job.i = instance;
      queuePostRenderEffect(job, instance && instance.suspense);
    };
  } else if (flush !== "sync") {
    isPre = true;
    baseWatchOptions.scheduler = (job, isFirstRun) => {
      if (isFirstRun) {
        job();
      } else {
        queueJob(job);
      }
    };
  }
  baseWatchOptions.augmentJob = (job) => {
    if (cb) {
      job.flags |= 4;
    }
    if (isPre) {
      job.flags |= 2;
      if (instance) {
        job.id = instance.uid;
        job.i = instance;
      }
    }
  };
  const watchHandle = watch(source, cb, baseWatchOptions);
  if (isInSSRComponentSetup) {
    if (ssrCleanup) {
      ssrCleanup.push(watchHandle);
    } else if (runsImmediately) {
      watchHandle();
    }
  }
  return watchHandle;
}
var requestIdleCallback = getGlobalThis().requestIdleCallback || ((cb) => setTimeout(cb, 1));
var cancelIdleCallback = getGlobalThis().cancelIdleCallback || ((id) => clearTimeout(id));
function injectHook(type, hook, target = currentInstance, prepend = false) {
  if (target) {
    const hooks = target[type] || (target[type] = []);
    const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
      pauseTracking();
      const reset = setCurrentInstance(target);
      const res = callWithAsyncErrorHandling(hook, target, type, args);
      reset();
      resetTracking();
      return res;
    });
    if (prepend) {
      hooks.unshift(wrappedHook);
    } else {
      hooks.push(wrappedHook);
    }
    return wrappedHook;
  } else if (false) {
    const apiName = toHandlerKey(ErrorTypeStrings$1[type].replace(/ hook$/, ""));
    warn$1(
      `${apiName} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`
    );
  }
}
var createHook = (lifecycle) => (hook, target = currentInstance) => {
  if (!isInSSRComponentSetup || lifecycle === "sp") {
    injectHook(lifecycle, (...args) => hook(...args), target);
  }
};
var onBeforeMount = createHook("bm");
var onMounted = createHook("m");
var onBeforeUpdate = createHook(
  "bu"
);
var onUpdated = createHook("u");
var onBeforeUnmount = createHook(
  "bum"
);
var onUnmounted = createHook("um");
var onServerPrefetch = createHook(
  "sp"
);
var onRenderTriggered = createHook("rtg");
var onRenderTracked = createHook("rtc");
if (false) {
  PublicInstanceProxyHandlers.ownKeys = (target) => {
    warn$1(
      `Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead.`
    );
    return Reflect.ownKeys(target);
  };
}
var currentApp = null;
var queuePostRenderEffect = queueEffectWithSuspense;
function queueEffectWithSuspense(fn, suspense) {
  if (suspense && suspense.pendingBranch) {
    if (isArray(fn)) {
      suspense.effects.push(...fn);
    } else {
      suspense.effects.push(fn);
    }
  } else {
    queuePostFlushCb(fn);
  }
}
var currentInstance = null;
var getCurrentInstance = () => currentInstance || currentRenderingInstance;
var internalSetCurrentInstance;
var setInSSRSetupState;
{
  const g = getGlobalThis();
  const registerGlobalSetter = (key, setter) => {
    let setters;
    if (!(setters = g[key])) setters = g[key] = [];
    setters.push(setter);
    return (v) => {
      if (setters.length > 1) setters.forEach((set) => set(v));
      else setters[0](v);
    };
  };
  internalSetCurrentInstance = registerGlobalSetter(
    `__VUE_INSTANCE_SETTERS__`,
    (v) => currentInstance = v
  );
  setInSSRSetupState = registerGlobalSetter(
    `__VUE_SSR_SETTERS__`,
    (v) => isInSSRComponentSetup = v
  );
}
var setCurrentInstance = (instance) => {
  const prev = currentInstance;
  internalSetCurrentInstance(instance);
  instance.scope.on();
  return () => {
    instance.scope.off();
    internalSetCurrentInstance(prev);
  };
};
var isInSSRComponentSetup = false;
var computed2 = (getterOrOptions, debugOptions) => {
  const c = computed(getterOrOptions, debugOptions, isInSSRComponentSetup);
  if (false) {
    const i = getCurrentInstance();
    if (i && i.appContext.config.warnRecursiveComputed) {
      c._warnRecursive = true;
    }
  }
  return c;
};

// node_modules/vue/dist/vue.runtime.esm-bundler.js
if (false) {
  initDev();
}

// node_modules/@vueuse/shared/dist/index.js
// @__NO_SIDE_EFFECTS__
function createGlobalState(stateFactory) {
  let initialized = false;
  let state;
  const scope = effectScope(true);
  return (...args) => {
    if (!initialized) {
      state = scope.run(() => stateFactory(...args));
      initialized = true;
    }
    return state;
  };
}
var isWorker = typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;

// core/stubs/IPC.ts
var bus = new EventTarget();
var Host = {
  logs: shallowRef(""),
  version: shallowRef("0.1.0"),
  updateInfo: shallowRef({ state: "initial" }),
  async init() {
  },
  selfDispatch(event) {
    bus.dispatchEvent(new CustomEvent(event.name, { detail: event.payload }));
  },
  sendEvent(_event) {
  },
  onEvent(name, cb) {
    const c = new AbortController();
    bus.addEventListener(name, (e) => cb(e.detail), { signal: c.signal });
    return c;
  },
  async getConfig() {
    return null;
  },
  proxy: async (url, init2) => globalThis.__ee2proxy(url, init2),
  get isElectron() {
    return false;
  }
};

// core/ee2/web/background/TradeData.ts
var RETRY_INTERVAL_MS = 30 * 60 * 1e3;
var UPDATE_INTERVAL_MS = 2 * 60 * 60 * 1e3;
var INTEREST_SPAN_MS = 60 * 60 * 1e3;
var useTradeData = createGlobalState(() => {
  let lastUpdateTime = 0;
  let downloadController;
  let lastInterestTime = 0;
  const isLoading = shallowRef(false);
  const error = shallowRef(null);
  const itemData = shallowRef(/* @__PURE__ */ new Set([]));
  const statDataSet = shallowRef(/* @__PURE__ */ new Set([]));
  const statData = shallowRef(
    /* @__PURE__ */ new Map()
  );
  async function loadStatData() {
    if (!downloadController) {
      throw new Error("download controller not initialized");
    }
    const response = await Host.proxy(
      // don't use `getTradeEndpoint` since we want ref items, not translated
      `www.pathofexile.com/api/trade2/data/stats`,
      {
        signal: downloadController.signal
      }
    );
    const resText = await response.text();
    const tradeStatsProcessingTime = performance.now();
    const rawStatsData = JSON.parse(resText);
    const outStatData = /* @__PURE__ */ new Map();
    const statDataSet2 = /* @__PURE__ */ new Set();
    for (const { id: modType, entries } of rawStatsData.result) {
      for (const { id: statId, text: matcher } of entries) {
        let modMap = outStatData.get(matcher);
        if (!modMap) {
          modMap = {};
          outStatData.set(matcher, modMap);
        }
        let statIds = modMap[modType];
        if (!statIds) {
          statIds = [];
          modMap[modType] = statIds;
        }
        statDataSet2.add(statId);
        statIds.push(statId);
      }
    }
    performance.measure("loadStatData", {
      start: tradeStatsProcessingTime,
      end: performance.now()
    });
    return [outStatData, statDataSet2];
  }
  async function loadItemData() {
    if (!downloadController) {
      throw new Error("download controller not initialized");
    }
    const response = await Host.proxy(
      // don't use `getTradeEndpoint` since we want ref items, not translated
      `www.pathofexile.com/api/trade2/data/items`,
      {
        signal: downloadController.signal
      }
    );
    const resText = await response.text();
    const tradeItemsProcessingTime = performance.now();
    const rawItemData = JSON.parse(resText);
    const outItemData = /* @__PURE__ */ new Set();
    for (const category of rawItemData.result) {
      for (const { type, text } of category.entries) {
        if (type) {
          outItemData.add(type);
        }
        if (text) {
          outItemData.add(text);
        }
      }
    }
    performance.measure("loadItemData", {
      start: tradeItemsProcessingTime,
      end: performance.now()
    });
    return outItemData;
  }
  async function load(force = false) {
    if (!force && // don't update more that this frequently
    (Date.now() - lastUpdateTime < UPDATE_INTERVAL_MS || // don't update if user hasn't needed them recently
    Date.now() - lastInterestTime > INTEREST_SPAN_MS))
      return;
    if (downloadController) downloadController.abort();
    let foundItems = 0;
    let foundStats = 0;
    try {
      performance.mark("trade-data-load-start");
      isLoading.value = true;
      error.value = null;
      downloadController = new AbortController();
      const [outItemData, outStatTuple] = await Promise.all([
        loadItemData(),
        loadStatData()
      ]);
      foundItems = outItemData.size - itemData.value.size;
      foundStats = outStatTuple[1].size - statDataSet.value.size;
      if (foundItems > 0 && foundStats > 0) {
        itemData.value = outItemData;
        statData.value = outStatTuple[0];
        statDataSet.value = outStatTuple[1];
      }
      lastUpdateTime = Date.now();
    } catch (e) {
      console.warn(e);
      error.value = e.message;
    } finally {
      isLoading.value = false;
    }
    performance.mark("trade-data-load-end");
    return {
      foundItems,
      foundStats
    };
  }
  function expressInterest() {
    lastInterestTime = Date.now();
  }
  setInterval(() => {
    load();
  }, RETRY_INTERVAL_MS);
  return {
    isLoading,
    error,
    expressInterest,
    tradeItemData: readonly(itemData),
    tradeStatData: readonly(statData),
    tradeStatDataSet: readonly(statDataSet),
    load
  };
});

// core/ee2/parser/meta.ts
var ItemCategory = /* @__PURE__ */ ((ItemCategory2) => {
  ItemCategory2["Unknown"] = "Unknown";
  ItemCategory2["Map"] = "Map";
  ItemCategory2["CapturedBeast"] = "Captured Beast";
  ItemCategory2["MetamorphSample"] = "Metamorph Sample";
  ItemCategory2["Helmet"] = "Helmet";
  ItemCategory2["BodyArmour"] = "Body Armour";
  ItemCategory2["Gloves"] = "Gloves";
  ItemCategory2["Boots"] = "Boots";
  ItemCategory2["Shield"] = "Shield";
  ItemCategory2["Amulet"] = "Amulet";
  ItemCategory2["Belt"] = "Belt";
  ItemCategory2["Ring"] = "Ring";
  ItemCategory2["Flask"] = "Flask";
  ItemCategory2["AbyssJewel"] = "Abyss Jewel";
  ItemCategory2["Jewel"] = "Jewel";
  ItemCategory2["Quiver"] = "Quiver";
  ItemCategory2["Claw"] = "Claw";
  ItemCategory2["Bow"] = "Bow";
  ItemCategory2["Sceptre"] = "Sceptre";
  ItemCategory2["Wand"] = "Wand";
  ItemCategory2["FishingRod"] = "Fishing Rod";
  ItemCategory2["Staff"] = "Staff";
  ItemCategory2["Warstaff"] = "Warstaff";
  ItemCategory2["Dagger"] = "Dagger";
  ItemCategory2["RuneDagger"] = "Rune Dagger";
  ItemCategory2["OneHandedAxe"] = "One Hand Axe";
  ItemCategory2["TwoHandedAxe"] = "Two Hand Axe";
  ItemCategory2["OneHandedMace"] = "One Hand Mace";
  ItemCategory2["TwoHandedMace"] = "Two Hand Mace";
  ItemCategory2["OneHandedSword"] = "One Hand Sword";
  ItemCategory2["TwoHandedSword"] = "Two Hand Sword";
  ItemCategory2["ClusterJewel"] = "Cluster Jewel";
  ItemCategory2["HeistBlueprint"] = "Heist Blueprint";
  ItemCategory2["HeistContract"] = "Heist Contract";
  ItemCategory2["HeistTool"] = "Heist Tool";
  ItemCategory2["HeistBrooch"] = "Heist Brooch";
  ItemCategory2["HeistGear"] = "Heist Gear";
  ItemCategory2["HeistCloak"] = "Heist Cloak";
  ItemCategory2["Trinket"] = "Trinket";
  ItemCategory2["Invitation"] = "Invitation";
  ItemCategory2["Gem"] = "Gem";
  ItemCategory2["Currency"] = "Currency";
  ItemCategory2["DivinationCard"] = "Divination Card";
  ItemCategory2["Voidstone"] = "Voidstone";
  ItemCategory2["Sentinel"] = "Sentinel";
  ItemCategory2["MemoryLine"] = "Memory Line";
  ItemCategory2["SanctumRelic"] = "Sanctum Relic";
  ItemCategory2["Tincture"] = "Tincture";
  ItemCategory2["Charm"] = "Charm";
  ItemCategory2["Crossbow"] = "Crossbow";
  ItemCategory2["SkillGem"] = "Skill Gem";
  ItemCategory2["SupportGem"] = "Support Gem";
  ItemCategory2["MetaGem"] = "Meta Gem";
  ItemCategory2["UncutGem"] = "UncutSkillGem";
  ItemCategory2["Focus"] = "Focus";
  ItemCategory2["Waystone"] = "Waystone";
  ItemCategory2["Relic"] = "Relic";
  ItemCategory2["Tablet"] = "TowerAugment";
  ItemCategory2["Spear"] = "Spear";
  ItemCategory2["Flail"] = "Flail";
  ItemCategory2["Buckler"] = "Buckler";
  ItemCategory2["MapFragment"] = "MapFragment";
  ItemCategory2["Talisman"] = "Talisman";
  ItemCategory2["Augment"] = "Augment";
  ItemCategory2["Wombgift"] = "BrequelFruit";
  return ItemCategory2;
})(ItemCategory || {});
var WEAPON_ONE_HANDED_MELEE = /* @__PURE__ */ new Set([
  "One Hand Axe" /* OneHandedAxe */,
  "One Hand Mace" /* OneHandedMace */,
  "One Hand Sword" /* OneHandedSword */,
  "Claw" /* Claw */,
  "Dagger" /* Dagger */,
  "Rune Dagger" /* RuneDagger */,
  "Spear" /* Spear */,
  "Flail" /* Flail */
]);
var WEAPON_ONE_HANDED = /* @__PURE__ */ new Set([
  "Sceptre" /* Sceptre */,
  "Wand" /* Wand */,
  ...WEAPON_ONE_HANDED_MELEE
]);
var WEAPON_TWO_HANDED_MELEE = /* @__PURE__ */ new Set([
  "Two Hand Axe" /* TwoHandedAxe */,
  "Two Hand Mace" /* TwoHandedMace */,
  "Two Hand Sword" /* TwoHandedSword */,
  "Warstaff" /* Warstaff */,
  "Talisman" /* Talisman */
]);
var MARTIAL_WEAPON = /* @__PURE__ */ new Set([
  "Bow" /* Bow */,
  "Crossbow" /* Crossbow */,
  ...WEAPON_ONE_HANDED_MELEE,
  ...WEAPON_TWO_HANDED_MELEE
]);
var WEAPON = /* @__PURE__ */ new Set([
  "Staff" /* Staff */,
  "Fishing Rod" /* FishingRod */,
  ...WEAPON_ONE_HANDED,
  ...MARTIAL_WEAPON
]);
var ARMOUR = /* @__PURE__ */ new Set([
  "Body Armour" /* BodyArmour */,
  "Boots" /* Boots */,
  "Gloves" /* Gloves */,
  "Helmet" /* Helmet */,
  "Shield" /* Shield */,
  "Focus" /* Focus */,
  "Buckler" /* Buckler */
]);
var GRANTS_REAL_SKILL = /* @__PURE__ */ new Set([
  "Staff" /* Staff */,
  "Wand" /* Wand */,
  "Sceptre" /* Sceptre */
]);
var GRANTS_SKILL = /* @__PURE__ */ new Set([
  ...GRANTS_REAL_SKILL,
  "Spear" /* Spear */,
  "Shield" /* Shield */,
  "Buckler" /* Buckler */
]);
var GEM = /* @__PURE__ */ new Set([
  "Gem" /* Gem */,
  "Meta Gem" /* MetaGem */,
  "Support Gem" /* SupportGem */
  // ItemCategory.UncutGem,
]);

// core/ee2/parser/ParsedItem.ts
var ItemRarity = /* @__PURE__ */ ((ItemRarity2) => {
  ItemRarity2["Normal"] = "Normal";
  ItemRarity2["Magic"] = "Magic";
  ItemRarity2["Rare"] = "Rare";
  ItemRarity2["Unique"] = "Unique";
  return ItemRarity2;
})(ItemRarity || {});
function itemIsModifiable(item) {
  return item.info.craftable && !item.isCorrupted && !item.isMirrored && !item.isSanctified;
}

// core/ee2/assets/data/interfaces.ts
var StatBetter = /* @__PURE__ */ ((StatBetter2) => {
  StatBetter2[StatBetter2["NegativeRoll"] = -1] = "NegativeRoll";
  StatBetter2[StatBetter2["PositiveRoll"] = 1] = "PositiveRoll";
  StatBetter2[StatBetter2["NotComparable"] = 0] = "NotComparable";
  return StatBetter2;
})(StatBetter || {});

// core/ee2/assets/data/index.ts
var ITEM_DROP;
var CLIENT_STRINGS;
var CLIENT_STRINGS_REF;
var APP_PATRONS;
var AUGMENT_DATA_BY_AUGMENT;
var AUGMENT_DATA_BY_TRADE_ID;
var HIGH_VALUE_AUGMENTS_HARDCODED = /* @__PURE__ */ new Set([]);
var GROUPED_AUGMENTS = {
  Rune: {
    Lesser: [],
    Normal: [],
    Greater: [],
    Perfect: [],
    Other: []
  },
  Legacy: [],
  SoulCore: {
    Normal: [],
    Special: []
  },
  Idol: [],
  Other: []
};
var CATALYST_TYPES = {
  Normal: [],
  Refined: []
};
var CATALYST_TO_TAG = {};
var TAG_TO_CATALYST = {};
var ITEM_BY_TRANSLATED = () => void 0;
var ITEM_BY_REF = () => void 0;
var ITEMS_ITERATOR = function* () {
};
var GEM_NS_NAMES = function* () {
};
var UNIQUE_NS_NAMES = function* () {
};
var ITEM_NS_NAMES = function* () {
};
var TRADE_TAG_TO_REF = /* @__PURE__ */ new Map();
var STAT_BY_MATCH_STR = () => void 0;
var STAT_BY_REF = () => void 0;
var STATS_ITERATOR = function* () {
};
var TRADE_ITEM_BY_REF = () => void 0;
var TRADE_STAT_BY_STAT_ID = () => false;
var TRADE_STAT_BY_MATCH_STR = () => void 0;
function dataBinarySearch(data, value, rowOffset, rowSize) {
  let left = 0;
  let right = data.length / rowSize - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const midValue = data[mid * rowSize + rowOffset];
    if (midValue < value) {
      left = mid + 1;
    } else if (midValue > value) {
      right = mid - 1;
    } else {
      return mid;
    }
  }
  return -1;
}
function ndjsonFindLines(ndjson) {
  return function* (searchString, andIncludes = []) {
    let start = 0;
    while (start !== ndjson.length) {
      const matchPos = ndjson.indexOf(searchString, start);
      if (matchPos === -1) break;
      start = ndjson.lastIndexOf("\n", matchPos) + 1;
      const end = ndjson.indexOf("\n", matchPos);
      const jsonLine = ndjson.slice(start, end);
      if (andIncludes.every((str) => jsonLine.includes(str))) {
        yield JSON.parse(jsonLine);
      }
      start = end + 1;
    }
  };
}
function itemNamesFromLines(items) {
  let cached = "";
  return function* () {
    if (!cached.length) {
      for (const item of items) {
        cached += item.name + "\n";
      }
    }
    let start = 0;
    while (start !== cached.length) {
      const end = cached.indexOf("\n", start);
      yield cached.slice(start, end);
      start = end + 1;
    }
  };
}
async function loadItems(language) {
  const ndjson = await (await fetch(`${"/"}data/${language}/items.ndjson`)).text();
  const INDEX_WIDTH = 2;
  const indexNames = new Uint32Array(
    await (await fetch(
      `${"/"}data/${language}/items-name.index.bin`
    )).arrayBuffer()
  );
  const indexRefNames = new Uint32Array(
    await (await fetch(
      `${"/"}data/${language}/items-ref.index.bin`
    )).arrayBuffer()
  );
  function commonFind(index, prop) {
    return function(ns, name) {
      let start = dataBinarySearch(
        index,
        Number(fnv1a(`${ns}::${name}`, { size: 32 })),
        0,
        INDEX_WIDTH
      );
      if (start === -1) return void 0;
      start = index[start * INDEX_WIDTH + 1];
      const out = [];
      while (start !== ndjson.length) {
        const end = ndjson.indexOf("\n", start);
        const record = JSON.parse(ndjson.slice(start, end));
        if (record.namespace === ns && record[prop] === name) {
          out.push(record);
          if (!record.disc && !record.unique) break;
        } else {
          break;
        }
        start = end + 1;
      }
      return out;
    };
  }
  ITEM_BY_TRANSLATED = commonFind(indexNames, "name");
  ITEM_BY_REF = commonFind(indexRefNames, "refName");
  ITEMS_ITERATOR = ndjsonFindLines(ndjson);
  GEM_NS_NAMES = itemNamesFromLines(ITEMS_ITERATOR('": "GEM"'));
  UNIQUE_NS_NAMES = itemNamesFromLines(ITEMS_ITERATOR('": "UNIQUE"'));
  ITEM_NS_NAMES = itemNamesFromLines(ITEMS_ITERATOR('": "ITEM"'));
  TRADE_TAG_TO_REF = /* @__PURE__ */ new Map();
  for (const item of ITEMS_ITERATOR('"tradeTag":')) {
    TRADE_TAG_TO_REF.set(item.tradeTag, item.refName);
  }
}
async function loadStats(language) {
  const ndjson = await (await fetch(`${"/"}data/${language}/stats.ndjson`)).text();
  const INDEX_WIDTH = 2;
  const indexRef = new Uint32Array(
    await (await fetch(
      `${"/"}data/${language}/stats-ref.index.bin`
    )).arrayBuffer()
  );
  const indexMatcher = new Uint32Array(
    await (await fetch(
      `${"/"}data/${language}/stats-matcher.index.bin`
    )).arrayBuffer()
  );
  STAT_BY_REF = function(ref2) {
    let start = dataBinarySearch(
      indexRef,
      Number(fnv1a(ref2, { size: 32 })),
      0,
      INDEX_WIDTH
    );
    if (start === -1) return void 0;
    start = indexRef[start * INDEX_WIDTH + 1];
    const end = ndjson.indexOf("\n", start);
    return JSON.parse(ndjson.slice(start, end));
  };
  STAT_BY_MATCH_STR = function(matchStr) {
    let start = dataBinarySearch(
      indexMatcher,
      Number(fnv1a(matchStr, { size: 32 })),
      0,
      INDEX_WIDTH
    );
    if (start === -1) return void 0;
    start = indexMatcher[start * INDEX_WIDTH + 1];
    const end = ndjson.indexOf("\n", start);
    const stat2 = JSON.parse(ndjson.slice(start, end));
    const matcher = stat2.matchers.find(
      (m) => m.string === matchStr || m.advanced === matchStr
    );
    if (!matcher) {
      return void 0;
    }
    return { stat: stat2, matcher };
  };
  STATS_ITERATOR = ndjsonFindLines(ndjson);
}
var DELAYED_STAT_VALIDATION = /* @__PURE__ */ new Set();
function stat(text) {
  DELAYED_STAT_VALIDATION.add(text);
  return text;
}
async function init(lang) {
  CLIENT_STRINGS_REF = await loadClientStrings("en");
  ITEM_DROP = await (await fetch(`${"/"}data/item-drop.json`)).json();
  APP_PATRONS = await (await fetch(`${"/"}data/patrons.json`)).json();
  await loadForLang(lang);
  let failed = false;
  const missing = [];
  for (const text of DELAYED_STAT_VALIDATION) {
    if (STAT_BY_REF(text) == null) {
      missing.push(text);
      failed = true;
    }
  }
  if (failed) {
    console.log(
      "Cannot find stat" + (missing.length > 1 ? "s" : "") + missing.join("\n")
    );
  }
  DELAYED_STAT_VALIDATION.clear();
}
async function loadForLang(lang) {
  CLIENT_STRINGS = await loadClientStrings(lang);
  await loadItems(lang);
  await loadStats(lang);
  loadUltraLateItems();
  await loadTradeData();
}
function loadUltraLateItems() {
  const a = Array.from(ITEMS_ITERATOR('"craftable": {"category": "SoulCore"}'));
  const b = a.filter((r) => r.augment && r.augment.some((s2) => s2.tradeId));
  const augmentList = b.map((r) => ({
    ...r,
    augment: r.augment.filter((s2) => s2.tradeId)
  }));
  AUGMENT_DATA_BY_AUGMENT = augmentsToLookup(augmentList);
  AUGMENT_DATA_BY_TRADE_ID = augmentsToLookupTradeId(augmentList);
  GROUPED_AUGMENTS = groupAugments(augmentList);
  const normalCatalysts = Array.from(ITEMS_ITERATOR('"tags": ["catalyst"'));
  const refinedCatalysts = Array.from(
    ITEMS_ITERATOR('"tags": ["jewel_catalyst"')
  );
  CATALYST_TYPES = {
    Normal: normalCatalysts,
    Refined: refinedCatalysts
  };
  CATALYST_TO_TAG = {
    life_catalyst: [CLIENT_STRINGS.LIFE_TAG],
    mana_catalyst: [CLIENT_STRINGS.MANA_TAG],
    defences_catalyst: [
      CLIENT_STRINGS.ARMOUR_TAG,
      CLIENT_STRINGS.EVASION_TAG,
      CLIENT_STRINGS.ENERGY_SHIELD_TAG
    ],
    physical_catalyst: [CLIENT_STRINGS.PHYSICAL_TAG],
    fire_catalyst: [CLIENT_STRINGS.FIRE_TAG],
    cold_catalyst: [CLIENT_STRINGS.COLD_TAG],
    lightning_catalyst: [CLIENT_STRINGS.LIGHTNING_TAG],
    chaos_catalyst: [CLIENT_STRINGS.CHAOS_TAG],
    attack_catalyst: [CLIENT_STRINGS.ATTACK_TAG],
    caster_catalyst: [CLIENT_STRINGS.CASTER_TAG],
    speed_catalyst: [CLIENT_STRINGS.SPEED_TAG],
    attribute_catalyst: [CLIENT_STRINGS.ATTRIBUTE_TAG],
    minion_catalyst: [CLIENT_STRINGS.MINION_TAG]
  };
  TAG_TO_CATALYST = {
    [CLIENT_STRINGS.LIFE_TAG]: "life_catalyst",
    [CLIENT_STRINGS.MANA_TAG]: "mana_catalyst",
    [CLIENT_STRINGS.ARMOUR_TAG]: "defences_catalyst",
    [CLIENT_STRINGS.EVASION_TAG]: "defences_catalyst",
    [CLIENT_STRINGS.ENERGY_SHIELD_TAG]: "defences_catalyst",
    [CLIENT_STRINGS.PHYSICAL_TAG]: "physical_catalyst",
    [CLIENT_STRINGS.FIRE_TAG]: "fire_catalyst",
    [CLIENT_STRINGS.COLD_TAG]: "cold_catalyst",
    [CLIENT_STRINGS.LIGHTNING_TAG]: "lightning_catalyst",
    [CLIENT_STRINGS.CHAOS_TAG]: "chaos_catalyst",
    [CLIENT_STRINGS.ATTACK_TAG]: "attack_catalyst",
    [CLIENT_STRINGS.CASTER_TAG]: "caster_catalyst",
    [CLIENT_STRINGS.SPEED_TAG]: "speed_catalyst",
    [CLIENT_STRINGS.ATTRIBUTE_TAG]: "attribute_catalyst",
    [CLIENT_STRINGS.MINION_TAG]: "minion_catalyst"
  };
}
function augmentsToLookup(augmentList) {
  const augmentDataByAugment = {};
  for (const augment of augmentList) {
    if (!augment.augment) continue;
    for (const augmentStat of augment.augment) {
      const { categories, string: text, values, tradeId } = augmentStat;
      if (!tradeId) continue;
      if (!augmentDataByAugment[augment.refName]) {
        augmentDataByAugment[augment.refName] = [];
      }
      augmentDataByAugment[augment.refName].push({
        augment: augment.name,
        refName: augment.refName,
        baseStat: text,
        values,
        id: tradeId[0],
        categories,
        icon: augment.icon
      });
    }
  }
  return augmentDataByAugment;
}
function augmentsToLookupTradeId(augmentList) {
  const augmentDataByAugment = {};
  for (const augment of augmentList) {
    if (!augment.augment) continue;
    for (const augmentStat of augment.augment) {
      const { categories, string: text, values, tradeId } = augmentStat;
      if (!tradeId) continue;
      if (!augmentDataByAugment[tradeId[0]]) {
        augmentDataByAugment[tradeId[0]] = [];
      }
      augmentDataByAugment[tradeId[0]].push({
        refName: augment.refName,
        augment: augment.name,
        baseStat: text,
        values,
        id: tradeId[0],
        categories,
        icon: augment.icon
      });
    }
  }
  return augmentDataByAugment;
}
function groupAugments(augmentList) {
  const grouped = {
    Rune: {
      Lesser: [],
      Normal: [],
      Greater: [],
      Perfect: [],
      Other: []
    },
    Legacy: [],
    SoulCore: {
      Normal: [],
      Special: []
    },
    Idol: [],
    Other: []
  };
  const normalRunes = new Set(
    augmentList.map((a) => a.refName).filter((ref2) => {
      if (!ref2.includes("Rune")) return false;
      if (ref2.startsWith("Greater") || ref2.startsWith("Perfect") || ref2.startsWith("Lesser")) {
        return false;
      }
      const split = ref2.split(" ");
      return split.length === 2 && split[1] === "Rune";
    })
  );
  for (const augment of augmentList) {
    const ref2 = augment.refName;
    if (ref2.includes("Rune")) {
      const split = ref2.split(" ");
      const notFirst = split.slice(1).join(" ");
      if (normalRunes.has(notFirst) || normalRunes.has(ref2)) {
        if (ref2.startsWith("Greater")) {
          grouped.Rune.Greater.push(augment);
        } else if (ref2.startsWith("Perfect")) {
          grouped.Rune.Perfect.push(augment);
        } else if (ref2.startsWith("Lesser")) {
          grouped.Rune.Lesser.push(augment);
        } else {
          grouped.Rune.Normal.push(augment);
        }
      } else {
        grouped.Rune.Other.push(augment);
      }
    } else if (ref2.startsWith("Legacy")) {
      grouped.Legacy.push(augment);
    } else if (ref2.includes("Soul Core")) {
      if (ref2.startsWith("Soul Core")) {
        grouped.SoulCore.Normal.push(augment);
      } else {
        grouped.SoulCore.Special.push(augment);
      }
    } else if (ref2.includes("Thesis")) {
      grouped.SoulCore.Special.push(augment);
    } else if (ref2.includes("Idol")) {
      grouped.Idol.push(augment);
    } else {
      grouped.Other.push(augment);
    }
  }
  return grouped;
}
async function loadTradeData() {
  const trade = useTradeData();
  await trade.load(true);
  if (trade.error.value) {
    console.error("Failed to load trade data:", trade.error.value);
    return;
  }
  TRADE_ITEM_BY_REF = function(itemQuery, forceCraftable) {
    trade.expressInterest();
    const items = trade.tradeItemData.value;
    let base;
    const { baseType, name, rarity, category } = itemQuery;
    if (category && GEM.has(category)) {
      if (name && items.has(name)) {
        base = {
          name,
          refName: name,
          namespace: "GEM",
          icon: "%NOT_FOUND%",
          tags: [],
          gem: {}
        };
      }
    } else if (rarity === "Unique" /* Unique */) {
      if (name && items.has(`${name} ${baseType}`)) {
        base = {
          name,
          refName: name,
          namespace: "UNIQUE",
          icon: "%NOT_FOUND%",
          tags: [],
          unique: {
            base: baseType
          }
        };
      }
    } else if (!baseType) {
      if (name && items.has(name)) {
        const craftable = category ? { category } : forceCraftable ? { category: name } : void 0;
        base = {
          name,
          refName: name,
          namespace: "ITEM",
          icon: "%NOT_FOUND%",
          tags: [],
          craftable
        };
      }
    } else {
      if (items.has(baseType)) {
        base = {
          name: baseType,
          refName: baseType,
          namespace: "ITEM",
          icon: "%NOT_FOUND%",
          tags: [],
          craftable: { category: "Unknown" /* Unknown */ }
        };
      }
    }
    return base ? [base] : void 0;
  };
  TRADE_STAT_BY_STAT_ID = function(tradeId) {
    trade.expressInterest();
    return trade.tradeStatDataSet.value.has(tradeId);
  };
  TRADE_STAT_BY_MATCH_STR = function(name) {
    trade.expressInterest();
    const statData = trade.tradeStatData.value;
    const stat2 = statData.get(name);
    if (!stat2) return;
    return stat2;
  };
}
var __testExports = {
  augmentsToLookup
};

// node_modules/neverthrow/dist/index.es.js
var defaultErrorConfig = {
  withStackTrace: false
};
var createNeverThrowError = (message, result, config = defaultErrorConfig) => {
  const data = result.isOk() ? { type: "Ok", value: result.value } : { type: "Err", value: result.error };
  const maybeStack = config.withStackTrace ? new Error().stack : void 0;
  return {
    data,
    message,
    stack: maybeStack
  };
};
function __awaiter(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
}
function __values(o) {
  var s2 = typeof Symbol === "function" && Symbol.iterator, m = s2 && o[s2], i = 0;
  if (m) return m.call(o);
  if (o && typeof o.length === "number") return {
    next: function() {
      if (o && i >= o.length) o = void 0;
      return { value: o && o[i++], done: !o };
    }
  };
  throw new TypeError(s2 ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function __await(v) {
  return this instanceof __await ? (this.v = v, this) : new __await(v);
}
function __asyncGenerator(thisArg, _arguments, generator) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var g = generator.apply(thisArg, _arguments || []), i, q = [];
  return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
    return this;
  }, i;
  function awaitReturn(f) {
    return function(v) {
      return Promise.resolve(v).then(f, reject);
    };
  }
  function verb(n2, f) {
    if (g[n2]) {
      i[n2] = function(v) {
        return new Promise(function(a, b) {
          q.push([n2, v, a, b]) > 1 || resume(n2, v);
        });
      };
      if (f) i[n2] = f(i[n2]);
    }
  }
  function resume(n2, v) {
    try {
      step(g[n2](v));
    } catch (e) {
      settle(q[0][3], e);
    }
  }
  function step(r) {
    r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
  }
  function fulfill(value) {
    resume("next", value);
  }
  function reject(value) {
    resume("throw", value);
  }
  function settle(f, v) {
    if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
  }
}
function __asyncDelegator(o) {
  var i, p;
  return i = {}, verb("next"), verb("throw", function(e) {
    throw e;
  }), verb("return"), i[Symbol.iterator] = function() {
    return this;
  }, i;
  function verb(n2, f) {
    i[n2] = o[n2] ? function(v) {
      return (p = !p) ? { value: __await(o[n2](v)), done: false } : f ? f(v) : v;
    } : f;
  }
}
function __asyncValues(o) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var m = o[Symbol.asyncIterator], i;
  return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
    return this;
  }, i);
  function verb(n2) {
    i[n2] = o[n2] && function(v) {
      return new Promise(function(resolve, reject) {
        v = o[n2](v), settle(resolve, reject, v.done, v.value);
      });
    };
  }
  function settle(resolve, reject, d, v) {
    Promise.resolve(v).then(function(v2) {
      resolve({ value: v2, done: d });
    }, reject);
  }
}
var ResultAsync = class _ResultAsync {
  constructor(res) {
    this._promise = res;
  }
  static fromSafePromise(promise) {
    const newPromise = promise.then((value) => new Ok(value));
    return new _ResultAsync(newPromise);
  }
  static fromPromise(promise, errorFn) {
    const newPromise = promise.then((value) => new Ok(value)).catch((e) => new Err(errorFn(e)));
    return new _ResultAsync(newPromise);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  static fromThrowable(fn, errorFn) {
    return (...args) => {
      return new _ResultAsync((() => __awaiter(this, void 0, void 0, function* () {
        try {
          return new Ok(yield fn(...args));
        } catch (error) {
          return new Err(errorFn ? errorFn(error) : error);
        }
      }))());
    };
  }
  static combine(asyncResultList) {
    return combineResultAsyncList(asyncResultList);
  }
  static combineWithAllErrors(asyncResultList) {
    return combineResultAsyncListWithAllErrors(asyncResultList);
  }
  map(f) {
    return new _ResultAsync(this._promise.then((res) => __awaiter(this, void 0, void 0, function* () {
      if (res.isErr()) {
        return new Err(res.error);
      }
      return new Ok(yield f(res.value));
    })));
  }
  andThrough(f) {
    return new _ResultAsync(this._promise.then((res) => __awaiter(this, void 0, void 0, function* () {
      if (res.isErr()) {
        return new Err(res.error);
      }
      const newRes = yield f(res.value);
      if (newRes.isErr()) {
        return new Err(newRes.error);
      }
      return new Ok(res.value);
    })));
  }
  andTee(f) {
    return new _ResultAsync(this._promise.then((res) => __awaiter(this, void 0, void 0, function* () {
      if (res.isErr()) {
        return new Err(res.error);
      }
      try {
        yield f(res.value);
      } catch (e) {
      }
      return new Ok(res.value);
    })));
  }
  orTee(f) {
    return new _ResultAsync(this._promise.then((res) => __awaiter(this, void 0, void 0, function* () {
      if (res.isOk()) {
        return new Ok(res.value);
      }
      try {
        yield f(res.error);
      } catch (e) {
      }
      return new Err(res.error);
    })));
  }
  mapErr(f) {
    return new _ResultAsync(this._promise.then((res) => __awaiter(this, void 0, void 0, function* () {
      if (res.isOk()) {
        return new Ok(res.value);
      }
      return new Err(yield f(res.error));
    })));
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/explicit-module-boundary-types
  andThen(f) {
    return new _ResultAsync(this._promise.then((res) => {
      if (res.isErr()) {
        return new Err(res.error);
      }
      const newValue = f(res.value);
      return newValue instanceof _ResultAsync ? newValue._promise : newValue;
    }));
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/explicit-module-boundary-types
  orElse(f) {
    return new _ResultAsync(this._promise.then((res) => __awaiter(this, void 0, void 0, function* () {
      if (res.isErr()) {
        return f(res.error);
      }
      return new Ok(res.value);
    })));
  }
  match(ok2, _err) {
    return this._promise.then((res) => res.match(ok2, _err));
  }
  unwrapOr(t2) {
    return this._promise.then((res) => res.unwrapOr(t2));
  }
  /**
   * @deprecated will be removed in 9.0.0.
   *
   * You can use `safeTry` without this method.
   * @example
   * ```typescript
   * safeTry(async function* () {
   *   const okValue = yield* yourResult
   * })
   * ```
   * Emulates Rust's `?` operator in `safeTry`'s body. See also `safeTry`.
   */
  safeUnwrap() {
    return __asyncGenerator(this, arguments, function* safeUnwrap_1() {
      return yield __await(yield __await(yield* __asyncDelegator(__asyncValues(yield __await(this._promise.then((res) => res.safeUnwrap()))))));
    });
  }
  // Makes ResultAsync implement PromiseLike<Result>
  then(successCallback, failureCallback) {
    return this._promise.then(successCallback, failureCallback);
  }
  [Symbol.asyncIterator]() {
    return __asyncGenerator(this, arguments, function* _a() {
      const result = yield __await(this._promise);
      if (result.isErr()) {
        yield yield __await(errAsync(result.error));
      }
      return yield __await(result.value);
    });
  }
};
function errAsync(err2) {
  return new ResultAsync(Promise.resolve(new Err(err2)));
}
var fromPromise = ResultAsync.fromPromise;
var fromSafePromise = ResultAsync.fromSafePromise;
var fromAsyncThrowable = ResultAsync.fromThrowable;
var combineResultList = (resultList) => {
  let acc = ok([]);
  for (const result of resultList) {
    if (result.isErr()) {
      acc = err(result.error);
      break;
    } else {
      acc.map((list) => list.push(result.value));
    }
  }
  return acc;
};
var combineResultAsyncList = (asyncResultList) => ResultAsync.fromSafePromise(Promise.all(asyncResultList)).andThen(combineResultList);
var combineResultListWithAllErrors = (resultList) => {
  let acc = ok([]);
  for (const result of resultList) {
    if (result.isErr() && acc.isErr()) {
      acc.error.push(result.error);
    } else if (result.isErr() && acc.isOk()) {
      acc = err([result.error]);
    } else if (result.isOk() && acc.isOk()) {
      acc.value.push(result.value);
    }
  }
  return acc;
};
var combineResultAsyncListWithAllErrors = (asyncResultList) => ResultAsync.fromSafePromise(Promise.all(asyncResultList)).andThen(combineResultListWithAllErrors);
var Result;
(function(Result3) {
  function fromThrowable2(fn, errorFn) {
    return (...args) => {
      try {
        const result = fn(...args);
        return ok(result);
      } catch (e) {
        return err(errorFn ? errorFn(e) : e);
      }
    };
  }
  Result3.fromThrowable = fromThrowable2;
  function combine(resultList) {
    return combineResultList(resultList);
  }
  Result3.combine = combine;
  function combineWithAllErrors(resultList) {
    return combineResultListWithAllErrors(resultList);
  }
  Result3.combineWithAllErrors = combineWithAllErrors;
})(Result || (Result = {}));
function ok(value) {
  return new Ok(value);
}
function err(err2) {
  return new Err(err2);
}
var Ok = class {
  constructor(value) {
    this.value = value;
  }
  isOk() {
    return true;
  }
  isErr() {
    return !this.isOk();
  }
  map(f) {
    return ok(f(this.value));
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  mapErr(_f) {
    return ok(this.value);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/explicit-module-boundary-types
  andThen(f) {
    return f(this.value);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/explicit-module-boundary-types
  andThrough(f) {
    return f(this.value).map((_value) => this.value);
  }
  andTee(f) {
    try {
      f(this.value);
    } catch (e) {
    }
    return ok(this.value);
  }
  orTee(_f) {
    return ok(this.value);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/explicit-module-boundary-types
  orElse(_f) {
    return ok(this.value);
  }
  asyncAndThen(f) {
    return f(this.value);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/explicit-module-boundary-types
  asyncAndThrough(f) {
    return f(this.value).map(() => this.value);
  }
  asyncMap(f) {
    return ResultAsync.fromSafePromise(f(this.value));
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  unwrapOr(_v) {
    return this.value;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  match(ok2, _err) {
    return ok2(this.value);
  }
  safeUnwrap() {
    const value = this.value;
    return function* () {
      return value;
    }();
  }
  _unsafeUnwrap(_) {
    return this.value;
  }
  _unsafeUnwrapErr(config) {
    throw createNeverThrowError("Called `_unsafeUnwrapErr` on an Ok", this, config);
  }
  // eslint-disable-next-line @typescript-eslint/no-this-alias, require-yield
  *[Symbol.iterator]() {
    return this.value;
  }
};
var Err = class {
  constructor(error) {
    this.error = error;
  }
  isOk() {
    return false;
  }
  isErr() {
    return !this.isOk();
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  map(_f) {
    return err(this.error);
  }
  mapErr(f) {
    return err(f(this.error));
  }
  andThrough(_f) {
    return err(this.error);
  }
  andTee(_f) {
    return err(this.error);
  }
  orTee(f) {
    try {
      f(this.error);
    } catch (e) {
    }
    return err(this.error);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/explicit-module-boundary-types
  andThen(_f) {
    return err(this.error);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/explicit-module-boundary-types
  orElse(f) {
    return f(this.error);
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  asyncAndThen(_f) {
    return errAsync(this.error);
  }
  asyncAndThrough(_f) {
    return errAsync(this.error);
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  asyncMap(_f) {
    return errAsync(this.error);
  }
  unwrapOr(v) {
    return v;
  }
  match(_ok, err2) {
    return err2(this.error);
  }
  safeUnwrap() {
    const error = this.error;
    return function* () {
      yield err(error);
      throw new Error("Do not use this generator out of `safeTry`");
    }();
  }
  _unsafeUnwrap(config) {
    throw createNeverThrowError("Called `_unsafeUnwrap` on an Err", this, config);
  }
  _unsafeUnwrapErr(_) {
    return this.error;
  }
  *[Symbol.iterator]() {
    const self2 = this;
    yield self2;
    return self2;
  }
};
var fromThrowable = Result.fromThrowable;

// core/ee2/parser/advanced-mod-desc.ts
var SCOURGE_LINE = " (scourge)";
var AUGMENT_LINE = " (rune)";
var ADDED_AUGMENT_LINE = " (added rune)";
var ENCHANT_LINE = " (enchant)";
var IMPLICIT_LINE = " (implicit)";
var DESECRATED_LINE = " (desecrated)";
var CRAFTED_LINE = " (crafted)";
var FRACTURED_LINE = " (fractured)";
function parseModInfoLine(line, type) {
  const [modText, xText2, xText3] = line.slice(1, -1).split("\u2014").map((_) => _.trim());
  let generation;
  let name;
  let tier;
  let rank;
  if (CLIENT_STRINGS.EATER_IMPLICIT.test(modText) || CLIENT_STRINGS.EXARCH_IMPLICIT.test(modText)) {
    const match2 = modText.match(CLIENT_STRINGS.EATER_IMPLICIT) ?? modText.match(CLIENT_STRINGS.EXARCH_IMPLICIT);
    generation = "eldritch";
    switch (match2.groups.rank) {
      case CLIENT_STRINGS.ELDRITCH_MOD_R1:
        rank = 1;
        break;
      case CLIENT_STRINGS.ELDRITCH_MOD_R2:
        rank = 2;
        break;
      case CLIENT_STRINGS.ELDRITCH_MOD_R3:
        rank = 3;
        break;
      case CLIENT_STRINGS.ELDRITCH_MOD_R4:
        rank = 4;
        break;
      case CLIENT_STRINGS.ELDRITCH_MOD_R5:
        rank = 5;
        break;
      case CLIENT_STRINGS.ELDRITCH_MOD_R6:
        rank = 6;
        break;
    }
  } else {
    const match2 = modText.match(CLIENT_STRINGS.MODIFIER_LINE);
    if (!match2) {
      throw new Error("Invalid regex for mod info line");
    }
    if (match2.groups.type.startsWith(CLIENT_STRINGS.FRACTURED_MODIFIER)) {
      match2.groups.type = match2.groups.type.slice(CLIENT_STRINGS.FRACTURED_MODIFIER.length).trim();
      type = "fractured" /* Fractured */;
    } else if (match2.groups.type2?.startsWith(CLIENT_STRINGS.FRACTURED_MODIFIER)) {
      match2.groups.type2 = match2.groups.type2.slice(CLIENT_STRINGS.FRACTURED_MODIFIER.length).trim();
      type = "fractured" /* Fractured */;
    }
    if (match2.groups.type.startsWith(CLIENT_STRINGS.DESECRATED_MODIFIER)) {
      match2.groups.type = match2.groups.type.slice(CLIENT_STRINGS.DESECRATED_MODIFIER.length).trim();
      if (type !== "fractured" /* Fractured */) {
        type = "desecrated" /* Desecrated */;
      }
    } else if (match2.groups.type.startsWith(CLIENT_STRINGS.CRAFTED_MODIFIER)) {
      match2.groups.type = match2.groups.type.slice(CLIENT_STRINGS.CRAFTED_MODIFIER.length).trim();
      if (type !== "fractured" /* Fractured */) {
        type = "crafted" /* Crafted */;
      }
    } else if (match2.groups.type2?.startsWith(CLIENT_STRINGS.DESECRATED_MODIFIER)) {
      match2.groups.type2 = match2.groups.type2.slice(CLIENT_STRINGS.DESECRATED_MODIFIER.length).trim();
      if (type !== "fractured" /* Fractured */) {
        type = "desecrated" /* Desecrated */;
      }
    } else if (match2.groups.type2?.startsWith(CLIENT_STRINGS.CRAFTED_MODIFIER)) {
      match2.groups.type2 = match2.groups.type2.slice(CLIENT_STRINGS.CRAFTED_MODIFIER.length).trim();
      if (type !== "fractured" /* Fractured */) {
        type = "crafted" /* Crafted */;
      }
    }
    switch (match2.groups.type) {
      case CLIENT_STRINGS.PREFIX_MODIFIER:
        generation = "prefix";
        break;
      case CLIENT_STRINGS.SUFFIX_MODIFIER:
        generation = "suffix";
        break;
      case CLIENT_STRINGS.CORRUPTED_MODIFIER:
      case CLIENT_STRINGS.CORRUPTED_IMPLICIT:
        generation = "corrupted";
        type = "enchant" /* Enchant */;
        break;
      case CLIENT_STRINGS.IMPLICIT_MODIFIER:
        type = "implicit" /* Implicit */;
        break;
      case CLIENT_STRINGS.ENCHANT_MODIFIER:
        type = "enchant" /* Enchant */;
        break;
      case CLIENT_STRINGS.VAAL_UNIQUE_MODIFIER:
        generation = "mutated";
    }
    name = match2.groups.name || void 0;
    tier = Number(match2.groups.tier) || void 0;
    rank = Number(match2.groups.rank) || void 0;
  }
  let tags;
  let rollIncr;
  {
    const incrText = xText3 !== void 0 ? xText3 : xText2 !== void 0 && CLIENT_STRINGS.MODIFIER_INCREASED.test(xText2) ? xText2 : void 0;
    const tagsText = xText2 !== void 0 && incrText !== xText2 ? xText2 : void 0;
    tags = tagsText ? tagsText.split(", ") : [];
    rollIncr = incrText ? Number(CLIENT_STRINGS.MODIFIER_INCREASED.exec(incrText)[1]) : void 0;
  }
  return { type, generation, name, tier, rank, tags, rollIncr };
}
function isModInfoLine(line) {
  return line.startsWith("{") && line.endsWith("}");
}
function* groupLinesByMod(lines) {
  if (!lines.length || !isModInfoLine(lines[0])) {
    return;
  }
  let last;
  for (const line of lines) {
    if (!isModInfoLine(line)) {
      last.statLines.push(line);
    } else {
      if (last) {
        yield last;
      }
      last = { modLine: line, statLines: [] };
    }
  }
  yield last;
}
function parseModType(lines) {
  let modType;
  if (lines[0] === CLIENT_STRINGS.VEILED_PREFIX || lines[0] === CLIENT_STRINGS.VEILED_SUFFIX) {
    modType = "veiled" /* Veiled */;
  } else if (lines.some((line) => line.endsWith(SCOURGE_LINE))) {
    modType = "scourge" /* Scourge */;
    lines = removeLinesEnding(lines, SCOURGE_LINE);
  } else if (lines.some((line) => line.endsWith(ENCHANT_LINE))) {
    modType = "enchant" /* Enchant */;
    lines = removeLinesEnding(lines, ENCHANT_LINE);
  } else if (lines.some((line) => line.endsWith(IMPLICIT_LINE))) {
    modType = "implicit" /* Implicit */;
    lines = removeLinesEnding(lines, IMPLICIT_LINE);
  } else if (lines.some((line) => line.endsWith(FRACTURED_LINE))) {
    modType = "fractured" /* Fractured */;
    lines = removeLinesEnding(lines, FRACTURED_LINE);
  } else if (lines.some((line) => line.endsWith(CRAFTED_LINE))) {
    modType = "crafted" /* Crafted */;
    lines = removeLinesEnding(lines, CRAFTED_LINE);
  } else if (lines.some((line) => line.endsWith(AUGMENT_LINE))) {
    modType = "rune" /* Augment */;
    lines = removeLinesEnding(lines, AUGMENT_LINE);
  } else if (lines.some((line) => line.endsWith(ADDED_AUGMENT_LINE))) {
    modType = "added-rune" /* AddedAugment */;
    lines = removeLinesEnding(lines, ADDED_AUGMENT_LINE);
  } else if (lines.some((line) => line.endsWith(DESECRATED_LINE))) {
    modType = "desecrated" /* Desecrated */;
    lines = removeLinesEnding(lines, DESECRATED_LINE);
  } else {
    modType = "explicit" /* Explicit */;
  }
  return { modType, lines };
}
var DIV_BY_100 = 2;
function applyIncr(mod, parsed) {
  const { rollIncr } = mod;
  const { roll } = parsed;
  if (!rollIncr || !roll || roll.unscalable) {
    return null;
  }
  return {
    stat: parsed.stat,
    translation: parsed.translation,
    roll: {
      unscalable: roll.unscalable,
      dp: roll.dp,
      value: incrRoll(roll.value, rollIncr, roll.dp ? DIV_BY_100 : 0),
      min: incrRoll(roll.min, rollIncr, roll.dp ? DIV_BY_100 : 0),
      max: incrRoll(roll.max, rollIncr, roll.dp ? DIV_BY_100 : 0)
    }
  };
}
function incrRoll(value, p, dp) {
  const res = value + value * p / 100;
  const rounding = Math.pow(10, dp);
  return Math.trunc((res + Number.EPSILON) * rounding) / rounding;
}

// core/ee2/parser/modifiers.ts
function sumStatsByModType(mods) {
  const out = [];
  for (const modA of mods) {
    for (const statA of modA.stats) {
      if (out.some(
        (merged) => merged.stat.ref === statA.stat.ref && typesCanBeGrouped(merged.type, modA.info.type) && // Multiple allocations should not be merged
        (statA.stat.ref !== "Allocates #" && statA.stat.ref !== "Legacy of #" || merged.sources.some(
          (src) => src.stat.translation.string === statA.translation.string
        ))
      )) {
        continue;
      }
      let hasFractured = false;
      const sources = mods.reduce(
        (filtered, modB) => {
          if (typesCanBeGrouped(modB.info.type, modA.info.type)) {
            const targetStat = modB.stats.find(
              (statB) => statB.stat.ref === statA.stat.ref && (statA.stat.ref !== "Allocates #" && statA.stat.ref !== "Legacy of #" || statB.translation.string === statA.translation.string)
            );
            if (targetStat) {
              if (modB.info.type === "fractured" /* Fractured */) {
                hasFractured = true;
              }
              const roll = (applyIncr(modB.info, targetStat) ?? targetStat).roll;
              filtered.push({
                modifier: modB,
                stat: targetStat,
                contributes: roll && {
                  value: roll.value,
                  min: roll.min,
                  max: roll.max,
                  option: roll.option
                }
              });
            }
          }
          return filtered;
        },
        []
      );
      out.push({
        stat: statA.stat,
        type: hasFractured ? "fractured" /* Fractured */ : modA.info.type,
        sources
      });
    }
  }
  return out;
}
function typesCanBeGrouped(a, b) {
  if (a === b) return true;
  return EXPLICIT_MOD_TYPES.has(a) && EXPLICIT_MOD_TYPES.has(b);
}
function statSourcesTotal(sources, mode = "sum") {
  if (mode === "count") {
    const count = sources.length;
    return {
      value: count,
      min: count,
      max: count,
      option: !count ? void 0 : sources[0].contributes?.option
    };
  }
  const fn = mode === "sum" ? (a, b) => a + b : (a, b) => Math.max(a, b);
  return sources.length === 1 ? sources[0].contributes : sources.reduce(
    (sum, { contributes }) => {
      contributes = contributes ?? { value: 1, min: 1, max: 1 };
      sum.value = fn(sum.value, contributes.value);
      sum.min = fn(sum.min, contributes.min);
      sum.max = fn(sum.max, contributes.max);
      sum.option = contributes.option;
      return sum;
    },
    { value: 0, min: 0, max: 0, option: void 0 }
  );
}
function translateStatWithRoll(calc, roll) {
  const { matchers } = calc.stat;
  let translation;
  if (!roll) {
    translation = matchers.find((m) => m.value == null) ?? matchers[0];
  } else {
    if (roll.option) {
      translation = matchers.find((m) => m.value === roll.option);
    } else {
      translation = matchers.find((m) => m.value === roll.value);
    }
    if (!translation) {
      const sameSign = Math.sign(roll.min) === Math.sign(roll.max);
      translation = sameSign ? matchers.find(
        (m) => m.value == null && Boolean(m.negate) === roll.value < 0
      ) : matchers.find((m) => m.value == null && !m.negate);
    }
    if (!translation) {
      translation = matchers.find((m) => m.value == null) ?? {
        string: `BUG_STAT_ID: ${calc.stat.ref}`
      };
    }
  }
  const dp = roll ? calc.stat.dp || calc.sources.some(
    (s2) => s2.stat.stat.ref === calc.stat.ref && s2.stat.roll.dp
  ) : void 0;
  return {
    string: translation.string,
    negate: translation.negate || false,
    dp
  };
}
var ModifierType = /* @__PURE__ */ ((ModifierType2) => {
  ModifierType2["Pseudo"] = "pseudo";
  ModifierType2["Explicit"] = "explicit";
  ModifierType2["Implicit"] = "implicit";
  ModifierType2["Crafted"] = "crafted";
  ModifierType2["Enchant"] = "enchant";
  ModifierType2["Scourge"] = "scourge";
  ModifierType2["Necropolis"] = "necropolis";
  ModifierType2["Veiled"] = "veiled";
  ModifierType2["Fractured"] = "fractured";
  ModifierType2["Augment"] = "rune";
  ModifierType2["AddedAugment"] = "added-rune";
  ModifierType2["Sanctum"] = "sanctum";
  ModifierType2["Desecrated"] = "desecrated";
  ModifierType2["Skill"] = "skill";
  return ModifierType2;
})(ModifierType || {});
var EXPLICIT_MOD_TYPES = /* @__PURE__ */ new Set([
  "explicit" /* Explicit */,
  "fractured" /* Fractured */,
  "veiled" /* Veiled */,
  "desecrated" /* Desecrated */,
  "crafted" /* Crafted */,
  "sanctum" /* Sanctum */
]);
var INTERNAL_AUGMENT_TYPES = /* @__PURE__ */ new Set([
  "rune" /* Augment */,
  "added-rune" /* AddedAugment */
]);

// core/ee2/parser/stat-translations.ts
var LOCALIZED_PAREN_LEFT = /^\s*(?:\(|（)/;
var LOCALIZED_PAREN_RIGHT = /(?:\)|）)\s*$/;
function* linesToStatStrings(lines) {
  const notParsedLines = [];
  let reminderString = false;
  outer: for (let start = 0; start < lines.length; start += 1) {
    if (lines[start].match(LOCALIZED_PAREN_LEFT)) {
      reminderString = true;
    }
    if (reminderString && lines[start].match(LOCALIZED_PAREN_RIGHT)) {
      reminderString = false;
      continue;
    }
    if (reminderString) {
      continue;
    }
    for (let end = start; end < lines.length; end += 1) {
      let str = lines.slice(start, end + 1).join("\n");
      const unscalable = str.endsWith(CLIENT_STRINGS.UNSCALABLE_VALUE);
      if (unscalable) {
        str = str.slice(0, -CLIENT_STRINGS.UNSCALABLE_VALUE.length);
      }
      const isParsed = yield { string: str, unscalable };
      if (isParsed) {
        start += end - start;
        continue outer;
      }
    }
    notParsedLines.push(lines[start]);
  }
  return notParsedLines.filter((line) => line.length);
}
var PLACEHOLDER_MAP = [
  // 0 # -> max 0 #
  [[]],
  // 1 # -> max 1 #
  [[0], []],
  // 2 # -> max 2 #
  [[0, 1], [0], [1], []],
  // 3 # -> max 2 #
  [[0, 1, 2], [1, 2], [0, 2], [0, 1], [2], [1], [0], []],
  // 4 # -> max 2 #
  [
    [0, 1, 2, 3],
    [1, 2, 3],
    [0, 2, 3],
    [0, 1, 3],
    [0, 1, 2],
    [2, 3],
    [1, 3],
    [1, 2],
    [0, 3],
    [0, 2],
    [0, 1],
    [3],
    [2],
    [1],
    [0],
    []
  ]
];
function* _statPlaceholderGenerator(stat2) {
  const matches = [];
  const withPlaceholders = stat2.replace(/\(\)/gm, "").replace(
    /(?<value>(?<!\d|\))[+-]?\d+(?:\.\d+)?)(?:\((?<min>.[^)-]*)(?:-(?<max>[^)]+))?\))?/gm,
    (_, roll, min, max) => {
      if (min != null && max == null) {
        max = min;
      }
      const captured = {
        roll: Number(roll),
        rollStr: roll,
        decimal: roll.includes(".") || min?.includes(".") || max?.includes(".") || false,
        bounds: { min: Number(min), max: Number(max) }
      };
      matches.push(captured);
      if (Number.isNaN(captured.bounds.min) || Number.isNaN(captured.bounds.max)) {
        captured.bounds = void 0;
        return min != null ? `#(${min}-${max})` : "#";
      } else {
        return "#";
      }
    }
  );
  if (matches.length < PLACEHOLDER_MAP.length) {
    for (const replacements of PLACEHOLDER_MAP[matches.length]) {
      let idx = -1;
      const replaced = withPlaceholders.replace(/#/gm, () => {
        idx += 1;
        return replacements.includes(idx) ? matches[idx].rollStr : "#";
      });
      yield {
        stat: replaced,
        values: matches.filter(
          (_, idx2) => !replacements.includes(idx2)
        )
      };
    }
  }
  yield { stat: stat2, values: [] };
}
function tryParseTranslation(stat2, modType, itemCategory) {
  let backupParsedStat;
  let backupParsedCombination;
  for (const combination of _statPlaceholderGenerator(stat2.string)) {
    const found = findAndResolveTranslation({
      matchStr: combination.stat,
      modType,
      itemCategory,
      roll: combination.values.length === 1 ? combination.values[0].roll : void 0
    });
    const realType = modType === "added-rune" /* AddedAugment */ ? "rune" /* Augment */ : modType;
    if (!found || (!found.stat.trade.ids || !(realType in found.stat.trade.ids)) && !found.stat.ref.startsWith(CLIENT_STRINGS_REF.GRANTS_SKILL)) {
      if (backupParsedStat) {
        continue;
      }
      backupParsedStat = trySecondaryParseTranslation(combination.stat);
      if (backupParsedStat) {
        backupParsedCombination = combination;
      }
      continue;
    }
    const roll = parseRoll(found, combination, stat2);
    return {
      stat: found.stat,
      translation: found.matcher,
      roll
    };
  }
  if (backupParsedStat) {
    backupParsedStat.roll = parseRoll(
      { stat: backupParsedStat.stat, matcher: backupParsedStat.translation },
      backupParsedCombination,
      stat2
    );
    return backupParsedStat;
  }
}
function parseRoll(found, combination, stat2) {
  let legacyStatRolls = false;
  if (found.matcher.negate) {
    for (const stat3 of combination.values) {
      stat3.roll *= -1;
      if (stat3.bounds) {
        stat3.bounds.min *= -1;
        stat3.bounds.max *= -1;
      }
    }
  }
  if (found.stat.ref === "# uses remaining") {
    const uses = combination.values[0];
    uses.bounds = {
      min: 1,
      max: uses.bounds?.max ?? uses.roll
    };
  }
  for (const stat3 of combination.values) {
    if (!stat3.bounds) continue;
    if (stat3.bounds.min > stat3.bounds.max) {
      stat3.bounds = {
        max: stat3.bounds.min,
        min: stat3.bounds.max
      };
    }
    if (stat3.roll > stat3.bounds.max) {
      stat3.bounds.max = stat3.roll;
      legacyStatRolls = true;
    }
    if (stat3.roll < stat3.bounds.min) {
      stat3.bounds.min = stat3.roll;
      legacyStatRolls = true;
    }
  }
  if (!combination.values.length && found.matcher.value) {
    combination.values = [
      {
        roll: found.matcher.value,
        decimal: false,
        bounds: {
          min: found.matcher.value,
          max: found.matcher.value
        }
      }
    ];
  }
  if (!combination.values.length) {
    return void 0;
  }
  const roll = {
    unscalable: stat2.unscalable,
    legacy: legacyStatRolls || void 0,
    dp: found.stat.dp || combination.values.some((stat3) => stat3.decimal),
    value: getRollOrMinmaxAvg(combination.values.map((stat3) => stat3.roll)),
    min: getRollOrMinmaxAvg(
      combination.values.map((stat3) => stat3.bounds?.min ?? stat3.roll)
    ),
    max: getRollOrMinmaxAvg(
      combination.values.map((stat3) => stat3.bounds?.max ?? stat3.roll)
    ),
    option: found.matcher.value
  };
  return roll;
}
function getRollOrMinmaxAvg(values) {
  if (values.length === 4) {
    return (values[0] + values[1] + values[2] + values[3]) / 4;
  }
  if (values.length === 2) {
    return (values[0] + values[1]) / 2;
  } else {
    return values[0];
  }
}
function trySecondaryParseTranslation(stat2) {
  const tradeStat = TRADE_STAT_BY_MATCH_STR(stat2);
  if (!tradeStat) return;
  const statLine = {
    ref: stat2,
    better: 1 /* PositiveRoll */,
    matchers: [
      {
        string: stat2
      }
    ],
    trade: {
      ids: tradeStat
    }
  };
  return { stat: statLine, translation: statLine.matchers[0] };
}
function findAndResolveTranslation(params) {
  const { matchStr } = params;
  const statOrGroup = STAT_BY_MATCH_STR(matchStr);
  return statOrGroup;
}

// core/ee2/web/Config.ts
var import_fast_deep_equal = __toESM(require_fast_deep_equal());

// core/stubs/widget-registry.ts
var registry = { widgets: [], getWidgetComponent(_t) {
  return void 0;
} };

// core/ee2/web/Config.ts
var _config = shallowRef(null);
function AppConfig(type) {
  if (!type) {
    return _config.value;
  } else {
    return _config.value.widgets.find((w) => w.wmType === type);
  }
}
function updateConfig(updates) {
  _config.value = reactive(JSON.parse(JSON.stringify(updates)));
  document.documentElement.style.fontSize = `${_config.value.fontSize}px`;
}
function poeWebApi() {
  const { realm, preferredTradeSite, language } = AppConfig();
  if (preferredTradeSite === "www") {
    return "www.pathofexile.com";
  }
  switch (language) {
    case "en":
      return "www.pathofexile.com";
    case "ru":
      return "ru.pathofexile.com";
    case "cmn-Hant":
      return realm === "pc-garena" ? "pathofexile.tw" : "www.pathofexile.com";
    case "ko":
      return "poe.kakaogames.com";
    case "ja":
      return "jp.pathofexile.com";
    case "de":
      return "de.pathofexile.com";
    case "es":
      return "es.pathofexile.com";
    case "pt":
      return "br.pathofexile.com";
    case "fr":
      return "fr.pathofexile.com";
  }
}
var defaultConfig = () => ({
  configVersion: 35,
  overlayKey: "Shift + Space",
  overlayBackground: "rgba(129, 139, 149, 0.15)",
  overlayBackgroundClose: true,
  overlayAlwaysClose: false,
  hideOverlayOnBlur: false,
  restoreClipboard: false,
  showAttachNotification: true,
  commands: [
    {
      text: "/hideout",
      hotkey: "F5",
      send: true
    },
    {
      text: "/exit",
      hotkey: "F9",
      send: true
    },
    {
      text: "@last ty",
      hotkey: null,
      send: true
    },
    {
      text: "/invite @last",
      hotkey: null,
      send: true
    },
    {
      text: "/tradewith @last",
      hotkey: null,
      send: true
    },
    {
      text: "/hideout @last",
      hotkey: null,
      send: true
    }
  ],
  clientLog: null,
  gameConfig: null,
  windowTitle: "Path of Exile 2",
  logKeys: false,
  accountName: "",
  stashScroll: true,
  language: "en",
  preferredTradeSite: "default",
  realm: "pc-ggg",
  fontSize: 16,
  widgets: registry.widgets.reduce(
    (widgets, { widget }) => {
      const res = [];
      if (widget.instances === "single") {
        res.push(widget.initInstance());
      } else if (widget.instances === "multi" && widget.defaultInstances != null) {
        res.push(...widget.defaultInstances());
      }
      for (const config of res) {
        config.wmId = widgets.length + 1;
        widgets.push(config);
      }
      return widgets;
    },
    []
  ),
  enableAlphas: false,
  // default to false, opt-in only
  alphas: [],
  tipsFrequency: 3 /* Normal */,
  readClientLog: false
  // default to false, opt-in only
});

// core/ee2/parser/magic-name.ts
function magicBasetype(name) {
  let separator = " ";
  if (AppConfig().language === "cmn-Hant") {
    separator = /[\u4e00-\u9fa5]/.test(name) ? "" : " ";
  }
  const words = name.split(separator);
  const perm = words.flatMap(
    (_, start) => Array(words.length - start).fill(void 0).map((_2, idx) => words.slice(start, start + idx + 1).join(separator))
  );
  const result = perm.map((name2) => {
    const result2 = ITEM_BY_REF("ITEM", name2) ?? ITEM_BY_TRANSLATED("ITEM", name2);
    if (result2) {
      return { name: name2, found: result2 && result2[0].craftable, tradeItem: false };
    }
    const tradeResult = TRADE_ITEM_BY_REF({ name: name2 }, true);
    return {
      name: name2,
      found: tradeResult && tradeResult[0].craftable,
      tradeItem: true
    };
  }).filter((res) => res.found).sort(
    (a, b) => b.name.length - a.name.length + (b.tradeItem ? 0 : 1e5) - (a.tradeItem ? 0 : 1e5)
  );
  return result.length ? result[0].name : void 0;
}

// core/ee2/parser/calc-q20.ts
var QUALITY_STATS = {
  ARMOUR: {
    flat: [stat("# to Armour")],
    incr: [
      stat("#% increased Armour"),
      stat("#% increased Armour and Energy Shield"),
      stat("#% increased Armour and Evasion"),
      stat("#% increased Armour, Evasion and Energy Shield")
    ]
  },
  EVASION: {
    flat: [stat("# to Evasion Rating")],
    incr: [
      stat("#% increased Evasion Rating"),
      stat("#% increased Armour and Evasion"),
      stat("#% increased Evasion and Energy Shield"),
      stat("#% increased Armour, Evasion and Energy Shield")
    ]
  },
  ENERGY_SHIELD: {
    flat: [stat("# to maximum Energy Shield")],
    incr: [
      stat("#% increased Energy Shield"),
      stat("#% increased Armour and Energy Shield"),
      stat("#% increased Evasion and Energy Shield"),
      stat("#% increased Armour, Evasion and Energy Shield")
    ]
  },
  PHYSICAL_DAMAGE: {
    flat: [stat("Adds # to # Physical Damage")],
    incr: [stat("#% increased Physical Damage")]
  },
  WARD: {
    flat: [stat("# to maximum Runic Ward")],
    incr: [stat("#% increased Runic Ward")]
  }
};
var OTHER_PSEUDO_STATS = {
  ATTACK_SPEED: {
    flat: [],
    incr: [stat("#% increased Attack Speed")]
  },
  FIRE_DAMAGE: {
    flat: [stat("Adds # to # Fire Damage")],
    incr: []
  },
  COLD_DAMAGE: {
    flat: [stat("Adds # to # Cold Damage")],
    incr: []
  },
  LIGHTNING_DAMAGE: {
    flat: [stat("Adds # to # Lightning Damage")],
    incr: []
  },
  ELEMENTAL_DAMAGE: {
    flat: [
      stat("Adds # to # Fire Damage"),
      stat("Adds # to # Cold Damage"),
      stat("Adds # to # Lightning Damage")
    ],
    incr: []
  },
  CRIT_CHANCE: {
    flat: ["#% to Critical Hit Chance"],
    incr: [stat("#% increased Critical Hit Chance")]
  },
  RELOAD_SPEED: {
    flat: [],
    incr: [stat("#% increased Attack Speed")]
  },
  SPIRIT: {
    flat: [stat("# to Spirit")],
    incr: [stat("#% increased Spirit")]
  },
  BLOCK: {
    flat: [],
    incr: [stat("#% increased Block chance")]
  }
};
function propAt20Quality(total, statRefs, item) {
  const { incr, flat, sources } = calcPropBase(statRefs, item);
  const base = calcFlat(total, incr.value, item.quality) - flat.value;
  const quality = itemIsModifiable(item) ? Math.max(20, item.quality ?? 0) : item.quality ?? 0;
  return {
    roll: {
      value: calcIncreased(base + flat.value, incr.value, quality),
      min: calcIncreased(base + flat.min, incr.min, quality),
      max: calcIncreased(base + flat.max, incr.max, quality)
    },
    sources: sources.map((source) => ({ ...source, contributes: void 0 }))
  };
}
function calcPropBounds(total, statRefs, item, inverted = false) {
  const { incr, flat, sources } = calcPropBase(statRefs, item);
  const base = calcFlat(total, incr.value, 0, inverted) - flat.value;
  return {
    roll: {
      value: calcIncreased(base + flat.value, incr.value, 0, inverted),
      min: calcIncreased(base + flat.min, incr.min, 0, inverted),
      max: calcIncreased(base + flat.max, incr.max, 0, inverted)
    },
    sources: statRefs.incr.length && statRefs.flat.length ? sources.map((source) => ({ ...source, contributes: void 0 })) : statRefs.incr.length ? sources.map((source) => ({
      ...source,
      contributes: {
        value: base * source.contributes.value / 100,
        min: base * source.contributes.min / 100,
        max: base * source.contributes.max / 100
      }
    })) : sources
  };
}
function calcPropPercentile(total, bounds, statRefs, item) {
  const { incr, flat } = calcPropBase(statRefs, item);
  const roll = calcFlat(total, incr.value, item.quality ?? 0) - flat.value;
  const [min, max] = bounds;
  const result = Math.round((roll - min) / (max - min) * 100);
  return Math.min(Math.max(result, 0), 100);
}
function calcPropBase(statRefs, item) {
  const incr = { value: 0, min: 0, max: 0 };
  const flat = { value: 0, min: 0, max: 0 };
  const sources = [];
  for (const calc of item.statsByType) {
    let total;
    if (statRefs.flat.includes(calc.stat.ref)) {
      total = flat;
    } else if (statRefs.incr.includes(calc.stat.ref)) {
      total = incr;
    } else {
      continue;
    }
    const roll = statSourcesTotal(calc.sources);
    total.value += roll.value;
    total.min += roll.min;
    total.max += roll.max;
    sources.push(...calc.sources);
  }
  return { incr, flat, sources };
}
function calcFlat(total, incrPct, morePct = 0, inverted = false) {
  if (inverted) {
    return calcIncreased(total, incrPct, morePct);
  }
  return total / (1 + morePct / 100) / (1 + incrPct / 100);
}
function calcIncreased(flat, incrPct, morePct = 0, inverted = false) {
  if (inverted) {
    return calcFlat(flat, incrPct, morePct);
  }
  return flat * (1 + incrPct / 100) * (1 + morePct / 100);
}

// core/ee2/parser/augment-builder.ts
function selectAugmentEffectByItemCategory(category, rune) {
  if (!rune) return;
  return rune.filter((rune2) => rune2.categories.includes(category));
}
function buildEditorItems(augments, category, existing) {
  return augments.map((augment) => {
    const effect2 = selectAugmentEffectByItemCategory(
      category,
      augment.augment
    );
    if (!effect2 || !effect2.length) return void 0;
    return buildEditorItem(augment, effect2, existing);
  }).filter((augment) => augment !== void 0);
}
function zipHashAndValues(strings, values) {
  if (!strings || !values) return "ns(shouldn't see this)";
  if (!values.every(
    (v) => v.length === values[0].length && v.every((v2, i) => v2 === values[0][i])
  ))
    return "ve(shouldn't see this)";
  const valueGenerator = values[0].values();
  const outString = strings.map((str) => {
    const replaceCount = str.match(/#/g)?.length ?? 0;
    const valuesToAdd = [];
    for (let i = 0; i < replaceCount; i++) {
      valuesToAdd.push(valueGenerator.next().value ?? 0);
    }
    return replaceHashWithValues(str, valuesToAdd);
  }).join("\n");
  return outString;
}
function buildEditorItem(augment, stats, existing) {
  return {
    existing,
    name: augment.name,
    refName: augment.refName,
    icon: augment.icon,
    displayString: zipHashAndValues(
      stats?.map((s2) => s2.string),
      stats?.map((s2) => s2.values)
    ),
    stats,
    baseItem: augment
  };
}
function getSavedAugments(item) {
  if (!item.augmentSockets) return [];
  const lookup = AppConfig("price-check").savedAugments;
  let refNames = [];
  if (item.category && lookup[item.category]?.length) {
    refNames = lookup[item.category];
  } else if (item.category && MARTIAL_WEAPON.has(item.category) && lookup.martialWeapon?.length) {
    refNames = lookup.martialWeapon;
  } else if ((item.category === "Wand" /* Wand */ || item.category === "Staff" /* Staff */) && lookup.casterWeapon?.length) {
    refNames = lookup.casterWeapon;
  } else if (item.category && ARMOUR.has(item.category) && lookup.armour?.length) {
    refNames = lookup.armour;
  } else if (lookup.all?.length) {
    refNames = lookup.all;
  }
  const bases = refNames.map((refName) => {
    if (!refName) return null;
    return ITEM_BY_REF("ITEM", refName)?.at(0) ?? null;
  });
  return bases;
}

// core/ee2/parser/calc-base.ts
function recalculateItemProperties(newItem, oldItem) {
  if (newItem.category !== oldItem.category || !newItem.category) return;
  if (ARMOUR.has(newItem.category)) {
    recalculateArmourProperties(newItem, oldItem);
  }
  if (WEAPON.has(newItem.category)) {
    recalculateWeaponProperties(newItem, oldItem);
  }
}
function recalculateWeaponProperties(newItem, oldItem) {
  const basePHYSICAL = calcBase(
    oldItem,
    oldItem.weaponPHYSICAL,
    QUALITY_STATS.PHYSICAL_DAMAGE
  );
  const totalPHYSICAL = calcTotal(
    basePHYSICAL,
    newItem,
    QUALITY_STATS.PHYSICAL_DAMAGE
  );
  newItem.weaponPHYSICAL = totalPHYSICAL;
  const baseAS = calcBase(
    oldItem,
    oldItem.weaponAS,
    OTHER_PSEUDO_STATS.ATTACK_SPEED,
    false
  );
  const totalAS = calcTotal(
    baseAS,
    newItem,
    OTHER_PSEUDO_STATS.ATTACK_SPEED,
    false
  );
  newItem.weaponAS = totalAS;
  const baseFIRE = calcBase(
    oldItem,
    oldItem.weaponFIRE,
    OTHER_PSEUDO_STATS.FIRE_DAMAGE,
    false
  );
  const totalFIRE = calcTotal(
    baseFIRE,
    newItem,
    OTHER_PSEUDO_STATS.FIRE_DAMAGE,
    false
  );
  newItem.weaponFIRE = totalFIRE;
  const baseCOLD = calcBase(
    oldItem,
    oldItem.weaponCOLD,
    OTHER_PSEUDO_STATS.COLD_DAMAGE,
    false
  );
  const totalCOLD = calcTotal(
    baseCOLD,
    newItem,
    OTHER_PSEUDO_STATS.COLD_DAMAGE,
    false
  );
  newItem.weaponCOLD = totalCOLD;
  const baseLIGHTNING = calcBase(
    oldItem,
    oldItem.weaponLIGHTNING,
    OTHER_PSEUDO_STATS.LIGHTNING_DAMAGE,
    false
  );
  const totalLIGHTNING = calcTotal(
    baseLIGHTNING,
    newItem,
    OTHER_PSEUDO_STATS.LIGHTNING_DAMAGE,
    false
  );
  newItem.weaponLIGHTNING = totalLIGHTNING;
  const baseELEMENTAL = calcBase(
    oldItem,
    oldItem.weaponELEMENTAL,
    OTHER_PSEUDO_STATS.ELEMENTAL_DAMAGE,
    false
  );
  const totalELEMENTAL = calcTotal(
    baseELEMENTAL,
    newItem,
    OTHER_PSEUDO_STATS.ELEMENTAL_DAMAGE,
    false
  );
  newItem.weaponELEMENTAL = totalELEMENTAL;
  const baseCRIT = calcBase(
    oldItem,
    oldItem.weaponCRIT,
    OTHER_PSEUDO_STATS.CRIT_CHANCE
  );
  const totalCRIT = calcTotal(
    baseCRIT,
    newItem,
    OTHER_PSEUDO_STATS.CRIT_CHANCE
  );
  newItem.weaponCRIT = totalCRIT;
  const baseSPIRIT = calcBase(
    oldItem,
    oldItem.weaponSPIRIT,
    OTHER_PSEUDO_STATS.SPIRIT
  );
  const totalSPIRIT = calcTotal(baseSPIRIT, newItem, OTHER_PSEUDO_STATS.SPIRIT);
  newItem.weaponSPIRIT = totalSPIRIT;
}
function recalculateArmourProperties(newItem, oldItem) {
  if (newItem.armourAR) {
    const base = calcBase(oldItem, oldItem.armourAR, QUALITY_STATS.ARMOUR);
    const total = calcTotal(base, newItem, QUALITY_STATS.ARMOUR);
    newItem.armourAR = total;
  }
  if (newItem.armourEV) {
    const base = calcBase(oldItem, oldItem.armourEV, QUALITY_STATS.EVASION);
    const total = calcTotal(base, newItem, QUALITY_STATS.EVASION);
    newItem.armourEV = total;
  }
  if (newItem.armourES) {
    const base = calcBase(
      oldItem,
      oldItem.armourES,
      QUALITY_STATS.ENERGY_SHIELD
    );
    const total = calcTotal(base, newItem, QUALITY_STATS.ENERGY_SHIELD);
    newItem.armourES = total;
  }
  if (newItem.armourRW) {
    const base = calcBase(oldItem, oldItem.armourRW, QUALITY_STATS.WARD);
    const total = calcTotal(base, newItem, QUALITY_STATS.WARD);
    newItem.armourRW = total;
  }
  if (newItem.armourBLOCK) {
    const base = calcBase(
      oldItem,
      oldItem.armourBLOCK,
      OTHER_PSEUDO_STATS.BLOCK
    );
    const total = calcTotal(base, newItem, OTHER_PSEUDO_STATS.BLOCK);
    newItem.armourBLOCK = total;
  }
}
function calcBase(item, inStat, statRefs, useQuality = true) {
  const { incr, flat } = calcPropBase(statRefs, item);
  const base = calcFlat(inStat ?? 0, incr.value, useQuality ? item.quality ?? 0 : 0) - flat.value;
  return base;
}
function calcTotal(base, item, statRefs, useQuality = true, inverted = false) {
  const { incr, flat } = calcPropBase(statRefs, item);
  const damage = calcIncreased(
    base + flat.value,
    incr.value,
    useQuality ? item.quality ?? 0 : 0,
    inverted
  );
  return damage;
}

// core/ee2/web/price-check/item-editor/augment.ts
function useAugment(item, augment, index) {
  if (!item.augmentSockets || item.augmentSockets.augments.length < index) {
    throw new Error("Augment index out of bounds");
  }
  const oldItem = JSON.parse(JSON.stringify(item));
  item.newMods = item.newMods.filter(
    (mod) => !INTERNAL_AUGMENT_TYPES.has(mod.info.type)
  );
  item.statsByType = item.statsByType.filter(
    (stat2) => !INTERNAL_AUGMENT_TYPES.has(stat2.type)
  );
  item.augmentSockets.augments[index] = augment;
  for (const thisAugment of item.augmentSockets.augments) {
    if (!thisAugment) continue;
    const modInfo = {
      // need to keep pre-existing ones marked as non-added
      type: thisAugment.existing ? "rune" /* Augment */ : "added-rune" /* AddedAugment */,
      tags: []
    };
    parseStatsFromMod(
      thisAugment.displayString.split("\n"),
      item,
      {
        info: modInfo,
        stats: []
      },
      thisAugment.existing ? void 0 : thisAugment.baseItem
    );
  }
  item.statsByType = sumStatsByModType(item.newMods);
  recalculateItemProperties(item, oldItem);
}

// core/ee2/parser/utils.ts
function combinations(arr) {
  return arr.reduce(
    (acc, curr) => [...acc, ...acc.map((a) => [...a, curr])],
    [[]]
  );
}
function avg(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

// core/ee2/parser/Parser.ts
var LANGUAGE_DETECTOR = [
  {
    lang: "en",
    displayLang: "English",
    itemClassLine: "Item Class: ",
    rarityLine: "Rarity: "
  },
  {
    lang: "ru",
    displayLang: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
    itemClassLine: "\u041A\u043B\u0430\u0441\u0441 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430: ",
    rarityLine: "\u0420\u0435\u0434\u043A\u043E\u0441\u0442\u044C: "
  },
  {
    lang: "fr",
    displayLang: "Fran\xE7ais",
    itemClassLine: "Classe d'objet: ",
    rarityLine: "Raret\xE9: "
  },
  {
    lang: "de",
    displayLang: "Deutsch",
    itemClassLine: "Gegenstandsklasse: ",
    rarityLine: "Seltenheit: "
  },
  {
    lang: "pt",
    displayLang: "Portugu\xEAs (Brasil)",
    itemClassLine: "Classe do Item: ",
    rarityLine: "Raridade: "
  },
  {
    lang: "es",
    displayLang: "Espa\xF1ol",
    itemClassLine: "Clase de objeto: ",
    rarityLine: "Rareza: "
  },
  {
    lang: "th",
    displayLang: "\u0E44\u0E17\u0E22",
    itemClassLine: "\u0E0A\u0E19\u0E34\u0E14\u0E44\u0E2D\u0E40\u0E17\u0E21: ",
    rarityLine: "Rarity: "
  },
  {
    lang: "ko",
    displayLang: "\uD55C\uAD6D\uC5B4",
    itemClassLine: "\uC544\uC774\uD15C \uC885\uB958: ",
    rarityLine: "\uC544\uC774\uD15C \uD76C\uADC0\uB3C4: "
  },
  {
    lang: "cmn-Hant",
    displayLang: "\u6B63\u9AD4\u4E2D\u6587",
    itemClassLine: "\u7269\u54C1\u7A2E\u985E: ",
    rarityLine: "\u7A00\u6709\u5EA6: "
  },
  {
    lang: "cmn-Hans",
    displayLang: "\u666E\u901A\u8BDD",
    itemClassLine: "\u7269\u54C1\u7C7B\u522B: ",
    rarityLine: "Rarity: "
  },
  {
    lang: "ja",
    displayLang: "\u65E5\u672C\u8A9E",
    itemClassLine: "\u30A2\u30A4\u30C6\u30E0\u30AF\u30E9\u30B9: ",
    rarityLine: "\u30EC\u30A2\u30EA\u30C6\u30A3: "
  }
];
var parsers = [
  parseUnidentified,
  { virtual: parseSuperior },
  { virtual: parseExceptional },
  { virtual: parseRuneforged },
  parseSynthesised,
  parseCategoryByHelpText,
  { virtual: normalizeName },
  { virtual: findInDatabase },
  // -----------
  parseItemLevel,
  parseRequirements,
  parseTalismanTier,
  parseGem,
  parseArmour,
  parseWeapon,
  parseCaster,
  parseFlask,
  parseJewelery,
  parseCharmSlots,
  parseSpirit,
  parsePriceNote,
  parseTimelostRadius,
  parseStackSize,
  parseCorrupted,
  parseFoil,
  parseInfluence,
  parseMap,
  parseWaystone,
  parseSockets,
  parseAugmentSockets,
  parseHeistBlueprint,
  parseTrials,
  parseAreaLevel,
  parseAtzoatlRooms,
  parseMirroredTablet,
  parseFilledCoffin,
  parseMirrored,
  parseSanctified,
  parseSentinelCharge,
  parseLogbookArea,
  parseLogbookArea,
  parseLogbookArea,
  parseModifiers,
  // enchant
  parseModifiers,
  // augment
  parseModifiers,
  // implicit
  parseModifiers,
  // grant skill
  parseModifiers,
  // explicit
  { virtual: transformToLegacyModifiers },
  { virtual: parseFractured },
  { virtual: parseBlightedMap },
  { virtual: applyAugmentSockets },
  { virtual: applyElementalAdded },
  { virtual: pickCorrectVariant },
  { virtual: calcBasePercentile }
];
function parseClipboard(clipboard) {
  try {
    performance.mark("parse-start");
    let sections = itemTextToSections(clipboard);
    if (sections[0][2] === CLIENT_STRINGS.CANNOT_USE_ITEM) {
      sections[0].pop();
      sections[1].unshift(...sections[0]);
      sections.shift();
    }
    const parsed = parseNamePlate(sections[0]);
    if (!parsed.isOk()) return parsed;
    sections.shift();
    parsed.value.rawText = clipboard;
    performance.mark("parse-start-parsers");
    for (const parser of parsers) {
      if (typeof parser === "object") {
        const error = parser.virtual(parsed.value);
        if (error) return error;
        continue;
      }
      for (const section of sections) {
        const result = parser(section, parsed.value);
        if (result === "SECTION_PARSED") {
          sections = sections.filter((s2) => s2 !== section);
          break;
        } else if (result === "PARSER_SKIPPED") {
          break;
        }
      }
    }
    performance.mark("parse-end");
    return Object.freeze(parsed);
  } catch (e) {
    console.log(e);
    return err("item.parse_error");
  }
}
function itemTextToSections(text) {
  performance.mark("itemTextToSections");
  const lines = text.split(/\r?\n/);
  if (lines[lines.length - 1] === "") {
    lines.pop();
  }
  const sections = [[]];
  lines.reduce((section, line) => {
    if (line !== "--------") {
      section.push(line);
      return section;
    } else {
      const section2 = [];
      sections.push(section2);
      return section2;
    }
  }, sections[0]);
  return sections.filter((section) => section.length);
}
function normalizeName(item) {
  performance.mark("normalizeName");
  if (item.rarity === "Magic" /* Magic */) {
    const baseType = magicBasetype(item.name);
    if (baseType) {
      item.name = baseType;
    }
  }
  if (item.rarity === "Normal" /* Normal */ || item.rarity === "Rare" /* Rare */) {
    if (item.baseType) {
      if (CLIENT_STRINGS_REF.MAP_BLIGHTED.test(item.baseType)) {
        item.baseType = CLIENT_STRINGS_REF.MAP_BLIGHTED.exec(item.baseType)[1];
      } else if (CLIENT_STRINGS_REF.MAP_BLIGHT_RAVAGED.test(item.baseType)) {
        item.baseType = CLIENT_STRINGS_REF.MAP_BLIGHT_RAVAGED.exec(item.baseType)[1];
      } else if (CLIENT_STRINGS.MAP_BLIGHTED.test(item.baseType)) {
        item.baseType = CLIENT_STRINGS.MAP_BLIGHTED.exec(item.baseType)[1];
      } else if (CLIENT_STRINGS.MAP_BLIGHT_RAVAGED.test(item.baseType)) {
        item.baseType = CLIENT_STRINGS.MAP_BLIGHT_RAVAGED.exec(item.baseType)[1];
      }
    } else {
      if (CLIENT_STRINGS_REF.MAP_BLIGHTED.test(item.name)) {
        item.name = CLIENT_STRINGS_REF.MAP_BLIGHTED.exec(item.name)[1];
      } else if (CLIENT_STRINGS_REF.MAP_BLIGHT_RAVAGED.test(item.name)) {
        item.name = CLIENT_STRINGS_REF.MAP_BLIGHT_RAVAGED.exec(item.name)[1];
      } else if (CLIENT_STRINGS.MAP_BLIGHTED.test(item.name)) {
        item.name = CLIENT_STRINGS.MAP_BLIGHTED.exec(item.name)[1];
      } else if (CLIENT_STRINGS.MAP_BLIGHT_RAVAGED.test(item.name)) {
        item.name = CLIENT_STRINGS.MAP_BLIGHT_RAVAGED.exec(item.name)[1];
      }
    }
  }
  if (item.category === "Metamorph Sample" /* MetamorphSample */) {
    if (CLIENT_STRINGS.METAMORPH_BRAIN.test(item.name)) {
      item.name = "Metamorph Brain";
    } else if (CLIENT_STRINGS.METAMORPH_EYE.test(item.name)) {
      item.name = "Metamorph Eye";
    } else if (CLIENT_STRINGS.METAMORPH_LUNG.test(item.name)) {
      item.name = "Metamorph Lung";
    } else if (CLIENT_STRINGS.METAMORPH_HEART.test(item.name)) {
      item.name = "Metamorph Heart";
    } else if (CLIENT_STRINGS.METAMORPH_LIVER.test(item.name)) {
      item.name = "Metamorph Liver";
    }
  }
}
function findInDatabase(item) {
  performance.mark("findInDatabase");
  let info;
  if (item.category === "Divination Card" /* DivinationCard */) {
    info = ITEM_BY_REF("DIVINATION_CARD", item.name);
  } else if (item.category === "Captured Beast" /* CapturedBeast */) {
    info = ITEM_BY_REF("CAPTURED_BEAST", item.baseType ?? item.name);
  } else if (item.category && GEM.has(item.category)) {
    info = ITEM_BY_REF("GEM", item.name);
  } else if (item.category === "Metamorph Sample" /* MetamorphSample */) {
    info = ITEM_BY_REF("ITEM", item.name);
  } else if (item.category === "Voidstone" /* Voidstone */) {
    info = ITEM_BY_REF("ITEM", "Charged Compass");
  } else if (item.rarity === "Unique" /* Unique */ && !item.isUnidentified) {
    info = ITEM_BY_REF("UNIQUE", item.name);
  } else {
    info = ITEM_BY_REF("ITEM", item.baseType ?? item.name);
  }
  if (!info?.length) {
    if (item.category === "Divination Card" /* DivinationCard */) {
      info = ITEM_BY_TRANSLATED("DIVINATION_CARD", item.name);
    } else if (item.category === "Captured Beast" /* CapturedBeast */) {
      info = ITEM_BY_TRANSLATED("CAPTURED_BEAST", item.baseType ?? item.name);
    } else if (item.category && GEM.has(item.category)) {
      info = ITEM_BY_TRANSLATED("GEM", item.name);
    } else if (item.category === "Metamorph Sample" /* MetamorphSample */) {
      info = ITEM_BY_TRANSLATED("ITEM", item.name);
    } else if (item.category === "Voidstone" /* Voidstone */) {
      info = ITEM_BY_TRANSLATED("ITEM", "Charged Compass");
    } else if (item.rarity === "Unique" /* Unique */ && !item.isUnidentified) {
      info = ITEM_BY_TRANSLATED("UNIQUE", item.name);
    } else {
      info = ITEM_BY_TRANSLATED("ITEM", item.baseType ?? item.name);
    }
  }
  if (!info?.length) {
    info = TRADE_ITEM_BY_REF({
      name: item.name,
      category: item.category,
      rarity: item.rarity,
      baseType: item.baseType
    });
    if (!info?.length) {
      return err("item.unknown");
    }
  }
  if (info[0].unique) {
    const uniqueInfo = info.filter(
      (info2) => info2.unique.base === item.baseType
    );
    if (uniqueInfo?.length) {
      info = uniqueInfo;
    } else if (item.baseType) {
      const baseInfo = ITEM_BY_TRANSLATED("ITEM", item.baseType);
      if (baseInfo?.length) {
        info = info.filter((info2) => info2.unique.base === baseInfo[0].refName);
      }
    }
  }
  item.infoVariants = info;
  item.info = info[0];
  if (!item.category || item.info.craftable?.category === "BrequelFruit" /* Wombgift */) {
    if (item.info.craftable) {
      item.category = item.info.craftable.category;
    } else if (item.info.unique) {
      item.category = ITEM_BY_REF(
        "ITEM",
        item.info.unique.base
      )[0].craftable.category;
    }
  }
}
function parseMap(section, item) {
  performance.mark("parseMap");
  if (section[0].startsWith(CLIENT_STRINGS.MAP_TIER)) {
    item.mapTier = Number(section[0].slice(CLIENT_STRINGS.MAP_TIER.length));
    return "SECTION_PARSED";
  }
  return "SECTION_SKIPPED";
}
function parseWaystone(section, item) {
  performance.mark("parseWaystone");
  if (section[0].startsWith(CLIENT_STRINGS.WAYSTONE_REVIVES) && item.info.map?.tier) {
    item.mapTier = item.info.map.tier;
    for (const line of section) {
      if (line.startsWith(CLIENT_STRINGS.WAYSTONE_REVIVES)) {
        item.mapRevives = parseInt(line.slice(CLIENT_STRINGS.WAYSTONE_REVIVES.length), 10);
        continue;
      }
      if (line.startsWith(CLIENT_STRINGS.WAYSTONE_PACK_SIZE)) {
        item.mapPackSize = parseInt(
          line.slice(CLIENT_STRINGS.WAYSTONE_PACK_SIZE.length),
          10
        );
        continue;
      }
      if (line.startsWith(CLIENT_STRINGS.WAYSTONE_MAGIC_MONSTERS)) {
        item.mapMagicMonsters = parseInt(
          line.slice(CLIENT_STRINGS.WAYSTONE_MAGIC_MONSTERS.length),
          10
        );
        continue;
      }
      if (line.startsWith(CLIENT_STRINGS.WAYSTONE_RARE_MONSTERS)) {
        item.mapRareMonsters = parseInt(
          line.slice(CLIENT_STRINGS.WAYSTONE_RARE_MONSTERS.length),
          10
        );
        continue;
      }
      if (line.startsWith(CLIENT_STRINGS.WAYSTONE_DROP_CHANCE)) {
        item.mapDropChance = parseInt(
          line.slice(CLIENT_STRINGS.WAYSTONE_DROP_CHANCE.length),
          10
        );
        continue;
      }
      if (line.startsWith(CLIENT_STRINGS.WAYSTONE_RARITY)) {
        item.mapItemRarity = parseInt(
          line.slice(CLIENT_STRINGS.WAYSTONE_RARITY.length),
          10
        );
        continue;
      }
      if (line.startsWith(CLIENT_STRINGS.WAYSTONE_MONSTER_RARITY)) {
        item.mapMonsterRarity = parseInt(
          line.slice(CLIENT_STRINGS.WAYSTONE_MONSTER_RARITY.length),
          10
        );
        continue;
      }
      if (line.startsWith(CLIENT_STRINGS.WAYSTONE_EFFECTIVENESS)) {
        item.mapEffectiveness = parseInt(
          line.slice(CLIENT_STRINGS.WAYSTONE_EFFECTIVENESS.length),
          10
        );
        continue;
      }
    }
    return "SECTION_PARSED";
  }
  return "SECTION_SKIPPED";
}
function parseBlightedMap(item) {
  performance.mark("parseBlightedMap");
  if (item.category !== "Map" /* Map */) return;
  const calc = item.statsByType.find(
    (calc2) => calc2.type === "implicit" /* Implicit */ && calc2.stat.ref.startsWith("Area is infested with Fungal Growths")
  );
  if (calc !== void 0) {
    if (calc.sources[0].contributes.value === 9) {
      item.mapBlighted = "Blight-ravaged";
      item.info.icon = ITEM_BY_REF("ITEM", "Blight-ravaged Map")[0].icon;
    } else {
      item.mapBlighted = "Blighted";
      item.info.icon = ITEM_BY_REF("ITEM", "Blighted Map")[0].icon;
    }
  }
}
function parseFractured(item) {
  performance.mark("parseFractured");
  if (item.newMods.some((mod) => mod.info.type === "fractured" /* Fractured */)) {
    item.isFractured = true;
  }
}
function pickCorrectVariant(item) {
  performance.mark("pickCorrectVariant");
  if (!item.info.disc) return;
  for (const variant of item.infoVariants) {
    const cond = variant.disc;
    if (cond.propAR && !item.armourAR) continue;
    if (cond.propEV && !item.armourEV) continue;
    if (cond.propES && !item.armourES) continue;
    if (cond.mapTier === "W" && !(item.mapTier <= 5)) continue;
    if (cond.mapTier === "Y" && !(item.mapTier >= 6 && item.mapTier <= 10))
      continue;
    if (cond.mapTier === "R" && !(item.mapTier >= 11)) continue;
    if (cond.hasImplicit && !item.statsByType.some(
      (calc) => calc.type === "implicit" /* Implicit */ && calc.stat.ref === cond.hasImplicit.ref
    ))
      continue;
    if (cond.hasExplicit && !item.statsByType.some(
      (calc) => calc.type === "explicit" /* Explicit */ && calc.stat.ref === cond.hasExplicit.ref
    ))
      continue;
    if (cond.sectionText && !item.rawText.includes(cond.sectionText)) continue;
    item.info = variant;
  }
}
function parseNamePlate(section) {
  performance.mark("parseNamePlate");
  let line = section.shift();
  let missingItemClass = false;
  if (!line?.startsWith(CLIENT_STRINGS.ITEM_CLASS)) {
    if (line && section.unshift(line) && isItemMissingItemClass(section)) {
      missingItemClass = true;
    } else {
      console.log(section);
      const langFound = LANGUAGE_DETECTOR.find(
        ({ rarityLine }) => section[1].startsWith(rarityLine)
      );
      if (langFound) {
        return err(
          `item.wrong_language|${langFound.displayLang}|${LANGUAGE_DETECTOR.find(({ lang }) => lang === AppConfig().language).displayLang}`
        );
      }
      return err("item.parse_error");
    }
  }
  line = section.shift();
  let rarityText;
  if (line?.startsWith(CLIENT_STRINGS.RARITY)) {
    rarityText = line.slice(CLIENT_STRINGS.RARITY.length);
    line = section.shift();
  }
  let name;
  if (line != null) {
    name = markupConditionParser(line);
  } else {
    return err("item.parse_error");
  }
  line = section.shift();
  const baseType = line && markupConditionParser(line);
  const item = {
    rarity: void 0,
    category: void 0,
    name,
    baseType,
    isUnidentified: false,
    isCorrupted: false,
    newMods: [],
    statsByType: [],
    unknownModifiers: [],
    influences: [],
    info: void 0,
    infoVariants: void 0,
    rawText: void 0
  };
  switch (rarityText) {
    case CLIENT_STRINGS.RARITY_CURRENCY:
      item.category = "Currency" /* Currency */;
      break;
    case CLIENT_STRINGS.RARITY_DIVCARD:
      item.category = "Divination Card" /* DivinationCard */;
      break;
    case CLIENT_STRINGS.RARITY_GEM:
      item.category = "Gem" /* Gem */;
      break;
    case CLIENT_STRINGS.RARITY_NORMAL:
    case CLIENT_STRINGS.RARITY_QUEST:
      item.rarity = "Normal" /* Normal */;
      break;
    case CLIENT_STRINGS.RARITY_MAGIC:
      item.rarity = "Magic" /* Magic */;
      break;
    case CLIENT_STRINGS.RARITY_RARE:
      item.rarity = "Rare" /* Rare */;
      break;
    case CLIENT_STRINGS.RARITY_UNIQUE:
      item.rarity = "Unique" /* Unique */;
      break;
  }
  if (missingItemClass) {
    item.category = "Gem" /* Gem */;
  }
  return ok(item);
}
function parseInfluence(section, item) {
  performance.mark("parseInfluence");
  if (section.length <= 2) {
    const countBefore = item.influences.length;
    for (const line of section) {
      switch (line) {
        case CLIENT_STRINGS.INFLUENCE_CRUSADER:
          item.influences.push("Crusader" /* Crusader */);
          break;
        case CLIENT_STRINGS.INFLUENCE_ELDER:
          item.influences.push("Elder" /* Elder */);
          break;
        case CLIENT_STRINGS.INFLUENCE_SHAPER:
          item.influences.push("Shaper" /* Shaper */);
          break;
        case CLIENT_STRINGS.INFLUENCE_HUNTER:
          item.influences.push("Hunter" /* Hunter */);
          break;
        case CLIENT_STRINGS.INFLUENCE_REDEEMER:
          item.influences.push("Redeemer" /* Redeemer */);
          break;
        case CLIENT_STRINGS.INFLUENCE_WARLORD:
          item.influences.push("Warlord" /* Warlord */);
          break;
      }
    }
    if (countBefore < item.influences.length) {
      return "SECTION_PARSED";
    }
  }
  return "SECTION_SKIPPED";
}
function parseCorrupted(section, item) {
  performance.mark("parseCorrupted");
  if (section[0].trim() === CLIENT_STRINGS.CORRUPTED || section[0].trim() === CLIENT_STRINGS.DOUBLE_CORRUPTED) {
    item.isCorrupted = true;
    return "SECTION_PARSED";
  } else if (section[0] === CLIENT_STRINGS.UNMODIFIABLE) {
    item.isCorrupted = true;
    item.isUnmodifiable = true;
    return "SECTION_PARSED";
  }
  return "SECTION_SKIPPED";
}
function parseFoil(section, item) {
  performance.mark("parseFoil");
  if (item.rarity !== "Unique" /* Unique */) {
    return "PARSER_SKIPPED";
  }
  if (section[0] === CLIENT_STRINGS.FOIL_UNIQUE) {
    item.isFoil = true;
    return "SECTION_PARSED";
  }
  return "SECTION_SKIPPED";
}
function parseUnidentified(section, item) {
  performance.mark("parseUnidentified");
  const match2 = section[0].match(CLIENT_STRINGS.UNIDENTIFIED);
  if (match2) {
    item.isUnidentified = true;
    if (match2.groups.tier) {
      item.unidentifiedTier = Number(match2.groups.tier);
    }
    return "SECTION_PARSED";
  }
  return "SECTION_SKIPPED";
}
function parseItemLevel(section, item) {
  performance.mark("parseItemLevel");
  let prefix = CLIENT_STRINGS.ITEM_LEVEL;
  if (item.info.refName === "Filled Coffin") {
    prefix = CLIENT_STRINGS.CORPSE_LEVEL;
  }
  for (const line of section) {
    if (line.startsWith(prefix)) {
      item.itemLevel = Number(line.slice(prefix.length));
      return "SECTION_PARSED";
    }
  }
  return "SECTION_SKIPPED";
}
function parseRequirements(section, item) {
  performance.mark("parseRequirements");
  if (!section[0].startsWith(CLIENT_STRINGS.REQUIRES)) {
    return "SECTION_SKIPPED";
  }
  if (item.category && GEM.has(item.category)) {
    return "SECTION_SKIPPED";
  }
  const match2 = section[0].match(CLIENT_STRINGS.REQUIRES_LINE);
  if (!match2) {
    throw new Error("Failed to parse requirements");
  }
  item.requires = {
    level: parseInt(match2.groups.level ?? "0"),
    str: parseInt(match2.groups.str ?? "0"),
    dex: parseInt(match2.groups.dex ?? "0"),
    int: parseInt(match2.groups.int ?? "0")
  };
  return "SECTION_PARSED";
}
function parseTalismanTier(section, item) {
  performance.mark("parseTalismanTier");
  if (section[0].startsWith(CLIENT_STRINGS.TALISMAN_TIER)) {
    item.talismanTier = Number(section[0].slice(CLIENT_STRINGS.TALISMAN_TIER.length));
    return "SECTION_PARSED";
  }
  return "SECTION_SKIPPED";
}
function parseGem(section, item) {
  performance.mark("parseGem");
  if (item.category !== "Gem" /* Gem */ && item.category !== "Meta Gem" /* MetaGem */ && item.category !== "UncutSkillGem" /* UncutGem */) {
    return "PARSER_SKIPPED";
  }
  const gemLevelLineNumber = item.category === "Gem" /* Gem */ || item.category === "Meta Gem" /* MetaGem */ ? 1 : 0;
  if (section[gemLevelLineNumber]?.startsWith(CLIENT_STRINGS.GEM_LEVEL)) {
    item.gemLevel = parseInt(
      section[gemLevelLineNumber].slice(CLIENT_STRINGS.GEM_LEVEL.length),
      10
    );
    parseQualityNested(section, item);
    return "SECTION_PARSED";
  }
  return "SECTION_SKIPPED";
}
function parseStackSize(section, item) {
  performance.mark("parseStackSize");
  if (item.rarity !== "Normal" /* Normal */ && item.category !== "Currency" /* Currency */ && item.category !== "Divination Card" /* DivinationCard */ && item.category !== "MapFragment" /* MapFragment */) {
    return "PARSER_SKIPPED";
  }
  if (section[0].startsWith(CLIENT_STRINGS.STACK_SIZE)) {
    const [value, max] = section[0].slice(CLIENT_STRINGS.STACK_SIZE.length).replace(/[^\d/]/g, "").split("/").map(Number);
    if (item.info.refName !== "Idol of Estazunti") {
      item.stackSize = { value, max };
    }
    return "SECTION_PARSED";
  }
  return "SECTION_SKIPPED";
}
function parseAugmentSockets(section, item) {
  performance.mark("parseAugmentSockets");
  const categoryMax = getMaxSockets(item);
  if (!categoryMax) return "PARSER_SKIPPED";
  if (section[0].startsWith(CLIENT_STRINGS.SOCKETS)) {
    const sockets = section[0].slice(CLIENT_STRINGS.SOCKETS.length).trimEnd();
    const current = sockets.split("S").length - 1;
    if (!itemIsModifiable(item)) {
      item.augmentSockets = {
        empty: 0,
        current,
        normal: categoryMax,
        augments: Array(current).fill(null)
      };
    } else {
      item.augmentSockets = {
        empty: 0,
        current,
        normal: categoryMax,
        augments: Array(categoryMax > current ? categoryMax : current).fill(
          null
        )
      };
    }
    return "SECTION_PARSED";
  }
  if (categoryMax && itemIsModifiable(item)) {
    item.augmentSockets = {
      empty: categoryMax,
      current: 0,
      normal: categoryMax,
      augments: Array(categoryMax).fill(null)
    };
  }
  return "SECTION_SKIPPED";
}
function parseSockets(section, item) {
  performance.mark("parseSockets");
  if (item.category && GEM.has(item.category) && section[0].startsWith(CLIENT_STRINGS.SOCKETS)) {
    let sockets = section[0].slice(CLIENT_STRINGS.SOCKETS.length).trimEnd();
    sockets = sockets.replace(/[^ -]/g, "#");
    item.gemSockets = {
      number: sockets.split("#").length - 1,
      white: sockets.split("W").length - 1,
      linked: void 0
    };
    if (sockets === "#-#-#-#-#-#") {
      item.gemSockets.linked = 6;
    } else if (sockets === "# #-#-#-#-#" || sockets === "#-#-#-#-# #" || sockets === "#-#-#-#-#") {
      item.gemSockets.linked = 5;
    }
    return "SECTION_PARSED";
  }
  return "SECTION_SKIPPED";
}
function parseQualityNested(section, item) {
  performance.mark("parseQualityNested");
  for (const line of section) {
    if (line.startsWith(CLIENT_STRINGS.QUALITY)) {
      item.quality = parseInt(line.slice(CLIENT_STRINGS.QUALITY.length), 10);
      if (item.category === "Ring" /* Ring */ || item.category === "Amulet" /* Amulet */ || item.category === "Jewel" /* Jewel */) {
        const catalysts = item.category === "Jewel" /* Jewel */ ? CATALYST_TYPES.Refined : CATALYST_TYPES.Normal;
        for (const catalyst of catalysts) {
          for (const tag of CATALYST_TO_TAG[catalyst.tags[1]]) {
            if (line.includes(tag)) {
              item.qualityType = catalyst.tags[1];
              return;
            }
          }
        }
      }
      return;
    }
  }
}
function parseArmour(section, item) {
  performance.mark("parseArmour");
  let isParsed = "SECTION_SKIPPED";
  for (const line of section) {
    if (line.startsWith(CLIENT_STRINGS.ARMOUR)) {
      item.armourAR = parseInt(line.slice(CLIENT_STRINGS.ARMOUR.length), 10);
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.EVASION)) {
      item.armourEV = parseInt(line.slice(CLIENT_STRINGS.EVASION.length), 10);
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.ENERGY_SHIELD)) {
      item.armourES = parseInt(line.slice(CLIENT_STRINGS.ENERGY_SHIELD.length), 10);
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.BLOCK_CHANCE)) {
      item.armourBLOCK = parseInt(line.slice(CLIENT_STRINGS.BLOCK_CHANCE.length), 10);
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.RUNIC_WARD)) {
      item.armourRW = parseInt(line.slice(CLIENT_STRINGS.RUNIC_WARD.length), 10);
      isParsed = "SECTION_PARSED";
      continue;
    }
  }
  if (isParsed === "SECTION_PARSED") {
    parseQualityNested(section, item);
  }
  if (item.rarity === "Unique") {
    item.armourAR = void 0;
    item.armourEV = void 0;
    item.armourES = void 0;
    item.armourRW = void 0;
    item.armourBLOCK = void 0;
  }
  return isParsed;
}
function parseWeapon(section, item) {
  performance.mark("parseWeapon");
  let isParsed = "SECTION_SKIPPED";
  for (const line of section) {
    if (line.startsWith(CLIENT_STRINGS.CRIT_CHANCE)) {
      item.weaponCRIT = parseFloat(line.slice(CLIENT_STRINGS.CRIT_CHANCE.length));
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.ATTACK_SPEED)) {
      item.weaponAS = parseFloat(line.slice(CLIENT_STRINGS.ATTACK_SPEED.length));
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.PHYSICAL_DAMAGE)) {
      item.weaponPHYSICAL = getRollOrMinmaxAvg(
        line.slice(CLIENT_STRINGS.PHYSICAL_DAMAGE.length).split(CLIENT_STRINGS.HYPHEN).map((str) => parseInt(str.replace(/[^\d]/g, ""), 10))
      );
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.ELEMENTAL_DAMAGE)) {
      item.weaponELEMENTAL = line.slice(CLIENT_STRINGS.ELEMENTAL_DAMAGE.length).split(", ").map(
        (element) => getRollOrMinmaxAvg(
          element.split(CLIENT_STRINGS.HYPHEN).map((str) => parseInt(str.replace(/[^\d]/g, ""), 10))
        )
      ).reduce((sum, x) => sum + x, 0);
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.FIRE_DAMAGE)) {
      const fireDamage = line.slice(CLIENT_STRINGS.FIRE_DAMAGE.length).split(", ").map(
        (element) => getRollOrMinmaxAvg(
          element.split(CLIENT_STRINGS.HYPHEN).map((str) => parseInt(str.replace(/[^\d]/g, ""), 10))
        )
      ).reduce((sum, x) => sum + x, 0);
      if (item.weaponELEMENTAL) {
        item.weaponELEMENTAL = fireDamage + item.weaponELEMENTAL;
      } else {
        item.weaponELEMENTAL = fireDamage;
      }
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.COLD_DAMAGE)) {
      const coldDamage = line.slice(CLIENT_STRINGS.COLD_DAMAGE.length).split(", ").map(
        (element) => getRollOrMinmaxAvg(
          element.split(CLIENT_STRINGS.HYPHEN).map((str) => parseInt(str.replace(/[^\d]/g, ""), 10))
        )
      ).reduce((sum, x) => sum + x, 0);
      if (item.weaponELEMENTAL) {
        item.weaponELEMENTAL = coldDamage + item.weaponELEMENTAL;
      } else {
        item.weaponELEMENTAL = coldDamage;
      }
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.LIGHTNING_DAMAGE)) {
      const lightningDamage = line.slice(CLIENT_STRINGS.LIGHTNING_DAMAGE.length).split(", ").map(
        (element) => getRollOrMinmaxAvg(
          element.split(CLIENT_STRINGS.HYPHEN).map((str) => parseInt(str.replace(/[^\d]/g, ""), 10))
        )
      ).reduce((sum, x) => sum + x, 0);
      if (item.weaponELEMENTAL) {
        item.weaponELEMENTAL = lightningDamage + item.weaponELEMENTAL;
      } else {
        item.weaponELEMENTAL = lightningDamage;
      }
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.RELOAD_SPEED)) {
      item.weaponRELOAD = parseFloat(line.slice(CLIENT_STRINGS.RELOAD_SPEED.length));
      isParsed = "SECTION_PARSED";
      continue;
    }
    if (line.startsWith(CLIENT_STRINGS.BASE_SPIRIT)) {
      item.weaponSPIRIT = parseInt(line.slice(CLIENT_STRINGS.BASE_SPIRIT.length), 10);
      isParsed = "SECTION_PARSED";
      continue;
    }
  }
  if (isParsed === "SECTION_PARSED") {
    parseQualityNested(section, item);
  }
  if (item.rarity === "Unique") {
    item.weaponELEMENTAL = void 0;
    item.weaponAS = void 0;
    item.weaponPHYSICAL = void 0;
    item.weaponCOLD = void 0;
    item.weaponLIGHTNING = void 0;
    item.weaponFIRE = void 0;
    item.weaponCRIT = void 0;
    item.weaponRELOAD = void 0;
    item.weaponSPIRIT = void 0;
  }
  return isParsed;
}
function parseCaster(section, item) {
  performance.mark("parseCaster");
  if (item.category !== "Wand" /* Wand */ && item.category !== "Sceptre" /* Sceptre */ && item.category !== "Staff" /* Staff */)
    return "PARSER_SKIPPED";
  if (section.length === 1 && section[0].startsWith(CLIENT_STRINGS.QUALITY)) {
    parseQualityNested(section, item);
    return "SECTION_PARSED";
  }
  return "SECTION_SKIPPED";
}
function parseLogbookArea(section, item) {
  performance.mark("parseLogbookArea");
  if (item.info.refName !== "Expedition Logbook") return "PARSER_SKIPPED";
  if (section.length < 3) return "SECTION_SKIPPED";
  const faction = STAT_BY_MATCH_STR(section[1]);
  if (!faction) return "SECTION_SKIPPED";
  const areaMods = [
    {
      info: { tags: [], type: "pseudo" /* Pseudo */ },
      stats: [
        {
          stat: faction.stat,
          translation: faction.matcher
        }
      ]
    }
  ];
  const { modType, lines } = parseModType(section.slice(2));
  for (const line of lines) {
    const found = tryParseTranslation(
      { string: line, unscalable: false },
      modType,
      void 0
    );
    if (found) {
      areaMods.push({
        info: { tags: [], type: modType },
        stats: [found]
      });
    }
  }
  areaMods.shift();
  if (areaMods.length) {
    if (!item.logbookAreaMods) {
      item.logbookAreaMods = [areaMods];
    } else {
      item.logbookAreaMods.push(areaMods);
    }
  }
  return "SECTION_PARSED";
}
function parseModifiers(section, item) {
  performance.mark("parseModifiers");
  if (item.rarity !== "Normal" /* Normal */ && item.rarity !== "Magic" /* Magic */ && item.rarity !== "Rare" /* Rare */ && item.rarity !== "Unique" /* Unique */) {
    return "PARSER_SKIPPED";
  }
  const recognizedLine = section.find(
    (line) => line.endsWith(ENCHANT_LINE) || line.endsWith(AUGMENT_LINE) || line.startsWith(CLIENT_STRINGS.GRANTS_SKILL) || isModInfoLine(line)
  );
  if (!recognizedLine) {
    return "SECTION_SKIPPED";
  }
  if (isModInfoLine(recognizedLine)) {
    for (const { modLine, statLines } of groupLinesByMod(section)) {
      const { modType, lines } = parseModType(statLines);
      const modInfo = parseModInfoLine(modLine, modType);
      if (item.category === "Relic" /* Relic */ && modInfo.type === "explicit" /* Explicit */) {
        modInfo.type = "sanctum" /* Sanctum */;
      }
      parseStatsFromMod(lines, item, { info: modInfo, stats: [] });
      if (modType === "veiled" /* Veiled */) {
        item.isVeiled = true;
      }
    }
  } else {
    const { lines } = parseModType(section);
    const modInfo = {
      type: recognizedLine.endsWith(ENCHANT_LINE) ? "enchant" /* Enchant */ : recognizedLine.startsWith(CLIENT_STRINGS.GRANTS_SKILL) ? "skill" /* Skill */ : "rune" /* Augment */,
      tags: []
    };
    parseStatsFromMod(lines, item, { info: modInfo, stats: [] });
  }
  return "SECTION_PARSED";
}
function applyAugmentSockets(item) {
  performance.mark("applyAugmentSockets");
  if (item.augmentSockets) {
    const augmentMods = item.newMods.filter(
      (mod) => mod.info.type === "rune" /* Augment */
    );
    const augmentStats = item.statsByType.filter((calc) => calc.type === "rune" /* Augment */).filter((calc) => !calc.stat.ref.startsWith("Bonded"));
    let statCombinations = combinations(augmentStats).filter((f) => f.length).toSorted((a, b) => b.length - a.length);
    const augs = [];
    for (let i = 0; i < statCombinations.length; ) {
      const foundAugs = determineAugments(augmentMods[0], statCombinations[i]);
      if (foundAugs.length) {
        augs.push(foundAugs);
        for (const combStat of statCombinations[i]) {
          statCombinations = statCombinations.filter(
            (f) => f.find((s2) => s2 === combStat) === void 0
          );
        }
        i = 0;
        continue;
      }
      i++;
    }
    const augments = augs.map((augGroup) => {
      return buildEditorItems(
        augGroup,
        item.category ?? "Unknown" /* Unknown */,
        true
      );
    }).flat();
    if (augments.length < Math.max(item.augmentSockets.current, item.augmentSockets.normal)) {
      const emptyAugments = item.isCorrupted ? item.augmentSockets.current - augments.length : Math.max(item.augmentSockets.current, item.augmentSockets.normal) - augments.length;
      for (let i = 0; i < emptyAugments; i++) {
        augments.push(null);
      }
    }
    item.augmentSockets.empty = augments.filter(
      (augment) => augment === null
    ).length;
    item.augmentSockets.augments = augments;
  }
  if (item.augmentSockets && (item.augmentSockets.empty === item.augmentSockets.normal || item.augmentSockets.empty === item.augmentSockets.current && item.augmentSockets.current > item.augmentSockets.normal) && item.rarity !== "Unique" /* Unique */) {
    const augmentBases = getSavedAugments(item);
    const editorItems = augmentBases.map((base) => {
      if (!base) return null;
      return buildEditorItems([base], item.category ?? "Unknown" /* Unknown */)[0];
    });
    if (!editorItems.length || editorItems.every((item2) => item2 === null)) {
      return;
    }
    const allSameAugment = new Set(augmentBases).size === 1;
    const augmentCountToApply = itemIsModifiable(item) && item.augmentSockets.normal > item.augmentSockets.current ? item.augmentSockets.normal : item.augmentSockets.current;
    if (allSameAugment) {
      const augmentToApply = editorItems[0];
      for (let i = 0; i < augmentCountToApply; i++) {
        useAugment(item, augmentToApply, i);
      }
    } else {
      for (let i = 0; i < augmentCountToApply; i++) {
        if (!editorItems[i]) continue;
        useAugment(item, editorItems[i], i);
      }
    }
  }
}
function parseMirrored(section, item) {
  performance.mark("parseMirrored");
  if (section.length === 1) {
    if (section[0] === CLIENT_STRINGS.MIRRORED) {
      item.isMirrored = true;
      return "SECTION_PARSED";
    }
  }
  return "SECTION_SKIPPED";
}
function parseSanctified(section, item) {
  performance.mark("parseSanctified");
  if (section.length === 1) {
    if (section[0] === CLIENT_STRINGS.SANCTIFIED) {
      item.isSanctified = true;
      return "SECTION_PARSED";
    }
  }
  return "SECTION_SKIPPED";
}
function parseFlask(section, item) {
  performance.mark("parseFlask");
  let isParsed = "SECTION_SKIPPED";
  for (const line of section) {
    if (CLIENT_STRINGS.FLASK_CHARGES.test(line)) {
      isParsed = "SECTION_PARSED";
      break;
    }
  }
  if (isParsed) {
    parseQualityNested(section, item);
  }
  return isParsed;
}
function parseJewelery(section, item) {
  performance.mark("parseJewelery");
  if (item.category !== "Amulet" /* Amulet */ && item.category !== "Ring" /* Ring */ && item.category !== "Belt" /* Belt */) {
    return "PARSER_SKIPPED";
  }
  for (const line of section) {
    if (line.startsWith(CLIENT_STRINGS.QUALITY.substring(0, CLIENT_STRINGS.QUALITY.indexOf(":")))) {
      return "SECTION_PARSED";
    }
  }
  return "SECTION_SKIPPED";
}
function parseCharmSlots(section, item) {
  performance.mark("parseCharmSlots");
  if (item.category !== "Belt" /* Belt */) return "PARSER_SKIPPED";
  let isParsed = "SECTION_SKIPPED";
  for (const line of section) {
    if (line.startsWith(CLIENT_STRINGS.CHARM_SLOTS)) {
      isParsed = "SECTION_PARSED";
      break;
    }
  }
  return isParsed;
}
function parseSpirit(section, item) {
  performance.mark("parseSpirit");
  if (item.category !== "Sceptre" /* Sceptre */) return "PARSER_SKIPPED";
  let isParsed = "SECTION_SKIPPED";
  for (const line of section) {
    if (line.startsWith(CLIENT_STRINGS.BASE_SPIRIT)) {
      isParsed = "SECTION_PARSED";
      break;
    }
  }
  return isParsed;
}
function parsePriceNote(section, item) {
  performance.mark("parsePriceNote");
  for (const line of section) {
    if (line.startsWith(CLIENT_STRINGS.PRICE_NOTE)) {
      item.note = line.slice(CLIENT_STRINGS.PRICE_NOTE.length);
      return "SECTION_PARSED";
    }
  }
  return "SECTION_SKIPPED";
}
function parseTimelostRadius(section, item) {
  performance.mark("parseTimelostRadius");
  if (item.category !== "Jewel" /* Jewel */) return "PARSER_SKIPPED";
  for (const line of section) {
    if (line.startsWith(CLIENT_STRINGS.TIMELESS_RADIUS)) {
      return "SECTION_PARSED";
    }
  }
  return "SECTION_SKIPPED";
}
function parseSentinelCharge(section, item) {
  performance.mark("parseSentinelCharge");
  if (item.category !== "Sentinel" /* Sentinel */) return "PARSER_SKIPPED";
  if (section.length === 1) {
    if (section[0].startsWith(CLIENT_STRINGS.SENTINEL_CHARGE)) {
      item.sentinelCharge = parseInt(
        section[0].slice(CLIENT_STRINGS.SENTINEL_CHARGE.length),
        10
      );
      return "SECTION_PARSED";
    }
  }
  return "SECTION_SKIPPED";
}
function parseSynthesised(section, item) {
  performance.mark("parseSynthesised");
  if (section.length === 1) {
    if (section[0] === CLIENT_STRINGS.SECTION_SYNTHESISED) {
      item.isSynthesised = true;
      if (item.baseType) {
        let baseTypeReg = CLIENT_STRINGS_REF.ITEM_SYNTHESISED.exec(item.baseType);
        if (!baseTypeReg || baseTypeReg.length < 2) {
          baseTypeReg = CLIENT_STRINGS.ITEM_SYNTHESISED.exec(item.baseType);
        }
        item.baseType = baseTypeReg[1];
      } else {
        let nameReg = CLIENT_STRINGS_REF.ITEM_SYNTHESISED.exec(item.name);
        if (!nameReg || nameReg.length < 2) {
          nameReg = CLIENT_STRINGS.ITEM_SYNTHESISED.exec(item.name);
        }
        item.name = nameReg[1];
      }
      return "SECTION_PARSED";
    }
  }
  return "SECTION_SKIPPED";
}
function parseSuperior(item) {
  performance.mark("parseSuperior");
  if (item.rarity === "Normal" /* Normal */ || item.rarity === "Magic" /* Magic */ && item.isUnidentified || item.rarity === "Rare" /* Rare */ && item.isUnidentified || item.rarity === "Unique" /* Unique */ && item.isUnidentified) {
    if (CLIENT_STRINGS_REF.ITEM_SUPERIOR.test(item.name)) {
      item.name = CLIENT_STRINGS_REF.ITEM_SUPERIOR.exec(item.name)[1];
    } else if (CLIENT_STRINGS.ITEM_SUPERIOR.test(item.name)) {
      item.name = CLIENT_STRINGS.ITEM_SUPERIOR.exec(item.name)[1];
    }
  }
}
function parseExceptional(item) {
  performance.mark("parseExceptional");
  if (item.rarity === "Normal" /* Normal */ || item.rarity === "Magic" /* Magic */ && item.isUnidentified || item.rarity === "Rare" /* Rare */ && item.isUnidentified || item.rarity === "Unique" /* Unique */ && item.isUnidentified) {
    if (CLIENT_STRINGS_REF.ITEM_EXCEPTIONAL.test(item.name)) {
      item.name = CLIENT_STRINGS_REF.ITEM_EXCEPTIONAL.exec(item.name)[1];
    } else if (CLIENT_STRINGS.ITEM_EXCEPTIONAL.test(item.name)) {
      item.name = CLIENT_STRINGS.ITEM_EXCEPTIONAL.exec(item.name)[1];
    }
  }
}
function parseRuneforged(item) {
  performance.mark("parseRuneforged");
  if (item.rarity === "Normal" /* Normal */ || item.rarity === "Magic" /* Magic */ || item.rarity === "Rare" /* Rare */ || item.rarity === "Unique" /* Unique */) {
  }
}
function parseCategoryByHelpText(section, item) {
  performance.mark("parseCategoryByHelpText");
  if (section[0] === CLIENT_STRINGS.BEAST_HELP) {
    item.category = "Captured Beast" /* CapturedBeast */;
    return "SECTION_PARSED";
  } else if (section[0] === CLIENT_STRINGS.METAMORPH_HELP) {
    item.category = "Metamorph Sample" /* MetamorphSample */;
    return "SECTION_PARSED";
  } else if (section[0] === CLIENT_STRINGS.VOIDSTONE_HELP) {
    item.category = "Voidstone" /* Voidstone */;
    return "SECTION_PARSED";
  }
  return "SECTION_SKIPPED";
}
function parseHeistBlueprint(section, item) {
  performance.mark("parseHeistBlueprint");
  if (item.category !== "Heist Blueprint" /* HeistBlueprint */) return "PARSER_SKIPPED";
  parseAreaLevelNested(section, item);
  if (!item.areaLevel) {
    return "SECTION_SKIPPED";
  }
  item.heist = {};
  for (const line of section) {
    if (line.startsWith(CLIENT_STRINGS.HEIST_TARGET)) {
      const targetText = line.slice(CLIENT_STRINGS.HEIST_TARGET.length);
      switch (targetText) {
        case CLIENT_STRINGS.HEIST_BLUEPRINT_ENCHANTS:
          item.heist.target = "Enchants";
          break;
        case CLIENT_STRINGS.HEIST_BLUEPRINT_GEMS:
          item.heist.target = "Gems";
          break;
        case CLIENT_STRINGS.HEIST_BLUEPRINT_REPLICAS:
          item.heist.target = "Replicas";
          break;
        case CLIENT_STRINGS.HEIST_BLUEPRINT_TRINKETS:
          item.heist.target = "Trinkets";
          break;
      }
    } else if (line.startsWith(CLIENT_STRINGS.HEIST_WINGS_REVEALED)) {
      item.heist.wingsRevealed = parseInt(
        line.slice(CLIENT_STRINGS.HEIST_WINGS_REVEALED.length),
        10
      );
    }
  }
  return "SECTION_PARSED";
}
function parseTrials(section, item) {
  performance.mark("parseTrials");
  if (item.info.refName !== "Djinn Barya" && item.info.refName !== "Inscribed Ultimatum") {
    return "PARSER_SKIPPED";
  }
  parseAreaLevelNested(section, item);
  if (!item.areaLevel) {
    return "SECTION_SKIPPED";
  }
  item.trials = {};
  for (const line of section) {
    if (line.startsWith(CLIENT_STRINGS.TRIAL_COUNT)) {
      item.trials.numberOfTrials = Number(line.slice(CLIENT_STRINGS.TRIAL_COUNT.length));
    } else if (item.info.refName === "Inscribed Ultimatum") {
      if (line.startsWith(CLIENT_STRINGS.ULTIMATUM_VICTORIOUS)) {
        item.trials.ultimatumHint = "Victorious";
      } else if (line.startsWith(CLIENT_STRINGS.ULTIMATUM_COWARDLY)) {
        item.trials.ultimatumHint = "Cowardly";
      } else if (line.startsWith(CLIENT_STRINGS.ULTIMATUM_DEADLY)) {
        item.trials.ultimatumHint = "Deadly";
      }
    }
  }
  return "SECTION_PARSED";
}
function parseAreaLevelNested(section, item) {
  performance.mark("parseAreaLevelNested");
  for (const line of section) {
    if (line.startsWith(CLIENT_STRINGS.AREA_LEVEL)) {
      item.areaLevel = Number(line.slice(CLIENT_STRINGS.AREA_LEVEL.length));
      break;
    }
  }
}
function parseAreaLevel(section, item) {
  performance.mark("parseAreaLevel");
  if (item.info.refName !== "Chronicle of Atzoatl" && item.info.refName !== "Expedition Logbook" && item.info.refName !== "Mirrored Tablet" && item.info.refName !== "Forbidden Tome")
    return "PARSER_SKIPPED";
  parseAreaLevelNested(section, item);
  return item.areaLevel ? "SECTION_PARSED" : "SECTION_SKIPPED";
}
function parseAtzoatlRooms(section, item) {
  performance.mark("parseAtzoatlRooms");
  if (item.info.refName !== "Chronicle of Atzoatl") return "PARSER_SKIPPED";
  if (section[0] !== CLIENT_STRINGS.INCURSION_OPEN) return "SECTION_SKIPPED";
  let state = 1 /* Open */;
  for (const line of section.slice(1)) {
    if (line === CLIENT_STRINGS.INCURSION_OBSTRUCTED) {
      state = 2 /* Obstructed */;
      continue;
    }
    const found = STAT_BY_MATCH_STR(line);
    if (found) {
      item.newMods.push({
        info: { tags: [], type: "pseudo" /* Pseudo */ },
        stats: [
          {
            stat: found.stat,
            translation: {
              string: state === 1 /* Open */ ? found.matcher.string : `${CLIENT_STRINGS.INCURSION_OBSTRUCTED} ${found.matcher.string}`
            },
            roll: {
              value: state,
              min: state,
              max: state,
              dp: false,
              unscalable: true
            }
          }
        ]
      });
    } else {
      item.unknownModifiers.push({
        text: line,
        type: "pseudo" /* Pseudo */
      });
    }
  }
  return "SECTION_PARSED";
}
function parseMirroredTablet(section, item) {
  performance.mark("parseMirroredTablet");
  if (item.info.refName !== "Mirrored Tablet") return "PARSER_SKIPPED";
  if (section.length < 8) return "SECTION_SKIPPED";
  for (const line of section) {
    const found = tryParseTranslation(
      { string: line, unscalable: true },
      "pseudo" /* Pseudo */,
      void 0
    );
    if (found) {
      item.newMods.push({
        info: { tags: [], type: "pseudo" /* Pseudo */ },
        stats: [found]
      });
    } else {
      item.unknownModifiers.push({
        text: line,
        type: "pseudo" /* Pseudo */
      });
    }
  }
  return "SECTION_PARSED";
}
function parseFilledCoffin(section, item) {
  performance.mark("parseFilledCoffin");
  if (item.info.refName !== "Filled Coffin") return "PARSER_SKIPPED";
  if (!section.some((line) => line.endsWith(IMPLICIT_LINE)))
    return "SECTION_SKIPPED";
  const { lines } = parseModType(section);
  const modInfo = {
    type: "necropolis" /* Necropolis */,
    tags: []
  };
  parseStatsFromMod(lines, item, { info: modInfo, stats: [] });
  return "SECTION_PARSED";
}
function markupConditionParser(text) {
  text = text.replace(/<<set:.+?>>/g, "");
  text = text.replace(
    /<(if:.+?|elif:.+?|else)>{(.+?)}/g,
    (_, type, body) => {
      return type.startsWith("if:") ? body : "";
    }
  );
  return text;
}
function parseStatsFromMod(lines, item, modifier, addedAugment) {
  item.newMods.push(modifier);
  if (modifier.info.type === "veiled" /* Veiled */) {
    return true;
  }
  const statIterator = linesToStatStrings(lines);
  let stat2 = statIterator.next();
  while (!stat2.done) {
    if (item.info.refName === "From Nothing") {
      stat2.value.string = stat2.value.string.replace("()", "");
    }
    const parsedStat = tryParseTranslation(
      stat2.value,
      modifier.info.type,
      item.category
    );
    if (parsedStat?.stat.ref === "Grants Skill: Parry" || parsedStat?.stat.ref === "Grants Skill: Raise Shield" || parsedStat?.stat.ref === "Grants Skill: Spear Throw") {
      stat2 = statIterator.next(true);
      continue;
    }
    if (parsedStat) {
      if (modifier.info.type === "added-rune" /* AddedAugment */) {
        parsedStat.fromAddedAugment = addedAugment;
      }
      modifier.stats.push(parsedStat);
      stat2 = statIterator.next(true);
    } else {
      stat2 = statIterator.next(false);
    }
  }
  item.unknownModifiers.push(
    ...stat2.value.map((line) => ({
      text: line,
      type: modifier.info.type
    }))
  );
  return true;
}
function transformToLegacyModifiers(item) {
  performance.mark("transformToLegacyModifiers");
  item.statsByType = sumStatsByModType(item.newMods);
}
function applyElementalAdded(item) {
  if (item.weaponELEMENTAL && item.rarity !== "Unique") {
    const knownRefs = /* @__PURE__ */ new Set([
      "Adds # to # Lightning Damage",
      "Adds # to # Cold Damage",
      "Adds # to # Fire Damage"
    ]);
    item.statsByType.forEach((calc) => {
      if (knownRefs.has(calc.stat.ref)) {
        for (const source of calc.sources) {
          if (calc.stat.ref === "Adds # to # Lightning Damage") {
            if (item.weaponLIGHTNING) {
              item.weaponLIGHTNING = source.contributes.value + item.weaponLIGHTNING;
            } else {
              item.weaponLIGHTNING = source.contributes.value;
            }
          } else if (calc.stat.ref === "Adds # to # Cold Damage") {
            if (item.weaponCOLD) {
              item.weaponCOLD = source.contributes.value + item.weaponCOLD;
            } else {
              item.weaponCOLD = source.contributes.value;
            }
          } else if (calc.stat.ref === "Adds # to # Fire Damage") {
            if (item.weaponFIRE) {
              item.weaponFIRE = source.contributes.value + item.weaponFIRE;
            } else {
              item.weaponFIRE = source.contributes.value;
            }
          }
        }
      }
    });
  }
}
function calcBasePercentile(item) {
  performance.mark("calcBasePercentile");
  const info = item.info.unique ? ITEM_BY_REF("ITEM", item.info.unique.base)[0].armour : item.info.armour;
  if (!info) return;
  if (item.armourAR && info.ar) {
    item.basePercentile = calcPropPercentile(
      item.armourAR,
      info.ar,
      QUALITY_STATS.ARMOUR,
      item
    );
  } else if (item.armourEV && info.ev) {
    item.basePercentile = calcPropPercentile(
      item.armourEV,
      info.ev,
      QUALITY_STATS.EVASION,
      item
    );
  } else if (item.armourES && info.es) {
    item.basePercentile = calcPropPercentile(
      item.armourES,
      info.es,
      QUALITY_STATS.ENERGY_SHIELD,
      item
    );
  }
}
function removeLinesEnding(lines, ending) {
  return lines.map(
    (line) => line.endsWith(ending) ? line.slice(0, -ending.length) : line
  );
}
function parseAffixStrings(text) {
  return text.replace(/\[([^\]|]+)\|?([^\]]*)\]/g, (_, part1, part2) => {
    return part2 || part1;
  });
}
function getMaxSockets(item) {
  switch (item.info.refName) {
    case "Atziri's Splendour":
      return 6;
    case "Runeseeker's Call":
      return 5;
    case "Greymake":
    case "Morior Invictus":
    case "The Bringer of Rain":
      return 4;
    case "Serle's Grit":
      return 3;
    case "Darkness Enthroned":
    case "Mahuxotl's Machination":
      return 2;
    case "Grasping Ring":
    case "Corona Amulet":
    case "Stalking Belt":
      return 1;
    default:
  }
  const { category } = item;
  switch (category) {
    case "Body Armour" /* BodyArmour */:
    case "Two Hand Axe" /* TwoHandedAxe */:
    case "Two Hand Mace" /* TwoHandedMace */:
    case "Two Hand Sword" /* TwoHandedSword */:
    case "Crossbow" /* Crossbow */:
    case "Bow" /* Bow */:
    case "Warstaff" /* Warstaff */:
    case "Staff" /* Staff */:
    case "Talisman" /* Talisman */:
      return 2;
    case "Helmet" /* Helmet */:
    case "Shield" /* Shield */:
    case "Gloves" /* Gloves */:
    case "Boots" /* Boots */:
    case "One Hand Axe" /* OneHandedAxe */:
    case "One Hand Mace" /* OneHandedMace */:
    case "One Hand Sword" /* OneHandedSword */:
    case "Claw" /* Claw */:
    case "Dagger" /* Dagger */:
    case "Focus" /* Focus */:
    case "Spear" /* Spear */:
    case "Flail" /* Flail */:
    case "Wand" /* Wand */:
    case "Buckler" /* Buckler */:
    case "Sceptre" /* Sceptre */:
      return 1;
    default:
      return 0;
  }
}
function modifiedBfs(remaining, combo, available) {
  if (remaining === 0) return [...combo];
  if (combo.length >= 7 || available.length > 8) return [];
  let best = null;
  for (const augValue of available) {
    if (augValue > remaining) {
      continue;
    }
    combo.push(augValue);
    const result = modifiedBfs(remaining - augValue, combo, available);
    combo.pop();
    if (result) {
      if (!best || result.length < best.length) {
        best = result;
      } else if (result.length === best.length) {
        const resultMax = Math.max(
          ...result.map((v) => result.filter((x) => x === v).length)
        );
        const bestMax = Math.max(
          ...best.map((v) => best.filter((x) => x === v).length)
        );
        if (resultMax > bestMax) {
          best = result;
        } else if (resultMax === bestMax) {
          const resultSet = new Set(result);
          const bestSet = new Set(best);
          if (resultSet.size < bestSet.size) {
            best = result;
          }
        }
      }
    }
  }
  return best?.toSorted((a, b) => b - a) ?? null;
}
function determineAugments(mod, statCalcs) {
  if (mod.info.type !== "rune" /* Augment */) return [];
  const augmentAppliedValue = statCalcs.map((s2) => s2.sources[0].contributes?.value).filter((v) => v !== void 0);
  const allTradeIds = statCalcs.map(
    (c) => c.stat.trade.ids["rune" /* Augment */][0]
  );
  const allPossibleAugments = allTradeIds.map((id) => AUGMENT_DATA_BY_TRADE_ID[id]).filter((v) => v !== void 0);
  const augmentRefSets = allPossibleAugments.map(
    (augGroup) => new Set(augGroup.map((a) => a.refName))
  );
  const morePossibleAugments = augmentRefSets.reduce((acc, set) => {
    return set.intersection(acc);
  }, augmentRefSets[0]);
  const possibleAugments = allPossibleAugments.map(
    (augGroup) => augGroup.filter((aug) => morePossibleAugments.has(aug.refName))
  ).find((f) => f.length);
  if (!possibleAugments) return [];
  if (!augmentAppliedValue || !augmentAppliedValue.length) {
    const singleAugment = possibleAugments[0];
    return [ITEM_BY_REF("ITEM", singleAugment.refName)[0]];
  }
  if (augmentAppliedValue.length > 1) {
    const likelyAugment = possibleAugments.find(
      (aug) => new Set(aug.values).intersection(new Set(augmentAppliedValue)).size === augmentAppliedValue.length
    );
    if (!likelyAugment) return [];
    return [ITEM_BY_REF("ITEM", likelyAugment.refName)[0]];
  }
  const availableAugmentValues = possibleAugments.map((augment) => {
    if (augment.values.length === 1) return augment.values[0];
    if ((augment.baseStat.match(/#/g) || []).length > 1) {
      const sum = augment.values.reduce((a, b) => a + b, 0);
      return sum / augment.values.length || 0;
    }
    return augment.values[0];
  }).toSorted((a, b) => b - a);
  const likelyValues = modifiedBfs(augmentAppliedValue[0], [], availableAugmentValues) ?? [];
  return likelyValues.map((v) => {
    const augment = possibleAugments.find(
      (aug) => aug.values.some((augVal) => augVal === v) || avg(aug.values) === v
    );
    return ITEM_BY_REF("ITEM", augment.refName)[0];
  });
}
function replaceHashWithValues(template, values) {
  let result = template;
  values.forEach((value) => {
    result = result.replace("#", value.toString());
  });
  return result;
}
function isItemMissingItemClass(section) {
  if (section.length > 3 || section.length < 2) return false;
  return section[0].startsWith(CLIENT_STRINGS.RARITY) && section[1] !== void 0;
}

// core/ee2/web/price-check/trade/RateLimiter.ts
var RateLimiter = class {
  constructor(max, window2) {
    this.max = max;
    this.window = window2;
  }
  stack = shallowReactive([]);
  queue = shallowRef(0);
  _destroyed = false;
  wait(borrow = true) {
    return this._wait(borrow);
  }
  async _wait(borrow) {
    if (this._destroyed) throw new Error("RateLimiter is no longer active");
    if (this.isFullyUtilized) {
      this.queue.value++;
      await this.stack[0].promise;
      this.queue.value--;
      return this._wait(borrow);
    } else {
      if (borrow) {
        this.push();
      }
    }
  }
  push() {
    const handle = new ResourceHandle(this.window * 1e3, () => {
      const idx = this.stack.indexOf(handle);
      if (idx !== -1) {
        this.stack.splice(idx, 1);
      }
    });
    this.stack.push(handle);
  }
  static async waitMulti(limiters) {
    const _limiters = Array.from(limiters);
    try {
      await Promise.all(_limiters.map((rl) => rl.wait(false)));
    } catch (e) {
      if (e instanceof Error && e.message === "RateLimiter is no longer active") {
        return this.waitMulti(limiters);
      } else {
        throw e;
      }
    }
    if (_limiters.every((rl) => !rl.isFullyUtilized)) {
      _limiters.forEach((rl) => {
        rl.wait();
      });
    } else {
      return this.waitMulti(limiters);
    }
  }
  static estimateTime(count, limiters, ignoreState = false) {
    let simulation;
    {
      const now2 = Date.now();
      simulation = Array.from(limiters).map((l2) => ({
        max: l2.max,
        window: l2.window,
        stack: ignoreState ? [] : l2.stack.map((entry) => entry.releasedAt - now2).sort((a, b) => a - b)
      }));
    }
    let total = 0;
    while (count--) {
      while (simulation.some((limit) => limit.stack.length >= limit.max)) {
        const waitTime = simulation.reduce(
          (ms, limit) => limit.stack.length >= limit.max ? Math.max(limit.stack[0] - total, ms) : ms,
          0
        );
        total += waitTime;
        for (const limit of simulation) {
          limit.stack = limit.stack.filter((time) => time > total);
        }
      }
      for (const limit of simulation) {
        limit.stack.push(total + limit.window * 1e3);
      }
    }
    return total;
  }
  isEqualLimit(other) {
    return this.max === other.max && this.window === other.window;
  }
  get isFullyUtilized() {
    return !this.available;
  }
  get available() {
    return Math.max(this.max - this.stack.length, 0);
  }
  destroy() {
    this._destroyed = true;
    if (this.queue.value) {
      this.stack[0].cancel(new Error("RateLimiter is no longer active"));
    }
  }
  toString() {
    return `RateLimiter<max=${this.max}:window=${this.window}>: (stack=${this.stack.length},queue=${this.queue.value})`;
  }
};
var ResourceHandle = class {
  borrowedAt;
  releasedAt;
  promise;
  _tmid;
  _cb;
  _resolve;
  _reject;
  constructor(millis, cb) {
    this.borrowedAt = Date.now();
    this.releasedAt = this.borrowedAt + millis;
    this._cb = cb;
    this.promise = new Promise((resolve, reject) => {
      this._resolve = resolve;
      this._reject = reject;
      this._tmid = setTimeout(() => {
        this._cb();
        this._resolve();
      }, millis);
    });
  }
  cancel(reason) {
    clearTimeout(this._tmid);
    this._cb();
    this._reject(reason);
  }
};

// core/ee2/web/price-check/trade/common.ts
function apiToSatisfySearch(item, stats, filters) {
  if (stats.some((s2) => !s2.disabled)) {
    return "trade";
  }
  if (filters.stackSize) {
    if (item.category === "Divination Card" /* DivinationCard */ || item.category === "Map" /* Map */) {
      return filters.stackSize.disabled ? "trade" : "bulk";
    }
  }
  return tradeTag(item) != null ? "bulk" : "trade";
}
function tradeTag(item) {
  return item.info.tradeTag;
}
var RATE_LIMIT_RULES = {
  SEARCH: shallowReactive(/* @__PURE__ */ new Set([new RateLimiter(1, 5)])),
  EXCHANGE: shallowReactive(/* @__PURE__ */ new Set([new RateLimiter(1, 5)])),
  FETCH: shallowReactive(/* @__PURE__ */ new Set([new RateLimiter(1, 5)]))
  // WHISPER: shallowReactive(new Set([new RateLimiter(1, 5)])),
  // HISTORY: shallowReactive(new Set([new RateLimiter(1, 5)])),
};
function adjustRateLimits(clientLimits, headers) {
  if (!headers.has("x-rate-limit-rules")) return;
  const rules = headers.get("x-rate-limit-rules").split(",");
  _adjustRateLimits(
    clientLimits,
    rules.map((rule) => headers.get(`x-rate-limit-${rule}`)).join(","),
    rules.map((rule) => headers.get(`x-rate-limit-${rule}-state`)).join(",")
  );
}
function _adjustRateLimits(clientLimits, limitStr, stateStr) {
  const DEBUG = false;
  const DESYNC_FIX = AppConfig("price-check").apiLatencySeconds;
  const limitRuleState = stateStr.split(",").map((rule) => rule.split(":")).map((rule) => Number(rule[0]));
  const limitRule = limitStr.split(",").map((rule) => rule.split(":")).map((rule, idx) => ({
    max: Number(rule[0]),
    window: Number(rule[1]) + DESYNC_FIX,
    state: limitRuleState[idx]
  }));
  for (const limit of clientLimits) {
    const isActive = limitRule.some(
      (serverLimit) => limit.isEqualLimit(serverLimit)
    );
    if (!isActive) {
      clientLimits.delete(limit);
      limit.destroy();
      DEBUG && console.log("Destroy", limit.toString());
    }
  }
  for (const limit of clientLimits) {
    const serverLimit = limitRule.find(
      (serverLimit2) => limit.isEqualLimit(serverLimit2)
    );
    const delta = serverLimit.state - limit.stack.length;
    if (delta === 0) {
      DEBUG && console.log("Limits are in sync");
    } else if (delta > 0) {
      DEBUG && console.error(
        `Rate limit state on Server is greater by ${Math.abs(delta)}. Bursting to prevent rate limiting.`
      );
      for (let i = 0; i < Math.min(delta, limit.available); ++i) {
        limit.wait();
      }
    } else if (delta < 0) {
      DEBUG && console.warn(
        `Rate limit state on Client is greater by ${Math.abs(delta)}`
      );
    }
  }
  serverLimits: for (const serverLimit of limitRule) {
    for (const limit of clientLimits) {
      if (limit.isEqualLimit(serverLimit)) continue serverLimits;
    }
    const rl = new RateLimiter(serverLimit.max, serverLimit.window);
    clientLimits.add(rl);
    DEBUG && console.log("Add", rl.toString());
    for (let i = 0; i < serverLimit.state; ++i) {
      rl.wait();
    }
  }
}
function preventQueueCreation(targets) {
  const estimatedMillis = Math.max(
    ...targets.map((target) => {
      const estimated = RateLimiter.estimateTime(target.count, target.limiters);
      const estimatedCleanState = RateLimiter.estimateTime(
        target.count,
        target.limiters,
        true
      );
      return estimated === estimatedCleanState ? 0 : estimated;
    })
  );
  if (estimatedMillis >= 1500) {
    throw new Error(
      `Retry after ${Math.round(estimatedMillis / 1e3)} seconds`
    );
  }
}

// core/ee2/web/price-check/trade/pathofexile-trade.ts
var pathofexile_trade_exports = {};
__export(pathofexile_trade_exports, {
  CATEGORY_TO_TRADE_ID: () => CATEGORY_TO_TRADE_ID,
  DisplayFrameType: () => DisplayFrameType,
  __testExports: () => __testExports2,
  createTradeRequest: () => createTradeRequest,
  requestResults: () => requestResults,
  requestTradeResultList: () => requestTradeResultList
});

// core/ee2/web/price-check/filters/interfaces.ts
var _INTERNAL_TRADE_IDS = [
  // #region DO NOT ADD OR REMOVE
  "item.base_percentile",
  "item.armour",
  "item.evasion_rating",
  "item.energy_shield",
  "item.block",
  "item.total_dps",
  "item.physical_dps",
  "item.elemental_dps",
  "item.crit",
  "item.aps",
  "item.has_empty_modifier",
  "item.spirit",
  // #endregion DO NOT ADD OR REMOVE
  // KEEP AS 12 number, maybe fix this to be better later
  "item.has_elemental_affix",
  "item.has_elemental_fire_affix",
  "item.has_elemental_cold_affix",
  "item.has_elemental_lightning_affix",
  // KEEP above in order and as 12-15
  "item.reload_time",
  "item.rarity_magic",
  "item.map_revives",
  "item.map_pack_size",
  "item.map_drop_chance",
  "item.map_item_rarity",
  "item.map_magic_monsters",
  "item.map_rare_monsters",
  "item.map_gold",
  "item.runic_ward",
  "item.duplicates"
];
var INTERNAL_TRADE_IDS = _INTERNAL_TRADE_IDS;
var FilterTag = /* @__PURE__ */ ((FilterTag2) => {
  FilterTag2["Pseudo"] = "pseudo";
  FilterTag2["Explicit"] = "explicit";
  FilterTag2["Implicit"] = "implicit";
  FilterTag2["Crafted"] = "crafted";
  FilterTag2["Enchant"] = "enchant";
  FilterTag2["Scourge"] = "scourge";
  FilterTag2["Fractured"] = "fractured";
  FilterTag2["Corrupted"] = "corrupted";
  FilterTag2["Synthesised"] = "synthesised";
  FilterTag2["Eldritch"] = "eldritch";
  FilterTag2["Variant"] = "variant";
  FilterTag2["Property"] = "property";
  FilterTag2["Shaper"] = "explicit-shaper";
  FilterTag2["Elder"] = "explicit-elder";
  FilterTag2["Crusader"] = "explicit-crusader";
  FilterTag2["Hunter"] = "explicit-hunter";
  FilterTag2["Redeemer"] = "explicit-redeemer";
  FilterTag2["Warlord"] = "explicit-warlord";
  FilterTag2["Delve"] = "explicit-delve";
  FilterTag2["Unveiled"] = "explicit-veiled";
  FilterTag2["Incursion"] = "explicit-incursion";
  FilterTag2["Augment"] = "rune";
  FilterTag2["AddedAugment"] = "added-rune";
  FilterTag2["Desecrated"] = "desecrated";
  FilterTag2["Skill"] = "skill";
  FilterTag2["Mutated"] = "mutated";
  return FilterTag2;
})(FilterTag || {});

// node_modules/dot-prop/index.js
var isObject2 = (value) => {
  const type = typeof value;
  return value !== null && (type === "object" || type === "function");
};
var disallowedKeys = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
var maxDisallowedKeyLength = Math.max(...[...disallowedKeys].map((key) => key.length));
var MAX_ARRAY_INDEX = 1e6;
var isDigit = (character) => character >= "0" && character <= "9";
function shouldCoerceToNumber(segment) {
  if (segment === "0") {
    return true;
  }
  if (/^[1-9]\d*$/.test(segment)) {
    const parsedNumber = Number.parseInt(segment, 10);
    return parsedNumber <= Number.MAX_SAFE_INTEGER && parsedNumber <= MAX_ARRAY_INDEX;
  }
  return false;
}
function processSegment(segment, parts) {
  if (disallowedKeys.has(segment)) {
    return false;
  }
  if (segment && shouldCoerceToNumber(segment)) {
    parts.push(Number.parseInt(segment, 10));
  } else {
    parts.push(segment);
  }
  return true;
}
function parsePath(path) {
  if (typeof path !== "string") {
    throw new TypeError(`Expected a string, got ${typeof path}`);
  }
  const parts = [];
  let currentSegment = "";
  let indexSegment = "";
  let hadProperty = false;
  let currentPart = "start";
  let isEscaping = false;
  let position = 0;
  for (const character of path) {
    position++;
    if (isEscaping) {
      currentSegment += character;
      isEscaping = false;
      continue;
    }
    if (character === "\\") {
      if (currentPart === "index") {
        throw new Error(`Invalid character '${character}' in an index at position ${position}`);
      }
      if (currentPart === "indexEnd") {
        throw new Error(`Invalid character '${character}' after an index at position ${position}`);
      }
      isEscaping = true;
      currentPart = currentPart === "start" ? "property" : currentPart;
      continue;
    }
    switch (character) {
      case ".": {
        if (currentPart === "index") {
          throw new Error(`Invalid character '${character}' in an index at position ${position}`);
        }
        if (currentPart === "indexEnd") {
          currentPart = "property";
          break;
        }
        if (!processSegment(currentSegment, parts)) {
          return [];
        }
        currentSegment = "";
        currentPart = "property";
        break;
      }
      case "[": {
        if (currentPart === "index") {
          throw new Error(`Invalid character '${character}' in an index at position ${position}`);
        }
        if (currentPart === "indexEnd") {
          currentPart = "index";
          break;
        }
        if (currentPart === "property" && currentSegment.length <= maxDisallowedKeyLength && disallowedKeys.has(currentSegment)) {
          return [];
        }
        hadProperty = currentPart === "property";
        currentPart = "index";
        break;
      }
      case "]": {
        if (currentPart === "indexEnd") {
          throw new Error(`Invalid character '${character}' after an index at position ${position}`);
        }
        if (currentPart !== "index") {
          if (currentPart === "start") {
            currentPart = "property";
          }
          currentSegment += character;
          break;
        }
        if (indexSegment === "") {
          currentSegment += "[]";
          currentPart = "property";
          break;
        }
        if ((currentSegment !== "" || hadProperty) && !processSegment(currentSegment, parts)) {
          return [];
        }
        currentSegment = "";
        hadProperty = false;
        const parsedNumber = Number.parseInt(indexSegment, 10);
        const isValidInteger = parsedNumber <= MAX_ARRAY_INDEX && indexSegment === String(parsedNumber);
        parts.push(isValidInteger ? parsedNumber : indexSegment);
        indexSegment = "";
        currentPart = "indexEnd";
        break;
      }
      default: {
        if (currentPart === "index") {
          if (!isDigit(character)) {
            throw new Error(`Invalid character '${character}' in an index at position ${position}`);
          }
          indexSegment += character;
          break;
        }
        if (currentPart === "indexEnd") {
          throw new Error(`Invalid character '${character}' after an index at position ${position}`);
        }
        if (currentPart === "start") {
          currentPart = "property";
        }
        currentSegment += character;
      }
    }
  }
  if (isEscaping) {
    currentSegment += "\\";
  }
  switch (currentPart) {
    case "property": {
      if (!processSegment(currentSegment, parts)) {
        return [];
      }
      break;
    }
    case "index": {
      throw new Error("Index was not closed");
    }
    case "start": {
      parts.push("");
      break;
    }
  }
  return parts;
}
function normalizePath(path) {
  if (typeof path === "string") {
    return parsePath(path);
  }
  if (Array.isArray(path)) {
    const normalized = [];
    for (const [index, segment] of path.entries()) {
      if (typeof segment !== "string" && typeof segment !== "number") {
        throw new TypeError(`Expected a string or number for path segment at index ${index}, got ${typeof segment}`);
      }
      if (typeof segment === "number" && !Number.isFinite(segment)) {
        throw new TypeError(`Path segment at index ${index} must be a finite number, got ${segment}`);
      }
      if (disallowedKeys.has(segment)) {
        return [];
      }
      if (typeof segment === "string" && shouldCoerceToNumber(segment)) {
        normalized.push(Number.parseInt(segment, 10));
      } else {
        normalized.push(segment);
      }
    }
    return normalized;
  }
  return [];
}
function setProperty(object, path, value) {
  if (!isObject2(object) || typeof path !== "string" && !Array.isArray(path)) {
    return object;
  }
  const root = object;
  const pathArray = normalizePath(path);
  if (pathArray.length === 0) {
    return object;
  }
  for (let index = 0; index < pathArray.length; index++) {
    const key = pathArray[index];
    if (index === pathArray.length - 1) {
      object[key] = value;
      continue;
    }
    const existingValue = object[key];
    if (isObject2(existingValue)) {
      object = existingValue;
      continue;
    }
    const nextKey = pathArray[index + 1];
    const shouldCreateArray = typeof nextKey === "number";
    object[key] = shouldCreateArray ? [] : {};
    object = object[key];
  }
  return root;
}

// node_modules/luxon/build/es6/luxon.mjs
var LuxonError = class extends Error {
};
var InvalidDateTimeError = class extends LuxonError {
  constructor(reason) {
    super(`Invalid DateTime: ${reason.toMessage()}`);
  }
};
var InvalidIntervalError = class extends LuxonError {
  constructor(reason) {
    super(`Invalid Interval: ${reason.toMessage()}`);
  }
};
var InvalidDurationError = class extends LuxonError {
  constructor(reason) {
    super(`Invalid Duration: ${reason.toMessage()}`);
  }
};
var ConflictingSpecificationError = class extends LuxonError {
};
var InvalidUnitError = class extends LuxonError {
  constructor(unit) {
    super(`Invalid unit ${unit}`);
  }
};
var InvalidArgumentError = class extends LuxonError {
};
var ZoneIsAbstractError = class extends LuxonError {
  constructor() {
    super("Zone is an abstract class");
  }
};
var n = "numeric";
var s = "short";
var l = "long";
var DATE_SHORT = {
  year: n,
  month: n,
  day: n
};
var DATE_MED = {
  year: n,
  month: s,
  day: n
};
var DATE_MED_WITH_WEEKDAY = {
  year: n,
  month: s,
  day: n,
  weekday: s
};
var DATE_FULL = {
  year: n,
  month: l,
  day: n
};
var DATE_HUGE = {
  year: n,
  month: l,
  day: n,
  weekday: l
};
var TIME_SIMPLE = {
  hour: n,
  minute: n
};
var TIME_WITH_SECONDS = {
  hour: n,
  minute: n,
  second: n
};
var TIME_WITH_SHORT_OFFSET = {
  hour: n,
  minute: n,
  second: n,
  timeZoneName: s
};
var TIME_WITH_LONG_OFFSET = {
  hour: n,
  minute: n,
  second: n,
  timeZoneName: l
};
var TIME_24_SIMPLE = {
  hour: n,
  minute: n,
  hourCycle: "h23"
};
var TIME_24_WITH_SECONDS = {
  hour: n,
  minute: n,
  second: n,
  hourCycle: "h23"
};
var TIME_24_WITH_SHORT_OFFSET = {
  hour: n,
  minute: n,
  second: n,
  hourCycle: "h23",
  timeZoneName: s
};
var TIME_24_WITH_LONG_OFFSET = {
  hour: n,
  minute: n,
  second: n,
  hourCycle: "h23",
  timeZoneName: l
};
var DATETIME_SHORT = {
  year: n,
  month: n,
  day: n,
  hour: n,
  minute: n
};
var DATETIME_SHORT_WITH_SECONDS = {
  year: n,
  month: n,
  day: n,
  hour: n,
  minute: n,
  second: n
};
var DATETIME_MED = {
  year: n,
  month: s,
  day: n,
  hour: n,
  minute: n
};
var DATETIME_MED_WITH_SECONDS = {
  year: n,
  month: s,
  day: n,
  hour: n,
  minute: n,
  second: n
};
var DATETIME_MED_WITH_WEEKDAY = {
  year: n,
  month: s,
  day: n,
  weekday: s,
  hour: n,
  minute: n
};
var DATETIME_FULL = {
  year: n,
  month: l,
  day: n,
  hour: n,
  minute: n,
  timeZoneName: s
};
var DATETIME_FULL_WITH_SECONDS = {
  year: n,
  month: l,
  day: n,
  hour: n,
  minute: n,
  second: n,
  timeZoneName: s
};
var DATETIME_HUGE = {
  year: n,
  month: l,
  day: n,
  weekday: l,
  hour: n,
  minute: n,
  timeZoneName: l
};
var DATETIME_HUGE_WITH_SECONDS = {
  year: n,
  month: l,
  day: n,
  weekday: l,
  hour: n,
  minute: n,
  second: n,
  timeZoneName: l
};
var Zone = class {
  /**
   * The type of zone
   * @abstract
   * @type {string}
   */
  get type() {
    throw new ZoneIsAbstractError();
  }
  /**
   * The name of this zone.
   * @abstract
   * @type {string}
   */
  get name() {
    throw new ZoneIsAbstractError();
  }
  /**
   * The IANA name of this zone.
   * Defaults to `name` if not overwritten by a subclass.
   * @abstract
   * @type {string}
   */
  get ianaName() {
    return this.name;
  }
  /**
   * Returns whether the offset is known to be fixed for the whole year.
   * @abstract
   * @type {boolean}
   */
  get isUniversal() {
    throw new ZoneIsAbstractError();
  }
  /**
   * Returns the offset's common name (such as EST) at the specified timestamp
   * @abstract
   * @param {number} ts - Epoch milliseconds for which to get the name
   * @param {Object} opts - Options to affect the format
   * @param {string} opts.format - What style of offset to return. Accepts 'long' or 'short'.
   * @param {string} opts.locale - What locale to return the offset name in.
   * @return {string}
   */
  offsetName(ts, opts) {
    throw new ZoneIsAbstractError();
  }
  /**
   * Returns the offset's value as a string
   * @abstract
   * @param {number} ts - Epoch milliseconds for which to get the offset
   * @param {string} format - What style of offset to return.
   *                          Accepts 'narrow', 'short', or 'techie'. Returning '+6', '+06:00', or '+0600' respectively
   * @return {string}
   */
  formatOffset(ts, format) {
    throw new ZoneIsAbstractError();
  }
  /**
   * Return the offset in minutes for this zone at the specified timestamp.
   * @abstract
   * @param {number} ts - Epoch milliseconds for which to compute the offset
   * @return {number}
   */
  offset(ts) {
    throw new ZoneIsAbstractError();
  }
  /**
   * Return whether this Zone is equal to another zone
   * @abstract
   * @param {Zone} otherZone - the zone to compare
   * @return {boolean}
   */
  equals(otherZone) {
    throw new ZoneIsAbstractError();
  }
  /**
   * Return whether this Zone is valid.
   * @abstract
   * @type {boolean}
   */
  get isValid() {
    throw new ZoneIsAbstractError();
  }
};
var singleton$1 = null;
var SystemZone = class _SystemZone extends Zone {
  /**
   * Get a singleton instance of the local zone
   * @return {SystemZone}
   */
  static get instance() {
    if (singleton$1 === null) {
      singleton$1 = new _SystemZone();
    }
    return singleton$1;
  }
  /** @override **/
  get type() {
    return "system";
  }
  /** @override **/
  get name() {
    return new Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
  /** @override **/
  get isUniversal() {
    return false;
  }
  /** @override **/
  offsetName(ts, { format, locale }) {
    return parseZoneInfo(ts, format, locale);
  }
  /** @override **/
  formatOffset(ts, format) {
    return formatOffset(this.offset(ts), format);
  }
  /** @override **/
  offset(ts) {
    return -new Date(ts).getTimezoneOffset();
  }
  /** @override **/
  equals(otherZone) {
    return otherZone.type === "system";
  }
  /** @override **/
  get isValid() {
    return true;
  }
};
var dtfCache = /* @__PURE__ */ new Map();
function makeDTF(zoneName) {
  let dtf = dtfCache.get(zoneName);
  if (dtf === void 0) {
    dtf = new Intl.DateTimeFormat("en-US", {
      hour12: false,
      timeZone: zoneName,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      era: "short"
    });
    dtfCache.set(zoneName, dtf);
  }
  return dtf;
}
var typeToPos = {
  year: 0,
  month: 1,
  day: 2,
  era: 3,
  hour: 4,
  minute: 5,
  second: 6
};
function hackyOffset(dtf, date) {
  const formatted = dtf.format(date).replace(/\u200E/g, ""), parsed = /(\d+)\/(\d+)\/(\d+) (AD|BC),? (\d+):(\d+):(\d+)/.exec(formatted), [, fMonth, fDay, fYear, fadOrBc, fHour, fMinute, fSecond] = parsed;
  return [fYear, fMonth, fDay, fadOrBc, fHour, fMinute, fSecond];
}
function partsOffset(dtf, date) {
  const formatted = dtf.formatToParts(date);
  const filled = [];
  for (let i = 0; i < formatted.length; i++) {
    const { type, value } = formatted[i];
    const pos = typeToPos[type];
    if (type === "era") {
      filled[pos] = value;
    } else if (!isUndefined(pos)) {
      filled[pos] = parseInt(value, 10);
    }
  }
  return filled;
}
var ianaZoneCache = /* @__PURE__ */ new Map();
var IANAZone = class _IANAZone extends Zone {
  /**
   * @param {string} name - Zone name
   * @return {IANAZone}
   */
  static create(name) {
    let zone = ianaZoneCache.get(name);
    if (zone === void 0) {
      ianaZoneCache.set(name, zone = new _IANAZone(name));
    }
    return zone;
  }
  /**
   * Reset local caches. Should only be necessary in testing scenarios.
   * @return {void}
   */
  static resetCache() {
    ianaZoneCache.clear();
    dtfCache.clear();
  }
  /**
   * Returns whether the provided string is a valid specifier. This only checks the string's format, not that the specifier identifies a known zone; see isValidZone for that.
   * @param {string} s - The string to check validity on
   * @example IANAZone.isValidSpecifier("America/New_York") //=> true
   * @example IANAZone.isValidSpecifier("Sport~~blorp") //=> false
   * @deprecated For backward compatibility, this forwards to isValidZone, better use `isValidZone()` directly instead.
   * @return {boolean}
   */
  static isValidSpecifier(s2) {
    return this.isValidZone(s2);
  }
  /**
   * Returns whether the provided string identifies a real zone
   * @param {string} zone - The string to check
   * @example IANAZone.isValidZone("America/New_York") //=> true
   * @example IANAZone.isValidZone("Fantasia/Castle") //=> false
   * @example IANAZone.isValidZone("Sport~~blorp") //=> false
   * @return {boolean}
   */
  static isValidZone(zone) {
    if (!zone) {
      return false;
    }
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: zone }).format();
      return true;
    } catch (e) {
      return false;
    }
  }
  constructor(name) {
    super();
    this.zoneName = name;
    this.valid = _IANAZone.isValidZone(name);
  }
  /**
   * The type of zone. `iana` for all instances of `IANAZone`.
   * @override
   * @type {string}
   */
  get type() {
    return "iana";
  }
  /**
   * The name of this zone (i.e. the IANA zone name).
   * @override
   * @type {string}
   */
  get name() {
    return this.zoneName;
  }
  /**
   * Returns whether the offset is known to be fixed for the whole year:
   * Always returns false for all IANA zones.
   * @override
   * @type {boolean}
   */
  get isUniversal() {
    return false;
  }
  /**
   * Returns the offset's common name (such as EST) at the specified timestamp
   * @override
   * @param {number} ts - Epoch milliseconds for which to get the name
   * @param {Object} opts - Options to affect the format
   * @param {string} opts.format - What style of offset to return. Accepts 'long' or 'short'.
   * @param {string} opts.locale - What locale to return the offset name in.
   * @return {string}
   */
  offsetName(ts, { format, locale }) {
    return parseZoneInfo(ts, format, locale, this.name);
  }
  /**
   * Returns the offset's value as a string
   * @override
   * @param {number} ts - Epoch milliseconds for which to get the offset
   * @param {string} format - What style of offset to return.
   *                          Accepts 'narrow', 'short', or 'techie'. Returning '+6', '+06:00', or '+0600' respectively
   * @return {string}
   */
  formatOffset(ts, format) {
    return formatOffset(this.offset(ts), format);
  }
  /**
   * Return the offset in minutes for this zone at the specified timestamp.
   * @override
   * @param {number} ts - Epoch milliseconds for which to compute the offset
   * @return {number}
   */
  offset(ts) {
    if (!this.valid) return NaN;
    const date = new Date(ts);
    if (isNaN(date)) return NaN;
    const dtf = makeDTF(this.name);
    let [year, month, day, adOrBc, hour, minute, second] = dtf.formatToParts ? partsOffset(dtf, date) : hackyOffset(dtf, date);
    if (adOrBc === "BC") {
      year = -Math.abs(year) + 1;
    }
    const adjustedHour = hour === 24 ? 0 : hour;
    const asUTC = objToLocalTS({
      year,
      month,
      day,
      hour: adjustedHour,
      minute,
      second,
      millisecond: 0
    });
    let asTS = +date;
    const over = asTS % 1e3;
    asTS -= over >= 0 ? over : 1e3 + over;
    return (asUTC - asTS) / (60 * 1e3);
  }
  /**
   * Return whether this Zone is equal to another zone
   * @override
   * @param {Zone} otherZone - the zone to compare
   * @return {boolean}
   */
  equals(otherZone) {
    return otherZone.type === "iana" && otherZone.name === this.name;
  }
  /**
   * Return whether this Zone is valid.
   * @override
   * @type {boolean}
   */
  get isValid() {
    return this.valid;
  }
};
var intlLFCache = {};
function getCachedLF(locString, opts = {}) {
  const key = JSON.stringify([locString, opts]);
  let dtf = intlLFCache[key];
  if (!dtf) {
    dtf = new Intl.ListFormat(locString, opts);
    intlLFCache[key] = dtf;
  }
  return dtf;
}
var intlDTCache = /* @__PURE__ */ new Map();
function getCachedDTF(locString, opts = {}) {
  const key = JSON.stringify([locString, opts]);
  let dtf = intlDTCache.get(key);
  if (dtf === void 0) {
    dtf = new Intl.DateTimeFormat(locString, opts);
    intlDTCache.set(key, dtf);
  }
  return dtf;
}
var intlNumCache = /* @__PURE__ */ new Map();
function getCachedINF(locString, opts = {}) {
  const key = JSON.stringify([locString, opts]);
  let inf = intlNumCache.get(key);
  if (inf === void 0) {
    inf = new Intl.NumberFormat(locString, opts);
    intlNumCache.set(key, inf);
  }
  return inf;
}
var intlRelCache = /* @__PURE__ */ new Map();
function getCachedRTF(locString, opts = {}) {
  const { base, ...cacheKeyOpts } = opts;
  const key = JSON.stringify([locString, cacheKeyOpts]);
  let inf = intlRelCache.get(key);
  if (inf === void 0) {
    inf = new Intl.RelativeTimeFormat(locString, opts);
    intlRelCache.set(key, inf);
  }
  return inf;
}
var sysLocaleCache = null;
function systemLocale() {
  if (sysLocaleCache) {
    return sysLocaleCache;
  } else {
    sysLocaleCache = new Intl.DateTimeFormat().resolvedOptions().locale;
    return sysLocaleCache;
  }
}
var intlResolvedOptionsCache = /* @__PURE__ */ new Map();
function getCachedIntResolvedOptions(locString) {
  let opts = intlResolvedOptionsCache.get(locString);
  if (opts === void 0) {
    opts = new Intl.DateTimeFormat(locString).resolvedOptions();
    intlResolvedOptionsCache.set(locString, opts);
  }
  return opts;
}
var weekInfoCache = /* @__PURE__ */ new Map();
function getCachedWeekInfo(locString) {
  let data = weekInfoCache.get(locString);
  if (!data) {
    const locale = new Intl.Locale(locString);
    data = "getWeekInfo" in locale ? locale.getWeekInfo() : locale.weekInfo;
    if (!("minimalDays" in data)) {
      data = { ...fallbackWeekSettings, ...data };
    }
    weekInfoCache.set(locString, data);
  }
  return data;
}
function parseLocaleString(localeStr) {
  const xIndex = localeStr.indexOf("-x-");
  if (xIndex !== -1) {
    localeStr = localeStr.substring(0, xIndex);
  }
  const uIndex = localeStr.indexOf("-u-");
  if (uIndex === -1) {
    return [localeStr];
  } else {
    let options;
    let selectedStr;
    try {
      options = getCachedDTF(localeStr).resolvedOptions();
      selectedStr = localeStr;
    } catch (e) {
      const smaller = localeStr.substring(0, uIndex);
      options = getCachedDTF(smaller).resolvedOptions();
      selectedStr = smaller;
    }
    const { numberingSystem, calendar } = options;
    return [selectedStr, numberingSystem, calendar];
  }
}
function intlConfigString(localeStr, numberingSystem, outputCalendar) {
  if (outputCalendar || numberingSystem) {
    if (!localeStr.includes("-u-")) {
      localeStr += "-u";
    }
    if (outputCalendar) {
      localeStr += `-ca-${outputCalendar}`;
    }
    if (numberingSystem) {
      localeStr += `-nu-${numberingSystem}`;
    }
    return localeStr;
  } else {
    return localeStr;
  }
}
function mapMonths(f) {
  const ms = [];
  for (let i = 1; i <= 12; i++) {
    const dt = DateTime.utc(2009, i, 1);
    ms.push(f(dt));
  }
  return ms;
}
function mapWeekdays(f) {
  const ms = [];
  for (let i = 1; i <= 7; i++) {
    const dt = DateTime.utc(2016, 11, 13 + i);
    ms.push(f(dt));
  }
  return ms;
}
function listStuff(loc, length, englishFn, intlFn) {
  const mode = loc.listingMode();
  if (mode === "error") {
    return null;
  } else if (mode === "en") {
    return englishFn(length);
  } else {
    return intlFn(length);
  }
}
function supportsFastNumbers(loc) {
  if (loc.numberingSystem && loc.numberingSystem !== "latn") {
    return false;
  } else {
    return loc.numberingSystem === "latn" || !loc.locale || loc.locale.startsWith("en") || getCachedIntResolvedOptions(loc.locale).numberingSystem === "latn";
  }
}
var PolyNumberFormatter = class {
  constructor(intl, forceSimple, opts) {
    this.padTo = opts.padTo || 0;
    this.floor = opts.floor || false;
    const { padTo, floor, ...otherOpts } = opts;
    if (!forceSimple || Object.keys(otherOpts).length > 0) {
      const intlOpts = { useGrouping: false, ...opts };
      if (opts.padTo > 0) intlOpts.minimumIntegerDigits = opts.padTo;
      this.inf = getCachedINF(intl, intlOpts);
    }
  }
  format(i) {
    if (this.inf) {
      const fixed = this.floor ? Math.floor(i) : i;
      return this.inf.format(fixed);
    } else {
      const fixed = this.floor ? Math.floor(i) : roundTo(i, 3);
      return padStart(fixed, this.padTo);
    }
  }
};
var PolyDateFormatter = class {
  constructor(dt, intl, opts) {
    this.opts = opts;
    this.originalZone = void 0;
    let z = void 0;
    if (this.opts.timeZone) {
      this.dt = dt;
    } else if (dt.zone.type === "fixed") {
      const gmtOffset = -1 * (dt.offset / 60);
      const offsetZ = gmtOffset >= 0 ? `Etc/GMT+${gmtOffset}` : `Etc/GMT${gmtOffset}`;
      if (dt.offset !== 0 && IANAZone.create(offsetZ).valid) {
        z = offsetZ;
        this.dt = dt;
      } else {
        z = "UTC";
        this.dt = dt.offset === 0 ? dt : dt.setZone("UTC").plus({ minutes: dt.offset });
        this.originalZone = dt.zone;
      }
    } else if (dt.zone.type === "system") {
      this.dt = dt;
    } else if (dt.zone.type === "iana") {
      this.dt = dt;
      z = dt.zone.name;
    } else {
      z = "UTC";
      this.dt = dt.setZone("UTC").plus({ minutes: dt.offset });
      this.originalZone = dt.zone;
    }
    const intlOpts = { ...this.opts };
    intlOpts.timeZone = intlOpts.timeZone || z;
    this.dtf = getCachedDTF(intl, intlOpts);
  }
  format() {
    if (this.originalZone) {
      return this.formatToParts().map(({ value }) => value).join("");
    }
    return this.dtf.format(this.dt.toJSDate());
  }
  formatToParts() {
    const parts = this.dtf.formatToParts(this.dt.toJSDate());
    if (this.originalZone) {
      return parts.map((part) => {
        if (part.type === "timeZoneName") {
          const offsetName = this.originalZone.offsetName(this.dt.ts, {
            locale: this.dt.locale,
            format: this.opts.timeZoneName
          });
          return {
            ...part,
            value: offsetName
          };
        } else {
          return part;
        }
      });
    }
    return parts;
  }
  resolvedOptions() {
    return this.dtf.resolvedOptions();
  }
};
var PolyRelFormatter = class {
  constructor(intl, isEnglish, opts) {
    this.opts = { style: "long", ...opts };
    if (!isEnglish && hasRelative()) {
      this.rtf = getCachedRTF(intl, opts);
    }
  }
  format(count, unit) {
    if (this.rtf) {
      return this.rtf.format(count, unit);
    } else {
      return formatRelativeTime(unit, count, this.opts.numeric, this.opts.style !== "long");
    }
  }
  formatToParts(count, unit) {
    if (this.rtf) {
      return this.rtf.formatToParts(count, unit);
    } else {
      return [];
    }
  }
};
var fallbackWeekSettings = {
  firstDay: 1,
  minimalDays: 4,
  weekend: [6, 7]
};
var Locale = class _Locale {
  static fromOpts(opts) {
    return _Locale.create(
      opts.locale,
      opts.numberingSystem,
      opts.outputCalendar,
      opts.weekSettings,
      opts.defaultToEN
    );
  }
  static create(locale, numberingSystem, outputCalendar, weekSettings, defaultToEN = false) {
    const specifiedLocale = locale || Settings.defaultLocale;
    const localeR = specifiedLocale || (defaultToEN ? "en-US" : systemLocale());
    const numberingSystemR = numberingSystem || Settings.defaultNumberingSystem;
    const outputCalendarR = outputCalendar || Settings.defaultOutputCalendar;
    const weekSettingsR = validateWeekSettings(weekSettings) || Settings.defaultWeekSettings;
    return new _Locale(localeR, numberingSystemR, outputCalendarR, weekSettingsR, specifiedLocale);
  }
  static resetCache() {
    sysLocaleCache = null;
    intlDTCache.clear();
    intlNumCache.clear();
    intlRelCache.clear();
    intlResolvedOptionsCache.clear();
    weekInfoCache.clear();
  }
  static fromObject({ locale, numberingSystem, outputCalendar, weekSettings } = {}) {
    return _Locale.create(locale, numberingSystem, outputCalendar, weekSettings);
  }
  constructor(locale, numbering, outputCalendar, weekSettings, specifiedLocale) {
    const [parsedLocale, parsedNumberingSystem, parsedOutputCalendar] = parseLocaleString(locale);
    this.locale = parsedLocale;
    this.numberingSystem = numbering || parsedNumberingSystem || null;
    this.outputCalendar = outputCalendar || parsedOutputCalendar || null;
    this.weekSettings = weekSettings;
    this.intl = intlConfigString(this.locale, this.numberingSystem, this.outputCalendar);
    this.weekdaysCache = { format: {}, standalone: {} };
    this.monthsCache = { format: {}, standalone: {} };
    this.meridiemCache = null;
    this.eraCache = {};
    this.specifiedLocale = specifiedLocale;
    this.fastNumbersCached = null;
  }
  get fastNumbers() {
    if (this.fastNumbersCached == null) {
      this.fastNumbersCached = supportsFastNumbers(this);
    }
    return this.fastNumbersCached;
  }
  listingMode() {
    const isActuallyEn = this.isEnglish();
    const hasNoWeirdness = (this.numberingSystem === null || this.numberingSystem === "latn") && (this.outputCalendar === null || this.outputCalendar === "gregory");
    return isActuallyEn && hasNoWeirdness ? "en" : "intl";
  }
  clone(alts) {
    if (!alts || Object.getOwnPropertyNames(alts).length === 0) {
      return this;
    } else {
      return _Locale.create(
        alts.locale || this.specifiedLocale,
        alts.numberingSystem || this.numberingSystem,
        alts.outputCalendar || this.outputCalendar,
        validateWeekSettings(alts.weekSettings) || this.weekSettings,
        alts.defaultToEN || false
      );
    }
  }
  redefaultToEN(alts = {}) {
    return this.clone({ ...alts, defaultToEN: true });
  }
  redefaultToSystem(alts = {}) {
    return this.clone({ ...alts, defaultToEN: false });
  }
  months(length, format = false) {
    return listStuff(this, length, months, () => {
      const monthSpecialCase = this.intl === "ja" || this.intl.startsWith("ja-");
      format &= !monthSpecialCase;
      const intl = format ? { month: length, day: "numeric" } : { month: length }, formatStr = format ? "format" : "standalone";
      if (!this.monthsCache[formatStr][length]) {
        const mapper = !monthSpecialCase ? (dt) => this.extract(dt, intl, "month") : (dt) => this.dtFormatter(dt, intl).format();
        this.monthsCache[formatStr][length] = mapMonths(mapper);
      }
      return this.monthsCache[formatStr][length];
    });
  }
  weekdays(length, format = false) {
    return listStuff(this, length, weekdays, () => {
      const intl = format ? { weekday: length, year: "numeric", month: "long", day: "numeric" } : { weekday: length }, formatStr = format ? "format" : "standalone";
      if (!this.weekdaysCache[formatStr][length]) {
        this.weekdaysCache[formatStr][length] = mapWeekdays(
          (dt) => this.extract(dt, intl, "weekday")
        );
      }
      return this.weekdaysCache[formatStr][length];
    });
  }
  meridiems() {
    return listStuff(
      this,
      void 0,
      () => meridiems,
      () => {
        if (!this.meridiemCache) {
          const intl = { hour: "numeric", hourCycle: "h12" };
          this.meridiemCache = [DateTime.utc(2016, 11, 13, 9), DateTime.utc(2016, 11, 13, 19)].map(
            (dt) => this.extract(dt, intl, "dayperiod")
          );
        }
        return this.meridiemCache;
      }
    );
  }
  eras(length) {
    return listStuff(this, length, eras, () => {
      const intl = { era: length };
      if (!this.eraCache[length]) {
        this.eraCache[length] = [DateTime.utc(-40, 1, 1), DateTime.utc(2017, 1, 1)].map(
          (dt) => this.extract(dt, intl, "era")
        );
      }
      return this.eraCache[length];
    });
  }
  extract(dt, intlOpts, field) {
    const df = this.dtFormatter(dt, intlOpts), results = df.formatToParts(), matching = results.find((m) => m.type.toLowerCase() === field);
    return matching ? matching.value : null;
  }
  numberFormatter(opts = {}) {
    return new PolyNumberFormatter(this.intl, opts.forceSimple || this.fastNumbers, opts);
  }
  dtFormatter(dt, intlOpts = {}) {
    return new PolyDateFormatter(dt, this.intl, intlOpts);
  }
  relFormatter(opts = {}) {
    return new PolyRelFormatter(this.intl, this.isEnglish(), opts);
  }
  listFormatter(opts = {}) {
    return getCachedLF(this.intl, opts);
  }
  isEnglish() {
    return this.locale === "en" || this.locale.toLowerCase() === "en-us" || getCachedIntResolvedOptions(this.intl).locale.startsWith("en-us");
  }
  getWeekSettings() {
    if (this.weekSettings) {
      return this.weekSettings;
    } else if (!hasLocaleWeekInfo()) {
      return fallbackWeekSettings;
    } else {
      return getCachedWeekInfo(this.locale);
    }
  }
  getStartOfWeek() {
    return this.getWeekSettings().firstDay;
  }
  getMinDaysInFirstWeek() {
    return this.getWeekSettings().minimalDays;
  }
  getWeekendDays() {
    return this.getWeekSettings().weekend;
  }
  equals(other) {
    return this.locale === other.locale && this.numberingSystem === other.numberingSystem && this.outputCalendar === other.outputCalendar;
  }
  toString() {
    return `Locale(${this.locale}, ${this.numberingSystem}, ${this.outputCalendar})`;
  }
};
var singleton = null;
var FixedOffsetZone = class _FixedOffsetZone extends Zone {
  /**
   * Get a singleton instance of UTC
   * @return {FixedOffsetZone}
   */
  static get utcInstance() {
    if (singleton === null) {
      singleton = new _FixedOffsetZone(0);
    }
    return singleton;
  }
  /**
   * Get an instance with a specified offset
   * @param {number} offset - The offset in minutes
   * @return {FixedOffsetZone}
   */
  static instance(offset2) {
    return offset2 === 0 ? _FixedOffsetZone.utcInstance : new _FixedOffsetZone(offset2);
  }
  /**
   * Get an instance of FixedOffsetZone from a UTC offset string, like "UTC+6"
   * @param {string} s - The offset string to parse
   * @example FixedOffsetZone.parseSpecifier("UTC+6")
   * @example FixedOffsetZone.parseSpecifier("UTC+06")
   * @example FixedOffsetZone.parseSpecifier("UTC-6:00")
   * @return {FixedOffsetZone}
   */
  static parseSpecifier(s2) {
    if (s2) {
      const r = s2.match(/^utc(?:([+-]\d{1,2})(?::(\d{2}))?)?$/i);
      if (r) {
        return new _FixedOffsetZone(signedOffset(r[1], r[2]));
      }
    }
    return null;
  }
  constructor(offset2) {
    super();
    this.fixed = offset2;
  }
  /**
   * The type of zone. `fixed` for all instances of `FixedOffsetZone`.
   * @override
   * @type {string}
   */
  get type() {
    return "fixed";
  }
  /**
   * The name of this zone.
   * All fixed zones' names always start with "UTC" (plus optional offset)
   * @override
   * @type {string}
   */
  get name() {
    return this.fixed === 0 ? "UTC" : `UTC${formatOffset(this.fixed, "narrow")}`;
  }
  /**
   * The IANA name of this zone, i.e. `Etc/UTC` or `Etc/GMT+/-nn`
   *
   * @override
   * @type {string}
   */
  get ianaName() {
    if (this.fixed === 0) {
      return "Etc/UTC";
    } else {
      return `Etc/GMT${formatOffset(-this.fixed, "narrow")}`;
    }
  }
  /**
   * Returns the offset's common name at the specified timestamp.
   *
   * For fixed offset zones this equals to the zone name.
   * @override
   */
  offsetName() {
    return this.name;
  }
  /**
   * Returns the offset's value as a string
   * @override
   * @param {number} ts - Epoch milliseconds for which to get the offset
   * @param {string} format - What style of offset to return.
   *                          Accepts 'narrow', 'short', or 'techie'. Returning '+6', '+06:00', or '+0600' respectively
   * @return {string}
   */
  formatOffset(ts, format) {
    return formatOffset(this.fixed, format);
  }
  /**
   * Returns whether the offset is known to be fixed for the whole year:
   * Always returns true for all fixed offset zones.
   * @override
   * @type {boolean}
   */
  get isUniversal() {
    return true;
  }
  /**
   * Return the offset in minutes for this zone at the specified timestamp.
   *
   * For fixed offset zones, this is constant and does not depend on a timestamp.
   * @override
   * @return {number}
   */
  offset() {
    return this.fixed;
  }
  /**
   * Return whether this Zone is equal to another zone (i.e. also fixed and same offset)
   * @override
   * @param {Zone} otherZone - the zone to compare
   * @return {boolean}
   */
  equals(otherZone) {
    return otherZone.type === "fixed" && otherZone.fixed === this.fixed;
  }
  /**
   * Return whether this Zone is valid:
   * All fixed offset zones are valid.
   * @override
   * @type {boolean}
   */
  get isValid() {
    return true;
  }
};
var InvalidZone = class extends Zone {
  constructor(zoneName) {
    super();
    this.zoneName = zoneName;
  }
  /** @override **/
  get type() {
    return "invalid";
  }
  /** @override **/
  get name() {
    return this.zoneName;
  }
  /** @override **/
  get isUniversal() {
    return false;
  }
  /** @override **/
  offsetName() {
    return null;
  }
  /** @override **/
  formatOffset() {
    return "";
  }
  /** @override **/
  offset() {
    return NaN;
  }
  /** @override **/
  equals() {
    return false;
  }
  /** @override **/
  get isValid() {
    return false;
  }
};
function normalizeZone(input, defaultZone2) {
  if (isUndefined(input) || input === null) {
    return defaultZone2;
  } else if (input instanceof Zone) {
    return input;
  } else if (isString2(input)) {
    const lowered = input.toLowerCase();
    if (lowered === "default") return defaultZone2;
    else if (lowered === "local" || lowered === "system") return SystemZone.instance;
    else if (lowered === "utc" || lowered === "gmt") return FixedOffsetZone.utcInstance;
    else return FixedOffsetZone.parseSpecifier(lowered) || IANAZone.create(input);
  } else if (isNumber(input)) {
    return FixedOffsetZone.instance(input);
  } else if (typeof input === "object" && "offset" in input && typeof input.offset === "function") {
    return input;
  } else {
    return new InvalidZone(input);
  }
}
var numberingSystems = {
  arab: "[\u0660-\u0669]",
  arabext: "[\u06F0-\u06F9]",
  bali: "[\u1B50-\u1B59]",
  beng: "[\u09E6-\u09EF]",
  deva: "[\u0966-\u096F]",
  fullwide: "[\uFF10-\uFF19]",
  gujr: "[\u0AE6-\u0AEF]",
  hanidec: "[\u3007|\u4E00|\u4E8C|\u4E09|\u56DB|\u4E94|\u516D|\u4E03|\u516B|\u4E5D]",
  khmr: "[\u17E0-\u17E9]",
  knda: "[\u0CE6-\u0CEF]",
  laoo: "[\u0ED0-\u0ED9]",
  limb: "[\u1946-\u194F]",
  mlym: "[\u0D66-\u0D6F]",
  mong: "[\u1810-\u1819]",
  mymr: "[\u1040-\u1049]",
  orya: "[\u0B66-\u0B6F]",
  tamldec: "[\u0BE6-\u0BEF]",
  telu: "[\u0C66-\u0C6F]",
  thai: "[\u0E50-\u0E59]",
  tibt: "[\u0F20-\u0F29]",
  latn: "\\d"
};
var numberingSystemsUTF16 = {
  arab: [1632, 1641],
  arabext: [1776, 1785],
  bali: [6992, 7001],
  beng: [2534, 2543],
  deva: [2406, 2415],
  fullwide: [65296, 65303],
  gujr: [2790, 2799],
  khmr: [6112, 6121],
  knda: [3302, 3311],
  laoo: [3792, 3801],
  limb: [6470, 6479],
  mlym: [3430, 3439],
  mong: [6160, 6169],
  mymr: [4160, 4169],
  orya: [2918, 2927],
  tamldec: [3046, 3055],
  telu: [3174, 3183],
  thai: [3664, 3673],
  tibt: [3872, 3881]
};
var hanidecChars = numberingSystems.hanidec.replace(/[\[|\]]/g, "").split("");
function parseDigits(str) {
  let value = parseInt(str, 10);
  if (isNaN(value)) {
    value = "";
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (str[i].search(numberingSystems.hanidec) !== -1) {
        value += hanidecChars.indexOf(str[i]);
      } else {
        for (const key in numberingSystemsUTF16) {
          const [min, max] = numberingSystemsUTF16[key];
          if (code >= min && code <= max) {
            value += code - min;
          }
        }
      }
    }
    return parseInt(value, 10);
  } else {
    return value;
  }
}
var digitRegexCache = /* @__PURE__ */ new Map();
function resetDigitRegexCache() {
  digitRegexCache.clear();
}
function digitRegex({ numberingSystem }, append = "") {
  const ns = numberingSystem || "latn";
  let appendCache = digitRegexCache.get(ns);
  if (appendCache === void 0) {
    appendCache = /* @__PURE__ */ new Map();
    digitRegexCache.set(ns, appendCache);
  }
  let regex = appendCache.get(append);
  if (regex === void 0) {
    regex = new RegExp(`${numberingSystems[ns]}${append}`);
    appendCache.set(append, regex);
  }
  return regex;
}
var now = () => Date.now();
var defaultZone = "system";
var defaultLocale = null;
var defaultNumberingSystem = null;
var defaultOutputCalendar = null;
var twoDigitCutoffYear = 60;
var throwOnInvalid;
var defaultWeekSettings = null;
var Settings = class {
  /**
   * Get the callback for returning the current timestamp.
   * @type {function}
   */
  static get now() {
    return now;
  }
  /**
   * Set the callback for returning the current timestamp.
   * The function should return a number, which will be interpreted as an Epoch millisecond count
   * @type {function}
   * @example Settings.now = () => Date.now() + 3000 // pretend it is 3 seconds in the future
   * @example Settings.now = () => 0 // always pretend it's Jan 1, 1970 at midnight in UTC time
   */
  static set now(n2) {
    now = n2;
  }
  /**
   * Set the default time zone to create DateTimes in. Does not affect existing instances.
   * Use the value "system" to reset this value to the system's time zone.
   * @type {string}
   */
  static set defaultZone(zone) {
    defaultZone = zone;
  }
  /**
   * Get the default time zone object currently used to create DateTimes. Does not affect existing instances.
   * The default value is the system's time zone (the one set on the machine that runs this code).
   * @type {Zone}
   */
  static get defaultZone() {
    return normalizeZone(defaultZone, SystemZone.instance);
  }
  /**
   * Get the default locale to create DateTimes with. Does not affect existing instances.
   * @type {string}
   */
  static get defaultLocale() {
    return defaultLocale;
  }
  /**
   * Set the default locale to create DateTimes with. Does not affect existing instances.
   * @type {string}
   */
  static set defaultLocale(locale) {
    defaultLocale = locale;
  }
  /**
   * Get the default numbering system to create DateTimes with. Does not affect existing instances.
   * @type {string}
   */
  static get defaultNumberingSystem() {
    return defaultNumberingSystem;
  }
  /**
   * Set the default numbering system to create DateTimes with. Does not affect existing instances.
   * @type {string}
   */
  static set defaultNumberingSystem(numberingSystem) {
    defaultNumberingSystem = numberingSystem;
  }
  /**
   * Get the default output calendar to create DateTimes with. Does not affect existing instances.
   * @type {string}
   */
  static get defaultOutputCalendar() {
    return defaultOutputCalendar;
  }
  /**
   * Set the default output calendar to create DateTimes with. Does not affect existing instances.
   * @type {string}
   */
  static set defaultOutputCalendar(outputCalendar) {
    defaultOutputCalendar = outputCalendar;
  }
  /**
   * @typedef {Object} WeekSettings
   * @property {number} firstDay
   * @property {number} minimalDays
   * @property {number[]} weekend
   */
  /**
   * @return {WeekSettings|null}
   */
  static get defaultWeekSettings() {
    return defaultWeekSettings;
  }
  /**
   * Allows overriding the default locale week settings, i.e. the start of the week, the weekend and
   * how many days are required in the first week of a year.
   * Does not affect existing instances.
   *
   * @param {WeekSettings|null} weekSettings
   */
  static set defaultWeekSettings(weekSettings) {
    defaultWeekSettings = validateWeekSettings(weekSettings);
  }
  /**
   * Get the cutoff year for whether a 2-digit year string is interpreted in the current or previous century. Numbers higher than the cutoff will be considered to mean 19xx and numbers lower or equal to the cutoff will be considered 20xx.
   * @type {number}
   */
  static get twoDigitCutoffYear() {
    return twoDigitCutoffYear;
  }
  /**
   * Set the cutoff year for whether a 2-digit year string is interpreted in the current or previous century. Numbers higher than the cutoff will be considered to mean 19xx and numbers lower or equal to the cutoff will be considered 20xx.
   * @type {number}
   * @example Settings.twoDigitCutoffYear = 0 // all 'yy' are interpreted as 20th century
   * @example Settings.twoDigitCutoffYear = 99 // all 'yy' are interpreted as 21st century
   * @example Settings.twoDigitCutoffYear = 50 // '49' -> 2049; '50' -> 1950
   * @example Settings.twoDigitCutoffYear = 1950 // interpreted as 50
   * @example Settings.twoDigitCutoffYear = 2050 // ALSO interpreted as 50
   */
  static set twoDigitCutoffYear(cutoffYear) {
    twoDigitCutoffYear = cutoffYear % 100;
  }
  /**
   * Get whether Luxon will throw when it encounters invalid DateTimes, Durations, or Intervals
   * @type {boolean}
   */
  static get throwOnInvalid() {
    return throwOnInvalid;
  }
  /**
   * Set whether Luxon will throw when it encounters invalid DateTimes, Durations, or Intervals
   * @type {boolean}
   */
  static set throwOnInvalid(t2) {
    throwOnInvalid = t2;
  }
  /**
   * Reset Luxon's global caches. Should only be necessary in testing scenarios.
   * @return {void}
   */
  static resetCaches() {
    Locale.resetCache();
    IANAZone.resetCache();
    DateTime.resetCache();
    resetDigitRegexCache();
  }
};
var Invalid = class {
  constructor(reason, explanation) {
    this.reason = reason;
    this.explanation = explanation;
  }
  toMessage() {
    if (this.explanation) {
      return `${this.reason}: ${this.explanation}`;
    } else {
      return this.reason;
    }
  }
};
var nonLeapLadder = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
var leapLadder = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335];
function unitOutOfRange(unit, value) {
  return new Invalid(
    "unit out of range",
    `you specified ${value} (of type ${typeof value}) as a ${unit}, which is invalid`
  );
}
function dayOfWeek(year, month, day) {
  const d = new Date(Date.UTC(year, month - 1, day));
  if (year < 100 && year >= 0) {
    d.setUTCFullYear(d.getUTCFullYear() - 1900);
  }
  const js = d.getUTCDay();
  return js === 0 ? 7 : js;
}
function computeOrdinal(year, month, day) {
  return day + (isLeapYear(year) ? leapLadder : nonLeapLadder)[month - 1];
}
function uncomputeOrdinal(year, ordinal) {
  const table = isLeapYear(year) ? leapLadder : nonLeapLadder, month0 = table.findIndex((i) => i < ordinal), day = ordinal - table[month0];
  return { month: month0 + 1, day };
}
function isoWeekdayToLocal(isoWeekday, startOfWeek) {
  return (isoWeekday - startOfWeek + 7) % 7 + 1;
}
function gregorianToWeek(gregObj, minDaysInFirstWeek = 4, startOfWeek = 1) {
  const { year, month, day } = gregObj, ordinal = computeOrdinal(year, month, day), weekday = isoWeekdayToLocal(dayOfWeek(year, month, day), startOfWeek);
  let weekNumber = Math.floor((ordinal - weekday + 14 - minDaysInFirstWeek) / 7), weekYear;
  if (weekNumber < 1) {
    weekYear = year - 1;
    weekNumber = weeksInWeekYear(weekYear, minDaysInFirstWeek, startOfWeek);
  } else if (weekNumber > weeksInWeekYear(year, minDaysInFirstWeek, startOfWeek)) {
    weekYear = year + 1;
    weekNumber = 1;
  } else {
    weekYear = year;
  }
  return { weekYear, weekNumber, weekday, ...timeObject(gregObj) };
}
function weekToGregorian(weekData, minDaysInFirstWeek = 4, startOfWeek = 1) {
  const { weekYear, weekNumber, weekday } = weekData, weekdayOfJan4 = isoWeekdayToLocal(dayOfWeek(weekYear, 1, minDaysInFirstWeek), startOfWeek), yearInDays = daysInYear(weekYear);
  let ordinal = weekNumber * 7 + weekday - weekdayOfJan4 - 7 + minDaysInFirstWeek, year;
  if (ordinal < 1) {
    year = weekYear - 1;
    ordinal += daysInYear(year);
  } else if (ordinal > yearInDays) {
    year = weekYear + 1;
    ordinal -= daysInYear(weekYear);
  } else {
    year = weekYear;
  }
  const { month, day } = uncomputeOrdinal(year, ordinal);
  return { year, month, day, ...timeObject(weekData) };
}
function gregorianToOrdinal(gregData) {
  const { year, month, day } = gregData;
  const ordinal = computeOrdinal(year, month, day);
  return { year, ordinal, ...timeObject(gregData) };
}
function ordinalToGregorian(ordinalData) {
  const { year, ordinal } = ordinalData;
  const { month, day } = uncomputeOrdinal(year, ordinal);
  return { year, month, day, ...timeObject(ordinalData) };
}
function usesLocalWeekValues(obj, loc) {
  const hasLocaleWeekData = !isUndefined(obj.localWeekday) || !isUndefined(obj.localWeekNumber) || !isUndefined(obj.localWeekYear);
  if (hasLocaleWeekData) {
    const hasIsoWeekData = !isUndefined(obj.weekday) || !isUndefined(obj.weekNumber) || !isUndefined(obj.weekYear);
    if (hasIsoWeekData) {
      throw new ConflictingSpecificationError(
        "Cannot mix locale-based week fields with ISO-based week fields"
      );
    }
    if (!isUndefined(obj.localWeekday)) obj.weekday = obj.localWeekday;
    if (!isUndefined(obj.localWeekNumber)) obj.weekNumber = obj.localWeekNumber;
    if (!isUndefined(obj.localWeekYear)) obj.weekYear = obj.localWeekYear;
    delete obj.localWeekday;
    delete obj.localWeekNumber;
    delete obj.localWeekYear;
    return {
      minDaysInFirstWeek: loc.getMinDaysInFirstWeek(),
      startOfWeek: loc.getStartOfWeek()
    };
  } else {
    return { minDaysInFirstWeek: 4, startOfWeek: 1 };
  }
}
function hasInvalidWeekData(obj, minDaysInFirstWeek = 4, startOfWeek = 1) {
  const validYear = isInteger(obj.weekYear), validWeek = integerBetween(
    obj.weekNumber,
    1,
    weeksInWeekYear(obj.weekYear, minDaysInFirstWeek, startOfWeek)
  ), validWeekday = integerBetween(obj.weekday, 1, 7);
  if (!validYear) {
    return unitOutOfRange("weekYear", obj.weekYear);
  } else if (!validWeek) {
    return unitOutOfRange("week", obj.weekNumber);
  } else if (!validWeekday) {
    return unitOutOfRange("weekday", obj.weekday);
  } else return false;
}
function hasInvalidOrdinalData(obj) {
  const validYear = isInteger(obj.year), validOrdinal = integerBetween(obj.ordinal, 1, daysInYear(obj.year));
  if (!validYear) {
    return unitOutOfRange("year", obj.year);
  } else if (!validOrdinal) {
    return unitOutOfRange("ordinal", obj.ordinal);
  } else return false;
}
function hasInvalidGregorianData(obj) {
  const validYear = isInteger(obj.year), validMonth = integerBetween(obj.month, 1, 12), validDay = integerBetween(obj.day, 1, daysInMonth(obj.year, obj.month));
  if (!validYear) {
    return unitOutOfRange("year", obj.year);
  } else if (!validMonth) {
    return unitOutOfRange("month", obj.month);
  } else if (!validDay) {
    return unitOutOfRange("day", obj.day);
  } else return false;
}
function hasInvalidTimeData(obj) {
  const { hour, minute, second, millisecond } = obj;
  const validHour = integerBetween(hour, 0, 23) || hour === 24 && minute === 0 && second === 0 && millisecond === 0, validMinute = integerBetween(minute, 0, 59), validSecond = integerBetween(second, 0, 59), validMillisecond = integerBetween(millisecond, 0, 999);
  if (!validHour) {
    return unitOutOfRange("hour", hour);
  } else if (!validMinute) {
    return unitOutOfRange("minute", minute);
  } else if (!validSecond) {
    return unitOutOfRange("second", second);
  } else if (!validMillisecond) {
    return unitOutOfRange("millisecond", millisecond);
  } else return false;
}
function isUndefined(o) {
  return typeof o === "undefined";
}
function isNumber(o) {
  return typeof o === "number";
}
function isInteger(o) {
  return typeof o === "number" && o % 1 === 0;
}
function isString2(o) {
  return typeof o === "string";
}
function isDate(o) {
  return Object.prototype.toString.call(o) === "[object Date]";
}
function hasRelative() {
  try {
    return typeof Intl !== "undefined" && !!Intl.RelativeTimeFormat;
  } catch (e) {
    return false;
  }
}
function hasLocaleWeekInfo() {
  try {
    return typeof Intl !== "undefined" && !!Intl.Locale && ("weekInfo" in Intl.Locale.prototype || "getWeekInfo" in Intl.Locale.prototype);
  } catch (e) {
    return false;
  }
}
function maybeArray(thing) {
  return Array.isArray(thing) ? thing : [thing];
}
function bestBy(arr, by, compare) {
  if (arr.length === 0) {
    return void 0;
  }
  return arr.reduce((best, next) => {
    const pair = [by(next), next];
    if (!best) {
      return pair;
    } else if (compare(best[0], pair[0]) === best[0]) {
      return best;
    } else {
      return pair;
    }
  }, null)[1];
}
function pick(obj, keys) {
  return keys.reduce((a, k) => {
    a[k] = obj[k];
    return a;
  }, {});
}
function hasOwnProperty3(obj, prop) {
  return Object.prototype.hasOwnProperty.call(obj, prop);
}
function validateWeekSettings(settings) {
  if (settings == null) {
    return null;
  } else if (typeof settings !== "object") {
    throw new InvalidArgumentError("Week settings must be an object");
  } else {
    if (!integerBetween(settings.firstDay, 1, 7) || !integerBetween(settings.minimalDays, 1, 7) || !Array.isArray(settings.weekend) || settings.weekend.some((v) => !integerBetween(v, 1, 7))) {
      throw new InvalidArgumentError("Invalid week settings");
    }
    return {
      firstDay: settings.firstDay,
      minimalDays: settings.minimalDays,
      weekend: Array.from(settings.weekend)
    };
  }
}
function integerBetween(thing, bottom, top) {
  return isInteger(thing) && thing >= bottom && thing <= top;
}
function floorMod(x, n2) {
  return x - n2 * Math.floor(x / n2);
}
function padStart(input, n2 = 2) {
  const isNeg = input < 0;
  let padded;
  if (isNeg) {
    padded = "-" + ("" + -input).padStart(n2, "0");
  } else {
    padded = ("" + input).padStart(n2, "0");
  }
  return padded;
}
function parseInteger(string) {
  if (isUndefined(string) || string === null || string === "") {
    return void 0;
  } else {
    return parseInt(string, 10);
  }
}
function parseFloating(string) {
  if (isUndefined(string) || string === null || string === "") {
    return void 0;
  } else {
    return parseFloat(string);
  }
}
function parseMillis(fraction) {
  if (isUndefined(fraction) || fraction === null || fraction === "") {
    return void 0;
  } else {
    const f = parseFloat("0." + fraction) * 1e3;
    return Math.floor(f);
  }
}
function roundTo(number, digits, rounding = "round") {
  const factor = 10 ** digits;
  switch (rounding) {
    case "expand":
      return number > 0 ? Math.ceil(number * factor) / factor : Math.floor(number * factor) / factor;
    case "trunc":
      return Math.trunc(number * factor) / factor;
    case "round":
      return Math.round(number * factor) / factor;
    case "floor":
      return Math.floor(number * factor) / factor;
    case "ceil":
      return Math.ceil(number * factor) / factor;
    default:
      throw new RangeError(`Value rounding ${rounding} is out of range`);
  }
}
function isLeapYear(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}
function daysInYear(year) {
  return isLeapYear(year) ? 366 : 365;
}
function daysInMonth(year, month) {
  const modMonth = floorMod(month - 1, 12) + 1, modYear = year + (month - modMonth) / 12;
  if (modMonth === 2) {
    return isLeapYear(modYear) ? 29 : 28;
  } else {
    return [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][modMonth - 1];
  }
}
function objToLocalTS(obj) {
  let d = Date.UTC(
    obj.year,
    obj.month - 1,
    obj.day,
    obj.hour,
    obj.minute,
    obj.second,
    obj.millisecond
  );
  if (obj.year < 100 && obj.year >= 0) {
    d = new Date(d);
    d.setUTCFullYear(obj.year, obj.month - 1, obj.day);
  }
  return +d;
}
function firstWeekOffset(year, minDaysInFirstWeek, startOfWeek) {
  const fwdlw = isoWeekdayToLocal(dayOfWeek(year, 1, minDaysInFirstWeek), startOfWeek);
  return -fwdlw + minDaysInFirstWeek - 1;
}
function weeksInWeekYear(weekYear, minDaysInFirstWeek = 4, startOfWeek = 1) {
  const weekOffset = firstWeekOffset(weekYear, minDaysInFirstWeek, startOfWeek);
  const weekOffsetNext = firstWeekOffset(weekYear + 1, minDaysInFirstWeek, startOfWeek);
  return (daysInYear(weekYear) - weekOffset + weekOffsetNext) / 7;
}
function untruncateYear(year) {
  if (year > 99) {
    return year;
  } else return year > Settings.twoDigitCutoffYear ? 1900 + year : 2e3 + year;
}
function parseZoneInfo(ts, offsetFormat, locale, timeZone = null) {
  const date = new Date(ts), intlOpts = {
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  };
  if (timeZone) {
    intlOpts.timeZone = timeZone;
  }
  const modified = { timeZoneName: offsetFormat, ...intlOpts };
  const parsed = new Intl.DateTimeFormat(locale, modified).formatToParts(date).find((m) => m.type.toLowerCase() === "timezonename");
  return parsed ? parsed.value : null;
}
function signedOffset(offHourStr, offMinuteStr) {
  let offHour = parseInt(offHourStr, 10);
  if (Number.isNaN(offHour)) {
    offHour = 0;
  }
  const offMin = parseInt(offMinuteStr, 10) || 0, offMinSigned = offHour < 0 || Object.is(offHour, -0) ? -offMin : offMin;
  return offHour * 60 + offMinSigned;
}
function asNumber(value) {
  const numericValue = Number(value);
  if (typeof value === "boolean" || value === "" || !Number.isFinite(numericValue))
    throw new InvalidArgumentError(`Invalid unit value ${value}`);
  return numericValue;
}
function normalizeObject(obj, normalizer) {
  const normalized = {};
  for (const u in obj) {
    if (hasOwnProperty3(obj, u)) {
      const v = obj[u];
      if (v === void 0 || v === null) continue;
      normalized[normalizer(u)] = asNumber(v);
    }
  }
  return normalized;
}
function formatOffset(offset2, format) {
  const hours = Math.trunc(Math.abs(offset2 / 60)), minutes = Math.trunc(Math.abs(offset2 % 60)), sign = offset2 >= 0 ? "+" : "-";
  switch (format) {
    case "short":
      return `${sign}${padStart(hours, 2)}:${padStart(minutes, 2)}`;
    case "narrow":
      return `${sign}${hours}${minutes > 0 ? `:${minutes}` : ""}`;
    case "techie":
      return `${sign}${padStart(hours, 2)}${padStart(minutes, 2)}`;
    default:
      throw new RangeError(`Value format ${format} is out of range for property format`);
  }
}
function timeObject(obj) {
  return pick(obj, ["hour", "minute", "second", "millisecond"]);
}
var monthsLong = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
var monthsShort = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
var monthsNarrow = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
function months(length) {
  switch (length) {
    case "narrow":
      return [...monthsNarrow];
    case "short":
      return [...monthsShort];
    case "long":
      return [...monthsLong];
    case "numeric":
      return ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
    case "2-digit":
      return ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
    default:
      return null;
  }
}
var weekdaysLong = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
];
var weekdaysShort = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
var weekdaysNarrow = ["M", "T", "W", "T", "F", "S", "S"];
function weekdays(length) {
  switch (length) {
    case "narrow":
      return [...weekdaysNarrow];
    case "short":
      return [...weekdaysShort];
    case "long":
      return [...weekdaysLong];
    case "numeric":
      return ["1", "2", "3", "4", "5", "6", "7"];
    default:
      return null;
  }
}
var meridiems = ["AM", "PM"];
var erasLong = ["Before Christ", "Anno Domini"];
var erasShort = ["BC", "AD"];
var erasNarrow = ["B", "A"];
function eras(length) {
  switch (length) {
    case "narrow":
      return [...erasNarrow];
    case "short":
      return [...erasShort];
    case "long":
      return [...erasLong];
    default:
      return null;
  }
}
function meridiemForDateTime(dt) {
  return meridiems[dt.hour < 12 ? 0 : 1];
}
function weekdayForDateTime(dt, length) {
  return weekdays(length)[dt.weekday - 1];
}
function monthForDateTime(dt, length) {
  return months(length)[dt.month - 1];
}
function eraForDateTime(dt, length) {
  return eras(length)[dt.year < 0 ? 0 : 1];
}
function formatRelativeTime(unit, count, numeric = "always", narrow = false) {
  const units = {
    years: ["year", "yr."],
    quarters: ["quarter", "qtr."],
    months: ["month", "mo."],
    weeks: ["week", "wk."],
    days: ["day", "day", "days"],
    hours: ["hour", "hr."],
    minutes: ["minute", "min."],
    seconds: ["second", "sec."]
  };
  const lastable = ["hours", "minutes", "seconds"].indexOf(unit) === -1;
  if (numeric === "auto" && lastable) {
    const isDay = unit === "days";
    switch (count) {
      case 1:
        return isDay ? "tomorrow" : `next ${units[unit][0]}`;
      case -1:
        return isDay ? "yesterday" : `last ${units[unit][0]}`;
      case 0:
        return isDay ? "today" : `this ${units[unit][0]}`;
    }
  }
  const isInPast = Object.is(count, -0) || count < 0, fmtValue = Math.abs(count), singular = fmtValue === 1, lilUnits = units[unit], fmtUnit = narrow ? singular ? lilUnits[1] : lilUnits[2] || lilUnits[1] : singular ? units[unit][0] : unit;
  return isInPast ? `${fmtValue} ${fmtUnit} ago` : `in ${fmtValue} ${fmtUnit}`;
}
function stringifyTokens(splits, tokenToString) {
  let s2 = "";
  for (const token of splits) {
    if (token.literal) {
      s2 += token.val;
    } else {
      s2 += tokenToString(token.val);
    }
  }
  return s2;
}
var macroTokenToFormatOpts = {
  D: DATE_SHORT,
  DD: DATE_MED,
  DDD: DATE_FULL,
  DDDD: DATE_HUGE,
  t: TIME_SIMPLE,
  tt: TIME_WITH_SECONDS,
  ttt: TIME_WITH_SHORT_OFFSET,
  tttt: TIME_WITH_LONG_OFFSET,
  T: TIME_24_SIMPLE,
  TT: TIME_24_WITH_SECONDS,
  TTT: TIME_24_WITH_SHORT_OFFSET,
  TTTT: TIME_24_WITH_LONG_OFFSET,
  f: DATETIME_SHORT,
  ff: DATETIME_MED,
  fff: DATETIME_FULL,
  ffff: DATETIME_HUGE,
  F: DATETIME_SHORT_WITH_SECONDS,
  FF: DATETIME_MED_WITH_SECONDS,
  FFF: DATETIME_FULL_WITH_SECONDS,
  FFFF: DATETIME_HUGE_WITH_SECONDS
};
var Formatter = class _Formatter {
  static create(locale, opts = {}) {
    return new _Formatter(locale, opts);
  }
  static parseFormat(fmt) {
    let current = null, currentFull = "", bracketed = false;
    const splits = [];
    for (let i = 0; i < fmt.length; i++) {
      const c = fmt.charAt(i);
      if (c === "'") {
        if (currentFull.length > 0 || bracketed) {
          splits.push({
            literal: bracketed || /^\s+$/.test(currentFull),
            val: currentFull === "" ? "'" : currentFull
          });
        }
        current = null;
        currentFull = "";
        bracketed = !bracketed;
      } else if (bracketed) {
        currentFull += c;
      } else if (c === current) {
        currentFull += c;
      } else {
        if (currentFull.length > 0) {
          splits.push({ literal: /^\s+$/.test(currentFull), val: currentFull });
        }
        currentFull = c;
        current = c;
      }
    }
    if (currentFull.length > 0) {
      splits.push({ literal: bracketed || /^\s+$/.test(currentFull), val: currentFull });
    }
    return splits;
  }
  static macroTokenToFormatOpts(token) {
    return macroTokenToFormatOpts[token];
  }
  constructor(locale, formatOpts) {
    this.opts = formatOpts;
    this.loc = locale;
    this.systemLoc = null;
  }
  formatWithSystemDefault(dt, opts) {
    if (this.systemLoc === null) {
      this.systemLoc = this.loc.redefaultToSystem();
    }
    const df = this.systemLoc.dtFormatter(dt, { ...this.opts, ...opts });
    return df.format();
  }
  dtFormatter(dt, opts = {}) {
    return this.loc.dtFormatter(dt, { ...this.opts, ...opts });
  }
  formatDateTime(dt, opts) {
    return this.dtFormatter(dt, opts).format();
  }
  formatDateTimeParts(dt, opts) {
    return this.dtFormatter(dt, opts).formatToParts();
  }
  formatInterval(interval, opts) {
    const df = this.dtFormatter(interval.start, opts);
    return df.dtf.formatRange(interval.start.toJSDate(), interval.end.toJSDate());
  }
  resolvedOptions(dt, opts) {
    return this.dtFormatter(dt, opts).resolvedOptions();
  }
  num(n2, p = 0, signDisplay = void 0) {
    if (this.opts.forceSimple) {
      return padStart(n2, p);
    }
    const opts = { ...this.opts };
    if (p > 0) {
      opts.padTo = p;
    }
    if (signDisplay) {
      opts.signDisplay = signDisplay;
    }
    return this.loc.numberFormatter(opts).format(n2);
  }
  formatDateTimeFromString(dt, fmt) {
    const knownEnglish = this.loc.listingMode() === "en", useDateTimeFormatter = this.loc.outputCalendar && this.loc.outputCalendar !== "gregory", string = (opts, extract) => this.loc.extract(dt, opts, extract), formatOffset2 = (opts) => {
      if (dt.isOffsetFixed && dt.offset === 0 && opts.allowZ) {
        return "Z";
      }
      return dt.isValid ? dt.zone.formatOffset(dt.ts, opts.format) : "";
    }, meridiem = () => knownEnglish ? meridiemForDateTime(dt) : string({ hour: "numeric", hourCycle: "h12" }, "dayperiod"), month = (length, standalone) => knownEnglish ? monthForDateTime(dt, length) : string(standalone ? { month: length } : { month: length, day: "numeric" }, "month"), weekday = (length, standalone) => knownEnglish ? weekdayForDateTime(dt, length) : string(
      standalone ? { weekday: length } : { weekday: length, month: "long", day: "numeric" },
      "weekday"
    ), maybeMacro = (token) => {
      const formatOpts = _Formatter.macroTokenToFormatOpts(token);
      if (formatOpts) {
        return this.formatWithSystemDefault(dt, formatOpts);
      } else {
        return token;
      }
    }, era = (length) => knownEnglish ? eraForDateTime(dt, length) : string({ era: length }, "era"), tokenToString = (token) => {
      switch (token) {
        // ms
        case "S":
          return this.num(dt.millisecond);
        case "u":
        // falls through
        case "SSS":
          return this.num(dt.millisecond, 3);
        // seconds
        case "s":
          return this.num(dt.second);
        case "ss":
          return this.num(dt.second, 2);
        // fractional seconds
        case "uu":
          return this.num(Math.floor(dt.millisecond / 10), 2);
        case "uuu":
          return this.num(Math.floor(dt.millisecond / 100));
        // minutes
        case "m":
          return this.num(dt.minute);
        case "mm":
          return this.num(dt.minute, 2);
        // hours
        case "h":
          return this.num(dt.hour % 12 === 0 ? 12 : dt.hour % 12);
        case "hh":
          return this.num(dt.hour % 12 === 0 ? 12 : dt.hour % 12, 2);
        case "H":
          return this.num(dt.hour);
        case "HH":
          return this.num(dt.hour, 2);
        // offset
        case "Z":
          return formatOffset2({ format: "narrow", allowZ: this.opts.allowZ });
        case "ZZ":
          return formatOffset2({ format: "short", allowZ: this.opts.allowZ });
        case "ZZZ":
          return formatOffset2({ format: "techie", allowZ: this.opts.allowZ });
        case "ZZZZ":
          return dt.zone.offsetName(dt.ts, { format: "short", locale: this.loc.locale });
        case "ZZZZZ":
          return dt.zone.offsetName(dt.ts, { format: "long", locale: this.loc.locale });
        // zone
        case "z":
          return dt.zoneName;
        // meridiems
        case "a":
          return meridiem();
        // dates
        case "d":
          return useDateTimeFormatter ? string({ day: "numeric" }, "day") : this.num(dt.day);
        case "dd":
          return useDateTimeFormatter ? string({ day: "2-digit" }, "day") : this.num(dt.day, 2);
        // weekdays - standalone
        case "c":
          return this.num(dt.weekday);
        case "ccc":
          return weekday("short", true);
        case "cccc":
          return weekday("long", true);
        case "ccccc":
          return weekday("narrow", true);
        // weekdays - format
        case "E":
          return this.num(dt.weekday);
        case "EEE":
          return weekday("short", false);
        case "EEEE":
          return weekday("long", false);
        case "EEEEE":
          return weekday("narrow", false);
        // months - standalone
        case "L":
          return useDateTimeFormatter ? string({ month: "numeric", day: "numeric" }, "month") : this.num(dt.month);
        case "LL":
          return useDateTimeFormatter ? string({ month: "2-digit", day: "numeric" }, "month") : this.num(dt.month, 2);
        case "LLL":
          return month("short", true);
        case "LLLL":
          return month("long", true);
        case "LLLLL":
          return month("narrow", true);
        // months - format
        case "M":
          return useDateTimeFormatter ? string({ month: "numeric" }, "month") : this.num(dt.month);
        case "MM":
          return useDateTimeFormatter ? string({ month: "2-digit" }, "month") : this.num(dt.month, 2);
        case "MMM":
          return month("short", false);
        case "MMMM":
          return month("long", false);
        case "MMMMM":
          return month("narrow", false);
        // years
        case "y":
          return useDateTimeFormatter ? string({ year: "numeric" }, "year") : this.num(dt.year);
        case "yy":
          return useDateTimeFormatter ? string({ year: "2-digit" }, "year") : this.num(dt.year.toString().slice(-2), 2);
        case "yyyy":
          return useDateTimeFormatter ? string({ year: "numeric" }, "year") : this.num(dt.year, 4);
        case "yyyyyy":
          return useDateTimeFormatter ? string({ year: "numeric" }, "year") : this.num(dt.year, 6);
        // eras
        case "G":
          return era("short");
        case "GG":
          return era("long");
        case "GGGGG":
          return era("narrow");
        case "kk":
          return this.num(dt.weekYear.toString().slice(-2), 2);
        case "kkkk":
          return this.num(dt.weekYear, 4);
        case "W":
          return this.num(dt.weekNumber);
        case "WW":
          return this.num(dt.weekNumber, 2);
        case "n":
          return this.num(dt.localWeekNumber);
        case "nn":
          return this.num(dt.localWeekNumber, 2);
        case "ii":
          return this.num(dt.localWeekYear.toString().slice(-2), 2);
        case "iiii":
          return this.num(dt.localWeekYear, 4);
        case "o":
          return this.num(dt.ordinal);
        case "ooo":
          return this.num(dt.ordinal, 3);
        case "q":
          return this.num(dt.quarter);
        case "qq":
          return this.num(dt.quarter, 2);
        case "X":
          return this.num(Math.floor(dt.ts / 1e3));
        case "x":
          return this.num(dt.ts);
        default:
          return maybeMacro(token);
      }
    };
    return stringifyTokens(_Formatter.parseFormat(fmt), tokenToString);
  }
  formatDurationFromString(dur, fmt) {
    const invertLargest = this.opts.signMode === "negativeLargestOnly" ? -1 : 1;
    const tokenToField = (token) => {
      switch (token[0]) {
        case "S":
          return "milliseconds";
        case "s":
          return "seconds";
        case "m":
          return "minutes";
        case "h":
          return "hours";
        case "d":
          return "days";
        case "w":
          return "weeks";
        case "M":
          return "months";
        case "y":
          return "years";
        default:
          return null;
      }
    }, tokenToString = (lildur, info) => (token) => {
      const mapped = tokenToField(token);
      if (mapped) {
        const inversionFactor = info.isNegativeDuration && mapped !== info.largestUnit ? invertLargest : 1;
        let signDisplay;
        if (this.opts.signMode === "negativeLargestOnly" && mapped !== info.largestUnit) {
          signDisplay = "never";
        } else if (this.opts.signMode === "all") {
          signDisplay = "always";
        } else {
          signDisplay = "auto";
        }
        return this.num(lildur.get(mapped) * inversionFactor, token.length, signDisplay);
      } else {
        return token;
      }
    }, tokens = _Formatter.parseFormat(fmt), realTokens = tokens.reduce(
      (found, { literal, val }) => literal ? found : found.concat(val),
      []
    ), collapsed = dur.shiftTo(...realTokens.map(tokenToField).filter((t2) => t2)), durationInfo = {
      isNegativeDuration: collapsed < 0,
      // this relies on "collapsed" being based on "shiftTo", which builds up the object
      // in order
      largestUnit: Object.keys(collapsed.values)[0]
    };
    return stringifyTokens(tokens, tokenToString(collapsed, durationInfo));
  }
};
var ianaRegex = /[A-Za-z_+-]{1,256}(?::?\/[A-Za-z0-9_+-]{1,256}(?:\/[A-Za-z0-9_+-]{1,256})?)?/;
function combineRegexes(...regexes) {
  const full = regexes.reduce((f, r) => f + r.source, "");
  return RegExp(`^${full}$`);
}
function combineExtractors(...extractors) {
  return (m) => extractors.reduce(
    ([mergedVals, mergedZone, cursor], ex) => {
      const [val, zone, next] = ex(m, cursor);
      return [{ ...mergedVals, ...val }, zone || mergedZone, next];
    },
    [{}, null, 1]
  ).slice(0, 2);
}
function parse(s2, ...patterns) {
  if (s2 == null) {
    return [null, null];
  }
  for (const [regex, extractor] of patterns) {
    const m = regex.exec(s2);
    if (m) {
      return extractor(m);
    }
  }
  return [null, null];
}
function simpleParse(...keys) {
  return (match2, cursor) => {
    const ret = {};
    let i;
    for (i = 0; i < keys.length; i++) {
      ret[keys[i]] = parseInteger(match2[cursor + i]);
    }
    return [ret, null, cursor + i];
  };
}
var offsetRegex = /(?:([Zz])|([+-]\d\d)(?::?(\d\d))?)/;
var isoExtendedZone = `(?:${offsetRegex.source}?(?:\\[(${ianaRegex.source})\\])?)?`;
var isoTimeBaseRegex = /(\d\d)(?::?(\d\d)(?::?(\d\d)(?:[.,](\d{1,30}))?)?)?/;
var isoTimeRegex = RegExp(`${isoTimeBaseRegex.source}${isoExtendedZone}`);
var isoTimeExtensionRegex = RegExp(`(?:[Tt]${isoTimeRegex.source})?`);
var isoYmdRegex = /([+-]\d{6}|\d{4})(?:-?(\d\d)(?:-?(\d\d))?)?/;
var isoWeekRegex = /(\d{4})-?W(\d\d)(?:-?(\d))?/;
var isoOrdinalRegex = /(\d{4})-?(\d{3})/;
var extractISOWeekData = simpleParse("weekYear", "weekNumber", "weekDay");
var extractISOOrdinalData = simpleParse("year", "ordinal");
var sqlYmdRegex = /(\d{4})-(\d\d)-(\d\d)/;
var sqlTimeRegex = RegExp(
  `${isoTimeBaseRegex.source} ?(?:${offsetRegex.source}|(${ianaRegex.source}))?`
);
var sqlTimeExtensionRegex = RegExp(`(?: ${sqlTimeRegex.source})?`);
function int(match2, pos, fallback) {
  const m = match2[pos];
  return isUndefined(m) ? fallback : parseInteger(m);
}
function extractISOYmd(match2, cursor) {
  const item = {
    year: int(match2, cursor),
    month: int(match2, cursor + 1, 1),
    day: int(match2, cursor + 2, 1)
  };
  return [item, null, cursor + 3];
}
function extractISOTime(match2, cursor) {
  const item = {
    hours: int(match2, cursor, 0),
    minutes: int(match2, cursor + 1, 0),
    seconds: int(match2, cursor + 2, 0),
    milliseconds: parseMillis(match2[cursor + 3])
  };
  return [item, null, cursor + 4];
}
function extractISOOffset(match2, cursor) {
  const local = !match2[cursor] && !match2[cursor + 1], fullOffset = signedOffset(match2[cursor + 1], match2[cursor + 2]), zone = local ? null : FixedOffsetZone.instance(fullOffset);
  return [{}, zone, cursor + 3];
}
function extractIANAZone(match2, cursor) {
  const zone = match2[cursor] ? IANAZone.create(match2[cursor]) : null;
  return [{}, zone, cursor + 1];
}
var isoTimeOnly = RegExp(`^T?${isoTimeBaseRegex.source}$`);
var isoDuration = /^-?P(?:(?:(-?\d{1,20}(?:\.\d{1,20})?)Y)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20}(?:\.\d{1,20})?)W)?(?:(-?\d{1,20}(?:\.\d{1,20})?)D)?(?:T(?:(-?\d{1,20}(?:\.\d{1,20})?)H)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20})(?:[.,](-?\d{1,20}))?S)?)?)$/;
function extractISODuration(match2) {
  const [s2, yearStr, monthStr, weekStr, dayStr, hourStr, minuteStr, secondStr, millisecondsStr] = match2;
  const hasNegativePrefix = s2[0] === "-";
  const negativeSeconds = secondStr && secondStr[0] === "-";
  const maybeNegate = (num, force = false) => num !== void 0 && (force || num && hasNegativePrefix) ? -num : num;
  return [
    {
      years: maybeNegate(parseFloating(yearStr)),
      months: maybeNegate(parseFloating(monthStr)),
      weeks: maybeNegate(parseFloating(weekStr)),
      days: maybeNegate(parseFloating(dayStr)),
      hours: maybeNegate(parseFloating(hourStr)),
      minutes: maybeNegate(parseFloating(minuteStr)),
      seconds: maybeNegate(parseFloating(secondStr), secondStr === "-0"),
      milliseconds: maybeNegate(parseMillis(millisecondsStr), negativeSeconds)
    }
  ];
}
var obsOffsets = {
  GMT: 0,
  EDT: -4 * 60,
  EST: -5 * 60,
  CDT: -5 * 60,
  CST: -6 * 60,
  MDT: -6 * 60,
  MST: -7 * 60,
  PDT: -7 * 60,
  PST: -8 * 60
};
function fromStrings(weekdayStr, yearStr, monthStr, dayStr, hourStr, minuteStr, secondStr) {
  const result = {
    year: yearStr.length === 2 ? untruncateYear(parseInteger(yearStr)) : parseInteger(yearStr),
    month: monthsShort.indexOf(monthStr) + 1,
    day: parseInteger(dayStr),
    hour: parseInteger(hourStr),
    minute: parseInteger(minuteStr)
  };
  if (secondStr) result.second = parseInteger(secondStr);
  if (weekdayStr) {
    result.weekday = weekdayStr.length > 3 ? weekdaysLong.indexOf(weekdayStr) + 1 : weekdaysShort.indexOf(weekdayStr) + 1;
  }
  return result;
}
var rfc2822 = /^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|(?:([+-]\d\d)(\d\d)))$/;
function extractRFC2822(match2) {
  const [
    ,
    weekdayStr,
    dayStr,
    monthStr,
    yearStr,
    hourStr,
    minuteStr,
    secondStr,
    obsOffset,
    milOffset,
    offHourStr,
    offMinuteStr
  ] = match2, result = fromStrings(weekdayStr, yearStr, monthStr, dayStr, hourStr, minuteStr, secondStr);
  let offset2;
  if (obsOffset) {
    offset2 = obsOffsets[obsOffset];
  } else if (milOffset) {
    offset2 = 0;
  } else {
    offset2 = signedOffset(offHourStr, offMinuteStr);
  }
  return [result, new FixedOffsetZone(offset2)];
}
function preprocessRFC2822(s2) {
  return s2.replace(/\([^()]*\)|[\n\t]/g, " ").replace(/(\s\s+)/g, " ").trim();
}
var rfc1123 = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d\d) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d\d):(\d\d):(\d\d) GMT$/;
var rfc850 = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d\d)-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d\d) (\d\d):(\d\d):(\d\d) GMT$/;
var ascii = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( \d|\d\d) (\d\d):(\d\d):(\d\d) (\d{4})$/;
function extractRFC1123Or850(match2) {
  const [, weekdayStr, dayStr, monthStr, yearStr, hourStr, minuteStr, secondStr] = match2, result = fromStrings(weekdayStr, yearStr, monthStr, dayStr, hourStr, minuteStr, secondStr);
  return [result, FixedOffsetZone.utcInstance];
}
function extractASCII(match2) {
  const [, weekdayStr, monthStr, dayStr, hourStr, minuteStr, secondStr, yearStr] = match2, result = fromStrings(weekdayStr, yearStr, monthStr, dayStr, hourStr, minuteStr, secondStr);
  return [result, FixedOffsetZone.utcInstance];
}
var isoYmdWithTimeExtensionRegex = combineRegexes(isoYmdRegex, isoTimeExtensionRegex);
var isoWeekWithTimeExtensionRegex = combineRegexes(isoWeekRegex, isoTimeExtensionRegex);
var isoOrdinalWithTimeExtensionRegex = combineRegexes(isoOrdinalRegex, isoTimeExtensionRegex);
var isoTimeCombinedRegex = combineRegexes(isoTimeRegex);
var extractISOYmdTimeAndOffset = combineExtractors(
  extractISOYmd,
  extractISOTime,
  extractISOOffset,
  extractIANAZone
);
var extractISOWeekTimeAndOffset = combineExtractors(
  extractISOWeekData,
  extractISOTime,
  extractISOOffset,
  extractIANAZone
);
var extractISOOrdinalDateAndTime = combineExtractors(
  extractISOOrdinalData,
  extractISOTime,
  extractISOOffset,
  extractIANAZone
);
var extractISOTimeAndOffset = combineExtractors(
  extractISOTime,
  extractISOOffset,
  extractIANAZone
);
function parseISODate(s2) {
  return parse(
    s2,
    [isoYmdWithTimeExtensionRegex, extractISOYmdTimeAndOffset],
    [isoWeekWithTimeExtensionRegex, extractISOWeekTimeAndOffset],
    [isoOrdinalWithTimeExtensionRegex, extractISOOrdinalDateAndTime],
    [isoTimeCombinedRegex, extractISOTimeAndOffset]
  );
}
function parseRFC2822Date(s2) {
  return parse(preprocessRFC2822(s2), [rfc2822, extractRFC2822]);
}
function parseHTTPDate(s2) {
  return parse(
    s2,
    [rfc1123, extractRFC1123Or850],
    [rfc850, extractRFC1123Or850],
    [ascii, extractASCII]
  );
}
function parseISODuration(s2) {
  return parse(s2, [isoDuration, extractISODuration]);
}
var extractISOTimeOnly = combineExtractors(extractISOTime);
function parseISOTimeOnly(s2) {
  return parse(s2, [isoTimeOnly, extractISOTimeOnly]);
}
var sqlYmdWithTimeExtensionRegex = combineRegexes(sqlYmdRegex, sqlTimeExtensionRegex);
var sqlTimeCombinedRegex = combineRegexes(sqlTimeRegex);
var extractISOTimeOffsetAndIANAZone = combineExtractors(
  extractISOTime,
  extractISOOffset,
  extractIANAZone
);
function parseSQL(s2) {
  return parse(
    s2,
    [sqlYmdWithTimeExtensionRegex, extractISOYmdTimeAndOffset],
    [sqlTimeCombinedRegex, extractISOTimeOffsetAndIANAZone]
  );
}
var INVALID$2 = "Invalid Duration";
var lowOrderMatrix = {
  weeks: {
    days: 7,
    hours: 7 * 24,
    minutes: 7 * 24 * 60,
    seconds: 7 * 24 * 60 * 60,
    milliseconds: 7 * 24 * 60 * 60 * 1e3
  },
  days: {
    hours: 24,
    minutes: 24 * 60,
    seconds: 24 * 60 * 60,
    milliseconds: 24 * 60 * 60 * 1e3
  },
  hours: { minutes: 60, seconds: 60 * 60, milliseconds: 60 * 60 * 1e3 },
  minutes: { seconds: 60, milliseconds: 60 * 1e3 },
  seconds: { milliseconds: 1e3 }
};
var casualMatrix = {
  years: {
    quarters: 4,
    months: 12,
    weeks: 52,
    days: 365,
    hours: 365 * 24,
    minutes: 365 * 24 * 60,
    seconds: 365 * 24 * 60 * 60,
    milliseconds: 365 * 24 * 60 * 60 * 1e3
  },
  quarters: {
    months: 3,
    weeks: 13,
    days: 91,
    hours: 91 * 24,
    minutes: 91 * 24 * 60,
    seconds: 91 * 24 * 60 * 60,
    milliseconds: 91 * 24 * 60 * 60 * 1e3
  },
  months: {
    weeks: 4,
    days: 30,
    hours: 30 * 24,
    minutes: 30 * 24 * 60,
    seconds: 30 * 24 * 60 * 60,
    milliseconds: 30 * 24 * 60 * 60 * 1e3
  },
  ...lowOrderMatrix
};
var daysInYearAccurate = 146097 / 400;
var daysInMonthAccurate = 146097 / 4800;
var accurateMatrix = {
  years: {
    quarters: 4,
    months: 12,
    weeks: daysInYearAccurate / 7,
    days: daysInYearAccurate,
    hours: daysInYearAccurate * 24,
    minutes: daysInYearAccurate * 24 * 60,
    seconds: daysInYearAccurate * 24 * 60 * 60,
    milliseconds: daysInYearAccurate * 24 * 60 * 60 * 1e3
  },
  quarters: {
    months: 3,
    weeks: daysInYearAccurate / 28,
    days: daysInYearAccurate / 4,
    hours: daysInYearAccurate * 24 / 4,
    minutes: daysInYearAccurate * 24 * 60 / 4,
    seconds: daysInYearAccurate * 24 * 60 * 60 / 4,
    milliseconds: daysInYearAccurate * 24 * 60 * 60 * 1e3 / 4
  },
  months: {
    weeks: daysInMonthAccurate / 7,
    days: daysInMonthAccurate,
    hours: daysInMonthAccurate * 24,
    minutes: daysInMonthAccurate * 24 * 60,
    seconds: daysInMonthAccurate * 24 * 60 * 60,
    milliseconds: daysInMonthAccurate * 24 * 60 * 60 * 1e3
  },
  ...lowOrderMatrix
};
var orderedUnits$1 = [
  "years",
  "quarters",
  "months",
  "weeks",
  "days",
  "hours",
  "minutes",
  "seconds",
  "milliseconds"
];
var reverseUnits = orderedUnits$1.slice(0).reverse();
function clone$1(dur, alts, clear = false) {
  const conf = {
    values: clear ? alts.values : { ...dur.values, ...alts.values || {} },
    loc: dur.loc.clone(alts.loc),
    conversionAccuracy: alts.conversionAccuracy || dur.conversionAccuracy,
    matrix: alts.matrix || dur.matrix
  };
  return new Duration(conf);
}
function durationToMillis(matrix, vals) {
  let sum = vals.milliseconds ?? 0;
  for (const unit of reverseUnits.slice(1)) {
    if (vals[unit]) {
      sum += vals[unit] * matrix[unit]["milliseconds"];
    }
  }
  return sum;
}
function normalizeValues(matrix, vals) {
  const factor = durationToMillis(matrix, vals) < 0 ? -1 : 1;
  orderedUnits$1.reduceRight((previous, current) => {
    if (!isUndefined(vals[current])) {
      if (previous) {
        const previousVal = vals[previous] * factor;
        const conv = matrix[current][previous];
        const rollUp = Math.floor(previousVal / conv);
        vals[current] += rollUp * factor;
        vals[previous] -= rollUp * conv * factor;
      }
      return current;
    } else {
      return previous;
    }
  }, null);
  orderedUnits$1.reduce((previous, current) => {
    if (!isUndefined(vals[current])) {
      if (previous) {
        const fraction = vals[previous] % 1;
        vals[previous] -= fraction;
        vals[current] += fraction * matrix[previous][current];
      }
      return current;
    } else {
      return previous;
    }
  }, null);
}
function removeZeroes(vals) {
  const newVals = {};
  for (const [key, value] of Object.entries(vals)) {
    if (value !== 0) {
      newVals[key] = value;
    }
  }
  return newVals;
}
var Duration = class _Duration {
  /**
   * @private
   */
  constructor(config) {
    const accurate = config.conversionAccuracy === "longterm" || false;
    let matrix = accurate ? accurateMatrix : casualMatrix;
    if (config.matrix) {
      matrix = config.matrix;
    }
    this.values = config.values;
    this.loc = config.loc || Locale.create();
    this.conversionAccuracy = accurate ? "longterm" : "casual";
    this.invalid = config.invalid || null;
    this.matrix = matrix;
    this.isLuxonDuration = true;
  }
  /**
   * Create Duration from a number of milliseconds.
   * @param {number} count of milliseconds
   * @param {Object} opts - options for parsing
   * @param {string} [opts.locale='en-US'] - the locale to use
   * @param {string} opts.numberingSystem - the numbering system to use
   * @param {string} [opts.conversionAccuracy='casual'] - the conversion system to use
   * @return {Duration}
   */
  static fromMillis(count, opts) {
    return _Duration.fromObject({ milliseconds: count }, opts);
  }
  /**
   * Create a Duration from a JavaScript object with keys like 'years' and 'hours'.
   * If this object is empty then a zero milliseconds duration is returned.
   * @param {Object} obj - the object to create the DateTime from
   * @param {number} obj.years
   * @param {number} obj.quarters
   * @param {number} obj.months
   * @param {number} obj.weeks
   * @param {number} obj.days
   * @param {number} obj.hours
   * @param {number} obj.minutes
   * @param {number} obj.seconds
   * @param {number} obj.milliseconds
   * @param {Object} [opts=[]] - options for creating this Duration
   * @param {string} [opts.locale='en-US'] - the locale to use
   * @param {string} opts.numberingSystem - the numbering system to use
   * @param {string} [opts.conversionAccuracy='casual'] - the preset conversion system to use
   * @param {string} [opts.matrix=Object] - the custom conversion system to use
   * @return {Duration}
   */
  static fromObject(obj, opts = {}) {
    if (obj == null || typeof obj !== "object") {
      throw new InvalidArgumentError(
        `Duration.fromObject: argument expected to be an object, got ${obj === null ? "null" : typeof obj}`
      );
    }
    return new _Duration({
      values: normalizeObject(obj, _Duration.normalizeUnit),
      loc: Locale.fromObject(opts),
      conversionAccuracy: opts.conversionAccuracy,
      matrix: opts.matrix
    });
  }
  /**
   * Create a Duration from DurationLike.
   *
   * @param {Object | number | Duration} durationLike
   * One of:
   * - object with keys like 'years' and 'hours'.
   * - number representing milliseconds
   * - Duration instance
   * @return {Duration}
   */
  static fromDurationLike(durationLike) {
    if (isNumber(durationLike)) {
      return _Duration.fromMillis(durationLike);
    } else if (_Duration.isDuration(durationLike)) {
      return durationLike;
    } else if (typeof durationLike === "object") {
      return _Duration.fromObject(durationLike);
    } else {
      throw new InvalidArgumentError(
        `Unknown duration argument ${durationLike} of type ${typeof durationLike}`
      );
    }
  }
  /**
   * Create a Duration from an ISO 8601 duration string.
   * @param {string} text - text to parse
   * @param {Object} opts - options for parsing
   * @param {string} [opts.locale='en-US'] - the locale to use
   * @param {string} opts.numberingSystem - the numbering system to use
   * @param {string} [opts.conversionAccuracy='casual'] - the preset conversion system to use
   * @param {string} [opts.matrix=Object] - the preset conversion system to use
   * @see https://en.wikipedia.org/wiki/ISO_8601#Durations
   * @example Duration.fromISO('P3Y6M1W4DT12H30M5S').toObject() //=> { years: 3, months: 6, weeks: 1, days: 4, hours: 12, minutes: 30, seconds: 5 }
   * @example Duration.fromISO('PT23H').toObject() //=> { hours: 23 }
   * @example Duration.fromISO('P5Y3M').toObject() //=> { years: 5, months: 3 }
   * @return {Duration}
   */
  static fromISO(text, opts) {
    const [parsed] = parseISODuration(text);
    if (parsed) {
      return _Duration.fromObject(parsed, opts);
    } else {
      return _Duration.invalid("unparsable", `the input "${text}" can't be parsed as ISO 8601`);
    }
  }
  /**
   * Create a Duration from an ISO 8601 time string.
   * @param {string} text - text to parse
   * @param {Object} opts - options for parsing
   * @param {string} [opts.locale='en-US'] - the locale to use
   * @param {string} opts.numberingSystem - the numbering system to use
   * @param {string} [opts.conversionAccuracy='casual'] - the preset conversion system to use
   * @param {string} [opts.matrix=Object] - the conversion system to use
   * @see https://en.wikipedia.org/wiki/ISO_8601#Times
   * @example Duration.fromISOTime('11:22:33.444').toObject() //=> { hours: 11, minutes: 22, seconds: 33, milliseconds: 444 }
   * @example Duration.fromISOTime('11:00').toObject() //=> { hours: 11, minutes: 0, seconds: 0 }
   * @example Duration.fromISOTime('T11:00').toObject() //=> { hours: 11, minutes: 0, seconds: 0 }
   * @example Duration.fromISOTime('1100').toObject() //=> { hours: 11, minutes: 0, seconds: 0 }
   * @example Duration.fromISOTime('T1100').toObject() //=> { hours: 11, minutes: 0, seconds: 0 }
   * @return {Duration}
   */
  static fromISOTime(text, opts) {
    const [parsed] = parseISOTimeOnly(text);
    if (parsed) {
      return _Duration.fromObject(parsed, opts);
    } else {
      return _Duration.invalid("unparsable", `the input "${text}" can't be parsed as ISO 8601`);
    }
  }
  /**
   * Create an invalid Duration.
   * @param {string} reason - simple string of why this datetime is invalid. Should not contain parameters or anything else data-dependent
   * @param {string} [explanation=null] - longer explanation, may include parameters and other useful debugging information
   * @return {Duration}
   */
  static invalid(reason, explanation = null) {
    if (!reason) {
      throw new InvalidArgumentError("need to specify a reason the Duration is invalid");
    }
    const invalid = reason instanceof Invalid ? reason : new Invalid(reason, explanation);
    if (Settings.throwOnInvalid) {
      throw new InvalidDurationError(invalid);
    } else {
      return new _Duration({ invalid });
    }
  }
  /**
   * @private
   */
  static normalizeUnit(unit) {
    const normalized = {
      year: "years",
      years: "years",
      quarter: "quarters",
      quarters: "quarters",
      month: "months",
      months: "months",
      week: "weeks",
      weeks: "weeks",
      day: "days",
      days: "days",
      hour: "hours",
      hours: "hours",
      minute: "minutes",
      minutes: "minutes",
      second: "seconds",
      seconds: "seconds",
      millisecond: "milliseconds",
      milliseconds: "milliseconds"
    }[unit ? unit.toLowerCase() : unit];
    if (!normalized) throw new InvalidUnitError(unit);
    return normalized;
  }
  /**
   * Check if an object is a Duration. Works across context boundaries
   * @param {object} o
   * @return {boolean}
   */
  static isDuration(o) {
    return o && o.isLuxonDuration || false;
  }
  /**
   * Get  the locale of a Duration, such 'en-GB'
   * @type {string}
   */
  get locale() {
    return this.isValid ? this.loc.locale : null;
  }
  /**
   * Get the numbering system of a Duration, such 'beng'. The numbering system is used when formatting the Duration
   *
   * @type {string}
   */
  get numberingSystem() {
    return this.isValid ? this.loc.numberingSystem : null;
  }
  /**
   * Returns a string representation of this Duration formatted according to the specified format string. You may use these tokens:
   * * `S` for milliseconds
   * * `s` for seconds
   * * `m` for minutes
   * * `h` for hours
   * * `d` for days
   * * `w` for weeks
   * * `M` for months
   * * `y` for years
   * Notes:
   * * Add padding by repeating the token, e.g. "yy" pads the years to two digits, "hhhh" pads the hours out to four digits
   * * Tokens can be escaped by wrapping with single quotes.
   * * The duration will be converted to the set of units in the format string using {@link Duration#shiftTo} and the Durations's conversion accuracy setting.
   * @param {string} fmt - the format string
   * @param {Object} opts - options
   * @param {boolean} [opts.floor=true] - floor numerical values
   * @param {'negative'|'all'|'negativeLargestOnly'} [opts.signMode=negative] - How to handle signs
   * @example Duration.fromObject({ years: 1, days: 6, seconds: 2 }).toFormat("y d s") //=> "1 6 2"
   * @example Duration.fromObject({ years: 1, days: 6, seconds: 2 }).toFormat("yy dd sss") //=> "01 06 002"
   * @example Duration.fromObject({ years: 1, days: 6, seconds: 2 }).toFormat("M S") //=> "12 518402000"
   * @example Duration.fromObject({ days: 6, seconds: 2 }).toFormat("d s", { signMode: "all" }) //=> "+6 +2"
   * @example Duration.fromObject({ days: -6, seconds: -2 }).toFormat("d s", { signMode: "all" }) //=> "-6 -2"
   * @example Duration.fromObject({ days: -6, seconds: -2 }).toFormat("d s", { signMode: "negativeLargestOnly" }) //=> "-6 2"
   * @return {string}
   */
  toFormat(fmt, opts = {}) {
    const fmtOpts = {
      ...opts,
      floor: opts.round !== false && opts.floor !== false
    };
    return this.isValid ? Formatter.create(this.loc, fmtOpts).formatDurationFromString(this, fmt) : INVALID$2;
  }
  /**
   * Returns a string representation of a Duration with all units included.
   * To modify its behavior, use `listStyle` and any Intl.NumberFormat option, though `unitDisplay` is especially relevant.
   * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat#options
   * @param {Object} opts - Formatting options. Accepts the same keys as the options parameter of the native `Intl.NumberFormat` constructor, as well as `listStyle`.
   * @param {string} [opts.listStyle='narrow'] - How to format the merged list. Corresponds to the `style` property of the options parameter of the native `Intl.ListFormat` constructor.
   * @param {boolean} [opts.showZeros=true] - Show all units previously used by the duration even if they are zero
   * @example
   * ```js
   * var dur = Duration.fromObject({ months: 1, weeks: 0, hours: 5, minutes: 6 })
   * dur.toHuman() //=> '1 month, 0 weeks, 5 hours, 6 minutes'
   * dur.toHuman({ listStyle: "long" }) //=> '1 month, 0 weeks, 5 hours, and 6 minutes'
   * dur.toHuman({ unitDisplay: "short" }) //=> '1 mth, 0 wks, 5 hr, 6 min'
   * dur.toHuman({ showZeros: false }) //=> '1 month, 5 hours, 6 minutes'
   * ```
   */
  toHuman(opts = {}) {
    if (!this.isValid) return INVALID$2;
    const showZeros = opts.showZeros !== false;
    const l2 = orderedUnits$1.map((unit) => {
      const val = this.values[unit];
      if (isUndefined(val) || val === 0 && !showZeros) {
        return null;
      }
      return this.loc.numberFormatter({ style: "unit", unitDisplay: "long", ...opts, unit: unit.slice(0, -1) }).format(val);
    }).filter((n2) => n2);
    return this.loc.listFormatter({ type: "conjunction", style: opts.listStyle || "narrow", ...opts }).format(l2);
  }
  /**
   * Returns a JavaScript object with this Duration's values.
   * @example Duration.fromObject({ years: 1, days: 6, seconds: 2 }).toObject() //=> { years: 1, days: 6, seconds: 2 }
   * @return {Object}
   */
  toObject() {
    if (!this.isValid) return {};
    return { ...this.values };
  }
  /**
   * Returns an ISO 8601-compliant string representation of this Duration.
   * @see https://en.wikipedia.org/wiki/ISO_8601#Durations
   * @example Duration.fromObject({ years: 3, seconds: 45 }).toISO() //=> 'P3YT45S'
   * @example Duration.fromObject({ months: 4, seconds: 45 }).toISO() //=> 'P4MT45S'
   * @example Duration.fromObject({ months: 5 }).toISO() //=> 'P5M'
   * @example Duration.fromObject({ minutes: 5 }).toISO() //=> 'PT5M'
   * @example Duration.fromObject({ milliseconds: 6 }).toISO() //=> 'PT0.006S'
   * @return {string}
   */
  toISO() {
    if (!this.isValid) return null;
    let s2 = "P";
    if (this.years !== 0) s2 += this.years + "Y";
    if (this.months !== 0 || this.quarters !== 0) s2 += this.months + this.quarters * 3 + "M";
    if (this.weeks !== 0) s2 += this.weeks + "W";
    if (this.days !== 0) s2 += this.days + "D";
    if (this.hours !== 0 || this.minutes !== 0 || this.seconds !== 0 || this.milliseconds !== 0)
      s2 += "T";
    if (this.hours !== 0) s2 += this.hours + "H";
    if (this.minutes !== 0) s2 += this.minutes + "M";
    if (this.seconds !== 0 || this.milliseconds !== 0)
      s2 += roundTo(this.seconds + this.milliseconds / 1e3, 3) + "S";
    if (s2 === "P") s2 += "T0S";
    return s2;
  }
  /**
   * Returns an ISO 8601-compliant string representation of this Duration, formatted as a time of day.
   * Note that this will return null if the duration is invalid, negative, or equal to or greater than 24 hours.
   * @see https://en.wikipedia.org/wiki/ISO_8601#Times
   * @param {Object} opts - options
   * @param {boolean} [opts.suppressMilliseconds=false] - exclude milliseconds from the format if they're 0
   * @param {boolean} [opts.suppressSeconds=false] - exclude seconds from the format if they're 0
   * @param {boolean} [opts.includePrefix=false] - include the `T` prefix
   * @param {string} [opts.format='extended'] - choose between the basic and extended format
   * @example Duration.fromObject({ hours: 11 }).toISOTime() //=> '11:00:00.000'
   * @example Duration.fromObject({ hours: 11 }).toISOTime({ suppressMilliseconds: true }) //=> '11:00:00'
   * @example Duration.fromObject({ hours: 11 }).toISOTime({ suppressSeconds: true }) //=> '11:00'
   * @example Duration.fromObject({ hours: 11 }).toISOTime({ includePrefix: true }) //=> 'T11:00:00.000'
   * @example Duration.fromObject({ hours: 11 }).toISOTime({ format: 'basic' }) //=> '110000.000'
   * @return {string}
   */
  toISOTime(opts = {}) {
    if (!this.isValid) return null;
    const millis = this.toMillis();
    if (millis < 0 || millis >= 864e5) return null;
    opts = {
      suppressMilliseconds: false,
      suppressSeconds: false,
      includePrefix: false,
      format: "extended",
      ...opts,
      includeOffset: false
    };
    const dateTime = DateTime.fromMillis(millis, { zone: "UTC" });
    return dateTime.toISOTime(opts);
  }
  /**
   * Returns an ISO 8601 representation of this Duration appropriate for use in JSON.
   * @return {string}
   */
  toJSON() {
    return this.toISO();
  }
  /**
   * Returns an ISO 8601 representation of this Duration appropriate for use in debugging.
   * @return {string}
   */
  toString() {
    return this.toISO();
  }
  /**
   * Returns a string representation of this Duration appropriate for the REPL.
   * @return {string}
   */
  [Symbol.for("nodejs.util.inspect.custom")]() {
    if (this.isValid) {
      return `Duration { values: ${JSON.stringify(this.values)} }`;
    } else {
      return `Duration { Invalid, reason: ${this.invalidReason} }`;
    }
  }
  /**
   * Returns an milliseconds value of this Duration.
   * @return {number}
   */
  toMillis() {
    if (!this.isValid) return NaN;
    return durationToMillis(this.matrix, this.values);
  }
  /**
   * Returns an milliseconds value of this Duration. Alias of {@link toMillis}
   * @return {number}
   */
  valueOf() {
    return this.toMillis();
  }
  /**
   * Make this Duration longer by the specified amount. Return a newly-constructed Duration.
   * @param {Duration|Object|number} duration - The amount to add. Either a Luxon Duration, a number of milliseconds, the object argument to Duration.fromObject()
   * @return {Duration}
   */
  plus(duration) {
    if (!this.isValid) return this;
    const dur = _Duration.fromDurationLike(duration), result = {};
    for (const k of orderedUnits$1) {
      if (hasOwnProperty3(dur.values, k) || hasOwnProperty3(this.values, k)) {
        result[k] = dur.get(k) + this.get(k);
      }
    }
    return clone$1(this, { values: result }, true);
  }
  /**
   * Make this Duration shorter by the specified amount. Return a newly-constructed Duration.
   * @param {Duration|Object|number} duration - The amount to subtract. Either a Luxon Duration, a number of milliseconds, the object argument to Duration.fromObject()
   * @return {Duration}
   */
  minus(duration) {
    if (!this.isValid) return this;
    const dur = _Duration.fromDurationLike(duration);
    return this.plus(dur.negate());
  }
  /**
   * Scale this Duration by the specified amount. Return a newly-constructed Duration.
   * @param {function} fn - The function to apply to each unit. Arity is 1 or 2: the value of the unit and, optionally, the unit name. Must return a number.
   * @example Duration.fromObject({ hours: 1, minutes: 30 }).mapUnits(x => x * 2) //=> { hours: 2, minutes: 60 }
   * @example Duration.fromObject({ hours: 1, minutes: 30 }).mapUnits((x, u) => u === "hours" ? x * 2 : x) //=> { hours: 2, minutes: 30 }
   * @return {Duration}
   */
  mapUnits(fn) {
    if (!this.isValid) return this;
    const result = {};
    for (const k of Object.keys(this.values)) {
      result[k] = asNumber(fn(this.values[k], k));
    }
    return clone$1(this, { values: result }, true);
  }
  /**
   * Get the value of unit.
   * @param {string} unit - a unit such as 'minute' or 'day'
   * @example Duration.fromObject({years: 2, days: 3}).get('years') //=> 2
   * @example Duration.fromObject({years: 2, days: 3}).get('months') //=> 0
   * @example Duration.fromObject({years: 2, days: 3}).get('days') //=> 3
   * @return {number}
   */
  get(unit) {
    return this[_Duration.normalizeUnit(unit)];
  }
  /**
   * "Set" the values of specified units. Return a newly-constructed Duration.
   * @param {Object} values - a mapping of units to numbers
   * @example dur.set({ years: 2017 })
   * @example dur.set({ hours: 8, minutes: 30 })
   * @return {Duration}
   */
  set(values) {
    if (!this.isValid) return this;
    const mixed = { ...this.values, ...normalizeObject(values, _Duration.normalizeUnit) };
    return clone$1(this, { values: mixed });
  }
  /**
   * "Set" the locale and/or numberingSystem.  Returns a newly-constructed Duration.
   * @example dur.reconfigure({ locale: 'en-GB' })
   * @return {Duration}
   */
  reconfigure({ locale, numberingSystem, conversionAccuracy, matrix } = {}) {
    const loc = this.loc.clone({ locale, numberingSystem });
    const opts = { loc, matrix, conversionAccuracy };
    return clone$1(this, opts);
  }
  /**
   * Return the length of the duration in the specified unit.
   * @param {string} unit - a unit such as 'minutes' or 'days'
   * @example Duration.fromObject({years: 1}).as('days') //=> 365
   * @example Duration.fromObject({years: 1}).as('months') //=> 12
   * @example Duration.fromObject({hours: 60}).as('days') //=> 2.5
   * @return {number}
   */
  as(unit) {
    return this.isValid ? this.shiftTo(unit).get(unit) : NaN;
  }
  /**
   * Reduce this Duration to its canonical representation in its current units.
   * Assuming the overall value of the Duration is positive, this means:
   * - excessive values for lower-order units are converted to higher-order units (if possible, see first and second example)
   * - negative lower-order units are converted to higher order units (there must be such a higher order unit, otherwise
   *   the overall value would be negative, see third example)
   * - fractional values for higher-order units are converted to lower-order units (if possible, see fourth example)
   *
   * If the overall value is negative, the result of this method is equivalent to `this.negate().normalize().negate()`.
   * @example Duration.fromObject({ years: 2, days: 5000 }).normalize().toObject() //=> { years: 15, days: 255 }
   * @example Duration.fromObject({ days: 5000 }).normalize().toObject() //=> { days: 5000 }
   * @example Duration.fromObject({ hours: 12, minutes: -45 }).normalize().toObject() //=> { hours: 11, minutes: 15 }
   * @example Duration.fromObject({ years: 2.5, days: 0, hours: 0 }).normalize().toObject() //=> { years: 2, days: 182, hours: 12 }
   * @return {Duration}
   */
  normalize() {
    if (!this.isValid) return this;
    const vals = this.toObject();
    normalizeValues(this.matrix, vals);
    return clone$1(this, { values: vals }, true);
  }
  /**
   * Rescale units to its largest representation
   * @example Duration.fromObject({ milliseconds: 90000 }).rescale().toObject() //=> { minutes: 1, seconds: 30 }
   * @return {Duration}
   */
  rescale() {
    if (!this.isValid) return this;
    const vals = removeZeroes(this.normalize().shiftToAll().toObject());
    return clone$1(this, { values: vals }, true);
  }
  /**
   * Convert this Duration into its representation in a different set of units.
   * @example Duration.fromObject({ hours: 1, seconds: 30 }).shiftTo('minutes', 'milliseconds').toObject() //=> { minutes: 60, milliseconds: 30000 }
   * @return {Duration}
   */
  shiftTo(...units) {
    if (!this.isValid) return this;
    if (units.length === 0) {
      return this;
    }
    units = units.map((u) => _Duration.normalizeUnit(u));
    const built = {}, accumulated = {}, vals = this.toObject();
    let lastUnit;
    for (const k of orderedUnits$1) {
      if (units.indexOf(k) >= 0) {
        lastUnit = k;
        let own = 0;
        for (const ak in accumulated) {
          own += this.matrix[ak][k] * accumulated[ak];
          accumulated[ak] = 0;
        }
        if (isNumber(vals[k])) {
          own += vals[k];
        }
        const i = Math.trunc(own);
        built[k] = i;
        accumulated[k] = (own * 1e3 - i * 1e3) / 1e3;
      } else if (isNumber(vals[k])) {
        accumulated[k] = vals[k];
      }
    }
    for (const key in accumulated) {
      if (accumulated[key] !== 0) {
        built[lastUnit] += key === lastUnit ? accumulated[key] : accumulated[key] / this.matrix[lastUnit][key];
      }
    }
    normalizeValues(this.matrix, built);
    return clone$1(this, { values: built }, true);
  }
  /**
   * Shift this Duration to all available units.
   * Same as shiftTo("years", "months", "weeks", "days", "hours", "minutes", "seconds", "milliseconds")
   * @return {Duration}
   */
  shiftToAll() {
    if (!this.isValid) return this;
    return this.shiftTo(
      "years",
      "months",
      "weeks",
      "days",
      "hours",
      "minutes",
      "seconds",
      "milliseconds"
    );
  }
  /**
   * Return the negative of this Duration.
   * @example Duration.fromObject({ hours: 1, seconds: 30 }).negate().toObject() //=> { hours: -1, seconds: -30 }
   * @return {Duration}
   */
  negate() {
    if (!this.isValid) return this;
    const negated = {};
    for (const k of Object.keys(this.values)) {
      negated[k] = this.values[k] === 0 ? 0 : -this.values[k];
    }
    return clone$1(this, { values: negated }, true);
  }
  /**
   * Removes all units with values equal to 0 from this Duration.
   * @example Duration.fromObject({ years: 2, days: 0, hours: 0, minutes: 0 }).removeZeros().toObject() //=> { years: 2 }
   * @return {Duration}
   */
  removeZeros() {
    if (!this.isValid) return this;
    const vals = removeZeroes(this.values);
    return clone$1(this, { values: vals }, true);
  }
  /**
   * Get the years.
   * @type {number}
   */
  get years() {
    return this.isValid ? this.values.years || 0 : NaN;
  }
  /**
   * Get the quarters.
   * @type {number}
   */
  get quarters() {
    return this.isValid ? this.values.quarters || 0 : NaN;
  }
  /**
   * Get the months.
   * @type {number}
   */
  get months() {
    return this.isValid ? this.values.months || 0 : NaN;
  }
  /**
   * Get the weeks
   * @type {number}
   */
  get weeks() {
    return this.isValid ? this.values.weeks || 0 : NaN;
  }
  /**
   * Get the days.
   * @type {number}
   */
  get days() {
    return this.isValid ? this.values.days || 0 : NaN;
  }
  /**
   * Get the hours.
   * @type {number}
   */
  get hours() {
    return this.isValid ? this.values.hours || 0 : NaN;
  }
  /**
   * Get the minutes.
   * @type {number}
   */
  get minutes() {
    return this.isValid ? this.values.minutes || 0 : NaN;
  }
  /**
   * Get the seconds.
   * @return {number}
   */
  get seconds() {
    return this.isValid ? this.values.seconds || 0 : NaN;
  }
  /**
   * Get the milliseconds.
   * @return {number}
   */
  get milliseconds() {
    return this.isValid ? this.values.milliseconds || 0 : NaN;
  }
  /**
   * Returns whether the Duration is invalid. Invalid durations are returned by diff operations
   * on invalid DateTimes or Intervals.
   * @return {boolean}
   */
  get isValid() {
    return this.invalid === null;
  }
  /**
   * Returns an error code if this Duration became invalid, or null if the Duration is valid
   * @return {string}
   */
  get invalidReason() {
    return this.invalid ? this.invalid.reason : null;
  }
  /**
   * Returns an explanation of why this Duration became invalid, or null if the Duration is valid
   * @type {string}
   */
  get invalidExplanation() {
    return this.invalid ? this.invalid.explanation : null;
  }
  /**
   * Equality check
   * Two Durations are equal iff they have the same units and the same values for each unit.
   * @param {Duration} other
   * @return {boolean}
   */
  equals(other) {
    if (!this.isValid || !other.isValid) {
      return false;
    }
    if (!this.loc.equals(other.loc)) {
      return false;
    }
    function eq(v1, v2) {
      if (v1 === void 0 || v1 === 0) return v2 === void 0 || v2 === 0;
      return v1 === v2;
    }
    for (const u of orderedUnits$1) {
      if (!eq(this.values[u], other.values[u])) {
        return false;
      }
    }
    return true;
  }
};
var INVALID$1 = "Invalid Interval";
function validateStartEnd(start, end) {
  if (!start || !start.isValid) {
    return Interval.invalid("missing or invalid start");
  } else if (!end || !end.isValid) {
    return Interval.invalid("missing or invalid end");
  } else if (end < start) {
    return Interval.invalid(
      "end before start",
      `The end of an interval must be after its start, but you had start=${start.toISO()} and end=${end.toISO()}`
    );
  } else {
    return null;
  }
}
var Interval = class _Interval {
  /**
   * @private
   */
  constructor(config) {
    this.s = config.start;
    this.e = config.end;
    this.invalid = config.invalid || null;
    this.isLuxonInterval = true;
  }
  /**
   * Create an invalid Interval.
   * @param {string} reason - simple string of why this Interval is invalid. Should not contain parameters or anything else data-dependent
   * @param {string} [explanation=null] - longer explanation, may include parameters and other useful debugging information
   * @return {Interval}
   */
  static invalid(reason, explanation = null) {
    if (!reason) {
      throw new InvalidArgumentError("need to specify a reason the Interval is invalid");
    }
    const invalid = reason instanceof Invalid ? reason : new Invalid(reason, explanation);
    if (Settings.throwOnInvalid) {
      throw new InvalidIntervalError(invalid);
    } else {
      return new _Interval({ invalid });
    }
  }
  /**
   * Create an Interval from a start DateTime and an end DateTime. Inclusive of the start but not the end.
   * @param {DateTime|Date|Object} start
   * @param {DateTime|Date|Object} end
   * @return {Interval}
   */
  static fromDateTimes(start, end) {
    const builtStart = friendlyDateTime(start), builtEnd = friendlyDateTime(end);
    const validateError = validateStartEnd(builtStart, builtEnd);
    if (validateError == null) {
      return new _Interval({
        start: builtStart,
        end: builtEnd
      });
    } else {
      return validateError;
    }
  }
  /**
   * Create an Interval from a start DateTime and a Duration to extend to.
   * @param {DateTime|Date|Object} start
   * @param {Duration|Object|number} duration - the length of the Interval.
   * @return {Interval}
   */
  static after(start, duration) {
    const dur = Duration.fromDurationLike(duration), dt = friendlyDateTime(start);
    return _Interval.fromDateTimes(dt, dt.plus(dur));
  }
  /**
   * Create an Interval from an end DateTime and a Duration to extend backwards to.
   * @param {DateTime|Date|Object} end
   * @param {Duration|Object|number} duration - the length of the Interval.
   * @return {Interval}
   */
  static before(end, duration) {
    const dur = Duration.fromDurationLike(duration), dt = friendlyDateTime(end);
    return _Interval.fromDateTimes(dt.minus(dur), dt);
  }
  /**
   * Create an Interval from an ISO 8601 string.
   * Accepts `<start>/<end>`, `<start>/<duration>`, and `<duration>/<end>` formats.
   * @param {string} text - the ISO string to parse
   * @param {Object} [opts] - options to pass {@link DateTime#fromISO} and optionally {@link Duration#fromISO}
   * @see https://en.wikipedia.org/wiki/ISO_8601#Time_intervals
   * @return {Interval}
   */
  static fromISO(text, opts) {
    const [s2, e] = (text || "").split("/", 2);
    if (s2 && e) {
      let start, startIsValid;
      try {
        start = DateTime.fromISO(s2, opts);
        startIsValid = start.isValid;
      } catch (e2) {
        startIsValid = false;
      }
      let end, endIsValid;
      try {
        end = DateTime.fromISO(e, opts);
        endIsValid = end.isValid;
      } catch (e2) {
        endIsValid = false;
      }
      if (startIsValid && endIsValid) {
        return _Interval.fromDateTimes(start, end);
      }
      if (startIsValid) {
        const dur = Duration.fromISO(e, opts);
        if (dur.isValid) {
          return _Interval.after(start, dur);
        }
      } else if (endIsValid) {
        const dur = Duration.fromISO(s2, opts);
        if (dur.isValid) {
          return _Interval.before(end, dur);
        }
      }
    }
    return _Interval.invalid("unparsable", `the input "${text}" can't be parsed as ISO 8601`);
  }
  /**
   * Check if an object is an Interval. Works across context boundaries
   * @param {object} o
   * @return {boolean}
   */
  static isInterval(o) {
    return o && o.isLuxonInterval || false;
  }
  /**
   * Returns the start of the Interval
   * @type {DateTime}
   */
  get start() {
    return this.isValid ? this.s : null;
  }
  /**
   * Returns the end of the Interval. This is the first instant which is not part of the interval
   * (Interval is half-open).
   * @type {DateTime}
   */
  get end() {
    return this.isValid ? this.e : null;
  }
  /**
   * Returns the last DateTime included in the interval (since end is not part of the interval)
   * @type {DateTime}
   */
  get lastDateTime() {
    return this.isValid ? this.e ? this.e.minus(1) : null : null;
  }
  /**
   * Returns whether this Interval's end is at least its start, meaning that the Interval isn't 'backwards'.
   * @type {boolean}
   */
  get isValid() {
    return this.invalidReason === null;
  }
  /**
   * Returns an error code if this Interval is invalid, or null if the Interval is valid
   * @type {string}
   */
  get invalidReason() {
    return this.invalid ? this.invalid.reason : null;
  }
  /**
   * Returns an explanation of why this Interval became invalid, or null if the Interval is valid
   * @type {string}
   */
  get invalidExplanation() {
    return this.invalid ? this.invalid.explanation : null;
  }
  /**
   * Returns the length of the Interval in the specified unit.
   * @param {string} unit - the unit (such as 'hours' or 'days') to return the length in.
   * @return {number}
   */
  length(unit = "milliseconds") {
    return this.isValid ? this.toDuration(...[unit]).get(unit) : NaN;
  }
  /**
   * Returns the count of minutes, hours, days, months, or years included in the Interval, even in part.
   * Unlike {@link Interval#length} this counts sections of the calendar, not periods of time, e.g. specifying 'day'
   * asks 'what dates are included in this interval?', not 'how many days long is this interval?'
   * @param {string} [unit='milliseconds'] - the unit of time to count.
   * @param {Object} opts - options
   * @param {boolean} [opts.useLocaleWeeks=false] - If true, use weeks based on the locale, i.e. use the locale-dependent start of the week; this operation will always use the locale of the start DateTime
   * @return {number}
   */
  count(unit = "milliseconds", opts) {
    if (!this.isValid) return NaN;
    const start = this.start.startOf(unit, opts);
    let end;
    if (opts?.useLocaleWeeks) {
      end = this.end.reconfigure({ locale: start.locale });
    } else {
      end = this.end;
    }
    end = end.startOf(unit, opts);
    return Math.floor(end.diff(start, unit).get(unit)) + (end.valueOf() !== this.end.valueOf());
  }
  /**
   * Returns whether this Interval's start and end are both in the same unit of time
   * @param {string} unit - the unit of time to check sameness on
   * @return {boolean}
   */
  hasSame(unit) {
    return this.isValid ? this.isEmpty() || this.e.minus(1).hasSame(this.s, unit) : false;
  }
  /**
   * Return whether this Interval has the same start and end DateTimes.
   * @return {boolean}
   */
  isEmpty() {
    return this.s.valueOf() === this.e.valueOf();
  }
  /**
   * Return whether this Interval's start is after the specified DateTime.
   * @param {DateTime} dateTime
   * @return {boolean}
   */
  isAfter(dateTime) {
    if (!this.isValid) return false;
    return this.s > dateTime;
  }
  /**
   * Return whether this Interval's end is before the specified DateTime.
   * @param {DateTime} dateTime
   * @return {boolean}
   */
  isBefore(dateTime) {
    if (!this.isValid) return false;
    return this.e <= dateTime;
  }
  /**
   * Return whether this Interval contains the specified DateTime.
   * @param {DateTime} dateTime
   * @return {boolean}
   */
  contains(dateTime) {
    if (!this.isValid) return false;
    return this.s <= dateTime && this.e > dateTime;
  }
  /**
   * "Sets" the start and/or end dates. Returns a newly-constructed Interval.
   * @param {Object} values - the values to set
   * @param {DateTime} values.start - the starting DateTime
   * @param {DateTime} values.end - the ending DateTime
   * @return {Interval}
   */
  set({ start, end } = {}) {
    if (!this.isValid) return this;
    return _Interval.fromDateTimes(start || this.s, end || this.e);
  }
  /**
   * Split this Interval at each of the specified DateTimes
   * @param {...DateTime} dateTimes - the unit of time to count.
   * @return {Array}
   */
  splitAt(...dateTimes) {
    if (!this.isValid) return [];
    const sorted = dateTimes.map(friendlyDateTime).filter((d) => this.contains(d)).sort((a, b) => a.toMillis() - b.toMillis()), results = [];
    let { s: s2 } = this, i = 0;
    while (s2 < this.e) {
      const added = sorted[i] || this.e, next = +added > +this.e ? this.e : added;
      results.push(_Interval.fromDateTimes(s2, next));
      s2 = next;
      i += 1;
    }
    return results;
  }
  /**
   * Split this Interval into smaller Intervals, each of the specified length.
   * Left over time is grouped into a smaller interval
   * @param {Duration|Object|number} duration - The length of each resulting interval.
   * @return {Array}
   */
  splitBy(duration) {
    const dur = Duration.fromDurationLike(duration);
    if (!this.isValid || !dur.isValid || dur.as("milliseconds") === 0) {
      return [];
    }
    let { s: s2 } = this, idx = 1, next;
    const results = [];
    while (s2 < this.e) {
      const added = this.start.plus(dur.mapUnits((x) => x * idx));
      next = +added > +this.e ? this.e : added;
      results.push(_Interval.fromDateTimes(s2, next));
      s2 = next;
      idx += 1;
    }
    return results;
  }
  /**
   * Split this Interval into the specified number of smaller intervals.
   * @param {number} numberOfParts - The number of Intervals to divide the Interval into.
   * @return {Array}
   */
  divideEqually(numberOfParts) {
    if (!this.isValid) return [];
    return this.splitBy(this.length() / numberOfParts).slice(0, numberOfParts);
  }
  /**
   * Return whether this Interval overlaps with the specified Interval
   * @param {Interval} other
   * @return {boolean}
   */
  overlaps(other) {
    return this.e > other.s && this.s < other.e;
  }
  /**
   * Return whether this Interval's end is adjacent to the specified Interval's start.
   * @param {Interval} other
   * @return {boolean}
   */
  abutsStart(other) {
    if (!this.isValid) return false;
    return +this.e === +other.s;
  }
  /**
   * Return whether this Interval's start is adjacent to the specified Interval's end.
   * @param {Interval} other
   * @return {boolean}
   */
  abutsEnd(other) {
    if (!this.isValid) return false;
    return +other.e === +this.s;
  }
  /**
   * Returns true if this Interval fully contains the specified Interval, specifically if the intersect (of this Interval and the other Interval) is equal to the other Interval; false otherwise.
   * @param {Interval} other
   * @return {boolean}
   */
  engulfs(other) {
    if (!this.isValid) return false;
    return this.s <= other.s && this.e >= other.e;
  }
  /**
   * Return whether this Interval has the same start and end as the specified Interval.
   * @param {Interval} other
   * @return {boolean}
   */
  equals(other) {
    if (!this.isValid || !other.isValid) {
      return false;
    }
    return this.s.equals(other.s) && this.e.equals(other.e);
  }
  /**
   * Return an Interval representing the intersection of this Interval and the specified Interval.
   * Specifically, the resulting Interval has the maximum start time and the minimum end time of the two Intervals.
   * Returns null if the intersection is empty, meaning, the intervals don't intersect.
   * @param {Interval} other
   * @return {Interval}
   */
  intersection(other) {
    if (!this.isValid) return this;
    const s2 = this.s > other.s ? this.s : other.s, e = this.e < other.e ? this.e : other.e;
    if (s2 >= e) {
      return null;
    } else {
      return _Interval.fromDateTimes(s2, e);
    }
  }
  /**
   * Return an Interval representing the union of this Interval and the specified Interval.
   * Specifically, the resulting Interval has the minimum start time and the maximum end time of the two Intervals.
   * @param {Interval} other
   * @return {Interval}
   */
  union(other) {
    if (!this.isValid) return this;
    const s2 = this.s < other.s ? this.s : other.s, e = this.e > other.e ? this.e : other.e;
    return _Interval.fromDateTimes(s2, e);
  }
  /**
   * Merge an array of Intervals into an equivalent minimal set of Intervals.
   * Combines overlapping and adjacent Intervals.
   * The resulting array will contain the Intervals in ascending order, that is, starting with the earliest Interval
   * and ending with the latest.
   *
   * @param {Array} intervals
   * @return {Array}
   */
  static merge(intervals) {
    const [found, final] = intervals.sort((a, b) => a.s - b.s).reduce(
      ([sofar, current], item) => {
        if (!current) {
          return [sofar, item];
        } else if (current.overlaps(item) || current.abutsStart(item)) {
          return [sofar, current.union(item)];
        } else {
          return [sofar.concat([current]), item];
        }
      },
      [[], null]
    );
    if (final) {
      found.push(final);
    }
    return found;
  }
  /**
   * Return an array of Intervals representing the spans of time that only appear in one of the specified Intervals.
   * @param {Array} intervals
   * @return {Array}
   */
  static xor(intervals) {
    let start = null, currentCount = 0;
    const results = [], ends = intervals.map((i) => [
      { time: i.s, type: "s" },
      { time: i.e, type: "e" }
    ]), flattened = Array.prototype.concat(...ends), arr = flattened.sort((a, b) => a.time - b.time);
    for (const i of arr) {
      currentCount += i.type === "s" ? 1 : -1;
      if (currentCount === 1) {
        start = i.time;
      } else {
        if (start && +start !== +i.time) {
          results.push(_Interval.fromDateTimes(start, i.time));
        }
        start = null;
      }
    }
    return _Interval.merge(results);
  }
  /**
   * Return an Interval representing the span of time in this Interval that doesn't overlap with any of the specified Intervals.
   * @param {...Interval} intervals
   * @return {Array}
   */
  difference(...intervals) {
    return _Interval.xor([this].concat(intervals)).map((i) => this.intersection(i)).filter((i) => i && !i.isEmpty());
  }
  /**
   * Returns a string representation of this Interval appropriate for debugging.
   * @return {string}
   */
  toString() {
    if (!this.isValid) return INVALID$1;
    return `[${this.s.toISO()} \u2013 ${this.e.toISO()})`;
  }
  /**
   * Returns a string representation of this Interval appropriate for the REPL.
   * @return {string}
   */
  [Symbol.for("nodejs.util.inspect.custom")]() {
    if (this.isValid) {
      return `Interval { start: ${this.s.toISO()}, end: ${this.e.toISO()} }`;
    } else {
      return `Interval { Invalid, reason: ${this.invalidReason} }`;
    }
  }
  /**
   * Returns a localized string representing this Interval. Accepts the same options as the
   * Intl.DateTimeFormat constructor and any presets defined by Luxon, such as
   * {@link DateTime.DATE_FULL} or {@link DateTime.TIME_SIMPLE}. The exact behavior of this method
   * is browser-specific, but in general it will return an appropriate representation of the
   * Interval in the assigned locale. Defaults to the system's locale if no locale has been
   * specified.
   * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat
   * @param {Object} [formatOpts=DateTime.DATE_SHORT] - Either a DateTime preset or
   * Intl.DateTimeFormat constructor options.
   * @param {Object} opts - Options to override the configuration of the start DateTime.
   * @example Interval.fromISO('2022-11-07T09:00Z/2022-11-08T09:00Z').toLocaleString(); //=> 11/7/2022 – 11/8/2022
   * @example Interval.fromISO('2022-11-07T09:00Z/2022-11-08T09:00Z').toLocaleString(DateTime.DATE_FULL); //=> November 7 – 8, 2022
   * @example Interval.fromISO('2022-11-07T09:00Z/2022-11-08T09:00Z').toLocaleString(DateTime.DATE_FULL, { locale: 'fr-FR' }); //=> 7–8 novembre 2022
   * @example Interval.fromISO('2022-11-07T17:00Z/2022-11-07T19:00Z').toLocaleString(DateTime.TIME_SIMPLE); //=> 6:00 – 8:00 PM
   * @example Interval.fromISO('2022-11-07T17:00Z/2022-11-07T19:00Z').toLocaleString({ weekday: 'short', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' }); //=> Mon, Nov 07, 6:00 – 8:00 p
   * @return {string}
   */
  toLocaleString(formatOpts = DATE_SHORT, opts = {}) {
    return this.isValid ? Formatter.create(this.s.loc.clone(opts), formatOpts).formatInterval(this) : INVALID$1;
  }
  /**
   * Returns an ISO 8601-compliant string representation of this Interval.
   * @see https://en.wikipedia.org/wiki/ISO_8601#Time_intervals
   * @param {Object} opts - The same options as {@link DateTime#toISO}
   * @return {string}
   */
  toISO(opts) {
    if (!this.isValid) return INVALID$1;
    return `${this.s.toISO(opts)}/${this.e.toISO(opts)}`;
  }
  /**
   * Returns an ISO 8601-compliant string representation of date of this Interval.
   * The time components are ignored.
   * @see https://en.wikipedia.org/wiki/ISO_8601#Time_intervals
   * @return {string}
   */
  toISODate() {
    if (!this.isValid) return INVALID$1;
    return `${this.s.toISODate()}/${this.e.toISODate()}`;
  }
  /**
   * Returns an ISO 8601-compliant string representation of time of this Interval.
   * The date components are ignored.
   * @see https://en.wikipedia.org/wiki/ISO_8601#Time_intervals
   * @param {Object} opts - The same options as {@link DateTime#toISO}
   * @return {string}
   */
  toISOTime(opts) {
    if (!this.isValid) return INVALID$1;
    return `${this.s.toISOTime(opts)}/${this.e.toISOTime(opts)}`;
  }
  /**
   * Returns a string representation of this Interval formatted according to the specified format
   * string. **You may not want this.** See {@link Interval#toLocaleString} for a more flexible
   * formatting tool.
   * @param {string} dateFormat - The format string. This string formats the start and end time.
   * See {@link DateTime#toFormat} for details.
   * @param {Object} opts - Options.
   * @param {string} [opts.separator =  ' – '] - A separator to place between the start and end
   * representations.
   * @return {string}
   */
  toFormat(dateFormat, { separator = " \u2013 " } = {}) {
    if (!this.isValid) return INVALID$1;
    return `${this.s.toFormat(dateFormat)}${separator}${this.e.toFormat(dateFormat)}`;
  }
  /**
   * Return a Duration representing the time spanned by this interval.
   * @param {string|string[]} [unit=['milliseconds']] - the unit or units (such as 'hours' or 'days') to include in the duration.
   * @param {Object} opts - options that affect the creation of the Duration
   * @param {string} [opts.conversionAccuracy='casual'] - the conversion system to use
   * @example Interval.fromDateTimes(dt1, dt2).toDuration().toObject() //=> { milliseconds: 88489257 }
   * @example Interval.fromDateTimes(dt1, dt2).toDuration('days').toObject() //=> { days: 1.0241812152777778 }
   * @example Interval.fromDateTimes(dt1, dt2).toDuration(['hours', 'minutes']).toObject() //=> { hours: 24, minutes: 34.82095 }
   * @example Interval.fromDateTimes(dt1, dt2).toDuration(['hours', 'minutes', 'seconds']).toObject() //=> { hours: 24, minutes: 34, seconds: 49.257 }
   * @example Interval.fromDateTimes(dt1, dt2).toDuration('seconds').toObject() //=> { seconds: 88489.257 }
   * @return {Duration}
   */
  toDuration(unit, opts) {
    if (!this.isValid) {
      return Duration.invalid(this.invalidReason);
    }
    return this.e.diff(this.s, unit, opts);
  }
  /**
   * Run mapFn on the interval start and end, returning a new Interval from the resulting DateTimes
   * @param {function} mapFn
   * @return {Interval}
   * @example Interval.fromDateTimes(dt1, dt2).mapEndpoints(endpoint => endpoint.toUTC())
   * @example Interval.fromDateTimes(dt1, dt2).mapEndpoints(endpoint => endpoint.plus({ hours: 2 }))
   */
  mapEndpoints(mapFn) {
    return _Interval.fromDateTimes(mapFn(this.s), mapFn(this.e));
  }
};
var Info = class {
  /**
   * Return whether the specified zone contains a DST.
   * @param {string|Zone} [zone='local'] - Zone to check. Defaults to the environment's local zone.
   * @return {boolean}
   */
  static hasDST(zone = Settings.defaultZone) {
    const proto = DateTime.now().setZone(zone).set({ month: 12 });
    return !zone.isUniversal && proto.offset !== proto.set({ month: 6 }).offset;
  }
  /**
   * Return whether the specified zone is a valid IANA specifier.
   * @param {string} zone - Zone to check
   * @return {boolean}
   */
  static isValidIANAZone(zone) {
    return IANAZone.isValidZone(zone);
  }
  /**
   * Converts the input into a {@link Zone} instance.
   *
   * * If `input` is already a Zone instance, it is returned unchanged.
   * * If `input` is a string containing a valid time zone name, a Zone instance
   *   with that name is returned.
   * * If `input` is a string that doesn't refer to a known time zone, a Zone
   *   instance with {@link Zone#isValid} == false is returned.
   * * If `input is a number, a Zone instance with the specified fixed offset
   *   in minutes is returned.
   * * If `input` is `null` or `undefined`, the default zone is returned.
   * @param {string|Zone|number} [input] - the value to be converted
   * @return {Zone}
   */
  static normalizeZone(input) {
    return normalizeZone(input, Settings.defaultZone);
  }
  /**
   * Get the weekday on which the week starts according to the given locale.
   * @param {Object} opts - options
   * @param {string} [opts.locale] - the locale code
   * @param {string} [opts.locObj=null] - an existing locale object to use
   * @returns {number} the start of the week, 1 for Monday through 7 for Sunday
   */
  static getStartOfWeek({ locale = null, locObj = null } = {}) {
    return (locObj || Locale.create(locale)).getStartOfWeek();
  }
  /**
   * Get the minimum number of days necessary in a week before it is considered part of the next year according
   * to the given locale.
   * @param {Object} opts - options
   * @param {string} [opts.locale] - the locale code
   * @param {string} [opts.locObj=null] - an existing locale object to use
   * @returns {number}
   */
  static getMinimumDaysInFirstWeek({ locale = null, locObj = null } = {}) {
    return (locObj || Locale.create(locale)).getMinDaysInFirstWeek();
  }
  /**
   * Get the weekdays, which are considered the weekend according to the given locale
   * @param {Object} opts - options
   * @param {string} [opts.locale] - the locale code
   * @param {string} [opts.locObj=null] - an existing locale object to use
   * @returns {number[]} an array of weekdays, 1 for Monday through 7 for Sunday
   */
  static getWeekendWeekdays({ locale = null, locObj = null } = {}) {
    return (locObj || Locale.create(locale)).getWeekendDays().slice();
  }
  /**
   * Return an array of standalone month names.
   * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat
   * @param {string} [length='long'] - the length of the month representation, such as "numeric", "2-digit", "narrow", "short", "long"
   * @param {Object} opts - options
   * @param {string} [opts.locale] - the locale code
   * @param {string} [opts.numberingSystem=null] - the numbering system
   * @param {string} [opts.locObj=null] - an existing locale object to use
   * @param {string} [opts.outputCalendar='gregory'] - the calendar
   * @example Info.months()[0] //=> 'January'
   * @example Info.months('short')[0] //=> 'Jan'
   * @example Info.months('numeric')[0] //=> '1'
   * @example Info.months('short', { locale: 'fr-CA' } )[0] //=> 'janv.'
   * @example Info.months('numeric', { locale: 'ar' })[0] //=> '١'
   * @example Info.months('long', { outputCalendar: 'islamic' })[0] //=> 'Rabiʻ I'
   * @return {Array}
   */
  static months(length = "long", { locale = null, numberingSystem = null, locObj = null, outputCalendar = "gregory" } = {}) {
    return (locObj || Locale.create(locale, numberingSystem, outputCalendar)).months(length);
  }
  /**
   * Return an array of format month names.
   * Format months differ from standalone months in that they're meant to appear next to the day of the month. In some languages, that
   * changes the string.
   * See {@link Info#months}
   * @param {string} [length='long'] - the length of the month representation, such as "numeric", "2-digit", "narrow", "short", "long"
   * @param {Object} opts - options
   * @param {string} [opts.locale] - the locale code
   * @param {string} [opts.numberingSystem=null] - the numbering system
   * @param {string} [opts.locObj=null] - an existing locale object to use
   * @param {string} [opts.outputCalendar='gregory'] - the calendar
   * @return {Array}
   */
  static monthsFormat(length = "long", { locale = null, numberingSystem = null, locObj = null, outputCalendar = "gregory" } = {}) {
    return (locObj || Locale.create(locale, numberingSystem, outputCalendar)).months(length, true);
  }
  /**
   * Return an array of standalone week names.
   * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat
   * @param {string} [length='long'] - the length of the weekday representation, such as "narrow", "short", "long".
   * @param {Object} opts - options
   * @param {string} [opts.locale] - the locale code
   * @param {string} [opts.numberingSystem=null] - the numbering system
   * @param {string} [opts.locObj=null] - an existing locale object to use
   * @example Info.weekdays()[0] //=> 'Monday'
   * @example Info.weekdays('short')[0] //=> 'Mon'
   * @example Info.weekdays('short', { locale: 'fr-CA' })[0] //=> 'lun.'
   * @example Info.weekdays('short', { locale: 'ar' })[0] //=> 'الاثنين'
   * @return {Array}
   */
  static weekdays(length = "long", { locale = null, numberingSystem = null, locObj = null } = {}) {
    return (locObj || Locale.create(locale, numberingSystem, null)).weekdays(length);
  }
  /**
   * Return an array of format week names.
   * Format weekdays differ from standalone weekdays in that they're meant to appear next to more date information. In some languages, that
   * changes the string.
   * See {@link Info#weekdays}
   * @param {string} [length='long'] - the length of the month representation, such as "narrow", "short", "long".
   * @param {Object} opts - options
   * @param {string} [opts.locale=null] - the locale code
   * @param {string} [opts.numberingSystem=null] - the numbering system
   * @param {string} [opts.locObj=null] - an existing locale object to use
   * @return {Array}
   */
  static weekdaysFormat(length = "long", { locale = null, numberingSystem = null, locObj = null } = {}) {
    return (locObj || Locale.create(locale, numberingSystem, null)).weekdays(length, true);
  }
  /**
   * Return an array of meridiems.
   * @param {Object} opts - options
   * @param {string} [opts.locale] - the locale code
   * @example Info.meridiems() //=> [ 'AM', 'PM' ]
   * @example Info.meridiems({ locale: 'my' }) //=> [ 'နံနက်', 'ညနေ' ]
   * @return {Array}
   */
  static meridiems({ locale = null } = {}) {
    return Locale.create(locale).meridiems();
  }
  /**
   * Return an array of eras, such as ['BC', 'AD']. The locale can be specified, but the calendar system is always Gregorian.
   * @param {string} [length='short'] - the length of the era representation, such as "short" or "long".
   * @param {Object} opts - options
   * @param {string} [opts.locale] - the locale code
   * @example Info.eras() //=> [ 'BC', 'AD' ]
   * @example Info.eras('long') //=> [ 'Before Christ', 'Anno Domini' ]
   * @example Info.eras('long', { locale: 'fr' }) //=> [ 'avant Jésus-Christ', 'après Jésus-Christ' ]
   * @return {Array}
   */
  static eras(length = "short", { locale = null } = {}) {
    return Locale.create(locale, null, "gregory").eras(length);
  }
  /**
   * Return the set of available features in this environment.
   * Some features of Luxon are not available in all environments. For example, on older browsers, relative time formatting support is not available. Use this function to figure out if that's the case.
   * Keys:
   * * `relative`: whether this environment supports relative time formatting
   * * `localeWeek`: whether this environment supports different weekdays for the start of the week based on the locale
   * @example Info.features() //=> { relative: false, localeWeek: true }
   * @return {Object}
   */
  static features() {
    return { relative: hasRelative(), localeWeek: hasLocaleWeekInfo() };
  }
};
function dayDiff(earlier, later) {
  const utcDayStart = (dt) => dt.toUTC(0, { keepLocalTime: true }).startOf("day").valueOf(), ms = utcDayStart(later) - utcDayStart(earlier);
  return Math.floor(Duration.fromMillis(ms).as("days"));
}
function highOrderDiffs(cursor, later, units) {
  const differs = [
    ["years", (a, b) => b.year - a.year],
    ["quarters", (a, b) => b.quarter - a.quarter + (b.year - a.year) * 4],
    ["months", (a, b) => b.month - a.month + (b.year - a.year) * 12],
    [
      "weeks",
      (a, b) => {
        const days = dayDiff(a, b);
        return (days - days % 7) / 7;
      }
    ],
    ["days", dayDiff]
  ];
  const results = {};
  const earlier = cursor;
  let lowestOrder, highWater;
  for (const [unit, differ] of differs) {
    if (units.indexOf(unit) >= 0) {
      lowestOrder = unit;
      results[unit] = differ(cursor, later);
      highWater = earlier.plus(results);
      if (highWater > later) {
        results[unit]--;
        cursor = earlier.plus(results);
        if (cursor > later) {
          highWater = cursor;
          results[unit]--;
          cursor = earlier.plus(results);
        }
      } else {
        cursor = highWater;
      }
    }
  }
  return [cursor, results, highWater, lowestOrder];
}
function diff(earlier, later, units, opts) {
  let [cursor, results, highWater, lowestOrder] = highOrderDiffs(earlier, later, units);
  const remainingMillis = later - cursor;
  const lowerOrderUnits = units.filter(
    (u) => ["hours", "minutes", "seconds", "milliseconds"].indexOf(u) >= 0
  );
  if (lowerOrderUnits.length === 0) {
    if (highWater < later) {
      highWater = cursor.plus({ [lowestOrder]: 1 });
    }
    if (highWater !== cursor) {
      results[lowestOrder] = (results[lowestOrder] || 0) + remainingMillis / (highWater - cursor);
    }
  }
  const duration = Duration.fromObject(results, opts);
  if (lowerOrderUnits.length > 0) {
    return Duration.fromMillis(remainingMillis, opts).shiftTo(...lowerOrderUnits).plus(duration);
  } else {
    return duration;
  }
}
var MISSING_FTP = "missing Intl.DateTimeFormat.formatToParts support";
function intUnit(regex, post = (i) => i) {
  return { regex, deser: ([s2]) => post(parseDigits(s2)) };
}
var NBSP = String.fromCharCode(160);
var spaceOrNBSP = `[ ${NBSP}]`;
var spaceOrNBSPRegExp = new RegExp(spaceOrNBSP, "g");
function fixListRegex(s2) {
  return s2.replace(/\./g, "\\.?").replace(spaceOrNBSPRegExp, spaceOrNBSP);
}
function stripInsensitivities(s2) {
  return s2.replace(/\./g, "").replace(spaceOrNBSPRegExp, " ").toLowerCase();
}
function oneOf(strings, startIndex) {
  if (strings === null) {
    return null;
  } else {
    return {
      regex: RegExp(strings.map(fixListRegex).join("|")),
      deser: ([s2]) => strings.findIndex((i) => stripInsensitivities(s2) === stripInsensitivities(i)) + startIndex
    };
  }
}
function offset(regex, groups) {
  return { regex, deser: ([, h, m]) => signedOffset(h, m), groups };
}
function simple(regex) {
  return { regex, deser: ([s2]) => s2 };
}
function escapeToken(value) {
  return value.replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g, "\\$&");
}
function unitForToken(token, loc) {
  const one = digitRegex(loc), two = digitRegex(loc, "{2}"), three = digitRegex(loc, "{3}"), four = digitRegex(loc, "{4}"), six = digitRegex(loc, "{6}"), oneOrTwo = digitRegex(loc, "{1,2}"), oneToThree = digitRegex(loc, "{1,3}"), oneToSix = digitRegex(loc, "{1,6}"), oneToNine = digitRegex(loc, "{1,9}"), twoToFour = digitRegex(loc, "{2,4}"), fourToSix = digitRegex(loc, "{4,6}"), literal = (t2) => ({ regex: RegExp(escapeToken(t2.val)), deser: ([s2]) => s2, literal: true }), unitate = (t2) => {
    if (token.literal) {
      return literal(t2);
    }
    switch (t2.val) {
      // era
      case "G":
        return oneOf(loc.eras("short"), 0);
      case "GG":
        return oneOf(loc.eras("long"), 0);
      // years
      case "y":
        return intUnit(oneToSix);
      case "yy":
        return intUnit(twoToFour, untruncateYear);
      case "yyyy":
        return intUnit(four);
      case "yyyyy":
        return intUnit(fourToSix);
      case "yyyyyy":
        return intUnit(six);
      // months
      case "M":
        return intUnit(oneOrTwo);
      case "MM":
        return intUnit(two);
      case "MMM":
        return oneOf(loc.months("short", true), 1);
      case "MMMM":
        return oneOf(loc.months("long", true), 1);
      case "L":
        return intUnit(oneOrTwo);
      case "LL":
        return intUnit(two);
      case "LLL":
        return oneOf(loc.months("short", false), 1);
      case "LLLL":
        return oneOf(loc.months("long", false), 1);
      // dates
      case "d":
        return intUnit(oneOrTwo);
      case "dd":
        return intUnit(two);
      // ordinals
      case "o":
        return intUnit(oneToThree);
      case "ooo":
        return intUnit(three);
      // time
      case "HH":
        return intUnit(two);
      case "H":
        return intUnit(oneOrTwo);
      case "hh":
        return intUnit(two);
      case "h":
        return intUnit(oneOrTwo);
      case "mm":
        return intUnit(two);
      case "m":
        return intUnit(oneOrTwo);
      case "q":
        return intUnit(oneOrTwo);
      case "qq":
        return intUnit(two);
      case "s":
        return intUnit(oneOrTwo);
      case "ss":
        return intUnit(two);
      case "S":
        return intUnit(oneToThree);
      case "SSS":
        return intUnit(three);
      case "u":
        return simple(oneToNine);
      case "uu":
        return simple(oneOrTwo);
      case "uuu":
        return intUnit(one);
      // meridiem
      case "a":
        return oneOf(loc.meridiems(), 0);
      // weekYear (k)
      case "kkkk":
        return intUnit(four);
      case "kk":
        return intUnit(twoToFour, untruncateYear);
      // weekNumber (W)
      case "W":
        return intUnit(oneOrTwo);
      case "WW":
        return intUnit(two);
      // weekdays
      case "E":
      case "c":
        return intUnit(one);
      case "EEE":
        return oneOf(loc.weekdays("short", false), 1);
      case "EEEE":
        return oneOf(loc.weekdays("long", false), 1);
      case "ccc":
        return oneOf(loc.weekdays("short", true), 1);
      case "cccc":
        return oneOf(loc.weekdays("long", true), 1);
      // offset/zone
      case "Z":
      case "ZZ":
        return offset(new RegExp(`([+-]${oneOrTwo.source})(?::(${two.source}))?`), 2);
      case "ZZZ":
        return offset(new RegExp(`([+-]${oneOrTwo.source})(${two.source})?`), 2);
      // we don't support ZZZZ (PST) or ZZZZZ (Pacific Standard Time) in parsing
      // because we don't have any way to figure out what they are
      case "z":
        return simple(/[a-z_+-/]{1,256}?/i);
      // this special-case "token" represents a place where a macro-token expanded into a white-space literal
      // in this case we accept any non-newline white-space
      case " ":
        return simple(/[^\S\n\r]/);
      default:
        return literal(t2);
    }
  };
  const unit = unitate(token) || {
    invalidReason: MISSING_FTP
  };
  unit.token = token;
  return unit;
}
var partTypeStyleToTokenVal = {
  year: {
    "2-digit": "yy",
    numeric: "yyyyy"
  },
  month: {
    numeric: "M",
    "2-digit": "MM",
    short: "MMM",
    long: "MMMM"
  },
  day: {
    numeric: "d",
    "2-digit": "dd"
  },
  weekday: {
    short: "EEE",
    long: "EEEE"
  },
  dayperiod: "a",
  dayPeriod: "a",
  hour12: {
    numeric: "h",
    "2-digit": "hh"
  },
  hour24: {
    numeric: "H",
    "2-digit": "HH"
  },
  minute: {
    numeric: "m",
    "2-digit": "mm"
  },
  second: {
    numeric: "s",
    "2-digit": "ss"
  },
  timeZoneName: {
    long: "ZZZZZ",
    short: "ZZZ"
  }
};
function tokenForPart(part, formatOpts, resolvedOpts) {
  const { type, value } = part;
  if (type === "literal") {
    const isSpace = /^\s+$/.test(value);
    return {
      literal: !isSpace,
      val: isSpace ? " " : value
    };
  }
  const style = formatOpts[type];
  let actualType = type;
  if (type === "hour") {
    if (formatOpts.hour12 != null) {
      actualType = formatOpts.hour12 ? "hour12" : "hour24";
    } else if (formatOpts.hourCycle != null) {
      if (formatOpts.hourCycle === "h11" || formatOpts.hourCycle === "h12") {
        actualType = "hour12";
      } else {
        actualType = "hour24";
      }
    } else {
      actualType = resolvedOpts.hour12 ? "hour12" : "hour24";
    }
  }
  let val = partTypeStyleToTokenVal[actualType];
  if (typeof val === "object") {
    val = val[style];
  }
  if (val) {
    return {
      literal: false,
      val
    };
  }
  return void 0;
}
function buildRegex(units) {
  const re = units.map((u) => u.regex).reduce((f, r) => `${f}(${r.source})`, "");
  return [`^${re}$`, units];
}
function match(input, regex, handlers) {
  const matches = input.match(regex);
  if (matches) {
    const all = {};
    let matchIndex = 1;
    for (const i in handlers) {
      if (hasOwnProperty3(handlers, i)) {
        const h = handlers[i], groups = h.groups ? h.groups + 1 : 1;
        if (!h.literal && h.token) {
          all[h.token.val[0]] = h.deser(matches.slice(matchIndex, matchIndex + groups));
        }
        matchIndex += groups;
      }
    }
    return [matches, all];
  } else {
    return [matches, {}];
  }
}
function dateTimeFromMatches(matches) {
  const toField = (token) => {
    switch (token) {
      case "S":
        return "millisecond";
      case "s":
        return "second";
      case "m":
        return "minute";
      case "h":
      case "H":
        return "hour";
      case "d":
        return "day";
      case "o":
        return "ordinal";
      case "L":
      case "M":
        return "month";
      case "y":
        return "year";
      case "E":
      case "c":
        return "weekday";
      case "W":
        return "weekNumber";
      case "k":
        return "weekYear";
      case "q":
        return "quarter";
      default:
        return null;
    }
  };
  let zone = null;
  let specificOffset;
  if (!isUndefined(matches.z)) {
    zone = IANAZone.create(matches.z);
  }
  if (!isUndefined(matches.Z)) {
    if (!zone) {
      zone = new FixedOffsetZone(matches.Z);
    }
    specificOffset = matches.Z;
  }
  if (!isUndefined(matches.q)) {
    matches.M = (matches.q - 1) * 3 + 1;
  }
  if (!isUndefined(matches.h)) {
    if (matches.h < 12 && matches.a === 1) {
      matches.h += 12;
    } else if (matches.h === 12 && matches.a === 0) {
      matches.h = 0;
    }
  }
  if (matches.G === 0 && matches.y) {
    matches.y = -matches.y;
  }
  if (!isUndefined(matches.u)) {
    matches.S = parseMillis(matches.u);
  }
  const vals = Object.keys(matches).reduce((r, k) => {
    const f = toField(k);
    if (f) {
      r[f] = matches[k];
    }
    return r;
  }, {});
  return [vals, zone, specificOffset];
}
var dummyDateTimeCache = null;
function getDummyDateTime() {
  if (!dummyDateTimeCache) {
    dummyDateTimeCache = DateTime.fromMillis(1555555555555);
  }
  return dummyDateTimeCache;
}
function maybeExpandMacroToken(token, locale) {
  if (token.literal) {
    return token;
  }
  const formatOpts = Formatter.macroTokenToFormatOpts(token.val);
  const tokens = formatOptsToTokens(formatOpts, locale);
  if (tokens == null || tokens.includes(void 0)) {
    return token;
  }
  return tokens;
}
function expandMacroTokens(tokens, locale) {
  return Array.prototype.concat(...tokens.map((t2) => maybeExpandMacroToken(t2, locale)));
}
var TokenParser = class {
  constructor(locale, format) {
    this.locale = locale;
    this.format = format;
    this.tokens = expandMacroTokens(Formatter.parseFormat(format), locale);
    this.units = this.tokens.map((t2) => unitForToken(t2, locale));
    this.disqualifyingUnit = this.units.find((t2) => t2.invalidReason);
    if (!this.disqualifyingUnit) {
      const [regexString, handlers] = buildRegex(this.units);
      this.regex = RegExp(regexString, "i");
      this.handlers = handlers;
    }
  }
  explainFromTokens(input) {
    if (!this.isValid) {
      return { input, tokens: this.tokens, invalidReason: this.invalidReason };
    } else {
      const [rawMatches, matches] = match(input, this.regex, this.handlers), [result, zone, specificOffset] = matches ? dateTimeFromMatches(matches) : [null, null, void 0];
      if (hasOwnProperty3(matches, "a") && hasOwnProperty3(matches, "H")) {
        throw new ConflictingSpecificationError(
          "Can't include meridiem when specifying 24-hour format"
        );
      }
      return {
        input,
        tokens: this.tokens,
        regex: this.regex,
        rawMatches,
        matches,
        result,
        zone,
        specificOffset
      };
    }
  }
  get isValid() {
    return !this.disqualifyingUnit;
  }
  get invalidReason() {
    return this.disqualifyingUnit ? this.disqualifyingUnit.invalidReason : null;
  }
};
function explainFromTokens(locale, input, format) {
  const parser = new TokenParser(locale, format);
  return parser.explainFromTokens(input);
}
function parseFromTokens(locale, input, format) {
  const { result, zone, specificOffset, invalidReason } = explainFromTokens(locale, input, format);
  return [result, zone, specificOffset, invalidReason];
}
function formatOptsToTokens(formatOpts, locale) {
  if (!formatOpts) {
    return null;
  }
  const formatter = Formatter.create(locale, formatOpts);
  const df = formatter.dtFormatter(getDummyDateTime());
  const parts = df.formatToParts();
  const resolvedOpts = df.resolvedOptions();
  return parts.map((p) => tokenForPart(p, formatOpts, resolvedOpts));
}
var INVALID = "Invalid DateTime";
var MAX_DATE = 864e13;
function unsupportedZone(zone) {
  return new Invalid("unsupported zone", `the zone "${zone.name}" is not supported`);
}
function possiblyCachedWeekData(dt) {
  if (dt.weekData === null) {
    dt.weekData = gregorianToWeek(dt.c);
  }
  return dt.weekData;
}
function possiblyCachedLocalWeekData(dt) {
  if (dt.localWeekData === null) {
    dt.localWeekData = gregorianToWeek(
      dt.c,
      dt.loc.getMinDaysInFirstWeek(),
      dt.loc.getStartOfWeek()
    );
  }
  return dt.localWeekData;
}
function clone(inst, alts) {
  const current = {
    ts: inst.ts,
    zone: inst.zone,
    c: inst.c,
    o: inst.o,
    loc: inst.loc,
    invalid: inst.invalid
  };
  return new DateTime({ ...current, ...alts, old: current });
}
function fixOffset(localTS, o, tz) {
  let utcGuess = localTS - o * 60 * 1e3;
  const o2 = tz.offset(utcGuess);
  if (o === o2) {
    return [utcGuess, o];
  }
  utcGuess -= (o2 - o) * 60 * 1e3;
  const o3 = tz.offset(utcGuess);
  if (o2 === o3) {
    return [utcGuess, o2];
  }
  return [localTS - Math.min(o2, o3) * 60 * 1e3, Math.max(o2, o3)];
}
function tsToObj(ts, offset2) {
  ts += offset2 * 60 * 1e3;
  const d = new Date(ts);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    hour: d.getUTCHours(),
    minute: d.getUTCMinutes(),
    second: d.getUTCSeconds(),
    millisecond: d.getUTCMilliseconds()
  };
}
function objToTS(obj, offset2, zone) {
  return fixOffset(objToLocalTS(obj), offset2, zone);
}
function adjustTime(inst, dur) {
  const oPre = inst.o, year = inst.c.year + Math.trunc(dur.years), month = inst.c.month + Math.trunc(dur.months) + Math.trunc(dur.quarters) * 3, c = {
    ...inst.c,
    year,
    month,
    day: Math.min(inst.c.day, daysInMonth(year, month)) + Math.trunc(dur.days) + Math.trunc(dur.weeks) * 7
  }, millisToAdd = Duration.fromObject({
    years: dur.years - Math.trunc(dur.years),
    quarters: dur.quarters - Math.trunc(dur.quarters),
    months: dur.months - Math.trunc(dur.months),
    weeks: dur.weeks - Math.trunc(dur.weeks),
    days: dur.days - Math.trunc(dur.days),
    hours: dur.hours,
    minutes: dur.minutes,
    seconds: dur.seconds,
    milliseconds: dur.milliseconds
  }).as("milliseconds"), localTS = objToLocalTS(c);
  let [ts, o] = fixOffset(localTS, oPre, inst.zone);
  if (millisToAdd !== 0) {
    ts += millisToAdd;
    o = inst.zone.offset(ts);
  }
  return { ts, o };
}
function parseDataToDateTime(parsed, parsedZone, opts, format, text, specificOffset) {
  const { setZone, zone } = opts;
  if (parsed && Object.keys(parsed).length !== 0 || parsedZone) {
    const interpretationZone = parsedZone || zone, inst = DateTime.fromObject(parsed, {
      ...opts,
      zone: interpretationZone,
      specificOffset
    });
    return setZone ? inst : inst.setZone(zone);
  } else {
    return DateTime.invalid(
      new Invalid("unparsable", `the input "${text}" can't be parsed as ${format}`)
    );
  }
}
function toTechFormat(dt, format, allowZ = true) {
  return dt.isValid ? Formatter.create(Locale.create("en-US"), {
    allowZ,
    forceSimple: true
  }).formatDateTimeFromString(dt, format) : null;
}
function toISODate(o, extended, precision) {
  const longFormat = o.c.year > 9999 || o.c.year < 0;
  let c = "";
  if (longFormat && o.c.year >= 0) c += "+";
  c += padStart(o.c.year, longFormat ? 6 : 4);
  if (precision === "year") return c;
  if (extended) {
    c += "-";
    c += padStart(o.c.month);
    if (precision === "month") return c;
    c += "-";
  } else {
    c += padStart(o.c.month);
    if (precision === "month") return c;
  }
  c += padStart(o.c.day);
  return c;
}
function toISOTime(o, extended, suppressSeconds, suppressMilliseconds, includeOffset, extendedZone, precision) {
  let showSeconds = !suppressSeconds || o.c.millisecond !== 0 || o.c.second !== 0, c = "";
  switch (precision) {
    case "day":
    case "month":
    case "year":
      break;
    default:
      c += padStart(o.c.hour);
      if (precision === "hour") break;
      if (extended) {
        c += ":";
        c += padStart(o.c.minute);
        if (precision === "minute") break;
        if (showSeconds) {
          c += ":";
          c += padStart(o.c.second);
        }
      } else {
        c += padStart(o.c.minute);
        if (precision === "minute") break;
        if (showSeconds) {
          c += padStart(o.c.second);
        }
      }
      if (precision === "second") break;
      if (showSeconds && (!suppressMilliseconds || o.c.millisecond !== 0)) {
        c += ".";
        c += padStart(o.c.millisecond, 3);
      }
  }
  if (includeOffset) {
    if (o.isOffsetFixed && o.offset === 0 && !extendedZone) {
      c += "Z";
    } else if (o.o < 0) {
      c += "-";
      c += padStart(Math.trunc(-o.o / 60));
      c += ":";
      c += padStart(Math.trunc(-o.o % 60));
    } else {
      c += "+";
      c += padStart(Math.trunc(o.o / 60));
      c += ":";
      c += padStart(Math.trunc(o.o % 60));
    }
  }
  if (extendedZone) {
    c += "[" + o.zone.ianaName + "]";
  }
  return c;
}
var defaultUnitValues = {
  month: 1,
  day: 1,
  hour: 0,
  minute: 0,
  second: 0,
  millisecond: 0
};
var defaultWeekUnitValues = {
  weekNumber: 1,
  weekday: 1,
  hour: 0,
  minute: 0,
  second: 0,
  millisecond: 0
};
var defaultOrdinalUnitValues = {
  ordinal: 1,
  hour: 0,
  minute: 0,
  second: 0,
  millisecond: 0
};
var orderedUnits = ["year", "month", "day", "hour", "minute", "second", "millisecond"];
var orderedWeekUnits = [
  "weekYear",
  "weekNumber",
  "weekday",
  "hour",
  "minute",
  "second",
  "millisecond"
];
var orderedOrdinalUnits = ["year", "ordinal", "hour", "minute", "second", "millisecond"];
function normalizeUnit(unit) {
  const normalized = {
    year: "year",
    years: "year",
    month: "month",
    months: "month",
    day: "day",
    days: "day",
    hour: "hour",
    hours: "hour",
    minute: "minute",
    minutes: "minute",
    quarter: "quarter",
    quarters: "quarter",
    second: "second",
    seconds: "second",
    millisecond: "millisecond",
    milliseconds: "millisecond",
    weekday: "weekday",
    weekdays: "weekday",
    weeknumber: "weekNumber",
    weeksnumber: "weekNumber",
    weeknumbers: "weekNumber",
    weekyear: "weekYear",
    weekyears: "weekYear",
    ordinal: "ordinal"
  }[unit.toLowerCase()];
  if (!normalized) throw new InvalidUnitError(unit);
  return normalized;
}
function normalizeUnitWithLocalWeeks(unit) {
  switch (unit.toLowerCase()) {
    case "localweekday":
    case "localweekdays":
      return "localWeekday";
    case "localweeknumber":
    case "localweeknumbers":
      return "localWeekNumber";
    case "localweekyear":
    case "localweekyears":
      return "localWeekYear";
    default:
      return normalizeUnit(unit);
  }
}
function guessOffsetForZone(zone) {
  if (zoneOffsetTs === void 0) {
    zoneOffsetTs = Settings.now();
  }
  if (zone.type !== "iana") {
    return zone.offset(zoneOffsetTs);
  }
  const zoneName = zone.name;
  let offsetGuess = zoneOffsetGuessCache.get(zoneName);
  if (offsetGuess === void 0) {
    offsetGuess = zone.offset(zoneOffsetTs);
    zoneOffsetGuessCache.set(zoneName, offsetGuess);
  }
  return offsetGuess;
}
function quickDT(obj, opts) {
  const zone = normalizeZone(opts.zone, Settings.defaultZone);
  if (!zone.isValid) {
    return DateTime.invalid(unsupportedZone(zone));
  }
  const loc = Locale.fromObject(opts);
  let ts, o;
  if (!isUndefined(obj.year)) {
    for (const u of orderedUnits) {
      if (isUndefined(obj[u])) {
        obj[u] = defaultUnitValues[u];
      }
    }
    const invalid = hasInvalidGregorianData(obj) || hasInvalidTimeData(obj);
    if (invalid) {
      return DateTime.invalid(invalid);
    }
    const offsetProvis = guessOffsetForZone(zone);
    [ts, o] = objToTS(obj, offsetProvis, zone);
  } else {
    ts = Settings.now();
  }
  return new DateTime({ ts, zone, loc, o });
}
function diffRelative(start, end, opts) {
  const round = isUndefined(opts.round) ? true : opts.round, rounding = isUndefined(opts.rounding) ? "trunc" : opts.rounding, format = (c, unit) => {
    c = roundTo(c, round || opts.calendary ? 0 : 2, opts.calendary ? "round" : rounding);
    const formatter = end.loc.clone(opts).relFormatter(opts);
    return formatter.format(c, unit);
  }, differ = (unit) => {
    if (opts.calendary) {
      if (!end.hasSame(start, unit)) {
        return end.startOf(unit).diff(start.startOf(unit), unit).get(unit);
      } else return 0;
    } else {
      return end.diff(start, unit).get(unit);
    }
  };
  if (opts.unit) {
    return format(differ(opts.unit), opts.unit);
  }
  for (const unit of opts.units) {
    const count = differ(unit);
    if (Math.abs(count) >= 1) {
      return format(count, unit);
    }
  }
  return format(start > end ? -0 : 0, opts.units[opts.units.length - 1]);
}
function lastOpts(argList) {
  let opts = {}, args;
  if (argList.length > 0 && typeof argList[argList.length - 1] === "object") {
    opts = argList[argList.length - 1];
    args = Array.from(argList).slice(0, argList.length - 1);
  } else {
    args = Array.from(argList);
  }
  return [opts, args];
}
var zoneOffsetTs;
var zoneOffsetGuessCache = /* @__PURE__ */ new Map();
var DateTime = class _DateTime {
  /**
   * @access private
   */
  constructor(config) {
    const zone = config.zone || Settings.defaultZone;
    let invalid = config.invalid || (Number.isNaN(config.ts) ? new Invalid("invalid input") : null) || (!zone.isValid ? unsupportedZone(zone) : null);
    this.ts = isUndefined(config.ts) ? Settings.now() : config.ts;
    let c = null, o = null;
    if (!invalid) {
      const unchanged = config.old && config.old.ts === this.ts && config.old.zone.equals(zone);
      if (unchanged) {
        [c, o] = [config.old.c, config.old.o];
      } else {
        const ot = isNumber(config.o) && !config.old ? config.o : zone.offset(this.ts);
        c = tsToObj(this.ts, ot);
        invalid = Number.isNaN(c.year) ? new Invalid("invalid input") : null;
        c = invalid ? null : c;
        o = invalid ? null : ot;
      }
    }
    this._zone = zone;
    this.loc = config.loc || Locale.create();
    this.invalid = invalid;
    this.weekData = null;
    this.localWeekData = null;
    this.c = c;
    this.o = o;
    this.isLuxonDateTime = true;
  }
  // CONSTRUCT
  /**
   * Create a DateTime for the current instant, in the system's time zone.
   *
   * Use Settings to override these default values if needed.
   * @example DateTime.now().toISO() //~> now in the ISO format
   * @return {DateTime}
   */
  static now() {
    return new _DateTime({});
  }
  /**
   * Create a local DateTime
   * @param {number} [year] - The calendar year. If omitted (as in, call `local()` with no arguments), the current time will be used
   * @param {number} [month=1] - The month, 1-indexed
   * @param {number} [day=1] - The day of the month, 1-indexed
   * @param {number} [hour=0] - The hour of the day, in 24-hour time
   * @param {number} [minute=0] - The minute of the hour, meaning a number between 0 and 59
   * @param {number} [second=0] - The second of the minute, meaning a number between 0 and 59
   * @param {number} [millisecond=0] - The millisecond of the second, meaning a number between 0 and 999
   * @example DateTime.local()                                  //~> now
   * @example DateTime.local({ zone: "America/New_York" })      //~> now, in US east coast time
   * @example DateTime.local(2017)                              //~> 2017-01-01T00:00:00
   * @example DateTime.local(2017, 3)                           //~> 2017-03-01T00:00:00
   * @example DateTime.local(2017, 3, 12, { locale: "fr" })     //~> 2017-03-12T00:00:00, with a French locale
   * @example DateTime.local(2017, 3, 12, 5)                    //~> 2017-03-12T05:00:00
   * @example DateTime.local(2017, 3, 12, 5, { zone: "utc" })   //~> 2017-03-12T05:00:00, in UTC
   * @example DateTime.local(2017, 3, 12, 5, 45)                //~> 2017-03-12T05:45:00
   * @example DateTime.local(2017, 3, 12, 5, 45, 10)            //~> 2017-03-12T05:45:10
   * @example DateTime.local(2017, 3, 12, 5, 45, 10, 765)       //~> 2017-03-12T05:45:10.765
   * @return {DateTime}
   */
  static local() {
    const [opts, args] = lastOpts(arguments), [year, month, day, hour, minute, second, millisecond] = args;
    return quickDT({ year, month, day, hour, minute, second, millisecond }, opts);
  }
  /**
   * Create a DateTime in UTC
   * @param {number} [year] - The calendar year. If omitted (as in, call `utc()` with no arguments), the current time will be used
   * @param {number} [month=1] - The month, 1-indexed
   * @param {number} [day=1] - The day of the month
   * @param {number} [hour=0] - The hour of the day, in 24-hour time
   * @param {number} [minute=0] - The minute of the hour, meaning a number between 0 and 59
   * @param {number} [second=0] - The second of the minute, meaning a number between 0 and 59
   * @param {number} [millisecond=0] - The millisecond of the second, meaning a number between 0 and 999
   * @param {Object} options - configuration options for the DateTime
   * @param {string} [options.locale] - a locale to set on the resulting DateTime instance
   * @param {string} [options.outputCalendar] - the output calendar to set on the resulting DateTime instance
   * @param {string} [options.numberingSystem] - the numbering system to set on the resulting DateTime instance
   * @param {string} [options.weekSettings] - the week settings to set on the resulting DateTime instance
   * @example DateTime.utc()                                              //~> now
   * @example DateTime.utc(2017)                                          //~> 2017-01-01T00:00:00Z
   * @example DateTime.utc(2017, 3)                                       //~> 2017-03-01T00:00:00Z
   * @example DateTime.utc(2017, 3, 12)                                   //~> 2017-03-12T00:00:00Z
   * @example DateTime.utc(2017, 3, 12, 5)                                //~> 2017-03-12T05:00:00Z
   * @example DateTime.utc(2017, 3, 12, 5, 45)                            //~> 2017-03-12T05:45:00Z
   * @example DateTime.utc(2017, 3, 12, 5, 45, { locale: "fr" })          //~> 2017-03-12T05:45:00Z with a French locale
   * @example DateTime.utc(2017, 3, 12, 5, 45, 10)                        //~> 2017-03-12T05:45:10Z
   * @example DateTime.utc(2017, 3, 12, 5, 45, 10, 765, { locale: "fr" }) //~> 2017-03-12T05:45:10.765Z with a French locale
   * @return {DateTime}
   */
  static utc() {
    const [opts, args] = lastOpts(arguments), [year, month, day, hour, minute, second, millisecond] = args;
    opts.zone = FixedOffsetZone.utcInstance;
    return quickDT({ year, month, day, hour, minute, second, millisecond }, opts);
  }
  /**
   * Create a DateTime from a JavaScript Date object. Uses the default zone.
   * @param {Date} date - a JavaScript Date object
   * @param {Object} options - configuration options for the DateTime
   * @param {string|Zone} [options.zone='local'] - the zone to place the DateTime into
   * @return {DateTime}
   */
  static fromJSDate(date, options = {}) {
    const ts = isDate(date) ? date.valueOf() : NaN;
    if (Number.isNaN(ts)) {
      return _DateTime.invalid("invalid input");
    }
    const zoneToUse = normalizeZone(options.zone, Settings.defaultZone);
    if (!zoneToUse.isValid) {
      return _DateTime.invalid(unsupportedZone(zoneToUse));
    }
    return new _DateTime({
      ts,
      zone: zoneToUse,
      loc: Locale.fromObject(options)
    });
  }
  /**
   * Create a DateTime from a number of milliseconds since the epoch (meaning since 1 January 1970 00:00:00 UTC). Uses the default zone.
   * @param {number} milliseconds - a number of milliseconds since 1970 UTC
   * @param {Object} options - configuration options for the DateTime
   * @param {string|Zone} [options.zone='local'] - the zone to place the DateTime into
   * @param {string} [options.locale] - a locale to set on the resulting DateTime instance
   * @param {string} options.outputCalendar - the output calendar to set on the resulting DateTime instance
   * @param {string} options.numberingSystem - the numbering system to set on the resulting DateTime instance
   * @param {string} options.weekSettings - the week settings to set on the resulting DateTime instance
   * @return {DateTime}
   */
  static fromMillis(milliseconds, options = {}) {
    if (!isNumber(milliseconds)) {
      throw new InvalidArgumentError(
        `fromMillis requires a numerical input, but received a ${typeof milliseconds} with value ${milliseconds}`
      );
    } else if (milliseconds < -MAX_DATE || milliseconds > MAX_DATE) {
      return _DateTime.invalid("Timestamp out of range");
    } else {
      return new _DateTime({
        ts: milliseconds,
        zone: normalizeZone(options.zone, Settings.defaultZone),
        loc: Locale.fromObject(options)
      });
    }
  }
  /**
   * Create a DateTime from a number of seconds since the epoch (meaning since 1 January 1970 00:00:00 UTC). Uses the default zone.
   * @param {number} seconds - a number of seconds since 1970 UTC
   * @param {Object} options - configuration options for the DateTime
   * @param {string|Zone} [options.zone='local'] - the zone to place the DateTime into
   * @param {string} [options.locale] - a locale to set on the resulting DateTime instance
   * @param {string} options.outputCalendar - the output calendar to set on the resulting DateTime instance
   * @param {string} options.numberingSystem - the numbering system to set on the resulting DateTime instance
   * @param {string} options.weekSettings - the week settings to set on the resulting DateTime instance
   * @return {DateTime}
   */
  static fromSeconds(seconds, options = {}) {
    if (!isNumber(seconds)) {
      throw new InvalidArgumentError("fromSeconds requires a numerical input");
    } else {
      return new _DateTime({
        ts: seconds * 1e3,
        zone: normalizeZone(options.zone, Settings.defaultZone),
        loc: Locale.fromObject(options)
      });
    }
  }
  /**
   * Create a DateTime from a JavaScript object with keys like 'year' and 'hour' with reasonable defaults.
   * @param {Object} obj - the object to create the DateTime from
   * @param {number} obj.year - a year, such as 1987
   * @param {number} obj.month - a month, 1-12
   * @param {number} obj.day - a day of the month, 1-31, depending on the month
   * @param {number} obj.ordinal - day of the year, 1-365 or 366
   * @param {number} obj.weekYear - an ISO week year
   * @param {number} obj.weekNumber - an ISO week number, between 1 and 52 or 53, depending on the year
   * @param {number} obj.weekday - an ISO weekday, 1-7, where 1 is Monday and 7 is Sunday
   * @param {number} obj.localWeekYear - a week year, according to the locale
   * @param {number} obj.localWeekNumber - a week number, between 1 and 52 or 53, depending on the year, according to the locale
   * @param {number} obj.localWeekday - a weekday, 1-7, where 1 is the first and 7 is the last day of the week, according to the locale
   * @param {number} obj.hour - hour of the day, 0-23
   * @param {number} obj.minute - minute of the hour, 0-59
   * @param {number} obj.second - second of the minute, 0-59
   * @param {number} obj.millisecond - millisecond of the second, 0-999
   * @param {Object} opts - options for creating this DateTime
   * @param {string|Zone} [opts.zone='local'] - interpret the numbers in the context of a particular zone. Can take any value taken as the first argument to setZone()
   * @param {string} [opts.locale='system\'s locale'] - a locale to set on the resulting DateTime instance
   * @param {string} opts.outputCalendar - the output calendar to set on the resulting DateTime instance
   * @param {string} opts.numberingSystem - the numbering system to set on the resulting DateTime instance
   * @param {string} opts.weekSettings - the week settings to set on the resulting DateTime instance
   * @example DateTime.fromObject({ year: 1982, month: 5, day: 25}).toISODate() //=> '1982-05-25'
   * @example DateTime.fromObject({ year: 1982 }).toISODate() //=> '1982-01-01'
   * @example DateTime.fromObject({ hour: 10, minute: 26, second: 6 }) //~> today at 10:26:06
   * @example DateTime.fromObject({ hour: 10, minute: 26, second: 6 }, { zone: 'utc' }),
   * @example DateTime.fromObject({ hour: 10, minute: 26, second: 6 }, { zone: 'local' })
   * @example DateTime.fromObject({ hour: 10, minute: 26, second: 6 }, { zone: 'America/New_York' })
   * @example DateTime.fromObject({ weekYear: 2016, weekNumber: 2, weekday: 3 }).toISODate() //=> '2016-01-13'
   * @example DateTime.fromObject({ localWeekYear: 2022, localWeekNumber: 1, localWeekday: 1 }, { locale: "en-US" }).toISODate() //=> '2021-12-26'
   * @return {DateTime}
   */
  static fromObject(obj, opts = {}) {
    obj = obj || {};
    const zoneToUse = normalizeZone(opts.zone, Settings.defaultZone);
    if (!zoneToUse.isValid) {
      return _DateTime.invalid(unsupportedZone(zoneToUse));
    }
    const loc = Locale.fromObject(opts);
    const normalized = normalizeObject(obj, normalizeUnitWithLocalWeeks);
    const { minDaysInFirstWeek, startOfWeek } = usesLocalWeekValues(normalized, loc);
    const tsNow = Settings.now(), offsetProvis = !isUndefined(opts.specificOffset) ? opts.specificOffset : zoneToUse.offset(tsNow), containsOrdinal = !isUndefined(normalized.ordinal), containsGregorYear = !isUndefined(normalized.year), containsGregorMD = !isUndefined(normalized.month) || !isUndefined(normalized.day), containsGregor = containsGregorYear || containsGregorMD, definiteWeekDef = normalized.weekYear || normalized.weekNumber;
    if ((containsGregor || containsOrdinal) && definiteWeekDef) {
      throw new ConflictingSpecificationError(
        "Can't mix weekYear/weekNumber units with year/month/day or ordinals"
      );
    }
    if (containsGregorMD && containsOrdinal) {
      throw new ConflictingSpecificationError("Can't mix ordinal dates with month/day");
    }
    const useWeekData = definiteWeekDef || normalized.weekday && !containsGregor;
    let units, defaultValues, objNow = tsToObj(tsNow, offsetProvis);
    if (useWeekData) {
      units = orderedWeekUnits;
      defaultValues = defaultWeekUnitValues;
      objNow = gregorianToWeek(objNow, minDaysInFirstWeek, startOfWeek);
    } else if (containsOrdinal) {
      units = orderedOrdinalUnits;
      defaultValues = defaultOrdinalUnitValues;
      objNow = gregorianToOrdinal(objNow);
    } else {
      units = orderedUnits;
      defaultValues = defaultUnitValues;
    }
    let foundFirst = false;
    for (const u of units) {
      const v = normalized[u];
      if (!isUndefined(v)) {
        foundFirst = true;
      } else if (foundFirst) {
        normalized[u] = defaultValues[u];
      } else {
        normalized[u] = objNow[u];
      }
    }
    const higherOrderInvalid = useWeekData ? hasInvalidWeekData(normalized, minDaysInFirstWeek, startOfWeek) : containsOrdinal ? hasInvalidOrdinalData(normalized) : hasInvalidGregorianData(normalized), invalid = higherOrderInvalid || hasInvalidTimeData(normalized);
    if (invalid) {
      return _DateTime.invalid(invalid);
    }
    const gregorian = useWeekData ? weekToGregorian(normalized, minDaysInFirstWeek, startOfWeek) : containsOrdinal ? ordinalToGregorian(normalized) : normalized, [tsFinal, offsetFinal] = objToTS(gregorian, offsetProvis, zoneToUse), inst = new _DateTime({
      ts: tsFinal,
      zone: zoneToUse,
      o: offsetFinal,
      loc
    });
    if (normalized.weekday && containsGregor && obj.weekday !== inst.weekday) {
      return _DateTime.invalid(
        "mismatched weekday",
        `you can't specify both a weekday of ${normalized.weekday} and a date of ${inst.toISO()}`
      );
    }
    if (!inst.isValid) {
      return _DateTime.invalid(inst.invalid);
    }
    return inst;
  }
  /**
   * Create a DateTime from an ISO 8601 string
   * @param {string} text - the ISO string
   * @param {Object} opts - options to affect the creation
   * @param {string|Zone} [opts.zone='local'] - use this zone if no offset is specified in the input string itself. Will also convert the time to this zone
   * @param {boolean} [opts.setZone=false] - override the zone with a fixed-offset zone specified in the string itself, if it specifies one
   * @param {string} [opts.locale='system's locale'] - a locale to set on the resulting DateTime instance
   * @param {string} [opts.outputCalendar] - the output calendar to set on the resulting DateTime instance
   * @param {string} [opts.numberingSystem] - the numbering system to set on the resulting DateTime instance
   * @param {string} [opts.weekSettings] - the week settings to set on the resulting DateTime instance
   * @example DateTime.fromISO('2016-05-25T09:08:34.123')
   * @example DateTime.fromISO('2016-05-25T09:08:34.123+06:00')
   * @example DateTime.fromISO('2016-05-25T09:08:34.123+06:00', {setZone: true})
   * @example DateTime.fromISO('2016-05-25T09:08:34.123', {zone: 'utc'})
   * @example DateTime.fromISO('2016-W05-4')
   * @return {DateTime}
   */
  static fromISO(text, opts = {}) {
    const [vals, parsedZone] = parseISODate(text);
    return parseDataToDateTime(vals, parsedZone, opts, "ISO 8601", text);
  }
  /**
   * Create a DateTime from an RFC 2822 string
   * @param {string} text - the RFC 2822 string
   * @param {Object} opts - options to affect the creation
   * @param {string|Zone} [opts.zone='local'] - convert the time to this zone. Since the offset is always specified in the string itself, this has no effect on the interpretation of string, merely the zone the resulting DateTime is expressed in.
   * @param {boolean} [opts.setZone=false] - override the zone with a fixed-offset zone specified in the string itself, if it specifies one
   * @param {string} [opts.locale='system's locale'] - a locale to set on the resulting DateTime instance
   * @param {string} opts.outputCalendar - the output calendar to set on the resulting DateTime instance
   * @param {string} opts.numberingSystem - the numbering system to set on the resulting DateTime instance
   * @param {string} opts.weekSettings - the week settings to set on the resulting DateTime instance
   * @example DateTime.fromRFC2822('25 Nov 2016 13:23:12 GMT')
   * @example DateTime.fromRFC2822('Fri, 25 Nov 2016 13:23:12 +0600')
   * @example DateTime.fromRFC2822('25 Nov 2016 13:23 Z')
   * @return {DateTime}
   */
  static fromRFC2822(text, opts = {}) {
    const [vals, parsedZone] = parseRFC2822Date(text);
    return parseDataToDateTime(vals, parsedZone, opts, "RFC 2822", text);
  }
  /**
   * Create a DateTime from an HTTP header date
   * @see https://www.w3.org/Protocols/rfc2616/rfc2616-sec3.html#sec3.3.1
   * @param {string} text - the HTTP header date
   * @param {Object} opts - options to affect the creation
   * @param {string|Zone} [opts.zone='local'] - convert the time to this zone. Since HTTP dates are always in UTC, this has no effect on the interpretation of string, merely the zone the resulting DateTime is expressed in.
   * @param {boolean} [opts.setZone=false] - override the zone with the fixed-offset zone specified in the string. For HTTP dates, this is always UTC, so this option is equivalent to setting the `zone` option to 'utc', but this option is included for consistency with similar methods.
   * @param {string} [opts.locale='system's locale'] - a locale to set on the resulting DateTime instance
   * @param {string} opts.outputCalendar - the output calendar to set on the resulting DateTime instance
   * @param {string} opts.numberingSystem - the numbering system to set on the resulting DateTime instance
   * @param {string} opts.weekSettings - the week settings to set on the resulting DateTime instance
   * @example DateTime.fromHTTP('Sun, 06 Nov 1994 08:49:37 GMT')
   * @example DateTime.fromHTTP('Sunday, 06-Nov-94 08:49:37 GMT')
   * @example DateTime.fromHTTP('Sun Nov  6 08:49:37 1994')
   * @return {DateTime}
   */
  static fromHTTP(text, opts = {}) {
    const [vals, parsedZone] = parseHTTPDate(text);
    return parseDataToDateTime(vals, parsedZone, opts, "HTTP", opts);
  }
  /**
   * Create a DateTime from an input string and format string.
   * Defaults to en-US if no locale has been specified, regardless of the system's locale. For a table of tokens and their interpretations, see [here](https://moment.github.io/luxon/#/parsing?id=table-of-tokens).
   * @param {string} text - the string to parse
   * @param {string} fmt - the format the string is expected to be in (see the link below for the formats)
   * @param {Object} opts - options to affect the creation
   * @param {string|Zone} [opts.zone='local'] - use this zone if no offset is specified in the input string itself. Will also convert the DateTime to this zone
   * @param {boolean} [opts.setZone=false] - override the zone with a zone specified in the string itself, if it specifies one
   * @param {string} [opts.locale='en-US'] - a locale string to use when parsing. Will also set the DateTime to this locale
   * @param {string} opts.numberingSystem - the numbering system to use when parsing. Will also set the resulting DateTime to this numbering system
   * @param {string} opts.weekSettings - the week settings to set on the resulting DateTime instance
   * @param {string} opts.outputCalendar - the output calendar to set on the resulting DateTime instance
   * @return {DateTime}
   */
  static fromFormat(text, fmt, opts = {}) {
    if (isUndefined(text) || isUndefined(fmt)) {
      throw new InvalidArgumentError("fromFormat requires an input string and a format");
    }
    const { locale = null, numberingSystem = null } = opts, localeToUse = Locale.fromOpts({
      locale,
      numberingSystem,
      defaultToEN: true
    }), [vals, parsedZone, specificOffset, invalid] = parseFromTokens(localeToUse, text, fmt);
    if (invalid) {
      return _DateTime.invalid(invalid);
    } else {
      return parseDataToDateTime(vals, parsedZone, opts, `format ${fmt}`, text, specificOffset);
    }
  }
  /**
   * @deprecated use fromFormat instead
   */
  static fromString(text, fmt, opts = {}) {
    return _DateTime.fromFormat(text, fmt, opts);
  }
  /**
   * Create a DateTime from a SQL date, time, or datetime
   * Defaults to en-US if no locale has been specified, regardless of the system's locale
   * @param {string} text - the string to parse
   * @param {Object} opts - options to affect the creation
   * @param {string|Zone} [opts.zone='local'] - use this zone if no offset is specified in the input string itself. Will also convert the DateTime to this zone
   * @param {boolean} [opts.setZone=false] - override the zone with a zone specified in the string itself, if it specifies one
   * @param {string} [opts.locale='en-US'] - a locale string to use when parsing. Will also set the DateTime to this locale
   * @param {string} opts.numberingSystem - the numbering system to use when parsing. Will also set the resulting DateTime to this numbering system
   * @param {string} opts.weekSettings - the week settings to set on the resulting DateTime instance
   * @param {string} opts.outputCalendar - the output calendar to set on the resulting DateTime instance
   * @example DateTime.fromSQL('2017-05-15')
   * @example DateTime.fromSQL('2017-05-15 09:12:34')
   * @example DateTime.fromSQL('2017-05-15 09:12:34.342')
   * @example DateTime.fromSQL('2017-05-15 09:12:34.342+06:00')
   * @example DateTime.fromSQL('2017-05-15 09:12:34.342 America/Los_Angeles')
   * @example DateTime.fromSQL('2017-05-15 09:12:34.342 America/Los_Angeles', { setZone: true })
   * @example DateTime.fromSQL('2017-05-15 09:12:34.342', { zone: 'America/Los_Angeles' })
   * @example DateTime.fromSQL('09:12:34.342')
   * @return {DateTime}
   */
  static fromSQL(text, opts = {}) {
    const [vals, parsedZone] = parseSQL(text);
    return parseDataToDateTime(vals, parsedZone, opts, "SQL", text);
  }
  /**
   * Create an invalid DateTime.
   * @param {string} reason - simple string of why this DateTime is invalid. Should not contain parameters or anything else data-dependent.
   * @param {string} [explanation=null] - longer explanation, may include parameters and other useful debugging information
   * @return {DateTime}
   */
  static invalid(reason, explanation = null) {
    if (!reason) {
      throw new InvalidArgumentError("need to specify a reason the DateTime is invalid");
    }
    const invalid = reason instanceof Invalid ? reason : new Invalid(reason, explanation);
    if (Settings.throwOnInvalid) {
      throw new InvalidDateTimeError(invalid);
    } else {
      return new _DateTime({ invalid });
    }
  }
  /**
   * Check if an object is an instance of DateTime. Works across context boundaries
   * @param {object} o
   * @return {boolean}
   */
  static isDateTime(o) {
    return o && o.isLuxonDateTime || false;
  }
  /**
   * Produce the format string for a set of options
   * @param formatOpts
   * @param localeOpts
   * @returns {string}
   */
  static parseFormatForOpts(formatOpts, localeOpts = {}) {
    const tokenList = formatOptsToTokens(formatOpts, Locale.fromObject(localeOpts));
    return !tokenList ? null : tokenList.map((t2) => t2 ? t2.val : null).join("");
  }
  /**
   * Produce the the fully expanded format token for the locale
   * Does NOT quote characters, so quoted tokens will not round trip correctly
   * @param fmt
   * @param localeOpts
   * @returns {string}
   */
  static expandFormat(fmt, localeOpts = {}) {
    const expanded = expandMacroTokens(Formatter.parseFormat(fmt), Locale.fromObject(localeOpts));
    return expanded.map((t2) => t2.val).join("");
  }
  static resetCache() {
    zoneOffsetTs = void 0;
    zoneOffsetGuessCache.clear();
  }
  // INFO
  /**
   * Get the value of unit.
   * @param {string} unit - a unit such as 'minute' or 'day'
   * @example DateTime.local(2017, 7, 4).get('month'); //=> 7
   * @example DateTime.local(2017, 7, 4).get('day'); //=> 4
   * @return {number}
   */
  get(unit) {
    return this[unit];
  }
  /**
   * Returns whether the DateTime is valid. Invalid DateTimes occur when:
   * * The DateTime was created from invalid calendar information, such as the 13th month or February 30
   * * The DateTime was created by an operation on another invalid date
   * @type {boolean}
   */
  get isValid() {
    return this.invalid === null;
  }
  /**
   * Returns an error code if this DateTime is invalid, or null if the DateTime is valid
   * @type {string}
   */
  get invalidReason() {
    return this.invalid ? this.invalid.reason : null;
  }
  /**
   * Returns an explanation of why this DateTime became invalid, or null if the DateTime is valid
   * @type {string}
   */
  get invalidExplanation() {
    return this.invalid ? this.invalid.explanation : null;
  }
  /**
   * Get the locale of a DateTime, such 'en-GB'. The locale is used when formatting the DateTime
   *
   * @type {string}
   */
  get locale() {
    return this.isValid ? this.loc.locale : null;
  }
  /**
   * Get the numbering system of a DateTime, such 'beng'. The numbering system is used when formatting the DateTime
   *
   * @type {string}
   */
  get numberingSystem() {
    return this.isValid ? this.loc.numberingSystem : null;
  }
  /**
   * Get the output calendar of a DateTime, such 'islamic'. The output calendar is used when formatting the DateTime
   *
   * @type {string}
   */
  get outputCalendar() {
    return this.isValid ? this.loc.outputCalendar : null;
  }
  /**
   * Get the time zone associated with this DateTime.
   * @type {Zone}
   */
  get zone() {
    return this._zone;
  }
  /**
   * Get the name of the time zone.
   * @type {string}
   */
  get zoneName() {
    return this.isValid ? this.zone.name : null;
  }
  /**
   * Get the year
   * @example DateTime.local(2017, 5, 25).year //=> 2017
   * @type {number}
   */
  get year() {
    return this.isValid ? this.c.year : NaN;
  }
  /**
   * Get the quarter
   * @example DateTime.local(2017, 5, 25).quarter //=> 2
   * @type {number}
   */
  get quarter() {
    return this.isValid ? Math.ceil(this.c.month / 3) : NaN;
  }
  /**
   * Get the month (1-12).
   * @example DateTime.local(2017, 5, 25).month //=> 5
   * @type {number}
   */
  get month() {
    return this.isValid ? this.c.month : NaN;
  }
  /**
   * Get the day of the month (1-30ish).
   * @example DateTime.local(2017, 5, 25).day //=> 25
   * @type {number}
   */
  get day() {
    return this.isValid ? this.c.day : NaN;
  }
  /**
   * Get the hour of the day (0-23).
   * @example DateTime.local(2017, 5, 25, 9).hour //=> 9
   * @type {number}
   */
  get hour() {
    return this.isValid ? this.c.hour : NaN;
  }
  /**
   * Get the minute of the hour (0-59).
   * @example DateTime.local(2017, 5, 25, 9, 30).minute //=> 30
   * @type {number}
   */
  get minute() {
    return this.isValid ? this.c.minute : NaN;
  }
  /**
   * Get the second of the minute (0-59).
   * @example DateTime.local(2017, 5, 25, 9, 30, 52).second //=> 52
   * @type {number}
   */
  get second() {
    return this.isValid ? this.c.second : NaN;
  }
  /**
   * Get the millisecond of the second (0-999).
   * @example DateTime.local(2017, 5, 25, 9, 30, 52, 654).millisecond //=> 654
   * @type {number}
   */
  get millisecond() {
    return this.isValid ? this.c.millisecond : NaN;
  }
  /**
   * Get the week year
   * @see https://en.wikipedia.org/wiki/ISO_week_date
   * @example DateTime.local(2014, 12, 31).weekYear //=> 2015
   * @type {number}
   */
  get weekYear() {
    return this.isValid ? possiblyCachedWeekData(this).weekYear : NaN;
  }
  /**
   * Get the week number of the week year (1-52ish).
   * @see https://en.wikipedia.org/wiki/ISO_week_date
   * @example DateTime.local(2017, 5, 25).weekNumber //=> 21
   * @type {number}
   */
  get weekNumber() {
    return this.isValid ? possiblyCachedWeekData(this).weekNumber : NaN;
  }
  /**
   * Get the day of the week.
   * 1 is Monday and 7 is Sunday
   * @see https://en.wikipedia.org/wiki/ISO_week_date
   * @example DateTime.local(2014, 11, 31).weekday //=> 4
   * @type {number}
   */
  get weekday() {
    return this.isValid ? possiblyCachedWeekData(this).weekday : NaN;
  }
  /**
   * Returns true if this date is on a weekend according to the locale, false otherwise
   * @returns {boolean}
   */
  get isWeekend() {
    return this.isValid && this.loc.getWeekendDays().includes(this.weekday);
  }
  /**
   * Get the day of the week according to the locale.
   * 1 is the first day of the week and 7 is the last day of the week.
   * If the locale assigns Sunday as the first day of the week, then a date which is a Sunday will return 1,
   * @returns {number}
   */
  get localWeekday() {
    return this.isValid ? possiblyCachedLocalWeekData(this).weekday : NaN;
  }
  /**
   * Get the week number of the week year according to the locale. Different locales assign week numbers differently,
   * because the week can start on different days of the week (see localWeekday) and because a different number of days
   * is required for a week to count as the first week of a year.
   * @returns {number}
   */
  get localWeekNumber() {
    return this.isValid ? possiblyCachedLocalWeekData(this).weekNumber : NaN;
  }
  /**
   * Get the week year according to the locale. Different locales assign week numbers (and therefor week years)
   * differently, see localWeekNumber.
   * @returns {number}
   */
  get localWeekYear() {
    return this.isValid ? possiblyCachedLocalWeekData(this).weekYear : NaN;
  }
  /**
   * Get the ordinal (meaning the day of the year)
   * @example DateTime.local(2017, 5, 25).ordinal //=> 145
   * @type {number|DateTime}
   */
  get ordinal() {
    return this.isValid ? gregorianToOrdinal(this.c).ordinal : NaN;
  }
  /**
   * Get the human readable short month name, such as 'Oct'.
   * Defaults to the system's locale if no locale has been specified
   * @example DateTime.local(2017, 10, 30).monthShort //=> Oct
   * @type {string}
   */
  get monthShort() {
    return this.isValid ? Info.months("short", { locObj: this.loc })[this.month - 1] : null;
  }
  /**
   * Get the human readable long month name, such as 'October'.
   * Defaults to the system's locale if no locale has been specified
   * @example DateTime.local(2017, 10, 30).monthLong //=> October
   * @type {string}
   */
  get monthLong() {
    return this.isValid ? Info.months("long", { locObj: this.loc })[this.month - 1] : null;
  }
  /**
   * Get the human readable short weekday, such as 'Mon'.
   * Defaults to the system's locale if no locale has been specified
   * @example DateTime.local(2017, 10, 30).weekdayShort //=> Mon
   * @type {string}
   */
  get weekdayShort() {
    return this.isValid ? Info.weekdays("short", { locObj: this.loc })[this.weekday - 1] : null;
  }
  /**
   * Get the human readable long weekday, such as 'Monday'.
   * Defaults to the system's locale if no locale has been specified
   * @example DateTime.local(2017, 10, 30).weekdayLong //=> Monday
   * @type {string}
   */
  get weekdayLong() {
    return this.isValid ? Info.weekdays("long", { locObj: this.loc })[this.weekday - 1] : null;
  }
  /**
   * Get the UTC offset of this DateTime in minutes
   * @example DateTime.now().offset //=> -240
   * @example DateTime.utc().offset //=> 0
   * @type {number}
   */
  get offset() {
    return this.isValid ? +this.o : NaN;
  }
  /**
   * Get the short human name for the zone's current offset, for example "EST" or "EDT".
   * Defaults to the system's locale if no locale has been specified
   * @type {string}
   */
  get offsetNameShort() {
    if (this.isValid) {
      return this.zone.offsetName(this.ts, {
        format: "short",
        locale: this.locale
      });
    } else {
      return null;
    }
  }
  /**
   * Get the long human name for the zone's current offset, for example "Eastern Standard Time" or "Eastern Daylight Time".
   * Defaults to the system's locale if no locale has been specified
   * @type {string}
   */
  get offsetNameLong() {
    if (this.isValid) {
      return this.zone.offsetName(this.ts, {
        format: "long",
        locale: this.locale
      });
    } else {
      return null;
    }
  }
  /**
   * Get whether this zone's offset ever changes, as in a DST.
   * @type {boolean}
   */
  get isOffsetFixed() {
    return this.isValid ? this.zone.isUniversal : null;
  }
  /**
   * Get whether the DateTime is in a DST.
   * @type {boolean}
   */
  get isInDST() {
    if (this.isOffsetFixed) {
      return false;
    } else {
      return this.offset > this.set({ month: 1, day: 1 }).offset || this.offset > this.set({ month: 5 }).offset;
    }
  }
  /**
   * Get those DateTimes which have the same local time as this DateTime, but a different offset from UTC
   * in this DateTime's zone. During DST changes local time can be ambiguous, for example
   * `2023-10-29T02:30:00` in `Europe/Berlin` can have offset `+01:00` or `+02:00`.
   * This method will return both possible DateTimes if this DateTime's local time is ambiguous.
   * @returns {DateTime[]}
   */
  getPossibleOffsets() {
    if (!this.isValid || this.isOffsetFixed) {
      return [this];
    }
    const dayMs = 864e5;
    const minuteMs = 6e4;
    const localTS = objToLocalTS(this.c);
    const oEarlier = this.zone.offset(localTS - dayMs);
    const oLater = this.zone.offset(localTS + dayMs);
    const o1 = this.zone.offset(localTS - oEarlier * minuteMs);
    const o2 = this.zone.offset(localTS - oLater * minuteMs);
    if (o1 === o2) {
      return [this];
    }
    const ts1 = localTS - o1 * minuteMs;
    const ts2 = localTS - o2 * minuteMs;
    const c1 = tsToObj(ts1, o1);
    const c2 = tsToObj(ts2, o2);
    if (c1.hour === c2.hour && c1.minute === c2.minute && c1.second === c2.second && c1.millisecond === c2.millisecond) {
      return [clone(this, { ts: ts1 }), clone(this, { ts: ts2 })];
    }
    return [this];
  }
  /**
   * Returns true if this DateTime is in a leap year, false otherwise
   * @example DateTime.local(2016).isInLeapYear //=> true
   * @example DateTime.local(2013).isInLeapYear //=> false
   * @type {boolean}
   */
  get isInLeapYear() {
    return isLeapYear(this.year);
  }
  /**
   * Returns the number of days in this DateTime's month
   * @example DateTime.local(2016, 2).daysInMonth //=> 29
   * @example DateTime.local(2016, 3).daysInMonth //=> 31
   * @type {number}
   */
  get daysInMonth() {
    return daysInMonth(this.year, this.month);
  }
  /**
   * Returns the number of days in this DateTime's year
   * @example DateTime.local(2016).daysInYear //=> 366
   * @example DateTime.local(2013).daysInYear //=> 365
   * @type {number}
   */
  get daysInYear() {
    return this.isValid ? daysInYear(this.year) : NaN;
  }
  /**
   * Returns the number of weeks in this DateTime's year
   * @see https://en.wikipedia.org/wiki/ISO_week_date
   * @example DateTime.local(2004).weeksInWeekYear //=> 53
   * @example DateTime.local(2013).weeksInWeekYear //=> 52
   * @type {number}
   */
  get weeksInWeekYear() {
    return this.isValid ? weeksInWeekYear(this.weekYear) : NaN;
  }
  /**
   * Returns the number of weeks in this DateTime's local week year
   * @example DateTime.local(2020, 6, {locale: 'en-US'}).weeksInLocalWeekYear //=> 52
   * @example DateTime.local(2020, 6, {locale: 'de-DE'}).weeksInLocalWeekYear //=> 53
   * @type {number}
   */
  get weeksInLocalWeekYear() {
    return this.isValid ? weeksInWeekYear(
      this.localWeekYear,
      this.loc.getMinDaysInFirstWeek(),
      this.loc.getStartOfWeek()
    ) : NaN;
  }
  /**
   * Returns the resolved Intl options for this DateTime.
   * This is useful in understanding the behavior of formatting methods
   * @param {Object} opts - the same options as toLocaleString
   * @return {Object}
   */
  resolvedLocaleOptions(opts = {}) {
    const { locale, numberingSystem, calendar } = Formatter.create(
      this.loc.clone(opts),
      opts
    ).resolvedOptions(this);
    return { locale, numberingSystem, outputCalendar: calendar };
  }
  // TRANSFORM
  /**
   * "Set" the DateTime's zone to UTC. Returns a newly-constructed DateTime.
   *
   * Equivalent to {@link DateTime#setZone}('utc')
   * @param {number} [offset=0] - optionally, an offset from UTC in minutes
   * @param {Object} [opts={}] - options to pass to `setZone()`
   * @return {DateTime}
   */
  toUTC(offset2 = 0, opts = {}) {
    return this.setZone(FixedOffsetZone.instance(offset2), opts);
  }
  /**
   * "Set" the DateTime's zone to the host's local zone. Returns a newly-constructed DateTime.
   *
   * Equivalent to `setZone('local')`
   * @return {DateTime}
   */
  toLocal() {
    return this.setZone(Settings.defaultZone);
  }
  /**
   * "Set" the DateTime's zone to specified zone. Returns a newly-constructed DateTime.
   *
   * By default, the setter keeps the underlying time the same (as in, the same timestamp), but the new instance will report different local times and consider DSTs when making computations, as with {@link DateTime#plus}. You may wish to use {@link DateTime#toLocal} and {@link DateTime#toUTC} which provide simple convenience wrappers for commonly used zones.
   * @param {string|Zone} [zone='local'] - a zone identifier. As a string, that can be any IANA zone supported by the host environment, or a fixed-offset name of the form 'UTC+3', or the strings 'local' or 'utc'. You may also supply an instance of a {@link DateTime#Zone} class.
   * @param {Object} opts - options
   * @param {boolean} [opts.keepLocalTime=false] - If true, adjust the underlying time so that the local time stays the same, but in the target zone. You should rarely need this.
   * @return {DateTime}
   */
  setZone(zone, { keepLocalTime = false, keepCalendarTime = false } = {}) {
    zone = normalizeZone(zone, Settings.defaultZone);
    if (zone.equals(this.zone)) {
      return this;
    } else if (!zone.isValid) {
      return _DateTime.invalid(unsupportedZone(zone));
    } else {
      let newTS = this.ts;
      if (keepLocalTime || keepCalendarTime) {
        const offsetGuess = zone.offset(this.ts);
        const asObj = this.toObject();
        [newTS] = objToTS(asObj, offsetGuess, zone);
      }
      return clone(this, { ts: newTS, zone });
    }
  }
  /**
   * "Set" the locale, numberingSystem, or outputCalendar. Returns a newly-constructed DateTime.
   * @param {Object} properties - the properties to set
   * @example DateTime.local(2017, 5, 25).reconfigure({ locale: 'en-GB' })
   * @return {DateTime}
   */
  reconfigure({ locale, numberingSystem, outputCalendar } = {}) {
    const loc = this.loc.clone({ locale, numberingSystem, outputCalendar });
    return clone(this, { loc });
  }
  /**
   * "Set" the locale. Returns a newly-constructed DateTime.
   * Just a convenient alias for reconfigure({ locale })
   * @example DateTime.local(2017, 5, 25).setLocale('en-GB')
   * @return {DateTime}
   */
  setLocale(locale) {
    return this.reconfigure({ locale });
  }
  /**
   * "Set" the values of specified units. Returns a newly-constructed DateTime.
   * You can only set units with this method; for "setting" metadata, see {@link DateTime#reconfigure} and {@link DateTime#setZone}.
   *
   * This method also supports setting locale-based week units, i.e. `localWeekday`, `localWeekNumber` and `localWeekYear`.
   * They cannot be mixed with ISO-week units like `weekday`.
   * @param {Object} values - a mapping of units to numbers
   * @example dt.set({ year: 2017 })
   * @example dt.set({ hour: 8, minute: 30 })
   * @example dt.set({ weekday: 5 })
   * @example dt.set({ year: 2005, ordinal: 234 })
   * @return {DateTime}
   */
  set(values) {
    if (!this.isValid) return this;
    const normalized = normalizeObject(values, normalizeUnitWithLocalWeeks);
    const { minDaysInFirstWeek, startOfWeek } = usesLocalWeekValues(normalized, this.loc);
    const settingWeekStuff = !isUndefined(normalized.weekYear) || !isUndefined(normalized.weekNumber) || !isUndefined(normalized.weekday), containsOrdinal = !isUndefined(normalized.ordinal), containsGregorYear = !isUndefined(normalized.year), containsGregorMD = !isUndefined(normalized.month) || !isUndefined(normalized.day), containsGregor = containsGregorYear || containsGregorMD, definiteWeekDef = normalized.weekYear || normalized.weekNumber;
    if ((containsGregor || containsOrdinal) && definiteWeekDef) {
      throw new ConflictingSpecificationError(
        "Can't mix weekYear/weekNumber units with year/month/day or ordinals"
      );
    }
    if (containsGregorMD && containsOrdinal) {
      throw new ConflictingSpecificationError("Can't mix ordinal dates with month/day");
    }
    let mixed;
    if (settingWeekStuff) {
      mixed = weekToGregorian(
        { ...gregorianToWeek(this.c, minDaysInFirstWeek, startOfWeek), ...normalized },
        minDaysInFirstWeek,
        startOfWeek
      );
    } else if (!isUndefined(normalized.ordinal)) {
      mixed = ordinalToGregorian({ ...gregorianToOrdinal(this.c), ...normalized });
    } else {
      mixed = { ...this.toObject(), ...normalized };
      if (isUndefined(normalized.day)) {
        mixed.day = Math.min(daysInMonth(mixed.year, mixed.month), mixed.day);
      }
    }
    const [ts, o] = objToTS(mixed, this.o, this.zone);
    return clone(this, { ts, o });
  }
  /**
   * Add a period of time to this DateTime and return the resulting DateTime
   *
   * Adding hours, minutes, seconds, or milliseconds increases the timestamp by the right number of milliseconds. Adding days, months, or years shifts the calendar, accounting for DSTs and leap years along the way. Thus, `dt.plus({ hours: 24 })` may result in a different time than `dt.plus({ days: 1 })` if there's a DST shift in between.
   * @param {Duration|Object|number} duration - The amount to add. Either a Luxon Duration, a number of milliseconds, the object argument to Duration.fromObject()
   * @example DateTime.now().plus(123) //~> in 123 milliseconds
   * @example DateTime.now().plus({ minutes: 15 }) //~> in 15 minutes
   * @example DateTime.now().plus({ days: 1 }) //~> this time tomorrow
   * @example DateTime.now().plus({ days: -1 }) //~> this time yesterday
   * @example DateTime.now().plus({ hours: 3, minutes: 13 }) //~> in 3 hr, 13 min
   * @example DateTime.now().plus(Duration.fromObject({ hours: 3, minutes: 13 })) //~> in 3 hr, 13 min
   * @return {DateTime}
   */
  plus(duration) {
    if (!this.isValid) return this;
    const dur = Duration.fromDurationLike(duration);
    return clone(this, adjustTime(this, dur));
  }
  /**
   * Subtract a period of time to this DateTime and return the resulting DateTime
   * See {@link DateTime#plus}
   * @param {Duration|Object|number} duration - The amount to subtract. Either a Luxon Duration, a number of milliseconds, the object argument to Duration.fromObject()
   @return {DateTime}
   */
  minus(duration) {
    if (!this.isValid) return this;
    const dur = Duration.fromDurationLike(duration).negate();
    return clone(this, adjustTime(this, dur));
  }
  /**
   * "Set" this DateTime to the beginning of a unit of time.
   * @param {string} unit - The unit to go to the beginning of. Can be 'year', 'quarter', 'month', 'week', 'day', 'hour', 'minute', 'second', or 'millisecond'.
   * @param {Object} opts - options
   * @param {boolean} [opts.useLocaleWeeks=false] - If true, use weeks based on the locale, i.e. use the locale-dependent start of the week
   * @example DateTime.local(2014, 3, 3).startOf('month').toISODate(); //=> '2014-03-01'
   * @example DateTime.local(2014, 3, 3).startOf('year').toISODate(); //=> '2014-01-01'
   * @example DateTime.local(2014, 3, 3).startOf('week').toISODate(); //=> '2014-03-03', weeks always start on Mondays
   * @example DateTime.local(2014, 3, 3, 5, 30).startOf('day').toISOTime(); //=> '00:00.000-05:00'
   * @example DateTime.local(2014, 3, 3, 5, 30).startOf('hour').toISOTime(); //=> '05:00:00.000-05:00'
   * @return {DateTime}
   */
  startOf(unit, { useLocaleWeeks = false } = {}) {
    if (!this.isValid) return this;
    const o = {}, normalizedUnit = Duration.normalizeUnit(unit);
    switch (normalizedUnit) {
      case "years":
        o.month = 1;
      // falls through
      case "quarters":
      case "months":
        o.day = 1;
      // falls through
      case "weeks":
      case "days":
        o.hour = 0;
      // falls through
      case "hours":
        o.minute = 0;
      // falls through
      case "minutes":
        o.second = 0;
      // falls through
      case "seconds":
        o.millisecond = 0;
        break;
    }
    if (normalizedUnit === "weeks") {
      if (useLocaleWeeks) {
        const startOfWeek = this.loc.getStartOfWeek();
        const { weekday } = this;
        if (weekday < startOfWeek) {
          o.weekNumber = this.weekNumber - 1;
        }
        o.weekday = startOfWeek;
      } else {
        o.weekday = 1;
      }
    }
    if (normalizedUnit === "quarters") {
      const q = Math.ceil(this.month / 3);
      o.month = (q - 1) * 3 + 1;
    }
    return this.set(o);
  }
  /**
   * "Set" this DateTime to the end (meaning the last millisecond) of a unit of time
   * @param {string} unit - The unit to go to the end of. Can be 'year', 'quarter', 'month', 'week', 'day', 'hour', 'minute', 'second', or 'millisecond'.
   * @param {Object} opts - options
   * @param {boolean} [opts.useLocaleWeeks=false] - If true, use weeks based on the locale, i.e. use the locale-dependent start of the week
   * @example DateTime.local(2014, 3, 3).endOf('month').toISO(); //=> '2014-03-31T23:59:59.999-05:00'
   * @example DateTime.local(2014, 3, 3).endOf('year').toISO(); //=> '2014-12-31T23:59:59.999-05:00'
   * @example DateTime.local(2014, 3, 3).endOf('week').toISO(); // => '2014-03-09T23:59:59.999-05:00', weeks start on Mondays
   * @example DateTime.local(2014, 3, 3, 5, 30).endOf('day').toISO(); //=> '2014-03-03T23:59:59.999-05:00'
   * @example DateTime.local(2014, 3, 3, 5, 30).endOf('hour').toISO(); //=> '2014-03-03T05:59:59.999-05:00'
   * @return {DateTime}
   */
  endOf(unit, opts) {
    return this.isValid ? this.plus({ [unit]: 1 }).startOf(unit, opts).minus(1) : this;
  }
  // OUTPUT
  /**
   * Returns a string representation of this DateTime formatted according to the specified format string.
   * **You may not want this.** See {@link DateTime#toLocaleString} for a more flexible formatting tool. For a table of tokens and their interpretations, see [here](https://moment.github.io/luxon/#/formatting?id=table-of-tokens).
   * Defaults to en-US if no locale has been specified, regardless of the system's locale.
   * @param {string} fmt - the format string
   * @param {Object} opts - opts to override the configuration options on this DateTime
   * @example DateTime.now().toFormat('yyyy LLL dd') //=> '2017 Apr 22'
   * @example DateTime.now().setLocale('fr').toFormat('yyyy LLL dd') //=> '2017 avr. 22'
   * @example DateTime.now().toFormat('yyyy LLL dd', { locale: "fr" }) //=> '2017 avr. 22'
   * @example DateTime.now().toFormat("HH 'hours and' mm 'minutes'") //=> '20 hours and 55 minutes'
   * @return {string}
   */
  toFormat(fmt, opts = {}) {
    return this.isValid ? Formatter.create(this.loc.redefaultToEN(opts)).formatDateTimeFromString(this, fmt) : INVALID;
  }
  /**
   * Returns a localized string representing this date. Accepts the same options as the Intl.DateTimeFormat constructor and any presets defined by Luxon, such as `DateTime.DATE_FULL` or `DateTime.TIME_SIMPLE`.
   * The exact behavior of this method is browser-specific, but in general it will return an appropriate representation
   * of the DateTime in the assigned locale.
   * Defaults to the system's locale if no locale has been specified
   * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat
   * @param formatOpts {Object} - Intl.DateTimeFormat constructor options and configuration options
   * @param {Object} opts - opts to override the configuration options on this DateTime
   * @example DateTime.now().toLocaleString(); //=> 4/20/2017
   * @example DateTime.now().setLocale('en-gb').toLocaleString(); //=> '20/04/2017'
   * @example DateTime.now().toLocaleString(DateTime.DATE_FULL); //=> 'April 20, 2017'
   * @example DateTime.now().toLocaleString(DateTime.DATE_FULL, { locale: 'fr' }); //=> '28 août 2022'
   * @example DateTime.now().toLocaleString(DateTime.TIME_SIMPLE); //=> '11:32 AM'
   * @example DateTime.now().toLocaleString(DateTime.DATETIME_SHORT); //=> '4/20/2017, 11:32 AM'
   * @example DateTime.now().toLocaleString({ weekday: 'long', month: 'long', day: '2-digit' }); //=> 'Thursday, April 20'
   * @example DateTime.now().toLocaleString({ weekday: 'short', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' }); //=> 'Thu, Apr 20, 11:27 AM'
   * @example DateTime.now().toLocaleString({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); //=> '11:32'
   * @return {string}
   */
  toLocaleString(formatOpts = DATE_SHORT, opts = {}) {
    return this.isValid ? Formatter.create(this.loc.clone(opts), formatOpts).formatDateTime(this) : INVALID;
  }
  /**
   * Returns an array of format "parts", meaning individual tokens along with metadata. This is allows callers to post-process individual sections of the formatted output.
   * Defaults to the system's locale if no locale has been specified
   * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts
   * @param opts {Object} - Intl.DateTimeFormat constructor options, same as `toLocaleString`.
   * @example DateTime.now().toLocaleParts(); //=> [
   *                                   //=>   { type: 'day', value: '25' },
   *                                   //=>   { type: 'literal', value: '/' },
   *                                   //=>   { type: 'month', value: '05' },
   *                                   //=>   { type: 'literal', value: '/' },
   *                                   //=>   { type: 'year', value: '1982' }
   *                                   //=> ]
   */
  toLocaleParts(opts = {}) {
    return this.isValid ? Formatter.create(this.loc.clone(opts), opts).formatDateTimeParts(this) : [];
  }
  /**
   * Returns an ISO 8601-compliant string representation of this DateTime
   * @param {Object} opts - options
   * @param {boolean} [opts.suppressMilliseconds=false] - exclude milliseconds from the format if they're 0
   * @param {boolean} [opts.suppressSeconds=false] - exclude seconds from the format if they're 0
   * @param {boolean} [opts.includeOffset=true] - include the offset, such as 'Z' or '-04:00'
   * @param {boolean} [opts.extendedZone=false] - add the time zone format extension
   * @param {string} [opts.format='extended'] - choose between the basic and extended format
   * @param {string} [opts.precision='milliseconds'] - truncate output to desired presicion: 'years', 'months', 'days', 'hours', 'minutes', 'seconds' or 'milliseconds'. When precision and suppressSeconds or suppressMilliseconds are used together, precision sets the maximum unit shown in the output, however seconds or milliseconds will still be suppressed if they are 0.
   * @example DateTime.utc(1983, 5, 25).toISO() //=> '1982-05-25T00:00:00.000Z'
   * @example DateTime.now().toISO() //=> '2017-04-22T20:47:05.335-04:00'
   * @example DateTime.now().toISO({ includeOffset: false }) //=> '2017-04-22T20:47:05.335'
   * @example DateTime.now().toISO({ format: 'basic' }) //=> '20170422T204705.335-0400'
   * @example DateTime.now().toISO({ precision: 'day' }) //=> '2017-04-22Z'
   * @example DateTime.now().toISO({ precision: 'minute' }) //=> '2017-04-22T20:47Z'
   * @return {string|null}
   */
  toISO({
    format = "extended",
    suppressSeconds = false,
    suppressMilliseconds = false,
    includeOffset = true,
    extendedZone = false,
    precision = "milliseconds"
  } = {}) {
    if (!this.isValid) {
      return null;
    }
    precision = normalizeUnit(precision);
    const ext = format === "extended";
    let c = toISODate(this, ext, precision);
    if (orderedUnits.indexOf(precision) >= 3) c += "T";
    c += toISOTime(
      this,
      ext,
      suppressSeconds,
      suppressMilliseconds,
      includeOffset,
      extendedZone,
      precision
    );
    return c;
  }
  /**
   * Returns an ISO 8601-compliant string representation of this DateTime's date component
   * @param {Object} opts - options
   * @param {string} [opts.format='extended'] - choose between the basic and extended format
   * @param {string} [opts.precision='day'] - truncate output to desired precision: 'years', 'months', or 'days'.
   * @example DateTime.utc(1982, 5, 25).toISODate() //=> '1982-05-25'
   * @example DateTime.utc(1982, 5, 25).toISODate({ format: 'basic' }) //=> '19820525'
   * @example DateTime.utc(1982, 5, 25).toISODate({ precision: 'month' }) //=> '1982-05'
   * @return {string|null}
   */
  toISODate({ format = "extended", precision = "day" } = {}) {
    if (!this.isValid) {
      return null;
    }
    return toISODate(this, format === "extended", normalizeUnit(precision));
  }
  /**
   * Returns an ISO 8601-compliant string representation of this DateTime's week date
   * @example DateTime.utc(1982, 5, 25).toISOWeekDate() //=> '1982-W21-2'
   * @return {string}
   */
  toISOWeekDate() {
    return toTechFormat(this, "kkkk-'W'WW-c");
  }
  /**
   * Returns an ISO 8601-compliant string representation of this DateTime's time component
   * @param {Object} opts - options
   * @param {boolean} [opts.suppressMilliseconds=false] - exclude milliseconds from the format if they're 0
   * @param {boolean} [opts.suppressSeconds=false] - exclude seconds from the format if they're 0
   * @param {boolean} [opts.includeOffset=true] - include the offset, such as 'Z' or '-04:00'
   * @param {boolean} [opts.extendedZone=true] - add the time zone format extension
   * @param {boolean} [opts.includePrefix=false] - include the `T` prefix
   * @param {string} [opts.format='extended'] - choose between the basic and extended format
   * @param {string} [opts.precision='milliseconds'] - truncate output to desired presicion: 'hours', 'minutes', 'seconds' or 'milliseconds'. When precision and suppressSeconds or suppressMilliseconds are used together, precision sets the maximum unit shown in the output, however seconds or milliseconds will still be suppressed if they are 0.
   * @example DateTime.utc().set({ hour: 7, minute: 34 }).toISOTime() //=> '07:34:19.361Z'
   * @example DateTime.utc().set({ hour: 7, minute: 34, seconds: 0, milliseconds: 0 }).toISOTime({ suppressSeconds: true }) //=> '07:34Z'
   * @example DateTime.utc().set({ hour: 7, minute: 34 }).toISOTime({ format: 'basic' }) //=> '073419.361Z'
   * @example DateTime.utc().set({ hour: 7, minute: 34 }).toISOTime({ includePrefix: true }) //=> 'T07:34:19.361Z'
   * @example DateTime.utc().set({ hour: 7, minute: 34, second: 56 }).toISOTime({ precision: 'minute' }) //=> '07:34Z'
   * @return {string}
   */
  toISOTime({
    suppressMilliseconds = false,
    suppressSeconds = false,
    includeOffset = true,
    includePrefix = false,
    extendedZone = false,
    format = "extended",
    precision = "milliseconds"
  } = {}) {
    if (!this.isValid) {
      return null;
    }
    precision = normalizeUnit(precision);
    let c = includePrefix && orderedUnits.indexOf(precision) >= 3 ? "T" : "";
    return c + toISOTime(
      this,
      format === "extended",
      suppressSeconds,
      suppressMilliseconds,
      includeOffset,
      extendedZone,
      precision
    );
  }
  /**
   * Returns an RFC 2822-compatible string representation of this DateTime
   * @example DateTime.utc(2014, 7, 13).toRFC2822() //=> 'Sun, 13 Jul 2014 00:00:00 +0000'
   * @example DateTime.local(2014, 7, 13).toRFC2822() //=> 'Sun, 13 Jul 2014 00:00:00 -0400'
   * @return {string}
   */
  toRFC2822() {
    return toTechFormat(this, "EEE, dd LLL yyyy HH:mm:ss ZZZ", false);
  }
  /**
   * Returns a string representation of this DateTime appropriate for use in HTTP headers. The output is always expressed in GMT.
   * Specifically, the string conforms to RFC 1123.
   * @see https://www.w3.org/Protocols/rfc2616/rfc2616-sec3.html#sec3.3.1
   * @example DateTime.utc(2014, 7, 13).toHTTP() //=> 'Sun, 13 Jul 2014 00:00:00 GMT'
   * @example DateTime.utc(2014, 7, 13, 19).toHTTP() //=> 'Sun, 13 Jul 2014 19:00:00 GMT'
   * @return {string}
   */
  toHTTP() {
    return toTechFormat(this.toUTC(), "EEE, dd LLL yyyy HH:mm:ss 'GMT'");
  }
  /**
   * Returns a string representation of this DateTime appropriate for use in SQL Date
   * @example DateTime.utc(2014, 7, 13).toSQLDate() //=> '2014-07-13'
   * @return {string|null}
   */
  toSQLDate() {
    if (!this.isValid) {
      return null;
    }
    return toISODate(this, true);
  }
  /**
   * Returns a string representation of this DateTime appropriate for use in SQL Time
   * @param {Object} opts - options
   * @param {boolean} [opts.includeZone=false] - include the zone, such as 'America/New_York'. Overrides includeOffset.
   * @param {boolean} [opts.includeOffset=true] - include the offset, such as 'Z' or '-04:00'
   * @param {boolean} [opts.includeOffsetSpace=true] - include the space between the time and the offset, such as '05:15:16.345 -04:00'
   * @example DateTime.utc().toSQL() //=> '05:15:16.345'
   * @example DateTime.now().toSQL() //=> '05:15:16.345 -04:00'
   * @example DateTime.now().toSQL({ includeOffset: false }) //=> '05:15:16.345'
   * @example DateTime.now().toSQL({ includeZone: false }) //=> '05:15:16.345 America/New_York'
   * @return {string}
   */
  toSQLTime({ includeOffset = true, includeZone = false, includeOffsetSpace = true } = {}) {
    let fmt = "HH:mm:ss.SSS";
    if (includeZone || includeOffset) {
      if (includeOffsetSpace) {
        fmt += " ";
      }
      if (includeZone) {
        fmt += "z";
      } else if (includeOffset) {
        fmt += "ZZ";
      }
    }
    return toTechFormat(this, fmt, true);
  }
  /**
   * Returns a string representation of this DateTime appropriate for use in SQL DateTime
   * @param {Object} opts - options
   * @param {boolean} [opts.includeZone=false] - include the zone, such as 'America/New_York'. Overrides includeOffset.
   * @param {boolean} [opts.includeOffset=true] - include the offset, such as 'Z' or '-04:00'
   * @param {boolean} [opts.includeOffsetSpace=true] - include the space between the time and the offset, such as '05:15:16.345 -04:00'
   * @example DateTime.utc(2014, 7, 13).toSQL() //=> '2014-07-13 00:00:00.000 Z'
   * @example DateTime.local(2014, 7, 13).toSQL() //=> '2014-07-13 00:00:00.000 -04:00'
   * @example DateTime.local(2014, 7, 13).toSQL({ includeOffset: false }) //=> '2014-07-13 00:00:00.000'
   * @example DateTime.local(2014, 7, 13).toSQL({ includeZone: true }) //=> '2014-07-13 00:00:00.000 America/New_York'
   * @return {string}
   */
  toSQL(opts = {}) {
    if (!this.isValid) {
      return null;
    }
    return `${this.toSQLDate()} ${this.toSQLTime(opts)}`;
  }
  /**
   * Returns a string representation of this DateTime appropriate for debugging
   * @return {string}
   */
  toString() {
    return this.isValid ? this.toISO() : INVALID;
  }
  /**
   * Returns a string representation of this DateTime appropriate for the REPL.
   * @return {string}
   */
  [Symbol.for("nodejs.util.inspect.custom")]() {
    if (this.isValid) {
      return `DateTime { ts: ${this.toISO()}, zone: ${this.zone.name}, locale: ${this.locale} }`;
    } else {
      return `DateTime { Invalid, reason: ${this.invalidReason} }`;
    }
  }
  /**
   * Returns the epoch milliseconds of this DateTime. Alias of {@link DateTime#toMillis}
   * @return {number}
   */
  valueOf() {
    return this.toMillis();
  }
  /**
   * Returns the epoch milliseconds of this DateTime.
   * @return {number}
   */
  toMillis() {
    return this.isValid ? this.ts : NaN;
  }
  /**
   * Returns the epoch seconds (including milliseconds in the fractional part) of this DateTime.
   * @return {number}
   */
  toSeconds() {
    return this.isValid ? this.ts / 1e3 : NaN;
  }
  /**
   * Returns the epoch seconds (as a whole number) of this DateTime.
   * @return {number}
   */
  toUnixInteger() {
    return this.isValid ? Math.floor(this.ts / 1e3) : NaN;
  }
  /**
   * Returns an ISO 8601 representation of this DateTime appropriate for use in JSON.
   * @return {string}
   */
  toJSON() {
    return this.toISO();
  }
  /**
   * Returns a BSON serializable equivalent to this DateTime.
   * @return {Date}
   */
  toBSON() {
    return this.toJSDate();
  }
  /**
   * Returns a JavaScript object with this DateTime's year, month, day, and so on.
   * @param opts - options for generating the object
   * @param {boolean} [opts.includeConfig=false] - include configuration attributes in the output
   * @example DateTime.now().toObject() //=> { year: 2017, month: 4, day: 22, hour: 20, minute: 49, second: 42, millisecond: 268 }
   * @return {Object}
   */
  toObject(opts = {}) {
    if (!this.isValid) return {};
    const base = { ...this.c };
    if (opts.includeConfig) {
      base.outputCalendar = this.outputCalendar;
      base.numberingSystem = this.loc.numberingSystem;
      base.locale = this.loc.locale;
    }
    return base;
  }
  /**
   * Returns a JavaScript Date equivalent to this DateTime.
   * @return {Date}
   */
  toJSDate() {
    return new Date(this.isValid ? this.ts : NaN);
  }
  // COMPARE
  /**
   * Return the difference between two DateTimes as a Duration.
   * @param {DateTime} otherDateTime - the DateTime to compare this one to
   * @param {string|string[]} [unit=['milliseconds']] - the unit or array of units (such as 'hours' or 'days') to include in the duration.
   * @param {Object} opts - options that affect the creation of the Duration
   * @param {string} [opts.conversionAccuracy='casual'] - the conversion system to use
   * @example
   * var i1 = DateTime.fromISO('1982-05-25T09:45'),
   *     i2 = DateTime.fromISO('1983-10-14T10:30');
   * i2.diff(i1).toObject() //=> { milliseconds: 43807500000 }
   * i2.diff(i1, 'hours').toObject() //=> { hours: 12168.75 }
   * i2.diff(i1, ['months', 'days']).toObject() //=> { months: 16, days: 19.03125 }
   * i2.diff(i1, ['months', 'days', 'hours']).toObject() //=> { months: 16, days: 19, hours: 0.75 }
   * @return {Duration}
   */
  diff(otherDateTime, unit = "milliseconds", opts = {}) {
    if (!this.isValid || !otherDateTime.isValid) {
      return Duration.invalid("created by diffing an invalid DateTime");
    }
    const durOpts = { locale: this.locale, numberingSystem: this.numberingSystem, ...opts };
    const units = maybeArray(unit).map(Duration.normalizeUnit), otherIsLater = otherDateTime.valueOf() > this.valueOf(), earlier = otherIsLater ? this : otherDateTime, later = otherIsLater ? otherDateTime : this, diffed = diff(earlier, later, units, durOpts);
    return otherIsLater ? diffed.negate() : diffed;
  }
  /**
   * Return the difference between this DateTime and right now.
   * See {@link DateTime#diff}
   * @param {string|string[]} [unit=['milliseconds']] - the unit or units units (such as 'hours' or 'days') to include in the duration
   * @param {Object} opts - options that affect the creation of the Duration
   * @param {string} [opts.conversionAccuracy='casual'] - the conversion system to use
   * @return {Duration}
   */
  diffNow(unit = "milliseconds", opts = {}) {
    return this.diff(_DateTime.now(), unit, opts);
  }
  /**
   * Return an Interval spanning between this DateTime and another DateTime
   * @param {DateTime} otherDateTime - the other end point of the Interval
   * @return {Interval|DateTime}
   */
  until(otherDateTime) {
    return this.isValid ? Interval.fromDateTimes(this, otherDateTime) : this;
  }
  /**
   * Return whether this DateTime is in the same unit of time as another DateTime.
   * Higher-order units must also be identical for this function to return `true`.
   * Note that time zones are **ignored** in this comparison, which compares the **local** calendar time. Use {@link DateTime#setZone} to convert one of the dates if needed.
   * @param {DateTime} otherDateTime - the other DateTime
   * @param {string} unit - the unit of time to check sameness on
   * @param {Object} opts - options
   * @param {boolean} [opts.useLocaleWeeks=false] - If true, use weeks based on the locale, i.e. use the locale-dependent start of the week; only the locale of this DateTime is used
   * @example DateTime.now().hasSame(otherDT, 'day'); //~> true if otherDT is in the same current calendar day
   * @return {boolean}
   */
  hasSame(otherDateTime, unit, opts) {
    if (!this.isValid) return false;
    const inputMs = otherDateTime.valueOf();
    const adjustedToZone = this.setZone(otherDateTime.zone, { keepLocalTime: true });
    return adjustedToZone.startOf(unit, opts) <= inputMs && inputMs <= adjustedToZone.endOf(unit, opts);
  }
  /**
   * Equality check
   * Two DateTimes are equal if and only if they represent the same millisecond, have the same zone and location, and are both valid.
   * To compare just the millisecond values, use `+dt1 === +dt2`.
   * @param {DateTime} other - the other DateTime
   * @return {boolean}
   */
  equals(other) {
    return this.isValid && other.isValid && this.valueOf() === other.valueOf() && this.zone.equals(other.zone) && this.loc.equals(other.loc);
  }
  /**
   * Returns a string representation of a this time relative to now, such as "in two days". Can only internationalize if your
   * platform supports Intl.RelativeTimeFormat. Rounds towards zero by default.
   * @param {Object} options - options that affect the output
   * @param {DateTime} [options.base=DateTime.now()] - the DateTime to use as the basis to which this time is compared. Defaults to now.
   * @param {string} [options.style="long"] - the style of units, must be "long", "short", or "narrow"
   * @param {string|string[]} options.unit - use a specific unit or array of units; if omitted, or an array, the method will pick the best unit. Use an array or one of "years", "quarters", "months", "weeks", "days", "hours", "minutes", or "seconds"
   * @param {boolean} [options.round=true] - whether to round the numbers in the output.
   * @param {string} [options.rounding="trunc"] - rounding method to use when rounding the numbers in the output. Can be "trunc" (toward zero), "expand" (away from zero), "round", "floor", or "ceil".
   * @param {number} [options.padding=0] - padding in milliseconds. This allows you to round up the result if it fits inside the threshold. Don't use in combination with {round: false} because the decimal output will include the padding.
   * @param {string} options.locale - override the locale of this DateTime
   * @param {string} options.numberingSystem - override the numberingSystem of this DateTime. The Intl system may choose not to honor this
   * @example DateTime.now().plus({ days: 1 }).toRelative() //=> "in 1 day"
   * @example DateTime.now().setLocale("es").toRelative({ days: 1 }) //=> "dentro de 1 día"
   * @example DateTime.now().plus({ days: 1 }).toRelative({ locale: "fr" }) //=> "dans 23 heures"
   * @example DateTime.now().minus({ days: 2 }).toRelative() //=> "2 days ago"
   * @example DateTime.now().minus({ days: 2 }).toRelative({ unit: "hours" }) //=> "48 hours ago"
   * @example DateTime.now().minus({ hours: 36 }).toRelative({ round: false }) //=> "1.5 days ago"
   */
  toRelative(options = {}) {
    if (!this.isValid) return null;
    const base = options.base || _DateTime.fromObject({}, { zone: this.zone }), padding = options.padding ? this < base ? -options.padding : options.padding : 0;
    let units = ["years", "months", "days", "hours", "minutes", "seconds"];
    let unit = options.unit;
    if (Array.isArray(options.unit)) {
      units = options.unit;
      unit = void 0;
    }
    return diffRelative(base, this.plus(padding), {
      ...options,
      numeric: "always",
      units,
      unit
    });
  }
  /**
   * Returns a string representation of this date relative to today, such as "yesterday" or "next month".
   * Only internationalizes on platforms that supports Intl.RelativeTimeFormat.
   * @param {Object} options - options that affect the output
   * @param {DateTime} [options.base=DateTime.now()] - the DateTime to use as the basis to which this time is compared. Defaults to now.
   * @param {string} options.locale - override the locale of this DateTime
   * @param {string} options.unit - use a specific unit; if omitted, the method will pick the unit. Use one of "years", "quarters", "months", "weeks", or "days"
   * @param {string} options.numberingSystem - override the numberingSystem of this DateTime. The Intl system may choose not to honor this
   * @example DateTime.now().plus({ days: 1 }).toRelativeCalendar() //=> "tomorrow"
   * @example DateTime.now().setLocale("es").plus({ days: 1 }).toRelative() //=> ""mañana"
   * @example DateTime.now().plus({ days: 1 }).toRelativeCalendar({ locale: "fr" }) //=> "demain"
   * @example DateTime.now().minus({ days: 2 }).toRelativeCalendar() //=> "2 days ago"
   */
  toRelativeCalendar(options = {}) {
    if (!this.isValid) return null;
    return diffRelative(options.base || _DateTime.fromObject({}, { zone: this.zone }), this, {
      ...options,
      numeric: "auto",
      units: ["years", "months", "days"],
      calendary: true
    });
  }
  /**
   * Return the min of several date times
   * @param {...DateTime} dateTimes - the DateTimes from which to choose the minimum
   * @return {DateTime} the min DateTime, or undefined if called with no argument
   */
  static min(...dateTimes) {
    if (!dateTimes.every(_DateTime.isDateTime)) {
      throw new InvalidArgumentError("min requires all arguments be DateTimes");
    }
    return bestBy(dateTimes, (i) => i.valueOf(), Math.min);
  }
  /**
   * Return the max of several date times
   * @param {...DateTime} dateTimes - the DateTimes from which to choose the maximum
   * @return {DateTime} the max DateTime, or undefined if called with no argument
   */
  static max(...dateTimes) {
    if (!dateTimes.every(_DateTime.isDateTime)) {
      throw new InvalidArgumentError("max requires all arguments be DateTimes");
    }
    return bestBy(dateTimes, (i) => i.valueOf(), Math.max);
  }
  // MISC
  /**
   * Explain how a string would be parsed by fromFormat()
   * @param {string} text - the string to parse
   * @param {string} fmt - the format the string is expected to be in (see description)
   * @param {Object} options - options taken by fromFormat()
   * @return {Object}
   */
  static fromFormatExplain(text, fmt, options = {}) {
    const { locale = null, numberingSystem = null } = options, localeToUse = Locale.fromOpts({
      locale,
      numberingSystem,
      defaultToEN: true
    });
    return explainFromTokens(localeToUse, text, fmt);
  }
  /**
   * @deprecated use fromFormatExplain instead
   */
  static fromStringExplain(text, fmt, options = {}) {
    return _DateTime.fromFormatExplain(text, fmt, options);
  }
  /**
   * Build a parser for `fmt` using the given locale. This parser can be passed
   * to {@link DateTime.fromFormatParser} to a parse a date in this format. This
   * can be used to optimize cases where many dates need to be parsed in a
   * specific format.
   *
   * @param {String} fmt - the format the string is expected to be in (see
   * description)
   * @param {Object} options - options used to set locale and numberingSystem
   * for parser
   * @returns {TokenParser} - opaque object to be used
   */
  static buildFormatParser(fmt, options = {}) {
    const { locale = null, numberingSystem = null } = options, localeToUse = Locale.fromOpts({
      locale,
      numberingSystem,
      defaultToEN: true
    });
    return new TokenParser(localeToUse, fmt);
  }
  /**
   * Create a DateTime from an input string and format parser.
   *
   * The format parser must have been created with the same locale as this call.
   *
   * @param {String} text - the string to parse
   * @param {TokenParser} formatParser - parser from {@link DateTime.buildFormatParser}
   * @param {Object} opts - options taken by fromFormat()
   * @returns {DateTime}
   */
  static fromFormatParser(text, formatParser, opts = {}) {
    if (isUndefined(text) || isUndefined(formatParser)) {
      throw new InvalidArgumentError(
        "fromFormatParser requires an input string and a format parser"
      );
    }
    const { locale = null, numberingSystem = null } = opts, localeToUse = Locale.fromOpts({
      locale,
      numberingSystem,
      defaultToEN: true
    });
    if (!localeToUse.equals(formatParser.locale)) {
      throw new InvalidArgumentError(
        `fromFormatParser called with a locale of ${localeToUse}, but the format parser was created for ${formatParser.locale}`
      );
    }
    const { result, zone, specificOffset, invalidReason } = formatParser.explainFromTokens(text);
    if (invalidReason) {
      return _DateTime.invalid(invalidReason);
    } else {
      return parseDataToDateTime(
        result,
        zone,
        opts,
        `format ${formatParser.format}`,
        text,
        specificOffset
      );
    }
  }
  // FORMAT PRESETS
  /**
   * {@link DateTime#toLocaleString} format like 10/14/1983
   * @type {Object}
   */
  static get DATE_SHORT() {
    return DATE_SHORT;
  }
  /**
   * {@link DateTime#toLocaleString} format like 'Oct 14, 1983'
   * @type {Object}
   */
  static get DATE_MED() {
    return DATE_MED;
  }
  /**
   * {@link DateTime#toLocaleString} format like 'Fri, Oct 14, 1983'
   * @type {Object}
   */
  static get DATE_MED_WITH_WEEKDAY() {
    return DATE_MED_WITH_WEEKDAY;
  }
  /**
   * {@link DateTime#toLocaleString} format like 'October 14, 1983'
   * @type {Object}
   */
  static get DATE_FULL() {
    return DATE_FULL;
  }
  /**
   * {@link DateTime#toLocaleString} format like 'Tuesday, October 14, 1983'
   * @type {Object}
   */
  static get DATE_HUGE() {
    return DATE_HUGE;
  }
  /**
   * {@link DateTime#toLocaleString} format like '09:30 AM'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get TIME_SIMPLE() {
    return TIME_SIMPLE;
  }
  /**
   * {@link DateTime#toLocaleString} format like '09:30:23 AM'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get TIME_WITH_SECONDS() {
    return TIME_WITH_SECONDS;
  }
  /**
   * {@link DateTime#toLocaleString} format like '09:30:23 AM EDT'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get TIME_WITH_SHORT_OFFSET() {
    return TIME_WITH_SHORT_OFFSET;
  }
  /**
   * {@link DateTime#toLocaleString} format like '09:30:23 AM Eastern Daylight Time'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get TIME_WITH_LONG_OFFSET() {
    return TIME_WITH_LONG_OFFSET;
  }
  /**
   * {@link DateTime#toLocaleString} format like '09:30', always 24-hour.
   * @type {Object}
   */
  static get TIME_24_SIMPLE() {
    return TIME_24_SIMPLE;
  }
  /**
   * {@link DateTime#toLocaleString} format like '09:30:23', always 24-hour.
   * @type {Object}
   */
  static get TIME_24_WITH_SECONDS() {
    return TIME_24_WITH_SECONDS;
  }
  /**
   * {@link DateTime#toLocaleString} format like '09:30:23 EDT', always 24-hour.
   * @type {Object}
   */
  static get TIME_24_WITH_SHORT_OFFSET() {
    return TIME_24_WITH_SHORT_OFFSET;
  }
  /**
   * {@link DateTime#toLocaleString} format like '09:30:23 Eastern Daylight Time', always 24-hour.
   * @type {Object}
   */
  static get TIME_24_WITH_LONG_OFFSET() {
    return TIME_24_WITH_LONG_OFFSET;
  }
  /**
   * {@link DateTime#toLocaleString} format like '10/14/1983, 9:30 AM'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get DATETIME_SHORT() {
    return DATETIME_SHORT;
  }
  /**
   * {@link DateTime#toLocaleString} format like '10/14/1983, 9:30:33 AM'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get DATETIME_SHORT_WITH_SECONDS() {
    return DATETIME_SHORT_WITH_SECONDS;
  }
  /**
   * {@link DateTime#toLocaleString} format like 'Oct 14, 1983, 9:30 AM'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get DATETIME_MED() {
    return DATETIME_MED;
  }
  /**
   * {@link DateTime#toLocaleString} format like 'Oct 14, 1983, 9:30:33 AM'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get DATETIME_MED_WITH_SECONDS() {
    return DATETIME_MED_WITH_SECONDS;
  }
  /**
   * {@link DateTime#toLocaleString} format like 'Fri, 14 Oct 1983, 9:30 AM'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get DATETIME_MED_WITH_WEEKDAY() {
    return DATETIME_MED_WITH_WEEKDAY;
  }
  /**
   * {@link DateTime#toLocaleString} format like 'October 14, 1983, 9:30 AM EDT'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get DATETIME_FULL() {
    return DATETIME_FULL;
  }
  /**
   * {@link DateTime#toLocaleString} format like 'October 14, 1983, 9:30:33 AM EDT'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get DATETIME_FULL_WITH_SECONDS() {
    return DATETIME_FULL_WITH_SECONDS;
  }
  /**
   * {@link DateTime#toLocaleString} format like 'Friday, October 14, 1983, 9:30 AM Eastern Daylight Time'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get DATETIME_HUGE() {
    return DATETIME_HUGE;
  }
  /**
   * {@link DateTime#toLocaleString} format like 'Friday, October 14, 1983, 9:30:33 AM Eastern Daylight Time'. Only 12-hour if the locale is.
   * @type {Object}
   */
  static get DATETIME_HUGE_WITH_SECONDS() {
    return DATETIME_HUGE_WITH_SECONDS;
  }
};
function friendlyDateTime(dateTimeish) {
  if (DateTime.isDateTime(dateTimeish)) {
    return dateTimeish;
  } else if (dateTimeish && dateTimeish.valueOf && isNumber(dateTimeish.valueOf())) {
    return DateTime.fromJSDate(dateTimeish);
  } else if (dateTimeish && typeof dateTimeish === "object") {
    return DateTime.fromObject(dateTimeish);
  } else {
    throw new InvalidArgumentError(
      `Unknown datetime argument: ${dateTimeish}, of type ${typeof dateTimeish}`
    );
  }
}

// core/ee2/web/price-check/trade/Cache.ts
var import_object_hash = __toESM(require_object_hash(), 1);
var CACHE_TTL = 300;
var Cache = class {
  cached = /* @__PURE__ */ new Map();
  currency = "";
  get(key) {
    const _key = import_object_hash.default.sha1(JSON.parse(JSON.stringify(key)));
    return this.cached.get(_key);
  }
  set(key, value, ttl) {
    const _key = import_object_hash.default.sha1(JSON.parse(JSON.stringify(key)));
    this.cached.set(_key, value);
    setTimeout(() => {
      this.cached.delete(_key);
    }, ttl * 1e3);
  }
  purgeIfDifferentCurrency(currency) {
    if (!currency || this.currency === currency) return;
    this.currency = currency;
    this.cached.clear();
  }
  static deriveTtl(...limits) {
    return limits.length ? CACHE_TTL : 0;
  }
};

// core/ee2/web/background/IPC.ts
var bus2 = new EventTarget();
var Host2 = {
  logs: shallowRef(""),
  version: shallowRef("0.1.0"),
  updateInfo: shallowRef({ state: "initial" }),
  async init() {
  },
  selfDispatch(event) {
    bus2.dispatchEvent(new CustomEvent(event.name, { detail: event.payload }));
  },
  sendEvent(_event) {
  },
  onEvent(name, cb) {
    const c = new AbortController();
    bus2.addEventListener(name, (e) => cb(e.detail), { signal: c.signal });
    return c;
  },
  async getConfig() {
    return null;
  },
  proxy: async (url, init2) => globalThis.__ee2proxy(url, init2),
  get isElectron() {
    return false;
  }
};

// core/ee2/web/background/Leagues.ts
var useLeagues = createGlobalState(() => {
  const isLoading = shallowRef(false);
  const error = shallowRef(null);
  const tradeLeagues = shallowRef([]);
  const selectedId = computed2({
    get() {
      return tradeLeagues.value.length ? AppConfig().leagueId : void 0;
    },
    set(id) {
      AppConfig().leagueId = id;
    }
  });
  const selected = computed2(() => {
    const { leagueId } = AppConfig();
    if (!tradeLeagues.value || !leagueId) return void 0;
    const listed = tradeLeagues.value.find((league) => league.id === leagueId);
    return {
      id: leagueId,
      realm: AppConfig().realm,
      isPopular: !isPrivateLeague(leagueId) && Boolean(listed?.isPopular)
    };
  });
  async function load() {
    isLoading.value = true;
    error.value = null;
    try {
      const response = await Host2.proxy(
        `${poeWebApi()}/api/trade2/data/leagues`
      );
      if (!response.ok)
        throw new Error(JSON.stringify(Object.fromEntries(response.headers)));
      const leagues = await response.json();
      tradeLeagues.value = leagues.result.map((league) => {
        return { id: league.id, isPopular: true, text: league.text };
      });
      const leagueIsAlive = tradeLeagues.value.some(
        (league) => league.id === selectedId.value
      );
      if (!leagueIsAlive && !isPrivateLeague(selectedId.value ?? "")) {
        if (tradeLeagues.value.length > 2) {
          const TMP_CHALLENGE = 2;
          selectedId.value = tradeLeagues.value[TMP_CHALLENGE].id;
        } else {
          const STANDARD = 0;
          selectedId.value = tradeLeagues.value[STANDARD].id;
        }
      }
    } catch (e) {
      error.value = e.message;
    } finally {
      isLoading.value = false;
    }
  }
  return {
    isLoading,
    error,
    selectedId,
    selected,
    list: readonly(tradeLeagues),
    load
  };
});
function isPrivateLeague(id) {
  if (id.includes("Ruthless")) {
    return true;
  }
  return /\(PL\d+\)$/.test(id);
}

// core/ee2/web/background/Prices.ts
var RETRY_INTERVAL_MS2 = 4 * 60 * 1e3;
var UPDATE_INTERVAL_MS2 = 31 * 60 * 1e3;
var INTEREST_SPAN_MS2 = 20 * 60 * 1e3;
function getAvailableCoreCurrencies() {
  return [
    {
      id: "exalted",
      abbrev: "ex",
      ref: "Exalted Orb",
      text: "Exalted Orb",
      icon: "/images/exa.png"
    },
    {
      id: "chaos",
      abbrev: "c",
      ref: "Chaos Orb",
      text: "Chaos Orb",
      icon: "/images/chaos.png"
    }
  ];
}
var DivCurrency = {
  id: "div",
  abbrev: "div",
  ref: "Divine Orb",
  text: "Divine Orb",
  icon: "/images/div.png"
};
var usePoeninja = createGlobalState(() => {
  const leagues = useLeagues();
  const ITEM_DROP2 = shallowRef([]);
  const availableCoreCurrencies = shallowRef([]);
  const selectedCoreCurrencyId = computed2({
    get() {
      return availableCoreCurrencies.value.length ? AppConfig("price-check").coreCurrency : "exalted";
    },
    set(id) {
      AppConfig("price-check").coreCurrency = id;
    }
  });
  const selectedCoreCurrency = computed2(() => {
    const { coreCurrency } = AppConfig("price-check");
    if (!availableCoreCurrencies.value || !coreCurrency) return void 0;
    const listed = availableCoreCurrencies.value.find(
      (currency) => currency.id === coreCurrency
    );
    return listed;
  });
  const xchgRate = shallowRef(void 0);
  const xchgRateCurrency = shallowRef(
    void 0
  );
  const isLoading = shallowRef(false);
  let PRICES_DB = [];
  let lastUpdateTime = 0;
  let downloadController;
  let lastInterestTime = 0;
  let priceCache = /* @__PURE__ */ new Map();
  async function load(force = false) {
    const league = leagues.selected.value;
    if (!league || !league.isPopular || league.realm !== "pc-ggg") return;
    if (!force && (Date.now() - lastUpdateTime < UPDATE_INTERVAL_MS2 || Date.now() - lastInterestTime > INTEREST_SPAN_MS2))
      return;
    if (downloadController) downloadController.abort();
    try {
      isLoading.value = true;
      downloadController = new AbortController();
      ITEM_DROP2.value = JSON.parse(
        await Host.proxy("api.exiledexchange2.dev/proxy/data/item-drop.json", {
          signal: downloadController.signal
        }).then((r) => r.text())
      );
      availableCoreCurrencies.value = getAvailableCoreCurrencies().map(
        (currency) => ({
          ...currency,
          text: ITEM_BY_REF("ITEM", currency.ref)[0].name
        })
      );
      const haveCurrency = availableCoreCurrencies.value.some(
        (currency) => currency.id === selectedCoreCurrencyId.value
      );
      if (!haveCurrency) {
        selectedCoreCurrencyId.value = "exalted";
      }
      const ninjaSchema = JSON.parse(
        await Host.proxy(
          "api.exiledexchange2.dev/proxy/data/namespaceMap.json",
          {
            signal: downloadController.signal
          }
        ).then((r) => r.text())
      );
      const response = await Host.proxy(
        `api.exiledexchange2.dev/proxy/${selectedLeagueToUrl(true)}/overviewData.json`,
        {
          signal: downloadController.signal
        }
      );
      const jsonBlob = await response.text();
      const ninjaXchg = parseXchg(jsonBlob);
      PRICES_DB = splitJsonBlob(jsonBlob, ninjaSchema);
      const divineRates = ninjaXchg.rates;
      const preferred = selectedCoreCurrency.value;
      if (divineRates && Object.values(divineRates).some((v) => v >= 10)) {
        if (preferred && preferred.id !== "div" && divineRates[preferred.id] >= 5) {
          xchgRate.value = divineRates[preferred.id];
          xchgRateCurrency.value = preferred.id;
        } else {
          xchgRate.value = divineRates.exalted;
          xchgRateCurrency.value = "exalted";
        }
      }
      priceCache = /* @__PURE__ */ new Map();
      lastUpdateTime = Date.now();
    } catch (e) {
      console.warn(e);
    } finally {
      isLoading.value = false;
    }
  }
  function queuePricesFetch() {
    lastInterestTime = Date.now();
    load();
  }
  function selectedLeagueToUrl(proxy) {
    const league = leagues.selectedId.value;
    switch (league) {
      case "Standard":
        return "standard";
      case "Hardcore":
        return "hardcore";
    }
    if (proxy) {
      return league;
    }
    const ninjaLeague = league.toLowerCase().replaceAll(" ", "");
    if (ninjaLeague.startsWith("hc")) {
      return ninjaLeague.slice(2) + "hc";
    }
    return ninjaLeague;
  }
  function findPriceByQuery(query) {
    const searchString = JSON.stringify({
      name: query.name,
      variant: query.variant,
      primaryValue: 0
    }).replace(":0}", ":");
    const endSearchString = "}}";
    for (const { ns, cx, url, lines } of PRICES_DB) {
      if (ns !== query.ns) continue;
      const startPos = lines.indexOf(searchString);
      if (startPos === -1) continue;
      const endPos = lines.indexOf(endSearchString, startPos);
      const info = JSON.parse(
        lines.slice(startPos, endPos + endSearchString.length)
      );
      return {
        ...info,
        cx,
        url: `https://poe.ninja/poe2/economy/${selectedLeagueToUrl(false)}/${url}/${info.detailsId}`
      };
    }
    return null;
  }
  function autoCurrency(value, coreOnly = false) {
    if (Array.isArray(value)) {
      const coreValue2 = value.map(divineToCore);
      if (coreValue2[0] > (xchgRate.value || 9999) && !coreOnly) {
        return {
          min: value[0],
          max: value[1],
          currency: "div"
        };
      }
      if (selectedCoreCurrency.value?.id) {
        return {
          min: coreValue2[0],
          max: coreValue2[1],
          currency: selectedCoreCurrency.value.id
        };
      }
      return { min: value[0], max: value[1], currency: "div" };
    }
    const coreValue = divineToCore(value);
    if (coreValue > (xchgRate.value || 9999) * 0.94 && !coreOnly) {
      if (coreValue < (xchgRate.value || 9999) * 1.06) {
        return { min: 1, max: 1, currency: "div" };
      } else {
        return {
          min: value,
          max: value,
          currency: "div"
        };
      }
    }
    if (selectedCoreCurrency.value?.id) {
      return {
        min: coreValue,
        max: coreValue,
        currency: selectedCoreCurrency.value.id
      };
    }
    return { min: value, max: value, currency: "div" };
  }
  function divineToCore(count) {
    return count * (xchgRate.value || 9999);
  }
  function cachedCurrencyByQuery(query, count) {
    const key = `${query.ns}:${query.name}:${query.variant ?? ""}:${count}`;
    if (priceCache.has(key)) {
      return priceCache.get(key);
    }
    const price = findPriceByQuery(query);
    if (!price) {
      return;
    }
    const currency = autoCurrency(price.primaryValue * count);
    priceCache.set(key, currency);
    return currency;
  }
  function toDivine(value) {
    if (value.currency === "div") return value;
    if (xchgRate.value) {
      if (xchgRateCurrency.value !== value.currency) {
        throw new Error(
          `Cannot convert ${value.currency} to div, current core currency is ${xchgRateCurrency.value}`
        );
      }
      return {
        min: value.min / xchgRate.value,
        max: value.max / xchgRate.value,
        currency: "div"
      };
    }
    return value;
  }
  function addPrice(addend1, addend2) {
    const addend1Div = toDivine(addend1);
    const addend2Div = toDivine(addend2);
    return autoCurrency([
      addend1Div.min + addend2Div.min,
      addend1Div.max + addend2Div.max
    ]);
  }
  function subtractPrice(minuend, subtrahend) {
    const minuendDiv = toDivine(minuend);
    const subtrahendDiv = toDivine(subtrahend);
    return autoCurrency([
      minuendDiv.min - subtrahendDiv.max,
      minuendDiv.max - subtrahendDiv.min
    ]);
  }
  function comparePrice(left, op, right) {
    const leftDiv = toDivine(left);
    const rightDiv = toDivine(right);
    switch (op) {
      case ">":
        return leftDiv.min > rightDiv.max;
      case ">=":
        return leftDiv.min >= rightDiv.max;
      case "==":
        return leftDiv.min === rightDiv.max && leftDiv.max === rightDiv.min;
      case "===":
        return left.currency === right.currency && leftDiv.min === rightDiv.max && leftDiv.max === rightDiv.min;
      case "<=":
        return leftDiv.max <= rightDiv.min;
      case "<":
        return leftDiv.max < rightDiv.min;
    }
  }
  setInterval(() => {
    load();
  }, RETRY_INTERVAL_MS2);
  watch2(leagues.selectedId, () => {
    xchgRate.value = void 0;
    PRICES_DB = [];
    load(true);
  });
  watch2(selectedCoreCurrencyId, (curr, prev) => {
    if (curr === prev) return;
    xchgRateCurrency.value = curr ?? "exalted";
    xchgRate.value = void 0;
    PRICES_DB = [];
    load(true);
  });
  return {
    xchgRate: readonly(xchgRate),
    xchgRateCurrency: readonly(selectedCoreCurrency),
    findPriceByQuery,
    autoCurrency,
    queuePricesFetch,
    cachedCurrencyByQuery,
    initialLoading: () => isLoading.value && !PRICES_DB.length,
    availableCoreCurrencies: readonly(availableCoreCurrencies),
    ITEM_DROP: ITEM_DROP2,
    // math
    addPrice,
    subtractPrice,
    comparePrice
  };
});
function parseXchg(jsonBlob) {
  const RATES = '{"rates":';
  const END_RATES = '"}';
  const startPos = jsonBlob.indexOf(RATES);
  const endPos = jsonBlob.indexOf(END_RATES, startPos) + END_RATES.length;
  return JSON.parse(jsonBlob.slice(startPos, endPos));
}
function splitJsonBlob(jsonBlob, schema) {
  const NINJA_OVERVIEW = '{"type":"';
  if (schema.schemaVersion !== 1) {
    console.warn("Unsupported ninja schema version", schema.schemaVersion);
    return [];
  }
  const NAMESPACE_MAP = schema.map;
  const database = [];
  let startPos = jsonBlob.indexOf(NINJA_OVERVIEW);
  if (startPos === -1) return [];
  while (true) {
    const endPos = jsonBlob.indexOf(NINJA_OVERVIEW, startPos + 1);
    const type = jsonBlob.slice(
      startPos + NINJA_OVERVIEW.length,
      jsonBlob.indexOf('"', startPos + NINJA_OVERVIEW.length)
    );
    const lines = jsonBlob.slice(
      startPos,
      endPos === -1 ? jsonBlob.length : endPos
    );
    const isSupported = NAMESPACE_MAP.find((entry) => entry.type === type);
    if (isSupported) {
      database.push({
        ns: isSupported.ns,
        cx: isSupported.cx,
        url: isSupported.url,
        lines
      });
    }
    if (endPos === -1) break;
    startPos = endPos;
  }
  return database;
}
function displayRounding(value, fraction = false, truncateLargeNumbers = false) {
  if (fraction && Math.abs(value) < 1) {
    if (value === 0) return "0";
    const r = `1\u200A/\u200A${displayRounding(1 / value)}`;
    return r === "1\u200A/\u200A1" ? "1" : r;
  }
  if (Math.abs(value) < 10) {
    return Number(value.toFixed(1)).toString().replace(".", "\u200A.\u200A");
  }
  if (truncateLargeNumbers && Math.abs(value) > 2250) {
    if (Math.abs(value) < 105e4) {
      return Number((value / 1e3).toFixed(1)).toString().replace(".", "\u200A.\u200A") + "k";
    }
    if (Math.abs(value) < 105e7) {
      return Number((value / 1e6).toFixed(1)).toString().replace(".", "\u200A.\u200A") + "m";
    }
    if (Math.abs(value) < 105e10) {
      return Number((value / 1e9).toFixed(1)).toString().replace(".", "\u200A.\u200A") + "b";
    }
    return Number((value / 1e12).toFixed(1)).toString().replace(".", "\u200A.\u200A") + "t";
  }
  return Math.round(value).toString();
}

// core/ee2/web/price-check/trends/getDetailsId.ts
function getCurrencyDetailsId(id) {
  if (!TRADE_TAG_TO_REF.has(id)) {
    return { ns: "nan ns", name: "nan item", variant: void 0 };
  }
  const refName = TRADE_TAG_TO_REF.get(id);
  return {
    ns: "ITEM",
    name: refName,
    variant: void 0
  };
}

// core/ee2/web/price-check/trade/pathofexile-trade.ts
var CATEGORY_TO_TRADE_ID = /* @__PURE__ */ new Map([
  ["Map" /* Map */, "map"],
  ["Abyss Jewel" /* AbyssJewel */, "jewel.abyss"],
  ["Amulet" /* Amulet */, "accessory.amulet"],
  ["Belt" /* Belt */, "accessory.belt"],
  ["Body Armour" /* BodyArmour */, "armour.chest"],
  ["Boots" /* Boots */, "armour.boots"],
  ["Bow" /* Bow */, "weapon.bow"],
  ["Claw" /* Claw */, "weapon.claw"],
  ["Dagger" /* Dagger */, "weapon.dagger"],
  ["Fishing Rod" /* FishingRod */, "weapon.rod"],
  ["Flask" /* Flask */, "flask"],
  ["Gloves" /* Gloves */, "armour.gloves"],
  ["Helmet" /* Helmet */, "armour.helmet"],
  ["Jewel" /* Jewel */, "jewel"],
  ["One Hand Axe" /* OneHandedAxe */, "weapon.oneaxe"],
  ["One Hand Mace" /* OneHandedMace */, "weapon.onemace"],
  ["One Hand Sword" /* OneHandedSword */, "weapon.onesword"],
  ["Quiver" /* Quiver */, "armour.quiver"],
  ["Ring" /* Ring */, "accessory.ring"],
  ["Rune Dagger" /* RuneDagger */, "weapon.runedagger"],
  ["Sceptre" /* Sceptre */, "weapon.sceptre"],
  ["Shield" /* Shield */, "armour.shield"],
  ["Staff" /* Staff */, "weapon.staff"],
  ["Two Hand Axe" /* TwoHandedAxe */, "weapon.twoaxe"],
  ["Two Hand Mace" /* TwoHandedMace */, "weapon.twomace"],
  ["Two Hand Sword" /* TwoHandedSword */, "weapon.twosword"],
  ["Wand" /* Wand */, "weapon.wand"],
  ["Warstaff" /* Warstaff */, "weapon.warstaff"],
  ["Cluster Jewel" /* ClusterJewel */, "jewel.cluster"],
  ["Heist Blueprint" /* HeistBlueprint */, "heistmission.blueprint"],
  ["Heist Contract" /* HeistContract */, "heistmission.contract"],
  ["Heist Tool" /* HeistTool */, "heistequipment.heisttool"],
  ["Heist Brooch" /* HeistBrooch */, "heistequipment.heistreward"],
  ["Heist Gear" /* HeistGear */, "heistequipment.heistweapon"],
  ["Heist Cloak" /* HeistCloak */, "heistequipment.heistutility"],
  ["Trinket" /* Trinket */, "accessory.trinket"],
  ["Sanctum Relic" /* SanctumRelic */, "sanctum.relic"],
  ["Tincture" /* Tincture */, "tincture"],
  ["Charm" /* Charm */, "flask.charm"],
  ["Crossbow" /* Crossbow */, "weapon.crossbow"],
  ["Skill Gem" /* SkillGem */, "gem.activegem"],
  ["Support Gem" /* SupportGem */, "gem.supportgem"],
  ["Meta Gem" /* MetaGem */, "gem.metagem"],
  ["Focus" /* Focus */, "armour.focus"],
  ["Spear" /* Spear */, "weapon.spear"],
  ["Flail" /* Flail */, "weapon.flail"],
  ["Buckler" /* Buckler */, "armour.buckler"],
  ["TowerAugment" /* Tablet */, "map.tablet"],
  ["MapFragment" /* MapFragment */, "map.fragment"],
  ["Talisman" /* Talisman */, "weapon.talisman"],
  ["Waystone" /* Waystone */, "map.waystone"]
]);
var TOTAL_MODS_TEXT = {
  EMPTY_MODIFIERS: [
    "# Empty Modifiers",
    "# Empty Prefix Modifiers",
    "# Empty Suffix Modifiers"
  ],
  TOTAL_MODIFIERS: ["# Modifiers", "# Prefix Modifiers", "# Suffix Modifiers"]
};
var CONVERT_CURRENCY = {
  "greater-orb-of-transmutation": "G. transmute",
  "perfect-orb-of-transmutation": "P. transmute",
  "greater-orb-of-augmentation": "G. aug",
  "perfect-orb-of-augmentation": "P. aug",
  "greater-chaos-orb": "G. chaos",
  "perfect-chaos-orb": "P. chaos",
  "greater-regal-orb": "G. regal",
  "perfect-regal-orb": "P. regal",
  "greater-exalted-orb": "G. exalted",
  "perfect-exalted-orb": "P. exalted"
};
var DisplayFrameType = /* @__PURE__ */ ((DisplayFrameType2) => {
  DisplayFrameType2[DisplayFrameType2["Normal"] = 0] = "Normal";
  DisplayFrameType2[DisplayFrameType2["Magic"] = 1] = "Magic";
  DisplayFrameType2[DisplayFrameType2["Rare"] = 2] = "Rare";
  DisplayFrameType2[DisplayFrameType2["Unique"] = 3] = "Unique";
  DisplayFrameType2[DisplayFrameType2["RunicMagic"] = 12] = "RunicMagic";
  DisplayFrameType2[DisplayFrameType2["RunicRare"] = 13] = "RunicRare";
  DisplayFrameType2[DisplayFrameType2["RunicUnique"] = 14] = "RunicUnique";
  return DisplayFrameType2;
})(DisplayFrameType || {});
function createTradeRequest(filters, stats, item) {
  if (filters.trade.listingType === "onlineleague") {
    console.error(
      "onlineleague is not supported for trade, you shouldn't ever see this"
    );
    filters.trade.listingType = "securable";
  }
  const body = {
    query: {
      status: {
        option: filters.trade.listingType
      },
      stats: [{ type: "and", filters: [] }],
      filters: {}
    },
    sort: {
      price: "asc"
    }
  };
  const { query } = body;
  if (filters.trade.currency) {
    setProperty(
      query.filters,
      "trade_filters.filters.price.option",
      filters.trade.currency
    );
  }
  if (filters.trade.collapseListings === "api") {
    setProperty(
      query.filters,
      "trade_filters.filters.collapse.option",
      String(true)
    );
  }
  if (filters.trade.listed) {
    setProperty(
      query.filters,
      "trade_filters.filters.indexed.option",
      filters.trade.listed
    );
  }
  const activeSearch = filters.searchRelaxed && !filters.searchRelaxed.disabled ? filters.searchRelaxed : filters.searchExact;
  if (activeSearch.nameTrade) {
    query.name = nameToQuery(activeSearch.nameTrade, filters);
  } else if (activeSearch.name) {
    query.name = nameToQuery(activeSearch.name, filters);
  }
  if (activeSearch.baseTypeTrade) {
    query.type = nameToQuery(activeSearch.baseTypeTrade, filters);
  } else if (activeSearch.baseType) {
    query.type = nameToQuery(activeSearch.baseType, filters);
  }
  if (activeSearch.category) {
    const id = CATEGORY_TO_TRADE_ID.get(activeSearch.category);
    if (id) {
      setProperty(query.filters, "type_filters.filters.category.option", id);
    } else {
      throw new Error(`Invalid category: ${activeSearch.category}`);
    }
  }
  if (filters.foil && !filters.foil.disabled) {
    setProperty(query.filters, "type_filters.filters.rarity.option", "uniquefoil");
  } else if (filters.rarity) {
    setProperty(
      query.filters,
      "type_filters.filters.rarity.option",
      filters.rarity.value
    );
  }
  if (filters.itemLevel && !filters.itemLevel.disabled) {
    setProperty(
      query.filters,
      "type_filters.filters.ilvl.min",
      filters.itemLevel.value
    );
    if (filters.itemLevel.max) {
      setProperty(
        query.filters,
        "type_filters.filters.ilvl.max",
        filters.itemLevel.max
      );
    }
  }
  if (filters.requires && filters.requires.level && !filters.requires.level.disabled) {
    setProperty(
      query.filters,
      "req_filters.filters.lvl.max",
      filters.requires.level.value
    );
  }
  if (filters.quality && !filters.quality.disabled) {
    setProperty(
      query.filters,
      "type_filters.filters.quality.min",
      filters.quality.value
    );
  }
  if (filters.augmentSockets && !filters.augmentSockets.disabled) {
    setProperty(
      query.filters,
      "equipment_filters.filters.rune_sockets.min",
      filters.augmentSockets.value
    );
  }
  if (filters.mapTier && !filters.mapTier.disabled) {
    setProperty(
      query.filters,
      "map_filters.filters.map_tier.min",
      filters.mapTier.value
    );
    setProperty(
      query.filters,
      "map_filters.filters.map_tier.max",
      filters.mapTier.value
    );
  }
  if (filters.ultimatumHint && !filters.ultimatumHint.disabled) {
    setProperty(
      query.filters,
      "map_filters.filters.ultimatum_hint.option",
      filters.ultimatumHint.value
    );
  }
  if (filters.gemLevel && !filters.gemLevel.disabled) {
    setProperty(
      query.filters,
      "misc_filters.filters.gem_level.min",
      filters.gemLevel.value
    );
    if (filters.gemLevel.max) {
      setProperty(
        query.filters,
        "misc_filters.filters.gem_level.max",
        filters.gemLevel.max
      );
    }
  }
  if (filters.socketNumber && !filters.socketNumber.disabled) {
    setProperty(
      query.filters,
      "misc_filters.filters.gem_sockets.min",
      filters.socketNumber.value
    );
  }
  if (filters.areaLevel && !filters.areaLevel.disabled) {
    if (filters.awardedAscendancyPoints) {
      setProperty(
        query.filters,
        "misc_filters.filters.area_level.max",
        filters.areaLevel.value
      );
    } else {
      setProperty(
        query.filters,
        "misc_filters.filters.area_level.min",
        filters.areaLevel.value
      );
    }
  }
  if (filters.awardedAscendancyPoints && !filters.awardedAscendancyPoints.disabled) {
    setProperty(
      query.filters,
      "misc_filters.filters.area_level.min",
      areaLevelByAscendancyPoints(
        item.info.refName,
        filters.awardedAscendancyPoints.value
      )
    );
  }
  if (filters.unidentified && !filters.unidentified.disabled) {
    setProperty(
      query.filters,
      "misc_filters.filters.identified.option",
      String(false)
    );
  }
  if (filters.unidentifiedTier && !filters.unidentifiedTier.disabled) {
    setProperty(
      query.filters,
      "misc_filters.filters.unidentified_tier.min",
      filters.unidentifiedTier.value
    );
  }
  if ((filters.corrupted?.value === false || filters.corrupted?.exact) && filters.corrupted && (!filters.sanctified || filters.sanctified && filters.sanctified.disabled)) {
    setProperty(
      query.filters,
      "misc_filters.filters.corrupted.option",
      String(filters.corrupted.value)
    );
  }
  if (filters.fractured?.value === false) {
    setProperty(
      query.filters,
      "misc_filters.filters.fractured_item.option",
      String(false)
    );
  }
  if (filters.mirrored) {
    if (filters.mirrored.disabled) {
      setProperty(
        query.filters,
        "misc_filters.filters.mirrored.option",
        String(false)
      );
    }
  } else if (item.rarity === "Normal" /* Normal */ || item.rarity === "Magic" /* Magic */ || item.rarity === "Rare" /* Rare */) {
    setProperty(
      query.filters,
      "misc_filters.filters.mirrored.option",
      String(false)
    );
  }
  if (filters.sanctified || filters.corrupted?.value === true && !filters.corrupted?.exact) {
    if (filters.sanctified?.disabled) {
      setProperty(
        query.filters,
        "misc_filters.filters.sanctified.option",
        String(false)
      );
    }
  } else if (item.rarity === "Normal" /* Normal */ || item.rarity === "Magic" /* Magic */ || item.rarity === "Rare" /* Rare */) {
    setProperty(
      query.filters,
      "misc_filters.filters.sanctified.option",
      String(false)
    );
  }
  for (const stat2 of stats) {
    let applyElementalDamageLogicalFilter = function() {
      if (stat2.tradeId[0] !== "item.elemental_dps") {
        console.error("Elemental damage filter applied to non-elemental dps");
        return;
      }
      const mapIds = (ids) => Object.values(ids).flat().map((id) => ({ id }));
      const fireIds = mapIds(STAT_BY_REF("Adds # to # Fire Damage").trade.ids);
      const coldIds = mapIds(STAT_BY_REF("Adds # to # Cold Damage").trade.ids);
      const lightningIds = mapIds(
        STAT_BY_REF("Adds # to # Lightning Damage").trade.ids
      );
      const selectedType = stat2.option.value;
      const notGroup = [];
      switch (selectedType) {
        case 0 /* Any */:
          break;
        case 1 /* Fire */:
          notGroup.push(...coldIds);
          notGroup.push(...lightningIds);
          break;
        case 2 /* Cold */:
          notGroup.push(...fireIds);
          notGroup.push(...lightningIds);
          break;
        case 3 /* Lightning */:
          notGroup.push(...fireIds);
          notGroup.push(...coldIds);
          break;
      }
      if (notGroup.length) {
        query.stats.push({
          type: "not",
          filters: notGroup
        });
      }
    };
    if (stat2.tradeId[0] === "item.has_empty_modifier") {
      const TARGET_ID = {
        EMPTY_MODIFIERS: STAT_BY_REF(
          TOTAL_MODS_TEXT.EMPTY_MODIFIERS[stat2.option.value]
        ).trade.ids["pseudo" /* Pseudo */][0]
      };
      const emptyRoll = stat2.roll;
      query.stats.push({
        type: "count",
        value: { min: 1, max: 1 },
        disabled: stat2.disabled,
        filters: [
          {
            id: TARGET_ID.EMPTY_MODIFIERS,
            value: { ...getMinMax(emptyRoll) },
            disabled: stat2.disabled
          }
        ]
      });
    } else if (
      // https://github.com/SnosMe/awakened-poe-trade/issues/758
      item.category === "Flask" /* Flask */ && stat2.statRef === "#% increased Charge Recovery" && !stats.some((s2) => s2.statRef === "#% increased effect")
    ) {
      const reducedEffectId = STAT_BY_REF("#% increased effect").trade.ids["explicit" /* Explicit */][0];
      query.stats.push({
        type: "not",
        disabled: stat2.disabled,
        filters: [{ id: reducedEffectId, disabled: stat2.disabled }]
      });
    }
    if (stat2.disabled) continue;
    const input = stat2.roll;
    switch (stat2.tradeId[0]) {
      // case 'item.base_percentile':
      //   propSet(
      //     query.filters,
      //     'equipment_filters.filters.base_defence_percentile.min',
      //     typeof input.min === 'number' ? input.min : undefined
      //   )
      //   propSet(
      //     query.filters,
      //     'equipment_filters.filters.base_defence_percentile.max',
      //     typeof input.max === 'number' ? input.max : undefined
      //   )
      //   break
      case "item.armour":
        setProperty(
          query.filters,
          "equipment_filters.filters.ar.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.ar.max",
          typeof input.max === "number" ? input.max : void 0
        );
        break;
      case "item.evasion_rating":
        setProperty(
          query.filters,
          "equipment_filters.filters.ev.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.ev.max",
          typeof input.max === "number" ? input.max : void 0
        );
        break;
      case "item.energy_shield":
        setProperty(
          query.filters,
          "equipment_filters.filters.es.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.es.max",
          typeof input.max === "number" ? input.max : void 0
        );
        break;
      case "item.runic_ward":
        setProperty(
          query.filters,
          "equipment_filters.filters.ward.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.ward.max",
          typeof input.max === "number" ? input.max : void 0
        );
        break;
      case "item.block":
        setProperty(
          query.filters,
          "equipment_filters.filters.block.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.block.max",
          typeof input.max === "number" ? input.max : void 0
        );
        break;
      case "item.total_dps":
        setProperty(
          query.filters,
          "equipment_filters.filters.dps.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.dps.max",
          typeof input.max === "number" ? input.max : void 0
        );
        break;
      case "item.physical_dps":
        setProperty(
          query.filters,
          "equipment_filters.filters.pdps.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.pdps.max",
          typeof input.max === "number" ? input.max : void 0
        );
        break;
      case "item.elemental_dps":
        setProperty(
          query.filters,
          "equipment_filters.filters.edps.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.edps.max",
          typeof input.max === "number" ? input.max : void 0
        );
        applyElementalDamageLogicalFilter();
        break;
      case "item.crit":
        setProperty(
          query.filters,
          "equipment_filters.filters.crit.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.crit.max",
          typeof input.max === "number" ? input.max : void 0
        );
        break;
      case "item.aps":
        setProperty(
          query.filters,
          "equipment_filters.filters.aps.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.aps.max",
          typeof input.max === "number" ? input.max : void 0
        );
        break;
      case "item.spirit":
        setProperty(
          query.filters,
          "equipment_filters.filters.spirit.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.spirit.max",
          typeof input.max === "number" ? input.max : void 0
        );
        break;
      case "item.reload_time":
        setProperty(
          query.filters,
          "equipment_filters.filters.reload_time.min",
          typeof input.min === "number" ? input.min : void 0
        );
        setProperty(
          query.filters,
          "equipment_filters.filters.reload_time.max",
          typeof input.max === "number" ? input.max : void 0
        );
        break;
      case "item.rarity_magic":
        setProperty(query.filters, "type_filters.filters.rarity.option", "magic");
        break;
      // FIXME: should also 100% include *.max here
      case "item.map_revives":
        setProperty(
          query.filters,
          "map_filters.filters.map_revives.min",
          typeof input.min === "number" ? input.min : void 0
        );
        break;
      case "item.map_pack_size":
        setProperty(
          query.filters,
          "map_filters.filters.map_packsize.min",
          typeof input.min === "number" ? input.min : void 0
        );
        break;
      case "item.map_magic_monsters":
        setProperty(
          query.filters,
          "map_filters.filters.map_magic_monsters.min",
          typeof input.min === "number" ? input.min : void 0
        );
        break;
      case "item.map_rare_monsters":
        setProperty(
          query.filters,
          "map_filters.filters.map_rare_monsters.min",
          typeof input.min === "number" ? input.min : void 0
        );
        break;
      case "item.map_drop_chance":
        setProperty(
          query.filters,
          "map_filters.filters.map_bonus.min",
          typeof input.min === "number" ? input.min : void 0
        );
        break;
      case "item.map_item_rarity":
        setProperty(
          query.filters,
          "map_filters.filters.map_iir.min",
          typeof input.min === "number" ? input.min : void 0
        );
        break;
      case "item.map_gold":
        setProperty(
          query.filters,
          "map_filters.filters.map_gold.min",
          typeof input.min === "number" ? input.min : void 0
        );
        break;
      case "item.duplicates":
        {
          if (item.info.refName !== "Mageblood") {
            throw new Error("Duplicates filter applied to non-mageblood");
          }
          const bmFilter = buildMageBloodNotFilter(
            stat2,
            stats.filter((s2) => s2.statRef.startsWith("Legacy of")),
            query.stats[0]
          );
          if (bmFilter) {
            query.stats.push(bmFilter);
          }
        }
        break;
    }
  }
  stats = stats.filter((stat2) => !INTERNAL_TRADE_IDS.includes(stat2.tradeId[0]));
  const qAnd = query.stats[0];
  for (const stat2 of stats) {
    if (stat2.statRef === "Only affects Passives in # Ring") {
      const metaSource = stat2.roll;
      const metamorphosisCount = metaSource.bounds.max;
      const metamorphosisCurrent = metaSource.min;
      const builtTradeFilter = Array.from(
        { length: metamorphosisCount },
        (_, index) => ({
          id: `${stat2.tradeId[0]}|${index + 1}`,
          disabled: index + 1 !== metamorphosisCurrent
        })
      );
      query.stats.push({
        type: "count",
        value: { min: 1 },
        disabled: stat2.disabled,
        filters: builtTradeFilter
      });
      continue;
    }
    if (stat2.tradeId.length === 1) {
      qAnd.filters.push(tradeIdToQuery(stat2.tradeId[0], stat2));
    } else {
      query.stats.push({
        type: "count",
        value: { min: 1 },
        disabled: stat2.disabled,
        filters: stat2.tradeId.map((id) => tradeIdToQuery(id, stat2))
      });
    }
  }
  if (filters.veiled && !filters.veiled.disabled) {
    setProperty(query.filters, "misc_filters.filters.veiled.option", String(true));
    const veiledCount = filters.veiled.veiledCount;
    qAnd.filters.push(
      tradeIdToQuery("pseudo.pseudo_number_of_unrevealed_mods", {
        tradeId: ["pseudo.pseudo_number_of_unrevealed_mods"],
        statRef: "# Unrevealed Modifiers",
        text: "Unrevealed Modifiers",
        tag: "pseudo" /* Pseudo */,
        sources: [],
        roll: {
          value: veiledCount,
          min: veiledCount,
          max: void 0,
          default: { min: veiledCount, max: veiledCount },
          dp: false,
          isNegated: false
        },
        disabled: false
      })
    );
  }
  return body;
}
var cache = new Cache();
async function requestTradeResultList(body, leagueId) {
  let data = cache.get([body, leagueId]);
  if (!data) {
    preventQueueCreation([
      { count: 1, limiters: RATE_LIMIT_RULES.SEARCH },
      { count: 1, limiters: RATE_LIMIT_RULES.FETCH }
    ]);
    await RateLimiter.waitMulti(RATE_LIMIT_RULES.SEARCH);
    const response = await Host.proxy(
      `${poeWebApi()}/api/trade2/search/${leagueId}`,
      {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      }
    );
    adjustRateLimits(RATE_LIMIT_RULES.SEARCH, response.headers);
    const _data = await response.json();
    if (_data.error) {
      throw new Error(_data.error.message);
    } else {
      data = _data;
    }
    cache.set(
      [body, leagueId],
      data,
      Cache.deriveTtl(...RATE_LIMIT_RULES.SEARCH, ...RATE_LIMIT_RULES.FETCH)
    );
  }
  return data;
}
async function requestResults(queryId, resultIds, opts) {
  const { cachedCurrencyByQuery, xchgRateCurrency } = usePoeninja();
  cache.purgeIfDifferentCurrency(xchgRateCurrency.value?.id);
  let data = cache.get(resultIds);
  if (!data) {
    await RateLimiter.waitMulti(RATE_LIMIT_RULES.FETCH);
    const response = await Host.proxy(
      `${poeWebApi()}/api/trade2/fetch/${resultIds.join(",")}?query=${queryId}`
    );
    adjustRateLimits(RATE_LIMIT_RULES.FETCH, response.headers);
    const _data = await response.json();
    if (_data.error) {
      throw new Error(_data.error.message);
    } else {
      data = _data.result.filter((res) => res != null);
    }
    cache.set(
      resultIds,
      data,
      Cache.deriveTtl(...RATE_LIMIT_RULES.SEARCH, ...RATE_LIMIT_RULES.FETCH)
    );
  }
  return data.map((result) => {
    let displayItem;
    try {
      displayItem = parseFetchResult(result);
    } catch (e) {
      console.error(e);
    }
    let priceCurrencyRank;
    if (result.listing.price?.currency && result.listing.price.currency in CONVERT_CURRENCY) {
      result.listing.price.currency = CONVERT_CURRENCY[result.listing.price.currency];
      if (result.listing.price.currency[0] === "G") {
        priceCurrencyRank = 2;
      } else if (result.listing.price.currency[0] === "P") {
        priceCurrencyRank = 3;
      }
    }
    const query = getCurrencyDetailsId(
      result.listing.price?.currency ?? "no price"
    );
    const normalizedCurrency = cachedCurrencyByQuery(
      query,
      result.listing.price?.amount ?? 0
    );
    const normalizedPrice = normalizedCurrency !== void 0 ? displayRounding(normalizedCurrency.min) : void 0;
    const normalizedPriceCurrency = normalizedCurrency?.currency !== "div" ? xchgRateCurrency.value : DivCurrency;
    return {
      id: result.id,
      itemLevel: result.item.properties?.find((prop) => prop.type === 78)?.values[0][0] ?? String(result.item.ilvl),
      stackSize: result.item.stackSize,
      corrupted: result.item.corrupted,
      quality: result.item.properties?.find((prop) => prop.type === 6)?.values[0][0],
      level: result.item.properties?.find((prop) => prop.type === 5)?.values[0][0],
      gemSockets: result.item.gemSockets?.length ? result.item.gemSockets?.length : result.item.socketedItems?.filter((s2) => s2.gemSockets).map((s2) => s2.gemSockets).toSorted((a, b) => a.length - b.length)[0]?.length,
      indexed: result.listing.indexed,
      relativeDate: DateTime.fromISO(result.listing.indexed).toRelative({
        style: "short"
      }) ?? "",
      priceAmount: result.listing.price?.amount ?? 0,
      priceCurrency: result.listing.price?.currency ?? "no price",
      priceCurrencyRank,
      normalizedPrice,
      normalizedPriceCurrency,
      hasNote: result.item.note != null,
      isMine: result.listing.account.name === opts.accountName,
      isInstantBuyout: result.listing.fee != null,
      ign: result.listing.account.lastCharacterName,
      accountName: result.listing.account.name,
      accountStatus: result.listing.account.online ? result.listing.account.online.status === "afk" ? "afk" : "online" : "offline",
      displayItem,
      inDemand: result.listing.in_demand,
      gone: result.gone
    };
  });
}
function getMinMax(roll) {
  if (!roll) {
    return { min: void 0, max: void 0 };
  }
  const sign = roll.tradeInvert ? -1 : 1;
  const a = typeof roll.min === "number" ? roll.min * sign : void 0;
  const b = typeof roll.max === "number" ? roll.max * sign : void 0;
  return !roll.tradeInvert ? { min: a, max: b } : { min: b, max: a };
}
function tradeIdToQuery(id, stat2) {
  const roll = stat2.roll;
  let tradeId = id;
  if (stat2.option != null) {
    tradeId += `|${stat2.option.value}`;
  }
  return {
    id: tradeId,
    value: {
      ...getMinMax(roll)
      // option: stat.option != null ? stat.option.value : undefined,
    },
    disabled: stat2.disabled
  };
}
function nameToQuery(name, filters) {
  if (!filters.discriminator) {
    return name;
  } else {
    return {
      discriminator: filters.discriminator.trade,
      option: name
    };
  }
}
function parseFetchResult(result) {
  const title = [];
  if (result.item.name && result.item.name.length > 0) {
    title.push(result.item.name);
  }
  if (result.item.typeLine) {
    title.push(result.item.typeLine);
  }
  const itemTags = [];
  if (result.item.identified === false) {
    if (result.item.unidentifiedTier) {
      itemTags.push({
        text: `Unidentified (Tier ${result.item.unidentifiedTier})`,
        color: 2 /* Unmet */
      });
    } else {
      itemTags.push({
        text: "item.unidentified",
        color: 2 /* Unmet */
      });
    }
  }
  if (result.item.doubleCorrupted) {
    itemTags.push({
      text: CLIENT_STRINGS.DOUBLE_CORRUPTED,
      color: 2 /* Unmet */
    });
  } else if (result.item.corrupted) {
    itemTags.push({ text: CLIENT_STRINGS.CORRUPTED, color: 2 /* Unmet */ });
  }
  if (result.item.duplicated) {
    itemTags.push({ text: CLIENT_STRINGS.MIRRORED, color: 1 /* Augmented */ });
  }
  if (result.item.sanctified) {
    itemTags.push({ text: CLIENT_STRINGS.SANCTIFIED, color: 8732 /* Sanctified */ });
  }
  const displayItem = {
    title,
    rarity: result.item.rarity,
    frameType: result.item.frameType,
    nameBlock: buildNameBlock(result.item.extended, result.item.properties),
    itemProps: buildItemProps(result.item.ilvl, result.item.requirements),
    grantSkill: buildGrantSkillBlock(result.item.grantedSkills),
    ...parseMods(result),
    veiledMods: result.item.veiledMods?.map((vm) => {
      const text = typeof vm === "string" ? vm : vm.description;
      return {
        text: text.startsWith("Prefix") ? "Unrevealed Prefix" : "Unrevealed Suffix",
        color: 8731 /* Desecrated */
      };
    }),
    sockets: result.item.sockets,
    itemTags,
    icon: {
      url: result.item.icon,
      w: result.item.w,
      h: result.item.h
    }
  };
  return displayItem;
}
function parseMods(result) {
  const modMetadata = result.item.extended?.mods;
  const modHashes = result.item.extended?.hashes;
  return {
    enchantMods: parseModBlock(
      result.item.enchantMods,
      8729 /* Enchant */,
      modMetadata?.enchant,
      modHashes?.enchant
    ),
    runeMods: parseModBlock(
      result.item.runeMods,
      8729 /* Enchant */,
      modMetadata?.rune,
      modHashes?.rune
    ),
    implicitMods: parseModBlock(
      result.item.implicitMods,
      void 0,
      modMetadata?.implicit,
      modHashes?.implicit
    ),
    fracturedMods: parseModBlock(
      result.item.fracturedMods,
      8730 /* Fractured */,
      modMetadata?.fractured,
      modHashes?.fractured
    ),
    explicitMods: parseModBlock(
      result.item.explicitMods,
      void 0,
      modMetadata?.explicit,
      modHashes?.explicit
    ),
    craftedMods: parseModBlock(
      result.item.craftedMods,
      void 0,
      modMetadata?.crafted,
      modHashes?.crafted
    ),
    desecratedMods: parseModBlock(
      result.item.desecratedMods,
      8731 /* Desecrated */,
      modMetadata?.desecrated,
      modHashes?.desecrated
    ),
    mutatedMods: parseModBlock(
      result.item.mutatedMods,
      8733 /* Mutated */,
      modMetadata?.mutated,
      modHashes?.mutated
    ),
    pseudoMods: parseModBlock(
      result.item.pseudoMods,
      void 0,
      modMetadata?.pseudo,
      modHashes?.pseudo
    )
  };
}
function parseModBlock(translated, color = 1 /* Augmented */, mods, hashes) {
  if (!translated) return void 0;
  if (!translated.length) return [];
  if (typeof translated[0] === "string") {
    return translated.map((s2, index) => {
      const tier = getTier(index, mods, hashes);
      return { text: parseAffixStrings(s2), color, tier };
    });
  }
  return translated.map((s2) => {
    return {
      text: parseAffixStrings(s2.description),
      color,
      tier: getTierV2(s2.mods)
    };
  });
}
function getTier(displayIndex, mods, hashes) {
  if (!mods?.length) return;
  const hashEntry = hashes?.[displayIndex];
  if (!hashEntry) return;
  const modIndexes = hashEntry[1];
  if (!modIndexes) return;
  return modIndexes.map((modIndex) => mods[modIndex]?.tier).filter((tier) => tier != null).join(" + ");
}
function getTierV2(mods) {
  if (!mods?.length) return;
  return mods.map((mod) => mod.tier).join(" + ");
}
function buildNameBlock(extended, props) {
  const block = [];
  if (!props || !extended) return block;
  if (props) {
    let hasDamage = false;
    for (const prop of props) {
      const { name, values, type } = prop;
      let text;
      switch (type) {
        // TODO: swap to dps from extended
        case 9 /* WeaponPhysicalDamage */:
          block.push({
            text: "item.physical_dps",
            value: extended.pdps,
            color: useColor(extended.pdps_aug)
          });
          hasDamage = true;
          continue;
        case 10 /* WeaponElementalDamage */:
          block.push({
            text: "item.elemental_dps",
            value: extended.edps,
            color: useColor(extended.edps_aug)
          });
          hasDamage = true;
          continue;
        case 16 /* ArmourReduction */:
          block.push({
            text: "item.armour",
            value: extended.ar,
            color: useColor(extended.ar_aug) || values[0][1]
          });
          continue;
        case 17 /* ArmourEvasion */:
          block.push({
            text: "item.evasion_rating",
            value: extended.ev,
            color: useColor(extended.ev_aug) || values[0][1]
          });
          continue;
        case 18 /* ArmourEnergyShield */:
          block.push({
            text: "item.energy_shield",
            value: extended.es,
            color: useColor(extended.es_aug) || values[0][1]
          });
          continue;
        case 54 /* ArmourWard */:
          block.push({
            text: "item.runic_ward",
            value: extended.ward,
            color: useColor(extended.ward_aug) || values[0][1]
          });
          continue;
        case 6 /* Quality */:
          text = `${parseAffixStrings(name)}: {0}`;
          break;
        case 13 /* WeaponSpeed */:
          text = "item.aps";
          break;
        case 12 /* WeaponCriticalChance */:
          text = "item.crit";
          break;
        case 97 /* WeaponReloadTime */:
          text = "item.reload_time";
          break;
        case 15 /* ShieldBlock */:
          text = "item.block";
          break;
        case 25 /* Spirit */:
          text = "item.spirit";
          break;
        // map stuffs
        case 1 /* MapTier */:
          text = "item.map_tier";
          break;
        case 98 /* MapPortals */:
          text = "item.map_revives";
          break;
        case 4 /* MapPackSizeBonus */:
          text = "item.map_pack_size";
          break;
        case 102 /* MapMagicMonstersQuantityBonus */:
          text = "item.map_magic_monsters";
          break;
        case 103 /* MapRareMonstersQuantityBonus */:
          text = "item.map_rare_monsters";
          break;
        case 66 /* MapMapItemDropChanceBonus */:
          text = "item.map_drop_chance";
          break;
        case 3 /* MapRarityBonus */:
          text = "item.map_item_rarity";
          break;
        case 100 /* MapGoldQuantityBonus */:
          text = "item.map_gold";
          break;
        case 2 /* MapQuantityBonus */:
          break;
      }
      block.push({
        text: text ?? `${parseAffixStrings(name)} `,
        // if we have a value, there should only be one probably...
        value: values.length ? values[0][0] : "",
        color: values.length ? values[0][1] : 0 /* White */
      });
    }
    if (hasDamage) {
      const dpsIndex = block.findIndex((line) => line.text.includes("dps"));
      block.splice(dpsIndex, 0, {
        text: "item.total_dps",
        value: extended.dps,
        color: useColor(extended.dps_aug)
      });
    }
    return block;
  }
  function useColor(use) {
    return use ? 1 /* Augmented */ : 0 /* White */;
  }
}
function buildItemProps(ilvl, requirements) {
  if (!ilvl && !requirements) return;
  const block = [];
  if (ilvl) {
    block.push({
      text: "item.item_level",
      value: ilvl,
      color: 0 /* White */
    });
  }
  if (requirements && requirements.length) {
    let value = requirements[0].values[0][0];
    if (requirements.length > 1) {
      value = parseAffixStrings(
        `${value}, ${requirements.slice(1).map((r) => `${r.values[0][0]} ${r.name}`).join(", ")}`
      );
    }
    block.push({
      // no colon for req
      text: `${parseAffixStrings(requirements[0].name)} `,
      value,
      color: 0 /* White */
    });
  }
  return block;
}
function buildGrantSkillBlock(skills) {
  if (!skills || skills.length === 0) return [];
  const block = [];
  for (const skill of skills) {
    block.push({
      text: `${parseAffixStrings(skill.name)}: `,
      value: parseAffixStrings(skill.values[0][0]),
      color: skill.values[0][1]
    });
  }
  return block;
}
var EASY_LEGACY_DUPLICATE_TO_FILTER = /* @__PURE__ */ new Map([
  [3, { count: 1, values: [{ min: 4 }] }],
  [2, { count: 4, values: [{ min: 1 }, { min: 2 }, { min: 3 }] }],
  [1, { count: 7, values: [{ min: 1 }, { min: 2 }, { max: 2 }] }]
]);
function buildFilterWithValue(inFilter, inRoll) {
  if (!inRoll) {
    return tradeIdToQuery(inFilter.tradeId[0], inFilter);
  }
  const newFilter = {
    ...inFilter,
    roll: {
      ...inRoll,
      dp: false,
      isNegated: false,
      default: { min: inRoll.value, max: inRoll.value }
    }
  };
  return tradeIdToQuery(newFilter.tradeId[0], newFilter);
}
function buildMageBloodNotFilter(duplicateStat, legacyOfStats, qAnd) {
  const countFilter = {
    type: "count",
    filters: []
  };
  const knownCount = legacyOfStats.filter((s2) => !s2.disabled).length;
  const dupCount = duplicateStat.roll.min ?? duplicateStat.roll.value;
  if (dupCount + knownCount > 4) {
    throw new Error(
      "not valid Mageblood, reduce duplicates or unselect a Legacy"
    );
  }
  if (duplicateStat.disabled) {
    qAnd.filters.push(
      ...legacyOfStats.map((s2) => buildFilterWithValue(s2, void 0))
    );
    return;
  }
  if (dupCount === 0) {
    qAnd.filters.push(
      ...legacyOfStats.map((s2) => buildFilterWithValue(s2, void 0))
    );
    return;
  }
  if (knownCount + dupCount === 4) {
    if (dupCount === 3) {
      qAnd.filters.push(
        ...legacyOfStats.map(
          (s2) => buildFilterWithValue(s2, { value: 4, min: 4, max: void 0 })
        )
      );
      return;
    }
    if (dupCount === 0) {
      qAnd.filters.push(
        ...legacyOfStats.map(
          (s2) => buildFilterWithValue(s2, { value: 1, min: 1, max: void 0 })
        )
      );
      return;
    }
    if (dupCount === 2 || dupCount === 1) {
      qAnd.filters.push(
        ...legacyOfStats.map((s2) => buildFilterWithValue(s2, void 0))
      );
      const dupFilter = EASY_LEGACY_DUPLICATE_TO_FILTER.get(dupCount);
      countFilter.value = {
        min: dupFilter.count
      };
      countFilter.filters.push(
        ...legacyOfStats.map((s2) => buildFilterWithValue(s2, void 0)).flatMap((legFilter) => {
          return dupFilter.values.map((v) => ({
            ...legFilter,
            value: { ...v }
          }));
        })
      );
      return countFilter;
    }
  }
  qAnd.filters.push(
    ...legacyOfStats.map((s2) => buildFilterWithValue(s2, void 0))
  );
  const someLegacy = legacyOfStats[0];
  const tradeId = someLegacy.tradeId[0].split("|")[0];
  const legacyTradeIds = someLegacy.sources[0].stat.stat.matchers.map(
    (m) => `${tradeId}|${m.value}`
  );
  countFilter.value = {
    min: 1
  };
  if (dupCount === 1) {
    countFilter.filters.push(
      ...legacyTradeIds.map((id) => ({
        id,
        value: { min: 2 }
      }))
    );
    return countFilter;
  }
  if (dupCount === 2) {
    countFilter.filters.push(
      ...legacyTradeIds.map((id) => ({
        id,
        value: { min: 1 }
      }))
    );
  }
  return countFilter;
}
var __testExports2 = {
  parseFetchResult
};

// core/ee2/web/price-check/filters/common.ts
function maxUsefulItemLevel(category) {
  const itemLevelCaps = {
    ["Wand" /* Wand */]: 81,
    ["Staff" /* Staff */]: 81,
    ["Relic" /* Relic */]: 80,
    ["TowerAugment" /* Tablet */]: 1,
    ["Jewel" /* Jewel */]: 1,
    ["Map" /* Map */]: 1
  };
  const maxUsefulItemLevel2 = category ? itemLevelCaps[category] ?? 82 : 82;
  return maxUsefulItemLevel2;
}
function likelyFinishedItem(item) {
  return item.rarity === "Unique" /* Unique */ || item.statsByType.some((calc) => calc.type === "crafted" /* Crafted */) || item.quality === 20 && !item.qualityType || // quality > 20 can be used for selling bases, quality < 20 drops sometimes
  !itemIsModifiable(item);
}
function hasCraftingValue(item) {
  return itemIsModifiable(item) && // Base useful crafting item (synth and influence not in poe2 yet though)
  (item.isSynthesised || item.isFractured || item.influences.length || // Clusters (deprecated)
  item.category === "Cluster Jewel" /* ClusterJewel */ || // Jewels
  item.category === "Jewel" /* Jewel */ && item.rarity === "Magic" /* Magic */ || // High ilvl (minus 15, seems like low ilevel ones still kinda sell?)
  item.itemLevel >= maxUsefulItemLevel(item.category) - 15 || // is exceptional item
  item.augmentSockets && item.augmentSockets.current > item.augmentSockets.normal || item.quality && item.quality > 20);
}
function explicitModifierCount(item) {
  const randomMods = item.newMods.filter(
    (mod) => EXPLICIT_MOD_TYPES.has(mod.info.type)
  );
  if (randomMods.length === 0) {
    return { prefixes: 0, suffixes: 0, total: 0 };
  }
  const prefixes = randomMods.filter(
    (mod) => mod.info.generation === "prefix"
  ).length;
  const suffixes = randomMods.filter(
    (mod) => mod.info.generation === "suffix"
  ).length;
  return {
    prefixes,
    suffixes,
    total: prefixes + suffixes
  };
}

// core/ee2/web/price-check/filters/create-item-filters.ts
var SPECIAL_SUPPORT_GEM = [
  "Empower Support",
  "Enlighten Support",
  "Enhance Support"
];
var CATEGORIES_WITH_USEFUL_QUALITY = /* @__PURE__ */ new Set([
  "Flask" /* Flask */,
  "Charm" /* Charm */,
  "Tincture" /* Tincture */,
  ...WEAPON,
  ...ARMOUR
]);
function createFilters(item, opts) {
  performance.mark("create-item-filters-start");
  const filters = {
    searchExact: {},
    trade: {
      offline: false,
      onlineInLeague: false,
      listingType: opts.listingType ?? "securable",
      listed: void 0,
      currency: opts.currency,
      league: opts.league,
      collapseListings: opts.collapseListings
    }
  };
  if (item.category && GEM.has(item.category) && !tradeTag(item)) {
    return createGemFilters(item, filters, opts);
  }
  if (item.category === "UncutSkillGem" /* UncutGem */) {
    return createUncutGemFilters(item, filters, opts);
  }
  if (item.category === "Currency" /* Currency */ && item.trials) {
    return createTrialsFilters(item, filters, opts);
  }
  if (item.category === "Captured Beast" /* CapturedBeast */) {
    filters.searchExact = {
      baseType: item.info.name,
      baseTypeTrade: item.info.refName
      // NOTE: always English on trade
    };
    return filters;
  }
  if (item.stackSize || tradeTag(item)) {
    filters.stackSize = {
      value: item.stackSize?.value || 1,
      disabled: !(item.stackSize && item.stackSize.value > 1 && opts.activateStockFilter)
    };
  }
  if (item.category === "Invitation" /* Invitation */) {
    filters.searchExact = {
      baseType: item.info.name,
      baseTypeTrade: t(opts, item.info)
    };
    return filters;
  }
  if (item.category === "Metamorph Sample" /* MetamorphSample */) {
    filters.searchExact = {
      baseType: item.info.name,
      baseTypeTrade: t(opts, item.info)
    };
    filters.itemLevel = {
      value: item.itemLevel,
      disabled: false
    };
    return filters;
  }
  if (item.category === "Divination Card" /* DivinationCard */ || item.category === "Currency" /* Currency */ || item.info.refName === "Charged Compass") {
    filters.searchExact = {
      baseType: item.info.name,
      baseTypeTrade: t(opts, item.info)
    };
    if (item.info.refName === "Chronicle of Atzoatl") {
      filters.areaLevel = {
        value: floorToBracket(item.areaLevel, [1, 68, 73, 75, 78, 80]),
        disabled: false
      };
    }
    if (item.info.refName === "Mirrored Tablet" || item.info.refName === "Forbidden Tome") {
      filters.areaLevel = {
        value: item.areaLevel,
        disabled: false
      };
    }
    if (item.info.refName === "Filled Coffin") {
      filters.itemLevel = {
        value: item.itemLevel,
        disabled: false
      };
    }
    return filters;
  }
  if (item.category === "Map" /* Map */) {
    if (item.rarity === "Unique" /* Unique */ && item.info.unique) {
      filters.searchExact = {
        name: item.info.name,
        nameTrade: t(opts, item.info),
        baseTypeTrade: t(opts, ITEM_BY_REF("ITEM", item.info.unique.base)[0])
      };
    } else {
      filters.searchExact = {
        baseType: item.info.name,
        baseTypeTrade: t(opts, item.info)
      };
      filters.searchRelaxed = {
        category: item.category,
        disabled: false
      };
    }
    if (item.mapBlighted) {
      filters.mapBlighted = { value: item.mapBlighted };
    }
    filters.mapTier = {
      value: item.mapTier,
      disabled: false
    };
  } else if (item.info.refName === "Expedition Logbook") {
    filters.searchExact = {
      baseType: item.info.name,
      baseTypeTrade: t(opts, item.info)
    };
    filters.areaLevel = {
      // Seems like flooring area level doesn't quite matter for poe2
      // value: floorToBracket(item.areaLevel!, [1, 68, 73, 79, 83]),
      value: item.areaLevel,
      disabled: false
    };
  } else if (item.category === "Heist Blueprint" /* HeistBlueprint */) {
    filters.searchRelaxed = {
      category: item.category,
      disabled: true
      // TODO: blocked by https://www.pathofexile.com/forum/view-thread/3109852
    };
    filters.searchExact = {
      baseType: item.info.name,
      baseTypeTrade: t(opts, item.info)
    };
    filters.areaLevel = {
      value: item.areaLevel,
      disabled: false
    };
    if (item.heist?.wingsRevealed) {
      filters.heistWingsRevealed = {
        value: item.heist.wingsRevealed,
        disabled: false
      };
    }
  } else if (item.rarity === "Unique" /* Unique */ && item.info.unique) {
    filters.searchExact = {
      name: item.info.name,
      nameTrade: t(opts, item.info),
      baseTypeTrade: t(opts, ITEM_BY_REF("ITEM", item.info.unique.base)[0])
    };
  } else {
    filters.searchExact = {
      baseType: item.info.name,
      baseTypeTrade: t(opts, item.info)
    };
    if (item.category && CATEGORY_TO_TRADE_ID.has(item.category)) {
      let disabled = opts.exact;
      if (item.category === "Cluster Jewel" /* ClusterJewel */) {
        disabled = true;
      } else if (item.category === "Sanctum Relic" /* SanctumRelic */ || item.category === "Charm" /* Charm */) {
        disabled = false;
      }
      filters.searchRelaxed = {
        category: item.category,
        disabled
      };
    }
  }
  if (item.sentinelCharge != null) {
    filters.sentinelCharge = {
      value: item.sentinelCharge,
      disabled: false
    };
  }
  if (item.quality) {
    if (item.quality >= 20 && item.category === "Flask" /* Flask */) {
      filters.quality = {
        value: item.quality,
        disabled: item.quality <= 20
      };
    } else if (
      // Require Exceptional quality for non-flasks (most will be 20 anyways so can be ignored)
      item.quality > 20 && item.category && CATEGORIES_WITH_USEFUL_QUALITY.has(item.category)
    ) {
      filters.quality = {
        value: item.quality,
        // Not by default if rare, since most of craft is likely already done (and don't care about it on finished items)
        disabled: item.rarity === "Rare" /* Rare */
      };
    } else if (item.category === "Charm" /* Charm */) {
      filters.quality = {
        value: item.quality,
        disabled: item.quality < 10
      };
    }
  }
  if (item.gemSockets?.linked) {
    filters.linkedSockets = {
      value: item.gemSockets.linked,
      disabled: false
    };
  }
  if (item.gemSockets?.white) {
    filters.whiteSockets = {
      value: item.gemSockets.white,
      disabled: false
    };
  }
  if (item.augmentSockets) {
    if (item.augmentSockets.current) {
      filters.augmentSockets = {
        value: item.augmentSockets.current,
        disabled: item.augmentSockets.current <= item.augmentSockets.normal && !item.isCorrupted
      };
    }
  }
  if (!filters.itemEditorSelection) {
    filters.itemEditorSelection = {
      disabled: true,
      editing: false,
      value: "None"
    };
  }
  if (item.requires && item.rarity === "Rare" /* Rare */ && !opts.exact) {
    if (item.requires.level && item.requires.level <= 75 && item.itemLevel && item.itemLevel <= 75) {
      filters.requires = {
        level: {
          value: item.requires.level,
          disabled: true
        }
      };
    }
  }
  const forAdornedJewel = item.rarity === "Magic" /* Magic */ && // item.isCorrupted && -- let the buyer corrupt
  (item.category === "Jewel" /* Jewel */ || item.category === "Abyss Jewel" /* AbyssJewel */);
  if (!item.isUnmodifiable && // Ignore waystones now(prev tablets) since if  there is one that is corrupted with right mods buyer wont care
  item.category !== "Map" /* Map */ && (item.rarity === "Normal" /* Normal */ || item.rarity === "Magic" /* Magic */ || item.rarity === "Rare" /* Rare */ || item.rarity === "Unique" /* Unique */)) {
    filters.corrupted = {
      value: item.isCorrupted,
      exact: forAdornedJewel
    };
  }
  if (forAdornedJewel) {
    filters.rarity = {
      value: "magic"
    };
  } else if (item.rarity === "Normal" /* Normal */ && item.info.refName !== "Idol of Estazunti" && opts.exact) {
    filters.rarity = {
      value: "normal"
    };
  } else if (item.rarity === "Magic" /* Magic */ && opts.exact && // Ignore tablet since they should be compared to rare ones
  item.category !== "TowerAugment" /* Tablet */) {
    filters.rarity = {
      value: "magic"
    };
  } else if (item.rarity === "Normal" /* Normal */ || item.rarity === "Magic" /* Magic */ || item.rarity === "Rare" /* Rare */) {
    filters.rarity = {
      value: "nonunique"
    };
  }
  if (item.isMirrored) {
    filters.mirrored = { disabled: false };
  }
  if (item.isSanctified) {
    filters.sanctified = { disabled: false };
  }
  if (!item.isFractured && opts.exact) {
    filters.fractured = { value: false };
  }
  if (item.isFoil) {
    filters.foil = { disabled: true };
  }
  if (item.influences.length && item.influences.length <= 2) {
    filters.influences = item.influences.map((influence) => ({
      value: influence,
      disabled: !opts.exact
    }));
  }
  if (item.itemLevel) {
    if (maxUsefulItemLevel(item.category) !== 1 && item.rarity !== "Unique" /* Unique */ && item.category !== "Map" /* Map */ && item.category !== "Heist Blueprint" /* HeistBlueprint */ && item.category !== "Heist Contract" /* HeistContract */ && item.category !== "Memory Line" /* MemoryLine */ && item.info.refName !== "Expedition Logbook") {
      if (item.category === "Cluster Jewel" /* ClusterJewel */) {
        filters.itemLevel = {
          value: floorToBracket(item.itemLevel, [1, 50, 68, 75, 84]),
          max: ceilToBracket(item.itemLevel, [100, 74, 67, 49]),
          disabled: !opts.exact
        };
      } else {
        filters.itemLevel = {
          value: Math.min(item.itemLevel, maxUsefulItemLevel(item.category)),
          disabled: !opts.exact || item.category === "Flask" /* Flask */ || item.category === "Charm" /* Charm */
        };
      }
    }
    if (item.rarity === "Unique" /* Unique */) {
      if (item.isUnidentified && item.info.refName === "Watcher's Eye") {
        filters.itemLevel = {
          value: item.itemLevel,
          disabled: false
        };
      }
      if (item.itemLevel >= 75 && [
        "Agnerod",
        "Agnerod East",
        "Agnerod North",
        "Agnerod South",
        "Agnerod West"
      ].includes(item.info.refName)) {
        const normalizedLvl = item.itemLevel >= 82 ? 82 : item.itemLevel >= 80 ? 80 : item.itemLevel >= 78 ? 78 : 75;
        filters.itemLevel = {
          value: normalizedLvl,
          disabled: false
        };
      }
    }
  }
  if (item.isUnidentified) {
    if (item.unidentifiedTier) {
      filters.unidentifiedTier = {
        value: item.unidentifiedTier,
        disabled: item.unidentifiedTier < 5
      };
    } else {
      filters.unidentified = {
        value: true,
        disabled: item.rarity !== "Unique" /* Unique */
      };
    }
  }
  if (item.isVeiled) {
    filters.veiled = {
      statRefs: item.statsByType.filter((calc) => calc.type === "veiled" /* Veiled */).map((calc) => calc.stat.ref),
      veiledCount: item.newMods.filter(
        (m) => m.info.type === "veiled" /* Veiled */
      ).length,
      disabled: item.rarity !== "Unique" /* Unique */
    };
    if (item.rarity !== "Unique" /* Unique */) {
      if (filters.itemLevel) {
        filters.itemLevel.disabled = false;
      }
    }
  }
  if ((item.rarity === "Normal" /* Normal */ || item.rarity === "Magic" /* Magic */ || item.rarity === "Rare" /* Rare */ || item.rarity === "Unique" /* Unique */) && item.augmentSockets && item.augmentSockets.empty > 0) {
    filters.tempAugmentStorage = [];
  }
  return filters;
}
function createGemFilters(item, filters, opts) {
  if (!item.info.gem.transfigured) {
    filters.searchExact = {
      baseType: item.info.name,
      baseTypeTrade: t(opts, item.info)
    };
  } else {
    const normalGem = ITEM_BY_REF("GEM", item.info.gem.normalVariant)[0];
    filters.searchExact = {
      baseType: item.info.name,
      baseTypeTrade: t(opts, normalGem)
    };
    filters.discriminator = {
      trade: item.info.tradeDisc
    };
  }
  filters.corrupted = {
    value: item.isCorrupted
  };
  if (item.info.gem.awakened) {
    filters.gemLevel = {
      value: item.gemLevel,
      disabled: item.gemLevel < 5
    };
    if (item.isCorrupted && item.quality) {
      filters.quality = {
        value: item.quality,
        disabled: item.quality < 20
      };
    }
    return filters;
  }
  if (SPECIAL_SUPPORT_GEM.includes(item.info.refName)) {
    filters.gemLevel = {
      value: item.gemLevel,
      disabled: item.gemLevel < 3
    };
    if (item.isCorrupted && item.quality) {
      filters.quality = {
        value: item.quality,
        disabled: true
      };
    }
    return filters;
  }
  if (item.gemSockets) {
    filters.socketNumber = {
      value: item.gemSockets.number,
      disabled: item.gemSockets.number < 3
    };
  }
  if (item.quality) {
    filters.quality = {
      value: item.quality,
      disabled: item.quality < 16
    };
  }
  filters.gemLevel = {
    value: item.gemLevel,
    disabled: item.gemLevel < 19
  };
  return filters;
}
function createUncutGemFilters(item, filters, opts) {
  const normalGem = ITEM_BY_REF("ITEM", item.info.refName)[0];
  filters.searchExact = {
    baseType: item.info.name,
    baseTypeTrade: t(opts, normalGem)
  };
  const range = item.gemLevel < 18 && item.info.refName !== "Uncut Support Gem" ? 1 : 0;
  filters.gemLevel = {
    value: item.gemLevel - range,
    disabled: false
  };
  if (range) {
    filters.gemLevel.max = item.gemLevel + range;
  }
  return filters;
}
function createTrialsFilters(item, filters, opts) {
  const refName = item.info.refName;
  filters.searchExact = {
    baseType: item.info.name,
    baseTypeTrade: t(opts, item.info)
  };
  const fixedAreaLevel = ascendancyPointsByAreaLevel(refName, item.areaLevel);
  filters.awardedAscendancyPoints = {
    value: fixedAreaLevel,
    disabled: false
  };
  filters.areaLevel = {
    value: item.areaLevel,
    disabled: false
  };
  if (refName === "Inscribed Ultimatum" && item.trials?.ultimatumHint) {
    filters.ultimatumHint = {
      value: item.trials.ultimatumHint,
      disabled: true
    };
  }
  return filters;
}
var ASCENDANCY_POINTS = {
  "Inscribed Ultimatum": {
    1: 1,
    2: 60,
    3: 75
  },
  "Djinn Barya": {
    1: 1,
    2: 45,
    3: 60,
    4: 75
  }
};
function areaLevelByAscendancyPoints(refName, points) {
  if (!(refName in ASCENDANCY_POINTS)) {
    return 0;
  }
  const maxPossiblePoints = refName === "Inscribed Ultimatum" ? 3 : 4;
  if (points < 1) {
    return 1;
  } else if (points > maxPossiblePoints) {
    return 75;
  }
  const trialLevels = ASCENDANCY_POINTS[refName];
  return trialLevels[points];
}
function ascendancyPointsByAreaLevel(refName, areaLevel) {
  if (!(refName in ASCENDANCY_POINTS)) {
    return 0;
  }
  const maxPossiblePoints = refName === "Inscribed Ultimatum" ? 3 : 4;
  if (areaLevel < 1) {
    return 1;
  } else if (areaLevel > 80) {
    return maxPossiblePoints;
  }
  for (let i = maxPossiblePoints; i >= 1; i--) {
    if (areaLevel >= ASCENDANCY_POINTS[refName][i]) {
      return i;
    }
  }
  return 1;
}
function t(opts, info) {
  return opts.useEn ? info.refName : info.name;
}
function floorToBracket(value, brackets) {
  let prev = brackets[0];
  for (const num of brackets) {
    if (num > value) {
      return prev;
    } else {
      prev = num;
    }
  }
  return prev;
}
function ceilToBracket(value, brackets) {
  let prev = brackets[0];
  for (const num of brackets) {
    if (num < value) {
      return prev;
    } else {
      prev = num;
    }
  }
  return prev;
}

// core/ee2/web/price-check/filters/util.ts
function decimalPlaces(value, dp) {
  if (typeof dp === "number") {
    return dp;
  } else if (!dp || Math.abs(value) >= 10) {
    return 0;
  } else {
    return Math.abs(value) < 2.3 ? 2 : 1;
  }
}
function roundRoll(value, dp) {
  const rounding = Math.pow(10, decimalPlaces(value, dp));
  return Math.trunc(value * rounding) / rounding;
}
function percentRoll(value, p, method, dp = false) {
  const res = value + Math.abs(value) * p / 100;
  const rounding = Math.pow(10, decimalPlaces(value, dp));
  return method((res + Number.EPSILON) * rounding) / rounding;
}
function percentRollDelta(value, delta, p, method, dp = false) {
  const res = value + delta * p / 100;
  const rounding = Math.pow(10, decimalPlaces(value, dp));
  return method((res + Number.EPSILON) * rounding) / rounding;
}

// core/ee2/web/price-check/filters/pseudo/item-property.ts
function filterItemProp(ctx) {
  if (ARMOUR.has(ctx.item.category)) {
    armourProps(ctx);
  }
  if (WEAPON.has(ctx.item.category)) {
    weaponProps(ctx);
  }
  if (ctx.item.category === "Map" /* Map */) {
    mapProps(ctx);
  }
}
function filterBasePercentile(ctx) {
  if (ctx.item.basePercentile != null) {
    ctx.filters.push(
      propToFilter(
        {
          ref: "Base Percentile: #%",
          tradeId: "item.base_percentile",
          roll: { min: 0, max: 100, value: ctx.item.basePercentile },
          sources: [],
          disabled: ctx.item.basePercentile < 50
        },
        ctx
      )
    );
  }
}
var ARMOUR_STATS = /* @__PURE__ */ new Set([
  ...QUALITY_STATS.ARMOUR.flat,
  ...QUALITY_STATS.EVASION.flat,
  ...QUALITY_STATS.ENERGY_SHIELD.flat,
  ...QUALITY_STATS.WARD.flat,
  ...QUALITY_STATS.ARMOUR.incr,
  ...QUALITY_STATS.EVASION.incr,
  ...QUALITY_STATS.ENERGY_SHIELD.incr,
  ...QUALITY_STATS.WARD.incr,
  stat("#% increased Block chance")
]);
function armourProps(ctx) {
  const { item } = ctx;
  if (item.armourAR) {
    const totalQ20 = propAt20Quality(item.armourAR, QUALITY_STATS.ARMOUR, item);
    ctx.filters.push(
      propToFilter(
        {
          ref: "Armour: #",
          tradeId: "item.armour",
          roll: totalQ20.roll,
          sources: totalQ20.sources,
          disabled: !isSingleAttrArmour(item)
        },
        ctx
      )
    );
  }
  if (item.armourEV) {
    const totalQ20 = propAt20Quality(
      item.armourEV,
      QUALITY_STATS.EVASION,
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Evasion Rating: #",
          tradeId: "item.evasion_rating",
          roll: totalQ20.roll,
          sources: totalQ20.sources,
          disabled: !isSingleAttrArmour(item)
        },
        ctx
      )
    );
  }
  if (item.armourES) {
    const totalQ20 = propAt20Quality(
      item.armourES,
      QUALITY_STATS.ENERGY_SHIELD,
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Energy Shield: #",
          tradeId: "item.energy_shield",
          roll: totalQ20.roll,
          sources: totalQ20.sources,
          disabled: !isSingleAttrArmour(item)
        },
        ctx
      )
    );
  }
  if (item.armourBLOCK) {
    const block = calcPropBounds(
      item.armourBLOCK,
      { flat: [], incr: ["#% increased Block chance"] },
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Block: #%",
          tradeId: "item.block",
          roll: block.roll,
          sources: block.sources,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.armourRW) {
    const runicWard = calcPropBounds(item.armourRW, QUALITY_STATS.WARD, item);
    ctx.filters.push(
      propToFilter(
        {
          ref: "Runic Ward: #",
          tradeId: "item.runic_ward",
          roll: runicWard.roll,
          sources: runicWard.sources,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.armourAR || item.armourEV || item.armourES || item.armourRW || item.armourBLOCK) {
    removeUsedStats(ctx, ARMOUR_STATS);
  }
}
var WEAPON_STATS = /* @__PURE__ */ new Set([
  ...QUALITY_STATS.PHYSICAL_DAMAGE.flat,
  ...QUALITY_STATS.PHYSICAL_DAMAGE.incr,
  stat("#% increased Attack Speed"),
  stat("#% to Critical Hit Chance"),
  // stat('Adds # to # Chaos Damage'),
  stat("Adds # to # Lightning Damage"),
  stat("Adds # to # Cold Damage"),
  stat("Adds # to # Fire Damage"),
  stat("#% increased Spirit")
]);
function weaponProps(ctx) {
  const { item } = ctx;
  const attackSpeed = calcPropBounds(
    item.weaponAS ?? 0,
    { incr: ["#% increased Attack Speed"], flat: [] },
    item
  );
  const physQ20 = propAt20Quality(
    item.weaponPHYSICAL ?? 0,
    QUALITY_STATS.PHYSICAL_DAMAGE,
    item
  );
  const pdpsQ20 = {
    value: physQ20.roll.value * attackSpeed.roll.value,
    min: physQ20.roll.min * attackSpeed.roll.min,
    max: physQ20.roll.max * attackSpeed.roll.max
  };
  const eleDmg = calcPropBounds(
    item.weaponELEMENTAL ?? 0,
    {
      flat: [
        "Adds # to # Lightning Damage",
        "Adds # to # Cold Damage",
        "Adds # to # Fire Damage"
      ],
      incr: []
    },
    item
  );
  const fireDmg = calcPropBounds(
    item.weaponFIRE ?? 0,
    {
      flat: ["Adds # to # Fire Damage"],
      incr: []
    },
    item
  );
  const coldDmg = calcPropBounds(
    item.weaponCOLD ?? 0,
    {
      flat: ["Adds # to # Cold Damage"],
      incr: []
    },
    item
  );
  const lightningDmg = calcPropBounds(
    item.weaponLIGHTNING ?? 0,
    {
      flat: ["Adds # to # Lightning Damage"],
      incr: []
    },
    item
  );
  const edps = {
    value: eleDmg.roll.value * attackSpeed.roll.value,
    min: eleDmg.roll.min * attackSpeed.roll.min,
    max: eleDmg.roll.max * attackSpeed.roll.max
  };
  const dps = {
    value: pdpsQ20.value + edps.value,
    min: pdpsQ20.min + edps.min,
    max: pdpsQ20.max + edps.max
  };
  const fireDps = {
    value: fireDmg.roll.value * attackSpeed.roll.value,
    min: fireDmg.roll.min * attackSpeed.roll.min,
    max: fireDmg.roll.max * attackSpeed.roll.max
  };
  const coldDps = {
    value: coldDmg.roll.value * attackSpeed.roll.value,
    min: coldDmg.roll.min * attackSpeed.roll.min,
    max: coldDmg.roll.max * attackSpeed.roll.max
  };
  const lightningDps = {
    value: lightningDmg.roll.value * attackSpeed.roll.value,
    min: lightningDmg.roll.min * attackSpeed.roll.min,
    max: lightningDmg.roll.max * attackSpeed.roll.max
  };
  if (item.weaponELEMENTAL) {
    const elementalInfo = {};
    if (fireDps.value !== 0)
      elementalInfo[INTERNAL_TRADE_IDS[13]] = shortRollToFilter(
        fireDps,
        ctx.searchInRange,
        item
      );
    if (coldDps.value !== 0)
      elementalInfo[INTERNAL_TRADE_IDS[14]] = shortRollToFilter(
        coldDps,
        ctx.searchInRange,
        item
      );
    if (lightningDps.value !== 0)
      elementalInfo[INTERNAL_TRADE_IDS[15]] = shortRollToFilter(
        lightningDps,
        ctx.searchInRange,
        item
      );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Total DPS: #",
          tradeId: "item.total_dps",
          roll: dps,
          sources: [eleDmg.sources, physQ20.sources].flat(),
          disabled: false
        },
        ctx
      )
    );
    const elementalFilter = propToFilter(
      {
        ref: "Elemental DPS: #",
        tradeId: "item.elemental_dps",
        roll: edps,
        sources: eleDmg.sources,
        disabled: edps.value / dps.value < 0.15,
        hidden: edps.value / dps.value < 0.15 ? "filters.hide_ele_dps" : void 0,
        option: {
          value: 0 /* Any */
        }
      },
      ctx
    );
    if (Object.keys(elementalInfo).length) {
      elementalInfo[INTERNAL_TRADE_IDS[12]] = elementalFilter.roll;
      elementalFilter.additionalInfo = {
        elementalInfo
      };
    }
    ctx.filters.push(elementalFilter);
  }
  if (item.weaponPHYSICAL) {
    ctx.filters.push(
      propToFilter(
        {
          ref: "Physical DPS: #",
          tradeId: "item.physical_dps",
          roll: pdpsQ20,
          sources: physQ20.sources,
          disabled: !isPdpsImportant(item) || pdpsQ20.value / dps.value < 0.67,
          hidden: pdpsQ20.value / dps.value < 0.67 ? "filters.hide_phys_dps" : void 0
        },
        ctx
      )
    );
  }
  if (item.weaponAS) {
    ctx.filters.push(
      propToFilter(
        {
          ref: "Attacks per Second: #",
          tradeId: "item.aps",
          roll: attackSpeed.roll,
          sources: attackSpeed.sources,
          dp: true,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.weaponCRIT) {
    const critChance = calcPropBounds(
      item.weaponCRIT,
      {
        incr: ["#% increased Critical Hit Chance"],
        flat: ["#% to Critical Hit Chance"]
      },
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Critical Hit Chance: #%",
          tradeId: "item.crit",
          roll: critChance.roll,
          sources: critChance.sources,
          dp: true,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.weaponRELOAD) {
    const reloadTime = calcPropBounds(
      item.weaponRELOAD,
      {
        incr: ["#% increased Attack Speed"],
        flat: []
      },
      item,
      // Inverted since lower is better for reload time
      true
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Reload Time: #",
          tradeId: "item.reload_time",
          roll: reloadTime.roll,
          sources: reloadTime.sources,
          dp: true,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.weaponSPIRIT) {
    const spirit = calcPropBounds(
      item.weaponSPIRIT,
      { flat: [], incr: ["#% increased Spirit"] },
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Spirit: #%",
          tradeId: "item.spirit",
          roll: spirit.roll,
          sources: spirit.sources,
          disabled: false
        },
        ctx
      )
    );
  }
  if (item.weaponAS || item.weaponCRIT || item.weaponELEMENTAL || item.weaponPHYSICAL || item.weaponSPIRIT) {
    removeUsedStats(ctx, WEAPON_STATS);
  }
}
function mapProps(ctx) {
  const { item } = ctx;
  if (item.mapRevives) {
    const revives = calcPropBounds(
      item.mapRevives,
      { flat: [], incr: [] },
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Revives Available: #",
          tradeId: "item.map_revives",
          roll: revives.roll,
          sources: revives.sources,
          disabled: true,
          hidden: "filters.hide_revives"
        },
        ctx
      )
    );
  }
  if (item.mapPackSize) {
    const packSize = calcPropBounds(
      item.mapPackSize,
      { flat: [], incr: [] },
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Monster Pack Size: #",
          tradeId: "item.map_pack_size",
          roll: packSize.roll,
          sources: packSize.sources,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.mapMagicMonsters) {
    const magicMonsters = calcPropBounds(
      item.mapMagicMonsters,
      { flat: [], incr: [] },
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Magic Monsters: #",
          tradeId: "item.map_magic_monsters",
          roll: magicMonsters.roll,
          sources: magicMonsters.sources,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.mapRareMonsters) {
    const rareMonsters = calcPropBounds(
      item.mapRareMonsters,
      { flat: [], incr: [] },
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Rare Monsters: #",
          tradeId: "item.map_rare_monsters",
          roll: rareMonsters.roll,
          sources: rareMonsters.sources,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.mapDropChance) {
    const dropChance = calcPropBounds(
      item.mapDropChance,
      { flat: [], incr: [] },
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Waystone Drop Chance: #%",
          tradeId: "item.map_drop_chance",
          roll: dropChance.roll,
          sources: dropChance.sources,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.mapItemRarity) {
    const itemRarity = calcPropBounds(
      item.mapItemRarity,
      { flat: [], incr: [] },
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Map Item Rarity: #%",
          tradeId: "item.map_item_rarity",
          roll: itemRarity.roll,
          sources: itemRarity.sources,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.mapGold) {
    const gold = calcPropBounds(item.mapGold, { flat: [], incr: [] }, item);
    ctx.filters.push(
      propToFilter(
        {
          ref: "Gold Found: #%",
          tradeId: "item.map_gold",
          roll: gold.roll,
          sources: gold.sources,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.mapMonsterRarity) {
    const itemRarity = calcPropBounds(
      item.mapMonsterRarity,
      { flat: [], incr: [] },
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Monster Rarity: #%",
          // yes rare monsters replaced trade id
          tradeId: "item.map_rare_monsters",
          roll: itemRarity.roll,
          sources: itemRarity.sources,
          disabled: true
        },
        ctx
      )
    );
  }
  if (item.mapEffectiveness) {
    const itemRarity = calcPropBounds(
      item.mapEffectiveness,
      { flat: [], incr: [] },
      item
    );
    ctx.filters.push(
      propToFilter(
        {
          ref: "Monster Effectiveness: #%",
          // yes magic monsters
          tradeId: "item.map_magic_monsters",
          roll: itemRarity.roll,
          sources: itemRarity.sources,
          disabled: true
        },
        ctx
      )
    );
  }
}
function removeUsedStats(ctx, stats) {
  ctx.statsByType = ctx.statsByType.filter((m) => !stats.has(m.stat.ref));
}
function isSingleAttrArmour(item) {
  return [item.armourAR, item.armourEV, item.armourES].filter(
    (value) => value != null
  ).length === 1 || // TODO: figure out if people are actually using hybrid in 2
  // originally this method was for 1 where people don't touch hybrid,
  // or when they do they only care about one type
  true;
}
function isPdpsImportant(item) {
  switch (item.category) {
    case "One Hand Axe" /* OneHandedAxe */:
    case "Two Hand Axe" /* TwoHandedAxe */:
    case "One Hand Sword" /* OneHandedSword */:
    case "Two Hand Sword" /* TwoHandedSword */:
    case "One Hand Mace" /* OneHandedMace */:
    case "Two Hand Mace" /* TwoHandedMace */:
    case "Bow" /* Bow */:
    case "Warstaff" /* Warstaff */:
    case "Crossbow" /* Crossbow */:
    case "Spear" /* Spear */:
    case "Flail" /* Flail */:
      return true;
    default:
      return false;
  }
}
function propToFilter(opts, ctx) {
  const stat2 = {
    ref: opts.ref,
    matchers: [{ string: opts.ref }],
    trade: { ids: { pseudo: [opts.tradeId] } },
    better: 1 /* PositiveRoll */
  };
  const filter = calculatedStatToFilter(
    {
      stat: stat2,
      type: "pseudo" /* Pseudo */,
      sources: [
        {
          modifier: {
            info: { type: "pseudo" /* Pseudo */, tags: [] },
            stats: []
          },
          stat: {
            stat: stat2,
            translation: stat2.matchers[0],
            roll: {
              dp: opts.dp ?? false,
              unscalable: false,
              ...opts.roll
            }
          },
          contributes: opts.roll
        }
      ]
    },
    ctx.searchInRange,
    ctx.item
  );
  filter.tag = "property" /* Property */;
  filter.sources = opts.sources;
  if (opts.disabled != null) filter.disabled = opts.disabled;
  if (opts.hidden != null) filter.hidden = opts.hidden;
  if (opts.option != null) filter.option = opts.option;
  return filter;
}

// core/ee2/web/price-check/filters/pseudo/index.ts
var RESISTANCES_INFO = [
  {
    ref: stat("#% to All Resistances"),
    elements: ["fire", "cold", "lightning"],
    chaos: true
  },
  {
    ref: stat("#% to all Elemental Resistances"),
    elements: ["fire", "cold", "lightning"]
  },
  { ref: stat("#% to Fire Resistance"), elements: ["fire"] },
  { ref: stat("#% to Cold Resistance"), elements: ["cold"] },
  { ref: stat("#% to Lightning Resistance"), elements: ["lightning"] },
  {
    ref: stat("#% to Fire and Lightning Resistances"),
    elements: ["fire", "lightning"]
  },
  { ref: stat("#% to Fire and Cold Resistances"), elements: ["fire", "cold"] },
  {
    ref: stat("#% to Cold and Lightning Resistances"),
    elements: ["cold", "lightning"]
  },
  { ref: stat("#% to Chaos Resistance"), elements: [], chaos: true },
  {
    ref: stat("#% to Fire and Chaos Resistances"),
    elements: ["fire"],
    chaos: true
  },
  {
    ref: stat("#% to Cold and Chaos Resistances"),
    elements: ["cold"],
    chaos: true
  },
  {
    ref: stat("#% to Lightning and Chaos Resistances"),
    elements: ["lightning"],
    chaos: true
  }
];
var ATTRIBUTES_INFO = [
  { ref: stat("# to all Attributes"), attributes: ["str", "dex", "int"] },
  { ref: stat("# to Strength"), attributes: ["str"] },
  { ref: stat("# to Dexterity"), attributes: ["dex"] },
  { ref: stat("# to Intelligence"), attributes: ["int"] },
  { ref: stat("# to Strength and Intelligence"), attributes: ["str", "int"] },
  { ref: stat("# to Strength and Dexterity"), attributes: ["str", "dex"] },
  { ref: stat("# to Dexterity and Intelligence"), attributes: ["dex", "int"] }
];
var PSEUDO_RULES = [
  {
    pseudo: stat("#% total to all Elemental Resistances"),
    disabled: true,
    group: "to_all_res",
    stats: RESISTANCES_INFO.filter((info) => info.elements.length).map(
      (info) => ({ ref: info.ref })
    ),
    mutate(filter) {
      filter.hidden = "filters.hide_total_all_res";
    }
  },
  {
    pseudo: stat("#% total Elemental Resistance"),
    disabled: false,
    stats: RESISTANCES_INFO.filter((info) => info.elements.length).map(
      (info) => ({ ref: info.ref, multiplier: info.elements.length })
    )
  },
  {
    pseudo: stat("#% total to Fire Resistance"),
    group: "to_x_ele_res",
    stats: RESISTANCES_INFO.filter(
      (info) => info.elements.includes("fire")
    ).map((info) => ({ ref: info.ref }))
  },
  {
    pseudo: stat("#% total to Cold Resistance"),
    group: "to_x_ele_res",
    stats: RESISTANCES_INFO.filter(
      (info) => info.elements.includes("cold")
    ).map((info) => ({ ref: info.ref }))
  },
  {
    pseudo: stat("#% total to Lightning Resistance"),
    group: "to_x_ele_res",
    stats: RESISTANCES_INFO.filter(
      (info) => info.elements.includes("lightning")
    ).map((info) => ({ ref: info.ref }))
  },
  {
    pseudo: stat("#% total to Chaos Resistance"),
    stats: RESISTANCES_INFO.filter((info) => info.chaos === true).map(
      (info) => ({ ref: info.ref })
    ),
    mutate(filter) {
      if (filter.sources.length === 1 && (filter.sources[0].modifier.info.type === "rune" /* Augment */ || filter.sources[0].modifier.info.type === "added-rune" /* AddedAugment */)) {
        filter.hidden = "filters.hide_crafted_chaos";
      } else {
        filter.disabled = false;
      }
    }
  },
  {
    pseudo: stat("+# total to all Attributes"),
    group: "to_all_attrs",
    stats: [
      { ref: stat("# to all Attributes") }
      // NOTE: not including other sources from `ATTRIBUTES_INFO`
    ]
  },
  {
    pseudo: stat("+# total to Strength"),
    group: "to_x_attr",
    stats: ATTRIBUTES_INFO.filter(
      (info) => info.attributes.includes("str")
    ).map((info) => ({ ref: info.ref }))
  },
  {
    pseudo: stat("+# total to Dexterity"),
    group: "to_x_attr",
    stats: ATTRIBUTES_INFO.filter(
      (info) => info.attributes.includes("dex")
    ).map((info) => ({ ref: info.ref }))
  },
  {
    pseudo: stat("+# total to Intelligence"),
    group: "to_x_attr",
    stats: ATTRIBUTES_INFO.filter(
      (info) => info.attributes.includes("int")
    ).map((info) => ({ ref: info.ref }))
  },
  {
    pseudo: stat("+# total maximum Life"),
    disabled: false,
    stats: [
      { ref: stat("# to maximum Life"), required: true },
      ...ATTRIBUTES_INFO.filter((info) => info.attributes.includes("str")).map(
        (info) => ({ ref: info.ref, multiplier: 2 })
      )
    ]
  },
  {
    pseudo: stat("+# total maximum Mana"),
    stats: [
      { ref: stat("# to maximum Mana"), required: true },
      ...ATTRIBUTES_INFO.filter((info) => info.attributes.includes("int")).map(
        (info) => ({ ref: info.ref, multiplier: 2 })
      )
    ]
  },
  // {
  //   pseudo: stat("# total maximum Spirit"),
  //   stats: [{ ref: stat("# to Spirit") }],
  // },
  {
    pseudo: stat("#% total increased maximum Energy Shield"),
    stats: [{ ref: stat("#% increased maximum Energy Shield") }]
  },
  {
    pseudo: stat("+# total maximum Energy Shield"),
    stats: [
      { ref: stat("# to maximum Energy Shield") }
      // global
    ]
  },
  // {
  //   pseudo: stat("#% total Attack Speed"),
  //   stats: [
  //     { ref: stat("#% increased Attack Speed") }, // global
  //     // { ref: stat('#% increased Attack and Cast Speed') }
  //   ],
  // },
  // {
  //   pseudo: stat("#% total Cast Speed"),
  //   stats: [
  //     { ref: stat("#% increased Cast Speed") },
  //     // { ref: stat('#% increased Attack and Cast Speed') }
  //   ],
  // },
  {
    pseudo: stat("#% increased Movement Speed"),
    stats: [{ ref: stat("#% increased Movement Speed") }],
    mutate(filter) {
      if (filter.sources.length !== 1 || filter.sources.length === 1 && filter.sources[0].modifier.info.type !== "implicit" /* Implicit */) {
        filter.disabled = false;
      }
    }
  },
  // {
  //   pseudo: stat("#% total increased Physical Damage"),
  //   stats: [{ ref: stat("#% increased Global Physical Damage") }],
  // },
  // {
  //   pseudo: stat("#% Global Critical Hit Chance"),
  //   group: "global_crit_chance",
  //   stats: [{ ref: stat("#% increased Global Critical Hit Chance") }],
  // },
  // {
  //   pseudo: stat("#% total Critical Hit Chance for Spells"),
  //   replaces: "global_crit_chance",
  //   stats: [
  //     {
  //       ref: stat("#% increased Spell Critical Hit Chance"),
  //       required: true,
  //     },
  //     { ref: stat("#% increased Global Critical Hit Chance") },
  //   ],
  // },
  // {
  //   pseudo: stat("#% Global Critical Hit Multiplier"),
  //   stats: [{ ref: stat("#% to Global Critical Hit Multiplier") }],
  // },
  // {
  //   pseudo: stat("#% increased Elemental Damage"),
  //   group: "incr_ele_dmg",
  //   stats: [{ ref: stat("#% increased Elemental Damage") }],
  // },
  // {
  //   pseudo: stat("#% increased Lightning Damage"),
  //   replaces: "incr_ele_dmg",
  //   stats: [
  //     { ref: stat("#% increased Lightning Damage"), required: true },
  //     { ref: stat("#% increased Elemental Damage") },
  //   ],
  // },
  // {
  //   pseudo: stat("#% increased Cold Damage"),
  //   replaces: "incr_ele_dmg",
  //   stats: [
  //     { ref: stat("#% increased Cold Damage"), required: true },
  //     { ref: stat("#% increased Elemental Damage") },
  //   ],
  // },
  // {
  //   pseudo: stat("#% increased Fire Damage"),
  //   group: "incr_fire_dmg",
  //   replaces: "incr_ele_dmg",
  //   stats: [
  //     { ref: stat("#% increased Fire Damage"), required: true },
  //     { ref: stat("#% increased Elemental Damage") },
  //   ],
  // },
  // {
  //   pseudo: stat("#% increased Spell Damage"),
  //   group: "incr_spell_dmg",
  //   stats: [{ ref: stat("#% increased Spell Damage") }],
  // },
  // {
  //   pseudo: stat("#% increased Lightning Spell Damage"),
  //   replaces: "incr_spell_dmg",
  //   stats: [
  //     { ref: stat("#% increased Lightning Spell Damage"), required: true },
  //     { ref: stat("#% increased Spell Damage") },
  //   ],
  // },
  // {
  //   pseudo: stat("#% increased Cold Spell Damage"),
  //   replaces: "incr_spell_dmg",
  //   stats: [
  //     { ref: stat("#% increased Cold Spell Damage"), required: true },
  //     { ref: stat("#% increased Spell Damage") },
  //   ],
  // },
  // {
  //   pseudo: stat("#% increased Fire Spell Damage"),
  //   replaces: "incr_spell_dmg",
  //   stats: [
  //     { ref: stat("#% increased Fire Spell Damage"), required: true },
  //     { ref: stat("#% increased Spell Damage") },
  //   ],
  // },
  // {
  //   pseudo: stat("#% increased Elemental Damage with Attack Skills"),
  //   replaces: "incr_ele_dmg",
  //   stats: [
  //     {
  //       ref: stat("#% increased Elemental Damage with Attack Skills"),
  //       required: true,
  //     },
  //     { ref: stat("#% increased Elemental Damage") },
  //   ],
  // },
  // {
  //   pseudo: stat("#% increased Burning Damage"),
  //   replaces: "incr_fire_dmg",
  //   stats: [
  //     { ref: stat("#% increased Burning Damage"), required: true },
  //     { ref: stat("#% increased Fire Damage") },
  //     { ref: stat("#% increased Elemental Damage") },
  //   ],
  // },
  // {
  //   pseudo: stat("# Life Regenerated per Second"),
  //   stats: [{ ref: stat("Regenerate # Life per second") }],
  // },
  // {
  //   pseudo: stat("#% of Life Regenerated per Second"),
  //   stats: [{ ref: stat("Regenerate #% of Life per second") }],
  // },
  // {
  //   pseudo: stat("#% of Physical Attack Damage Leeched as Life"),
  //   stats: [{ ref: stat("#% of Physical Attack Damage Leeched as Life") }],
  // },
  // {
  //   pseudo: stat("#% of Physical Attack Damage Leeched as Mana"),
  //   stats: [{ ref: stat("#% of Physical Attack Damage Leeched as Mana") }],
  // },
  // {
  //   pseudo: stat("#% increased Mana Regeneration Rate"),
  //   stats: [{ ref: stat("#% increased Mana Regeneration Rate") }],
  // },
  {
    pseudo: stat("# uses remaining"),
    disabled: false,
    stats: [
      { ref: stat("Adds Irradiated to a Map \n# use remaining") },
      { ref: stat("Adds Ritual Altars to a Map \n# use remaining") },
      { ref: stat("Adds a Kalguuran Expedition to a Map \n# use remaining") },
      { ref: stat("Adds a Mirror of Delirium to a Map \n# use remaining") },
      { ref: stat("Adds an Otherworldy Breach to a Map \n# use remaining") },
      { ref: stat("Empowers the Map Boss of a Map \n# use remaining") },
      { ref: stat("Adds Abysses to a Map \n# use remaining") }
    ]
  }
];
function filterPseudo(ctx) {
  const filterByGroup = /* @__PURE__ */ new Map();
  rulesLoop: for (const rule of PSEUDO_RULES) {
    const sources = filterPseudoSources(ctx.statsByType, ({ stat: stat2 }, source) => {
      const info = rule.stats.find((info2) => info2.ref === stat2.ref);
      if (!info) return null;
      const multi = info.multiplier ?? 1;
      return {
        ...source,
        contributes: {
          value: source.contributes.value * multi,
          min: source.contributes.min * multi,
          max: source.contributes.max * multi
        }
      };
    });
    if (!sources.length) continue;
    if (rule.stats.some((s2) => s2.required)) {
      for (const stat2 of rule.stats) {
        if (stat2.required && !sources.some((source) => source.stat.stat.ref === stat2.ref)) {
          continue rulesLoop;
        }
      }
    }
    const filter = calculatedStatToFilter(
      {
        stat: STAT_BY_REF(rule.pseudo),
        type: "pseudo" /* Pseudo */,
        sources
      },
      ctx.searchInRange,
      ctx.item
    );
    filter.disabled = rule.disabled ?? true;
    if (rule.mutate) {
      rule.mutate(filter);
    }
    ctx.filters.push(filter);
    if (rule.replaces && filterByGroup.has(rule.replaces)) {
      const replacedFilters = filterByGroup.get(rule.replaces);
      ctx.filters = ctx.filters.filter(
        (filter2) => !replacedFilters.includes(filter2)
      );
    }
    if (rule.group) {
      if (filterByGroup.has(rule.group)) {
        filterByGroup.get(rule.group).push(filter);
      } else {
        filterByGroup.set(rule.group, [filter]);
      }
    }
  }
  ctx.statsByType = ctx.statsByType.filter(
    (m) => !PSEUDO_RULES.some(
      (rule) => rule.stats.some(({ ref: ref2 }) => m.stat.ref === ref2)
    )
  );
  if (filterByGroup.has("to_x_ele_res")) {
    const resFilters = filterByGroup.get("to_x_ele_res");
    resFilters.sort((a, b) => b.roll.value - a.roll.value);
    const maxFilter = resFilters[0]?.roll?.value === resFilters[1]?.roll?.value ? void 0 : resFilters[0];
    if (maxFilter) {
      maxFilter.hidden = "filters.hide_ele_res";
    }
    ctx.filters = ctx.filters.filter(
      (filter) => !resFilters.includes(filter) || filter === maxFilter
    );
  }
  if (filterByGroup.has("to_x_attr")) {
    const attrFilters = filterByGroup.get("to_x_attr");
    attrFilters.sort((a, b) => b.roll.value - a.roll.value);
    if (attrFilters.length === 3) {
      const toAll = filterByGroup.get("to_all_attrs");
      if (attrFilters.every(
        (f) => f.roll.value === attrFilters[0].roll.value
      ) && toAll != null) {
        ctx.filters = ctx.filters.filter(
          (filter) => !attrFilters.includes(filter)
        );
      } else {
        if (toAll != null) {
          ctx.filters = ctx.filters.filter((filter) => !toAll.includes(filter));
        }
        if (attrFilters[2].roll.value / attrFilters[0].roll.value < 0.3) {
          if (attrFilters[1].roll.value === attrFilters[2].roll.value) {
            attrFilters[1].hidden = "hide_attr_same_2nd_n_3rd";
            attrFilters[2].hidden = "hide_attr_same_2nd_n_3rd";
          } else {
            attrFilters[2].hidden = "hide_attr_smallest_total";
          }
        }
      }
    }
  }
  if (filterByGroup.has("to_all_res")) {
    const filters = filterByGroup.get("to_all_res");
    if (filters.length > 1) {
      throw new Error("Multiple to_all_res filters");
    }
    const filter = filters[0];
    const all = {
      value: 0,
      min: 0,
      max: 0
    };
    const elements = {
      fire: {
        value: 0,
        min: 0,
        max: 0
      },
      cold: {
        value: 0,
        min: 0,
        max: 0
      },
      lightning: {
        value: 0,
        min: 0,
        max: 0
      }
    };
    for (const source of filter.sources) {
      const info = RESISTANCES_INFO.find(
        (info2) => info2.ref === source.stat.stat.ref
      );
      if (!info) continue;
      if (info.elements.length === 3) {
        all.value += source.contributes.value;
        all.min += source.contributes.min;
        all.max += source.contributes.max;
      } else {
        for (const element of info.elements) {
          elements[element].value += source.contributes.value;
          elements[element].min += source.contributes.min;
          elements[element].max += source.contributes.max;
        }
      }
    }
    let minRoll = "fire";
    if (elements.cold.value < elements[minRoll].value) {
      minRoll = "cold";
    }
    if (elements.lightning.value < elements[minRoll].value) {
      minRoll = "lightning";
    }
    const totalRoll = {
      value: all.value + elements[minRoll].value,
      min: all.min + elements[minRoll].min,
      max: all.max + elements[minRoll].max
    };
    if (totalRoll.value === 0) {
      ctx.filters = ctx.filters.filter((f) => f !== filter);
      return;
    }
    const dp = false;
    const filterBounds = {
      min: percentRoll(totalRoll.min, -0, Math.floor, dp),
      max: percentRoll(totalRoll.max, 0, Math.ceil, dp)
    };
    const filterDefault = {
      min: percentRoll(totalRoll.value, -ctx.searchInRange, Math.floor, dp),
      max: percentRoll(totalRoll.value, +ctx.searchInRange, Math.ceil, dp)
    };
    filterDefault.min = Math.max(filterDefault.min, filterBounds.min);
    filterDefault.max = Math.min(filterDefault.max, filterBounds.max);
    filter.roll = {
      value: roundRoll(totalRoll.value, dp),
      min: filterDefault.min,
      max: void 0,
      default: filterDefault,
      bounds: void 0,
      dp,
      isNegated: false
    };
  }
}
function filterPseudoSources(stats, mapFn) {
  const out = [];
  for (const calc of stats) {
    for (const source of calc.sources) {
      const result = mapFn(calc, source);
      if (result) {
        out.push(result);
      }
    }
  }
  return out;
}
var PSEUDO_REF_SET = /* @__PURE__ */ new Set([
  ...PSEUDO_RULES.flatMap((rule) => rule.stats.map((stat2) => stat2.ref)),
  ...PSEUDO_RULES.flatMap((rule) => rule.stats.map((stat2) => stat2.ref)).map(
    (i) => i.replaceAll("+#", "#")
  ),
  ...PSEUDO_RULES.flatMap((rule) => rule.stats.map((stat2) => stat2.ref)).map(
    (i) => i.replaceAll("-#", "#")
  )
]);

// core/ee2/web/price-check/filters/pseudo/atzoatl-rules.ts
var RULES = [
  // { ref: stat("Has Room: Banquet Hall"), remove: true },
  // { ref: stat("Has Room: Antechamber"), remove: true },
  // { ref: stat("Has Room: Passageways"), remove: true },
  // { ref: stat("Has Room: Cloister"), remove: true },
  // { ref: stat("Has Room: Tunnels"), remove: true },
  // { ref: stat("Has Room: Cellar"), remove: true },
  // { ref: stat("Has Room: Chasm"), remove: true },
  // { ref: stat("Has Room: Halls"), remove: true },
  // { ref: stat("Has Room: Tombs"), remove: true },
  // { ref: stat("Has Room: Pits"), remove: true },
  // { ref: stat("Has Room: Shrine of Empowerment (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Sanctum of Unity (Tier 2)"), remove: true },
  // { ref: stat("Has Room: Temple Nexus (Tier 3)"), remove: true },
  // {
  //   ref: stat("Has Room: Explosives Room (Tier 1)"),
  //   remove: true,
  //   explosivesRoom: true,
  // },
  // {
  //   ref: stat("Has Room: Demolition Lab (Tier 2)"),
  //   remove: true,
  //   explosivesRoom: true,
  // },
  // {
  //   ref: stat("Has Room: Shrine of Unmaking (Tier 3)"),
  //   remove: true,
  //   explosivesRoom: true,
  // },
  // // TierApex
  // { ref: stat("Has Room: Apex of Atzoatl"), disabled: false },
  // // Tier0
  // { ref: stat("Has Room: Corruption Chamber (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Catalyst of Corruption (Tier 2)"), remove: true },
  // { ref: stat("Has Room: Locus of Corruption (Tier 3)"), disabled: false },
  // // Tier0
  // { ref: stat("Has Room: Gemcutter's Workshop (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Department of Thaumaturgy (Tier 2)"), remove: true },
  // { ref: stat("Has Room: Doryani's Institute (Tier 3)"), disabled: false },
  // // Tier0
  // { ref: stat("Has Room: Sacrificial Chamber (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Hall of Offerings (Tier 2)"), remove: true },
  // { ref: stat("Has Room: Apex of Ascension (Tier 3)"), disabled: false },
  // // Tier1
  // { ref: stat("Has Room: Vault (Tier 1)"), hidden: HIDDEN_GREEDY },
  // { ref: stat("Has Room: Treasury (Tier 2)") },
  // { ref: stat("Has Room: Wealth of the Vaal (Tier 3)"), disabled: false },
  // // Tier1
  // { ref: stat("Has Room: Surveyor's Study (Tier 1)"), hidden: HIDDEN_GREEDY },
  // { ref: stat("Has Room: Office of Cartography (Tier 2)") },
  // { ref: stat("Has Room: Atlas of Worlds (Tier 3)") },
  // // Tier1
  // { ref: stat("Has Room: Hall of Mettle (Tier 1)"), hidden: HIDDEN_GREEDY },
  // { ref: stat("Has Room: Hall of Heroes (Tier 2)") },
  // { ref: stat("Has Room: Hall of Legends (Tier 3)") },
  // // Tier2
  // { ref: stat("Has Room: Storage Room (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Warehouses (Tier 2)"), hidden: HIDDEN_GREEDY },
  // { ref: stat("Has Room: Museum of Artefacts (Tier 3)") },
  // // Tier2
  // { ref: stat("Has Room: Guardhouse (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Barracks (Tier 2)"), hidden: HIDDEN_GREEDY },
  // { ref: stat("Has Room: Hall of War (Tier 3)") },
  // // Tier2
  // { ref: stat("Has Room: Workshop (Tier 1)"), remove: true },
  // {
  //   ref: stat("Has Room: Engineering Department (Tier 2)"),
  //   hidden: HIDDEN_GREEDY,
  // },
  // { ref: stat("Has Room: Factory (Tier 3)") },
  // // Tier2
  // { ref: stat("Has Room: Royal Meeting Room (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Hall of Lords (Tier 2)"), hidden: HIDDEN_GREEDY },
  // { ref: stat("Has Room: Throne of Atziri (Tier 3)") },
  // // Tier2
  // { ref: stat("Has Room: Torment Cells (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Torture Cages (Tier 2)"), hidden: HIDDEN_GREEDY },
  // { ref: stat("Has Room: Sadist's Den (Tier 3)") },
  // // Tier2
  // { ref: stat("Has Room: Strongbox Chamber (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Hall of Locks (Tier 2)"), hidden: HIDDEN_GREEDY },
  // { ref: stat("Has Room: Court of Sealed Death (Tier 3)") },
  // // Tier2
  // { ref: stat("Has Room: Jeweller's Workshop (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Jewellery Forge (Tier 2)"), hidden: HIDDEN_GREEDY },
  // { ref: stat("Has Room: Glittering Halls (Tier 3)") },
  // // Tier2
  // { ref: stat("Has Room: Splinter Research Lab (Tier 1)"), remove: true },
  // {
  //   ref: stat("Has Room: Breach Containment Chamber (Tier 2)"),
  //   hidden: HIDDEN_GREEDY,
  // },
  // { ref: stat("Has Room: House of the Others (Tier 3)") },
  // // Tier3
  // { ref: stat("Has Room: Tempest Generator (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Hurricane Engine (Tier 2)"), remove: true },
  // {
  //   ref: stat("Has Room: Storm of Corruption (Tier 3)"),
  //   hidden: HIDDEN_GREEDY,
  // },
  // // Tier3
  // { ref: stat("Has Room: Armourer's Workshop (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Armoury (Tier 2)"), remove: true },
  // { ref: stat("Has Room: Chamber of Iron (Tier 3)"), hidden: HIDDEN_GREEDY },
  // // Tier3
  // { ref: stat("Has Room: Sparring Room (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Arena of Valour (Tier 2)"), remove: true },
  // { ref: stat("Has Room: Hall of Champions (Tier 3)"), hidden: HIDDEN_GREEDY },
  // // Tier3
  // { ref: stat("Has Room: Poison Garden (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Cultivar Chamber (Tier 2)"), remove: true },
  // { ref: stat("Has Room: Toxic Grove (Tier 3)"), hidden: HIDDEN_GREEDY },
  // // Tier3
  // { ref: stat("Has Room: Hatchery (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Automaton Lab (Tier 2)"), remove: true },
  // {
  //   ref: stat("Has Room: Hybridisation Chamber (Tier 3)"),
  //   hidden: HIDDEN_GREEDY,
  // },
  // // Tier3
  // { ref: stat("Has Room: Trap Workshop (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Temple Defense Workshop (Tier 2)"), remove: true },
  // {
  //   ref: stat("Has Room: Defense Research Lab (Tier 3)"),
  //   hidden: HIDDEN_GREEDY,
  // },
  // // Tier3
  // { ref: stat("Has Room: Flame Workshop (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Omnitect Forge (Tier 2)"), remove: true },
  // { ref: stat("Has Room: Crucible of Flame (Tier 3)"), hidden: HIDDEN_GREEDY },
  // // Tier3
  // { ref: stat("Has Room: Lightning Workshop (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Omnitect Reactor Plant (Tier 2)"), remove: true },
  // {
  //   ref: stat("Has Room: Conduit of Lightning (Tier 3)"),
  //   hidden: HIDDEN_GREEDY,
  // },
  // // Tier3
  // { ref: stat("Has Room: Pools of Restoration (Tier 1)"), remove: true },
  // { ref: stat("Has Room: Sanctum of Vitality (Tier 2)"), remove: true },
  // {
  //   ref: stat("Has Room: Sanctum of Immortality (Tier 3)"),
  //   hidden: HIDDEN_GREEDY,
  // },
];
function applyRules(filters) {
  for (const filter of filters) {
    filter.disabled = true;
  }
  const hasExplosives = RULES.filter((rule) => rule.explosivesRoom).some(
    (rule) => filters.some(
      (filter) => filter.statRef === rule.ref && filter.option.value === 1 /* Open */
    )
  );
  for (const rule of RULES) {
    const index = filters.findIndex((filter2) => filter2.statRef === rule.ref);
    if (index === -1) continue;
    const filter = filters[index];
    const isObstructed = filter.option.value === 2 /* Obstructed */;
    if (rule.remove || isObstructed && !hasExplosives) {
      filters.splice(index, 1);
      continue;
    }
    if (rule.hidden !== void 0) {
      filter.hidden = rule.hidden;
    }
    if (rule.disabled !== void 0) {
      filter.disabled = rule.disabled;
    }
    if (isObstructed) {
      filter.option = void 0;
    }
  }
}

// core/ee2/web/price-check/filters/pseudo/reflection-rules.ts
var RULES2 = [
  // { ref: stat("Reflection of the Breachlord (Difficulty #)") },
  // { ref: stat("Reflection of Delirium (Difficulty #)"), difficulty: "any" },
  // { ref: stat("Reflection of Tyranny (Difficulty #)") },
  // { ref: stat("Reflection of the Trove (Difficulty #)") },
  // { ref: stat("Reflection of Thralldom (Difficulty #)") },
  // { ref: stat("Reflection of Phaaryl (Difficulty #)") },
  // { ref: stat("Reflection of Perverted Faith (Difficulty #)") },
  // { ref: stat("Reflection of Kalandra (Difficulty #)"), disabled: false },
  // { ref: stat("Reflection of Experimentation (Difficulty #)") },
  // { ref: stat("Reflection of the Sun (Difficulty #)"), disabled: false },
  // { ref: stat("Reflection of the Monolith (Difficulty #)") },
  // { ref: stat("Reflection of the Nightmare (Difficulty #)") },
  // { ref: stat("Reflection of Azurite (Difficulty #)") },
  // { ref: stat("Reflection of Paradise (Difficulty #)"), disabled: false },
  // { ref: stat("Reflection of Angling (Difficulty #)"), disabled: false },
];
function applyRules2(filters) {
  for (let i = 0; i < filters.length; ) {
    const filter = filters[i];
    const rule = RULES2.find((rule2) => rule2.ref === filter.statRef);
    if (!rule) {
      const difficulty = filter.roll.value;
      if (difficulty < 8) {
        filters.splice(i, 1);
        continue;
      } else {
        filter.hidden = "low_tier_reflection";
      }
    } else {
      if (rule.difficulty === "any") {
        filter.roll = void 0;
      }
      if (rule.disabled !== void 0) {
        filter.disabled = rule.disabled;
      }
    }
    i += 1;
  }
}

// core/ee2/web/price-check/filters/pseudo/missing-fractured-rules.ts
function applyRules3(filters, explicitStats) {
  if (filters.some((f) => f.tag === "fractured" /* Fractured */)) return;
  const asFractured = explicitStats.filter((f) => f.tag === "explicit" /* Explicit */).map((f) => ({ ...f, tag: "fractured" /* Fractured */ }));
  filters.push(...asFractured);
}

// core/ee2/web/price-check/filters/pseudo/anointments.ts
var EMOTIONS = [
  "Diluted Liquid Ire",
  "Diluted Liquid Guilt",
  "Diluted Liquid Greed",
  "Liquid Paranoia",
  "Liquid Envy",
  "Liquid Disgust",
  "Liquid Despair",
  "Concentrated Liquid Fear",
  "Concentrated Liquid Suffering",
  "Concentrated Liquid Isolation",
  "Potent Liquid Melancholy",
  "Potent Liquid Ferocity",
  "Potent Liquid Contempt"
];
var HARDCODED_HIGH_VALUE_OILS = /* @__PURE__ */ new Set([
  "Concentrated Liquid Isolation",
  "Potent Liquid Ferocity",
  "Potent Liquid Contempt"
]);
function decodeOils(calc) {
  if (calc.type !== "enchant" /* Enchant */) return;
  let encoded = calc.sources[0].stat.translation.oils;
  if (!encoded && calc.stat.anointments) {
    if (calc.stat.anointments.length === 1) {
      encoded = calc.stat.anointments[0].oils;
    } else {
      encoded = calc.stat.anointments.find(
        (anoint) => anoint.roll === calc.sources[0].stat.roll?.value
      )?.oils;
    }
  }
  if (!encoded) return;
  const decoded = encoded.split(",").map(Number).map((idx) => EMOTIONS[idx]);
  return decoded;
}
function applyAnointmentRules(filters, item) {
  const anointment = filters.find((filter) => filter.oils);
  if (!anointment) return;
  if (item.talismanTier) {
    anointment.disabled = false;
  } else if (itemIsModifiable(item)) {
    const oils = anointment.oils;
    if (!oils.some((oil) => HARDCODED_HIGH_VALUE_OILS.has(oil))) {
      anointment.hidden = "filters.hide_anointment";
      anointment.disabled = true;
    }
  }
}

// core/ee2/web/price-check/filters/create-stat-filters.ts
function createExactStatFilters(item, statsByType, opts) {
  performance.mark("create-exact-filters-start");
  let searchInRange = Math.min(2, opts.searchStatRange);
  if (item.category === "TowerAugment" /* Tablet */) {
    searchInRange = 0;
  }
  if (item.mapBlighted || item.category === "Invitation" /* Invitation */) return [];
  if (item.isUnidentified && item.rarity === "Unique" /* Unique */ && !item.isSynthesised) {
    return statsByType.filter((mod) => mod.type === "implicit" /* Implicit */).map((mod) => calculatedStatToFilter(mod, searchInRange, item)).map((filter) => ({
      ...filter,
      disabled: false
    }));
  }
  const keepByType = [
    "pseudo" /* Pseudo */,
    "fractured" /* Fractured */,
    "desecrated" /* Desecrated */,
    "crafted" /* Crafted */,
    "enchant" /* Enchant */,
    "necropolis" /* Necropolis */,
    "sanctum" /* Sanctum */,
    "skill" /* Skill */
  ];
  if (!item.influences.length && !item.isFractured && item.category !== "Tincture" /* Tincture */) {
    keepByType.push("implicit" /* Implicit */);
  }
  if ((item.rarity === "Magic" /* Magic */ || item.rarity === "Rare" /* Rare */ && explicitModifierCount(item).total < 5) && item.category !== "Cluster Jewel" /* ClusterJewel */ && item.category !== "Map" /* Map */ && item.category !== "Heist Contract" /* HeistContract */ && item.category !== "Heist Blueprint" /* HeistBlueprint */ && item.category !== "Sentinel" /* Sentinel */) {
    keepByType.push("explicit" /* Explicit */);
  }
  if (item.category === "Flask" /* Flask */) {
    keepByType.push("crafted" /* Crafted */);
  }
  const ctx = {
    item,
    searchInRange,
    filters: [],
    statsByType: statsByType.filter((calc) => keepByType.includes(calc.type))
  };
  if (item.category === "TowerAugment" /* Tablet */) {
    filterPseudo(ctx);
  }
  ctx.filters.push(
    ...ctx.statsByType.map(
      (mod) => calculatedStatToFilter(mod, ctx.searchInRange, item)
    )
  );
  if (item.info.refName === "Chronicle of Atzoatl") {
    applyRules(ctx.filters);
    return ctx.filters;
  }
  if (item.info.refName === "Mirrored Tablet") {
    applyRules2(ctx.filters);
    return ctx.filters;
  }
  for (const filter of ctx.filters) {
    filter.hidden = void 0;
    if (
      // Should select only fractured explicit
      ctx.item.isFractured && filter.tag === "explicit" /* Explicit */ || // Dont show implicit for tablets
      item.category === "TowerAugment" /* Tablet */ && filter.tag === "implicit" /* Implicit */
    ) {
      continue;
    }
    if (item.category === "TowerAugment" /* Tablet */) {
      filter.disabled = false;
    } else if (filter.tag === "explicit" /* Explicit */) {
      filter.disabled = !filter.sources.some(
        (source) => source.modifier.info.tier != null && source.modifier.info.tier <= 2
      );
    } else if (filter.tag !== "property" /* Property */) {
      filter.disabled = false;
    }
    if (filter.statRef === "# uses remaining") {
      filter.roll.min = filter.roll.value;
      filter.roll.default.min = filter.roll.value;
      filter.roll.default.max = filter.roll.value;
    }
  }
  if (ctx.item.isFractured && !ctx.filters.some((f) => f.tag === "fractured" /* Fractured */)) {
    const explicitStats = statsByType.filter((calc) => calc.type === "explicit" /* Explicit */).map((mod) => calculatedStatToFilter(mod, ctx.searchInRange, item));
    applyRules3(ctx.filters, explicitStats);
  }
  const hasEmptyModifier = showHasEmptyModifier(ctx);
  if (hasEmptyModifier !== false) {
    const roll = hasEmptyModifier.counts[hasEmptyModifier.empty];
    ctx.filters.push({
      tradeId: ["item.has_empty_modifier"],
      text: "# Empty Modifier",
      statRef: "# Empty Modifier",
      disabled: false,
      tag: "pseudo" /* Pseudo */,
      sources: [],
      option: {
        value: hasEmptyModifier.empty
      },
      additionalInfo: {
        emptyModifierInfo: hasEmptyModifier.counts
      },
      roll: {
        value: roll,
        min: roll,
        max: void 0,
        default: { min: roll, max: roll },
        dp: false,
        isNegated: false
      }
    });
  }
  if (item.category === "Cluster Jewel" /* ClusterJewel */) {
    applyClusterJewelRules(ctx.filters);
  } else if (item.category === "Flask" /* Flask */) {
    applyFlaskRules(ctx.filters);
  } else if (item.category === "Memory Line" /* MemoryLine */ || item.category === "Sanctum Relic" /* SanctumRelic */ || item.category === "Charm" /* Charm */ || item.category === "Relic" /* Relic */) {
    enableAllFilters(ctx.filters);
  }
  if (opts.defaultAllSelected) {
    enableAllFilters(ctx.filters);
  }
  return ctx.filters;
}
function initUiModFilters(item, opts) {
  performance.mark("create-ui-filters-start");
  const ctx = {
    item,
    filters: [],
    searchInRange: item.rarity === "Normal" /* Normal */ ? 100 : opts.searchStatRange,
    statsByType: item.statsByType.map((calc) => {
      if ((calc.type === "fractured" /* Fractured */ || calc.type === "desecrated" /* Desecrated */ || calc.type === "crafted" /* Crafted */) && calc.stat.trade.ids["explicit" /* Explicit */]) {
        return { ...calc, type: "explicit" /* Explicit */ };
      } else {
        return calc;
      }
    })
  };
  if (item.info.refName !== "Split Personality") {
    filterItemProp(ctx);
    if (item.rarity !== "Unique" /* Unique */ || !getMaxSockets(item)) {
      filterPseudo(ctx);
    }
    if (item.info.refName === "Emperor's Vigilance") {
      filterBasePercentile(ctx);
    }
  }
  if (itemIsModifiable(item)) {
    ctx.statsByType = ctx.statsByType.filter(
      (mod) => mod.type !== "fractured" /* Fractured */ && mod.type !== "desecrated" /* Desecrated */ && mod.type !== "crafted" /* Crafted */
    );
    const statsWithAllSources = item.statsByType.filter(
      (mod) => mod.type === "fractured" /* Fractured */ || mod.type === "desecrated" /* Desecrated */ || mod.type === "crafted" /* Crafted */
    );
    const statsFilteredSources = statsWithAllSources.map((mod) => {
      const filteredSources = mod.sources.filter((source) => {
        return source.modifier.info.type === mod.type;
      });
      return {
        ...mod,
        sources: filteredSources
      };
    });
    ctx.statsByType.push(...statsFilteredSources);
  }
  if (item.isVeiled) {
    ctx.statsByType = ctx.statsByType.filter(
      (mod) => mod.type !== "veiled" /* Veiled */
    );
  }
  ctx.filters.push(
    ...ctx.statsByType.map(
      (mod) => calculatedStatToFilter(mod, ctx.searchInRange, item)
    )
  );
  if (item.isVeiled) {
    ctx.filters.forEach((filter) => {
      filter.disabled = true;
    });
  }
  finalFilterTweaks(ctx);
  if (opts.defaultAllSelected) {
    enableAllFilters(ctx.filters);
  }
  return ctx.filters;
}
function shortRollToFilter(roll, percent, item) {
  const dp = false;
  const filterBounds = {
    min: percentRoll(roll.min, -0, Math.floor, dp),
    max: percentRoll(roll.max, 0, Math.ceil, dp)
  };
  const filterDefault = {
    min: percentRoll(roll.value, -percent, Math.floor, dp),
    max: percentRoll(roll.value, +percent, Math.ceil, dp)
  };
  filterDefault.min = Math.max(filterDefault.min, filterBounds.min);
  filterDefault.max = Math.min(filterDefault.max, filterBounds.max);
  const filterRoll = {
    value: roundRoll(roll.value, dp),
    min: void 0,
    max: void 0,
    default: filterDefault,
    bounds: item.rarity === "Unique" /* Unique */ && roll.min !== roll.max ? filterBounds : void 0,
    dp,
    // NOTE: currently only for ele rolls so we know it's not negated
    isNegated: false,
    tradeInvert: false
  };
  filterFillMinMax(filterRoll, 1);
  return filterRoll;
}
function calculatedStatToFilter(calc, percent, item, disabled = true) {
  const { stat: stat2, sources, type } = calc;
  let filter;
  const roll = statSourcesTotal(
    calc.sources,
    item.info.refName === "Mirrored Tablet" ? "max" : "sum"
  );
  const translation = translateStatWithRoll(calc, roll);
  if (stat2.trade.option) {
    filter = {
      tradeId: stat2.trade.ids[type === "added-rune" /* AddedAugment */ ? "rune" /* Augment */ : type],
      statRef: stat2.ref,
      text: roll?.option === roll?.value ? sources[0].stat.translation.string : translation.string,
      tag: type === "enchant" /* Enchant */ ? "enchant" /* Enchant */ : "variant" /* Variant */,
      oils: decodeOils(calc),
      sources,
      option: {
        value: sources[0].contributes.option
      },
      disabled: false
    };
  }
  filter ??= {
    tradeId: stat2.trade.ids[type === "added-rune" /* AddedAugment */ ? "rune" /* Augment */ : type],
    statRef: stat2.ref,
    text: translation.string,
    tag: type,
    oils: decodeOils(calc),
    sources,
    roll: void 0,
    disabled
  };
  if (type === "implicit" /* Implicit */) {
    if (sources.some((s2) => s2.modifier.info.generation === "eldritch")) {
      filter.tag = "eldritch" /* Eldritch */;
    } else if (item.isSynthesised) {
      filter.tag = "synthesised" /* Synthesised */;
    } else if (item.info.unique?.base.startsWith("Runemastered") && item.info.unique?.fixedStats) {
      const fixedStats = item.info.unique.fixedStats;
      if (!fixedStats.includes(filter.statRef)) {
        filter.tag = "variant" /* Variant */;
      }
    }
  } else if (type === "explicit" /* Explicit */) {
    if (item.rarity === "Unique" /* Unique */ && sources.some((s2) => s2.modifier.info.generation === "mutated")) {
      filter.tag = "mutated" /* Mutated */;
    }
    if (item.info.unique?.fixedStats) {
      const fixedStats = item.info.unique.fixedStats;
      if (!fixedStats.includes(filter.statRef)) {
        filter.tag = "variant" /* Variant */;
      }
    } else if (sources.some(
      (s2) => CLIENT_STRINGS.DELVE_MODS.includes(s2.modifier.info.name)
    )) {
      filter.tag = "explicit-delve" /* Delve */;
    } else if (sources.some(
      (s2) => CLIENT_STRINGS.VEILED_MODS.includes(s2.modifier.info.name)
    )) {
    } else if (sources.some(
      (s2) => CLIENT_STRINGS.INCURSION_MODS.includes(s2.modifier.info.name)
    )) {
      filter.tag = "explicit-incursion" /* Incursion */;
    }
  } else if (type === "enchant" /* Enchant */) {
    if (sources.some((s2) => s2.modifier.info.generation === "corrupted")) {
      filter.tag = "corrupted" /* Corrupted */;
    }
  }
  if (roll && (!filter.option || roll.option !== roll.value)) {
    let goodness;
    if (calc.stat.better !== 0 /* NotComparable */) {
      if (roll.min === roll.max) {
        goodness = 1;
      } else {
        goodness = (roll.value - roll.min) / (roll.max - roll.min);
        if (calc.stat.better === -1 /* NegativeRoll */) {
          goodness = 1 - goodness;
        }
      }
    }
    if (item.rarity === "Magic" /* Magic */ && (item.isUnmodifiable || !itemIsModifiable(item)) || stat2.ref === "Has # Charm Slot") {
      percent = 0;
    } else if (item.rarity === "Unique" /* Unique */ || item.rarity === "Magic" /* Magic */ && (item.category === "Jewel" /* Jewel */ || item.category === "TowerAugment" /* Tablet */) || calc.sources.some(
      ({ modifier }) => modifier.info.tier === 1 && modifier.info.type === "fractured" /* Fractured */
    )) {
      const perfectRoll = calc.stat.better === 1 /* PositiveRoll */ && roll.value >= roll.max || calc.stat.better === -1 /* NegativeRoll */ && roll.value <= roll.min;
      if (perfectRoll) {
        percent = 0;
      }
    }
    const dp = calc.stat.dp || calc.sources.some(
      (s2) => s2.stat.stat.ref === calc.stat.ref && s2.stat.roll.dp
    );
    const filterBounds = {
      min: percentRoll(roll.min, -0, Math.floor, dp),
      max: percentRoll(roll.max, 0, Math.ceil, dp)
    };
    const filterDefault = calc.stat.better === 0 /* NotComparable */ ? { min: roll.value, max: roll.value } : item.rarity === "Unique" /* Unique */ ? {
      min: percentRollDelta(
        roll.value,
        roll.max - roll.min,
        -percent,
        Math.floor,
        dp
      ),
      max: percentRollDelta(
        roll.value,
        roll.max - roll.min,
        +percent,
        Math.ceil,
        dp
      )
    } : {
      min: percentRoll(roll.value, -percent, Math.floor, dp),
      max: percentRoll(roll.value, +percent, Math.ceil, dp)
    };
    filterDefault.min = Math.max(filterDefault.min, filterBounds.min);
    filterDefault.max = Math.min(filterDefault.max, filterBounds.max);
    filter.roll = {
      value: roundRoll(roll.value, dp),
      min: void 0,
      max: void 0,
      default: filterDefault,
      bounds: item.rarity === "Unique" /* Unique */ && roll.min !== roll.max && calc.stat.better !== 0 /* NotComparable */ ? filterBounds : void 0,
      dp,
      isNegated: false,
      tradeInvert: calc.stat.trade.inverted,
      goodness
    };
    let usedBetter = calc.stat.better;
    if (stat2.trade.ids.pseudo?.length === 1 && stat2.trade.ids.pseudo[0] === "item.reload_time") {
      usedBetter = -1 /* NegativeRoll */;
    }
    filterFillMinMax(filter.roll, usedBetter);
    if (translation.negate) {
      filterAdjustmentForNegate(filter.roll);
    }
  }
  hideNotVariableStat(filter, item);
  return filter;
}
function hideNotVariableStat(filter, item) {
  if (item.rarity !== "Unique" /* Unique */) return;
  if (filter.tag === "implicit" /* Implicit */ && item.category === "Jewel" /* Jewel */)
    return;
  if (filter.tag !== "implicit" /* Implicit */ && filter.tag !== "explicit" /* Explicit */ && filter.tag !== "pseudo" /* Pseudo */ || filter.tag === "pseudo" /* Pseudo */ && filter.sources.some((s2) => s2.modifier.info.type === "enchant" /* Enchant */))
    return;
  if (filter.statRef === "# uses remaining") return;
  if (!filter.roll) {
    filter.hidden = "filters.hide_const_roll";
  } else if (!filter.roll.bounds && item.rarity === "Unique" /* Unique */) {
    filter.roll.min = void 0;
    filter.roll.max = void 0;
    filter.hidden = "filters.hide_const_roll";
  }
}
function filterFillMinMax(roll, better) {
  switch (better) {
    case 1 /* PositiveRoll */:
      roll.min = roll.default.min;
      break;
    case -1 /* NegativeRoll */:
      roll.max = roll.default.max;
      break;
    case 0 /* NotComparable */:
      roll.min = roll.default.min;
      roll.max = roll.default.max;
      break;
  }
}
function filterAdjustmentForNegate(roll) {
  roll.tradeInvert = !roll.tradeInvert;
  roll.isNegated = true;
  const swap = JSON.parse(JSON.stringify(roll));
  if (swap.bounds && roll.bounds) {
    roll.bounds.min = -1 * swap.bounds.max;
    roll.bounds.max = -1 * swap.bounds.min;
  }
  roll.default.min = -1 * swap.default.max;
  roll.default.max = -1 * swap.default.min;
  roll.value = -1 * swap.value;
  roll.min = typeof swap.max === "number" ? -1 * swap.max : void 0;
  roll.max = typeof swap.min === "number" ? -1 * swap.min : void 0;
}
function finalFilterTweaks(ctx) {
  const { item } = ctx;
  if (item.category === "Cluster Jewel" /* ClusterJewel */ && item.rarity !== "Unique" /* Unique */) {
    applyClusterJewelRules(ctx.filters);
  } else if (item.category === "Flask" /* Flask */) {
    applyFlaskRules(ctx.filters);
  }
  if (item.rarity === "Unique" /* Unique */ && item.info.refName !== "Morior Invictus" && item.info.refName !== "Darkness Enthroned") {
    hideAllAugments(ctx.filters);
  }
  const hasEmptyModifier = showHasEmptyModifier(ctx);
  if (hasEmptyModifier !== false) {
    const roll = hasEmptyModifier.counts[hasEmptyModifier.empty];
    ctx.filters.push({
      tradeId: ["item.has_empty_modifier"],
      text: "# Empty Modifier",
      statRef: "# Empty Modifier",
      disabled: true,
      hidden: "filters.hide_empty_mod",
      tag: "pseudo" /* Pseudo */,
      sources: [],
      option: {
        value: hasEmptyModifier.empty
      },
      additionalInfo: {
        emptyModifierInfo: hasEmptyModifier.counts
      },
      roll: {
        value: roll,
        min: roll,
        max: void 0,
        default: { min: roll, max: roll },
        dp: false,
        isNegated: false
      }
    });
  }
  if (item.category === "Amulet" /* Amulet */ || item.category === "Ring" /* Ring */) {
    applyAnointmentRules(ctx.filters, ctx.item);
  }
  const possibleCatalyst = item.qualityType ? (item.category === "Jewel" /* Jewel */ ? CATALYST_TYPES.Refined : item.category === "Ring" /* Ring */ || item.category === "Amulet" /* Amulet */ ? CATALYST_TYPES.Normal : void 0)?.find((c) => c.tags[1] === item.qualityType) : void 0;
  for (const filter of ctx.filters) {
    if (filter.tag === "fractured" /* Fractured */ || filter.tag === "desecrated" /* Desecrated */ || filter.tag === "crafted" /* Crafted */) {
      const mod = ctx.item.statsByType.find(
        (mod2) => mod2.stat.ref === filter.statRef
      );
      if (mod.stat.trade.ids["explicit" /* Explicit */]) {
        filter.hidden = "filters.hide_for_crafting";
      }
    } else if (filter.tag === "skill" /* Skill */ && filter.roll) {
      filter.disabled = filter.roll.value < 19;
      if (filter.disabled) {
        filter.hidden = "filters.hide_not_max_level";
      }
    }
    if (ctx.item.category === "Map" /* Map */) {
      if (filter.tag !== "property" /* Property */ && filter.tag !== "desecrated" /* Desecrated */) {
        filter.disabled = true;
        filter.hidden = "filters.hide_for_map";
      }
    }
    if (ctx.item.category === "TowerAugment" /* Tablet */) {
      if (filter.statRef === "# uses remaining") {
        filter.hidden = void 0;
      }
    }
    if (filter.sources.some((s2) => s2.stat.fromAddedAugment)) {
      filter.editorAdded = filter.sources.find(
        (s2) => s2.stat.fromAddedAugment
      )?.stat.fromAddedAugment;
    }
    if (filter.sources.some((s2) => s2.modifier.info.addedIncr) && possibleCatalyst) {
      filter.editorAdded = possibleCatalyst;
    }
  }
  if (item.rarity === "Magic" /* Magic */ && itemIsModifiable(item) && item.itemLevel && maxUsefulItemLevel(item.category) - 3 > item.itemLevel) {
    ctx.filters.push({
      tradeId: ["item.rarity_magic"],
      text: "Rarity: Magic",
      statRef: "Rarity: Magic",
      disabled: true,
      hidden: "filters.hide_low_ilvl",
      tag: "pseudo" /* Pseudo */,
      sources: []
    });
  }
  if (item.rarity === "Unique" /* Unique */ || item.category === "Relic" /* Relic */) {
    const countVisible = ctx.filters.reduce(
      (cnt, filter) => filter.hidden ? cnt : cnt + 1,
      0
    );
    if (countVisible <= 3) {
      enableAllFilters(ctx.filters);
    }
  }
}
function applyClusterJewelRules(filters) {
  for (const filter of filters) {
    if (filter.statRef === "# Added Passive Skills are Jewel Sockets") {
      filter.hidden = "filters.hide_const_roll";
      filter.disabled = true;
    }
    if (filter.statRef === "Adds # Passive Skills") {
      filter.disabled = false;
      if (filter.roll.value === 4) {
        filter.roll.max = 5;
      } else if (filter.roll.value === 5) {
        filter.roll.min = filter.roll.default.min;
      } else if (filter.roll.value === 3 || filter.roll.value === 6 || filter.roll.value === 10 || filter.roll.value === 11 || filter.roll.value === 12) {
        filter.roll.min = filter.roll.default.min;
        filter.roll.max = void 0;
      }
    }
  }
}
function applyFlaskRules(filters) {
  const usedEnkindling = filters.find(
    (filter) => filter.statRef === "Gains no Charges during Flask Effect"
  );
  for (const filter of filters) {
    if (filter.tag === "enchant" /* Enchant */ && !usedEnkindling) {
      filter.hidden = "hide_harvest_and_instilling";
      filter.disabled = true;
    }
  }
}
function hideAllAugments(filters) {
  for (const filter of filters) {
    if (filter.tag === "rune" /* Augment */ || filter.tag === "added-rune" /* AddedAugment */) {
      filter.disabled = true;
      if (filter.statRef === "Destroys all Augment Sockets on the item to create a Jewel Socket") {
        continue;
      }
      filter.hidden = "filters.hide_const_roll";
    }
  }
}
function showHasEmptyModifier(ctx) {
  const { item } = ctx;
  if (!itemIsModifiable(item) || item.category === "Map" /* Map */) {
    return false;
  }
  if (item.rarity !== "Rare" /* Rare */ && item.rarity !== "Magic" /* Magic */) {
    return false;
  }
  const { prefixes, suffixes, total } = explicitModifierCount(item);
  const maxAmount = itemMaxModifiersBySlot(item, ctx.filters);
  if (total !== maxAmount[0 /* Any */] && total !== 0) {
    const empty = suffixes === maxAmount[2 /* Suffix */] ? 1 /* Prefix */ : prefixes === maxAmount[1 /* Prefix */] ? 2 /* Suffix */ : 0 /* Any */;
    const counts = {
      [0 /* Any */]: maxAmount[0 /* Any */] - total,
      [1 /* Prefix */]: maxAmount[1 /* Prefix */] - prefixes,
      [2 /* Suffix */]: maxAmount[2 /* Suffix */] - suffixes
    };
    return {
      empty,
      counts
    };
  }
  return false;
}
function enableAllFilters(filters) {
  for (const filter of filters) {
    if (!filter.hidden) {
      filter.disabled = false;
    }
  }
}
function itemBaseMaxModifiersOfType(category, rarity) {
  let base;
  switch (rarity) {
    case "Normal" /* Normal */:
      base = 0;
      break;
    case "Magic" /* Magic */:
      base = 1;
      break;
    default:
      switch (category) {
        case "Jewel" /* Jewel */:
        case "TowerAugment" /* Tablet */:
        case "Relic" /* Relic */:
        case "Sanctum Relic" /* SanctumRelic */:
          base = 2;
          break;
        default:
          base = 3;
          break;
      }
      break;
  }
  return base;
}
function itemMaxModifiersBySlot(item, statsAndRolls) {
  const base = itemBaseMaxModifiersOfType(item.category, item.rarity);
  const maxAmount = [2 * base, base, base];
  for (const { statRef, roll } of statsAndRolls) {
    if (statRef === "# Prefix Modifier allowed") {
      maxAmount[1 /* Prefix */] += roll?.value ?? 0;
    } else if (statRef === "# Suffix Modifier allowed") {
      maxAmount[2 /* Suffix */] += roll?.value ?? 0;
    }
  }
  if (maxAmount[1 /* Prefix */] < 0) {
    maxAmount[1 /* Prefix */] = 0;
  }
  if (maxAmount[2 /* Suffix */] < 0) {
    maxAmount[2 /* Suffix */] = 0;
  }
  maxAmount[0 /* Any */] = maxAmount[1 /* Prefix */] + maxAmount[2 /* Suffix */];
  return maxAmount;
}

// core/ee2/web/price-check/filters/create-unique-filters.ts
var PRESET_UNIQUES = /* @__PURE__ */ new Set(["Mageblood"]);
function createUniquePresets(item, opts) {
  if (!PRESET_UNIQUES.has(item.info.refName)) {
    throw new Error("item doesn't have unique presets");
  }
  switch (item.info.refName) {
    case "Mageblood":
      return {
        active: "filters.preset_exact",
        presets: [
          {
            id: "filters.preset_exact",
            filters: createFilters(item, { ...opts, exact: true }),
            stats: createMagebloodFilters(item, item.statsByType, opts)
          }
        ]
      };
  }
  throw new Error("not implemented");
}
function createMagebloodFilters(item, statsByType, opts) {
  performance.mark("create-mageblood-filters-start");
  const searchInRange = Math.min(2, opts.searchStatRange);
  const ctx = {
    item,
    searchInRange,
    filters: [],
    statsByType
  };
  ctx.filters.push(
    ...ctx.statsByType.filter(
      (s2) => s2.type !== "explicit" /* Explicit */ || s2.stat.ref.startsWith("All Mage's Legacies")
    ).map((mod) => calculatedStatToFilter(mod, ctx.searchInRange, item))
  );
  const legacies = ctx.statsByType.filter(
    (s2) => s2.type === "explicit" /* Explicit */ && s2.stat.ref.startsWith("Legacy")
  );
  const duplicates = 4 - legacies.length;
  const dupFilter = propToFilter(
    {
      ref: "Duplicates: #",
      tradeId: "item.duplicates",
      roll: {
        min: duplicates,
        max: duplicates,
        value: duplicates
      },
      sources: legacies.flatMap((s2) => s2.sources),
      disabled: false,
      hidden: "dont_hide_me"
    },
    ctx
  );
  dupFilter.roll.bounds = {
    min: 0,
    max: 3
  };
  dupFilter.roll.min = duplicates;
  ctx.filters.push(dupFilter);
  ctx.filters.push(
    ...legacies.map((mod) => {
      const copiedMod = JSON.parse(JSON.stringify(mod));
      const source = copiedMod.sources[0];
      source.contributes = {
        value: 0,
        min: 0,
        max: 0,
        option: source.contributes?.option
      };
      copiedMod.sources = [source];
      const f = calculatedStatToFilter(copiedMod, ctx.searchInRange, item);
      f.roll = void 0;
      return f;
    })
  );
  for (const filter of ctx.filters) {
    if (!filter.hidden) {
      filter.disabled = false;
    }
    if (filter.hidden === "dont_hide_me") {
      filter.hidden = void 0;
    }
  }
  return ctx.filters;
}

// core/ee2/web/price-check/filters/create-presets.ts
var ROMAN_NUMERALS = ["I", "II", "III", "IV", "V"];
function createPresets(item, opts) {
  if (item.info.refName === "logbook here") {
    return {
      active: ROMAN_NUMERALS[0],
      presets: item.logbookAreaMods.map((area, idx) => ({
        id: ROMAN_NUMERALS[idx],
        filters: createFilters(item, { ...opts, exact: true }),
        stats: createExactStatFilters(item, sumStatsByModType(area), opts)
      }))
    };
  }
  if (item.isUnidentified || item.rarity === "Normal" /* Normal */ || !item.info.craftable && item.rarity !== "Unique" /* Unique */ || (item.category === "Flask" /* Flask */ || item.category === "Relic" /* Relic */ || item.category === "Tincture" /* Tincture */ || item.category === "Memory Line" /* MemoryLine */ || item.category === "Invitation" /* Invitation */ || item.category === "Heist Contract" /* HeistContract */ || item.category === "Heist Blueprint" /* HeistBlueprint */ || item.category === "Sentinel" /* Sentinel */ || item.category === "TowerAugment" /* Tablet */ || item.category === "BrequelFruit" /* Wombgift */) && item.rarity !== "Unique" /* Unique */ || item.category === "Currency" /* Currency */ && item.trials?.numberOfTrials) {
    return {
      active: "filters.preset_exact",
      presets: [
        {
          id: "filters.preset_exact",
          filters: createFilters(item, { ...opts, exact: true }),
          stats: createExactStatFilters(item, item.statsByType, opts)
        }
      ]
    };
  }
  if (PRESET_UNIQUES.has(item.info.refName)) {
    return createUniquePresets(item, opts);
  }
  const pseudoPreset = {
    id: "filters.preset_pseudo",
    filters: createFilters(item, { ...opts, exact: false }),
    stats: initUiModFilters(item, opts)
  };
  if (likelyFinishedItem(item) || !hasCraftingValue(item)) {
    return { active: pseudoPreset.id, presets: [pseudoPreset] };
  }
  const baseItemPreset = {
    id: "filters.preset_base_item",
    filters: createFilters(item, { ...opts, exact: true }),
    stats: createExactStatFilters(item, item.statsByType, opts)
  };
  return {
    active: pseudoPreset.id,
    presets: [pseudoPreset, baseItemPreset]
  };
}

// core/ee2/web/price-check/trade/pathofexile-bulk.ts
var pathofexile_bulk_exports = {};
__export(pathofexile_bulk_exports, {
  createTradeRequest: () => createTradeRequest2,
  execBulkSearch: () => execBulkSearch
});
var cache2 = new Cache();
async function requestTradeResultList2(body, leagueId) {
  let data = cache2.get([body, leagueId]);
  if (!data) {
    preventQueueCreation([{ count: 1, limiters: RATE_LIMIT_RULES.EXCHANGE }]);
    await RateLimiter.waitMulti(RATE_LIMIT_RULES.EXCHANGE);
    const response = await Host.proxy(
      `${poeWebApi()}/api/trade2/exchange/${leagueId}`,
      {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      }
    );
    adjustRateLimits(RATE_LIMIT_RULES.EXCHANGE, response.headers);
    const _data = await response.json();
    if (_data.error) {
      throw new Error(_data.error.message);
    } else {
      data = _data;
    }
    cache2.set(
      [body, leagueId],
      data,
      Cache.deriveTtl(...RATE_LIMIT_RULES.EXCHANGE)
    );
  }
  return data;
}
function toPricingResult(result, opts, offer) {
  return {
    id: result.id,
    relativeDate: DateTime.fromISO(result.listing.indexed).toRelative({ style: "short" }) ?? "",
    exchangeAmount: result.listing.offers[offer].exchange.amount,
    itemAmount: result.listing.offers[offer].item.amount,
    stock: result.listing.offers[offer].item.stock,
    isMine: result.listing.account.name === opts.accountName,
    ign: result.listing.account.lastCharacterName,
    accountName: result.listing.account.name,
    accountStatus: result.listing.account.online ? result.listing.account.online.status === "afk" ? "afk" : "online" : "offline"
  };
}
function createTradeRequest2(filters, item, have) {
  if (filters.trade.listingType === "securable" || filters.trade.listingType === "available") {
    console.error(
      "securable and available are not supported for bulk, you shouldn't ever see this"
    );
    filters.trade.listingType = "online";
  }
  return {
    engine: "new",
    query: {
      have,
      want: [tradeTag(item)],
      status: {
        option: filters.trade.listingType
      },
      minimum: filters.stackSize && !filters.stackSize.disabled ? filters.stackSize.value : void 0
      // fulfillable: null
    },
    sort: { have: "asc" }
  };
}
var SHOW_RESULTS = 8;
var API_FETCH_LIMIT = 100;
async function execBulkSearch(item, filters, have, opts) {
  const query = await requestTradeResultList2(
    createTradeRequest2(filters, item, have),
    filters.trade.league
  );
  const offer = 0;
  const results = Object.values(query.result).filter(
    (result) => result.listing.offers.length === 1
  );
  const resultByHave = have.map((tradeTag2) => {
    const resultsTag = results.filter(
      (result) => result.listing.offers[offer].exchange.currency === tradeTag2
    );
    const loadedOnDemand = tradeTag2 === "exalted" && resultsTag.length < SHOW_RESULTS && query.total > API_FETCH_LIMIT;
    if (loadedOnDemand) return null;
    const listed = resultsTag.sort(
      (a, b) => a.listing.offers[offer].exchange.amount / a.listing.offers[offer].item.amount - b.listing.offers[offer].exchange.amount / b.listing.offers[offer].item.amount
    ).slice(0, SHOW_RESULTS).map((result) => toPricingResult(result, opts, offer));
    const chaosIsLoaded = tradeTag2 === "divine" && resultsTag.length < results.length && (results.length - resultsTag.length >= SHOW_RESULTS || query.total <= API_FETCH_LIMIT);
    return {
      queryId: query.id,
      haveTag: tradeTag2,
      // this is a best guess when making request with multiple `have` currencies
      total: chaosIsLoaded ? resultsTag.length : query.total - (results.length - resultsTag.length),
      listed
    };
  });
  return resultByHave;
}
export {
  AppConfig,
  CLIENT_STRINGS,
  FilterTag,
  Host,
  ITEM_BY_REF,
  ITEM_BY_TRANSLATED,
  ItemCategory,
  ItemRarity,
  Settings as LuxonSettings,
  ModifierType as ModType,
  ModifierType,
  STAT_BY_REF,
  apiToSatisfySearch,
  pathofexile_bulk_exports as bulk,
  createFilters,
  createPresets,
  data_exports as data,
  defaultConfig,
  displayRounding,
  poeWebApi as getTradeEndpoint,
  init,
  loadForLang,
  parseClipboard,
  pathofexile_trade_exports as trade,
  tradeTag,
  updateConfig,
  useLeagues,
  usePoeninja,
  useTradeData
};
