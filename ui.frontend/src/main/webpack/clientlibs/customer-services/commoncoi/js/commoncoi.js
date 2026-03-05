import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callGetFSurrenderForm, groupDetailsTokan, getCoiWebDataToken, coiPdfGen } from './api';
import { downloadDocument } from "../../../analytics/js/data-layer";

$(document).ready(function () {

    const closeThankYouBtn = document.querySelectorAll('.cross-img-popup');
    const thankYouPopup = document.querySelector('.popup-thankyou');
    if (closeThankYouBtn) {
        closeThankYouBtn.forEach(function (btn) {
            btn.addEventListener('click', function () {
                thankYouPopup.style.display = "none";
                document.querySelector(".pmjjby-banner-form #cal-inp").value = "";
                document.querySelector(".pmjjby-banner-form .register-wrapper input").value = "";
                document.body.style.overflow = 'auto';
            })
        })
    }

    $("#productName ul li:first-child").addClass('active')

    // if (document.querySelector(".popup-thankyou") != null) {
    //     document.querySelector(".popup-thankyou").addEventListener('click', function (event) {
    //         if (event.target === document.querySelector(".popup-thankyou")) {
    //             thankYouPopup.style.display = 'none';
    //             document.body.style.overflow = 'auto'; // Enable scrolling
    //         } else if (event.target === document.querySelector(".popup-thankyou-section")) {
    //             thankYouPopup.style.display = 'none';
    //             document.body.style.overflow = 'auto'; // Enable scrolling
    //         }
    //         document.querySelector(".pmjjby-banner-form #cal-inp").value = "";
    //         document.querySelector(".pmjjby-banner-form .register-wrapper input").value = "";
    //     })
    // }
    // Loop through each dropdown container
    $('.pmjjby-banner-form .dropdown_container').each(function () {
        // Set the default value to the first option within this dropdown
        var defaultOption = $(this).find('.dropdown_wrap .dropdown-content li:first-child').text();
        $(this).find('.dropdown_wrap .selectedText').text(defaultOption);
    });

    if ($('#registerLabel').hasClass('dsp-none')) {
        $('#masterPolicy').parents('.left_side_inputs_wrap').css('display', 'flex');
    } else {
        $('#masterPolicy').parents('.left_side_inputs_wrap').css('display', 'none');
    }

    Array.from($('#numberType .dropdown_wrap ul li')).forEach(function (ele) {
        if ($(ele).text().trim() == $('#numberType .selectedText').text().trim()) {
            // console.log($(ele));
            $('#numberType .input_label').addClass('dsp-none');
        }
    })

    $('#numberType .dropdown_wrap ul li').on('click', function (e) {
        $('.label label').addClass('dsp-none');
        $(`.${$(this).attr('value')}`).removeClass('dsp-none');
        let eleID = $(`.${$(this).attr('value')}`).attr('id');
        $('.register-wrapper input').addClass('dsp-none');
        $(`.register-wrapper #${eleID}`).removeClass('dsp-none');
        $(`.register-wrapper #${eleID}`).val('');
        $(`.register-wrapper .error-txt`).removeClass('d-block');
        $(`.register-wrapper #${eleID}`).removeClass('error-active');
        $(`.register-wrapper .error-txt`).html('');
        $('.register-wrapper .right-icon-place').hide();
        if (eleID == 'registerLabel') {
            $('#masterPolicy').parents('.left_side_inputs_wrap').css('display', 'none');
            $('#masterPolicy').removeClass('dsp-none');
            $('#masterPolicy').val('');
        } else {
            $('#masterPolicy').parents('.left_side_inputs_wrap').css('display', 'flex');
            $('#masterPolicy').removeClass('dsp-none');
            $('#masterPolicy').val('');
        }
    });

    $("#productName .dropdown_wrap ul li").on("click", function (e) {
        $(e.currentTarget).parent("ul").find(".active").removeClass("active");
        $(e.currentTarget).addClass("active");
    });

    $('.download-buttn').on('click', function (event) {

        var form = $(this).parents('.left_side_inputs');
        var formvaldation = isFormValid(form);

        document.querySelectorAll(".pmjjby-banner-form .left_side_inputs_wrap input").forEach(function (input) {
            if (input.hasAttribute("data-required")) {
                if (input.value.trim() == "" || input.value == undefined) {
                    if (input.getAttribute("data-required") == "no") {
                        if (input.classList.contains("error-active")) {
                            input.classList.remove("error-active");
                            input.nextElementSibling.classList.remove("d-block")
                            input.parentElement.querySelector("span").innerText = "";
                            input.parentElement.classList.add("valid")
                        }
                    }
                }
            } else {
                if (input.parentElement.querySelector("span").innerText != "") {
                    if (!input.classList.contains("error-active")) {
                        input.classList.add("error-active")
                    }
                }
            }
        })
        var validcounter = 0;
        document.querySelectorAll(".pmjjby-banner-form .left_side_inputs_wrap input").forEach(function (input) {
            if (input.parentElement.classList.contains("valid")) {
                validcounter++;
            }
        })

        if (validcounter == document.querySelectorAll(".pmjjby-banner-form .left_side_inputs_wrap input").length) {
            formvaldation = true;
        }
        if (formvaldation) {
            groupDetailsTokan().then(function (access_token) {
                callGetFSurrenderForm(access_token).then(function (res) {
                    if (res.statusCode == 200 && res.success == "true") {
                        console.log(res, 'response');

                        const requestBody = requestGenerate(res, $("#productName .active").data("value"))

                        getCoiWebDataToken().then(function (response) {
                            console.log(response);
                            coiPdfGen(response, requestBody).then(function (res) {
                                console.log(res); // remove this later
                                $('.errorRemove').remove();
                                if (res.status == 200 && res.message.includes("Successfully")) {
                                    downloadDocument("COI Form", "", "", window.location.href.split("/").pop().split(".")[0].split("#")[0], "");
                                    const base64String = res?.fileContent; // Assuming x.byteStream contains the Base64 string representing the PDF data
                                    $('.error2-txt').remove();
                                    if (document.querySelector('.iflloader-section') != "") {
                                        document.querySelector('.iflloader-section').style.display = "none";

                                    }
                                    document.querySelector('.popup-thankyou').style.display = 'block';
                                    document.body.style.overflow = 'hidden';
                                    let pdfName = $('.colNumberLabel').hasClass('dsp-none') ? $('.register-wrapper #registerLabel').val() : $('.register-wrapper #colNumberLabel').val();
                                    downloadPdf(base64String, `${pdfName}.pdf`);
                                    $('.input_wrapper').find('input').val('');
                                    $('.input_wrapper').find('.right-icon-place').css('display', 'none')
                                } else {
                                    console.log('Error');
                                    if (document.querySelector('.iflloader-section') != "") {
                                        document.querySelector('.iflloader-section').style.display = "none";

                                    }
                                    if (res?.msg) {
                                        $('.left_side_wrapper').before(`<span class="error2-txt errorRemove">${res?.msg}</span>`)
                                    } else {
                                        $('.left_side_wrapper').before(`<span class="error2-txt errorRemove">${'Somthing is Wrong'}</span>`)
                                    }
                                    document.querySelector('.popup-thankyou').style.display = 'none';
                                }
                            })
                        }).catch(function (err) {
                            console.log(err)
                        });
                    }
                }).catch(function (error) {
                    console.error(error);
                });
            });
        }
    });

    crossIconFunctionalityEvents();
});

