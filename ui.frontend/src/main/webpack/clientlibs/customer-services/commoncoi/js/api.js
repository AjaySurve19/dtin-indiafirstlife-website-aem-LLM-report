import { generateSurrenderFormRequest } from "./biz";

export function callGetFSurrenderForm(access_token) {
    return new Promise(function (resolve, reject) {
        var requestData = generateSurrenderFormRequest();
        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";
        }
        var requestJson = {
            "requestJson": {
                data: dataAes.encrypt(JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": `Bearer ${access_token}`
            }
        };
        let apiUrl = apiConfig.getGroupCoiDetails;
        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = resp.responseJson.data;
                response = dataAes.decrypt(response);
                resolve(JSON.parse(response));
            } else {
                reject(resp);
            }
        }).catch(function (err) {
            console.error(err);
        });
    });
}
export function groupDetailsTokan() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        var data = new FormData();
        data.append("siteidentifier", "api_coi_tokenization");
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
        console.error('Error in ifscCodeToken:', error);
        reject(error);
    });
}

export function getCoiWebDataToken() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        var data = new FormData();
        data.append("siteidentifier", "WebsiteToken");
        var xhr = new XMLHttpRequest();
        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token);
                // coiPdfGen(access_token)
            }
        });
        xhr.open("POST", apiUrl);
        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in ifscCodeToken:', error);
        reject(error);
    });
}

export function coiPdfGen(access_token, requestData) {
    return new Promise(function (resolve, reject) {
        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";
        }
        var requestJson = {
            "requestJson": {
                data: aes.encrypt(secretKey, JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": `Bearer ${access_token}`
            }
        };
        // let apiUrl = apiConfig.getGroupCoiDetails;
        // let apiUrl = "https://uatgcpapi.indiafirstlife.com/website_data/getFciWebhookDetails"; // chnage for auth and prod
        let apiUrl = apiConfig.coiWebHooks; // chnage for auth and prod
        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {

                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }

                var responseData = resp.responseJson.response;
                responseData = JSON.parse(aes.decrypt(secretKey, responseData));
                resolve(responseData);
            } else {

                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }

                reject(resp);
            }
        }).catch(function (err) {
            console.error(err);
        });
    });
}