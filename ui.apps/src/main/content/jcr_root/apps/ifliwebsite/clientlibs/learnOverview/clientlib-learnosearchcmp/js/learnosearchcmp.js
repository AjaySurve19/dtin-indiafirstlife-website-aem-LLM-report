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

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_learnOverview_learnosearchcmp_css_learnosearchcmp_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/css/learnosearchcmp.scss */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/css/learnosearchcmp.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_learnOverview_learnosearchcmp_js_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_learnOverview_learnosearchcmp_js_biz_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_learnOverview_learnosearchcmp_js_learnosearchcmp_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/learnosearchcmp.js */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/learnosearchcmp.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_learnOverview_learnosearchcmp_js_render_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js\");\n\r\n\r\n\r\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/common/common-style/js/replace-domain.js":
/*!******************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/common/common-style/js/replace-domain.js ***!
  \******************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"replaceDomain\": function() { return /* binding */ replaceDomain; }\n/* harmony export */ });\nfunction replaceDomain(url) { \r\n    let domainpagepath = document.querySelector(\"#doaminroot\");\r\n    let path = url.replace(\".html\",\"\").replace(domainpagepath.getAttribute(\"data-contentroot\"), domainpagepath.getAttribute(\"data-domain\"));\r\n    if (window.location.href.includes(\"wcmmode=disabled\")) { \r\n        path=path+\".html\"\r\n    }\r\n    return path;\r\n\r\n}\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/common/common-style/js/replace-domain.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js":
/*!*****************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js ***!
  \*****************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"callGetSearchApiCallBlogs\": function() { return /* binding */ callGetSearchApiCallBlogs; }\n/* harmony export */ });\n/* harmony import */ var _biz__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./biz */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js\");\n\r\n\r\nfunction callGetSearchApiCallBlogs(currentElement) {\r\n    return new Promise(function (resolve, reject) {\r\n        let apiUrl = apiConfig.blogs;\r\n        var requestData = (0,_biz__WEBPACK_IMPORTED_MODULE_0__.searchReqObj)(currentElement);\r\n\r\n        var requestJson = {\r\n            \"requestJson\": requestData,\r\n        };\r\n\r\n        callPostAPI(apiUrl, requestJson, \"form\").then(function (resp) {\r\n            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {\r\n                var response = resp.responseJson;\r\n                resolve(response);\r\n            } else {\r\n                reject(resp.responseJson);\r\n            }\r\n        }).catch(function (err) {\r\n            console.error(err);\r\n        });\r\n    });\r\n}\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js":
