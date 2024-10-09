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

/***/ "./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/css/popupthankyou.scss":
/*!************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/css/popupthankyou.scss ***!
  \************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/css/popupthankyou.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/main.ts":
/*!*********************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/main.ts ***!
  \*********************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_customer_services_getcallbackpage_popupthankyou_css_popupthankyou_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/css/popupthankyou.scss */ \"./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/css/popupthankyou.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_customer_services_getcallbackpage_popupthankyou_js_popupthankyou_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/js/popupthankyou.js */ \"./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/js/popupthankyou.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_customer_services_getcallbackpage_popupthankyou_js_popupthankyou_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_customer_services_getcallbackpage_popupthankyou_js_popupthankyou_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/js/popupthankyou.js":
/*!*********************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/js/popupthankyou.js ***!
  \*********************************************************************************************************/
/***/ (function() {

eval("// after selecting time slot display thank you popup\r\n/* document.addEventListener('DOMContentLoaded', function() {\r\n    const bookNowBtn = document.getElementById('book-now-btn');\r\n    \r\n    const thankYouPopup = document.querySelector('.popup-thankyou');\r\n    const bookNowPopup = document.getElementById('askopenpopup');\r\n\r\n    bookNowBtn.addEventListener('click', function (event) {\r\n        event.preventDefault();\r\n        if (!$(this).parent().find('input').hasClass('error-active')) {\r\n            bookNowPopup.style.display = 'none';\r\n            thankYouPopup.style.display = 'block';\r\n            document.body.style.overflow = 'hidden';\r\n        } else {\r\n            bookNowPopup.style.display = 'block';\r\n        }\r\n    });\r\n\r\n    closeThankYouBtn.addEventListener('click', function () {\r\n        thankYouPopup.style.display = 'none';\r\n        document.body.style.overflow = 'auto';\r\n    });\r\n});  */\r\n\r\n\r\nfunction resetFormAndSelectFirstGender() {\r\n    const myform = document.querySelector('.ask-expert #myForm');\r\n    const firstGenderOption = document.querySelector('#myForm .gender-opt .gender div:first-child');\r\n    const selectedGenderOption = document.querySelector('#myForm .gender-opt .selected');\r\n    if (myform != null) {\r\n        // Reset the form\r\n        myform.reset();\r\n\r\n        // Reset gender selection\r\n        if (!selectedGenderOption || selectedGenderOption !== firstGenderOption) {\r\n            if (selectedGenderOption) {\r\n                selectedGenderOption.classList.remove('selected');\r\n            }\r\n            firstGenderOption.classList.add('selected');\r\n        }\r\n\r\n        // Reset cross icons\r\n        $('#myForm .right-icon-place').hide();\r\n    }\r\n    if ($('#caldate-timeSlot').length > 0) {\r\n        $('#caldate-timeSlot').val(formatDate(new Date()));\r\n      }\r\n}\r\ndocument.querySelector(\".popup-thankyou\").addEventListener('click', function (event) {\r\n    resetFormAndSelectFirstGender();\r\n})\r\nconst closeThankYouBtn = document.querySelector('.cross-img-wrapper #close-thank-you');\r\ncloseThankYouBtn.addEventListener('click', resetFormAndSelectFirstGender);\r\n\r\nconst closePopup = document.querySelectorAll('.popup-wrapper .close-popup-icon');\r\nclosePopup.forEach(function(closePopup){\r\n    closePopup.addEventListener('click', resetFormAndSelectFirstGender);\r\n});\r\n\r\nconst clospopupshadowline = document.querySelector('.mob-img-wrapper #close-thank-you');\r\nclospopupshadowline.addEventListener('click', resetFormAndSelectFirstGender);\r\n\r\nconst clospopupssline = document.querySelectorAll('.mobtab-img-wrapper .close-popup-icon');\r\nclospopupssline.forEach(function(clospopupssline){\r\n    clospopupssline.addEventListener('click', resetFormAndSelectFirstGender);\r\n});\r\n\r\nfunction formatDate(date) {\r\n    var day = date.getDate();\r\n    var month = date.getMonth() + 1;\r\n    var year = date.getFullYear();\r\n  \r\n    // Ensure two digits for day and month\r\n    day = day < 10 ? '0' + day : day;\r\n    month = month < 10 ? '0' + month : month;\r\n  \r\n    return day + '/' + month + '/' + year;\r\n  }\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/js/popupthankyou.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/customer-services/getcallbackpage/popupthankyou/main.ts");
/******/ 	
/******/ })()
;