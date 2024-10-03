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

/***/ "./src/main/webpack/clientlibs/customer-service/ti-popup/css/ti-popup.scss":
/*!*********************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/customer-service/ti-popup/css/ti-popup.scss ***!
  \*********************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/customer-service/ti-popup/css/ti-popup.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/customer-service/ti-popup/main.ts":
/*!***********************************************************************!*\
  !*** ./src/main/webpack/clientlibs/customer-service/ti-popup/main.ts ***!
  \***********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_customer_service_ti_popup_css_ti_popup_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/customer-service/ti-popup/css/ti-popup.scss */ \"./src/main/webpack/clientlibs/customer-service/ti-popup/css/ti-popup.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_customer_service_ti_popup_js_ti_popup_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/customer-service/ti-popup/js/ti-popup.js */ \"./src/main/webpack/clientlibs/customer-service/ti-popup/js/ti-popup.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_customer_service_ti_popup_js_ti_popup_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_customer_service_ti_popup_js_ti_popup_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/customer-service/ti-popup/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/customer-service/ti-popup/js/ti-popup.js":
/*!******************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/customer-service/ti-popup/js/ti-popup.js ***!
  \******************************************************************************/
/***/ (function() {

eval("document.addEventListener('DOMContentLoaded', function () {\r\n    let openticonatiner = document.querySelector(\".conCard\");\r\n    let targetinvestcontainer = document.querySelector(\".ti-popup-main\");\r\n    let crosscloseticontainer = document.querySelector(\".ti-popup-main .cross-close-ticontainer\");\r\n\r\n    openticonatiner.addEventListener('click', function () {\r\n        targetinvestcontainer.style.display = \"flex\";\r\n        document.querySelector(\"body\").style.overflow = \"hidden\";\r\n    });\r\n\r\n    crosscloseticontainer.addEventListener('click', function () {\r\n        targetinvestcontainer.style.display = \"none\";\r\n        document.querySelector(\"body\").style.overflow = \"auto\";\r\n    });\r\n})\r\n\r\ndocument.addEventListener('DOMContentLoaded', function () {\r\n    let openticonatiner = document.querySelector('.frequently-searched-main .cmp-teaser__content')\r\n    let targetinvestcontainer = document.querySelector(\".ti-cgol-main-cont\");\r\n    let crosscloseticontainer = document.querySelector(\".ti-cgol-main-cont .cmp-container .textimag-choosegoal-teaser .cmp-teaser__image .cmp-image__image\");\r\n    if (openticonatiner) {\r\n        openticonatiner.addEventListener('click', function () {\r\n            targetinvestcontainer.style.display = \"flex \";\r\n            document.querySelector(\"body\").style.overflow = \"hidden\";\r\n        });\r\n    }\r\n\r\n    crosscloseticontainer.addEventListener('click', function () {\r\n        targetinvestcontainer.style.display = \"none\";\r\n        document.querySelector(\"body\").style.overflow = \"auto\";\r\n    });\r\n})\r\n\r\ndocument.addEventListener(\"DOMContentLoaded\", function () {\r\n    const teasers = document.querySelectorAll(\".ti-cgol-main-cont .ti-choose-goal .ti-choosegoal-teaser\");\r\n    const popups = document.querySelectorAll(\".child-plan-calculator\");\r\n\r\n    teasers.forEach((teaser, index) => {\r\n        teaser.addEventListener(\"click\", function () {\r\n            document.body.style.overflow = \"hidden\";\r\n            // Hide all popups\r\n            popups.forEach((popup) => {\r\n                popup.style.display = \"none\";\r\n            });\r\n            // Display the corresponding popup based on index\r\n            if (popups[index]) {\r\n                popups[index].querySelectorAll('.child-plan-step')[0].style.display = 'block';\r\n                popups[index].querySelector('form').reset();\r\n\r\n                popups[index].style.display = \"block\";\r\n                document.querySelector(\".ti-cgol-main-cont\").style.display = \"none\";\r\n                popups[index].querySelector('#previousBtn').classList.add('dsp-none');\r\n\r\n                document.querySelector('body').style.overflow = 'hidden';\r\n            }\r\n        });\r\n    });\r\n});\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/customer-service/ti-popup/js/ti-popup.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/customer-service/ti-popup/main.ts");
/******/ 	
/******/ })()
;