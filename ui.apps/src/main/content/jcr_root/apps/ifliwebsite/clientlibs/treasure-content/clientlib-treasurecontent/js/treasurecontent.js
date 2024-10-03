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

/***/ "./src/main/webpack/clientlibs/treasure-content/treasure-cont/css/treasurecont.scss":
/*!******************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/treasure-content/treasure-cont/css/treasurecont.scss ***!
  \******************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/treasure-content/treasure-cont/css/treasurecont.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/treasure-content/treasure-cont/main.ts":
/*!****************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/treasure-content/treasure-cont/main.ts ***!
  \****************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_cont_css_treasurecont_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/treasure-content/treasure-cont/css/treasurecont.scss */ \"./src/main/webpack/clientlibs/treasure-content/treasure-cont/css/treasurecont.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_cont_js_treasurecont_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/treasure-content/treasure-cont/js/treasurecont.js */ \"./src/main/webpack/clientlibs/treasure-content/treasure-cont/js/treasurecont.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_cont_js_treasurecont_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_cont_js_treasurecont_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/treasure-content/treasure-cont/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/treasure-content/treasure-cont/js/treasurecont.js":
/*!***************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/treasure-content/treasure-cont/js/treasurecont.js ***!
  \***************************************************************************************/
/***/ (function() {

eval("// slick for treasure content card of photos\r\n$('.fav-top-card >.cmp-container').slick({\r\n    slidesToShow: 4,\r\n    slidesToScroll: 1,\r\n    dots: false,\r\n    infinite: false,\r\n    arrows: true,\r\n    responsive: [\r\n        {\r\n            breakpoint: 767,\r\n            settings: {\r\n                slidesToShow: 4,\r\n                arrows: false,\r\n                dots: true,\r\n            }\r\n        },\r\n    ]\r\n});\r\n\r\n\r\n// function for tab \r\ndocument.addEventListener('DOMContentLoaded', function() {\r\n    // Get all blue tabs and view all buttons\r\n    const blueTabs = document.querySelectorAll('.blue-tab');\r\n    const viewAllButtons = document.querySelectorAll('.treasure-viewall');\r\n    const viewAllButtonsDown = document.querySelectorAll('.treasure-viewall-down');\r\n\r\n    // Add click event listener to each blue tab\r\n    blueTabs.forEach((tab, index) => {\r\n        tab.addEventListener('click', () => {\r\n            // Hide all view all buttons\r\n            viewAllButtons.forEach(button => {\r\n                button.classList.remove('active');\r\n            });\r\n\r\n            // mobile view viewall btn \r\n            viewAllButtonsDown.forEach(button => {\r\n                button.classList.remove('active');\r\n            });\r\n            // Show the corresponding view all button\r\n            const viewAllButton = document.getElementById(`viewall${index + 1}`);\r\n            if (viewAllButton) {\r\n                viewAllButton.classList.add('active');\r\n            }\r\n\r\n             // mobile view viewall btn \r\n            const viewAllButtonDown = document.getElementById(`viewalldown${index + 1}`);\r\n            if (viewAllButtonDown) {\r\n                viewAllButtonDown.classList.add('active');\r\n            }\r\n\r\n            var tabId = tab.getAttribute('data-tab');\r\n            var tabContent = document.getElementById(tabId);\r\n\r\n            // Hide all tab contents\r\n            var allTabContents = document.querySelectorAll('.tab-content');\r\n            allTabContents.forEach(function(content) {\r\n                content.classList.remove('active');\r\n            });\r\n\r\n            // Show the clicked tab content\r\n            tabContent.classList.add('active');\r\n\r\n            blueTabs.forEach(function(tab) {\r\n                tab.classList.remove('active');\r\n            });\r\n\r\n            // Remove 'active' class from all tabs\r\n            blueTabs.forEach(function(tab) {\r\n                tab.classList.remove('active');\r\n            });\r\n\r\n            // Add 'active' class to the clicked tab\r\n            tab.classList.add('active');\r\n        });\r\n    });\r\n});\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/treasure-content/treasure-cont/js/treasurecont.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/treasure-content/treasure-cont/main.ts");
/******/ 	
/******/ })()
;