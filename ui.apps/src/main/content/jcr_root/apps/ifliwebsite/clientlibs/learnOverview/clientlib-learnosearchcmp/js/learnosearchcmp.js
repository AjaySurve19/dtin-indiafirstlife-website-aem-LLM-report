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

/***/ "./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/css/learnosearchcmp.scss":
/*!********************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/css/learnosearchcmp.scss ***!
  \********************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/css/learnosearchcmp.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/main.ts":
/*!***************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/main.ts ***!
  \***************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_IFL_Website_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_learnOverview_learnosearchcmp_css_learnosearchcmp_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/css/learnosearchcmp.scss */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/css/learnosearchcmp.scss\");\n/* harmony import */ var D_IFL_Website_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_learnOverview_learnosearchcmp_js_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js\");\n/* harmony import */ var D_IFL_Website_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_learnOverview_learnosearchcmp_js_biz_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js\");\n/* harmony import */ var D_IFL_Website_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_learnOverview_learnosearchcmp_js_learnosearchcmp_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/learnosearchcmp.js */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/learnosearchcmp.js\");\n/* harmony import */ var D_IFL_Website_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_learnOverview_learnosearchcmp_js_render_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js\");\n\r\n\r\n\r\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js":
/*!*****************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js ***!
  \*****************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"callGetSearchApiCallBlogs\": function() { return /* binding */ callGetSearchApiCallBlogs; }\n/* harmony export */ });\n/* harmony import */ var _biz__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./biz */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js\");\n\r\n\r\nfunction callGetSearchApiCallBlogs() {\r\n    return new Promise(function (resolve, reject) {\r\n        let apiUrl = apiConfig.blogs;\r\n        var requestData = (0,_biz__WEBPACK_IMPORTED_MODULE_0__.searchReqObj)();\r\n\r\n        var requestJson = {\r\n            \"requestJson\": requestData,\r\n        };\r\n\r\n        callPostAPI(apiUrl, requestJson, \"form\").then(function (resp) {\r\n            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {\r\n                var response = resp.responseJson;\r\n                resolve(response);\r\n            } else {\r\n                reject(resp.responseJson);\r\n            }\r\n        }).catch(function (err) {\r\n            console.error(err);\r\n        });\r\n    });\r\n}\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js":
/*!*****************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js ***!
  \*****************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"getAllCardDetails\": function() { return /* binding */ getAllCardDetails; },\n/* harmony export */   \"searchReqObj\": function() { return /* binding */ searchReqObj; }\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js\");\n\r\n\r\n/* generateUnclaimAount request */\r\nfunction searchReqObj() {\r\n\r\n    let searchReqObj = {};\r\n    searchReqObj = {\r\n        \"data\": {\r\n            \"data\": {\r\n                \"identifier\": \"Blogs\",\r\n                \"tagList\": [\"\"],\r\n                \"count\": \"\",\r\n                \"basepagepath\": \"/content/ifliwebsite/in/en/knowledge-center/blog\",\r\n                \"specificpath\": \"\",\r\n                \"pagepath\": \"\",\r\n                \"blogpage\": \"\",\r\n                \"pagetags\": \"\",\r\n                \"blogpagepath\": \"\"\r\n            }\r\n        }\r\n    }\r\n\r\n    return searchReqObj;\r\n}\r\n\r\nfunction getAllCardDetails(cardObj, inputValue) {\r\n    // console.log(cardObj);\r\n    (0,_render__WEBPACK_IMPORTED_MODULE_0__.renderBlogsData)(cardObj, inputValue);\r\n\r\n    // Extract all blog tags from the array of blog posts\r\n    const allBlogTags = cardObj.reduce((tags, post) => {\r\n        post.blogtags.forEach(tag => {\r\n            if (!tags.includes(tag)) {\r\n                tags.push(tag);\r\n            }\r\n        });\r\n        return tags;\r\n    }, []);\r\n\r\n    const blogPosts = cardObj\r\n    const tagsToFilter = allBlogTags\r\n\r\n    // Create an object to store filtered blog posts for each tag\r\n    const filteredBlogPostsByTag = {};\r\n\r\n    // Initialize the object with empty arrays for each tag\r\n    tagsToFilter.forEach(tag => {\r\n        filteredBlogPostsByTag[tag] = [];\r\n    });\r\n\r\n    // Iterate over each blog post and assign it to the appropriate tag array\r\n    blogPosts.forEach(post => {\r\n        post.blogtags.forEach(tag => {\r\n            if (tagsToFilter.includes(tag)) {\r\n                filteredBlogPostsByTag[tag].push(post);\r\n            }\r\n        });\r\n    });\r\n\r\n    // renderBlogsData(filteredBlogPostsByTag);\r\n    // console.log(filteredBlogPostsByTag);\r\n\r\n}\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/learnosearchcmp.js":
