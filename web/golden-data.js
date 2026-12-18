"use strict";
var GOLDEN = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf, __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: !0 });
  }, __copyProps = (to, from, except, desc) => {
    if (from && typeof from == "object" || typeof from == "function")
      for (let key of __getOwnPropNames(from))
        !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: !0 }) : target,
    mod
  )), __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

  // node_modules/is-plain-obj/index.js
  var require_is_plain_obj = __commonJS({
    "node_modules/is-plain-obj/index.js"(exports, module) {
      "use strict";
      module.exports = (value) => {
        if (Object.prototype.toString.call(value) !== "[object Object]")
          return !1;
        let prototype = Object.getPrototypeOf(value);
        return prototype === null || prototype === Object.prototype;
      };
    }
  });

  // node_modules/merge-options/index.js
  var require_merge_options = __commonJS({
    "node_modules/merge-options/index.js"(exports, module) {
      "use strict";
      var isOptionObject = require_is_plain_obj(), { hasOwnProperty } = Object.prototype, { propertyIsEnumerable } = Object, defineProperty = (object, name, value) => Object.defineProperty(object, name, {
        value,
        writable: !0,
        enumerable: !0,
        configurable: !0
      }), globalThis = exports, defaultMergeOptions = {
        concatArrays: !1,
        ignoreUndefined: !1
      }, getEnumerableOwnPropertyKeys = (value) => {
        let keys = [];
        for (let key in value)
          hasOwnProperty.call(value, key) && keys.push(key);
        if (Object.getOwnPropertySymbols) {
          let symbols = Object.getOwnPropertySymbols(value);
          for (let symbol of symbols)
            propertyIsEnumerable.call(value, symbol) && keys.push(symbol);
        }
        return keys;
      };
      function clone(value) {
        return Array.isArray(value) ? cloneArray(value) : isOptionObject(value) ? cloneOptionObject(value) : value;
      }
      function cloneArray(array) {
        let result = array.slice(0, 0);
        return getEnumerableOwnPropertyKeys(array).forEach((key) => {
          defineProperty(result, key, clone(array[key]));
        }), result;
      }
      function cloneOptionObject(object) {
        let result = Object.getPrototypeOf(object) === null ? /* @__PURE__ */ Object.create(null) : {};
        return getEnumerableOwnPropertyKeys(object).forEach((key) => {
          defineProperty(result, key, clone(object[key]));
        }), result;
      }
      var mergeKeys = (merged, source, keys, config) => (keys.forEach((key) => {
        typeof source[key] > "u" && config.ignoreUndefined || (key in merged && merged[key] !== Object.getPrototypeOf(merged) ? defineProperty(merged, key, merge2(merged[key], source[key], config)) : defineProperty(merged, key, clone(source[key])));
      }), merged), concatArrays = (merged, source, config) => {
        let result = merged.slice(0, 0), resultIndex = 0;
        return [merged, source].forEach((array) => {
          let indices = [];
          for (let k = 0; k < array.length; k++)
            hasOwnProperty.call(array, k) && (indices.push(String(k)), array === merged ? defineProperty(result, resultIndex++, array[k]) : defineProperty(result, resultIndex++, clone(array[k])));
          result = mergeKeys(result, array, getEnumerableOwnPropertyKeys(array).filter((key) => !indices.includes(key)), config);
        }), result;
      };
      function merge2(merged, source, config) {
        return config.concatArrays && Array.isArray(merged) && Array.isArray(source) ? concatArrays(merged, source, config) : !isOptionObject(source) || !isOptionObject(merged) ? clone(source) : mergeKeys(merged, source, getEnumerableOwnPropertyKeys(source), config);
      }
      module.exports = function(...options) {
        let config = merge2(clone(defaultMergeOptions), this !== globalThis && this || {}, defaultMergeOptions), merged = { _: {} };
        for (let option of options)
          if (option !== void 0) {
            if (!isOptionObject(option))
              throw new TypeError("`" + option + "` is not an Option Object");
            merged = merge2(merged, { _: option }, config);
          }
        return merged._;
      };
    }
  });

  // gentry.ts
  var gentry_exports = {};
  __export(gentry_exports, {
    batch: () => batchLogic_exports,
    booksApi: () => booksApi_exports,
    content: () => content_exports,
    golden: () => golden_exports,
    lib: () => libraryData_exports,
    parsers: () => booksParsers_exports,
    real: () => booksRealData_exports,
    v3: () => video3Logic_exports,
    v4: () => video4Logic_exports,
    v5: () => video5Logic_exports,
    v6: () => video6Logic_exports,
    w2q: () => way2quran_exports
  });

  // src/data/golden.ts
  var golden_exports = {};
  __export(golden_exports, {
    ALERT_HADITH: () => ALERT_HADITH,
    ARABIC_TOPICS: () => ARABIC_TOPICS,
    ATHKAR_SETS: () => ATHKAR_SETS,
    AUDIO_SECTIONS: () => AUDIO_SECTIONS,
    BOOK_CATEGORIES: () => BOOK_CATEGORIES,
    HISN_CHAPTERS: () => HISN_CHAPTERS,
    MOSQUES: () => MOSQUES,
    QIBLA_BY_CITY: () => QIBLA_BY_CITY,
    SUGGESTED_BOOKS: () => SUGGESTED_BOOKS,
    SURAH_AR: () => SURAH_AR
  });
  var SURAH_AR = [
    "\u0627\u0644\u0641\u0627\u062A\u062D\u0629",
    "\u0627\u0644\u0628\u0642\u0631\u0629",
    "\u0622\u0644 \u0639\u0645\u0631\u0627\u0646",
    "\u0627\u0644\u0646\u0633\u0627\u0621",
    "\u0627\u0644\u0645\u0627\u0626\u062F\u0629",
    "\u0627\u0644\u0623\u0646\u0639\u0627\u0645",
    "\u0627\u0644\u0623\u0639\u0631\u0627\u0641",
    "\u0627\u0644\u0623\u0646\u0641\u0627\u0644",
    "\u0627\u0644\u062A\u0648\u0628\u0629",
    "\u064A\u0648\u0646\u0633",
    "\u0647\u0648\u062F",
    "\u064A\u0648\u0633\u0641",
    "\u0627\u0644\u0631\u0639\u062F",
    "\u0625\u0628\u0631\u0627\u0647\u064A\u0645",
    "\u0627\u0644\u062D\u062C\u0631",
    "\u0627\u0644\u0646\u062D\u0644",
    "\u0627\u0644\u0625\u0633\u0631\u0627\u0621",
    "\u0627\u0644\u0643\u0647\u0641",
    "\u0645\u0631\u064A\u0645",
    "\u0637\u0647",
    "\u0627\u0644\u0623\u0646\u0628\u064A\u0627\u0621",
    "\u0627\u0644\u062D\u062C",
    "\u0627\u0644\u0645\u0624\u0645\u0646\u0648\u0646",
    "\u0627\u0644\u0646\u0648\u0631",
    "\u0627\u0644\u0641\u0631\u0642\u0627\u0646",
    "\u0627\u0644\u0634\u0639\u0631\u0627\u0621",
    "\u0627\u0644\u0646\u0645\u0644",
    "\u0627\u0644\u0642\u0635\u0635",
    "\u0627\u0644\u0639\u0646\u0643\u0628\u0648\u062A",
    "\u0627\u0644\u0631\u0648\u0645",
    "\u0644\u0642\u0645\u0627\u0646",
    "\u0627\u0644\u0633\u062C\u062F\u0629",
    "\u0627\u0644\u0623\u062D\u0632\u0627\u0628",
    "\u0633\u0628\u0623",
    "\u0641\u0627\u0637\u0631",
    "\u064A\u0633",
    "\u0627\u0644\u0635\u0627\u0641\u0627\u062A",
    "\u0635",
    "\u0627\u0644\u0632\u0645\u0631",
    "\u063A\u0627\u0641\u0631",
    "\u0641\u0635\u0644\u062A",
    "\u0627\u0644\u0634\u0648\u0631\u0649",
    "\u0627\u0644\u0632\u062E\u0631\u0641",
    "\u0627\u0644\u062F\u062E\u0627\u0646",
    "\u0627\u0644\u062C\u0627\u062B\u064A\u0629",
    "\u0627\u0644\u0623\u062D\u0642\u0627\u0641",
    "\u0645\u062D\u0645\u062F",
    "\u0627\u0644\u0641\u062A\u062D",
    "\u0627\u0644\u062D\u062C\u0631\u0627\u062A",
    "\u0642",
    "\u0627\u0644\u0630\u0627\u0631\u064A\u0627\u062A",
    "\u0627\u0644\u0637\u0648\u0631",
    "\u0627\u0644\u0646\u062C\u0645",
    "\u0627\u0644\u0642\u0645\u0631",
    "\u0627\u0644\u0631\u062D\u0645\u0646",
    "\u0627\u0644\u0648\u0627\u0642\u0639\u0629",
    "\u0627\u0644\u062D\u062F\u064A\u062F",
    "\u0627\u0644\u0645\u062C\u0627\u062F\u0644\u0629",
    "\u0627\u0644\u062D\u0634\u0631",
    "\u0627\u0644\u0645\u0645\u062A\u062D\u0646\u0629",
    "\u0627\u0644\u0635\u0641",
    "\u0627\u0644\u062C\u0645\u0639\u0629",
    "\u0627\u0644\u0645\u0646\u0627\u0641\u0642\u0648\u0646",
    "\u0627\u0644\u062A\u063A\u0627\u0628\u0646",
    "\u0627\u0644\u0637\u0644\u0627\u0642",
    "\u0627\u0644\u062A\u062D\u0631\u064A\u0645",
    "\u0627\u0644\u0645\u0644\u0643",
    "\u0627\u0644\u0642\u0644\u0645",
    "\u0627\u0644\u062D\u0627\u0642\u0629",
    "\u0627\u0644\u0645\u0639\u0627\u0631\u062C",
    "\u0646\u0648\u062D",
    "\u0627\u0644\u062C\u0646",
    "\u0627\u0644\u0645\u0632\u0645\u0644",
    "\u0627\u0644\u0645\u062F\u062B\u0631",
    "\u0627\u0644\u0642\u064A\u0627\u0645\u0629",
    "\u0627\u0644\u0625\u0646\u0633\u0627\u0646",
    "\u0627\u0644\u0645\u0631\u0633\u0644\u0627\u062A",
    "\u0627\u0644\u0646\u0628\u0623",
    "\u0627\u0644\u0646\u0627\u0632\u0639\u0627\u062A",
    "\u0639\u0628\u0633",
    "\u0627\u0644\u062A\u0643\u0648\u064A\u0631",
    "\u0627\u0644\u0627\u0646\u0641\u0637\u0627\u0631",
    "\u0627\u0644\u0645\u0637\u0641\u0641\u064A\u0646",
    "\u0627\u0644\u0627\u0646\u0634\u0642\u0627\u0642",
    "\u0627\u0644\u0628\u0631\u0648\u062C",
    "\u0627\u0644\u0637\u0627\u0631\u0642",
    "\u0627\u0644\u0623\u0639\u0644\u0649",
    "\u0627\u0644\u063A\u0627\u0634\u064A\u0629",
    "\u0627\u0644\u0641\u062C\u0631",
    "\u0627\u0644\u0628\u0644\u062F",
    "\u0627\u0644\u0634\u0645\u0633",
    "\u0627\u0644\u0644\u064A\u0644",
    "\u0627\u0644\u0636\u062D\u0649",
    "\u0627\u0644\u0634\u0631\u062D",
    "\u0627\u0644\u062A\u064A\u0646",
    "\u0627\u0644\u0639\u0644\u0642",
    "\u0627\u0644\u0642\u062F\u0631",
    "\u0627\u0644\u0628\u064A\u0646\u0629",
    "\u0627\u0644\u0632\u0644\u0632\u0644\u0629",
    "\u0627\u0644\u0639\u0627\u062F\u064A\u0627\u062A",
    "\u0627\u0644\u0642\u0627\u0631\u0639\u0629",
    "\u0627\u0644\u062A\u0643\u0627\u062B\u0631",
    "\u0627\u0644\u0639\u0635\u0631",
    "\u0627\u0644\u0647\u0645\u0632\u0629",
    "\u0627\u0644\u0641\u064A\u0644",
    "\u0642\u0631\u064A\u0634",
    "\u0627\u0644\u0645\u0627\u0639\u0648\u0646",
    "\u0627\u0644\u0643\u0648\u062B\u0631",
    "\u0627\u0644\u0643\u0627\u0641\u0631\u0648\u0646",
    "\u0627\u0644\u0646\u0635\u0631",
    "\u0627\u0644\u0645\u0633\u062F",
    "\u0627\u0644\u0625\u062E\u0644\u0627\u0635",
    "\u0627\u0644\u0641\u0644\u0642",
    "\u0627\u0644\u0646\u0627\u0633"
  ], ATHKAR_SETS = [
    { id: "morning", title: "Morning Athkar", ar: "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062D", when: "After Fajr", glyph: "\u2600", items: [
      { ar: "\u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u0646\u064E\u0627 \u0648\u064E\u0623\u064E\u0635\u0652\u0628\u064E\u062D\u064E \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650\u060C \u0648\u064E\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650", tr: "We have entered the morning and the dominion belongs to Allah; all praise is for Allah.", count: 1, src: "Muslim 2723" },
      { ar: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0647\u0650", tr: "Glory and praise be to Allah.", count: 100, src: "Muslim 2692" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0628\u0650\u0643\u064E \u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u0646\u064E\u0627 \u0648\u064E\u0628\u0650\u0643\u064E \u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u0646\u064E\u0627", tr: "O Allah, by You we enter the morning and by You we enter the evening.", count: 1, src: "At-Tirmidhi 3391" },
      { ar: "\u0631\u064E\u0636\u0650\u064A\u062A\u064F \u0628\u0650\u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0631\u064E\u0628\u064B\u0651\u0627\u060C \u0648\u064E\u0628\u0650\u0627\u0644\u0652\u0625\u0650\u0633\u0652\u0644\u064E\u0627\u0645\u0650 \u062F\u0650\u064A\u0646\u064B\u0627\u060C \u0648\u064E\u0628\u0650\u0645\u064F\u062D\u064E\u0645\u064E\u0651\u062F\u064D \uFDFA \u0646\u064E\u0628\u0650\u064A\u064B\u0651\u0627", tr: "I am pleased with Allah as Lord, Islam as religion, and Muhammad \uFDFA as Prophet.", count: 3, src: "Abu Dawud 5072" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0625\u0650\u0646\u0650\u0651\u064A \u0623\u064E\u0633\u0652\u0623\u064E\u0644\u064F\u0643\u064E \u0639\u0650\u0644\u0652\u0645\u064B\u0627 \u0646\u064E\u0627\u0641\u0650\u0639\u064B\u0627\u060C \u0648\u064E\u0631\u0650\u0632\u0652\u0642\u064B\u0627 \u0637\u064E\u064A\u0650\u0651\u0628\u064B\u0627\u060C \u0648\u064E\u0639\u064E\u0645\u064E\u0644\u064B\u0627 \u0645\u064F\u062A\u064E\u0642\u064E\u0628\u064E\u0651\u0644\u064B\u0627", tr: "O Allah, I ask You for beneficial knowledge, pure provision, and accepted deeds.", count: 1, src: "Ibn Majah 925" },
      { ar: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0647\u0650\u060C \u0639\u064E\u062F\u064E\u062F\u064E \u062E\u064E\u0644\u0652\u0642\u0650\u0647\u0650\u060C \u0648\u064E\u0631\u0650\u0636\u064E\u0627 \u0646\u064E\u0641\u0652\u0633\u0650\u0647\u0650\u060C \u0648\u064E\u0632\u0650\u0646\u064E\u0629\u064E \u0639\u064E\u0631\u0652\u0634\u0650\u0647\u0650\u060C \u0648\u064E\u0645\u0650\u062F\u064E\u0627\u062F\u064E \u0643\u064E\u0644\u0650\u0645\u064E\u0627\u062A\u0650\u0647\u0650", tr: "Glory and praise be to Allah, as many as His creation, as pleases Him, as heavy as His Throne, and as much as the ink of His words.", count: 3, src: "Muslim 2726" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0639\u064E\u0627\u0641\u0650\u0646\u0650\u064A \u0641\u0650\u064A \u0628\u064E\u062F\u064E\u0646\u0650\u064A\u060C \u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0639\u064E\u0627\u0641\u0650\u0646\u0650\u064A \u0641\u0650\u064A \u0633\u064E\u0645\u0652\u0639\u0650\u064A\u060C \u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0639\u064E\u0627\u0641\u0650\u0646\u0650\u064A \u0641\u0650\u064A \u0628\u064E\u0635\u064E\u0631\u0650\u064A", tr: "O Allah, grant me health in my body, my hearing, and my sight.", count: 3, src: "Abu Dawud 5090" },
      { ar: "\u062D\u064E\u0633\u0652\u0628\u0650\u064A\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0670\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0647\u064F\u0648\u064E\u060C \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650 \u062A\u064E\u0648\u064E\u0643\u064E\u0651\u0644\u0652\u062A\u064F\u060C \u0648\u064E\u0647\u064F\u0648\u064E \u0631\u064E\u0628\u064F\u0651 \u0627\u0644\u0652\u0639\u064E\u0631\u0652\u0634\u0650 \u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u0650", tr: "Allah is sufficient for me; there is no god but He. In Him I trust, Lord of the Mighty Throne.", count: 7, src: "Abu Dawud 5081" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0625\u0650\u0646\u0650\u0651\u064A \u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u062A\u064F \u0623\u064F\u0634\u0652\u0647\u0650\u062F\u064F\u0643\u064E \u0648\u064E\u0623\u064F\u0634\u0652\u0647\u0650\u062F\u064F \u062D\u064E\u0645\u064E\u0644\u064E\u0629\u064E \u0639\u064E\u0631\u0652\u0634\u0650\u0643\u064E", tr: "O Allah, this morning I call You and the bearers of Your Throne to witness.", count: 4, src: "Abu Dawud 5069" },
      { ar: "\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E\u0644\u0650\u0645\u064E\u0627\u062A\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u062A\u064E\u0651\u0627\u0645\u064E\u0651\u0627\u062A\u0650 \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0650\u0651 \u0645\u064E\u0627 \u062E\u064E\u0644\u064E\u0642\u064E", tr: "I seek refuge in Allah\u2019s perfect words from the evil of what He created.", count: 3, src: "Muslim 2708" }
    ] },
    { id: "evening", title: "Evening Athkar", ar: "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0645\u0633\u0627\u0621", when: "After Asr", glyph: "\u263E", items: [
      { ar: "\u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u0646\u064E\u0627 \u0648\u064E\u0623\u064E\u0645\u0652\u0633\u064E\u0649 \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650\u060C \u0648\u064E\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650", tr: "We have entered the evening and the dominion belongs to Allah; all praise is for Allah.", count: 1, src: "Muslim 2723" },
      { ar: "\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E\u0644\u0650\u0645\u064E\u0627\u062A\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u062A\u064E\u0651\u0627\u0645\u064E\u0651\u0627\u062A\u0650 \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0650\u0651 \u0645\u064E\u0627 \u062E\u064E\u0644\u064E\u0642\u064E", tr: "I seek refuge in Allah\u2019s perfect words from the evil of what He created.", count: 3, src: "Muslim 2708" },
      { ar: "\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u064E\u0651\u0630\u0650\u064A \u0644\u064E\u0627 \u064A\u064E\u0636\u064F\u0631\u064F\u0651 \u0645\u064E\u0639\u064E \u0627\u0633\u0652\u0645\u0650\u0647\u0650 \u0634\u064E\u064A\u0652\u0621\u064C \u0641\u0650\u064A \u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u0650 \u0648\u064E\u0644\u064E\u0627 \u0641\u0650\u064A \u0627\u0644\u0633\u064E\u0651\u0645\u064E\u0627\u0621\u0650", tr: "In the name of Allah, with whose name nothing on earth or in heaven can harm.", count: 3, src: "Abu Dawud 5088" },
      { ar: "\u0631\u064E\u0636\u0650\u064A\u062A\u064F \u0628\u0650\u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0631\u064E\u0628\u064B\u0651\u0627\u060C \u0648\u064E\u0628\u0650\u0627\u0644\u0652\u0625\u0650\u0633\u0652\u0644\u064E\u0627\u0645\u0650 \u062F\u0650\u064A\u0646\u064B\u0627\u060C \u0648\u064E\u0628\u0650\u0645\u064F\u062D\u064E\u0645\u064E\u0651\u062F\u064D \uFDFA \u0646\u064E\u0628\u0650\u064A\u064B\u0651\u0627", tr: "I am pleased with Allah as Lord, Islam as religion, and Muhammad \uFDFA as Prophet.", count: 3, src: "Abu Dawud 5072" },
      { ar: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0647\u0650", tr: "Glory and praise be to Allah.", count: 100, src: "Muslim 2692" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0625\u0650\u0646\u0650\u0651\u064A \u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u062A\u064F \u0623\u064F\u0634\u0652\u0647\u0650\u062F\u064F\u0643\u064E \u0648\u064E\u0623\u064F\u0634\u0652\u0647\u0650\u062F\u064F \u062D\u064E\u0645\u064E\u0644\u064E\u0629\u064E \u0639\u064E\u0631\u0652\u0634\u0650\u0643\u064E", tr: "O Allah, this evening I call You and the bearers of Your Throne to witness.", count: 4, src: "Abu Dawud 5069" },
      { ar: "\u062D\u064E\u0633\u0652\u0628\u0650\u064A\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0670\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0647\u064F\u0648\u064E\u060C \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650 \u062A\u064E\u0648\u064E\u0643\u064E\u0651\u0644\u0652\u062A\u064F\u060C \u0648\u064E\u0647\u064F\u0648\u064E \u0631\u064E\u0628\u064F\u0651 \u0627\u0644\u0652\u0639\u064E\u0631\u0652\u0634\u0650 \u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u0650", tr: "Allah is sufficient for me; there is no god but He. In Him I trust, Lord of the Mighty Throne.", count: 7, src: "Abu Dawud 5081" }
    ] },
    { id: "sleep", title: "Sleep Athkar", ar: "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0646\u0648\u0645", when: "Before sleeping", glyph: "\u2726", items: [
      { ar: "\u0628\u0650\u0627\u0633\u0652\u0645\u0650\u0643\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0623\u064E\u0645\u064F\u0648\u062A\u064F \u0648\u064E\u0623\u064E\u062D\u0652\u064A\u064E\u0627", tr: "In Your name, O Allah, I die and I live.", count: 1, src: "Al-Bukhari 6324" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0670\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0647\u064F\u0648\u064E \u0627\u0644\u0652\u062D\u064E\u064A\u064F\u0651 \u0627\u0644\u0652\u0642\u064E\u064A\u064F\u0651\u0648\u0645\u064F", tr: "Ayat al-Kursi (2:255) \u2014 open the full ayah in the Quran tab.", count: 1, src: "Quran 2:255" },
      { ar: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650\u060C \u0648\u064E\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650\u060C \u0648\u064E\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u0643\u0652\u0628\u064E\u0631\u064F", tr: "Glory be to Allah, praise be to Allah, Allah is the Greatest (33 each).", count: 33, src: "Al-Bukhari 3113" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0642\u0650\u0646\u0650\u064A \u0639\u064E\u0630\u064E\u0627\u0628\u064E\u0643\u064E \u064A\u064E\u0648\u0652\u0645\u064E \u062A\u064E\u0628\u0652\u0639\u064E\u062B\u064F \u0639\u0650\u0628\u064E\u0627\u062F\u064E\u0643\u064E", tr: "O Allah, shield me from Your punishment on the Day You resurrect Your servants.", count: 3, src: "At-Tirmidhi 3398" },
      { ar: "\u0628\u0650\u0627\u0633\u0652\u0645\u0650\u0643\u064E \u0631\u064E\u0628\u0650\u0651\u064A \u0648\u064E\u0636\u064E\u0639\u0652\u062A\u064F \u062C\u064E\u0646\u0652\u0628\u0650\u064A\u060C \u0648\u064E\u0628\u0650\u0643\u064E \u0623\u064E\u0631\u0652\u0641\u064E\u0639\u064F\u0647\u064F", tr: "In Your name, my Lord, I lay down my side, and by You I raise it.", count: 1, src: "Al-Bukhari 6320" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0623\u064E\u0633\u0652\u0644\u064E\u0645\u0652\u062A\u064F \u0646\u064E\u0641\u0652\u0633\u0650\u064A \u0625\u0650\u0644\u064E\u064A\u0652\u0643\u064E\u060C \u0648\u064E\u0641\u064E\u0648\u064E\u0651\u0636\u0652\u062A\u064F \u0623\u064E\u0645\u0652\u0631\u0650\u064A \u0625\u0650\u0644\u064E\u064A\u0652\u0643\u064E", tr: "O Allah, I submit myself to You and entrust my affair to You.", count: 1, src: "Al-Bukhari 247" },
      { ar: "\u0642\u064F\u0644\u0652 \u0647\u064F\u0648\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u062D\u064E\u062F\u064C", tr: "Al-Ikhlas (112) with Al-Falaq and An-Nas \u2014 recite the three short surahs, three times.", count: 3, src: "Abu Dawud 5082" }
    ] },
    { id: "after-salah", title: "After Salah", ar: "\u0623\u0630\u0643\u0627\u0631 \u0628\u0639\u062F \u0627\u0644\u0635\u0644\u0627\u0629", when: "After each prayer", glyph: "\u25C9", items: [
      { ar: "\u0623\u064E\u0633\u0652\u062A\u064E\u063A\u0652\u0641\u0650\u0631\u064F \u0627\u0644\u0644\u064E\u0651\u0647\u064E", tr: "I seek Allah\u2019s forgiveness.", count: 3, src: "Muslim 591" },
      { ar: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650", tr: "Glory be to Allah.", count: 33, src: "Muslim 595" },
      { ar: "\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650", tr: "All praise is for Allah.", count: 33, src: "Muslim 595" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u0643\u0652\u0628\u064E\u0631\u064F", tr: "Allah is the Greatest.", count: 33, src: "Muslim 595" },
      { ar: "\u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0670\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u064E\u0627 \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F\u060C \u0644\u064E\u0647\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0648\u064E\u0644\u064E\u0647\u064F \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F\u060C \u0648\u064E\u0647\u064F\u0648\u064E \u0639\u064E\u0644\u064E\u0649 \u0643\u064F\u0644\u0650\u0651 \u0634\u064E\u064A\u0652\u0621\u064D \u0642\u064E\u062F\u0650\u064A\u0631\u064C", tr: "There is no god but Allah alone, with no partner; His is the dominion and praise, and He has power over all things.", count: 1, src: "Muslim 593" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0644\u064E\u0627 \u0645\u064E\u0627\u0646\u0650\u0639\u064E \u0644\u0650\u0645\u064E\u0627 \u0623\u064E\u0639\u0652\u0637\u064E\u064A\u0652\u062A\u064E\u060C \u0648\u064E\u0644\u064E\u0627 \u0645\u064F\u0639\u0652\u0637\u0650\u064A\u064E \u0644\u0650\u0645\u064E\u0627 \u0645\u064E\u0646\u064E\u0639\u0652\u062A\u064E", tr: "O Allah, none can withhold what You give, and none can give what You withhold.", count: 1, src: "Al-Bukhari 844" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0623\u064E\u0639\u0650\u0646\u0650\u0651\u064A \u0639\u064E\u0644\u064E\u0649 \u0630\u0650\u0643\u0652\u0631\u0650\u0643\u064E \u0648\u064E\u0634\u064F\u0643\u0652\u0631\u0650\u0643\u064E \u0648\u064E\u062D\u064F\u0633\u0652\u0646\u0650 \u0639\u0650\u0628\u064E\u0627\u062F\u064E\u062A\u0650\u0643\u064E", tr: "O Allah, help me to remember You, thank You, and worship You excellently.", count: 1, src: "Abu Dawud 1522" },
      { ar: "\u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0670\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u064E\u0627 \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F\u060C \u0644\u064E\u0647\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0648\u064E\u0644\u064E\u0647\u064F \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u064A\u064F\u062D\u0652\u064A\u0650\u064A \u0648\u064E\u064A\u064F\u0645\u0650\u064A\u062A\u064F", tr: "There is no god but Allah alone, with no partner; His is the dominion and praise; He gives life and death.", count: 10, src: "At-Tirmidhi 3474" }
    ] },
    { id: "awrad", title: "Daily Awrad", ar: "\u0627\u0644\u0623\u0648\u0631\u0627\u062F \u0627\u0644\u064A\u0648\u0645\u064A\u0629", when: "Any time", glyph: "\u274B", items: [
      { ar: "\u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0670\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u064E\u0627 \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F", tr: "There is no god but Allah alone, with no partner.", count: 100, src: "Al-Bukhari 3293" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0635\u064E\u0644\u0650\u0651 \u0639\u064E\u0644\u064E\u0649 \u0645\u064F\u062D\u064E\u0645\u064E\u0651\u062F\u064D \u0648\u064E\u0639\u064E\u0644\u064E\u0649 \u0622\u0644\u0650 \u0645\u064F\u062D\u064E\u0645\u064E\u0651\u062F\u064D", tr: "O Allah, send blessings upon Muhammad and the family of Muhammad.", count: 100, src: "Muslim 384" },
      { ar: "\u0623\u064E\u0633\u0652\u062A\u064E\u063A\u0652\u0641\u0650\u0631\u064F \u0627\u0644\u0644\u064E\u0651\u0647\u064E \u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u064E \u0648\u064E\u0623\u064E\u062A\u064F\u0648\u0628\u064F \u0625\u0650\u0644\u064E\u064A\u0652\u0647\u0650", tr: "I seek the forgiveness of Allah the Magnificent and turn to Him.", count: 100, src: "Muslim 2702" }
    ] },
    { id: "favorites", title: "Favorites", ar: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629", when: "Your saved athkar", glyph: "\u2661", items: [
      { ar: "\u062D\u064E\u0633\u0652\u0628\u064F\u0646\u064E\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0648\u064E\u0646\u0650\u0639\u0652\u0645\u064E \u0627\u0644\u0652\u0648\u064E\u0643\u0650\u064A\u0644\u064F", tr: "Allah is sufficient for us, and He is the best Disposer of affairs.", count: 7, src: "Quran 3:173" },
      { ar: "\u0644\u064E\u0627 \u062D\u064E\u0648\u0652\u0644\u064E \u0648\u064E\u0644\u064E\u0627 \u0642\u064F\u0648\u064E\u0651\u0629\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0628\u0650\u0627\u0644\u0644\u064E\u0651\u0647\u0650", tr: "There is no power and no strength except with Allah.", count: 33, src: "Al-Bukhari 4205" }
    ] }
  ], HISN_CHAPTERS = [
    "When waking up",
    "When wearing a garment",
    "Before entering the toilet",
    "When leaving the home",
    "When entering the mosque",
    "After the adhan",
    "For anxiety and sorrow",
    "For debt",
    "When travelling",
    "When it rains",
    "For the sick",
    "When visiting the graveyard",
    "Before eating",
    "After eating",
    "When sneezing",
    "For protection from the evil eye"
  ], ALERT_HADITH = [
    { id: "h1", ar: "\u0625\u0650\u0646\u064E\u0651\u0645\u064E\u0627 \u0627\u0644\u0623\u064E\u0639\u0652\u0645\u064E\u0627\u0644\u064F \u0628\u0650\u0627\u0644\u0646\u0650\u0651\u064A\u064E\u0651\u0627\u062A\u0650", text: "Actions are but by intentions, and every person shall have only that which he intended.", src: "Al-Bukhari 1 \xB7 Muslim 1907", grade: "Sahih", surah: 2 },
    { id: "h2", ar: "\u062E\u064E\u064A\u0652\u0631\u064F\u0643\u064F\u0645\u0652 \u0645\u064E\u0646\u0652 \u062A\u064E\u0639\u064E\u0644\u064E\u0651\u0645\u064E \u0627\u0644\u0652\u0642\u064F\u0631\u0652\u0622\u0646\u064E \u0648\u064E\u0639\u064E\u0644\u064E\u0651\u0645\u064E\u0647\u064F", text: "The best among you are those who learn the Quran and teach it.", src: "Al-Bukhari 5027", grade: "Sahih", surah: 1 },
    { id: "h3", ar: "\u064A\u064E\u0633\u0650\u0651\u0631\u064F\u0648\u0627 \u0648\u064E\u0644\u064E\u0627 \u062A\u064F\u0639\u064E\u0633\u0650\u0651\u0631\u064F\u0648\u0627", text: "Make things easy and do not make them difficult; give glad tidings and do not repel people.", src: "Al-Bukhari 69", grade: "Sahih", surah: 94 },
    { id: "h4", ar: "\u0627\u0644\u0637\u064F\u0651\u0647\u064F\u0648\u0631\u064F \u0634\u064E\u0637\u0652\u0631\u064F \u0627\u0644\u0652\u0625\u0650\u064A\u0645\u064E\u0627\u0646\u0650", text: "Purity is half of faith, and Alhamdulillah fills the scale.", src: "Muslim 223", grade: "Sahih", surah: 5 },
    { id: "h5", ar: "\u0645\u064E\u0646\u0652 \u0642\u064E\u0631\u064E\u0623\u064E \u062D\u064E\u0631\u0652\u0641\u064B\u0627 \u0645\u0650\u0646\u0652 \u0643\u0650\u062A\u064E\u0627\u0628\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0641\u064E\u0644\u064E\u0647\u064F \u0628\u0650\u0647\u0650 \u062D\u064E\u0633\u064E\u0646\u064E\u0629\u064C", text: "Whoever reads a letter from the Book of Allah earns a good deed for it.", src: "At-Tirmidhi 2910", grade: "Hasan sahih", surah: 36 }
  ], BOOK_CATEGORIES = [
    { id: "prints", name: "Quran Prints", glyph: "\u25A4", count: 7, color: "#16233F" },
    { id: "tafsir", name: "Tafsir", glyph: "\u270E", count: 12, color: "#14532D" },
    { id: "translations", name: "Translations", glyph: "\u25C8", count: 30, color: "#6D1B4E" },
    { id: "hadith", name: "Hadith", glyph: "\u274B", count: 12, color: "#7A3B06" },
    { id: "causes", name: "Causes of Revelation", glyph: "\u2600", count: 6, color: "#004D5A" },
    { id: "meanings", name: "Meanings of Words", glyph: "Aa", count: 8, color: "#3E2723" },
    { id: "grammar", name: "Grammar (I\u2018rab)", glyph: "\xA7", count: 7, color: "#263238" },
    { id: "morphology", name: "Morphology (Sarf)", glyph: "\u25C6", count: 6, color: "#4A148C" },
    { id: "balaghah", name: "Balaghah (Rhetoric)", glyph: "\u2726", count: 6, color: "#880E4F" },
    { id: "dua", name: "Dua & Adhkar", glyph: "\u274B", count: 8, color: "#7A3B06" },
    { id: "seerah", name: "Seerah & History", glyph: "\u263E", count: 6, color: "#004D5A" },
    { id: "foundations", name: "Foundations & Kids", glyph: "\u270E", count: 8, color: "#263238" }
  ], SUGGESTED_BOOKS = [
    { title: "Mushaf \u2014 Madinah Print", meta: "Hafs \xB7 604 pages", color: "#16233F", route: "Cover" },
    { title: "Tafsir \u2014 Abridged", meta: "Licensed source pending", color: "#14532D", route: "Catalogue" },
    { title: "Hisn al-Muslim", meta: "114 categories \xB7 text licence pending", color: "#7A3B06", route: "Athkar" },
    { title: "40 Rabbana Duas", meta: "Quranic supplications", color: "#004D5A", route: "Rabbana" },
    { title: "99 Names", meta: "Meanings & virtues", color: "#6D1B4E", route: "Names" },
    { title: "Foundations & Qaida", meta: "Learn pathway", color: "#263238", route: "Foundations" }
  ], AUDIO_SECTIONS = [
    { id: "suggested", title: "Suggested", reciters: [
      { name: "Mishary Rashid Alafasy", meta: "Murattal \xB7 full Mushaf", surah: 1, editionId: "ar.alafasy", bitrate: 128 },
      { name: "Saad Al-Ghamdi", meta: "Murattal \xB7 full Mushaf", surah: 36, editionId: null }
    ] },
    { id: "murattal", title: "Murattal", reciters: [
      { name: "Mahmoud Khalil Al-Husary", meta: "Murattal \xB7 teaching pace", surah: 2, editionId: "ar.husary", bitrate: 128 },
      { name: "Abdul Rahman Al-Sudais", meta: "Murattal \xB7 Haramain", surah: 18, editionId: "ar.abdurrahmaansudais", bitrate: 192 },
      { name: "Maher Al-Muaiqly", meta: "Murattal \xB7 Haramain", surah: 67, editionId: "ar.mahermuaiqly", bitrate: 128 }
    ] },
    { id: "mujawwad", title: "Mujawwad", reciters: [
      { name: "Abdul Basit Abdul Samad", meta: "Mujawwad \xB7 classic", surah: 55, editionId: null },
      { name: "Mohamed Siddiq El-Minshawi", meta: "Mujawwad \xB7 classic", surah: 12, editionId: null }
    ] },
    { id: "hadr", title: "Hadr (fast pace)", reciters: [
      { name: "Ibrahim Al-Akhdar", meta: "Hadr \xB7 revision pace", surah: 78, editionId: null }
    ] },
    { id: "learning", title: "Learning & Repetition", reciters: [
      { name: "Husary \u2014 Muallim", meta: "Repeat-after-me \xB7 hifz", surah: 112, editionId: null },
      { name: "Ayah-by-ayah drills", meta: "Loop ranges \xB7 Memorise", surah: 1, editionId: "ar.alafasy", bitrate: 128 }
    ] },
    { id: "translated", title: "Translated Recitation", reciters: [
      { name: "Arabic + English", meta: "Verse then meaning", surah: 1, editionId: null },
      { name: "Arabic + Urdu", meta: "Verse then meaning", surah: 36, editionId: null }
    ] }
  ], ARABIC_TOPICS = [
    "\u0627\u0644\u0635\u0628\u0631",
    "\u0627\u0644\u0631\u062D\u0645\u0629",
    "\u0627\u0644\u0634\u0643\u0631",
    "\u0627\u0644\u062A\u0642\u0648\u0649",
    "\u0627\u0644\u062C\u0646\u0629",
    "\u0627\u0644\u0646\u0627\u0631",
    "\u0627\u0644\u0635\u0644\u0627\u0629",
    "\u0627\u0644\u0632\u0643\u0627\u0629",
    "\u0627\u0644\u0635\u0648\u0645",
    "\u0627\u0644\u062D\u062C"
  ], MOSQUES = {
    Dubai: [
      { name: "Jumeirah Mosque", dist: "2.4 km", x: 30, y: 38 },
      { name: "Al Farooq Omar Bin Al Khattab Mosque", dist: "4.1 km", x: 62, y: 55 },
      { name: "Grand Mosque Bur Dubai", dist: "5.8 km", x: 45, y: 70 },
      { name: "Al Salam Mosque", dist: "7.2 km", x: 74, y: 30 }
    ],
    "Abu Dhabi": [
      { name: "Sheikh Zayed Grand Mosque", dist: "6.3 km", x: 48, y: 52 },
      { name: "Maryam Umm Eisa Mosque", dist: "3.0 km", x: 34, y: 40 }
    ],
    Sharjah: [
      { name: "Al Noor Mosque", dist: "1.8 km", x: 42, y: 46 },
      { name: "King Faisal Mosque", dist: "3.5 km", x: 64, y: 62 }
    ]
  }, QIBLA_BY_CITY = {
    Dubai: 258.2,
    "Abu Dhabi": 258.5,
    Sharjah: 258.1
  };

  // src/data/libraryData.ts
  var libraryData_exports = {};
  __export(libraryData_exports, {
    ACCESS_LABEL: () => ACCESS_LABEL,
    EXTRA_RECITERS: () => EXTRA_RECITERS,
    EXTRA_TAFSIRS: () => EXTRA_TAFSIRS,
    EXTRA_TRANSLATIONS: () => EXTRA_TRANSLATIONS,
    LIBRARY_BOOKS: () => LIBRARY_BOOKS,
    booksInCategory: () => booksInCategory,
    searchBooks: () => searchBooks
  });
  var LIBRARY_BOOKS = [
    {
      id: "tafsir-1",
      category: "tafsir",
      title: "Tafsir al-Muyassar",
      author: "King Fahd Complex",
      era: "Modern",
      language: "Arabic",
      about: "Short, plain modern Arabic commentary for daily reading.",
      contents: [
        "Surah introduction",
        "Ayah-by-ayah meaning",
        "Key guidance"
      ],
      route: "TafsirPicker",
      access: "stream"
    },
    {
      id: "tafsir-2",
      category: "tafsir",
      title: "Tafsir al-Jalalayn",
      author: "Al-Mahalli & As-Suyuti",
      era: "15th century",
      language: "Arabic",
      about: "Concise classical commentary, widely used for quick study.",
      contents: [
        "Word meanings",
        "Brief explanation",
        "Readings notes"
      ],
      route: "TafsirPicker",
      access: "stream"
    },
    {
      id: "tafsir-3",
      category: "tafsir",
      title: "Tafsir al-Baghawi",
      author: "Al-Husayn al-Baghawi",
      era: "12th century",
      language: "Arabic",
      about: "Fuller classical commentary with transmitted reports.",
      contents: [
        "Reports",
        "Language",
        "Rulings"
      ],
      route: "TafsirPicker",
      access: "stream"
    },
    {
      id: "tafsir-4",
      category: "tafsir",
      title: "Tafsir Ibn Kathir (abridged)",
      author: "Ibn Kathir",
      era: "14th century",
      language: "Arabic / English",
      about: "Abridged classical tafsir centred on Quran, Sunnah and early generations.",
      contents: [
        "Ayah groups",
        "Hadith evidence",
        "Historical context"
      ],
      route: "TafsirPicker",
      access: "catalogue"
    },
    {
      id: "tafsir-5",
      category: "tafsir",
      title: "Tafsir as-Sa'di",
      author: "Abd al-Rahman as-Saadi",
      era: "20th century",
      language: "Arabic",
      about: "Clear, accessible commentary focused on guidance and benefits.",
      contents: [
        "Plain meaning",
        "Benefits",
        "Reflection"
      ],
      route: "TafsirPicker",
      access: "catalogue"
    },
    {
      id: "tafsir-6",
      category: "tafsir",
      title: "Tafsir at-Tabari",
      author: "Muhammad ibn Jarir at-Tabari",
      era: "9th\u201310th century",
      language: "Arabic",
      about: "Foundational encyclopaedic tafsir with chains and variant views.",
      contents: [
        "Transmitted views",
        "Language",
        "Preferred view"
      ],
      route: "TafsirPicker",
      access: "catalogue"
    },
    {
      id: "tafsir-7",
      category: "tafsir",
      title: "Tafsir al-Qurtubi",
      author: "Muhammad al-Qurtubi",
      era: "13th century",
      language: "Arabic",
      about: "Detailed commentary especially rich in legal discussion.",
      contents: [
        "Rulings",
        "Language",
        "Readings"
      ],
      route: "TafsirPicker",
      access: "catalogue"
    },
    {
      id: "tafsir-8",
      category: "tafsir",
      title: "Tafsir al-Baydawi",
      author: "Nasir ad-Din al-Baydawi",
      era: "13th century",
      language: "Arabic",
      about: "Compact scholarly commentary on language and theology.",
      contents: [
        "Grammar",
        "Rhetoric",
        "Meaning"
      ],
      route: "TafsirPicker",
      access: "catalogue"
    },
    {
      id: "tafsir-9",
      category: "tafsir",
      title: "Tafsir an-Nasafi",
      author: "Abdullah an-Nasafi",
      era: "13th\u201314th century",
      language: "Arabic",
      about: "Concise Hanafi-oriented commentary.",
      contents: [
        "Meaning",
        "Readings",
        "Rulings"
      ],
      route: "TafsirPicker",
      access: "catalogue"
    },
    {
      id: "tafsir-10",
      category: "tafsir",
      title: "Tafsir al-Kashshaf",
      author: "Mahmud az-Zamakhshari",
      era: "12th century",
      language: "Arabic",
      about: "Renowned for Arabic rhetoric and linguistic analysis; read with scholarly guidance.",
      contents: [
        "Rhetoric",
        "Grammar",
        "Imagery"
      ],
      route: "TafsirPicker",
      access: "catalogue"
    },
    {
      id: "tafsir-11",
      category: "tafsir",
      title: "Tafsir Ibn Ashur \u2014 at-Tahrir wat-Tanwir",
      author: "Muhammad at-Tahir ibn Ashur",
      era: "20th century",
      language: "Arabic",
      about: "Extensive modern commentary on purposes, language and society.",
      contents: [
        "Purposes",
        "Language",
        "Social guidance"
      ],
      route: "TafsirPicker",
      access: "catalogue"
    },
    {
      id: "tafsir-12",
      category: "tafsir",
      title: "Tafsir al-Manar",
      author: "Muhammad Abduh & Rashid Rida",
      era: "19th\u201320th century",
      language: "Arabic",
      about: "Reform-era commentary connecting verses to contemporary life.",
      contents: [
        "Themes",
        "Society",
        "Guidance"
      ],
      route: "TafsirPicker",
      access: "catalogue"
    },
    {
      id: "hadith-1",
      category: "hadith",
      title: "Sahih al-Bukhari",
      author: "Muhammad al-Bukhari",
      era: "9th century",
      language: "Arabic",
      about: "The most rigorously authenticated hadith collection in Sunni Islam.",
      contents: [
        "Revelation",
        "Faith",
        "Knowledge",
        "Prayer"
      ],
      route: "Hadith",
      access: "in-app"
    },
    {
      id: "hadith-2",
      category: "hadith",
      title: "Sahih Muslim",
      author: "Muslim ibn al-Hajjaj",
      era: "9th century",
      language: "Arabic",
      about: "Major authenticated collection organised by topic.",
      contents: [
        "Faith",
        "Purification",
        "Prayer",
        "Fasting"
      ],
      route: "Hadith",
      access: "in-app"
    },
    {
      id: "hadith-3",
      category: "hadith",
      title: "Sunan Abi Dawud",
      author: "Abu Dawud as-Sijistani",
      era: "9th century",
      language: "Arabic",
      about: "Collection especially rich in legal hadith.",
      contents: [
        "Purification",
        "Prayer",
        "Zakat",
        "Fasting"
      ],
      route: "Hadith",
      access: "in-app"
    },
    {
      id: "hadith-4",
      category: "hadith",
      title: "Jami' at-Tirmidhi",
      author: "Muhammad at-Tirmidhi",
      era: "9th century",
      language: "Arabic",
      about: "Hadith with grading and juristic discussion.",
      contents: [
        "Purification",
        "Prayer",
        "Virtues",
        "Interpretation"
      ],
      route: "Hadith",
      access: "in-app"
    },
    {
      id: "hadith-5",
      category: "hadith",
      title: "Sunan an-Nasa'i",
      author: "Ahmad an-Nasa'i",
      era: "9th century",
      language: "Arabic",
      about: "Collection noted for careful narrator criticism.",
      contents: [
        "Purification",
        "Prayer",
        "Fasting",
        "Hajj"
      ],
      route: "Hadith",
      access: "in-app"
    },
    {
      id: "hadith-6",
      category: "hadith",
      title: "Sunan Ibn Majah",
      author: "Muhammad ibn Majah",
      era: "9th century",
      language: "Arabic",
      about: "One of the six canonical Sunni collections.",
      contents: [
        "Introduction",
        "Purification",
        "Prayer",
        "Trade"
      ],
      route: "Hadith",
      access: "in-app"
    },
    {
      id: "hadith-7",
      category: "hadith",
      title: "Muwatta Malik",
      author: "Malik ibn Anas",
      era: "8th century",
      language: "Arabic",
      about: "Early collection of hadith and Madinan practice.",
      contents: [
        "Prayer times",
        "Zakat",
        "Fasting",
        "Hajj"
      ],
      route: "Hadith",
      access: "catalogue"
    },
    {
      id: "hadith-8",
      category: "hadith",
      title: "Musnad Ahmad",
      author: "Ahmad ibn Hanbal",
      era: "9th century",
      language: "Arabic",
      about: "Vast collection arranged by narrator.",
      contents: [
        "Companion narrations",
        "Virtues",
        "Rulings"
      ],
      route: "Hadith",
      access: "catalogue"
    },
    {
      id: "hadith-9",
      category: "hadith",
      title: "Riyad as-Salihin",
      author: "Yahya an-Nawawi",
      era: "13th century",
      language: "Arabic",
      about: "Beloved thematic collection for character and daily worship.",
      contents: [
        "Sincerity",
        "Patience",
        "Truthfulness",
        "Remembrance"
      ],
      route: "Hadith",
      access: "in-app"
    },
    {
      id: "hadith-10",
      category: "hadith",
      title: "Al-Arba'in an-Nawawiyyah",
      author: "Yahya an-Nawawi",
      era: "13th century",
      language: "Arabic",
      about: "Forty-two foundational hadith with wide commentary tradition.",
      contents: [
        "Intentions",
        "Islam, Iman, Ihsan",
        "Halal and haram"
      ],
      route: "Hadith",
      access: "in-app"
    },
    {
      id: "hadith-11",
      category: "hadith",
      title: "Bulugh al-Maram",
      author: "Ibn Hajar al-Asqalani",
      era: "15th century",
      language: "Arabic",
      about: "Legal hadith arranged for fiqh study, with source notes.",
      contents: [
        "Purification",
        "Prayer",
        "Zakat",
        "Fasting"
      ],
      route: "Hadith",
      access: "catalogue"
    },
    {
      id: "hadith-12",
      category: "hadith",
      title: "Al-Adab al-Mufrad",
      author: "Muhammad al-Bukhari",
      era: "9th century",
      language: "Arabic",
      about: "Hadith on manners, family and social conduct.",
      contents: [
        "Parents",
        "Neighbours",
        "Generosity",
        "Speech"
      ],
      route: "Hadith",
      access: "catalogue"
    },
    {
      id: "causes-1",
      category: "causes",
      title: "Asbab an-Nuzul",
      author: "Al-Wahidi",
      era: "11th century",
      language: "Arabic",
      about: "Classic work on occasions of revelation.",
      contents: [
        "Surah order",
        "Reports",
        "Context"
      ],
      route: "Reader",
      access: "catalogue"
    },
    {
      id: "causes-2",
      category: "causes",
      title: "Lubab an-Nuqul",
      author: "Jalal ad-Din as-Suyuti",
      era: "15th century",
      language: "Arabic",
      about: "Condensed compilation of revelation-occasion reports.",
      contents: [
        "Reports",
        "Sources",
        "Notes"
      ],
      route: "Reader",
      access: "catalogue"
    },
    {
      id: "causes-3",
      category: "causes",
      title: "Al-'Ujab fi Bayan al-Asbab",
      author: "Ibn Hajar al-Asqalani",
      era: "15th century",
      language: "Arabic",
      about: "Critical study of asbab reports (incomplete in transmission).",
      contents: [
        "Method",
        "Reports",
        "Criticism"
      ],
      route: "Reader",
      access: "catalogue"
    },
    {
      id: "causes-4",
      category: "causes",
      title: "Asbab an-Nuzul \u2014 thematic index",
      author: "Quran Tayiba editors",
      era: "Original index",
      language: "English",
      about: "Original topic index pointing readers to sourced classical works; no copied text.",
      contents: [
        "Makkah",
        "Madinah",
        "Family",
        "Community"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "causes-5",
      category: "causes",
      title: "Revelation timeline",
      author: "Quran Tayiba editors",
      era: "Original index",
      language: "English",
      about: "Original chronological orientation from revelation to Madinah.",
      contents: [
        "First revelation",
        "Makkan period",
        "Hijrah",
        "Madinan period"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "causes-6",
      category: "causes",
      title: "Surah context cards",
      author: "Quran Tayiba editors",
      era: "Original summaries",
      language: "English",
      about: "Short original context summaries linked to each surah in the reader.",
      contents: [
        "Theme",
        "Key verses",
        "Reading focus"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "meanings-1",
      category: "meanings",
      title: "Mufradat Alfaz al-Quran",
      author: "Ar-Raghib al-Isfahani",
      era: "11th century",
      language: "Arabic",
      about: "Classic dictionary of Quranic vocabulary.",
      contents: [
        "Roots",
        "Usage",
        "Shades of meaning"
      ],
      route: "Search",
      access: "catalogue"
    },
    {
      id: "meanings-2",
      category: "meanings",
      title: "Lisan al-Arab (Quranic usage)",
      author: "Ibn Manzur",
      era: "13th century",
      language: "Arabic",
      about: "Monumental Arabic lexicon for word study.",
      contents: [
        "Roots",
        "Poetry evidence",
        "Usage"
      ],
      route: "Search",
      access: "catalogue"
    },
    {
      id: "meanings-3",
      category: "meanings",
      title: "Quranic word index",
      author: "Quran Tayiba editors",
      era: "Original index",
      language: "Arabic / English",
      about: "Searchable orientation to frequent Quranic words and where they occur.",
      contents: [
        "Frequency",
        "Roots",
        "Occurrences"
      ],
      route: "Search",
      access: "in-app"
    },
    {
      id: "meanings-4",
      category: "meanings",
      title: "Gharib al-Quran",
      author: "Ibn Qutaybah",
      era: "9th century",
      language: "Arabic",
      about: "Early work on uncommon Quranic expressions.",
      contents: [
        "Uncommon words",
        "Idioms",
        "Context"
      ],
      route: "Search",
      access: "catalogue"
    },
    {
      id: "meanings-5",
      category: "meanings",
      title: "Nuzhat al-Ayun an-Nawazir",
      author: "Ibn al-Jawzi",
      era: "12th century",
      language: "Arabic",
      about: "Study of polysemous Quranic words (al-wujuh wan-naza'ir).",
      contents: [
        "Multiple meanings",
        "Examples",
        "Context"
      ],
      route: "Search",
      access: "catalogue"
    },
    {
      id: "meanings-6",
      category: "meanings",
      title: "Dictionary of Quranic themes",
      author: "Quran Tayiba editors",
      era: "Original index",
      language: "English",
      about: "Original thematic index: mercy, patience, gratitude, justice and more.",
      contents: [
        "Themes",
        "Key ayahs",
        "Reading paths"
      ],
      route: "Search",
      access: "in-app"
    },
    {
      id: "meanings-7",
      category: "meanings",
      title: "Names and places in the Quran",
      author: "Quran Tayiba editors",
      era: "Original index",
      language: "English",
      about: "Original index of prophets, peoples and places mentioned in the Quran.",
      contents: [
        "Prophets",
        "Peoples",
        "Places"
      ],
      route: "Search",
      access: "in-app"
    },
    {
      id: "meanings-8",
      category: "meanings",
      title: "Parables of the Quran",
      author: "Quran Tayiba editors",
      era: "Original summaries",
      language: "English",
      about: "Original summaries of Quranic parables with references.",
      contents: [
        "Parable",
        "Reference",
        "Lesson"
      ],
      route: "Search",
      access: "in-app"
    },
    {
      id: "grammar-1",
      category: "grammar",
      title: "I'rab al-Quran",
      author: "Abu Ja'far an-Nahhas",
      era: "10th century",
      language: "Arabic",
      about: "Early grammatical analysis of the Quran.",
      contents: [
        "Case endings",
        "Parsing",
        "Readings"
      ],
      route: "Reader",
      access: "catalogue"
    },
    {
      id: "grammar-2",
      category: "grammar",
      title: "Al-Bahr al-Muhit (grammar selections)",
      author: "Abu Hayyan al-Andalusi",
      era: "14th century",
      language: "Arabic",
      about: "Commentary renowned for grammatical depth.",
      contents: [
        "Syntax",
        "Morphology",
        "Readings"
      ],
      route: "Reader",
      access: "catalogue"
    },
    {
      id: "grammar-3",
      category: "grammar",
      title: "I'rab worked example \u2014 Al-Fatihah 1:1",
      author: "Quran Tayiba editors",
      era: "Original",
      language: "English",
      about: "Original word-by-word worked example already loaded in the ayah sheet.",
      contents: [
        "Part of speech",
        "Case",
        "Role",
        "Root"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "grammar-4",
      category: "grammar",
      title: "Arabic sentence patterns",
      author: "Quran Tayiba editors",
      era: "Original lessons",
      language: "English",
      about: "Original beginner lessons: nominal and verbal sentences in Quranic examples.",
      contents: [
        "Nominal sentence",
        "Verbal sentence",
        "Examples"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "grammar-5",
      category: "grammar",
      title: "Cases and endings primer",
      author: "Quran Tayiba editors",
      era: "Original lessons",
      language: "English",
      about: "Original primer on raf', nasb and jarr with Quranic examples.",
      contents: [
        "Raf",
        "Nasb",
        "Jarr"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "grammar-6",
      category: "grammar",
      title: "Particles in the Quran",
      author: "Quran Tayiba editors",
      era: "Original lessons",
      language: "English",
      about: "Original guide to common particles and how they shape meaning.",
      contents: [
        "Prepositions",
        "Negation",
        "Emphasis"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "grammar-7",
      category: "grammar",
      title: "Pronouns and suffixes",
      author: "Quran Tayiba editors",
      era: "Original lessons",
      language: "English",
      about: "Original guide to attached pronouns in Quranic Arabic.",
      contents: [
        "Attached pronouns",
        "Possession",
        "Objects"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "morphology-1",
      category: "morphology",
      title: "As-Sarf al-Wadih",
      author: "Quran Tayiba editors",
      era: "Original lessons",
      language: "English",
      about: "Original morphology pathway from roots to derived forms.",
      contents: [
        "Roots",
        "Patterns",
        "Derived forms"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "morphology-2",
      category: "morphology",
      title: "Verb forms I\u2013X",
      author: "Quran Tayiba editors",
      era: "Original lessons",
      language: "English",
      about: "Original guide to the ten common verb forms with Quranic examples.",
      contents: [
        "Form I",
        "Forms II\u2013X",
        "Meanings"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "morphology-3",
      category: "morphology",
      title: "Root explorer",
      author: "Quran Tayiba editors",
      era: "Original index",
      language: "Arabic / English",
      about: "Orientation index for common triliteral roots in the Quran.",
      contents: [
        "Root",
        "Core meaning",
        "Examples"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "morphology-4",
      category: "morphology",
      title: "Shadha al-Arf fi Fann as-Sarf",
      author: "Ahmad al-Hamalawi",
      era: "20th century",
      language: "Arabic",
      about: "Well-known modern morphology textbook.",
      contents: [
        "Verbs",
        "Nouns",
        "Derivation"
      ],
      route: "Reader",
      access: "catalogue"
    },
    {
      id: "morphology-5",
      category: "morphology",
      title: "Al-Mumti' fi at-Tasrif",
      author: "Ibn Usfur al-Ishbili",
      era: "13th century",
      language: "Arabic",
      about: "Classical morphology treatise.",
      contents: [
        "Patterns",
        "Weak letters",
        "Derivation"
      ],
      route: "Reader",
      access: "catalogue"
    },
    {
      id: "morphology-6",
      category: "morphology",
      title: "Weak-letter verbs primer",
      author: "Quran Tayiba editors",
      era: "Original lessons",
      language: "English",
      about: "Original primer on hollow, defective and hamzated verbs.",
      contents: [
        "Hollow",
        "Defective",
        "Hamzated"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "balaghah-1",
      category: "balaghah",
      title: "Dala'il al-I'jaz",
      author: "Abd al-Qahir al-Jurjani",
      era: "11th century",
      language: "Arabic",
      about: "Foundational work on Quranic inimitability and word order.",
      contents: [
        "Nazm",
        "Word order",
        "Meaning"
      ],
      route: "Reader",
      access: "catalogue"
    },
    {
      id: "balaghah-2",
      category: "balaghah",
      title: "Asrar al-Balaghah",
      author: "Abd al-Qahir al-Jurjani",
      era: "11th century",
      language: "Arabic",
      about: "Classic study of metaphor and imagery.",
      contents: [
        "Metaphor",
        "Simile",
        "Imagery"
      ],
      route: "Reader",
      access: "catalogue"
    },
    {
      id: "balaghah-3",
      category: "balaghah",
      title: "Al-Kashshaf (rhetoric selections)",
      author: "Mahmud az-Zamakhshari",
      era: "12th century",
      language: "Arabic",
      about: "Rhetorical analysis within tafsir; scholarly guidance advised.",
      contents: [
        "Imagery",
        "Emphasis",
        "Word order"
      ],
      route: "Reader",
      access: "catalogue"
    },
    {
      id: "balaghah-4",
      category: "balaghah",
      title: "Rhetoric of Al-Fatihah",
      author: "Quran Tayiba editors",
      era: "Original summary",
      language: "English",
      about: "Original short study of address, praise and petition in Al-Fatihah.",
      contents: [
        "Praise",
        "Address",
        "Petition"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "balaghah-5",
      category: "balaghah",
      title: "Oaths in the Quran",
      author: "Quran Tayiba editors",
      era: "Original summary",
      language: "English",
      about: "Original overview of Quranic oaths and their themes.",
      contents: [
        "Oath objects",
        "Answers",
        "Themes"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "balaghah-6",
      category: "balaghah",
      title: "Stories and repetition",
      author: "Quran Tayiba editors",
      era: "Original summary",
      language: "English",
      about: "Original overview of why Quranic stories recur with new angles.",
      contents: [
        "Repetition",
        "Angles",
        "Lessons"
      ],
      route: "Reader",
      access: "in-app"
    },
    {
      id: "dua-1",
      category: "dua",
      title: "Hisn al-Muslim",
      author: "Sa'id ibn Wahf al-Qahtani",
      era: "Modern compilation",
      language: "Arabic",
      about: "Fortress of the Muslim: duas and remembrances for occasions of the day.",
      contents: [
        "Morning/evening",
        "Prayer",
        "Travel",
        "Protection"
      ],
      route: "Athkar",
      access: "in-app"
    },
    {
      id: "dua-2",
      category: "dua",
      title: "Al-Adhkar",
      author: "Yahya an-Nawawi",
      era: "13th century",
      language: "Arabic",
      about: "Classic comprehensive book of remembrances and duas.",
      contents: [
        "Daily adhkar",
        "Prayer",
        "Occasions"
      ],
      route: "Athkar",
      access: "catalogue"
    },
    {
      id: "dua-3",
      category: "dua",
      title: "40 Rabbana Duas",
      author: "Quran Tayiba editors",
      era: "Original collection",
      language: "Arabic / English",
      about: "Forty distinct Quranic Rabbana supplications, each with its reference.",
      contents: [
        "References",
        "Themes",
        "Read in Mushaf"
      ],
      route: "Athkar",
      access: "in-app"
    },
    {
      id: "dua-4",
      category: "dua",
      title: "Quranic Duas by Topic",
      author: "Quran Tayiba editors",
      era: "Original collection",
      language: "English",
      about: "33 Quranic duas organised by topic, linked to the Mushaf.",
      contents: [
        "Forgiveness",
        "Family",
        "Guidance",
        "Provision"
      ],
      route: "Athkar",
      access: "in-app"
    },
    {
      id: "dua-5",
      category: "dua",
      title: "Daily Awrad",
      author: "Quran Tayiba editors",
      era: "Original arrangement",
      language: "Arabic / English",
      about: "Seven-section daily wird arrangement loaded in Athkar.",
      contents: [
        "Praise",
        "Istighfar",
        "Salawat",
        "Protection"
      ],
      route: "Athkar",
      access: "in-app"
    },
    {
      id: "dua-6",
      category: "dua",
      title: "Duas after Salah",
      author: "Quran Tayiba editors",
      era: "Sourced collection",
      language: "Arabic / English",
      about: "Sourced after-prayer remembrances with counts and references.",
      contents: [
        "Istighfar",
        "Tasbih",
        "Tahmid",
        "Takbir"
      ],
      route: "Athkar",
      access: "in-app"
    },
    {
      id: "dua-7",
      category: "dua",
      title: "Morning and Evening Athkar",
      author: "Quran Tayiba editors",
      era: "Sourced collection",
      language: "Arabic / English",
      about: "Sourced morning and evening sets with counts and references.",
      contents: [
        "Morning",
        "Evening",
        "Protection"
      ],
      route: "Athkar",
      access: "in-app"
    },
    {
      id: "dua-8",
      category: "dua",
      title: "Sleep Athkar",
      author: "Quran Tayiba editors",
      era: "Sourced collection",
      language: "Arabic / English",
      about: "Sourced bedtime remembrances with references.",
      contents: [
        "Ayat al-Kursi",
        "Last verses",
        "Tasbih"
      ],
      route: "Athkar",
      access: "in-app"
    },
    {
      id: "seerah-1",
      category: "seerah",
      title: "Ar-Raheeq al-Makhtum (The Sealed Nectar)",
      author: "Safiur Rahman Mubarakpuri",
      era: "20th century",
      language: "Arabic / English",
      about: "Award-winning modern seerah, widely translated.",
      contents: [
        "Makkah",
        "Madinah",
        "Campaigns",
        "Character"
      ],
      route: "Foundations",
      access: "catalogue"
    },
    {
      id: "seerah-2",
      category: "seerah",
      title: "Sirat Ibn Hisham",
      author: "Ibn Hisham (from Ibn Ishaq)",
      era: "8th\u20139th century",
      language: "Arabic",
      about: "Earliest surviving seerah tradition.",
      contents: [
        "Ancestry",
        "Revelation",
        "Hijrah",
        "Madinah"
      ],
      route: "Foundations",
      access: "catalogue"
    },
    {
      id: "seerah-3",
      category: "seerah",
      title: "Ash-Shama'il al-Muhammadiyyah",
      author: "Muhammad at-Tirmidhi",
      era: "9th century",
      language: "Arabic",
      about: "Hadith on the Prophet's \uFDFA appearance, character and daily life.",
      contents: [
        "Appearance",
        "Character",
        "Food",
        "Sleep"
      ],
      route: "Foundations",
      access: "catalogue"
    },
    {
      id: "seerah-4",
      category: "seerah",
      title: "Seerah timeline",
      author: "Quran Tayiba editors",
      era: "Original summary",
      language: "English",
      about: "Original dated timeline from birth to the Farewell Sermon.",
      contents: [
        "Makkah",
        "Hijrah",
        "Madinah",
        "Farewell"
      ],
      route: "Foundations",
      access: "in-app"
    },
    {
      id: "seerah-5",
      category: "seerah",
      title: "Prophets in the Quran",
      author: "Quran Tayiba editors",
      era: "Original summaries",
      language: "English",
      about: "Original summaries of prophets named in the Quran with references.",
      contents: [
        "Stories",
        "References",
        "Lessons"
      ],
      route: "Foundations",
      access: "in-app"
    },
    {
      id: "seerah-6",
      category: "seerah",
      title: "Companions \u2014 short biographies",
      author: "Quran Tayiba editors",
      era: "Original summaries",
      language: "English",
      about: "Original short orientations to well-known Companions.",
      contents: [
        "Early Muslims",
        "Scholars",
        "Martyrs"
      ],
      route: "Foundations",
      access: "in-app"
    },
    {
      id: "foundations-1",
      category: "foundations",
      title: "Foundations of Islam",
      author: "Quran Tayiba editors",
      era: "Original lessons",
      language: "English",
      about: "Five pillars, wudu and prayer basics in original lessons.",
      contents: [
        "Pillars",
        "Wudu",
        "Prayer"
      ],
      route: "Foundations",
      access: "in-app"
    },
    {
      id: "foundations-2",
      category: "foundations",
      title: "How to Pray \u2014 step by step",
      author: "Quran Tayiba editors",
      era: "Original lessons",
      language: "English",
      about: "Original illustrated pathway through the prayer.",
      contents: [
        "Standing",
        "Bowing",
        "Prostration",
        "Tashahhud"
      ],
      route: "Foundations",
      access: "in-app"
    },
    {
      id: "foundations-3",
      category: "foundations",
      title: "Six Kalimas",
      author: "Quran Tayiba editors",
      era: "Sourced collection",
      language: "Arabic / English",
      about: "The six kalimas with transliteration and meaning.",
      contents: [
        "Tayyibah",
        "Shahadah",
        "Tamjeed"
      ],
      route: "Foundations",
      access: "in-app"
    },
    {
      id: "foundations-4",
      category: "foundations",
      title: "Qaida Nooraniyah",
      author: "Quran Tayiba editors",
      era: "Original lessons",
      language: "Arabic / English",
      about: "17 lessons from letters to reading Al-Fatihah.",
      contents: [
        "Letters",
        "Joining",
        "Words",
        "Al-Fatihah"
      ],
      route: "Foundations",
      access: "in-app"
    },
    {
      id: "foundations-5",
      category: "foundations",
      title: "Quran for Kids \u2014 10 worlds",
      author: "Quran Tayiba editors",
      era: "Original lessons",
      language: "English",
      about: "Ten original worlds of listening and choosing, with parent gate.",
      contents: [
        "Letters",
        "Words",
        "Short surahs"
      ],
      route: "Foundations",
      access: "in-app"
    },
    {
      id: "foundations-6",
      category: "foundations",
      title: "Ramadan companion",
      author: "Quran Tayiba editors",
      era: "Original guide",
      language: "English",
      about: "Fasting, Taraweeh, last ten nights and make-up tracker guidance.",
      contents: [
        "Fasting",
        "Taraweeh",
        "Laylat al-Qadr",
        "Make-up"
      ],
      route: "Foundations",
      access: "in-app"
    },
    {
      id: "foundations-7",
      category: "foundations",
      title: "Zakat guide",
      author: "Quran Tayiba editors",
      era: "Original guide",
      language: "English",
      about: "Nisab, rates and worked examples linked to the calculator.",
      contents: [
        "Nisab",
        "Gold/silver",
        "Trade goods"
      ],
      route: "Foundations",
      access: "in-app"
    },
    {
      id: "foundations-8",
      category: "foundations",
      title: "Hajj and Umrah orientation",
      author: "Quran Tayiba editors",
      era: "Original summary",
      language: "English",
      about: "Original orientation to rites and sequence; verify with qualified guidance.",
      contents: [
        "Ihram",
        "Tawaf",
        "Sa'i",
        "Arafah"
      ],
      route: "Foundations",
      access: "in-app"
    }
  ], booksInCategory = (category) => LIBRARY_BOOKS.filter((b) => b.category === category), searchBooks = (q) => {
    let needle = q.trim().toLowerCase();
    return needle ? LIBRARY_BOOKS.filter((b) => [b.title, b.author, b.category, b.language, b.about].join(" ").toLowerCase().includes(needle)) : LIBRARY_BOOKS;
  }, ACCESS_LABEL = {
    "in-app": "Loaded in app",
    stream: "Sample streams in picker",
    catalogue: "Catalogue loaded \xB7 full text licence pending"
  }, EXTRA_TRANSLATIONS = [
    ["English", "Muhammad Asad"],
    ["English", "Arthur J. Arberry"],
    ["English", "Abdul Majid Daryabadi"],
    ["English", "Ahmed Ali"],
    ["Urdu", "Abul A\u2019la Maududi"],
    ["Indonesian", "Ministry of Religious Affairs"],
    ["Chinese", "Ma Jian"],
    ["Japanese", "Ryoichi Mita"],
    ["Korean", "Yongkil Cho"],
    ["Dutch", "Salomo Keyzer"],
    ["Portuguese", "Samir El-Hayek"],
    ["Italian", "Hamza Roberto Piccardo"],
    ["Swedish", "Knut Bernstr\xF6m"],
    ["Thai", "King Fahd Complex"],
    ["Tamil", "Jan Turst Foundation"],
    ["Malayalam", "Abdul Hameed & Kunhi Mohammed"]
  ].map(([language, author]) => ({ language, author })), EXTRA_RECITERS = [
    ["Yasser Al-Dosari", "Murattal"],
    ["Bandar Baleelah", "Murattal"],
    ["Abdullah Awad Al-Juhani", "Murattal"],
    ["Salah Al-Budair", "Murattal"],
    ["Ali Jaber", "Murattal"],
    ["Muhammad Al-Luhaidan", "Murattal"],
    ["Nasser Al-Qatami", "Murattal"],
    ["Idris Abkar", "Murattal"],
    ["Khalid Al-Jalil", "Murattal"]
  ].map(([name, style]) => ({ name, style })), EXTRA_TAFSIRS = [
    ["Tafsir al-Wasit", "Muhammad Sayyid Tantawi, 20th c."],
    ["Fi Zilal al-Quran", "Sayyid Qutb, 20th c."],
    ["Tafsir al-Maraghi", "Ahmad Mustafa al-Maraghi, 20th c."],
    ["Adwa' al-Bayan", "Muhammad al-Amin ash-Shanqiti, 20th c."],
    ["Ruh al-Ma'ani", "Mahmud al-Alusi, 19th c."]
  ].map(([name, about]) => ({ name, about }));

  // src/data/booksRealData.ts
  var booksRealData_exports = {};
  __export(booksRealData_exports, {
    BOOK_DATA: () => BOOK_DATA,
    OPENITI_URL: () => openiti,
    STATUS_LABEL: () => STATUS_LABEL,
    bookData: () => bookData,
    realDataCounts: () => realDataCounts
  });
  var spa5k = (slug, coverage) => ({
    status: "real-api",
    provider: "spa5k-tafsir",
    slug,
    sourceName: "spa5k/tafsir_api (Quran.com / QUL / altafsir.com texts)",
    sourceUrl: "https://github.com/spa5k/tafsir_api",
    licence: "Classical text public domain; dataset MIT-packaged. Modern editions: rights stay with publisher \u2014 verify before release.",
    coverage
  }), hadith = (slug, coverage) => ({
    status: "real-api",
    provider: "islamic-app-hadith",
    slug,
    sourceName: "islamic.app API (sunnah.com mirror, keyless)",
    sourceUrl: "https://docs.islamic.app/api-reference/hadith-collections",
    licence: "Classical collection public domain; English translation rights stay with its translators/publisher \u2014 verify before release.",
    coverage
  }), hisn = (coverage, chapter) => ({
    status: "real-api",
    provider: "opendua-hisn",
    chapter,
    slug: "hisn-al-muslim",
    sourceName: "OpenDua dataset (Hisn al-Muslim)",
    sourceUrl: "https://opendua.hdfund.org/developers/",
    licence: "CC BY 4.0 (OpenDua English/transliteration/structure); credit Hisn al-Muslim + OpenDua.",
    coverage
  }), words = (coverage) => ({
    status: "real-api",
    provider: "quran-com-words",
    sourceName: "Quran.com API v4 (word-by-word)",
    sourceUrl: "https://api-docs.quran.com/",
    licence: "Quran text public; word glosses via Quran.com \u2014 verify terms before release.",
    coverage
  }), inApp = (coverage) => ({
    status: "real-inapp",
    provider: "in-app",
    sourceName: "Quran Tayiba editors (original lessons/tools)",
    sourceUrl: "https://ather-golden.vercel.app",
    licence: "Original app content.",
    coverage
  }), pending = (sourceName, sourceUrl, coverage) => ({
    status: "licence-pending",
    provider: "link-out",
    sourceName,
    sourceUrl,
    licence: "No lawful machine-readable source verified yet \u2014 link-out only, text not bundled or simulated.",
    coverage
  }), shamela = (q) => `https://shamela.ws/search?q=${encodeURIComponent(q)}`, openiti = "https://kitab-project.org/data/download", BOOK_DATA = {
    // ---- Tafsir (12): 9 stream full text, 3 licence-pending ----
    "tafsir-1": spa5k("ar-tafsir-muyassar", "All 114 surahs, ayah-by-ayah (Arabic)"),
    "tafsir-2": spa5k("en-al-jalalayn", "All 114 surahs, ayah-by-ayah (English; Arabic via AlQuran Cloud ar.jalalayn)"),
    "tafsir-3": spa5k("ar-tafsir-al-baghawi", "All 114 surahs, ayah-by-ayah (Arabic)"),
    "tafsir-4": spa5k("en-tafisr-ibn-kathir", "All 114 surahs, ayah-by-ayah (English abridged; Arabic ar-tafsir-ibn-kathir)"),
    "tafsir-5": spa5k("ar-tafseer-al-saddi", "All 114 surahs, ayah-by-ayah (Arabic)"),
    "tafsir-6": spa5k("ar-tafsir-al-tabari", "All 114 surahs, ayah-by-ayah (Arabic)"),
    "tafsir-7": spa5k("ar-tafseer-al-qurtubi", "All 114 surahs, ayah-by-ayah (Arabic)"),
    "tafsir-8": spa5k("tafsir-al-baydawi", "All 114 surahs, ayah-by-ayah (Arabic, QUL export)"),
    "tafsir-9": spa5k("tafsir-al-nasafi", "All 114 surahs, ayah-by-ayah (Arabic, QUL export)"),
    "tafsir-10": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u0627\u0644\u0643\u0634\u0627\u0641 \u0627\u0644\u0632\u0645\u062E\u0634\u0631\u064A"),
      "Classical text exists in Shamela/OpenITI corpus; no verse-aligned API verified \u2014 link-out."
    ),
    "tafsir-11": pending(
      "al-Maktaba al-Shamela",
      shamela("\u0627\u0644\u062A\u062D\u0631\u064A\u0631 \u0648\u0627\u0644\u062A\u0646\u0648\u064A\u0631 \u0627\u0628\u0646 \u0639\u0627\u0634\u0648\u0631"),
      "20th-century work; no licensed digital edition verified \u2014 link-out."
    ),
    "tafsir-12": pending(
      "al-Maktaba al-Shamela",
      shamela("\u062A\u0641\u0633\u064A\u0631 \u0627\u0644\u0645\u0646\u0627\u0631"),
      "Modern work; no licensed digital edition verified \u2014 link-out."
    ),
    // ---- Hadith (12): all 12 stream full collections ----
    "hadith-1": hadith("bukhari", "7,563 hadith, 97 books, Arabic + English"),
    "hadith-2": hadith("muslim", "7,500 hadith, Arabic + English"),
    "hadith-3": hadith("abudawud", "5,274 hadith, Arabic + English"),
    "hadith-4": hadith("tirmidhi", "3,956 hadith, Arabic + English"),
    "hadith-5": hadith("nasai", "5,761 hadith, Arabic + English"),
    "hadith-6": hadith("ibnmajah", "4,341 hadith, Arabic + English"),
    "hadith-7": hadith("malik", "1,851 hadith, Arabic + English"),
    "hadith-8": hadith("ahmad", "1,998 hadith in this mirror (selection of the Musnad), Arabic + English"),
    "hadith-9": hadith("riyadussalihin", "1,896 hadith, 19 books, Arabic + English"),
    "hadith-10": hadith("forty", "An-Nawawi's Forty (book 1 of the Forty collections), Arabic + English"),
    "hadith-11": hadith("bulugh", "1,658 hadith, Arabic + English"),
    "hadith-12": hadith("adab", "1,322 hadith, Arabic + English"),
    // ---- Causes of revelation (6) ----
    "causes-1": spa5k(
      "en-asbab-al-nuzul-by-al-wahidi",
      "All 114 surahs, ayah-by-ayah (English, altafsir.com text)"
    ),
    "causes-2": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u0644\u0628\u0627\u0628 \u0627\u0644\u0646\u0642\u0648\u0644 \u0627\u0644\u0633\u064A\u0648\u0637\u064A"),
      "Classical text in Shamela/OpenITI; no verse-aligned API verified \u2014 link-out."
    ),
    "causes-3": pending(
      "al-Maktaba al-Shamela",
      shamela("\u0627\u0644\u0639\u062C\u0627\u0628 \u0641\u064A \u0628\u064A\u0627\u0646 \u0627\u0644\u0623\u0633\u0628\u0627\u0628 \u0627\u0628\u0646 \u062D\u062C\u0631"),
      "Classical text in Shamela; no verse-aligned API verified \u2014 link-out."
    ),
    "causes-4": inApp("Editor index over the real Asbab an-Nuzul stream + surah metadata"),
    "causes-5": inApp("Editor timeline from real surah revelation metadata (Quran.com chapters)"),
    "causes-6": inApp("Editor cards from real surah metadata + Asbab stream"),
    // ---- Meanings (8) ----
    "meanings-1": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u0645\u0641\u0631\u062F\u0627\u062A \u0623\u0644\u0641\u0627\u0638 \u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u0631\u0627\u063A\u0628"),
      "Classical dictionary in Shamela/OpenITI; no structured API verified \u2014 link-out."
    ),
    "meanings-2": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u0644\u0633\u0627\u0646 \u0627\u0644\u0639\u0631\u0628 \u0627\u0628\u0646 \u0645\u0646\u0638\u0648\u0631"),
      "Classical dictionary in Shamela/OpenITI; no structured API verified \u2014 link-out."
    ),
    "meanings-3": words("Real word-by-word index: every word of every ayah, gloss + transliteration, searchable"),
    "meanings-4": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u063A\u0631\u064A\u0628 \u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0628\u0646 \u0642\u062A\u064A\u0628\u0629"),
      "Classical text in Shamela/OpenITI; no structured API verified \u2014 link-out."
    ),
    "meanings-5": pending(
      "al-Maktaba al-Shamela",
      shamela("\u0646\u0632\u0647\u0629 \u0627\u0644\u0623\u0639\u064A\u0646 \u0627\u0644\u0646\u0648\u0627\u0638\u0631 \u0627\u0628\u0646 \u0627\u0644\u062C\u0648\u0632\u064A"),
      "Classical text in Shamela; no structured API verified \u2014 link-out."
    ),
    "meanings-6": inApp("Editor theme index over real ayah search (AlQuran Cloud)"),
    "meanings-7": inApp("Editor index of names/places with real ayah references"),
    "meanings-8": inApp("Editor collection with real ayah references + streamed text"),
    // ---- Grammar (7) ----
    "grammar-1": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u0625\u0639\u0631\u0627\u0628 \u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u0646\u062D\u0627\u0633"),
      "Classical text in Shamela/OpenITI; no verse-aligned API verified \u2014 link-out."
    ),
    "grammar-2": pending(
      "al-Maktaba al-Shamela",
      shamela("\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0645\u062D\u064A\u0637 \u0623\u0628\u0648 \u062D\u064A\u0627\u0646"),
      "Classical text in Shamela; selections not licensed as data \u2014 link-out."
    ),
    "grammar-3": inApp("Original worked i'rab of 1:1 over real word data"),
    "grammar-4": words("Real sentence patterns from Quran.com word data, surah by surah"),
    "grammar-5": inApp("Original primer with real ayah examples"),
    "grammar-6": words("Real particles in context from Quran.com word data"),
    "grammar-7": words("Real pronouns/suffixes in context from Quran.com word data"),
    // ---- Morphology (6) ----
    "morphology-1": inApp("Original sarf lessons with real ayah examples"),
    "morphology-2": inApp("Original verb-form tables with real ayah examples"),
    "morphology-3": words("Root explorer over real word-by-word data (Quranic Arabic Corpus is the scholarly source; link in reader)"),
    "morphology-4": pending(
      "al-Maktaba al-Shamela",
      shamela("\u0634\u0630\u0627 \u0627\u0644\u0639\u0631\u0641 \u0641\u064A \u0641\u0646 \u0627\u0644\u0635\u0631\u0641"),
      "Modern textbook; no licensed digital edition verified \u2014 link-out."
    ),
    "morphology-5": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u0627\u0644\u0645\u0645\u062A\u0639 \u0641\u064A \u0627\u0644\u062A\u0635\u0631\u064A\u0641 \u0627\u0628\u0646 \u0639\u0635\u0641\u0648\u0631"),
      "Classical text in Shamela/OpenITI; no structured API verified \u2014 link-out."
    ),
    "morphology-6": inApp("Original primer with real ayah examples"),
    // ---- Balaghah (6) ----
    "balaghah-1": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u062F\u0644\u0627\u0626\u0644 \u0627\u0644\u0625\u0639\u062C\u0627\u0632 \u0627\u0644\u062C\u0631\u062C\u0627\u0646\u064A"),
      "Classical text in Shamela/OpenITI; no structured API verified \u2014 link-out."
    ),
    "balaghah-2": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u0623\u0633\u0631\u0627\u0631 \u0627\u0644\u0628\u0644\u0627\u063A\u0629 \u0627\u0644\u062C\u0631\u062C\u0627\u0646\u064A"),
      "Classical text in Shamela/OpenITI; no structured API verified \u2014 link-out."
    ),
    "balaghah-3": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u0627\u0644\u0643\u0634\u0627\u0641 \u0627\u0644\u0632\u0645\u062E\u0634\u0631\u064A"),
      "Same Kashshaf gap as tafsir-10 \u2014 link-out, never simulated."
    ),
    "balaghah-4": inApp("Original rhetoric walk-through of Al-Fatihah, real ayahs"),
    "balaghah-5": inApp("Editor collection of oath ayahs, real streamed text"),
    "balaghah-6": inApp("Editor study over real repeated passages"),
    // ---- Dua & adhkar (8) ----
    "dua-1": hisn("Complete: 132 chapters, 267 entries, Arabic + transliteration + English + source + repeat count"),
    "dua-2": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u0627\u0644\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0646\u0648\u0648\u064A"),
      "Classical text in Shamela/OpenITI; Hisn stream covers daily adhkar meanwhile \u2014 link-out."
    ),
    "dua-3": {
      status: "real-api",
      provider: "alquran-cloud",
      sourceName: "AlQuran Cloud (Uthmani text + Saheeh International)",
      sourceUrl: "https://alquran.cloud/api",
      licence: "Quran text public; translation rights with publisher \u2014 verify before release.",
      coverage: "40 distinct Rabbana ayahs, real Arabic + translation streamed by reference"
    },
    "dua-4": {
      status: "real-api",
      provider: "alquran-cloud",
      sourceName: "AlQuran Cloud (Uthmani text + Saheeh International)",
      sourceUrl: "https://alquran.cloud/api",
      licence: "Quran text public; translation rights with publisher \u2014 verify before release.",
      coverage: "33 Quranic duas by topic, real streamed text by reference"
    },
    "dua-5": hisn("Daily wird from the complete Hisn stream (132 chapters)"),
    "dua-6": hisn("Chapter 25: what to say after completing the prayer (8 entries)", 25),
    "dua-7": hisn("Chapter 27: morning and evening remembrances (24 entries)", 27),
    "dua-8": hisn("Chapter 28: what to say before sleeping (13 entries)", 28),
    // ---- Seerah (6) ----
    "seerah-1": pending(
      "Darussalam (publisher)",
      "https://darussalam.com/",
      "Copyrighted modern work (Mubarakpuri, d. 2006); no licensed digital edition \u2014 link-out."
    ),
    "seerah-2": pending(
      "al-Maktaba al-Shamela / OpenITI",
      shamela("\u0633\u064A\u0631\u0629 \u0627\u0628\u0646 \u0647\u0634\u0627\u0645"),
      "Classical text in Shamela/OpenITI; no chapter API verified \u2014 link-out."
    ),
    "seerah-3": hadith("shamail", "397 hadith, Arabic + English"),
    "seerah-4": inApp("Editor timeline with sourced events"),
    "seerah-5": inApp("Editor prophet profiles with real ayah references"),
    "seerah-6": inApp("Editor short biographies with sources"),
    // ---- Foundations & kids (8): original real lessons ----
    "foundations-1": inApp("Original foundations curriculum in app"),
    "foundations-2": inApp("Original step-by-step prayer lesson in app"),
    "foundations-3": inApp("Six Kalimas with Arabic + meaning in app"),
    "foundations-4": inApp("17 Qaida lessons in app"),
    "foundations-5": inApp("10 kids worlds, listen + choose lessons in app"),
    "foundations-6": inApp("Ramadan companion: countdown, trackers, khatmah in app"),
    "foundations-7": inApp("Zakat guide + calculator in app"),
    "foundations-8": inApp("Hajj/Umrah orientation + Hisn hajj chapters stream")
  }, bookData = (id) => BOOK_DATA[id], STATUS_LABEL = {
    "real-api": "Real book \xB7 streams full text",
    "real-inapp": "Real content \xB7 in app",
    "licence-pending": "Licence pending \xB7 source link-out"
  }, realDataCounts = () => {
    let all = Object.values(BOOK_DATA);
    return {
      total: all.length,
      realApi: all.filter((b) => b.status === "real-api").length,
      realInApp: all.filter((b) => b.status === "real-inapp").length,
      licencePending: all.filter((b) => b.status === "licence-pending").length
    };
  };

  // src/data/way2quran.ts
  var way2quran_exports = {};
  __export(way2quran_exports, {
    W2Q_SOURCE: () => W2Q_SOURCE,
    WAY2QURAN_MUSHAFS: () => WAY2QURAN_MUSHAFS,
    formatMB: () => formatMB,
    searchW2Q: () => searchW2Q,
    w2qCounts: () => w2qCounts
  });
  var W2Q_SOURCE = "https://way2quran.com/en/download-mushaf", WAY2QURAN_MUSHAFS = [
    { id: "w2q-madina-mushaf", title: "Madina Mushaf", arabic: "\u0645\u0635\u062D\u0641 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0646\u0648\u0631\u0629", category: "mushaf", bytes: 134126939, url: "https://media.way2quran.com/quran-pdf/%D9%85%D8%B5%D8%AD%D9%81-%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9-%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9.pdf" },
    { id: "w2q-tajweed-quran", title: "Tajweed Quran", arabic: "\u0645\u0635\u062D\u0641 \u0627\u0644\u062A\u062C\u0648\u064A\u062F", category: "mushaf", bytes: 201651504, url: "https://media.way2quran.com/quran-pdf/%D9%85%D8%B5%D8%AD%D9%81-%D8%A7%D9%84%D8%AA%D8%AC%D9%88%D9%8A%D8%AF.pdf" },
    { id: "w2q-qatar-mushaf", title: "Qatar Mushaf", arabic: "\u0645\u0635\u062D\u0641 \u062F\u0648\u0644\u0629 \u0642\u0637\u0631", category: "mushaf", bytes: 251441752, url: "https://media.way2quran.com/quran-pdf/%D9%85%D8%B5%D8%AD%D9%81-%D8%AF%D9%88%D9%84%D8%A9-%D9%82%D8%B7%D8%B1.pdf" },
    { id: "w2q-kuwait-mushaf", title: "Kuwait Mushaf", arabic: "\u0645\u0635\u062D\u0641 \u062F\u0648\u0644\u0629 \u0627\u0644\u0643\u0648\u064A\u062A", category: "mushaf", bytes: 399401194, url: "https://media.way2quran.com/quran-pdf/%D9%85%D8%B5%D8%AD%D9%81-%D8%AF%D9%88%D9%84%D8%A9-%D8%A7%D9%84%D9%83%D9%88%D9%8A%D8%AA.pdf" },
    { id: "w2q-holy-quran-warsh-an-nafi-azraq-path", title: "Holy Quran \u2014 Warsh an Nafi (Azraq path)", arabic: "", category: "qiraat", bytes: 234021291, url: "https://media.way2quran.com/quran-pdf/%D9%85%D8%B5%D8%AD%D9%81-%D9%88%D8%B1%D8%B4-%D8%B9%D9%86-%D9%86%D8%A7%D9%81%D8%B9.pdf" },
    { id: "w2q-holy-quran-shu-bah-an-asim", title: "Holy Quran \u2014 Shu'bah an Asim", arabic: "", category: "qiraat", bytes: 162525663, url: "https://media.way2quran.com/quran-pdf/%D9%85%D8%B5%D8%AD%D9%81-%D8%B4%D8%B9%D8%A8%D8%A9-%D8%B9%D9%86-%D8%B9%D8%A7%D8%B5%D9%85.pdf" },
    { id: "w2q-juz-tabarak", title: "Juz' Tabarak", arabic: "\u062C\u0632\u0621 \u062A\u0628\u0627\u0631\u0643", category: "mushaf", bytes: 14190666, url: "https://media.way2quran.com/quran-pdf/%D8%AC%D8%B2%D8%A1-%D8%AA%D8%A8%D8%A7%D8%B1%D9%83.pdf" },
    { id: "w2q-holy-quran-qalun-an-nafi-tajweed-edition", title: "Holy Quran \u2014 Qalun an Nafi (tajweed edition)", arabic: "", category: "qiraat", bytes: 142067952, url: "https://media.way2quran.com/quran-pdf/%D9%85%D8%B5%D8%AD%D9%81-%D9%82%D8%A7%D9%84%D9%88%D9%86-%D8%B9%D9%86-%D9%86%D8%A7%D9%81%D8%B9.pdf" },
    { id: "w2q-holy-quran-al-susi-an-abi-amr", title: "Holy Quran \u2014 al-Susi an Abi Amr", arabic: "", category: "qiraat", bytes: 212834876, url: "https://media.way2quran.com/quran-pdf/%D9%85%D8%B5%D8%AD%D9%81-%D8%A7%D9%84%D8%B3%D9%88%D8%B3%D9%8A-%D8%B9%D9%86-%D8%A3%D8%A8%D9%8A-%D8%B9%D9%85%D8%B1%D9%88.pdf" },
    { id: "w2q-shamarly-mushaf", title: "Shamarly Mushaf", arabic: "\u0645\u0635\u062D\u0641 \u0627\u0644\u0634\u0645\u0631\u0644\u064A", category: "mushaf", bytes: 97351067, url: "https://media.way2quran.com/mushaf/pdf/shamarly-mushaf.pdf" },
    { id: "w2q-quran-in-indonesian-bahasa-indonesia", title: "Quran in Indonesian (Bahasa Indonesia)", arabic: "", category: "translation", bytes: 584354142, url: "https://media.way2quran.com/quran-pdf/indonesian.pdf" },
    { id: "w2q-quran-in-english-english", title: "Quran in English (English)", arabic: "", category: "translation", bytes: 2668146, url: "https://media.way2quran.com/quran-pdf/english.pdf" },
    { id: "w2q-juz-qad-samia", title: "Juz' Qad Samia", arabic: "\u062C\u0632\u0621 \u0642\u062F \u0633\u0645\u0639", category: "mushaf", bytes: 12807428, url: "https://media.way2quran.com/quran-pdf/%D8%AC%D8%B2%D8%A1-%D9%82%D8%AF-%D8%B3%D9%85%D8%B9.pdf" },
    { id: "w2q-holy-quran-al-bazzi-an-ibn-kathir", title: "Holy Quran \u2014 al-Bazzi an Ibn Kathir", arabic: "", category: "qiraat", bytes: 100324844, url: "https://media.way2quran.com/quran-pdf/%D9%85%D8%B5%D8%AD%D9%81-%D8%A7%D9%84%D8%A8%D8%B2%D9%8A-%D8%B9%D9%86-%D8%A7%D8%A8%D9%86-%D9%83%D8%AB%D9%8A%D8%B1.pdf" },
    { id: "w2q-quran-in-urdu", title: "Quran in Urdu (\u0627\u0631\u062F\u0648)", arabic: "", category: "translation", bytes: 370047012, url: "https://media.way2quran.com/quran-pdf/urdu.pdf" },
    { id: "w2q-holy-quran-al-duri-an-al-kisai", title: "Holy Quran \u2014 al-Duri an al-Kisai", arabic: "", category: "qiraat", bytes: 2998786, url: "https://media.way2quran.com/quran-pdf/%D9%85%D8%B5%D8%AD%D9%81%20-%D8%A7%D9%84%D8%AF%D9%88%D8%B1%D9%8A-%D8%B9%D9%86-%D8%A7%D9%84%D9%83%D8%B3%D8%A7%D8%A6%D9%8A.pdf" },
    { id: "w2q-quran-in-malay-bahasa-melayu", title: "Quran in Malay (Bahasa Melayu)", arabic: "", category: "translation", bytes: 235316782, url: "https://media.way2quran.com/quran-pdf/malay.pdf" },
    { id: "w2q-holy-quran-hafs-an-asim", title: "Holy Quran \u2014 Hafs an Asim", arabic: "", category: "qiraat", bytes: 100958248, url: "https://media.way2quran.com/mushaf/pdf/hafs-standalone.pdf" },
    { id: "w2q-holy-quran-khalaf-khallad-an-hamzah", title: "Holy Quran \u2014 Khalaf & Khallad an Hamzah", arabic: "", category: "qiraat", bytes: 217925082, url: "https://media.way2quran.com/mushaf/pdf/hamzah-combined.pdf" },
    { id: "w2q-quran-in-turkish-t-rk-e", title: "Quran in Turkish (T\xFCrk\xE7e)", arabic: "", category: "translation", bytes: 186510049, url: "https://media.way2quran.com/quran-pdf/turkish.pdf" },
    { id: "w2q-holy-quran-10-qiraat-karim-rajih-margin-format", title: "Holy Quran \u2014 10 Qiraat (Karim Rajih, margin format)", arabic: "", category: "qiraat", bytes: 60500201, url: "https://media.way2quran.com/mushaf/pdf/ten-in-one-rajih.pdf" },
    { id: "w2q-quran-in-bengali", title: "Quran in Bengali (\u09AC\u09BE\u0982\u09B2\u09BE)", arabic: "", category: "translation", bytes: 333220943, url: "https://media.way2quran.com/quran-pdf/bengali.pdf" },
    { id: "w2q-quran-in-french-fran-ais", title: "Quran in French (Fran\xE7ais)", arabic: "", category: "translation", bytes: 32743611, url: "https://media.way2quran.com/quran-pdf/france.pdf" },
    { id: "w2q-holy-quran-al-bazzi-qunbul-an-ibn-kathir", title: "Holy Quran \u2014 al-Bazzi & Qunbul an Ibn Kathir", arabic: "", category: "qiraat", bytes: 393949787, url: "https://media.way2quran.com/mushaf/pdf/ibn-kathir-combined.pdf" },
    { id: "w2q-quran-in-persian", title: "Quran in Persian (\u0641\u0627\u0631\u0633\u06CC)", arabic: "", category: "translation", bytes: 313305486, url: "https://media.way2quran.com/quran-pdf/persian.pdf" },
    { id: "w2q-holy-quran-warsh-an-nafi", title: "Holy Quran \u2014 Warsh an Nafi", arabic: "", category: "qiraat", bytes: 152309873, url: "https://media.way2quran.com/mushaf/pdf/warsh-standalone.pdf" },
    { id: "w2q-holy-quran-qalun-an-nafi", title: "Holy Quran \u2014 Qalun an Nafi", arabic: "", category: "qiraat", bytes: 48453607, url: "https://media.way2quran.com/mushaf/pdf/qalun-standalone.pdf" },
    { id: "w2q-holy-quran-10-qiraat-dar-al-sahaba", title: "Holy Quran \u2014 10 Qiraat (Dar al-Sahaba)", arabic: "", category: "qiraat", bytes: 59411181, url: "https://media.way2quran.com/mushaf/pdf/ten-in-one-sharaf.pdf" },
    { id: "w2q-quran-in-russian", title: "Quran in Russian (\u0420\u0443\u0441\u0441\u043A\u0438\u0439)", arabic: "", category: "translation", bytes: 23092535, url: "https://media.way2quran.com/quran-pdf/russia.pdf" },
    { id: "w2q-quran-in-hindi", title: "Quran in Hindi (\u0939\u093F\u0928\u094D\u0926\u0940)", arabic: "", category: "translation", bytes: 230163247, url: "https://media.way2quran.com/quran-pdf/hindi.pdf" },
    { id: "w2q-quran-in-sawahili-kiswahili", title: "Quran in Sawahili (Kiswahili)", arabic: "", category: "translation", bytes: 24865904, url: "https://media.way2quran.com/quran-pdf/sawahili.pdf" },
    { id: "w2q-holy-quran-abu-al-harith-al-duri-an-al-kisai", title: "Holy Quran \u2014 Abu al-Harith & al-Duri an al-Kisai", arabic: "", category: "qiraat", bytes: 87987071, url: "https://media.way2quran.com/mushaf/pdf/kisai-combined.pdf" },
    { id: "w2q-holy-quran-ibn-wardan-ibn-jammaz-an-abi-jafar", title: "Holy Quran \u2014 Ibn Wardan & Ibn Jammaz an Abi Jafar", arabic: "", category: "qiraat", bytes: 91175019, url: "https://media.way2quran.com/mushaf/pdf/abu-jafar-combined.pdf" },
    { id: "w2q-holy-quran-hisham-ibn-dhakwan-an-ibn-amir", title: "Holy Quran \u2014 Hisham & Ibn Dhakwan an Ibn Amir", arabic: "", category: "qiraat", bytes: 85630705, url: "https://media.way2quran.com/mushaf/pdf/ibn-amir-combined.pdf" },
    { id: "w2q-quran-in-chinese", title: "Quran in Chinese (\u4E2D\u6587)", arabic: "", category: "translation", bytes: 14676312, url: "https://media.way2quran.com/quran-pdf/chinese.pdf" },
    { id: "w2q-holy-quran-ishaq-idris-an-khalaf-al-ashir", title: "Holy Quran \u2014 Ishaq & Idris an Khalaf al-Ashir", arabic: "", category: "qiraat", bytes: 197422266, url: "https://media.way2quran.com/mushaf/pdf/khalaf-ashir-combined.pdf" },
    { id: "w2q-holy-quran-ruwais-rawh-an-yaqub", title: "Holy Quran \u2014 Ruwais & Rawh an Yaqub", arabic: "", category: "qiraat", bytes: 93857885, url: "https://media.way2quran.com/mushaf/pdf/yaqub-combined.pdf" },
    { id: "w2q-quran-in-german-deutsch", title: "Quran in German (Deutsch)", arabic: "", category: "translation", bytes: 444453501, url: "https://media.way2quran.com/quran-pdf/german.pdf" },
    { id: "w2q-quran-in-mandariya-mandinka", title: "Quran in Mandariya (Mandinka)", arabic: "", category: "translation", bytes: 340894460, url: "https://media.way2quran.com/quran-pdf/mandariya.pdf" },
    { id: "w2q-quran-in-korean", title: "Quran in Korean (\uD55C\uAD6D\uC5B4)", arabic: "", category: "translation", bytes: 28734980, url: "https://media.way2quran.com/quran-pdf/korean.pdf" },
    { id: "w2q-quran-in-amharic", title: "Quran in Amharic (\u12A0\u121B\u122D\u129B)", arabic: "", category: "translation", bytes: 14789382, url: "https://media.way2quran.com/quran-pdf/amharic.pdf" },
    { id: "w2q-quran-in-spanish-espa-ol", title: "Quran in Spanish (Espa\xF1ol)", arabic: "", category: "translation", bytes: 27584982, url: "https://media.way2quran.com/quran-pdf/spain.pdf" },
    { id: "w2q-quran-in-japanese", title: "Quran in Japanese (\u65E5\u672C\u8A9E)", arabic: "", category: "translation", bytes: 695010472, url: "https://media.way2quran.com/quran-pdf/japanese.pdf" },
    { id: "w2q-quran-in-filipino-filipino", title: "Quran in Filipino (Filipino)", arabic: "", category: "translation", bytes: 62699824, url: "https://media.way2quran.com/quran-pdf/philipino.pdf" },
    { id: "w2q-quran-in-thai", title: "Quran in Thai (\u0E44\u0E17\u0E22)", arabic: "", category: "translation", bytes: 324638233, url: "https://media.way2quran.com/quran-pdf/thai.pdf" },
    { id: "w2q-quran-in-folani-fulfulde", title: "Quran in Folani (Fulfulde)", arabic: "", category: "translation", bytes: 321075428, url: "https://media.way2quran.com/quran-pdf/folani.pdf" },
    { id: "w2q-quran-in-swedish-svenska", title: "Quran in Swedish (Svenska)", arabic: "", category: "translation", bytes: 23800085, url: "https://media.way2quran.com/quran-pdf/swedish.pdf" },
    { id: "w2q-quran-in-vietnamese-ti-ng-vi-t", title: "Quran in Vietnamese (Ti\u1EBFng Vi\u1EC7t)", arabic: "", category: "translation", bytes: 369036640, url: "https://media.way2quran.com/quran-pdf/vietnamese.pdf" },
    { id: "w2q-quran-in-italian-italiano", title: "Quran in Italian (Italiano)", arabic: "", category: "translation", bytes: 18556454, url: "https://media.way2quran.com/quran-pdf/italy.pdf" },
    { id: "w2q-quran-in-portuguese-portugu-s", title: "Quran in Portuguese (Portugu\xEAs)", arabic: "", category: "translation", bytes: 20688783, url: "https://media.way2quran.com/quran-pdf/portugal.pdf" },
    { id: "w2q-quran-in-nepali", title: "Quran in Nepali (\u0928\u0947\u092A\u093E\u0932\u0940)", arabic: "", category: "translation", bytes: 141791293, url: "https://media.way2quran.com/quran-pdf/nepali.pdf" }
  ], w2qCounts = () => ({
    mushaf: WAY2QURAN_MUSHAFS.filter((m) => m.category === "mushaf").length,
    qiraat: WAY2QURAN_MUSHAFS.filter((m) => m.category === "qiraat").length,
    translation: WAY2QURAN_MUSHAFS.filter((m) => m.category === "translation").length,
    total: WAY2QURAN_MUSHAFS.length
  }), formatMB = (b) => b >= 1e9 ? `${(b / 1e9).toFixed(2)} GB` : `${Math.round(b / 1048576)} MB`;
  function searchW2Q(q, cat) {
    let n = q.trim().toLowerCase();
    return WAY2QURAN_MUSHAFS.filter((m) => (cat === "all" || m.category === cat) && (!n || m.title.toLowerCase().includes(n) || m.arabic.includes(q.trim())));
  }

  // src/data/video3Logic.ts
  var video3Logic_exports = {};
  __export(video3Logic_exports, {
    CALENDAR_EVENTS_EXTRA: () => CALENDAR_EVENTS_EXTRA,
    DHIKR_DEFAULTS: () => DHIKR_DEFAULTS,
    KARATS: () => KARATS,
    KIDS_WORLDS: () => KIDS_WORLDS,
    KIDS_XP_PER_LESSON: () => KIDS_XP_PER_LESSON,
    LEVELS: () => LEVELS,
    QAIDA_EXTRA_LESSONS: () => QAIDA_EXTRA_LESSONS,
    WHITE_DAYS: () => WHITE_DAYS,
    allBadges: () => allBadges,
    badges75: () => badges75,
    inLoopFor: () => inLoopFor,
    isWhiteDay: () => isWhiteDay,
    levelFor: () => levelFor,
    loopsFor: () => loopsFor,
    ramadanRemaining: () => ramadanRemaining,
    ramadanTotals: () => ramadanTotals,
    rankOf: () => rankOf,
    sampleCompetition: () => sampleCompetition,
    zakatCalc: () => zakatCalc
  });
  var DHIKR_DEFAULTS = [
    { id: "subhanallah", ar: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650", tr: "SubhanAllah", meaning: "Glory be to Allah", target: 33, src: "Muslim 595 (after salah, 33\xD7)" },
    { id: "alhamdulillah", ar: "\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650", tr: "Alhamdulillah", meaning: "All praise is for Allah", target: 33, src: "Muslim 595 (after salah, 33\xD7)" },
    { id: "allahu-akbar", ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u0643\u0652\u0628\u064E\u0631\u064F", tr: "Allahu Akbar", meaning: "Allah is the Greatest", target: 33, src: "Muslim 595 (after salah, 33\xD7)" },
    { id: "astaghfirullah", ar: "\u0623\u064E\u0633\u0652\u062A\u064E\u063A\u0652\u0641\u0650\u0631\u064F \u0627\u0644\u0644\u064E\u0651\u0647\u064E", tr: "Astaghfirullah", meaning: "I seek Allah\u2019s forgiveness", target: 100, src: "Muslim 591; 100\xD7 daily (Muslim 2702)" },
    { id: "la-ilaha", ar: "\u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0670\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F", tr: "La ilaha illa Allah", meaning: "There is no god but Allah", target: 100, src: "Al-Bukhari 3293 (100\xD7)" },
    { id: "subhanallah-wa-bihamdihi", ar: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0647\u0650", tr: "SubhanAllahi wa bihamdihi", meaning: "Glory and praise be to Allah", target: 100, src: "Muslim 2692 (100\xD7)" },
    { id: "salawat", ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0635\u064E\u0644\u0650\u0651 \u0639\u064E\u0644\u064E\u0649 \u0645\u064F\u062D\u064E\u0645\u064E\u0651\u062F\u064D", tr: "Allahumma salli ala Muhammad", meaning: "O Allah, send blessings upon Muhammad \uFDFA", target: 100, src: "Muslim 384" },
    { id: "hawqala", ar: "\u0644\u064E\u0627 \u062D\u064E\u0648\u0652\u0644\u064E \u0648\u064E\u0644\u064E\u0627 \u0642\u064F\u0648\u064E\u0651\u0629\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0628\u0650\u0627\u0644\u0644\u064E\u0651\u0647\u0650", tr: "La hawla wa la quwwata illa billah", meaning: "No might nor power except with Allah", target: 100, src: "Al-Bukhari 4205 \u2014 a treasure of Paradise" },
    { id: "hasbunallah", ar: "\u062D\u064E\u0633\u0652\u0628\u064F\u0646\u064E\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0648\u064E\u0646\u0650\u0639\u0652\u0645\u064E \u0627\u0644\u0652\u0648\u064E\u0643\u0650\u064A\u0644\u064F", tr: "HasbunAllahu wa ni\u2018mal wakeel", meaning: "Allah suffices us, and He is the best Disposer of affairs", target: 100, src: "Quran 3:173" },
    { id: "rabbighfirli", ar: "\u0631\u064E\u0628\u0650\u0651 \u0627\u063A\u0652\u0641\u0650\u0631\u0652 \u0644\u0650\u064A", tr: "Rabbi-ghfir li", meaning: "My Lord, forgive me", target: 100, src: "Abu Dawud 874 (between prostrations)" }
  ], loopsFor = (session, target) => target > 0 ? Math.floor(session / target) : 0, inLoopFor = (session, target) => target > 0 ? session % target : session, SAMPLE_BASE = {
    individuals: [
      "Sample \u2014 Reader A",
      "Sample \u2014 Reader B",
      "Sample \u2014 Reader C",
      "Sample \u2014 Reader D",
      "Sample \u2014 Reader E",
      "Sample \u2014 Reader F",
      "Sample \u2014 Reader G",
      "Sample \u2014 Reader H"
    ],
    cities: [
      "Sample \u2014 City A",
      "Sample \u2014 City B",
      "Sample \u2014 City C",
      "Sample \u2014 City D",
      "Sample \u2014 City E",
      "Sample \u2014 City F"
    ],
    countries: [
      "Sample \u2014 Country A",
      "Sample \u2014 Country B",
      "Sample \u2014 Country C",
      "Sample \u2014 Country D",
      "Sample \u2014 Country E"
    ]
  }, PERIOD_MULT = { today: 1, week: 6, month: 24, all: 140 };
  function sampleCompetition(scope, period) {
    let mult = PERIOD_MULT[period], scale = scope === "individuals" ? 1 : scope === "cities" ? 420 : 5200;
    return SAMPLE_BASE[scope].map((name, i) => ({
      name,
      sample: !0,
      count: Math.round((980 - i * 113 + i * 37 % 61) * mult * scale / 10) * 10
    })).sort((a, b) => b.count - a.count);
  }
  function rankOf(yourCount, rows) {
    return rows.filter((r) => r.count > yourCount).length + 1;
  }
  var BADGE_CATS = [
    { cat: "Reading", glyph: "\u25A4", metric: "pages", unit: "Mushaf pages read", steps: [1, 10, 30, 60, 114, 200, 302, 450, 604] },
    { cat: "Athkar", glyph: "\u2726", metric: "athkar", unit: "athkar phrases completed", steps: [1, 5, 15, 30, 60, 100, 200, 365] },
    { cat: "Misbaha", glyph: "\u25C9", metric: "misbaha", unit: "dhikr counted", steps: [33, 100, 500, 1e3, 5e3, 1e4, 5e4, 1e5] },
    { cat: "Prayer", glyph: "\u263E", metric: "prayers", unit: "prayers marked", steps: [1, 5, 25, 50, 100, 250, 500, 1e3] },
    { cat: "Fasting", glyph: "\u262A", metric: "fasts", unit: "fasts recorded", steps: [1, 3, 6, 10, 20, 29, 30, 60] },
    { cat: "Keeping", glyph: "\u2606", metric: "bookmarks", unit: "bookmarks kept", steps: [1, 3, 7, 15, 30, 60] },
    { cat: "Learning", glyph: "\u270E", metric: "qaida", unit: "Qaida lessons completed", steps: [1, 3, 5, 9, 13, 17] },
    { cat: "Kids", glyph: "\u274B", metric: "kidsXp", unit: "Kids XP earned", steps: [10, 50, 100, 250, 500, 1e3] },
    { cat: "Giving", glyph: "\u2661", metric: "giving", unit: "gifts logged privately", steps: [1, 3, 7, 12, 24, 52] },
    { cat: "Journey", glyph: "\u25CE", metric: "pages", unit: "pages on the journey", steps: [7, 40, 100, 250, 500, 604] }
  ];
  function allBadges(m) {
    let out = [];
    for (let c of BADGE_CATS) for (let need of c.steps)
      out.push({
        id: `${c.cat}-${need}`,
        cat: c.cat,
        glyph: c.glyph,
        need,
        label: `${need.toLocaleString()} ${c.unit}`,
        have: m[c.metric],
        earned: m[c.metric] >= need
      });
    return out;
  }
  var EXTRA_BADGES = [
    { cat: "Journey", glyph: "\u25CE", metric: "athkar", need: 500, label: "500 athkar phrases on the journey" },
    { cat: "Journey", glyph: "\u25CE", metric: "misbaha", need: 25e4, label: "250,000 dhikr on the journey" },
    { cat: "Journey", glyph: "\u25CE", metric: "prayers", need: 1825, label: "1,825 prayers marked (a year of five a day)" },
    { cat: "Journey", glyph: "\u25CE", metric: "fasts", need: 90, label: "90 fasts recorded on the journey" }
  ];
  function badges75(m) {
    let base = allBadges(m);
    for (let e of EXTRA_BADGES) base.push({
      id: `extra-${e.label}`,
      cat: e.cat,
      glyph: e.glyph,
      need: e.need,
      label: e.label,
      have: m[e.metric],
      earned: m[e.metric] >= e.need
    });
    return base;
  }
  var LEVELS = [
    { name: "Beginning", at: 0 },
    { name: "Settling in", at: 50 },
    { name: "Growing roots", at: 250 },
    { name: "Steady light", at: 1e3 },
    { name: "Deepening", at: 3e3 },
    { name: "Flourishing", at: 8e3 },
    { name: "A life of remembrance", at: 2e4 }
  ];
  function levelFor(points) {
    let idx = 0;
    LEVELS.forEach((l, i) => {
      points >= l.at && (idx = i);
    });
    let next = LEVELS[idx + 1] ?? null;
    return {
      ...LEVELS[idx],
      index: idx,
      next,
      pct: next ? Math.min(100, (points - LEVELS[idx].at) / (next.at - LEVELS[idx].at) * 100) : 100
    };
  }
  var KARATS = [24, 22, 21, 18];
  function zakatCalc(z) {
    let goldValue = z.goldGrams * (z.karat / 24) * z.goldPrice24, silverValue = z.silverGrams * z.silverPrice, assets = z.cash + goldValue + silverValue + z.business + z.receivables, net = Math.max(0, assets - z.debts), nisab = z.nisabBasis === "gold" ? 85 * z.goldPrice24 : 595 * z.silverPrice, aboveNisab = net >= nisab && nisab > 0;
    return {
      goldValue,
      silverValue,
      assets,
      net,
      nisab,
      aboveNisab,
      due: aboveNisab ? net * 0.025 : 0
    };
  }
  var ramadanRemaining = (y) => Math.max(0, y.missed - y.madeUp), ramadanTotals = (ys) => ({
    fasted: ys.reduce((a, y) => a + y.fasted, 0),
    missed: ys.reduce((a, y) => a + y.missed, 0),
    madeUp: ys.reduce((a, y) => a + y.madeUp, 0),
    remaining: ys.reduce((a, y) => a + ramadanRemaining(y), 0)
  }), WHITE_DAYS = [13, 14, 15], isWhiteDay = (hijriDay) => WHITE_DAYS.includes(hijriDay), CALENDAR_EVENTS_EXTRA = [
    { month: 1, day: 9, name: "Tasu\u2018a (9 Muharram)", note: "Fast with Ashura" },
    { month: 7, day: 27, name: "Isra & Mi\u2018raj (observed)", note: "Date observed by many; scholarly views differ" },
    { month: 8, day: 15, name: "Mid-Sha\u2018ban (15 Sha\u2018ban)", note: "Observed by many; scholarly views differ" },
    { month: 9, day: 27, name: "27th night of Ramadan", note: "Laylat al-Qadr is sought in the odd last-ten nights" },
    { month: 10, day: 2, name: "Six fasts of Shawwal begin", note: "Six days in Shawwal (Muslim 1164)" },
    { month: 12, day: 1, name: "First ten days of Dhul-Hijjah", note: "Beloved days for good deeds (Al-Bukhari 969)" }
  ], QAIDA_EXTRA_LESSONS = [
    {
      title: "Madd \u2014 stretching sounds",
      intro: "A small alif, waw or ya above a letter stretches its sound. Stretch gently, about two counts.",
      columns: 3,
      tiles: ["\u0628\u064E\u0627", "\u0628\u0650\u064A", "\u0628\u064F\u0648", "\u0645\u064E\u0627", "\u0641\u0650\u064A", "\u0646\u064F\u0648", "\u0642\u064E\u0627\u0644\u064E", "\u0643\u064E\u0627\u0646\u064E", "\u0646\u064F\u0648\u0631\u064C"].map((ar) => ({ ar }))
    },
    {
      title: "Hamzat al-wasl",
      intro: "The wasl hamza (\u0671) is read at the start of speech and dropped when joined to the word before it.",
      columns: 3,
      tiles: ["\u0671\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F", "\u0671\u0647\u0652\u062F\u0650\u0646\u064E\u0627", "\u0671\u0642\u0652\u0631\u064E\u0623\u0652", "\u0671\u0633\u0652\u0645\u0650", "\u0671\u0644\u0644\u064E\u0651\u0647\u0650", "\u0671\u0644\u0631\u064E\u0651\u062D\u0652\u0645\u064E\u0670\u0646\u0650"].map((ar) => ({ ar }))
    },
    {
      title: "Lam: sun and moon letters",
      intro: "Before sun letters the lam of \u201Cal-\u201D melts into the next letter; before moon letters it is read clearly.",
      columns: 3,
      tiles: [
        { ar: "\u0671\u0644\u0634\u064E\u0651\u0645\u0652\u0633\u064F", tr: "sun \u2014 lam silent" },
        { ar: "\u0671\u0644\u0652\u0642\u064E\u0645\u064E\u0631\u064F", tr: "moon \u2014 lam read" },
        { ar: "\u0671\u0644\u0646\u064F\u0651\u0648\u0631\u064F", tr: "sun" },
        { ar: "\u0671\u0644\u0652\u0643\u0650\u062A\u064E\u0627\u0628\u064F", tr: "moon" },
        { ar: "\u0671\u0644\u0631\u064E\u0651\u062D\u0650\u064A\u0645\u0650", tr: "sun" },
        { ar: "\u0671\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F", tr: "moon" }
      ]
    },
    {
      title: "Waqf \u2014 stopping signs",
      intro: "Small signs above words guide where to stop or continue. \u0645 means stop; \u0644\u0627 means do not stop here.",
      columns: 3,
      tiles: [
        { ar: "\u0645", tr: "must stop" },
        { ar: "\u0644\u0627", tr: "do not stop" },
        { ar: "\u062C", tr: "may stop" },
        { ar: "\u0635\u0644\u0649", tr: "better continue" },
        { ar: "\u0642\u0644\u0649", tr: "better stop" },
        { ar: "\u2234", tr: "stop at one of the pair" }
      ]
    },
    {
      title: "Noon sakinah \u2014 clear & hidden",
      intro: "A noon with sukun is read clearly before throat letters (izhar) and hidden with a nasal sound before others (ikhfa).",
      columns: 3,
      tiles: ["\u0645\u0650\u0646\u0652 \u0647\u064E\u0627\u062F\u064D", "\u0645\u0650\u0646\u0652 \u0639\u0650\u0644\u0652\u0645\u064D", "\u0645\u0650\u0646\u0652 \u0642\u064E\u0628\u0652\u0644\u064F", "\u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0650\u0651", "\u0623\u064E\u0646\u0652\u0639\u064E\u0645\u0652\u062A\u064E", "\u0645\u0650\u0646\u0652 \u062E\u064E\u0648\u0652\u0641\u064D"].map((ar) => ({ ar }))
    },
    {
      title: "Meem sakinah",
      intro: "A meem with sukun hums gently before ba (ikhfa shafawi) and is read clearly before most other letters.",
      columns: 3,
      tiles: ["\u0647\u064F\u0645\u0652 \u0628\u0650\u0647\u0650", "\u0644\u064E\u0647\u064F\u0645\u0652 \u0641\u0650\u064A\u0647\u064E\u0627", "\u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650\u0645\u0652 \u0648\u064E\u0644\u064E\u0627", "\u0623\u064E\u0645\u0652 \u0644\u064E\u0645\u0652", "\u0643\u064F\u0645\u0652 \u062F\u0650\u064A\u0646\u064F\u0643\u064F\u0645\u0652", "\u0647\u064F\u0645\u0652 \u0641\u0650\u064A\u0647\u064E\u0627"].map((ar) => ({ ar }))
    },
    {
      title: "Heavy and light letters",
      intro: "Seven letters are always heavy (full mouth): \u062E \u0635 \u0636 \u063A \u0637 \u0642 \u0638. Others stay light unless a rule makes them heavy.",
      columns: 4,
      tiles: ["\u062E\u064E", "\u0635\u064E", "\u0636\u064E", "\u063A\u064E", "\u0637\u064E", "\u0642\u064E", "\u0638\u064E", "\u0628\u064E"].map((ar, i) => ({ ar, tr: i < 7 ? "heavy" : "light" }))
    },
    {
      title: "Reading short surahs",
      intro: "Put every rule together with words from Al-Ikhlas and Al-Kawthar. Read slowly, right to left, out loud.",
      columns: 3,
      tiles: ["\u0642\u064F\u0644\u0652", "\u0647\u064F\u0648\u064E", "\u0671\u0644\u0644\u064E\u0651\u0647\u064F", "\u0623\u064E\u062D\u064E\u062F\u064C", "\u0671\u0644\u0635\u064E\u0651\u0645\u064E\u062F\u064F", "\u0644\u064E\u0645\u0652", "\u064A\u064E\u0644\u0650\u062F\u0652", "\u0625\u0650\u0646\u064E\u0651\u0627", "\u0623\u064E\u0639\u0652\u0637\u064E\u064A\u0652\u0646\u064E\u0627\u0643\u064E", "\u0671\u0644\u0652\u0643\u064E\u0648\u0652\u062B\u064E\u0631\u064E", "\u0641\u064E\u0635\u064E\u0644\u0650\u0651", "\u0644\u0650\u0631\u064E\u0628\u0650\u0651\u0643\u064E"].map((ar) => ({ ar }))
    }
  ], L = (ar, name, sound, word, wordTr) => ({ ar, name, sound, word, wordTr }), KIDS_WORLDS = [
    { id: "garden", name: "Letter Garden", glyph: "\u2740", theme: "First letters", letters: [L("\u0627", "Alif", "a", "\u0623\u064E\u0633\u064E\u062F", "asad \u2014 lion"), L("\u0628", "Ba", "b", "\u0628\u064E\u0627\u0628", "bab \u2014 door"), L("\u062A", "Ta", "t", "\u062A\u064F\u0641\u064E\u0651\u0627\u062D", "tuffah \u2014 apple")] },
    { id: "river", name: "River of Sounds", glyph: "\u2248", theme: "More letters", letters: [L("\u062B", "Tha", "th", "\u062B\u064E\u0639\u0652\u0644\u064E\u0628", "tha\u2018lab \u2014 fox"), L("\u062C", "Jim", "j", "\u062C\u064E\u0645\u064E\u0644", "jamal \u2014 camel"), L("\u062D", "Ha", "\u1E25", "\u062D\u0650\u0635\u064E\u0627\u0646", "hisan \u2014 horse")] },
    { id: "stars", name: "Star Trail", glyph: "\u2726", theme: "Letters with dots", letters: [L("\u062E", "Kha", "kh", "\u062E\u064F\u0628\u0652\u0632", "khubz \u2014 bread"), L("\u062F", "Dal", "d", "\u062F\u064E\u062C\u064E\u0627\u062C\u064E\u0629", "dajaja \u2014 hen"), L("\u0630", "Dhal", "dh", "\u0630\u064E\u0647\u064E\u0628", "dhahab \u2014 gold")] },
    { id: "desert", name: "Desert Path", glyph: "\u2600", theme: "Rolling letters", letters: [L("\u0631", "Ra", "r", "\u0631\u064E\u062C\u064F\u0644", "rajul \u2014 man"), L("\u0632", "Zay", "z", "\u0632\u064E\u0647\u0652\u0631\u064E\u0629", "zahra \u2014 flower"), L("\u0633", "Sin", "s", "\u0633\u064E\u0645\u064E\u0643", "samak \u2014 fish")] },
    { id: "oasis", name: "Oasis Camp", glyph: "\u2667", theme: "Heavy sounds", letters: [L("\u0634", "Shin", "sh", "\u0634\u064E\u0645\u0652\u0633", "shams \u2014 sun"), L("\u0635", "Sad", "\u1E63", "\u0635\u064E\u0642\u0652\u0631", "saqr \u2014 falcon"), L("\u0636", "Dad", "\u1E0D", "\u0636\u0650\u0641\u0652\u062F\u064E\u0639", "difda\u2018 \u2014 frog")] },
    { id: "mountain", name: "Mountain Climb", glyph: "\u25B2", theme: "Strong letters", letters: [L("\u0637", "Taa", "\u1E6D", "\u0637\u064E\u0627\u0626\u0650\u0631", "ta\u2019ir \u2014 bird"), L("\u0638", "Dhaa", "\u1E93", "\u0638\u064E\u0628\u0652\u064A", "zaby \u2014 gazelle"), L("\u0639", "Ayn", "\u2018", "\u0639\u0650\u0646\u064E\u0628", "\u2018inab \u2014 grapes")] },
    { id: "sea", name: "Sea Voyage", glyph: "\u26F5", theme: "Deep sounds", letters: [L("\u063A", "Ghayn", "gh", "\u063A\u064E\u064A\u0652\u0645", "ghaym \u2014 cloud"), L("\u0641", "Fa", "f", "\u0641\u0650\u064A\u0644", "fil \u2014 elephant"), L("\u0642", "Qaf", "q", "\u0642\u064E\u0645\u064E\u0631", "qamar \u2014 moon")] },
    { id: "forest", name: "Forest Friends", glyph: "\u2663", theme: "Joining letters", letters: [L("\u0643", "Kaf", "k", "\u0643\u0650\u062A\u064E\u0627\u0628", "kitab \u2014 book"), L("\u0644", "Lam", "l", "\u0644\u064E\u064A\u0652\u0645\u064F\u0648\u0646", "laymun \u2014 lemon"), L("\u0645", "Mim", "m", "\u0645\u064E\u0627\u0621", "ma\u2019 \u2014 water")] },
    { id: "sky", name: "Sky Kingdom", glyph: "\u2601", theme: "Last letters", letters: [L("\u0646", "Nun", "n", "\u0646\u064E\u062C\u0652\u0645", "najm \u2014 star"), L("\u0647", "Ha", "h", "\u0647\u0650\u0644\u064E\u0627\u0644", "hilal \u2014 crescent"), L("\u0648", "Waw", "w", "\u0648\u064E\u0631\u0652\u062F\u064E\u0629", "warda \u2014 rose")] },
    { id: "palace", name: "Palace of Words", glyph: "\u265C", theme: "Reading words", letters: [L("\u064A", "Ya", "y", "\u064A\u064E\u062F", "yad \u2014 hand"), L("\u0628\u0650\u0633\u0652\u0645\u0650", "Bismi", "bismi", "\u0628\u0650\u0633\u0652\u0645\u0650 \u0671\u0644\u0644\u064E\u0651\u0647\u0650", "in the name of Allah"), L("\u0671\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F", "Alhamdu", "alhamdu", "\u0671\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650", "all praise is for Allah")] }
  ], KIDS_XP_PER_LESSON = 30;

  // src/data/video4Logic.ts
  var video4Logic_exports = {};
  __export(video4Logic_exports, {
    ATHKAR_CATEGORIES: () => ATHKAR_CATEGORIES,
    AWRAD_LICENCE_NOTE: () => AWRAD_LICENCE_NOTE,
    AWRAD_SECTIONS: () => AWRAD_SECTIONS,
    DAILY_REMINDER_OPTIONS: () => DAILY_REMINDER_OPTIONS,
    EXPLORE_V4: () => EXPLORE_V4,
    HISN_CATEGORIES: () => HISN_CATEGORIES,
    HISN_LICENCE_NOTE: () => HISN_LICENCE_NOTE,
    KAABA: () => KAABA,
    MISBAHA_SHARE_OPTIONS: () => MISBAHA_SHARE_OPTIONS,
    SAMPLE_NEARBY_COUNT: () => SAMPLE_NEARBY_COUNT,
    SMART_REMINDER_PRIVACY: () => SMART_REMINDER_PRIVACY,
    TOTAL_PAGES4: () => TOTAL_PAGES4,
    applyReadUpTo: () => applyReadUpTo,
    athkarCategory: () => athkarCategory,
    athkarShareText: () => athkarShareText,
    clampPage: () => clampPage,
    compassPoint: () => compassPoint,
    dailyWirdList: () => dailyWirdList,
    dayKey4: () => dayKey4,
    dayRecords: () => dayRecords,
    distanceToKaabaKm: () => distanceToKaabaKm,
    fold4: () => fold4,
    khatmahPct: () => khatmahPct,
    khatmahPerDay: () => khatmahPerDay,
    markWirdDonePage: () => markWirdDonePage,
    misbahaShareFor: () => misbahaShareFor,
    misbahaShareText: () => misbahaShareText,
    moreInsights: () => moreInsights,
    mosqueDirectionsNote: () => mosqueDirectionsNote,
    periodStats: () => periodStats,
    preferredTimeLabel: () => preferredTimeLabel,
    qiblaBearing4: () => qiblaBearing4,
    readUpToOptions: () => readUpToOptions,
    readerProgress: () => readerProgress,
    readerTap: () => readerTap,
    reminderLabel: () => reminderLabel,
    sampleCountLabel: () => sampleCountLabel,
    sampleMosquePins: () => sampleMosquePins,
    searchHisn: () => searchHisn,
    smartReminderSuggestion: () => smartReminderSuggestion
  });
  var ATHKAR_CATEGORIES = [
    { id: "morning", title: "Morning Athkar", ar: "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062D", when: "After Fajr", glyph: "\u2600", fullCount: 24 },
    { id: "evening", title: "Evening Athkar", ar: "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0645\u0633\u0627\u0621", when: "After Asr", glyph: "\u263E", fullCount: 22 },
    { id: "sleep", title: "Sleep Athkar", ar: "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0646\u0648\u0645", when: "Before sleeping", glyph: "\u2726", fullCount: 15 },
    { id: "after-salah", title: "After Salah", ar: "\u0623\u0630\u0643\u0627\u0631 \u0628\u0639\u062F \u0627\u0644\u0635\u0644\u0627\u0629", when: "After each prayer", glyph: "\u25C9", fullCount: 15 },
    { id: "awrad", title: "Daily Awrad", ar: "\u0627\u0644\u0623\u0648\u0631\u0627\u062F \u0627\u0644\u064A\u0648\u0645\u064A\u0629", when: "Any time", glyph: "\u274B", fullCount: null },
    { id: "favorites", title: "Favorites", ar: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629", when: "Your starred athkar", glyph: "\u2605", fullCount: 0 }
  ], athkarCategory = (id) => ATHKAR_CATEGORIES.find((c) => c.id === id) ?? ATHKAR_CATEGORIES[0], sampleCountLabel = (sample, full) => full && full > sample ? `${sample} of ${full} sample` : `${sample} sample`, DAILY_REMINDER_OPTIONS = [
    { id: "after-fajr", label: "After Fajr", detail: "Morning athkar when they are due" },
    { id: "morning", label: "Morning", detail: "A gentle start to the day" },
    { id: "after-asr", label: "After Asr", detail: "Evening athkar when they are due" },
    { id: "evening", label: "Evening", detail: "Close the day with remembrance" },
    { id: "before-sleep", label: "Before sleep", detail: "Sleep athkar at bedtime" },
    { id: "off", label: "Off", detail: "No daily athkar reminder" }
  ], reminderLabel = (id) => DAILY_REMINDER_OPTIONS.find((o) => o.id === id)?.label ?? "After Fajr", HISN_LICENCE_NOTE = "Title only \u2014 the chapter text is licence-pending. No substitute dua is shown under this chapter.", HISN_TITLES = [
    "When waking up",
    "When wearing a garment",
    "When wearing a new garment",
    "For the one who wears a new garment",
    "Before undressing",
    "Before entering the toilet",
    "After leaving the toilet",
    "Before wudu",
    "After wudu",
    "When leaving the home",
    "When entering the home",
    "Going to the mosque",
    "Entering the mosque",
    "Leaving the mosque",
    "Hearing the adhan",
    "After the adhan",
    "Opening dua of the prayer",
    "Bowing in prayer",
    "Rising from bowing",
    "Prostrating in prayer",
    "Between the two prostrations",
    "Prostration of recitation",
    "The tashahhud",
    "Blessings on the Prophet \uFDFA in prayer",
    "After the tashahhud, before salam",
    "After the salam",
    "Istikhara \u2014 seeking guidance",
    "Morning remembrance",
    "Evening remembrance",
    "Before sleeping",
    "Turning over at night",
    "Alarm or fear during sleep",
    "Seeing a good dream",
    "Seeing a bad dream",
    "Qunut in witr",
    "After the witr prayer",
    "For anxiety and sorrow",
    "For distress",
    "Meeting an enemy or authority",
    "Fear of an unjust ruler",
    "Against an enemy",
    "Fear of shirk",
    "When something displeases you",
    "For debt",
    "In prayer and recitation against whispers",
    "When a matter becomes difficult",
    "For forgiveness of sins",
    "When struck by a calamity",
    "Condolence",
    "Placing the deceased in the grave",
    "After burying the deceased",
    "Visiting the graveyard",
    "When the wind blows",
    "Hearing thunder",
    "Seeking rain",
    "When it rains",
    "After rain",
    "Seeing the crescent moon",
    "Breaking the fast",
    "Before eating",
    "After eating",
    "For the host who served food",
    "Seeing the first fruit of the season",
    "When sneezing",
    "For the disbeliever who sneezes and praises Allah",
    "For a newly married couple",
    "Before marital relations",
    "When angry",
    "Seeing someone afflicted",
    "In a gathering",
    "Expiation of a gathering",
    "For the one who says \u201CMay Allah forgive you\u201D",
    "For the one who does you a favour",
    "Protection from the Dajjal",
    "For the one who says \u201CI love you for Allah\u201D",
    "For the one who offers you wealth",
    "For the one who lends you money",
    "Fear of falling into shirk unknowingly",
    "For the one who says \u201CMay Allah bless you\u201D",
    "Disliking omens",
    "Mounting a vehicle or animal",
    "When travelling",
    "Entering a town or city",
    "Entering the market",
    "When the mount stumbles",
    "For the traveller returning",
    "For the resident bidding the traveller farewell",
    "Glorifying Allah on a journey",
    "The traveller as dawn approaches",
    "Stopping at a place on a journey",
    "Returning from a journey",
    "Good or bad news",
    "Sending blessings on the Prophet \uFDFA",
    "Spreading salam",
    "Returning salam to a non-Muslim",
    "Hearing a rooster crow or donkey bray",
    "Hearing dogs bark at night",
    "For the one you have insulted",
    "Praising a fellow Muslim",
    "When a Muslim praises you",
    "The talbiyah of Hajj and Umrah",
    "At the Black Stone",
    "Between the Yemeni corner and the Black Stone",
    "At Safa and Marwah",
    "On the Day of Arafah",
    "At the sacred monument",
    "Throwing the pebbles at the Jamarat",
    "When amazed or delighted",
    "When receiving good news",
    "Feeling pain in the body",
    "Fear of harming something with the eye",
    "When frightened",
    "Slaughtering an animal",
    "Repelling the devil\u2019s whispers"
  ], HISN_CATEGORIES = HISN_TITLES.map((title, i) => ({
    id: `hisn-${i + 1}`,
    n: i + 1,
    title,
    licencePending: !0
  })), fold4 = (s) => s.toLowerCase().replace(/[ً-ٰٟۖ-ۭ]/g, "").replace(/[إأآ]/g, "\u0627").replace(/ة/g, "\u0647").replace(/ى/g, "\u064A").trim();
  function searchHisn(query) {
    let q = fold4(query);
    return q ? HISN_CATEGORIES.filter((c) => fold4(c.title).includes(q) || String(c.n) === q) : HISN_CATEGORIES;
  }
  var AWRAD_LICENCE_NOTE = "Section title only \u2014 the awrad text is licence-pending. No substitute dua is shown in this section.", AWRAD_SECTIONS = [
    { id: "awrad-1", n: 1, title: "Opening & praise", ar: "\u0627\u0644\u0627\u0641\u062A\u062A\u0627\u062D \u0648\u0627\u0644\u062D\u0645\u062F", detail: "Begin with gratitude and praise", licencePending: !0 },
    { id: "awrad-2", n: 2, title: "Seeking forgiveness", ar: "\u0627\u0644\u0627\u0633\u062A\u063A\u0641\u0627\u0631", detail: "Istighfar and turning back", licencePending: !0 },
    { id: "awrad-3", n: 3, title: "Blessings on the Prophet \uFDFA", ar: "\u0627\u0644\u0635\u0644\u0627\u0629 \u0639\u0644\u0649 \u0627\u0644\u0646\u0628\u064A \uFDFA", detail: "Salawat through the day", licencePending: !0 },
    { id: "awrad-4", n: 4, title: "Protection & refuge", ar: "\u0627\u0644\u062D\u0641\u0638 \u0648\u0627\u0644\u0627\u0633\u062A\u0639\u0627\u0630\u0629", detail: "Refuge from every harm", licencePending: !0 },
    { id: "awrad-5", n: 5, title: "Provision & gratitude", ar: "\u0627\u0644\u0631\u0632\u0642 \u0648\u0627\u0644\u0634\u0643\u0631", detail: "Asking, thanking, trusting", licencePending: !0 },
    { id: "awrad-6", n: 6, title: "Family & community", ar: "\u0627\u0644\u0623\u0647\u0644 \u0648\u0627\u0644\u0645\u062C\u062A\u0645\u0639", detail: "Duas for loved ones and the ummah", licencePending: !0 },
    { id: "awrad-7", n: 7, title: "Closing & trust", ar: "\u0627\u0644\u062E\u062A\u0627\u0645 \u0648\u0627\u0644\u062A\u0648\u0643\u0644", detail: "Hand the day back to Allah", licencePending: !0 }
  ];
  function readerProgress(items, index, counted) {
    let total = items.reduce((a, x) => a + Math.max(1, x.count), 0), before = items.slice(0, index).reduce((a, x) => a + Math.max(1, x.count), 0), done = Math.min(total, before + Math.max(0, counted));
    return {
      total,
      done,
      pct: total ? done / total * 100 : 0,
      remaining: Math.max(0, total - done)
    };
  }
  function readerTap(items, index, counted) {
    let item = items[index];
    if (!item) return { index, counted, finished: !0 };
    let n = counted + 1;
    return n < Math.max(1, item.count) ? { index, counted: n, finished: !1 } : index >= items.length - 1 ? { index, counted: Math.max(1, item.count), finished: !0 } : { index: index + 1, counted: 0, finished: !1 };
  }
  var athkarShareText = (title, item) => `${item.ar}
${item.tr}
\u2014 ${title} \xB7 Source: ${item.src}
Shared from Quran Tayiba`, TOTAL_PAGES4 = 604, clampPage = (p) => Math.min(TOTAL_PAGES4, Math.max(1, Math.round(p) || 1)), khatmahPct = (currentPage) => Math.min(100, Math.max(0, (clampPage(currentPage) - 1) / TOTAL_PAGES4 * 100)), khatmahPerDay = (days) => Math.max(1, Math.ceil(TOTAL_PAGES4 / Math.max(1, days)));
  function readUpToOptions(currentPage, span = 60) {
    let from = clampPage(currentPage), to = Math.min(TOTAL_PAGES4, from + span);
    return Array.from({ length: to - from + 1 }, (_, i) => from + i);
  }
  var applyReadUpTo = (currentPage, readUpTo) => Math.max(clampPage(currentPage), clampPage(readUpTo)), markWirdDonePage = (currentPage, wirdTo) => Math.min(TOTAL_PAGES4, Math.max(clampPage(currentPage), clampPage(wirdTo) + (wirdTo >= TOTAL_PAGES4 ? 0 : 1))), addDaysKey4 = (key, days) => {
    let d = /* @__PURE__ */ new Date(`${key}T12:00:00Z`);
    return d.setUTCDate(d.getUTCDate() + days), d.toISOString().slice(0, 10);
  }, dayKey4 = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function dailyWirdList(k, todayKey = dayKey4(/* @__PURE__ */ new Date())) {
    let per = khatmahPerDay(k.days), startKey = String(k.createdAt || "").slice(0, 10) || todayKey, out = [], currentAssigned = !1;
    for (let i = 1; i <= k.days; i++) {
      let from = k.startPage + (i - 1) * per;
      if (from > TOTAL_PAGES4) break;
      let to = Math.min(TOTAL_PAGES4, from + per - 1), dateKey = addDaysKey4(startKey, i - 1), state;
      to < k.currentPage ? state = "done" : currentAssigned ? state = "upcoming" : (state = "current", currentAssigned = !0), out.push({
        n: i,
        dateKey,
        from,
        to,
        state,
        isToday: dateKey === todayKey,
        canMarkPrevious: state !== "done" && dateKey < todayKey
      });
    }
    return out;
  }
  var KAABA = { lat: 21.4225, lon: 39.8262 }, rad = (d) => d * Math.PI / 180;
  function qiblaBearing4(lat, lon) {
    let dLon = rad(KAABA.lon - lon), y = Math.sin(dLon), x = Math.cos(rad(lat)) * Math.tan(rad(KAABA.lat)) - Math.sin(rad(lat)) * Math.cos(dLon);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }
  function distanceToKaabaKm(lat, lon) {
    let dLat = rad(KAABA.lat - lat), dLon = rad(KAABA.lon - lon), a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat)) * Math.cos(rad(KAABA.lat)) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
  function compassPoint(bearing) {
    return [
      "north",
      "north-northeast",
      "northeast",
      "east-northeast",
      "east",
      "east-southeast",
      "southeast",
      "south-southeast",
      "south",
      "south-southwest",
      "southwest",
      "west-southwest",
      "west",
      "west-northwest",
      "northwest",
      "north-northwest"
    ][Math.round((bearing % 360 + 360) % 360 / 22.5) % 16];
  }
  var SAMPLE_NEARBY_COUNT = 200;
  function sampleMosquePins(shown = 24) {
    return Array.from({ length: shown }, (_, i) => {
      let angle = i * 137.5 % 360, radius = 8 + i * 29 % 38;
      return {
        id: `sample-mosque-${i + 1}`,
        name: `Sample Mosque ${i + 1}`,
        x: Math.min(94, Math.max(6, 50 + radius * Math.cos(rad(angle)))),
        y: Math.min(90, Math.max(10, 50 + radius * 0.82 * Math.sin(rad(angle)))),
        distKm: Math.round((0.4 + i * 37 % 90 / 10) * 10) / 10,
        bearing: Math.round(angle),
        sample: !0
      };
    });
  }
  var mosqueDirectionsNote = (name) => `Sample directions to ${name}: head towards the pin on the preview map. Live routing opens in the native app \u2014 this sample map makes no live claim.`;
  function dayRecords(readingLog, dailyCounts, days, todayKey = dayKey4(/* @__PURE__ */ new Date())) {
    return Array.from({ length: days }, (_, i) => {
      let dateKey = addDaysKey4(todayKey, i - (days - 1));
      return {
        dateKey,
        reading: readingLog?.[dateKey]?.length ?? 0,
        athkar: dailyCounts?.[dateKey]?.athkar ?? 0,
        misbaha: dailyCounts?.[dateKey]?.misbaha ?? 0
      };
    });
  }
  function periodStats(readingLog, dailyCounts, period, todayKey = dayKey4(/* @__PURE__ */ new Date())) {
    let sum = (rows) => ({
      reading: rows.reduce((a, r) => a + r.reading, 0),
      athkar: rows.reduce((a, r) => a + r.athkar, 0),
      misbaha: rows.reduce((a, r) => a + r.misbaha, 0)
    }), buckets = [];
    if (period === "week")
      buckets = dayRecords(readingLog, dailyCounts, 7, todayKey).map((r) => ({
        label: (/* @__PURE__ */ new Date(`${r.dateKey}T12:00:00Z`)).toLocaleDateString("en-GB", { weekday: "narrow", timeZone: "UTC" }),
        ...sum([r])
      }));
    else if (period === "month") {
      let rows = dayRecords(readingLog, dailyCounts, 30, todayKey);
      buckets = Array.from({ length: 6 }, (_, i) => ({
        label: `W${i + 1}`,
        ...sum(rows.slice(i * 5, i * 5 + 5))
      }));
    } else {
      let rows = dayRecords(readingLog, dailyCounts, 365, todayKey), byMonth = /* @__PURE__ */ new Map();
      for (let r of rows) {
        let key = r.dateKey.slice(0, 7);
        byMonth.set(key, [...byMonth.get(key) ?? [], r]);
      }
      buckets = [...byMonth.entries()].slice(-12).map(([key, rs]) => ({
        label: (/* @__PURE__ */ new Date(`${key}-15T12:00:00Z`)).toLocaleDateString("en-GB", { month: "narrow", timeZone: "UTC" }),
        ...sum(rs)
      }));
    }
    let totals = sum(buckets.map((b) => ({ dateKey: "", ...b }))), activeDays = period === "year" ? dayRecords(readingLog, dailyCounts, 365, todayKey).filter((r) => r.reading + r.athkar + r.misbaha > 0).length : dayRecords(readingLog, dailyCounts, period === "week" ? 7 : 30, todayKey).filter((r) => r.reading + r.athkar + r.misbaha > 0).length;
    return {
      buckets,
      totals,
      activeDays,
      anyRecorded: totals.reading + totals.athkar + totals.misbaha > 0
    };
  }
  function preferredTimeLabel(hours) {
    if (!hours.length) return "Not enough sessions yet";
    let scored = [
      { label: "Early morning (Fajr\u2013sunrise)", test: (h) => h >= 4 && h < 7 },
      { label: "Morning", test: (h) => h >= 7 && h < 12 },
      { label: "Afternoon", test: (h) => h >= 12 && h < 17 },
      { label: "Evening (Maghrib\u2013Isha)", test: (h) => h >= 17 && h < 21 },
      { label: "Night", test: (h) => h >= 21 || h < 4 }
    ].map((b) => ({ ...b, n: hours.filter(b.test).length })).sort((a, b) => b.n - a.n);
    return scored[0].n ? scored[0].label : "Not enough sessions yet";
  }
  function moreInsights(readingLog, dailyCounts, sessionHours = [], todayKey = dayKey4(/* @__PURE__ */ new Date())) {
    let last14 = dayRecords(readingLog, dailyCounts, 14, todayKey), totalOf = (r) => r.reading + r.athkar + r.misbaha, shine = last14.reduce((best, r) => totalOf(r) > totalOf(best) ? r : best, last14[0]), active = last14.filter((r) => totalOf(r) > 0).length, thisWeek = last14.slice(7).reduce((a, r) => a + totalOf(r), 0), priorWeek = last14.slice(0, 7).reduce((a, r) => a + totalOf(r), 0), trendPct = priorWeek === 0 ? thisWeek > 0 ? 100 : 0 : Math.round((thisWeek - priorWeek) / priorWeek * 100), week = periodStats(readingLog, dailyCounts, "week", todayKey);
    return {
      last14,
      shineDay: totalOf(shine) > 0 ? shine : null,
      consistencyPct: Math.round(active / 14 * 100),
      activeDays14: active,
      trendPct,
      thisWeek,
      priorWeek,
      preferredTime: preferredTimeLabel(sessionHours),
      weeklyReport: week.anyRecorded ? `This week: ${week.totals.reading} pages read, ${week.totals.athkar} athkar counts, ${week.totals.misbaha} misbaha counts across ${week.activeDays} active day${week.activeDays === 1 ? "" : "s"}. Described, never scored.` : "No activity recorded this week yet \u2014 your weekly report will describe reading, athkar and misbaha here, from this device only."
    };
  }
  var SMART_REMINDER_PRIVACY = "Smart Reminder learns only on this device, from your own counts. Nothing is uploaded, shared or used for advertising \u2014 turn it off any time and the suggestion is forgotten.";
  function smartReminderSuggestion(insights, enabled) {
    if (!enabled) return "Smart Reminder is off.";
    if (insights.activeDays14 === 0)
      return "A gentle daily reminder after Fajr \u2014 adjust any time.";
    let when = insights.preferredTime === "Not enough sessions yet" ? "after Fajr" : `in your usual time (${insights.preferredTime.toLowerCase()})`;
    return insights.trendPct < 0 ? `A softer nudge ${when} \u2014 missed days extend, never escalate.` : `Keep the reminder ${when} \u2014 it matches your rhythm.`;
  }
  var EXPLORE_V4 = [
    { glyph: "\u2600", label: "Morning Athkar", detail: "24 phrases", route: "AthkarCounter", params: { id: "morning" } },
    { glyph: "\u263E", label: "Evening Athkar", detail: "22 phrases", route: "AthkarCounter", params: { id: "evening" } },
    { glyph: "\u2726", label: "Sleep Athkar", detail: "15 phrases", route: "AthkarCounter", params: { id: "sleep" } },
    { glyph: "\u25C9", label: "After Salah", detail: "15 phrases", route: "AthkarCounter", params: { id: "after-salah" } },
    { glyph: "\u274B", label: "Daily Awrad", detail: "7 sections \xB7 text licence pending", route: "AthkarCounter", params: { id: "awrad-book" } },
    { glyph: "\u2605", label: "Favorites", detail: "Your starred athkar", route: "AthkarCounter", params: { id: "favorites" } },
    { glyph: "\u25A4", label: "Hisn al-Muslim", detail: `${HISN_CATEGORIES.length} categories`, route: "Athkar" },
    { glyph: "\u2630", label: "Khatmah", detail: "Wird \xB7 % \xB7 resume", route: "Khatmah" },
    { glyph: "\u27A4", label: "Qibla & Mosques", detail: "Map \xB7 bearing \xB7 sample pins", route: "QiblaMosques" },
    { glyph: "\u2316", label: "Map Picker", detail: "Mosques \xB7 schools \xB7 halal \xB7 shops", route: "MapPicker" },
    { glyph: "\u25A6", label: "Statistics", detail: "Week \xB7 month \xB7 year", route: "Stats" },
    { glyph: "\u25C9", label: "Misbaha", detail: "Beads \xB7 tap anywhere", route: "Misbaha" },
    { glyph: "\u265B", label: "Competition", detail: "Simulated sample", route: "Misbaha", door: "competition" },
    { glyph: "\u25CE", label: "Progress", detail: "Levels \xB7 75 badges", route: "ProgressLevels" },
    { glyph: "\u2600", label: "Today's wird", detail: "Portion & athkar", route: "Misbaha", door: "wird" },
    { glyph: "\u270E", label: "Custom tasbehas", detail: "Your phrases", route: "Misbaha", door: "custom" },
    { glyph: "\u2726", label: "99 Names", detail: "Grid \xB7 meanings", route: "Names" },
    { glyph: "\u263E", label: "Islamic Calendar", detail: "Events \xB7 white days", route: "Hijri" },
    { glyph: "\u2727", label: "Zakat", detail: "Simple & advanced", route: "Zakat" },
    { glyph: "\u262A", label: "Ramadan", detail: "Make-up tracker", route: "Ramadan" },
    { glyph: "\u0627", label: "Qaida Nooraniyah", detail: "17 lessons", route: "Qaida" },
    { glyph: "\u2740", label: "Quran Kids", detail: "10 worlds", route: "Qaida", door: "kids" }
  ], misbahaShareText = (dhikrName) => `MashaAllah \u2014 I completed my daily dhikr${dhikrName ? ` (${dhikrName})` : ""} today with Quran Tayiba. May Allah accept it from us all.`, MISBAHA_SHARE_OPTIONS = [
    {
      id: "encouragement",
      label: "Share encouragement",
      detail: "Generic message \u2014 no counts, no contacts"
    },
    {
      id: "invite",
      label: "Invite to remember together",
      detail: "A kind invitation, sent by you"
    },
    { id: "not-now", label: "Not now", detail: "Keep it between you and Allah" }
  ], misbahaShareFor = (optionId, dhikrName) => optionId === "invite" ? "Assalamu alaikum \u2014 join me in a little daily dhikr with Quran Tayiba. May Allah bless your remembrance." : misbahaShareText(dhikrName);

  // src/data/video5Logic.ts
  var video5Logic_exports = {};
  __export(video5Logic_exports, {
    OSM_ATTRIBUTION: () => OSM_ATTRIBUTION,
    PLACE_CATEGORIES: () => PLACE_CATEGORIES,
    PLACE_SORTS: () => PLACE_SORTS,
    SAMPLE_PLACES: () => SAMPLE_PLACES,
    SAMPLE_PLACE_NOTE: () => SAMPLE_PLACE_NOTE,
    categoryCounts: () => categoryCounts,
    formatDist: () => formatDist,
    nearbyCount: () => nearbyCount,
    pickerList: () => pickerList,
    placeDirectionsNote: () => placeDirectionsNote,
    placeShareText: () => placeShareText,
    placesInArea: () => placesInArea,
    sortPlaces: () => sortPlaces,
    starsLabel: () => starsLabel
  });
  var OSM_ATTRIBUTION = "Map data \xA9 OpenStreetMap contributors (ODbL) \u2014 preview shows a sample placeholder map, not live tiles.", SAMPLE_PLACE_NOTE = "Sample place \u2014 name, rating, reviews, hours, address and phone are illustrative only, not live data.", PLACE_CATEGORIES = [
    { id: "mosques", label: "Mosques", glyph: "\u263E" },
    { id: "schools", label: "Islamic Schools", glyph: "\u25A4" },
    { id: "halal", label: "Halal", glyph: "\u2661" },
    { id: "shops", label: "Shops", glyph: "\u25A3" }
  ], P = (id, name, category, x, y, distKm, bearing, rating, reviews, openNow, hoursLabel, address) => ({
    id,
    name,
    category,
    x,
    y,
    distKm,
    bearing,
    rating,
    reviews,
    openNow,
    hoursLabel,
    address,
    phone: "+971 4 000 0000 (sample)",
    sample: !0
  }), SAMPLE_PLACES = [
    P("m1", "Sample Mosque \u2014 Riverside", "mosques", 30, 38, 0.6, 285, 4.9, 412, !0, "Open for prayers \xB7 sample hours", "Sample Street 1, near the river (sample address)"),
    P("m2", "Sample Mosque \u2014 Old Town", "mosques", 62, 55, 1.4, 240, 4.8, 268, !0, "Open for prayers \xB7 sample hours", "Sample Lane 4, Old Town (sample address)"),
    P("m3", "Sample Mosque \u2014 Garden District", "mosques", 45, 70, 2.4, 200, 4.7, 191, !1, "Opens at Fajr \xB7 sample hours", "Sample Road 9, Garden District (sample address)"),
    P("m4", "Sample Mosque \u2014 Harbour", "mosques", 74, 30, 3.8, 315, 4.6, 97, !0, "Open for prayers \xB7 sample hours", "Sample Quay 2, Harbour (sample address)"),
    P("m5", "Sample Mosque \u2014 University", "mosques", 20, 62, 4.6, 160, 4.5, 64, !0, "Open for prayers \xB7 sample hours", "Sample Campus Gate, University (sample address)"),
    P("s1", "Sample Islamic School \u2014 Noor", "schools", 38, 26, 1.1, 300, 4.8, 156, !0, "Open now \xB7 sample hours 7:30\u201315:30", "Sample Avenue 12 (sample address)"),
    P("s2", "Sample Islamic School \u2014 Safa", "schools", 68, 44, 2.9, 230, 4.6, 88, !1, "Closed \xB7 sample hours 7:30\u201315:30", "Sample Street 7, Safa (sample address)"),
    P("s3", "Sample Quran School \u2014 Weekend", "schools", 52, 80, 5.2, 180, 4.9, 203, !1, "Weekends \xB7 sample hours 9:00\u201313:00", "Sample Hall 3 (sample address)"),
    P("h1", "Sample Halal Kitchen", "halal", 42, 48, 0.4, 265, 4.7, 521, !0, "Open now \xB7 sample hours 11:00\u201323:00", "Sample Food Street 5 (sample address)"),
    P("h2", "Sample Halal Grill House", "halal", 78, 64, 1.9, 215, 4.5, 340, !0, "Open now \xB7 sample hours 12:00\u201300:00", "Sample Market Row 8 (sample address)"),
    P("h3", "Sample Halal Bakery & Caf\xE9", "halal", 24, 22, 3.1, 330, 4.8, 276, !1, "Opens 7:00 \xB7 sample hours", "Sample Corner 2 (sample address)"),
    P("h4", "Sample Halal Butcher", "halal", 58, 18, 4, 20, 4.4, 119, !0, "Open now \xB7 sample hours 8:00\u201322:00", "Sample Souk Unit 14 (sample address)"),
    P("sh1", "Sample Islamic Bookshop", "shops", 48, 34, 0.9, 290, 4.9, 187, !0, "Open now \xB7 sample hours 9:00\u201321:00", "Sample Arcade 6 (sample address)"),
    P("sh2", "Sample Prayer Essentials Shop", "shops", 70, 78, 2.2, 190, 4.6, 92, !0, "Open now \xB7 sample hours 10:00\u201322:00", "Sample Mall Level 1 (sample address)"),
    P("sh3", "Sample Modest Clothing Store", "shops", 16, 44, 3.5, 250, 4.7, 143, !1, "Opens 10:00 \xB7 sample hours", "Sample Boutique Row 3 (sample address)"),
    P("sh4", "Sample Dates & Gifts Shop", "shops", 84, 46, 5.8, 140, 4.8, 231, !0, "Open now \xB7 sample hours 9:00\u201323:00", "Sample Souk Unit 21 (sample address)")
  ];
  function placesInArea(places, category, radiusKm) {
    return places.filter((p) => (category === "all" || p.category === category) && p.distKm <= radiusKm);
  }
  var nearbyCount = (places, category, radiusKm) => placesInArea(places, category, radiusKm).length, PLACE_SORTS = [
    { id: "closest", label: "Closest" },
    { id: "rating", label: "Highest rating" },
    { id: "name", label: "Name" }
  ];
  function sortPlaces(places, sort) {
    let byDistThenName = (a, b) => a.distKm - b.distKm || a.name.localeCompare(b.name);
    return [...places].sort((a, b) => sort === "rating" ? b.rating - a.rating || b.reviews - a.reviews || byDistThenName(a, b) : sort === "name" && a.name.localeCompare(b.name) || byDistThenName(a, b));
  }
  function pickerList(category, radiusKm, sort, places = SAMPLE_PLACES) {
    return sortPlaces(placesInArea(places, category, radiusKm), sort);
  }
  var categoryCounts = (radiusKm, places = SAMPLE_PLACES) => Object.fromEntries(PLACE_CATEGORIES.map((c) => [
    c.id,
    nearbyCount(places, c.id, radiusKm)
  ])), formatDist = (km) => km < 1 ? `${Math.round(km * 1e3)} m` : `${km.toFixed(1)} km`, starsLabel = (rating) => {
    let full = Math.round(Math.min(5, Math.max(0, rating)));
    return "\u2605".repeat(full) + "\u2606".repeat(5 - full);
  }, placeShareText = (p) => `${p.name} \u2014 ${formatDist(p.distKm)} away \xB7 ${p.address}
(Sample place shared from Quran Tayiba preview)`, placeDirectionsNote = (p) => `Sample directions to ${p.name}: ${formatDist(p.distKm)} at ${Math.round(p.bearing)}\xB0 from here. Live routing opens in the native app \u2014 this sample map makes no live claim.`;

  // src/data/video6Logic.ts
  var video6Logic_exports = {};
  __export(video6Logic_exports, {
    ADHAN_SOUNDS: () => ADHAN_SOUNDS,
    ASR_METHODS: () => ASR_METHODS,
    COLOR_SCHEMES: () => COLOR_SCHEMES,
    DARK_MODES: () => DARK_MODES,
    LANGUAGES18: () => LANGUAGES18,
    PAGE_COLORS: () => PAGE_COLORS,
    PRAYERS: () => PRAYERS,
    PRAYER_METHODS: () => PRAYER_METHODS,
    PREMIUM_FEATURES: () => PREMIUM_FEATURES,
    READING_LAYOUTS: () => READING_LAYOUTS,
    SACRED_FREE: () => SACRED_FREE,
    SETTINGS_INDEX: () => SETTINGS_INDEX,
    clampOffset: () => clampOffset,
    searchLanguages: () => searchLanguages,
    searchSettings: () => searchSettings,
    storageLabel: () => storageLabel
  });
  var COLOR_SCHEMES = [
    { id: "beige", label: "Beige", color: "#E8DCC3" },
    { id: "grey", label: "Grey", color: "#D9D9DE" },
    { id: "green", label: "Green", color: "#1E7A4C" },
    { id: "turquoise", label: "Turquoise", color: "#159A9C" },
    { id: "red", label: "Red", color: "#B33A3A" },
    { id: "blue", label: "Blue", color: "#2B5EA7" },
    { id: "purple", label: "Purple", color: "#6C4AB6" }
  ], DARK_MODES = ["Off", "Auto by device", "Auto at sunset", "Always dark"], READING_LAYOUTS = ["Pages", "Vertical", "Vertical with translation"], PAGE_COLORS = [
    { id: "cream", label: "Cream", color: "#FDF6E0" },
    { id: "white", label: "White", color: "#FFFFFF" },
    { id: "sand", label: "Sand", color: "#F7ECD2" },
    { id: "grey", label: "Grey", color: "#EFEFEF" },
    { id: "night", label: "Night", color: "#1A1A14" }
  ], LANGUAGES18 = ["\u0627\u0644\u0639\u0631\u0628\u064A\u0629", "English", "Indonesia", "\u0939\u093F\u0928\u094D\u0926\u0940", "\u0627\u0631\u062F\u0648", "T\xFCrk\xE7e", "Shqip", "Fran\xE7ais", "Deutsch", "Az\u0259rbaycanca", "\u09AC\u09BE\u0982\u09B2\u09BE", "\u06A9\u0648\u0631\u062F\u06CC", "\u7B80\u4F53\u4E2D\u6587", "Pulaar", "Espa\xF1ol", "\u0420\u0443\u0441\u0441\u043A\u0438\u0439", "Portugu\xEAs", "Bahasa Melayu"], searchLanguages = (q) => LANGUAGES18.filter((l) => !q.trim() || l.toLowerCase().includes(q.trim().toLowerCase())), PRAYER_METHODS = [
    { id: "uae", label: "UAE", fajr: 18.2, isha: 18.2 },
    { id: "mwl", label: "Muslim World League", fajr: 18, isha: 17 },
    { id: "ummalqura", label: "Umm al-Qura", fajr: 18.5, isha: 90 },
    { id: "egypt", label: "Egyptian", fajr: 19.5, isha: 17.5 },
    { id: "karachi", label: "Karachi", fajr: 18, isha: 18 },
    { id: "isna", label: "ISNA", fajr: 15, isha: 15 },
    { id: "custom", label: "Custom angles", fajr: 18, isha: 18 }
  ], ASR_METHODS = ["Standard (Shafi\u2018i)", "Hanafi"], PRAYERS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"], ADHAN_SOUNDS = ["Default adhan", "Gentle tone", "Silent"], clampOffset = (n) => Math.max(-30, Math.min(30, Math.round(n || 0))), SETTINGS_INDEX = [
    ["Appearance", "Appearance"],
    ["Reading", "ReadingSettings"],
    ["Audio & downloads", "AudioSettings"],
    ["Notifications", "NotificationsSettings"],
    ["Language", "LanguageSettings"],
    ["Prayer settings", "PrayerSettings"],
    ["Location", "LocationSettings"],
    ["About & Premium", "AboutPremium"],
    ["Contact", "Contact"],
    ["Credits", "Credits"],
    ["Progress Levels", "ProgressLevels"],
    ["Statistics", "Stats"]
  ], searchSettings = (q) => SETTINGS_INDEX.filter(([l]) => !q.trim() || l.toLowerCase().includes(q.trim().toLowerCase())), PREMIUM_FEATURES = ["Extra design packs", "Offline audio packs", "Advanced statistics", "Priority support"], SACRED_FREE = "Quran, athkar, prayer times, hadith and duas are free forever \u2014 never locked behind Premium.", storageLabel = (mb) => mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${Math.round(mb)} MB`;

  // src/data/batchLogic.ts
  var batchLogic_exports = {};
  __export(batchLogic_exports, {
    NOTIFICATION_KINDS: () => NOTIFICATION_KINDS,
    PROGRESS_LEVELS: () => PROGRESS_LEVELS,
    TOTAL_PAGES: () => TOTAL_PAGES,
    athkarKey: () => athkarKey,
    dayKeyOf: () => dayKeyOf,
    favouriteAthkar: () => favouriteAthkar,
    filterAudioSections: () => filterAudioSections,
    foldSearch: () => foldSearch,
    khatmahBar: () => khatmahBar,
    khatmahPerDay: () => khatmahPerDay2,
    notificationDefaultPrefs: () => notificationDefaultPrefs,
    notificationsOnCount: () => notificationsOnCount,
    progressLevel: () => progressLevel,
    searchAthkar: () => searchAthkar,
    toggleFavourite: () => toggleFavourite,
    weeklyStats: () => weeklyStats,
    wirdSchedule: () => wirdSchedule
  });
  var TOTAL_PAGES = 604, NOTIFICATION_KINDS = [
    {
      key: "notifLongSince",
      glyph: "\u25F7",
      label: "Long since recited",
      detail: "A gentle nudge after days away from the Mushaf",
      defaultOn: !0
    },
    {
      key: "notifWeeklySummary",
      glyph: "\u25A6",
      label: "Weekly reading summary",
      detail: "Pages read this week, described \u2014 never scored",
      defaultOn: !0
    },
    {
      key: "notifKhatmah",
      glyph: "\u2630",
      label: "Daily khatmah reminder",
      detail: "Today's wird portion, mercifully worded",
      defaultOn: !0
    },
    {
      key: "notifPrayer",
      glyph: "\u263E",
      label: "Prayer times",
      detail: "Adhan and iqamah in the native app",
      defaultOn: !0
    },
    {
      key: "notifAthkar",
      glyph: "\u25C9",
      label: "Athkar & dhikr",
      detail: "Morning and evening sets when due",
      defaultOn: !0
    },
    {
      key: "notifDhikr",
      glyph: "\u274B",
      label: "Dhikr reminders",
      detail: "Occasional remembrance through the day",
      defaultOn: !0
    },
    {
      key: "notifHadith",
      glyph: "\u2726",
      label: "Daily hadith",
      detail: "One sourced hadith in Alerts",
      defaultOn: !0
    },
    {
      key: "notifIslamicEvents",
      glyph: "\u2600",
      label: "Islamic events",
      detail: "Blessed days and occasions as they approach",
      defaultOn: !0
    },
    {
      key: "notifRamadan",
      glyph: "\u263E",
      label: "Ramadan",
      detail: "Suhoor, iftar and last ten nights",
      defaultOn: !1
    },
    {
      key: "notifMonThuFasting",
      glyph: "\u25D0",
      label: "Monday & Thursday fasting",
      detail: "A reminder the evening before",
      defaultOn: !1
    },
    {
      key: "notifWhiteDaysFasting",
      glyph: "\u25CB",
      label: "White Days fasting",
      detail: "13th, 14th and 15th of each Hijri month",
      defaultOn: !1
    }
  ], notificationDefaultPrefs = () => Object.fromEntries(NOTIFICATION_KINDS.map((k) => [k.key, k.defaultOn]));
  function notificationsOnCount(prefs) {
    return NOTIFICATION_KINDS.filter((k) => {
      let v = prefs?.[k.key];
      return typeof v == "boolean" ? v : k.defaultOn;
    }).length;
  }
  var khatmahPerDay2 = (days) => Math.max(1, Math.ceil(604 / Math.max(1, days)));
  function khatmahBar(k) {
    if (!k) return null;
    let perDay = khatmahPerDay2(k.days), currentPage = Math.min(604, Math.max(1, k.currentPage)), wirdNumber = Math.min(
      k.days,
      Math.floor((currentPage - k.startPage) / perDay) + 1
    );
    return {
      pct: (currentPage - 1) / 604 * 100,
      perDay,
      wirdNumber: Math.max(1, wirdNumber),
      wirdFrom: currentPage,
      wirdTo: Math.min(604, currentPage + perDay - 1),
      currentPage
    };
  }
  var pad = (n) => String(n).padStart(2, "0"), dayKeyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, addDaysKey = (key, n) => {
    let [y, m, d] = key.split("-").map(Number);
    return dayKeyOf(new Date(y, m - 1, d + n));
  };
  function wirdSchedule(k, todayKey = dayKeyOf(/* @__PURE__ */ new Date())) {
    let perDay = khatmahPerDay2(k.days), startKey = String(k.createdAt || "").slice(0, 10) || todayKey, out = [], currentAssigned = !1;
    for (let i = 1; i <= k.days; i++) {
      let from = k.startPage + (i - 1) * perDay;
      if (from > 604) break;
      let to = Math.min(604, from + perDay - 1), dateKey = addDaysKey(startKey, i - 1), state;
      to < k.currentPage ? state = "done" : currentAssigned ? state = "upcoming" : (state = "current", currentAssigned = !0), out.push({ n: i, dateKey, from, to, state, isToday: dateKey === todayKey });
    }
    return out;
  }
  var foldSearch = (s) => s.toLowerCase().replace(/[ً-ٰٟۖ-ۭ]/g, "").replace(/[إأآ]/g, "\u0627").replace(/ة/g, "\u0647").replace(/ى/g, "\u064A").trim(), athkarKey = (item) => `${item.src}|${item.ar}`, toggleFavourite = (list, key) => list.includes(key) ? list.filter((x) => x !== key) : [...list, key];
  function favouriteAthkar(sets, favourites) {
    let out = [];
    for (let set of sets)
      set.id !== "favorites" && set.items.forEach((item, index) => {
        favourites.includes(athkarKey(item)) && out.push({ setId: set.id, setTitle: set.title, index, item });
      });
    return out;
  }
  function searchAthkar(sets, query) {
    let q = foldSearch(query);
    if (!q) return [];
    let out = [];
    for (let set of sets) {
      if (set.id === "favorites") continue;
      let setHit = foldSearch(set.title).includes(q) || foldSearch(set.ar).includes(q);
      set.items.forEach((item, index) => {
        (setHit || foldSearch(item.ar).includes(q) || foldSearch(item.tr).includes(q) || foldSearch(item.src).includes(q)) && out.push({ setId: set.id, setTitle: set.title, index, item });
      });
    }
    return out;
  }
  function filterAudioSections(sections, query) {
    let q = foldSearch(query);
    return q ? sections.map((sec) => foldSearch(sec.title).includes(q) ? sec : { ...sec, reciters: sec.reciters.filter((r) => foldSearch(r.name).includes(q) || foldSearch(r.meta).includes(q)) }).filter((sec) => sec.reciters.length > 0) : sections;
  }
  function weeklyStats(readingLog, dailyCounts, todayKey = dayKeyOf(/* @__PURE__ */ new Date())) {
    let days = Array.from({ length: 7 }, (_, i) => {
      let dateKey = addDaysKey(todayKey, i - 6);
      return {
        dateKey,
        pages: readingLog?.[dateKey]?.length ?? 0,
        athkar: dailyCounts?.[dateKey]?.athkar ?? 0,
        misbaha: dailyCounts?.[dateKey]?.misbaha ?? 0
      };
    }), totals = {
      pages: days.reduce((a, d) => a + d.pages, 0),
      athkar: days.reduce((a, d) => a + d.athkar, 0),
      misbaha: days.reduce((a, d) => a + d.misbaha, 0)
    };
    return {
      days,
      totals,
      averages: {
        pages: totals.pages / 7,
        athkar: totals.athkar / 7,
        misbaha: totals.misbaha / 7
      },
      anyRecorded: totals.pages + totals.athkar + totals.misbaha > 0
    };
  }
  var PROGRESS_LEVELS = [
    { name: "Beginning", detail: "Opening the Mushaf and finding a rhythm." },
    { name: "Settling in", detail: "Returning to the pages and the morning/evening athkar." },
    { name: "Steady", detail: "A regular wird and remembrance through the week." },
    { name: "Deepening", detail: "Longer sittings, more of the Mushaf covered." },
    { name: "Khatmah journey", detail: "Reading through the whole Mushaf, page by page." }
  ];
  function progressLevel(pagesRead, athkarItemsDone) {
    let score = pagesRead + athkarItemsDone * 4, idx = score >= 400 ? 4 : score >= 150 ? 3 : score >= 50 ? 2 : score >= 10 ? 1 : 0;
    return { index: idx, ...PROGRESS_LEVELS[idx] };
  }

  // src/data/content.ts
  var content_exports = {};
  __export(content_exports, {
    AZKAR_SETS: () => AZKAR_SETS,
    CALM: () => CALM,
    FOUNDATIONS: () => FOUNDATIONS,
    HADITH: () => HADITH,
    MUSHAFS: () => MUSHAFS,
    NAMES: () => NAMES,
    NAMES_SOURCE: () => NAMES_SOURCE,
    RABBANA: () => RABBANA,
    RECITERS: () => RECITERS,
    SEERAH: () => SEERAH,
    TAFSEERS: () => TAFSEERS,
    TRANSLATIONS: () => TRANSLATIONS,
    isSelectableMushaf: () => isSelectableMushaf
  });
  var AZKAR_SETS = [
    { id: "morning", title: "Morning Azkar", when: "After Fajr", items: [
      { ar: "\u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u0646\u064E\u0627 \u0648\u064E\u0623\u064E\u0635\u0652\u0628\u064E\u062D\u064E \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650", tr: "We have entered the morning and the dominion belongs to Allah.", count: 1, src: "Muslim 2723" },
      { ar: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0647\u0650", tr: "Glory and praise be to Allah.", count: 100, src: "Muslim 2692" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0628\u0650\u0643\u064E \u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u0646\u064E\u0627 \u0648\u064E\u0628\u0650\u0643\u064E \u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u0646\u064E\u0627", tr: "O Allah, by You we enter morning and evening.", count: 1, src: "At-Tirmidhi 3391" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0625\u0650\u0646\u0650\u0651\u064A \u0623\u064E\u0633\u0652\u0623\u064E\u0644\u064F\u0643\u064E \u0639\u0650\u0644\u0652\u0645\u064B\u0627 \u0646\u064E\u0627\u0641\u0650\u0639\u064B\u0627\u060C \u0648\u064E\u0631\u0650\u0632\u0652\u0642\u064B\u0627 \u0637\u064E\u064A\u0650\u0651\u0628\u064B\u0627\u060C \u0648\u064E\u0639\u064E\u0645\u064E\u0644\u064B\u0627 \u0645\u064F\u062A\u064E\u0642\u064E\u0628\u064E\u0651\u0644\u064B\u0627", tr: "O Allah, I ask You for beneficial knowledge, pure provision, and accepted deeds.", count: 1, src: "Ibn Majah 925" },
      { ar: "\u062D\u064E\u0633\u0652\u0628\u0650\u064A\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0670\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0647\u064F\u0648\u064E\u060C \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650 \u062A\u064E\u0648\u064E\u0643\u064E\u0651\u0644\u0652\u062A\u064F\u060C \u0648\u064E\u0647\u064F\u0648\u064E \u0631\u064E\u0628\u064F\u0651 \u0627\u0644\u0652\u0639\u064E\u0631\u0652\u0634\u0650 \u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u0650", tr: "Allah is sufficient for me; there is no god but He. In Him I trust, Lord of the Mighty Throne.", count: 7, src: "Abu Dawud 5081" }
    ] },
    { id: "evening", title: "Evening Azkar", when: "After Asr", items: [
      { ar: "\u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u0646\u064E\u0627 \u0648\u064E\u0623\u064E\u0645\u0652\u0633\u064E\u0649 \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650", tr: "We have entered the evening and the dominion belongs to Allah.", count: 1, src: "Muslim 2723" },
      { ar: "\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E\u0644\u0650\u0645\u064E\u0627\u062A\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u062A\u064E\u0651\u0627\u0645\u064E\u0651\u0627\u062A\u0650 \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0650\u0651 \u0645\u064E\u0627 \u062E\u064E\u0644\u064E\u0642\u064E", tr: "I seek refuge in Allah\u2019s perfect words from the evil of what He created.", count: 3, src: "Muslim 2708" },
      { ar: "\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u064E\u0651\u0630\u0650\u064A \u0644\u064E\u0627 \u064A\u064E\u0636\u064F\u0631\u064F\u0651 \u0645\u064E\u0639\u064E \u0627\u0633\u0652\u0645\u0650\u0647\u0650 \u0634\u064E\u064A\u0652\u0621\u064C \u0641\u0650\u064A \u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u0650 \u0648\u064E\u0644\u064E\u0627 \u0641\u0650\u064A \u0627\u0644\u0633\u064E\u0651\u0645\u064E\u0627\u0621\u0650", tr: "In the name of Allah, with whose name nothing on earth or in heaven can harm.", count: 3, src: "Abu Dawud 5088" }
    ] },
    { id: "after-salah", title: "Azkar After Salah", when: "After each prayer", items: [
      { ar: "\u0623\u064E\u0633\u0652\u062A\u064E\u063A\u0652\u0641\u0650\u0631\u064F \u0627\u0644\u0644\u064E\u0651\u0647\u064E", tr: "I seek Allah\u2019s forgiveness.", count: 3, src: "Muslim 591" },
      { ar: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650", tr: "Glory be to Allah.", count: 33, src: "Muslim 595" },
      { ar: "\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650", tr: "All praise is for Allah.", count: 33, src: "Muslim 595" },
      { ar: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u0643\u0652\u0628\u064E\u0631\u064F", tr: "Allah is the Greatest.", count: 33, src: "Muslim 595" }
    ] },
    { id: "sleep", title: "Before Sleeping", when: "At night", items: [
      { ar: "\u0628\u0650\u0627\u0633\u0652\u0645\u0650\u0643\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0623\u064E\u0645\u064F\u0648\u062A\u064F \u0648\u064E\u0623\u064E\u062D\u0652\u064A\u064E\u0627", tr: "In Your name, O Allah, I die and I live.", count: 1, src: "Al-Bukhari 6324" },
      { ar: "\u0622\u064A\u064E\u0629\u064F \u0627\u0644\u0652\u0643\u064F\u0631\u0652\u0633\u0650\u064A\u0650\u0651 \u2014 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0670\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0647\u064F\u0648\u064E \u0627\u0644\u0652\u062D\u064E\u064A\u064F\u0651 \u0627\u0644\u0652\u0642\u064E\u064A\u064F\u0651\u0648\u0645\u064F", tr: "Ayat al-Kursi (2:255) \u2014 recite full ayah in Quran tab.", count: 1, src: "Quran 2:255" }
    ] },
    { id: "ruqyah", title: "Ruqyah \u2014 Protection", when: "When needed, with care", items: [
      { ar: "\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u064E\u0651\u0630\u0650\u064A \u0644\u064E\u0627 \u064A\u064E\u0636\u064F\u0631\u064F\u0651 \u0645\u064E\u0639\u064E \u0627\u0633\u0652\u0645\u0650\u0647\u0650 \u0634\u064E\u064A\u0652\u0621\u064C", tr: "In the name of Allah, with whose name nothing harms.", count: 3, src: "Abu Dawud 5088" }
    ] }
  ], RABBANA = [
    {
      n: 1,
      ref: "2:127",
      title: "Accept this from us",
      src: "Quran 2:127"
    },
    {
      n: 2,
      ref: "2:128",
      title: "Make us submissive to You",
      src: "Quran 2:128"
    },
    {
      n: 3,
      ref: "2:129",
      title: "Send among them a messenger",
      src: "Quran 2:129"
    },
    {
      n: 4,
      ref: "2:201",
      title: "Good in both worlds",
      src: "Quran 2:201"
    },
    {
      n: 5,
      ref: "2:250",
      title: "Pour patience upon us",
      src: "Quran 2:250"
    },
    {
      n: 6,
      ref: "2:286",
      title: "Do not burden us beyond capacity",
      src: "Quran 2:286"
    },
    {
      n: 7,
      ref: "3:8",
      title: "Do not let our hearts deviate",
      src: "Quran 3:8"
    },
    {
      n: 8,
      ref: "3:9",
      title: "You will gather mankind",
      src: "Quran 3:9"
    },
    {
      n: 9,
      ref: "3:16",
      title: "Forgive us our sins",
      src: "Quran 3:16"
    },
    {
      n: 10,
      ref: "3:38",
      title: "Grant me righteous offspring",
      src: "Quran 3:38"
    },
    {
      n: 11,
      ref: "3:53",
      title: "Write us among the witnesses",
      src: "Quran 3:53"
    },
    {
      n: 12,
      ref: "3:147",
      title: "Forgive us and steady our feet",
      src: "Quran 3:147"
    },
    {
      n: 13,
      ref: "3:191",
      title: "You did not create this in vain",
      src: "Quran 3:191"
    },
    {
      n: 14,
      ref: "3:192",
      title: "Whoever enters Fire is disgraced",
      src: "Quran 3:192"
    },
    {
      n: 15,
      ref: "3:193",
      title: "We heard the caller to faith",
      src: "Quran 3:193"
    },
    {
      n: 16,
      ref: "3:194",
      title: "Grant us what You promised",
      src: "Quran 3:194"
    },
    {
      n: 17,
      ref: "5:83",
      title: "Our Lord, we believe \u2014 write us with witnesses",
      src: "Quran 5:83"
    },
    {
      n: 18,
      ref: "7:23",
      title: "We wronged ourselves",
      src: "Quran 7:23"
    },
    {
      n: 19,
      ref: "7:47",
      title: "Do not place us with wrongdoers",
      src: "Quran 7:47"
    },
    {
      n: 20,
      ref: "7:89",
      title: "Decide between us in truth",
      src: "Quran 7:89"
    },
    {
      n: 21,
      ref: "7:126",
      title: "Pour patience and let us die as Muslims",
      src: "Quran 7:126"
    },
    {
      n: 22,
      ref: "7:151",
      title: "Forgive me and my brother",
      src: "Quran 7:151"
    },
    {
      n: 23,
      ref: "10:85",
      title: "Do not make us a trial",
      src: "Quran 10:85"
    },
    {
      n: 24,
      ref: "10:86",
      title: "Save us by Your mercy",
      src: "Quran 10:86"
    },
    {
      n: 25,
      ref: "10:88",
      title: "Our Lord, You gave Pharaoh wealth",
      src: "Quran 10:88"
    },
    {
      n: 26,
      ref: "14:35",
      title: "Make this city secure",
      src: "Quran 14:35"
    },
    {
      n: 27,
      ref: "14:37",
      title: "Settle my offspring by Your House",
      src: "Quran 14:37"
    },
    {
      n: 28,
      ref: "14:38",
      title: "You know what we conceal",
      src: "Quran 14:38"
    },
    {
      n: 29,
      ref: "14:40",
      title: "Make me steadfast in prayer",
      src: "Quran 14:40"
    },
    {
      n: 30,
      ref: "14:41",
      title: "Forgive me, my parents, believers",
      src: "Quran 14:41"
    },
    {
      n: 31,
      ref: "18:10",
      title: "Grant us mercy from You",
      src: "Quran 18:10"
    },
    {
      n: 32,
      ref: "23:109",
      title: "We believed, so forgive us",
      src: "Quran 23:109"
    },
    {
      n: 33,
      ref: "25:65",
      title: "Avert the punishment of Hell",
      src: "Quran 25:65"
    },
    {
      n: 34,
      ref: "25:74",
      title: "Comfort of eyes in family",
      src: "Quran 25:74"
    },
    {
      n: 35,
      ref: "40:7",
      title: "Forgive those who repented",
      src: "Quran 40:7"
    },
    {
      n: 36,
      ref: "40:8",
      title: "Admit them to Gardens of Eden",
      src: "Quran 40:8"
    },
    {
      n: 37,
      ref: "59:10",
      title: "Forgive us and our brothers",
      src: "Quran 59:10"
    },
    {
      n: 38,
      ref: "60:4",
      title: "In You we trust",
      src: "Quran 60:4"
    },
    {
      n: 39,
      ref: "60:5",
      title: "Do not make us a trial for disbelievers",
      src: "Quran 60:5"
    },
    {
      n: 40,
      ref: "66:8",
      title: "Perfect our light and forgive us",
      src: "Quran 66:8"
    }
  ], NAMES = "Ar-Rahman Ar-Raheem Al-Malik Al-Quddus As-Salam Al-Mumin Al-Muhaymin Al-Aziz Al-Jabbar Al-Mutakabbir Al-Khaliq Al-Bari Al-Musawwir Al-Ghaffar Al-Qahhar Al-Wahhab Ar-Razzaq Al-Fattah Al-Alim Al-Qabid Al-Basit Al-Khafid Ar-Rafi Al-Muizz Al-Mudhill As-Sami Al-Basir Al-Hakam Al-Adl Al-Latif Al-Khabir Al-Halim Al-Azim Al-Ghafoor Ash-Shakoor Al-Ali Al-Kabeer Al-Hafeez Al-Muqeet Al-Haseeb Al-Jaleel Al-Kareem Ar-Raqeeb Al-Mujeeb Al-Wasi Al-Hakeem Al-Wadood Al-Majeed Al-Baith Ash-Shaheed Al-Haqq Al-Wakeel Al-Qawiyy Al-Mateen Al-Waliyy Al-Hameed Al-Muhsi Al-Mubdi Al-Mueed Al-Muhyi Al-Mumeet Al-Hayy Al-Qayyoom Al-Wajid Al-Maajid Al-Waahid As-Samad Al-Qaadir Al-Muqtadir Al-Muqaddim Al-Muakhkhir Al-Awwal Al-Aakhir Az-Zaahir Al-Baatin Al-Waali Al-Mutaali Al-Barr At-Tawwaab Al-Muntaqim Al-Afuww Ar-Raoof Maalik-ul-Mulk Dhul-Jalaali wal-Ikraam Al-Muqsit Al-Jaami Al-Ghaniyy Al-Mughni Al-Maani Ad-Daarr An-Naafi An-Noor Al-Haadi Al-Badee Al-Baaqi Al-Waarith Ar-Rasheed As-Saboor".split(" "), NAMES_SOURCE = "Traditional 99-name enumeration (Al-Bukhari 2736 \xB7 Muslim 2677); short glosses original to this preview; expanded sourced explanations licence-pending.", HADITH = [
    {
      text: "Actions are but by intentions, and every person shall have only that which he intended.",
      src: "Al-Bukhari 1 \xB7 Muslim 1907",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0625\u0650\u0646\u064E\u0651\u0645\u064E\u0627 \u0627\u0644\u0623\u064E\u0639\u0652\u0645\u064E\u0627\u0644\u064F \u0628\u0650\u0627\u0644\u0646\u0650\u0651\u064A\u064E\u0651\u0627\u062A\u0650"
    },
    {
      text: "The best among you are those who learn the Quran and teach it.",
      src: "Al-Bukhari 5027",
      grade: "Sahih",
      collection: "Bukhari",
      ar: "\u062E\u064E\u064A\u0652\u0631\u064F\u0643\u064F\u0645\u0652 \u0645\u064E\u0646\u0652 \u062A\u064E\u0639\u064E\u0644\u064E\u0651\u0645\u064E \u0627\u0644\u0652\u0642\u064F\u0631\u0652\u0622\u0646\u064E \u0648\u064E\u0639\u064E\u0644\u064E\u0651\u0645\u064E\u0647\u064F"
    },
    {
      text: "Make things easy and do not make them difficult; give glad tidings and do not repel people.",
      src: "Al-Bukhari 69",
      grade: "Sahih",
      collection: "Bukhari",
      ar: "\u064A\u064E\u0633\u0650\u0651\u0631\u064F\u0648\u0627 \u0648\u064E\u0644\u064E\u0627 \u062A\u064F\u0639\u064E\u0633\u0650\u0651\u0631\u064F\u0648\u0627"
    },
    {
      text: "Purity is half of faith, and Alhamdulillah fills the scale.",
      src: "Muslim 223",
      grade: "Sahih",
      collection: "Muslim",
      ar: "\u0627\u0644\u0637\u064F\u0651\u0647\u064F\u0648\u0631\u064F \u0634\u064E\u0637\u0652\u0631\u064F \u0627\u0644\u0652\u0625\u0650\u064A\u0645\u064E\u0627\u0646\u0650"
    },
    {
      text: "Whoever reads a letter from the Book of Allah earns a good deed for it.",
      src: "At-Tirmidhi 2910",
      grade: "Hasan sahih",
      collection: "Tirmidhi",
      ar: "\u0645\u064E\u0646\u0652 \u0642\u064E\u0631\u064E\u0623\u064E \u062D\u064E\u0631\u0652\u0641\u064B\u0627 \u0645\u0650\u0646\u0652 \u0643\u0650\u062A\u064E\u0627\u0628\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0641\u064E\u0644\u064E\u0647\u064F \u0628\u0650\u0647\u0650 \u062D\u064E\u0633\u064E\u0646\u064E\u0629\u064C"
    },
    {
      text: "None of you truly believes until he loves for his brother what he loves for himself.",
      src: "Al-Bukhari 13 \xB7 Muslim 45",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0644\u064E\u0627 \u064A\u064F\u0624\u0652\u0645\u0650\u0646\u064F \u0623\u064E\u062D\u064E\u062F\u064F\u0643\u064F\u0645\u0652 \u062D\u064E\u062A\u064E\u0651\u0649 \u064A\u064F\u062D\u0650\u0628\u064E\u0651 \u0644\u0650\u0623\u064E\u062E\u0650\u064A\u0647\u0650 \u0645\u064E\u0627 \u064A\u064F\u062D\u0650\u0628\u064F\u0651 \u0644\u0650\u0646\u064E\u0641\u0652\u0633\u0650\u0647\u0650"
    },
    {
      text: "The most beloved deeds to Allah are the most consistent, even if small.",
      src: "Al-Bukhari 6464 \xB7 Muslim 783",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0623\u064E\u062D\u064E\u0628\u064F\u0651 \u0627\u0644\u0623\u064E\u0639\u0652\u0645\u064E\u0627\u0644\u0650 \u0625\u0650\u0644\u064E\u0649 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0623\u064E\u062F\u0652\u0648\u064E\u0645\u064F\u0647\u064E\u0627 \u0648\u064E\u0625\u0650\u0646\u0652 \u0642\u064E\u0644\u064E\u0651"
    },
    {
      text: "Whoever believes in Allah and the Last Day, let him speak good or remain silent.",
      src: "Al-Bukhari 6018 \xB7 Muslim 47",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0645\u064E\u0646\u0652 \u0643\u064E\u0627\u0646\u064E \u064A\u064F\u0624\u0652\u0645\u0650\u0646\u064F \u0628\u0650\u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0648\u064E\u0627\u0644\u0652\u064A\u064E\u0648\u0652\u0645\u0650 \u0627\u0644\u0622\u062E\u0650\u0631\u0650 \u0641\u064E\u0644\u0652\u064A\u064E\u0642\u064F\u0644\u0652 \u062E\u064E\u064A\u0652\u0631\u064B\u0627 \u0623\u064E\u0648\u0652 \u0644\u0650\u064A\u064E\u0635\u0652\u0645\u064F\u062A\u0652"
    },
    {
      text: "Make use of five before five: youth before old age, health before sickness, wealth before poverty, free time before busyness, life before death.",
      src: "Al-Hakim 7846",
      grade: "Sahih (al-Hakim)",
      collection: "Mustadrak",
      ar: "\u0627\u063A\u0652\u062A\u064E\u0646\u0650\u0645\u0652 \u062E\u064E\u0645\u0652\u0633\u064B\u0627 \u0642\u064E\u0628\u0652\u0644\u064E \u062E\u064E\u0645\u0652\u0633\u064D"
    },
    {
      text: "The upper hand is better than the lower hand; the upper hand gives, the lower takes.",
      src: "Al-Bukhari 1429 \xB7 Muslim 1033",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0627\u0644\u0652\u064A\u064E\u062F\u064F \u0627\u0644\u0652\u0639\u064F\u0644\u0652\u064A\u064E\u0627 \u062E\u064E\u064A\u0652\u0631\u064C \u0645\u0650\u0646\u064E \u0627\u0644\u0652\u064A\u064E\u062F\u0650 \u0627\u0644\u0633\u064F\u0651\u0641\u0652\u0644\u064E\u0649"
    },
    {
      text: "Whoever removes a hardship of this world from a believer, Allah removes a hardship of the Day of Resurrection from him.",
      src: "Muslim 2699",
      grade: "Sahih",
      collection: "Muslim",
      ar: "\u0645\u064E\u0646\u0652 \u0646\u064E\u0641\u064E\u0651\u0633\u064E \u0639\u064E\u0646\u0652 \u0645\u064F\u0624\u0652\u0645\u0650\u0646\u064D \u0643\u064F\u0631\u0652\u0628\u064E\u0629\u064B \u0645\u0650\u0646\u0652 \u0643\u064F\u0631\u064E\u0628\u0650 \u0627\u0644\u062F\u064F\u0651\u0646\u0652\u064A\u064E\u0627"
    },
    {
      text: "Allah does not look at your forms or wealth, but at your hearts and deeds.",
      src: "Muslim 2564",
      grade: "Sahih",
      collection: "Muslim",
      ar: "\u0625\u0650\u0646\u064E\u0651 \u0627\u0644\u0644\u064E\u0651\u0647\u064E \u0644\u064E\u0627 \u064A\u064E\u0646\u0652\u0638\u064F\u0631\u064F \u0625\u0650\u0644\u064E\u0649 \u0635\u064F\u0648\u064E\u0631\u0650\u0643\u064F\u0645\u0652 \u0648\u064E\u0623\u064E\u0645\u0652\u0648\u064E\u0627\u0644\u0650\u0643\u064F\u0645\u0652"
    },
    {
      text: "The best of you are the best in character.",
      src: "Al-Bukhari 3559",
      grade: "Sahih",
      collection: "Bukhari",
      ar: "\u0625\u0650\u0646\u064E\u0651 \u0645\u0650\u0646\u0652 \u062E\u0650\u064A\u064E\u0627\u0631\u0650\u0643\u064F\u0645\u0652 \u0623\u064E\u062D\u0652\u0633\u064E\u0646\u064E\u0643\u064F\u0645\u0652 \u0623\u064E\u062E\u0652\u0644\u064E\u0627\u0642\u064B\u0627"
    },
    {
      text: "Whoever prays Fajr in congregation... whoever sits remembering Allah until sunrise then prays two rakahs has the reward of Hajj and Umrah, complete.",
      src: "At-Tirmidhi 586",
      grade: "Hasan",
      collection: "Tirmidhi",
      ar: "\u0645\u064E\u0646\u0652 \u0635\u064E\u0644\u064E\u0651\u0649 \u0627\u0644\u0652\u0641\u064E\u062C\u0652\u0631\u064E \u0641\u0650\u064A \u062C\u064E\u0645\u064E\u0627\u0639\u064E\u0629\u064D"
    },
    {
      text: "Two words light on the tongue, heavy on the scale, beloved to the Most Merciful: SubhanAllahi wa bihamdih, SubhanAllahil Azim.",
      src: "Al-Bukhari 6682 \xB7 Muslim 2694",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0643\u064E\u0644\u0650\u0645\u064E\u062A\u064E\u0627\u0646\u0650 \u062E\u064E\u0641\u0650\u064A\u0641\u064E\u062A\u064E\u0627\u0646\u0650 \u0639\u064E\u0644\u064E\u0649 \u0627\u0644\u0644\u0650\u0651\u0633\u064E\u0627\u0646\u0650"
    },
    {
      text: "Whoever says SubhanAllahi wa bihamdih 100 times, his sins are forgiven even if like the foam of the sea.",
      src: "Al-Bukhari 6405 \xB7 Muslim 2691",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0645\u064E\u0646\u0652 \u0642\u064E\u0627\u0644\u064E \u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0647\u0650 \u0641\u0650\u064A \u064A\u064E\u0648\u0652\u0645\u064D \u0645\u0650\u0627\u0626\u064E\u0629\u064E \u0645\u064E\u0631\u064E\u0651\u0629\u064D"
    },
    {
      text: "The prayer in congregation is twenty-seven degrees better than prayer alone.",
      src: "Al-Bukhari 645 \xB7 Muslim 650",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0635\u064E\u0644\u064E\u0627\u0629\u064F \u0627\u0644\u0652\u062C\u064E\u0645\u064E\u0627\u0639\u064E\u0629\u0650 \u062A\u064E\u0641\u0652\u0636\u064F\u0644\u064F \u0635\u064E\u0644\u064E\u0627\u0629\u064E \u0627\u0644\u0652\u0641\u064E\u0630\u0650\u0651"
    },
    {
      text: "Whoever fasts Ramadan in faith and hope of reward, his past sins are forgiven.",
      src: "Al-Bukhari 38 \xB7 Muslim 760",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0645\u064E\u0646\u0652 \u0635\u064E\u0627\u0645\u064E \u0631\u064E\u0645\u064E\u0636\u064E\u0627\u0646\u064E \u0625\u0650\u064A\u0645\u064E\u0627\u0646\u064B\u0627 \u0648\u064E\u0627\u062D\u0652\u062A\u0650\u0633\u064E\u0627\u0628\u064B\u0627"
    },
    {
      text: "Take from deeds what you can bear; Allah does not tire until you tire.",
      src: "Al-Bukhari 43 \xB7 Muslim 785",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u062E\u064F\u0630\u064F\u0648\u0627 \u0645\u0650\u0646\u064E \u0627\u0644\u0623\u064E\u0639\u0652\u0645\u064E\u0627\u0644\u0650 \u0645\u064E\u0627 \u062A\u064F\u0637\u0650\u064A\u0642\u064F\u0648\u0646\u064E"
    },
    {
      text: "Part of the excellence of a person\u2019s Islam is leaving what does not concern him.",
      src: "At-Tirmidhi 2317",
      grade: "Hasan",
      collection: "Tirmidhi",
      ar: "\u0645\u0650\u0646\u0652 \u062D\u064F\u0633\u0652\u0646\u0650 \u0625\u0650\u0633\u0652\u0644\u064E\u0627\u0645\u0650 \u0627\u0644\u0652\u0645\u064E\u0631\u0652\u0621\u0650 \u062A\u064E\u0631\u0652\u0643\u064F\u0647\u064F \u0645\u064E\u0627 \u0644\u064E\u0627 \u064A\u064E\u0639\u0652\u0646\u0650\u064A\u0647\u0650"
    },
    {
      text: "The strong is not the one who overcomes people by wrestling; the strong controls himself in anger.",
      src: "Al-Bukhari 6114 \xB7 Muslim 2609",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0644\u064E\u064A\u0652\u0633\u064E \u0627\u0644\u0634\u064E\u0651\u062F\u0650\u064A\u062F\u064F \u0628\u0650\u0627\u0644\u0635\u064F\u0651\u0631\u064E\u0639\u064E\u0629\u0650"
    },
    {
      text: "Whoever guides to good has a reward like the one who does it.",
      src: "Muslim 1893",
      grade: "Sahih",
      collection: "Muslim",
      ar: "\u0645\u064E\u0646\u0652 \u062F\u064E\u0644\u064E\u0651 \u0639\u064E\u0644\u064E\u0649 \u062E\u064E\u064A\u0652\u0631\u064D \u0641\u064E\u0644\u064E\u0647\u064F \u0645\u0650\u062B\u0652\u0644\u064F \u0623\u064E\u062C\u0652\u0631\u0650 \u0641\u064E\u0627\u0639\u0650\u0644\u0650\u0647\u0650"
    },
    {
      text: "Do not belittle any good deed, even meeting your brother with a cheerful face.",
      src: "Muslim 2626",
      grade: "Sahih",
      collection: "Muslim",
      ar: "\u0644\u064E\u0627 \u062A\u064E\u062D\u0652\u0642\u0650\u0631\u064E\u0646\u064E\u0651 \u0645\u0650\u0646\u064E \u0627\u0644\u0652\u0645\u064E\u0639\u0652\u0631\u064F\u0648\u0641\u0650 \u0634\u064E\u064A\u0652\u0626\u064B\u0627"
    },
    {
      text: "Be in this world as though you were a stranger or a traveller.",
      src: "Al-Bukhari 6416",
      grade: "Sahih",
      collection: "Bukhari",
      ar: "\u0643\u064F\u0646\u0652 \u0641\u0650\u064A \u0627\u0644\u062F\u064F\u0651\u0646\u0652\u064A\u064E\u0627 \u0643\u064E\u0623\u064E\u0646\u064E\u0651\u0643\u064E \u063A\u064E\u0631\u0650\u064A\u0628\u064C \u0623\u064E\u0648\u0652 \u0639\u064E\u0627\u0628\u0650\u0631\u064F \u0633\u064E\u0628\u0650\u064A\u0644\u064D"
    },
    {
      text: "The best of you are those who are best to their families, and I am the best of you to my family.",
      src: "At-Tirmidhi 3895",
      grade: "Sahih",
      collection: "Tirmidhi",
      ar: "\u062E\u064E\u064A\u0652\u0631\u064F\u0643\u064F\u0645\u0652 \u062E\u064E\u064A\u0652\u0631\u064F\u0643\u064F\u0645\u0652 \u0644\u0650\u0623\u064E\u0647\u0652\u0644\u0650\u0647\u0650"
    },
    {
      text: "Removing something harmful from the road is charity.",
      src: "Al-Bukhari 2989 \xB7 Muslim 1009",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0648\u064E\u064A\u064F\u0645\u0650\u064A\u0637\u064F \u0627\u0644\u0623\u064E\u0630\u064E\u0649 \u0639\u064E\u0646\u0650 \u0627\u0644\u0637\u064E\u0651\u0631\u0650\u064A\u0642\u0650 \u0635\u064E\u062F\u064E\u0642\u064E\u0629\u064C"
    },
    {
      text: "Feed the hungry, visit the sick, and free the captive.",
      src: "Al-Bukhari 5373",
      grade: "Sahih",
      collection: "Bukhari",
      ar: "\u0623\u064E\u0637\u0652\u0639\u0650\u0645\u064F\u0648\u0627 \u0627\u0644\u0652\u062C\u064E\u0627\u0626\u0650\u0639\u064E\u060C \u0648\u064E\u0639\u064F\u0648\u062F\u064F\u0648\u0627 \u0627\u0644\u0652\u0645\u064E\u0631\u0650\u064A\u0636\u064E"
    },
    {
      text: "Allah is Gentle and loves gentleness in all things.",
      src: "Al-Bukhari 6927 \xB7 Muslim 2165",
      grade: "Sahih",
      collection: "Bukhari & Muslim",
      ar: "\u0625\u0650\u0646\u064E\u0651 \u0627\u0644\u0644\u064E\u0651\u0647\u064E \u0631\u064E\u0641\u0650\u064A\u0642\u064C \u064A\u064F\u062D\u0650\u0628\u064F\u0651 \u0627\u0644\u0631\u0650\u0651\u0641\u0652\u0642\u064E \u0641\u0650\u064A \u0627\u0644\u0623\u064E\u0645\u0652\u0631\u0650 \u0643\u064F\u0644\u0650\u0651\u0647\u0650"
    },
    {
      text: "The merciful are shown mercy by the Most Merciful; be merciful to those on earth.",
      src: "At-Tirmidhi 1924",
      grade: "Hasan sahih",
      collection: "Tirmidhi",
      ar: "\u0627\u0644\u0631\u064E\u0651\u0627\u062D\u0650\u0645\u064F\u0648\u0646\u064E \u064A\u064E\u0631\u0652\u062D\u064E\u0645\u064F\u0647\u064F\u0645\u064F \u0627\u0644\u0631\u064E\u0651\u062D\u0652\u0645\u064E\u0646\u064F"
    }
  ], FOUNDATIONS = ["5 Pillars of Islam", "How to make Wudu \u2014 step by step", "How to Pray \u2014 rakats Fard/Sunnah/Nafl/Witr", "Six Kalimas with pronunciation", "Ayat al-Kursi memorisation", "99 Names \u2014 meanings and virtues", "Qaida Noorania \u2014 letters to words", "Kids: Arabic alphabet to full words"], CALM = ["Breathing \u2014 4-4-6 calm", "Sleep wind-down adhkar", "Rain / nature sounds (licensed audio placeholder)", "Anxiety: duas and grounding", "Grief: mercy, no streaks"], SEERAH = ["Makkah: revelation begins", "Migration to Madinah", "Badr and Uhud \u2014 lessons", "Treaty of Hudaybiyyah", "Conquest of Makkah \u2014 mercy", "Farewell Sermon"], MUSHAFS = [
    { id: "hafs", name: "Mushaf Hafs", riwayah: "Hafs 'an 'Asim", pages: 604, selectable: !0, licencePending: !1, note: "Madinah print 2001 (1422H) \u2014 printed Mushaf al-Madinah SVG pages (KFQC Hafs, quran-ws)" },
    { id: "hafs-1985", name: "Mushaf Hafs 1985", riwayah: "Hafs 'an 'Asim", pages: 604, selectable: !1, licencePending: !0, note: "Licence pending \u2014 print-specific 1985 (1405H) artwork not in hand; not selectable, no substitute print shown" },
    { id: "hafs-2017", name: "Mushaf Hafs 2017", riwayah: "Hafs 'an 'Asim", pages: 604, selectable: !1, licencePending: !0, note: "Licence pending \u2014 print-specific 2017 (1439H) artwork not in hand; not selectable, no substitute print shown" },
    { id: "warsh", name: "Mushaf Warsh", riwayah: "Warsh 'an Nafi'", pages: 604, selectable: !1, licencePending: !0, note: "Licence pending \u2014 Warsh artwork not in hand; not selectable, Hafs is never substituted for Warsh" },
    { id: "fahd", name: "Mushaf Fahd", riwayah: "King Fahd Complex print", pages: 604, selectable: !1, licencePending: !0, note: "Licence pending \u2014 Fahd Complex edition not verified; not selectable, no substitute print shown" },
    { id: "qaloon", name: "Mushaf Qaloon", riwayah: "Qaloon 'an Nafi'", pages: 604, selectable: !1, licencePending: !0, note: "Licence pending \u2014 Qaloon artwork not in hand; not selectable, Hafs is never substituted for Qaloon" },
    { id: "indopak", name: "Mushaf Indo-Pak", riwayah: "Indo-Pak script", pages: 604, selectable: !1, licencePending: !0, note: "Licence pending \u2014 Indo-Pak script artwork not in hand; not selectable, no substitute script shown" }
  ], isSelectableMushaf = (id) => MUSHAFS.some((m) => m.id === id && m.selectable), RECITERS = ["Mishary Rashid Alafasy", "Abdul Rahman Al-Sudais", "Saad Al-Ghamdi", "Maher Al-Muaiqly", "Abdul Basit Abdul Samad", "Husary (Murattal)"], TRANSLATIONS = ["Saheeh International (EN)", "Pickthall (EN)", "Urdu \u2014 Jalandhry", "Urdu \u2014 Maududi", "Indonesian", "Bangla", "Turkish", "French"], TAFSEERS = ["Ibn Kathir (abridged)", "As-Saadi", "Al-Jalalayn", "Tafseer Muyassar"];

  // src/services/booksApi.ts
  var booksApi_exports = {};
  __export(booksApi_exports, {
    fetchChapters: () => fetchChapters,
    fetchEntries: () => fetchEntries,
    hadithBooksUrl: () => hadithBooksUrl,
    hadithsUrl: () => hadithsUrl,
    hisnChaptersUrl: () => hisnChaptersUrl,
    hisnEntriesUrl: () => hisnEntriesUrl,
    searchEntries: () => searchEntries,
    stripHtml: () => stripHtml,
    tafsirUrl: () => tafsirUrl,
    wordsUrl: () => wordsUrl
  });

  // node_modules/merge-options/index.mjs
  var import_index = __toESM(require_merge_options(), 1), merge_options_default = import_index.default;

  // node_modules/@react-native-async-storage/async-storage/lib/module/AsyncStorage.js
  var merge = merge_options_default.bind({
    concatArrays: !0,
    ignoreUndefined: !0
  });
  function mergeLocalStorageItem(key, value) {
    let oldValue = window.localStorage.getItem(key);
    if (oldValue) {
      let oldObject = JSON.parse(oldValue), newObject = JSON.parse(value), nextValue = JSON.stringify(merge(oldObject, newObject));
      window.localStorage.setItem(key, nextValue);
    } else
      window.localStorage.setItem(key, value);
  }
  function createPromise(getValue, callback) {
    return new Promise((resolve, reject) => {
      try {
        let value = getValue();
        callback?.(null, value), resolve(value);
      } catch (err) {
        callback?.(err), reject(err);
      }
    });
  }
  function createPromiseAll(promises, callback, processResult) {
    return Promise.all(promises).then((result) => {
      let value = processResult?.(result) ?? null;
      return callback?.(null, value), Promise.resolve(value);
    }, (errors) => (callback?.(errors), Promise.reject(errors)));
  }
  var AsyncStorage = {
    /**
     * Fetches `key` value.
     */
    getItem: (key, callback) => createPromise(() => window.localStorage.getItem(key), callback),
    /**
     * Sets `value` for `key`.
     */
    setItem: (key, value, callback) => createPromise(() => window.localStorage.setItem(key, value), callback),
    /**
     * Removes a `key`
     */
    removeItem: (key, callback) => createPromise(() => window.localStorage.removeItem(key), callback),
    /**
     * Merges existing value with input value, assuming they are stringified JSON.
     */
    mergeItem: (key, value, callback) => createPromise(() => mergeLocalStorageItem(key, value), callback),
    /**
     * Erases *all* AsyncStorage for the domain.
     */
    clear: (callback) => createPromise(() => window.localStorage.clear(), callback),
    /**
     * Gets *all* keys known to the app, for all callers, libraries, etc.
     */
    getAllKeys: (callback) => createPromise(() => {
      let numberOfKeys = window.localStorage.length, keys = [];
      for (let i = 0; i < numberOfKeys; i += 1) {
        let key = window.localStorage.key(i) || "";
        keys.push(key);
      }
      return keys;
    }, callback),
    /**
     * (stub) Flushes any pending requests using a single batch call to get the data.
     */
    flushGetRequests: () => {
    },
    /**
     * multiGet resolves to an array of key-value pair arrays that matches the
     * input format of multiSet.
     *
     *   multiGet(['k1', 'k2']) -> [['k1', 'val1'], ['k2', 'val2']]
     */
    multiGet: (keys, callback) => {
      let promises = keys.map((key) => AsyncStorage.getItem(key));
      return createPromiseAll(promises, callback, (result) => result.map((value, i) => [keys[i], value]));
    },
    /**
     * Takes an array of key-value array pairs.
     *   multiSet([['k1', 'val1'], ['k2', 'val2']])
     */
    multiSet: (keyValuePairs, callback) => {
      let promises = keyValuePairs.map((item) => AsyncStorage.setItem(item[0], item[1]));
      return createPromiseAll(promises, callback);
    },
    /**
     * Delete all the keys in the `keys` array.
     */
    multiRemove: (keys, callback) => {
      let promises = keys.map((key) => AsyncStorage.removeItem(key));
      return createPromiseAll(promises, callback);
    },
    /**
     * Takes an array of key-value array pairs and merges them with existing
     * values, assuming they are stringified JSON.
     *
     *   multiMerge([['k1', 'val1'], ['k2', 'val2']])
     */
    multiMerge: (keyValuePairs, callback) => {
      let promises = keyValuePairs.map((item) => AsyncStorage.mergeItem(item[0], item[1]));
      return createPromiseAll(promises, callback);
    }
  }, AsyncStorage_default = AsyncStorage;

  // node_modules/@react-native-async-storage/async-storage/lib/module/index.js
  var module_default = AsyncStorage_default;

  // src/services/api.ts
  async function fetchJson(url, timeoutMs = 12e3) {
    let ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      let r = await fetch(url, { signal: ctrl.signal });
      if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
      return await r.json();
    } finally {
      clearTimeout(timer);
    }
  }

  // src/data/booksParsers.ts
  var booksParsers_exports = {};
  __export(booksParsers_exports, {
    parseHadithBooks: () => parseHadithBooks,
    parseHadiths: () => parseHadiths,
    parseHisnChapters: () => parseHisnChapters,
    parseHisnEntries: () => parseHisnEntries,
    parseQuranWords: () => parseQuranWords,
    parseTafsirSurah: () => parseTafsirSurah,
    searchEntries: () => searchEntries,
    stripHtml: () => stripHtml
  });
  var stripHtml = (s) => (s || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, `

`).trim();
  function parseTafsirSurah(j, surah) {
    if (!Array.isArray(j)) throw new Error("Tafsir response is not a list");
    return j.filter((x) => x && typeof x.text == "string" && x.text.trim()).map((x) => ({
      id: `${surah}:${x.ayah}`,
      title: `Ayah ${surah}:${x.ayah}`,
      text: stripHtml(x.text)
    }));
  }
  function parseHadithBooks(j) {
    let rows = Array.isArray(j?.data) ? j.data : null;
    if (!rows) throw new Error("Hadith books response missing data");
    return rows.map((b) => ({
      id: String(b.bookNumber),
      title: b.name?.en || b.name?.ar || `Book ${b.bookNumber}`,
      count: typeof b.hadithCount == "number" ? b.hadithCount : void 0
    }));
  }
  function parseHadiths(j) {
    let rows = Array.isArray(j?.data) ? j.data : Array.isArray(j?.data?.hadiths) ? j.data.hadiths : null;
    if (!rows) throw new Error("Hadith response missing data");
    return rows.map((h, i) => {
      let en = h.english ?? h.en ?? {}, ar = h.arabic ?? h.ar ?? {}, text = stripHtml(typeof en == "string" ? en : en.text || en.body || h.text || ""), arabic = stripHtml(typeof ar == "string" ? ar : ar.text || ar.body || ""), narrator = typeof en == "object" ? en.narrator : void 0;
      return {
        id: String(h.hadithNumber ?? h.number ?? i + 1),
        title: `Hadith ${h.hadithNumber ?? h.number ?? i + 1}` + (narrator ? ` \xB7 ${stripHtml(narrator)}` : ""),
        arabic: arabic || void 0,
        text,
        source: h.grades?.length ? h.grades.map((g) => `${g.graded_by}: ${g.grade}`).join(" \xB7 ") : void 0
      };
    }).filter((e) => e.text || e.arabic);
  }
  function parseHisnChapters(j) {
    if (!Array.isArray(j?.items)) throw new Error("Hisn chapters missing");
    return j.items.map((c) => ({
      id: String(c.id),
      title: `${c.number}. ${c.title}`,
      count: c.entryCount
    }));
  }
  function parseHisnEntries(j) {
    let rows = Array.isArray(j?.items) ? j.items : Array.isArray(j) ? j : null;
    if (!rows) throw new Error("Hisn entries missing");
    return rows.map((e, i) => {
      let d = e.dua ?? e;
      return {
        id: String(e.id ?? i + 1),
        title: e.title || d.title || `Entry ${i + 1}`,
        arabic: d.arabic || d.ar || void 0,
        text: [d.transliteration, d.english || d.translation || d.en].filter(Boolean).join(`

`),
        source: e.sourceReference || d.source || void 0,
        repeat: d.repeatCount ?? d.repeat ?? void 0
      };
    }).filter((e) => e.arabic || e.text);
  }
  function parseQuranWords(j, surah) {
    if (!Array.isArray(j?.verses)) throw new Error("Words response missing");
    return j.verses.map((v) => ({
      id: v.verse_key || `${surah}:${v.verse_number}`,
      title: `Ayah ${v.verse_key || `${surah}:${v.verse_number}`}`,
      arabic: v.text_uthmani || void 0,
      text: (v.words || []).filter((w) => w.char_type_name !== "end").map((w) => `${w.text_uthmani || w.text || ""} \u2014 ${w.translation?.text || ""}` + (w.transliteration?.text ? ` (${w.transliteration.text})` : "")).join(`
`)
    }));
  }
  function searchEntries(entries, q) {
    let needle = q.trim().toLowerCase();
    return needle ? entries.filter((e) => `${e.title} ${e.arabic || ""} ${e.text}`.toLowerCase().includes(needle)) : entries;
  }

  // src/services/booksApi.ts
  var CACHE_PREFIX = "booksRealCacheV1:";
  async function cachedJson(url) {
    let key = CACHE_PREFIX + url;
    try {
      let data = await fetchJson(url, 2e4), fetchedAt = (/* @__PURE__ */ new Date()).toISOString();
      return module_default.setItem(key, JSON.stringify({ data, fetchedAt })).catch(() => {
      }), { data, fetchedAt, fromCache: !1 };
    } catch (err) {
      let raw = await module_default.getItem(key).catch(() => null);
      if (raw) {
        let parsed = JSON.parse(raw);
        return {
          data: parsed.data,
          fetchedAt: parsed.fetchedAt,
          fromCache: !0
        };
      }
      throw err;
    }
  }
  var tafsirUrl = (slug, surah) => `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@v1/tafsir/${slug}/${surah}.json`, hadithBooksUrl = (slug) => `https://api.islamic.app/v1/hadith/collections/${slug}/books`, hadithsUrl = (slug, book, limit = 50) => `https://api.islamic.app/v1/hadith/collections/${slug}/books/${encodeURIComponent(book)}/hadiths?limit=${limit}`, hisnChaptersUrl = "https://api.opendua.org/v2/collections/hisn-al-muslim/chapters", hisnEntriesUrl = (chapterId) => `https://api.opendua.org/v2/collections/hisn-al-muslim/chapters/${encodeURIComponent(chapterId)}/entries`, wordsUrl = (surah) => `https://api.quran.com/api/v4/verses/by_chapter/${surah}?words=true&word_fields=text_uthmani&fields=text_uthmani&per_page=300`;
  async function fetchChapters(data, surahNames) {
    if (data.provider === "spa5k-tafsir" || data.provider === "quran-com-words")
      return {
        fromCache: !1,
        fetchedAt: (/* @__PURE__ */ new Date()).toISOString(),
        data: surahNames.map((name, i) => ({
          id: String(i + 1),
          title: `${i + 1}. ${name}`
        }))
      };
    if (data.provider === "islamic-app-hadith" && data.slug) {
      let r = await cachedJson(hadithBooksUrl(data.slug));
      return { ...r, data: parseHadithBooks(r.data) };
    }
    if (data.provider === "opendua-hisn") {
      let r = await cachedJson(hisnChaptersUrl), chapters = parseHisnChapters(r.data);
      return { ...r, data: data.chapter ? chapters.filter((c) => c.title.startsWith(`${data.chapter}. `)) : chapters };
    }
    throw new Error("This book has no chapter API");
  }
  async function fetchEntries(data, chapterId) {
    if (data.provider === "spa5k-tafsir" && data.slug) {
      let surah = Number(chapterId), r = await cachedJson(tafsirUrl(data.slug, surah));
      return { ...r, data: parseTafsirSurah(r.data, surah) };
    }
    if (data.provider === "quran-com-words") {
      let surah = Number(chapterId), r = await cachedJson(wordsUrl(surah));
      return { ...r, data: parseQuranWords(r.data, surah) };
    }
    if (data.provider === "islamic-app-hadith" && data.slug) {
      let r = await cachedJson(hadithsUrl(data.slug, chapterId));
      return { ...r, data: parseHadiths(r.data) };
    }
    if (data.provider === "opendua-hisn") {
      let r = await cachedJson(hisnEntriesUrl(chapterId)), summaries = parseHisnEntries(r.data);
      if (!summaries.some((e) => !e.arabic && !e.text)) return { ...r, data: summaries };
      let full = await Promise.all(summaries.map(async (e) => {
        try {
          let one = await cachedJson(
            `https://api.opendua.org/v2/entries/${encodeURIComponent(e.id)}`
          );
          return parseHisnEntries([one.data])[0] || e;
        } catch {
          return e;
        }
      }));
      return { ...r, data: full.filter((e) => e.arabic || e.text) };
    }
    throw new Error("This book has no entry API");
  }
  return __toCommonJS(gentry_exports);
})();
