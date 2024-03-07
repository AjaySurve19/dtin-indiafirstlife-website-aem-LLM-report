import { generateApplicationRequest, generateEmailMobileRequest } from "./biz";

/* Token unclaim Amount API Call Start */
export function callTokenizationGetEmailMobileApi() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenizationGetCustomerDetails;
        var data = "grant_type=client_credentials";

        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token);
            }
        });

        xhr.open("POST", apiUrl);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.setRequestHeader("Authorization", "Basic ZDlhNmMyMjcwNmE4NDlmM2IxZmNiZWM2YTE0MjgxMjU6TkRkbU56SXdPVGd0Wm1Rd1pDMDBabVZqTFRreE1XWXRNRFV5WkRrM1ptSTNNMlEw");

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in callTokenizationGetCustomerDetails:', error);
        reject(error);
    });
}

export function callGetApplicationApi() {
    return new Promise(function (resolve, reject) {
        var requestData = generateApplicationRequest();

        var requestJson = {
            "requestJson": requestData,
            "headerJson": {
                "Authorization": "Basic QVBJX1BPUlRBTDphcGlwb3J0YWxAMTIz",
            }
        }

        let apiUrl = apiConfig.applicationNo;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = resp.responseJson;
                resolve(response);
            } else {
                reject(resp.responseJson.errorMessage);
            }
        }).catch(function (err) {
            console.error(err);
        });
    })
}

export function callGetEmailMobileApi(access_token, identifier) {
    return new Promise(function (resolve, reject) {
        var requestData = generateEmailMobileRequest(identifier);

        var requestJson = {
            "requestJson": requestData,
            "headerJson": {
                "Authorization": "Bearer " + access_token,
                "encryptedIsFalse": true,
            }
        }

        let apiUrl = apiConfig.emailMobile;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = resp.responseJson;
                resolve(response);
            } else {
                reject(resp.responseJson.errorMessage);
            }
        }).catch(function (err) {
            console.error(err);
        });
    })
}

export function callGetPolicyStatusApi(requestData) {
    return new Promise(function (resolve, reject) {

        var requestJson = {
            "requestJson": requestData,
            "headerJson": {
                "Authorization": "Basic QVBJX1NJTVBMSUZZOmFwaXNpbXBsaWZ5QDEyMw==",
            }
        }

        let apiUrl = apiConfig.applicationStatus;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = resp.responseJson;
                resolve(response);
            } else {
                reject(resp.responseJson.errorMessage);
            }
        }).catch(function (err) {
            console.error(err);
        });
    })
}

export function callGetPtsDataApi(appNo) {
    return new Promise(function (resolve, reject) {

        var requestJson = {
            "requestJson": '',
            "headerJson": {
                "Authorization": "Basic QVBJX1NJTVBMSUZZOmFwaXNpbXBsaWZ5QDEyMw==",
            }
        }

        let apiUrl = apiConfig.trackPtsData + '?AppNo=' + appNo;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = resp.responseJson;
                resolve(response);
            } else {
                reject(resp.responseJson.errorMessage);
            }
        }).catch(function (err) {
            console.error(err);
        });
    })
}