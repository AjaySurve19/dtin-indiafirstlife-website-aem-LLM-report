import { renderMyApplication } from "./render";

export function generateApplicationRequest() {

    let applicationInputVal = $('.appNo-wrap input:visible').val();

    // let applicationReqObj = {
    //     "getPolicyDetailsReq": {
    //         "PolicyNumber": "",
    //         "AppNo": applicationInputVal
    //     }
    // }
    let applicationReqObj = {
        "applicationNumber": applicationInputVal,
        "policyNumber": "",
        "clientDetails": "yes"
    }

    return applicationReqObj;
}

export function generateEmailMobileRequest(identifier) {

    let emailMobileReqObj;
    let dobInputVal = $('.date-ip:visible').val();
    let formatedDate = formatDate(dobInputVal);
    console.log(formatedDate);
    let mobileNumber = $('.appNo-wrap input:visible').val();
    let EmailId = $('.appNo-wrap input:visible').val();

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