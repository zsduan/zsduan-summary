import {
  __commonJS
} from "./chunk-PLDDJCW6.js";

// node_modules/.pnpm/mavon-editor@3.0.2/node_modules/mavon-editor/dist/katex/katex.min.js
var require_katex_min = __commonJS({
  "node_modules/.pnpm/mavon-editor@3.0.2/node_modules/mavon-editor/dist/katex/katex.min.js"(exports, module) {
    !function(t, e) {
      "object" == typeof exports && "object" == typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define([], e) : "object" == typeof exports ? exports.katex = e() : t.katex = e();
    }("undefined" != typeof self ? self : exports, function() {
      return function(t) {
        var e = {};
        function r(a) {
          if (e[a]) return e[a].exports;
          var n = e[a] = { i: a, l: false, exports: {} };
          return t[a].call(n.exports, n, n.exports, r), n.l = true, n.exports;
        }
        return r.m = t, r.c = e, r.d = function(t2, e2, a) {
          r.o(t2, e2) || Object.defineProperty(t2, e2, { enumerable: true, get: a });
        }, r.r = function(t2) {
          "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(t2, "__esModule", { value: true });
        }, r.t = function(t2, e2) {
          if (1 & e2 && (t2 = r(t2)), 8 & e2) return t2;
          if (4 & e2 && "object" == typeof t2 && t2 && t2.__esModule) return t2;
          var a = /* @__PURE__ */ Object.create(null);
          if (r.r(a), Object.defineProperty(a, "default", { enumerable: true, value: t2 }), 2 & e2 && "string" != typeof t2) for (var n in t2) r.d(a, n, (function(e3) {
            return t2[e3];
          }).bind(null, n));
          return a;
        }, r.n = function(t2) {
          var e2 = t2 && t2.__esModule ? function() {
            return t2.default;
          } : function() {
            return t2;
          };
          return r.d(e2, "a", e2), e2;
        }, r.o = function(t2, e2) {
          return Object.prototype.hasOwnProperty.call(t2, e2);
        }, r.p = "", r(r.s = 1);
      }([function(t, e, r) {
      }, function(t, e, r) {
        "use strict";
        r.r(e);
        r(0);
        var a = function() {
          function t2(t3, e2, r2) {
            this.lexer = void 0, this.start = void 0, this.end = void 0, this.lexer = t3, this.start = e2, this.end = r2;
          }
          return t2.range = function(e2, r2) {
            return r2 ? e2 && e2.loc && r2.loc && e2.loc.lexer === r2.loc.lexer ? new t2(e2.loc.lexer, e2.loc.start, r2.loc.end) : null : e2 && e2.loc;
          }, t2;
        }(), n = function() {
          function t2(t3, e2) {
            this.text = void 0, this.loc = void 0, this.text = t3, this.loc = e2;
          }
          return t2.prototype.range = function(e2, r2) {
            return new t2(r2, a.range(this, e2));
          }, t2;
        }(), i = function t2(e2, r2) {
          this.position = void 0;
          var a2, n2 = "KaTeX parse error: " + e2, i2 = r2 && r2.loc;
          if (i2 && i2.start <= i2.end) {
            var o2 = i2.lexer.input;
            a2 = i2.start;
            var s2 = i2.end;
            a2 === o2.length ? n2 += " at end of input: " : n2 += " at position " + (a2 + 1) + ": ";
            var h2 = o2.slice(a2, s2).replace(/[^]/g, "$&̲");
            n2 += (a2 > 15 ? "…" + o2.slice(a2 - 15, a2) : o2.slice(0, a2)) + h2 + (s2 + 15 < o2.length ? o2.slice(s2, s2 + 15) + "…" : o2.slice(s2));
          }
          var l2 = new Error(n2);
          return l2.name = "ParseError", l2.__proto__ = t2.prototype, l2.position = a2, l2;
        };
        i.prototype.__proto__ = Error.prototype;
        var o = i, s = /([A-Z])/g, h = { "&": "&amp;", ">": "&gt;", "<": "&lt;", '"': "&quot;", "'": "&#x27;" }, l = /[&><"']/g;
        var m = function t2(e2) {
          return "ordgroup" === e2.type ? 1 === e2.body.length ? t2(e2.body[0]) : e2 : "color" === e2.type ? 1 === e2.body.length ? t2(e2.body[0]) : e2 : "font" === e2.type ? t2(e2.body) : e2;
        }, c = { contains: function(t2, e2) {
          return -1 !== t2.indexOf(e2);
        }, deflt: function(t2, e2) {
          return void 0 === t2 ? e2 : t2;
        }, escape: function(t2) {
          return String(t2).replace(l, function(t3) {
            return h[t3];
          });
        }, hyphenate: function(t2) {
          return t2.replace(s, "-$1").toLowerCase();
        }, getBaseElem: m, isCharacterBox: function(t2) {
          var e2 = m(t2);
          return "mathord" === e2.type || "textord" === e2.type || "atom" === e2.type;
        }, protocolFromUrl: function(t2) {
          var e2 = /^\s*([^\\\/#]*?)(?::|&#0*58|&#x0*3a)/i.exec(t2);
          return null != e2 ? e2[1] : "_relative";
        } }, u = function() {
          function t2(t3) {
            this.displayMode = void 0, this.output = void 0, this.leqno = void 0, this.fleqn = void 0, this.throwOnError = void 0, this.errorColor = void 0, this.macros = void 0, this.minRuleThickness = void 0, this.colorIsTextColor = void 0, this.strict = void 0, this.trust = void 0, this.maxSize = void 0, this.maxExpand = void 0, t3 = t3 || {}, this.displayMode = c.deflt(t3.displayMode, false), this.output = c.deflt(t3.output, "htmlAndMathml"), this.leqno = c.deflt(t3.leqno, false), this.fleqn = c.deflt(t3.fleqn, false), this.throwOnError = c.deflt(t3.throwOnError, true), this.errorColor = c.deflt(t3.errorColor, "#cc0000"), this.macros = t3.macros || {}, this.minRuleThickness = Math.max(0, c.deflt(t3.minRuleThickness, 0)), this.colorIsTextColor = c.deflt(t3.colorIsTextColor, false), this.strict = c.deflt(t3.strict, "warn"), this.trust = c.deflt(t3.trust, false), this.maxSize = Math.max(0, c.deflt(t3.maxSize, 1 / 0)), this.maxExpand = Math.max(0, c.deflt(t3.maxExpand, 1e3));
          }
          var e2 = t2.prototype;
          return e2.reportNonstrict = function(t3, e3, r2) {
            var a2 = this.strict;
            if ("function" == typeof a2 && (a2 = a2(t3, e3, r2)), a2 && "ignore" !== a2) {
              if (true === a2 || "error" === a2) throw new o("LaTeX-incompatible input and strict mode is set to 'error': " + e3 + " [" + t3 + "]", r2);
              "warn" === a2 ? "undefined" != typeof console && console.warn("LaTeX-incompatible input and strict mode is set to 'warn': " + e3 + " [" + t3 + "]") : "undefined" != typeof console && console.warn("LaTeX-incompatible input and strict mode is set to unrecognized '" + a2 + "': " + e3 + " [" + t3 + "]");
            }
          }, e2.useStrictBehavior = function(t3, e3, r2) {
            var a2 = this.strict;
            if ("function" == typeof a2) try {
              a2 = a2(t3, e3, r2);
            } catch (t4) {
              a2 = "error";
            }
            return !(!a2 || "ignore" === a2) && (true === a2 || "error" === a2 || ("warn" === a2 ? ("undefined" != typeof console && console.warn("LaTeX-incompatible input and strict mode is set to 'warn': " + e3 + " [" + t3 + "]"), false) : ("undefined" != typeof console && console.warn("LaTeX-incompatible input and strict mode is set to unrecognized '" + a2 + "': " + e3 + " [" + t3 + "]"), false)));
          }, e2.isTrusted = function(t3) {
            t3.url && !t3.protocol && (t3.protocol = c.protocolFromUrl(t3.url));
            var e3 = "function" == typeof this.trust ? this.trust(t3) : this.trust;
            return Boolean(e3);
          }, t2;
        }(), p = function() {
          function t2(t3, e3, r2) {
            this.id = void 0, this.size = void 0, this.cramped = void 0, this.id = t3, this.size = e3, this.cramped = r2;
          }
          var e2 = t2.prototype;
          return e2.sup = function() {
            return d[f[this.id]];
          }, e2.sub = function() {
            return d[g[this.id]];
          }, e2.fracNum = function() {
            return d[x[this.id]];
          }, e2.fracDen = function() {
            return d[v[this.id]];
          }, e2.cramp = function() {
            return d[b[this.id]];
          }, e2.text = function() {
            return d[y[this.id]];
          }, e2.isTight = function() {
            return this.size >= 2;
          }, t2;
        }(), d = [new p(0, 0, false), new p(1, 0, true), new p(2, 1, false), new p(3, 1, true), new p(4, 2, false), new p(5, 2, true), new p(6, 3, false), new p(7, 3, true)], f = [4, 5, 4, 5, 6, 7, 6, 7], g = [5, 5, 5, 5, 7, 7, 7, 7], x = [2, 3, 4, 5, 6, 7, 6, 7], v = [3, 3, 5, 5, 7, 7, 7, 7], b = [1, 1, 3, 3, 5, 5, 7, 7], y = [0, 1, 2, 3, 2, 3, 2, 3], w = { DISPLAY: d[0], TEXT: d[2], SCRIPT: d[4], SCRIPTSCRIPT: d[6] }, k = [{ name: "latin", blocks: [[256, 591], [768, 879]] }, { name: "cyrillic", blocks: [[1024, 1279]] }, { name: "brahmic", blocks: [[2304, 4255]] }, { name: "georgian", blocks: [[4256, 4351]] }, { name: "cjk", blocks: [[12288, 12543], [19968, 40879], [65280, 65376]] }, { name: "hangul", blocks: [[44032, 55215]] }];
        var S = [];
        function M(t2) {
          for (var e2 = 0; e2 < S.length; e2 += 2) if (t2 >= S[e2] && t2 <= S[e2 + 1]) return true;
          return false;
        }
        k.forEach(function(t2) {
          return t2.blocks.forEach(function(t3) {
            return S.push.apply(S, t3);
          });
        });
        var z = { doubleleftarrow: "M262 157\nl10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3\n 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28\n 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5\nc2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5\n 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87\n-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7\n-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z\nm8 0v40h399730v-40zm0 194v40h399730v-40z", doublerightarrow: "M399738 392l\n-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5\n 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88\n-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68\n-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18\n-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782\nc-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3\n-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z", leftarrow: "M400000 241H110l3-3c68.7-52.7 113.7-120\n 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8\n-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247\nc-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208\n 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3\n 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202\n l-3-3h399890zM100 241v40h399900v-40z", leftbrace: "M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117\n-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7\n 5-6 9-10 13-.7 1-7.3 1-20 1H6z", leftbraceunder: "M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13\n 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688\n 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7\n-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z", leftgroup: "M400000 80\nH435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0\n 435 0h399565z", leftgroupunder: "M400000 262\nH435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219\n 435 219h399565z", leftharpoon: "M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3\n-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5\n-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7\n-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z", leftharpoonplus: "M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5\n 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3\n-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7\n-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z\nm0 0v40h400000v-40z", leftharpoondown: "M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333\n 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5\n 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667\n-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z", leftharpoondownplus: "M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12\n 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7\n-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0\nv40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z", lefthook: "M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5\n-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3\n-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21\n 71.5 23h399859zM103 281v-40h399897v40z", leftlinesegment: "M40 281 V428 H0 V94 H40 V241 H400000 v40z\nM40 281 V428 H0 V94 H40 V241 H400000 v40z", leftmapsto: "M40 281 V448H0V74H40V241H400000v40z\nM40 281 V448H0V74H40V241H400000v40z", leftToFrom: "M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23\n-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8\nc28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3\n 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z", longequal: "M0 50 h400000 v40H0z m0 194h40000v40H0z\nM0 50 h400000 v40H0z m0 194h40000v40H0z", midbrace: "M200428 334\nc-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14\n-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7\n 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11\n 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z", midbraceunder: "M199572 214\nc100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14\n 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3\n 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0\n-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z", oiintSize1: "M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6\n-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z\nm368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8\n60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z", oiintSize2: "M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8\n-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z\nm502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2\nc0 110 84 276 504 276s502.4-166 502.4-276z", oiiintSize1: "M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6\n-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z\nm525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0\n85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z", oiiintSize2: "M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8\n-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z\nm770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1\nc0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z", rightarrow: "M0 241v40h399891c-47.3 35.3-84 78-110 128\n-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20\n 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7\n 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85\n-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5\n-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67\n 151.7 139 205zm0 0v40h399900v-40z", rightbrace: "M400000 542l\n-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5\ns-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1\nc124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z", rightbraceunder: "M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3\n 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237\n-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z", rightgroup: "M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0\n 3-1 3-3v-38c-76-158-257-219-435-219H0z", rightgroupunder: "M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18\n 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z", rightharpoon: "M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3\n-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2\n-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58\n 69.2 92 94.5zm0 0v40h399900v-40z", rightharpoonplus: "M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11\n-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7\n 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z\nm0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z", rightharpoondown: "M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8\n 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5\n-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95\n-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z", rightharpoondownplus: "M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8\n 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3\n 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3\n-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z\nm0-194v40h400000v-40zm0 0v40h400000v-40z", righthook: "M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3\n 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0\n-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21\n 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z", rightlinesegment: "M399960 241 V94 h40 V428 h-40 V281 H0 v-40z\nM399960 241 V94 h40 V428 h-40 V281 H0 v-40z", rightToFrom: "M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23\n 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32\n-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142\n-167z M100 147v40h399900v-40zM0 341v40h399900v-40z", twoheadleftarrow: "M0 167c68 40\n 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69\n-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3\n-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19\n-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101\n 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z", twoheadrightarrow: "M400000 167\nc-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3\n 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42\n 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333\n-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70\n 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z", tilde1: "M200 55.538c-77 0-168 73.953-177 73.953-3 0-7\n-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0\n 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0\n 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128\n-68.267.847-113-73.952-191-73.952z", tilde2: "M344 55.266c-142 0-300.638 81.316-311.5 86.418\n-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9\n 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114\nc1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751\n 181.476 676 181.476c-149 0-189-126.21-332-126.21z", tilde3: "M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457\n-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0\n 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697\n 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696\n -338 0-409-156.573-744-156.573z", tilde4: "M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345\n-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409\n 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9\n 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409\n -175.236-744-175.236z", vec: "M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5\n3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11\n10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63\n-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1\n-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59\nH213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359\nc-16-25.333-24-45-24-59z", widehat1: "M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22\nc-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z", widehat2: "M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z", widehat3: "M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z", widehat4: "M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z", widecheck1: "M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,\n-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z", widecheck2: "M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z", widecheck3: "M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z", widecheck4: "M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z", baraboveleftarrow: "M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202\nc4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5\nc-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130\ns-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47\n121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6\ns2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11\nc0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z\nM100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z", rightarrowabovebar: "M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32\n-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0\n13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39\n-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5\n-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5\n-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67\n151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z", baraboveshortleftharpoon: "M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11\nc1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17\nc2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21\nc-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40\nc-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z\nM0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z", rightharpoonaboveshortbar: "M0,241 l0,40c399126,0,399993,0,399993,0\nc4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,\n-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6\nc-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z\nM0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z", shortbaraboveleftharpoon: "M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11\nc1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,\n1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,\n-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z\nM93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z", shortrightharpoonabovebar: "M53,241l0,40c398570,0,399437,0,399437,0\nc4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,\n-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6\nc-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z\nM500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z" }, A = function() {
          function t2(t3) {
            this.children = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.children = t3, this.classes = [], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = {};
          }
          var e2 = t2.prototype;
          return e2.hasClass = function(t3) {
            return c.contains(this.classes, t3);
          }, e2.toNode = function() {
            for (var t3 = document.createDocumentFragment(), e3 = 0; e3 < this.children.length; e3++) t3.appendChild(this.children[e3].toNode());
            return t3;
          }, e2.toMarkup = function() {
            for (var t3 = "", e3 = 0; e3 < this.children.length; e3++) t3 += this.children[e3].toMarkup();
            return t3;
          }, e2.toText = function() {
            var t3 = function(t4) {
              return t4.toText();
            };
            return this.children.map(t3).join("");
          }, t2;
        }(), T = function(t2) {
          return t2.filter(function(t3) {
            return t3;
          }).join(" ");
        }, B = function(t2, e2, r2) {
          if (this.classes = t2 || [], this.attributes = {}, this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = r2 || {}, e2) {
            e2.style.isTight() && this.classes.push("mtight");
            var a2 = e2.getColor();
            a2 && (this.style.color = a2);
          }
        }, C = function(t2) {
          var e2 = document.createElement(t2);
          for (var r2 in e2.className = T(this.classes), this.style) this.style.hasOwnProperty(r2) && (e2.style[r2] = this.style[r2]);
          for (var a2 in this.attributes) this.attributes.hasOwnProperty(a2) && e2.setAttribute(a2, this.attributes[a2]);
          for (var n2 = 0; n2 < this.children.length; n2++) e2.appendChild(this.children[n2].toNode());
          return e2;
        }, q = function(t2) {
          var e2 = "<" + t2;
          this.classes.length && (e2 += ' class="' + c.escape(T(this.classes)) + '"');
          var r2 = "";
          for (var a2 in this.style) this.style.hasOwnProperty(a2) && (r2 += c.hyphenate(a2) + ":" + this.style[a2] + ";");
          for (var n2 in r2 && (e2 += ' style="' + c.escape(r2) + '"'), this.attributes) this.attributes.hasOwnProperty(n2) && (e2 += " " + n2 + '="' + c.escape(this.attributes[n2]) + '"');
          e2 += ">";
          for (var i2 = 0; i2 < this.children.length; i2++) e2 += this.children[i2].toMarkup();
          return e2 += "</" + t2 + ">";
        }, N = function() {
          function t2(t3, e3, r2, a2) {
            this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.width = void 0, this.maxFontSize = void 0, this.style = void 0, B.call(this, t3, r2, a2), this.children = e3 || [];
          }
          var e2 = t2.prototype;
          return e2.setAttribute = function(t3, e3) {
            this.attributes[t3] = e3;
          }, e2.hasClass = function(t3) {
            return c.contains(this.classes, t3);
          }, e2.toNode = function() {
            return C.call(this, "span");
          }, e2.toMarkup = function() {
            return q.call(this, "span");
          }, t2;
        }(), I = function() {
          function t2(t3, e3, r2, a2) {
            this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, B.call(this, e3, a2), this.children = r2 || [], this.setAttribute("href", t3);
          }
          var e2 = t2.prototype;
          return e2.setAttribute = function(t3, e3) {
            this.attributes[t3] = e3;
          }, e2.hasClass = function(t3) {
            return c.contains(this.classes, t3);
          }, e2.toNode = function() {
            return C.call(this, "a");
          }, e2.toMarkup = function() {
            return q.call(this, "a");
          }, t2;
        }(), R = function() {
          function t2(t3, e3, r2) {
            this.src = void 0, this.alt = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.alt = e3, this.src = t3, this.classes = ["mord"], this.style = r2;
          }
          var e2 = t2.prototype;
          return e2.hasClass = function(t3) {
            return c.contains(this.classes, t3);
          }, e2.toNode = function() {
            var t3 = document.createElement("img");
            for (var e3 in t3.src = this.src, t3.alt = this.alt, t3.className = "mord", this.style) this.style.hasOwnProperty(e3) && (t3.style[e3] = this.style[e3]);
            return t3;
          }, e2.toMarkup = function() {
            var t3 = "<img  src='" + this.src + " 'alt='" + this.alt + "' ", e3 = "";
            for (var r2 in this.style) this.style.hasOwnProperty(r2) && (e3 += c.hyphenate(r2) + ":" + this.style[r2] + ";");
            return e3 && (t3 += ' style="' + c.escape(e3) + '"'), t3 += "'/>";
          }, t2;
        }(), O = { "î": "ı̂", "ï": "ı̈", "í": "ı́", "ì": "ı̀" }, E = function() {
          function t2(t3, e3, r2, a2, n2, i2, o2, s2) {
            this.text = void 0, this.height = void 0, this.depth = void 0, this.italic = void 0, this.skew = void 0, this.width = void 0, this.maxFontSize = void 0, this.classes = void 0, this.style = void 0, this.text = t3, this.height = e3 || 0, this.depth = r2 || 0, this.italic = a2 || 0, this.skew = n2 || 0, this.width = i2 || 0, this.classes = o2 || [], this.style = s2 || {}, this.maxFontSize = 0;
            var h2 = function(t4) {
              for (var e4 = 0; e4 < k.length; e4++) for (var r3 = k[e4], a3 = 0; a3 < r3.blocks.length; a3++) {
                var n3 = r3.blocks[a3];
                if (t4 >= n3[0] && t4 <= n3[1]) return r3.name;
              }
              return null;
            }(this.text.charCodeAt(0));
            h2 && this.classes.push(h2 + "_fallback"), /[\xee\xef\xed\xec]/.test(this.text) && (this.text = O[this.text]);
          }
          var e2 = t2.prototype;
          return e2.hasClass = function(t3) {
            return c.contains(this.classes, t3);
          }, e2.toNode = function() {
            var t3 = document.createTextNode(this.text), e3 = null;
            for (var r2 in this.italic > 0 && ((e3 = document.createElement("span")).style.marginRight = this.italic + "em"), this.classes.length > 0 && ((e3 = e3 || document.createElement("span")).className = T(this.classes)), this.style) this.style.hasOwnProperty(r2) && ((e3 = e3 || document.createElement("span")).style[r2] = this.style[r2]);
            return e3 ? (e3.appendChild(t3), e3) : t3;
          }, e2.toMarkup = function() {
            var t3 = false, e3 = "<span";
            this.classes.length && (t3 = true, e3 += ' class="', e3 += c.escape(T(this.classes)), e3 += '"');
            var r2 = "";
            for (var a2 in this.italic > 0 && (r2 += "margin-right:" + this.italic + "em;"), this.style) this.style.hasOwnProperty(a2) && (r2 += c.hyphenate(a2) + ":" + this.style[a2] + ";");
            r2 && (t3 = true, e3 += ' style="' + c.escape(r2) + '"');
            var n2 = c.escape(this.text);
            return t3 ? (e3 += ">", e3 += n2, e3 += "</span>") : n2;
          }, t2;
        }(), L = function() {
          function t2(t3, e3) {
            this.children = void 0, this.attributes = void 0, this.children = t3 || [], this.attributes = e3 || {};
          }
          var e2 = t2.prototype;
          return e2.toNode = function() {
            var t3 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            for (var e3 in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, e3) && t3.setAttribute(e3, this.attributes[e3]);
            for (var r2 = 0; r2 < this.children.length; r2++) t3.appendChild(this.children[r2].toNode());
            return t3;
          }, e2.toMarkup = function() {
            var t3 = "<svg";
            for (var e3 in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, e3) && (t3 += " " + e3 + "='" + this.attributes[e3] + "'");
            t3 += ">";
            for (var r2 = 0; r2 < this.children.length; r2++) t3 += this.children[r2].toMarkup();
            return t3 += "</svg>";
          }, t2;
        }(), H = function() {
          function t2(t3, e3) {
            this.pathName = void 0, this.alternate = void 0, this.pathName = t3, this.alternate = e3;
          }
          var e2 = t2.prototype;
          return e2.toNode = function() {
            var t3 = document.createElementNS("http://www.w3.org/2000/svg", "path");
            return this.alternate ? t3.setAttribute("d", this.alternate) : t3.setAttribute("d", z[this.pathName]), t3;
          }, e2.toMarkup = function() {
            return this.alternate ? "<path d='" + this.alternate + "'/>" : "<path d='" + z[this.pathName] + "'/>";
          }, t2;
        }(), P = function() {
          function t2(t3) {
            this.attributes = void 0, this.attributes = t3 || {};
          }
          var e2 = t2.prototype;
          return e2.toNode = function() {
            var t3 = document.createElementNS("http://www.w3.org/2000/svg", "line");
            for (var e3 in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, e3) && t3.setAttribute(e3, this.attributes[e3]);
            return t3;
          }, e2.toMarkup = function() {
            var t3 = "<line";
            for (var e3 in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, e3) && (t3 += " " + e3 + "='" + this.attributes[e3] + "'");
            return t3 += "/>";
          }, t2;
        }();
        function D(t2) {
          if (t2 instanceof E) return t2;
          throw new Error("Expected symbolNode but got " + String(t2) + ".");
        }
        var F = { "AMS-Regular": { 65: [0, 0.68889, 0, 0, 0.72222], 66: [0, 0.68889, 0, 0, 0.66667], 67: [0, 0.68889, 0, 0, 0.72222], 68: [0, 0.68889, 0, 0, 0.72222], 69: [0, 0.68889, 0, 0, 0.66667], 70: [0, 0.68889, 0, 0, 0.61111], 71: [0, 0.68889, 0, 0, 0.77778], 72: [0, 0.68889, 0, 0, 0.77778], 73: [0, 0.68889, 0, 0, 0.38889], 74: [0.16667, 0.68889, 0, 0, 0.5], 75: [0, 0.68889, 0, 0, 0.77778], 76: [0, 0.68889, 0, 0, 0.66667], 77: [0, 0.68889, 0, 0, 0.94445], 78: [0, 0.68889, 0, 0, 0.72222], 79: [0.16667, 0.68889, 0, 0, 0.77778], 80: [0, 0.68889, 0, 0, 0.61111], 81: [0.16667, 0.68889, 0, 0, 0.77778], 82: [0, 0.68889, 0, 0, 0.72222], 83: [0, 0.68889, 0, 0, 0.55556], 84: [0, 0.68889, 0, 0, 0.66667], 85: [0, 0.68889, 0, 0, 0.72222], 86: [0, 0.68889, 0, 0, 0.72222], 87: [0, 0.68889, 0, 0, 1], 88: [0, 0.68889, 0, 0, 0.72222], 89: [0, 0.68889, 0, 0, 0.72222], 90: [0, 0.68889, 0, 0, 0.66667], 107: [0, 0.68889, 0, 0, 0.55556], 165: [0, 0.675, 0.025, 0, 0.75], 174: [0.15559, 0.69224, 0, 0, 0.94666], 240: [0, 0.68889, 0, 0, 0.55556], 295: [0, 0.68889, 0, 0, 0.54028], 710: [0, 0.825, 0, 0, 2.33334], 732: [0, 0.9, 0, 0, 2.33334], 770: [0, 0.825, 0, 0, 2.33334], 771: [0, 0.9, 0, 0, 2.33334], 989: [0.08167, 0.58167, 0, 0, 0.77778], 1008: [0, 0.43056, 0.04028, 0, 0.66667], 8245: [0, 0.54986, 0, 0, 0.275], 8463: [0, 0.68889, 0, 0, 0.54028], 8487: [0, 0.68889, 0, 0, 0.72222], 8498: [0, 0.68889, 0, 0, 0.55556], 8502: [0, 0.68889, 0, 0, 0.66667], 8503: [0, 0.68889, 0, 0, 0.44445], 8504: [0, 0.68889, 0, 0, 0.66667], 8513: [0, 0.68889, 0, 0, 0.63889], 8592: [-0.03598, 0.46402, 0, 0, 0.5], 8594: [-0.03598, 0.46402, 0, 0, 0.5], 8602: [-0.13313, 0.36687, 0, 0, 1], 8603: [-0.13313, 0.36687, 0, 0, 1], 8606: [0.01354, 0.52239, 0, 0, 1], 8608: [0.01354, 0.52239, 0, 0, 1], 8610: [0.01354, 0.52239, 0, 0, 1.11111], 8611: [0.01354, 0.52239, 0, 0, 1.11111], 8619: [0, 0.54986, 0, 0, 1], 8620: [0, 0.54986, 0, 0, 1], 8621: [-0.13313, 0.37788, 0, 0, 1.38889], 8622: [-0.13313, 0.36687, 0, 0, 1], 8624: [0, 0.69224, 0, 0, 0.5], 8625: [0, 0.69224, 0, 0, 0.5], 8630: [0, 0.43056, 0, 0, 1], 8631: [0, 0.43056, 0, 0, 1], 8634: [0.08198, 0.58198, 0, 0, 0.77778], 8635: [0.08198, 0.58198, 0, 0, 0.77778], 8638: [0.19444, 0.69224, 0, 0, 0.41667], 8639: [0.19444, 0.69224, 0, 0, 0.41667], 8642: [0.19444, 0.69224, 0, 0, 0.41667], 8643: [0.19444, 0.69224, 0, 0, 0.41667], 8644: [0.1808, 0.675, 0, 0, 1], 8646: [0.1808, 0.675, 0, 0, 1], 8647: [0.1808, 0.675, 0, 0, 1], 8648: [0.19444, 0.69224, 0, 0, 0.83334], 8649: [0.1808, 0.675, 0, 0, 1], 8650: [0.19444, 0.69224, 0, 0, 0.83334], 8651: [0.01354, 0.52239, 0, 0, 1], 8652: [0.01354, 0.52239, 0, 0, 1], 8653: [-0.13313, 0.36687, 0, 0, 1], 8654: [-0.13313, 0.36687, 0, 0, 1], 8655: [-0.13313, 0.36687, 0, 0, 1], 8666: [0.13667, 0.63667, 0, 0, 1], 8667: [0.13667, 0.63667, 0, 0, 1], 8669: [-0.13313, 0.37788, 0, 0, 1], 8672: [-0.064, 0.437, 0, 0, 1.334], 8674: [-0.064, 0.437, 0, 0, 1.334], 8705: [0, 0.825, 0, 0, 0.5], 8708: [0, 0.68889, 0, 0, 0.55556], 8709: [0.08167, 0.58167, 0, 0, 0.77778], 8717: [0, 0.43056, 0, 0, 0.42917], 8722: [-0.03598, 0.46402, 0, 0, 0.5], 8724: [0.08198, 0.69224, 0, 0, 0.77778], 8726: [0.08167, 0.58167, 0, 0, 0.77778], 8733: [0, 0.69224, 0, 0, 0.77778], 8736: [0, 0.69224, 0, 0, 0.72222], 8737: [0, 0.69224, 0, 0, 0.72222], 8738: [0.03517, 0.52239, 0, 0, 0.72222], 8739: [0.08167, 0.58167, 0, 0, 0.22222], 8740: [0.25142, 0.74111, 0, 0, 0.27778], 8741: [0.08167, 0.58167, 0, 0, 0.38889], 8742: [0.25142, 0.74111, 0, 0, 0.5], 8756: [0, 0.69224, 0, 0, 0.66667], 8757: [0, 0.69224, 0, 0, 0.66667], 8764: [-0.13313, 0.36687, 0, 0, 0.77778], 8765: [-0.13313, 0.37788, 0, 0, 0.77778], 8769: [-0.13313, 0.36687, 0, 0, 0.77778], 8770: [-0.03625, 0.46375, 0, 0, 0.77778], 8774: [0.30274, 0.79383, 0, 0, 0.77778], 8776: [-0.01688, 0.48312, 0, 0, 0.77778], 8778: [0.08167, 0.58167, 0, 0, 0.77778], 8782: [0.06062, 0.54986, 0, 0, 0.77778], 8783: [0.06062, 0.54986, 0, 0, 0.77778], 8785: [0.08198, 0.58198, 0, 0, 0.77778], 8786: [0.08198, 0.58198, 0, 0, 0.77778], 8787: [0.08198, 0.58198, 0, 0, 0.77778], 8790: [0, 0.69224, 0, 0, 0.77778], 8791: [0.22958, 0.72958, 0, 0, 0.77778], 8796: [0.08198, 0.91667, 0, 0, 0.77778], 8806: [0.25583, 0.75583, 0, 0, 0.77778], 8807: [0.25583, 0.75583, 0, 0, 0.77778], 8808: [0.25142, 0.75726, 0, 0, 0.77778], 8809: [0.25142, 0.75726, 0, 0, 0.77778], 8812: [0.25583, 0.75583, 0, 0, 0.5], 8814: [0.20576, 0.70576, 0, 0, 0.77778], 8815: [0.20576, 0.70576, 0, 0, 0.77778], 8816: [0.30274, 0.79383, 0, 0, 0.77778], 8817: [0.30274, 0.79383, 0, 0, 0.77778], 8818: [0.22958, 0.72958, 0, 0, 0.77778], 8819: [0.22958, 0.72958, 0, 0, 0.77778], 8822: [0.1808, 0.675, 0, 0, 0.77778], 8823: [0.1808, 0.675, 0, 0, 0.77778], 8828: [0.13667, 0.63667, 0, 0, 0.77778], 8829: [0.13667, 0.63667, 0, 0, 0.77778], 8830: [0.22958, 0.72958, 0, 0, 0.77778], 8831: [0.22958, 0.72958, 0, 0, 0.77778], 8832: [0.20576, 0.70576, 0, 0, 0.77778], 8833: [0.20576, 0.70576, 0, 0, 0.77778], 8840: [0.30274, 0.79383, 0, 0, 0.77778], 8841: [0.30274, 0.79383, 0, 0, 0.77778], 8842: [0.13597, 0.63597, 0, 0, 0.77778], 8843: [0.13597, 0.63597, 0, 0, 0.77778], 8847: [0.03517, 0.54986, 0, 0, 0.77778], 8848: [0.03517, 0.54986, 0, 0, 0.77778], 8858: [0.08198, 0.58198, 0, 0, 0.77778], 8859: [0.08198, 0.58198, 0, 0, 0.77778], 8861: [0.08198, 0.58198, 0, 0, 0.77778], 8862: [0, 0.675, 0, 0, 0.77778], 8863: [0, 0.675, 0, 0, 0.77778], 8864: [0, 0.675, 0, 0, 0.77778], 8865: [0, 0.675, 0, 0, 0.77778], 8872: [0, 0.69224, 0, 0, 0.61111], 8873: [0, 0.69224, 0, 0, 0.72222], 8874: [0, 0.69224, 0, 0, 0.88889], 8876: [0, 0.68889, 0, 0, 0.61111], 8877: [0, 0.68889, 0, 0, 0.61111], 8878: [0, 0.68889, 0, 0, 0.72222], 8879: [0, 0.68889, 0, 0, 0.72222], 8882: [0.03517, 0.54986, 0, 0, 0.77778], 8883: [0.03517, 0.54986, 0, 0, 0.77778], 8884: [0.13667, 0.63667, 0, 0, 0.77778], 8885: [0.13667, 0.63667, 0, 0, 0.77778], 8888: [0, 0.54986, 0, 0, 1.11111], 8890: [0.19444, 0.43056, 0, 0, 0.55556], 8891: [0.19444, 0.69224, 0, 0, 0.61111], 8892: [0.19444, 0.69224, 0, 0, 0.61111], 8901: [0, 0.54986, 0, 0, 0.27778], 8903: [0.08167, 0.58167, 0, 0, 0.77778], 8905: [0.08167, 0.58167, 0, 0, 0.77778], 8906: [0.08167, 0.58167, 0, 0, 0.77778], 8907: [0, 0.69224, 0, 0, 0.77778], 8908: [0, 0.69224, 0, 0, 0.77778], 8909: [-0.03598, 0.46402, 0, 0, 0.77778], 8910: [0, 0.54986, 0, 0, 0.76042], 8911: [0, 0.54986, 0, 0, 0.76042], 8912: [0.03517, 0.54986, 0, 0, 0.77778], 8913: [0.03517, 0.54986, 0, 0, 0.77778], 8914: [0, 0.54986, 0, 0, 0.66667], 8915: [0, 0.54986, 0, 0, 0.66667], 8916: [0, 0.69224, 0, 0, 0.66667], 8918: [0.0391, 0.5391, 0, 0, 0.77778], 8919: [0.0391, 0.5391, 0, 0, 0.77778], 8920: [0.03517, 0.54986, 0, 0, 1.33334], 8921: [0.03517, 0.54986, 0, 0, 1.33334], 8922: [0.38569, 0.88569, 0, 0, 0.77778], 8923: [0.38569, 0.88569, 0, 0, 0.77778], 8926: [0.13667, 0.63667, 0, 0, 0.77778], 8927: [0.13667, 0.63667, 0, 0, 0.77778], 8928: [0.30274, 0.79383, 0, 0, 0.77778], 8929: [0.30274, 0.79383, 0, 0, 0.77778], 8934: [0.23222, 0.74111, 0, 0, 0.77778], 8935: [0.23222, 0.74111, 0, 0, 0.77778], 8936: [0.23222, 0.74111, 0, 0, 0.77778], 8937: [0.23222, 0.74111, 0, 0, 0.77778], 8938: [0.20576, 0.70576, 0, 0, 0.77778], 8939: [0.20576, 0.70576, 0, 0, 0.77778], 8940: [0.30274, 0.79383, 0, 0, 0.77778], 8941: [0.30274, 0.79383, 0, 0, 0.77778], 8994: [0.19444, 0.69224, 0, 0, 0.77778], 8995: [0.19444, 0.69224, 0, 0, 0.77778], 9416: [0.15559, 0.69224, 0, 0, 0.90222], 9484: [0, 0.69224, 0, 0, 0.5], 9488: [0, 0.69224, 0, 0, 0.5], 9492: [0, 0.37788, 0, 0, 0.5], 9496: [0, 0.37788, 0, 0, 0.5], 9585: [0.19444, 0.68889, 0, 0, 0.88889], 9586: [0.19444, 0.74111, 0, 0, 0.88889], 9632: [0, 0.675, 0, 0, 0.77778], 9633: [0, 0.675, 0, 0, 0.77778], 9650: [0, 0.54986, 0, 0, 0.72222], 9651: [0, 0.54986, 0, 0, 0.72222], 9654: [0.03517, 0.54986, 0, 0, 0.77778], 9660: [0, 0.54986, 0, 0, 0.72222], 9661: [0, 0.54986, 0, 0, 0.72222], 9664: [0.03517, 0.54986, 0, 0, 0.77778], 9674: [0.11111, 0.69224, 0, 0, 0.66667], 9733: [0.19444, 0.69224, 0, 0, 0.94445], 10003: [0, 0.69224, 0, 0, 0.83334], 10016: [0, 0.69224, 0, 0, 0.83334], 10731: [0.11111, 0.69224, 0, 0, 0.66667], 10846: [0.19444, 0.75583, 0, 0, 0.61111], 10877: [0.13667, 0.63667, 0, 0, 0.77778], 10878: [0.13667, 0.63667, 0, 0, 0.77778], 10885: [0.25583, 0.75583, 0, 0, 0.77778], 10886: [0.25583, 0.75583, 0, 0, 0.77778], 10887: [0.13597, 0.63597, 0, 0, 0.77778], 10888: [0.13597, 0.63597, 0, 0, 0.77778], 10889: [0.26167, 0.75726, 0, 0, 0.77778], 10890: [0.26167, 0.75726, 0, 0, 0.77778], 10891: [0.48256, 0.98256, 0, 0, 0.77778], 10892: [0.48256, 0.98256, 0, 0, 0.77778], 10901: [0.13667, 0.63667, 0, 0, 0.77778], 10902: [0.13667, 0.63667, 0, 0, 0.77778], 10933: [0.25142, 0.75726, 0, 0, 0.77778], 10934: [0.25142, 0.75726, 0, 0, 0.77778], 10935: [0.26167, 0.75726, 0, 0, 0.77778], 10936: [0.26167, 0.75726, 0, 0, 0.77778], 10937: [0.26167, 0.75726, 0, 0, 0.77778], 10938: [0.26167, 0.75726, 0, 0, 0.77778], 10949: [0.25583, 0.75583, 0, 0, 0.77778], 10950: [0.25583, 0.75583, 0, 0, 0.77778], 10955: [0.28481, 0.79383, 0, 0, 0.77778], 10956: [0.28481, 0.79383, 0, 0, 0.77778], 57350: [0.08167, 0.58167, 0, 0, 0.22222], 57351: [0.08167, 0.58167, 0, 0, 0.38889], 57352: [0.08167, 0.58167, 0, 0, 0.77778], 57353: [0, 0.43056, 0.04028, 0, 0.66667], 57356: [0.25142, 0.75726, 0, 0, 0.77778], 57357: [0.25142, 0.75726, 0, 0, 0.77778], 57358: [0.41951, 0.91951, 0, 0, 0.77778], 57359: [0.30274, 0.79383, 0, 0, 0.77778], 57360: [0.30274, 0.79383, 0, 0, 0.77778], 57361: [0.41951, 0.91951, 0, 0, 0.77778], 57366: [0.25142, 0.75726, 0, 0, 0.77778], 57367: [0.25142, 0.75726, 0, 0, 0.77778], 57368: [0.25142, 0.75726, 0, 0, 0.77778], 57369: [0.25142, 0.75726, 0, 0, 0.77778], 57370: [0.13597, 0.63597, 0, 0, 0.77778], 57371: [0.13597, 0.63597, 0, 0, 0.77778] }, "Caligraphic-Regular": { 48: [0, 0.43056, 0, 0, 0.5], 49: [0, 0.43056, 0, 0, 0.5], 50: [0, 0.43056, 0, 0, 0.5], 51: [0.19444, 0.43056, 0, 0, 0.5], 52: [0.19444, 0.43056, 0, 0, 0.5], 53: [0.19444, 0.43056, 0, 0, 0.5], 54: [0, 0.64444, 0, 0, 0.5], 55: [0.19444, 0.43056, 0, 0, 0.5], 56: [0, 0.64444, 0, 0, 0.5], 57: [0.19444, 0.43056, 0, 0, 0.5], 65: [0, 0.68333, 0, 0.19445, 0.79847], 66: [0, 0.68333, 0.03041, 0.13889, 0.65681], 67: [0, 0.68333, 0.05834, 0.13889, 0.52653], 68: [0, 0.68333, 0.02778, 0.08334, 0.77139], 69: [0, 0.68333, 0.08944, 0.11111, 0.52778], 70: [0, 0.68333, 0.09931, 0.11111, 0.71875], 71: [0.09722, 0.68333, 0.0593, 0.11111, 0.59487], 72: [0, 0.68333, 965e-5, 0.11111, 0.84452], 73: [0, 0.68333, 0.07382, 0, 0.54452], 74: [0.09722, 0.68333, 0.18472, 0.16667, 0.67778], 75: [0, 0.68333, 0.01445, 0.05556, 0.76195], 76: [0, 0.68333, 0, 0.13889, 0.68972], 77: [0, 0.68333, 0, 0.13889, 1.2009], 78: [0, 0.68333, 0.14736, 0.08334, 0.82049], 79: [0, 0.68333, 0.02778, 0.11111, 0.79611], 80: [0, 0.68333, 0.08222, 0.08334, 0.69556], 81: [0.09722, 0.68333, 0, 0.11111, 0.81667], 82: [0, 0.68333, 0, 0.08334, 0.8475], 83: [0, 0.68333, 0.075, 0.13889, 0.60556], 84: [0, 0.68333, 0.25417, 0, 0.54464], 85: [0, 0.68333, 0.09931, 0.08334, 0.62583], 86: [0, 0.68333, 0.08222, 0, 0.61278], 87: [0, 0.68333, 0.08222, 0.08334, 0.98778], 88: [0, 0.68333, 0.14643, 0.13889, 0.7133], 89: [0.09722, 0.68333, 0.08222, 0.08334, 0.66834], 90: [0, 0.68333, 0.07944, 0.13889, 0.72473] }, "Fraktur-Regular": { 33: [0, 0.69141, 0, 0, 0.29574], 34: [0, 0.69141, 0, 0, 0.21471], 38: [0, 0.69141, 0, 0, 0.73786], 39: [0, 0.69141, 0, 0, 0.21201], 40: [0.24982, 0.74947, 0, 0, 0.38865], 41: [0.24982, 0.74947, 0, 0, 0.38865], 42: [0, 0.62119, 0, 0, 0.27764], 43: [0.08319, 0.58283, 0, 0, 0.75623], 44: [0, 0.10803, 0, 0, 0.27764], 45: [0.08319, 0.58283, 0, 0, 0.75623], 46: [0, 0.10803, 0, 0, 0.27764], 47: [0.24982, 0.74947, 0, 0, 0.50181], 48: [0, 0.47534, 0, 0, 0.50181], 49: [0, 0.47534, 0, 0, 0.50181], 50: [0, 0.47534, 0, 0, 0.50181], 51: [0.18906, 0.47534, 0, 0, 0.50181], 52: [0.18906, 0.47534, 0, 0, 0.50181], 53: [0.18906, 0.47534, 0, 0, 0.50181], 54: [0, 0.69141, 0, 0, 0.50181], 55: [0.18906, 0.47534, 0, 0, 0.50181], 56: [0, 0.69141, 0, 0, 0.50181], 57: [0.18906, 0.47534, 0, 0, 0.50181], 58: [0, 0.47534, 0, 0, 0.21606], 59: [0.12604, 0.47534, 0, 0, 0.21606], 61: [-0.13099, 0.36866, 0, 0, 0.75623], 63: [0, 0.69141, 0, 0, 0.36245], 65: [0, 0.69141, 0, 0, 0.7176], 66: [0, 0.69141, 0, 0, 0.88397], 67: [0, 0.69141, 0, 0, 0.61254], 68: [0, 0.69141, 0, 0, 0.83158], 69: [0, 0.69141, 0, 0, 0.66278], 70: [0.12604, 0.69141, 0, 0, 0.61119], 71: [0, 0.69141, 0, 0, 0.78539], 72: [0.06302, 0.69141, 0, 0, 0.7203], 73: [0, 0.69141, 0, 0, 0.55448], 74: [0.12604, 0.69141, 0, 0, 0.55231], 75: [0, 0.69141, 0, 0, 0.66845], 76: [0, 0.69141, 0, 0, 0.66602], 77: [0, 0.69141, 0, 0, 1.04953], 78: [0, 0.69141, 0, 0, 0.83212], 79: [0, 0.69141, 0, 0, 0.82699], 80: [0.18906, 0.69141, 0, 0, 0.82753], 81: [0.03781, 0.69141, 0, 0, 0.82699], 82: [0, 0.69141, 0, 0, 0.82807], 83: [0, 0.69141, 0, 0, 0.82861], 84: [0, 0.69141, 0, 0, 0.66899], 85: [0, 0.69141, 0, 0, 0.64576], 86: [0, 0.69141, 0, 0, 0.83131], 87: [0, 0.69141, 0, 0, 1.04602], 88: [0, 0.69141, 0, 0, 0.71922], 89: [0.18906, 0.69141, 0, 0, 0.83293], 90: [0.12604, 0.69141, 0, 0, 0.60201], 91: [0.24982, 0.74947, 0, 0, 0.27764], 93: [0.24982, 0.74947, 0, 0, 0.27764], 94: [0, 0.69141, 0, 0, 0.49965], 97: [0, 0.47534, 0, 0, 0.50046], 98: [0, 0.69141, 0, 0, 0.51315], 99: [0, 0.47534, 0, 0, 0.38946], 100: [0, 0.62119, 0, 0, 0.49857], 101: [0, 0.47534, 0, 0, 0.40053], 102: [0.18906, 0.69141, 0, 0, 0.32626], 103: [0.18906, 0.47534, 0, 0, 0.5037], 104: [0.18906, 0.69141, 0, 0, 0.52126], 105: [0, 0.69141, 0, 0, 0.27899], 106: [0, 0.69141, 0, 0, 0.28088], 107: [0, 0.69141, 0, 0, 0.38946], 108: [0, 0.69141, 0, 0, 0.27953], 109: [0, 0.47534, 0, 0, 0.76676], 110: [0, 0.47534, 0, 0, 0.52666], 111: [0, 0.47534, 0, 0, 0.48885], 112: [0.18906, 0.52396, 0, 0, 0.50046], 113: [0.18906, 0.47534, 0, 0, 0.48912], 114: [0, 0.47534, 0, 0, 0.38919], 115: [0, 0.47534, 0, 0, 0.44266], 116: [0, 0.62119, 0, 0, 0.33301], 117: [0, 0.47534, 0, 0, 0.5172], 118: [0, 0.52396, 0, 0, 0.5118], 119: [0, 0.52396, 0, 0, 0.77351], 120: [0.18906, 0.47534, 0, 0, 0.38865], 121: [0.18906, 0.47534, 0, 0, 0.49884], 122: [0.18906, 0.47534, 0, 0, 0.39054], 8216: [0, 0.69141, 0, 0, 0.21471], 8217: [0, 0.69141, 0, 0, 0.21471], 58112: [0, 0.62119, 0, 0, 0.49749], 58113: [0, 0.62119, 0, 0, 0.4983], 58114: [0.18906, 0.69141, 0, 0, 0.33328], 58115: [0.18906, 0.69141, 0, 0, 0.32923], 58116: [0.18906, 0.47534, 0, 0, 0.50343], 58117: [0, 0.69141, 0, 0, 0.33301], 58118: [0, 0.62119, 0, 0, 0.33409], 58119: [0, 0.47534, 0, 0, 0.50073] }, "Main-Bold": { 33: [0, 0.69444, 0, 0, 0.35], 34: [0, 0.69444, 0, 0, 0.60278], 35: [0.19444, 0.69444, 0, 0, 0.95833], 36: [0.05556, 0.75, 0, 0, 0.575], 37: [0.05556, 0.75, 0, 0, 0.95833], 38: [0, 0.69444, 0, 0, 0.89444], 39: [0, 0.69444, 0, 0, 0.31944], 40: [0.25, 0.75, 0, 0, 0.44722], 41: [0.25, 0.75, 0, 0, 0.44722], 42: [0, 0.75, 0, 0, 0.575], 43: [0.13333, 0.63333, 0, 0, 0.89444], 44: [0.19444, 0.15556, 0, 0, 0.31944], 45: [0, 0.44444, 0, 0, 0.38333], 46: [0, 0.15556, 0, 0, 0.31944], 47: [0.25, 0.75, 0, 0, 0.575], 48: [0, 0.64444, 0, 0, 0.575], 49: [0, 0.64444, 0, 0, 0.575], 50: [0, 0.64444, 0, 0, 0.575], 51: [0, 0.64444, 0, 0, 0.575], 52: [0, 0.64444, 0, 0, 0.575], 53: [0, 0.64444, 0, 0, 0.575], 54: [0, 0.64444, 0, 0, 0.575], 55: [0, 0.64444, 0, 0, 0.575], 56: [0, 0.64444, 0, 0, 0.575], 57: [0, 0.64444, 0, 0, 0.575], 58: [0, 0.44444, 0, 0, 0.31944], 59: [0.19444, 0.44444, 0, 0, 0.31944], 60: [0.08556, 0.58556, 0, 0, 0.89444], 61: [-0.10889, 0.39111, 0, 0, 0.89444], 62: [0.08556, 0.58556, 0, 0, 0.89444], 63: [0, 0.69444, 0, 0, 0.54305], 64: [0, 0.69444, 0, 0, 0.89444], 65: [0, 0.68611, 0, 0, 0.86944], 66: [0, 0.68611, 0, 0, 0.81805], 67: [0, 0.68611, 0, 0, 0.83055], 68: [0, 0.68611, 0, 0, 0.88194], 69: [0, 0.68611, 0, 0, 0.75555], 70: [0, 0.68611, 0, 0, 0.72361], 71: [0, 0.68611, 0, 0, 0.90416], 72: [0, 0.68611, 0, 0, 0.9], 73: [0, 0.68611, 0, 0, 0.43611], 74: [0, 0.68611, 0, 0, 0.59444], 75: [0, 0.68611, 0, 0, 0.90138], 76: [0, 0.68611, 0, 0, 0.69166], 77: [0, 0.68611, 0, 0, 1.09166], 78: [0, 0.68611, 0, 0, 0.9], 79: [0, 0.68611, 0, 0, 0.86388], 80: [0, 0.68611, 0, 0, 0.78611], 81: [0.19444, 0.68611, 0, 0, 0.86388], 82: [0, 0.68611, 0, 0, 0.8625], 83: [0, 0.68611, 0, 0, 0.63889], 84: [0, 0.68611, 0, 0, 0.8], 85: [0, 0.68611, 0, 0, 0.88472], 86: [0, 0.68611, 0.01597, 0, 0.86944], 87: [0, 0.68611, 0.01597, 0, 1.18888], 88: [0, 0.68611, 0, 0, 0.86944], 89: [0, 0.68611, 0.02875, 0, 0.86944], 90: [0, 0.68611, 0, 0, 0.70277], 91: [0.25, 0.75, 0, 0, 0.31944], 92: [0.25, 0.75, 0, 0, 0.575], 93: [0.25, 0.75, 0, 0, 0.31944], 94: [0, 0.69444, 0, 0, 0.575], 95: [0.31, 0.13444, 0.03194, 0, 0.575], 97: [0, 0.44444, 0, 0, 0.55902], 98: [0, 0.69444, 0, 0, 0.63889], 99: [0, 0.44444, 0, 0, 0.51111], 100: [0, 0.69444, 0, 0, 0.63889], 101: [0, 0.44444, 0, 0, 0.52708], 102: [0, 0.69444, 0.10903, 0, 0.35139], 103: [0.19444, 0.44444, 0.01597, 0, 0.575], 104: [0, 0.69444, 0, 0, 0.63889], 105: [0, 0.69444, 0, 0, 0.31944], 106: [0.19444, 0.69444, 0, 0, 0.35139], 107: [0, 0.69444, 0, 0, 0.60694], 108: [0, 0.69444, 0, 0, 0.31944], 109: [0, 0.44444, 0, 0, 0.95833], 110: [0, 0.44444, 0, 0, 0.63889], 111: [0, 0.44444, 0, 0, 0.575], 112: [0.19444, 0.44444, 0, 0, 0.63889], 113: [0.19444, 0.44444, 0, 0, 0.60694], 114: [0, 0.44444, 0, 0, 0.47361], 115: [0, 0.44444, 0, 0, 0.45361], 116: [0, 0.63492, 0, 0, 0.44722], 117: [0, 0.44444, 0, 0, 0.63889], 118: [0, 0.44444, 0.01597, 0, 0.60694], 119: [0, 0.44444, 0.01597, 0, 0.83055], 120: [0, 0.44444, 0, 0, 0.60694], 121: [0.19444, 0.44444, 0.01597, 0, 0.60694], 122: [0, 0.44444, 0, 0, 0.51111], 123: [0.25, 0.75, 0, 0, 0.575], 124: [0.25, 0.75, 0, 0, 0.31944], 125: [0.25, 0.75, 0, 0, 0.575], 126: [0.35, 0.34444, 0, 0, 0.575], 168: [0, 0.69444, 0, 0, 0.575], 172: [0, 0.44444, 0, 0, 0.76666], 176: [0, 0.69444, 0, 0, 0.86944], 177: [0.13333, 0.63333, 0, 0, 0.89444], 184: [0.17014, 0, 0, 0, 0.51111], 198: [0, 0.68611, 0, 0, 1.04166], 215: [0.13333, 0.63333, 0, 0, 0.89444], 216: [0.04861, 0.73472, 0, 0, 0.89444], 223: [0, 0.69444, 0, 0, 0.59722], 230: [0, 0.44444, 0, 0, 0.83055], 247: [0.13333, 0.63333, 0, 0, 0.89444], 248: [0.09722, 0.54167, 0, 0, 0.575], 305: [0, 0.44444, 0, 0, 0.31944], 338: [0, 0.68611, 0, 0, 1.16944], 339: [0, 0.44444, 0, 0, 0.89444], 567: [0.19444, 0.44444, 0, 0, 0.35139], 710: [0, 0.69444, 0, 0, 0.575], 711: [0, 0.63194, 0, 0, 0.575], 713: [0, 0.59611, 0, 0, 0.575], 714: [0, 0.69444, 0, 0, 0.575], 715: [0, 0.69444, 0, 0, 0.575], 728: [0, 0.69444, 0, 0, 0.575], 729: [0, 0.69444, 0, 0, 0.31944], 730: [0, 0.69444, 0, 0, 0.86944], 732: [0, 0.69444, 0, 0, 0.575], 733: [0, 0.69444, 0, 0, 0.575], 915: [0, 0.68611, 0, 0, 0.69166], 916: [0, 0.68611, 0, 0, 0.95833], 920: [0, 0.68611, 0, 0, 0.89444], 923: [0, 0.68611, 0, 0, 0.80555], 926: [0, 0.68611, 0, 0, 0.76666], 928: [0, 0.68611, 0, 0, 0.9], 931: [0, 0.68611, 0, 0, 0.83055], 933: [0, 0.68611, 0, 0, 0.89444], 934: [0, 0.68611, 0, 0, 0.83055], 936: [0, 0.68611, 0, 0, 0.89444], 937: [0, 0.68611, 0, 0, 0.83055], 8211: [0, 0.44444, 0.03194, 0, 0.575], 8212: [0, 0.44444, 0.03194, 0, 1.14999], 8216: [0, 0.69444, 0, 0, 0.31944], 8217: [0, 0.69444, 0, 0, 0.31944], 8220: [0, 0.69444, 0, 0, 0.60278], 8221: [0, 0.69444, 0, 0, 0.60278], 8224: [0.19444, 0.69444, 0, 0, 0.51111], 8225: [0.19444, 0.69444, 0, 0, 0.51111], 8242: [0, 0.55556, 0, 0, 0.34444], 8407: [0, 0.72444, 0.15486, 0, 0.575], 8463: [0, 0.69444, 0, 0, 0.66759], 8465: [0, 0.69444, 0, 0, 0.83055], 8467: [0, 0.69444, 0, 0, 0.47361], 8472: [0.19444, 0.44444, 0, 0, 0.74027], 8476: [0, 0.69444, 0, 0, 0.83055], 8501: [0, 0.69444, 0, 0, 0.70277], 8592: [-0.10889, 0.39111, 0, 0, 1.14999], 8593: [0.19444, 0.69444, 0, 0, 0.575], 8594: [-0.10889, 0.39111, 0, 0, 1.14999], 8595: [0.19444, 0.69444, 0, 0, 0.575], 8596: [-0.10889, 0.39111, 0, 0, 1.14999], 8597: [0.25, 0.75, 0, 0, 0.575], 8598: [0.19444, 0.69444, 0, 0, 1.14999], 8599: [0.19444, 0.69444, 0, 0, 1.14999], 8600: [0.19444, 0.69444, 0, 0, 1.14999], 8601: [0.19444, 0.69444, 0, 0, 1.14999], 8636: [-0.10889, 0.39111, 0, 0, 1.14999], 8637: [-0.10889, 0.39111, 0, 0, 1.14999], 8640: [-0.10889, 0.39111, 0, 0, 1.14999], 8641: [-0.10889, 0.39111, 0, 0, 1.14999], 8656: [-0.10889, 0.39111, 0, 0, 1.14999], 8657: [0.19444, 0.69444, 0, 0, 0.70277], 8658: [-0.10889, 0.39111, 0, 0, 1.14999], 8659: [0.19444, 0.69444, 0, 0, 0.70277], 8660: [-0.10889, 0.39111, 0, 0, 1.14999], 8661: [0.25, 0.75, 0, 0, 0.70277], 8704: [0, 0.69444, 0, 0, 0.63889], 8706: [0, 0.69444, 0.06389, 0, 0.62847], 8707: [0, 0.69444, 0, 0, 0.63889], 8709: [0.05556, 0.75, 0, 0, 0.575], 8711: [0, 0.68611, 0, 0, 0.95833], 8712: [0.08556, 0.58556, 0, 0, 0.76666], 8715: [0.08556, 0.58556, 0, 0, 0.76666], 8722: [0.13333, 0.63333, 0, 0, 0.89444], 8723: [0.13333, 0.63333, 0, 0, 0.89444], 8725: [0.25, 0.75, 0, 0, 0.575], 8726: [0.25, 0.75, 0, 0, 0.575], 8727: [-0.02778, 0.47222, 0, 0, 0.575], 8728: [-0.02639, 0.47361, 0, 0, 0.575], 8729: [-0.02639, 0.47361, 0, 0, 0.575], 8730: [0.18, 0.82, 0, 0, 0.95833], 8733: [0, 0.44444, 0, 0, 0.89444], 8734: [0, 0.44444, 0, 0, 1.14999], 8736: [0, 0.69224, 0, 0, 0.72222], 8739: [0.25, 0.75, 0, 0, 0.31944], 8741: [0.25, 0.75, 0, 0, 0.575], 8743: [0, 0.55556, 0, 0, 0.76666], 8744: [0, 0.55556, 0, 0, 0.76666], 8745: [0, 0.55556, 0, 0, 0.76666], 8746: [0, 0.55556, 0, 0, 0.76666], 8747: [0.19444, 0.69444, 0.12778, 0, 0.56875], 8764: [-0.10889, 0.39111, 0, 0, 0.89444], 8768: [0.19444, 0.69444, 0, 0, 0.31944], 8771: [222e-5, 0.50222, 0, 0, 0.89444], 8776: [0.02444, 0.52444, 0, 0, 0.89444], 8781: [222e-5, 0.50222, 0, 0, 0.89444], 8801: [222e-5, 0.50222, 0, 0, 0.89444], 8804: [0.19667, 0.69667, 0, 0, 0.89444], 8805: [0.19667, 0.69667, 0, 0, 0.89444], 8810: [0.08556, 0.58556, 0, 0, 1.14999], 8811: [0.08556, 0.58556, 0, 0, 1.14999], 8826: [0.08556, 0.58556, 0, 0, 0.89444], 8827: [0.08556, 0.58556, 0, 0, 0.89444], 8834: [0.08556, 0.58556, 0, 0, 0.89444], 8835: [0.08556, 0.58556, 0, 0, 0.89444], 8838: [0.19667, 0.69667, 0, 0, 0.89444], 8839: [0.19667, 0.69667, 0, 0, 0.89444], 8846: [0, 0.55556, 0, 0, 0.76666], 8849: [0.19667, 0.69667, 0, 0, 0.89444], 8850: [0.19667, 0.69667, 0, 0, 0.89444], 8851: [0, 0.55556, 0, 0, 0.76666], 8852: [0, 0.55556, 0, 0, 0.76666], 8853: [0.13333, 0.63333, 0, 0, 0.89444], 8854: [0.13333, 0.63333, 0, 0, 0.89444], 8855: [0.13333, 0.63333, 0, 0, 0.89444], 8856: [0.13333, 0.63333, 0, 0, 0.89444], 8857: [0.13333, 0.63333, 0, 0, 0.89444], 8866: [0, 0.69444, 0, 0, 0.70277], 8867: [0, 0.69444, 0, 0, 0.70277], 8868: [0, 0.69444, 0, 0, 0.89444], 8869: [0, 0.69444, 0, 0, 0.89444], 8900: [-0.02639, 0.47361, 0, 0, 0.575], 8901: [-0.02639, 0.47361, 0, 0, 0.31944], 8902: [-0.02778, 0.47222, 0, 0, 0.575], 8968: [0.25, 0.75, 0, 0, 0.51111], 8969: [0.25, 0.75, 0, 0, 0.51111], 8970: [0.25, 0.75, 0, 0, 0.51111], 8971: [0.25, 0.75, 0, 0, 0.51111], 8994: [-0.13889, 0.36111, 0, 0, 1.14999], 8995: [-0.13889, 0.36111, 0, 0, 1.14999], 9651: [0.19444, 0.69444, 0, 0, 1.02222], 9657: [-0.02778, 0.47222, 0, 0, 0.575], 9661: [0.19444, 0.69444, 0, 0, 1.02222], 9667: [-0.02778, 0.47222, 0, 0, 0.575], 9711: [0.19444, 0.69444, 0, 0, 1.14999], 9824: [0.12963, 0.69444, 0, 0, 0.89444], 9825: [0.12963, 0.69444, 0, 0, 0.89444], 9826: [0.12963, 0.69444, 0, 0, 0.89444], 9827: [0.12963, 0.69444, 0, 0, 0.89444], 9837: [0, 0.75, 0, 0, 0.44722], 9838: [0.19444, 0.69444, 0, 0, 0.44722], 9839: [0.19444, 0.69444, 0, 0, 0.44722], 10216: [0.25, 0.75, 0, 0, 0.44722], 10217: [0.25, 0.75, 0, 0, 0.44722], 10815: [0, 0.68611, 0, 0, 0.9], 10927: [0.19667, 0.69667, 0, 0, 0.89444], 10928: [0.19667, 0.69667, 0, 0, 0.89444], 57376: [0.19444, 0.69444, 0, 0, 0] }, "Main-BoldItalic": { 33: [0, 0.69444, 0.11417, 0, 0.38611], 34: [0, 0.69444, 0.07939, 0, 0.62055], 35: [0.19444, 0.69444, 0.06833, 0, 0.94444], 37: [0.05556, 0.75, 0.12861, 0, 0.94444], 38: [0, 0.69444, 0.08528, 0, 0.88555], 39: [0, 0.69444, 0.12945, 0, 0.35555], 40: [0.25, 0.75, 0.15806, 0, 0.47333], 41: [0.25, 0.75, 0.03306, 0, 0.47333], 42: [0, 0.75, 0.14333, 0, 0.59111], 43: [0.10333, 0.60333, 0.03306, 0, 0.88555], 44: [0.19444, 0.14722, 0, 0, 0.35555], 45: [0, 0.44444, 0.02611, 0, 0.41444], 46: [0, 0.14722, 0, 0, 0.35555], 47: [0.25, 0.75, 0.15806, 0, 0.59111], 48: [0, 0.64444, 0.13167, 0, 0.59111], 49: [0, 0.64444, 0.13167, 0, 0.59111], 50: [0, 0.64444, 0.13167, 0, 0.59111], 51: [0, 0.64444, 0.13167, 0, 0.59111], 52: [0.19444, 0.64444, 0.13167, 0, 0.59111], 53: [0, 0.64444, 0.13167, 0, 0.59111], 54: [0, 0.64444, 0.13167, 0, 0.59111], 55: [0.19444, 0.64444, 0.13167, 0, 0.59111], 56: [0, 0.64444, 0.13167, 0, 0.59111], 57: [0, 0.64444, 0.13167, 0, 0.59111], 58: [0, 0.44444, 0.06695, 0, 0.35555], 59: [0.19444, 0.44444, 0.06695, 0, 0.35555], 61: [-0.10889, 0.39111, 0.06833, 0, 0.88555], 63: [0, 0.69444, 0.11472, 0, 0.59111], 64: [0, 0.69444, 0.09208, 0, 0.88555], 65: [0, 0.68611, 0, 0, 0.86555], 66: [0, 0.68611, 0.0992, 0, 0.81666], 67: [0, 0.68611, 0.14208, 0, 0.82666], 68: [0, 0.68611, 0.09062, 0, 0.87555], 69: [0, 0.68611, 0.11431, 0, 0.75666], 70: [0, 0.68611, 0.12903, 0, 0.72722], 71: [0, 0.68611, 0.07347, 0, 0.89527], 72: [0, 0.68611, 0.17208, 0, 0.8961], 73: [0, 0.68611, 0.15681, 0, 0.47166], 74: [0, 0.68611, 0.145, 0, 0.61055], 75: [0, 0.68611, 0.14208, 0, 0.89499], 76: [0, 0.68611, 0, 0, 0.69777], 77: [0, 0.68611, 0.17208, 0, 1.07277], 78: [0, 0.68611, 0.17208, 0, 0.8961], 79: [0, 0.68611, 0.09062, 0, 0.85499], 80: [0, 0.68611, 0.0992, 0, 0.78721], 81: [0.19444, 0.68611, 0.09062, 0, 0.85499], 82: [0, 0.68611, 0.02559, 0, 0.85944], 83: [0, 0.68611, 0.11264, 0, 0.64999], 84: [0, 0.68611, 0.12903, 0, 0.7961], 85: [0, 0.68611, 0.17208, 0, 0.88083], 86: [0, 0.68611, 0.18625, 0, 0.86555], 87: [0, 0.68611, 0.18625, 0, 1.15999], 88: [0, 0.68611, 0.15681, 0, 0.86555], 89: [0, 0.68611, 0.19803, 0, 0.86555], 90: [0, 0.68611, 0.14208, 0, 0.70888], 91: [0.25, 0.75, 0.1875, 0, 0.35611], 93: [0.25, 0.75, 0.09972, 0, 0.35611], 94: [0, 0.69444, 0.06709, 0, 0.59111], 95: [0.31, 0.13444, 0.09811, 0, 0.59111], 97: [0, 0.44444, 0.09426, 0, 0.59111], 98: [0, 0.69444, 0.07861, 0, 0.53222], 99: [0, 0.44444, 0.05222, 0, 0.53222], 100: [0, 0.69444, 0.10861, 0, 0.59111], 101: [0, 0.44444, 0.085, 0, 0.53222], 102: [0.19444, 0.69444, 0.21778, 0, 0.4], 103: [0.19444, 0.44444, 0.105, 0, 0.53222], 104: [0, 0.69444, 0.09426, 0, 0.59111], 105: [0, 0.69326, 0.11387, 0, 0.35555], 106: [0.19444, 0.69326, 0.1672, 0, 0.35555], 107: [0, 0.69444, 0.11111, 0, 0.53222], 108: [0, 0.69444, 0.10861, 0, 0.29666], 109: [0, 0.44444, 0.09426, 0, 0.94444], 110: [0, 0.44444, 0.09426, 0, 0.64999], 111: [0, 0.44444, 0.07861, 0, 0.59111], 112: [0.19444, 0.44444, 0.07861, 0, 0.59111], 113: [0.19444, 0.44444, 0.105, 0, 0.53222], 114: [0, 0.44444, 0.11111, 0, 0.50167], 115: [0, 0.44444, 0.08167, 0, 0.48694], 116: [0, 0.63492, 0.09639, 0, 0.385], 117: [0, 0.44444, 0.09426, 0, 0.62055], 118: [0, 0.44444, 0.11111, 0, 0.53222], 119: [0, 0.44444, 0.11111, 0, 0.76777], 120: [0, 0.44444, 0.12583, 0, 0.56055], 121: [0.19444, 0.44444, 0.105, 0, 0.56166], 122: [0, 0.44444, 0.13889, 0, 0.49055], 126: [0.35, 0.34444, 0.11472, 0, 0.59111], 163: [0, 0.69444, 0, 0, 0.86853], 168: [0, 0.69444, 0.11473, 0, 0.59111], 176: [0, 0.69444, 0, 0, 0.94888], 184: [0.17014, 0, 0, 0, 0.53222], 198: [0, 0.68611, 0.11431, 0, 1.02277], 216: [0.04861, 0.73472, 0.09062, 0, 0.88555], 223: [0.19444, 0.69444, 0.09736, 0, 0.665], 230: [0, 0.44444, 0.085, 0, 0.82666], 248: [0.09722, 0.54167, 0.09458, 0, 0.59111], 305: [0, 0.44444, 0.09426, 0, 0.35555], 338: [0, 0.68611, 0.11431, 0, 1.14054], 339: [0, 0.44444, 0.085, 0, 0.82666], 567: [0.19444, 0.44444, 0.04611, 0, 0.385], 710: [0, 0.69444, 0.06709, 0, 0.59111], 711: [0, 0.63194, 0.08271, 0, 0.59111], 713: [0, 0.59444, 0.10444, 0, 0.59111], 714: [0, 0.69444, 0.08528, 0, 0.59111], 715: [0, 0.69444, 0, 0, 0.59111], 728: [0, 0.69444, 0.10333, 0, 0.59111], 729: [0, 0.69444, 0.12945, 0, 0.35555], 730: [0, 0.69444, 0, 0, 0.94888], 732: [0, 0.69444, 0.11472, 0, 0.59111], 733: [0, 0.69444, 0.11472, 0, 0.59111], 915: [0, 0.68611, 0.12903, 0, 0.69777], 916: [0, 0.68611, 0, 0, 0.94444], 920: [0, 0.68611, 0.09062, 0, 0.88555], 923: [0, 0.68611, 0, 0, 0.80666], 926: [0, 0.68611, 0.15092, 0, 0.76777], 928: [0, 0.68611, 0.17208, 0, 0.8961], 931: [0, 0.68611, 0.11431, 0, 0.82666], 933: [0, 0.68611, 0.10778, 0, 0.88555], 934: [0, 0.68611, 0.05632, 0, 0.82666], 936: [0, 0.68611, 0.10778, 0, 0.88555], 937: [0, 0.68611, 0.0992, 0, 0.82666], 8211: [0, 0.44444, 0.09811, 0, 0.59111], 8212: [0, 0.44444, 0.09811, 0, 1.18221], 8216: [0, 0.69444, 0.12945, 0, 0.35555], 8217: [0, 0.69444, 0.12945, 0, 0.35555], 8220: [0, 0.69444, 0.16772, 0, 0.62055], 8221: [0, 0.69444, 0.07939, 0, 0.62055] }, "Main-Italic": { 33: [0, 0.69444, 0.12417, 0, 0.30667], 34: [0, 0.69444, 0.06961, 0, 0.51444], 35: [0.19444, 0.69444, 0.06616, 0, 0.81777], 37: [0.05556, 0.75, 0.13639, 0, 0.81777], 38: [0, 0.69444, 0.09694, 0, 0.76666], 39: [0, 0.69444, 0.12417, 0, 0.30667], 40: [0.25, 0.75, 0.16194, 0, 0.40889], 41: [0.25, 0.75, 0.03694, 0, 0.40889], 42: [0, 0.75, 0.14917, 0, 0.51111], 43: [0.05667, 0.56167, 0.03694, 0, 0.76666], 44: [0.19444, 0.10556, 0, 0, 0.30667], 45: [0, 0.43056, 0.02826, 0, 0.35778], 46: [0, 0.10556, 0, 0, 0.30667], 47: [0.25, 0.75, 0.16194, 0, 0.51111], 48: [0, 0.64444, 0.13556, 0, 0.51111], 49: [0, 0.64444, 0.13556, 0, 0.51111], 50: [0, 0.64444, 0.13556, 0, 0.51111], 51: [0, 0.64444, 0.13556, 0, 0.51111], 52: [0.19444, 0.64444, 0.13556, 0, 0.51111], 53: [0, 0.64444, 0.13556, 0, 0.51111], 54: [0, 0.64444, 0.13556, 0, 0.51111], 55: [0.19444, 0.64444, 0.13556, 0, 0.51111], 56: [0, 0.64444, 0.13556, 0, 0.51111], 57: [0, 0.64444, 0.13556, 0, 0.51111], 58: [0, 0.43056, 0.0582, 0, 0.30667], 59: [0.19444, 0.43056, 0.0582, 0, 0.30667], 61: [-0.13313, 0.36687, 0.06616, 0, 0.76666], 63: [0, 0.69444, 0.1225, 0, 0.51111], 64: [0, 0.69444, 0.09597, 0, 0.76666], 65: [0, 0.68333, 0, 0, 0.74333], 66: [0, 0.68333, 0.10257, 0, 0.70389], 67: [0, 0.68333, 0.14528, 0, 0.71555], 68: [0, 0.68333, 0.09403, 0, 0.755], 69: [0, 0.68333, 0.12028, 0, 0.67833], 70: [0, 0.68333, 0.13305, 0, 0.65277], 71: [0, 0.68333, 0.08722, 0, 0.77361], 72: [0, 0.68333, 0.16389, 0, 0.74333], 73: [0, 0.68333, 0.15806, 0, 0.38555], 74: [0, 0.68333, 0.14028, 0, 0.525], 75: [0, 0.68333, 0.14528, 0, 0.76888], 76: [0, 0.68333, 0, 0, 0.62722], 77: [0, 0.68333, 0.16389, 0, 0.89666], 78: [0, 0.68333, 0.16389, 0, 0.74333], 79: [0, 0.68333, 0.09403, 0, 0.76666], 80: [0, 0.68333, 0.10257, 0, 0.67833], 81: [0.19444, 0.68333, 0.09403, 0, 0.76666], 82: [0, 0.68333, 0.03868, 0, 0.72944], 83: [0, 0.68333, 0.11972, 0, 0.56222], 84: [0, 0.68333, 0.13305, 0, 0.71555], 85: [0, 0.68333, 0.16389, 0, 0.74333], 86: [0, 0.68333, 0.18361, 0, 0.74333], 87: [0, 0.68333, 0.18361, 0, 0.99888], 88: [0, 0.68333, 0.15806, 0, 0.74333], 89: [0, 0.68333, 0.19383, 0, 0.74333], 90: [0, 0.68333, 0.14528, 0, 0.61333], 91: [0.25, 0.75, 0.1875, 0, 0.30667], 93: [0.25, 0.75, 0.10528, 0, 0.30667], 94: [0, 0.69444, 0.06646, 0, 0.51111], 95: [0.31, 0.12056, 0.09208, 0, 0.51111], 97: [0, 0.43056, 0.07671, 0, 0.51111], 98: [0, 0.69444, 0.06312, 0, 0.46], 99: [0, 0.43056, 0.05653, 0, 0.46], 100: [0, 0.69444, 0.10333, 0, 0.51111], 101: [0, 0.43056, 0.07514, 0, 0.46], 102: [0.19444, 0.69444, 0.21194, 0, 0.30667], 103: [0.19444, 0.43056, 0.08847, 0, 0.46], 104: [0, 0.69444, 0.07671, 0, 0.51111], 105: [0, 0.65536, 0.1019, 0, 0.30667], 106: [0.19444, 0.65536, 0.14467, 0, 0.30667], 107: [0, 0.69444, 0.10764, 0, 0.46], 108: [0, 0.69444, 0.10333, 0, 0.25555], 109: [0, 0.43056, 0.07671, 0, 0.81777], 110: [0, 0.43056, 0.07671, 0, 0.56222], 111: [0, 0.43056, 0.06312, 0, 0.51111], 112: [0.19444, 0.43056, 0.06312, 0, 0.51111], 113: [0.19444, 0.43056, 0.08847, 0, 0.46], 114: [0, 0.43056, 0.10764, 0, 0.42166], 115: [0, 0.43056, 0.08208, 0, 0.40889], 116: [0, 0.61508, 0.09486, 0, 0.33222], 117: [0, 0.43056, 0.07671, 0, 0.53666], 118: [0, 0.43056, 0.10764, 0, 0.46], 119: [0, 0.43056, 0.10764, 0, 0.66444], 120: [0, 0.43056, 0.12042, 0, 0.46389], 121: [0.19444, 0.43056, 0.08847, 0, 0.48555], 122: [0, 0.43056, 0.12292, 0, 0.40889], 126: [0.35, 0.31786, 0.11585, 0, 0.51111], 163: [0, 0.69444, 0, 0, 0.76909], 168: [0, 0.66786, 0.10474, 0, 0.51111], 176: [0, 0.69444, 0, 0, 0.83129], 184: [0.17014, 0, 0, 0, 0.46], 198: [0, 0.68333, 0.12028, 0, 0.88277], 216: [0.04861, 0.73194, 0.09403, 0, 0.76666], 223: [0.19444, 0.69444, 0.10514, 0, 0.53666], 230: [0, 0.43056, 0.07514, 0, 0.71555], 248: [0.09722, 0.52778, 0.09194, 0, 0.51111], 305: [0, 0.43056, 0, 0.02778, 0.32246], 338: [0, 0.68333, 0.12028, 0, 0.98499], 339: [0, 0.43056, 0.07514, 0, 0.71555], 567: [0.19444, 0.43056, 0, 0.08334, 0.38403], 710: [0, 0.69444, 0.06646, 0, 0.51111], 711: [0, 0.62847, 0.08295, 0, 0.51111], 713: [0, 0.56167, 0.10333, 0, 0.51111], 714: [0, 0.69444, 0.09694, 0, 0.51111], 715: [0, 0.69444, 0, 0, 0.51111], 728: [0, 0.69444, 0.10806, 0, 0.51111], 729: [0, 0.66786, 0.11752, 0, 0.30667], 730: [0, 0.69444, 0, 0, 0.83129], 732: [0, 0.66786, 0.11585, 0, 0.51111], 733: [0, 0.69444, 0.1225, 0, 0.51111], 915: [0, 0.68333, 0.13305, 0, 0.62722], 916: [0, 0.68333, 0, 0, 0.81777], 920: [0, 0.68333, 0.09403, 0, 0.76666], 923: [0, 0.68333, 0, 0, 0.69222], 926: [0, 0.68333, 0.15294, 0, 0.66444], 928: [0, 0.68333, 0.16389, 0, 0.74333], 931: [0, 0.68333, 0.12028, 0, 0.71555], 933: [0, 0.68333, 0.11111, 0, 0.76666], 934: [0, 0.68333, 0.05986, 0, 0.71555], 936: [0, 0.68333, 0.11111, 0, 0.76666], 937: [0, 0.68333, 0.10257, 0, 0.71555], 8211: [0, 0.43056, 0.09208, 0, 0.51111], 8212: [0, 0.43056, 0.09208, 0, 1.02222], 8216: [0, 0.69444, 0.12417, 0, 0.30667], 8217: [0, 0.69444, 0.12417, 0, 0.30667], 8220: [0, 0.69444, 0.1685, 0, 0.51444], 8221: [0, 0.69444, 0.06961, 0, 0.51444], 8463: [0, 0.68889, 0, 0, 0.54028] }, "Main-Regular": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.27778], 34: [0, 0.69444, 0, 0, 0.5], 35: [0.19444, 0.69444, 0, 0, 0.83334], 36: [0.05556, 0.75, 0, 0, 0.5], 37: [0.05556, 0.75, 0, 0, 0.83334], 38: [0, 0.69444, 0, 0, 0.77778], 39: [0, 0.69444, 0, 0, 0.27778], 40: [0.25, 0.75, 0, 0, 0.38889], 41: [0.25, 0.75, 0, 0, 0.38889], 42: [0, 0.75, 0, 0, 0.5], 43: [0.08333, 0.58333, 0, 0, 0.77778], 44: [0.19444, 0.10556, 0, 0, 0.27778], 45: [0, 0.43056, 0, 0, 0.33333], 46: [0, 0.10556, 0, 0, 0.27778], 47: [0.25, 0.75, 0, 0, 0.5], 48: [0, 0.64444, 0, 0, 0.5], 49: [0, 0.64444, 0, 0, 0.5], 50: [0, 0.64444, 0, 0, 0.5], 51: [0, 0.64444, 0, 0, 0.5], 52: [0, 0.64444, 0, 0, 0.5], 53: [0, 0.64444, 0, 0, 0.5], 54: [0, 0.64444, 0, 0, 0.5], 55: [0, 0.64444, 0, 0, 0.5], 56: [0, 0.64444, 0, 0, 0.5], 57: [0, 0.64444, 0, 0, 0.5], 58: [0, 0.43056, 0, 0, 0.27778], 59: [0.19444, 0.43056, 0, 0, 0.27778], 60: [0.0391, 0.5391, 0, 0, 0.77778], 61: [-0.13313, 0.36687, 0, 0, 0.77778], 62: [0.0391, 0.5391, 0, 0, 0.77778], 63: [0, 0.69444, 0, 0, 0.47222], 64: [0, 0.69444, 0, 0, 0.77778], 65: [0, 0.68333, 0, 0, 0.75], 66: [0, 0.68333, 0, 0, 0.70834], 67: [0, 0.68333, 0, 0, 0.72222], 68: [0, 0.68333, 0, 0, 0.76389], 69: [0, 0.68333, 0, 0, 0.68056], 70: [0, 0.68333, 0, 0, 0.65278], 71: [0, 0.68333, 0, 0, 0.78472], 72: [0, 0.68333, 0, 0, 0.75], 73: [0, 0.68333, 0, 0, 0.36111], 74: [0, 0.68333, 0, 0, 0.51389], 75: [0, 0.68333, 0, 0, 0.77778], 76: [0, 0.68333, 0, 0, 0.625], 77: [0, 0.68333, 0, 0, 0.91667], 78: [0, 0.68333, 0, 0, 0.75], 79: [0, 0.68333, 0, 0, 0.77778], 80: [0, 0.68333, 0, 0, 0.68056], 81: [0.19444, 0.68333, 0, 0, 0.77778], 82: [0, 0.68333, 0, 0, 0.73611], 83: [0, 0.68333, 0, 0, 0.55556], 84: [0, 0.68333, 0, 0, 0.72222], 85: [0, 0.68333, 0, 0, 0.75], 86: [0, 0.68333, 0.01389, 0, 0.75], 87: [0, 0.68333, 0.01389, 0, 1.02778], 88: [0, 0.68333, 0, 0, 0.75], 89: [0, 0.68333, 0.025, 0, 0.75], 90: [0, 0.68333, 0, 0, 0.61111], 91: [0.25, 0.75, 0, 0, 0.27778], 92: [0.25, 0.75, 0, 0, 0.5], 93: [0.25, 0.75, 0, 0, 0.27778], 94: [0, 0.69444, 0, 0, 0.5], 95: [0.31, 0.12056, 0.02778, 0, 0.5], 97: [0, 0.43056, 0, 0, 0.5], 98: [0, 0.69444, 0, 0, 0.55556], 99: [0, 0.43056, 0, 0, 0.44445], 100: [0, 0.69444, 0, 0, 0.55556], 101: [0, 0.43056, 0, 0, 0.44445], 102: [0, 0.69444, 0.07778, 0, 0.30556], 103: [0.19444, 0.43056, 0.01389, 0, 0.5], 104: [0, 0.69444, 0, 0, 0.55556], 105: [0, 0.66786, 0, 0, 0.27778], 106: [0.19444, 0.66786, 0, 0, 0.30556], 107: [0, 0.69444, 0, 0, 0.52778], 108: [0, 0.69444, 0, 0, 0.27778], 109: [0, 0.43056, 0, 0, 0.83334], 110: [0, 0.43056, 0, 0, 0.55556], 111: [0, 0.43056, 0, 0, 0.5], 112: [0.19444, 0.43056, 0, 0, 0.55556], 113: [0.19444, 0.43056, 0, 0, 0.52778], 114: [0, 0.43056, 0, 0, 0.39167], 115: [0, 0.43056, 0, 0, 0.39445], 116: [0, 0.61508, 0, 0, 0.38889], 117: [0, 0.43056, 0, 0, 0.55556], 118: [0, 0.43056, 0.01389, 0, 0.52778], 119: [0, 0.43056, 0.01389, 0, 0.72222], 120: [0, 0.43056, 0, 0, 0.52778], 121: [0.19444, 0.43056, 0.01389, 0, 0.52778], 122: [0, 0.43056, 0, 0, 0.44445], 123: [0.25, 0.75, 0, 0, 0.5], 124: [0.25, 0.75, 0, 0, 0.27778], 125: [0.25, 0.75, 0, 0, 0.5], 126: [0.35, 0.31786, 0, 0, 0.5], 160: [0, 0, 0, 0, 0.25], 167: [0.19444, 0.69444, 0, 0, 0.44445], 168: [0, 0.66786, 0, 0, 0.5], 172: [0, 0.43056, 0, 0, 0.66667], 176: [0, 0.69444, 0, 0, 0.75], 177: [0.08333, 0.58333, 0, 0, 0.77778], 182: [0.19444, 0.69444, 0, 0, 0.61111], 184: [0.17014, 0, 0, 0, 0.44445], 198: [0, 0.68333, 0, 0, 0.90278], 215: [0.08333, 0.58333, 0, 0, 0.77778], 216: [0.04861, 0.73194, 0, 0, 0.77778], 223: [0, 0.69444, 0, 0, 0.5], 230: [0, 0.43056, 0, 0, 0.72222], 247: [0.08333, 0.58333, 0, 0, 0.77778], 248: [0.09722, 0.52778, 0, 0, 0.5], 305: [0, 0.43056, 0, 0, 0.27778], 338: [0, 0.68333, 0, 0, 1.01389], 339: [0, 0.43056, 0, 0, 0.77778], 567: [0.19444, 0.43056, 0, 0, 0.30556], 710: [0, 0.69444, 0, 0, 0.5], 711: [0, 0.62847, 0, 0, 0.5], 713: [0, 0.56778, 0, 0, 0.5], 714: [0, 0.69444, 0, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0, 0, 0.5], 729: [0, 0.66786, 0, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.75], 732: [0, 0.66786, 0, 0, 0.5], 733: [0, 0.69444, 0, 0, 0.5], 915: [0, 0.68333, 0, 0, 0.625], 916: [0, 0.68333, 0, 0, 0.83334], 920: [0, 0.68333, 0, 0, 0.77778], 923: [0, 0.68333, 0, 0, 0.69445], 926: [0, 0.68333, 0, 0, 0.66667], 928: [0, 0.68333, 0, 0, 0.75], 931: [0, 0.68333, 0, 0, 0.72222], 933: [0, 0.68333, 0, 0, 0.77778], 934: [0, 0.68333, 0, 0, 0.72222], 936: [0, 0.68333, 0, 0, 0.77778], 937: [0, 0.68333, 0, 0, 0.72222], 8211: [0, 0.43056, 0.02778, 0, 0.5], 8212: [0, 0.43056, 0.02778, 0, 1], 8216: [0, 0.69444, 0, 0, 0.27778], 8217: [0, 0.69444, 0, 0, 0.27778], 8220: [0, 0.69444, 0, 0, 0.5], 8221: [0, 0.69444, 0, 0, 0.5], 8224: [0.19444, 0.69444, 0, 0, 0.44445], 8225: [0.19444, 0.69444, 0, 0, 0.44445], 8230: [0, 0.12, 0, 0, 1.172], 8242: [0, 0.55556, 0, 0, 0.275], 8407: [0, 0.71444, 0.15382, 0, 0.5], 8463: [0, 0.68889, 0, 0, 0.54028], 8465: [0, 0.69444, 0, 0, 0.72222], 8467: [0, 0.69444, 0, 0.11111, 0.41667], 8472: [0.19444, 0.43056, 0, 0.11111, 0.63646], 8476: [0, 0.69444, 0, 0, 0.72222], 8501: [0, 0.69444, 0, 0, 0.61111], 8592: [-0.13313, 0.36687, 0, 0, 1], 8593: [0.19444, 0.69444, 0, 0, 0.5], 8594: [-0.13313, 0.36687, 0, 0, 1], 8595: [0.19444, 0.69444, 0, 0, 0.5], 8596: [-0.13313, 0.36687, 0, 0, 1], 8597: [0.25, 0.75, 0, 0, 0.5], 8598: [0.19444, 0.69444, 0, 0, 1], 8599: [0.19444, 0.69444, 0, 0, 1], 8600: [0.19444, 0.69444, 0, 0, 1], 8601: [0.19444, 0.69444, 0, 0, 1], 8614: [0.011, 0.511, 0, 0, 1], 8617: [0.011, 0.511, 0, 0, 1.126], 8618: [0.011, 0.511, 0, 0, 1.126], 8636: [-0.13313, 0.36687, 0, 0, 1], 8637: [-0.13313, 0.36687, 0, 0, 1], 8640: [-0.13313, 0.36687, 0, 0, 1], 8641: [-0.13313, 0.36687, 0, 0, 1], 8652: [0.011, 0.671, 0, 0, 1], 8656: [-0.13313, 0.36687, 0, 0, 1], 8657: [0.19444, 0.69444, 0, 0, 0.61111], 8658: [-0.13313, 0.36687, 0, 0, 1], 8659: [0.19444, 0.69444, 0, 0, 0.61111], 8660: [-0.13313, 0.36687, 0, 0, 1], 8661: [0.25, 0.75, 0, 0, 0.61111], 8704: [0, 0.69444, 0, 0, 0.55556], 8706: [0, 0.69444, 0.05556, 0.08334, 0.5309], 8707: [0, 0.69444, 0, 0, 0.55556], 8709: [0.05556, 0.75, 0, 0, 0.5], 8711: [0, 0.68333, 0, 0, 0.83334], 8712: [0.0391, 0.5391, 0, 0, 0.66667], 8715: [0.0391, 0.5391, 0, 0, 0.66667], 8722: [0.08333, 0.58333, 0, 0, 0.77778], 8723: [0.08333, 0.58333, 0, 0, 0.77778], 8725: [0.25, 0.75, 0, 0, 0.5], 8726: [0.25, 0.75, 0, 0, 0.5], 8727: [-0.03472, 0.46528, 0, 0, 0.5], 8728: [-0.05555, 0.44445, 0, 0, 0.5], 8729: [-0.05555, 0.44445, 0, 0, 0.5], 8730: [0.2, 0.8, 0, 0, 0.83334], 8733: [0, 0.43056, 0, 0, 0.77778], 8734: [0, 0.43056, 0, 0, 1], 8736: [0, 0.69224, 0, 0, 0.72222], 8739: [0.25, 0.75, 0, 0, 0.27778], 8741: [0.25, 0.75, 0, 0, 0.5], 8743: [0, 0.55556, 0, 0, 0.66667], 8744: [0, 0.55556, 0, 0, 0.66667], 8745: [0, 0.55556, 0, 0, 0.66667], 8746: [0, 0.55556, 0, 0, 0.66667], 8747: [0.19444, 0.69444, 0.11111, 0, 0.41667], 8764: [-0.13313, 0.36687, 0, 0, 0.77778], 8768: [0.19444, 0.69444, 0, 0, 0.27778], 8771: [-0.03625, 0.46375, 0, 0, 0.77778], 8773: [-0.022, 0.589, 0, 0, 1], 8776: [-0.01688, 0.48312, 0, 0, 0.77778], 8781: [-0.03625, 0.46375, 0, 0, 0.77778], 8784: [-0.133, 0.67, 0, 0, 0.778], 8801: [-0.03625, 0.46375, 0, 0, 0.77778], 8804: [0.13597, 0.63597, 0, 0, 0.77778], 8805: [0.13597, 0.63597, 0, 0, 0.77778], 8810: [0.0391, 0.5391, 0, 0, 1], 8811: [0.0391, 0.5391, 0, 0, 1], 8826: [0.0391, 0.5391, 0, 0, 0.77778], 8827: [0.0391, 0.5391, 0, 0, 0.77778], 8834: [0.0391, 0.5391, 0, 0, 0.77778], 8835: [0.0391, 0.5391, 0, 0, 0.77778], 8838: [0.13597, 0.63597, 0, 0, 0.77778], 8839: [0.13597, 0.63597, 0, 0, 0.77778], 8846: [0, 0.55556, 0, 0, 0.66667], 8849: [0.13597, 0.63597, 0, 0, 0.77778], 8850: [0.13597, 0.63597, 0, 0, 0.77778], 8851: [0, 0.55556, 0, 0, 0.66667], 8852: [0, 0.55556, 0, 0, 0.66667], 8853: [0.08333, 0.58333, 0, 0, 0.77778], 8854: [0.08333, 0.58333, 0, 0, 0.77778], 8855: [0.08333, 0.58333, 0, 0, 0.77778], 8856: [0.08333, 0.58333, 0, 0, 0.77778], 8857: [0.08333, 0.58333, 0, 0, 0.77778], 8866: [0, 0.69444, 0, 0, 0.61111], 8867: [0, 0.69444, 0, 0, 0.61111], 8868: [0, 0.69444, 0, 0, 0.77778], 8869: [0, 0.69444, 0, 0, 0.77778], 8872: [0.249, 0.75, 0, 0, 0.867], 8900: [-0.05555, 0.44445, 0, 0, 0.5], 8901: [-0.05555, 0.44445, 0, 0, 0.27778], 8902: [-0.03472, 0.46528, 0, 0, 0.5], 8904: [5e-3, 0.505, 0, 0, 0.9], 8942: [0.03, 0.9, 0, 0, 0.278], 8943: [-0.19, 0.31, 0, 0, 1.172], 8945: [-0.1, 0.82, 0, 0, 1.282], 8968: [0.25, 0.75, 0, 0, 0.44445], 8969: [0.25, 0.75, 0, 0, 0.44445], 8970: [0.25, 0.75, 0, 0, 0.44445], 8971: [0.25, 0.75, 0, 0, 0.44445], 8994: [-0.14236, 0.35764, 0, 0, 1], 8995: [-0.14236, 0.35764, 0, 0, 1], 9136: [0.244, 0.744, 0, 0, 0.412], 9137: [0.244, 0.744, 0, 0, 0.412], 9651: [0.19444, 0.69444, 0, 0, 0.88889], 9657: [-0.03472, 0.46528, 0, 0, 0.5], 9661: [0.19444, 0.69444, 0, 0, 0.88889], 9667: [-0.03472, 0.46528, 0, 0, 0.5], 9711: [0.19444, 0.69444, 0, 0, 1], 9824: [0.12963, 0.69444, 0, 0, 0.77778], 9825: [0.12963, 0.69444, 0, 0, 0.77778], 9826: [0.12963, 0.69444, 0, 0, 0.77778], 9827: [0.12963, 0.69444, 0, 0, 0.77778], 9837: [0, 0.75, 0, 0, 0.38889], 9838: [0.19444, 0.69444, 0, 0, 0.38889], 9839: [0.19444, 0.69444, 0, 0, 0.38889], 10216: [0.25, 0.75, 0, 0, 0.38889], 10217: [0.25, 0.75, 0, 0, 0.38889], 10222: [0.244, 0.744, 0, 0, 0.412], 10223: [0.244, 0.744, 0, 0, 0.412], 10229: [0.011, 0.511, 0, 0, 1.609], 10230: [0.011, 0.511, 0, 0, 1.638], 10231: [0.011, 0.511, 0, 0, 1.859], 10232: [0.024, 0.525, 0, 0, 1.609], 10233: [0.024, 0.525, 0, 0, 1.638], 10234: [0.024, 0.525, 0, 0, 1.858], 10236: [0.011, 0.511, 0, 0, 1.638], 10815: [0, 0.68333, 0, 0, 0.75], 10927: [0.13597, 0.63597, 0, 0, 0.77778], 10928: [0.13597, 0.63597, 0, 0, 0.77778], 57376: [0.19444, 0.69444, 0, 0, 0] }, "Math-BoldItalic": { 65: [0, 0.68611, 0, 0, 0.86944], 66: [0, 0.68611, 0.04835, 0, 0.8664], 67: [0, 0.68611, 0.06979, 0, 0.81694], 68: [0, 0.68611, 0.03194, 0, 0.93812], 69: [0, 0.68611, 0.05451, 0, 0.81007], 70: [0, 0.68611, 0.15972, 0, 0.68889], 71: [0, 0.68611, 0, 0, 0.88673], 72: [0, 0.68611, 0.08229, 0, 0.98229], 73: [0, 0.68611, 0.07778, 0, 0.51111], 74: [0, 0.68611, 0.10069, 0, 0.63125], 75: [0, 0.68611, 0.06979, 0, 0.97118], 76: [0, 0.68611, 0, 0, 0.75555], 77: [0, 0.68611, 0.11424, 0, 1.14201], 78: [0, 0.68611, 0.11424, 0, 0.95034], 79: [0, 0.68611, 0.03194, 0, 0.83666], 80: [0, 0.68611, 0.15972, 0, 0.72309], 81: [0.19444, 0.68611, 0, 0, 0.86861], 82: [0, 0.68611, 421e-5, 0, 0.87235], 83: [0, 0.68611, 0.05382, 0, 0.69271], 84: [0, 0.68611, 0.15972, 0, 0.63663], 85: [0, 0.68611, 0.11424, 0, 0.80027], 86: [0, 0.68611, 0.25555, 0, 0.67778], 87: [0, 0.68611, 0.15972, 0, 1.09305], 88: [0, 0.68611, 0.07778, 0, 0.94722], 89: [0, 0.68611, 0.25555, 0, 0.67458], 90: [0, 0.68611, 0.06979, 0, 0.77257], 97: [0, 0.44444, 0, 0, 0.63287], 98: [0, 0.69444, 0, 0, 0.52083], 99: [0, 0.44444, 0, 0, 0.51342], 100: [0, 0.69444, 0, 0, 0.60972], 101: [0, 0.44444, 0, 0, 0.55361], 102: [0.19444, 0.69444, 0.11042, 0, 0.56806], 103: [0.19444, 0.44444, 0.03704, 0, 0.5449], 104: [0, 0.69444, 0, 0, 0.66759], 105: [0, 0.69326, 0, 0, 0.4048], 106: [0.19444, 0.69326, 0.0622, 0, 0.47083], 107: [0, 0.69444, 0.01852, 0, 0.6037], 108: [0, 0.69444, 88e-4, 0, 0.34815], 109: [0, 0.44444, 0, 0, 1.0324], 110: [0, 0.44444, 0, 0, 0.71296], 111: [0, 0.44444, 0, 0, 0.58472], 112: [0.19444, 0.44444, 0, 0, 0.60092], 113: [0.19444, 0.44444, 0.03704, 0, 0.54213], 114: [0, 0.44444, 0.03194, 0, 0.5287], 115: [0, 0.44444, 0, 0, 0.53125], 116: [0, 0.63492, 0, 0, 0.41528], 117: [0, 0.44444, 0, 0, 0.68102], 118: [0, 0.44444, 0.03704, 0, 0.56666], 119: [0, 0.44444, 0.02778, 0, 0.83148], 120: [0, 0.44444, 0, 0, 0.65903], 121: [0.19444, 0.44444, 0.03704, 0, 0.59028], 122: [0, 0.44444, 0.04213, 0, 0.55509], 915: [0, 0.68611, 0.15972, 0, 0.65694], 916: [0, 0.68611, 0, 0, 0.95833], 920: [0, 0.68611, 0.03194, 0, 0.86722], 923: [0, 0.68611, 0, 0, 0.80555], 926: [0, 0.68611, 0.07458, 0, 0.84125], 928: [0, 0.68611, 0.08229, 0, 0.98229], 931: [0, 0.68611, 0.05451, 0, 0.88507], 933: [0, 0.68611, 0.15972, 0, 0.67083], 934: [0, 0.68611, 0, 0, 0.76666], 936: [0, 0.68611, 0.11653, 0, 0.71402], 937: [0, 0.68611, 0.04835, 0, 0.8789], 945: [0, 0.44444, 0, 0, 0.76064], 946: [0.19444, 0.69444, 0.03403, 0, 0.65972], 947: [0.19444, 0.44444, 0.06389, 0, 0.59003], 948: [0, 0.69444, 0.03819, 0, 0.52222], 949: [0, 0.44444, 0, 0, 0.52882], 950: [0.19444, 0.69444, 0.06215, 0, 0.50833], 951: [0.19444, 0.44444, 0.03704, 0, 0.6], 952: [0, 0.69444, 0.03194, 0, 0.5618], 953: [0, 0.44444, 0, 0, 0.41204], 954: [0, 0.44444, 0, 0, 0.66759], 955: [0, 0.69444, 0, 0, 0.67083], 956: [0.19444, 0.44444, 0, 0, 0.70787], 957: [0, 0.44444, 0.06898, 0, 0.57685], 958: [0.19444, 0.69444, 0.03021, 0, 0.50833], 959: [0, 0.44444, 0, 0, 0.58472], 960: [0, 0.44444, 0.03704, 0, 0.68241], 961: [0.19444, 0.44444, 0, 0, 0.6118], 962: [0.09722, 0.44444, 0.07917, 0, 0.42361], 963: [0, 0.44444, 0.03704, 0, 0.68588], 964: [0, 0.44444, 0.13472, 0, 0.52083], 965: [0, 0.44444, 0.03704, 0, 0.63055], 966: [0.19444, 0.44444, 0, 0, 0.74722], 967: [0.19444, 0.44444, 0, 0, 0.71805], 968: [0.19444, 0.69444, 0.03704, 0, 0.75833], 969: [0, 0.44444, 0.03704, 0, 0.71782], 977: [0, 0.69444, 0, 0, 0.69155], 981: [0.19444, 0.69444, 0, 0, 0.7125], 982: [0, 0.44444, 0.03194, 0, 0.975], 1009: [0.19444, 0.44444, 0, 0, 0.6118], 1013: [0, 0.44444, 0, 0, 0.48333] }, "Math-Italic": { 65: [0, 0.68333, 0, 0.13889, 0.75], 66: [0, 0.68333, 0.05017, 0.08334, 0.75851], 67: [0, 0.68333, 0.07153, 0.08334, 0.71472], 68: [0, 0.68333, 0.02778, 0.05556, 0.82792], 69: [0, 0.68333, 0.05764, 0.08334, 0.7382], 70: [0, 0.68333, 0.13889, 0.08334, 0.64306], 71: [0, 0.68333, 0, 0.08334, 0.78625], 72: [0, 0.68333, 0.08125, 0.05556, 0.83125], 73: [0, 0.68333, 0.07847, 0.11111, 0.43958], 74: [0, 0.68333, 0.09618, 0.16667, 0.55451], 75: [0, 0.68333, 0.07153, 0.05556, 0.84931], 76: [0, 0.68333, 0, 0.02778, 0.68056], 77: [0, 0.68333, 0.10903, 0.08334, 0.97014], 78: [0, 0.68333, 0.10903, 0.08334, 0.80347], 79: [0, 0.68333, 0.02778, 0.08334, 0.76278], 80: [0, 0.68333, 0.13889, 0.08334, 0.64201], 81: [0.19444, 0.68333, 0, 0.08334, 0.79056], 82: [0, 0.68333, 773e-5, 0.08334, 0.75929], 83: [0, 0.68333, 0.05764, 0.08334, 0.6132], 84: [0, 0.68333, 0.13889, 0.08334, 0.58438], 85: [0, 0.68333, 0.10903, 0.02778, 0.68278], 86: [0, 0.68333, 0.22222, 0, 0.58333], 87: [0, 0.68333, 0.13889, 0, 0.94445], 88: [0, 0.68333, 0.07847, 0.08334, 0.82847], 89: [0, 0.68333, 0.22222, 0, 0.58056], 90: [0, 0.68333, 0.07153, 0.08334, 0.68264], 97: [0, 0.43056, 0, 0, 0.52859], 98: [0, 0.69444, 0, 0, 0.42917], 99: [0, 0.43056, 0, 0.05556, 0.43276], 100: [0, 0.69444, 0, 0.16667, 0.52049], 101: [0, 0.43056, 0, 0.05556, 0.46563], 102: [0.19444, 0.69444, 0.10764, 0.16667, 0.48959], 103: [0.19444, 0.43056, 0.03588, 0.02778, 0.47697], 104: [0, 0.69444, 0, 0, 0.57616], 105: [0, 0.65952, 0, 0, 0.34451], 106: [0.19444, 0.65952, 0.05724, 0, 0.41181], 107: [0, 0.69444, 0.03148, 0, 0.5206], 108: [0, 0.69444, 0.01968, 0.08334, 0.29838], 109: [0, 0.43056, 0, 0, 0.87801], 110: [0, 0.43056, 0, 0, 0.60023], 111: [0, 0.43056, 0, 0.05556, 0.48472], 112: [0.19444, 0.43056, 0, 0.08334, 0.50313], 113: [0.19444, 0.43056, 0.03588, 0.08334, 0.44641], 114: [0, 0.43056, 0.02778, 0.05556, 0.45116], 115: [0, 0.43056, 0, 0.05556, 0.46875], 116: [0, 0.61508, 0, 0.08334, 0.36111], 117: [0, 0.43056, 0, 0.02778, 0.57246], 118: [0, 0.43056, 0.03588, 0.02778, 0.48472], 119: [0, 0.43056, 0.02691, 0.08334, 0.71592], 120: [0, 0.43056, 0, 0.02778, 0.57153], 121: [0.19444, 0.43056, 0.03588, 0.05556, 0.49028], 122: [0, 0.43056, 0.04398, 0.05556, 0.46505], 915: [0, 0.68333, 0.13889, 0.08334, 0.61528], 916: [0, 0.68333, 0, 0.16667, 0.83334], 920: [0, 0.68333, 0.02778, 0.08334, 0.76278], 923: [0, 0.68333, 0, 0.16667, 0.69445], 926: [0, 0.68333, 0.07569, 0.08334, 0.74236], 928: [0, 0.68333, 0.08125, 0.05556, 0.83125], 931: [0, 0.68333, 0.05764, 0.08334, 0.77986], 933: [0, 0.68333, 0.13889, 0.05556, 0.58333], 934: [0, 0.68333, 0, 0.08334, 0.66667], 936: [0, 0.68333, 0.11, 0.05556, 0.61222], 937: [0, 0.68333, 0.05017, 0.08334, 0.7724], 945: [0, 0.43056, 37e-4, 0.02778, 0.6397], 946: [0.19444, 0.69444, 0.05278, 0.08334, 0.56563], 947: [0.19444, 0.43056, 0.05556, 0, 0.51773], 948: [0, 0.69444, 0.03785, 0.05556, 0.44444], 949: [0, 0.43056, 0, 0.08334, 0.46632], 950: [0.19444, 0.69444, 0.07378, 0.08334, 0.4375], 951: [0.19444, 0.43056, 0.03588, 0.05556, 0.49653], 952: [0, 0.69444, 0.02778, 0.08334, 0.46944], 953: [0, 0.43056, 0, 0.05556, 0.35394], 954: [0, 0.43056, 0, 0, 0.57616], 955: [0, 0.69444, 0, 0, 0.58334], 956: [0.19444, 0.43056, 0, 0.02778, 0.60255], 957: [0, 0.43056, 0.06366, 0.02778, 0.49398], 958: [0.19444, 0.69444, 0.04601, 0.11111, 0.4375], 959: [0, 0.43056, 0, 0.05556, 0.48472], 960: [0, 0.43056, 0.03588, 0, 0.57003], 961: [0.19444, 0.43056, 0, 0.08334, 0.51702], 962: [0.09722, 0.43056, 0.07986, 0.08334, 0.36285], 963: [0, 0.43056, 0.03588, 0, 0.57141], 964: [0, 0.43056, 0.1132, 0.02778, 0.43715], 965: [0, 0.43056, 0.03588, 0.02778, 0.54028], 966: [0.19444, 0.43056, 0, 0.08334, 0.65417], 967: [0.19444, 0.43056, 0, 0.05556, 0.62569], 968: [0.19444, 0.69444, 0.03588, 0.11111, 0.65139], 969: [0, 0.43056, 0.03588, 0, 0.62245], 977: [0, 0.69444, 0, 0.08334, 0.59144], 981: [0.19444, 0.69444, 0, 0.08334, 0.59583], 982: [0, 0.43056, 0.02778, 0, 0.82813], 1009: [0.19444, 0.43056, 0, 0.08334, 0.51702], 1013: [0, 0.43056, 0, 0.05556, 0.4059] }, "Math-Regular": { 65: [0, 0.68333, 0, 0.13889, 0.75], 66: [0, 0.68333, 0.05017, 0.08334, 0.75851], 67: [0, 0.68333, 0.07153, 0.08334, 0.71472], 68: [0, 0.68333, 0.02778, 0.05556, 0.82792], 69: [0, 0.68333, 0.05764, 0.08334, 0.7382], 70: [0, 0.68333, 0.13889, 0.08334, 0.64306], 71: [0, 0.68333, 0, 0.08334, 0.78625], 72: [0, 0.68333, 0.08125, 0.05556, 0.83125], 73: [0, 0.68333, 0.07847, 0.11111, 0.43958], 74: [0, 0.68333, 0.09618, 0.16667, 0.55451], 75: [0, 0.68333, 0.07153, 0.05556, 0.84931], 76: [0, 0.68333, 0, 0.02778, 0.68056], 77: [0, 0.68333, 0.10903, 0.08334, 0.97014], 78: [0, 0.68333, 0.10903, 0.08334, 0.80347], 79: [0, 0.68333, 0.02778, 0.08334, 0.76278], 80: [0, 0.68333, 0.13889, 0.08334, 0.64201], 81: [0.19444, 0.68333, 0, 0.08334, 0.79056], 82: [0, 0.68333, 773e-5, 0.08334, 0.75929], 83: [0, 0.68333, 0.05764, 0.08334, 0.6132], 84: [0, 0.68333, 0.13889, 0.08334, 0.58438], 85: [0, 0.68333, 0.10903, 0.02778, 0.68278], 86: [0, 0.68333, 0.22222, 0, 0.58333], 87: [0, 0.68333, 0.13889, 0, 0.94445], 88: [0, 0.68333, 0.07847, 0.08334, 0.82847], 89: [0, 0.68333, 0.22222, 0, 0.58056], 90: [0, 0.68333, 0.07153, 0.08334, 0.68264], 97: [0, 0.43056, 0, 0, 0.52859], 98: [0, 0.69444, 0, 0, 0.42917], 99: [0, 0.43056, 0, 0.05556, 0.43276], 100: [0, 0.69444, 0, 0.16667, 0.52049], 101: [0, 0.43056, 0, 0.05556, 0.46563], 102: [0.19444, 0.69444, 0.10764, 0.16667, 0.48959], 103: [0.19444, 0.43056, 0.03588, 0.02778, 0.47697], 104: [0, 0.69444, 0, 0, 0.57616], 105: [0, 0.65952, 0, 0, 0.34451], 106: [0.19444, 0.65952, 0.05724, 0, 0.41181], 107: [0, 0.69444, 0.03148, 0, 0.5206], 108: [0, 0.69444, 0.01968, 0.08334, 0.29838], 109: [0, 0.43056, 0, 0, 0.87801], 110: [0, 0.43056, 0, 0, 0.60023], 111: [0, 0.43056, 0, 0.05556, 0.48472], 112: [0.19444, 0.43056, 0, 0.08334, 0.50313], 113: [0.19444, 0.43056, 0.03588, 0.08334, 0.44641], 114: [0, 0.43056, 0.02778, 0.05556, 0.45116], 115: [0, 0.43056, 0, 0.05556, 0.46875], 116: [0, 0.61508, 0, 0.08334, 0.36111], 117: [0, 0.43056, 0, 0.02778, 0.57246], 118: [0, 0.43056, 0.03588, 0.02778, 0.48472], 119: [0, 0.43056, 0.02691, 0.08334, 0.71592], 120: [0, 0.43056, 0, 0.02778, 0.57153], 121: [0.19444, 0.43056, 0.03588, 0.05556, 0.49028], 122: [0, 0.43056, 0.04398, 0.05556, 0.46505], 915: [0, 0.68333, 0.13889, 0.08334, 0.61528], 916: [0, 0.68333, 0, 0.16667, 0.83334], 920: [0, 0.68333, 0.02778, 0.08334, 0.76278], 923: [0, 0.68333, 0, 0.16667, 0.69445], 926: [0, 0.68333, 0.07569, 0.08334, 0.74236], 928: [0, 0.68333, 0.08125, 0.05556, 0.83125], 931: [0, 0.68333, 0.05764, 0.08334, 0.77986], 933: [0, 0.68333, 0.13889, 0.05556, 0.58333], 934: [0, 0.68333, 0, 0.08334, 0.66667], 936: [0, 0.68333, 0.11, 0.05556, 0.61222], 937: [0, 0.68333, 0.05017, 0.08334, 0.7724], 945: [0, 0.43056, 37e-4, 0.02778, 0.6397], 946: [0.19444, 0.69444, 0.05278, 0.08334, 0.56563], 947: [0.19444, 0.43056, 0.05556, 0, 0.51773], 948: [0, 0.69444, 0.03785, 0.05556, 0.44444], 949: [0, 0.43056, 0, 0.08334, 0.46632], 950: [0.19444, 0.69444, 0.07378, 0.08334, 0.4375], 951: [0.19444, 0.43056, 0.03588, 0.05556, 0.49653], 952: [0, 0.69444, 0.02778, 0.08334, 0.46944], 953: [0, 0.43056, 0, 0.05556, 0.35394], 954: [0, 0.43056, 0, 0, 0.57616], 955: [0, 0.69444, 0, 0, 0.58334], 956: [0.19444, 0.43056, 0, 0.02778, 0.60255], 957: [0, 0.43056, 0.06366, 0.02778, 0.49398], 958: [0.19444, 0.69444, 0.04601, 0.11111, 0.4375], 959: [0, 0.43056, 0, 0.05556, 0.48472], 960: [0, 0.43056, 0.03588, 0, 0.57003], 961: [0.19444, 0.43056, 0, 0.08334, 0.51702], 962: [0.09722, 0.43056, 0.07986, 0.08334, 0.36285], 963: [0, 0.43056, 0.03588, 0, 0.57141], 964: [0, 0.43056, 0.1132, 0.02778, 0.43715], 965: [0, 0.43056, 0.03588, 0.02778, 0.54028], 966: [0.19444, 0.43056, 0, 0.08334, 0.65417], 967: [0.19444, 0.43056, 0, 0.05556, 0.62569], 968: [0.19444, 0.69444, 0.03588, 0.11111, 0.65139], 969: [0, 0.43056, 0.03588, 0, 0.62245], 977: [0, 0.69444, 0, 0.08334, 0.59144], 981: [0.19444, 0.69444, 0, 0.08334, 0.59583], 982: [0, 0.43056, 0.02778, 0, 0.82813], 1009: [0.19444, 0.43056, 0, 0.08334, 0.51702], 1013: [0, 0.43056, 0, 0.05556, 0.4059] }, "SansSerif-Bold": { 33: [0, 0.69444, 0, 0, 0.36667], 34: [0, 0.69444, 0, 0, 0.55834], 35: [0.19444, 0.69444, 0, 0, 0.91667], 36: [0.05556, 0.75, 0, 0, 0.55], 37: [0.05556, 0.75, 0, 0, 1.02912], 38: [0, 0.69444, 0, 0, 0.83056], 39: [0, 0.69444, 0, 0, 0.30556], 40: [0.25, 0.75, 0, 0, 0.42778], 41: [0.25, 0.75, 0, 0, 0.42778], 42: [0, 0.75, 0, 0, 0.55], 43: [0.11667, 0.61667, 0, 0, 0.85556], 44: [0.10556, 0.13056, 0, 0, 0.30556], 45: [0, 0.45833, 0, 0, 0.36667], 46: [0, 0.13056, 0, 0, 0.30556], 47: [0.25, 0.75, 0, 0, 0.55], 48: [0, 0.69444, 0, 0, 0.55], 49: [0, 0.69444, 0, 0, 0.55], 50: [0, 0.69444, 0, 0, 0.55], 51: [0, 0.69444, 0, 0, 0.55], 52: [0, 0.69444, 0, 0, 0.55], 53: [0, 0.69444, 0, 0, 0.55], 54: [0, 0.69444, 0, 0, 0.55], 55: [0, 0.69444, 0, 0, 0.55], 56: [0, 0.69444, 0, 0, 0.55], 57: [0, 0.69444, 0, 0, 0.55], 58: [0, 0.45833, 0, 0, 0.30556], 59: [0.10556, 0.45833, 0, 0, 0.30556], 61: [-0.09375, 0.40625, 0, 0, 0.85556], 63: [0, 0.69444, 0, 0, 0.51945], 64: [0, 0.69444, 0, 0, 0.73334], 65: [0, 0.69444, 0, 0, 0.73334], 66: [0, 0.69444, 0, 0, 0.73334], 67: [0, 0.69444, 0, 0, 0.70278], 68: [0, 0.69444, 0, 0, 0.79445], 69: [0, 0.69444, 0, 0, 0.64167], 70: [0, 0.69444, 0, 0, 0.61111], 71: [0, 0.69444, 0, 0, 0.73334], 72: [0, 0.69444, 0, 0, 0.79445], 73: [0, 0.69444, 0, 0, 0.33056], 74: [0, 0.69444, 0, 0, 0.51945], 75: [0, 0.69444, 0, 0, 0.76389], 76: [0, 0.69444, 0, 0, 0.58056], 77: [0, 0.69444, 0, 0, 0.97778], 78: [0, 0.69444, 0, 0, 0.79445], 79: [0, 0.69444, 0, 0, 0.79445], 80: [0, 0.69444, 0, 0, 0.70278], 81: [0.10556, 0.69444, 0, 0, 0.79445], 82: [0, 0.69444, 0, 0, 0.70278], 83: [0, 0.69444, 0, 0, 0.61111], 84: [0, 0.69444, 0, 0, 0.73334], 85: [0, 0.69444, 0, 0, 0.76389], 86: [0, 0.69444, 0.01528, 0, 0.73334], 87: [0, 0.69444, 0.01528, 0, 1.03889], 88: [0, 0.69444, 0, 0, 0.73334], 89: [0, 0.69444, 0.0275, 0, 0.73334], 90: [0, 0.69444, 0, 0, 0.67223], 91: [0.25, 0.75, 0, 0, 0.34306], 93: [0.25, 0.75, 0, 0, 0.34306], 94: [0, 0.69444, 0, 0, 0.55], 95: [0.35, 0.10833, 0.03056, 0, 0.55], 97: [0, 0.45833, 0, 0, 0.525], 98: [0, 0.69444, 0, 0, 0.56111], 99: [0, 0.45833, 0, 0, 0.48889], 100: [0, 0.69444, 0, 0, 0.56111], 101: [0, 0.45833, 0, 0, 0.51111], 102: [0, 0.69444, 0.07639, 0, 0.33611], 103: [0.19444, 0.45833, 0.01528, 0, 0.55], 104: [0, 0.69444, 0, 0, 0.56111], 105: [0, 0.69444, 0, 0, 0.25556], 106: [0.19444, 0.69444, 0, 0, 0.28611], 107: [0, 0.69444, 0, 0, 0.53056], 108: [0, 0.69444, 0, 0, 0.25556], 109: [0, 0.45833, 0, 0, 0.86667], 110: [0, 0.45833, 0, 0, 0.56111], 111: [0, 0.45833, 0, 0, 0.55], 112: [0.19444, 0.45833, 0, 0, 0.56111], 113: [0.19444, 0.45833, 0, 0, 0.56111], 114: [0, 0.45833, 0.01528, 0, 0.37222], 115: [0, 0.45833, 0, 0, 0.42167], 116: [0, 0.58929, 0, 0, 0.40417], 117: [0, 0.45833, 0, 0, 0.56111], 118: [0, 0.45833, 0.01528, 0, 0.5], 119: [0, 0.45833, 0.01528, 0, 0.74445], 120: [0, 0.45833, 0, 0, 0.5], 121: [0.19444, 0.45833, 0.01528, 0, 0.5], 122: [0, 0.45833, 0, 0, 0.47639], 126: [0.35, 0.34444, 0, 0, 0.55], 168: [0, 0.69444, 0, 0, 0.55], 176: [0, 0.69444, 0, 0, 0.73334], 180: [0, 0.69444, 0, 0, 0.55], 184: [0.17014, 0, 0, 0, 0.48889], 305: [0, 0.45833, 0, 0, 0.25556], 567: [0.19444, 0.45833, 0, 0, 0.28611], 710: [0, 0.69444, 0, 0, 0.55], 711: [0, 0.63542, 0, 0, 0.55], 713: [0, 0.63778, 0, 0, 0.55], 728: [0, 0.69444, 0, 0, 0.55], 729: [0, 0.69444, 0, 0, 0.30556], 730: [0, 0.69444, 0, 0, 0.73334], 732: [0, 0.69444, 0, 0, 0.55], 733: [0, 0.69444, 0, 0, 0.55], 915: [0, 0.69444, 0, 0, 0.58056], 916: [0, 0.69444, 0, 0, 0.91667], 920: [0, 0.69444, 0, 0, 0.85556], 923: [0, 0.69444, 0, 0, 0.67223], 926: [0, 0.69444, 0, 0, 0.73334], 928: [0, 0.69444, 0, 0, 0.79445], 931: [0, 0.69444, 0, 0, 0.79445], 933: [0, 0.69444, 0, 0, 0.85556], 934: [0, 0.69444, 0, 0, 0.79445], 936: [0, 0.69444, 0, 0, 0.85556], 937: [0, 0.69444, 0, 0, 0.79445], 8211: [0, 0.45833, 0.03056, 0, 0.55], 8212: [0, 0.45833, 0.03056, 0, 1.10001], 8216: [0, 0.69444, 0, 0, 0.30556], 8217: [0, 0.69444, 0, 0, 0.30556], 8220: [0, 0.69444, 0, 0, 0.55834], 8221: [0, 0.69444, 0, 0, 0.55834] }, "SansSerif-Italic": { 33: [0, 0.69444, 0.05733, 0, 0.31945], 34: [0, 0.69444, 316e-5, 0, 0.5], 35: [0.19444, 0.69444, 0.05087, 0, 0.83334], 36: [0.05556, 0.75, 0.11156, 0, 0.5], 37: [0.05556, 0.75, 0.03126, 0, 0.83334], 38: [0, 0.69444, 0.03058, 0, 0.75834], 39: [0, 0.69444, 0.07816, 0, 0.27778], 40: [0.25, 0.75, 0.13164, 0, 0.38889], 41: [0.25, 0.75, 0.02536, 0, 0.38889], 42: [0, 0.75, 0.11775, 0, 0.5], 43: [0.08333, 0.58333, 0.02536, 0, 0.77778], 44: [0.125, 0.08333, 0, 0, 0.27778], 45: [0, 0.44444, 0.01946, 0, 0.33333], 46: [0, 0.08333, 0, 0, 0.27778], 47: [0.25, 0.75, 0.13164, 0, 0.5], 48: [0, 0.65556, 0.11156, 0, 0.5], 49: [0, 0.65556, 0.11156, 0, 0.5], 50: [0, 0.65556, 0.11156, 0, 0.5], 51: [0, 0.65556, 0.11156, 0, 0.5], 52: [0, 0.65556, 0.11156, 0, 0.5], 53: [0, 0.65556, 0.11156, 0, 0.5], 54: [0, 0.65556, 0.11156, 0, 0.5], 55: [0, 0.65556, 0.11156, 0, 0.5], 56: [0, 0.65556, 0.11156, 0, 0.5], 57: [0, 0.65556, 0.11156, 0, 0.5], 58: [0, 0.44444, 0.02502, 0, 0.27778], 59: [0.125, 0.44444, 0.02502, 0, 0.27778], 61: [-0.13, 0.37, 0.05087, 0, 0.77778], 63: [0, 0.69444, 0.11809, 0, 0.47222], 64: [0, 0.69444, 0.07555, 0, 0.66667], 65: [0, 0.69444, 0, 0, 0.66667], 66: [0, 0.69444, 0.08293, 0, 0.66667], 67: [0, 0.69444, 0.11983, 0, 0.63889], 68: [0, 0.69444, 0.07555, 0, 0.72223], 69: [0, 0.69444, 0.11983, 0, 0.59722], 70: [0, 0.69444, 0.13372, 0, 0.56945], 71: [0, 0.69444, 0.11983, 0, 0.66667], 72: [0, 0.69444, 0.08094, 0, 0.70834], 73: [0, 0.69444, 0.13372, 0, 0.27778], 74: [0, 0.69444, 0.08094, 0, 0.47222], 75: [0, 0.69444, 0.11983, 0, 0.69445], 76: [0, 0.69444, 0, 0, 0.54167], 77: [0, 0.69444, 0.08094, 0, 0.875], 78: [0, 0.69444, 0.08094, 0, 0.70834], 79: [0, 0.69444, 0.07555, 0, 0.73611], 80: [0, 0.69444, 0.08293, 0, 0.63889], 81: [0.125, 0.69444, 0.07555, 0, 0.73611], 82: [0, 0.69444, 0.08293, 0, 0.64584], 83: [0, 0.69444, 0.09205, 0, 0.55556], 84: [0, 0.69444, 0.13372, 0, 0.68056], 85: [0, 0.69444, 0.08094, 0, 0.6875], 86: [0, 0.69444, 0.1615, 0, 0.66667], 87: [0, 0.69444, 0.1615, 0, 0.94445], 88: [0, 0.69444, 0.13372, 0, 0.66667], 89: [0, 0.69444, 0.17261, 0, 0.66667], 90: [0, 0.69444, 0.11983, 0, 0.61111], 91: [0.25, 0.75, 0.15942, 0, 0.28889], 93: [0.25, 0.75, 0.08719, 0, 0.28889], 94: [0, 0.69444, 0.0799, 0, 0.5], 95: [0.35, 0.09444, 0.08616, 0, 0.5], 97: [0, 0.44444, 981e-5, 0, 0.48056], 98: [0, 0.69444, 0.03057, 0, 0.51667], 99: [0, 0.44444, 0.08336, 0, 0.44445], 100: [0, 0.69444, 0.09483, 0, 0.51667], 101: [0, 0.44444, 0.06778, 0, 0.44445], 102: [0, 0.69444, 0.21705, 0, 0.30556], 103: [0.19444, 0.44444, 0.10836, 0, 0.5], 104: [0, 0.69444, 0.01778, 0, 0.51667], 105: [0, 0.67937, 0.09718, 0, 0.23889], 106: [0.19444, 0.67937, 0.09162, 0, 0.26667], 107: [0, 0.69444, 0.08336, 0, 0.48889], 108: [0, 0.69444, 0.09483, 0, 0.23889], 109: [0, 0.44444, 0.01778, 0, 0.79445], 110: [0, 0.44444, 0.01778, 0, 0.51667], 111: [0, 0.44444, 0.06613, 0, 0.5], 112: [0.19444, 0.44444, 0.0389, 0, 0.51667], 113: [0.19444, 0.44444, 0.04169, 0, 0.51667], 114: [0, 0.44444, 0.10836, 0, 0.34167], 115: [0, 0.44444, 0.0778, 0, 0.38333], 116: [0, 0.57143, 0.07225, 0, 0.36111], 117: [0, 0.44444, 0.04169, 0, 0.51667], 118: [0, 0.44444, 0.10836, 0, 0.46111], 119: [0, 0.44444, 0.10836, 0, 0.68334], 120: [0, 0.44444, 0.09169, 0, 0.46111], 121: [0.19444, 0.44444, 0.10836, 0, 0.46111], 122: [0, 0.44444, 0.08752, 0, 0.43472], 126: [0.35, 0.32659, 0.08826, 0, 0.5], 168: [0, 0.67937, 0.06385, 0, 0.5], 176: [0, 0.69444, 0, 0, 0.73752], 184: [0.17014, 0, 0, 0, 0.44445], 305: [0, 0.44444, 0.04169, 0, 0.23889], 567: [0.19444, 0.44444, 0.04169, 0, 0.26667], 710: [0, 0.69444, 0.0799, 0, 0.5], 711: [0, 0.63194, 0.08432, 0, 0.5], 713: [0, 0.60889, 0.08776, 0, 0.5], 714: [0, 0.69444, 0.09205, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0.09483, 0, 0.5], 729: [0, 0.67937, 0.07774, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.73752], 732: [0, 0.67659, 0.08826, 0, 0.5], 733: [0, 0.69444, 0.09205, 0, 0.5], 915: [0, 0.69444, 0.13372, 0, 0.54167], 916: [0, 0.69444, 0, 0, 0.83334], 920: [0, 0.69444, 0.07555, 0, 0.77778], 923: [0, 0.69444, 0, 0, 0.61111], 926: [0, 0.69444, 0.12816, 0, 0.66667], 928: [0, 0.69444, 0.08094, 0, 0.70834], 931: [0, 0.69444, 0.11983, 0, 0.72222], 933: [0, 0.69444, 0.09031, 0, 0.77778], 934: [0, 0.69444, 0.04603, 0, 0.72222], 936: [0, 0.69444, 0.09031, 0, 0.77778], 937: [0, 0.69444, 0.08293, 0, 0.72222], 8211: [0, 0.44444, 0.08616, 0, 0.5], 8212: [0, 0.44444, 0.08616, 0, 1], 8216: [0, 0.69444, 0.07816, 0, 0.27778], 8217: [0, 0.69444, 0.07816, 0, 0.27778], 8220: [0, 0.69444, 0.14205, 0, 0.5], 8221: [0, 0.69444, 316e-5, 0, 0.5] }, "SansSerif-Regular": { 33: [0, 0.69444, 0, 0, 0.31945], 34: [0, 0.69444, 0, 0, 0.5], 35: [0.19444, 0.69444, 0, 0, 0.83334], 36: [0.05556, 0.75, 0, 0, 0.5], 37: [0.05556, 0.75, 0, 0, 0.83334], 38: [0, 0.69444, 0, 0, 0.75834], 39: [0, 0.69444, 0, 0, 0.27778], 40: [0.25, 0.75, 0, 0, 0.38889], 41: [0.25, 0.75, 0, 0, 0.38889], 42: [0, 0.75, 0, 0, 0.5], 43: [0.08333, 0.58333, 0, 0, 0.77778], 44: [0.125, 0.08333, 0, 0, 0.27778], 45: [0, 0.44444, 0, 0, 0.33333], 46: [0, 0.08333, 0, 0, 0.27778], 47: [0.25, 0.75, 0, 0, 0.5], 48: [0, 0.65556, 0, 0, 0.5], 49: [0, 0.65556, 0, 0, 0.5], 50: [0, 0.65556, 0, 0, 0.5], 51: [0, 0.65556, 0, 0, 0.5], 52: [0, 0.65556, 0, 0, 0.5], 53: [0, 0.65556, 0, 0, 0.5], 54: [0, 0.65556, 0, 0, 0.5], 55: [0, 0.65556, 0, 0, 0.5], 56: [0, 0.65556, 0, 0, 0.5], 57: [0, 0.65556, 0, 0, 0.5], 58: [0, 0.44444, 0, 0, 0.27778], 59: [0.125, 0.44444, 0, 0, 0.27778], 61: [-0.13, 0.37, 0, 0, 0.77778], 63: [0, 0.69444, 0, 0, 0.47222], 64: [0, 0.69444, 0, 0, 0.66667], 65: [0, 0.69444, 0, 0, 0.66667], 66: [0, 0.69444, 0, 0, 0.66667], 67: [0, 0.69444, 0, 0, 0.63889], 68: [0, 0.69444, 0, 0, 0.72223], 69: [0, 0.69444, 0, 0, 0.59722], 70: [0, 0.69444, 0, 0, 0.56945], 71: [0, 0.69444, 0, 0, 0.66667], 72: [0, 0.69444, 0, 0, 0.70834], 73: [0, 0.69444, 0, 0, 0.27778], 74: [0, 0.69444, 0, 0, 0.47222], 75: [0, 0.69444, 0, 0, 0.69445], 76: [0, 0.69444, 0, 0, 0.54167], 77: [0, 0.69444, 0, 0, 0.875], 78: [0, 0.69444, 0, 0, 0.70834], 79: [0, 0.69444, 0, 0, 0.73611], 80: [0, 0.69444, 0, 0, 0.63889], 81: [0.125, 0.69444, 0, 0, 0.73611], 82: [0, 0.69444, 0, 0, 0.64584], 83: [0, 0.69444, 0, 0, 0.55556], 84: [0, 0.69444, 0, 0, 0.68056], 85: [0, 0.69444, 0, 0, 0.6875], 86: [0, 0.69444, 0.01389, 0, 0.66667], 87: [0, 0.69444, 0.01389, 0, 0.94445], 88: [0, 0.69444, 0, 0, 0.66667], 89: [0, 0.69444, 0.025, 0, 0.66667], 90: [0, 0.69444, 0, 0, 0.61111], 91: [0.25, 0.75, 0, 0, 0.28889], 93: [0.25, 0.75, 0, 0, 0.28889], 94: [0, 0.69444, 0, 0, 0.5], 95: [0.35, 0.09444, 0.02778, 0, 0.5], 97: [0, 0.44444, 0, 0, 0.48056], 98: [0, 0.69444, 0, 0, 0.51667], 99: [0, 0.44444, 0, 0, 0.44445], 100: [0, 0.69444, 0, 0, 0.51667], 101: [0, 0.44444, 0, 0, 0.44445], 102: [0, 0.69444, 0.06944, 0, 0.30556], 103: [0.19444, 0.44444, 0.01389, 0, 0.5], 104: [0, 0.69444, 0, 0, 0.51667], 105: [0, 0.67937, 0, 0, 0.23889], 106: [0.19444, 0.67937, 0, 0, 0.26667], 107: [0, 0.69444, 0, 0, 0.48889], 108: [0, 0.69444, 0, 0, 0.23889], 109: [0, 0.44444, 0, 0, 0.79445], 110: [0, 0.44444, 0, 0, 0.51667], 111: [0, 0.44444, 0, 0, 0.5], 112: [0.19444, 0.44444, 0, 0, 0.51667], 113: [0.19444, 0.44444, 0, 0, 0.51667], 114: [0, 0.44444, 0.01389, 0, 0.34167], 115: [0, 0.44444, 0, 0, 0.38333], 116: [0, 0.57143, 0, 0, 0.36111], 117: [0, 0.44444, 0, 0, 0.51667], 118: [0, 0.44444, 0.01389, 0, 0.46111], 119: [0, 0.44444, 0.01389, 0, 0.68334], 120: [0, 0.44444, 0, 0, 0.46111], 121: [0.19444, 0.44444, 0.01389, 0, 0.46111], 122: [0, 0.44444, 0, 0, 0.43472], 126: [0.35, 0.32659, 0, 0, 0.5], 168: [0, 0.67937, 0, 0, 0.5], 176: [0, 0.69444, 0, 0, 0.66667], 184: [0.17014, 0, 0, 0, 0.44445], 305: [0, 0.44444, 0, 0, 0.23889], 567: [0.19444, 0.44444, 0, 0, 0.26667], 710: [0, 0.69444, 0, 0, 0.5], 711: [0, 0.63194, 0, 0, 0.5], 713: [0, 0.60889, 0, 0, 0.5], 714: [0, 0.69444, 0, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0, 0, 0.5], 729: [0, 0.67937, 0, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.66667], 732: [0, 0.67659, 0, 0, 0.5], 733: [0, 0.69444, 0, 0, 0.5], 915: [0, 0.69444, 0, 0, 0.54167], 916: [0, 0.69444, 0, 0, 0.83334], 920: [0, 0.69444, 0, 0, 0.77778], 923: [0, 0.69444, 0, 0, 0.61111], 926: [0, 0.69444, 0, 0, 0.66667], 928: [0, 0.69444, 0, 0, 0.70834], 931: [0, 0.69444, 0, 0, 0.72222], 933: [0, 0.69444, 0, 0, 0.77778], 934: [0, 0.69444, 0, 0, 0.72222], 936: [0, 0.69444, 0, 0, 0.77778], 937: [0, 0.69444, 0, 0, 0.72222], 8211: [0, 0.44444, 0.02778, 0, 0.5], 8212: [0, 0.44444, 0.02778, 0, 1], 8216: [0, 0.69444, 0, 0, 0.27778], 8217: [0, 0.69444, 0, 0, 0.27778], 8220: [0, 0.69444, 0, 0, 0.5], 8221: [0, 0.69444, 0, 0, 0.5] }, "Script-Regular": { 65: [0, 0.7, 0.22925, 0, 0.80253], 66: [0, 0.7, 0.04087, 0, 0.90757], 67: [0, 0.7, 0.1689, 0, 0.66619], 68: [0, 0.7, 0.09371, 0, 0.77443], 69: [0, 0.7, 0.18583, 0, 0.56162], 70: [0, 0.7, 0.13634, 0, 0.89544], 71: [0, 0.7, 0.17322, 0, 0.60961], 72: [0, 0.7, 0.29694, 0, 0.96919], 73: [0, 0.7, 0.19189, 0, 0.80907], 74: [0.27778, 0.7, 0.19189, 0, 1.05159], 75: [0, 0.7, 0.31259, 0, 0.91364], 76: [0, 0.7, 0.19189, 0, 0.87373], 77: [0, 0.7, 0.15981, 0, 1.08031], 78: [0, 0.7, 0.3525, 0, 0.9015], 79: [0, 0.7, 0.08078, 0, 0.73787], 80: [0, 0.7, 0.08078, 0, 1.01262], 81: [0, 0.7, 0.03305, 0, 0.88282], 82: [0, 0.7, 0.06259, 0, 0.85], 83: [0, 0.7, 0.19189, 0, 0.86767], 84: [0, 0.7, 0.29087, 0, 0.74697], 85: [0, 0.7, 0.25815, 0, 0.79996], 86: [0, 0.7, 0.27523, 0, 0.62204], 87: [0, 0.7, 0.27523, 0, 0.80532], 88: [0, 0.7, 0.26006, 0, 0.94445], 89: [0, 0.7, 0.2939, 0, 0.70961], 90: [0, 0.7, 0.24037, 0, 0.8212] }, "Size1-Regular": { 40: [0.35001, 0.85, 0, 0, 0.45834], 41: [0.35001, 0.85, 0, 0, 0.45834], 47: [0.35001, 0.85, 0, 0, 0.57778], 91: [0.35001, 0.85, 0, 0, 0.41667], 92: [0.35001, 0.85, 0, 0, 0.57778], 93: [0.35001, 0.85, 0, 0, 0.41667], 123: [0.35001, 0.85, 0, 0, 0.58334], 125: [0.35001, 0.85, 0, 0, 0.58334], 710: [0, 0.72222, 0, 0, 0.55556], 732: [0, 0.72222, 0, 0, 0.55556], 770: [0, 0.72222, 0, 0, 0.55556], 771: [0, 0.72222, 0, 0, 0.55556], 8214: [-99e-5, 0.601, 0, 0, 0.77778], 8593: [1e-5, 0.6, 0, 0, 0.66667], 8595: [1e-5, 0.6, 0, 0, 0.66667], 8657: [1e-5, 0.6, 0, 0, 0.77778], 8659: [1e-5, 0.6, 0, 0, 0.77778], 8719: [0.25001, 0.75, 0, 0, 0.94445], 8720: [0.25001, 0.75, 0, 0, 0.94445], 8721: [0.25001, 0.75, 0, 0, 1.05556], 8730: [0.35001, 0.85, 0, 0, 1], 8739: [-599e-5, 0.606, 0, 0, 0.33333], 8741: [-599e-5, 0.606, 0, 0, 0.55556], 8747: [0.30612, 0.805, 0.19445, 0, 0.47222], 8748: [0.306, 0.805, 0.19445, 0, 0.47222], 8749: [0.306, 0.805, 0.19445, 0, 0.47222], 8750: [0.30612, 0.805, 0.19445, 0, 0.47222], 8896: [0.25001, 0.75, 0, 0, 0.83334], 8897: [0.25001, 0.75, 0, 0, 0.83334], 8898: [0.25001, 0.75, 0, 0, 0.83334], 8899: [0.25001, 0.75, 0, 0, 0.83334], 8968: [0.35001, 0.85, 0, 0, 0.47222], 8969: [0.35001, 0.85, 0, 0, 0.47222], 8970: [0.35001, 0.85, 0, 0, 0.47222], 8971: [0.35001, 0.85, 0, 0, 0.47222], 9168: [-99e-5, 0.601, 0, 0, 0.66667], 10216: [0.35001, 0.85, 0, 0, 0.47222], 10217: [0.35001, 0.85, 0, 0, 0.47222], 10752: [0.25001, 0.75, 0, 0, 1.11111], 10753: [0.25001, 0.75, 0, 0, 1.11111], 10754: [0.25001, 0.75, 0, 0, 1.11111], 10756: [0.25001, 0.75, 0, 0, 0.83334], 10758: [0.25001, 0.75, 0, 0, 0.83334] }, "Size2-Regular": { 40: [0.65002, 1.15, 0, 0, 0.59722], 41: [0.65002, 1.15, 0, 0, 0.59722], 47: [0.65002, 1.15, 0, 0, 0.81111], 91: [0.65002, 1.15, 0, 0, 0.47222], 92: [0.65002, 1.15, 0, 0, 0.81111], 93: [0.65002, 1.15, 0, 0, 0.47222], 123: [0.65002, 1.15, 0, 0, 0.66667], 125: [0.65002, 1.15, 0, 0, 0.66667], 710: [0, 0.75, 0, 0, 1], 732: [0, 0.75, 0, 0, 1], 770: [0, 0.75, 0, 0, 1], 771: [0, 0.75, 0, 0, 1], 8719: [0.55001, 1.05, 0, 0, 1.27778], 8720: [0.55001, 1.05, 0, 0, 1.27778], 8721: [0.55001, 1.05, 0, 0, 1.44445], 8730: [0.65002, 1.15, 0, 0, 1], 8747: [0.86225, 1.36, 0.44445, 0, 0.55556], 8748: [0.862, 1.36, 0.44445, 0, 0.55556], 8749: [0.862, 1.36, 0.44445, 0, 0.55556], 8750: [0.86225, 1.36, 0.44445, 0, 0.55556], 8896: [0.55001, 1.05, 0, 0, 1.11111], 8897: [0.55001, 1.05, 0, 0, 1.11111], 8898: [0.55001, 1.05, 0, 0, 1.11111], 8899: [0.55001, 1.05, 0, 0, 1.11111], 8968: [0.65002, 1.15, 0, 0, 0.52778], 8969: [0.65002, 1.15, 0, 0, 0.52778], 8970: [0.65002, 1.15, 0, 0, 0.52778], 8971: [0.65002, 1.15, 0, 0, 0.52778], 10216: [0.65002, 1.15, 0, 0, 0.61111], 10217: [0.65002, 1.15, 0, 0, 0.61111], 10752: [0.55001, 1.05, 0, 0, 1.51112], 10753: [0.55001, 1.05, 0, 0, 1.51112], 10754: [0.55001, 1.05, 0, 0, 1.51112], 10756: [0.55001, 1.05, 0, 0, 1.11111], 10758: [0.55001, 1.05, 0, 0, 1.11111] }, "Size3-Regular": { 40: [0.95003, 1.45, 0, 0, 0.73611], 41: [0.95003, 1.45, 0, 0, 0.73611], 47: [0.95003, 1.45, 0, 0, 1.04445], 91: [0.95003, 1.45, 0, 0, 0.52778], 92: [0.95003, 1.45, 0, 0, 1.04445], 93: [0.95003, 1.45, 0, 0, 0.52778], 123: [0.95003, 1.45, 0, 0, 0.75], 125: [0.95003, 1.45, 0, 0, 0.75], 710: [0, 0.75, 0, 0, 1.44445], 732: [0, 0.75, 0, 0, 1.44445], 770: [0, 0.75, 0, 0, 1.44445], 771: [0, 0.75, 0, 0, 1.44445], 8730: [0.95003, 1.45, 0, 0, 1], 8968: [0.95003, 1.45, 0, 0, 0.58334], 8969: [0.95003, 1.45, 0, 0, 0.58334], 8970: [0.95003, 1.45, 0, 0, 0.58334], 8971: [0.95003, 1.45, 0, 0, 0.58334], 10216: [0.95003, 1.45, 0, 0, 0.75], 10217: [0.95003, 1.45, 0, 0, 0.75] }, "Size4-Regular": { 40: [1.25003, 1.75, 0, 0, 0.79167], 41: [1.25003, 1.75, 0, 0, 0.79167], 47: [1.25003, 1.75, 0, 0, 1.27778], 91: [1.25003, 1.75, 0, 0, 0.58334], 92: [1.25003, 1.75, 0, 0, 1.27778], 93: [1.25003, 1.75, 0, 0, 0.58334], 123: [1.25003, 1.75, 0, 0, 0.80556], 125: [1.25003, 1.75, 0, 0, 0.80556], 710: [0, 0.825, 0, 0, 1.8889], 732: [0, 0.825, 0, 0, 1.8889], 770: [0, 0.825, 0, 0, 1.8889], 771: [0, 0.825, 0, 0, 1.8889], 8730: [1.25003, 1.75, 0, 0, 1], 8968: [1.25003, 1.75, 0, 0, 0.63889], 8969: [1.25003, 1.75, 0, 0, 0.63889], 8970: [1.25003, 1.75, 0, 0, 0.63889], 8971: [1.25003, 1.75, 0, 0, 0.63889], 9115: [0.64502, 1.155, 0, 0, 0.875], 9116: [1e-5, 0.6, 0, 0, 0.875], 9117: [0.64502, 1.155, 0, 0, 0.875], 9118: [0.64502, 1.155, 0, 0, 0.875], 9119: [1e-5, 0.6, 0, 0, 0.875], 9120: [0.64502, 1.155, 0, 0, 0.875], 9121: [0.64502, 1.155, 0, 0, 0.66667], 9122: [-99e-5, 0.601, 0, 0, 0.66667], 9123: [0.64502, 1.155, 0, 0, 0.66667], 9124: [0.64502, 1.155, 0, 0, 0.66667], 9125: [-99e-5, 0.601, 0, 0, 0.66667], 9126: [0.64502, 1.155, 0, 0, 0.66667], 9127: [1e-5, 0.9, 0, 0, 0.88889], 9128: [0.65002, 1.15, 0, 0, 0.88889], 9129: [0.90001, 0, 0, 0, 0.88889], 9130: [0, 0.3, 0, 0, 0.88889], 9131: [1e-5, 0.9, 0, 0, 0.88889], 9132: [0.65002, 1.15, 0, 0, 0.88889], 9133: [0.90001, 0, 0, 0, 0.88889], 9143: [0.88502, 0.915, 0, 0, 1.05556], 10216: [1.25003, 1.75, 0, 0, 0.80556], 10217: [1.25003, 1.75, 0, 0, 0.80556], 57344: [-499e-5, 0.605, 0, 0, 1.05556], 57345: [-499e-5, 0.605, 0, 0, 1.05556], 57680: [0, 0.12, 0, 0, 0.45], 57681: [0, 0.12, 0, 0, 0.45], 57682: [0, 0.12, 0, 0, 0.45], 57683: [0, 0.12, 0, 0, 0.45] }, "Typewriter-Regular": { 32: [0, 0, 0, 0, 0.525], 33: [0, 0.61111, 0, 0, 0.525], 34: [0, 0.61111, 0, 0, 0.525], 35: [0, 0.61111, 0, 0, 0.525], 36: [0.08333, 0.69444, 0, 0, 0.525], 37: [0.08333, 0.69444, 0, 0, 0.525], 38: [0, 0.61111, 0, 0, 0.525], 39: [0, 0.61111, 0, 0, 0.525], 40: [0.08333, 0.69444, 0, 0, 0.525], 41: [0.08333, 0.69444, 0, 0, 0.525], 42: [0, 0.52083, 0, 0, 0.525], 43: [-0.08056, 0.53055, 0, 0, 0.525], 44: [0.13889, 0.125, 0, 0, 0.525], 45: [-0.08056, 0.53055, 0, 0, 0.525], 46: [0, 0.125, 0, 0, 0.525], 47: [0.08333, 0.69444, 0, 0, 0.525], 48: [0, 0.61111, 0, 0, 0.525], 49: [0, 0.61111, 0, 0, 0.525], 50: [0, 0.61111, 0, 0, 0.525], 51: [0, 0.61111, 0, 0, 0.525], 52: [0, 0.61111, 0, 0, 0.525], 53: [0, 0.61111, 0, 0, 0.525], 54: [0, 0.61111, 0, 0, 0.525], 55: [0, 0.61111, 0, 0, 0.525], 56: [0, 0.61111, 0, 0, 0.525], 57: [0, 0.61111, 0, 0, 0.525], 58: [0, 0.43056, 0, 0, 0.525], 59: [0.13889, 0.43056, 0, 0, 0.525], 60: [-0.05556, 0.55556, 0, 0, 0.525], 61: [-0.19549, 0.41562, 0, 0, 0.525], 62: [-0.05556, 0.55556, 0, 0, 0.525], 63: [0, 0.61111, 0, 0, 0.525], 64: [0, 0.61111, 0, 0, 0.525], 65: [0, 0.61111, 0, 0, 0.525], 66: [0, 0.61111, 0, 0, 0.525], 67: [0, 0.61111, 0, 0, 0.525], 68: [0, 0.61111, 0, 0, 0.525], 69: [0, 0.61111, 0, 0, 0.525], 70: [0, 0.61111, 0, 0, 0.525], 71: [0, 0.61111, 0, 0, 0.525], 72: [0, 0.61111, 0, 0, 0.525], 73: [0, 0.61111, 0, 0, 0.525], 74: [0, 0.61111, 0, 0, 0.525], 75: [0, 0.61111, 0, 0, 0.525], 76: [0, 0.61111, 0, 0, 0.525], 77: [0, 0.61111, 0, 0, 0.525], 78: [0, 0.61111, 0, 0, 0.525], 79: [0, 0.61111, 0, 0, 0.525], 80: [0, 0.61111, 0, 0, 0.525], 81: [0.13889, 0.61111, 0, 0, 0.525], 82: [0, 0.61111, 0, 0, 0.525], 83: [0, 0.61111, 0, 0, 0.525], 84: [0, 0.61111, 0, 0, 0.525], 85: [0, 0.61111, 0, 0, 0.525], 86: [0, 0.61111, 0, 0, 0.525], 87: [0, 0.61111, 0, 0, 0.525], 88: [0, 0.61111, 0, 0, 0.525], 89: [0, 0.61111, 0, 0, 0.525], 90: [0, 0.61111, 0, 0, 0.525], 91: [0.08333, 0.69444, 0, 0, 0.525], 92: [0.08333, 0.69444, 0, 0, 0.525], 93: [0.08333, 0.69444, 0, 0, 0.525], 94: [0, 0.61111, 0, 0, 0.525], 95: [0.09514, 0, 0, 0, 0.525], 96: [0, 0.61111, 0, 0, 0.525], 97: [0, 0.43056, 0, 0, 0.525], 98: [0, 0.61111, 0, 0, 0.525], 99: [0, 0.43056, 0, 0, 0.525], 100: [0, 0.61111, 0, 0, 0.525], 101: [0, 0.43056, 0, 0, 0.525], 102: [0, 0.61111, 0, 0, 0.525], 103: [0.22222, 0.43056, 0, 0, 0.525], 104: [0, 0.61111, 0, 0, 0.525], 105: [0, 0.61111, 0, 0, 0.525], 106: [0.22222, 0.61111, 0, 0, 0.525], 107: [0, 0.61111, 0, 0, 0.525], 108: [0, 0.61111, 0, 0, 0.525], 109: [0, 0.43056, 0, 0, 0.525], 110: [0, 0.43056, 0, 0, 0.525], 111: [0, 0.43056, 0, 0, 0.525], 112: [0.22222, 0.43056, 0, 0, 0.525], 113: [0.22222, 0.43056, 0, 0, 0.525], 114: [0, 0.43056, 0, 0, 0.525], 115: [0, 0.43056, 0, 0, 0.525], 116: [0, 0.55358, 0, 0, 0.525], 117: [0, 0.43056, 0, 0, 0.525], 118: [0, 0.43056, 0, 0, 0.525], 119: [0, 0.43056, 0, 0, 0.525], 120: [0, 0.43056, 0, 0, 0.525], 121: [0.22222, 0.43056, 0, 0, 0.525], 122: [0, 0.43056, 0, 0, 0.525], 123: [0.08333, 0.69444, 0, 0, 0.525], 124: [0.08333, 0.69444, 0, 0, 0.525], 125: [0.08333, 0.69444, 0, 0, 0.525], 126: [0, 0.61111, 0, 0, 0.525], 127: [0, 0.61111, 0, 0, 0.525], 160: [0, 0, 0, 0, 0.525], 176: [0, 0.61111, 0, 0, 0.525], 184: [0.19445, 0, 0, 0, 0.525], 305: [0, 0.43056, 0, 0, 0.525], 567: [0.22222, 0.43056, 0, 0, 0.525], 711: [0, 0.56597, 0, 0, 0.525], 713: [0, 0.56555, 0, 0, 0.525], 714: [0, 0.61111, 0, 0, 0.525], 715: [0, 0.61111, 0, 0, 0.525], 728: [0, 0.61111, 0, 0, 0.525], 730: [0, 0.61111, 0, 0, 0.525], 770: [0, 0.61111, 0, 0, 0.525], 771: [0, 0.61111, 0, 0, 0.525], 776: [0, 0.61111, 0, 0, 0.525], 915: [0, 0.61111, 0, 0, 0.525], 916: [0, 0.61111, 0, 0, 0.525], 920: [0, 0.61111, 0, 0, 0.525], 923: [0, 0.61111, 0, 0, 0.525], 926: [0, 0.61111, 0, 0, 0.525], 928: [0, 0.61111, 0, 0, 0.525], 931: [0, 0.61111, 0, 0, 0.525], 933: [0, 0.61111, 0, 0, 0.525], 934: [0, 0.61111, 0, 0, 0.525], 936: [0, 0.61111, 0, 0, 0.525], 937: [0, 0.61111, 0, 0, 0.525], 8216: [0, 0.61111, 0, 0, 0.525], 8217: [0, 0.61111, 0, 0, 0.525], 8242: [0, 0.61111, 0, 0, 0.525], 9251: [0.11111, 0.21944, 0, 0, 0.525] } }, V = { slant: [0.25, 0.25, 0.25], space: [0, 0, 0], stretch: [0, 0, 0], shrink: [0, 0, 0], xHeight: [0.431, 0.431, 0.431], quad: [1, 1.171, 1.472], extraSpace: [0, 0, 0], num1: [0.677, 0.732, 0.925], num2: [0.394, 0.384, 0.387], num3: [0.444, 0.471, 0.504], denom1: [0.686, 0.752, 1.025], denom2: [0.345, 0.344, 0.532], sup1: [0.413, 0.503, 0.504], sup2: [0.363, 0.431, 0.404], sup3: [0.289, 0.286, 0.294], sub1: [0.15, 0.143, 0.2], sub2: [0.247, 0.286, 0.4], supDrop: [0.386, 0.353, 0.494], subDrop: [0.05, 0.071, 0.1], delim1: [2.39, 1.7, 1.98], delim2: [1.01, 1.157, 1.42], axisHeight: [0.25, 0.25, 0.25], defaultRuleThickness: [0.04, 0.049, 0.049], bigOpSpacing1: [0.111, 0.111, 0.111], bigOpSpacing2: [0.166, 0.166, 0.166], bigOpSpacing3: [0.2, 0.2, 0.2], bigOpSpacing4: [0.6, 0.611, 0.611], bigOpSpacing5: [0.1, 0.143, 0.143], sqrtRuleThickness: [0.04, 0.04, 0.04], ptPerEm: [10, 10, 10], doubleRuleSep: [0.2, 0.2, 0.2], arrayRuleWidth: [0.04, 0.04, 0.04], fboxsep: [0.3, 0.3, 0.3], fboxrule: [0.04, 0.04, 0.04] }, U = { "Å": "A", "Ç": "C", "Ð": "D", "Þ": "o", "å": "a", "ç": "c", "ð": "d", "þ": "o", "А": "A", "Б": "B", "В": "B", "Г": "F", "Д": "A", "Е": "E", "Ж": "K", "З": "3", "И": "N", "Й": "N", "К": "K", "Л": "N", "М": "M", "Н": "H", "О": "O", "П": "N", "Р": "P", "С": "C", "Т": "T", "У": "y", "Ф": "O", "Х": "X", "Ц": "U", "Ч": "h", "Ш": "W", "Щ": "W", "Ъ": "B", "Ы": "X", "Ь": "B", "Э": "3", "Ю": "X", "Я": "R", "а": "a", "б": "b", "в": "a", "г": "r", "д": "y", "е": "e", "ж": "m", "з": "e", "и": "n", "й": "n", "к": "n", "л": "n", "м": "m", "н": "n", "о": "o", "п": "n", "р": "p", "с": "c", "т": "o", "у": "y", "ф": "b", "х": "x", "ц": "n", "ч": "n", "ш": "w", "щ": "w", "ъ": "a", "ы": "m", "ь": "a", "э": "e", "ю": "m", "я": "r" };
        function G(t2, e2, r2) {
          if (!F[e2]) throw new Error("Font metrics not found for font: " + e2 + ".");
          var a2 = t2.charCodeAt(0), n2 = F[e2][a2];
          if (!n2 && t2[0] in U && (a2 = U[t2[0]].charCodeAt(0), n2 = F[e2][a2]), n2 || "text" !== r2 || M(a2) && (n2 = F[e2][77]), n2) return { depth: n2[0], height: n2[1], italic: n2[2], skew: n2[3], width: n2[4] };
        }
        var Y = {};
        var W = { bin: 1, close: 1, inner: 1, open: 1, punct: 1, rel: 1 }, X = { "accent-token": 1, mathord: 1, "op-token": 1, spacing: 1, textord: 1 }, _ = { math: {}, text: {} }, j = _;
        function $(t2, e2, r2, a2, n2, i2) {
          _[t2][n2] = { font: e2, group: r2, replace: a2 }, i2 && a2 && (_[t2][a2] = _[t2][n2]);
        }
        var Z = "main", K = "ams", J = "bin", Q = "mathord", tt = "op-token", et = "rel";
        $("math", Z, et, "≡", "\\equiv", true), $("math", Z, et, "≺", "\\prec", true), $("math", Z, et, "≻", "\\succ", true), $("math", Z, et, "∼", "\\sim", true), $("math", Z, et, "⊥", "\\perp"), $("math", Z, et, "⪯", "\\preceq", true), $("math", Z, et, "⪰", "\\succeq", true), $("math", Z, et, "≃", "\\simeq", true), $("math", Z, et, "∣", "\\mid", true), $("math", Z, et, "≪", "\\ll", true), $("math", Z, et, "≫", "\\gg", true), $("math", Z, et, "≍", "\\asymp", true), $("math", Z, et, "∥", "\\parallel"), $("math", Z, et, "⋈", "\\bowtie", true), $("math", Z, et, "⌣", "\\smile", true), $("math", Z, et, "⊑", "\\sqsubseteq", true), $("math", Z, et, "⊒", "\\sqsupseteq", true), $("math", Z, et, "≐", "\\doteq", true), $("math", Z, et, "⌢", "\\frown", true), $("math", Z, et, "∋", "\\ni", true), $("math", Z, et, "∝", "\\propto", true), $("math", Z, et, "⊢", "\\vdash", true), $("math", Z, et, "⊣", "\\dashv", true), $("math", Z, et, "∋", "\\owns"), $("math", Z, "punct", ".", "\\ldotp"), $("math", Z, "punct", "⋅", "\\cdotp"), $("math", Z, "textord", "#", "\\#"), $("text", Z, "textord", "#", "\\#"), $("math", Z, "textord", "&", "\\&"), $("text", Z, "textord", "&", "\\&"), $("math", Z, "textord", "ℵ", "\\aleph", true), $("math", Z, "textord", "∀", "\\forall", true), $("math", Z, "textord", "ℏ", "\\hbar", true), $("math", Z, "textord", "∃", "\\exists", true), $("math", Z, "textord", "∇", "\\nabla", true), $("math", Z, "textord", "♭", "\\flat", true), $("math", Z, "textord", "ℓ", "\\ell", true), $("math", Z, "textord", "♮", "\\natural", true), $("math", Z, "textord", "♣", "\\clubsuit", true), $("math", Z, "textord", "℘", "\\wp", true), $("math", Z, "textord", "♯", "\\sharp", true), $("math", Z, "textord", "♢", "\\diamondsuit", true), $("math", Z, "textord", "ℜ", "\\Re", true), $("math", Z, "textord", "♡", "\\heartsuit", true), $("math", Z, "textord", "ℑ", "\\Im", true), $("math", Z, "textord", "♠", "\\spadesuit", true), $("text", Z, "textord", "§", "\\S", true), $("text", Z, "textord", "¶", "\\P", true), $("math", Z, "textord", "†", "\\dag"), $("text", Z, "textord", "†", "\\dag"), $("text", Z, "textord", "†", "\\textdagger"), $("math", Z, "textord", "‡", "\\ddag"), $("text", Z, "textord", "‡", "\\ddag"), $("text", Z, "textord", "‡", "\\textdaggerdbl"), $("math", Z, "close", "⎱", "\\rmoustache", true), $("math", Z, "open", "⎰", "\\lmoustache", true), $("math", Z, "close", "⟯", "\\rgroup", true), $("math", Z, "open", "⟮", "\\lgroup", true), $("math", Z, J, "∓", "\\mp", true), $("math", Z, J, "⊖", "\\ominus", true), $("math", Z, J, "⊎", "\\uplus", true), $("math", Z, J, "⊓", "\\sqcap", true), $("math", Z, J, "∗", "\\ast"), $("math", Z, J, "⊔", "\\sqcup", true), $("math", Z, J, "◯", "\\bigcirc"), $("math", Z, J, "∙", "\\bullet"), $("math", Z, J, "‡", "\\ddagger"), $("math", Z, J, "≀", "\\wr", true), $("math", Z, J, "⨿", "\\amalg"), $("math", Z, J, "&", "\\And"), $("math", Z, et, "⟵", "\\longleftarrow", true), $("math", Z, et, "⇐", "\\Leftarrow", true), $("math", Z, et, "⟸", "\\Longleftarrow", true), $("math", Z, et, "⟶", "\\longrightarrow", true), $("math", Z, et, "⇒", "\\Rightarrow", true), $("math", Z, et, "⟹", "\\Longrightarrow", true), $("math", Z, et, "↔", "\\leftrightarrow", true), $("math", Z, et, "⟷", "\\longleftrightarrow", true), $("math", Z, et, "⇔", "\\Leftrightarrow", true), $("math", Z, et, "⟺", "\\Longleftrightarrow", true), $("math", Z, et, "↦", "\\mapsto", true), $("math", Z, et, "⟼", "\\longmapsto", true), $("math", Z, et, "↗", "\\nearrow", true), $("math", Z, et, "↩", "\\hookleftarrow", true), $("math", Z, et, "↪", "\\hookrightarrow", true), $("math", Z, et, "↘", "\\searrow", true), $("math", Z, et, "↼", "\\leftharpoonup", true), $("math", Z, et, "⇀", "\\rightharpoonup", true), $("math", Z, et, "↙", "\\swarrow", true), $("math", Z, et, "↽", "\\leftharpoondown", true), $("math", Z, et, "⇁", "\\rightharpoondown", true), $("math", Z, et, "↖", "\\nwarrow", true), $("math", Z, et, "⇌", "\\rightleftharpoons", true), $("math", K, et, "≮", "\\nless", true), $("math", K, et, "", "\\@nleqslant"), $("math", K, et, "", "\\@nleqq"), $("math", K, et, "⪇", "\\lneq", true), $("math", K, et, "≨", "\\lneqq", true), $("math", K, et, "", "\\@lvertneqq"), $("math", K, et, "⋦", "\\lnsim", true), $("math", K, et, "⪉", "\\lnapprox", true), $("math", K, et, "⊀", "\\nprec", true), $("math", K, et, "⋠", "\\npreceq", true), $("math", K, et, "⋨", "\\precnsim", true), $("math", K, et, "⪹", "\\precnapprox", true), $("math", K, et, "≁", "\\nsim", true), $("math", K, et, "", "\\@nshortmid"), $("math", K, et, "∤", "\\nmid", true), $("math", K, et, "⊬", "\\nvdash", true), $("math", K, et, "⊭", "\\nvDash", true), $("math", K, et, "⋪", "\\ntriangleleft"), $("math", K, et, "⋬", "\\ntrianglelefteq", true), $("math", K, et, "⊊", "\\subsetneq", true), $("math", K, et, "", "\\@varsubsetneq"), $("math", K, et, "⫋", "\\subsetneqq", true), $("math", K, et, "", "\\@varsubsetneqq"), $("math", K, et, "≯", "\\ngtr", true), $("math", K, et, "", "\\@ngeqslant"), $("math", K, et, "", "\\@ngeqq"), $("math", K, et, "⪈", "\\gneq", true), $("math", K, et, "≩", "\\gneqq", true), $("math", K, et, "", "\\@gvertneqq"), $("math", K, et, "⋧", "\\gnsim", true), $("math", K, et, "⪊", "\\gnapprox", true), $("math", K, et, "⊁", "\\nsucc", true), $("math", K, et, "⋡", "\\nsucceq", true), $("math", K, et, "⋩", "\\succnsim", true), $("math", K, et, "⪺", "\\succnapprox", true), $("math", K, et, "≆", "\\ncong", true), $("math", K, et, "", "\\@nshortparallel"), $("math", K, et, "∦", "\\nparallel", true), $("math", K, et, "⊯", "\\nVDash", true), $("math", K, et, "⋫", "\\ntriangleright"), $("math", K, et, "⋭", "\\ntrianglerighteq", true), $("math", K, et, "", "\\@nsupseteqq"), $("math", K, et, "⊋", "\\supsetneq", true), $("math", K, et, "", "\\@varsupsetneq"), $("math", K, et, "⫌", "\\supsetneqq", true), $("math", K, et, "", "\\@varsupsetneqq"), $("math", K, et, "⊮", "\\nVdash", true), $("math", K, et, "⪵", "\\precneqq", true), $("math", K, et, "⪶", "\\succneqq", true), $("math", K, et, "", "\\@nsubseteqq"), $("math", K, J, "⊴", "\\unlhd"), $("math", K, J, "⊵", "\\unrhd"), $("math", K, et, "↚", "\\nleftarrow", true), $("math", K, et, "↛", "\\nrightarrow", true), $("math", K, et, "⇍", "\\nLeftarrow", true), $("math", K, et, "⇏", "\\nRightarrow", true), $("math", K, et, "↮", "\\nleftrightarrow", true), $("math", K, et, "⇎", "\\nLeftrightarrow", true), $("math", K, et, "△", "\\vartriangle"), $("math", K, "textord", "ℏ", "\\hslash"), $("math", K, "textord", "▽", "\\triangledown"), $("math", K, "textord", "◊", "\\lozenge"), $("math", K, "textord", "Ⓢ", "\\circledS"), $("math", K, "textord", "®", "\\circledR"), $("text", K, "textord", "®", "\\circledR"), $("math", K, "textord", "∡", "\\measuredangle", true), $("math", K, "textord", "∄", "\\nexists"), $("math", K, "textord", "℧", "\\mho"), $("math", K, "textord", "Ⅎ", "\\Finv", true), $("math", K, "textord", "⅁", "\\Game", true), $("math", K, "textord", "‵", "\\backprime"), $("math", K, "textord", "▲", "\\blacktriangle"), $("math", K, "textord", "▼", "\\blacktriangledown"), $("math", K, "textord", "■", "\\blacksquare"), $("math", K, "textord", "⧫", "\\blacklozenge"), $("math", K, "textord", "★", "\\bigstar"), $("math", K, "textord", "∢", "\\sphericalangle", true), $("math", K, "textord", "∁", "\\complement", true), $("math", K, "textord", "ð", "\\eth", true), $("math", K, "textord", "╱", "\\diagup"), $("math", K, "textord", "╲", "\\diagdown"), $("math", K, "textord", "□", "\\square"), $("math", K, "textord", "□", "\\Box"), $("math", K, "textord", "◊", "\\Diamond"), $("math", K, "textord", "¥", "\\yen", true), $("text", K, "textord", "¥", "\\yen", true), $("math", K, "textord", "✓", "\\checkmark", true), $("text", K, "textord", "✓", "\\checkmark"), $("math", K, "textord", "ℶ", "\\beth", true), $("math", K, "textord", "ℸ", "\\daleth", true), $("math", K, "textord", "ℷ", "\\gimel", true), $("math", K, "textord", "ϝ", "\\digamma", true), $("math", K, "textord", "ϰ", "\\varkappa"), $("math", K, "open", "┌", "\\ulcorner", true), $("math", K, "close", "┐", "\\urcorner", true), $("math", K, "open", "└", "\\llcorner", true), $("math", K, "close", "┘", "\\lrcorner", true), $("math", K, et, "≦", "\\leqq", true), $("math", K, et, "⩽", "\\leqslant", true), $("math", K, et, "⪕", "\\eqslantless", true), $("math", K, et, "≲", "\\lesssim", true), $("math", K, et, "⪅", "\\lessapprox", true), $("math", K, et, "≊", "\\approxeq", true), $("math", K, J, "⋖", "\\lessdot"), $("math", K, et, "⋘", "\\lll", true), $("math", K, et, "≶", "\\lessgtr", true), $("math", K, et, "⋚", "\\lesseqgtr", true), $("math", K, et, "⪋", "\\lesseqqgtr", true), $("math", K, et, "≑", "\\doteqdot"), $("math", K, et, "≓", "\\risingdotseq", true), $("math", K, et, "≒", "\\fallingdotseq", true), $("math", K, et, "∽", "\\backsim", true), $("math", K, et, "⋍", "\\backsimeq", true), $("math", K, et, "⫅", "\\subseteqq", true), $("math", K, et, "⋐", "\\Subset", true), $("math", K, et, "⊏", "\\sqsubset", true), $("math", K, et, "≼", "\\preccurlyeq", true), $("math", K, et, "⋞", "\\curlyeqprec", true), $("math", K, et, "≾", "\\precsim", true), $("math", K, et, "⪷", "\\precapprox", true), $("math", K, et, "⊲", "\\vartriangleleft"), $("math", K, et, "⊴", "\\trianglelefteq"), $("math", K, et, "⊨", "\\vDash", true), $("math", K, et, "⊪", "\\Vvdash", true), $("math", K, et, "⌣", "\\smallsmile"), $("math", K, et, "⌢", "\\smallfrown"), $("math", K, et, "≏", "\\bumpeq", true), $("math", K, et, "≎", "\\Bumpeq", true), $("math", K, et, "≧", "\\geqq", true), $("math", K, et, "⩾", "\\geqslant", true), $("math", K, et, "⪖", "\\eqslantgtr", true), $("math", K, et, "≳", "\\gtrsim", true), $("math", K, et, "⪆", "\\gtrapprox", true), $("math", K, J, "⋗", "\\gtrdot"), $("math", K, et, "⋙", "\\ggg", true), $("math", K, et, "≷", "\\gtrless", true), $("math", K, et, "⋛", "\\gtreqless", true), $("math", K, et, "⪌", "\\gtreqqless", true), $("math", K, et, "≖", "\\eqcirc", true), $("math", K, et, "≗", "\\circeq", true), $("math", K, et, "≜", "\\triangleq", true), $("math", K, et, "∼", "\\thicksim"), $("math", K, et, "≈", "\\thickapprox"), $("math", K, et, "⫆", "\\supseteqq", true), $("math", K, et, "⋑", "\\Supset", true), $("math", K, et, "⊐", "\\sqsupset", true), $("math", K, et, "≽", "\\succcurlyeq", true), $("math", K, et, "⋟", "\\curlyeqsucc", true), $("math", K, et, "≿", "\\succsim", true), $("math", K, et, "⪸", "\\succapprox", true), $("math", K, et, "⊳", "\\vartriangleright"), $("math", K, et, "⊵", "\\trianglerighteq"), $("math", K, et, "⊩", "\\Vdash", true), $("math", K, et, "∣", "\\shortmid"), $("math", K, et, "∥", "\\shortparallel"), $("math", K, et, "≬", "\\between", true), $("math", K, et, "⋔", "\\pitchfork", true), $("math", K, et, "∝", "\\varpropto"), $("math", K, et, "◀", "\\blacktriangleleft"), $("math", K, et, "∴", "\\therefore", true), $("math", K, et, "∍", "\\backepsilon"), $("math", K, et, "▶", "\\blacktriangleright"), $("math", K, et, "∵", "\\because", true), $("math", K, et, "⋘", "\\llless"), $("math", K, et, "⋙", "\\gggtr"), $("math", K, J, "⊲", "\\lhd"), $("math", K, J, "⊳", "\\rhd"), $("math", K, et, "≂", "\\eqsim", true), $("math", Z, et, "⋈", "\\Join"), $("math", K, et, "≑", "\\Doteq", true), $("math", K, J, "∔", "\\dotplus", true), $("math", K, J, "∖", "\\smallsetminus"), $("math", K, J, "⋒", "\\Cap", true), $("math", K, J, "⋓", "\\Cup", true), $("math", K, J, "⩞", "\\doublebarwedge", true), $("math", K, J, "⊟", "\\boxminus", true), $("math", K, J, "⊞", "\\boxplus", true), $("math", K, J, "⋇", "\\divideontimes", true), $("math", K, J, "⋉", "\\ltimes", true), $("math", K, J, "⋊", "\\rtimes", true), $("math", K, J, "⋋", "\\leftthreetimes", true), $("math", K, J, "⋌", "\\rightthreetimes", true), $("math", K, J, "⋏", "\\curlywedge", true), $("math", K, J, "⋎", "\\curlyvee", true), $("math", K, J, "⊝", "\\circleddash", true), $("math", K, J, "⊛", "\\circledast", true), $("math", K, J, "⋅", "\\centerdot"), $("math", K, J, "⊺", "\\intercal", true), $("math", K, J, "⋒", "\\doublecap"), $("math", K, J, "⋓", "\\doublecup"), $("math", K, J, "⊠", "\\boxtimes", true), $("math", K, et, "⇢", "\\dashrightarrow", true), $("math", K, et, "⇠", "\\dashleftarrow", true), $("math", K, et, "⇇", "\\leftleftarrows", true), $("math", K, et, "⇆", "\\leftrightarrows", true), $("math", K, et, "⇚", "\\Lleftarrow", true), $("math", K, et, "↞", "\\twoheadleftarrow", true), $("math", K, et, "↢", "\\leftarrowtail", true), $("math", K, et, "↫", "\\looparrowleft", true), $("math", K, et, "⇋", "\\leftrightharpoons", true), $("math", K, et, "↶", "\\curvearrowleft", true), $("math", K, et, "↺", "\\circlearrowleft", true), $("math", K, et, "↰", "\\Lsh", true), $("math", K, et, "⇈", "\\upuparrows", true), $("math", K, et, "↿", "\\upharpoonleft", true), $("math", K, et, "⇃", "\\downharpoonleft", true), $("math", K, et, "⊸", "\\multimap", true), $("math", K, et, "↭", "\\leftrightsquigarrow", true), $("math", K, et, "⇉", "\\rightrightarrows", true), $("math", K, et, "⇄", "\\rightleftarrows", true), $("math", K, et, "↠", "\\twoheadrightarrow", true), $("math", K, et, "↣", "\\rightarrowtail", true), $("math", K, et, "↬", "\\looparrowright", true), $("math", K, et, "↷", "\\curvearrowright", true), $("math", K, et, "↻", "\\circlearrowright", true), $("math", K, et, "↱", "\\Rsh", true), $("math", K, et, "⇊", "\\downdownarrows", true), $("math", K, et, "↾", "\\upharpoonright", true), $("math", K, et, "⇂", "\\downharpoonright", true), $("math", K, et, "⇝", "\\rightsquigarrow", true), $("math", K, et, "⇝", "\\leadsto"), $("math", K, et, "⇛", "\\Rrightarrow", true), $("math", K, et, "↾", "\\restriction"), $("math", Z, "textord", "‘", "`"), $("math", Z, "textord", "$", "\\$"), $("text", Z, "textord", "$", "\\$"), $("text", Z, "textord", "$", "\\textdollar"), $("math", Z, "textord", "%", "\\%"), $("text", Z, "textord", "%", "\\%"), $("math", Z, "textord", "_", "\\_"), $("text", Z, "textord", "_", "\\_"), $("text", Z, "textord", "_", "\\textunderscore"), $("math", Z, "textord", "∠", "\\angle", true), $("math", Z, "textord", "∞", "\\infty", true), $("math", Z, "textord", "′", "\\prime"), $("math", Z, "textord", "△", "\\triangle"), $("math", Z, "textord", "Γ", "\\Gamma", true), $("math", Z, "textord", "Δ", "\\Delta", true), $("math", Z, "textord", "Θ", "\\Theta", true), $("math", Z, "textord", "Λ", "\\Lambda", true), $("math", Z, "textord", "Ξ", "\\Xi", true), $("math", Z, "textord", "Π", "\\Pi", true), $("math", Z, "textord", "Σ", "\\Sigma", true), $("math", Z, "textord", "Υ", "\\Upsilon", true), $("math", Z, "textord", "Φ", "\\Phi", true), $("math", Z, "textord", "Ψ", "\\Psi", true), $("math", Z, "textord", "Ω", "\\Omega", true), $("math", Z, "textord", "A", "Α"), $("math", Z, "textord", "B", "Β"), $("math", Z, "textord", "E", "Ε"), $("math", Z, "textord", "Z", "Ζ"), $("math", Z, "textord", "H", "Η"), $("math", Z, "textord", "I", "Ι"), $("math", Z, "textord", "K", "Κ"), $("math", Z, "textord", "M", "Μ"), $("math", Z, "textord", "N", "Ν"), $("math", Z, "textord", "O", "Ο"), $("math", Z, "textord", "P", "Ρ"), $("math", Z, "textord", "T", "Τ"), $("math", Z, "textord", "X", "Χ"), $("math", Z, "textord", "¬", "\\neg", true), $("math", Z, "textord", "¬", "\\lnot"), $("math", Z, "textord", "⊤", "\\top"), $("math", Z, "textord", "⊥", "\\bot"), $("math", Z, "textord", "∅", "\\emptyset"), $("math", K, "textord", "∅", "\\varnothing"), $("math", Z, Q, "α", "\\alpha", true), $("math", Z, Q, "β", "\\beta", true), $("math", Z, Q, "γ", "\\gamma", true), $("math", Z, Q, "δ", "\\delta", true), $("math", Z, Q, "ϵ", "\\epsilon", true), $("math", Z, Q, "ζ", "\\zeta", true), $("math", Z, Q, "η", "\\eta", true), $("math", Z, Q, "θ", "\\theta", true), $("math", Z, Q, "ι", "\\iota", true), $("math", Z, Q, "κ", "\\kappa", true), $("math", Z, Q, "λ", "\\lambda", true), $("math", Z, Q, "μ", "\\mu", true), $("math", Z, Q, "ν", "\\nu", true), $("math", Z, Q, "ξ", "\\xi", true), $("math", Z, Q, "ο", "\\omicron", true), $("math", Z, Q, "π", "\\pi", true), $("math", Z, Q, "ρ", "\\rho", true), $("math", Z, Q, "σ", "\\sigma", true), $("math", Z, Q, "τ", "\\tau", true), $("math", Z, Q, "υ", "\\upsilon", true), $("math", Z, Q, "ϕ", "\\phi", true), $("math", Z, Q, "χ", "\\chi", true), $("math", Z, Q, "ψ", "\\psi", true), $("math", Z, Q, "ω", "\\omega", true), $("math", Z, Q, "ε", "\\varepsilon", true), $("math", Z, Q, "ϑ", "\\vartheta", true), $("math", Z, Q, "ϖ", "\\varpi", true), $("math", Z, Q, "ϱ", "\\varrho", true), $("math", Z, Q, "ς", "\\varsigma", true), $("math", Z, Q, "φ", "\\varphi", true), $("math", Z, J, "∗", "*"), $("math", Z, J, "+", "+"), $("math", Z, J, "−", "-"), $("math", Z, J, "⋅", "\\cdot", true), $("math", Z, J, "∘", "\\circ"), $("math", Z, J, "÷", "\\div", true), $("math", Z, J, "±", "\\pm", true), $("math", Z, J, "×", "\\times", true), $("math", Z, J, "∩", "\\cap", true), $("math", Z, J, "∪", "\\cup", true), $("math", Z, J, "∖", "\\setminus"), $("math", Z, J, "∧", "\\land"), $("math", Z, J, "∨", "\\lor"), $("math", Z, J, "∧", "\\wedge", true), $("math", Z, J, "∨", "\\vee", true), $("math", Z, "textord", "√", "\\surd"), $("math", Z, "open", "(", "("), $("math", Z, "open", "[", "["), $("math", Z, "open", "⟨", "\\langle", true), $("math", Z, "open", "∣", "\\lvert"), $("math", Z, "open", "∥", "\\lVert"), $("math", Z, "close", ")", ")"), $("math", Z, "close", "]", "]"), $("math", Z, "close", "?", "?"), $("math", Z, "close", "!", "!"), $("math", Z, "close", "⟩", "\\rangle", true), $("math", Z, "close", "∣", "\\rvert"), $("math", Z, "close", "∥", "\\rVert"), $("math", Z, et, "=", "="), $("math", Z, et, "<", "<"), $("math", Z, et, ">", ">"), $("math", Z, et, ":", ":"), $("math", Z, et, "≈", "\\approx", true), $("math", Z, et, "≅", "\\cong", true), $("math", Z, et, "≥", "\\ge"), $("math", Z, et, "≥", "\\geq", true), $("math", Z, et, "←", "\\gets"), $("math", Z, et, ">", "\\gt"), $("math", Z, et, "∈", "\\in", true), $("math", Z, et, "", "\\@not"), $("math", Z, et, "⊂", "\\subset", true), $("math", Z, et, "⊃", "\\supset", true), $("math", Z, et, "⊆", "\\subseteq", true), $("math", Z, et, "⊇", "\\supseteq", true), $("math", K, et, "⊈", "\\nsubseteq", true), $("math", K, et, "⊉", "\\nsupseteq", true), $("math", Z, et, "⊨", "\\models"), $("math", Z, et, "←", "\\leftarrow", true), $("math", Z, et, "≤", "\\le"), $("math", Z, et, "≤", "\\leq", true), $("math", Z, et, "<", "\\lt"), $("math", Z, et, "→", "\\rightarrow", true), $("math", Z, et, "→", "\\to"), $("math", K, et, "≱", "\\ngeq", true), $("math", K, et, "≰", "\\nleq", true), $("math", Z, "spacing", " ", "\\ "), $("math", Z, "spacing", " ", "~"), $("math", Z, "spacing", " ", "\\space"), $("math", Z, "spacing", " ", "\\nobreakspace"), $("text", Z, "spacing", " ", "\\ "), $("text", Z, "spacing", " ", "~"), $("text", Z, "spacing", " ", "\\space"), $("text", Z, "spacing", " ", "\\nobreakspace"), $("math", Z, "spacing", null, "\\nobreak"), $("math", Z, "spacing", null, "\\allowbreak"), $("math", Z, "punct", ",", ","), $("math", Z, "punct", ";", ";"), $("math", K, J, "⊼", "\\barwedge", true), $("math", K, J, "⊻", "\\veebar", true), $("math", Z, J, "⊙", "\\odot", true), $("math", Z, J, "⊕", "\\oplus", true), $("math", Z, J, "⊗", "\\otimes", true), $("math", Z, "textord", "∂", "\\partial", true), $("math", Z, J, "⊘", "\\oslash", true), $("math", K, J, "⊚", "\\circledcirc", true), $("math", K, J, "⊡", "\\boxdot", true), $("math", Z, J, "△", "\\bigtriangleup"), $("math", Z, J, "▽", "\\bigtriangledown"), $("math", Z, J, "†", "\\dagger"), $("math", Z, J, "⋄", "\\diamond"), $("math", Z, J, "⋆", "\\star"), $("math", Z, J, "◃", "\\triangleleft"), $("math", Z, J, "▹", "\\triangleright"), $("math", Z, "open", "{", "\\{"), $("text", Z, "textord", "{", "\\{"), $("text", Z, "textord", "{", "\\textbraceleft"), $("math", Z, "close", "}", "\\}"), $("text", Z, "textord", "}", "\\}"), $("text", Z, "textord", "}", "\\textbraceright"), $("math", Z, "open", "{", "\\lbrace"), $("math", Z, "close", "}", "\\rbrace"), $("math", Z, "open", "[", "\\lbrack"), $("text", Z, "textord", "[", "\\lbrack"), $("math", Z, "close", "]", "\\rbrack"), $("text", Z, "textord", "]", "\\rbrack"), $("math", Z, "open", "(", "\\lparen"), $("math", Z, "close", ")", "\\rparen"), $("text", Z, "textord", "<", "\\textless"), $("text", Z, "textord", ">", "\\textgreater"), $("math", Z, "open", "⌊", "\\lfloor", true), $("math", Z, "close", "⌋", "\\rfloor", true), $("math", Z, "open", "⌈", "\\lceil", true), $("math", Z, "close", "⌉", "\\rceil", true), $("math", Z, "textord", "\\", "\\backslash"), $("math", Z, "textord", "∣", "|"), $("math", Z, "textord", "∣", "\\vert"), $("text", Z, "textord", "|", "\\textbar"), $("math", Z, "textord", "∥", "\\|"), $("math", Z, "textord", "∥", "\\Vert"), $("text", Z, "textord", "∥", "\\textbardbl"), $("text", Z, "textord", "~", "\\textasciitilde"), $("text", Z, "textord", "\\", "\\textbackslash"), $("text", Z, "textord", "^", "\\textasciicircum"), $("math", Z, et, "↑", "\\uparrow", true), $("math", Z, et, "⇑", "\\Uparrow", true), $("math", Z, et, "↓", "\\downarrow", true), $("math", Z, et, "⇓", "\\Downarrow", true), $("math", Z, et, "↕", "\\updownarrow", true), $("math", Z, et, "⇕", "\\Updownarrow", true), $("math", Z, tt, "∐", "\\coprod"), $("math", Z, tt, "⋁", "\\bigvee"), $("math", Z, tt, "⋀", "\\bigwedge"), $("math", Z, tt, "⨄", "\\biguplus"), $("math", Z, tt, "⋂", "\\bigcap"), $("math", Z, tt, "⋃", "\\bigcup"), $("math", Z, tt, "∫", "\\int"), $("math", Z, tt, "∫", "\\intop"), $("math", Z, tt, "∬", "\\iint"), $("math", Z, tt, "∭", "\\iiint"), $("math", Z, tt, "∏", "\\prod"), $("math", Z, tt, "∑", "\\sum"), $("math", Z, tt, "⨂", "\\bigotimes"), $("math", Z, tt, "⨁", "\\bigoplus"), $("math", Z, tt, "⨀", "\\bigodot"), $("math", Z, tt, "∮", "\\oint"), $("math", Z, tt, "∯", "\\oiint"), $("math", Z, tt, "∰", "\\oiiint"), $("math", Z, tt, "⨆", "\\bigsqcup"), $("math", Z, tt, "∫", "\\smallint"), $("text", Z, "inner", "…", "\\textellipsis"), $("math", Z, "inner", "…", "\\mathellipsis"), $("text", Z, "inner", "…", "\\ldots", true), $("math", Z, "inner", "…", "\\ldots", true), $("math", Z, "inner", "⋯", "\\@cdots", true), $("math", Z, "inner", "⋱", "\\ddots", true), $("math", Z, "textord", "⋮", "\\varvdots"), $("math", Z, "accent-token", "ˊ", "\\acute"), $("math", Z, "accent-token", "ˋ", "\\grave"), $("math", Z, "accent-token", "¨", "\\ddot"), $("math", Z, "accent-token", "~", "\\tilde"), $("math", Z, "accent-token", "ˉ", "\\bar"), $("math", Z, "accent-token", "˘", "\\breve"), $("math", Z, "accent-token", "ˇ", "\\check"), $("math", Z, "accent-token", "^", "\\hat"), $("math", Z, "accent-token", "⃗", "\\vec"), $("math", Z, "accent-token", "˙", "\\dot"), $("math", Z, "accent-token", "˚", "\\mathring"), $("math", Z, Q, "ı", "\\imath", true), $("math", Z, Q, "ȷ", "\\jmath", true), $("text", Z, "textord", "ı", "\\i", true), $("text", Z, "textord", "ȷ", "\\j", true), $("text", Z, "textord", "ß", "\\ss", true), $("text", Z, "textord", "æ", "\\ae", true), $("text", Z, "textord", "æ", "\\ae", true), $("text", Z, "textord", "œ", "\\oe", true), $("text", Z, "textord", "ø", "\\o", true), $("text", Z, "textord", "Æ", "\\AE", true), $("text", Z, "textord", "Œ", "\\OE", true), $("text", Z, "textord", "Ø", "\\O", true), $("text", Z, "accent-token", "ˊ", "\\'"), $("text", Z, "accent-token", "ˋ", "\\`"), $("text", Z, "accent-token", "ˆ", "\\^"), $("text", Z, "accent-token", "˜", "\\~"), $("text", Z, "accent-token", "ˉ", "\\="), $("text", Z, "accent-token", "˘", "\\u"), $("text", Z, "accent-token", "˙", "\\."), $("text", Z, "accent-token", "˚", "\\r"), $("text", Z, "accent-token", "ˇ", "\\v"), $("text", Z, "accent-token", "¨", '\\"'), $("text", Z, "accent-token", "˝", "\\H"), $("text", Z, "accent-token", "◯", "\\textcircled");
        var rt = { "--": true, "---": true, "``": true, "''": true };
        $("text", Z, "textord", "–", "--"), $("text", Z, "textord", "–", "\\textendash"), $("text", Z, "textord", "—", "---"), $("text", Z, "textord", "—", "\\textemdash"), $("text", Z, "textord", "‘", "`"), $("text", Z, "textord", "‘", "\\textquoteleft"), $("text", Z, "textord", "’", "'"), $("text", Z, "textord", "’", "\\textquoteright"), $("text", Z, "textord", "“", "``"), $("text", Z, "textord", "“", "\\textquotedblleft"), $("text", Z, "textord", "”", "''"), $("text", Z, "textord", "”", "\\textquotedblright"), $("math", Z, "textord", "°", "\\degree", true), $("text", Z, "textord", "°", "\\degree"), $("text", Z, "textord", "°", "\\textdegree", true), $("math", Z, Q, "£", "\\pounds"), $("math", Z, Q, "£", "\\mathsterling", true), $("text", Z, Q, "£", "\\pounds"), $("text", Z, Q, "£", "\\textsterling", true), $("math", K, "textord", "✠", "\\maltese"), $("text", K, "textord", "✠", "\\maltese"), $("text", Z, "spacing", " ", "\\ "), $("text", Z, "spacing", " ", " "), $("text", Z, "spacing", " ", "~");
        for (var at = 0; at < '0123456789/@."'.length; at++) {
          var nt = '0123456789/@."'.charAt(at);
          $("math", Z, "textord", nt, nt);
        }
        for (var it = 0; it < '0123456789!@*()-=+[]<>|";:?/.,'.length; it++) {
          var ot = '0123456789!@*()-=+[]<>|";:?/.,'.charAt(it);
          $("text", Z, "textord", ot, ot);
        }
        for (var st = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", ht = 0; ht < st.length; ht++) {
          var lt = st.charAt(ht);
          $("math", Z, Q, lt, lt), $("text", Z, "textord", lt, lt);
        }
        $("math", K, "textord", "C", "ℂ"), $("text", K, "textord", "C", "ℂ"), $("math", K, "textord", "H", "ℍ"), $("text", K, "textord", "H", "ℍ"), $("math", K, "textord", "N", "ℕ"), $("text", K, "textord", "N", "ℕ"), $("math", K, "textord", "P", "ℙ"), $("text", K, "textord", "P", "ℙ"), $("math", K, "textord", "Q", "ℚ"), $("text", K, "textord", "Q", "ℚ"), $("math", K, "textord", "R", "ℝ"), $("text", K, "textord", "R", "ℝ"), $("math", K, "textord", "Z", "ℤ"), $("text", K, "textord", "Z", "ℤ"), $("math", Z, Q, "h", "ℎ"), $("text", Z, Q, "h", "ℎ");
        for (var mt = "", ct = 0; ct < st.length; ct++) {
          var ut = st.charAt(ct);
          $("math", Z, Q, ut, mt = String.fromCharCode(55349, 56320 + ct)), $("text", Z, "textord", ut, mt), $("math", Z, Q, ut, mt = String.fromCharCode(55349, 56372 + ct)), $("text", Z, "textord", ut, mt), $("math", Z, Q, ut, mt = String.fromCharCode(55349, 56424 + ct)), $("text", Z, "textord", ut, mt), $("math", Z, Q, ut, mt = String.fromCharCode(55349, 56580 + ct)), $("text", Z, "textord", ut, mt), $("math", Z, Q, ut, mt = String.fromCharCode(55349, 56736 + ct)), $("text", Z, "textord", ut, mt), $("math", Z, Q, ut, mt = String.fromCharCode(55349, 56788 + ct)), $("text", Z, "textord", ut, mt), $("math", Z, Q, ut, mt = String.fromCharCode(55349, 56840 + ct)), $("text", Z, "textord", ut, mt), $("math", Z, Q, ut, mt = String.fromCharCode(55349, 56944 + ct)), $("text", Z, "textord", ut, mt), ct < 26 && ($("math", Z, Q, ut, mt = String.fromCharCode(55349, 56632 + ct)), $("text", Z, "textord", ut, mt), $("math", Z, Q, ut, mt = String.fromCharCode(55349, 56476 + ct)), $("text", Z, "textord", ut, mt));
        }
        $("math", Z, Q, "k", mt = String.fromCharCode(55349, 56668)), $("text", Z, "textord", "k", mt);
        for (var pt = 0; pt < 10; pt++) {
          var dt = pt.toString();
          $("math", Z, Q, dt, mt = String.fromCharCode(55349, 57294 + pt)), $("text", Z, "textord", dt, mt), $("math", Z, Q, dt, mt = String.fromCharCode(55349, 57314 + pt)), $("text", Z, "textord", dt, mt), $("math", Z, Q, dt, mt = String.fromCharCode(55349, 57324 + pt)), $("text", Z, "textord", dt, mt), $("math", Z, Q, dt, mt = String.fromCharCode(55349, 57334 + pt)), $("text", Z, "textord", dt, mt);
        }
        for (var ft = 0; ft < "ÇÐÞçþ".length; ft++) {
          var gt = "ÇÐÞçþ".charAt(ft);
          $("math", Z, Q, gt, gt), $("text", Z, "textord", gt, gt);
        }
        $("text", Z, "textord", "ð", "ð"), $("text", Z, "textord", "–", "–"), $("text", Z, "textord", "—", "—"), $("text", Z, "textord", "‘", "‘"), $("text", Z, "textord", "’", "’"), $("text", Z, "textord", "“", "“"), $("text", Z, "textord", "”", "”");
        var xt = [["mathbf", "textbf", "Main-Bold"], ["mathbf", "textbf", "Main-Bold"], ["mathdefault", "textit", "Math-Italic"], ["mathdefault", "textit", "Math-Italic"], ["boldsymbol", "boldsymbol", "Main-BoldItalic"], ["boldsymbol", "boldsymbol", "Main-BoldItalic"], ["mathscr", "textscr", "Script-Regular"], ["", "", ""], ["", "", ""], ["", "", ""], ["mathfrak", "textfrak", "Fraktur-Regular"], ["mathfrak", "textfrak", "Fraktur-Regular"], ["mathbb", "textbb", "AMS-Regular"], ["mathbb", "textbb", "AMS-Regular"], ["", "", ""], ["", "", ""], ["mathsf", "textsf", "SansSerif-Regular"], ["mathsf", "textsf", "SansSerif-Regular"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathitsf", "textitsf", "SansSerif-Italic"], ["mathitsf", "textitsf", "SansSerif-Italic"], ["", "", ""], ["", "", ""], ["mathtt", "texttt", "Typewriter-Regular"], ["mathtt", "texttt", "Typewriter-Regular"]], vt = [["mathbf", "textbf", "Main-Bold"], ["", "", ""], ["mathsf", "textsf", "SansSerif-Regular"], ["mathboldsf", "textboldsf", "SansSerif-Bold"], ["mathtt", "texttt", "Typewriter-Regular"]], bt = [[1, 1, 1], [2, 1, 1], [3, 1, 1], [4, 2, 1], [5, 2, 1], [6, 3, 1], [7, 4, 2], [8, 6, 3], [9, 7, 6], [10, 8, 7], [11, 10, 9]], yt = [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.2, 1.44, 1.728, 2.074, 2.488], wt = function(t2, e2) {
          return e2.size < 2 ? t2 : bt[t2 - 1][e2.size - 1];
        }, kt = function() {
          function t2(e3) {
            this.style = void 0, this.color = void 0, this.size = void 0, this.textSize = void 0, this.phantom = void 0, this.font = void 0, this.fontFamily = void 0, this.fontWeight = void 0, this.fontShape = void 0, this.sizeMultiplier = void 0, this.maxSize = void 0, this.minRuleThickness = void 0, this._fontMetrics = void 0, this.style = e3.style, this.color = e3.color, this.size = e3.size || t2.BASESIZE, this.textSize = e3.textSize || this.size, this.phantom = !!e3.phantom, this.font = e3.font || "", this.fontFamily = e3.fontFamily || "", this.fontWeight = e3.fontWeight || "", this.fontShape = e3.fontShape || "", this.sizeMultiplier = yt[this.size - 1], this.maxSize = e3.maxSize, this.minRuleThickness = e3.minRuleThickness, this._fontMetrics = void 0;
          }
          var e2 = t2.prototype;
          return e2.extend = function(e3) {
            var r2 = { style: this.style, size: this.size, textSize: this.textSize, color: this.color, phantom: this.phantom, font: this.font, fontFamily: this.fontFamily, fontWeight: this.fontWeight, fontShape: this.fontShape, maxSize: this.maxSize, minRuleThickness: this.minRuleThickness };
            for (var a2 in e3) e3.hasOwnProperty(a2) && (r2[a2] = e3[a2]);
            return new t2(r2);
          }, e2.havingStyle = function(t3) {
            return this.style === t3 ? this : this.extend({ style: t3, size: wt(this.textSize, t3) });
          }, e2.havingCrampedStyle = function() {
            return this.havingStyle(this.style.cramp());
          }, e2.havingSize = function(t3) {
            return this.size === t3 && this.textSize === t3 ? this : this.extend({ style: this.style.text(), size: t3, textSize: t3, sizeMultiplier: yt[t3 - 1] });
          }, e2.havingBaseStyle = function(e3) {
            e3 = e3 || this.style.text();
            var r2 = wt(t2.BASESIZE, e3);
            return this.size === r2 && this.textSize === t2.BASESIZE && this.style === e3 ? this : this.extend({ style: e3, size: r2 });
          }, e2.havingBaseSizing = function() {
            var t3;
            switch (this.style.id) {
              case 4:
              case 5:
                t3 = 3;
                break;
              case 6:
              case 7:
                t3 = 1;
                break;
              default:
                t3 = 6;
            }
            return this.extend({ style: this.style.text(), size: t3 });
          }, e2.withColor = function(t3) {
            return this.extend({ color: t3 });
          }, e2.withPhantom = function() {
            return this.extend({ phantom: true });
          }, e2.withFont = function(t3) {
            return this.extend({ font: t3 });
          }, e2.withTextFontFamily = function(t3) {
            return this.extend({ fontFamily: t3, font: "" });
          }, e2.withTextFontWeight = function(t3) {
            return this.extend({ fontWeight: t3, font: "" });
          }, e2.withTextFontShape = function(t3) {
            return this.extend({ fontShape: t3, font: "" });
          }, e2.sizingClasses = function(t3) {
            return t3.size !== this.size ? ["sizing", "reset-size" + t3.size, "size" + this.size] : [];
          }, e2.baseSizingClasses = function() {
            return this.size !== t2.BASESIZE ? ["sizing", "reset-size" + this.size, "size" + t2.BASESIZE] : [];
          }, e2.fontMetrics = function() {
            return this._fontMetrics || (this._fontMetrics = function(t3) {
              var e3;
              if (!Y[e3 = t3 >= 5 ? 0 : t3 >= 3 ? 1 : 2]) {
                var r2 = Y[e3] = { cssEmPerMu: V.quad[e3] / 18 };
                for (var a2 in V) V.hasOwnProperty(a2) && (r2[a2] = V[a2][e3]);
              }
              return Y[e3];
            }(this.size)), this._fontMetrics;
          }, e2.getColor = function() {
            return this.phantom ? "transparent" : this.color;
          }, t2;
        }();
        kt.BASESIZE = 6;
        var St = kt, Mt = { pt: 1, mm: 7227 / 2540, cm: 7227 / 254, in: 72.27, bp: 1.00375, pc: 12, dd: 1238 / 1157, cc: 14856 / 1157, nd: 685 / 642, nc: 1370 / 107, sp: 1 / 65536, px: 1.00375 }, zt = { ex: true, em: true, mu: true }, At = function(t2) {
          return "string" != typeof t2 && (t2 = t2.unit), t2 in Mt || t2 in zt || "ex" === t2;
        }, Tt = function(t2, e2) {
          var r2;
          if (t2.unit in Mt) r2 = Mt[t2.unit] / e2.fontMetrics().ptPerEm / e2.sizeMultiplier;
          else if ("mu" === t2.unit) r2 = e2.fontMetrics().cssEmPerMu;
          else {
            var a2;
            if (a2 = e2.style.isTight() ? e2.havingStyle(e2.style.text()) : e2, "ex" === t2.unit) r2 = a2.fontMetrics().xHeight;
            else {
              if ("em" !== t2.unit) throw new o("Invalid unit: '" + t2.unit + "'");
              r2 = a2.fontMetrics().quad;
            }
            a2 !== e2 && (r2 *= a2.sizeMultiplier / e2.sizeMultiplier);
          }
          return Math.min(t2.number * r2, e2.maxSize);
        }, Bt = ["\\imath", "ı", "\\jmath", "ȷ", "\\pounds", "\\mathsterling", "\\textsterling", "£"], Ct = function(t2, e2, r2) {
          return j[r2][t2] && j[r2][t2].replace && (t2 = j[r2][t2].replace), { value: t2, metrics: G(t2, e2, r2) };
        }, qt = function(t2, e2, r2, a2, n2) {
          var i2, o2 = Ct(t2, e2, r2), s2 = o2.metrics;
          if (t2 = o2.value, s2) {
            var h2 = s2.italic;
            ("text" === r2 || a2 && "mathit" === a2.font) && (h2 = 0), i2 = new E(t2, s2.height, s2.depth, h2, s2.skew, s2.width, n2);
          } else "undefined" != typeof console && console.warn("No character metrics for '" + t2 + "' in style '" + e2 + "' and mode '" + r2 + "'"), i2 = new E(t2, 0, 0, 0, 0, 0, n2);
          if (a2) {
            i2.maxFontSize = a2.sizeMultiplier, a2.style.isTight() && i2.classes.push("mtight");
            var l2 = a2.getColor();
            l2 && (i2.style.color = l2);
          }
          return i2;
        }, Nt = function(t2, e2) {
          if (T(t2.classes) !== T(e2.classes) || t2.skew !== e2.skew || t2.maxFontSize !== e2.maxFontSize) return false;
          for (var r2 in t2.style) if (t2.style.hasOwnProperty(r2) && t2.style[r2] !== e2.style[r2]) return false;
          for (var a2 in e2.style) if (e2.style.hasOwnProperty(a2) && t2.style[a2] !== e2.style[a2]) return false;
          return true;
        }, It = function(t2) {
          for (var e2 = 0, r2 = 0, a2 = 0, n2 = 0; n2 < t2.children.length; n2++) {
            var i2 = t2.children[n2];
            i2.height > e2 && (e2 = i2.height), i2.depth > r2 && (r2 = i2.depth), i2.maxFontSize > a2 && (a2 = i2.maxFontSize);
          }
          t2.height = e2, t2.depth = r2, t2.maxFontSize = a2;
        }, Rt = function(t2, e2, r2, a2) {
          var n2 = new N(t2, e2, r2, a2);
          return It(n2), n2;
        }, Ot = function(t2, e2, r2, a2) {
          return new N(t2, e2, r2, a2);
        }, Et = function(t2) {
          var e2 = new A(t2);
          return It(e2), e2;
        }, Lt = function(t2, e2, r2) {
          var a2 = "";
          switch (t2) {
            case "amsrm":
              a2 = "AMS";
              break;
            case "textrm":
              a2 = "Main";
              break;
            case "textsf":
              a2 = "SansSerif";
              break;
            case "texttt":
              a2 = "Typewriter";
              break;
            default:
              a2 = t2;
          }
          return a2 + "-" + ("textbf" === e2 && "textit" === r2 ? "BoldItalic" : "textbf" === e2 ? "Bold" : "textit" === e2 ? "Italic" : "Regular");
        }, Ht = { mathbf: { variant: "bold", fontName: "Main-Bold" }, mathrm: { variant: "normal", fontName: "Main-Regular" }, textit: { variant: "italic", fontName: "Main-Italic" }, mathit: { variant: "italic", fontName: "Main-Italic" }, mathbb: { variant: "double-struck", fontName: "AMS-Regular" }, mathcal: { variant: "script", fontName: "Caligraphic-Regular" }, mathfrak: { variant: "fraktur", fontName: "Fraktur-Regular" }, mathscr: { variant: "script", fontName: "Script-Regular" }, mathsf: { variant: "sans-serif", fontName: "SansSerif-Regular" }, mathtt: { variant: "monospace", fontName: "Typewriter-Regular" } }, Pt = { vec: ["vec", 0.471, 0.714], oiintSize1: ["oiintSize1", 0.957, 0.499], oiintSize2: ["oiintSize2", 1.472, 0.659], oiiintSize1: ["oiiintSize1", 1.304, 0.499], oiiintSize2: ["oiiintSize2", 1.98, 0.659] }, Dt = { fontMap: Ht, makeSymbol: qt, mathsym: function(t2, e2, r2, a2) {
          return void 0 === a2 && (a2 = []), "boldsymbol" === r2.font && Ct(t2, "Main-Bold", e2).metrics ? qt(t2, "Main-Bold", e2, r2, a2.concat(["mathbf"])) : "\\" === t2 || "main" === j[e2][t2].font ? qt(t2, "Main-Regular", e2, r2, a2) : qt(t2, "AMS-Regular", e2, r2, a2.concat(["amsrm"]));
        }, makeSpan: Rt, makeSvgSpan: Ot, makeLineSpan: function(t2, e2, r2) {
          var a2 = Rt([t2], [], e2);
          return a2.height = Math.max(r2 || e2.fontMetrics().defaultRuleThickness, e2.minRuleThickness), a2.style.borderBottomWidth = a2.height + "em", a2.maxFontSize = 1, a2;
        }, makeAnchor: function(t2, e2, r2, a2) {
          var n2 = new I(t2, e2, r2, a2);
          return It(n2), n2;
        }, makeFragment: Et, wrapFragment: function(t2, e2) {
          return t2 instanceof A ? Rt([], [t2], e2) : t2;
        }, makeVList: function(t2, e2) {
          for (var r2 = function(t3) {
            if ("individualShift" === t3.positionType) {
              for (var e3 = t3.children, r3 = [e3[0]], a3 = -e3[0].shift - e3[0].elem.depth, n3 = a3, i3 = 1; i3 < e3.length; i3++) {
                var o3 = -e3[i3].shift - n3 - e3[i3].elem.depth, s3 = o3 - (e3[i3 - 1].elem.height + e3[i3 - 1].elem.depth);
                n3 += o3, r3.push({ type: "kern", size: s3 }), r3.push(e3[i3]);
              }
              return { children: r3, depth: a3 };
            }
            var h3;
            if ("top" === t3.positionType) {
              for (var l3 = t3.positionData, m3 = 0; m3 < t3.children.length; m3++) {
                var c3 = t3.children[m3];
                l3 -= "kern" === c3.type ? c3.size : c3.elem.height + c3.elem.depth;
              }
              h3 = l3;
            } else if ("bottom" === t3.positionType) h3 = -t3.positionData;
            else {
              var u3 = t3.children[0];
              if ("elem" !== u3.type) throw new Error('First child must have type "elem".');
              if ("shift" === t3.positionType) h3 = -u3.elem.depth - t3.positionData;
              else {
                if ("firstBaseline" !== t3.positionType) throw new Error("Invalid positionType " + t3.positionType + ".");
                h3 = -u3.elem.depth;
              }
            }
            return { children: t3.children, depth: h3 };
          }(t2), a2 = r2.children, n2 = r2.depth, i2 = 0, o2 = 0; o2 < a2.length; o2++) {
            var s2 = a2[o2];
            if ("elem" === s2.type) {
              var h2 = s2.elem;
              i2 = Math.max(i2, h2.maxFontSize, h2.height);
            }
          }
          i2 += 2;
          var l2 = Rt(["pstrut"], []);
          l2.style.height = i2 + "em";
          for (var m2 = [], c2 = n2, u2 = n2, p2 = n2, d2 = 0; d2 < a2.length; d2++) {
            var f2 = a2[d2];
            if ("kern" === f2.type) p2 += f2.size;
            else {
              var g2 = f2.elem, x2 = f2.wrapperClasses || [], v2 = f2.wrapperStyle || {}, b2 = Rt(x2, [l2, g2], void 0, v2);
              b2.style.top = -i2 - p2 - g2.depth + "em", f2.marginLeft && (b2.style.marginLeft = f2.marginLeft), f2.marginRight && (b2.style.marginRight = f2.marginRight), m2.push(b2), p2 += g2.height + g2.depth;
            }
            c2 = Math.min(c2, p2), u2 = Math.max(u2, p2);
          }
          var y2, w2 = Rt(["vlist"], m2);
          if (w2.style.height = u2 + "em", c2 < 0) {
            var k2 = Rt([], []), S2 = Rt(["vlist"], [k2]);
            S2.style.height = -c2 + "em";
            var M2 = Rt(["vlist-s"], [new E("​")]);
            y2 = [Rt(["vlist-r"], [w2, M2]), Rt(["vlist-r"], [S2])];
          } else y2 = [Rt(["vlist-r"], [w2])];
          var z2 = Rt(["vlist-t"], y2);
          return 2 === y2.length && z2.classes.push("vlist-t2"), z2.height = u2, z2.depth = -c2, z2;
        }, makeOrd: function(t2, e2, r2) {
          var a2, n2 = t2.mode, i2 = t2.text, s2 = ["mord"], h2 = "math" === n2 || "text" === n2 && e2.font, l2 = h2 ? e2.font : e2.fontFamily;
          if (55349 === i2.charCodeAt(0)) {
            var m2 = function(t3, e3) {
              var r3 = 1024 * (t3.charCodeAt(0) - 55296) + (t3.charCodeAt(1) - 56320) + 65536, a3 = "math" === e3 ? 0 : 1;
              if (119808 <= r3 && r3 < 120484) {
                var n3 = Math.floor((r3 - 119808) / 26);
                return [xt[n3][2], xt[n3][a3]];
              }
              if (120782 <= r3 && r3 <= 120831) {
                var i3 = Math.floor((r3 - 120782) / 10);
                return [vt[i3][2], vt[i3][a3]];
              }
              if (120485 === r3 || 120486 === r3) return [xt[0][2], xt[0][a3]];
              if (120486 < r3 && r3 < 120782) return ["", ""];
              throw new o("Unsupported character: " + t3);
            }(i2, n2), u2 = m2[0], p2 = m2[1];
            return qt(i2, u2, n2, e2, s2.concat(p2));
          }
          if (l2) {
            var d2, f2;
            if ("boldsymbol" === l2 || "mathnormal" === l2) {
              var g2 = "boldsymbol" === l2 ? function(t3, e3, r3, a3) {
                return Ct(t3, "Math-BoldItalic", e3).metrics ? { fontName: "Math-BoldItalic", fontClass: "boldsymbol" } : { fontName: "Main-Bold", fontClass: "mathbf" };
              }(i2, n2) : (a2 = i2, c.contains(Bt, a2) ? { fontName: "Main-Italic", fontClass: "mathit" } : /[0-9]/.test(a2.charAt(0)) ? { fontName: "Caligraphic-Regular", fontClass: "mathcal" } : { fontName: "Math-Italic", fontClass: "mathdefault" });
              d2 = g2.fontName, f2 = [g2.fontClass];
            } else c.contains(Bt, i2) ? (d2 = "Main-Italic", f2 = ["mathit"]) : h2 ? (d2 = Ht[l2].fontName, f2 = [l2]) : (d2 = Lt(l2, e2.fontWeight, e2.fontShape), f2 = [l2, e2.fontWeight, e2.fontShape]);
            if (Ct(i2, d2, n2).metrics) return qt(i2, d2, n2, e2, s2.concat(f2));
            if (rt.hasOwnProperty(i2) && "Typewriter" === d2.substr(0, 10)) {
              for (var x2 = [], v2 = 0; v2 < i2.length; v2++) x2.push(qt(i2[v2], d2, n2, e2, s2.concat(f2)));
              return Et(x2);
            }
          }
          if ("mathord" === r2) {
            var b2 = function(t3, e3, r3, a3) {
              return /[0-9]/.test(t3.charAt(0)) || c.contains(Bt, t3) ? { fontName: "Main-Italic", fontClass: "mathit" } : { fontName: "Math-Italic", fontClass: "mathdefault" };
            }(i2);
            return qt(i2, b2.fontName, n2, e2, s2.concat([b2.fontClass]));
          }
          if ("textord" === r2) {
            var y2 = j[n2][i2] && j[n2][i2].font;
            if ("ams" === y2) {
              var w2 = Lt("amsrm", e2.fontWeight, e2.fontShape);
              return qt(i2, w2, n2, e2, s2.concat("amsrm", e2.fontWeight, e2.fontShape));
            }
            if ("main" !== y2 && y2) {
              var k2 = Lt(y2, e2.fontWeight, e2.fontShape);
              return qt(i2, k2, n2, e2, s2.concat(k2, e2.fontWeight, e2.fontShape));
            }
            var S2 = Lt("textrm", e2.fontWeight, e2.fontShape);
            return qt(i2, S2, n2, e2, s2.concat(e2.fontWeight, e2.fontShape));
          }
          throw new Error("unexpected type: " + r2 + " in makeOrd");
        }, makeGlue: function(t2, e2) {
          var r2 = Rt(["mspace"], [], e2), a2 = Tt(t2, e2);
          return r2.style.marginRight = a2 + "em", r2;
        }, staticSvg: function(t2, e2) {
          var r2 = Pt[t2], a2 = r2[0], n2 = r2[1], i2 = r2[2], o2 = new H(a2), s2 = new L([o2], { width: n2 + "em", height: i2 + "em", style: "width:" + n2 + "em", viewBox: "0 0 " + 1e3 * n2 + " " + 1e3 * i2, preserveAspectRatio: "xMinYMin" }), h2 = Ot(["overlay"], [s2], e2);
          return h2.height = i2, h2.style.height = i2 + "em", h2.style.width = n2 + "em", h2;
        }, svgData: Pt, tryCombineChars: function(t2) {
          for (var e2 = 0; e2 < t2.length - 1; e2++) {
            var r2 = t2[e2], a2 = t2[e2 + 1];
            r2 instanceof E && a2 instanceof E && Nt(r2, a2) && (r2.text += a2.text, r2.height = Math.max(r2.height, a2.height), r2.depth = Math.max(r2.depth, a2.depth), r2.italic = a2.italic, t2.splice(e2 + 1, 1), e2--);
          }
          return t2;
        } };
        function Ft(t2, e2) {
          var r2 = Vt(t2, e2);
          if (!r2) throw new Error("Expected node of type " + e2 + ", but got " + (t2 ? "node of type " + t2.type : String(t2)));
          return r2;
        }
        function Vt(t2, e2) {
          return t2 && t2.type === e2 ? t2 : null;
        }
        function Ut(t2, e2) {
          var r2 = function(t3, e3) {
            return t3 && "atom" === t3.type && t3.family === e3 ? t3 : null;
          }(t2, e2);
          if (!r2) throw new Error('Expected node of type "atom" and family "' + e2 + '", but got ' + (t2 ? "atom" === t2.type ? "atom of family " + t2.family : "node of type " + t2.type : String(t2)));
          return r2;
        }
        function Gt(t2) {
          var e2 = Yt(t2);
          if (!e2) throw new Error("Expected node of symbol group type, but got " + (t2 ? "node of type " + t2.type : String(t2)));
          return e2;
        }
        function Yt(t2) {
          return t2 && ("atom" === t2.type || X.hasOwnProperty(t2.type)) ? t2 : null;
        }
        var Wt = { number: 3, unit: "mu" }, Xt = { number: 4, unit: "mu" }, _t = { number: 5, unit: "mu" }, jt = { mord: { mop: Wt, mbin: Xt, mrel: _t, minner: Wt }, mop: { mord: Wt, mop: Wt, mrel: _t, minner: Wt }, mbin: { mord: Xt, mop: Xt, mopen: Xt, minner: Xt }, mrel: { mord: _t, mop: _t, mopen: _t, minner: _t }, mopen: {}, mclose: { mop: Wt, mbin: Xt, mrel: _t, minner: Wt }, mpunct: { mord: Wt, mop: Wt, mrel: _t, mopen: Wt, mclose: Wt, mpunct: Wt, minner: Wt }, minner: { mord: Wt, mop: Wt, mbin: Xt, mrel: _t, mopen: Wt, mpunct: Wt, minner: Wt } }, $t = { mord: { mop: Wt }, mop: { mord: Wt, mop: Wt }, mbin: {}, mrel: {}, mopen: {}, mclose: { mop: Wt }, mpunct: {}, minner: { mop: Wt } }, Zt = {}, Kt = {}, Jt = {};
        function Qt(t2) {
          for (var e2 = t2.type, r2 = t2.names, a2 = t2.props, n2 = t2.handler, i2 = t2.htmlBuilder, o2 = t2.mathmlBuilder, s2 = { type: e2, numArgs: a2.numArgs, argTypes: a2.argTypes, greediness: void 0 === a2.greediness ? 1 : a2.greediness, allowedInText: !!a2.allowedInText, allowedInMath: void 0 === a2.allowedInMath || a2.allowedInMath, numOptionalArgs: a2.numOptionalArgs || 0, infix: !!a2.infix, handler: n2 }, h2 = 0; h2 < r2.length; ++h2) Zt[r2[h2]] = s2;
          e2 && (i2 && (Kt[e2] = i2), o2 && (Jt[e2] = o2));
        }
        function te(t2) {
          Qt({ type: t2.type, names: [], props: { numArgs: 0 }, handler: function() {
            throw new Error("Should never be called.");
          }, htmlBuilder: t2.htmlBuilder, mathmlBuilder: t2.mathmlBuilder });
        }
        var ee = function(t2) {
          var e2 = Vt(t2, "ordgroup");
          return e2 ? e2.body : [t2];
        }, re = Dt.makeSpan, ae = ["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"], ne = ["rightmost", "mrel", "mclose", "mpunct"], ie = { display: w.DISPLAY, text: w.TEXT, script: w.SCRIPT, scriptscript: w.SCRIPTSCRIPT }, oe = { mord: "mord", mop: "mop", mbin: "mbin", mrel: "mrel", mopen: "mopen", mclose: "mclose", mpunct: "mpunct", minner: "minner" }, se = function(t2, e2, r2, a2) {
          void 0 === a2 && (a2 = [null, null]);
          for (var n2 = [], i2 = 0; i2 < t2.length; i2++) {
            var o2 = ue(t2[i2], e2);
            if (o2 instanceof A) {
              var s2 = o2.children;
              n2.push.apply(n2, s2);
            } else n2.push(o2);
          }
          if (!r2) return n2;
          var h2 = e2;
          if (1 === t2.length) {
            var l2 = Vt(t2[0], "sizing") || Vt(t2[0], "styling");
            l2 && ("sizing" === l2.type ? h2 = e2.havingSize(l2.size) : "styling" === l2.type && (h2 = e2.havingStyle(ie[l2.style])));
          }
          var m2 = re([a2[0] || "leftmost"], [], e2), u2 = re([a2[1] || "rightmost"], [], e2);
          return he(n2, function(t3, e3) {
            var r3 = e3.classes[0], a3 = t3.classes[0];
            "mbin" === r3 && c.contains(ne, a3) ? e3.classes[0] = "mord" : "mbin" === a3 && c.contains(ae, r3) && (t3.classes[0] = "mord");
          }, { node: m2 }, u2), he(n2, function(t3, e3) {
            var r3 = me(e3), a3 = me(t3), n3 = r3 && a3 ? t3.hasClass("mtight") ? $t[r3][a3] : jt[r3][a3] : null;
            if (n3) return Dt.makeGlue(n3, h2);
          }, { node: m2 }, u2), n2;
        }, he = function t2(e2, r2, a2, n2) {
          n2 && e2.push(n2);
          for (var i2 = 0; i2 < e2.length; i2++) {
            var o2 = e2[i2], s2 = le(o2);
            if (s2) t2(s2.children, r2, a2);
            else if ("mspace" !== o2.classes[0]) {
              var h2 = r2(o2, a2.node);
              h2 && (a2.insertAfter ? a2.insertAfter(h2) : (e2.unshift(h2), i2++)), a2.node = o2, a2.insertAfter = /* @__PURE__ */ function(t3) {
                return function(r3) {
                  e2.splice(t3 + 1, 0, r3), i2++;
                };
              }(i2);
            }
          }
          n2 && e2.pop();
        }, le = function(t2) {
          return t2 instanceof A || t2 instanceof I ? t2 : null;
        }, me = function(t2, e2) {
          return t2 ? (e2 && (t2 = function t3(e3, r2) {
            var a2 = le(e3);
            if (a2) {
              var n2 = a2.children;
              if (n2.length) {
                if ("right" === r2) return t3(n2[n2.length - 1], "right");
                if ("left" === r2) return t3(n2[0], "left");
              }
            }
            return e3;
          }(t2, e2)), oe[t2.classes[0]] || null) : null;
        }, ce = function(t2, e2) {
          var r2 = ["nulldelimiter"].concat(t2.baseSizingClasses());
          return re(e2.concat(r2));
        }, ue = function(t2, e2, r2) {
          if (!t2) return re();
          if (Kt[t2.type]) {
            var a2 = Kt[t2.type](t2, e2);
            if (r2 && e2.size !== r2.size) {
              a2 = re(e2.sizingClasses(r2), [a2], e2);
              var n2 = e2.sizeMultiplier / r2.sizeMultiplier;
              a2.height *= n2, a2.depth *= n2;
            }
            return a2;
          }
          throw new o("Got group of unknown type: '" + t2.type + "'");
        };
        function pe(t2, e2) {
          var r2 = re(["base"], t2, e2), a2 = re(["strut"]);
          return a2.style.height = r2.height + r2.depth + "em", a2.style.verticalAlign = -r2.depth + "em", r2.children.unshift(a2), r2;
        }
        function de(t2, e2) {
          var r2 = null;
          1 === t2.length && "tag" === t2[0].type && (r2 = t2[0].tag, t2 = t2[0].body);
          for (var a2, n2 = se(t2, e2, true), i2 = [], o2 = [], s2 = 0; s2 < n2.length; s2++) if (o2.push(n2[s2]), n2[s2].hasClass("mbin") || n2[s2].hasClass("mrel") || n2[s2].hasClass("allowbreak")) {
            for (var h2 = false; s2 < n2.length - 1 && n2[s2 + 1].hasClass("mspace") && !n2[s2 + 1].hasClass("newline"); ) s2++, o2.push(n2[s2]), n2[s2].hasClass("nobreak") && (h2 = true);
            h2 || (i2.push(pe(o2, e2)), o2 = []);
          } else n2[s2].hasClass("newline") && (o2.pop(), o2.length > 0 && (i2.push(pe(o2, e2)), o2 = []), i2.push(n2[s2]));
          o2.length > 0 && i2.push(pe(o2, e2)), r2 && ((a2 = pe(se(r2, e2, true))).classes = ["tag"], i2.push(a2));
          var l2 = re(["katex-html"], i2);
          if (l2.setAttribute("aria-hidden", "true"), a2) {
            var m2 = a2.children[0];
            m2.style.height = l2.height + l2.depth + "em", m2.style.verticalAlign = -l2.depth + "em";
          }
          return l2;
        }
        function fe(t2) {
          return new A(t2);
        }
        var ge = function() {
          function t2(t3, e3) {
            this.type = void 0, this.attributes = void 0, this.children = void 0, this.type = t3, this.attributes = {}, this.children = e3 || [];
          }
          var e2 = t2.prototype;
          return e2.setAttribute = function(t3, e3) {
            this.attributes[t3] = e3;
          }, e2.getAttribute = function(t3) {
            return this.attributes[t3];
          }, e2.toNode = function() {
            var t3 = document.createElementNS("http://www.w3.org/1998/Math/MathML", this.type);
            for (var e3 in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, e3) && t3.setAttribute(e3, this.attributes[e3]);
            for (var r2 = 0; r2 < this.children.length; r2++) t3.appendChild(this.children[r2].toNode());
            return t3;
          }, e2.toMarkup = function() {
            var t3 = "<" + this.type;
            for (var e3 in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, e3) && (t3 += " " + e3 + '="', t3 += c.escape(this.attributes[e3]), t3 += '"');
            t3 += ">";
            for (var r2 = 0; r2 < this.children.length; r2++) t3 += this.children[r2].toMarkup();
            return t3 += "</" + this.type + ">";
          }, e2.toText = function() {
            return this.children.map(function(t3) {
              return t3.toText();
            }).join("");
          }, t2;
        }(), xe = function() {
          function t2(t3) {
            this.text = void 0, this.text = t3;
          }
          var e2 = t2.prototype;
          return e2.toNode = function() {
            return document.createTextNode(this.text);
          }, e2.toMarkup = function() {
            return c.escape(this.toText());
          }, e2.toText = function() {
            return this.text;
          }, t2;
        }(), ve = { MathNode: ge, TextNode: xe, SpaceNode: function() {
          function t2(t3) {
            this.width = void 0, this.character = void 0, this.width = t3, this.character = t3 >= 0.05555 && t3 <= 0.05556 ? " " : t3 >= 0.1666 && t3 <= 0.1667 ? " " : t3 >= 0.2222 && t3 <= 0.2223 ? " " : t3 >= 0.2777 && t3 <= 0.2778 ? "  " : t3 >= -0.05556 && t3 <= -0.05555 ? " ⁣" : t3 >= -0.1667 && t3 <= -0.1666 ? " ⁣" : t3 >= -0.2223 && t3 <= -0.2222 ? " ⁣" : t3 >= -0.2778 && t3 <= -0.2777 ? " ⁣" : null;
          }
          var e2 = t2.prototype;
          return e2.toNode = function() {
            if (this.character) return document.createTextNode(this.character);
            var t3 = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mspace");
            return t3.setAttribute("width", this.width + "em"), t3;
          }, e2.toMarkup = function() {
            return this.character ? "<mtext>" + this.character + "</mtext>" : '<mspace width="' + this.width + 'em"/>';
          }, e2.toText = function() {
            return this.character ? this.character : " ";
          }, t2;
        }(), newDocumentFragment: fe }, be = function(t2, e2, r2) {
          return !j[e2][t2] || !j[e2][t2].replace || 55349 === t2.charCodeAt(0) || rt.hasOwnProperty(t2) && r2 && (r2.fontFamily && "tt" === r2.fontFamily.substr(4, 2) || r2.font && "tt" === r2.font.substr(4, 2)) || (t2 = j[e2][t2].replace), new ve.TextNode(t2);
        }, ye = function(t2) {
          return 1 === t2.length ? t2[0] : new ve.MathNode("mrow", t2);
        }, we = function(t2, e2) {
          if ("texttt" === e2.fontFamily) return "monospace";
          if ("textsf" === e2.fontFamily) return "textit" === e2.fontShape && "textbf" === e2.fontWeight ? "sans-serif-bold-italic" : "textit" === e2.fontShape ? "sans-serif-italic" : "textbf" === e2.fontWeight ? "bold-sans-serif" : "sans-serif";
          if ("textit" === e2.fontShape && "textbf" === e2.fontWeight) return "bold-italic";
          if ("textit" === e2.fontShape) return "italic";
          if ("textbf" === e2.fontWeight) return "bold";
          var r2 = e2.font;
          if (!r2 || "mathnormal" === r2) return null;
          var a2 = t2.mode;
          if ("mathit" === r2) return "italic";
          if ("boldsymbol" === r2) return "bold-italic";
          if ("mathbf" === r2) return "bold";
          if ("mathbb" === r2) return "double-struck";
          if ("mathfrak" === r2) return "fraktur";
          if ("mathscr" === r2 || "mathcal" === r2) return "script";
          if ("mathsf" === r2) return "sans-serif";
          if ("mathtt" === r2) return "monospace";
          var n2 = t2.text;
          return c.contains(["\\imath", "\\jmath"], n2) ? null : (j[a2][n2] && j[a2][n2].replace && (n2 = j[a2][n2].replace), G(n2, Dt.fontMap[r2].fontName, a2) ? Dt.fontMap[r2].variant : null);
        }, ke = function(t2, e2, r2) {
          if (1 === t2.length) {
            var a2 = Me(t2[0], e2);
            return r2 && a2 instanceof ge && "mo" === a2.type && (a2.setAttribute("lspace", "0em"), a2.setAttribute("rspace", "0em")), [a2];
          }
          for (var n2, i2 = [], o2 = 0; o2 < t2.length; o2++) {
            var s2 = Me(t2[o2], e2);
            if (s2 instanceof ge && n2 instanceof ge) {
              if ("mtext" === s2.type && "mtext" === n2.type && s2.getAttribute("mathvariant") === n2.getAttribute("mathvariant")) {
                var h2;
                (h2 = n2.children).push.apply(h2, s2.children);
                continue;
              }
              if ("mn" === s2.type && "mn" === n2.type) {
                var l2;
                (l2 = n2.children).push.apply(l2, s2.children);
                continue;
              }
              if ("mi" === s2.type && 1 === s2.children.length && "mn" === n2.type) {
                var m2 = s2.children[0];
                if (m2 instanceof xe && "." === m2.text) {
                  var c2;
                  (c2 = n2.children).push.apply(c2, s2.children);
                  continue;
                }
              } else if ("mi" === n2.type && 1 === n2.children.length) {
                var u2 = n2.children[0];
                if (u2 instanceof xe && "̸" === u2.text && ("mo" === s2.type || "mi" === s2.type || "mn" === s2.type)) {
                  var p2 = s2.children[0];
                  p2 instanceof xe && p2.text.length > 0 && (p2.text = p2.text.slice(0, 1) + "̸" + p2.text.slice(1), i2.pop());
                }
              }
            }
            i2.push(s2), n2 = s2;
          }
          return i2;
        }, Se = function(t2, e2, r2) {
          return ye(ke(t2, e2, r2));
        }, Me = function(t2, e2) {
          if (!t2) return new ve.MathNode("mrow");
          if (Jt[t2.type]) return Jt[t2.type](t2, e2);
          throw new o("Got group of unknown type: '" + t2.type + "'");
        };
        function ze(t2, e2, r2, a2) {
          var n2, i2 = ke(t2, r2);
          n2 = 1 === i2.length && i2[0] instanceof ge && c.contains(["mrow", "mtable"], i2[0].type) ? i2[0] : new ve.MathNode("mrow", i2);
          var o2 = new ve.MathNode("annotation", [new ve.TextNode(e2)]);
          o2.setAttribute("encoding", "application/x-tex");
          var s2 = new ve.MathNode("semantics", [n2, o2]), h2 = new ve.MathNode("math", [s2]);
          h2.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML");
          var l2 = a2 ? "katex" : "katex-mathml";
          return Dt.makeSpan([l2], [h2]);
        }
        var Ae = function(t2) {
          return new St({ style: t2.displayMode ? w.DISPLAY : w.TEXT, maxSize: t2.maxSize, minRuleThickness: t2.minRuleThickness });
        }, Te = function(t2, e2) {
          if (e2.displayMode) {
            var r2 = ["katex-display"];
            e2.leqno && r2.push("leqno"), e2.fleqn && r2.push("fleqn"), t2 = Dt.makeSpan(r2, [t2]);
          }
          return t2;
        }, Be = function(t2, e2, r2) {
          var a2, n2 = Ae(r2);
          if ("mathml" === r2.output) return ze(t2, e2, n2, true);
          if ("html" === r2.output) {
            var i2 = de(t2, n2);
            a2 = Dt.makeSpan(["katex"], [i2]);
          } else {
            var o2 = ze(t2, e2, n2, false), s2 = de(t2, n2);
            a2 = Dt.makeSpan(["katex"], [o2, s2]);
          }
          return Te(a2, r2);
        }, Ce = { widehat: "^", widecheck: "ˇ", widetilde: "~", utilde: "~", overleftarrow: "←", underleftarrow: "←", xleftarrow: "←", overrightarrow: "→", underrightarrow: "→", xrightarrow: "→", underbrace: "⏟", overbrace: "⏞", overgroup: "⏠", undergroup: "⏡", overleftrightarrow: "↔", underleftrightarrow: "↔", xleftrightarrow: "↔", Overrightarrow: "⇒", xRightarrow: "⇒", overleftharpoon: "↼", xleftharpoonup: "↼", overrightharpoon: "⇀", xrightharpoonup: "⇀", xLeftarrow: "⇐", xLeftrightarrow: "⇔", xhookleftarrow: "↩", xhookrightarrow: "↪", xmapsto: "↦", xrightharpoondown: "⇁", xleftharpoondown: "↽", xrightleftharpoons: "⇌", xleftrightharpoons: "⇋", xtwoheadleftarrow: "↞", xtwoheadrightarrow: "↠", xlongequal: "=", xtofrom: "⇄", xrightleftarrows: "⇄", xrightequilibrium: "⇌", xleftequilibrium: "⇋" }, qe = { overrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"], overleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"], underrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"], underleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"], xrightarrow: [["rightarrow"], 1.469, 522, "xMaxYMin"], xleftarrow: [["leftarrow"], 1.469, 522, "xMinYMin"], Overrightarrow: [["doublerightarrow"], 0.888, 560, "xMaxYMin"], xRightarrow: [["doublerightarrow"], 1.526, 560, "xMaxYMin"], xLeftarrow: [["doubleleftarrow"], 1.526, 560, "xMinYMin"], overleftharpoon: [["leftharpoon"], 0.888, 522, "xMinYMin"], xleftharpoonup: [["leftharpoon"], 0.888, 522, "xMinYMin"], xleftharpoondown: [["leftharpoondown"], 0.888, 522, "xMinYMin"], overrightharpoon: [["rightharpoon"], 0.888, 522, "xMaxYMin"], xrightharpoonup: [["rightharpoon"], 0.888, 522, "xMaxYMin"], xrightharpoondown: [["rightharpoondown"], 0.888, 522, "xMaxYMin"], xlongequal: [["longequal"], 0.888, 334, "xMinYMin"], xtwoheadleftarrow: [["twoheadleftarrow"], 0.888, 334, "xMinYMin"], xtwoheadrightarrow: [["twoheadrightarrow"], 0.888, 334, "xMaxYMin"], overleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522], overbrace: [["leftbrace", "midbrace", "rightbrace"], 1.6, 548], underbrace: [["leftbraceunder", "midbraceunder", "rightbraceunder"], 1.6, 548], underleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522], xleftrightarrow: [["leftarrow", "rightarrow"], 1.75, 522], xLeftrightarrow: [["doubleleftarrow", "doublerightarrow"], 1.75, 560], xrightleftharpoons: [["leftharpoondownplus", "rightharpoonplus"], 1.75, 716], xleftrightharpoons: [["leftharpoonplus", "rightharpoondownplus"], 1.75, 716], xhookleftarrow: [["leftarrow", "righthook"], 1.08, 522], xhookrightarrow: [["lefthook", "rightarrow"], 1.08, 522], overlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522], underlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522], overgroup: [["leftgroup", "rightgroup"], 0.888, 342], undergroup: [["leftgroupunder", "rightgroupunder"], 0.888, 342], xmapsto: [["leftmapsto", "rightarrow"], 1.5, 522], xtofrom: [["leftToFrom", "rightToFrom"], 1.75, 528], xrightleftarrows: [["baraboveleftarrow", "rightarrowabovebar"], 1.75, 901], xrightequilibrium: [["baraboveshortleftharpoon", "rightharpoonaboveshortbar"], 1.75, 716], xleftequilibrium: [["shortbaraboveleftharpoon", "shortrightharpoonabovebar"], 1.75, 716] }, Ne = function(t2) {
          return "ordgroup" === t2.type ? t2.body.length : 1;
        }, Ie = function(t2, e2, r2, a2) {
          var n2, i2 = t2.height + t2.depth + 2 * r2;
          if (/fbox|color/.test(e2)) {
            if (n2 = Dt.makeSpan(["stretchy", e2], [], a2), "fbox" === e2) {
              var o2 = a2.color && a2.getColor();
              o2 && (n2.style.borderColor = o2);
            }
          } else {
            var s2 = [];
            /^[bx]cancel$/.test(e2) && s2.push(new P({ x1: "0", y1: "0", x2: "100%", y2: "100%", "stroke-width": "0.046em" })), /^x?cancel$/.test(e2) && s2.push(new P({ x1: "0", y1: "100%", x2: "100%", y2: "0", "stroke-width": "0.046em" }));
            var h2 = new L(s2, { width: "100%", height: i2 + "em" });
            n2 = Dt.makeSvgSpan([], [h2], a2);
          }
          return n2.height = i2, n2.style.height = i2 + "em", n2;
        }, Re = function(t2) {
          var e2 = new ve.MathNode("mo", [new ve.TextNode(Ce[t2.substr(1)])]);
          return e2.setAttribute("stretchy", "true"), e2;
        }, Oe = function(t2, e2) {
          var r2 = function() {
            var r3 = 4e5, a3 = t2.label.substr(1);
            if (c.contains(["widehat", "widecheck", "widetilde", "utilde"], a3)) {
              var n3, i3, o2, s2 = Ne(t2.base);
              if (s2 > 5) "widehat" === a3 || "widecheck" === a3 ? (n3 = 420, r3 = 2364, o2 = 0.42, i3 = a3 + "4") : (n3 = 312, r3 = 2340, o2 = 0.34, i3 = "tilde4");
              else {
                var h2 = [1, 1, 2, 2, 3, 3][s2];
                "widehat" === a3 || "widecheck" === a3 ? (r3 = [0, 1062, 2364, 2364, 2364][h2], n3 = [0, 239, 300, 360, 420][h2], o2 = [0, 0.24, 0.3, 0.3, 0.36, 0.42][h2], i3 = a3 + h2) : (r3 = [0, 600, 1033, 2339, 2340][h2], n3 = [0, 260, 286, 306, 312][h2], o2 = [0, 0.26, 0.286, 0.3, 0.306, 0.34][h2], i3 = "tilde" + h2);
              }
              var l2 = new H(i3), m2 = new L([l2], { width: "100%", height: o2 + "em", viewBox: "0 0 " + r3 + " " + n3, preserveAspectRatio: "none" });
              return { span: Dt.makeSvgSpan([], [m2], e2), minWidth: 0, height: o2 };
            }
            var u2, p2, d2 = [], f2 = qe[a3], g2 = f2[0], x2 = f2[1], v2 = f2[2], b2 = v2 / 1e3, y2 = g2.length;
            if (1 === y2) u2 = ["hide-tail"], p2 = [f2[3]];
            else if (2 === y2) u2 = ["halfarrow-left", "halfarrow-right"], p2 = ["xMinYMin", "xMaxYMin"];
            else {
              if (3 !== y2) throw new Error("Correct katexImagesData or update code here to support\n                    " + y2 + " children.");
              u2 = ["brace-left", "brace-center", "brace-right"], p2 = ["xMinYMin", "xMidYMin", "xMaxYMin"];
            }
            for (var w2 = 0; w2 < y2; w2++) {
              var k2 = new H(g2[w2]), S2 = new L([k2], { width: "400em", height: b2 + "em", viewBox: "0 0 " + r3 + " " + v2, preserveAspectRatio: p2[w2] + " slice" }), M2 = Dt.makeSvgSpan([u2[w2]], [S2], e2);
              if (1 === y2) return { span: M2, minWidth: x2, height: b2 };
              M2.style.height = b2 + "em", d2.push(M2);
            }
            return { span: Dt.makeSpan(["stretchy"], d2, e2), minWidth: x2, height: b2 };
          }(), a2 = r2.span, n2 = r2.minWidth, i2 = r2.height;
          return a2.height = i2, a2.style.height = i2 + "em", n2 > 0 && (a2.style.minWidth = n2 + "em"), a2;
        }, Ee = function(t2, e2) {
          var r2, a2, n2, i2 = Vt(t2, "supsub");
          i2 ? (r2 = (a2 = Ft(i2.base, "accent")).base, i2.base = r2, n2 = function(t3) {
            if (t3 instanceof N) return t3;
            throw new Error("Expected span<HtmlDomNode> but got " + String(t3) + ".");
          }(ue(i2, e2)), i2.base = a2) : r2 = (a2 = Ft(t2, "accent")).base;
          var o2 = ue(r2, e2.havingCrampedStyle()), s2 = 0;
          if (a2.isShifty && c.isCharacterBox(r2)) {
            var h2 = c.getBaseElem(r2);
            s2 = D(ue(h2, e2.havingCrampedStyle())).skew;
          }
          var l2, m2 = Math.min(o2.height, e2.fontMetrics().xHeight);
          if (a2.isStretchy) l2 = Oe(a2, e2), l2 = Dt.makeVList({ positionType: "firstBaseline", children: [{ type: "elem", elem: o2 }, { type: "elem", elem: l2, wrapperClasses: ["svg-align"], wrapperStyle: s2 > 0 ? { width: "calc(100% - " + 2 * s2 + "em)", marginLeft: 2 * s2 + "em" } : void 0 }] }, e2);
          else {
            var u2, p2;
            "\\vec" === a2.label ? (u2 = Dt.staticSvg("vec", e2), p2 = Dt.svgData.vec[1]) : ((u2 = D(u2 = Dt.makeOrd({ mode: a2.mode, text: a2.label }, e2, "textord"))).italic = 0, p2 = u2.width), l2 = Dt.makeSpan(["accent-body"], [u2]);
            var d2 = "\\textcircled" === a2.label;
            d2 && (l2.classes.push("accent-full"), m2 = o2.height);
            var f2 = s2;
            d2 || (f2 -= p2 / 2), l2.style.left = f2 + "em", "\\textcircled" === a2.label && (l2.style.top = ".2em"), l2 = Dt.makeVList({ positionType: "firstBaseline", children: [{ type: "elem", elem: o2 }, { type: "kern", size: -m2 }, { type: "elem", elem: l2 }] }, e2);
          }
          var g2 = Dt.makeSpan(["mord", "accent"], [l2], e2);
          return n2 ? (n2.children[0] = g2, n2.height = Math.max(g2.height, n2.height), n2.classes[0] = "mord", n2) : g2;
        }, Le = function(t2, e2) {
          var r2 = t2.isStretchy ? Re(t2.label) : new ve.MathNode("mo", [be(t2.label, t2.mode)]), a2 = new ve.MathNode("mover", [Me(t2.base, e2), r2]);
          return a2.setAttribute("accent", "true"), a2;
        }, He = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map(function(t2) {
          return "\\" + t2;
        }).join("|"));
        Qt({ type: "accent", names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = e2[0], a2 = !He.test(t2.funcName), n2 = !a2 || "\\widehat" === t2.funcName || "\\widetilde" === t2.funcName || "\\widecheck" === t2.funcName;
          return { type: "accent", mode: t2.parser.mode, label: t2.funcName, isStretchy: a2, isShifty: n2, base: r2 };
        }, htmlBuilder: Ee, mathmlBuilder: Le }), Qt({ type: "accent", names: ["\\'", "\\`", "\\^", "\\~", "\\=", "\\u", "\\.", '\\"', "\\r", "\\H", "\\v", "\\textcircled"], props: { numArgs: 1, allowedInText: true, allowedInMath: false }, handler: function(t2, e2) {
          var r2 = e2[0];
          return { type: "accent", mode: t2.parser.mode, label: t2.funcName, isStretchy: false, isShifty: true, base: r2 };
        }, htmlBuilder: Ee, mathmlBuilder: Le }), Qt({ type: "accentUnder", names: ["\\underleftarrow", "\\underrightarrow", "\\underleftrightarrow", "\\undergroup", "\\underlinesegment", "\\utilde"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.funcName, n2 = e2[0];
          return { type: "accentUnder", mode: r2.mode, label: a2, base: n2 };
        }, htmlBuilder: function(t2, e2) {
          var r2 = ue(t2.base, e2), a2 = Oe(t2, e2), n2 = "\\utilde" === t2.label ? 0.12 : 0, i2 = Dt.makeVList({ positionType: "bottom", positionData: a2.height + n2, children: [{ type: "elem", elem: a2, wrapperClasses: ["svg-align"] }, { type: "kern", size: n2 }, { type: "elem", elem: r2 }] }, e2);
          return Dt.makeSpan(["mord", "accentunder"], [i2], e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = Re(t2.label), a2 = new ve.MathNode("munder", [Me(t2.base, e2), r2]);
          return a2.setAttribute("accentunder", "true"), a2;
        } });
        var Pe = function(t2) {
          var e2 = new ve.MathNode("mpadded", t2 ? [t2] : []);
          return e2.setAttribute("width", "+0.6em"), e2.setAttribute("lspace", "0.3em"), e2;
        };
        Qt({ type: "xArrow", names: ["\\xleftarrow", "\\xrightarrow", "\\xLeftarrow", "\\xRightarrow", "\\xleftrightarrow", "\\xLeftrightarrow", "\\xhookleftarrow", "\\xhookrightarrow", "\\xmapsto", "\\xrightharpoondown", "\\xrightharpoonup", "\\xleftharpoondown", "\\xleftharpoonup", "\\xrightleftharpoons", "\\xleftrightharpoons", "\\xlongequal", "\\xtwoheadrightarrow", "\\xtwoheadleftarrow", "\\xtofrom", "\\xrightleftarrows", "\\xrightequilibrium", "\\xleftequilibrium"], props: { numArgs: 1, numOptionalArgs: 1 }, handler: function(t2, e2, r2) {
          var a2 = t2.parser, n2 = t2.funcName;
          return { type: "xArrow", mode: a2.mode, label: n2, body: e2[0], below: r2[0] };
        }, htmlBuilder: function(t2, e2) {
          var r2, a2 = e2.style, n2 = e2.havingStyle(a2.sup()), i2 = Dt.wrapFragment(ue(t2.body, n2, e2), e2);
          i2.classes.push("x-arrow-pad"), t2.below && (n2 = e2.havingStyle(a2.sub()), (r2 = Dt.wrapFragment(ue(t2.below, n2, e2), e2)).classes.push("x-arrow-pad"));
          var o2, s2 = Oe(t2, e2), h2 = -e2.fontMetrics().axisHeight + 0.5 * s2.height, l2 = -e2.fontMetrics().axisHeight - 0.5 * s2.height - 0.111;
          if ((i2.depth > 0.25 || "\\xleftequilibrium" === t2.label) && (l2 -= i2.depth), r2) {
            var m2 = -e2.fontMetrics().axisHeight + r2.height + 0.5 * s2.height + 0.111;
            o2 = Dt.makeVList({ positionType: "individualShift", children: [{ type: "elem", elem: i2, shift: l2 }, { type: "elem", elem: s2, shift: h2 }, { type: "elem", elem: r2, shift: m2 }] }, e2);
          } else o2 = Dt.makeVList({ positionType: "individualShift", children: [{ type: "elem", elem: i2, shift: l2 }, { type: "elem", elem: s2, shift: h2 }] }, e2);
          return o2.children[0].children[0].children[1].classes.push("svg-align"), Dt.makeSpan(["mrel", "x-arrow"], [o2], e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2, a2 = Re(t2.label);
          if (t2.body) {
            var n2 = Pe(Me(t2.body, e2));
            if (t2.below) {
              var i2 = Pe(Me(t2.below, e2));
              r2 = new ve.MathNode("munderover", [a2, i2, n2]);
            } else r2 = new ve.MathNode("mover", [a2, n2]);
          } else if (t2.below) {
            var o2 = Pe(Me(t2.below, e2));
            r2 = new ve.MathNode("munder", [a2, o2]);
          } else r2 = Pe(), r2 = new ve.MathNode("mover", [a2, r2]);
          return r2;
        } }), Qt({ type: "textord", names: ["\\@char"], props: { numArgs: 1, allowedInText: true }, handler: function(t2, e2) {
          for (var r2 = t2.parser, a2 = Ft(e2[0], "ordgroup").body, n2 = "", i2 = 0; i2 < a2.length; i2++) {
            n2 += Ft(a2[i2], "textord").text;
          }
          var s2 = parseInt(n2);
          if (isNaN(s2)) throw new o("\\@char has non-numeric argument " + n2);
          return { type: "textord", mode: r2.mode, text: String.fromCharCode(s2) };
        } });
        var De = function(t2, e2) {
          var r2 = se(t2.body, e2.withColor(t2.color), false);
          return Dt.makeFragment(r2);
        }, Fe = function(t2, e2) {
          var r2 = ke(t2.body, e2.withColor(t2.color)), a2 = new ve.MathNode("mstyle", r2);
          return a2.setAttribute("mathcolor", t2.color), a2;
        };
        Qt({ type: "color", names: ["\\textcolor"], props: { numArgs: 2, allowedInText: true, greediness: 3, argTypes: ["color", "original"] }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = Ft(e2[0], "color-token").color, n2 = e2[1];
          return { type: "color", mode: r2.mode, color: a2, body: ee(n2) };
        }, htmlBuilder: De, mathmlBuilder: Fe }), Qt({ type: "color", names: ["\\color"], props: { numArgs: 1, allowedInText: true, greediness: 3, argTypes: ["color"] }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.breakOnTokenText, n2 = Ft(e2[0], "color-token").color;
          r2.gullet.macros.set("\\current@color", n2);
          var i2 = r2.parseExpression(true, a2);
          return { type: "color", mode: r2.mode, color: n2, body: i2 };
        }, htmlBuilder: De, mathmlBuilder: Fe }), Qt({ type: "cr", names: ["\\cr", "\\newline"], props: { numArgs: 0, numOptionalArgs: 1, argTypes: ["size"], allowedInText: true }, handler: function(t2, e2, r2) {
          var a2 = t2.parser, n2 = t2.funcName, i2 = r2[0], o2 = "\\cr" === n2, s2 = false;
          return o2 || (s2 = !a2.settings.displayMode || !a2.settings.useStrictBehavior("newLineInDisplayMode", "In LaTeX, \\\\ or \\newline does nothing in display mode")), { type: "cr", mode: a2.mode, newLine: s2, newRow: o2, size: i2 && Ft(i2, "size").value };
        }, htmlBuilder: function(t2, e2) {
          if (t2.newRow) throw new o("\\cr valid only within a tabular/array environment");
          var r2 = Dt.makeSpan(["mspace"], [], e2);
          return t2.newLine && (r2.classes.push("newline"), t2.size && (r2.style.marginTop = Tt(t2.size, e2) + "em")), r2;
        }, mathmlBuilder: function(t2, e2) {
          var r2 = new ve.MathNode("mspace");
          return t2.newLine && (r2.setAttribute("linebreak", "newline"), t2.size && r2.setAttribute("height", Tt(t2.size, e2) + "em")), r2;
        } });
        var Ve = function(t2, e2, r2) {
          var a2 = G(j.math[t2] && j.math[t2].replace || t2, e2, r2);
          if (!a2) throw new Error("Unsupported symbol " + t2 + " and font size " + e2 + ".");
          return a2;
        }, Ue = function(t2, e2, r2, a2) {
          var n2 = r2.havingBaseStyle(e2), i2 = Dt.makeSpan(a2.concat(n2.sizingClasses(r2)), [t2], r2), o2 = n2.sizeMultiplier / r2.sizeMultiplier;
          return i2.height *= o2, i2.depth *= o2, i2.maxFontSize = n2.sizeMultiplier, i2;
        }, Ge = function(t2, e2, r2) {
          var a2 = e2.havingBaseStyle(r2), n2 = (1 - e2.sizeMultiplier / a2.sizeMultiplier) * e2.fontMetrics().axisHeight;
          t2.classes.push("delimcenter"), t2.style.top = n2 + "em", t2.height -= n2, t2.depth += n2;
        }, Ye = function(t2, e2, r2, a2, n2, i2) {
          var o2 = function(t3, e3, r3, a3) {
            return Dt.makeSymbol(t3, "Size" + e3 + "-Regular", r3, a3);
          }(t2, e2, n2, a2), s2 = Ue(Dt.makeSpan(["delimsizing", "size" + e2], [o2], a2), w.TEXT, a2, i2);
          return r2 && Ge(s2, a2, w.TEXT), s2;
        }, We = function(t2, e2, r2) {
          var a2;
          return a2 = "Size1-Regular" === e2 ? "delim-size1" : "delim-size4", { type: "elem", elem: Dt.makeSpan(["delimsizinginner", a2], [Dt.makeSpan([], [Dt.makeSymbol(t2, e2, r2)])]) };
        }, Xe = { type: "kern", size: -5e-3 }, _e = function(t2, e2, r2, a2, n2, i2) {
          var o2, s2, h2, l2;
          o2 = h2 = l2 = t2, s2 = null;
          var m2 = "Size1-Regular";
          "\\uparrow" === t2 ? h2 = l2 = "⏐" : "\\Uparrow" === t2 ? h2 = l2 = "‖" : "\\downarrow" === t2 ? o2 = h2 = "⏐" : "\\Downarrow" === t2 ? o2 = h2 = "‖" : "\\updownarrow" === t2 ? (o2 = "\\uparrow", h2 = "⏐", l2 = "\\downarrow") : "\\Updownarrow" === t2 ? (o2 = "\\Uparrow", h2 = "‖", l2 = "\\Downarrow") : "[" === t2 || "\\lbrack" === t2 ? (o2 = "⎡", h2 = "⎢", l2 = "⎣", m2 = "Size4-Regular") : "]" === t2 || "\\rbrack" === t2 ? (o2 = "⎤", h2 = "⎥", l2 = "⎦", m2 = "Size4-Regular") : "\\lfloor" === t2 || "⌊" === t2 ? (h2 = o2 = "⎢", l2 = "⎣", m2 = "Size4-Regular") : "\\lceil" === t2 || "⌈" === t2 ? (o2 = "⎡", h2 = l2 = "⎢", m2 = "Size4-Regular") : "\\rfloor" === t2 || "⌋" === t2 ? (h2 = o2 = "⎥", l2 = "⎦", m2 = "Size4-Regular") : "\\rceil" === t2 || "⌉" === t2 ? (o2 = "⎤", h2 = l2 = "⎥", m2 = "Size4-Regular") : "(" === t2 || "\\lparen" === t2 ? (o2 = "⎛", h2 = "⎜", l2 = "⎝", m2 = "Size4-Regular") : ")" === t2 || "\\rparen" === t2 ? (o2 = "⎞", h2 = "⎟", l2 = "⎠", m2 = "Size4-Regular") : "\\{" === t2 || "\\lbrace" === t2 ? (o2 = "⎧", s2 = "⎨", l2 = "⎩", h2 = "⎪", m2 = "Size4-Regular") : "\\}" === t2 || "\\rbrace" === t2 ? (o2 = "⎫", s2 = "⎬", l2 = "⎭", h2 = "⎪", m2 = "Size4-Regular") : "\\lgroup" === t2 || "⟮" === t2 ? (o2 = "⎧", l2 = "⎩", h2 = "⎪", m2 = "Size4-Regular") : "\\rgroup" === t2 || "⟯" === t2 ? (o2 = "⎫", l2 = "⎭", h2 = "⎪", m2 = "Size4-Regular") : "\\lmoustache" === t2 || "⎰" === t2 ? (o2 = "⎧", l2 = "⎭", h2 = "⎪", m2 = "Size4-Regular") : "\\rmoustache" !== t2 && "⎱" !== t2 || (o2 = "⎫", l2 = "⎩", h2 = "⎪", m2 = "Size4-Regular");
          var c2 = Ve(o2, m2, n2), u2 = c2.height + c2.depth, p2 = Ve(h2, m2, n2), d2 = p2.height + p2.depth, f2 = Ve(l2, m2, n2), g2 = f2.height + f2.depth, x2 = 0, v2 = 1;
          if (null !== s2) {
            var b2 = Ve(s2, m2, n2);
            x2 = b2.height + b2.depth, v2 = 2;
          }
          var y2 = u2 + g2 + x2, k2 = Math.max(0, Math.ceil((e2 - y2) / (v2 * d2))), S2 = y2 + k2 * v2 * d2, M2 = a2.fontMetrics().axisHeight;
          r2 && (M2 *= a2.sizeMultiplier);
          var z2 = S2 / 2 - M2, A2 = 5e-3 * (k2 + 1) - d2, T2 = [];
          if (T2.push(We(l2, m2, n2)), null === s2) for (var B2 = 0; B2 < k2; B2++) T2.push(Xe), T2.push(We(h2, m2, n2));
          else {
            for (var C2 = 0; C2 < k2; C2++) T2.push(Xe), T2.push(We(h2, m2, n2));
            T2.push({ type: "kern", size: A2 }), T2.push(We(h2, m2, n2)), T2.push(Xe), T2.push(We(s2, m2, n2));
            for (var q2 = 0; q2 < k2; q2++) T2.push(Xe), T2.push(We(h2, m2, n2));
          }
          T2.push({ type: "kern", size: A2 }), T2.push(We(h2, m2, n2)), T2.push(Xe), T2.push(We(o2, m2, n2));
          var N2 = a2.havingBaseStyle(w.TEXT), I2 = Dt.makeVList({ positionType: "bottom", positionData: z2, children: T2 }, N2);
          return Ue(Dt.makeSpan(["delimsizing", "mult"], [I2], N2), w.TEXT, a2, i2);
        }, je = function(t2, e2, r2, a2, n2) {
          var i2 = function(t3, e3, r3) {
            e3 *= 1e3;
            var a3 = "";
            switch (t3) {
              case "sqrtMain":
                a3 = function(t4, e4) {
                  return "M95," + (622 + t4 + e4) + "\nc-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14\nc0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54\nc44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10\ns173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429\nc69,-144,104.5,-217.7,106.5,-221\nl" + t4 / 2.075 + " -" + t4 + "\nc5.3,-9.3,12,-14,20,-14\nH400000v" + (40 + t4) + "H845.2724\ns-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7\nc-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z\nM" + (834 + t4) + " " + e4 + "h400000v" + (40 + t4) + "h-400000z";
                }(e3, 80);
                break;
              case "sqrtSize1":
                a3 = function(t4, e4) {
                  return "M263," + (601 + t4 + e4) + "c0.7,0,18,39.7,52,119\nc34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120\nc340,-704.7,510.7,-1060.3,512,-1067\nl" + t4 / 2.084 + " -" + t4 + "\nc4.7,-7.3,11,-11,19,-11\nH40000v" + (40 + t4) + "H1012.3\ns-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232\nc-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1\ns-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26\nc-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z\nM" + (1001 + t4) + " " + e4 + "h400000v" + (40 + t4) + "h-400000z";
                }(e3, 80);
                break;
              case "sqrtSize2":
                a3 = function(t4, e4) {
                  return "M983 " + (10 + t4 + e4) + "\nl" + t4 / 3.13 + " -" + t4 + "\nc4,-6.7,10,-10,18,-10 H400000v" + (40 + t4) + "\nH1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7\ns-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744\nc-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30\nc26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722\nc56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5\nc53.7,-170.3,84.5,-266.8,92.5,-289.5z\nM" + (1001 + t4) + " " + e4 + "h400000v" + (40 + t4) + "h-400000z";
                }(e3, 80);
                break;
              case "sqrtSize3":
                a3 = function(t4, e4) {
                  return "M424," + (2398 + t4 + e4) + "\nc-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514\nc0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20\ns-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121\ns209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081\nl" + t4 / 4.223 + " -" + t4 + "c4,-6.7,10,-10,18,-10 H400000\nv" + (40 + t4) + "H1014.6\ns-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185\nc-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2z M" + (1001 + t4) + " " + e4 + "\nh400000v" + (40 + t4) + "h-400000z";
                }(e3, 80);
                break;
              case "sqrtSize4":
                a3 = function(t4, e4) {
                  return "M473," + (2713 + t4 + e4) + "\nc339.3,-1799.3,509.3,-2700,510,-2702 l" + t4 / 5.298 + " -" + t4 + "\nc3.3,-7.3,9.3,-11,18,-11 H400000v" + (40 + t4) + "H1017.7\ns-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200\nc0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26\ns76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,\n606zM" + (1001 + t4) + " " + e4 + "h400000v" + (40 + t4) + "H1017.7z";
                }(e3, 80);
                break;
              case "sqrtTall":
                a3 = function(t4, e4, r4) {
                  return "M702 " + (t4 + e4) + "H400000" + (40 + t4) + "\nH742v" + (r4 - 54 - e4 - t4) + "l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1\nh-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170\nc-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667\n219 661 l218 661zM702 " + e4 + "H400000v" + (40 + t4) + "H742z";
                }(e3, 80, r3);
            }
            return a3;
          }(t2, a2, r2), o2 = new H(t2, i2), s2 = new L([o2], { width: "400em", height: e2 + "em", viewBox: "0 0 400000 " + r2, preserveAspectRatio: "xMinYMin slice" });
          return Dt.makeSvgSpan(["hide-tail"], [s2], n2);
        }, $e = ["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "⌊", "⌋", "\\lceil", "\\rceil", "⌈", "⌉", "\\surd"], Ze = ["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "⟮", "⟯", "\\lmoustache", "\\rmoustache", "⎰", "⎱"], Ke = ["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"], Je = [0, 1.2, 1.8, 2.4, 3], Qe = [{ type: "small", style: w.SCRIPTSCRIPT }, { type: "small", style: w.SCRIPT }, { type: "small", style: w.TEXT }, { type: "large", size: 1 }, { type: "large", size: 2 }, { type: "large", size: 3 }, { type: "large", size: 4 }], tr = [{ type: "small", style: w.SCRIPTSCRIPT }, { type: "small", style: w.SCRIPT }, { type: "small", style: w.TEXT }, { type: "stack" }], er = [{ type: "small", style: w.SCRIPTSCRIPT }, { type: "small", style: w.SCRIPT }, { type: "small", style: w.TEXT }, { type: "large", size: 1 }, { type: "large", size: 2 }, { type: "large", size: 3 }, { type: "large", size: 4 }, { type: "stack" }], rr = function(t2) {
          if ("small" === t2.type) return "Main-Regular";
          if ("large" === t2.type) return "Size" + t2.size + "-Regular";
          if ("stack" === t2.type) return "Size4-Regular";
          throw new Error("Add support for delim type '" + t2.type + "' here.");
        }, ar = function(t2, e2, r2, a2) {
          for (var n2 = Math.min(2, 3 - a2.style.size); n2 < r2.length && "stack" !== r2[n2].type; n2++) {
            var i2 = Ve(t2, rr(r2[n2]), "math"), o2 = i2.height + i2.depth;
            if ("small" === r2[n2].type && (o2 *= a2.havingBaseStyle(r2[n2].style).sizeMultiplier), o2 > e2) return r2[n2];
          }
          return r2[r2.length - 1];
        }, nr = function(t2, e2, r2, a2, n2, i2) {
          var o2;
          "<" === t2 || "\\lt" === t2 || "⟨" === t2 ? t2 = "\\langle" : ">" !== t2 && "\\gt" !== t2 && "⟩" !== t2 || (t2 = "\\rangle"), o2 = c.contains(Ke, t2) ? Qe : c.contains($e, t2) ? er : tr;
          var s2 = ar(t2, e2, o2, a2);
          return "small" === s2.type ? function(t3, e3, r3, a3, n3, i3) {
            var o3 = Dt.makeSymbol(t3, "Main-Regular", n3, a3), s3 = Ue(o3, e3, a3, i3);
            return r3 && Ge(s3, a3, e3), s3;
          }(t2, s2.style, r2, a2, n2, i2) : "large" === s2.type ? Ye(t2, s2.size, r2, a2, n2, i2) : _e(t2, e2, r2, a2, n2, i2);
        }, ir = function(t2, e2) {
          var r2, a2, n2 = e2.havingBaseSizing(), i2 = ar("\\surd", t2 * n2.sizeMultiplier, er, n2), o2 = n2.sizeMultiplier, s2 = Math.max(0, e2.minRuleThickness - e2.fontMetrics().sqrtRuleThickness), h2 = 0, l2 = 0, m2 = 0;
          return "small" === i2.type ? (t2 < 1 ? o2 = 1 : t2 < 1.4 && (o2 = 0.7), l2 = (1 + s2) / o2, (r2 = je("sqrtMain", h2 = (1 + s2 + 0.08) / o2, m2 = 1e3 + 1e3 * s2 + 80, s2, e2)).style.minWidth = "0.853em", a2 = 0.833 / o2) : "large" === i2.type ? (m2 = 1080 * Je[i2.size], l2 = (Je[i2.size] + s2) / o2, h2 = (Je[i2.size] + s2 + 0.08) / o2, (r2 = je("sqrtSize" + i2.size, h2, m2, s2, e2)).style.minWidth = "1.02em", a2 = 1 / o2) : (h2 = t2 + s2 + 0.08, l2 = t2 + s2, m2 = Math.floor(1e3 * t2 + s2) + 80, (r2 = je("sqrtTall", h2, m2, s2, e2)).style.minWidth = "0.742em", a2 = 1.056), r2.height = l2, r2.style.height = h2 + "em", { span: r2, advanceWidth: a2, ruleWidth: (e2.fontMetrics().sqrtRuleThickness + s2) * o2 };
        }, or = function(t2, e2, r2, a2, n2) {
          if ("<" === t2 || "\\lt" === t2 || "⟨" === t2 ? t2 = "\\langle" : ">" !== t2 && "\\gt" !== t2 && "⟩" !== t2 || (t2 = "\\rangle"), c.contains($e, t2) || c.contains(Ke, t2)) return Ye(t2, e2, false, r2, a2, n2);
          if (c.contains(Ze, t2)) return _e(t2, Je[e2], false, r2, a2, n2);
          throw new o("Illegal delimiter: '" + t2 + "'");
        }, sr = nr, hr = function(t2, e2, r2, a2, n2, i2) {
          var o2 = a2.fontMetrics().axisHeight * a2.sizeMultiplier, s2 = 5 / a2.fontMetrics().ptPerEm, h2 = Math.max(e2 - o2, r2 + o2), l2 = Math.max(h2 / 500 * 901, 2 * h2 - s2);
          return nr(t2, l2, true, a2, n2, i2);
        }, lr = { "\\bigl": { mclass: "mopen", size: 1 }, "\\Bigl": { mclass: "mopen", size: 2 }, "\\biggl": { mclass: "mopen", size: 3 }, "\\Biggl": { mclass: "mopen", size: 4 }, "\\bigr": { mclass: "mclose", size: 1 }, "\\Bigr": { mclass: "mclose", size: 2 }, "\\biggr": { mclass: "mclose", size: 3 }, "\\Biggr": { mclass: "mclose", size: 4 }, "\\bigm": { mclass: "mrel", size: 1 }, "\\Bigm": { mclass: "mrel", size: 2 }, "\\biggm": { mclass: "mrel", size: 3 }, "\\Biggm": { mclass: "mrel", size: 4 }, "\\big": { mclass: "mord", size: 1 }, "\\Big": { mclass: "mord", size: 2 }, "\\bigg": { mclass: "mord", size: 3 }, "\\Bigg": { mclass: "mord", size: 4 } }, mr = ["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "⌊", "⌋", "\\lceil", "\\rceil", "⌈", "⌉", "<", ">", "\\langle", "⟨", "\\rangle", "⟩", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "⟮", "⟯", "\\lmoustache", "\\rmoustache", "⎰", "⎱", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."];
        function cr(t2, e2) {
          var r2 = Yt(t2);
          if (r2 && c.contains(mr, r2.text)) return r2;
          throw new o("Invalid delimiter: '" + (r2 ? r2.text : JSON.stringify(t2)) + "' after '" + e2.funcName + "'", t2);
        }
        function ur(t2) {
          if (!t2.body) throw new Error("Bug: The leftright ParseNode wasn't fully parsed.");
        }
        Qt({ type: "delimsizing", names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = cr(e2[0], t2);
          return { type: "delimsizing", mode: t2.parser.mode, size: lr[t2.funcName].size, mclass: lr[t2.funcName].mclass, delim: r2.text };
        }, htmlBuilder: function(t2, e2) {
          return "." === t2.delim ? Dt.makeSpan([t2.mclass]) : or(t2.delim, t2.size, e2, t2.mode, [t2.mclass]);
        }, mathmlBuilder: function(t2) {
          var e2 = [];
          "." !== t2.delim && e2.push(be(t2.delim, t2.mode));
          var r2 = new ve.MathNode("mo", e2);
          return "mopen" === t2.mclass || "mclose" === t2.mclass ? r2.setAttribute("fence", "true") : r2.setAttribute("fence", "false"), r2;
        } }), Qt({ type: "leftright-right", names: ["\\right"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = t2.parser.gullet.macros.get("\\current@color");
          if (r2 && "string" != typeof r2) throw new o("\\current@color set to non-string in \\right");
          return { type: "leftright-right", mode: t2.parser.mode, delim: cr(e2[0], t2).text, color: r2 };
        } }), Qt({ type: "leftright", names: ["\\left"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = cr(e2[0], t2), a2 = t2.parser;
          ++a2.leftrightDepth;
          var n2 = a2.parseExpression(false);
          --a2.leftrightDepth, a2.expect("\\right", false);
          var i2 = Ft(a2.parseFunction(), "leftright-right");
          return { type: "leftright", mode: a2.mode, body: n2, left: r2.text, right: i2.delim, rightColor: i2.color };
        }, htmlBuilder: function(t2, e2) {
          ur(t2);
          for (var r2, a2, n2 = se(t2.body, e2, true, ["mopen", "mclose"]), i2 = 0, o2 = 0, s2 = false, h2 = 0; h2 < n2.length; h2++) n2[h2].isMiddle ? s2 = true : (i2 = Math.max(n2[h2].height, i2), o2 = Math.max(n2[h2].depth, o2));
          if (i2 *= e2.sizeMultiplier, o2 *= e2.sizeMultiplier, r2 = "." === t2.left ? ce(e2, ["mopen"]) : hr(t2.left, i2, o2, e2, t2.mode, ["mopen"]), n2.unshift(r2), s2) for (var l2 = 1; l2 < n2.length; l2++) {
            var m2 = n2[l2].isMiddle;
            m2 && (n2[l2] = hr(m2.delim, i2, o2, m2.options, t2.mode, []));
          }
          if ("." === t2.right) a2 = ce(e2, ["mclose"]);
          else {
            var c2 = t2.rightColor ? e2.withColor(t2.rightColor) : e2;
            a2 = hr(t2.right, i2, o2, c2, t2.mode, ["mclose"]);
          }
          return n2.push(a2), Dt.makeSpan(["minner"], n2, e2);
        }, mathmlBuilder: function(t2, e2) {
          ur(t2);
          var r2 = ke(t2.body, e2);
          if ("." !== t2.left) {
            var a2 = new ve.MathNode("mo", [be(t2.left, t2.mode)]);
            a2.setAttribute("fence", "true"), r2.unshift(a2);
          }
          if ("." !== t2.right) {
            var n2 = new ve.MathNode("mo", [be(t2.right, t2.mode)]);
            n2.setAttribute("fence", "true"), t2.rightColor && n2.setAttribute("mathcolor", t2.rightColor), r2.push(n2);
          }
          return ye(r2);
        } }), Qt({ type: "middle", names: ["\\middle"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = cr(e2[0], t2);
          if (!t2.parser.leftrightDepth) throw new o("\\middle without preceding \\left", r2);
          return { type: "middle", mode: t2.parser.mode, delim: r2.text };
        }, htmlBuilder: function(t2, e2) {
          var r2;
          if ("." === t2.delim) r2 = ce(e2, []);
          else {
            r2 = or(t2.delim, 1, e2, t2.mode, []);
            var a2 = { delim: t2.delim, options: e2 };
            r2.isMiddle = a2;
          }
          return r2;
        }, mathmlBuilder: function(t2, e2) {
          var r2 = "\\vert" === t2.delim || "|" === t2.delim ? be("|", "text") : be(t2.delim, t2.mode), a2 = new ve.MathNode("mo", [r2]);
          return a2.setAttribute("fence", "true"), a2.setAttribute("lspace", "0.05em"), a2.setAttribute("rspace", "0.05em"), a2;
        } });
        var pr = function(t2, e2) {
          var r2, a2, n2 = Dt.wrapFragment(ue(t2.body, e2), e2), i2 = t2.label.substr(1), o2 = e2.sizeMultiplier, s2 = 0, h2 = c.isCharacterBox(t2.body);
          if ("sout" === i2) (r2 = Dt.makeSpan(["stretchy", "sout"])).height = e2.fontMetrics().defaultRuleThickness / o2, s2 = -0.5 * e2.fontMetrics().xHeight;
          else {
            /cancel/.test(i2) ? h2 || n2.classes.push("cancel-pad") : n2.classes.push("boxpad");
            var l2 = 0, m2 = 0;
            /box/.test(i2) ? (m2 = Math.max(e2.fontMetrics().fboxrule, e2.minRuleThickness), l2 = e2.fontMetrics().fboxsep + ("colorbox" === i2 ? 0 : m2)) : l2 = h2 ? 0.2 : 0, r2 = Ie(n2, i2, l2, e2), /fbox|boxed|fcolorbox/.test(i2) && (r2.style.borderStyle = "solid", r2.style.borderWidth = m2 + "em"), s2 = n2.depth + l2, t2.backgroundColor && (r2.style.backgroundColor = t2.backgroundColor, t2.borderColor && (r2.style.borderColor = t2.borderColor));
          }
          return a2 = t2.backgroundColor ? Dt.makeVList({ positionType: "individualShift", children: [{ type: "elem", elem: r2, shift: s2 }, { type: "elem", elem: n2, shift: 0 }] }, e2) : Dt.makeVList({ positionType: "individualShift", children: [{ type: "elem", elem: n2, shift: 0 }, { type: "elem", elem: r2, shift: s2, wrapperClasses: /cancel/.test(i2) ? ["svg-align"] : [] }] }, e2), /cancel/.test(i2) && (a2.height = n2.height, a2.depth = n2.depth), /cancel/.test(i2) && !h2 ? Dt.makeSpan(["mord", "cancel-lap"], [a2], e2) : Dt.makeSpan(["mord"], [a2], e2);
        }, dr = function(t2, e2) {
          var r2 = 0, a2 = new ve.MathNode(t2.label.indexOf("colorbox") > -1 ? "mpadded" : "menclose", [Me(t2.body, e2)]);
          switch (t2.label) {
            case "\\cancel":
              a2.setAttribute("notation", "updiagonalstrike");
              break;
            case "\\bcancel":
              a2.setAttribute("notation", "downdiagonalstrike");
              break;
            case "\\sout":
              a2.setAttribute("notation", "horizontalstrike");
              break;
            case "\\fbox":
              a2.setAttribute("notation", "box");
              break;
            case "\\fcolorbox":
            case "\\colorbox":
              if (r2 = e2.fontMetrics().fboxsep * e2.fontMetrics().ptPerEm, a2.setAttribute("width", "+" + 2 * r2 + "pt"), a2.setAttribute("height", "+" + 2 * r2 + "pt"), a2.setAttribute("lspace", r2 + "pt"), a2.setAttribute("voffset", r2 + "pt"), "\\fcolorbox" === t2.label) {
                var n2 = Math.max(e2.fontMetrics().fboxrule, e2.minRuleThickness);
                a2.setAttribute("style", "border: " + n2 + "em solid " + String(t2.borderColor));
              }
              break;
            case "\\xcancel":
              a2.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
          }
          return t2.backgroundColor && a2.setAttribute("mathbackground", t2.backgroundColor), a2;
        };
        Qt({ type: "enclose", names: ["\\colorbox"], props: { numArgs: 2, allowedInText: true, greediness: 3, argTypes: ["color", "text"] }, handler: function(t2, e2, r2) {
          var a2 = t2.parser, n2 = t2.funcName, i2 = Ft(e2[0], "color-token").color, o2 = e2[1];
          return { type: "enclose", mode: a2.mode, label: n2, backgroundColor: i2, body: o2 };
        }, htmlBuilder: pr, mathmlBuilder: dr }), Qt({ type: "enclose", names: ["\\fcolorbox"], props: { numArgs: 3, allowedInText: true, greediness: 3, argTypes: ["color", "color", "text"] }, handler: function(t2, e2, r2) {
          var a2 = t2.parser, n2 = t2.funcName, i2 = Ft(e2[0], "color-token").color, o2 = Ft(e2[1], "color-token").color, s2 = e2[2];
          return { type: "enclose", mode: a2.mode, label: n2, backgroundColor: o2, borderColor: i2, body: s2 };
        }, htmlBuilder: pr, mathmlBuilder: dr }), Qt({ type: "enclose", names: ["\\fbox"], props: { numArgs: 1, argTypes: ["hbox"], allowedInText: true }, handler: function(t2, e2) {
          return { type: "enclose", mode: t2.parser.mode, label: "\\fbox", body: e2[0] };
        } }), Qt({ type: "enclose", names: ["\\cancel", "\\bcancel", "\\xcancel", "\\sout"], props: { numArgs: 1 }, handler: function(t2, e2, r2) {
          var a2 = t2.parser, n2 = t2.funcName, i2 = e2[0];
          return { type: "enclose", mode: a2.mode, label: n2, body: i2 };
        }, htmlBuilder: pr, mathmlBuilder: dr });
        var fr = {};
        function gr(t2) {
          for (var e2 = t2.type, r2 = t2.names, a2 = t2.props, n2 = t2.handler, i2 = t2.htmlBuilder, o2 = t2.mathmlBuilder, s2 = { type: e2, numArgs: a2.numArgs || 0, greediness: 1, allowedInText: false, numOptionalArgs: 0, handler: n2 }, h2 = 0; h2 < r2.length; ++h2) fr[r2[h2]] = s2;
          i2 && (Kt[e2] = i2), o2 && (Jt[e2] = o2);
        }
        function xr(t2) {
          var e2 = [];
          t2.consumeSpaces();
          for (var r2 = t2.fetch().text; "\\hline" === r2 || "\\hdashline" === r2; ) t2.consume(), e2.push("\\hdashline" === r2), t2.consumeSpaces(), r2 = t2.fetch().text;
          return e2;
        }
        function vr(t2, e2, r2) {
          var a2 = e2.hskipBeforeAndAfter, n2 = e2.addJot, i2 = e2.cols, s2 = e2.arraystretch, h2 = e2.colSeparationType;
          if (t2.gullet.beginGroup(), t2.gullet.macros.set("\\\\", "\\cr"), !s2) {
            var l2 = t2.gullet.expandMacroAsText("\\arraystretch");
            if (null == l2) s2 = 1;
            else if (!(s2 = parseFloat(l2)) || s2 < 0) throw new o("Invalid \\arraystretch: " + l2);
          }
          t2.gullet.beginGroup();
          var m2 = [], c2 = [m2], u2 = [], p2 = [];
          for (p2.push(xr(t2)); ; ) {
            var d2 = t2.parseExpression(false, "\\cr");
            t2.gullet.endGroup(), t2.gullet.beginGroup(), d2 = { type: "ordgroup", mode: t2.mode, body: d2 }, r2 && (d2 = { type: "styling", mode: t2.mode, style: r2, body: [d2] }), m2.push(d2);
            var f2 = t2.fetch().text;
            if ("&" === f2) t2.consume();
            else {
              if ("\\end" === f2) {
                1 === m2.length && "styling" === d2.type && 0 === d2.body[0].body.length && c2.pop(), p2.length < c2.length + 1 && p2.push([]);
                break;
              }
              if ("\\cr" !== f2) throw new o("Expected & or \\\\ or \\cr or \\end", t2.nextToken);
              var g2 = Ft(t2.parseFunction(), "cr");
              u2.push(g2.size), p2.push(xr(t2)), m2 = [], c2.push(m2);
            }
          }
          return t2.gullet.endGroup(), t2.gullet.endGroup(), { type: "array", mode: t2.mode, addJot: n2, arraystretch: s2, body: c2, cols: i2, rowGaps: u2, hskipBeforeAndAfter: a2, hLinesBeforeRow: p2, colSeparationType: h2 };
        }
        function br(t2) {
          return "d" === t2.substr(0, 1) ? "display" : "text";
        }
        var yr = function(t2, e2) {
          var r2, a2, n2 = t2.body.length, i2 = t2.hLinesBeforeRow, s2 = 0, h2 = new Array(n2), l2 = [], m2 = Math.max(e2.fontMetrics().arrayRuleWidth, e2.minRuleThickness), u2 = 1 / e2.fontMetrics().ptPerEm, p2 = 5 * u2;
          t2.colSeparationType && "small" === t2.colSeparationType && (p2 = e2.havingStyle(w.SCRIPT).sizeMultiplier / e2.sizeMultiplier * 0.2778);
          var d2 = 12 * u2, f2 = 3 * u2, g2 = t2.arraystretch * d2, x2 = 0.7 * g2, v2 = 0.3 * g2, b2 = 0;
          function y2(t3) {
            for (var e3 = 0; e3 < t3.length; ++e3) e3 > 0 && (b2 += 0.25), l2.push({ pos: b2, isDashed: t3[e3] });
          }
          for (y2(i2[0]), r2 = 0; r2 < t2.body.length; ++r2) {
            var k2 = t2.body[r2], S2 = x2, M2 = v2;
            s2 < k2.length && (s2 = k2.length);
            var z2 = new Array(k2.length);
            for (a2 = 0; a2 < k2.length; ++a2) {
              var A2 = ue(k2[a2], e2);
              M2 < A2.depth && (M2 = A2.depth), S2 < A2.height && (S2 = A2.height), z2[a2] = A2;
            }
            var T2 = t2.rowGaps[r2], B2 = 0;
            T2 && (B2 = Tt(T2, e2)) > 0 && (M2 < (B2 += v2) && (M2 = B2), B2 = 0), t2.addJot && (M2 += f2), z2.height = S2, z2.depth = M2, b2 += S2, z2.pos = b2, b2 += M2 + B2, h2[r2] = z2, y2(i2[r2 + 1]);
          }
          var C2, q2, N2 = b2 / 2 + e2.fontMetrics().axisHeight, I2 = t2.cols || [], R2 = [];
          for (a2 = 0, q2 = 0; a2 < s2 || q2 < I2.length; ++a2, ++q2) {
            for (var O2 = I2[q2] || {}, E2 = true; "separator" === O2.type; ) {
              if (E2 || ((C2 = Dt.makeSpan(["arraycolsep"], [])).style.width = e2.fontMetrics().doubleRuleSep + "em", R2.push(C2)), "|" !== O2.separator && ":" !== O2.separator) throw new o("Invalid separator type: " + O2.separator);
              var L2 = "|" === O2.separator ? "solid" : "dashed", H2 = Dt.makeSpan(["vertical-separator"], [], e2);
              H2.style.height = b2 + "em", H2.style.borderRightWidth = m2 + "em", H2.style.borderRightStyle = L2, H2.style.margin = "0 -" + m2 / 2 + "em", H2.style.verticalAlign = -(b2 - N2) + "em", R2.push(H2), O2 = I2[++q2] || {}, E2 = false;
            }
            if (!(a2 >= s2)) {
              var P2 = void 0;
              (a2 > 0 || t2.hskipBeforeAndAfter) && 0 !== (P2 = c.deflt(O2.pregap, p2)) && ((C2 = Dt.makeSpan(["arraycolsep"], [])).style.width = P2 + "em", R2.push(C2));
              var D2 = [];
              for (r2 = 0; r2 < n2; ++r2) {
                var F2 = h2[r2], V2 = F2[a2];
                if (V2) {
                  var U2 = F2.pos - N2;
                  V2.depth = F2.depth, V2.height = F2.height, D2.push({ type: "elem", elem: V2, shift: U2 });
                }
              }
              D2 = Dt.makeVList({ positionType: "individualShift", children: D2 }, e2), D2 = Dt.makeSpan(["col-align-" + (O2.align || "c")], [D2]), R2.push(D2), (a2 < s2 - 1 || t2.hskipBeforeAndAfter) && 0 !== (P2 = c.deflt(O2.postgap, p2)) && ((C2 = Dt.makeSpan(["arraycolsep"], [])).style.width = P2 + "em", R2.push(C2));
            }
          }
          if (h2 = Dt.makeSpan(["mtable"], R2), l2.length > 0) {
            for (var G2 = Dt.makeLineSpan("hline", e2, m2), Y2 = Dt.makeLineSpan("hdashline", e2, m2), W2 = [{ type: "elem", elem: h2, shift: 0 }]; l2.length > 0; ) {
              var X2 = l2.pop(), _2 = X2.pos - N2;
              X2.isDashed ? W2.push({ type: "elem", elem: Y2, shift: _2 }) : W2.push({ type: "elem", elem: G2, shift: _2 });
            }
            h2 = Dt.makeVList({ positionType: "individualShift", children: W2 }, e2);
          }
          return Dt.makeSpan(["mord"], [h2], e2);
        }, wr = { c: "center ", l: "left ", r: "right " }, kr = function(t2, e2) {
          var r2 = new ve.MathNode("mtable", t2.body.map(function(t3) {
            return new ve.MathNode("mtr", t3.map(function(t4) {
              return new ve.MathNode("mtd", [Me(t4, e2)]);
            }));
          })), a2 = 0.5 === t2.arraystretch ? 0.1 : 0.16 + t2.arraystretch - 1 + (t2.addJot ? 0.09 : 0);
          r2.setAttribute("rowspacing", a2 + "em");
          var n2 = "", i2 = "";
          if (t2.cols) {
            var o2 = t2.cols, s2 = "", h2 = false, l2 = 0, m2 = o2.length;
            "separator" === o2[0].type && (n2 += "top ", l2 = 1), "separator" === o2[o2.length - 1].type && (n2 += "bottom ", m2 -= 1);
            for (var c2 = l2; c2 < m2; c2++) "align" === o2[c2].type ? (i2 += wr[o2[c2].align], h2 && (s2 += "none "), h2 = true) : "separator" === o2[c2].type && h2 && (s2 += "|" === o2[c2].separator ? "solid " : "dashed ", h2 = false);
            r2.setAttribute("columnalign", i2.trim()), /[sd]/.test(s2) && r2.setAttribute("columnlines", s2.trim());
          }
          if ("align" === t2.colSeparationType) {
            for (var u2 = t2.cols || [], p2 = "", d2 = 1; d2 < u2.length; d2++) p2 += d2 % 2 ? "0em " : "1em ";
            r2.setAttribute("columnspacing", p2.trim());
          } else "alignat" === t2.colSeparationType ? r2.setAttribute("columnspacing", "0em") : "small" === t2.colSeparationType ? r2.setAttribute("columnspacing", "0.2778em") : r2.setAttribute("columnspacing", "1em");
          var f2 = "", g2 = t2.hLinesBeforeRow;
          n2 += g2[0].length > 0 ? "left " : "", n2 += g2[g2.length - 1].length > 0 ? "right " : "";
          for (var x2 = 1; x2 < g2.length - 1; x2++) f2 += 0 === g2[x2].length ? "none " : g2[x2][0] ? "dashed " : "solid ";
          return /[sd]/.test(f2) && r2.setAttribute("rowlines", f2.trim()), "" !== n2 && (r2 = new ve.MathNode("menclose", [r2])).setAttribute("notation", n2.trim()), t2.arraystretch && t2.arraystretch < 1 && (r2 = new ve.MathNode("mstyle", [r2])).setAttribute("scriptlevel", "1"), r2;
        }, Sr = function(t2, e2) {
          var r2, a2 = [], n2 = vr(t2.parser, { cols: a2, addJot: true }, "display"), i2 = 0, s2 = { type: "ordgroup", mode: t2.mode, body: [] }, h2 = Vt(e2[0], "ordgroup");
          if (h2) {
            for (var l2 = "", m2 = 0; m2 < h2.body.length; m2++) {
              l2 += Ft(h2.body[m2], "textord").text;
            }
            r2 = Number(l2), i2 = 2 * r2;
          }
          var c2 = !i2;
          n2.body.forEach(function(t3) {
            for (var e3 = 1; e3 < t3.length; e3 += 2) {
              var a3 = Ft(t3[e3], "styling");
              Ft(a3.body[0], "ordgroup").body.unshift(s2);
            }
            if (c2) i2 < t3.length && (i2 = t3.length);
            else {
              var n3 = t3.length / 2;
              if (r2 < n3) throw new o("Too many math in a row: expected " + r2 + ", but got " + n3, t3[0]);
            }
          });
          for (var u2 = 0; u2 < i2; ++u2) {
            var p2 = "r", d2 = 0;
            u2 % 2 == 1 ? p2 = "l" : u2 > 0 && c2 && (d2 = 1), a2[u2] = { type: "align", align: p2, pregap: d2, postgap: 0 };
          }
          return n2.colSeparationType = c2 ? "align" : "alignat", n2;
        };
        gr({ type: "array", names: ["array", "darray"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = { cols: (Yt(e2[0]) ? [e2[0]] : Ft(e2[0], "ordgroup").body).map(function(t3) {
            var e3 = Gt(t3).text;
            if (-1 !== "lcr".indexOf(e3)) return { type: "align", align: e3 };
            if ("|" === e3) return { type: "separator", separator: "|" };
            if (":" === e3) return { type: "separator", separator: ":" };
            throw new o("Unknown column alignment: " + e3, t3);
          }), hskipBeforeAndAfter: true };
          return vr(t2.parser, r2, br(t2.envName));
        }, htmlBuilder: yr, mathmlBuilder: kr }), gr({ type: "array", names: ["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix"], props: { numArgs: 0 }, handler: function(t2) {
          var e2 = { matrix: null, pmatrix: ["(", ")"], bmatrix: ["[", "]"], Bmatrix: ["\\{", "\\}"], vmatrix: ["|", "|"], Vmatrix: ["\\Vert", "\\Vert"] }[t2.envName], r2 = vr(t2.parser, { hskipBeforeAndAfter: false }, br(t2.envName));
          return e2 ? { type: "leftright", mode: t2.mode, body: [r2], left: e2[0], right: e2[1], rightColor: void 0 } : r2;
        }, htmlBuilder: yr, mathmlBuilder: kr }), gr({ type: "array", names: ["smallmatrix"], props: { numArgs: 0 }, handler: function(t2) {
          var e2 = vr(t2.parser, { arraystretch: 0.5 }, "script");
          return e2.colSeparationType = "small", e2;
        }, htmlBuilder: yr, mathmlBuilder: kr }), gr({ type: "array", names: ["subarray"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = (Yt(e2[0]) ? [e2[0]] : Ft(e2[0], "ordgroup").body).map(function(t3) {
            var e3 = Gt(t3).text;
            if (-1 !== "lc".indexOf(e3)) return { type: "align", align: e3 };
            throw new o("Unknown column alignment: " + e3, t3);
          });
          if (r2.length > 1) throw new o("{subarray} can contain only one column");
          var a2 = { cols: r2, hskipBeforeAndAfter: false, arraystretch: 0.5 };
          if ((a2 = vr(t2.parser, a2, "script")).body[0].length > 1) throw new o("{subarray} can contain only one column");
          return a2;
        }, htmlBuilder: yr, mathmlBuilder: kr }), gr({ type: "array", names: ["cases", "dcases"], props: { numArgs: 0 }, handler: function(t2) {
          var e2 = vr(t2.parser, { arraystretch: 1.2, cols: [{ type: "align", align: "l", pregap: 0, postgap: 1 }, { type: "align", align: "l", pregap: 0, postgap: 0 }] }, br(t2.envName));
          return { type: "leftright", mode: t2.mode, body: [e2], left: "\\{", right: ".", rightColor: void 0 };
        }, htmlBuilder: yr, mathmlBuilder: kr }), gr({ type: "array", names: ["aligned"], props: { numArgs: 0 }, handler: Sr, htmlBuilder: yr, mathmlBuilder: kr }), gr({ type: "array", names: ["gathered"], props: { numArgs: 0 }, handler: function(t2) {
          return vr(t2.parser, { cols: [{ type: "align", align: "c" }], addJot: true }, "display");
        }, htmlBuilder: yr, mathmlBuilder: kr }), gr({ type: "array", names: ["alignedat"], props: { numArgs: 1 }, handler: Sr, htmlBuilder: yr, mathmlBuilder: kr }), Qt({ type: "text", names: ["\\hline", "\\hdashline"], props: { numArgs: 0, allowedInText: true, allowedInMath: true }, handler: function(t2, e2) {
          throw new o(t2.funcName + " valid only within array environment");
        } });
        var Mr = fr;
        Qt({ type: "environment", names: ["\\begin", "\\end"], props: { numArgs: 1, argTypes: ["text"] }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.funcName, n2 = e2[0];
          if ("ordgroup" !== n2.type) throw new o("Invalid environment name", n2);
          for (var i2 = "", s2 = 0; s2 < n2.body.length; ++s2) i2 += Ft(n2.body[s2], "textord").text;
          if ("\\begin" === a2) {
            if (!Mr.hasOwnProperty(i2)) throw new o("No such environment: " + i2, n2);
            var h2 = Mr[i2], l2 = r2.parseArguments("\\begin{" + i2 + "}", h2), m2 = l2.args, c2 = l2.optArgs, u2 = { mode: r2.mode, envName: i2, parser: r2 }, p2 = h2.handler(u2, m2, c2);
            r2.expect("\\end", false);
            var d2 = r2.nextToken, f2 = Ft(r2.parseFunction(), "environment");
            if (f2.name !== i2) throw new o("Mismatch: \\begin{" + i2 + "} matched by \\end{" + f2.name + "}", d2);
            return p2;
          }
          return { type: "environment", mode: r2.mode, name: i2, nameGroup: n2 };
        } });
        var zr = Dt.makeSpan;
        function Ar(t2, e2) {
          var r2 = se(t2.body, e2, true);
          return zr([t2.mclass], r2, e2);
        }
        function Tr(t2, e2) {
          var r2, a2 = ke(t2.body, e2);
          return "minner" === t2.mclass ? ve.newDocumentFragment(a2) : ("mord" === t2.mclass ? t2.isCharacterBox ? (r2 = a2[0]).type = "mi" : r2 = new ve.MathNode("mi", a2) : (t2.isCharacterBox ? (r2 = a2[0]).type = "mo" : r2 = new ve.MathNode("mo", a2), "mbin" === t2.mclass ? (r2.attributes.lspace = "0.22em", r2.attributes.rspace = "0.22em") : "mpunct" === t2.mclass ? (r2.attributes.lspace = "0em", r2.attributes.rspace = "0.17em") : "mopen" !== t2.mclass && "mclose" !== t2.mclass || (r2.attributes.lspace = "0em", r2.attributes.rspace = "0em")), r2);
        }
        Qt({ type: "mclass", names: ["\\mathord", "\\mathbin", "\\mathrel", "\\mathopen", "\\mathclose", "\\mathpunct", "\\mathinner"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.funcName, n2 = e2[0];
          return { type: "mclass", mode: r2.mode, mclass: "m" + a2.substr(5), body: ee(n2), isCharacterBox: c.isCharacterBox(n2) };
        }, htmlBuilder: Ar, mathmlBuilder: Tr });
        var Br = function(t2) {
          var e2 = "ordgroup" === t2.type && t2.body.length ? t2.body[0] : t2;
          return "atom" !== e2.type || "bin" !== e2.family && "rel" !== e2.family ? "mord" : "m" + e2.family;
        };
        Qt({ type: "mclass", names: ["\\@binrel"], props: { numArgs: 2 }, handler: function(t2, e2) {
          return { type: "mclass", mode: t2.parser.mode, mclass: Br(e2[0]), body: [e2[1]], isCharacterBox: c.isCharacterBox(e2[1]) };
        } }), Qt({ type: "mclass", names: ["\\stackrel", "\\overset", "\\underset"], props: { numArgs: 2 }, handler: function(t2, e2) {
          var r2, a2 = t2.parser, n2 = t2.funcName, i2 = e2[1], o2 = e2[0];
          r2 = "\\stackrel" !== n2 ? Br(i2) : "mrel";
          var s2 = { type: "op", mode: i2.mode, limits: true, alwaysHandleSupSub: true, parentIsSupSub: false, symbol: false, suppressBaseShift: "\\stackrel" !== n2, body: ee(i2) }, h2 = { type: "supsub", mode: o2.mode, base: s2, sup: "\\underset" === n2 ? null : o2, sub: "\\underset" === n2 ? o2 : null };
          return { type: "mclass", mode: a2.mode, mclass: r2, body: [h2], isCharacterBox: c.isCharacterBox(h2) };
        }, htmlBuilder: Ar, mathmlBuilder: Tr });
        var Cr = function(t2, e2) {
          var r2 = t2.font, a2 = e2.withFont(r2);
          return ue(t2.body, a2);
        }, qr = function(t2, e2) {
          var r2 = t2.font, a2 = e2.withFont(r2);
          return Me(t2.body, a2);
        }, Nr = { "\\Bbb": "\\mathbb", "\\bold": "\\mathbf", "\\frak": "\\mathfrak", "\\bm": "\\boldsymbol" };
        Qt({ type: "font", names: ["\\mathrm", "\\mathit", "\\mathbf", "\\mathnormal", "\\mathbb", "\\mathcal", "\\mathfrak", "\\mathscr", "\\mathsf", "\\mathtt", "\\Bbb", "\\bold", "\\frak"], props: { numArgs: 1, greediness: 2 }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.funcName, n2 = e2[0], i2 = a2;
          return i2 in Nr && (i2 = Nr[i2]), { type: "font", mode: r2.mode, font: i2.slice(1), body: n2 };
        }, htmlBuilder: Cr, mathmlBuilder: qr }), Qt({ type: "mclass", names: ["\\boldsymbol", "\\bm"], props: { numArgs: 1, greediness: 2 }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = e2[0], n2 = c.isCharacterBox(a2);
          return { type: "mclass", mode: r2.mode, mclass: Br(a2), body: [{ type: "font", mode: r2.mode, font: "boldsymbol", body: a2 }], isCharacterBox: n2 };
        } }), Qt({ type: "font", names: ["\\rm", "\\sf", "\\tt", "\\bf", "\\it"], props: { numArgs: 0, allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.funcName, n2 = t2.breakOnTokenText, i2 = r2.mode, o2 = r2.parseExpression(true, n2);
          return { type: "font", mode: i2, font: "math" + a2.slice(1), body: { type: "ordgroup", mode: r2.mode, body: o2 } };
        }, htmlBuilder: Cr, mathmlBuilder: qr });
        var Ir = function(t2, e2) {
          var r2 = e2;
          return "display" === t2 ? r2 = r2.id >= w.SCRIPT.id ? r2.text() : w.DISPLAY : "text" === t2 && r2.size === w.DISPLAY.size ? r2 = w.TEXT : "script" === t2 ? r2 = w.SCRIPT : "scriptscript" === t2 && (r2 = w.SCRIPTSCRIPT), r2;
        }, Rr = function(t2, e2) {
          var r2, a2 = Ir(t2.size, e2.style), n2 = a2.fracNum(), i2 = a2.fracDen();
          r2 = e2.havingStyle(n2);
          var o2 = ue(t2.numer, r2, e2);
          if (t2.continued) {
            var s2 = 8.5 / e2.fontMetrics().ptPerEm, h2 = 3.5 / e2.fontMetrics().ptPerEm;
            o2.height = o2.height < s2 ? s2 : o2.height, o2.depth = o2.depth < h2 ? h2 : o2.depth;
          }
          r2 = e2.havingStyle(i2);
          var l2, m2, c2, u2, p2, d2, f2, g2, x2, v2, b2 = ue(t2.denom, r2, e2);
          if (t2.hasBarLine ? (t2.barSize ? (m2 = Tt(t2.barSize, e2), l2 = Dt.makeLineSpan("frac-line", e2, m2)) : l2 = Dt.makeLineSpan("frac-line", e2), m2 = l2.height, c2 = l2.height) : (l2 = null, m2 = 0, c2 = e2.fontMetrics().defaultRuleThickness), a2.size === w.DISPLAY.size || "display" === t2.size ? (u2 = e2.fontMetrics().num1, p2 = m2 > 0 ? 3 * c2 : 7 * c2, d2 = e2.fontMetrics().denom1) : (m2 > 0 ? (u2 = e2.fontMetrics().num2, p2 = c2) : (u2 = e2.fontMetrics().num3, p2 = 3 * c2), d2 = e2.fontMetrics().denom2), l2) {
            var y2 = e2.fontMetrics().axisHeight;
            u2 - o2.depth - (y2 + 0.5 * m2) < p2 && (u2 += p2 - (u2 - o2.depth - (y2 + 0.5 * m2))), y2 - 0.5 * m2 - (b2.height - d2) < p2 && (d2 += p2 - (y2 - 0.5 * m2 - (b2.height - d2)));
            var k2 = -(y2 - 0.5 * m2);
            f2 = Dt.makeVList({ positionType: "individualShift", children: [{ type: "elem", elem: b2, shift: d2 }, { type: "elem", elem: l2, shift: k2 }, { type: "elem", elem: o2, shift: -u2 }] }, e2);
          } else {
            var S2 = u2 - o2.depth - (b2.height - d2);
            S2 < p2 && (u2 += 0.5 * (p2 - S2), d2 += 0.5 * (p2 - S2)), f2 = Dt.makeVList({ positionType: "individualShift", children: [{ type: "elem", elem: b2, shift: d2 }, { type: "elem", elem: o2, shift: -u2 }] }, e2);
          }
          return r2 = e2.havingStyle(a2), f2.height *= r2.sizeMultiplier / e2.sizeMultiplier, f2.depth *= r2.sizeMultiplier / e2.sizeMultiplier, g2 = a2.size === w.DISPLAY.size ? e2.fontMetrics().delim1 : e2.fontMetrics().delim2, x2 = null == t2.leftDelim ? ce(e2, ["mopen"]) : sr(t2.leftDelim, g2, true, e2.havingStyle(a2), t2.mode, ["mopen"]), v2 = t2.continued ? Dt.makeSpan([]) : null == t2.rightDelim ? ce(e2, ["mclose"]) : sr(t2.rightDelim, g2, true, e2.havingStyle(a2), t2.mode, ["mclose"]), Dt.makeSpan(["mord"].concat(r2.sizingClasses(e2)), [x2, Dt.makeSpan(["mfrac"], [f2]), v2], e2);
        }, Or = function(t2, e2) {
          var r2 = new ve.MathNode("mfrac", [Me(t2.numer, e2), Me(t2.denom, e2)]);
          if (t2.hasBarLine) {
            if (t2.barSize) {
              var a2 = Tt(t2.barSize, e2);
              r2.setAttribute("linethickness", a2 + "em");
            }
          } else r2.setAttribute("linethickness", "0px");
          var n2 = Ir(t2.size, e2.style);
          if (n2.size !== e2.style.size) {
            r2 = new ve.MathNode("mstyle", [r2]);
            var i2 = n2.size === w.DISPLAY.size ? "true" : "false";
            r2.setAttribute("displaystyle", i2), r2.setAttribute("scriptlevel", "0");
          }
          if (null != t2.leftDelim || null != t2.rightDelim) {
            var o2 = [];
            if (null != t2.leftDelim) {
              var s2 = new ve.MathNode("mo", [new ve.TextNode(t2.leftDelim.replace("\\", ""))]);
              s2.setAttribute("fence", "true"), o2.push(s2);
            }
            if (o2.push(r2), null != t2.rightDelim) {
              var h2 = new ve.MathNode("mo", [new ve.TextNode(t2.rightDelim.replace("\\", ""))]);
              h2.setAttribute("fence", "true"), o2.push(h2);
            }
            return ye(o2);
          }
          return r2;
        };
        Qt({ type: "genfrac", names: ["\\cfrac", "\\dfrac", "\\frac", "\\tfrac", "\\dbinom", "\\binom", "\\tbinom", "\\\\atopfrac", "\\\\bracefrac", "\\\\brackfrac"], props: { numArgs: 2, greediness: 2 }, handler: function(t2, e2) {
          var r2, a2 = t2.parser, n2 = t2.funcName, i2 = e2[0], o2 = e2[1], s2 = null, h2 = null, l2 = "auto";
          switch (n2) {
            case "\\cfrac":
            case "\\dfrac":
            case "\\frac":
            case "\\tfrac":
              r2 = true;
              break;
            case "\\\\atopfrac":
              r2 = false;
              break;
            case "\\dbinom":
            case "\\binom":
            case "\\tbinom":
              r2 = false, s2 = "(", h2 = ")";
              break;
            case "\\\\bracefrac":
              r2 = false, s2 = "\\{", h2 = "\\}";
              break;
            case "\\\\brackfrac":
              r2 = false, s2 = "[", h2 = "]";
              break;
            default:
              throw new Error("Unrecognized genfrac command");
          }
          switch (n2) {
            case "\\cfrac":
            case "\\dfrac":
            case "\\dbinom":
              l2 = "display";
              break;
            case "\\tfrac":
            case "\\tbinom":
              l2 = "text";
          }
          return { type: "genfrac", mode: a2.mode, continued: "\\cfrac" === n2, numer: i2, denom: o2, hasBarLine: r2, leftDelim: s2, rightDelim: h2, size: l2, barSize: null };
        }, htmlBuilder: Rr, mathmlBuilder: Or }), Qt({ type: "infix", names: ["\\over", "\\choose", "\\atop", "\\brace", "\\brack"], props: { numArgs: 0, infix: true }, handler: function(t2) {
          var e2, r2 = t2.parser, a2 = t2.funcName, n2 = t2.token;
          switch (a2) {
            case "\\over":
              e2 = "\\frac";
              break;
            case "\\choose":
              e2 = "\\binom";
              break;
            case "\\atop":
              e2 = "\\\\atopfrac";
              break;
            case "\\brace":
              e2 = "\\\\bracefrac";
              break;
            case "\\brack":
              e2 = "\\\\brackfrac";
              break;
            default:
              throw new Error("Unrecognized infix genfrac command");
          }
          return { type: "infix", mode: r2.mode, replaceWith: e2, token: n2 };
        } });
        var Er = ["display", "text", "script", "scriptscript"], Lr = function(t2) {
          var e2 = null;
          return t2.length > 0 && (e2 = "." === (e2 = t2) ? null : e2), e2;
        };
        Qt({ type: "genfrac", names: ["\\genfrac"], props: { numArgs: 6, greediness: 6, argTypes: ["math", "math", "size", "text", "math", "math"] }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = e2[4], n2 = e2[5], i2 = Vt(e2[0], "atom");
          i2 && (i2 = Ut(e2[0], "open"));
          var o2 = i2 ? Lr(i2.text) : null, s2 = Vt(e2[1], "atom");
          s2 && (s2 = Ut(e2[1], "close"));
          var h2, l2 = s2 ? Lr(s2.text) : null, m2 = Ft(e2[2], "size"), c2 = null;
          h2 = !!m2.isBlank || (c2 = m2.value).number > 0;
          var u2 = "auto", p2 = Vt(e2[3], "ordgroup");
          if (p2) {
            if (p2.body.length > 0) {
              var d2 = Ft(p2.body[0], "textord");
              u2 = Er[Number(d2.text)];
            }
          } else p2 = Ft(e2[3], "textord"), u2 = Er[Number(p2.text)];
          return { type: "genfrac", mode: r2.mode, numer: a2, denom: n2, continued: false, hasBarLine: h2, barSize: c2, leftDelim: o2, rightDelim: l2, size: u2 };
        }, htmlBuilder: Rr, mathmlBuilder: Or }), Qt({ type: "infix", names: ["\\above"], props: { numArgs: 1, argTypes: ["size"], infix: true }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = (t2.funcName, t2.token);
          return { type: "infix", mode: r2.mode, replaceWith: "\\\\abovefrac", size: Ft(e2[0], "size").value, token: a2 };
        } }), Qt({ type: "genfrac", names: ["\\\\abovefrac"], props: { numArgs: 3, argTypes: ["math", "size", "math"] }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = (t2.funcName, e2[0]), n2 = function(t3) {
            if (!t3) throw new Error("Expected non-null, but got " + String(t3));
            return t3;
          }(Ft(e2[1], "infix").size), i2 = e2[2], o2 = n2.number > 0;
          return { type: "genfrac", mode: r2.mode, numer: a2, denom: i2, continued: false, hasBarLine: o2, barSize: n2, leftDelim: null, rightDelim: null, size: "auto" };
        }, htmlBuilder: Rr, mathmlBuilder: Or });
        var Hr = function(t2, e2) {
          var r2, a2, n2 = e2.style, i2 = Vt(t2, "supsub");
          i2 ? (r2 = i2.sup ? ue(i2.sup, e2.havingStyle(n2.sup()), e2) : ue(i2.sub, e2.havingStyle(n2.sub()), e2), a2 = Ft(i2.base, "horizBrace")) : a2 = Ft(t2, "horizBrace");
          var o2, s2 = ue(a2.base, e2.havingBaseStyle(w.DISPLAY)), h2 = Oe(a2, e2);
          if (a2.isOver ? (o2 = Dt.makeVList({ positionType: "firstBaseline", children: [{ type: "elem", elem: s2 }, { type: "kern", size: 0.1 }, { type: "elem", elem: h2 }] }, e2)).children[0].children[0].children[1].classes.push("svg-align") : (o2 = Dt.makeVList({ positionType: "bottom", positionData: s2.depth + 0.1 + h2.height, children: [{ type: "elem", elem: h2 }, { type: "kern", size: 0.1 }, { type: "elem", elem: s2 }] }, e2)).children[0].children[0].children[0].classes.push("svg-align"), r2) {
            var l2 = Dt.makeSpan(["mord", a2.isOver ? "mover" : "munder"], [o2], e2);
            o2 = a2.isOver ? Dt.makeVList({ positionType: "firstBaseline", children: [{ type: "elem", elem: l2 }, { type: "kern", size: 0.2 }, { type: "elem", elem: r2 }] }, e2) : Dt.makeVList({ positionType: "bottom", positionData: l2.depth + 0.2 + r2.height + r2.depth, children: [{ type: "elem", elem: r2 }, { type: "kern", size: 0.2 }, { type: "elem", elem: l2 }] }, e2);
          }
          return Dt.makeSpan(["mord", a2.isOver ? "mover" : "munder"], [o2], e2);
        };
        Qt({ type: "horizBrace", names: ["\\overbrace", "\\underbrace"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.funcName;
          return { type: "horizBrace", mode: r2.mode, label: a2, isOver: /^\\over/.test(a2), base: e2[0] };
        }, htmlBuilder: Hr, mathmlBuilder: function(t2, e2) {
          var r2 = Re(t2.label);
          return new ve.MathNode(t2.isOver ? "mover" : "munder", [Me(t2.base, e2), r2]);
        } }), Qt({ type: "href", names: ["\\href"], props: { numArgs: 2, argTypes: ["url", "original"], allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = e2[1], n2 = Ft(e2[0], "url").url;
          return r2.settings.isTrusted({ command: "\\href", url: n2 }) ? { type: "href", mode: r2.mode, href: n2, body: ee(a2) } : r2.formatUnsupportedCmd("\\href");
        }, htmlBuilder: function(t2, e2) {
          var r2 = se(t2.body, e2, false);
          return Dt.makeAnchor(t2.href, [], r2, e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = Se(t2.body, e2);
          return r2 instanceof ge || (r2 = new ge("mrow", [r2])), r2.setAttribute("href", t2.href), r2;
        } }), Qt({ type: "href", names: ["\\url"], props: { numArgs: 1, argTypes: ["url"], allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = Ft(e2[0], "url").url;
          if (!r2.settings.isTrusted({ command: "\\url", url: a2 })) return r2.formatUnsupportedCmd("\\url");
          for (var n2 = [], i2 = 0; i2 < a2.length; i2++) {
            var o2 = a2[i2];
            "~" === o2 && (o2 = "\\textasciitilde"), n2.push({ type: "textord", mode: "text", text: o2 });
          }
          var s2 = { type: "text", mode: r2.mode, font: "\\texttt", body: n2 };
          return { type: "href", mode: r2.mode, href: a2, body: ee(s2) };
        } }), Qt({ type: "htmlmathml", names: ["\\html@mathml"], props: { numArgs: 2, allowedInText: true }, handler: function(t2, e2) {
          return { type: "htmlmathml", mode: t2.parser.mode, html: ee(e2[0]), mathml: ee(e2[1]) };
        }, htmlBuilder: function(t2, e2) {
          var r2 = se(t2.html, e2, false);
          return Dt.makeFragment(r2);
        }, mathmlBuilder: function(t2, e2) {
          return Se(t2.mathml, e2);
        } });
        var Pr = function(t2) {
          if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(t2)) return { number: +t2, unit: "bp" };
          var e2 = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t2);
          if (!e2) throw new o("Invalid size: '" + t2 + "' in \\includegraphics");
          var r2 = { number: +(e2[1] + e2[2]), unit: e2[3] };
          if (!At(r2)) throw new o("Invalid unit: '" + r2.unit + "' in \\includegraphics.");
          return r2;
        };
        Qt({ type: "includegraphics", names: ["\\includegraphics"], props: { numArgs: 1, numOptionalArgs: 1, argTypes: ["raw", "url"], allowedInText: false }, handler: function(t2, e2, r2) {
          var a2 = t2.parser, n2 = { number: 0, unit: "em" }, i2 = { number: 0.9, unit: "em" }, s2 = { number: 0, unit: "em" }, h2 = "";
          if (r2[0]) for (var l2 = Ft(r2[0], "raw").string.split(","), m2 = 0; m2 < l2.length; m2++) {
            var c2 = l2[m2].split("=");
            if (2 === c2.length) {
              var u2 = c2[1].trim();
              switch (c2[0].trim()) {
                case "alt":
                  h2 = u2;
                  break;
                case "width":
                  n2 = Pr(u2);
                  break;
                case "height":
                  i2 = Pr(u2);
                  break;
                case "totalheight":
                  s2 = Pr(u2);
                  break;
                default:
                  throw new o("Invalid key: '" + c2[0] + "' in \\includegraphics.");
              }
            }
          }
          var p2 = Ft(e2[0], "url").url;
          return "" === h2 && (h2 = (h2 = (h2 = p2).replace(/^.*[\\\/]/, "")).substring(0, h2.lastIndexOf("."))), a2.settings.isTrusted({ command: "\\includegraphics", url: p2 }) ? { type: "includegraphics", mode: a2.mode, alt: h2, width: n2, height: i2, totalheight: s2, src: p2 } : a2.formatUnsupportedCmd("\\includegraphics");
        }, htmlBuilder: function(t2, e2) {
          var r2 = Tt(t2.height, e2), a2 = 0;
          t2.totalheight.number > 0 && (a2 = Tt(t2.totalheight, e2) - r2, a2 = Number(a2.toFixed(2)));
          var n2 = 0;
          t2.width.number > 0 && (n2 = Tt(t2.width, e2));
          var i2 = { height: r2 + a2 + "em" };
          n2 > 0 && (i2.width = n2 + "em"), a2 > 0 && (i2.verticalAlign = -a2 + "em");
          var o2 = new R(t2.src, t2.alt, i2);
          return o2.height = r2, o2.depth = a2, o2;
        }, mathmlBuilder: function(t2, e2) {
          var r2 = new ve.MathNode("mglyph", []);
          r2.setAttribute("alt", t2.alt);
          var a2 = Tt(t2.height, e2), n2 = 0;
          if (t2.totalheight.number > 0 && (n2 = (n2 = Tt(t2.totalheight, e2) - a2).toFixed(2), r2.setAttribute("valign", "-" + n2 + "em")), r2.setAttribute("height", a2 + n2 + "em"), t2.width.number > 0) {
            var i2 = Tt(t2.width, e2);
            r2.setAttribute("width", i2 + "em");
          }
          return r2.setAttribute("src", t2.src), r2;
        } }), Qt({ type: "kern", names: ["\\kern", "\\mkern", "\\hskip", "\\mskip"], props: { numArgs: 1, argTypes: ["size"], allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.funcName, n2 = Ft(e2[0], "size");
          if (r2.settings.strict) {
            var i2 = "m" === a2[1], o2 = "mu" === n2.value.unit;
            i2 ? (o2 || r2.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + a2 + " supports only mu units, not " + n2.value.unit + " units"), "math" !== r2.mode && r2.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + a2 + " works only in math mode")) : o2 && r2.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + a2 + " doesn't support mu units");
          }
          return { type: "kern", mode: r2.mode, dimension: n2.value };
        }, htmlBuilder: function(t2, e2) {
          return Dt.makeGlue(t2.dimension, e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = Tt(t2.dimension, e2);
          return new ve.SpaceNode(r2);
        } }), Qt({ type: "lap", names: ["\\mathllap", "\\mathrlap", "\\mathclap"], props: { numArgs: 1, allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.funcName, n2 = e2[0];
          return { type: "lap", mode: r2.mode, alignment: a2.slice(5), body: n2 };
        }, htmlBuilder: function(t2, e2) {
          var r2;
          "clap" === t2.alignment ? (r2 = Dt.makeSpan([], [ue(t2.body, e2)]), r2 = Dt.makeSpan(["inner"], [r2], e2)) : r2 = Dt.makeSpan(["inner"], [ue(t2.body, e2)]);
          var a2 = Dt.makeSpan(["fix"], []), n2 = Dt.makeSpan([t2.alignment], [r2, a2], e2), i2 = Dt.makeSpan(["strut"]);
          return i2.style.height = n2.height + n2.depth + "em", i2.style.verticalAlign = -n2.depth + "em", n2.children.unshift(i2), n2 = Dt.makeVList({ positionType: "firstBaseline", children: [{ type: "elem", elem: n2 }] }, e2), Dt.makeSpan(["mord"], [n2], e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = new ve.MathNode("mpadded", [Me(t2.body, e2)]);
          if ("rlap" !== t2.alignment) {
            var a2 = "llap" === t2.alignment ? "-1" : "-0.5";
            r2.setAttribute("lspace", a2 + "width");
          }
          return r2.setAttribute("width", "0px"), r2;
        } }), Qt({ type: "styling", names: ["\\(", "$"], props: { numArgs: 0, allowedInText: true, allowedInMath: false }, handler: function(t2, e2) {
          var r2 = t2.funcName, a2 = t2.parser, n2 = a2.mode;
          a2.switchMode("math");
          var i2 = "\\(" === r2 ? "\\)" : "$", o2 = a2.parseExpression(false, i2);
          return a2.expect(i2), a2.switchMode(n2), { type: "styling", mode: a2.mode, style: "text", body: o2 };
        } }), Qt({ type: "text", names: ["\\)", "\\]"], props: { numArgs: 0, allowedInText: true, allowedInMath: false }, handler: function(t2, e2) {
          throw new o("Mismatched " + t2.funcName);
        } });
        var Dr = function(t2, e2) {
          switch (e2.style.size) {
            case w.DISPLAY.size:
              return t2.display;
            case w.TEXT.size:
              return t2.text;
            case w.SCRIPT.size:
              return t2.script;
            case w.SCRIPTSCRIPT.size:
              return t2.scriptscript;
            default:
              return t2.text;
          }
        };
        Qt({ type: "mathchoice", names: ["\\mathchoice"], props: { numArgs: 4 }, handler: function(t2, e2) {
          return { type: "mathchoice", mode: t2.parser.mode, display: ee(e2[0]), text: ee(e2[1]), script: ee(e2[2]), scriptscript: ee(e2[3]) };
        }, htmlBuilder: function(t2, e2) {
          var r2 = Dr(t2, e2), a2 = se(r2, e2, false);
          return Dt.makeFragment(a2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = Dr(t2, e2);
          return Se(r2, e2);
        } });
        var Fr = function(t2, e2, r2, a2, n2, i2, o2) {
          var s2, h2, l2;
          if (t2 = Dt.makeSpan([], [t2]), e2) {
            var m2 = ue(e2, a2.havingStyle(n2.sup()), a2);
            h2 = { elem: m2, kern: Math.max(a2.fontMetrics().bigOpSpacing1, a2.fontMetrics().bigOpSpacing3 - m2.depth) };
          }
          if (r2) {
            var c2 = ue(r2, a2.havingStyle(n2.sub()), a2);
            s2 = { elem: c2, kern: Math.max(a2.fontMetrics().bigOpSpacing2, a2.fontMetrics().bigOpSpacing4 - c2.height) };
          }
          if (h2 && s2) {
            var u2 = a2.fontMetrics().bigOpSpacing5 + s2.elem.height + s2.elem.depth + s2.kern + t2.depth + o2;
            l2 = Dt.makeVList({ positionType: "bottom", positionData: u2, children: [{ type: "kern", size: a2.fontMetrics().bigOpSpacing5 }, { type: "elem", elem: s2.elem, marginLeft: -i2 + "em" }, { type: "kern", size: s2.kern }, { type: "elem", elem: t2 }, { type: "kern", size: h2.kern }, { type: "elem", elem: h2.elem, marginLeft: i2 + "em" }, { type: "kern", size: a2.fontMetrics().bigOpSpacing5 }] }, a2);
          } else if (s2) {
            var p2 = t2.height - o2;
            l2 = Dt.makeVList({ positionType: "top", positionData: p2, children: [{ type: "kern", size: a2.fontMetrics().bigOpSpacing5 }, { type: "elem", elem: s2.elem, marginLeft: -i2 + "em" }, { type: "kern", size: s2.kern }, { type: "elem", elem: t2 }] }, a2);
          } else {
            if (!h2) return t2;
            var d2 = t2.depth + o2;
            l2 = Dt.makeVList({ positionType: "bottom", positionData: d2, children: [{ type: "elem", elem: t2 }, { type: "kern", size: h2.kern }, { type: "elem", elem: h2.elem, marginLeft: i2 + "em" }, { type: "kern", size: a2.fontMetrics().bigOpSpacing5 }] }, a2);
          }
          return Dt.makeSpan(["mop", "op-limits"], [l2], a2);
        }, Vr = ["\\smallint"], Ur = function(t2, e2) {
          var r2, a2, n2, i2 = false, o2 = Vt(t2, "supsub");
          o2 ? (r2 = o2.sup, a2 = o2.sub, n2 = Ft(o2.base, "op"), i2 = true) : n2 = Ft(t2, "op");
          var s2, h2 = e2.style, l2 = false;
          if (h2.size === w.DISPLAY.size && n2.symbol && !c.contains(Vr, n2.name) && (l2 = true), n2.symbol) {
            var m2 = l2 ? "Size2-Regular" : "Size1-Regular", u2 = "";
            if ("\\oiint" !== n2.name && "\\oiiint" !== n2.name || (u2 = n2.name.substr(1), n2.name = "oiint" === u2 ? "\\iint" : "\\iiint"), s2 = Dt.makeSymbol(n2.name, m2, "math", e2, ["mop", "op-symbol", l2 ? "large-op" : "small-op"]), u2.length > 0) {
              var p2 = s2.italic, d2 = Dt.staticSvg(u2 + "Size" + (l2 ? "2" : "1"), e2);
              s2 = Dt.makeVList({ positionType: "individualShift", children: [{ type: "elem", elem: s2, shift: 0 }, { type: "elem", elem: d2, shift: l2 ? 0.08 : 0 }] }, e2), n2.name = "\\" + u2, s2.classes.unshift("mop"), s2.italic = p2;
            }
          } else if (n2.body) {
            var f2 = se(n2.body, e2, true);
            1 === f2.length && f2[0] instanceof E ? (s2 = f2[0]).classes[0] = "mop" : s2 = Dt.makeSpan(["mop"], Dt.tryCombineChars(f2), e2);
          } else {
            for (var g2 = [], x2 = 1; x2 < n2.name.length; x2++) g2.push(Dt.mathsym(n2.name[x2], n2.mode, e2));
            s2 = Dt.makeSpan(["mop"], g2, e2);
          }
          var v2 = 0, b2 = 0;
          return (s2 instanceof E || "\\oiint" === n2.name || "\\oiiint" === n2.name) && !n2.suppressBaseShift && (v2 = (s2.height - s2.depth) / 2 - e2.fontMetrics().axisHeight, b2 = s2.italic), i2 ? Fr(s2, r2, a2, e2, h2, b2, v2) : (v2 && (s2.style.position = "relative", s2.style.top = v2 + "em"), s2);
        }, Gr = function(t2, e2) {
          var r2;
          if (t2.symbol) r2 = new ge("mo", [be(t2.name, t2.mode)]), c.contains(Vr, t2.name) && r2.setAttribute("largeop", "false");
          else if (t2.body) r2 = new ge("mo", ke(t2.body, e2));
          else {
            r2 = new ge("mi", [new xe(t2.name.slice(1))]);
            var a2 = new ge("mo", [be("⁡", "text")]);
            r2 = t2.parentIsSupSub ? new ge("mo", [r2, a2]) : fe([r2, a2]);
          }
          return r2;
        }, Yr = { "∏": "\\prod", "∐": "\\coprod", "∑": "\\sum", "⋀": "\\bigwedge", "⋁": "\\bigvee", "⋂": "\\bigcap", "⋃": "\\bigcup", "⨀": "\\bigodot", "⨁": "\\bigoplus", "⨂": "\\bigotimes", "⨄": "\\biguplus", "⨆": "\\bigsqcup" };
        Qt({ type: "op", names: ["\\coprod", "\\bigvee", "\\bigwedge", "\\biguplus", "\\bigcap", "\\bigcup", "\\intop", "\\prod", "\\sum", "\\bigotimes", "\\bigoplus", "\\bigodot", "\\bigsqcup", "\\smallint", "∏", "∐", "∑", "⋀", "⋁", "⋂", "⋃", "⨀", "⨁", "⨂", "⨄", "⨆"], props: { numArgs: 0 }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.funcName;
          return 1 === a2.length && (a2 = Yr[a2]), { type: "op", mode: r2.mode, limits: true, parentIsSupSub: false, symbol: true, name: a2 };
        }, htmlBuilder: Ur, mathmlBuilder: Gr }), Qt({ type: "op", names: ["\\mathop"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = e2[0];
          return { type: "op", mode: r2.mode, limits: false, parentIsSupSub: false, symbol: false, body: ee(a2) };
        }, htmlBuilder: Ur, mathmlBuilder: Gr });
        var Wr = { "∫": "\\int", "∬": "\\iint", "∭": "\\iiint", "∮": "\\oint", "∯": "\\oiint", "∰": "\\oiiint" };
        Qt({ type: "op", names: ["\\arcsin", "\\arccos", "\\arctan", "\\arctg", "\\arcctg", "\\arg", "\\ch", "\\cos", "\\cosec", "\\cosh", "\\cot", "\\cotg", "\\coth", "\\csc", "\\ctg", "\\cth", "\\deg", "\\dim", "\\exp", "\\hom", "\\ker", "\\lg", "\\ln", "\\log", "\\sec", "\\sin", "\\sinh", "\\sh", "\\tan", "\\tanh", "\\tg", "\\th"], props: { numArgs: 0 }, handler: function(t2) {
          var e2 = t2.parser, r2 = t2.funcName;
          return { type: "op", mode: e2.mode, limits: false, parentIsSupSub: false, symbol: false, name: r2 };
        }, htmlBuilder: Ur, mathmlBuilder: Gr }), Qt({ type: "op", names: ["\\det", "\\gcd", "\\inf", "\\lim", "\\max", "\\min", "\\Pr", "\\sup"], props: { numArgs: 0 }, handler: function(t2) {
          var e2 = t2.parser, r2 = t2.funcName;
          return { type: "op", mode: e2.mode, limits: true, parentIsSupSub: false, symbol: false, name: r2 };
        }, htmlBuilder: Ur, mathmlBuilder: Gr }), Qt({ type: "op", names: ["\\int", "\\iint", "\\iiint", "\\oint", "\\oiint", "\\oiiint", "∫", "∬", "∭", "∮", "∯", "∰"], props: { numArgs: 0 }, handler: function(t2) {
          var e2 = t2.parser, r2 = t2.funcName;
          return 1 === r2.length && (r2 = Wr[r2]), { type: "op", mode: e2.mode, limits: false, parentIsSupSub: false, symbol: true, name: r2 };
        }, htmlBuilder: Ur, mathmlBuilder: Gr });
        var Xr = function(t2, e2) {
          var r2, a2, n2, i2, o2 = false, s2 = Vt(t2, "supsub");
          if (s2 ? (r2 = s2.sup, a2 = s2.sub, n2 = Ft(s2.base, "operatorname"), o2 = true) : n2 = Ft(t2, "operatorname"), n2.body.length > 0) {
            for (var h2 = n2.body.map(function(t3) {
              var e3 = t3.text;
              return "string" == typeof e3 ? { type: "textord", mode: t3.mode, text: e3 } : t3;
            }), l2 = se(h2, e2.withFont("mathrm"), true), m2 = 0; m2 < l2.length; m2++) {
              var c2 = l2[m2];
              c2 instanceof E && (c2.text = c2.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
            }
            i2 = Dt.makeSpan(["mop"], l2, e2);
          } else i2 = Dt.makeSpan(["mop"], [], e2);
          return o2 ? Fr(i2, r2, a2, e2, e2.style, 0, 0) : i2;
        };
        function _r(t2, e2, r2) {
          for (var a2 = se(t2, e2, false), n2 = e2.sizeMultiplier / r2.sizeMultiplier, i2 = 0; i2 < a2.length; i2++) {
            var o2 = a2[i2].classes.indexOf("sizing");
            o2 < 0 ? Array.prototype.push.apply(a2[i2].classes, e2.sizingClasses(r2)) : a2[i2].classes[o2 + 1] === "reset-size" + e2.size && (a2[i2].classes[o2 + 1] = "reset-size" + r2.size), a2[i2].height *= n2, a2[i2].depth *= n2;
          }
          return Dt.makeFragment(a2);
        }
        Qt({ type: "operatorname", names: ["\\operatorname", "\\operatorname*"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.funcName, n2 = e2[0];
          return { type: "operatorname", mode: r2.mode, body: ee(n2), alwaysHandleSupSub: "\\operatorname*" === a2, limits: false, parentIsSupSub: false };
        }, htmlBuilder: Xr, mathmlBuilder: function(t2, e2) {
          for (var r2 = ke(t2.body, e2.withFont("mathrm")), a2 = true, n2 = 0; n2 < r2.length; n2++) {
            var i2 = r2[n2];
            if (i2 instanceof ve.SpaceNode) ;
            else if (i2 instanceof ve.MathNode) switch (i2.type) {
              case "mi":
              case "mn":
              case "ms":
              case "mspace":
              case "mtext":
                break;
              case "mo":
                var o2 = i2.children[0];
                1 === i2.children.length && o2 instanceof ve.TextNode ? o2.text = o2.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : a2 = false;
                break;
              default:
                a2 = false;
            }
            else a2 = false;
          }
          if (a2) {
            var s2 = r2.map(function(t3) {
              return t3.toText();
            }).join("");
            r2 = [new ve.TextNode(s2)];
          }
          var h2 = new ve.MathNode("mi", r2);
          h2.setAttribute("mathvariant", "normal");
          var l2 = new ve.MathNode("mo", [be("⁡", "text")]);
          return t2.parentIsSupSub ? new ve.MathNode("mo", [h2, l2]) : ve.newDocumentFragment([h2, l2]);
        } }), te({ type: "ordgroup", htmlBuilder: function(t2, e2) {
          return t2.semisimple ? Dt.makeFragment(se(t2.body, e2, false)) : Dt.makeSpan(["mord"], se(t2.body, e2, true), e2);
        }, mathmlBuilder: function(t2, e2) {
          return Se(t2.body, e2, true);
        } }), Qt({ type: "overline", names: ["\\overline"], props: { numArgs: 1 }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = e2[0];
          return { type: "overline", mode: r2.mode, body: a2 };
        }, htmlBuilder: function(t2, e2) {
          var r2 = ue(t2.body, e2.havingCrampedStyle()), a2 = Dt.makeLineSpan("overline-line", e2), n2 = e2.fontMetrics().defaultRuleThickness, i2 = Dt.makeVList({ positionType: "firstBaseline", children: [{ type: "elem", elem: r2 }, { type: "kern", size: 3 * n2 }, { type: "elem", elem: a2 }, { type: "kern", size: n2 }] }, e2);
          return Dt.makeSpan(["mord", "overline"], [i2], e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = new ve.MathNode("mo", [new ve.TextNode("‾")]);
          r2.setAttribute("stretchy", "true");
          var a2 = new ve.MathNode("mover", [Me(t2.body, e2), r2]);
          return a2.setAttribute("accent", "true"), a2;
        } }), Qt({ type: "phantom", names: ["\\phantom"], props: { numArgs: 1, allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = e2[0];
          return { type: "phantom", mode: r2.mode, body: ee(a2) };
        }, htmlBuilder: function(t2, e2) {
          var r2 = se(t2.body, e2.withPhantom(), false);
          return Dt.makeFragment(r2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = ke(t2.body, e2);
          return new ve.MathNode("mphantom", r2);
        } }), Qt({ type: "hphantom", names: ["\\hphantom"], props: { numArgs: 1, allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = e2[0];
          return { type: "hphantom", mode: r2.mode, body: a2 };
        }, htmlBuilder: function(t2, e2) {
          var r2 = Dt.makeSpan([], [ue(t2.body, e2.withPhantom())]);
          if (r2.height = 0, r2.depth = 0, r2.children) for (var a2 = 0; a2 < r2.children.length; a2++) r2.children[a2].height = 0, r2.children[a2].depth = 0;
          return r2 = Dt.makeVList({ positionType: "firstBaseline", children: [{ type: "elem", elem: r2 }] }, e2), Dt.makeSpan(["mord"], [r2], e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = ke(ee(t2.body), e2), a2 = new ve.MathNode("mphantom", r2), n2 = new ve.MathNode("mpadded", [a2]);
          return n2.setAttribute("height", "0px"), n2.setAttribute("depth", "0px"), n2;
        } }), Qt({ type: "vphantom", names: ["\\vphantom"], props: { numArgs: 1, allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = e2[0];
          return { type: "vphantom", mode: r2.mode, body: a2 };
        }, htmlBuilder: function(t2, e2) {
          var r2 = Dt.makeSpan(["inner"], [ue(t2.body, e2.withPhantom())]), a2 = Dt.makeSpan(["fix"], []);
          return Dt.makeSpan(["mord", "rlap"], [r2, a2], e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = ke(ee(t2.body), e2), a2 = new ve.MathNode("mphantom", r2), n2 = new ve.MathNode("mpadded", [a2]);
          return n2.setAttribute("width", "0px"), n2;
        } }), Qt({ type: "raisebox", names: ["\\raisebox"], props: { numArgs: 2, argTypes: ["size", "hbox"], allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = Ft(e2[0], "size").value, n2 = e2[1];
          return { type: "raisebox", mode: r2.mode, dy: a2, body: n2 };
        }, htmlBuilder: function(t2, e2) {
          var r2 = ue(t2.body, e2), a2 = Tt(t2.dy, e2);
          return Dt.makeVList({ positionType: "shift", positionData: -a2, children: [{ type: "elem", elem: r2 }] }, e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = new ve.MathNode("mpadded", [Me(t2.body, e2)]), a2 = t2.dy.number + t2.dy.unit;
          return r2.setAttribute("voffset", a2), r2;
        } }), Qt({ type: "rule", names: ["\\rule"], props: { numArgs: 2, numOptionalArgs: 1, argTypes: ["size", "size", "size"] }, handler: function(t2, e2, r2) {
          var a2 = t2.parser, n2 = r2[0], i2 = Ft(e2[0], "size"), o2 = Ft(e2[1], "size");
          return { type: "rule", mode: a2.mode, shift: n2 && Ft(n2, "size").value, width: i2.value, height: o2.value };
        }, htmlBuilder: function(t2, e2) {
          var r2 = Dt.makeSpan(["mord", "rule"], [], e2), a2 = Tt(t2.width, e2), n2 = Tt(t2.height, e2), i2 = t2.shift ? Tt(t2.shift, e2) : 0;
          return r2.style.borderRightWidth = a2 + "em", r2.style.borderTopWidth = n2 + "em", r2.style.bottom = i2 + "em", r2.width = a2, r2.height = n2 + i2, r2.depth = -i2, r2.maxFontSize = 1.125 * n2 * e2.sizeMultiplier, r2;
        }, mathmlBuilder: function(t2, e2) {
          var r2 = Tt(t2.width, e2), a2 = Tt(t2.height, e2), n2 = t2.shift ? Tt(t2.shift, e2) : 0, i2 = e2.color && e2.getColor() || "black", o2 = new ve.MathNode("mspace");
          o2.setAttribute("mathbackground", i2), o2.setAttribute("width", r2 + "em"), o2.setAttribute("height", a2 + "em");
          var s2 = new ve.MathNode("mpadded", [o2]);
          return n2 >= 0 ? s2.setAttribute("height", "+" + n2 + "em") : (s2.setAttribute("height", n2 + "em"), s2.setAttribute("depth", "+" + -n2 + "em")), s2.setAttribute("voffset", n2 + "em"), s2;
        } });
        var jr = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"];
        Qt({ type: "sizing", names: jr, props: { numArgs: 0, allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.breakOnTokenText, a2 = t2.funcName, n2 = t2.parser, i2 = n2.parseExpression(false, r2);
          return { type: "sizing", mode: n2.mode, size: jr.indexOf(a2) + 1, body: i2 };
        }, htmlBuilder: function(t2, e2) {
          var r2 = e2.havingSize(t2.size);
          return _r(t2.body, r2, e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = e2.havingSize(t2.size), a2 = ke(t2.body, r2), n2 = new ve.MathNode("mstyle", a2);
          return n2.setAttribute("mathsize", r2.sizeMultiplier + "em"), n2;
        } }), Qt({ type: "smash", names: ["\\smash"], props: { numArgs: 1, numOptionalArgs: 1, allowedInText: true }, handler: function(t2, e2, r2) {
          var a2 = t2.parser, n2 = false, i2 = false, o2 = r2[0] && Ft(r2[0], "ordgroup");
          if (o2) for (var s2 = "", h2 = 0; h2 < o2.body.length; ++h2) {
            if ("t" === (s2 = o2.body[h2].text)) n2 = true;
            else {
              if ("b" !== s2) {
                n2 = false, i2 = false;
                break;
              }
              i2 = true;
            }
          }
          else n2 = true, i2 = true;
          var l2 = e2[0];
          return { type: "smash", mode: a2.mode, body: l2, smashHeight: n2, smashDepth: i2 };
        }, htmlBuilder: function(t2, e2) {
          var r2 = Dt.makeSpan([], [ue(t2.body, e2)]);
          if (!t2.smashHeight && !t2.smashDepth) return r2;
          if (t2.smashHeight && (r2.height = 0, r2.children)) for (var a2 = 0; a2 < r2.children.length; a2++) r2.children[a2].height = 0;
          if (t2.smashDepth && (r2.depth = 0, r2.children)) for (var n2 = 0; n2 < r2.children.length; n2++) r2.children[n2].depth = 0;
          var i2 = Dt.makeVList({ positionType: "firstBaseline", children: [{ type: "elem", elem: r2 }] }, e2);
          return Dt.makeSpan(["mord"], [i2], e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = new ve.MathNode("mpadded", [Me(t2.body, e2)]);
          return t2.smashHeight && r2.setAttribute("height", "0px"), t2.smashDepth && r2.setAttribute("depth", "0px"), r2;
        } }), Qt({ type: "sqrt", names: ["\\sqrt"], props: { numArgs: 1, numOptionalArgs: 1 }, handler: function(t2, e2, r2) {
          var a2 = t2.parser, n2 = r2[0], i2 = e2[0];
          return { type: "sqrt", mode: a2.mode, body: i2, index: n2 };
        }, htmlBuilder: function(t2, e2) {
          var r2 = ue(t2.body, e2.havingCrampedStyle());
          0 === r2.height && (r2.height = e2.fontMetrics().xHeight), r2 = Dt.wrapFragment(r2, e2);
          var a2 = e2.fontMetrics().defaultRuleThickness, n2 = a2;
          e2.style.id < w.TEXT.id && (n2 = e2.fontMetrics().xHeight);
          var i2 = a2 + n2 / 4, o2 = r2.height + r2.depth + i2 + a2, s2 = ir(o2, e2), h2 = s2.span, l2 = s2.ruleWidth, m2 = s2.advanceWidth, c2 = h2.height - l2;
          c2 > r2.height + r2.depth + i2 && (i2 = (i2 + c2 - r2.height - r2.depth) / 2);
          var u2 = h2.height - r2.height - i2 - l2;
          r2.style.paddingLeft = m2 + "em";
          var p2 = Dt.makeVList({ positionType: "firstBaseline", children: [{ type: "elem", elem: r2, wrapperClasses: ["svg-align"] }, { type: "kern", size: -(r2.height + u2) }, { type: "elem", elem: h2 }, { type: "kern", size: l2 }] }, e2);
          if (t2.index) {
            var d2 = e2.havingStyle(w.SCRIPTSCRIPT), f2 = ue(t2.index, d2, e2), g2 = 0.6 * (p2.height - p2.depth), x2 = Dt.makeVList({ positionType: "shift", positionData: -g2, children: [{ type: "elem", elem: f2 }] }, e2), v2 = Dt.makeSpan(["root"], [x2]);
            return Dt.makeSpan(["mord", "sqrt"], [v2, p2], e2);
          }
          return Dt.makeSpan(["mord", "sqrt"], [p2], e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = t2.body, a2 = t2.index;
          return a2 ? new ve.MathNode("mroot", [Me(r2, e2), Me(a2, e2)]) : new ve.MathNode("msqrt", [Me(r2, e2)]);
        } });
        var $r = { display: w.DISPLAY, text: w.TEXT, script: w.SCRIPT, scriptscript: w.SCRIPTSCRIPT };
        Qt({ type: "styling", names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"], props: { numArgs: 0, allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.breakOnTokenText, a2 = t2.funcName, n2 = t2.parser, i2 = n2.parseExpression(true, r2), o2 = a2.slice(1, a2.length - 5);
          return { type: "styling", mode: n2.mode, style: o2, body: i2 };
        }, htmlBuilder: function(t2, e2) {
          var r2 = $r[t2.style], a2 = e2.havingStyle(r2).withFont("");
          return _r(t2.body, a2, e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = $r[t2.style], a2 = e2.havingStyle(r2), n2 = ke(t2.body, a2), i2 = new ve.MathNode("mstyle", n2), o2 = { display: ["0", "true"], text: ["0", "false"], script: ["1", "false"], scriptscript: ["2", "false"] }[t2.style];
          return i2.setAttribute("scriptlevel", o2[0]), i2.setAttribute("displaystyle", o2[1]), i2;
        } });
        te({ type: "supsub", htmlBuilder: function(t2, e2) {
          var r2 = function(t3, e3) {
            var r3 = t3.base;
            return r3 ? "op" === r3.type ? r3.limits && (e3.style.size === w.DISPLAY.size || r3.alwaysHandleSupSub) ? Ur : null : "operatorname" === r3.type ? r3.alwaysHandleSupSub && (e3.style.size === w.DISPLAY.size || r3.limits) ? Xr : null : "accent" === r3.type ? c.isCharacterBox(r3.base) ? Ee : null : "horizBrace" === r3.type && !t3.sub === r3.isOver ? Hr : null : null;
          }(t2, e2);
          if (r2) return r2(t2, e2);
          var a2, n2, i2, o2 = t2.base, s2 = t2.sup, h2 = t2.sub, l2 = ue(o2, e2), m2 = e2.fontMetrics(), u2 = 0, p2 = 0, d2 = o2 && c.isCharacterBox(o2);
          if (s2) {
            var f2 = e2.havingStyle(e2.style.sup());
            a2 = ue(s2, f2, e2), d2 || (u2 = l2.height - f2.fontMetrics().supDrop * f2.sizeMultiplier / e2.sizeMultiplier);
          }
          if (h2) {
            var g2 = e2.havingStyle(e2.style.sub());
            n2 = ue(h2, g2, e2), d2 || (p2 = l2.depth + g2.fontMetrics().subDrop * g2.sizeMultiplier / e2.sizeMultiplier);
          }
          i2 = e2.style === w.DISPLAY ? m2.sup1 : e2.style.cramped ? m2.sup3 : m2.sup2;
          var x2, v2 = e2.sizeMultiplier, b2 = 0.5 / m2.ptPerEm / v2 + "em", y2 = null;
          if (n2) {
            var k2 = t2.base && "op" === t2.base.type && t2.base.name && ("\\oiint" === t2.base.name || "\\oiiint" === t2.base.name);
            (l2 instanceof E || k2) && (y2 = -l2.italic + "em");
          }
          if (a2 && n2) {
            u2 = Math.max(u2, i2, a2.depth + 0.25 * m2.xHeight), p2 = Math.max(p2, m2.sub2);
            var S2 = 4 * m2.defaultRuleThickness;
            if (u2 - a2.depth - (n2.height - p2) < S2) {
              p2 = S2 - (u2 - a2.depth) + n2.height;
              var M2 = 0.8 * m2.xHeight - (u2 - a2.depth);
              M2 > 0 && (u2 += M2, p2 -= M2);
            }
            var z2 = [{ type: "elem", elem: n2, shift: p2, marginRight: b2, marginLeft: y2 }, { type: "elem", elem: a2, shift: -u2, marginRight: b2 }];
            x2 = Dt.makeVList({ positionType: "individualShift", children: z2 }, e2);
          } else if (n2) {
            p2 = Math.max(p2, m2.sub1, n2.height - 0.8 * m2.xHeight);
            var A2 = [{ type: "elem", elem: n2, marginLeft: y2, marginRight: b2 }];
            x2 = Dt.makeVList({ positionType: "shift", positionData: p2, children: A2 }, e2);
          } else {
            if (!a2) throw new Error("supsub must have either sup or sub.");
            u2 = Math.max(u2, i2, a2.depth + 0.25 * m2.xHeight), x2 = Dt.makeVList({ positionType: "shift", positionData: -u2, children: [{ type: "elem", elem: a2, marginRight: b2 }] }, e2);
          }
          var T2 = me(l2, "right") || "mord";
          return Dt.makeSpan([T2], [l2, Dt.makeSpan(["msupsub"], [x2])], e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2, a2 = false, n2 = Vt(t2.base, "horizBrace");
          n2 && !!t2.sup === n2.isOver && (a2 = true, r2 = n2.isOver), !t2.base || "op" !== t2.base.type && "operatorname" !== t2.base.type || (t2.base.parentIsSupSub = true);
          var i2, o2 = [Me(t2.base, e2)];
          if (t2.sub && o2.push(Me(t2.sub, e2)), t2.sup && o2.push(Me(t2.sup, e2)), a2) i2 = r2 ? "mover" : "munder";
          else if (t2.sub) if (t2.sup) {
            var s2 = t2.base;
            i2 = s2 && "op" === s2.type && s2.limits && e2.style === w.DISPLAY ? "munderover" : s2 && "operatorname" === s2.type && s2.alwaysHandleSupSub && (e2.style === w.DISPLAY || s2.limits) ? "munderover" : "msubsup";
          } else {
            var h2 = t2.base;
            i2 = h2 && "op" === h2.type && h2.limits && (e2.style === w.DISPLAY || h2.alwaysHandleSupSub) ? "munder" : h2 && "operatorname" === h2.type && h2.alwaysHandleSupSub && (h2.limits || e2.style === w.DISPLAY) ? "munder" : "msub";
          }
          else {
            var l2 = t2.base;
            i2 = l2 && "op" === l2.type && l2.limits && (e2.style === w.DISPLAY || l2.alwaysHandleSupSub) ? "mover" : l2 && "operatorname" === l2.type && l2.alwaysHandleSupSub && (l2.limits || e2.style === w.DISPLAY) ? "mover" : "msup";
          }
          return new ve.MathNode(i2, o2);
        } }), te({ type: "atom", htmlBuilder: function(t2, e2) {
          return Dt.mathsym(t2.text, t2.mode, e2, ["m" + t2.family]);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = new ve.MathNode("mo", [be(t2.text, t2.mode)]);
          if ("bin" === t2.family) {
            var a2 = we(t2, e2);
            "bold-italic" === a2 && r2.setAttribute("mathvariant", a2);
          } else "punct" === t2.family ? r2.setAttribute("separator", "true") : "open" !== t2.family && "close" !== t2.family || r2.setAttribute("stretchy", "false");
          return r2;
        } });
        var Zr = { mi: "italic", mn: "normal", mtext: "normal" };
        te({ type: "mathord", htmlBuilder: function(t2, e2) {
          return Dt.makeOrd(t2, e2, "mathord");
        }, mathmlBuilder: function(t2, e2) {
          var r2 = new ve.MathNode("mi", [be(t2.text, t2.mode, e2)]), a2 = we(t2, e2) || "italic";
          return a2 !== Zr[r2.type] && r2.setAttribute("mathvariant", a2), r2;
        } }), te({ type: "textord", htmlBuilder: function(t2, e2) {
          return Dt.makeOrd(t2, e2, "textord");
        }, mathmlBuilder: function(t2, e2) {
          var r2, a2 = be(t2.text, t2.mode, e2), n2 = we(t2, e2) || "normal";
          return r2 = "text" === t2.mode ? new ve.MathNode("mtext", [a2]) : /[0-9]/.test(t2.text) ? new ve.MathNode("mn", [a2]) : "\\prime" === t2.text ? new ve.MathNode("mo", [a2]) : new ve.MathNode("mi", [a2]), n2 !== Zr[r2.type] && r2.setAttribute("mathvariant", n2), r2;
        } });
        var Kr = { "\\nobreak": "nobreak", "\\allowbreak": "allowbreak" }, Jr = { " ": {}, "\\ ": {}, "~": { className: "nobreak" }, "\\space": {}, "\\nobreakspace": { className: "nobreak" } };
        te({ type: "spacing", htmlBuilder: function(t2, e2) {
          if (Jr.hasOwnProperty(t2.text)) {
            var r2 = Jr[t2.text].className || "";
            if ("text" === t2.mode) {
              var a2 = Dt.makeOrd(t2, e2, "textord");
              return a2.classes.push(r2), a2;
            }
            return Dt.makeSpan(["mspace", r2], [Dt.mathsym(t2.text, t2.mode, e2)], e2);
          }
          if (Kr.hasOwnProperty(t2.text)) return Dt.makeSpan(["mspace", Kr[t2.text]], [], e2);
          throw new o('Unknown type of space "' + t2.text + '"');
        }, mathmlBuilder: function(t2, e2) {
          if (!Jr.hasOwnProperty(t2.text)) {
            if (Kr.hasOwnProperty(t2.text)) return new ve.MathNode("mspace");
            throw new o('Unknown type of space "' + t2.text + '"');
          }
          return new ve.MathNode("mtext", [new ve.TextNode(" ")]);
        } });
        var Qr = function() {
          var t2 = new ve.MathNode("mtd", []);
          return t2.setAttribute("width", "50%"), t2;
        };
        te({ type: "tag", mathmlBuilder: function(t2, e2) {
          var r2 = new ve.MathNode("mtable", [new ve.MathNode("mtr", [Qr(), new ve.MathNode("mtd", [Se(t2.body, e2)]), Qr(), new ve.MathNode("mtd", [Se(t2.tag, e2)])])]);
          return r2.setAttribute("width", "100%"), r2;
        } });
        var ta = { "\\text": void 0, "\\textrm": "textrm", "\\textsf": "textsf", "\\texttt": "texttt", "\\textnormal": "textrm" }, ea = { "\\textbf": "textbf", "\\textmd": "textmd" }, ra = { "\\textit": "textit", "\\textup": "textup" }, aa = function(t2, e2) {
          var r2 = t2.font;
          return r2 ? ta[r2] ? e2.withTextFontFamily(ta[r2]) : ea[r2] ? e2.withTextFontWeight(ea[r2]) : e2.withTextFontShape(ra[r2]) : e2;
        };
        Qt({ type: "text", names: ["\\text", "\\textrm", "\\textsf", "\\texttt", "\\textnormal", "\\textbf", "\\textmd", "\\textit", "\\textup"], props: { numArgs: 1, argTypes: ["text"], greediness: 2, allowedInText: true }, handler: function(t2, e2) {
          var r2 = t2.parser, a2 = t2.funcName, n2 = e2[0];
          return { type: "text", mode: r2.mode, body: ee(n2), font: a2 };
        }, htmlBuilder: function(t2, e2) {
          var r2 = aa(t2, e2), a2 = se(t2.body, r2, true);
          return Dt.makeSpan(["mord", "text"], Dt.tryCombineChars(a2), r2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = aa(t2, e2);
          return Se(t2.body, r2);
        } }), Qt({ type: "underline", names: ["\\underline"], props: { numArgs: 1, allowedInText: true }, handler: function(t2, e2) {
          return { type: "underline", mode: t2.parser.mode, body: e2[0] };
        }, htmlBuilder: function(t2, e2) {
          var r2 = ue(t2.body, e2), a2 = Dt.makeLineSpan("underline-line", e2), n2 = e2.fontMetrics().defaultRuleThickness, i2 = Dt.makeVList({ positionType: "top", positionData: r2.height, children: [{ type: "kern", size: n2 }, { type: "elem", elem: a2 }, { type: "kern", size: 3 * n2 }, { type: "elem", elem: r2 }] }, e2);
          return Dt.makeSpan(["mord", "underline"], [i2], e2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = new ve.MathNode("mo", [new ve.TextNode("‾")]);
          r2.setAttribute("stretchy", "true");
          var a2 = new ve.MathNode("munder", [Me(t2.body, e2), r2]);
          return a2.setAttribute("accentunder", "true"), a2;
        } }), Qt({ type: "verb", names: ["\\verb"], props: { numArgs: 0, allowedInText: true }, handler: function(t2, e2, r2) {
          throw new o("\\verb ended by end of line instead of matching delimiter");
        }, htmlBuilder: function(t2, e2) {
          for (var r2 = na(t2), a2 = [], n2 = e2.havingStyle(e2.style.text()), i2 = 0; i2 < r2.length; i2++) {
            var o2 = r2[i2];
            "~" === o2 && (o2 = "\\textasciitilde"), a2.push(Dt.makeSymbol(o2, "Typewriter-Regular", t2.mode, n2, ["mord", "texttt"]));
          }
          return Dt.makeSpan(["mord", "text"].concat(n2.sizingClasses(e2)), Dt.tryCombineChars(a2), n2);
        }, mathmlBuilder: function(t2, e2) {
          var r2 = new ve.TextNode(na(t2)), a2 = new ve.MathNode("mtext", [r2]);
          return a2.setAttribute("mathvariant", "monospace"), a2;
        } });
        var na = function(t2) {
          return t2.body.replace(/ /g, t2.star ? "␣" : " ");
        }, ia = Zt, oa = new RegExp("^(\\\\[a-zA-Z@]+)[ \r\n	]*$"), sa = new RegExp("[̀-ͯ]+$"), ha = "([ \r\n	]+)|([!-\\[\\]-‧‪-퟿豈-￿][̀-ͯ]*|[\uD800-\uDBFF][\uDC00-\uDFFF][̀-ͯ]*|\\\\verb\\*([^]).*?\\3|\\\\verb([^*a-zA-Z]).*?\\4|\\\\operatorname\\*|\\\\[a-zA-Z@]+[ \r\n	]*|\\\\[^\uD800-\uDFFF])", la = function() {
          function t2(t3, e3) {
            this.input = void 0, this.settings = void 0, this.tokenRegex = void 0, this.catcodes = void 0, this.input = t3, this.settings = e3, this.tokenRegex = new RegExp(ha, "g"), this.catcodes = { "%": 14 };
          }
          var e2 = t2.prototype;
          return e2.setCatcode = function(t3, e3) {
            this.catcodes[t3] = e3;
          }, e2.lex = function() {
            var t3 = this.input, e3 = this.tokenRegex.lastIndex;
            if (e3 === t3.length) return new n("EOF", new a(this, e3, e3));
            var r2 = this.tokenRegex.exec(t3);
            if (null === r2 || r2.index !== e3) throw new o("Unexpected character: '" + t3[e3] + "'", new n(t3[e3], new a(this, e3, e3 + 1)));
            var i2 = r2[2] || " ";
            if (14 === this.catcodes[i2]) {
              var s2 = t3.indexOf("\n", this.tokenRegex.lastIndex);
              return -1 === s2 ? (this.tokenRegex.lastIndex = t3.length, this.settings.reportNonstrict("commentAtEnd", "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")) : this.tokenRegex.lastIndex = s2 + 1, this.lex();
            }
            var h2 = i2.match(oa);
            return h2 && (i2 = h2[1]), new n(i2, new a(this, e3, this.tokenRegex.lastIndex));
          }, t2;
        }(), ma = function() {
          function t2(t3, e3) {
            void 0 === t3 && (t3 = {}), void 0 === e3 && (e3 = {}), this.current = void 0, this.builtins = void 0, this.undefStack = void 0, this.current = e3, this.builtins = t3, this.undefStack = [];
          }
          var e2 = t2.prototype;
          return e2.beginGroup = function() {
            this.undefStack.push({});
          }, e2.endGroup = function() {
            if (0 === this.undefStack.length) throw new o("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");
            var t3 = this.undefStack.pop();
            for (var e3 in t3) t3.hasOwnProperty(e3) && (void 0 === t3[e3] ? delete this.current[e3] : this.current[e3] = t3[e3]);
          }, e2.has = function(t3) {
            return this.current.hasOwnProperty(t3) || this.builtins.hasOwnProperty(t3);
          }, e2.get = function(t3) {
            return this.current.hasOwnProperty(t3) ? this.current[t3] : this.builtins[t3];
          }, e2.set = function(t3, e3, r2) {
            if (void 0 === r2 && (r2 = false), r2) {
              for (var a2 = 0; a2 < this.undefStack.length; a2++) delete this.undefStack[a2][t3];
              this.undefStack.length > 0 && (this.undefStack[this.undefStack.length - 1][t3] = e3);
            } else {
              var n2 = this.undefStack[this.undefStack.length - 1];
              n2 && !n2.hasOwnProperty(t3) && (n2[t3] = this.current[t3]);
            }
            this.current[t3] = e3;
          }, t2;
        }(), ca = {}, ua = ca;
        function pa(t2, e2) {
          ca[t2] = e2;
        }
        pa("\\@firstoftwo", function(t2) {
          return { tokens: t2.consumeArgs(2)[0], numArgs: 0 };
        }), pa("\\@secondoftwo", function(t2) {
          return { tokens: t2.consumeArgs(2)[1], numArgs: 0 };
        }), pa("\\@ifnextchar", function(t2) {
          var e2 = t2.consumeArgs(3), r2 = t2.future();
          return 1 === e2[0].length && e2[0][0].text === r2.text ? { tokens: e2[1], numArgs: 0 } : { tokens: e2[2], numArgs: 0 };
        }), pa("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}"), pa("\\TextOrMath", function(t2) {
          var e2 = t2.consumeArgs(2);
          return "text" === t2.mode ? { tokens: e2[0], numArgs: 0 } : { tokens: e2[1], numArgs: 0 };
        });
        var da = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, a: 10, A: 10, b: 11, B: 11, c: 12, C: 12, d: 13, D: 13, e: 14, E: 14, f: 15, F: 15 };
        pa("\\char", function(t2) {
          var e2, r2 = t2.popToken(), a2 = "";
          if ("'" === r2.text) e2 = 8, r2 = t2.popToken();
          else if ('"' === r2.text) e2 = 16, r2 = t2.popToken();
          else if ("`" === r2.text) if ("\\" === (r2 = t2.popToken()).text[0]) a2 = r2.text.charCodeAt(1);
          else {
            if ("EOF" === r2.text) throw new o("\\char` missing argument");
            a2 = r2.text.charCodeAt(0);
          }
          else e2 = 10;
          if (e2) {
            if (null == (a2 = da[r2.text]) || a2 >= e2) throw new o("Invalid base-" + e2 + " digit " + r2.text);
            for (var n2; null != (n2 = da[t2.future().text]) && n2 < e2; ) a2 *= e2, a2 += n2, t2.popToken();
          }
          return "\\@char{" + a2 + "}";
        });
        var fa = function(t2, e2) {
          var r2 = t2.consumeArgs(1)[0];
          if (1 !== r2.length) throw new o("\\gdef's first argument must be a macro name");
          var a2 = r2[0].text, n2 = 0;
          for (r2 = t2.consumeArgs(1)[0]; 1 === r2.length && "#" === r2[0].text; ) {
            if (1 !== (r2 = t2.consumeArgs(1)[0]).length) throw new o('Invalid argument number length "' + r2.length + '"');
            if (!/^[1-9]$/.test(r2[0].text)) throw new o('Invalid argument number "' + r2[0].text + '"');
            if (n2++, parseInt(r2[0].text) !== n2) throw new o('Argument number "' + r2[0].text + '" out of order');
            r2 = t2.consumeArgs(1)[0];
          }
          return t2.macros.set(a2, { tokens: r2, numArgs: n2 }, e2), "";
        };
        pa("\\gdef", function(t2) {
          return fa(t2, true);
        }), pa("\\def", function(t2) {
          return fa(t2, false);
        }), pa("\\global", function(t2) {
          var e2 = t2.consumeArgs(1)[0];
          if (1 !== e2.length) throw new o("Invalid command after \\global");
          var r2 = e2[0].text;
          if ("\\def" === r2) return fa(t2, true);
          throw new o("Invalid command '" + r2 + "' after \\global");
        });
        var ga = function(t2, e2, r2) {
          var a2 = t2.consumeArgs(1)[0];
          if (1 !== a2.length) throw new o("\\newcommand's first argument must be a macro name");
          var n2 = a2[0].text, i2 = t2.isDefined(n2);
          if (i2 && !e2) throw new o("\\newcommand{" + n2 + "} attempting to redefine " + n2 + "; use \\renewcommand");
          if (!i2 && !r2) throw new o("\\renewcommand{" + n2 + "} when command " + n2 + " does not yet exist; use \\newcommand");
          var s2 = 0;
          if (1 === (a2 = t2.consumeArgs(1)[0]).length && "[" === a2[0].text) {
            for (var h2 = "", l2 = t2.expandNextToken(); "]" !== l2.text && "EOF" !== l2.text; ) h2 += l2.text, l2 = t2.expandNextToken();
            if (!h2.match(/^\s*[0-9]+\s*$/)) throw new o("Invalid number of arguments: " + h2);
            s2 = parseInt(h2), a2 = t2.consumeArgs(1)[0];
          }
          return t2.macros.set(n2, { tokens: a2, numArgs: s2 }), "";
        };
        pa("\\newcommand", function(t2) {
          return ga(t2, false, true);
        }), pa("\\renewcommand", function(t2) {
          return ga(t2, true, false);
        }), pa("\\providecommand", function(t2) {
          return ga(t2, true, true);
        }), pa("\\bgroup", "{"), pa("\\egroup", "}"), pa("\\lq", "`"), pa("\\rq", "'"), pa("\\aa", "\\r a"), pa("\\AA", "\\r A"), pa("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`©}"), pa("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}"), pa("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}"), pa("ℬ", "\\mathscr{B}"), pa("ℰ", "\\mathscr{E}"), pa("ℱ", "\\mathscr{F}"), pa("ℋ", "\\mathscr{H}"), pa("ℐ", "\\mathscr{I}"), pa("ℒ", "\\mathscr{L}"), pa("ℳ", "\\mathscr{M}"), pa("ℛ", "\\mathscr{R}"), pa("ℭ", "\\mathfrak{C}"), pa("ℌ", "\\mathfrak{H}"), pa("ℨ", "\\mathfrak{Z}"), pa("\\Bbbk", "\\Bbb{k}"), pa("·", "\\cdotp"), pa("\\llap", "\\mathllap{\\textrm{#1}}"), pa("\\rlap", "\\mathrlap{\\textrm{#1}}"), pa("\\clap", "\\mathclap{\\textrm{#1}}"), pa("\\not", '\\html@mathml{\\mathrel{\\mathrlap\\@not}}{\\char"338}'), pa("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}"), pa("\\ne", "\\neq"), pa("≠", "\\neq"), pa("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}"), pa("∉", "\\notin"), pa("≘", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}"), pa("≙", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}"), pa("≚", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}"), pa("≛", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}"), pa("≝", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}"), pa("≞", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}"), pa("≟", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}"), pa("⟂", "\\perp"), pa("‼", "\\mathclose{!\\mkern-0.8mu!}"), pa("∌", "\\notni"), pa("⌜", "\\ulcorner"), pa("⌝", "\\urcorner"), pa("⌞", "\\llcorner"), pa("⌟", "\\lrcorner"), pa("©", "\\copyright"), pa("®", "\\textregistered"), pa("️", "\\textregistered"), pa("\\vdots", "\\mathord{\\varvdots\\rule{0pt}{15pt}}"), pa("⋮", "\\vdots"), pa("\\varGamma", "\\mathit{\\Gamma}"), pa("\\varDelta", "\\mathit{\\Delta}"), pa("\\varTheta", "\\mathit{\\Theta}"), pa("\\varLambda", "\\mathit{\\Lambda}"), pa("\\varXi", "\\mathit{\\Xi}"), pa("\\varPi", "\\mathit{\\Pi}"), pa("\\varSigma", "\\mathit{\\Sigma}"), pa("\\varUpsilon", "\\mathit{\\Upsilon}"), pa("\\varPhi", "\\mathit{\\Phi}"), pa("\\varPsi", "\\mathit{\\Psi}"), pa("\\varOmega", "\\mathit{\\Omega}"), pa("\\substack", "\\begin{subarray}{c}#1\\end{subarray}"), pa("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu"), pa("\\boxed", "\\fbox{$\\displaystyle{#1}$}"), pa("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;"), pa("\\implies", "\\DOTSB\\;\\Longrightarrow\\;"), pa("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;");
        var xa = { ",": "\\dotsc", "\\not": "\\dotsb", "+": "\\dotsb", "=": "\\dotsb", "<": "\\dotsb", ">": "\\dotsb", "-": "\\dotsb", "*": "\\dotsb", ":": "\\dotsb", "\\DOTSB": "\\dotsb", "\\coprod": "\\dotsb", "\\bigvee": "\\dotsb", "\\bigwedge": "\\dotsb", "\\biguplus": "\\dotsb", "\\bigcap": "\\dotsb", "\\bigcup": "\\dotsb", "\\prod": "\\dotsb", "\\sum": "\\dotsb", "\\bigotimes": "\\dotsb", "\\bigoplus": "\\dotsb", "\\bigodot": "\\dotsb", "\\bigsqcup": "\\dotsb", "\\And": "\\dotsb", "\\longrightarrow": "\\dotsb", "\\Longrightarrow": "\\dotsb", "\\longleftarrow": "\\dotsb", "\\Longleftarrow": "\\dotsb", "\\longleftrightarrow": "\\dotsb", "\\Longleftrightarrow": "\\dotsb", "\\mapsto": "\\dotsb", "\\longmapsto": "\\dotsb", "\\hookrightarrow": "\\dotsb", "\\doteq": "\\dotsb", "\\mathbin": "\\dotsb", "\\mathrel": "\\dotsb", "\\relbar": "\\dotsb", "\\Relbar": "\\dotsb", "\\xrightarrow": "\\dotsb", "\\xleftarrow": "\\dotsb", "\\DOTSI": "\\dotsi", "\\int": "\\dotsi", "\\oint": "\\dotsi", "\\iint": "\\dotsi", "\\iiint": "\\dotsi", "\\iiiint": "\\dotsi", "\\idotsint": "\\dotsi", "\\DOTSX": "\\dotsx" };
        pa("\\dots", function(t2) {
          var e2 = "\\dotso", r2 = t2.expandAfterFuture().text;
          return r2 in xa ? e2 = xa[r2] : "\\not" === r2.substr(0, 4) ? e2 = "\\dotsb" : r2 in j.math && c.contains(["bin", "rel"], j.math[r2].group) && (e2 = "\\dotsb"), e2;
        });
        var va = { ")": true, "]": true, "\\rbrack": true, "\\}": true, "\\rbrace": true, "\\rangle": true, "\\rceil": true, "\\rfloor": true, "\\rgroup": true, "\\rmoustache": true, "\\right": true, "\\bigr": true, "\\biggr": true, "\\Bigr": true, "\\Biggr": true, $: true, ";": true, ".": true, ",": true };
        pa("\\dotso", function(t2) {
          return t2.future().text in va ? "\\ldots\\," : "\\ldots";
        }), pa("\\dotsc", function(t2) {
          var e2 = t2.future().text;
          return e2 in va && "," !== e2 ? "\\ldots\\," : "\\ldots";
        }), pa("\\cdots", function(t2) {
          return t2.future().text in va ? "\\@cdots\\," : "\\@cdots";
        }), pa("\\dotsb", "\\cdots"), pa("\\dotsm", "\\cdots"), pa("\\dotsi", "\\!\\cdots"), pa("\\dotsx", "\\ldots\\,"), pa("\\DOTSI", "\\relax"), pa("\\DOTSB", "\\relax"), pa("\\DOTSX", "\\relax"), pa("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax"), pa("\\,", "\\tmspace+{3mu}{.1667em}"), pa("\\thinspace", "\\,"), pa("\\>", "\\mskip{4mu}"), pa("\\:", "\\tmspace+{4mu}{.2222em}"), pa("\\medspace", "\\:"), pa("\\;", "\\tmspace+{5mu}{.2777em}"), pa("\\thickspace", "\\;"), pa("\\!", "\\tmspace-{3mu}{.1667em}"), pa("\\negthinspace", "\\!"), pa("\\negmedspace", "\\tmspace-{4mu}{.2222em}"), pa("\\negthickspace", "\\tmspace-{5mu}{.277em}"), pa("\\enspace", "\\kern.5em "), pa("\\enskip", "\\hskip.5em\\relax"), pa("\\quad", "\\hskip1em\\relax"), pa("\\qquad", "\\hskip2em\\relax"), pa("\\tag", "\\@ifstar\\tag@literal\\tag@paren"), pa("\\tag@paren", "\\tag@literal{({#1})}"), pa("\\tag@literal", function(t2) {
          if (t2.macros.get("\\df@tag")) throw new o("Multiple \\tag");
          return "\\gdef\\df@tag{\\text{#1}}";
        }), pa("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}"), pa("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)"), pa("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}"), pa("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1"), pa("\\pmb", "\\html@mathml{\\@binrel{#1}{\\mathrlap{#1}\\kern0.5px#1}}{\\mathbf{#1}}"), pa("\\\\", "\\newline"), pa("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");
        var ba = F["Main-Regular"]["T".charCodeAt(0)][1] - 0.7 * F["Main-Regular"]["A".charCodeAt(0)][1] + "em";
        pa("\\LaTeX", "\\textrm{\\html@mathml{L\\kern-.36em\\raisebox{" + ba + "}{\\scriptstyle A}\\kern-.15em\\TeX}{LaTeX}}"), pa("\\KaTeX", "\\textrm{\\html@mathml{K\\kern-.17em\\raisebox{" + ba + "}{\\scriptstyle A}\\kern-.15em\\TeX}{KaTeX}}"), pa("\\hspace", "\\@ifstar\\@hspacer\\@hspace"), pa("\\@hspace", "\\hskip #1\\relax"), pa("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax"), pa("\\ordinarycolon", ":"), pa("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}"), pa("\\dblcolon", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}'), pa("\\coloneqq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}'), pa("\\Coloneqq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}'), pa("\\coloneq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}'), pa("\\Coloneq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}'), pa("\\eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}'), pa("\\Eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}'), pa("\\eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}'), pa("\\Eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}'), pa("\\colonapprox", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}'), pa("\\Colonapprox", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}'), pa("\\colonsim", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}'), pa("\\Colonsim", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}'), pa("∷", "\\dblcolon"), pa("∹", "\\eqcolon"), pa("≔", "\\coloneqq"), pa("≕", "\\eqqcolon"), pa("⩴", "\\Coloneqq"), pa("\\ratio", "\\vcentcolon"), pa("\\coloncolon", "\\dblcolon"), pa("\\colonequals", "\\coloneqq"), pa("\\coloncolonequals", "\\Coloneqq"), pa("\\equalscolon", "\\eqqcolon"), pa("\\equalscoloncolon", "\\Eqqcolon"), pa("\\colonminus", "\\coloneq"), pa("\\coloncolonminus", "\\Coloneq"), pa("\\minuscolon", "\\eqcolon"), pa("\\minuscoloncolon", "\\Eqcolon"), pa("\\coloncolonapprox", "\\Colonapprox"), pa("\\coloncolonsim", "\\Colonsim"), pa("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), pa("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}"), pa("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), pa("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}"), pa("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}"), pa("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}"), pa("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}"), pa("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{≩}"), pa("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{≨}"), pa("\\ngeqq", "\\html@mathml{\\@ngeqq}{≱}"), pa("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{≱}"), pa("\\nleqq", "\\html@mathml{\\@nleqq}{≰}"), pa("\\nleqslant", "\\html@mathml{\\@nleqslant}{≰}"), pa("\\nshortmid", "\\html@mathml{\\@nshortmid}{∤}"), pa("\\nshortparallel", "\\html@mathml{\\@nshortparallel}{∦}"), pa("\\nsubseteqq", "\\html@mathml{\\@nsubseteqq}{⊈}"), pa("\\nsupseteqq", "\\html@mathml{\\@nsupseteqq}{⊉}"), pa("\\varsubsetneq", "\\html@mathml{\\@varsubsetneq}{⊊}"), pa("\\varsubsetneqq", "\\html@mathml{\\@varsubsetneqq}{⫋}"), pa("\\varsupsetneq", "\\html@mathml{\\@varsupsetneq}{⊋}"), pa("\\varsupsetneqq", "\\html@mathml{\\@varsupsetneqq}{⫌}"), pa("\\llbracket", "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}"), pa("\\rrbracket", "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}"), pa("⟦", "\\llbracket"), pa("⟧", "\\rrbracket"), pa("\\lBrace", "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}"), pa("\\rBrace", "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}"), pa("⦃", "\\lBrace"), pa("⦄", "\\rBrace"), pa("\\darr", "\\downarrow"), pa("\\dArr", "\\Downarrow"), pa("\\Darr", "\\Downarrow"), pa("\\lang", "\\langle"), pa("\\rang", "\\rangle"), pa("\\uarr", "\\uparrow"), pa("\\uArr", "\\Uparrow"), pa("\\Uarr", "\\Uparrow"), pa("\\N", "\\mathbb{N}"), pa("\\R", "\\mathbb{R}"), pa("\\Z", "\\mathbb{Z}"), pa("\\alef", "\\aleph"), pa("\\alefsym", "\\aleph"), pa("\\Alpha", "\\mathrm{A}"), pa("\\Beta", "\\mathrm{B}"), pa("\\bull", "\\bullet"), pa("\\Chi", "\\mathrm{X}"), pa("\\clubs", "\\clubsuit"), pa("\\cnums", "\\mathbb{C}"), pa("\\Complex", "\\mathbb{C}"), pa("\\Dagger", "\\ddagger"), pa("\\diamonds", "\\diamondsuit"), pa("\\empty", "\\emptyset"), pa("\\Epsilon", "\\mathrm{E}"), pa("\\Eta", "\\mathrm{H}"), pa("\\exist", "\\exists"), pa("\\harr", "\\leftrightarrow"), pa("\\hArr", "\\Leftrightarrow"), pa("\\Harr", "\\Leftrightarrow"), pa("\\hearts", "\\heartsuit"), pa("\\image", "\\Im"), pa("\\infin", "\\infty"), pa("\\Iota", "\\mathrm{I}"), pa("\\isin", "\\in"), pa("\\Kappa", "\\mathrm{K}"), pa("\\larr", "\\leftarrow"), pa("\\lArr", "\\Leftarrow"), pa("\\Larr", "\\Leftarrow"), pa("\\lrarr", "\\leftrightarrow"), pa("\\lrArr", "\\Leftrightarrow"), pa("\\Lrarr", "\\Leftrightarrow"), pa("\\Mu", "\\mathrm{M}"), pa("\\natnums", "\\mathbb{N}"), pa("\\Nu", "\\mathrm{N}"), pa("\\Omicron", "\\mathrm{O}"), pa("\\plusmn", "\\pm"), pa("\\rarr", "\\rightarrow"), pa("\\rArr", "\\Rightarrow"), pa("\\Rarr", "\\Rightarrow"), pa("\\real", "\\Re"), pa("\\reals", "\\mathbb{R}"), pa("\\Reals", "\\mathbb{R}"), pa("\\Rho", "\\mathrm{P}"), pa("\\sdot", "\\cdot"), pa("\\sect", "\\S"), pa("\\spades", "\\spadesuit"), pa("\\sub", "\\subset"), pa("\\sube", "\\subseteq"), pa("\\supe", "\\supseteq"), pa("\\Tau", "\\mathrm{T}"), pa("\\thetasym", "\\vartheta"), pa("\\weierp", "\\wp"), pa("\\Zeta", "\\mathrm{Z}"), pa("\\argmin", "\\DOTSB\\operatorname*{arg\\,min}"), pa("\\argmax", "\\DOTSB\\operatorname*{arg\\,max}"), pa("\\plim", "\\DOTSB\\mathop{\\operatorname{plim}}\\limits"), pa("\\blue", "\\textcolor{##6495ed}{#1}"), pa("\\orange", "\\textcolor{##ffa500}{#1}"), pa("\\pink", "\\textcolor{##ff00af}{#1}"), pa("\\red", "\\textcolor{##df0030}{#1}"), pa("\\green", "\\textcolor{##28ae7b}{#1}"), pa("\\gray", "\\textcolor{gray}{#1}"), pa("\\purple", "\\textcolor{##9d38bd}{#1}"), pa("\\blueA", "\\textcolor{##ccfaff}{#1}"), pa("\\blueB", "\\textcolor{##80f6ff}{#1}"), pa("\\blueC", "\\textcolor{##63d9ea}{#1}"), pa("\\blueD", "\\textcolor{##11accd}{#1}"), pa("\\blueE", "\\textcolor{##0c7f99}{#1}"), pa("\\tealA", "\\textcolor{##94fff5}{#1}"), pa("\\tealB", "\\textcolor{##26edd5}{#1}"), pa("\\tealC", "\\textcolor{##01d1c1}{#1}"), pa("\\tealD", "\\textcolor{##01a995}{#1}"), pa("\\tealE", "\\textcolor{##208170}{#1}"), pa("\\greenA", "\\textcolor{##b6ffb0}{#1}"), pa("\\greenB", "\\textcolor{##8af281}{#1}"), pa("\\greenC", "\\textcolor{##74cf70}{#1}"), pa("\\greenD", "\\textcolor{##1fab54}{#1}"), pa("\\greenE", "\\textcolor{##0d923f}{#1}"), pa("\\goldA", "\\textcolor{##ffd0a9}{#1}"), pa("\\goldB", "\\textcolor{##ffbb71}{#1}"), pa("\\goldC", "\\textcolor{##ff9c39}{#1}"), pa("\\goldD", "\\textcolor{##e07d10}{#1}"), pa("\\goldE", "\\textcolor{##a75a05}{#1}"), pa("\\redA", "\\textcolor{##fca9a9}{#1}"), pa("\\redB", "\\textcolor{##ff8482}{#1}"), pa("\\redC", "\\textcolor{##f9685d}{#1}"), pa("\\redD", "\\textcolor{##e84d39}{#1}"), pa("\\redE", "\\textcolor{##bc2612}{#1}"), pa("\\maroonA", "\\textcolor{##ffbde0}{#1}"), pa("\\maroonB", "\\textcolor{##ff92c6}{#1}"), pa("\\maroonC", "\\textcolor{##ed5fa6}{#1}"), pa("\\maroonD", "\\textcolor{##ca337c}{#1}"), pa("\\maroonE", "\\textcolor{##9e034e}{#1}"), pa("\\purpleA", "\\textcolor{##ddd7ff}{#1}"), pa("\\purpleB", "\\textcolor{##c6b9fc}{#1}"), pa("\\purpleC", "\\textcolor{##aa87ff}{#1}"), pa("\\purpleD", "\\textcolor{##7854ab}{#1}"), pa("\\purpleE", "\\textcolor{##543b78}{#1}"), pa("\\mintA", "\\textcolor{##f5f9e8}{#1}"), pa("\\mintB", "\\textcolor{##edf2df}{#1}"), pa("\\mintC", "\\textcolor{##e0e5cc}{#1}"), pa("\\grayA", "\\textcolor{##f6f7f7}{#1}"), pa("\\grayB", "\\textcolor{##f0f1f2}{#1}"), pa("\\grayC", "\\textcolor{##e3e5e6}{#1}"), pa("\\grayD", "\\textcolor{##d6d8da}{#1}"), pa("\\grayE", "\\textcolor{##babec2}{#1}"), pa("\\grayF", "\\textcolor{##888d93}{#1}"), pa("\\grayG", "\\textcolor{##626569}{#1}"), pa("\\grayH", "\\textcolor{##3b3e40}{#1}"), pa("\\grayI", "\\textcolor{##21242c}{#1}"), pa("\\kaBlue", "\\textcolor{##314453}{#1}"), pa("\\kaGreen", "\\textcolor{##71B307}{#1}");
        var ya = { "\\relax": true, "^": true, _: true, "\\limits": true, "\\nolimits": true }, wa = function() {
          function t2(t3, e3, r2) {
            this.settings = void 0, this.expansionCount = void 0, this.lexer = void 0, this.macros = void 0, this.stack = void 0, this.mode = void 0, this.settings = e3, this.expansionCount = 0, this.feed(t3), this.macros = new ma(ua, e3.macros), this.mode = r2, this.stack = [];
          }
          var e2 = t2.prototype;
          return e2.feed = function(t3) {
            this.lexer = new la(t3, this.settings);
          }, e2.switchMode = function(t3) {
            this.mode = t3;
          }, e2.beginGroup = function() {
            this.macros.beginGroup();
          }, e2.endGroup = function() {
            this.macros.endGroup();
          }, e2.future = function() {
            return 0 === this.stack.length && this.pushToken(this.lexer.lex()), this.stack[this.stack.length - 1];
          }, e2.popToken = function() {
            return this.future(), this.stack.pop();
          }, e2.pushToken = function(t3) {
            this.stack.push(t3);
          }, e2.pushTokens = function(t3) {
            var e3;
            (e3 = this.stack).push.apply(e3, t3);
          }, e2.consumeSpaces = function() {
            for (; ; ) {
              if (" " !== this.future().text) break;
              this.stack.pop();
            }
          }, e2.consumeArgs = function(t3) {
            for (var e3 = [], r2 = 0; r2 < t3; ++r2) {
              this.consumeSpaces();
              var a2 = this.popToken();
              if ("{" === a2.text) {
                for (var n2 = [], i2 = 1; 0 !== i2; ) {
                  var s2 = this.popToken();
                  if (n2.push(s2), "{" === s2.text) ++i2;
                  else if ("}" === s2.text) --i2;
                  else if ("EOF" === s2.text) throw new o("End of input in macro argument", a2);
                }
                n2.pop(), n2.reverse(), e3[r2] = n2;
              } else {
                if ("EOF" === a2.text) throw new o("End of input expecting macro argument");
                e3[r2] = [a2];
              }
            }
            return e3;
          }, e2.expandOnce = function() {
            var t3 = this.popToken(), e3 = t3.text, r2 = this._getExpansion(e3);
            if (null == r2) return this.pushToken(t3), t3;
            if (this.expansionCount++, this.expansionCount > this.settings.maxExpand) throw new o("Too many expansions: infinite loop or need to increase maxExpand setting");
            var a2 = r2.tokens;
            if (r2.numArgs) for (var n2 = this.consumeArgs(r2.numArgs), i2 = (a2 = a2.slice()).length - 1; i2 >= 0; --i2) {
              var s2 = a2[i2];
              if ("#" === s2.text) {
                if (0 === i2) throw new o("Incomplete placeholder at end of macro body", s2);
                if ("#" === (s2 = a2[--i2]).text) a2.splice(i2 + 1, 1);
                else {
                  if (!/^[1-9]$/.test(s2.text)) throw new o("Not a valid argument number", s2);
                  var h2;
                  (h2 = a2).splice.apply(h2, [i2, 2].concat(n2[+s2.text - 1]));
                }
              }
            }
            return this.pushTokens(a2), a2;
          }, e2.expandAfterFuture = function() {
            return this.expandOnce(), this.future();
          }, e2.expandNextToken = function() {
            for (; ; ) {
              var t3 = this.expandOnce();
              if (t3 instanceof n) {
                if ("\\relax" !== t3.text) return this.stack.pop();
                this.stack.pop();
              }
            }
            throw new Error();
          }, e2.expandMacro = function(t3) {
            if (this.macros.get(t3)) {
              var e3 = [], r2 = this.stack.length;
              for (this.pushToken(new n(t3)); this.stack.length > r2; ) {
                this.expandOnce() instanceof n && e3.push(this.stack.pop());
              }
              return e3;
            }
          }, e2.expandMacroAsText = function(t3) {
            var e3 = this.expandMacro(t3);
            return e3 ? e3.map(function(t4) {
              return t4.text;
            }).join("") : e3;
          }, e2._getExpansion = function(t3) {
            var e3 = this.macros.get(t3);
            if (null == e3) return e3;
            var r2 = "function" == typeof e3 ? e3(this) : e3;
            if ("string" == typeof r2) {
              var a2 = 0;
              if (-1 !== r2.indexOf("#")) for (var n2 = r2.replace(/##/g, ""); -1 !== n2.indexOf("#" + (a2 + 1)); ) ++a2;
              for (var i2 = new la(r2, this.settings), o2 = [], s2 = i2.lex(); "EOF" !== s2.text; ) o2.push(s2), s2 = i2.lex();
              return o2.reverse(), { tokens: o2, numArgs: a2 };
            }
            return r2;
          }, e2.isDefined = function(t3) {
            return this.macros.has(t3) || ia.hasOwnProperty(t3) || j.math.hasOwnProperty(t3) || j.text.hasOwnProperty(t3) || ya.hasOwnProperty(t3);
          }, t2;
        }(), ka = { "́": { text: "\\'", math: "\\acute" }, "̀": { text: "\\`", math: "\\grave" }, "̈": { text: '\\"', math: "\\ddot" }, "̃": { text: "\\~", math: "\\tilde" }, "̄": { text: "\\=", math: "\\bar" }, "̆": { text: "\\u", math: "\\breve" }, "̌": { text: "\\v", math: "\\check" }, "̂": { text: "\\^", math: "\\hat" }, "̇": { text: "\\.", math: "\\dot" }, "̊": { text: "\\r", math: "\\mathring" }, "̋": { text: "\\H" } }, Sa = { "á": "á", "à": "à", "ä": "ä", "ǟ": "ǟ", "ã": "ã", "ā": "ā", "ă": "ă", "ắ": "ắ", "ằ": "ằ", "ẵ": "ẵ", "ǎ": "ǎ", "â": "â", "ấ": "ấ", "ầ": "ầ", "ẫ": "ẫ", "ȧ": "ȧ", "ǡ": "ǡ", "å": "å", "ǻ": "ǻ", "ḃ": "ḃ", "ć": "ć", "č": "č", "ĉ": "ĉ", "ċ": "ċ", "ď": "ď", "ḋ": "ḋ", "é": "é", "è": "è", "ë": "ë", "ẽ": "ẽ", "ē": "ē", "ḗ": "ḗ", "ḕ": "ḕ", "ĕ": "ĕ", "ě": "ě", "ê": "ê", "ế": "ế", "ề": "ề", "ễ": "ễ", "ė": "ė", "ḟ": "ḟ", "ǵ": "ǵ", "ḡ": "ḡ", "ğ": "ğ", "ǧ": "ǧ", "ĝ": "ĝ", "ġ": "ġ", "ḧ": "ḧ", "ȟ": "ȟ", "ĥ": "ĥ", "ḣ": "ḣ", "í": "í", "ì": "ì", "ï": "ï", "ḯ": "ḯ", "ĩ": "ĩ", "ī": "ī", "ĭ": "ĭ", "ǐ": "ǐ", "î": "î", "ǰ": "ǰ", "ĵ": "ĵ", "ḱ": "ḱ", "ǩ": "ǩ", "ĺ": "ĺ", "ľ": "ľ", "ḿ": "ḿ", "ṁ": "ṁ", "ń": "ń", "ǹ": "ǹ", "ñ": "ñ", "ň": "ň", "ṅ": "ṅ", "ó": "ó", "ò": "ò", "ö": "ö", "ȫ": "ȫ", "õ": "õ", "ṍ": "ṍ", "ṏ": "ṏ", "ȭ": "ȭ", "ō": "ō", "ṓ": "ṓ", "ṑ": "ṑ", "ŏ": "ŏ", "ǒ": "ǒ", "ô": "ô", "ố": "ố", "ồ": "ồ", "ỗ": "ỗ", "ȯ": "ȯ", "ȱ": "ȱ", "ő": "ő", "ṕ": "ṕ", "ṗ": "ṗ", "ŕ": "ŕ", "ř": "ř", "ṙ": "ṙ", "ś": "ś", "ṥ": "ṥ", "š": "š", "ṧ": "ṧ", "ŝ": "ŝ", "ṡ": "ṡ", "ẗ": "ẗ", "ť": "ť", "ṫ": "ṫ", "ú": "ú", "ù": "ù", "ü": "ü", "ǘ": "ǘ", "ǜ": "ǜ", "ǖ": "ǖ", "ǚ": "ǚ", "ũ": "ũ", "ṹ": "ṹ", "ū": "ū", "ṻ": "ṻ", "ŭ": "ŭ", "ǔ": "ǔ", "û": "û", "ů": "ů", "ű": "ű", "ṽ": "ṽ", "ẃ": "ẃ", "ẁ": "ẁ", "ẅ": "ẅ", "ŵ": "ŵ", "ẇ": "ẇ", "ẘ": "ẘ", "ẍ": "ẍ", "ẋ": "ẋ", "ý": "ý", "ỳ": "ỳ", "ÿ": "ÿ", "ỹ": "ỹ", "ȳ": "ȳ", "ŷ": "ŷ", "ẏ": "ẏ", "ẙ": "ẙ", "ź": "ź", "ž": "ž", "ẑ": "ẑ", "ż": "ż", "Á": "Á", "À": "À", "Ä": "Ä", "Ǟ": "Ǟ", "Ã": "Ã", "Ā": "Ā", "Ă": "Ă", "Ắ": "Ắ", "Ằ": "Ằ", "Ẵ": "Ẵ", "Ǎ": "Ǎ", "Â": "Â", "Ấ": "Ấ", "Ầ": "Ầ", "Ẫ": "Ẫ", "Ȧ": "Ȧ", "Ǡ": "Ǡ", "Å": "Å", "Ǻ": "Ǻ", "Ḃ": "Ḃ", "Ć": "Ć", "Č": "Č", "Ĉ": "Ĉ", "Ċ": "Ċ", "Ď": "Ď", "Ḋ": "Ḋ", "É": "É", "È": "È", "Ë": "Ë", "Ẽ": "Ẽ", "Ē": "Ē", "Ḗ": "Ḗ", "Ḕ": "Ḕ", "Ĕ": "Ĕ", "Ě": "Ě", "Ê": "Ê", "Ế": "Ế", "Ề": "Ề", "Ễ": "Ễ", "Ė": "Ė", "Ḟ": "Ḟ", "Ǵ": "Ǵ", "Ḡ": "Ḡ", "Ğ": "Ğ", "Ǧ": "Ǧ", "Ĝ": "Ĝ", "Ġ": "Ġ", "Ḧ": "Ḧ", "Ȟ": "Ȟ", "Ĥ": "Ĥ", "Ḣ": "Ḣ", "Í": "Í", "Ì": "Ì", "Ï": "Ï", "Ḯ": "Ḯ", "Ĩ": "Ĩ", "Ī": "Ī", "Ĭ": "Ĭ", "Ǐ": "Ǐ", "Î": "Î", "İ": "İ", "Ĵ": "Ĵ", "Ḱ": "Ḱ", "Ǩ": "Ǩ", "Ĺ": "Ĺ", "Ľ": "Ľ", "Ḿ": "Ḿ", "Ṁ": "Ṁ", "Ń": "Ń", "Ǹ": "Ǹ", "Ñ": "Ñ", "Ň": "Ň", "Ṅ": "Ṅ", "Ó": "Ó", "Ò": "Ò", "Ö": "Ö", "Ȫ": "Ȫ", "Õ": "Õ", "Ṍ": "Ṍ", "Ṏ": "Ṏ", "Ȭ": "Ȭ", "Ō": "Ō", "Ṓ": "Ṓ", "Ṑ": "Ṑ", "Ŏ": "Ŏ", "Ǒ": "Ǒ", "Ô": "Ô", "Ố": "Ố", "Ồ": "Ồ", "Ỗ": "Ỗ", "Ȯ": "Ȯ", "Ȱ": "Ȱ", "Ő": "Ő", "Ṕ": "Ṕ", "Ṗ": "Ṗ", "Ŕ": "Ŕ", "Ř": "Ř", "Ṙ": "Ṙ", "Ś": "Ś", "Ṥ": "Ṥ", "Š": "Š", "Ṧ": "Ṧ", "Ŝ": "Ŝ", "Ṡ": "Ṡ", "Ť": "Ť", "Ṫ": "Ṫ", "Ú": "Ú", "Ù": "Ù", "Ü": "Ü", "Ǘ": "Ǘ", "Ǜ": "Ǜ", "Ǖ": "Ǖ", "Ǚ": "Ǚ", "Ũ": "Ũ", "Ṹ": "Ṹ", "Ū": "Ū", "Ṻ": "Ṻ", "Ŭ": "Ŭ", "Ǔ": "Ǔ", "Û": "Û", "Ů": "Ů", "Ű": "Ű", "Ṽ": "Ṽ", "Ẃ": "Ẃ", "Ẁ": "Ẁ", "Ẅ": "Ẅ", "Ŵ": "Ŵ", "Ẇ": "Ẇ", "Ẍ": "Ẍ", "Ẋ": "Ẋ", "Ý": "Ý", "Ỳ": "Ỳ", "Ÿ": "Ÿ", "Ỹ": "Ỹ", "Ȳ": "Ȳ", "Ŷ": "Ŷ", "Ẏ": "Ẏ", "Ź": "Ź", "Ž": "Ž", "Ẑ": "Ẑ", "Ż": "Ż", "ά": "ά", "ὰ": "ὰ", "ᾱ": "ᾱ", "ᾰ": "ᾰ", "έ": "έ", "ὲ": "ὲ", "ή": "ή", "ὴ": "ὴ", "ί": "ί", "ὶ": "ὶ", "ϊ": "ϊ", "ΐ": "ΐ", "ῒ": "ῒ", "ῑ": "ῑ", "ῐ": "ῐ", "ό": "ό", "ὸ": "ὸ", "ύ": "ύ", "ὺ": "ὺ", "ϋ": "ϋ", "ΰ": "ΰ", "ῢ": "ῢ", "ῡ": "ῡ", "ῠ": "ῠ", "ώ": "ώ", "ὼ": "ὼ", "Ύ": "Ύ", "Ὺ": "Ὺ", "Ϋ": "Ϋ", "Ῡ": "Ῡ", "Ῠ": "Ῠ", "Ώ": "Ώ", "Ὼ": "Ὼ" }, Ma = function() {
          function t2(t3, e3) {
            this.mode = void 0, this.gullet = void 0, this.settings = void 0, this.leftrightDepth = void 0, this.nextToken = void 0, this.mode = "math", this.gullet = new wa(t3, e3, this.mode), this.settings = e3, this.leftrightDepth = 0;
          }
          var e2 = t2.prototype;
          return e2.expect = function(t3, e3) {
            if (void 0 === e3 && (e3 = true), this.fetch().text !== t3) throw new o("Expected '" + t3 + "', got '" + this.fetch().text + "'", this.fetch());
            e3 && this.consume();
          }, e2.consume = function() {
            this.nextToken = null;
          }, e2.fetch = function() {
            return null == this.nextToken && (this.nextToken = this.gullet.expandNextToken()), this.nextToken;
          }, e2.switchMode = function(t3) {
            this.mode = t3, this.gullet.switchMode(t3);
          }, e2.parse = function() {
            this.gullet.beginGroup(), this.settings.colorIsTextColor && this.gullet.macros.set("\\color", "\\textcolor");
            var t3 = this.parseExpression(false);
            return this.expect("EOF"), this.gullet.endGroup(), t3;
          }, e2.parseExpression = function(e3, r2) {
            for (var a2 = []; ; ) {
              "math" === this.mode && this.consumeSpaces();
              var n2 = this.fetch();
              if (-1 !== t2.endOfExpression.indexOf(n2.text)) break;
              if (r2 && n2.text === r2) break;
              if (e3 && ia[n2.text] && ia[n2.text].infix) break;
              var i2 = this.parseAtom(r2);
              if (!i2) break;
              a2.push(i2);
            }
            return "text" === this.mode && this.formLigatures(a2), this.handleInfixNodes(a2);
          }, e2.handleInfixNodes = function(t3) {
            for (var e3, r2 = -1, a2 = 0; a2 < t3.length; a2++) {
              var n2 = Vt(t3[a2], "infix");
              if (n2) {
                if (-1 !== r2) throw new o("only one infix operator per group", n2.token);
                r2 = a2, e3 = n2.replaceWith;
              }
            }
            if (-1 !== r2 && e3) {
              var i2, s2, h2 = t3.slice(0, r2), l2 = t3.slice(r2 + 1);
              return i2 = 1 === h2.length && "ordgroup" === h2[0].type ? h2[0] : { type: "ordgroup", mode: this.mode, body: h2 }, s2 = 1 === l2.length && "ordgroup" === l2[0].type ? l2[0] : { type: "ordgroup", mode: this.mode, body: l2 }, ["\\\\abovefrac" === e3 ? this.callFunction(e3, [i2, t3[r2], s2], []) : this.callFunction(e3, [i2, s2], [])];
            }
            return t3;
          }, e2.handleSupSubscript = function(e3) {
            var r2 = this.fetch(), a2 = r2.text;
            this.consume();
            var n2 = this.parseGroup(e3, false, t2.SUPSUB_GREEDINESS, void 0, void 0, true);
            if (!n2) throw new o("Expected group after '" + a2 + "'", r2);
            return n2;
          }, e2.formatUnsupportedCmd = function(t3) {
            for (var e3 = [], r2 = 0; r2 < t3.length; r2++) e3.push({ type: "textord", mode: "text", text: t3[r2] });
            var a2 = { type: "text", mode: this.mode, body: e3 };
            return { type: "color", mode: this.mode, color: this.settings.errorColor, body: [a2] };
          }, e2.parseAtom = function(t3) {
            var e3, r2, a2 = this.parseGroup("atom", false, null, t3);
            if ("text" === this.mode) return a2;
            for (; ; ) {
              this.consumeSpaces();
              var n2 = this.fetch();
              if ("\\limits" === n2.text || "\\nolimits" === n2.text) {
                var i2 = Vt(a2, "op");
                if (i2) {
                  var s2 = "\\limits" === n2.text;
                  i2.limits = s2, i2.alwaysHandleSupSub = true;
                } else {
                  if (!(i2 = Vt(a2, "operatorname")) || !i2.alwaysHandleSupSub) throw new o("Limit controls must follow a math operator", n2);
                  var h2 = "\\limits" === n2.text;
                  i2.limits = h2;
                }
                this.consume();
              } else if ("^" === n2.text) {
                if (e3) throw new o("Double superscript", n2);
                e3 = this.handleSupSubscript("superscript");
              } else if ("_" === n2.text) {
                if (r2) throw new o("Double subscript", n2);
                r2 = this.handleSupSubscript("subscript");
              } else {
                if ("'" !== n2.text) break;
                if (e3) throw new o("Double superscript", n2);
                var l2 = { type: "textord", mode: this.mode, text: "\\prime" }, m2 = [l2];
                for (this.consume(); "'" === this.fetch().text; ) m2.push(l2), this.consume();
                "^" === this.fetch().text && m2.push(this.handleSupSubscript("superscript")), e3 = { type: "ordgroup", mode: this.mode, body: m2 };
              }
            }
            return e3 || r2 ? { type: "supsub", mode: this.mode, base: a2, sup: e3, sub: r2 } : a2;
          }, e2.parseFunction = function(t3, e3, r2) {
            var a2 = this.fetch(), n2 = a2.text, i2 = ia[n2];
            if (!i2) return null;
            if (this.consume(), null != r2 && i2.greediness <= r2) throw new o("Got function '" + n2 + "' with no arguments" + (e3 ? " as " + e3 : ""), a2);
            if ("text" === this.mode && !i2.allowedInText) throw new o("Can't use function '" + n2 + "' in text mode", a2);
            if ("math" === this.mode && false === i2.allowedInMath) throw new o("Can't use function '" + n2 + "' in math mode", a2);
            var s2 = this.parseArguments(n2, i2), h2 = s2.args, l2 = s2.optArgs;
            return this.callFunction(n2, h2, l2, a2, t3);
          }, e2.callFunction = function(t3, e3, r2, a2, n2) {
            var i2 = { funcName: t3, parser: this, token: a2, breakOnTokenText: n2 }, s2 = ia[t3];
            if (s2 && s2.handler) return s2.handler(i2, e3, r2);
            throw new o("No function handler for " + t3);
          }, e2.parseArguments = function(t3, e3) {
            var r2 = e3.numArgs + e3.numOptionalArgs;
            if (0 === r2) return { args: [], optArgs: [] };
            for (var a2 = e3.greediness, n2 = [], i2 = [], s2 = 0; s2 < r2; s2++) {
              var h2 = e3.argTypes && e3.argTypes[s2], l2 = s2 < e3.numOptionalArgs, m2 = s2 > 0 && !l2 || 0 === s2 && !l2 && "math" === this.mode, c2 = this.parseGroupOfType("argument to '" + t3 + "'", h2, l2, a2, m2);
              if (!c2) {
                if (l2) {
                  i2.push(null);
                  continue;
                }
                throw new o("Expected group after '" + t3 + "'", this.fetch());
              }
              (l2 ? i2 : n2).push(c2);
            }
            return { args: n2, optArgs: i2 };
          }, e2.parseGroupOfType = function(t3, e3, r2, a2, n2) {
            switch (e3) {
              case "color":
                return n2 && this.consumeSpaces(), this.parseColorGroup(r2);
              case "size":
                return n2 && this.consumeSpaces(), this.parseSizeGroup(r2);
              case "url":
                return this.parseUrlGroup(r2, n2);
              case "math":
              case "text":
                return this.parseGroup(t3, r2, a2, void 0, e3, n2);
              case "hbox":
                var i2 = this.parseGroup(t3, r2, a2, void 0, "text", n2);
                return i2 ? { type: "styling", mode: i2.mode, body: [i2], style: "text" } : i2;
              case "raw":
                if (n2 && this.consumeSpaces(), r2 && "{" === this.fetch().text) return null;
                var s2 = this.parseStringGroup("raw", r2, true);
                if (s2) return { type: "raw", mode: "text", string: s2.text };
                throw new o("Expected raw group", this.fetch());
              case "original":
              case null:
              case void 0:
                return this.parseGroup(t3, r2, a2, void 0, void 0, n2);
              default:
                throw new o("Unknown group type as " + t3, this.fetch());
            }
          }, e2.consumeSpaces = function() {
            for (; " " === this.fetch().text; ) this.consume();
          }, e2.parseStringGroup = function(t3, e3, r2) {
            var a2 = e3 ? "[" : "{", n2 = e3 ? "]" : "}", i2 = this.fetch();
            if (i2.text !== a2) {
              if (e3) return null;
              if (r2 && "EOF" !== i2.text && /[^{}[\]]/.test(i2.text)) return this.consume(), i2;
            }
            var s2 = this.mode;
            this.mode = "text", this.expect(a2);
            for (var h2, l2 = "", m2 = this.fetch(), c2 = 0, u2 = m2; (h2 = this.fetch()).text !== n2 || r2 && c2 > 0; ) {
              switch (h2.text) {
                case "EOF":
                  throw new o("Unexpected end of input in " + t3, m2.range(u2, l2));
                case a2:
                  c2++;
                  break;
                case n2:
                  c2--;
              }
              l2 += (u2 = h2).text, this.consume();
            }
            return this.expect(n2), this.mode = s2, m2.range(u2, l2);
          }, e2.parseRegexGroup = function(t3, e3) {
            var r2 = this.mode;
            this.mode = "text";
            for (var a2, n2 = this.fetch(), i2 = n2, s2 = ""; "EOF" !== (a2 = this.fetch()).text && t3.test(s2 + a2.text); ) s2 += (i2 = a2).text, this.consume();
            if ("" === s2) throw new o("Invalid " + e3 + ": '" + n2.text + "'", n2);
            return this.mode = r2, n2.range(i2, s2);
          }, e2.parseColorGroup = function(t3) {
            var e3 = this.parseStringGroup("color", t3);
            if (!e3) return null;
            var r2 = /^(#[a-f0-9]{3}|#?[a-f0-9]{6}|[a-z]+)$/i.exec(e3.text);
            if (!r2) throw new o("Invalid color: '" + e3.text + "'", e3);
            var a2 = r2[0];
            return /^[0-9a-f]{6}$/i.test(a2) && (a2 = "#" + a2), { type: "color-token", mode: this.mode, color: a2 };
          }, e2.parseSizeGroup = function(t3) {
            var e3, r2 = false;
            if (!(e3 = t3 || "{" === this.fetch().text ? this.parseStringGroup("size", t3) : this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size"))) return null;
            t3 || 0 !== e3.text.length || (e3.text = "0pt", r2 = true);
            var a2 = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e3.text);
            if (!a2) throw new o("Invalid size: '" + e3.text + "'", e3);
            var n2 = { number: +(a2[1] + a2[2]), unit: a2[3] };
            if (!At(n2)) throw new o("Invalid unit: '" + n2.unit + "'", e3);
            return { type: "size", mode: this.mode, value: n2, isBlank: r2 };
          }, e2.parseUrlGroup = function(t3, e3) {
            this.gullet.lexer.setCatcode("%", 13);
            var r2 = this.parseStringGroup("url", t3, true);
            if (this.gullet.lexer.setCatcode("%", 14), !r2) return null;
            var a2 = r2.text.replace(/\\([#$%&~_^{}])/g, "$1");
            return { type: "url", mode: this.mode, url: a2 };
          }, e2.parseGroup = function(e3, r2, n2, i2, s2, h2) {
            var l2 = this.mode;
            s2 && this.switchMode(s2), h2 && this.consumeSpaces();
            var m2, c2 = this.fetch(), u2 = c2.text;
            if (r2 ? "[" === u2 : "{" === u2 || "\\begingroup" === u2) {
              this.consume();
              var p2 = t2.endOfGroup[u2];
              this.gullet.beginGroup();
              var d2 = this.parseExpression(false, p2), f2 = this.fetch();
              this.expect(p2), this.gullet.endGroup(), m2 = { type: "ordgroup", mode: this.mode, loc: a.range(c2, f2), body: d2, semisimple: "\\begingroup" === u2 || void 0 };
            } else if (r2) m2 = null;
            else if (null == (m2 = this.parseFunction(i2, e3, n2) || this.parseSymbol()) && "\\" === u2[0] && !ya.hasOwnProperty(u2)) {
              if (this.settings.throwOnError) throw new o("Undefined control sequence: " + u2, c2);
              m2 = this.formatUnsupportedCmd(u2), this.consume();
            }
            return s2 && this.switchMode(l2), m2;
          }, e2.formLigatures = function(t3) {
            for (var e3 = t3.length - 1, r2 = 0; r2 < e3; ++r2) {
              var n2 = t3[r2], i2 = n2.text;
              "-" === i2 && "-" === t3[r2 + 1].text && (r2 + 1 < e3 && "-" === t3[r2 + 2].text ? (t3.splice(r2, 3, { type: "textord", mode: "text", loc: a.range(n2, t3[r2 + 2]), text: "---" }), e3 -= 2) : (t3.splice(r2, 2, { type: "textord", mode: "text", loc: a.range(n2, t3[r2 + 1]), text: "--" }), e3 -= 1)), "'" !== i2 && "`" !== i2 || t3[r2 + 1].text !== i2 || (t3.splice(r2, 2, { type: "textord", mode: "text", loc: a.range(n2, t3[r2 + 1]), text: i2 + i2 }), e3 -= 1);
            }
          }, e2.parseSymbol = function() {
            var t3 = this.fetch(), e3 = t3.text;
            if (/^\\verb[^a-zA-Z]/.test(e3)) {
              this.consume();
              var r2 = e3.slice(5), n2 = "*" === r2.charAt(0);
              if (n2 && (r2 = r2.slice(1)), r2.length < 2 || r2.charAt(0) !== r2.slice(-1)) throw new o("\\verb assertion failed --\n                    please report what input caused this bug");
              return { type: "verb", mode: "text", body: r2 = r2.slice(1, -1), star: n2 };
            }
            Sa.hasOwnProperty(e3[0]) && !j[this.mode][e3[0]] && (this.settings.strict && "math" === this.mode && this.settings.reportNonstrict("unicodeTextInMathMode", 'Accented Unicode text character "' + e3[0] + '" used in math mode', t3), e3 = Sa[e3[0]] + e3.substr(1));
            var i2, s2 = sa.exec(e3);
            if (s2 && ("i" === (e3 = e3.substring(0, s2.index)) ? e3 = "ı" : "j" === e3 && (e3 = "ȷ")), j[this.mode][e3]) {
              this.settings.strict && "math" === this.mode && "ÇÐÞçþ".indexOf(e3) >= 0 && this.settings.reportNonstrict("unicodeTextInMathMode", 'Latin-1/Unicode text character "' + e3[0] + '" used in math mode', t3);
              var h2, l2 = j[this.mode][e3].group, m2 = a.range(t3);
              if (W.hasOwnProperty(l2)) {
                var c2 = l2;
                h2 = { type: "atom", mode: this.mode, family: c2, loc: m2, text: e3 };
              } else h2 = { type: l2, mode: this.mode, loc: m2, text: e3 };
              i2 = h2;
            } else {
              if (!(e3.charCodeAt(0) >= 128)) return null;
              this.settings.strict && (M(e3.charCodeAt(0)) ? "math" === this.mode && this.settings.reportNonstrict("unicodeTextInMathMode", 'Unicode text character "' + e3[0] + '" used in math mode', t3) : this.settings.reportNonstrict("unknownSymbol", 'Unrecognized Unicode character "' + e3[0] + '" (' + e3.charCodeAt(0) + ")", t3)), i2 = { type: "textord", mode: "text", loc: a.range(t3), text: e3 };
            }
            if (this.consume(), s2) for (var u2 = 0; u2 < s2[0].length; u2++) {
              var p2 = s2[0][u2];
              if (!ka[p2]) throw new o("Unknown accent ' " + p2 + "'", t3);
              var d2 = ka[p2][this.mode];
              if (!d2) throw new o("Accent " + p2 + " unsupported in " + this.mode + " mode", t3);
              i2 = { type: "accent", mode: this.mode, loc: a.range(t3), label: d2, isStretchy: false, isShifty: true, base: i2 };
            }
            return i2;
          }, t2;
        }();
        Ma.endOfExpression = ["}", "\\endgroup", "\\end", "\\right", "&"], Ma.endOfGroup = { "[": "]", "{": "}", "\\begingroup": "\\endgroup" }, Ma.SUPSUB_GREEDINESS = 1;
        var za = function(t2, e2) {
          if (!("string" == typeof t2 || t2 instanceof String)) throw new TypeError("KaTeX can only parse string typed expression");
          var r2 = new Ma(t2, e2);
          delete r2.gullet.macros.current["\\df@tag"];
          var a2 = r2.parse();
          if (r2.gullet.macros.get("\\df@tag")) {
            if (!e2.displayMode) throw new o("\\tag works only in display equations");
            r2.gullet.feed("\\df@tag"), a2 = [{ type: "tag", mode: "text", body: a2, tag: r2.parse() }];
          }
          return a2;
        }, Aa = function(t2, e2, r2) {
          e2.textContent = "";
          var a2 = Ba(t2, r2).toNode();
          e2.appendChild(a2);
        };
        "undefined" != typeof document && "CSS1Compat" !== document.compatMode && ("undefined" != typeof console && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), Aa = function() {
          throw new o("KaTeX doesn't work in quirks mode.");
        });
        var Ta = function(t2, e2, r2) {
          if (r2.throwOnError || !(t2 instanceof o)) throw t2;
          var a2 = Dt.makeSpan(["katex-error"], [new E(e2)]);
          return a2.setAttribute("title", t2.toString()), a2.setAttribute("style", "color:" + r2.errorColor), a2;
        }, Ba = function(t2, e2) {
          var r2 = new u(e2);
          try {
            var a2 = za(t2, r2);
            return Be(a2, t2, r2);
          } catch (e3) {
            return Ta(e3, t2, r2);
          }
        }, Ca = { version: "0.11.1", render: Aa, renderToString: function(t2, e2) {
          return Ba(t2, e2).toMarkup();
        }, ParseError: o, __parse: function(t2, e2) {
          var r2 = new u(e2);
          return za(t2, r2);
        }, __renderToDomTree: Ba, __renderToHTMLTree: function(t2, e2) {
          var r2 = new u(e2);
          try {
            return function(t3, e3, r3) {
              var a2 = de(t3, Ae(r3)), n2 = Dt.makeSpan(["katex"], [a2]);
              return Te(n2, r3);
            }(za(t2, r2), 0, r2);
          } catch (e3) {
            return Ta(e3, t2, r2);
          }
        }, __setFontMetrics: function(t2, e2) {
          F[t2] = e2;
        }, __defineSymbol: $, __defineMacro: pa, __domTree: { Span: N, Anchor: I, SymbolNode: E, SvgNode: L, PathNode: H, LineNode: P } };
        e.default = Ca;
      }]).default;
    });
  }
});
export default require_katex_min();
//# sourceMappingURL=mavon-editor_dist_katex_katex__min__js.js.map
