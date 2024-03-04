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

export function generateEmailMobileRequest() {

    let emailMobileReqObj = {
        "dob": "20010523",
        "mobileNumber": "9619829368",
        "policySummary": "yes"
    }


    return emailMobileReqObj;
}