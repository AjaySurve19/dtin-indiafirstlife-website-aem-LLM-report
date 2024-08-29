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

/***/ "./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/css/fund-perform-drop-table.scss":
/*!***************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/css/fund-perform-drop-table.scss ***!
  \***************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/css/fund-perform-drop-table.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/main.ts":
/*!**************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/main.ts ***!
  \**************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_fund_performance_fund_perform_drop_table_css_fund_perform_drop_table_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/css/fund-perform-drop-table.scss */ \"./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/css/fund-perform-drop-table.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_fund_performance_fund_perform_drop_table_js_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/js/api.js */ \"./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/js/api.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_fund_performance_fund_perform_drop_table_js_fund_perform_drop_table_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/js/fund-perform-drop-table.js */ \"./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/js/fund-perform-drop-table.js\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_fund_performance_fund_perform_drop_table_js_fund_perform_drop_table_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_fund_performance_fund_perform_drop_table_js_fund_perform_drop_table_js__WEBPACK_IMPORTED_MODULE_2__);\n\r\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/js/api.js":
/*!****************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/js/api.js ***!
  \****************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"bonus\": function() { return /* binding */ bonus; }\n/* harmony export */ });\nwindow.addEventListener('DOMContentLoaded', function () {\r\n  // Call the bonus function with an empty selectedValues object on page load\r\n  bonus({});\r\n});\r\n\r\nlet bonusData = []; // Variable to store the received bonus data\r\nlet selectedValues = {}; // Initialize an object to track selected values for each dropdown\r\n\r\ndocument.addEventListener('click', function (event) {\r\n  // Check if the click event occurred inside a dropdown-content li\r\n  if (event.target.matches('.dropdown-content li')) {\r\n    // Prevent the default behavior of the anchor tag\r\n    event.preventDefault();\r\n    // Get the selected value and the data attribute values\r\n    let selectedValue = event.target.textContent.trim();\r\n    let dropType = event.target.getAttribute('data-droptype');\r\n\r\n    // Update the selectedValues object with the new selection\r\n    selectedValues[dropType] = selectedValue;\r\n\r\n    // Remove the disabled class from the dropdown container\r\n    document.querySelectorAll('.fundyeartabledrop .dropdown_container').forEach(function(drop){\r\n      if(drop.classList.contains('disabled')){\r\n        drop.classList.remove('disabled');\r\n      }\r\n    })\r\n   \r\n\r\n    if (dropType === 'type_of_bonus') {\r\n      $('#product_name .selectedText').text('Product Name');\r\n      selectedValues['product_name'] = '';\r\n    }\r\n\r\n    // Trigger rendering with the updated selectedValues\r\n    bonus(selectedValues);\r\n    renderTable(bonusData); // Call renderTable here\r\n  }\r\n});\r\n\r\nfunction bonus(selectedValues) {\r\n  var requestBody = {\r\n    query: `{\r\n      bonusDeclaredList {\r\n        items {\r\n          type_of_bonus,\r\n          product_name,\r\n          years,\r\n          uin,\r\n          bonus\r\n        }\r\n      }\r\n    }`,\r\n    variables: {}\r\n  }\r\n\r\n  callgraphqlAPI(requestBody)\r\n    .then(function (response) {\r\n      // Store the received bonus data in the bonusData variable\r\n      bonusData = response.data.bonusDeclaredList.items;\r\n      // Update the product name dropdown\r\n      updateProductNameDropdown();\r\n    })\r\n    .catch(function (e) {\r\n      console.log(e);\r\n    });\r\n}\r\n\r\nfunction updateTable(bonuses) {\r\n  // Get the table body element\r\n  let tableBody = document.querySelector('.fund-new-table table tbody');\r\n  // Clear existing table rows\r\n  $('.fund-new-table').removeClass('dsp-none');\r\n  tableBody.innerHTML = '';\r\n\r\n  // Iterate over each type of bonus\r\n  bonuses.forEach(bonus => {\r\n    // Create a new row\r\n    let row = document.createElement('tr');\r\n    // Create cells for years, UIN, and bonus\r\n    let yearsCell = document.createElement('td');\r\n    yearsCell.textContent = bonus.years;\r\n    row.appendChild(yearsCell);\r\n    let uinCell = document.createElement('td');\r\n    uinCell.textContent = bonus.uin;\r\n    row.appendChild(uinCell);\r\n    let bonusCell = document.createElement('td');\r\n    bonusCell.textContent = bonus.bonus;\r\n    row.appendChild(bonusCell);\r\n    // Append the row to the table body\r\n    tableBody.appendChild(row);\r\n  });\r\n}\r\n\r\nfunction renderTable(bonus) {\r\n  // Filter the data based on the selected values from each dropdown\r\n  let filteredData = bonus.filter(item => {\r\n    return item.type_of_bonus === selectedValues['type_of_bonus'] && item.product_name === selectedValues['product_name'];\r\n  });\r\n\r\n  if (filteredData.length > 0) {\r\n    filteredData.sort((a, b) => {\r\n      // Split the year ranges and parse them as integers\r\n      let yearA = parseInt(a.years.split('-')[0]);\r\n      let yearB = parseInt(b.years.split('-')[0]);\r\n\r\n      // Compare the years in descending order\r\n      if (yearA > yearB) {\r\n        return -1;\r\n      }\r\n      if (yearA < yearB) {\r\n        return 1;\r\n      }\r\n      // If the years are equal, compare the second part of the range\r\n      let subYearA = parseInt(a.years.split('-')[1]);\r\n      let subYearB = parseInt(b.years.split('-')[1]);\r\n      if (subYearA > subYearB) {\r\n        return -1;\r\n      }\r\n      if (subYearA < subYearB) {\r\n        return 1;\r\n      }\r\n      return 0;\r\n    });\r\n  \r\n\r\n    // Update the table with the sorted filtered data\r\n    updateTable(filteredData);\r\n    console.log(filteredData);\r\n  } else {\r\n    $('.fund-new-table').addClass('dsp-none');\r\n  }\r\n}\r\n\r\n\r\nfunction updateProductNameDropdown() {\r\n  let selectedTypeOfBonus = selectedValues['type_of_bonus'];\r\n  if (!selectedTypeOfBonus) return; // If type_of_bonus is not selected, do nothing\r\n\r\n  let filteredProductNames = new Set(); // Use a Set to store unique product names\r\n\r\n  // Iterate through the bonusData to extract product names for the selected type of bonus\r\n  bonusData.forEach(item => {\r\n    if (item.type_of_bonus === selectedTypeOfBonus) {\r\n      filteredProductNames.add(item.product_name);\r\n    }\r\n  });\r\n\r\n  let productList = $('#product_name ul');\r\n  productList.html(''); // Clear existing content\r\n\r\n  // Iterate through the unique product names and add them to the dropdown\r\n  filteredProductNames.forEach(function (productName) {\r\n    // Create a new li element\r\n    let li = $('<li></li>');\r\n    // Set the data-keyproduct_name attribute\r\n    li.attr('data-productname', productName);\r\n    li.attr('data-droptype', 'product_name');\r\n    // Set the text content\r\n    li.text(productName);\r\n    // Append the li element to the ul\r\n    productList.append(li);\r\n  });\r\n  document.querySelectorAll(\".tabel-end-disclaimer\").forEach(function (disclaimer) {\r\n    if (selectedTypeOfBonus == disclaimer.getAttribute(\"data-bonus-type\")) {\r\n      if (disclaimer.style.display == \"none\") {\r\n        disclaimer.style.display = \"block\"\r\n      }\r\n    } else {\r\n      if (disclaimer.style.display == \"block\") {\r\n        disclaimer.style.display = \"none\"\r\n      }\r\n    }\r\n  })\r\n}\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/js/api.js?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/js/fund-perform-drop-table.js":
/*!************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/js/fund-perform-drop-table.js ***!
  \************************************************************************************************************/
/***/ (function() {

eval("\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/js/fund-perform-drop-table.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/fund-performance/fund-perform-drop-table/main.ts");
/******/ 	
/******/ })()
;