/*!*****************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js ***!
  \*****************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"getAllCardDetails\": function() { return /* binding */ getAllCardDetails; },\n/* harmony export */   \"searchReqObj\": function() { return /* binding */ searchReqObj; }\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js\");\n\r\n\r\n/* generateUnclaimAount request */\r\nfunction searchReqObj(currentElement) {\r\n\r\n    let searchReqObj = {};\r\n    let basePagePath = currentElement.data('basepagepath');\r\n    let identifier = currentElement.data('identifier');\r\n    let count = currentElement.data('count');\r\n    searchReqObj = {\r\n        \"data\": {\r\n            \"data\": {\r\n                \"identifier\": identifier,\r\n                \"tagList\": [\"\"],\r\n                \"count\": \"\",\r\n                \"basepagepath\": basePagePath,\r\n                \"specificpath\": \"\",\r\n                \"pagepath\": \"\",\r\n                \"blogpage\": \"\",\r\n                \"pagetags\": \"\",\r\n                \"blogpagepath\": \"\"\r\n            }\r\n        }\r\n    }\r\n\r\n    return searchReqObj;\r\n}\r\n\r\nfunction getAllCardDetails(cardObj, inputValue, identifier, visibleCount) {\r\n    // Extract all blog tags from the array of blog posts\r\n    $(`[data-identifier=${identifier}] .cards_wrapper`).removeClass('cloned');\r\n\r\n    if (identifier === 'Blogs') {\r\n        const allBlogTags = cardObj.reduce((tags, post) => {\r\n            post.blogtags.forEach(tag => {\r\n                if (!tags.includes(tag)) {\r\n                    tags.push(tag.toLowerCase());\r\n                }\r\n            });\r\n            return tags;\r\n        }, []);\r\n\r\n        // Create an object to store filtered blog posts for each tag\r\n        const filteredBlogPostsByTag = {};\r\n\r\n        // Initialize the object with an empty array for \"All\" tag\r\n        filteredBlogPostsByTag['all'] = [];\r\n\r\n        // Initialize the object with empty arrays for each tag\r\n        allBlogTags.forEach(tag => {\r\n            filteredBlogPostsByTag[tag] = [];\r\n        });\r\n\r\n        // Iterate over each blog post and assign it to the appropriate tag array\r\n        cardObj.forEach(post => {\r\n            post.blogtags.forEach(tag => {\r\n                if (allBlogTags.includes(tag)) {\r\n                    filteredBlogPostsByTag[tag].push(post);\r\n                }\r\n            });\r\n            // Also push the post to the \"All\" tag array\r\n            filteredBlogPostsByTag['all'].push(post);\r\n        });\r\n        console.log(filteredBlogPostsByTag);\r\n        (0,_render__WEBPACK_IMPORTED_MODULE_0__.renderBlogsData)(filteredBlogPostsByTag, inputValue, identifier, visibleCount);\r\n    }\r\n\r\n    if (identifier === 'podcast' || identifier === 'videos') {\r\n        (0,_render__WEBPACK_IMPORTED_MODULE_0__.renderBlogsData)(cardObj, inputValue, identifier, visibleCount);\r\n        console.log(cardObj);\r\n    }\r\n\r\n}\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/learnosearchcmp.js":
