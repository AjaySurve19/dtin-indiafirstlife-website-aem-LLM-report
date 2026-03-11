import { generateApplicationRequest, generateEmailMobileRequest, toGenerateOtpRequest } from "./biz";
import { openOtpPopup } from "./trackyourlife";
import { toUpdateOtpPopup } from "./render";
import { toGenerateValidateOtpRequest } from "./biz";

/* Token unclaim Amount API Call Start */
export function callTokenizationGetEmailMobileApi() {
    return new Promise(function (resolve, reject) {
        // let apiUrl = apiConfig.tokenizationGetCustomerDetails;

        let apiUrl = apiConfig.tokenbasedapi;
        var data = new FormData();
        data.append("siteidentifier", "tokenizationGetCustomerDetails");

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

        // let apiUrl = "https://apig.indiafirstlife.com/getcustomerdetails/oauth/token/";
        // var data = "grant_type=client_credentials";

        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token);
            }
        });

        xhr.open("POST", apiUrl);
        // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        // xhr.setRequestHeader("Authorization", "Basic YzcwMWJmODExYWEyNDY5YjgzMTdlM2I0MDJkOWQ4MGQ6TldRMU5qUTNaamd0TTJJMU9TMDBOems0TFRnek9ETXRaamt3WWpGallXRmxabVE0");

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in callTokenizationGetCustomerDetails:', error);
        reject(error);
    });
}

// export function callTokenizationApplicationApi() {
//     return new Promise(function (resolve, reject) {
//         // let apiUrl = apiConfig.tokenizationGetCustomerDetails;
//         let apiUrl = "https://apig.indiafirstlife.com/getpolicydetail/oauth/token/";
//         var data = "grant_type=client_credentials";

//         var xhr = new XMLHttpRequest();

//         if (document.querySelector('.iflloader-section') != "") {
//             document.querySelector('.iflloader-section').style.display = "block";

//         }

//         xhr.addEventListener("readystatechange", function () {
//             if (this.readyState === 4) {
//                 var access_token = JSON.parse(this.responseText).access_token;
//                 resolve(access_token);
//             }
//         });

//         xhr.open("POST", apiUrl);
//         xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
//         xhr.setRequestHeader("Authorization", "Basic YTJmYWJmMDY3NmI2NDdjZTg0MDg3NWQ4MTJkZTU5Mjc6TkdFd1ltVTNNRFF0WWpNek15MDBZek13TFRnMU9UWXRZV0U1WXpRMFpXVTFZbVJs");

//         xhr.send(data);
//     }).catch(function (error) {
//         console.error('Error in callTokenizationGetCustomerDetails:', error);
//         reject(error);
//     });
// }

export function callTokenizationApplicationApi() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        // var data = "grant_type=client_credentials";
        var data = new FormData();
        data.append("siteidentifier", "tokenizationGetPolicyDetails");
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

export function callGetApplicationApi(access_token) {
    return new Promise(function (resolve, reject) {
        var requestData = generateApplicationRequest();

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

        var requestJson = {
            "requestJson": {
                "data": dataAes.encrypt(JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": "Bearer " + access_token,
            }
        }

        // let apiUrl = 'https://apig.indiafirstlife.com/getpolicydetail/';
        let apiUrl = apiConfig.getPolicyDetailsNDP;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = resp.responseJson;
                var response = dataAes.decrypt(resp.responseJson.data);
                response = JSON.parse(response);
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

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

        var requestJson = {
            "requestJson": {
                "data": dataAes.encrypt(JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": "Bearer " + access_token,
            }
        }

        // let apiUrl = 'https://apig.indiafirstlife.com/getcustomerdetails/';
        let apiUrl = apiConfig.getCustomerDetails;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = dataAes.decrypt(resp.responseJson.data);
                response = JSON.parse(response);
                /* if (document.querySelector('.iflloader-section') != "") {
                    if (document.querySelector('.iflloader-section').style.display == 'block') {
                        document.querySelector('.iflloader-section').style.display = "none";
                        document.querySelector(".tracktab-section .apierror").innerHTML = "No data found for shared Details";
                    }
                } */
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

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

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
                "Authorization": "Basic QVBJX1BPUlRBTDphcGlwb3J0YWxAMTIz",
            }
        }

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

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

export function simplifyToken() {
    return new Promise(function (resolve, reject) {
        // let apiUrl = apiConfig.tokenizationGetCustomerDetails;

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

        // let apiUrl = "https://apig.indiafirstlife.com/getsimplifycfr/oauth/token/";
        let apiUrl = apiConfig.getsimplifycfrToken;
        var data = "grant_type=client_credentials";

        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;

                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";

                }

                resolve(access_token);
            }
        });

        xhr.open("POST", apiUrl);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.setRequestHeader("Authorization", "Basic ZGZlM2VkY2Q2Y2Q3NGQzOTlkNjBhYWVkMGJmYzk2NjE6TUdNeVpqUTJZMk10TUdWbE9DMDBPV014TFRreFpUUXRNVFJpTnpkbFptVTFNV1Js");
        // const username = 'dfe3edcd6cd74d399d60aaed0bfc9661';
        // const password = 'MGMyZjQ2Y2MtMGVlOC00OWMxLTkxZTQtMTRiNzdlZmU1MWRl';
        // const encodedCredentials = btoa(`${username}:${password}`);
        // xhr.setRequestHeader("Authorization", `Basic ${encodedCredentials}`);

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in simplifyToken:', error);
        reject(error);
    });
}

