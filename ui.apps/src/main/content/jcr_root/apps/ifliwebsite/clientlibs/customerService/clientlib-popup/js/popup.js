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

/***/ "./src/main/webpack/clientlibs/customer-service/popup/css/popup.scss":
/*!***************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/customer-service/popup/css/popup.scss ***!
  \***************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/customer-service/popup/css/popup.scss?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/customer-service/popup/main.ts":
/*!********************************************************************!*\
  !*** ./src/main/webpack/clientlibs/customer-service/popup/main.ts ***!
  \********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_customer_service_popup_css_popup_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/customer-service/popup/css/popup.scss */ \"./src/main/webpack/clientlibs/customer-service/popup/css/popup.scss\");\n/* harmony import */ var D_Harsh_Helaiya_IFL_Workspace_ifl_website_ui_frontend_src_main_webpack_clientlibs_customer_service_popup_js_popup_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./src/main/webpack/clientlibs/customer-service/popup/js/popup.js */ \"./src/main/webpack/clientlibs/customer-service/popup/js/popup.js\");\n\r\n\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/customer-service/popup/main.ts?");

/***/ }),

/***/ "./src/main/webpack/clientlibs/customer-service/popup/js/popup.js":
/*!************************************************************************!*\
  !*** ./src/main/webpack/clientlibs/customer-service/popup/js/popup.js ***!
  \************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"clearBookTimePopupValues\": function() { return /* binding */ clearBookTimePopupValues; },\n/* harmony export */   \"closeBookTimePopup\": function() { return /* binding */ closeBookTimePopup; },\n/* harmony export */   \"selectTimeSlotValidation\": function() { return /* binding */ selectTimeSlotValidation; }\n/* harmony export */ });\n// popup\r\n// const popup = document.getElementById('askopenpopup');\r\n// const closeBtn = document.getElementById('askclosepopup');\r\n// const timeSlotBtn = document.querySelector('#bookslotbtn');\r\n// if (timeSlotBtn != null) {\r\n//     timeSlotBtn.addEventListener('click', function (event) {\r\n//         event.preventDefault(); // Prevent the default form submission behavior\r\n//         popup.style.display = 'block';\r\n//         document.body.style.overflow = 'hidden'; // Disable scrolling\r\n//     });\r\n// }\r\n\r\n// closeBtn.addEventListener('click', function () {\r\n//     popup.style.display = 'none';\r\n//     document.body.style.overflow = 'auto'; // Enable scrolling\r\n// });\r\n\r\n// popup.addEventListener('click', function (event) {\r\n//     if (event.target === popup) {\r\n//         popup.style.display = 'none';\r\n//         document.body.style.overflow = 'auto'; // Enable scrolling\r\n//     }\r\n// });\r\n\r\n\r\n// slot-booking click \r\ndocument.addEventListener('DOMContentLoaded', function () {\r\n    calenderInitaializeBookTimePopup();\r\n    bookTimeSlotsEvent();\r\n    closeBookTimePopupEvent();\r\n    /* bookCallButtonEvent(); */\r\n});\r\n\r\n/* Calender Start */\r\nfunction calenderInitaializeBookTimePopup() {\r\n    var currentDate = new Date();\r\n    if (document.querySelector('#caldate')) {\r\n        var airDatepickers = new AirDatepicker('#caldate', {\r\n            position({ $datepicker, $target, $pointer, done }) {\r\n                let popper = Popper.createPopper($target, $datepicker, {\r\n                    placement: 'bottom',\r\n                    modifiers: [\r\n                        {\r\n                            name: 'flip',\r\n                            options: {\r\n                                // fallbackPlacements: ['top', 'bottom'],\r\n                                padding: {\r\n                                    top: 10\r\n                                },\r\n                                'z-index': 200\r\n                            }\r\n                        },\r\n                        {\r\n                            name: 'offset',\r\n                            options: {\r\n                                offset: [0, 10]\r\n                            }\r\n                        },\r\n                        {\r\n                            name: 'arrow',\r\n                            options: {\r\n                                element: $pointer\r\n                            }\r\n                        }\r\n                    ]\r\n                })\r\n\r\n\r\n                return function completeHide() {\r\n                    popper.destroy();\r\n                    done();\r\n                }\r\n            },\r\n            autoClose: true,\r\n            // buttons: ['today', 'clear'],\r\n            locale: {\r\n                days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],\r\n                daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],\r\n                daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],\r\n                months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],\r\n                monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],\r\n                // today: 'Today',\r\n                // clear: 'Clear',\r\n                dateFormat: 'dd/MM/yyyy',\r\n                timeFormat: 'hh:mm aa',\r\n                firstDay: 0\r\n            },\r\n            minDate: currentDate,\r\n            onSelect: function (formattedDate, date, inst) {\r\n                if (formattedDate != '') {\r\n                    document.querySelector(\".datecal-wrapper input\").classList.remove(\"error-active\");\r\n                    document.querySelector(\".datecal-wrapper span\").innerHTML = '';\r\n                }\r\n            }\r\n        });\r\n        airDatepickers.init();\r\n    }\r\n}\r\n/* Calender End */\r\n\r\n/* Book Time Slots Start */\r\nfunction bookTimeSlotsEvent() {\r\n    const bookTimeSlots = document.querySelectorAll('.book-slot .bookTime');\r\n    bookTimeSlots.forEach(function (div) {\r\n        div.addEventListener('click', function () {\r\n            /* Remove the 'selected' class from all elements */\r\n            bookTimeSlots.forEach(function (div) {\r\n                div.classList.remove('select');\r\n            });\r\n\r\n            /* Add select to clicked slot */\r\n            this.classList.add('select');\r\n            document.querySelector(\".ask-popup .bookslot-error\").innerText = \"\";\r\n            /* Enable Book Call Button */\r\n            /* var bookCallButton = document.querySelector('.askexpert-open #book-now-btn');\r\n            if(bookCallButton.disabled){\r\n                bookCallButton.disabled = false;\r\n            } */\r\n        });\r\n    });\r\n}\r\n/* Book Time Slots End */\r\n\r\n/* book a call btn popup Start */\r\n/* function bookCallButtonEvent() {\r\n    const getcallBtn = document.getElementById('book-now-btn');\r\n    const closeThankYouBtn = document.getElementById('close-thank-you');\r\n    const thankYouPopup = document.querySelector('.popup-thankyou');\r\n    var closeBookcall = document.getElementById('askopenpopup');\r\n\r\n\r\n    getcallBtn.addEventListener('click', function (event) {\r\n        event.preventDefault();\r\n\r\n        thankYouPopup.style.display = 'block';\r\n        closeBookcall.style.display = 'none';\r\n        document.body.style.overflow = 'hidden';\r\n    });\r\n\r\n    closeThankYouBtn.addEventListener('click', function () {\r\n        thankYouPopup.style.display = 'none';\r\n        document.body.style.overflow = 'auto';\r\n    });\r\n} */\r\n/* book a call btn popup End */\r\n\r\n/* Book Time Popup Close Button Click Start */\r\nfunction closeBookTimePopupEvent() {\r\n    const closeBookTimeSlotPopupBtn = document.getElementById('askclosepopup');\r\n    const bookTimeSlotPopup = document.getElementById('askopenpopup');\r\n    \r\n    if (closeBookTimeSlotPopupBtn) {\r\n        closeBookTimeSlotPopupBtn.addEventListener('click', function () {\r\n            bookTimeSlotPopup.style.display = 'none';\r\n            document.body.style.overflow = 'auto'; // Enable scrolling\r\n            /* clear inputs Book a time Popup */\r\n           // clearBookTimePopupValues();\r\n            $('#air-datepicker-global-container').removeClass('z-index-max');\r\n\r\n        });\r\n    }\r\n\r\n    /* Book Time Popup outside Click close popup Start */\r\n    // if (bookTimeSlotPopup) {\r\n    //     bookTimeSlotPopup.addEventListener('click', function (event) {\r\n    //         if (event.target === bookTimeSlotPopup) {\r\n    //             bookTimeSlotPopup.style.display = 'none';\r\n    //             document.body.style.overflow = 'auto'; // Enable scrolling\r\n\r\n    //         }\r\n    //     });\r\n    // }\r\n}\r\n\r\n/* Close Book Time Popup */\r\nfunction closeBookTimePopup() {\r\n    var closeBookcall = document.getElementById('askopenpopup');\r\n    closeBookcall.style.display = 'none';\r\n    document.body.style.overflow = 'hidden';\r\n    /* clear inputs Book a time Popup */\r\n    clearBookTimePopupValues();\r\n}\r\n/* clear popup values function */\r\nfunction clearBookTimePopupValues() {\r\n    var bookTimePopupInputs = document.querySelectorAll('.askexpert-open input');\r\n    if (bookTimePopupInputs.length > 0) {\r\n        bookTimePopupInputs.forEach(function (eachInput) {\r\n            if (eachInput.type != 'submit') {\r\n                eachInput.value = '';\r\n                if (eachInput.classList.contains(\"error-active\")) {\r\n                    eachInput.classList.remove('error-active');\r\n                }\r\n                if (eachInput.classList.contains(\"select\")) {\r\n                    eachInput.classList.remove('select');\r\n                }\r\n            }\r\n            if (eachInput.classList.contains('datecal')) {\r\n                if (eachInput.closest('.datecal-wrapper').querySelector('.error-txt') && (eachInput.closest('.datecal-wrapper').querySelector('.error-txt')).innerText != '') {\r\n                    (eachInput.closest('.datecal-wrapper').querySelector('.error-txt')).innerText = '';\r\n                }\r\n            }\r\n        });\r\n    }\r\n    if (document.querySelector(\".ask-popup .bookslot-error\")) {\r\n        document.querySelector(\".ask-popup .bookslot-error\").innerText = \"\";\r\n    }\r\n}\r\n\r\n/* timeslot selection validation */\r\nfunction selectTimeSlotValidation() {\r\n    let count = 0;\r\n    document.querySelectorAll('.book-slot .bookTime').forEach(function (div) {\r\n        if (div.classList.contains(\"select\")) {\r\n            count++;            \r\n        }        \r\n    });\r\n    if (count == 0) {\r\n        document.querySelector(\".ask-popup .bookslot-error\").innerText = \"Please select the time slot\";\r\n        return false;\r\n    }\r\n\r\n    return true;\r\n}\r\n\n\n//# sourceURL=webpack://aem-maven-archetype/./src/main/webpack/clientlibs/customer-service/popup/js/popup.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/webpack/clientlibs/customer-service/popup/main.ts");
/******/ 	
/******/ })()
;