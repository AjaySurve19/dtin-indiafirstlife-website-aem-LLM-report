import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callGetApplicationApi, callTokenizationGetEmailMobileApi, callGetEmailMobileApi, callTokenizationApplicationApi } from "./api";
import { getApplicationResp } from "./biz";
import { trackapplicationProceed } from "../../../analytics/js/data-layer";


document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
    otpCursorShift();
});

// calender
// document.addEventListener('DOMContentLoaded', function () {
//     var currentDate = new Date();
//     var dateInputs = document.querySelectorAll('.date-ip');

//     dateInputs.forEach(function (dateInput) {
//         var airDatepicker = new AirDatepicker(dateInput, {
//             position({ $datepicker, $target, $pointer, done }) {
//                 let popper = Popper.createPopper($target, $datepicker, {
//                     placement: 'bottom',
//                     modifiers: [
//                         {
//                             name: 'flip',
//                             options: {
//                                 // fallbackPlacements: ['top', 'bottom'],
//                                 padding: {
//                                     top: 10
//                                 },
//                                 'z-index': 200
//                             }
//                         },
//                         {
//                             name: 'offset',
//                             options: {
//                                 offset: [0, 10]
//                             }
//                         },
//                         {
//                             name: 'arrow',
//                             options: {
//                                 element: $pointer
//                             }
//                         }
//                     ]
//                 })

//                 return function completeHide() {
//                     popper.destroy();
//                     done();
//                 }
//             },
//             onSelect({ datepicker }) {
//                 var wrapper = datepicker.$datepicker.closest('.date-wrap-cal');
//                 var calenderInput = wrapper ? wrapper.querySelector('input') : null;
//                 var errorSpan = wrapper ? wrapper.querySelector('span') : null;

//                 if (calenderInput && errorSpan) {
//                     if (calenderInput.classList.contains("error-active")) {
//                         calenderInput.classList.remove("error-active");
//                         errorSpan.innerHTML = '';
//                     }
//                 } else {
//                     console.error("Error: Date input wrapper or error span not found.");
//                 }
//             },
//             autoClose: true,
//             // buttons: ['today', 'clear'],
//             locale: {
//                 days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
//                 daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
//                 daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
//                 months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
//                 monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
//                 // today: 'Today',
//                 // clear: 'Clear',
//                 dateFormat: 'dd/MM/yyyy',
//                 timeFormat: 'hh:mm aa',
//                 firstDay: 0
//             },
//             maxDate: currentDate,
//         });
//         airDatepicker.init();
//     });
// });

