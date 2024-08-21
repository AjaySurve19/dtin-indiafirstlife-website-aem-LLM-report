import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callGetApplicationApi, callTokenizationGetEmailMobileApi, callGetEmailMobileApi, callTokenizationApplicationApi, uploadomnidocstoken, uploadomnidocs } from "./api";
import { getApplicationResp } from "./biz";
import { trackapplicationProceed } from "../../../analytics/js/data-layer";


document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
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
                    // res = {
                    //     "success": "true",
                    //     "message": " Data Fetched Successfully. Client details found – Yes, Policy details found – Yes",
                    //     "statusCode": "200",
                    //     "clientDetailsResponse": [
                    //         {
                    //             "clientID": "70613155",
                    //             "pincode": "801105",
                    //             "country": "India",
                    //             "salutation": "Mrs.",
                    //             "firstName": "Suramita Kar",
                    //             "lastName": "Ghosh",
                    //             "gender": "Female",
                    //             "city": "",
                    //             "mobileNumber": "9546258683",
                    //             "dateOfBirth": "1970-01-01",
                    //             "panNumber": "BFMPG5440Q",
                    //             "eiaNumber": null,
                    //             "clientType": "Personal Client",
                    //             "aadharNumber": "",
                    //             "addressLine1": "Wo Chanda Kumar Ghosh Railway",
                    //             "addressLine2": "Qwater No 1ab Loco Colony Near",
                    //             "addressLine3": "Patna",
                    //             "addressLine4": null,
                    //             "addressLine5": null,
                    //             "state": "Bihar",
                    //             "directPhoneNumber": "",
                    //             "clientPhoneNumberOffice": "",
                    //             "clientPhoneNumberHp": "",
                    //             "maritalStatus": "Married",
                    //             "emailID": "suramitakarghosh@gmail.com",
                    //             "annualIncome": "300000",
                    //             "education": "Graduate",
                    //             "clientOccclass": "",
                    //             "nationality": "IND",
                    //             "occupation": "Salaried Person",
                    //             "residentStatus": "N",
                    //             "pepFlag": "N",
                    //             "isSaralBachat": null,
                    //             "hniFlag": "",
                    //             "clientAge": "54",
                    //             "updatedTimeStamp": null
                    //         }
                    //     ],
                    //     "getPolicyDetailsResponse": {
                    //         "fundDetails": [],
                    //         "payments": [
                    //             {
                    //                 "policyNumber": "71484297",
                    //                 "transactionType": "",
                    //                 "paymentDate": "2020-09-10",
                    //                 "amount": "10256.00",
                    //                 "paymentStatus": "1",
                    //                 "paymentDueDate": ""
                    //             },
                    //             {
                    //                 "policyNumber": "71484297",
                    //                 "transactionType": "",
                    //                 "paymentDate": "2021-09-28",
                    //                 "amount": "10035.00",
                    //                 "paymentStatus": "1",
                    //                 "paymentDueDate": ""
                    //             },
                    //             {
                    //                 "policyNumber": "71484297",
                    //                 "transactionType": "",
                    //                 "paymentDate": "2022-09-12",
                    //                 "amount": "10035.00",
                    //                 "paymentStatus": "1",
                    //                 "paymentDueDate": ""
                    //             },
                    //             {
                    //                 "policyNumber": "71484297",
                    //                 "transactionType": "",
                    //                 "paymentDate": "2023-09-12",
                    //                 "amount": "10035.00",
                    //                 "paymentStatus": "1",
                    //                 "paymentDueDate": ""
                    //             }
                    //         ],
                    //         "policyDetails": [
                    //             {
                    //                 "policyNumber": "71484297",
                    //                 "reinstatementFee": null,
                    //                 "lifeAssuredAadhar": "",
                    //                 "clientDetails": "70613155",
                    //                 "partialAmountWithdrawals": "0.00",
                    //                 "premiumTerm": "15",
                    //                 "riskCessationDate": "2035-09-13",
                    //                 "lifeAssuredPanNumber": "BFMPG5440Q",
                    //                 "surrenderValue": "0.00",
                    //                 "policyTerm": "15",
                    //                 "lifeInsuredFirstName": "Suramita Kar",
                    //                 "bankBranchCode": "11937",
                    //                 "persistencyFlag": "",
                    //                 "agentLastName": "Kumari",
                    //                 "billingFrequency": "Yearly",
                    //                 "productCode": "T35",
                    //                 "accountHolderName": "Suramita KarGhosh",
                    //                 "agentEmailId": "UBIN0915254@unionbankofindia.bank",
                    //                 "reinstatementRequirement": null,
                    //                 "riskCommencementDate": "2020-09-13",
                    //                 "loan": "",
                    //                 "specialTerm": "False",
                    //                 "policyStatus": "In Force",
                    //                 "lifeAssuredEmailId": "suramitakarghosh@gmail.com",
                    //                 "lifeAssuredEducation": "Graduate",
                    //                 "renewalPremium": "-9814.00",
                    //                 "lifeAssuredDateOfBirth": "1970-01-01",
                    //                 "memberId": "",
                    //                 "mandateStatus": "10",
                    //                 "threeYearsBonusDeclared": "1598.60",
                    //                 "totalTopupPremiumPaid": null,
                    //                 "croName": "VandanaKumari",
                    //                 "assigneeName": null,
                    //                 "premiumPaidDate": "2024-09-13",
                    //                 "sumAssured": "159860.00",
                    //                 "installmentPremium": "9814.00",
                    //                 "policyAssignment": "",
                    //                 "loanAgainstPolicy": "",
                    //                 "lifeInsuredLastName": "Ghosh",
                    //                 "nextPremiumDueDate": "2024-09-13",
                    //                 "accruedBonus": "7033.84",
                    //                 "renewalDueAmount": null,
                    //                 "policyIssueDate": "2020-09-13",
                    //                 "productName": "IndiaFirst Maha Jeevan Plan",
                    //                 "renewalDueDate": "2024-09-13",
                    //                 "lockingPeriod": "",
                    //                 "lifeAssuredMobileNumber": "9546258683",
                    //                 "totalPremiumPaid": "0.000",
                    //                 "nearestFpc": "",
                    //                 "preIssuanceTerm": "False",
                    //                 "annualizedAmount": "9814.000",
                    //                 "agentType": "BA",
                    //                 "paymentMethod": "Direct Debit",
                    //                 "riderSumAssured": null,
                    //                 "premiumDueAmount": "10035.00",
                    //                 "initialPremium": "-9814.00",
                    //                 "lifeAssuredContactNumber": "9546258683",
                    //                 "documentsUploaded": "",
                    //                 "croCode": "CB215643",
                    //                 "applicationDate": "2020-09-09",
                    //                 "source": "BancaAssurance",
                    //                 "assignmentLoan": "",
                    //                 "lifeAssuredGender": "Female",
                    //                 "applicationNumber": "P02034175",
                    //                 "agentPhoneNumber": "8407872929",
                    //                 "lifeAssuredOccupation": "",
                    //                 "totalRegularPremiumPaid": "40360.10",
                    //                 "totalPending ": "0.000",
                    //                 "accountNumber": "687102010001525",
                    //                 "agentFirstName": "Vandana",
                    //                 "amountInSuspense": "0.00",
                    //                 "bankBranchName": "KHAGAUL",
                    //                 "partialWithdrawalDate": "0.00",
                    //                 "riderName": null,
                    //                 "unclaimedSuspenseAmount": null,
                    //                 "agentId": "CB215643",
                    //                 "worksiteId": "NA",
                    //                 "policyType": "Regular Premium",
                    //                 "khataId": "NA",
                    //                 "premiumStatus": "Premium Paying",
                    //                 "lastPremiumPaidDate": "2023-09-13",
                    //                 "lastPremiumPaidAmount": "10035.00",
                    //                 "productType": "Traditional - Par",
                    //                 "lifeAssuredDOB": "1970-01-01",
                    //                 "accountType": "SAVS",
                    //                 "bankName": "Andhra bank - Andhra bank",
                    //                 "ifscCode": "DUMMY",
                    //                 "investmentStrategyPlan": "Blank",
                    //                 "unclaimedAmount": null,
                    //                 "contractSuspenseAmount": "0.00",
                    //                 "revisionaryBonusAccruedTillDate": "7033.840",
                    //                 "guaranteedAdditionalAccruedTillDate": null,
                    //                 "totalInstallmentPremium": "9814.00",
                    //                 "pensionAmount": null,
                    //                 "pensionFrequency": null,
                    //                 "withdrawalType": null,
                    //                 "policyHolderRelationshipWithSubscriber": "",
                    //                 "uploadRecordType": "",
                    //                 "policyCancellationDate": "0",
                    //                 "policyCancellationReason": "",
                    //                 "policyCancellationDetailedReason": ""
                    //             }
                    //         ],
                    //         "nomineeAppointeeDetails": [
                    //             {
                    //                 "nomineeClientID": "70613707",
                    //                 "nomineeFirstName": "Chandan Kumar",
                    //                 "nomineeLastName": "Ghosh",
                    //                 "nomineeContactNumber": null,
                    //                 "nomineeRelationship": "Spouse",
                    //                 "nomineePercentage": "100.00",
                    //                 "nomineeAddress": "Wo Chanda Kumar Ghosh Railway Qwater No 1ab Loco Colony Near Patna  Bihar",
                    //                 "appointeeClientID": "",
                    //                 "appointeeFirstName": null,
                    //                 "appointeeLastName": null,
                    //                 "appointeeContactNumber": null,
                    //                 "relationshipWithAppointee": " ",
                    //                 "appointeeAge": null,
                    //                 "appointeeAddress": null,
                    //                 "nomineeDOB": "1953-01-29",
                    //                 "nomineeGender": "Male",
                    //                 "nomineeSalutation": "Mr.",
                    //                 "appointeeDOB": null,
                    //                 "appointeeGender": null,
                    //                 "appointeeSalutation": null
                    //             }
                    //         ]
                    //     }
                    // }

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

