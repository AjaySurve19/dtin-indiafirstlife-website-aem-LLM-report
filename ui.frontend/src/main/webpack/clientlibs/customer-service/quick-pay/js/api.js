import { generateGetCustomerDetailsRequest } from "./biz";

export function callTokenizationGetCustomerDetails() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        //var data = "grant_type=client_credentials";
        var data = new FormData();
        // data.append("siteidentifier", "tokenizationGetCustomerDetails");
        data.append("siteidentifier", "tokenizationGetCustomerDetailsWrapper");
        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                if (this.status >= 200 && this.status < 300) {
                    var access_token = JSON.parse(this.responseText).access_token;
                    resolve(access_token); // Resolve the promise with access_token 
                } else {
                    reject(new Error('Failed to retrieve access token')); // Reject the promise with an error
                }
            }
        });

        xhr.open("POST", apiUrl);
        // xhr.setRequestHeader("Authorization", "Basic ZDlhNmMyMjcwNmE4NDlmM2IxZmNiZWM2YTE0MjgxMjU6TkRkbU56SXdPVGd0Wm1Rd1pDMDBabVZqTFRreE1XWXRNRFV5WkRrM1ptSTNNMlEw");
        // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in callTokenizationGetCustomerDetails:', error);
        throw error; // Propagate the error further if needed
    });
}

export function callGetCustomerDetailsApi(access_token) {
    return new Promise(function (resolve, reject) {
        var requestData = generateGetCustomerDetailsRequest();

        var requestJson = {
            "requestJson": { 
                "data": aes.encrypt(secretKey, JSON.stringify(requestData)),
            },
            "headerJson": {
                "TYK_Authorization": "Bearer " + access_token,
                // "encryptedIsFalse": "true"
            }
        }

        // let apiUrl = apiConfig.getCustomerDetails;
        let apiUrl = apiConfig.getCustomerDetailsWrapper;
        

        callPostAPI(apiUrl, requestJson)
            .then(function (resp) {
                var resp = JSON.parse(aes.decrypt(secretKey,resp.responseJson.response)); 
                // dataAes.decrypt(resp.responseJson.response);
                resolve(resp)
            })
            .catch(function (err) {
                console.error(err);
                reject(err); // Reject the promise in case of an error
            });
    });
}