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

/***/ "./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/css/visualize-your-plan.scss":
/*!************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/css/visualize-your-plan.scss ***!
  \************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/css/visualize-your-plan.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/main.ts":
/*!***************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/main.ts ***!
  \***************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_blogdetailcomponents_visualize_your_plans_css_visualize_your_plan_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/css/visualize-your-plan.scss */ \"./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/css/visualize-your-plan.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_blogdetailcomponents_visualize_your_plans_js_visualize_your_plan_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/js/visualize-your-plan.js */ \"./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/js/visualize-your-plan.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_blogdetailcomponents_visualize_your_plans_js_visualize_your_plan_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_blogdetailcomponents_visualize_your_plans_js_visualize_your_plan_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/js/visualize-your-plan.js":
/*!*********************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/js/visualize-your-plan.js ***!
  \*********************************************************************************************************/
/***/ (function() {

eval("// document.addEventListener(\"DOMContentLoaded\", function() {\r\n//     const cardContainer = document.querySelector('.visualize-your-plan-tab-teaser-container .cmp-container');\r\n//     const cards = document.querySelectorAll('.visualize-your-plan-teaser');\r\n  \r\n//     if (cards.length > 4) {\r\n//       cardContainer.classList.add('overflow-scroll');\r\n//     }\r\n//   });\r\n\r\ndocument.addEventListener(\"DOMContentLoaded\", function() {\r\n    const cardContainer = document.querySelector('.visualize-your-plan-tab-teaser-container .cmp-container');\r\n    const cards = document.querySelectorAll('.visualize-your-plan-teaser');\r\n\r\n    const overflowScrollClass = 'overflow-scroll';\r\n\r\n    function checkOverflow() {\r\n        if (cards.length > 4) {\r\n            cardContainer.classList.add(overflowScrollClass);\r\n        } else {\r\n            cardContainer.classList.remove(overflowScrollClass);\r\n        }\r\n    }\r\n\r\n    checkOverflow();\r\n\r\n    window.addEventListener('resize', checkOverflow);\r\n\r\n});\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/js/visualize-your-plan.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/blogdetailcomponents/visualize-your-plans/main.ts");
/******/ 	
/******/ })()
;