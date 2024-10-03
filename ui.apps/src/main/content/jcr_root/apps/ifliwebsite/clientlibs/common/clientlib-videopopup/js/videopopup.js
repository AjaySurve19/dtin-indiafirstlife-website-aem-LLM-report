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

/***/ "./src/main/webpack/clientlibs/common/components/video-popup/css/video-popup.scss":
/*!****************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/common/components/video-popup/css/video-popup.scss ***!
  \****************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/common/components/video-popup/css/video-popup.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/common/components/video-popup/main.ts":
/*!***************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/common/components/video-popup/main.ts ***!
  \***************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_common_components_video_popup_css_video_popup_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/common/components/video-popup/css/video-popup.scss */ \"./src/main/webpack/clientlibs/common/components/video-popup/css/video-popup.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_common_components_video_popup_js_video_popup_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/common/components/video-popup/js/video-popup.js */ \"./src/main/webpack/clientlibs/common/components/video-popup/js/video-popup.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_common_components_video_popup_js_video_popup_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_common_components_video_popup_js_video_popup_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/common/components/video-popup/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/common/components/video-popup/js/video-popup.js":
/*!*************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/common/components/video-popup/js/video-popup.js ***!
  \*************************************************************************************/
/***/ (function() {

eval("document.addEventListener('DOMContentLoaded', function () {\r\n    // Open the video popup\r\n    function openPopup(link) {\r\n        const videoPopupIframe = document.querySelector('#videoPopup iframe');\r\n        videoPopupIframe.setAttribute('src', link);\r\n        document.querySelector('#videoPopup').style.display = 'block';\r\n        document.body.style.overflow = 'hidden';\r\n    }\r\n\r\n    // Close the video popup \r\n    function closePopup() {\r\n        const videoPopupIframe = document.querySelector('#videoPopup iframe');\r\n        videoPopupIframe.setAttribute('src', '');\r\n        document.getElementById('videoPopup').style.display = 'none';\r\n        document.body.style.overflow = 'visible';\r\n    }\r\n\r\n    // Close the video popup if the overlay is clicked\r\n    window.addEventListener('click', function (event) {\r\n        if (event.target === document.getElementById('videoPopup')) {\r\n            closePopup();\r\n        }\r\n    });\r\n\r\n    // Add onclick functionality for elements with the data-video-link attribute\r\n    document.querySelectorAll('[data-video-link]').forEach(function (element) {\r\n        element.onclick = function (e) {\r\n            var link = e.currentTarget.getAttribute('data-video-link');\r\n            openPopup(link);\r\n        };\r\n    });\r\n\r\n    // Attach event listener to a parent element\r\n    document.addEventListener('click', function (e) {\r\n        // Check if the clicked element has the data-video-link attribute\r\n        if (e.target && e.target.matches('[data-video-link]')) {\r\n            var link = e.target.getAttribute('data-video-link');\r\n            openPopup(link);\r\n        }\r\n    });\r\n\r\n    // Add onclick functionality for the button in JavaScript to close the popup\r\n    try {\r\n        document.getElementById('close-popup').onclick = closePopup;\r\n    } catch (error) {\r\n        console.log(error);\r\n    }\r\n});\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/common/components/video-popup/js/video-popup.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/common/components/video-popup/main.ts");
/******/ 	
/******/ })()
;