export function docSubmit() {
    $(".submit-btn-wrap .sub-btn").click(async function (event) {
        event.preventDefault();

        // Flag to check if any input is invalid
        let allValid = true;

        // Array to collect valid file inputs
        let validFileInputs = [];

        // Select all file input elements
        let inputFiles = $('input[type="file"].input-field.hidden-input');

        // Iterate over each file input
        inputFiles.each(function () {
            let fileInput = $(this);
            let nextElement = fileInput.next();

            // Check if files are selected
            if (fileInput[0].files.length > 0) {
                // Remove error state and hide the error message
                fileInput.parent().find('.active-state').removeClass('error-active');
                nextElement.addClass('dsp-none').removeClass('dsp-block');

                // Add valid file input to the array
                validFileInputs.push(fileInput);
            } else {
                // Add error state and show the error message
                fileInput.parent().find('.active-state').addClass('error-active');
                nextElement.addClass('dsp-block').removeClass('dsp-none');
                // Set allValid to false if any input is invalid
                allValid = false;
            }
        });

        // If all inputs are valid, proceed with API calls
        if (allValid && validFileInputs.length > 0) {
            try {
                for (let i = 0; i < validFileInputs.length; i++) {
                    // Get the access token
                    let access_token = await uploadomnidocstoken();
                    console.log('index',i);
                    console.log(access_token);
                    uploadomnidocs(access_token, event)
                }
                console.log('All files uploaded successfully');
            } catch (error) {
                console.error('Error during upload process:', error);
            }
        } else {
            console.log('Please correct the errors before submitting.');
        }
    });
}