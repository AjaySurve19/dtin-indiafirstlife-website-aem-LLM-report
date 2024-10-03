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

/***/ "./src/main/webpack/clientlibs/tenders/css/tenders.scss":
/*!**************************************************************!*\
  !*** ./src/main/webpack/clientlibs/tenders/css/tenders.scss ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/tenders/css/tenders.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/tenders/main.ts":
/*!*****************************************************!*\
  !*** ./src/main/webpack/clientlibs/tenders/main.ts ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_tenders_css_tenders_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/tenders/css/tenders.scss */ \"./src/main/webpack/clientlibs/tenders/css/tenders.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_tenders_js_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/tenders/js/api.js */ \"./src/main/webpack/clientlibs/tenders/js/api.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_tenders_js_biz_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/tenders/js/biz.js */ \"./src/main/webpack/clientlibs/tenders/js/biz.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_tenders_js_biz_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_tenders_js_biz_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_tenders_js_tenders_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/tenders/js/tenders.js */ \"./src/main/webpack/clientlibs/tenders/js/tenders.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_tenders_js_tenders_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_tenders_js_tenders_js__WEBPACK_IMPORTED_MODULE_3__);\n\r\n\r\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/tenders/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/tenders/js/api.js":
/*!*******************************************************!*\
  !*** ./src/main/webpack/clientlibs/tenders/js/api.js ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"yearsFn\": function() { return /* binding */ yearsFn; }\n/* harmony export */ });\nwindow.addEventListener('DOMContentLoaded', function () {\r\n    // $('.tender-info-section .contentfragmentlist').addClass('dsp-none');\r\n    // $('.closed-tenders .contentfragmentlist').addClass('dsp-none');\r\n\r\n    // Call the bonus function with an empty selectedValues object on page load\r\n    yearsFn({});\r\n});\r\n\r\nlet bonusData = []; // Variable to store the received bonus data\r\nlet selectedValues = {}; // Initialize an object to track selected values for each dropdown\r\n\r\nfunction yearsFn(selectedValues) {\r\n    let lang='_locale: \"'+document.getElementsByTagName('html')[0].getAttribute('lang')+'\"';\r\n    var requestBody = {\r\n        query: `{\r\n        tendersList(${lang}){\r\n          items{\r\n            year,\r\n            tenderNo,\r\n                  dept,\r\n            rfqForWebsiteAnalytics,\r\n            finalSubmissionDate,\r\n            tenderPdf {\r\n              html\r\n            }\r\n          }\r\n        }\r\n      }`,\r\n        variables: {}\r\n    }\r\n\r\n    callgraphqlAPI(requestBody)\r\n        .then(function (response) {\r\n            // Store the received bonus data in the bonusData variable\r\n            if (bonusData.length == 0) {\r\n                bonusData = response.data.tendersList.items;\r\n                updateTable(bonusData)\r\n            } else {\r\n                // Update the product name dropdown\r\n                updateProductNameDropdown();\r\n            }\r\n            console.log(bonusData)\r\n        })\r\n        .catch(function (e) {\r\n            console.log(e);\r\n        });\r\n}\r\n\r\ndocument.addEventListener('click', function (event) {\r\n    if (event.target.matches('.dropdown-content li')) {\r\n        event.preventDefault();\r\n        let selectedValue = event.target.textContent.trim();\r\n        let dropType = event.target.getAttribute('data-droptype');\r\n\r\n        selectedValues[dropType] = selectedValue;\r\n\r\n        if (dropType === 'year') {\r\n            $('#showTendersrpfsFor .selectedText').text('Show Tenders/RPFs for :');\r\n            selectedValues['showTendersrpfsFor'] = '';\r\n        }\r\n        var tabs = document.querySelectorAll('.cmp-tabs__tab');\r\n        let tabpanel = document.querySelectorAll(\".cmp-tabs__tabpanel\");\r\n        tabs.forEach(function (tab) {\r\n            tab.classList.remove('cmp-tabs__tab--active');\r\n        });\r\n        document.querySelectorAll(\".cmp-tabs__tabpanel\").forEach(function (tabpanel) {\r\n            tabpanel.classList.remove('cmp-tabs__tabpanel--active');\r\n        });\r\n        if (tabs.length > 0) {\r\n            tabs[0].classList.add('cmp-tabs__tab--active');\r\n            tabpanel[0].classList.add('cmp-tabs__tabpanel--active');\r\n        }\r\n\r\n        if (bonusData.length == 0) {\r\n            yearsFn(selectedValues);\r\n        } else { \r\n            updateProductNameDropdown();\r\n        }\r\n        renderTable(bonusData); // Call renderTable here\r\n    }\r\n});\r\n\r\nfunction updateProductNameDropdown() {\r\n    let selectedTypeOfBonus = selectedValues['year'];\r\n    if (!selectedTypeOfBonus) return; // If type_of_bonus is not selected, do nothing\r\n\r\n    let filteredProductNames = new Set(); // Use a Set to store unique product names\r\n\r\n    // Iterate through the bonusData to extract product names for the selected type of bonus\r\n    bonusData.forEach(item => {\r\n        if (item.year === selectedTypeOfBonus) {\r\n            filteredProductNames.add(item.dept);\r\n        }\r\n    });\r\n\r\n    let productList = $('#showTendersrpfsFor ul');\r\n    productList.html(''); // Clear existing content\r\n\r\n    // Iterate through the unique product names and add them to the dropdown\r\n    filteredProductNames.forEach(function (productName) {\r\n        // Create a new li element\r\n        let li = $('<li></li>');\r\n        // Set the data-keyproduct_name attribute\r\n        li.attr('data-productname', productName);\r\n        li.attr('data-droptype', 'showTendersrpfsFor');\r\n        // Set the text content\r\n        li.text(productName);\r\n        // Append the li element to the ul\r\n        productList.append(li);\r\n    });\r\n}\r\n\r\n\r\nfunction updateTable(bonuses) {\r\n\r\n    var langdata = {\r\n        en: {\r\n            tenderno: \"Tender No :\",\r\n                deptm: \" Finance1\",\r\n                tender_name:\"Tender Name\",\r\n                finalsdate: \"Final Submission Date\",\r\n                tender_pdf:\"Tender PDF\" \r\n\r\n\r\n        },\r\n        hi: {\r\n            tenderno: \"टेंडर नं:\",\r\n            deptm: \"वित्त\",\r\n            tender_name:\"विक्रेता\",\r\n            finalsdate: \"अंतिम प्रस्तुति तिथि\",\r\n            tender_pdf:\"निविदा फाइल\" \r\n\r\n\r\n\r\n\r\n\r\n        },\r\n        ma: {\r\n            tenderno: \" निविदा क्र :\",\r\n            deptm: \"वित्त\",\r\n            tender_name:\"विक्रेता\",\r\n            finalsdate: \"अंतिम सबमिशन तारीख\",\r\n            tender_pdf:\"निविदा फाइल\" \r\n\r\n\r\n\r\n\r\n\r\n\r\n        },\r\n        gu: {\r\n            tenderno: \" ટેન્ડર નં :\",\r\n            deptm: \"ફાઇનાન્સ\",\r\n            tender_name:\"વિક્રેતા\",\r\n            finalsdate: \"અંતિમ સબમિશન તારીખ\",\r\n            tender_pdf:\"ટેન્ડર ફાઇલ\" \r\n\r\n\r\n        }\r\n\r\n    }\r\n\r\n\r\n\r\n    var langAttribute = document.documentElement.getAttribute('lang');\r\n    let langData = langdata[langAttribute]\r\n\r\n    // Get the table body element\r\n    let tableBody = document.querySelector('.tender-info-section .cmp-contentfragmentlist');\r\n    // Clear existing table rows\r\n    $('.tender-info-section .contentfragmentlist').removeClass('dsp-none');\r\n    $('.closed-tenders .contentfragmentlist').removeClass('dsp-none');\r\n    $('.closed-tenders .cmp-contentfragmentlist').html('');\r\n    tableBody.innerHTML = '';\r\n    bonuses.sort((a, b) => new Date(b.finalSubmissionDate) - new Date(a.finalSubmissionDate));\r\n    bonuses.forEach(function (tenderData) {\r\n        console.log(bonuses)\r\n        let tenderHTML = `\r\n          <article class=\"cmp-contentfragment cmp-contentfragment--tender-2\" data-cmp-contentfragment-model=\"ifliwebsite/models/tenders\">\r\n            <h3 class=\"cmp-contentfragment__title\"></h3>\r\n            <dl class=\"cmp-contentfragment__elements\">\r\n              <div class=\"cmp-contentfragment__element cmp-contentfragment__element--tenderNo\" data-cmp-contentfragment-element-type=\"string\">\r\n                <dt class=\"cmp-contentfragment__element-title\">${langData.tenderno}</dt>\r\n                <dd class=\"cmp-contentfragment__element-value\">${tenderData.tenderNo}</dd>\r\n              </div>\r\n              <div class=\"cmp-contentfragment__element cmp-contentfragment__element--dept\" data-cmp-contentfragment-element-type=\"string\">\r\n                <dt class=\"cmp-contentfragment__element-title\">${langData.deptm}</dt>\r\n                <dd class=\"cmp-contentfragment__element-value\">${tenderData.dept}</dd>\r\n              </div>\r\n              <div class=\"cmp-contentfragment__element cmp-contentfragment__element--rfqForWebsiteAnalytics\" data-cmp-contentfragment-element-type=\"string\">\r\n                <dt class=\"cmp-contentfragment__element-title\">${langData.tender_name}</dt>\r\n                <dd class=\"cmp-contentfragment__element-value\">${tenderData.rfqForWebsiteAnalytics}</dd>\r\n              </div>\r\n              <div class=\"cmp-contentfragment__element cmp-contentfragment__element--finalSubmissionDate\" data-cmp-contentfragment-element-type=\"calendar\">\r\n                <dt class=\"cmp-contentfragment__element-title\">${langData.finalsdate}</dt>\r\n                <dd class=\"cmp-contentfragment__element-value\">${tenderData.finalSubmissionDate}</dd>\r\n              </div>\r\n              <div class=\"cmp-contentfragment__element cmp-contentfragment__element--tenderPdf\" data-cmp-contentfragment-element-type=\"string\">\r\n                <dt class=\"cmp-contentfragment__element-title\">${langData.tender_pdf}</dt>\r\n                <dd class=\"cmp-contentfragment__element-value\">${tenderData.tenderPdf.html}</dd>\r\n              </div>\r\n            </dl>\r\n          </article>\r\n        `;\r\n\r\n        if (new Date(tenderData.finalSubmissionDate).setHours(0) < new Date()) {\r\n            $('.closed-tenders .cmp-contentfragmentlist').append(tenderHTML);\r\n            // $('.tender-info-section .contentfragmentlist').addClass('dsp-none');\r\n\r\n        } else {\r\n            $('.tender-info-section .cmp-contentfragmentlist').append(tenderHTML);\r\n            // $('.closed-tenders .contentfragmentlist').addClass('dsp-none');\r\n\r\n\r\n        }\r\n\r\n    });\r\n    if (document.querySelector('.tender-info-section .contentfragmentlist .cmp-contentfragmentlist').innerHTML == '') {\r\n        $('.tender-info-section .contentfragmentlist').addClass('dsp-none');\r\n        document.querySelector('.tender-info-section .active-tender-span').style.display = 'block';\r\n    } else {\r\n        document.querySelector('.tender-info-section .active-tender-span').style.display = 'none';\r\n    }\r\n    if (document.querySelector('.closed-tenders .contentfragmentlist .cmp-contentfragmentlist').innerHTML == '') {\r\n        $('.closed-tenders .contentfragmentlist').addClass('dsp-none');\r\n        document.querySelector('.closed-tenders .closed-tender-span').style.display = 'block';\r\n\r\n    } else {\r\n        document.querySelector('.closed-tenders .closed-tender-span').style.display = 'none';\r\n    }\r\n\r\n\r\n}\r\nfunction renderTable(bonus) {\r\n    // Filter the data based on the selected values from each dropdown\r\n    let filteredData = bonus.filter(item => {\r\n        if (selectedValues['year'] != '' && (selectedValues['showTendersrpfsFor']==undefined || selectedValues['showTendersrpfsFor']=='')) {\r\n            return (item.year === selectedValues['year']);\r\n        } else if (selectedValues['year'] == undefined  && selectedValues['showTendersrpfsFor'] != '') {\r\n            return (item.dept.toLowerCase() === selectedValues['showTendersrpfsFor'].toLowerCase());\r\n        } else if ((selectedValues['year'] != ''  && selectedValues['year'] != undefined) && (selectedValues['showTendersrpfsFor'] != '' && selectedValues['showTendersrpfsFor']!=undefined)) {\r\n            return (item.year.toLowerCase() === selectedValues['year'].toLowerCase() && item.dept.toLowerCase() === selectedValues['showTendersrpfsFor'].toLowerCase())\r\n        }\r\n\r\n    })\r\n\r\n    // Check if any filtered data exists\r\n    if (filteredData.length > 0) {\r\n        filteredData.sort((a, b) => {\r\n            // Split the year ranges and parse them as integers\r\n            let yearA = parseInt(a.year.split('-')[0]);\r\n            let yearB = parseInt(b.year.split('-')[0]);\r\n\r\n            // Compare the years in descending order\r\n            if (yearA > yearB) {\r\n                return -1;\r\n            }\r\n            if (yearA < yearB) {\r\n                return 1;\r\n            }\r\n            // If the years are equal, compare the second part of the range\r\n            let subYearA = parseInt(a.year.split('-')[1]);\r\n            let subYearB = parseInt(b.year.split('-')[1]);\r\n            if (subYearA > subYearB) {\r\n                return -1;\r\n            }\r\n            if (subYearA < subYearB) {\r\n                return 1;\r\n            }\r\n            return 0;\r\n        });\r\n\r\n        // Update the table with the sorted filtered data\r\n        updateTable(filteredData);\r\n        console.log(filteredData);\r\n\r\n    } else {\r\n        // Hide the tender info section if no data is available\r\n        $('.tender-info-section .contentfragmentlist').addClass('dsp-none');\r\n        if (document.querySelector('.tender-info-section .contentfragmentlist .cmp-contentfragmentlist').innerHTML == '') {\r\n            $('.tender-info-section .contentfragmentlist').addClass('dsp-none');\r\n            document.querySelector('.tender-info-section .active-tender-span').style.display = 'block';\r\n        } else {\r\n            document.querySelector('.tender-info-section .active-tender-span').style.display = 'none';\r\n        }\r\n        if (document.querySelector('.closed-tenders .contentfragmentlist .cmp-contentfragmentlist').innerHTML == '') {\r\n            $('.closed-tenders .contentfragmentlist').addClass('dsp-none');\r\n            document.querySelector('.closed-tenders .closed-tender-span').style.display = 'block';\r\n    \r\n        } else {\r\n            document.querySelector('.closed-tenders .closed-tender-span').style.display = 'none';\r\n        }\r\n\r\n    }\r\n}\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/tenders/js/api.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/tenders/js/biz.js":
/*!*******************************************************!*\
  !*** ./src/main/webpack/clientlibs/tenders/js/biz.js ***!
  \*******************************************************/
/***/ (function() {

eval("\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/tenders/js/biz.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/tenders/js/tenders.js":
/*!***********************************************************!*\
  !*** ./src/main/webpack/clientlibs/tenders/js/tenders.js ***!
  \***********************************************************/
/***/ (function() {

eval("\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/tenders/js/tenders.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/tenders/main.ts");
/******/ 	
/******/ })()
;