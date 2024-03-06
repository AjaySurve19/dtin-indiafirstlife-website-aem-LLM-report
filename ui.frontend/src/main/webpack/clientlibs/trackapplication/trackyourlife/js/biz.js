import { renderMyApplication } from "./render";

export function generateApplicationRequest() {

    let applicationInputVal = $('.appNo-wrap input:visible').val();

    let applicationReqObj = {
        "getPolicyDetailsReq": {
            "PolicyNumber": "",
            "AppNo": applicationInputVal
        }
    }


    return applicationReqObj;
}

export function generateEmailMobileRequest(identifier) {

    let emailMobileReqObj;
    let dobInputVal = $('.date-ip:visible').val();
    let mobileNumber = $('.appNo-wrap input:visible').val();
    let EmailId = $('.appNo-wrap input:visible').val();

    if (identifier === "email") {
        emailMobileReqObj = {
            "dob": dobInputVal,
            "mobileNumber": mobileNumber,
            "policySummary": "yes"
        }
    } else {
        emailMobileReqObj = {
            "dob": dobInputVal,
            "EmailId": EmailId,
            "policySummary": "yes"
        }
    }



    return emailMobileReqObj;
}

export function getApplicationResp(applicationObj) {

    renderMyApplication(applicationObj);

}