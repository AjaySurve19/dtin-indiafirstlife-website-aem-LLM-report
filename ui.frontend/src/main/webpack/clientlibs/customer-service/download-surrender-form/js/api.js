import { generateGetCustomerDetailsRequest, toGenerateOtpRequest, toGenerateValidateOtpRequest, getLeadRequestFromPolicyData, toDownloadPdf } from './biz';
import { openOtpPopup, openThankyouPopup } from './download-surrender-form';
import { toUpdateOtpPopup } from './render'

var otp_access_token;
var customerPolicyData;
var policyDetailsData;
/* Token getcustomerdetails API Call Start */
export function callTokenizationGetCustomerDetails() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        //var data = "grant_type=client_credentials";
        var data = new FormData();
        data.append("siteidentifier", "tokenizationGetCustomerDetails");
        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                if (this.status >= 200 && this.status < 300) {
                    if (document.querySelector('.iflloader-section') !== null) {
                        document.querySelector('.iflloader-section').style.display = "block";
                    }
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
    })
        .then(function (access_token) {
            // After getting the access token, call the next function using the access token
            return callGetCustomerDetailsApi(access_token);
        })
        .catch(function (error) {
            console.error('Error in callTokenizationGetCustomerDetails:', error);
            throw error; // Propagate the error further if needed
        });
}

function callGetCustomerDetailsApi(access_token) {
    return new Promise(function (resolve, reject) {
        var requestData = generateGetCustomerDetailsRequest();

        var requestJson = {
            "requestJson": { "data": dataAes.encrypt(JSON.stringify(requestData)) },
            "headerJson": {
                "Authorization": "Bearer " + access_token
                //"encryptedIsFalse": "true"
            }
        }

        let apiUrl = apiConfig.getCustomerDetails;
        let apiError = document.querySelector('.surrender-form .surrender-form-api-error');

        callPostAPI(apiUrl, requestJson)
            .then(function (resp) {

                if (resp.statusCode == 200) {
                    var resp = JSON.parse(dataAes.decrypt(resp.responseJson.data));
                    if (resp.success == 'true') {
                        if (!resp.getPolicySummaryResponse) {
                            apiError.textContent = resp.message;
                            apiError.style.display = 'block';
                            if (document.querySelector('.iflloader-section') !== null) {
                                document.querySelector('.iflloader-section').style.display = "none";
                            }
                        } else {
                            // Call OTP token API here
                            apiError.style.display = 'none';
                            customerPolicyData = resp;
                            localStorage.setItem('customerPolicyData', JSON.stringify(customerPolicyData));
                            return callOtpTokenApi();
                        }
                        resolve(resp);
                    }// Resolve the promise here
                } else {
                    if (resp.responseJson.error) {
                        apiError.textContent = resp.error;
                        apiError.style.display = 'block';
                    } else {
                        apiError.style.display = 'block';
                    }
                    reject(new Error("API request failed")); // Reject the promise here
                }
            })
            .catch(function (err) {
                console.error(err);
                reject(err); // Reject the promise in case of an error
            });
    });
}

export function callOtpTokenApi() {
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
                    callGenerateOtpApi(otp_access_token)
                        .then(function (resp) {
                            toUpdateOtpPopup();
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

/* Call Lead Creation API */
export function callTokenizationApiLeadCreation() {
    let apiUrl = apiConfig.tokenbasedapi;
    //var data = "grant_type=client_credentials";
    var data = new FormData();
    data.append("siteidentifier", "api_sf_tokenization");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var lead_access_token = JSON.parse(this.responseText).access_token;
            callLeadCreationApi(lead_access_token);
        }
    });

    xhr.open("POST", apiUrl);
    // xhr.setRequestHeader("Authorization", "Basic NzQ3MDJkZDU0NzY5NDlkOWFjM2ExYjhmNGYzNWFhNGY6WWpFNU1HUTVNVFl0TlRSak9DMDBPV1V5TFdJeVlqSXRObVpoWXpJMllqUTNNVGhs");
    // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

    xhr.send(data);
}