/*!*****************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/learnosearchcmp.js ***!
  \*****************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js\");\n/* harmony import */ var _biz__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./biz */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js\");\n\r\n\r\n\r\nvar imgElement = document.querySelector('.right-icon-place');\r\nvar emailElements = document.querySelector(\".learn-bannersearch-input\");\r\n\r\n\r\nif (emailElements) { // Check if the element is found\r\n    emailElements.addEventListener(\"input\", function (event) {\r\n        // Check if the input has a value\r\n        if (emailElements.value.trim() !== '') {\r\n            imgElement.style.display = 'block'; // Display the cross image\r\n\r\n        } else {\r\n            imgElement.style.display = 'none';  // Hide the cross image\r\n        }\r\n    });\r\n}\r\n\r\n\r\nif (imgElement != null) {\r\n    imgElement.addEventListener('click', function (event) {\r\n        // Clear the input value\r\n        imgElement.style.display = 'none';\r\n        if (document.querySelector('.learn-bannersearch-input') != null) {\r\n\r\n            document.querySelector('.learn-bannersearch-input').value = \"\";\r\n            $('.apiData').remove();\r\n            $('.modelData').removeClass('dsp-none');\r\n        }\r\n    });\r\n}\r\n\r\n$(document).ready(function () {\r\n\r\n    // Get the current URL\r\n    const currentUrl = window.location.href;\r\n\r\n    // Create a URLSearchParams object with the query parameters\r\n    const searchParams = new URLSearchParams(new URL(currentUrl).search);\r\n\r\n    // Get the value of a specific query parameter\r\n    const resultValue = searchParams.get('result');\r\n\r\n    $('.learnoview-bannerbtn').on('click', function () {\r\n        let inputValue = $(this).prev().find('.learn-bannersearch-input').val();\r\n\r\n        (0,_api__WEBPACK_IMPORTED_MODULE_0__.callGetSearchApiCallBlogs)().then(function (res) {\r\n            // console.log(res)\r\n            let dataDetails = res?.details;\r\n\r\n            $('.learno-tabs a').each(function () {\r\n                const href = $(this).attr('href');\r\n                if (href) {\r\n                    try {\r\n                        const updatedHref = new URL(href, window.location.origin);\r\n                        updatedHref.searchParams.set('result', inputValue);\r\n\r\n                        // Set the updated href to the <a> element without converting to string\r\n                        $(this).attr('href', updatedHref.href);\r\n                    } catch (error) {\r\n                        console.error('Error processing URL:', error);\r\n                    }\r\n                }\r\n            });\r\n\r\n            (0,_biz__WEBPACK_IMPORTED_MODULE_1__.getAllCardDetails)(dataDetails, inputValue);\r\n        })\r\n            .catch(function (error) {\r\n                console.error(error);\r\n            });\r\n    })\r\n\r\n\r\n    if (resultValue !== \"\" && resultValue !== undefined && resultValue !== null) {\r\n        (0,_api__WEBPACK_IMPORTED_MODULE_0__.callGetSearchApiCallBlogs)().then(function (res) {\r\n            // console.log(res)\r\n            let dataDetails = res?.details;\r\n\r\n            (0,_biz__WEBPACK_IMPORTED_MODULE_1__.getAllCardDetails)(dataDetails, resultValue);\r\n        })\r\n            .catch(function (error) {\r\n                console.error(error);\r\n            });\r\n    }\r\n\r\n\r\n    $('.learn-bannersearch-input').on('input', function () {\r\n        if ($(this).val().length == \"\") {\r\n            $('.apiData').remove();\r\n            $('.modelData').removeClass('dsp-none');\r\n        } else {\r\n            // var searchTerm = $(this).val(); // Get the search term from input field\r\n            // // Check if the search term has a minimum of two characters\r\n            // if (searchTerm.length >= 2) {\r\n            //   searchAndFilter(searchTerm); // Call search function with the search term\r\n            // } else {\r\n            //   // If the search term has less than two characters, clear the search results\r\n            //   $('.apiData .card').show(); // Show all contents\r\n            // }\r\n        }\r\n    })\r\n\r\n})\r\n\r\n// Function to handle search and show/hide elements\r\nfunction searchAndFilter(searchTerm) {\r\n    // Convert search term to lowercase for case-insensitive comparison\r\n    searchTerm = searchTerm.toLowerCase();\r\n\r\n    // Variable to track if any content was shown\r\n    var contentShown = false;\r\n\r\n    // Loop through each innerTab_table-content\r\n    $('.apiData .card').each(function () {\r\n        var content = $(this).text().toLowerCase(); // Use $(this) to reference the current element\r\n        // Check if search term exists in the content of the current element\r\n        if (content.includes(searchTerm)) {\r\n            $(this).show(); // Show the current content if the search term is found\r\n            contentShown = true; // Set the flag to true\r\n        } else {\r\n            $(this).hide(); // Hide the current content if the search term is not found\r\n        }\r\n    });\r\n\r\n    // Check if any content was shown\r\n    if (!contentShown) {\r\n        // If no content was shown, display \"No results found\" message\r\n        $('#noResultsMessage').show();\r\n    } else {\r\n        // If content was shown, hide \"No results found\" message\r\n        $('#noResultsMessage').hide();\r\n    }\r\n}\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/learnosearchcmp.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js":