export function simplifyCFR(access_token, applicationNumber) {
    return new Promise(function (resolve, reject) {
        var requestData = {
            "applicationNumber": applicationNumber
        };

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

        var requestJson = {
            "requestJson": {
                "data": dataAes.encrypt(JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": "Bearer " + access_token,
            }
        }

        // let apiUrl = 'https://apig.indiafirstlife.com/getsimplifycfr/';
        let apiUrl = apiConfig.getsimplifycfr;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";

                }

                var response = dataAes.decrypt(resp.responseJson.data);
                response = JSON.parse(response);
                resolve(response);
            } else {
                reject(resp.responseJson.errorMessage);
            }
        }).catch(function (err) {
            console.error(err);
        });
    })
}

export function cfrCodeToken() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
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

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in cfrCodeToken:', error);
        reject(error);
    });
}

export function cfrCodeDetails(access_token, cfrCode, documentsRequired) {
    return new Promise(function (resolve, reject) {
        var requestData = {
            "cfrCode": cfrCode
        };

        // if (document.querySelector('.iflloader-section') != "") {
        //     document.querySelector('.iflloader-section').style.display = "block";

        // }

        var requestJson = {
            "requestJson": {
                "data": aes.encrypt(secretKey, JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": "Bearer " + access_token,
            }
        }

        let apiUrl = apiConfig.cfrCodeDetails;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                // if (document.querySelector('.iflloader-section') != "") {
                //     document.querySelector('.iflloader-section').style.display = "none";
                // }

                var response = aes.decrypt(secretKey, resp.responseJson.response);
                response = JSON.parse(response);
                resolve(response);
            } else {
                reject(resp.responseJson.errorMessage);
            }
        }).catch(function (err) {
            console.error(err);
        });
    })
}

export function uploadOmniDocsTokenFn() {
    return new Promise(function (resolve, reject) {
        var data = new FormData();
        data.append("siteidentifier", "api_omni_tokenization");
        //var data = "grant_type=client_credentials&client_id=6b38e6bd72b940459b92af04d4efcfa9&client_secret=MGY4ZDUzYTYtOWUyZS00NDVlLWFkN2MtNTA4NWNmYWIwZDE0";
        var xhr = new XMLHttpRequest();
        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token);
            }
        });

        xhr.open("POST", apiConfig.tokenbasedapi);
        //xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        //xhr.setRequestHeader("Authorization", "Basic NmIzOGU2YmQ3MmI5NDA0NTliOTJhZjA0ZDRlZmNmYTk6TUdZNFpEVXpZVFl0T1dVeVpTMDBORFZsTFdGa04yTXROVEE0TldObVlXSXdaREUw");
        xhr.send(data);

    }).catch(function (error) {
        console.error('Error in cfrCodeToken:', error);
        reject(error);
    });
}