document.addEventListener('DOMContentLoaded', function () {
    var inputFields = document.querySelectorAll('.date-ip');

    inputFields.forEach(function (inputField) {
        var datePicker = airDatePickerFn(inputField);

        // Event listener for input changes
        inputField.addEventListener('input', function (event) {
            var inputValue = inputField.value;

            // Check if the input matches the format "dd/mm/yyyy" with slashes
            if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
                var dateParts = inputValue.split('/');
                var selectedDate = new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);

                // Check if the entered date is valid
                var currentDate = new Date();
                var errorSpan = $(this).next();
                if (!isNaN(selectedDate.getTime())) {
                    // Destroy existing datepicker instance
                    datePicker.destroy();

                    // Reinitialize datepicker with selected date
                    datePicker = airDatePickerFn(inputField);
                    datePicker.selectDate(selectedDate);
                    datePicker.show();
                }
            } else if (/^\d{1,2}$/.test(inputValue)) { // Check if input is one or two digits
                if (parseInt(inputValue) > 31) return; // Prevent entering invalid day
                if (inputValue.length === 2 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after day input
            } else if (/^\d{2}\/\d{1,2}$/.test(inputValue)) { // Check if input is in format dd/m or dd/mm
                var parts = inputValue.split('/');
                if (parseInt(parts[1]) > 12) return; // Prevent entering invalid month
                if (inputValue.length === 5 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after month input
            } else if (/^\d{2}\/\d{2}\/\d{1,4}$/.test(inputValue)) { // Check if input is in format dd/mm/yyyy
                if (inputValue.length === 10 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after year input
            }

            // Remove slash if user deletes it with backspace
            if (event.inputType === 'deleteContentBackward' && inputValue.length === 2) {
                inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
            } else if (event.inputType === 'deleteContentBackward' && inputValue.length === 5) {
                inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
            } else if (event.inputType === 'deleteContentBackward' && inputValue.length === 10) {
                inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
            }

            // Update datepicker when the year is manually entered
            if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
                var dateParts = inputValue.split('/');
                var selectedYear = parseInt(dateParts[2]);
                if (selectedYear !== new Date().getFullYear()) {
                    var selectedDate = new Date(selectedYear, dateParts[1] - 1, dateParts[0]);
                    datePicker.selectDate(selectedDate);
                }
            }
        });

        // Event listener for date selection
        datePicker.on('selectDate', function (date, data) {
            var formattedDate = formatDate(date);
            inputField.value = formattedDate;
            // hideError(); // Hide error message when a valid date is selected
            datePicker.hide();
        });
    });

    inputFields.forEach(function (inputField) {
        inputField.addEventListener('keydown', function (event) {
            // Allow only digits and certain special keys (e.g., arrow keys, backspace, delete)
            if (!/^\d$/.test(event.key) && !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Backspace', 'Delete', 'Tab'].includes(event.key)) {
                event.preventDefault();
            } else if ((inputField.value.length === 2 || inputField.value.length === 5) && !['Backspace', 'Delete'].includes(event.key)) {
                event.preventDefault(); // Prevent typing more than 2 digits for day and month
            } else if (inputField.value.length >= 10 && !['Backspace', 'Delete'].includes(event.key)) {
                event.preventDefault(); // Prevent typing more than 4 digits for year
            }
        });
    });
});

function airDatePickerFn(element) {
    var airDatepicker = new AirDatepicker(element, {
        container: '#scroll-container',
        position({ $datepicker, $target, $pointer, done }) {
            let popper = Popper.createPopper($target, $datepicker, {
                placement: 'bottom',
                modifiers: [
                    {
                        name: 'flip',
                        options: {
                            padding: {
                                top: 64
                            }
                        }
                    },
                    {
                        name: 'offset',
                        options: {
                            offset: [0, 20]
                        }
                    },
                    {
                        name: 'arrow',
                        options: {
                            element: $pointer
                        }
                    }
                ]
            })
            return function completeHide() {
                popper.destroy();
                done();
            }
        },
        autoClose: true,
        maxDate: new Date(),
        locale: {
            days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
            months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
            monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            dateFormat: 'dd/MM/yyyy',
        },
    });
    airDatepicker.init();
    return airDatepicker;
}

function formatDate(date) {
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();

    // Ensure two digits for day and month
    day = day < 10 ? '0' + day : day;
    month = month < 10 ? '0' + month : month;

    return day + '/' + month + '/' + year;
}

//tab-functionality


