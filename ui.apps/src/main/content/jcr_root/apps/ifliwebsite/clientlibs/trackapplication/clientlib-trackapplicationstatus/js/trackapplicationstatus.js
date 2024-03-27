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

/***/ "./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/css/trackapplicationstatus.scss":
/*!************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/css/trackapplicationstatus.scss ***!
  \************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/css/trackapplicationstatus.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/main.ts":
/*!************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/main.ts ***!
  \************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_IFL_Website_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_trackapplication_trackapplicatonstatus_css_trackapplicationstatus_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/css/trackapplicationstatus.scss */ \"./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/css/trackapplicationstatus.scss\");\n/* harmony import */ var D_IFL_Website_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_trackapplication_trackapplicatonstatus_js_trackapplicationstatus_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/js/trackapplicationstatus.js */ \"./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/js/trackapplicationstatus.js\");\n/* harmony import */ var D_IFL_Website_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_trackapplication_trackapplicatonstatus_js_trackapplicationstatus_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_IFL_Website_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_trackapplication_trackapplicatonstatus_js_trackapplicationstatus_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/js/trackapplicationstatus.js":
/*!*********************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/js/trackapplicationstatus.js ***!
  \*********************************************************************************************************/
/***/ (function() {

eval("document.addEventListener('DOMContentLoaded', function () {\r\n    var uploadBtns = document.querySelectorAll('.upload-btn');\r\n    var hiddenBlocks = document.querySelectorAll('.upload-section');\r\n    var body = document.querySelector('body');\r\n\r\n    uploadBtns.forEach(function (uploadBtn) {\r\n        uploadBtn.addEventListener('click', function () {\r\n            hiddenBlocks.forEach(function (hiddenBlock) {\r\n                hiddenBlock.classList.add('center-upload');\r\n            });\r\n            body.style.overflow = 'hidden';\r\n        });\r\n    });\r\n\r\n    hiddenBlocks.forEach(function (hiddenBlock) {\r\n        hiddenBlock.addEventListener('click', function (event) {\r\n            if (event.target === hiddenBlock) {\r\n                hiddenBlock.classList.remove('center-upload');\r\n                body.style.overflow = '';\r\n            }\r\n        });\r\n    });\r\n\r\n\r\n    $('.trackapplicationstatus').addClass('dsp-none');\r\n\r\n    $(document).on('click', '.track-now-btn', function (e) {\r\n        var $parentElement = $(this).parents('.applidata-lists').next();\r\n        var $allNextElements = $('.applidata-lists').next();\r\n\r\n        // Check if all elements are hidden\r\n        var allHidden = $allNextElements.toArray().every(function (element) {\r\n            return $(element).hasClass('dsp-none');\r\n        });\r\n\r\n        // Close all other elements except the current one\r\n        $allNextElements.not($parentElement).addClass('dsp-none');\r\n\r\n        // Toggle the display of the current element\r\n        $parentElement.toggleClass('dsp-none');\r\n\r\n        // Apply styling to the current element\r\n        if ($parentElement.hasClass('dsp-none')) {\r\n            $(this).parents('.applino-data').css('background-color', 'unset');\r\n            $(this).css('background-color', 'unset');\r\n            $(this).find('span').text(\"Track Now\");\r\n        } else {\r\n            $('.applino-data').css('background-color', 'unset');\r\n            $('.track-now-btn').css('background-color', 'unset');\r\n            $('.track-now-btn span').text(\"Track Now\");\r\n\r\n            $(this).parents('.applino-data').css('background-color', '#FFEFE4');\r\n            $(this).css('background-color', '#FFEFE4');\r\n            $(this).find('span').text(\"Hide\");\r\n        }\r\n    });\r\n\r\n\r\n});\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/js/trackapplicationstatus.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/main.ts");
/******/ 	
/******/ })()
;