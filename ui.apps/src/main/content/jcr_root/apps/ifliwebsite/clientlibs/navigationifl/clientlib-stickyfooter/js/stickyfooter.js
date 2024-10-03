/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (function() { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/main/webpack/clientlibs/navigationifl/sticky-footer/css/sticky-footer.scss":
/*!****************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/navigationifl/sticky-footer/css/sticky-footer.scss ***!
  \****************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/navigationifl/sticky-footer/css/sticky-footer.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/navigationifl/sticky-footer/main.ts":
/*!*************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/navigationifl/sticky-footer/main.ts ***!
  \*************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_navigationifl_sticky_footer_css_sticky_footer_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/navigationifl/sticky-footer/css/sticky-footer.scss */ \"./src/main/webpack/clientlibs/navigationifl/sticky-footer/css/sticky-footer.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_navigationifl_sticky_footer_js_sticky_footer_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/navigationifl/sticky-footer/js/sticky-footer.js */ \"./src/main/webpack/clientlibs/navigationifl/sticky-footer/js/sticky-footer.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_navigationifl_sticky_footer_js_sticky_footer_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_navigationifl_sticky_footer_js_sticky_footer_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/navigationifl/sticky-footer/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/navigationifl/sticky-footer/js/sticky-footer.js":
/*!*************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/navigationifl/sticky-footer/js/sticky-footer.js ***!
  \*************************************************************************************/
/***/ (function() {

eval("$(\"#chat\").click(function (e) {\r\n//   $(\"#chat-popup\").toggleClass(\"d-none\"); // toggle the visibility of the element\r\nif($(\"#chat-popup\").hasClass(\"d-block\")){\r\n    $(\"#chat-popup\").removeClass(\"d-block\"); \r\n    $('body').css('overflow','');\r\n}\r\nelse{\r\n  $(\"#chat-popup\").addClass(\"d-block\"); \r\n  $('body').css('overflow','hidden');\r\n}\r\n});\r\n$(\"#chat-popup\").blur(function(){\r\n    $(\"#chat-popup\").removeClass(\"d-block\"); \r\n    $('body').css('overflow','');\r\n});\r\n// $('body').click(function(e){\r\n//     debugger\r\n//     var bodyEle = e.target;\r\n//     if (bodyEle.hasClass('')) {\r\n        \r\n//     }\r\n// })\r\n\r\n$(\"#chat-popup\").click(function(e){\r\n    e.stopImmediatePropagation();\r\n    // console.log(e.target);\r\n    if($(e.target).hasClass(\"d-block\",\"fade-sticky-popup\"))\r\n    {\r\n        $(\"#chat-popup\").removeClass(\"d-block\"); \r\n        $('body').css('overflow','');\r\n    }\r\n});\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/navigationifl/sticky-footer/js/sticky-footer.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	!function() {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = function(module) {
/******/ 			var getter = module && module.__esModule ?
/******/ 				function() { return module['default']; } :
/******/ 				function() { return module; };
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	!function() {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = function(exports, definition) {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	!function() {
/******/ 		__webpack_require__.o = function(obj, prop) { return Object.prototype.hasOwnProperty.call(obj, prop); }
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	!function() {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = function(exports) {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	}();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/navigationifl/sticky-footer/main.ts");
/******/ 	
/******/ })()
;