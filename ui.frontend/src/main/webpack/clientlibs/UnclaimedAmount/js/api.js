import { generateUnclaimAmountRequest } from './biz';

/* Token unclaim Amount API Call Start */
export function callTokenizationGetUnclaimAmountApi() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        //var data = "grant_type=client_credentials&client_id=ff82fdc39d4a4a36a31683ab5f60aedf&client_secret=YWIyOWE3YjMtZGFjYS00MmM3LWIyM2MtYjA5NmVmZmZhZjhl";
        var data = new FormData();
        data.append("siteidentifier", "WebsiteToken");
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

export function callGetUnclaimAmountApi(access_token) {
    return new Promise(function (resolve, reject) {

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";
        }

        var requestData = generateUnclaimAmountRequest();

        var requestJson = {
            "requestJson": { "data": requestData },
            "headerJson": {
                "Authorization": "Bearer " + access_token
            }
        }

        let apiUrl = apiConfig.getUnclaimAmount;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && resp.responseJson.header.responseMessage == 'SUCCESS' && !resp.responseJson.errorMessage) {

                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }

                var response = resp.responseJson.response;
                resolve(response);
            } else {
                reject(resp.responseJson.errorMessage);
            }
        }).catch(function (err) {
            console.error(err);
        });
    })
}