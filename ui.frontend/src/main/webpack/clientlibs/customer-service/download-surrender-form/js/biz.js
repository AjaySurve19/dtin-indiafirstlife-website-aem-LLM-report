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
    var MobileNo =document.querySelector('.surrender-form [data-key=MobileNo]')!=null ? document.querySelector('.surrender-form [data-key=MobileNo]').value : JSON.parse(localStorage.getItem("customerPolicyData")).clientDetailsResponse[0].mobileNumber;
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
    var MobileNo =document.querySelector('.surrender-form [data-key=MobileNo]')!=null ? document.querySelector('.surrender-form [data-key=MobileNo]').value : JSON.parse(localStorage.getItem("customerPolicyData")).clientDetailsResponse[0].mobileNumber;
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

export function getLeadRequestFromPolicyData() {
    var customerPolicyData = JSON.parse(localStorage.getItem('customerPolicyData'));
    var clientDetailsResponse;
    var policySummaryResponse;
    if(customerPolicyData){
        clientDetailsResponse = customerPolicyData.clientDetailsResponse[0];
        policySummaryResponse = customerPolicyData.getPolicySummaryResponse[0];
    }else{
        clientDetailsResponse = {};
        policySummaryResponse = {};
    }
    
    var leadRequest = {
        "source": "website",
        "DOB": clientDetailsResponse.dateOfBirth ? changeDobFormateForLeadRequest(clientDetailsResponse.dateOfBirth) : "",
        "emailid": clientDetailsResponse.emailID ? clientDetailsResponse.emailID : "",
        "firstname": clientDetailsResponse.firstName ? clientDetailsResponse.firstName : "",
        "middlename": "",
        "lastname": clientDetailsResponse.lastName ? clientDetailsResponse.lastName : clientDetailsResponse.firstName,
        "mobileNumber": clientDetailsResponse.mobileNumber ? clientDetailsResponse.mobileNumber : "",
        "income": clientDetailsResponse.annualIncome ? parseInt(clientDetailsResponse.annualIncome) : 20000,
        "gender": clientDetailsResponse.gender ? (clientDetailsResponse.gender == "M" ? "Male" : "Female") : "Male",
        "AnnualSavingsRequiredforCRM": "",
        "applicationno": policySummaryResponse.applicationNumber ? policySummaryResponse.applicationNumber : "",
        "benefitoptions": "",
        "city": clientDetailsResponse.city,
        "DeductionUnder80C": "",
        "DND": true,
        "isCustomerOnPortal": false,
        "IsHNI": clientDetailsResponse.hniFlag ? (clientDetailsResponse.hniFlag != "Y" ? false : true) : false,
        "IsNRI": false,
        "leadForm": "",
        "NetGapinRetirementCorpus": "",
        "Newsletter": true,
        "paymentfrequency": policySummaryResponse.billingFrequency ? policySummaryResponse.billingFrequency : "",
        "pincode": clientDetailsResponse.pincode ? clientDetailsResponse.pincode : "",
        "premium": policySummaryResponse.premiumDueAmount ? policySummaryResponse.premiumDueAmount : "",
        "premiumfrequency": "",
        "productname":  policySummaryResponse.productName ?  policySummaryResponse.productName : "",
        "quoteid": "",
        "rapidLeadId": "",
        "staffDetails": "",
        "state": clientDetailsResponse.state ? clientDetailsResponse.state : "",
        "sumAssuredAmount": policySummaryResponse.sumAssured ? policySummaryResponse.sumAssured : "",
        "utm_campaign": "",
        "utm_content": "",
        "utm_medium": "",
        "VisitorID": ""
    }

    return leadRequest;
}

function changeDobFormateForLeadRequest(dob){
    let dobArr = dob.split('-');
    let formattedDate = dobArr[2] + '/' + dobArr[1] + '/' + dobArr[0];

    return formattedDate;
}

export function toDownloadPdf(base64String) {
    // if (policycode.getPolicySummaryResponse[0].productCode == 'T21') {
    //     const pdfUrl = document.querySelector('#download-surrender-pdf');
    //     if (pdfUrl) {
    //         const link = document.createElement('a');
    //         link.href = pdfUrl.value;
    //         link.setAttribute('download', 'download_surrender_form_GRP.pdf');
    //         pdfUrl.appendChild(link);
    //         link.click();
    //         pdfUrl.removeChild(link);
    //     }
    // } else { 
    //     const pdfUrl = document.querySelector('#download-surrender-pdf-common');
    //     if (pdfUrl) {
    //         const link = document.createElement('a');
    //         link.href = pdfUrl.value;
    //         link.setAttribute('download', 'download_surrender_form.pdf');
    //         pdfUrl.appendChild(link);
    //         link.click();
    //         pdfUrl.removeChild(link);
    //     }
    // }
    
        // Convert Base64 string to Uint8Array
        const byteCharacters = atob(base64String.pdfBase64);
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
        anchor.download = JSON.parse(localStorage.getItem("customerPolicyData")).getPolicySummaryResponse[0].policyNumber;
    
        // Trigger a click event on the anchor element to initiate download
        anchor.click();
    
        // Cleanup when URL is no longer needed
        URL.revokeObjectURL(pdfUrl);
        
        localStorage.removeItem('customerPolicyData')
}