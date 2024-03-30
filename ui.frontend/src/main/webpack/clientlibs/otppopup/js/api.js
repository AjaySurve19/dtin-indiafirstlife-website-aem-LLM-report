import {toGenerateOtpRequest, toGenerateValidateOtpRequest } from './biz';
import { openOtpPopup } from './otppopup.js';
import { toUpdateOtpPopup } from './render'

var otp_access_token;

/**OTP Token api */
export function callOtpTokenApi() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        let data = new FormData();
        data.append("siteidentifier", "api_darapi_tokengenerate");
        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () { 
            if (this.readyState === 4) {
                if (this.status >= 200 && this.status < 300) {
                    otp_access_token = JSON.parse(this.responseText).access_token;
                    callGenerateOtpApi(otp_access_token)
                        .then(function (resp) {
                            toUpdateOtpPopup();
                            openOtpPopup();
                            resolve(resp); // Resolve the promise here
                        })
                        .catch(function (err) {
                            reject(err); // Reject the promise in case of an error
                        });
                } else {
                    reject(new Error('Failed to call OTP Token API')); // Reject the promise with an error
                }
            }
        });

        xhr.open("POST", apiUrl);
        //xhr.setRequestHeader("Authorization", "Basic MGM2ZGZlN2UwNjBiNDcxNWFkYzQxZjYyNGJiOWNjODE6WmpabU5UTTJaVFF0TXpNMU55MDBZelEzTFRnelpqUXRPR1l5TnprelltTmhZbVJt");
        //xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        xhr.send(data);
    });
}

function callGenerateOtpApi(otp_access_token) {
    return new Promise(function (resolve, reject) {
        var requestData = toGenerateOtpRequest();

        var requestJson = {
            "requestJson": requestData,
            "headerJson": {
                "Authorization": "Bearer " + otp_access_token,
                /* "encryptedIsFalse": "true" */
            }
        };

        let apiUrl = apiConfig.generateOtpApi;
        let apiError = document.querySelector('.surrender-form .surrender-form-api-error');

        callPostAPI(apiUrl, requestJson)
            .then(function (resp) {
                if (resp.statusCode == 200 && resp.responseJson.ESBOTP.ResponseStatus == 'SMS Successfully sent') {
                    resolve(resp); /* Resolve the promise here */
                } else {
                    apiError.textContent = resp.responseJson.ESBOTP.ResponseStatus;
                    apiError.style.display = 'block';
                    reject(new Error("API request failed")); /* Reject the promise here */
                }
            })
            .catch(function (err) {
                console.error(err);
                reject(err); /* Reject the promise in case of an error */
            });
    });
}
/**Token  Genrate to validate otp*/
export function callValidateOtpApi(){
    return new Promise(function (resolve, reject) {
        var requestData = toGenerateValidateOtpRequest();

        var requestJson = {
            "requestJson": requestData,
            "headerJson": {
                "Authorization": "Bearer " + otp_access_token
            }
        };

        let apiUrl = apiConfig.validateOtpApi;
        let apiError = document.querySelector('.otp-validation .api-error');

        callPostAPI(apiUrl, requestJson)
            .then(function (resp) {
                if (resp.statusCode == 200 && resp.responseJson.ESBOTP.ResponseStatus == 'OTP Validated Successfully') {               
                    resolve(resp); /* Resolve the promise here */
                } else {
                    apiError.textContent = resp.responseJson.ESBOTP.ResponseStatus;
                    apiError.style.display = 'block';
                    reject(resp.responseJson.ESBOTP.ResponseStatus); /* Reject the promise here */
                }
            })
            .catch(function (err) {
                console.error(err);
                reject(err); /*  Reject the promise in case of an error */
            });
    }); 
}