/*!*****************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/learnosearchcmp.js ***!
  \*****************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"videopopupreinit\": function() { return /* binding */ videopopupreinit; }\n/* harmony export */ });\n/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/api.js\");\n/* harmony import */ var _biz__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./biz */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/biz.js\");\n\r\n\r\n\r\nvar imgElement = document.querySelector('.right-icon-place');\r\nvar emailElements = document.querySelector(\".learn-bannersearch-input\");\r\n\r\n\r\nif (emailElements) { // Check if the element is found\r\n    emailElements.addEventListener(\"input\", function (event) {\r\n        // Check if the input has a value\r\n        if (emailElements.value.trim() !== '') {\r\n            imgElement.style.display = 'block'; // Display the cross image\r\n\r\n        } else {\r\n            imgElement.style.display = 'none';  // Hide the cross image\r\n        }\r\n    });\r\n}\r\n\r\n\r\nif (imgElement != null) {\r\n    imgElement.addEventListener('click', function (event) {\r\n        // Clear the input value\r\n        imgElement.style.display = 'none';\r\n        if (document.querySelector('.learn-bannersearch-input') != null) {\r\n\r\n            document.querySelector('.learn-bannersearch-input').value = \"\";\r\n            $('.apiData').remove();\r\n            $('.cloned').removeClass('dsp-none');\r\n        }\r\n    });\r\n}\r\n\r\n$(document).ready(function () {\r\n\r\n    // Get the current URL\r\n    const currentUrl = window.location.href;\r\n\r\n    // Create a URLSearchParams object with the query parameters\r\n    const searchParams = new URLSearchParams(new URL(currentUrl).search);\r\n\r\n    // Get the value of a specific query parameter\r\n    const resultValue = searchParams.get('result');\r\n    $('.learn-bannersearch-input')[0].value = resultValue;\r\n    if (resultValue !== \"\" && resultValue !== undefined && resultValue !== null) {\r\n        $('.learnOverview__cards_section').each(function () {\r\n            let currentElement = $(this);\r\n            let identifier = currentElement.data('identifier');\r\n            let visibleCount = currentElement.data('count');\r\n            (0,_api__WEBPACK_IMPORTED_MODULE_0__.callGetSearchApiCallBlogs)(currentElement).then(function (res) {\r\n                // console.log(res)\r\n                let dataDetails = res?.details;\r\n\r\n                (0,_biz__WEBPACK_IMPORTED_MODULE_1__.getAllCardDetails)(dataDetails, resultValue, identifier, visibleCount);\r\n            }).catch(function (error) {\r\n                console.error(error);\r\n            });\r\n        })\r\n    }\r\n\r\n    $('.learnoview-bannerbtn').on('click', function () {\r\n        let inputValue = $(this).prev().find('.learn-bannersearch-input').val().toLowerCase().trim();\r\n\r\n        $('.learnOverview__cards_section').each(function () {\r\n            let currentElement = $(this);\r\n            let identifier = currentElement.data('identifier');\r\n            let visibleCount = currentElement.data('count');\r\n            (0,_api__WEBPACK_IMPORTED_MODULE_0__.callGetSearchApiCallBlogs)(currentElement).then(function (res) {\r\n                // console.log(res)\r\n                let dataDetails = res?.details;\r\n\r\n                $('.learno-tabs a').each(function () {\r\n                    const href = $(this).attr('href');\r\n                    if (href) {\r\n                        try {\r\n                            const updatedHref = new URL(href, window.location.origin);\r\n                            updatedHref.searchParams.set('result', inputValue);\r\n\r\n                            // Set the updated href to the <a> element without converting to string\r\n                            $(this).attr('href', updatedHref.href);\r\n                        } catch (error) {\r\n                            console.error('Error processing URL:', error);\r\n                        }\r\n                    }\r\n                });\r\n\r\n                (0,_biz__WEBPACK_IMPORTED_MODULE_1__.getAllCardDetails)(dataDetails, inputValue, identifier, visibleCount);\r\n            }).catch(function (error) {\r\n                console.error(error);\r\n            });\r\n        })\r\n\r\n    })\r\n\r\n\r\n    $('.learn-bannersearch-input').on('input', function () {\r\n        if ($(this).val().length == \"\") {\r\n            $('.apiData').remove();\r\n            $('.cards_wrapper').removeClass('dsp-none');\r\n            if ($('.checked').length > 0) {\r\n                $('.viewMore').removeClass('dsp-none').addClass('dsp-block');\r\n            } else {\r\n                $('.viewMore').removeClass('dsp-block').addClass('dsp-none');\r\n            }\r\n        } else {\r\n            // var searchTerm = $(this).val(); // Get the search term from input field\r\n            // // Check if the search term has a minimum of two characters\r\n            // if (searchTerm.length >= 2) {\r\n            //   searchAndFilter(searchTerm); // Call search function with the search term\r\n            // } else {\r\n            //   // If the search term has less than two characters, clear the search results\r\n            //   $('.apiData .card').show(); // Show all contents\r\n            // }\r\n        }\r\n    })\r\n\r\n})\r\n\r\nfunction videopopupreinit() {\r\n    // Open the video popup\r\n    function openPopup(link) {\r\n        const videoPopupIframe = document.querySelector('#videoPopup iframe');\r\n        videoPopupIframe.setAttribute('src', link);\r\n        document.querySelector('#videoPopup').style.display = 'block';\r\n        document.body.style.overflow = 'hidden';\r\n    }\r\n\r\n    // Close the video popup \r\n    function closePopup() {\r\n        const videoPopupIframe = document.querySelector('#videoPopup iframe');\r\n        videoPopupIframe.setAttribute('src', '');\r\n        document.getElementById('videoPopup').style.display = 'none';\r\n        document.body.style.overflow = 'visible';\r\n    }\r\n\r\n    // Close the video popup if the overlay is clicked\r\n    window.addEventListener('click', function (event) {\r\n        if (event.target === document.getElementById('videoPopup')) {\r\n            closePopup();\r\n        }\r\n    });\r\n\r\n    // Add onclick functionality for elements with the data-video-link attribute\r\n    document.querySelectorAll('[data-video-link]').forEach(function (element) {\r\n        element.onclick = function (e) {\r\n            var link = e.currentTarget.getAttribute('data-video-link');\r\n            openPopup(link);\r\n        };\r\n    });\r\n}\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/learnosearchcmp.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js":
