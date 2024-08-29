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

/***/ "./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/css/accidental-death-benefit.scss":
/*!*****************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/css/accidental-death-benefit.scss ***!
  \*****************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/css/accidental-death-benefit.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/main.ts":
/*!***************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/main.ts ***!
  \***************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_InsuranceKiKitab_accidental_death_benefit_css_accidental_death_benefit_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/css/accidental-death-benefit.scss */ \"./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/css/accidental-death-benefit.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_InsuranceKiKitab_accidental_death_benefit_js_accidental_death_benefit_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/js/accidental-death-benefit.js */ \"./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/js/accidental-death-benefit.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_InsuranceKiKitab_accidental_death_benefit_js_accidental_death_benefit_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_InsuranceKiKitab_accidental_death_benefit_js_accidental_death_benefit_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/js/accidental-death-benefit.js":
/*!**************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/js/accidental-death-benefit.js ***!
  \**************************************************************************************************************/
/***/ (function() {

eval("document.addEventListener(\"DOMContentLoaded\", function () {\r\n  let videoPlayer = document.getElementById(\"videoPlayer\");\r\n  let muteButton = document.getElementById(\"muteButton\");\r\n  let prevButton = document.getElementById(\"prevButton\");\r\n  let nextButton = document.getElementById(\"nextButton\");\r\n\r\n  muteButton.addEventListener(\"click\", toggleMute);\r\n  prevButton.addEventListener(\"click\", playPrevious);\r\n  nextButton.addEventListener(\"click\", playNext);\r\n\r\n  // Toggle play/pause when clicking on the video\r\n  videoPlayer.addEventListener(\"click\", togglePlay);\r\n\r\n  function toggleMute() {\r\n    videoPlayer.muted = !videoPlayer.muted;\r\n    if (videoPlayer.muted) {\r\n      muteButton.querySelector(\"img\").src =\r\n        \"/content/dam/ifliwebsite/insurance-ki-kitab/accidental_death_benefit/volume-unmute-outline-rounded.svg\";\r\n      muteButton.querySelector(\".controls-text\").textContent = muteButton.querySelector(\".controls-text\").dataset.unmuteText;\r\n    } else {\r\n      muteButton.querySelector(\"img\").src =\r\n        \"/content/dam/ifliwebsite/insurance-ki-kitab/accidental_death_benefit/volume-up-outline-rounded.svg\";\r\n      muteButton.querySelector(\".controls-text\").textContent = muteButton.querySelector(\".controls-text\").dataset.muteText;\r\n    }\r\n  }\r\n\r\n  function playPrevious() {\r\n    videoPlayer.src = \"previous_video_url.mp4\";\r\n    videoPlayer.play();\r\n  }\r\n\r\n  function playNext() {\r\n    videoPlayer.src = \"next_video_url.mp4\";\r\n    videoPlayer.play();\r\n  }\r\n\r\n  function togglePlay() {\r\n    if (videoPlayer.paused) {\r\n      videoPlayer.play();\r\n    } else {\r\n      videoPlayer.pause();\r\n    }\r\n  }\r\n});\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/js/accidental-death-benefit.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/InsuranceKiKitab/accidental-death-benefit/main.ts");
/******/ 	
/******/ })()
;