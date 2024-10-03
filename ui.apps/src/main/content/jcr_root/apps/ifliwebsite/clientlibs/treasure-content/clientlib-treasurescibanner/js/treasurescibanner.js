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

/***/ "./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/css/treasure-scibanner.scss":
/*!*****************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/css/treasure-scibanner.scss ***!
  \*****************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/css/treasure-scibanner.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/main.ts":
/*!*********************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/main.ts ***!
  \*********************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_scibanner_css_treasure_scibanner_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/css/treasure-scibanner.scss */ \"./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/css/treasure-scibanner.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_scibanner_js_treasure_scibanner_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/js/treasure-scibanner.js */ \"./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/js/treasure-scibanner.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_scibanner_js_treasure_scibanner_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_scibanner_js_treasure_scibanner_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/js/treasure-scibanner.js":
/*!**************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/js/treasure-scibanner.js ***!
  \**************************************************************************************************/
/***/ (function() {

eval("document.addEventListener('DOMContentLoaded', function () {\r\n    /*For text component read more only in Mobile View\r\n      Container: mobile-read-more\r\n      text: read-para\r\n      Button:read-function*/\r\n    if (window.matchMedia(\"(max-width: 767px)\").matches) {\r\n      var content = document.querySelectorAll(\".mobile-read-more\");\r\n      var wordCountLimit = 34;\r\n      content.forEach(function (paragraph) {\r\n  \r\n        var para = paragraph.querySelector(\".read_para .cmp-text\");\r\n        var readButton = paragraph.querySelector(\".mobile-read-more .cmp-button .cmp-button__text\");\r\n        var paragraphElement = para.querySelector(\".read_para p\");\r\n        var originalText = paragraphElement ? paragraphElement.innerText : '';\r\n        // Set your desired word count limit\r\n        // Initialize content based on word count\r\n        truncateContent(originalText, paragraphElement);\r\n  \r\n        // Set data-original-text attribute when the page loads\r\n        readButton.setAttribute(\"data-original-text\", readButton.innerText);\r\n        // Append the button HTML to the paragraph\r\n        paragraphElement.appendChild(paragraph.querySelector(\".mobile-read-more .cmp-button\").cloneNode(true));\r\n  \r\n        // Remove the button from the original location\r\n        paragraph.querySelector(\".mobile-read-more .read-function\").innerHTML = '';\r\n        // Add click event listener to the button\r\n        paragraphElement.querySelector(\".cmp-button__text\").addEventListener(\"click\", function (event) {\r\n          toggleReadMore(event);\r\n        });\r\n      })\r\n  \r\n  \r\n  \r\n      function toggleReadMore(button) {\r\n        var originalButtonText = button.target.getAttribute(\"data-original-text\");\r\n        let paragraphElement = button.target.parentElement.parentElement;\r\n        if (button.target.innerText === originalButtonText) {\r\n          var readlessbutton = button.target.parentElement;\r\n          // Expand content to show more words\r\n          if (paragraphElement) {\r\n            paragraphElement.innerText = paragraphElement.getAttribute(\"data-para-text\");\r\n            paragraphElement.innerHTML += readlessbutton.outerHTML;\r\n          }\r\n  \r\n          paragraphElement.querySelector(\".cmp-button span\").innerText = button.target.parentElement.getAttribute(\"aria-label\").split(\"-\").join(\" \").trim();\r\n        } else {\r\n          // Collapse content to the word count limit\r\n          var readlessbuttons = button.target.parentElement.outerHTML;\r\n          truncateContent(paragraphElement.getAttribute(\"data-para-text\"), button.target.parentElement.parentElement);\r\n          paragraphElement.innerHTML += readlessbuttons;\r\n          paragraphElement.querySelector(\".cmp-button span\").innerText = button.target.getAttribute(\"data-original-text\");\r\n        }\r\n        paragraphElement.querySelector(\".cmp-button__text\").addEventListener(\"click\", function (event) {\r\n          var button = event;\r\n          toggleReadMore(button);\r\n        });\r\n  \r\n      }\r\n  \r\n      function truncateContent(originalText, paragraphElement) {\r\n        if (paragraphElement) {\r\n          if (!paragraphElement.hasAttribute('data-para-text')) {\r\n            paragraphElement.setAttribute(\"data-para-text\", paragraphElement.innerText);\r\n          }\r\n  \r\n          var words = originalText.split(\" \");\r\n          var truncatedText = words.slice(0, wordCountLimit).join(\" \");\r\n          paragraphElement.innerText = truncatedText + \"...\";\r\n        }\r\n      }\r\n      \r\n    }\r\n      /*For Teaserwith picture tag component read more only in Mobile View\r\n        Teaser class: mobile_teaser_read_more\r\n        For Teaserwith picture tag component read more in Both  Mobile and Desktop View\r\n        Teaser class: teaser_read_more\r\n      */\r\n    if (window.matchMedia(\"(max-width: 767px)\").matches) {\r\n      if (document.querySelectorAll(\".mobile_teaser_read_more\") != null) {\r\n        let cfclass = document.querySelectorAll(\".mobile_teaser_read_more\");\r\n        teaserfunction(cfclass); \r\n      }\r\n    }\r\n    //else { \r\n    if (document.querySelectorAll(\".teaser_read_more\")) {\r\n      let textclass=document.querySelectorAll(\".teaser_read_more\")\r\n      teaserfunction(textclass); \r\n    }\r\n    //}\r\n   \r\n  });\r\n  \r\n  \r\n  function teaserfunction (paraele){\r\n    let content=paraele;\r\n   \r\n    let wordCountLimit = 34;\r\n    content.forEach(function (paragraph) {\r\n      let para = paragraph.querySelector(\".cmp-teaser__description\");\r\n      let readButton = paragraph.querySelector(\".cmp-teaser__action-container .cmp-teaser__action-link\");\r\n      let paragraphElement = paragraph.querySelector(\".cmp-teaser__description\");\r\n      let originalText = para ? para.innerText : '';\r\n      truncateContentPara(originalText, para);\r\n      readButton.setAttribute(\"data-original-text\", readButton.innerText);\r\n      paragraphElement.appendChild(paragraph.querySelector(\".cmp-teaser__action-link\").cloneNode(true));\r\n      paragraphElement.querySelector(\".cmp-teaser__action-link\").removeAttribute(\"href\");\r\n  \r\n      // Remove the button from the original location\r\n      paragraph.querySelector(\".cmp-teaser__action-container\").innerHTML = '';\r\n      // Add click event listener to the button\r\n      para.querySelector(\".cmp-teaser__action-link\").addEventListener(\"click\", function (event) {\r\n        toggleReadMorePara(event);\r\n      });\r\n    })\r\n    function truncateContentPara(originalText, paragraphElement) {\r\n      if (paragraphElement) {\r\n        if (!paragraphElement.hasAttribute('data-para-text')) {\r\n          paragraphElement.setAttribute(\"data-para-text\", paragraphElement.innerText);\r\n        }\r\n  \r\n        let words = originalText.split(\" \");\r\n        let truncatedText = words.slice(0, wordCountLimit).join(\" \");\r\n        paragraphElement.innerText = truncatedText + \"...\";\r\n      }\r\n    }\r\n    function toggleReadMorePara(button) {\r\n      let originalButtonText = button.target.getAttribute(\"data-original-text\");\r\n      let paragraphElement = button.target.parentElement;\r\n      if (button.target.innerText === originalButtonText) {\r\n        let readlessbutton = button.target;\r\n        // Expand content to show more words\r\n        if (paragraphElement) {\r\n          paragraphElement.innerText = paragraphElement.getAttribute(\"data-para-text\");\r\n          paragraphElement.innerHTML += readlessbutton.outerHTML;\r\n        }\r\n  \r\n        paragraphElement.querySelector(\".cmp-teaser__action-link\").innerHTML = \"Read Less\";\r\n      } else {\r\n        // Collapse content to the word count limit\r\n        let readlessbuttons = button.target.outerHTML;\r\n        truncateContentPara(paragraphElement.getAttribute(\"data-para-text\"), button.target.parentElement);\r\n        paragraphElement.innerHTML += readlessbuttons;\r\n        paragraphElement.querySelector(\".cmp-teaser__action-link\").innerText = button.target.getAttribute(\"data-original-text\");\r\n      }\r\n      paragraphElement.querySelector(\".cmp-teaser__action-link\").addEventListener(\"click\", function (event) {\r\n        let button = event;\r\n        toggleReadMorePara(button);\r\n      });\r\n  \r\n    }\r\n  }\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/js/treasure-scibanner.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/treasure-content/treasure-scibanner/main.ts");
/******/ 	
/******/ })()
;