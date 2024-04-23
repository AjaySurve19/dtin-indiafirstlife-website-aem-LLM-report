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

/***/ "./src/main/webpack/clientlibs/view_count/main.ts":
/*!********************************************************!*\
  !*** ./src/main/webpack/clientlibs/view_count/main.ts ***!
  \********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_view_count_js_api_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/view_count/js/api.js */ \"./src/main/webpack/clientlibs/view_count/js/api.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_view_count_js_api_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_view_count_js_api_js__WEBPACK_IMPORTED_MODULE_0__);\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/view_count/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/view_count/js/api.js":
/*!**********************************************************!*\
  !*** ./src/main/webpack/clientlibs/view_count/js/api.js ***!
  \**********************************************************/
/***/ (function() {

eval("function callcountapi(){\r\n    const pagePath = document.querySelector('#viewpagecountApi').value;\r\n\r\n    if (pagePath) {\r\n        \r\n        var requestJson = {\r\n            \"requestJson\": {\r\n                \"path\": pagePath\r\n            },\r\n        }\r\n    }\r\n    let apiUrl = apiConfig.viewCount;\r\n    callPostAPI(apiUrl, requestJson).then(function (resp) {\r\n        //console.log(resp)\r\n        var views = resp.responseJson.result.count;\r\n        if (document.querySelectorAll(\".podcast-info .info-list\").length > 0) {\r\n            document.querySelectorAll(\".podcast-info .info-list\")[2].innerHTML = \"• \" + views + \" Views\";\r\n        } else if (document.querySelectorAll(\".custom-blog-banner .list-wrapper .listofli\").length > 0) {\r\n            document.querySelectorAll(\".custom-blog-banner .list-wrapper .listofli\")[2].innerHTML = \"• \" + views + \" Views\";\r\n        }else if (document.querySelector(\".treasure-content-container .viewcounts .author-name\")!=null) {\r\n            document.querySelector(\".treasure-content-container .viewcounts .author-name\").innerHTML =  views + \" Views\";\r\n        }\r\n    })\r\n}\r\nwindow.addEventListener('load',function()  { \r\n    callcountapi();  \r\n})\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/view_count/js/api.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/view_count/main.ts");
/******/ 	
/******/ })()
;