export function uploadOmniDocsFn(access_token, element) {

    var body = document.querySelector('body');
    let allDocSubmitted = false;
    var inputElements = element.currentTarget.parentElement.parentElement.querySelectorAll('.input_wrapper input');
    inputElements.forEach(function(inputElement) {
        if (inputElement.previousElementSibling.previousElementSibling.classList.contains('active-state')) {
            let file = inputElement.files[0];

            if (file) {
                let reader = new FileReader();

                reader.onload = function () {
                    let base64file = reader.result.split(',')[1]; // Extract base64 data

                    let applicationNumber = inputElement.getAttribute("data-policyno")
                    let docList = inputElement.getAttribute("data-filetype")
                    let omniJson = {
                        esbOmniReq: {
                            "templateName": "New Business Non AAG",
                            "fieldName": "Application_number,FPC_Code ",
                            "fieldValue": applicationNumber + ",STH01 ",
                            "documentList": `D:/OmniDocs/generic_omni/${file.name}`,
                            "docList": docList + " " || "Others"
                        },
                        doc: base64file,
                    };

                    let encryptReqjson = aes.encrypt(secretKey, JSON.stringify(omniJson));

                    let requestJson = {
                        "requestJson": { "data": encryptReqjson },
                        "headerJson": {
                            "Authorization": "Bearer " + access_token
                        }
                    };

                    let apiUrl = apiConfig.omiuploadDoc;
                    callPostAPI(apiUrl, requestJson).then(function (resp) {
                        console.log(resp);
                        let Omni_Response = JSON.parse(aes.decrypt(secretKey, resp.responseJson.response));
                        console.log(Omni_Response);
                        if (resp.responseJson.header.statusCode == "200" && resp.responseJson.header.responseMessage.toLowerCase() == "success" && !Omni_Response.Omni_Response.Omni_Response.includes("failed")) {
                            allDocSubmitted = true;
                            $('.uploaddocuments .upload-section').removeClass("center-upload");
                            body.style.overflow = '';
                            $('.upload-btn:visible').addClass('uploaded');
                            $('.upload-btn:visible').text('uploaded');
                        } else {
                            $('.apiError.error-txt').text(inputElement.getAttribute("data-filetype") + " " + Omni_Response.Omni_Response.Omni_Response)
                            console.log('Omi doc upload falied');
                        }
                    }).catch(function (error) {
                        console.error('Error uploading file:', error);
                    });
                };

                reader.onerror = function (error) {
                    console.error('Error reading file:', error);
                };

                reader.readAsDataURL(file); // Read file as data URL
            }
        }
    })
}

var otp_access_token;
var customerPolicyData;
var policyDetailsData;

export function callOtpTokenApi(mobileNumber) {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        // var data = "grant_type=client_credentials";
        var data = new FormData();
        data.append("siteidentifier", "api_darapi_tokengenerate");
        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                if (this.status >= 200 && this.status < 300) {
                    otp_access_token = JSON.parse(this.responseText).access_token;
                    callGenerateOtpApi(otp_access_token, mobileNumber)
                        .then(function (resp) {
                            toUpdateOtpPopup(mobileNumber);
                            if (document.querySelector('.iflloader-section') !== null) {
                                document.querySelector('.iflloader-section').style.display = "none";
                            }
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
        // xhr.setRequestHeader("Authorization", "Basic MGM2ZGZlN2UwNjBiNDcxNWFkYzQxZjYyNGJiOWNjODE6WmpabU5UTTJaVFF0TXpNMU55MDBZelEzTFRnelpqUXRPR1l5TnprelltTmhZbVJt");
        // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        xhr.send(data);
    });
}

function callGenerateOtpApi(otp_access_token, mobileNumber) {
    return new Promise(function (resolve, reject) {
        var requestData = toGenerateOtpRequest(mobileNumber);

        var requestJson = {
            "requestJson": requestData,
            "headerJson": {
                "Authorization": "Bearer " + otp_access_token,
                /* "encryptedIsFalse": "true" */
            }
        };

        let apiUrl = apiConfig.generateOtpApi;
        let apiError = document.querySelector('.otp-validation .api-error');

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

export function callValidateOtpApi() {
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
                    if (document.querySelector('.iflloader-section') !== null) {
                        document.querySelector('.iflloader-section').style.display = "none";
                    }
                    reject(resp.responseJson.ESBOTP.ResponseStatus); /* Reject the promise here */
                }
            })
            .catch(function (err) {
                console.error(err);
                reject(err); /*  Reject the promise in case of an error */
            });
    });
}