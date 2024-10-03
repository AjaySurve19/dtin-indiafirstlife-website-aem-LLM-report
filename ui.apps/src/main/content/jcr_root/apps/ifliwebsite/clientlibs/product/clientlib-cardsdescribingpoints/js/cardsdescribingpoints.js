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

/***/ "./src/main/webpack/clientlibs/product/category/cards-describing-points/css/cards-describing-points.scss":
/*!***************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/product/category/cards-describing-points/css/cards-describing-points.scss ***!
  \***************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/product/category/cards-describing-points/css/cards-describing-points.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/product/category/cards-describing-points/main.ts":
/*!**************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/product/category/cards-describing-points/main.ts ***!
  \**************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_product_category_cards_describing_points_css_cards_describing_points_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/product/category/cards-describing-points/css/cards-describing-points.scss */ \"./src/main/webpack/clientlibs/product/category/cards-describing-points/css/cards-describing-points.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_product_category_cards_describing_points_js_cards_describing_points_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/product/category/cards-describing-points/js/cards-describing-points.js */ \"./src/main/webpack/clientlibs/product/category/cards-describing-points/js/cards-describing-points.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_product_category_cards_describing_points_js_cards_describing_points_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_product_category_cards_describing_points_js_cards_describing_points_js__WEBPACK_IMPORTED_MODULE_1__);\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/product/category/cards-describing-points/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/product/category/cards-describing-points/js/cards-describing-points.js":
/*!************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/product/category/cards-describing-points/js/cards-describing-points.js ***!
  \************************************************************************************************************/
/***/ (function() {

eval("// if (window.matchMedia(\"(max-width: 767px)\").matches) {\r\n//     $('.cards-describing-points .card-data-container .cmp-container').slick({\r\n//         slidesToShow: 1.5,\r\n//         infinite: false,\r\n//         dots: true,\r\n//         arrows: false,\r\n//         fade: false,\r\n//     });\r\n// }\r\n\r\n$(document).ready(function () {\r\n  function setBoundries(slick, state) {\r\n    if (state === \"default\") {\r\n      slick.find(\"ul.slick-dots li\").eq(4).addClass(\"n-small-1\");\r\n    }\r\n  }\r\n\r\n  // Slick Selector.\r\n  var slickSlider = $(\r\n    \".cards-describing-points .card-data-container .cmp-container\"\r\n  );\r\n  var maxDots = 4;\r\n  var transformXIntervalNext = -18;\r\n  var transformXIntervalPrev = 18;\r\n\r\n  slickSlider.on(\"init\", function (event, slick) {\r\n    $(this)\r\n      .find(\"ul.slick-dots\")\r\n      .wrap(\"<div class='slick-dots-container'></div>\");\r\n    $(this)\r\n      .find(\"ul.slick-dots li\")\r\n      .each(function (index) {\r\n        $(this).addClass(\"dot-index-\" + index);\r\n      });\r\n    $(this).find(\"ul.slick-dots\").css(\"transform\", \"translateX(0)\");\r\n    setBoundries($(this), \"default\");\r\n  });\r\n\r\n  var transformCount = 0;\r\n  slickSlider.on(\r\n    \"beforeChange\",\r\n    function (event, slick, currentSlide, nextSlide) {\r\n      var totalCount = $(this).find(\".slick-dots li\").length;\r\n      if (totalCount > maxDots) {\r\n        if (nextSlide > currentSlide) {\r\n          if (\r\n            $(this)\r\n              .find(\"ul.slick-dots li.dot-index-\" + nextSlide)\r\n              .hasClass(\"n-small-1\")\r\n          ) {\r\n            if (\r\n              !$(this).find(\"ul.slick-dots li:last-child\").hasClass(\"n-small-1\")\r\n            ) {\r\n              transformCount = transformCount + transformXIntervalNext;\r\n              $(this)\r\n                .find(\"ul.slick-dots li.dot-index-\" + nextSlide)\r\n                .removeClass(\"n-small-1\");\r\n              var nextSlidePlusOne = nextSlide + 1;\r\n              $(this)\r\n                .find(\"ul.slick-dots li.dot-index-\" + nextSlidePlusOne)\r\n                .addClass(\"n-small-1\");\r\n              $(this)\r\n                .find(\"ul.slick-dots\")\r\n                .css(\"transform\", \"translateX(\" + transformCount + \"px)\");\r\n              var pPointer = nextSlide - 3;\r\n              var pPointerMinusOne = pPointer - 1;\r\n              $(this)\r\n                .find(\"ul.slick-dots li\")\r\n                .eq(pPointerMinusOne)\r\n                .removeClass(\"p-small-1\");\r\n              $(this)\r\n                .find(\"ul.slick-dots li\")\r\n                .eq(pPointer)\r\n                .addClass(\"p-small-1\");\r\n            }\r\n          }\r\n        } else {\r\n          if (\r\n            $(this)\r\n              .find(\"ul.slick-dots li.dot-index-\" + nextSlide)\r\n              .hasClass(\"p-small-1\")\r\n          ) {\r\n            if (\r\n              !$(this)\r\n                .find(\"ul.slick-dots li:first-child\")\r\n                .hasClass(\"p-small-1\")\r\n            ) {\r\n              transformCount = transformCount + transformXIntervalPrev;\r\n              $(this)\r\n                .find(\"ul.slick-dots li.dot-index-\" + nextSlide)\r\n                .removeClass(\"p-small-1\");\r\n              var nextSlidePlusOne = nextSlide - 1;\r\n              $(this)\r\n                .find(\"ul.slick-dots li.dot-index-\" + nextSlidePlusOne)\r\n                .addClass(\"p-small-1\");\r\n              $(this)\r\n                .find(\"ul.slick-dots\")\r\n                .css(\"transform\", \"translateX(\" + transformCount + \"px)\");\r\n              var nPointer = currentSlide + 3;\r\n              var nPointerMinusOne = nPointer - 1;\r\n              $(this)\r\n                .find(\"ul.slick-dots li\")\r\n                .eq(nPointer)\r\n                .removeClass(\"n-small-1\");\r\n              $(this)\r\n                .find(\"ul.slick-dots li\")\r\n                .eq(nPointerMinusOne)\r\n                .addClass(\"n-small-1\");\r\n            }\r\n          }\r\n        }\r\n      }\r\n    }\r\n  );\r\n\r\n  if (window.matchMedia(\"(max-width: 767px)\").matches) {\r\n    $(\".cards-describing-points .card-data-container .cmp-container\").slick({\r\n      slidesToShow: 3,\r\n      slidesToScroll: 1,\r\n      infinite: false,\r\n      dots: false,\r\n      arrows: true,\r\n      responsive: [\r\n        {\r\n          breakpoint: 1024,\r\n          settings: {\r\n            slidesToShow: 3,\r\n            slidesToScroll: 1,\r\n\r\n          }\r\n        },\r\n        {\r\n          breakpoint: 768,\r\n          settings: {\r\n            slidesToShow: 1.18,\r\n            arrows: false,\r\n            dots: true,\r\n            slidesToScroll: 1\r\n          }\r\n        }]\r\n    });\r\n  }\r\n});\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/product/category/cards-describing-points/js/cards-describing-points.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/product/category/cards-describing-points/main.ts");
/******/ 	
/******/ })()
;