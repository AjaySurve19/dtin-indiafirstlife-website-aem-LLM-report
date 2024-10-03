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

/***/ "./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/css/treasure-featured-stories.scss":
/*!*******************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/css/treasure-featured-stories.scss ***!
  \*******************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/css/treasure-featured-stories.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/main.ts":
/*!****************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/main.ts ***!
  \****************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_featured_stories_css_treasure_featured_stories_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/css/treasure-featured-stories.scss */ \"./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/css/treasure-featured-stories.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_featured_stories_js_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/api.js */ \"./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/api.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_featured_stories_js_render_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/render.js */ \"./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/render.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_treasure_content_treasure_featured_stories_js_treasure_featured_stories_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/treasure-featured-stories.js */ \"./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/treasure-featured-stories.js\");\n\r\n\r\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/common/common-style/js/replace-domain.js":
/*!******************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/common/common-style/js/replace-domain.js ***!
  \******************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"replaceDomain\": function() { return /* binding */ replaceDomain; }\n/* harmony export */ });\nfunction replaceDomain(url) { \r\n    let domainpagepath = document.querySelector(\"#doaminroot\");\r\n    let path = url.replace(\".html\",\"\").replace(domainpagepath.getAttribute(\"data-contentroot\"), domainpagepath.getAttribute(\"data-domain\"));\r\n    if (window.location.href.includes(\"wcmmode=disabled\")) { \r\n        path=path+\".html\"\r\n    }\r\n    return path;\r\n\r\n}\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/common/common-style/js/replace-domain.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/api.js":
/*!******************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/api.js ***!
  \******************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"treasureapi\": function() { return /* binding */ treasureapi; }\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/render.js\");\n\r\n\r\nfunction treasureapi(identifier) {\r\n\r\n    var requestJson = {\r\n        \"requestJson\": {\r\n            \"data\":\r\n            {\r\n                \"data\": {\r\n                    \"path\": document.querySelector(\".treasure-featured-card .pagepath\").getAttribute(\"name\"),\r\n                    \"isCategory\": true,\r\n                    \"isNameAscending\": \"\",\r\n                    \"isNameDescending\": \"\",\r\n                    \"count\":\"\"\r\n                }\r\n            }\r\n        }\r\n    }\r\n\r\n    let apiUrl = apiConfig.treasurecontent;\r\n    callPostAPI(apiUrl, requestJson,'form').then(function (resp) {\r\n        if (resp.statusCode == 200) {\r\n            var response = resp.responseJson.blogList;\r\n            (0,_render__WEBPACK_IMPORTED_MODULE_0__.rendertreasurecards)(response,identifier);\r\n        }\r\n    }).catch(function (err) {\r\n        console.error(err);\r\n    });\r\n}\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/api.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/render.js":
/*!*********************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/render.js ***!
  \*********************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"rendertreasurecards\": function() { return /* binding */ rendertreasurecards; }\n/* harmony export */ });\n/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ \"./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/api.js\");\n/* harmony import */ var _treasure_featured_stories__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./treasure-featured-stories */ \"./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/treasure-featured-stories.js\");\n/* harmony import */ var _common_common_style_js_replace_domain_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../common/common-style/js/replace-domain.js */ \"./src/main/webpack/clientlibs/common/common-style/js/replace-domain.js\");\n\r\n\r\n\r\n\r\n$('.treasure-featured-card .dropdown_section .dropdown-content li').click(function (element) { \r\n\r\n    (0,_api__WEBPACK_IMPORTED_MODULE_0__.treasureapi)(element.currentTarget.getAttribute(\"data-value\"));\r\n})\r\nfunction rendertreasurecards(response,identifier) { \r\n\r\n    if (identifier == \"recent\") {\r\n        response.sort((a, b) => {\r\n            // Convert date strings to Date objects for comparison\r\n            const dateA = new Date(a.treasuredate);\r\n            const dateB = new Date(b.treasuredate);\r\n            return dateB - dateA; // Compare dates\r\n        });\r\n        \r\n        rendertreasurehtml(response);\r\n\r\n    } else if (identifier == \"popular\") { \r\n        response.sort((a, b) => {\r\n            // First, compare viewcount if both items have it\r\n            if (a.viewcount && b.viewcount) {\r\n                return parseInt(b.viewcount) - parseInt(a.viewcount);\r\n            }\r\n            // If only one item has viewcount, place it before\r\n            else if (a.viewcount) {\r\n                return -1;\r\n            } else if (b.viewcount) {\r\n                return 1;\r\n            }})\r\n        rendertreasurehtml(response)\r\n    }\r\n\r\n}\r\n\r\nfunction rendertreasurehtml(resp) { \r\n\r\n    var innerHTMLdiv = '';\r\n    for (var i = 0; i < resp.length; i++) { \r\n        innerHTMLdiv += ' <div class=\"featured-stories-card-show\">';\r\n        innerHTMLdiv += ' <a href=\"'+(0,_common_common_style_js_replace_domain_js__WEBPACK_IMPORTED_MODULE_2__.replaceDomain)(resp[i].pagepath)+'\" class=\"featured-stories-card\">';\r\n        innerHTMLdiv += '  <img src=\"'+resp[i].treasureimage+'\" alt=\"card-image\">';\r\n        innerHTMLdiv += '<div class=\"feature-description\">';\r\n        innerHTMLdiv += ' <h3  class=\"heading-featured-story\">'+resp[i].treasuretitle+'</h3>';\r\n        // innerHTMLdiv += '<div class=\"featured-para\" data-fullText=\"' + resp[i].treasuredescription + '\">' + resp[i].treasuredescription + '<div class=\"featured-stories-readmore\">Read More</div></div>';\r\n        innerHTMLdiv += '</div>';\r\n        innerHTMLdiv += '</a>';\r\n        innerHTMLdiv += '</div>';\r\n    }\r\n    document.querySelector(\".treasure-featured-card .featured-stories-cards\").innerHTML = innerHTMLdiv;\r\n    (0,_treasure_featured_stories__WEBPACK_IMPORTED_MODULE_1__.toggleParagraphs)();\r\n    (0,_treasure_featured_stories__WEBPACK_IMPORTED_MODULE_1__.featuredreadpara)();\r\n}\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/render.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/treasure-featured-stories.js":