document.addEventListener('DOMContentLoaded', function () {
    var trackTabs = document.querySelectorAll('.tracktab');

    trackTabs.forEach(function (tab) {
        tab.addEventListener('click', function (event) {

            $('.trackapplicationstatus').addClass('dsp-none');

            document.querySelectorAll(".wrapper .appno-input").forEach(function (inputvalue) {
                inputvalue.value = '';
                document.querySelector(".tracktab-section .apierror").innerHTML = ''
            });

            document.querySelectorAll(".wrapper .date-ip").forEach(function (input) {
                input.value = '';
                document.querySelector(".tracktab-section .apierror").innerHTML = '';
            });
            //remove all cross images from all tabs 
            document.querySelectorAll(".right-icon-place").forEach(function (icon) {
                icon.style.display = "none";
            });
            // Remove background color and font color from all tabs
            document.querySelectorAll('.wrapper').forEach(function (wrapper) {
                wrapper.classList.add('dsp-none');
                wrapper.classList.remove('active');
            });
            document.getElementById(this.getAttribute('data-tab')).classList.remove('dsp-none');
            document.getElementById(this.getAttribute('data-tab')).classList.add('active');

            document.querySelectorAll(".appno-input , .date-ip").forEach(function (input) {
                input.classList.remove('error-active');
                input.value = '';
                document.querySelector(".tracktab-section .apierror").innerHTML = "";
            });

            document.querySelectorAll(".appNo-wrap span").forEach(function (span) {
                span.innerHTML = '';
            });

            document.querySelectorAll(".date-wrap-cal span").forEach(function (spantext) {
                if (spantext.innerHTML.trim() !== '') {
                    spantext.innerHTML = '';
                }
            });
            trackTabs.forEach(function (tab) {
                tab.style.backgroundColor = '#ffffff'; // Reset background color
                tab.style.color = '#221F20'; // Reset font color
                tab.classList.remove("active");
            });

            // Set background color and font color for the clicked tab
            event.target.style.backgroundColor = '#E4F5FC';
            event.target.style.color = '#19417A';
            event.target.classList.add("active");
        });
    });

    // Get query param
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const applicationNumber = urlParams.get('applicationNo');
    const dob = urlParams.get('dob');
    const emailId = urlParams.get('email');
    const mobileNumber = urlParams.get('mobileNo');

    if (applicationNumber != "" && applicationNumber != undefined) {
        callTokenizationApplicationApi().then(function (access_token) {

            callGetApplicationApi(access_token).then(function (res) {
                console.log(res);

                if (res.hasOwnProperty('getPolicyDetailsResponse')) {
                    let applicationResData = res?.getPolicyDetailsResponse;

                    localStorage.setItem('applicationRes', JSON.stringify(res));

                    getApplicationResp(applicationResData, 'application');
                    localStorage.removeItem('applicationRes')
                } else {
                    if (document.querySelector('.iflloader-section') != "") {
                        if (document.querySelector('.iflloader-section').style.display == 'block') {
                            document.querySelector('.iflloader-section').style.display = "none";
                        }
                    }

                    document.querySelector(".tracktab-section .apierror").innerHTML = res.message;
                }
                // console.log(applicationResData);
            }).catch(function (error) {
                console.error(error);
            })

        }).catch(function (error) {
            console.log(error);
        })
    } else if (emailId != "" && emailId != undefined && dob != "" && dob != undefined) {
        callTokenizationGetEmailMobileApi().then(function (access_token) {
            console.log(access_token);

            callGetEmailMobileApi(access_token, 'email').then(function (res) {
                console.log(res);
                if (res.hasOwnProperty('getPolicySummaryResponse')) {
                    let applicationResData = res?.getPolicySummaryResponse;
                    //localStorage.ha
                    localStorage.setItem('applicationRes', JSON.stringify(res));

                    getApplicationResp(applicationResData, 'emailMobile');
                    localStorage.removeItem('applicationRes');
                }
                else {
                    if (document.querySelector('.iflloader-section') != "") {
                        if (document.querySelector('.iflloader-section').style.display == 'block') {
                            document.querySelector('.iflloader-section').style.display = "none";
                        }
                    }

                    document.querySelector(".tracktab-section .apierror").innerHTML = res.message;
                }
            }).catch(function (error) {
                console.error(error);
            })
        }).catch(function (error) {
            console.error(error);
        })

    } else if (mobileNumber != "" && mobileNumber != undefined && dob != "" && dob != undefined) {
        callTokenizationGetEmailMobileApi().then(function (access_token) {
            console.log(access_token);

            callGetEmailMobileApi(access_token, 'mobile').then(function (res) {
                console.log(res);
                if (res.hasOwnProperty('getPolicySummaryResponse')) {
                    let applicationResData = res?.getPolicySummaryResponse;

                    localStorage.setItem('applicationRes', JSON.stringify(res));

                    getApplicationResp(applicationResData, 'emailMobile');
                } else {
                    if (document.querySelector('.iflloader-section') != "") {
                        if (document.querySelector('.iflloader-section').style.display == 'block') {
                            document.querySelector('.iflloader-section').style.display = "none";
                        }
                    }

                    document.querySelector(".tracktab-section .apierror").innerHTML = res.message;
                }

            }).catch(function (error) {
                console.error(error);
            })
        }).catch(function (error) {
            console.error(error);
        })
    } else {
        console.log('no query param is there');
    }
});


