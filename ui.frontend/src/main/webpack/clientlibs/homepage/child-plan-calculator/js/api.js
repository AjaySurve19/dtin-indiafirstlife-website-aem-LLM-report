
import { generateLeadCreationRequest } from "./biz";

export function callTokenization() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenization;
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

export function callGetLeadCreationApi(access_token) {
    return new Promise(function (resolve, reject) {
        var requestData = generateLeadCreationRequest();

        var requestJson = {
            "requestJson": requestData,
            "headerJson": {
                "Authorization": "Bearer " + access_token,
            }
        }

        let apiUrl = apiConfig.leadCreation;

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