
import { generateLeadCreationRequest, generateGoalsLeadCreation } from "./biz";

export function callTokenization() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        var data = new FormData();
        // data.append("siteidentifier", "leadCreateAuth");
        data.append("siteidentifier", "api_sf_tokenization");


        //var data = "grant_type=client_credentials";

        // var data = "client_id=ff82fdc39d4a4a36a31683ab5f60aedf" +
        //            "&client_secret=YWIyOWE3YjMtZGFjYS00MmM3LWIyM2MtYjA5NmVmZmZhZjhl" +
        //            "&grant_type=client_credentials";

        // var data = new FormData();
        // data.append("siteidentifier", "api_sf_tokenization");

        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token);
            }
        });

        xhr.open("POST", apiUrl);
        // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        // xhr.setRequestHeader("Authorization", "Basic ZmY4MmZkYzM5ZDRhNGEzNmEzMTY4M2FiNWY2MGFlZGY6WVdJeU9XRTNZak10WkdGallTMDBNbU0zTFdJeU0yTXRZakE1Tm1WbVptWmhaamhs");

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
        
        // var requestJson = {
        //     "requestJson":  {"data": aes.encrypt(secretKey,JSON.stringify(requestData))},
        //     "headerJson": {
        //         "Authorization": "Bearer " + access_token,
        //         "Content-Type": "application/json"
        //     }
        // };
        // let apiUrl = apiConfig.leadCreateApi;
       
        callPostAPI(apiUrl, requestJson).then(function (resp) {

            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = resp.responseJson;
                resolve(response);
            } else {
                reject(resp.responseJson.errorMessage);
            }
        }).catch(function (err) {
            console.error(err);
            reject("API call failed.");
        });
    });
}

export function callTokenLead() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        //var data = "grant_type=client_credentials";
        var data = new FormData();
        data.append("siteidentifier", "api_omni_tokenization");

        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token)
            }
        });

        xhr.open("POST", apiUrl);
        // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        //xhr.setRequestHeader("Authorization", "Basic NzQ3MDJkZDU0NzY5NDlkOWFjM2ExYjhmNGYzNWFhNGY6WWpFNU1HUTVNVFl0TlRSak9DMDBPV1V5TFdJeVlqSXRObVpoWXpJMllqUTNNVGhs");

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in callTokenizationGetCustomerDetails:', error);
        reject(error);
    });
}

export function callGoalsHome(access_token, res, popupParentEle) {
    return new Promise(function (resolve, reject) {
        var requestData = generateGoalsLeadCreation(res, popupParentEle);

        var requestJson = {
            "requestJson": {
                "data": aes.encrypt(secretKey, JSON.stringify(requestData)),
            },
            "headerJson": {
                "Authorization": "Bearer " + access_token,
            }
        }

        let apiUrl = apiConfig.goalsLead;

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