/* Lead Creation API Call */
function callLeadCreationApi(lead_access_token) {

    var requestData = getLeadRequestFromPolicyData();

    var requestJson = {
        "requestJson": requestData,
        "headerJson": {
            "Authorization": "Bearer " + lead_access_token
        }
    }

    let apiUrl = apiConfig.leadCreation;
    let apiError = document.querySelector('.otp-validation .api-error');
    callPostAPI(apiUrl, requestJson).then(function (resp) {
        var websitetokenEle = document.querySelector('.surrender-form-wrapper');
        if (resp.statusCode == 200 && resp.responseJson.IsSuccess == true) {
            if (websitetokenEle.dataset.hasOwnProperty('iswebsitetoken') && websitetokenEle.dataset.iswebsitetoken == "true") {
                websitetoken();
            } else {
                if (document.querySelector('.iflloader-section') !== null) {
                    document.querySelector('.iflloader-section').style.display = "none";
                }
                let policycode = JSON.parse(localStorage.getItem("customerPolicyData"));
                if (policycode.getPolicySummaryResponse[0].productCode == 'T21') {
                    const pdfUrl = document.querySelector('#download-surrender-pdf');
                    if (pdfUrl) {
                        const link = document.createElement('a');
                        link.href = pdfUrl.value;
                        link.setAttribute('download', 'download_surrender_form_GRP.pdf');
                        pdfUrl.appendChild(link);
                        link.click();
                        pdfUrl.removeChild(link);
                    }
                } else {
                    const pdfUrl = document.querySelector('#download-surrender-pdf-common');
                    if (pdfUrl) {
                        const link = document.createElement('a');
                        link.href = pdfUrl.value;
                        link.setAttribute('download', 'download_surrender_form.pdf');
                        pdfUrl.appendChild(link);
                        link.click();
                        pdfUrl.removeChild(link);
                    }
                }
                openThankyouPopup();
                if (apiError.style.display == 'block') {
                    apiError.style.display = 'none';
                }
            }
        } else {
            if (resp.responseJson.error) {
                apiError.textContent = resp.responseJson.error;
                apiError.style.display = 'block';
            } else {
                apiError.style.display = 'block';
            }
        }
    }).catch(function (err) {
        console.error(err);
    });
}

/**After  OTP verify*/
export function websitetoken() {
    let apiUrl = apiConfig.tokenbasedapi;
    var data = new FormData();
    data.append("siteidentifier", "WebsiteToken");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var access_token = JSON.parse(this.responseText).access_token;
            downloadsurrender_pdf(access_token)
        }
    });

    xhr.open("POST", apiUrl);
    xhr.send(data);
}

