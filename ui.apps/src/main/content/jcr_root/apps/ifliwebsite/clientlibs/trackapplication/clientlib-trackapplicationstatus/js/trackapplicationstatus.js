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

/***/ "./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/css/trackapplicationstatus.scss":
/*!************************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/css/trackapplicationstatus.scss ***!
  \************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/css/trackapplicationstatus.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/main.ts":
/*!************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/main.ts ***!
  \************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_trackapplication_trackapplicatonstatus_css_trackapplicationstatus_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/css/trackapplicationstatus.scss */ \"./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/css/trackapplicationstatus.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_trackapplication_trackapplicatonstatus_js_trackapplicationstatus_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/js/trackapplicationstatus.js */ \"./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/js/trackapplicationstatus.js\");\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/js/trackapplicationstatus.js":
/*!*********************************************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/js/trackapplicationstatus.js ***!
  \*********************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _uploaddocuments_js_uploaddocuments__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../uploaddocuments/js/uploaddocuments */ \"./src/main/webpack/clientlibs/trackapplication/uploaddocuments/js/uploaddocuments.js\");\n\r\n\r\ndocument.addEventListener('DOMContentLoaded', function () {\r\n    var uploadBtns = document.querySelectorAll('.upload-btn');\r\n    var hiddenBlocks = document.querySelectorAll('.upload-section');\r\n    var body = document.querySelector('body');\r\n\r\n\r\n    // Attach a single event handler for all upload buttons\r\n    $(document).on('click', '.upload-btn', function () {\r\n        // Assuming `$(this)` refers to the context where you want to search\r\n        let documentList = $(this).prev().find('.document-list li.document-name')\r\n            .map(function () {\r\n                return $(this).text().trim(); // Get text and trim any extra whitespace\r\n            })\r\n            .get(); // Convert jQuery object to an array\r\n\r\n        let omniDocValues = $(this).prev().find('.document-list li.document-name')\r\n            .map(function () {\r\n                return $(this).data('omnidoc'); // Get the value of data-omniDoc attribute\r\n            })\r\n            .get(); // Convert the jQuery object to a plain array\r\n\r\n        let policyNo = $(this).parent().find('.upload-documents-section').attr('data-policyno');\r\n        // console.log(docName); // Output the array of names\r\n        renderDocumentGroups(documentList, omniDocValues, policyNo);\r\n        (0,_uploaddocuments_js_uploaddocuments__WEBPACK_IMPORTED_MODULE_0__.fileupload)();\r\n        inputFileValidation();\r\n\r\n        hiddenBlocks.forEach(function (hiddenBlock) {\r\n            hiddenBlock.classList.add('center-upload');\r\n        });\r\n        body.style.overflow = 'hidden';\r\n    });\r\n\r\n    // Attach a single event handler for all hidden blocks\r\n    $(document).on('click', '.hidden-block', function (e) {\r\n        if (e.target.classList.contains('hidden-block')) {\r\n            e.target.classList.remove('center-upload');\r\n            body.style.overflow = '';\r\n        }\r\n    });\r\n\r\n\r\n    $('.trackapplicationstatus').addClass('dsp-none');\r\n\r\n\r\n\r\n    $(document).on('click', '.track-now-btn', function (e) {\r\n\r\n        if (($(window).width() < 767)) {\r\n\r\n            var $mobileElement = $(this).parents('.policy-status-section').next();\r\n\r\n            if ($mobileElement.hasClass('dsp-none')) {\r\n                $(this).find('span').text(\"Hide\");\r\n            } else {\r\n                $(this).find('span').text(\"Track Now\");\r\n            }\r\n\r\n            $(this).parents('.policy-status-section').next().toggleClass('dsp-none')\r\n\r\n        } else {\r\n            var $parentElement = $(this).parents('.applidata-lists').next();\r\n            var $allNextElements = $('.applidata-lists').next();\r\n\r\n            // Check if all elements are hidden\r\n            var allHidden = $allNextElements.toArray().every(function (element) {\r\n                return $(element).hasClass('dsp-none');\r\n            });\r\n\r\n            // Close all other elements except the current one\r\n            $allNextElements.not($parentElement).addClass('dsp-none');\r\n\r\n            // Toggle the display of the current element\r\n            $parentElement.toggleClass('dsp-none');\r\n\r\n            // Apply styling to the current element\r\n            if ($parentElement.hasClass('dsp-none')) {\r\n                $(this).parents('.applino-data').css('background-color', 'unset');\r\n                $(this).css('background-color', 'unset');\r\n                $(this).find('span').text(\"Track Now\");\r\n            } else {\r\n                $('.applino-data').css('background-color', 'unset');\r\n                $('.track-now-btn').css('background-color', 'unset');\r\n                $('.track-now-btn span').text(\"Track Now\");\r\n\r\n                $(this).parents('.applino-data').css('background-color', '#FFEFE4');\r\n                $(this).css('background-color', '#FFEFE4');\r\n                $(this).find('span').text(\"Hide\");\r\n            }\r\n        }\r\n\r\n    });\r\n\r\n\r\n    $('.loan-policy-buttons .cancel-buttn').on('click', function () {\r\n        $('.trackapplicationstatus').addClass('dsp-none');\r\n        $('.track-yourlife-section').removeClass('dsp-none');\r\n        $('.trackyourlife').find('input').val('')\r\n        document.querySelectorAll(\".applino-data\").forEach(function (spantext) {\r\n            //if (spantext.innerHTML.trim() !== '') {\r\n            spantext.outerHTML = '';\r\n            //}\r\n        });\r\n        document.querySelectorAll(\".policy-wrap\").forEach(function (spantext) {\r\n            //if (spantext.innerHTML.trim() !== '') {\r\n            spantext.innerHTML = '';\r\n            //}\r\n        });\r\n    })\r\n});\r\n\r\nfunction renderUploadDoc(docName, omniDocValues, policyNo) {\r\n    const htmlString = `\r\n<div class=\"input_wrapper\">\r\n    <div class=\"label-wrap\">\r\n        <label for=\"${omniDocValues}\" class=\"input_label\">${docName}</label>\r\n    </div>\r\n    <div class=\"input-field__wrapper jsFileInput\">\r\n        <p class=\"input-field upload-file active-state\">\r\n            <span>Select File</span>\r\n            <img src=\"/content/dam/ifliwebsite/icons/upload-black.svg\" alt=\"upload\">\r\n        </p>\r\n        <p class=\"input-field success-file\">\r\n            <img src=\"/content/dam/ifliwebsite/icons/input-file-green.svg\" alt=\"upload\">\r\n            <span>Select File</span>\r\n            <img class=\"input-discard\" src=\"/content/dam/ifliwebsite/icons/input-discard-blue.svg\" alt=\"upload\">\r\n        </p>\r\n        <p class=\"input-field error-file\">\r\n            <img src=\"/content/dam/ifliwebsite/icons/input-file-red.svg\" alt=\"upload\">\r\n            <span>Select File</span>\r\n            <img class=\"input-discard\" src=\"/content/dam/ifliwebsite/icons/input-discard-red.svg\" alt=\"upload\">\r\n        </p>\r\n        <input class=\"input-field hidden-input\" type=\"file\" id=\"${omniDocValues}\" placeholder=\"Select File\" data-filetype=\"${omniDocValues}\" data-policyNo=\"${policyNo}\">\r\n        <span class=\"error-txt-file dsp-none\">please upload required document</span>\r\n    </div>\r\n</div>`;\r\n    return htmlString;\r\n}\r\n\r\n// Function to group and render documents\r\nfunction renderDocumentGroups(documentList, omniDocValues, policyNo) {\r\n    const container = $('.adharupload-section');\r\n    container.empty(); // Clear existing content\r\n\r\n    // Process documents in groups of two\r\n    for (let i = 0; i < documentList.length; i += 2) {\r\n        let groupHtml = '';\r\n\r\n        // Generate HTML for the first document in the group\r\n        if (i < documentList.length) {\r\n            groupHtml += renderUploadDoc(documentList[i], omniDocValues[i], policyNo);\r\n        }\r\n\r\n        // Generate HTML for the second document in the group\r\n        if (i + 1 < documentList.length) {\r\n            groupHtml += renderUploadDoc(documentList[i + 1], omniDocValues[i + 1], policyNo);\r\n        }\r\n\r\n        // Wrap the group HTML in a container and append it\r\n        const groupContainer = `<div class=\"adhar-front\">${groupHtml}</div>`;\r\n        container.append(groupContainer);\r\n    }\r\n}\r\n\r\n\r\nfunction inputFileValidation() {\r\n    // Select all file input elements\r\n    let inputFiles = $('input[type=\"file\"].input-field.hidden-input');\r\n\r\n    inputFiles.each(function () {\r\n        // Cache the current file input and its next sibling element\r\n        let fileInput = $(this);\r\n        let nextElement = fileInput.next();\r\n\r\n        // Attach the change event handler to the file input\r\n        fileInput.on('change', function () {\r\n            // Check if files have been selected\r\n            if (fileInput[0].files.length > 0) {\r\n                $(this).parent().find('.active-state').removeClass('error-active')\r\n                nextElement.addClass('dsp-none').removeClass('dsp-block');\r\n            } else {\r\n                $(this).parent().find('.active-state').addClass('error-active')\r\n                nextElement.addClass('dsp-block').removeClass('dsp-none');\r\n            }\r\n        });\r\n    });\r\n}\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/js/trackapplicationstatus.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/trackapplication/trackapplicatonstatus/main.ts");
/******/ 	
/******/ })()
;