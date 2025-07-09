
import { generateLeadCreationRequest } from "./biz";
import { generateGoalsLeadCreation } from "./biz";

export function callTokenization() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        var data = new FormData();
        data.append("siteidentifier", "leadCreateAuth");    
        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token);
            }
        });

        xhr.open("POST", apiUrl);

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
            "requestJson":  {"data": aes.encrypt(secretKey,JSON.stringify(requestData))},
            "headerJson": {
                "Authorization": "Bearer " + access_token,
                "Content-Type": "application/json"
            }
        };
        let apiUrl = apiConfig.leadCreateApi;
       
        callPostAPI(apiUrl, requestJson).then(function (resp) {

            // if (document.querySelector('.iflloader-section') != "") {
            // document.querySelector('.iflloader-section').style.display = "none";
            // }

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

export function callGoalsHome(access_token, res) {
    return new Promise(function (resolve, reject) {
        var requestData = generateGoalsLeadCreation(res);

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