$(".log-in-btn").click(function (event) {


    var form = $(this).parent();
    var formvaldation = isFormValid(form);
    if (formvaldation) {
        console.log("logged IN");
        console.log(event);
        var applicationId = '';
        var mobileNo = '';
        var emailId = '';
        var activeTab = event.target.closest(".tracktab-section").querySelector(".tracktab.active");
        if (activeTab.dataset.tab == 'tab1') {
            applicationId = document.querySelector(`.tracktab-section #${activeTab.dataset.tab}.active .appNo-wrap .appno-input`).value;
        }
        if (activeTab.dataset.tab == 'tab2') {
            emailId = document.querySelector(`.tracktab-section #${activeTab.dataset.tab}.active .appNo-wrap .appno-input`).value;
        }
        if (activeTab.dataset.tab == 'tab3') {
            mobileNo = document.querySelector(`.tracktab-section #${activeTab.dataset.tab}.active .appNo-wrap .appno-input`).value;
        }
        trackapplicationProceed(event.target.innerHTML.trim(), activeTab.innerText.trim(), applicationId, mobileNo, emailId, 'track application form section', '');

        if ($('[data-tab="ApplicationTab"]:visible').length > 0) {

            callTokenizationApplicationApi().then(function (access_token) {

                callGetApplicationApi(access_token).then(function (res) {
                    console.log(res);

                    if (res.hasOwnProperty('getPolicyDetailsResponse')) {
                        let applicationResData = res?.getPolicyDetailsResponse;

                        localStorage.setItem('applicationRes', JSON.stringify(res));

                        getApplicationResp(applicationResData, 'application');
                        localStorage.removeItem('applicationRes')
                    } else {
                        if (document.querySelector('.iflloader-section') != "") {
                            if (document.querySelector('.iflloader-section').style.display == 'block') {
                                document.querySelector('.iflloader-section').style.display = "none";
                            }
                        }

                        document.querySelector(".tracktab-section .apierror").innerHTML = res.message;
                    }
                    // console.log(applicationResData);
                }).catch(function (error) {
                    console.error(error);
                })

            }).catch(function (error) {
                console.log(error);
            })

        } else if ($('[data-tab="emailTab"]:visible').length > 0) {

            callTokenizationGetEmailMobileApi().then(function (access_token) {
                console.log(access_token);

                callGetEmailMobileApi(access_token, 'email').then(function (res) {
                    console.log(res);
                    if (res.hasOwnProperty('getPolicySummaryResponse')) {
                        let applicationResData = res?.getPolicySummaryResponse;
                        //localStorage.ha
                        localStorage.setItem('applicationRes', JSON.stringify(res));

                        getApplicationResp(applicationResData, 'emailMobile');
                        localStorage.removeItem('applicationRes');
                    }
                    else {
                        if (document.querySelector('.iflloader-section') != "") {
                            if (document.querySelector('.iflloader-section').style.display == 'block') {
                                document.querySelector('.iflloader-section').style.display = "none";
                            }
                        }

                        document.querySelector(".tracktab-section .apierror").innerHTML = res.message;
                    }
                }).catch(function (error) {
                    console.error(error);
                })
            }).catch(function (error) {
                console.error(error);
            })

        } else if ($('[data-tab="mobileTab"]:visible').length > 0) {

            callTokenizationGetEmailMobileApi().then(function (access_token) {
                console.log(access_token);

                callGetEmailMobileApi(access_token, 'mobile').then(function (res) {
                    console.log(res);
                    if (res.hasOwnProperty('getPolicySummaryResponse')) {
                        let applicationResData = res?.getPolicySummaryResponse;

                        localStorage.setItem('applicationRes', JSON.stringify(res));

                        getApplicationResp(applicationResData, 'emailMobile');
                    } else {
                        if (document.querySelector('.iflloader-section') != "") {
                            if (document.querySelector('.iflloader-section').style.display == 'block') {
                                document.querySelector('.iflloader-section').style.display = "none";
                            }
                        }

                        document.querySelector(".tracktab-section .apierror").innerHTML = res.message;
                    }

                }).catch(function (error) {
                    console.error(error);
                })
            }).catch(function (error) {
                console.error(error);
            })

        }

    }

})

