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

/***/ "./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/css/loan-against-policy-data.scss":
/*!********************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/css/loan-against-policy-data.scss ***!
  \********************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/css/loan-against-policy-data.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/main.ts":
/*!******************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/main.ts ***!
  \******************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_loan_against_policy_loan_against_policy_data_css_loan_against_policy_data_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/css/loan-against-policy-data.scss */ \"./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/css/loan-against-policy-data.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_loan_against_policy_loan_against_policy_data_js_loan_against_policy_data_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/js/loan-against-policy-data.js */ \"./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/js/loan-against-policy-data.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_loan_against_policy_loan_against_policy_data_js_loan_against_policy_data_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_loan_against_policy_loan_against_policy_data_js_loan_against_policy_data_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/js/loan-against-policy-data.js":
/*!*****************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/js/loan-against-policy-data.js ***!
  \*****************************************************************************************************************/
/***/ (function() {

eval("document.addEventListener('DOMContentLoaded', function () {\r\n    crossIconFunctionalityEvents();\r\n});\r\n\r\n\r\n\r\n// cross functionality\r\n\r\n/* Input cross icon funtionality */\r\nfunction crossIconFunctionalityEvents() {\r\n    var crossIcons =  document.querySelectorAll('.loan-policy-data-form .right-icon-place');\r\n    var inputFields =  document.querySelectorAll('.loan-policy-data-form .input-field-wrapper input');\r\n\r\n    crossIcons.forEach(function(crossIcon) {\r\n        crossIcon.addEventListener('click', function(event) {\r\n            var inputWrapper = event.target.closest('.input_wrapper .input-field-flex');\r\n            inputWrapper.querySelector('input').value = '';\r\n            inputWrapper.querySelector('input').classList.remove('error-active');\r\n            document.querySelector(\"#requiredLoanAmt\").parentElement.nextElementSibling.innerHTML = \"\"\r\n            document.querySelector(\"#requiredLoanAmt\").parentElement.classList.remove(\"error-active\");\r\n            this.style.display = 'none';\r\n        });\r\n    });\r\n\r\n    inputFields.forEach(function(inputField) {\r\n        inputField.addEventListener('input', function(event) {\r\n            var crossIcon = event.target.closest('.input_wrapper .input-field-flex,.placeanddate .input_wrapper .place-input-wrap .input-field-wrapper').querySelector('.right-icon-place');\r\n            if (crossIcon) {\r\n                if (event.target.value.trim() !== '') {\r\n                    crossIcon.style.display = 'block';\r\n                } else {\r\n                    crossIcon.style.display = 'none';\r\n                }\r\n            }\r\n        });\r\n    });\r\n}\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/js/loan-against-policy-data.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/loan-against-policy/loan-against-policy-data/main.ts");
/******/ 	
/******/ })()
;