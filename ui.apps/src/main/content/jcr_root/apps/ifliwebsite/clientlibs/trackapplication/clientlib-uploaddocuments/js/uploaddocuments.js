/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/main/webpack/clientlibs/trackapplication/uploaddocuments/css/uploaddocumets.scss":
/*!**********************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/trackapplication/uploaddocuments/css/uploaddocumets.scss ***!
  \**********************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/trackapplication/uploaddocuments/css/uploaddocumets.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/trackapplication/uploaddocuments/main.ts":
/*!******************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/trackapplication/uploaddocuments/main.ts ***!
  \******************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_trackapplication_uploaddocuments_css_uploaddocumets_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/trackapplication/uploaddocuments/css/uploaddocumets.scss */ \"./src/main/webpack/clientlibs/trackapplication/uploaddocuments/css/uploaddocumets.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_trackapplication_uploaddocuments_js_uploaddocuments_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/trackapplication/uploaddocuments/js/uploaddocuments.js */ \"./src/main/webpack/clientlibs/trackapplication/uploaddocuments/js/uploaddocuments.js\");\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/trackapplication/uploaddocuments/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/trackapplication/uploaddocuments/js/uploaddocuments.js":
/*!********************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/trackapplication/uploaddocuments/js/uploaddocuments.js ***!
  \********************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"fileupload\": function() { return /* binding */ fileupload; }\n/* harmony export */ });\nfunction fileupload() { \r\n    var fileInputs = document.querySelectorAll(\".jsFileInput\");\r\n    if(fileInputs){\r\n        fileInputs.forEach(function(input){\r\n            input.querySelector(\".upload-file\").addEventListener(\"click\",function(element){\r\n                element.currentTarget.parentElement.querySelector('input[type=file]').click();\r\n            });\r\n            input.addEventListener(\"input\",function(element){\r\n                if(element.target.files.length > 0)\r\n                {\r\n                    var maxFileSize = 2;\r\n                    element.currentTarget.querySelectorAll(\".input-field span\").forEach(function(e){\r\n                        if(!e.parentElement.classList.contains(\"upload-file\"))\r\n                        {\r\n                            e.innerText = element.target.value.split(\"\\\\\").pop();\r\n                        }\r\n                    });\r\n                    if((element.target.files[0].size / (1024 * 1024)) > maxFileSize)\r\n                    {\r\n                        element.currentTarget.querySelector(\".active-state\").classList.remove(\"active-state\");\r\n                        element.currentTarget.querySelector(\".error-file\").classList.add(\"active-state\");\r\n                    }\r\n                    else{\r\n                        element.currentTarget.querySelector(\".active-state\").classList.remove(\"active-state\");\r\n                        element.currentTarget.querySelector(\".success-file\").classList.add(\"active-state\");\r\n                    }\r\n                }\r\n            });\r\n        });\r\n    }\r\n    document.querySelectorAll(\".input_wrapper .jsFileInput .input-discard\").forEach(function (discardElem) {\r\n        if(discardElem){\r\n            discardElem.addEventListener(\"click\",function (element) {\r\n                element.currentTarget.parentElement.parentElement.querySelector('input[type=file]').value = \"\";\r\n                element.currentTarget.parentElement.querySelectorAll(\".input-field span\").forEach(function(e){\r\n                    e.innerText = \"\";\r\n                });\r\n                element.currentTarget.parentElement.parentElement.querySelector(\".active-state\").classList.remove(\"active-state\");\r\n                element.currentTarget.parentElement.parentElement.querySelector(\".upload-file\").classList.add(\"active-state\");\r\n            });\r\n        }\r\n    });\r\n}\r\n\r\ndocument.addEventListener('DOMContentLoaded', function() {\r\n    var body = document.querySelector('body');\r\n    $('.uploaddocuments .desk-close-btn').on('click', function(event) {\r\n        $('.uploaddocuments .upload-section').removeClass('center-upload');\r\n        body.style.overflow = '';\r\n    })\r\n})\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/trackapplication/uploaddocuments/js/uploaddocuments.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/trackapplication/uploaddocuments/main.ts");
/******/ 	
/******/ })()
;