/*!********************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js ***!
  \********************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"renderBlogsData\": function() { return /* binding */ renderBlogsData; }\n/* harmony export */ });\nfunction renderBlogsData(cardObj, searchInputVal) {\r\n    // Remove existing .apiData elements\r\n\r\n    $('.learnOverview__cards_section').each(function () {\r\n        const sectionId = $(this).attr('id');\r\n        const sectionWrapper = $(`#${sectionId} .cards_wrapper`);\r\n        sectionWrapper.removeClass('cloned');\r\n\r\n        // Check if the .cards_wrapper with data-id exists before proceeding\r\n        if (sectionWrapper.length > 0) {\r\n            // Check if the cloning has already been performed for this section\r\n            if (!sectionWrapper.hasClass('cloned')) {\r\n                const clonedWrapper = createClonedWrapper(sectionId).addClass('apiData');\r\n                sectionWrapper.addClass('modelData').addClass('dsp-none').after(clonedWrapper);\r\n                $('.apiData').html('').removeClass('dsp-none');\r\n\r\n                // Add a class to indicate that cloning has been performed for this section\r\n                sectionWrapper.addClass('cloned');\r\n\r\n                // Process card objects only once per sectionWrapper\r\n                processCardObjects(cardObj, searchInputVal);\r\n            }\r\n        } else {\r\n            console.log(`No .cards_wrapper element with data-id found in section ${sectionId}`);\r\n        }\r\n    });\r\n\r\n    // if (!hasResults) {\r\n    //     $('.apiData').append('<div id=\"noResultsMessage\">No Result Found</div>');\r\n    // }\r\n}\r\n\r\nfunction createClonedWrapper(sectionId) {\r\n    const clonedWrapper = $(`#${sectionId} .cards_wrapper`).clone();\r\n    return clonedWrapper;\r\n}\r\n\r\n\r\nfunction processCardObjects(cardObj, searchInputVal) {\r\n    let hasResults = false;\r\n    cardObj.forEach(function (cardEle) {\r\n        const html = generateCardHTML(cardEle, searchInputVal);\r\n        if (html !== \"\") {\r\n            $('.apiData').append(html);\r\n            hasResults = true;\r\n        }\r\n    });\r\n\r\n    if (!hasResults) {\r\n        $('.apiData').append('<div id=\"noResultsMessage\">No Result Found</div>');\r\n    }\r\n}\r\n\r\nfunction generateCardHTML(data, searchInputVal) {\r\n    const isSearchValueIncluded = includesSearchValue(data, searchInputVal);\r\n\r\n    if (isSearchValueIncluded) {\r\n        return `\r\n            <a class=\"card\" href=\"${data.pageurl}.html\">\r\n                <div class=\"card_img-section card_video-section\">\r\n                    <img src=\"${data.featuredImage}\" alt=\"card-image\" class=\"card-img\">\r\n                </div>\r\n                <div class=\"card_content-section\">\r\n                    <span class=\"card_title\">${data.blogtitle}</span>\r\n                    <div class=\"card-details\">\r\n                        <span>By ${data.authorName}</span>\r\n                        <span>${data.blog_date}</span>\r\n                        <span>${data.viewcount} Views</span>\r\n                    </div>\r\n                    <div class=\"card-description\">\r\n                        <p>${data.blog_desc}</p>\r\n                    </div>\r\n                </div>\r\n            </a>`;\r\n    } else {\r\n        return \"\";\r\n    }\r\n}\r\n\r\nfunction includesSearchValue(data, searchInputVal) {\r\n    return Object.values(data).some(value => {\r\n        if (typeof value === \"string\" && value.toLowerCase().includes(searchInputVal.toLowerCase())) {\r\n            return true;\r\n        }\r\n        if (Array.isArray(value) && value.some(item => typeof item === \"string\" && item.toLowerCase().includes(searchInputVal.toLowerCase()))) {\r\n            return true;\r\n        }\r\n        return false;\r\n    });\r\n}\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/main.ts");
/******/ 	
/******/ })()
;