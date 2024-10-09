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

/***/ "./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/css/insurance-ki-kitab.scss":
/*!**********************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/css/insurance-ki-kitab.scss ***!
  \**********************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/css/insurance-ki-kitab.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/main.ts":
/*!**************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/main.ts ***!
  \**************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_InsuranceKiKitab_Insurance_ki_Kitab_comp_css_insurance_ki_kitab_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/css/insurance-ki-kitab.scss */ \"./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/css/insurance-ki-kitab.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_InsuranceKiKitab_Insurance_ki_Kitab_comp_js_insurance_ki_kitab_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/js/insurance-ki-kitab.js */ \"./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/js/insurance-ki-kitab.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_InsuranceKiKitab_Insurance_ki_Kitab_comp_js_insurance_ki_kitab_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_InsuranceKiKitab_Insurance_ki_Kitab_comp_js_insurance_ki_kitab_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/js/insurance-ki-kitab.js":
/*!*******************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/js/insurance-ki-kitab.js ***!
  \*******************************************************************************************************/
/***/ (function() {

eval("\r\ndocument.querySelector(\".search-bar .index-search-input\").addEventListener('input', function (event) {\r\n    keyPressSearch(event)\r\n})\r\n\r\nfunction keyPressSearch(event) {\r\n    if (document.querySelector(\".search-bar .index-search-input\").value != '') {\r\n        let searchterm = event.currentTarget.value.toLowerCase();\r\n        let listitems = document.querySelectorAll(\".negative-though-variation .index-cards li a\");\r\n        for (const element of listitems) {\r\n            if (!element.innerText.toLowerCase().includes(searchterm)) {\r\n                element.parentElement.style.display = 'none';\r\n            } else {\r\n                if (element.parentElement.style.display == 'none') {\r\n                    element.parentElement.removeAttribute('style');\r\n                }\r\n            }\r\n        }\r\n        let indexCards = document.querySelectorAll('.index-cards');\r\n\r\n        // Loop through each index-cards element\r\n        indexCards.forEach(function (card) {\r\n            // Get all the li elements with style display: none; within the cards-description\r\n            let hiddenLi = card.querySelectorAll('.cards-description li[style=\"display: none;\"]');\r\n\r\n            // If all the li elements within the cards-description are hidden, hide the index-cards element\r\n            if (hiddenLi.length === card.querySelectorAll('.cards-description li').length) {\r\n                card.style.display = 'none';\r\n            } else {\r\n                card.removeAttribute('style');\r\n            }\r\n            if (document.querySelectorAll('.negative-though-variation .index-cards[style=\"display: none;\"]').length == document.querySelectorAll('.negative-though-variation .index-cards').length) {\r\n                document.querySelector(\".index-page-section .error-message-search\").style.display = 'block';\r\n            } else {\r\n                document.querySelector(\".index-page-section .error-message-search\").style.display = 'none';\r\n            }\r\n        });\r\n    } else {\r\n        //display all cards \r\n        let listitems = document.querySelectorAll(\".negative-though-variation .index-cards li a\");\r\n        for (const element of listitems) {\r\n            element.parentElement.removeAttribute(\"style\")\r\n        }\r\n        let indexCardss = document.querySelectorAll('.index-cards');\r\n\r\n        indexCardss.forEach(function (card) {\r\n\r\n            card.removeAttribute(\"style\")\r\n\r\n        });\r\n    }\r\n}\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/js/insurance-ki-kitab.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/InsuranceKiKitab/Insurance-ki-Kitab-comp/main.ts");
/******/ 	
/******/ })()
;