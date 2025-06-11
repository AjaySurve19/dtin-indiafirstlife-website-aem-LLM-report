import { renderMyApplication } from "./render";

export function generateApplicationRequest() {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const applicationNumber = urlParams.get('applicationNo');

    let applicationInputVal = $('.appNo-wrap input:visible').val();

    if (applicationNumber != "" && applicationNumber != undefined) {
        applicationInputVal = applicationNumber;
        console.log(applicationNumber);
    }

    let applicationReqObj = {
        "applicationNumber": applicationInputVal,
        "policyNumber": "",
        "clientDetails": "yes"
    }

    return applicationReqObj;
}

export function generateEmailMobileRequest(identifier) {

    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const dob = urlParams.get('dob');
    const emailId = urlParams.get('email ');
    const mobileNumberParam = urlParams.get('mobileNo');

    let emailMobileReqObj;
    let dobInputVal = $('.date-ip:visible').val();
    let formatedDate = formatDate(dobInputVal);
    console.log(formatedDate);
    let mobileNumber = $('.appNo-wrap input:visible').val();
    let EmailId = $('.appNo-wrap input:visible').val();

    if (emailId != "" && emailId != undefined && dob != "" && dob != undefined) {
        dobInputVal = dob;
        EmailId = emailId;
    } else if (mobileNumber != "" && mobileNumber != undefined && dob != "" && dob != undefined) {
        mobileNumber = mobileNumberParam;
        dobInputVal = dob;
    }

    if (identifier == "mobile") {
        emailMobileReqObj = {
            "dob": formatedDate,
            "mobileNumber": mobileNumber,
            "policySummary": "yes"
        }
    } else {
        emailMobileReqObj = {
            "dob": formatedDate,
            "emailId": EmailId,
            "policySummary": "yes"
        }
    }



    return emailMobileReqObj;
}

export function getApplicationResp(applicationObj, identifier) {

    $('.track-yourlife-section').addClass('dsp-none');
    $('.trackapplicationstatus').removeClass('dsp-none');
    renderMyApplication(applicationObj, identifier);

}

function formatDate(dateString) {
    // Split the date string into components
    const parts = dateString.split('/');

    // Extract day, month, and year components
    const day = ('0' + parts[0]).slice(-2); // Add leading zero if needed
    const month = ('0' + parts[1]).slice(-2); // Add leading zero if needed
    const year = parts[2];

    // Concatenate components in "YYYYMMDD" format
    const formattedDate = year + month + day;

    return formattedDate;
}

var customerDetailsRequest = {};
/* getcustomerdetails request Start */
/* export function generateGetCustomerDetailsRequest() {
    customerDetailsRequest = {};
    var inputFieldsWithDataAttributes = document.querySelectorAll('.surrender-form [data-key]');

    inputFieldsWithDataAttributes.forEach(function (input) {
        if (!input.classList.contains('dsp-none')) {
            if (input.tagName != 'BUTTON') {
                var dataKey = input.getAttribute('data-key');
                if ((input.value || input.innerText) && dataKey != 'MobileNo') {
                    if (dataKey == 'dob') {
                        var formattedDob = changeDobFormate(input.value);
                        customerDetailsRequest[dataKey] = formattedDob;
                    } else {
                        var inputValue = input.value ? input.value : input.innerText;
                        customerDetailsRequest[dataKey] = inputValue;
                    }
                }
            }
        }

    });

    customerDetailsRequest.policySummary = "yes"

    return customerDetailsRequest;
}

function changeDobFormate(dob) {
    var dateComponents = dob.split('/');

    var day = dateComponents[0];
    var month = dateComponents[1];
    var year = dateComponents[2];

    if (month.length === 1) {
        month = '0' + month;
    }

    if (day.length === 1) {
        day = '0' + day;
    }

    var formattedDate = year + month + day;

    return formattedDate;
} */

export function toGenerateOtpRequest(mobileNumber) {
    var generateOtpRequest = {};
    let MobileNo = mobileNumber;
    generateOtpRequest = {
        "ESBOTP": {
            "generateOTP": {
                "MobileNo": MobileNo ? MobileNo : MobileNo,
                "Email": "",
                "OTPGenStatus": "gennew",
                "IP": "ESB",
                "TypeOfEvent": "mobile_verif"
            }
        }
    }

    return generateOtpRequest;
}

export function toGenerateValidateOtpRequest() {
    let otpValue = '';
    var MobileNo = document.querySelector('.surrender-form [data-key=MobileNo]') != null ? document.querySelector('.surrender-form [data-key=MobileNo]').value : JSON.parse(localStorage.getItem("applicationRes")).clientDetailsResponse[0].mobileNumber;
    document.querySelectorAll('.otp-input-wrapper input').forEach(function (eachDigitInput) {
        otpValue += eachDigitInput.value;
    });

    var validateOtpRequest = {
        "ESBOTP": {
            "validateOTP": {
                "MobileNo": MobileNo ? MobileNo : "",
                "Email": "",
                "OTPGenStatus": "val",
                "IP": "ESB",
                "OTP": otpValue ? otpValue : "",
                "TypeOfEvent": "mobile_verif"
            }
        }
    }

    return validateOtpRequest;
}