export function downloadsurrender_pdf(access_token) {

    var requestobj = {};
    let policycode = JSON.parse(localStorage.getItem("customerPolicyData"));
    let apiUrl;
    let policyNumber = policycode.getPolicyDetailsResponse.policyDetails[0].policyNumber;

    tokenPolicyDetails().then(function (access_token) {
        policyDetailsApi(access_token, policyNumber).then(function (resp) {
            console.log(resp);
            policyDetailsData = resp;
            localStorage.setItem('policyDetailsData',JSON.stringify(policyDetailsData))
            console.log(policyDetailsData);

            if (policycode.getPolicySummaryResponse[0].productCode == 'T21') {
                requestobj = {
                    "date": "",
                    "surrenderApplicationNo": "",
                    "policyNo": policycode.getPolicySummaryResponse[0].policyNumber,
                    "nationality": "",
                    "policyHolderName": policycode.clientDetailsResponse[0].firstName + " " + policycode.clientDetailsResponse[0].lastName,
                    "address": policycode.clientDetailsResponse[0].addressLine1 + " " + policycode.clientDetailsResponse[0].addressLine2 + " " + policycode.clientDetailsResponse[0].addressLine3 + " " + policycode.clientDetailsResponse[0].state + " " + policycode.clientDetailsResponse[0].city,
                    "mobileNo": policycode.clientDetailsResponse[0].mobileNumber,
                    "residenceNo/officeNo": "",
                    "emailId": policycode.clientDetailsResponse[0].emailID,
                    "benefitPayoutOption": "",
                    "annuityOption": "",
                    "annuityFrequency": "",
                    "nomineeName": "",
                    "relationShip": "",
                    "dob": "",
                    "nomineeAddress": "",
                    "accountHolderName": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.accountHolderName,
                    "ifscCode": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.ifscCode,
                    "accountNo": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.accountNumber,
                    "micrCode": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.micrCode,
                    "bankName": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.bankName,
                    "branchName": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.bankBranchName,
                    "place": "",
                    "vernacularLanguageName": "",
                    "nameOfDeclarant": "",
                    "signature": "",
                    "relationWithPolicyHolder": "",
                    "addressOfDeclarant": "",
                    "contactNo": ""
                }
                apiUrl = apiConfig.grp_pdf;
            } else {
                requestobj = {
                    "date": "",
                    "surrenderApplicationNo": "",
                    "policyNo": policycode.getPolicySummaryResponse[0].policyNumber,
                    "nationality": "",
                    "policyHolderName": policycode.clientDetailsResponse[0].firstName + " " + policycode.clientDetailsResponse[0].lastName,
                    "address": policycode.clientDetailsResponse[0].addressLine1 + " " + policycode.clientDetailsResponse[0].addressLine2 + " " + policycode.clientDetailsResponse[0].addressLine3 + " " + policycode.clientDetailsResponse[0].state + " " + policycode.clientDetailsResponse[0].city,
                    "mobileNo": policycode.clientDetailsResponse[0].mobileNumber,
                    "residentNo": "",
                    "officeNo": "",
                    "customizedOption": "",
                    // "accountHolderName": policycode.clientDetailsResponse[0].firstName + " " + policycode.clientDetailsResponse[0].lastName,
                    "accountHolderName": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.accountHolderName,
                    "ifscCode": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.ifscCode,
                    "accountNo": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.accountNumber,
                    "micrCode": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.micrCode,
                    "bankName": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.bankName,
                    "branchName": policyDetailsData?.getPolicyDetailsResponse?.policyDetails[0]?.bankBranchName,
                    "vernacularLanguageName": "",
                    "nameOfDeclarant": "",
                    "signature": "",
                    "relationWithPolicyHolder": "",
                    "addressOfDeclarant": "",
                    "contactNo": ""
                }
                apiUrl = apiConfig.nongrp_pdf;
            }
            var requestJson = {
                "requestJson": { "data": aes.encrypt(secretKey, JSON.stringify(requestobj)) },
                "headerJson": {
                    "Authorization": "Bearer " + access_token
                }
            }
        
            callPostAPI(apiUrl, requestJson).then(function (resp) {
                var response = JSON.parse(aes.decrypt(secretKey, resp.responseJson.response));
                if (resp.responseJson.header.statusCode == 200) {
        
                    toDownloadPdf(response);
                    if (document.querySelector('.iflloader-section') !== null) {
                        document.querySelector('.iflloader-section').style.display = "none";
                    }
                    openThankyouPopup();
                } else {
                    document.querySelector(".surrender-form-wrapper .surrender-form-api-error").innerHTML = response.errorMessage;
                }
        
            })
        })
    })
}

export function tokenPolicyDetails() {
    return new Promise(function (resolve, reject) {
        // let apiUrl = apiConfig.tokenizationGetCustomerDetails;

        let apiUrl = "https://apig.indiafirstlife.com/getpolicydetail/oauth/token/";
        var data = "grant_type=client_credentials";

        var xhr = new XMLHttpRequest();

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token);
            }
        });

        xhr.open("POST", apiUrl);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.setRequestHeader("Authorization", "Basic YTJmYWJmMDY3NmI2NDdjZTg0MDg3NWQ4MTJkZTU5Mjc6TkdFd1ltVTNNRFF0WWpNek15MDBZek13TFRnMU9UWXRZV0U1WXpRMFpXVTFZbVJs");

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in callTokenizationGetCustomerDetails:', error);
        reject(error);
    });
}

export function policyDetailsApi(access_token, policyNumber) {
    return new Promise(function (resolve, reject) {
        var requestData = {
            "applicationNumber": "",
            "policyNumber": policyNumber,
            "clientDetails": "yes"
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

        let apiUrl = "https://apig.indiafirstlife.com/getpolicydetail/";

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