/*!****************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/treasure-featured-stories.js ***!
  \****************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"featuredreadpara\": function() { return /* binding */ featuredreadpara; },\n/* harmony export */   \"handleToggle\": function() { return /* binding */ handleToggle; },\n/* harmony export */   \"toggleParagraphs\": function() { return /* binding */ toggleParagraphs; }\n/* harmony export */ });\nconst toggleBtn = document.getElementById('toggle-btn');\r\nconst paragraphContainer = document.getElementById('paragraph-container');\r\n\r\nconst mobileParagraphsToShow = 4;\r\nlet currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;\r\n\r\nfunction toggleParagraphs() {\r\n    const paragraphs = paragraphContainer.querySelectorAll('.featured-stories-card-show');\r\n    paragraphs.forEach((paragraph, index) => {\r\n        if (index < currentParagraphsToShow) {\r\n            paragraph.classList.add('active');\r\n        } else {\r\n            paragraph.classList.remove('active');\r\n        }\r\n    });\r\n}\r\n\r\nfunction handleToggle() {\r\n    const paragraphs = paragraphContainer.querySelectorAll('.featured-stories-card-show');\r\n    if (toggleBtn.textContent.trim() === 'View All') {\r\n        currentParagraphsToShow += mobileParagraphsToShow;\r\n        if (currentParagraphsToShow >= paragraphs.length) {\r\n            toggleBtn.innerHTML = '<button class=\"treasure-featured-viewall\" id=\"toggle-btn\"><p>View Less</p><img src=\"/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg\" style=\"transform: rotate(180deg);\" alt=\"view-all\"></button>';\r\n        }\r\n            \r\n    toggleParagraphs();\r\n    } else {\r\n        currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;\r\n        toggleBtn.innerHTML = '<button class=\"treasure-featured-viewall\" id=\"toggle-btn\"><p>View All</p><img src=\"/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg\" alt=\"view-all\"></button>';\r\n        toggleParagraphs();\r\n        $('html, body').animate({\r\n            'scrollTop': ($(\".treasure-featured-viewall\").offset().top - 500)\r\n        }, 700);\r\n    }\r\n}\r\n\r\ntoggleBtn.addEventListener('click', handleToggle);\r\n\r\nwindow.addEventListener('resize', function () {\r\n    const paragraphs = paragraphContainer.querySelectorAll('.featured-stories-card-show');\r\n    currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;\r\n    toggleParagraphs();\r\n    if (currentParagraphsToShow >= paragraphs.length) {\r\n        toggleBtn.innerHTML = '<button class=\"treasure-featured-viewall\" id=\"toggle-btn\"><p>View Less</p><img src=\"/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg\" style=\"transform: rotate(180deg);\" alt=\"view-all\"></button>';\r\n    } else {\r\n        toggleBtn.innerHTML = '<button class=\"treasure-featured-viewall\" id=\"toggle-btn\"><p>View All</p><img src=\"/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg\" alt=\"view-all\"></button>';\r\n    }\r\n});\r\n\r\ntoggleParagraphs();\r\ndocument.addEventListener('DOMContentLoaded', function () { \r\n    if (window.innerWidth >= 768) {\r\n        if (document.querySelectorAll(\".treasure-featured-card .featured-stories-cards .featured-stories-card-show\").length <= 8) {\r\n            document.querySelector(\".treasure-featured-card .featured-stories-container .treasure-featured-viewall\").style.display = 'none'\r\n        }\r\n    } else { \r\n        if (document.querySelectorAll(\".treasure-featured-card .featured-stories-cards .featured-stories-card-show\").length <= 4) {\r\n            document.querySelector(\".treasure-featured-card .featured-stories-container .treasure-featured-viewall\").style.display = 'none'\r\n        }\r\n    }\r\n    //featuredreadpara();\r\n});\r\n// read more and read less functionality for featured stories card \r\nfunction featuredreadpara() { \r\n    if (window.matchMedia(\"(max-width: 767px)\").matches) { \r\n        var maxLength = 10; // Maximum number of words to display initially\r\n        var showText = \" Read more\";\r\n        var hideText = \" Read less\";\r\n    \r\n        $(\".feature-description\").each(function () {\r\n            var $content = $(this).find(\".featured-para\").first();\r\n            var content = $content.text().replaceAll(\"\\n\", \"\").replace(\"Read more\", \"\").replace(\"Read less\", \"\").split(' ');\r\n\r\n            // If content exceeds maxLength, truncate and add Read More link\r\n            if (content.length > maxLength) {\r\n                var truncatedText = content.slice(0, maxLength).join(' ');\r\n                $content.data('fullText', content.join(' ')); // Store full text\r\n                $content.text(truncatedText);\r\n                $content.append('<div class=\"featured-stories-readmore\"></div>');\r\n                $content.find(\".featured-stories-readmore\").text(showText);\r\n            } else { \r\n                $content.find(\".featured-stories-readmore\").hide();\r\n            }\r\n        });\r\n       \r\n            // Show full text or truncated text when \"Read more\" is clicked\r\n        // Iterate over each feature-description\r\n    \r\n        $(\".featured-stories-readmore\").click(function (e) {\r\n            tooglereadpara(e);\r\n        });\r\n    }\r\n}\r\nfunction tooglereadpara(e) { \r\n    var maxLength = 10; // Maximum number of words to display initially\r\n    var showText = \" Read more\";\r\n    var hideText = \" Read less\";\r\n    e.preventDefault(); // Prevent the default link behavior\r\n    e.stopPropagation(); // Prevent event propagation\r\n    var $content = $(e.currentTarget).parent(\".featured-para\").first();\r\n    var content =$content.text().replaceAll(\"\\n\",\" \").replace(\"Read more\",\"\").replace(\" Read less\",\"\");\r\n    var fullText = $content.data('fullText').replaceAll(\"\\n\", \" \").trim();\r\n\r\n    if (content.trim() === fullText.trim()) {\r\n        // If showing full text, truncate\r\n        var truncatedText = fullText.split(' ').slice(0, maxLength).join(' ');\r\n        $content.text(truncatedText);\r\n        $content.append('<div class=\"featured-stories-readmore\"> </div>');\r\n        $content.find(\".featured-stories-readmore\").text(showText);\r\n        $content.find(\".featured-stories-readmore\").click(function (e) {\r\n            tooglereadpara(e);\r\n        });\r\n\r\n    } else {\r\n        // If showing truncated text, show full text\r\n        $content.text(fullText);\r\n        $content.append('<div class=\"featured-stories-readmore\"> </div>');\r\n        $content.find(\".featured-stories-readmore\").text(hideText);\r\n        $content.find(\".featured-stories-readmore\").click(function (e) {\r\n            tooglereadpara(e);\r\n        });\r\n\r\n    }\r\n}\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/js/treasure-featured-stories.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/treasure-content/treasure-featured-stories/main.ts");
/******/ 	
/******/ })()
;