/*!********************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js ***!
  \********************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"renderBlogsData\": function() { return /* binding */ renderBlogsData; }\n/* harmony export */ });\n/* harmony import */ var _common_common_style_js_replace_domain__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../common/common-style/js/replace-domain */ \"./src/main/webpack/clientlibs/common/common-style/js/replace-domain.js\");\n/* harmony import */ var _learnosearchcmp__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./learnosearchcmp */ \"./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/learnosearchcmp.js\");\n\r\n\r\nfunction renderBlogsData(cardObj, searchInputVal, identifier, visibleCount) {\r\n    // Remove existing .apiData elements\r\n\r\n    const sectionWrapper = $(`[data-identifier=${identifier}] .cards_wrapper`);\r\n\r\n    // Check if the .cards_wrapper with data-id exists before proceeding\r\n    if (sectionWrapper.length > 0) {\r\n        if (!sectionWrapper.hasClass('cloned')) {\r\n            const clonedWrapper = createClonedWrapper(sectionWrapper).addClass('apiData');\r\n            if (!sectionWrapper.hasClass('apiData')) {\r\n                sectionWrapper.addClass('dsp-none').after(clonedWrapper);\r\n                $(clonedWrapper).html('').removeClass('dsp-none');\r\n\r\n                // Add a class to indicate that cloning has been performed for this section\r\n                sectionWrapper.addClass('cloned');\r\n            }\r\n            $(`[data-identifier=${identifier}] .cards_wrapper.apiData`).html('');\r\n        }\r\n\r\n        // Get the active tag value\r\n        let tagValue = '';\r\n        $('.tagTag').each(function () {\r\n            if ($(this).prev().hasClass('active')) {\r\n                tagValue = $(this).val();\r\n                return false; // Exit the loop once the active tag is found\r\n            }\r\n        });\r\n\r\n        // Process card objects only once per sectionWrapper\r\n        processCardObjects(cardObj, searchInputVal, identifier, $(`[data-identifier=${identifier}] .apiData`), tagValue, visibleCount);\r\n    } else {\r\n        console.log(`No .cards_wrapper element with data-id found in section`);\r\n    }\r\n}\r\n\r\nfunction createClonedWrapper(sectionWrapper) {\r\n    const clonedWrapper = $(sectionWrapper).clone();\r\n    return clonedWrapper;\r\n}\r\n\r\nfunction processCardObjects(cardObj, searchInputVal, identifier, sectionWrapper, tagValue, visibleCount) {\r\n    let hasResults = false;\r\n    // console.log(cardObj);\r\n\r\n    // Get the filtered card objects based on the identifier\r\n    const filteredCardObj = (identifier === 'Blogs' && cardObj.hasOwnProperty(tagValue)) ? cardObj[tagValue] : cardObj;\r\n\r\n    let searchValueIncludedArray = []; // Array to store whether search value is included for each card\r\n    // Iterate through each card element in the filtered cardObj\r\n    filteredCardObj.forEach(function (cardEle, index) {\r\n\r\n        const isSearchValueIncluded = includesSearchValue(cardEle, searchInputVal);\r\n        searchValueIncludedArray.push(isSearchValueIncluded);\r\n\r\n        let trueCount = searchValueIncludedArray.filter(value => value === true).length;\r\n\r\n        var isHidden = \"\";\r\n        if (visibleCount !== \"\" && trueCount > visibleCount) {\r\n            isHidden = 'dsp-none ' + index;\r\n        }\r\n        if (searchValueIncludedArray.length > 0) {\r\n            const html = generateCardHTML(cardEle, searchInputVal, isHidden);\r\n            if (html !== \"\") {\r\n                $(sectionWrapper).append(html); // Append to the section wrapper\r\n                hasResults = true;\r\n            }\r\n        }\r\n    });\r\n\r\n    let trueCount = searchValueIncludedArray.filter(value => value === true).length;\r\n\r\n    if ((searchValueIncludedArray.length > 0 && trueCount <= visibleCount)) {\r\n        $(sectionWrapper).parent().find('.viewMore').removeClass('dsp-block').addClass('dsp-none');\r\n    } else {\r\n        $(sectionWrapper).parent().find('.viewMore').removeClass('dsp-none').addClass('dsp-block');\r\n    }\r\n\r\n    (0,_learnosearchcmp__WEBPACK_IMPORTED_MODULE_1__.videopopupreinit)();\r\n    // If no results found and the message does not already exist, append \"No Result Found\" message to the correct section wrapper\r\n    if (!hasResults && $(sectionWrapper).find('#noResultsMessage').length === 0) {\r\n        $(sectionWrapper).append('<div id=\"noResultsMessage\">No Result Found</div>');\r\n        $(sectionWrapper).parent().find('.viewMore').removeClass('dsp-block').addClass('dsp-none');\r\n    }\r\n\r\n}\r\n\r\nfunction generateCardHTML(data, searchInputVal, isHidden) {\r\n    const isSearchValueIncluded = includesSearchValue(data, searchInputVal);\r\n    let featuredImage = data.featuredImage ? data.featuredImage : data.podcastimage ? data.podcastimage : '';\r\n    let pageUrl = data.hasOwnProperty('pageurl') ? data.pageurl :\"\";\r\n    let title = data.blogtitle ? data.blogtitle : data.podcasttitle ? data.podcasttitle : '';\r\n    let authorName = data.authorName ? data.authorName : data.poddesc ? data.poddesc : '';\r\n    let blogDate = data.blog_date ? data.blog_date : data.podcastdate ? data.podcastdate : '';\r\n    let viewcount = data.hasOwnProperty(\"viewcount\") && data.viewcount != '' ? '• ' + data.viewcount + ' Views' : '';\r\n    let blogDesc = data.blog_desc ? data.blog_desc : '';\r\n    let podcastaudio = data.podcastaudio ? data.podcastaudio : '';\r\n    let youtubeId = data.hasOwnProperty('youtubeId') ? 'https://www.youtube.com/embed/' + data.youtubeId : '';\r\n\r\n    let videostring = '';\r\n    if (youtubeId != null && youtubeId != undefined && youtubeId != '') {\r\n        videostring = '<div class=\"card_img-section card_video-section\" data-video-link=\"' + youtubeId + '\">';\r\n    } else {\r\n        videostring = '<div class=\"card_img-section card_video-section\">';\r\n    }\r\n    videostring += '<img src = \"' + featuredImage + '\" alt = \"card-image\" class=\"card-img\">'\r\n    videostring += '</div>'\r\n    let hrefattr = '';\r\n    if (pageUrl != '') {\r\n        hrefattr = 'href=' +(0,_common_common_style_js_replace_domain__WEBPACK_IMPORTED_MODULE_0__.replaceDomain) (pageUrl);\r\n    }\r\n\r\n    if (isSearchValueIncluded && (featuredImage || pageUrl || title || authorName || blogDate || viewcount || blogDesc || podcastaudio)) {\r\n        return `\r\n            <a class=\"card ${isHidden}\" ${hrefattr}>\r\n                ${videostring}\r\n                <div class=\"card_content-section\">\r\n                    <span class=\"card_title\">${title}</span>\r\n                    <div class=\"card-details\">\r\n                        <span>By ${authorName}</span>\r\n                        <span>• ${blogDate}</span>\r\n                        <span> ${viewcount} Views</span>\r\n                    </div>\r\n                   \r\n                </div>\r\n            </a>`;\r\n        // <div class=\"card-description\"><p>${blogDesc}</p></div>\r\n    } else {\r\n        return \"\";\r\n    }\r\n}\r\n\r\nfunction includesSearchValue(data, searchInputVal) {\r\n    return Object.values(data).some(value => {\r\n        if (typeof value === \"string\" && value.toLowerCase().includes(searchInputVal.toLowerCase())) {\r\n            return true;\r\n        }\r\n        if (Array.isArray(value) && value.some(item => typeof item === \"string\" && item.toLowerCase().includes(searchInputVal.toLowerCase()))) {\r\n            return true;\r\n        }\r\n        return false;\r\n    });\r\n}\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/learnOverview/learnosearchcmp/js/render.js?");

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