function downloadPdf(base64String, fileName) {
    // Convert Base64 string to Uint8Array
    const byteCharacters = atob(base64String);
    const byteArray = new Uint8Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteArray[i] = byteCharacters.charCodeAt(i);
    }

    // Create a Blob from the Uint8Array
    const blob = new Blob([byteArray], { type: 'application/pdf' });

    // Create a URL representing the PDF
    const pdfUrl = URL.createObjectURL(blob);

    // Create a temporary anchor element
    const anchor = document.createElement('a');
    anchor.href = pdfUrl;
    anchor.download = fileName; // Set the filename for the downloaded file

    // Trigger a click event on the anchor element to initiate download
    anchor.click();

    // Cleanup when URL is no longer needed
    URL.revokeObjectURL(pdfUrl);
}

function crossIconFunctionalityEvents() {
    var crossIcons = $('.register-wrapper .right-icon-place');
    var inputFields = $('.register-wrapper input');

    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.register-wrapper');
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();
    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.register-wrapper').find('.right-icon-place');
        if (crossIcon.length) {
            if ($(event.target).val().trim() !== '') {
                crossIcon.show();
            } else {
                crossIcon.hide();
            }
        }
    });

}

document.addEventListener('DOMContentLoaded', function () {
    var inputFields = document.querySelectorAll('#cal-inp-pmjjby');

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

function requestGenerate(data, identifer) {
    var requestData = {};
    let transactionArray = [];

    switch (identifer) {
        case "GCL":
            requestData = {
                "triggerName": "IFL_OnDemand_GroupCreditLife",
                "to": [],
                "cc": [],
                "bcc": [],
                "mobileNumber": data.getGroupCoiResponse.data[0]?.mobileNo,
                "communicationCode": "0",
                "attachementRequired": "yes",
                "isPdfRequired": true,
                "data": {
                    "HeaderName": "",
                    "UIN": data.getGroupCoiResponse.data[0]?.UIN,
                    /* "Address": data.getGroupCoiResponse.data[0]?.addressLine01 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine02 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine03 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine04 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine05 + ' - ' + data.getGroupCoiResponse.data[0]?.pinCode, */
                    "AddressLine01": data.getGroupCoiResponse.data[0]?.addressLine01,
                    "AddressLine02":data.getGroupCoiResponse.data[0]?.addressLine02,
                    "AddressLine03":data.getGroupCoiResponse.data[0]?.addressLine03,
                    "AddressLine04":data.getGroupCoiResponse.data[0]?.addressLine04,
                    "AddressLine05":data.getGroupCoiResponse.data[0]?.addressLine05,
                    "MobileNo": data.getGroupCoiResponse.data[0]?.mobileNo,
                    "MasterPolicyholderName": data.getGroupCoiResponse.data[0]?.masterPolicyHolderName,
                    "MasterPolicyNo": data.getGroupCoiResponse.data[0]?.masterPolicyNumber,
                    "BaseSumAssured": data.getGroupCoiResponse.data[0]?.baseSumAssured,
                    "premiumPaid": data.getGroupCoiResponse.data[0]?.dprem01,
                    "PremiumPayingFrequency": data.getGroupCoiResponse.data[0]?.premiumPayingFrequency,
                    "COINumber": data.getGroupCoiResponse.data[0]?.coiNo,
                    "MemberNumber": data.getGroupCoiResponse.data[0]?.memberNumber,
                    "MemberAge": data.getGroupCoiResponse.data[0]?.memberAge,
                    "JointMemberName": data.getGroupCoiResponse.data[0]?.jointMember,
                    "jointMemberDOB": data.getGroupCoiResponse.data[0]?.jointMemberDOB,
                    "DateOfBirth": data.getGroupCoiResponse.data[0]?.borrowerDOB,
                    "Gender": data.getGroupCoiResponse.data[0]?.borrowerGender,
                    "NomineeName": data.getGroupCoiResponse.data[0]?.nomineeName,
                    "PercentageShare": data.getGroupCoiResponse.data[0]?.percentageShare,
                    "AgeOfNominee": data.getGroupCoiResponse.data[0]?.nomineeAge,
                    "RelationshipOfNominee": data.getGroupCoiResponse.data[0]?.relationshipOfNominee,
                    "AppointeeName": data.getGroupCoiResponse.data[0]?.appointeeName,
                    // "RelationshipOfAppointee": data.getGroupCoiResponse.data[0]?.relationshipOfAppointee,
                    "JointLifeSumAssured": data.getGroupCoiResponse.data[0]?.jointLifeSumAssured,
                    "GroupCriticalRiderSumAssured": data.getGroupCoiResponse.data[0]?.riderDetails[0]?.depnt1[0]?.rider1[0]?.riderSumAssured,
                    "GroupCriticalRiderPremium": data.getGroupCoiResponse.data[0]?.riderDetails[0]?.depnt1[0]?.rider1[0]?.riderPremium,
                    "CoverType": data.getGroupCoiResponse.data[0]?.typeOfCover,
                    "loanNo": data.getGroupCoiResponse.data[0]?.loanNo,
                    "borrowerName": data.getGroupCoiResponse.data[0]?.borrowerName,
                    "borrowerDOB": data.getGroupCoiResponse.data[0]?.borrowerDOB,
                    "borrowerGender": data.getGroupCoiResponse.data[0]?.borrowerGender,
                    "borrowerMemberID": data.getGroupCoiResponse.data[0]?.borrowerMemberID,
                    "jointborrowerName": data.getGroupCoiResponse.data[0]?.jointborrowerName,
                    "jointborrowerGender": data.getGroupCoiResponse.data[0]?.jointborrowerGender,
                    "jointborrowerMemberID": data.getGroupCoiResponse.data[0]?.jointborrowerMemberID,
                    "thirdBorrowerName": data.getGroupCoiResponse.data[0]?.thirdBorrowerName,
                    "thirdBorrowerDOB": data.getGroupCoiResponse.data[0]?.thirdBorrowerDOB,
                    "thirdBorrowerGender": data.getGroupCoiResponse.data[0]?.thirdBorrowerGender,
                    "fourthBorrowerName": data.getGroupCoiResponse.data[0]?.fourthBorrowerName,
                    "fourthBorrowerDOB": data.getGroupCoiResponse.data[0]?.fourthBorrowerDOB,
                    "fourthBorrowerGender": data.getGroupCoiResponse.data[0]?.fourthBorrowerGender,
                    "SumAssured": data.getGroupCoiResponse.data[0]?.sumassured,
                    "totalsumassured": data.getGroupCoiResponse.data[0]?.totalsumassured,
                    "PlanOption": data.getGroupCoiResponse.data[0]?.benefitOption,
                    "PAYMTH": data.getGroupCoiResponse.data[0]?.paymth,
                    "CoverTerm": data.getGroupCoiResponse.data[0]?.coverTerm,
                    "PremiumPaymentTerm": data.getGroupCoiResponse.data[0]?.premiumPaymentTerm,
                    "CoverCommencementDate": data.getGroupCoiResponse.data[0]?.coverCommencementDate,
                    "CoverCeasingDate": data.getGroupCoiResponse.data[0]?.coverEndDate,
                    "MoratoriumPeriod": data.getGroupCoiResponse.data[0]?.mordur,
                    "PremiumDueDate": data.getGroupCoiResponse.data[0]?.pduedat,
                    "LastPremiumDueDate": data.getGroupCoiResponse.data[0]?.pduedat,
                    "InstallementPremiumLife1": data.getGroupCoiResponse.data[0]?.installementPremium,
                    "JointLifeSumAssured": data.getGroupCoiResponse.data[0]?.sumassured,
                    "jointLifeSumAssuredlife2": data.getGroupCoiResponse.data[0]?.jointLifeSumAssured,
                    "jointLifeSumAssuredlife3": data.getGroupCoiResponse.data[0]?.life3SumAssured,
                    "jointLifeSumAssuredlife4": data.getGroupCoiResponse.data[0]?.life4SumAssured,
                    "lprcnt01": data.getGroupCoiResponse.data[0]?.lprcnt01,
                    "lprcnt02": data.getGroupCoiResponse.data[0]?.lprcnt02,
                    "lprcnt03": data.getGroupCoiResponse.data[0]?.lprcnt03,
                    "lprcnt04": data.getGroupCoiResponse.data[0]?.lprcnt04,
                    "LoanAmount": data.getGroupCoiResponse.data[0]?.sumassured,
                    "Out_loan_term": data.getGroupCoiResponse.data[0]?.coverTerm,
                    "loanType": data.getGroupCoiResponse.data[0]?.loanType,
                    "PremiumPaidLife2": data.getGroupCoiResponse.data[0]?.dprem02,
                    "InterestRate":data.getGroupCoiResponse.data[0]?.interestRate,
                    "PaymentMode":data.getGroupCoiResponse.data[0]?.PayMode,
                    "JointBorrowerSumAssured":data.getGroupCoiResponse.data[0]?.sumassuredJointBorrower,
                    "GroupDisabilityRiderSumAssured": "",
                    "GroupDisabilityRiderPremium": "",
                    "GroupAdditionalTermRiderSumAssured": "",
                    "GroupAdditionalTermRiderPremium": "",
                    "GroupAdditionalSpouseRiderSumAssured": "",
                    "GroupAdditionalSpouseRiderPremium": "",
                    "GroupProtectionAccidentalRiderSumAssured": "",
                    "GroupProtectionAccidentalRiderPremium": "",
                    "GroupProtectionTerminalRiderSumAssured": "",
                    "GroupProtectionTerminalRiderPremium": "",
                    "TotalRiderPremium": "",
                    "TotalPremium": "",
                    "JointLifeSumAssured": data.getGroupCoiResponse.data[0]?.jointLifeSumAssured,
                    "relationshipwithmemberinsured": data.getGroupCoiResponse.data[0]?.relationshipwithmemberInsured,
                    "Schedule": data.getGroupCoiResponse.data[0]?.coverSchedule,
                    "LoanDetails": [
                        {
                            "LoanAccountNo":data.getGroupCoiResponse.data[0]?.loanNo,
                            "COINo": data.getGroupCoiResponse.data[0]?.coiNo,
                            "LoanAmount": data.getGroupCoiResponse.data[0]?.sumassured,
                            "LoanTerm": data.getGroupCoiResponse.data[0]?.coverTerm,
                            "LoanInterestRate": data.getGroupCoiResponse.data[0]?.interestRate,
                            "Schedule": ''
                        }
                    ]
                }
            };
            data.getGroupCoiResponse.data[0]?.loanScheduler.forEach(function (e) {
                transactionArray.push({
                    "Month": e.mrtamnth,
                    "OutstandingLoanAmount": e.suminsu
                })
            });
            requestData.data.LoanDetails[0].Schedule = transactionArray;
            break;
        case "GLP":
            requestData = {
                "triggerName": "IFL_OnDemand_GLP",
                "to": [],
                "cc": [],
                "bcc": [],
                "mobileNumber": data.getGroupCoiResponse.data[0]?.mobileNo,
                "communicationCode": "0",
                "attachementRequired": "yes",
                "isPdfRequired": true,
                "data": {
                    "HeaderName": "",
                    "UIN": data.getGroupCoiResponse.data[0]?.UIN,
                    "Address": data.getGroupCoiResponse.data[0]?.addressLine01 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine02 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine03 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine04 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine05 + ' - ' + data.getGroupCoiResponse.data[0]?.pinCode,
                    "MobileNo": data.getGroupCoiResponse.data[0]?.mobileNo,
                    "MasterPolicyholderName": data.getGroupCoiResponse.data[0]?.masterPolicyHolderName,
                    "MasterPolicyNo": data.getGroupCoiResponse.data[0]?.masterPolicyNumber,
                    "BaseSumAssured": data.getGroupCoiResponse.data[0]?.baseSumAssured,
                    "premiumPaid": data.getGroupCoiResponse.data[0]?.dprem01,
                    "PremiumPayingFrequency": data.getGroupCoiResponse.data[0]?.premiumPayingFrequency,
                    "COINumber": data.getGroupCoiResponse.data[0]?.coiNo,
                    "MemberNumber": data.getGroupCoiResponse.data[0]?.memberNumber,
                    "MemberAge": data.getGroupCoiResponse.data[0]?.memberAge,
                    "JointMemberName": data.getGroupCoiResponse.data[0]?.jointMember,
                    "jointborrowerDOB": data.getGroupCoiResponse.data[0]?.jointMemberDOB,
                    // "DateOfBirth": data.getGroupCoiResponse.data[0]?.memberDateOfBirth,
                    // "Gender": data.getGroupCoiResponse.data[0]?.memberGender,
                    // "NomineeName": data.getGroupCoiResponse.data[0]?.nomineeName,
                    // "PercentageShare": data.getGroupCoiResponse.data[0]?.percentageShare,
                    // "AgeOfNominee": data.getGroupCoiResponse.data[0]?.nomineeAge,
                    "RelationshipOfNominee": data.getGroupCoiResponse.data[0]?.relationshipOfNominee,
                    // "AppointeeName": data.getGroupCoiResponse.data[0]?.appointeeName,
                    // "RelationshipOfAppointee": data.getGroupCoiResponse.data[0]?.relationshipOfAppointee,
                    "JointLifeSumAssured": data.getGroupCoiResponse.data[0]?.jointLifeSumAssured,
                    "GroupCriticalRiderSumAssured": data.getGroupCoiResponse.data[0]?.riderDetails[0]?.depnt1[0]?.rider1[0]?.riderSumAssured,
                    "GroupCriticalRiderPremium": data.getGroupCoiResponse.data[0]?.riderDetails[0]?.depnt1[0]?.rider1[0]?.riderPremium,
                    "typeOfCover": data.getGroupCoiResponse.data[0]?.typeOfCover,
                    "loanNo": data.getGroupCoiResponse.data[0]?.loanNo,
                    "borrowerName": data.getGroupCoiResponse.data[0]?.borrowerName,
                    "borrowerDOB": data.getGroupCoiResponse.data[0]?.borrowerDOB,
                    "borrowerGender": data.getGroupCoiResponse.data[0]?.borrowerGender,
                    "borrowerMemberID": data.getGroupCoiResponse.data[0]?.borrowerMemberID,
                    "jointborrowerName": data.getGroupCoiResponse.data[0]?.jointborrowerName,
                    "jointborrowerGender": data.getGroupCoiResponse.data[0]?.jointborrowerGender,
                    "jointborrowerMemberID": data.getGroupCoiResponse.data[0]?.jointborrowerMemberID,
                    "thirdBorrowerName": data.getGroupCoiResponse.data[0]?.thirdBorrowerName,
                    "thirdBorrowerDOB": data.getGroupCoiResponse.data[0]?.thirdBorrowerDOB,
                    "thirdBorrowerGender": data.getGroupCoiResponse.data[0]?.thirdBorrowerGender,
                    "fourthBorrowerName": data.getGroupCoiResponse.data[0]?.fourthBorrowerName,
                    "fourthBorrowerDOB": data.getGroupCoiResponse.data[0]?.fourthBorrowerDOB,
                    "fourthBorrowerGender": data.getGroupCoiResponse.data[0]?.fourthBorrowerGender,
                    "SumAssured": data.getGroupCoiResponse.data[0]?.sumassured,
                    "totalsumassured": data.getGroupCoiResponse.data[0]?.totalsumassured,
                    "PLANNO": data.getGroupCoiResponse.data[0]?.benefitOption,
                    "PAYMTH": data.getGroupCoiResponse.data[0]?.paymth,
                    "coverTerm": data.getGroupCoiResponse.data[0]?.coverTerm,
                    "premiumPaymentTerm": data.getGroupCoiResponse.data[0]?.premiumPaymentTerm,
                    "Pay_Frequency": data.getGroupCoiResponse.data[0]?.premiumPayingFrequency,
                    "coverCommencementDate": data.getGroupCoiResponse.data[0]?.coverCommencementDate,
                    "coverEndDate": data.getGroupCoiResponse.data[0]?.coverEndDate,
                    "MORDUR": data.getGroupCoiResponse.data[0]?.mordur,
                    "PDUEDAT": data.getGroupCoiResponse.data[0]?.pduedat,
                    "DPREM01": data.getGroupCoiResponse.data[0]?.installementPremium,
                    "JointLifeSumAssured": data.getGroupCoiResponse.data[0]?.sumassured,
                    "jointLifeSumAssuredlife2": data.getGroupCoiResponse.data[0]?.jointLifeSumAssured,
                    "jointLifeSumAssuredlife3": data.getGroupCoiResponse.data[0]?.life3SumAssured,
                    "jointLifeSumAssuredlife4": data.getGroupCoiResponse.data[0]?.life4SumAssured,
                    "lprcnt01": data.getGroupCoiResponse.data[0]?.lprcnt01,
                    "lprcnt02": data.getGroupCoiResponse.data[0]?.lprcnt02,
                    "lprcnt03": data.getGroupCoiResponse.data[0]?.lprcnt03,
                    "lprcnt04": data.getGroupCoiResponse.data[0]?.lprcnt04,
                    "LoanAmount": data.getGroupCoiResponse.data[0]?.sumassured,
                    "Out_loan_term": data.getGroupCoiResponse.data[0]?.coverTerm,
                    "loanType": data.getGroupCoiResponse.data[0]?.loanType,
                    "PremiumPaidLife2": data.getGroupCoiResponse.data[0]?.dprem02,
                    "GroupDisabilityRiderSumAssured": "",
                    "GroupDisabilityRiderPremium": "",
                    "GroupAdditionalTermRiderSumAssured": "",
                    "GroupAdditionalTermRiderPremium": "",
                    "GroupAdditionalSpouseRiderSumAssured": "",
                    "GroupAdditionalSpouseRiderPremium": "",
                    "GroupProtectionAccidentalRiderSumAssured": "",
                    "GroupProtectionAccidentalRiderPremium": "",
                    "GroupProtectionTerminalRiderSumAssured": "",
                    "GroupProtectionTerminalRiderPremium": "",
                    "TotalRiderPremium": "",
                    "TotalPremium": "",
                    "jointsumassured": data.getGroupCoiResponse.data[0]?.jointLifeSumAssured
                    // "Transaction": data.getGroupCoiResponse.data[0]?.loanScheduler
                }
            };
            // let transactionArray = [];
            data.getGroupCoiResponse.data[0].loanScheduler.forEach(function (e) {
                transactionArray.push({
                    "Loan_in_Years": "",
                    "Loan_Term_Years": e.mrtamnth,
                    "Loan_Amount": e.suminsu
                })
            });
            requestData.data.Transaction = transactionArray;
            let nominees = [];

            // Get the bnfcryDetails array (which contains multiple nominee details)
            const bnfcryDetails = data.getGroupCoiResponse.data[0]?.bnfcryDetails || [];

            if (bnfcryDetails.length > 0) {
                // Loop through each bnfcryDetails item (which could contain multiple nominees)
                nominees = bnfcryDetails.flatMap((bnfcry) =>
                    (bnfcry?.bnf1 || []).map(bnf => ({
                        "NomineeName": bnf.bnfname,
                        "PercentageShare": bnf.bfnper,
                        "AgeOfNominee": bnf.bnfage,
                        "RelationshipOfNominee": bnf.bnfrel,
                        "AppointeeName": bnf.bnfappname,
                        "RelationshipOfAppointee": bnf.bnfrelapp
                    }))
                );
            } else {
                nominees = [];  // If bnfcryDetails is empty, set nominees as an empty array.
            }

            requestData.data.Nominee = nominees
            // console.log(nominees);
            break;
        case "Health":
            requestData = {
                "triggerName": "IFL_OnDemand_Hospicare",
                "to": [],
                "cc": [],
                "bcc": [],
                "mobileNumber": data.getGroupCoiResponse.data[0]?.mobileNo,
                "communicationCode": "0",
                "attachementRequired": "yes",
                "isPdfRequired": true,
                "data": {
                    "HeaderName": data.getGroupCoiResponse.data[0]?.memberName,
                    "UIN": data.getGroupCoiResponse.data[0]?.UIN,
                    "Address": data.getGroupCoiResponse.data[0]?.addressLine1 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine2 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine3 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine4 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine5 + ' - ' + data.getGroupCoiResponse.data[0]?.pinCode,
                    "MasterPolicyholderName": data.getGroupCoiResponse.data[0]?.masterPolicyHolder,
                    "MasterPolicyNo": data.getGroupCoiResponse.data[0]?.masterPolicyNo,
                    "BaseSumAssured": data.getGroupCoiResponse.data[0]?.sumAssured,
                    "InstallmentPremium": data.getGroupCoiResponse.data[0]?.installmentPremium,
                    "PaymentFrequency": data.getGroupCoiResponse.data[0]?.premiumPaymentFrequency,
                    "COINumber": data.getGroupCoiResponse.data[0]?.coiNo,
                    "MemberNumber": data.getGroupCoiResponse.data[0]?.memberNo,
                    "MemberAge": data.getGroupCoiResponse.data[0]?.memberAge,
                    "ReferenceNumber": data.getGroupCoiResponse.data[0]?.applicationNo,
                    "NumberCashBenefit": data.getGroupCoiResponse.data[0]?.noofHospitalCashBenefitDuringTermOfThePolicy,
                    "PolicyPeriod": data.getGroupCoiResponse.data[0]?.policyPeriod,
                    "NomineeName": data.getGroupCoiResponse.data[0]?.nomineeName,
                    "PercentageShare": data.getGroupCoiResponse.data[0]?.nomineePercentage,
                    "AgeOfNominee": data.getGroupCoiResponse.data[0]?.bnfcryDetails[0]?.bnf1[0]?.bnfage,
                    "RelationshipOfNominee": data.getGroupCoiResponse.data[0]?.bnfcryDetails[0]?.bnf1[0]?.bnfrel,
                    "AppointeeName": data.getGroupCoiResponse.data[0]?.appointeeName,
                    "RelationshipOfAppointee": data.getGroupCoiResponse.data[0]?.relationshipOfAppointeeWithNominee,
                    "PolicyCommensementDate": data.getGroupCoiResponse.data[0]?.memberRiskCommencementDate,
                    "RiskCommensementDate": data.getGroupCoiResponse.data[0]?.memberRiskCommencementDate,
                    "RiskCessationDate": data.getGroupCoiResponse.data[0]?.memberRiskCessationDate,
                    "PremiumDuteDate": data.getGroupCoiResponse.data[0]?.premiumDueDate,
                    "MobileNo": data.getGroupCoiResponse.data[0]?.mobileNumber,
                    "TotalPremium": data.getGroupCoiResponse.data[0]?.totalPremium
                }
            };
            break;
        case "Micro":
            requestData = {
                "triggerName": "IFL_OnDemand_Micro",
                "to": [],
                "cc": [],
                "bcc": [],
                "mobileNumber": data.getGroupCoiResponse.data[0]?.mobileNo,
                "communicationCode": "0",
                "attachementRequired": "yes",
                "isPdfRequired": true,
                "data": {
                    "HeaderName": "",
                    "UIN": data.getGroupCoiResponse.data[0]?.UIN,
                    "Address": data.getGroupCoiResponse.data[0]?.addressLine01 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine02 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine03 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine04 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine05 + ' - ' + data.getGroupCoiResponse.data[0]?.pinCode,
                    "MasterPolicyholderName": data.getGroupCoiResponse.data[0]?.masterPolicyHolderName,
                    "MasterPolicyNo": data.getGroupCoiResponse.data[0]?.masterPolicyNumber,
                    "CoverType": data.getGroupCoiResponse.data[0]?.CoverType,
                    "LoanNo": data.getGroupCoiResponse.data[0]?.loanNo,
                    "DateOfBirth": data.getGroupCoiResponse.data[0]?.memberDateOfBirth,
                    "JointBorrowerDateOfBirth": data.getGroupCoiResponse.data[0]?.borrowerDOB,
                    "Gender": data.getGroupCoiResponse.data[0]?.memberGender,
                    "JointBorrowerGender": data.getGroupCoiResponse.data[0].jointborrowerGender,
                    "MemberNumber": data.getGroupCoiResponse.data[0]?.memberNumber,
                    "PrimaryBorrowerName": data.getGroupCoiResponse.data[0]?.borrowerName,
                    "loanType": data.getGroupCoiResponse.data[0]?.loanType,
                    "DateOfBirth": data.getGroupCoiResponse.data[0]?.borrowerDOB,
                    "Gender": data.getGroupCoiResponse.data[0]?.borrowerGender,
                    "MemberNumber": data.getGroupCoiResponse.data[0]?.borrowerMemberID,
                    "JointBorrowerName": data.getGroupCoiResponse.data[0]?.secondaryBorrowerName,
                    "JointBorrowerDateOfBirth": data.getGroupCoiResponse.data[0]?.jointMemberDOB,
                    "JointBorrowerGender": data.getGroupCoiResponse.data[0]?.jointborrowerGender,
                    // "NomineeName": data.getGroupCoiResponse.data[0]?.nomineeName,
                    "PercentageShare": data.getGroupCoiResponse.data[0]?.percentageShare,
                    "AgeOfNominee": data.getGroupCoiResponse.data[0]?.nomineeAge,
                    "RelationshipOfNominee": data.getGroupCoiResponse.data[0]?.relationshipOfNominee,
                    "AppointeeName": data.getGroupCoiResponse.data[0]?.appointeeName,
                    "RelationshipOfAppointee": data.getGroupCoiResponse.data[0]?.relationshipOfAppointee,
                    "coiNo": data.getGroupCoiResponse.data[0]?.coiNo,
                    "loanAccountNumber": data.getGroupCoiResponse.data[0]?.loanNo,
                    "LoanAmount": data.getGroupCoiResponse.data[0]?.cvrLoanAmt,
                    "Out_loan_term": data.getGroupCoiResponse.data[0]?.coverTerm,
                    "DPREM01": data.getGroupCoiResponse.data[0]?.dprem01,
                    "DPREM02": data.getGroupCoiResponse.data[0]?.dprem02,
                    "SumAssured": data.getGroupCoiResponse.data[0]?.sumassured,
                    "SumAssuredType": data.getGroupCoiResponse.data[0]?.typeOfCover,
                    "CoverType": data.getGroupCoiResponse.data[0]?.typeOfCover,
                    "InterestRate": data.getGroupCoiResponse.data[0]?.interestRate,
                    "PAYMTH": data.getGroupCoiResponse.data[0]?.paymth,
                    "CoverTerms": data.getGroupCoiResponse.data[0]?.coverTerm,
                    "PremiumPayment": data.getGroupCoiResponse.data[0]?.premiumPaymentTerm,
                    "Terms": data.getGroupCoiResponse.data[0]?.coverTerm,
                    "PaymentFrequency": data.getGroupCoiResponse.data[0]?.premiumPayingFrequency,
                    "coverCommencementDate": data.getGroupCoiResponse.data[0]?.coverCommencementDate,
                    "CoverCeasingDate": data.getGroupCoiResponse.data[0]?.coverEndDate,
                    "PremiumDuteDate": data.getGroupCoiResponse.data[0]?.pduedat,
                    "LastPremiumDuteDate": data.getGroupCoiResponse.data[0]?.pduedat,
                    "JointLifeSumAssured": data.getGroupCoiResponse.data[0]?.sumassuredJointBorrower,
                    "JointBorrowerSumAssured": data.getGroupCoiResponse.data[0]?.sumassuredJointBorrower,
                    "JointMemberNumber": data.getGroupCoiResponse.data[0]?.jointborrowerMemberID,
                    // "SumAssured": "",
                    "JointLifeSumAssured": data.getGroupCoiResponse.data[0]?.jointLifeSumAssured,
                    // "JointBorrowerSumAssured": "",
                    // "SumAssuredType": "",
                    "CoverageOption": "",
                    "PLANNO": data.getGroupCoiResponse.data[0]?.benefitOption,
                    "InstallmentPremium": data.getGroupCoiResponse.data[0]?.dprem01,
                    "InstallmentPremium2": data.getGroupCoiResponse.data[0]?.dprem02,
                    "lprcnt01": data.getGroupCoiResponse.data[0]?.lprcnt01,
                    "lprcnt02": data.getGroupCoiResponse.data[0]?.lprcnt02,
                    // "InterestRate": "",
                    "PaymentMode": "",
                    // "PremiumPayment": "",
                    // "PaymentFrequency": "",
                    // "CoverTerms": "",
                    // "Terms": "",
                    // "PrimaryBorrowerName": "",
                    // "JointBorrowerName": "",
                    // "NomineeName": data.getGroupCoiResponse.data[0]?.nomineeName,
                    "PercentageShare": data.getGroupCoiResponse.data[0]?.percentageShare,
                    "AgeOfNominee": data.getGroupCoiResponse.data[0]?.bnfcryDetails[0]?.bnf1[0]?.bnfage,
                    "RelationshipOfNominee": data.getGroupCoiResponse.data[0]?.bnfcryDetails[0]?.bnf1[0]?.bnfrel,
                    "AppointeeName": data.getGroupCoiResponse.data[0]?.appointeeName,
                    "RelationshipOfAppointee": data.getGroupCoiResponse.data[0]?.relationshipOfAppointee,
                    // "CoverCeasingDate": "",
                    // "PremiumDuteDate": "",
                    // "LastPremiumDuteDate": "",
                    "TotalPremium": "",
                    // "Transaction": data.getGroupCoiResponse.data[0]?.loanScheduler,
                    "NomineeName": data.getGroupCoiResponse.data[0]?.bnfcryDetails[0]?.bnf1[0]?.bnfname,
                    "PINCODE": data.getGroupCoiResponse.data[0]?.pinCode
                }
            };
            // let transactionArray = [];
            data.getGroupCoiResponse.data[0].loanScheduler.forEach(function (e) {
                transactionArray.push({
                    "Loan_in_Years": "",
                    "Loan_Term_Years": e.mrtamnth,
                    "Loan_Amount": e.suminsu
                })
            });
            requestData.data.Transaction = transactionArray;
            break;
        case "GTL":
            requestData = {
                "triggerName": "IFL_OnDemand_GTL",
                "to": [],
                "cc": [],
                "bcc": [],
                "mobileNumber": data.getGroupCoiResponse.data[0]?.mobileNo,
                "communicationCode": "0",
                "attachementRequired": "yes",
                "isPdfRequired": true,
                "data": {
                    // "HeaderName": "",
                    "UIN": data.getGroupCoiResponse.data[0]?.UIN,
                    "Address": data.getGroupCoiResponse.data[0]?.addressLine01 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine02 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine03 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine04 + ', ' + data.getGroupCoiResponse.data[0]?.addressLine05 + ' - ' + data.getGroupCoiResponse.data[0]?.pinCode,
                    "MasterPolicyholderName": data.getGroupCoiResponse.data[0]?.masterPolicyHolderName,
                    "MobileNo": data.getGroupCoiResponse.data[0]?.mobileNo,
                    "MasterPolicyNo": data.getGroupCoiResponse.data[0]?.masterPolicyNumber,
                    "BaseSumAssured": data.getGroupCoiResponse.data[0]?.sumassured,
                    "CoverType": "",
                    "LoanNo": "",
                    "DateOfBirth": data.getGroupCoiResponse.data[0]?.borrowerDOB,
                    "JointBorrowerDateOfBirth": "",
                    "JointMemberName": data.getGroupCoiResponse.data[0]?.jointBorrowerName,
                    "JointMemberDOB": data.getGroupCoiResponse.data[0]?.secondaryBorrowerDOB,
                    "Gender": data.getGroupCoiResponse.data[0]?.borrowerGender,
                    "JointBorrowerGender": "",
                    "MemberNumber": data.getGroupCoiResponse.data[0]?.memberNumber,
                    "HeaderName": data.getGroupCoiResponse.data[0]?.memberName,
                    "MemberAge": data.getGroupCoiResponse.data[0]?.memberAge,
                    "JointMemberNumber": "",
                    "SumAssured": data.getGroupCoiResponse.data[0]?.sumassuredJointBorrower,
                    "JointLifeSumAssured": data.getGroupCoiResponse.data[0]?.jointLifeSumAssured,
                    "JointBorrowerSumAssured": "",
                    "SumAssuredType": "",
                    "CoverageOption": "",
                    "InstallmentPremium": "",
                    "InstallmentPremium2": "",
                    "InterestRate": "",
                    "PaymentMode": "",
                    "PremiumPayment": "",
                    "PaymentFrequency": "",
                    "BasePremiumPaid": data.getGroupCoiResponse.data[0]?.basePremiumPaid,
                    "PayPremiumingFrequency": data.getGroupCoiResponse.data[0]?.premiumPayingFrequency,
                    "COINumber": data.getGroupCoiResponse.data[0]?.coiNo,
                    "Application No.": data.getGroupCoiResponse.data[0]?.loanNo,
                    "CoverTerms": "",
                    "Terms": "",
                    "PrimaryBorrowerName": "",
                    "JointBorrowerName": "",
                    "NomineeName": data.getGroupCoiResponse.data[0]?.nomineeName,
                    "PercentageShare": data.getGroupCoiResponse.data[0]?.percentageShare,
                    "AgeOfNominee": data.getGroupCoiResponse.data[0]?.nomineeAge,
                    "RelationshipOfNominee": data.getGroupCoiResponse.data[0]?.bnfcryDetails[0]?.bnf1[0]?.bnfrel,
                    "AppointeeName": data.getGroupCoiResponse.data[0]?.appointeeName,
                    "RelationshipOfAppointee": data.getGroupCoiResponse.data[0]?.relationshipOfAppointee,
                    "CoverCeasingDate": "",
                    "PremiumDuteDate": "",
                    "LastPremiumDuteDate": "",
                    "TotalPremium": data.getGroupCoiResponse.data[0]?.totalPremiumAmount,
                    "PremiumPayingFrequency": `From ${data.getGroupCoiResponse.data[0]?.coverCommencementDate} To ${data.getGroupCoiResponse.data[0]?.coverEndDate}`,
                    "MaxAge": data.getGroupCoiResponse.data[0]?.max_age,
                }
            };
            break;
        case "GCL PLUS":
            requestData =  {
                    "triggerName": "IFL_OnDemand_GCLPlus",
                    "to": [],
                    "cc": [],
                    "bcc": [],
                    "mobileNumber": data.getGroupCoiResponse.data[0]?.mobileNo,
                    "communicationCode": "0",
                    "attachementRequired": "YES",
                    "isPdfRequired": true,
                    "requestId": "", 
                    "data": {
                    "memberAge": data.getGroupCoiResponse.data[0]?.memberAge,
                    "sumassuredJointBorrower": data.getGroupCoiResponse.data[0]?.sumassuredJointBorrower,
                    "relationshipNomineeAppointee": data.getGroupCoiResponse.data[0]?.relationshipNomineeAppointee,
                    "dprem01": data.getGroupCoiResponse.data[0]?.dprem01,
                    "PayMode": data.getGroupCoiResponse.data[0]?.PayMode,
                    "lpmendt": data.getGroupCoiResponse.data[0]?.lpmendt,
                    "secondaryBorrowerDOB": data.getGroupCoiResponse.data[0]?.secondaryBorrowerDOB,
                    "dateofbirthofNominee": data.getGroupCoiResponse.data[0]?.dateofbirthofNominee,
                    "secondaryBorrowerMBRNO": data.getGroupCoiResponse.data[0]?.secondaryBorrowerMBRNO,
                    "nomineeAge": data.getGroupCoiResponse.data[0]?.nomineeAge,
                    "coverEndDate": data.getGroupCoiResponse.data[0]?.coverEndDate,
                    "masterPolicyHolderName": data.getGroupCoiResponse.data[0]?.masterPolicyHolderName,
                    "jointborrowerName": data.getGroupCoiResponse.data[0]?.jointborrowerName,
                    "dprem02": data.getGroupCoiResponse.data[0]?.dprem02,
                    "lprcnt01": data.getGroupCoiResponse.data[0]?.lprcnt01,
                    "lprcnt02": data.getGroupCoiResponse.data[0]?.lprcnt02,
                    "lprcnt03": data.getGroupCoiResponse.data[0]?.lprcnt03,
                    "totalPremiumAmount": data.getGroupCoiResponse.data[0]?.totalPremiumAmount,
                    "lprcnt04": data.getGroupCoiResponse.data[0]?.lprcnt04,
                    "typeOfCover": data.getGroupCoiResponse.data[0]?.typeOfCover,
                    "state": data.getGroupCoiResponse.data[0]?.state,
                    "coverCommencementDate": data.getGroupCoiResponse.data[0]?.coverCommencementDate,
                    "basePremiumPaid": data.getGroupCoiResponse.data[0]?.basePremiumPaid,
                    "secondaryBorrowerGender": data.getGroupCoiResponse.data[0]?.secondaryBorrowerGender,
                    "thirdBorrowerMBRNO": data.getGroupCoiResponse.data[0]?.thirdBorrowerMBRNO,
                    "mordur": data.getGroupCoiResponse.data[0]?.mordur,
                    "thirdBorrowerGender": data.getGroupCoiResponse.data[0]?.thirdBorrowerGender,
                    "premiumPayingTerm": data.getGroupCoiResponse.data[0]?.premiumPayingTerm,
                    "thirdBorrowerName": data.getGroupCoiResponse.data[0]?.thirdBorrowerName,
                    "thirdBorrowerDOB": data.getGroupCoiResponse.data[0]?.thirdBorrowerDOB,
                    "relationshipwithmemberInsured": data.getGroupCoiResponse.data[0]?.relationshipwithmemberInsured,
                    "letterCtl": data.getGroupCoiResponse.data[0]?.letterCtl,
                    "secondaryBorrowerName": data.getGroupCoiResponse.data[0]?.secondaryBorrowerName,
                    "jointMemberDOB": data.getGroupCoiResponse.data[0]?.jointMemberDOB,
                    "borrowerMemberID": data.getGroupCoiResponse.data[0]?.borrowerMemberID,
                    "fourthBorrowerGender": data.getGroupCoiResponse.data[0]?.fourthBorrowerGender,
                    "fourthBorrowerName": data.getGroupCoiResponse.data[0]?.fourthBorrowerName,
                    "pinCode": data.getGroupCoiResponse.data[0]?.pinCode,
                    "masterPolicyNumber": data.getGroupCoiResponse.data[0]?.masterPolicyNumber,
                    "coiNo": data.getGroupCoiResponse.data[0]?.coiNo,
                    "borrowerDOB": data.getGroupCoiResponse.data[0]?.borrowerDOB,
                    "jointLifeSumAssured": data.getGroupCoiResponse.data[0]?.jointLifeSumAssured,
                    "appointeeName": data.getGroupCoiResponse.data[0]?.appointeeName,
                    "installementPremium": data.getGroupCoiResponse.data[0]?.installementPremium,
                    "fourthBorrowerDOB": data.getGroupCoiResponse.data[0]?.fourthBorrowerDOB,
                    "coverTerm": data.getGroupCoiResponse.data[0]?.coverTerm,
                    "loanType": data.getGroupCoiResponse.data[0]?.loanType,
                    "loanNo": data.getGroupCoiResponse.data[0]?.loanNo,
                    "borrowerName": data.getGroupCoiResponse.data[0]?.borrowerName,
                    "premiumPayingFrequency": data.getGroupCoiResponse.data[0]?.premiumPayingFrequency,
                    "memberName": data.getGroupCoiResponse.data[0]?.memberName,
                    "jointborrowerMemberID": data.getGroupCoiResponse.data[0]?.jointborrowerMemberID,
                    "paymth": data.getGroupCoiResponse.data[0]?.paymth,
                    "addressLine03": data.getGroupCoiResponse.data[0]?.addressLine03,
                    "addressLine02": data.getGroupCoiResponse.data[0]?.addressLine02,
                    "borrowerGender": data.getGroupCoiResponse.data[0]?.borrowerGender,
                    "addressLine01": data.getGroupCoiResponse.data[0]?.addressLine01,
                    "cvrLoanAmt": data.getGroupCoiResponse.data[0]?.cvrLoanAmt,
                    "addressLine05": data.getGroupCoiResponse.data[0]?.addressLine05,
                    "life3SumAssured": data.getGroupCoiResponse.data[0]?.life3SumAssured,
                    "addressLine04": data.getGroupCoiResponse.data[0]?.addressLine04,
                    "interestRate": data.getGroupCoiResponse.data[0]?.interestRate,
                    "jointborrowerGender": data.getGroupCoiResponse.data[0]?.jointborrowerGender,
                    "borrowerLoanAccNo": data.getGroupCoiResponse.data[0]?.borrowerLoanAccNo,
                    "nomineeName": data.getGroupCoiResponse.data[0]?.nomineeName,
                    "mobileNo": data.getGroupCoiResponse.data[0]?.mobileNo,
                    "pduedat": data.getGroupCoiResponse.data[0]?.pduedat,
                    "fourthBorrowerMBRNO": data.getGroupCoiResponse.data[0]?.fourthBorrowerMBRNO,
                    "productCode": data.getGroupCoiResponse.data[0]?.productCode,
                    "benefitOption": data.getGroupCoiResponse.data[0]?.benefitOption,
                    "planNo": data.getGroupCoiResponse.data[0]?.planNo,
                    "life4SumAssured": data.getGroupCoiResponse.data[0]?.life4SumAssured,
                    "jointLifeCoverOption": data.getGroupCoiResponse.data[0]?.jointLifeCoverOption,
                    "sumassured": data.getGroupCoiResponse.data[0]?.sumassured,
                    "totalsumassured": data.getGroupCoiResponse.data[0]?.totalsumassured,
                    "memberNumber": data.getGroupCoiResponse.data[0]?.memberNumber,
                    "relationshipOfAppointee": data.getGroupCoiResponse.data[0]?.relationshipOfAppointee,
                    "relationshipOfNominee": data.getGroupCoiResponse.data[0]?.relationshipOfNominee,
                    "jointMember": data.getGroupCoiResponse.data[0]?.jointMember,
                    "baseSumAssured": data.getGroupCoiResponse.data[0]?.baseSumAssured,
                    "riskCessationAge": data.getGroupCoiResponse.data[0]?.riskCessationAge,
                    "periodOfCover": data.getGroupCoiResponse.data[0]?.periodOfCover,
                    "memberDateOfBirth": data.getGroupCoiResponse.data[0]?.memberDateOfBirth,
                    "memberGender": data.getGroupCoiResponse.data[0]?.memberGender,
                    "percentageShare": data.getGroupCoiResponse.data[0]?.percentageShare,
                    "coverSchedule": data.getGroupCoiResponse.data[0]?.coverSchedule,
                    "UIN": data.getGroupCoiResponse.data[0]?.UIN,
                    "premiumPaymentTerm": data.getGroupCoiResponse.data[0]?.premiumPaymentTerm,
                    }
         };
 
            
            data.getGroupCoiResponse.data[0]?.loanScheduler.forEach(function (e) {
                transactionArray.push({
                    "dpntno": e.dpntno,
                    "mrtamnth": e.mrtamnth,
                    "suminsu": e.suminsu
                })
            });
            requestData.data.loanScheduler = transactionArray;
            // data.getGroupCoiResponse.data[0]?.bnfcryDetails.forEach(function (e) {
            //     transactionArray.push({
            //         "dpntno": e.dpntno,
            //         "mrtamnth": e.mrtamnth,
            //         "suminsu": e.suminsu
            //     })
            // });
            

            var newnominees = [];
            // Get the bnfcryDetails array (which contains multiple nominee details)
            var newbnfcryDetails = data.getGroupCoiResponse.data[0]?.bnfcryDetails || [];

            if (newbnfcryDetails.length > 0) {
                // Loop through each bnfcryDetails item (which could contain multiple nominees)
                newnominees = newbnfcryDetails.flatMap((bnfcry) =>
                    (bnfcry?.bnf1 || []).map(bnf => ({
                        "nomineeName": bnf.bnfname,
                        "bfnper": bnf.bfnper,
                        "bnfage": bnf.bnfage,
                        "bnfrel": bnf.bnfrel,
                        "appointeeName": bnf.bnfappname,
                    }))
                );
            } else {
                newnominees = [];  // If bnfcryDetails is empty, set nominees as an empty array.
            }

            requestData.data.bnfcryDetails = newnominees
            
            // Loop through all keys in data object and replace null/undefined with "null"
            for (var key in requestData.data) {
                if (requestData.data[key] === null || requestData.data[key] === undefined) {
                    requestData.data[key] = "null";
                }
            }
            
            // Format specific fields to 2 decimal places
            if (requestData.data.dprem01 !== null && requestData.data.dprem01 !== undefined && requestData.data.dprem01 !== "null") {
                var dprem01Value = parseFloat(requestData.data.dprem01);
                requestData.data.dprem01 = dprem01Value === 0 ? "0" : dprem01Value.toFixed(2);
            }
            if (requestData.data.dprem02 !== null && requestData.data.dprem02 !== undefined && requestData.data.dprem02 !== "null") {
                var dprem02Value = parseFloat(requestData.data.dprem02);
                requestData.data.dprem02 = dprem02Value === 0 ? "0" : dprem02Value.toFixed(2);
            }
            if (requestData.data.interestRate !== null && requestData.data.interestRate !== undefined && requestData.data.interestRate !== "null") {
                var interestRateValue = parseFloat(requestData.data.interestRate);
                requestData.data.interestRate = interestRateValue === 0 ? "0" : interestRateValue.toFixed(2);
            }
            break;
        default:
            console.log("Identifier Not Found")
            break;
    }

    return requestData;
}