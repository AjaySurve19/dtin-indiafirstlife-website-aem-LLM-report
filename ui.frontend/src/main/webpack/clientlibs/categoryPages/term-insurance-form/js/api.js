
import { generateLeadCreationRequest } from "./biz";

export function callTokenization() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.leadCreateAuth;
        //var data = "grant_type=client_credentials";
         var data = "client_id=ff82fdc39d4a4a36a31683ab5f60aedf" +
                   "&client_secret=YWIyOWE3YjMtZGFjYS00MmM3LWIyM2MtYjA5NmVmZmZhZjhl" +
                   "&grant_type=client_credentials";
        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            debugger;
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token);
            }
        });

        xhr.open("POST", apiUrl);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.setRequestHeader("Authorization", "Basic ZmY4MmZkYzM5ZDRhNGEzNmEzMTY4M2FiNWY2MGFlZGY6WVdJeU9XRTNZak10WkdGallTMDBNbU0zTFdJeU0yTXRZakE1Tm1WbVptWmhaamhs");

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in callTokenizationGetCustomerDetails:', error);
        reject(error);
    });
}

// export function callGetLeadCreationApi(access_token) {
//     return new Promise(function (resolve, reject) {
//         var requestData = generateLeadCreationRequest();

//         var requestJson = {
//             "data": aes.encrypt(secretKey, dataAes.encrypt(JSON.stringify(requestData))),
//         };

//         let apiUrl = apiConfig.leadCreateApi;

//         // Add Authorization header
//         const headers = {
//             "Authorization": "Bearer " + access_token,
//             "Content-Type": "application/json"
//         };

//         callPostAPI(apiUrl, requestJson, headers).then(function (resp) {
//             debugger;
//             if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
//                 var response = resp.responseJson;
//                 resolve(response);
//             } else {
//                 reject(resp.responseJson.errorMessage);
//             }
//         }).catch(function (err) {
//             console.error(err);
//             reject("API call failed.");
//         });
//     });
// }


export function callGetLeadCreationApi(access_token) {
    return new Promise(function (resolve, reject) {
        try {
            const requestData = generateLeadCreationRequest();

            // Encrypt your request data


            // const encryptedData = aes.encrypt(secretKey, requestData);
        
            const encryptedData =  aes.encrypt(secretKey, JSON.stringify(requestData));
            // const encryptedData = dataAes.encrypt(requestData);
           var requestJson = JSON.stringify({
            "data": encryptedData
            });

            // const requestJson = {
            //     data: JSON.stringify(encryptedData)
            // };

            const apiUrl = apiConfig.leadCreateApi;

            const xhr = new XMLHttpRequest();

            xhr.onreadystatechange = function () {
                if (xhr.readyState === 4) {
                    try {
                        const response = JSON.parse(xhr.responseText);

                        if (xhr.status === 200 && !response.errorMessage) {
                            resolve(response);
                        } else {
                            reject(response.errorMessage || 'Unknown error from server');
                        }
                    } catch (parseErr) {
                        console.error('JSON parse error:', parseErr);
                        reject('Invalid JSON response from server.');
                    }
                }
            };

            xhr.open("POST", apiUrl);
            xhr.setRequestHeader("Authorization", "Bearer " + access_token);
            xhr.setRequestHeader("Content-Type", "application/json");

            // Send encrypted payload
            xhr.send(requestJson);
        } catch (err) {
            console.error('Encryption or preparation error:', err);
            reject('Request preparation failed.');
        }
    });
}



export function callTokenLead() {
    return new Promise(function (resolve, reject) {
        debugger;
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