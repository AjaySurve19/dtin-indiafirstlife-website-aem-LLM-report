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

/***/ "./src/main/webpack/clientlibs/homepage/chat-popop-core/css/chat-popup-core.scss":
/*!***************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/homepage/chat-popop-core/css/chat-popup-core.scss ***!
  \***************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/homepage/chat-popop-core/css/chat-popup-core.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/homepage/chat-popop-core/main.ts":
/*!**********************************************************************!*\
  !*** ./src/main/webpack/clientlibs/homepage/chat-popop-core/main.ts ***!
  \**********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_homepage_chat_popop_core_css_chat_popup_core_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/homepage/chat-popop-core/css/chat-popup-core.scss */ \"./src/main/webpack/clientlibs/homepage/chat-popop-core/css/chat-popup-core.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_homepage_chat_popop_core_js_chat_popup_core_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/homepage/chat-popop-core/js/chat-popup-core.js */ \"./src/main/webpack/clientlibs/homepage/chat-popop-core/js/chat-popup-core.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_homepage_chat_popop_core_js_chat_popup_core_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_homepage_chat_popop_core_js_chat_popup_core_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/homepage/chat-popop-core/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/homepage/chat-popop-core/js/chat-popup-core.js":
/*!************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/homepage/chat-popop-core/js/chat-popup-core.js ***!
  \************************************************************************************/
/***/ (function() {

eval("document.addEventListener(\"DOMContentLoaded\", function () {\r\n    var chatpopupopen = document.querySelectorAll(\".got-a-query-container .cmp-container .gotaquery-name\");\r\n    var chatpopupcontainer = document.querySelector(\".chat-core-popup-wrapper\");\r\n    var chatpopupclosecross = document.querySelector(\".chat-core-popup-wrapper .core-chat-popup .image\");\r\n\r\n    chatpopupopen.forEach(function (element) {\r\n        var href = element.getAttribute(\"href\");\r\n\r\n        element.addEventListener(\"click\", function (event) {\r\n            if (href === \"#chatpopup\") {\r\n                event.preventDefault(); // Prevent default link behavior\r\n                if (chatpopupcontainer != null) {\r\n                   window.chatbot.open()\r\n                }\r\n            }\r\n        });\r\n\r\n       \r\n    });\r\n\r\n//     // Event listener to close the popup when clicking outside of it or on elements not triggering the popup\r\n//     window.addEventListener(\"click\", function(event) {\r\n//         // Check if the click target is outside of the popup container and not a trigger element\r\n//         if (chatpopupcontainer != null) {\r\n//             if (chatpopupcontainer.contains(event.target)) {\r\n//                 chatpopupcontainer.style.display = \"none\";\r\n//             }\r\n//         }\r\n//     });\r\n});\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/homepage/chat-popop-core/js/chat-popup-core.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/homepage/chat-popop-core/main.ts");
/******/ 	
/******/ })()
;