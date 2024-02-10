var customerDetailsRequest = {};
/* getcustomerdetails request Start */
export function generateGetCustomerDetailsRequest() {
    customerDetailsRequest = {};
    var inputFieldsWithDataAttributes = document.querySelectorAll('.surrender-form [data-key]');

    inputFieldsWithDataAttributes.forEach(function (input) {
        if (!input.classList.contains('dsp-none')) {
            if(input.tagName != 'BUTTON'){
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
}

export function toGenerateOtpRequest(){
    var generateOtpRequest = {};
    var MobileNo = document.querySelector('.surrender-form [data-key=MobileNo]').value;
    generateOtpRequest = {
        "ESBOTP":{
            "generateOTP":{
                "MobileNo": MobileNo ? MobileNo : MobileNo,
                "Email":"",
                "OTPGenStatus":"gennew",
                "IP":"ESB",
                "TypeOfEvent":"mobile_verif"
            }
        }
    }

    return generateOtpRequest;
}

export function toGenerateValidateOtpRequest() {
    let otpValue = '';
    var MobileNo = document.querySelector('.surrender-form [data-key=MobileNo]').value;
    document.querySelectorAll('.otp-input-wrapper input').forEach(function (eachDigitInput) {
        otpValue += eachDigitInput.value;
    });

    var validateOtpRequest = {
        "ESBOTP":{
            "validateOTP":{
                "MobileNo":MobileNo ? MobileNo : "",
                "Email":"",
                "OTPGenStatus":"val",
                "IP":"ESB",
                "OTP":otpValue ? otpValue : "",
                "TypeOfEvent":"mobile_verif"
            }
        }
    }

    return validateOtpRequest;
}