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

/***/ "./src/main/webpack/clientlibs/sitemap/css/sitemap.scss":
/*!**************************************************************!*\
  !*** ./src/main/webpack/clientlibs/sitemap/css/sitemap.scss ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/sitemap/css/sitemap.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/sitemap/main.ts":
/*!*****************************************************!*\
  !*** ./src/main/webpack/clientlibs/sitemap/main.ts ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_sitemap_css_sitemap_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/sitemap/css/sitemap.scss */ \"./src/main/webpack/clientlibs/sitemap/css/sitemap.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_sitemap_js_sitemap_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/sitemap/js/sitemap.js */ \"./src/main/webpack/clientlibs/sitemap/js/sitemap.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_sitemap_js_sitemap_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_sitemap_js_sitemap_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/sitemap/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/sitemap/js/sitemap.js":
/*!***********************************************************!*\
  !*** ./src/main/webpack/clientlibs/sitemap/js/sitemap.js ***!
  \***********************************************************/
/***/ (function() {

eval("$(document).ready(function () {\r\n\r\n    $('.inner-tablinks:first').addClass('activeTab');\r\n    $('.menuTab__section .tabcontent:first').removeClass('dsp-none');\r\n    $('.menuTab__section .tabcontent:first').addClass('dsp-flex');\r\n\r\n    $('.inner-tablinks').click(function () {\r\n        var tabId = $(this).attr('data-tab');\r\n\r\n        // Hide all tab contents\r\n        $('.menuTab__section .tabcontent').addClass('dsp-none');\r\n        $('.menuTab__section .tabcontent').removeClass('dsp-flex');\r\n\r\n        // Remove 'activeTab' class from all tab buttons\r\n        $('.inner-tablinks').removeClass('activeTab');\r\n\r\n        // Show the clicked tab content\r\n        $('#' + tabId).removeClass('dsp-none');\r\n        $('#' + tabId).addClass('dsp-flex');\r\n\r\n        // Add 'activeTab' class to the clicked tab button\r\n        $(this).addClass('activeTab');\r\n    });\r\n\r\n    // Trigger search on keyup in the search input field with minimum 2 characters\r\n    $('.sitemapSearch-input').keyup(function (event) {\r\n        if (event.keyCode == 13) {\r\n            var searchTerm = $(this).val(); // Get the search term from input field\r\n            // Check if the search term has a minimum of two characters\r\n            if (searchTerm.length >= 2) {\r\n                searchAndFilter(searchTerm); // Call search function with the search term\r\n            } else {\r\n                // If the search term has less than two characters, clear the search results\r\n                $('.innerTab_table-content').show(); // Show all contents4\r\n                $('.innerTab_table-content li').show();\r\n            }\r\n        }\r\n    });\r\n\r\n    $('.sitemapSearch-btn').click(function () {\r\n        var searchTerm = $('.sitemapSearch-input').val(); // Get the search term from input field\r\n        // Check if the search term has a minimum of two characters\r\n        if (searchTerm.length >= 2) {\r\n            searchAndFilter(searchTerm); // Call search function with the search term\r\n        } else {\r\n            // If the search term has less than two characters, clear the search results\r\n            $('.innerTab_table-content').show(); // Show all contents\r\n            $('.innerTab_table-content li').show();\r\n        }\r\n    });\r\n\r\n\r\n});\r\n\r\n// Function to handle search and show/hide elements\r\nfunction searchAndFilter(searchTerm) {\r\n    // Convert search term to lowercase for case-insensitive comparison\r\n    searchTerm = searchTerm.toLowerCase();\r\n\r\n    // Variable to track if any content was shown\r\n    var contentShown = false;\r\n\r\n    // Loop through each innerTab_table-content\r\n    $('.innerTab_table-content').each(function () {\r\n        \r\n        if (this.querySelector(\".innerTab_table-title\").innerHTML.toLowerCase().includes(searchTerm)) {\r\n            $(this).show();\r\n            let headitemscounter = 0;\r\n            this.querySelectorAll(\"li\").forEach(function (index) {\r\n                if ($(index).html().toLowerCase().includes(searchTerm)) {\r\n                    $(index).show();\r\n                    headitemscounter++;\r\n                } else {\r\n                    $(index).hide();\r\n                }\r\n            });\r\n            if (headitemscounter == 0) {\r\n                this.querySelectorAll(\"li\").forEach(function (index) {\r\n                    $(index).show();\r\n                    headitemscounter++;\r\n                });\r\n            } else {\r\n                contentShown = true;\r\n            }\r\n        } else {\r\n            let listitemscounter = 0;\r\n            this.querySelectorAll(\"li\").forEach(function (index) {\r\n                if ($(index).html().toLowerCase().includes(searchTerm)) {\r\n                    $(index).show();\r\n                    listitemscounter++;\r\n                } else { \r\n                    $(index).hide();\r\n                }\r\n                \r\n            });\r\n            if (listitemscounter == 0) {\r\n                $(this).hide();\r\n            } else { \r\n                contentShown = true;\r\n                $(this).show();\r\n            }\r\n        }\r\n        // Check if any content was shown\r\n        if (!contentShown) {\r\n            // If no content was shown, display \"No results found\" message\r\n            $(this).parent().find(\"#noResultsMessage\").show();\r\n        } else {\r\n            // If content was shown, hide \"No results found\" message\r\n            $(this).parent().find(\"#noResultsMessage\").hide();\r\n        }\r\n    });\r\n    \r\n}\r\n\r\ndocument.addEventListener(\"DOMContentLoaded\", function () {\r\n    var tabs = document.querySelectorAll('.cmp-tabs__tab');\r\n    var menuTab = document.querySelector('.menuTab');\r\n\r\n    tabs.forEach(function (tab) {\r\n        tab.addEventListener('click', function () {\r\n            tabs.forEach(function (t) {\r\n                t.classList.remove('activeTab');\r\n            });\r\n            tab.classList.add('activeTab');\r\n            menuTab.scrollLeft = tab.offsetLeft - (menuTab.offsetWidth - tab.offsetWidth) / 2;\r\n        });\r\n    });\r\n});\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/sitemap/js/sitemap.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/sitemap/main.ts");
/******/ 	
/******/ })()
;