// cross functionality

/* Input cross icon funtionality */
function crossIconFunctionalityEvents() {
    var crossIcons = $('.appNo-wrap .right-icon-place, .jswraper .policy-input-wrapper .right-icon-place');
    var inputFields = $('.tracktab-form .appNo-wrap input, .jswraper .policy-input-wrapper input');

    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.appNo-wrap, .policy-input-wrapper',);
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();
    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.appNo-wrap, .policy-input-wrapper').find('.right-icon-place');
        if (crossIcon.length) {
            if ($(event.target).val().trim() !== '') {
                crossIcon.show();
            } else {
                crossIcon.hide();
            }
        }
    });



}

//gift city

$(".gift-city-login").click(function (event) {
    var form = $(this).parent();
    var formvaldation = isFormValid(form);
    if (formvaldation) {
        if ($('[data-tab="emailTab"]:visible').length > 0) {
            callTokenizationGetEmailMobileApi().then(function (access_token) {
                console.log(access_token);

                callGetEmailMobileApi(access_token, 'email').then(function (res) {
                    console.log(res);
                    if (res.hasOwnProperty('getPolicySummaryResponse')) {
                        let applicationResData = res?.getPolicySummaryResponse;
                        //localStorage.ha
                        localStorage.setItem('applicationRes', JSON.stringify(res));

                        getApplicationResp(applicationResData, 'emailMobile');
                        localStorage.removeItem('applicationRes');
                    }
                    else {
                        if (document.querySelector('.iflloader-section') != "") {
                            if (document.querySelector('.iflloader-section').style.display == 'block') {
                                document.querySelector('.iflloader-section').style.display = "none";
                            }
                        }

                        document.querySelector(".tracktab-section .apierror").innerHTML = res.message;
                    }
                }).catch(function (error) {
                    console.error(error);
                })
            }).catch(function (error) {
                console.error(error);
            })

        } else if ($('[data-tab="policyNo"]:visible').length > 0) {

           
        }
    }
})

function otpCursorShift() {
    var otpInputs = document.querySelectorAll('.otp');
    if (otpInputs.length > 0) {
        otpInputs.forEach(function (eachOtpInput, index) {
            eachOtpInput.addEventListener('input', function () {
                this.value = this.value.replace(/[^0-9]/g, '').replace(/(\..*?)\..*/g, '$1');
                var maxLength = parseInt(this.getAttribute('maxlength'));
                var currentLength = this.value.length;
                if (currentLength >= maxLength) {
                    var nextInput = this.nextElementSibling;
                    if (nextInput !== null) {
                        nextInput.focus();
                    }
                }
            });
            eachOtpInput.addEventListener('keydown', function (event) {
                if (event.keyCode === 8 && this.value.length === 0) {
                    var previousInput = this.previousElementSibling;
                    if (previousInput !== null && index > 0) {
                        previousInput.focus();
                    }
                }
            })
        })
    }
}

$(".gift-city #giftform .gift-city-login").on("click",function(e){
    $("#giftverifyotp").css("display","block");
    $(e.currentTarget.closest("#giftform")).css("display","none");
});

$(".gift-city #giftverifyotp .loginformcomponent__getotpbun").on("click",function(e){
    $(e.currentTarget.closest("#giftverifyotp")).css("display","none");
    $("#policydetails").css("display","flex");
});